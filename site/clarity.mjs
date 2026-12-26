// A display-space pass on the resolved default framebuffer. Leave the
// existing tone mapping, MSAA, transparency, mirror composite and DOM intact.
export function clarityPass(renderer, {Scene, Mesh, Plane, Shader, Texture}) {
  const gl = renderer.getContext()
  const nativeAA = !!gl.getContextAttributes()?.antialias && gl.getParameter(gl.SAMPLES) > 1
  const scene = new Scene()
  const frame = {value:null}, amount = {value:0}
  const filter = new Shader({
    depthWrite:false, depthTest:false, toneMapped:false,
    uniforms:{frame, amount},
    defines:{AA_FALLBACK: nativeAA ? 0 : 1},
    vertexShader:`
      varying vec2 st;
      void main(){
        st=uv;
        gl_Position=vec4(position.xy,0.,1.);
      }`,
    fragmentShader:`
      varying vec2 st;
      uniform sampler2D frame;
      uniform float amount;
      float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
      void main(){
        vec2 p=1./vec2(textureSize(frame,0));
        vec4 center=texture2D(frame,st);
        vec3 n=texture2D(frame,st+vec2(0.,p.y)).rgb;
        vec3 s=texture2D(frame,st-vec2(0.,p.y)).rgb;
        vec3 e=texture2D(frame,st+vec2(p.x,0.)).rgb;
        vec3 w=texture2D(frame,st-vec2(p.x,0.)).rgb;
        vec3 c=center.rgb;
        vec3 lo=min(c,min(min(n,s),min(e,w)));
        vec3 hi=max(c,max(max(n,s),max(e,w)));
        float range=luma(hi-lo);
        // Keep highlights and high-contrast silhouettes free of ringing.
        float gain=amount*(1.-smoothstep(.10,.42,range));
        vec3 detail=c-(n+s+e+w)*.25;
        vec3 result=clamp(c+gain*detail,lo,hi);
        #if AA_FALLBACK
          if(range>.08){
            vec2 along=vec2(luma(s-n),luma(e-w));
            along*=.55*p/max(length(along),.0001);
            vec3 aa=.5*(texture2D(frame,st+along).rgb+texture2D(frame,st-along).rgb);
            result=mix(result,clamp(aa,lo,hi),smoothstep(.08,.28,range)*.8);
          }
        #endif
        gl_FragColor=vec4(result,center.a);
      }`
  })
  const screen = new Mesh(new Plane(2,2),filter)
  screen.frustumCulled=false
  scene.add(screen)
  function release() {
    frame.value?.dispose()
    frame.value=null
  }
  function draw(camera, strength) {
    if (!strength && nativeAA) {
      if (frame.value) release()
      return
    }
    const {width,height}=renderer.domElement
    if (!width || !height || gl.isContextLost()) return
    if (frame.value?.image.width!==width || frame.value.image.height!==height) {
      release()
      // The bundled Three build exposes Texture but omits its FramebufferTexture wrapper.
      const tex=new Texture({width,height})
      tex.isFramebufferTexture=true
      tex.generateMipmaps=false
      tex.minFilter=tex.magFilter
      tex.flipY=false
      tex.needsUpdate=true
      frame.value=tex
    }
    amount.value=strength
    renderer.copyFramebufferToTexture(frame.value)
    renderer.render(scene,camera)
  }
  return {draw,release}
}
