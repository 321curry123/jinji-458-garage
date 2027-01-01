(()=>{/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ii={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},pn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hh=0,tc=1,uh=2;var nc=1,dh=2,wn=3,un=0,Ut=1,tn=2,Hn=0,fi=1,ic=2,sc=3,rc=4,fh=5,Qn=100,ph=101,mh=102,gh=103,_h=104,xh=200,yh=201,vh=202,Mh=203,qr=204,Yr=205,Sh=206,bh=207,Th=208,Eh=209,Ah=210,wh=211,Rh=212,Ch=213,Ih=214,uo=0,fo=1,po=2,pi=3,mo=4,go=5,_o=6,xo=7,oc=0,Ph=1,Lh=2,Gn=0,Dh=1,Nh=2,Uh=3,yo=4,Oh=5,Fh=6,Bh=7,Ga="attached",zh="detached",ac=300,Ti=301,Ei=302,vo=303,Mo=304,lr=306,ei=1e3,xn=1001,$i=1002,Tt=1003,So=1004;var Ai=1005;var Dt=1006,ds=1007;var mn=1008;var gn=1009,cc=1010,lc=1011,fs=1012,bo=1013,si=1014,nn=1015,ps=1016,To=1017,Eo=1018,ms=1020,hc=35902,uc=35899,dc=1021,fc=1022,Jt=1023,ji=1026,gs=1027,Ao=1028,wo=1029,pc=1030,Ro=1031;var Co=1033,hr=33776,ur=33777,dr=33778,fr=33779,Io=35840,Po=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Oo=37496,Fo=37808,Bo=37809,zo=37810,ko=37811,Vo=37812,Ho=37813,Go=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,Zo=37819,Ko=37820,Jo=37821,$o=36492,jo=36494,Qo=36495,ea=36283,ta=36284,na=36285,ia=36286;var mi=2300,gi=2301,Xr=2302,Wa=2400,Xa=2401,qa=2402,kh=2500;var mc=0,pr=1,_s=2,Vh=3200,Hh=3201;var gc=0,Gh=1,Wn="",dt="srgb",Et="srgb-linear",Us="linear",Je="srgb";var di=7680;var Ya=519,Wh=512,Xh=513,qh=514,_c=515,Yh=516,Zh=517,Kh=518,Jh=519,Zr=35044;var xc="300 es",ln=2e3,Os=2001;var vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Al=1234567,Ds=Math.PI/180,_i=180/Math.PI;function hn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rt[s&255]+Rt[s>>8&255]+Rt[s>>16&255]+Rt[s>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]).toLowerCase()}function ke(s,e,t){return Math.max(e,Math.min(t,s))}function yc(s,e){return(s%e+e)%e}function ju(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Qu(s,e,t){return s!==e?(t-s)/(e-s):0}function Ns(s,e,t){return(1-t)*s+t*e}function ed(s,e,t,n){return Ns(s,e,1-Math.exp(-t*n))}function td(s,e=1){return e-Math.abs(yc(s,e*2)-e)}function nd(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function id(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function sd(s,e){return s+Math.floor(Math.random()*(e-s+1))}function rd(s,e){return s+Math.random()*(e-s)}function od(s){return s*(.5-Math.random())}function ad(s){s!==void 0&&(Al=s);let e=Al+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cd(s){return s*Ds}function ld(s){return s*_i}function hd(s){return(s&s-1)===0&&s!==0}function ud(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function dd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function fd(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*d,a*c);break;case"YZY":s.set(l*d,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*d,a*h,a*c);break;case"XZX":s.set(a*h,l*g,l*p,a*c);break;case"YXY":s.set(l*p,a*h,l*g,a*c);break;case"ZYZ":s.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function cn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ke(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xn={DEG2RAD:Ds,RAD2DEG:_i,generateUUID:hn,clamp:ke,euclideanModulo:yc,mapLinear:ju,inverseLerp:Qu,lerp:Ns,damp:ed,pingpong:td,smoothstep:nd,smootherstep:id,randInt:sd,randFloat:rd,randFloatSpread:od,seededRandom:ad,degToRad:cd,radToDeg:ld,isPowerOfTwo:hd,ceilPowerOfTwo:ud,floorPowerOfTwo:dd,setQuaternionFromProperEuler:fd,normalize:Ke,denormalize:cn},Ee=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,E=f>=0?1:-1,T=1-f*f;if(T>Number.EPSILON){let R=Math.sqrt(T),w=Math.atan2(R,f*E);m=Math.sin(m*w)/R,a=Math.sin(a*w)/R}let v=a*E;if(l=l*m+d*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-a){let R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),d=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*i+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ga.copy(this).projectOnVector(e),this.sub(ga)}reflect(e){return this.sub(ga.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new L,wl=new Nt,Oe=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=i[0],m=i[3],f=i[6],E=i[1],T=i[4],v=i[7],R=i[2],w=i[5],C=i[8];return r[0]=o*x+a*E+l*R,r[3]=o*m+a*T+l*w,r[6]=o*f+a*v+l*C,r[1]=c*x+h*E+u*R,r[4]=c*m+h*T+u*w,r[7]=c*f+h*v+u*C,r[2]=d*x+p*E+g*R,r[5]=d*m+p*T+g*w,r[8]=d*f+p*v+g*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=t*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(i*c-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_a.makeScale(e,t)),this}rotate(e){return this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_a=new Oe;function vc(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Qi(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $h(){let s=Qi("canvas");return s.style.display="block",s}var Rl={};function es(s){s in Rl||(Rl[s]=!0,console.warn(s))}function jh(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Cl=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Il=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pd(){let s={enabled:!0,workingColorSpace:Et,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Us:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return es("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),s.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return es("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),s.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Et]:{primaries:e,whitePoint:n,transfer:Us,toXYZ:Cl,fromXYZ:Il,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dt},outputColorSpaceConfig:{drawingBufferColorSpace:dt}},[dt]:{primaries:e,whitePoint:n,transfer:Je,toXYZ:Cl,fromXYZ:Il,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dt}}}),s}var Ge=pd();function Fn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ji(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Oi,Kr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Oi===void 0&&(Oi=Qi("canvas")),Oi.width=e.width,Oi.height=e.height;let i=Oi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Oi}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qi("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Fn(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fn(t[n]/255)*255):t[n]=Fn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},md=0,ts=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=hn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(xa(i[o].image)):r.push(xa(i[o]))}else r=xa(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function xa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Kr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gd=0,ya=new L,gt=class s extends vn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=xn,i=xn,r=Dt,o=mn,a=Jt,l=gn,c=s.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=hn(),this.name="",this.source=new ts(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ya).x}get height(){return this.source.getSize(ya).y}get depth(){return this.source.getSize(ya).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ei:e.x=e.x-Math.floor(e.x);break;case xn:e.x=e.x<0?0:1;break;case $i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ei:e.y=e.y-Math.floor(e.y);break;case xn:e.y=e.y<0?0:1;break;case $i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gt.DEFAULT_IMAGE=null;gt.DEFAULT_MAPPING=ac;gt.DEFAULT_ANISOTROPY=1;var qe=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,v=(p+1)/2,R=(f+1)/2,w=(h+d)/4,C=(u+x)/4,U=(g+m)/4;return T>v&&T>R?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=w/n,r=C/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=U/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=C/r,i=U/r),this.set(n,i,r,t),this}let E=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(u-x)/E,this.z=(d-h)/E,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ke(this.x,e.x,t.x),this.y=ke(this.y,e.y,t.y),this.z=ke(this.z,e.z,t.z),this.w=ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ke(this.x,e,t),this.y=ke(this.y,e,t),this.z=ke(this.z,e,t),this.w=ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jr=class extends vn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new qe(0,0,e,t),this.scissorTest=!1,this.viewport=new qe(0,0,e,t);let i={width:e,height:t,depth:n.depth},r=new gt(i);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Dt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ts(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Jr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fs=class extends gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $r=class extends gt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var At=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,rn):rn.fromBufferAttribute(r,o),rn.applyMatrix4(e.matrixWorld),this.expandByPoint(rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(e.matrixWorld),this.union(Mr)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,rn),rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Es),Sr.subVectors(this.max,Es),Fi.subVectors(e.a,Es),Bi.subVectors(e.b,Es),zi.subVectors(e.c,Es),qn.subVectors(Bi,Fi),Yn.subVectors(zi,Bi),ci.subVectors(Fi,zi);let t=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ci.z,ci.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ci.z,0,-ci.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ci.y,ci.x,0];return!va(t,Fi,Bi,zi,Sr)||(t=[1,0,0,0,1,0,0,0,1],!va(t,Fi,Bi,zi,Sr))?!1:(br.crossVectors(qn,Yn),t=[br.x,br.y,br.z],va(t,Fi,Bi,zi,Sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new L,new L,new L,new L,new L,new L,new L,new L],rn=new L,Mr=new At,Fi=new L,Bi=new L,zi=new L,qn=new L,Yn=new L,ci=new L,Es=new L,Sr=new L,br=new L,li=new L;function va(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){li.fromArray(s,r);let a=i.x*Math.abs(li.x)+i.y*Math.abs(li.y)+i.z*Math.abs(li.z),l=e.dot(li),c=t.dot(li),h=n.dot(li);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var _d=new At,As=new L,Ma=new L,Bt=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_d.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;As.subVectors(e,this.center);let t=As.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(As,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ma.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(As.copy(e.center).add(Ma)),this.expandByPoint(As.copy(e.center).sub(Ma))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ln=new L,Sa=new L,Tr=new L,Zn=new L,ba=new L,Er=new L,Ta=new L,Sn=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Sa.copy(e).add(t).multiplyScalar(.5),Tr.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(Sa);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tr),a=Zn.dot(this.direction),l=-Zn.dot(Tr),c=Zn.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Sa).addScaledVector(Tr,d),p}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);let n=Ln.dot(this.direction),i=Ln.dot(Ln)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,i,r){ba.subVectors(t,e),Er.subVectors(n,e),Ta.crossVectors(ba,Er);let o=this.direction.dot(Ta),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Zn.subVectors(this.origin,e);let l=a*this.direction.dot(Er.crossVectors(Zn,Er));if(l<0)return null;let c=a*this.direction.dot(ba.cross(Zn));if(c<0||l+c>o)return null;let h=-a*Zn.dot(Ta);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class s{constructor(e,t,n,i,r,o,a,l,c,h,u,d,p,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,n,i,r,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=i,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/ki.setFromMatrixColumn(e,0).length(),r=1/ki.setFromMatrixColumn(e,1).length(),o=1/ki.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xd,e,yd)}lookAt(e,t,n){let i=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Kn.crossVectors(n,Xt),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Kn.crossVectors(n,Xt)),Kn.normalize(),Ar.crossVectors(Xt,Kn),i[0]=Kn.x,i[4]=Ar.x,i[8]=Xt.x,i[1]=Kn.y,i[5]=Ar.y,i[9]=Xt.y,i[2]=Kn.z,i[6]=Ar.z,i[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],E=n[3],T=n[7],v=n[11],R=n[15],w=i[0],C=i[4],U=i[8],S=i[12],M=i[1],I=i[5],k=i[9],V=i[13],q=i[2],Z=i[6],X=i[10],ie=i[14],H=i[3],F=i[7],J=i[11],he=i[15];return r[0]=o*w+a*M+l*q+c*H,r[4]=o*C+a*I+l*Z+c*F,r[8]=o*U+a*k+l*X+c*J,r[12]=o*S+a*V+l*ie+c*he,r[1]=h*w+u*M+d*q+p*H,r[5]=h*C+u*I+d*Z+p*F,r[9]=h*U+u*k+d*X+p*J,r[13]=h*S+u*V+d*ie+p*he,r[2]=g*w+x*M+m*q+f*H,r[6]=g*C+x*I+m*Z+f*F,r[10]=g*U+x*k+m*X+f*J,r[14]=g*S+x*V+m*ie+f*he,r[3]=E*w+T*M+v*q+R*H,r[7]=E*C+T*I+v*Z+R*F,r[11]=E*U+T*k+v*X+R*J,r[15]=E*S+T*V+v*ie+R*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+r*l*u-i*c*u-r*a*d+n*c*d+i*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-i*o*p+i*c*h-r*l*h)+m*(+t*c*u-t*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-i*a*h-t*l*u+t*a*d+i*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],E=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,T=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,v=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,R=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,w=t*E+n*T+i*v+r*R;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/w;return e[0]=E*C,e[1]=(x*d*r-u*m*r-x*i*p+n*m*p+u*i*f-n*d*f)*C,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*f+n*l*f)*C,e[3]=(u*l*r-a*d*r-u*i*c+n*d*c+a*i*p-n*l*p)*C,e[4]=T*C,e[5]=(h*m*r-g*d*r+g*i*p-t*m*p-h*i*f+t*d*f)*C,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*f-t*l*f)*C,e[7]=(o*d*r-h*l*r+h*i*c-t*d*c-o*i*p+t*l*p)*C,e[8]=v*C,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*f-t*u*f)*C,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*f+t*a*f)*C,e[11]=(h*a*r-o*u*r-h*n*c+t*u*c+o*n*p-t*a*p)*C,e[12]=R*C,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*m+t*u*m)*C,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*C,e[15]=(o*u*i-h*a*i+h*n*l-t*u*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,E=l*c,T=l*h,v=l*u,R=n.x,w=n.y,C=n.z;return i[0]=(1-(x+f))*R,i[1]=(p+v)*R,i[2]=(g-T)*R,i[3]=0,i[4]=(p-v)*w,i[5]=(1-(d+f))*w,i[6]=(m+E)*w,i[7]=0,i[8]=(g+T)*C,i[9]=(m-E)*C,i[10]=(1-(d+x))*C,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=ki.set(i[0],i[1],i[2]).length(),o=ki.set(i[4],i[5],i[6]).length(),a=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],on.copy(this);let c=1/r,h=1/o,u=1/a;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=h,on.elements[5]*=h,on.elements[6]*=h,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=ln,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),d=(t+e)/(t-e),p=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===ln)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Os)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ln,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),d=-(t+e)/(t-e),p=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===ln)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===Os)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ki=new L,on=new Ue,xd=new L(0,0,0),yd=new L(1,1,1),Kn=new L,Ar=new L,Xt=new L,Pl=new Ue,Ll=new Nt,dn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Pl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Pl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ll.setFromEuler(this),this.setFromQuaternion(Ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var ns=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vd=0,Dl=new L,Vi=new Nt,Dn=new Ue,wr=new L,ws=new L,Md=new L,Sd=new Nt,Nl=new L(1,0,0),Ul=new L(0,1,0),Ol=new L(0,0,1),Fl={type:"added"},bd={type:"removed"},Hi={type:"childadded",child:null},Ea={type:"childremoved",child:null},at=class s extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new L,t=new dn,n=new Nt,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Oe}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ns,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(Nl,e)}rotateY(e){return this.rotateOnAxis(Ul,e)}rotateZ(e){return this.rotateOnAxis(Ol,e)}translateOnAxis(e,t){return Dl.copy(e).applyQuaternion(this.quaternion),this.position.add(Dl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nl,e)}translateY(e){return this.translateOnAxis(Ul,e)}translateZ(e){return this.translateOnAxis(Ol,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wr.copy(e):wr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ws,wr,this.up):Dn.lookAt(wr,ws,this.up),this.quaternion.setFromRotationMatrix(Dn),i&&(Dn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(Dn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(bd),Ea.child=e,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fl),Hi.child=e,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,e,Md),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ws,Sd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};at.DEFAULT_UP=new L(0,1,0);at.DEFAULT_MATRIX_AUTO_UPDATE=!0;at.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var an=new L,Nn=new L,Aa=new L,Un=new L,Gi=new L,Wi=new L,Bl=new L,wa=new L,Ra=new L,Ca=new L,Ia=new qe,Pa=new qe,La=new qe,jn=class s{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),an.subVectors(e,t),i.cross(an);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){an.subVectors(i,t),Nn.subVectors(n,t),Aa.subVectors(e,t);let o=an.dot(an),a=an.dot(Nn),l=an.dot(Aa),c=Nn.dot(Nn),h=Nn.dot(Aa),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(o,Un.y),l.addScaledVector(a,Un.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Ia.setScalar(0),Pa.setScalar(0),La.setScalar(0),Ia.fromBufferAttribute(e,t),Pa.fromBufferAttribute(e,n),La.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Ia,r.x),o.addScaledVector(Pa,r.y),o.addScaledVector(La,r.z),o}static isFrontFacing(e,t,n,i){return an.subVectors(n,t),Nn.subVectors(e,t),an.cross(Nn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return an.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),an.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Gi.subVectors(i,n),Wi.subVectors(r,n),wa.subVectors(e,n);let l=Gi.dot(wa),c=Wi.dot(wa);if(l<=0&&c<=0)return t.copy(n);Ra.subVectors(e,i);let h=Gi.dot(Ra),u=Wi.dot(Ra);if(h>=0&&u<=h)return t.copy(i);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(Gi,o);Ca.subVectors(e,r);let p=Gi.dot(Ca),g=Wi.dot(Ca);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Wi,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Bl.subVectors(r,i),a=(u-h)/(u-h+(p-g)),t.copy(i).addScaledVector(Bl,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(Gi,o).addScaledVector(Wi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Jn={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Da(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var Re=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ge.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Ge.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ge.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Ge.workingColorSpace){if(e=yc(e,1),t=ke(t,0,1),n=ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Da(o,r,e+1/3),this.g=Da(o,r,e),this.b=Da(o,r,e-1/3)}return Ge.colorSpaceToWorking(this,i),this}setStyle(e,t=dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dt){let n=Qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fn(e.r),this.g=Fn(e.g),this.b=Fn(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dt){return Ge.workingToColorSpace(Ct.copy(this),e),Math.round(ke(Ct.r*255,0,255))*65536+Math.round(ke(Ct.g*255,0,255))*256+Math.round(ke(Ct.b*255,0,255))}getHexString(e=dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ge.workingColorSpace){Ge.workingToColorSpace(Ct.copy(this),t);let n=Ct.r,i=Ct.g,r=Ct.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ge.workingColorSpace){return Ge.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=dt){Ge.workingToColorSpace(Ct.copy(this),e);let t=Ct.r,n=Ct.g,i=Ct.b;return e!==dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Jn),this.setHSL(Jn.h+e,Jn.s+t,Jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Jn),e.getHSL(Rr);let n=Ns(Jn.h,Rr.h,t),i=Ns(Jn.s,Rr.s,t),r=Ns(Jn.l,Rr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ct=new Re;Re.NAMES=Qh;var Td=0,zt=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=hn(),this.name="",this.type="Material",this.blending=fi,this.side=un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qr,this.blendDst=Yr,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Re(0,0,0),this.blendAlpha=0,this.depthFunc=pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ya,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fi&&(n.blending=this.blending),this.side!==un&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qr&&(n.blendSrc=this.blendSrc),this.blendDst!==Yr&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ya&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Zt=class extends zt{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ft=new L,Cr=new Ee,Ed=0,mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zr,this.updateRanges=[],this.gpuType=nn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cr.fromBufferAttribute(this,t),Cr.applyMatrix3(e),this.setXY(t,Cr.x,Cr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=cn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=cn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=cn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=cn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zr&&(e.usage=this.usage),e}};var Bs=class extends mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zs=class extends mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Yt=class extends mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ad=0,Qt=new Ue,Na=new at,Xi=new L,qt=new At,Rs=new At,St=new L,Kt=class s extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vc(e)?zs:Bs)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return Na.lookAt(e),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new At);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];qt.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(St.addVectors(qt.min,Rs.min),qt.expandByPoint(St),St.addVectors(qt.max,Rs.max),qt.expandByPoint(St)):(qt.expandByPoint(Rs.min),qt.expandByPoint(Rs.max))}qt.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)St.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(St));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)St.fromBufferAttribute(a,c),l&&(Xi.fromBufferAttribute(e,c),St.add(Xi)),i=Math.max(i,n.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new L,l[U]=new L;let c=new L,h=new L,u=new L,d=new Ee,p=new Ee,g=new Ee,x=new L,m=new L;function f(U,S,M){c.fromBufferAttribute(n,U),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let I=1/(p.x*g.y-g.x*p.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(I),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(I),a[U].add(x),a[S].add(x),a[M].add(x),l[U].add(m),l[S].add(m),l[M].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let U=0,S=E.length;U<S;++U){let M=E[U],I=M.start,k=M.count;for(let V=I,q=I+k;V<q;V+=3)f(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let T=new L,v=new L,R=new L,w=new L;function C(U){R.fromBufferAttribute(i,U),w.copy(R);let S=a[U];T.copy(S),T.sub(R.multiplyScalar(R.dot(S))).normalize(),v.crossVectors(w,S);let I=v.dot(l[U])<0?-1:1;o.setXYZW(U,T.x,T.y,T.z,I)}for(let U=0,S=E.length;U<S;++U){let M=E[U],I=M.start,k=M.count;for(let V=I,q=I+k;V<q;V+=3)C(e.getX(V+0)),C(e.getX(V+1)),C(e.getX(V+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new mt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zl=new Ue,hi=new Sn,Ir=new Bt,kl=new L,Pr=new L,Lr=new L,Dr=new L,Ua=new L,Nr=new L,Vl=new L,Ur=new L,_t=class extends at{constructor(e=new Kt,t=new Zt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Ua.fromBufferAttribute(u,e),o?Nr.addScaledVector(Ua,h):Nr.addScaledVector(Ua.sub(t),h))}t.add(Nr)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere),Ir.applyMatrix4(r),hi.copy(e.ray).recast(e.near),!(Ir.containsPoint(hi.origin)===!1&&(hi.intersectSphere(Ir,kl)===null||hi.origin.distanceToSquared(kl)>(e.far-e.near)**2))&&(zl.copy(r).invert(),hi.copy(e.ray).applyMatrix4(zl),!(n.boundingBox!==null&&hi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hi)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,R=T;v<R;v+=3){let w=a.getX(v),C=a.getX(v+1),U=a.getX(v+2);i=Or(this,f,e,n,c,h,u,w,C,U),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let E=a.getX(m),T=a.getX(m+1),v=a.getX(m+2);i=Or(this,o,e,n,c,h,u,E,T,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],E=Math.max(m.start,p.start),T=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=E,R=T;v<R;v+=3){let w=v,C=v+1,U=v+2;i=Or(this,f,e,n,c,h,u,w,C,U),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let E=m,T=m+1,v=m+2;i=Or(this,o,e,n,c,h,u,E,T,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function wd(s,e,t,n,i,r,o,a){let l;if(e.side===Ut?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===un,a),l===null)return null;Ur.copy(a),Ur.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ur);return c<t.near||c>t.far?null:{distance:c,point:Ur.clone(),object:s}}function Or(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Pr),s.getVertexPosition(l,Lr),s.getVertexPosition(c,Dr);let h=wd(s,e,t,n,Pr,Lr,Dr,Vl);if(h){let u=new L;jn.getBarycoord(Vl,Pr,Lr,Dr,u),i&&(h.uv=jn.getInterpolatedAttribute(i,a,l,c,u,new Ee)),r&&(h.uv1=jn.getInterpolatedAttribute(r,a,l,c,u,new Ee)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,l,c,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new L,materialIndex:0};jn.getNormal(Pr,Lr,Dr,d.normal),h.face=d,h.barycoord=u}return h}var is=class s extends Kt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(h,3)),this.setAttribute("uv",new Yt(u,2));function g(x,m,f,E,T,v,R,w,C,U,S){let M=v/C,I=R/U,k=v/2,V=R/2,q=w/2,Z=C+1,X=U+1,ie=0,H=0,F=new L;for(let J=0;J<X;J++){let he=J*I-V;for(let Pe=0;Pe<Z;Pe++){let $e=Pe*M-k;F[x]=$e*E,F[m]=he*T,F[f]=q,c.push(F.x,F.y,F.z),F[x]=0,F[m]=0,F[f]=w>0?1:-1,h.push(F.x,F.y,F.z),u.push(Pe/C),u.push(1-J/U),ie+=1}}for(let J=0;J<U;J++)for(let he=0;he<C;he++){let Pe=d+he+Z*J,$e=d+he+Z*(J+1),et=d+(he+1)+Z*(J+1),Ye=d+(he+1)+Z*J;l.push(Pe,$e,Ye),l.push($e,et,Ye),H+=6}a.addGroup(p,H,S),p+=H,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function wi(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function It(s){let e={};for(let t=0;t<s.length;t++){let n=wi(s[t]);for(let i in n)e[i]=n[i]}return e}function Rd(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Mc(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ge.workingColorSpace}var eu={clone:wi,merge:It},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fn=class extends zt{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wi(e.uniforms),this.uniformsGroups=Rd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ks=class extends at{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ln,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new L,Hl=new Ee,Gl=new Ee,pt=class extends ks{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=_i*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return _i*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Hl,Gl),t.subVectors(Gl,Hl)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qi=-90,Yi=1,jr=class extends at{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new pt(qi,Yi,e,t);i.layers=this.layers,this.add(i);let r=new pt(qi,Yi,e,t);r.layers=this.layers,this.add(r);let o=new pt(qi,Yi,e,t);o.layers=this.layers,this.add(o);let a=new pt(qi,Yi,e,t);a.layers=this.layers,this.add(a);let l=new pt(qi,Yi,e,t);l.layers=this.layers,this.add(l);let c=new pt(qi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ln)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Os)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Vs=class extends gt{constructor(e=[],t=Ti,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qr=class extends Mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Vs(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new is(5,5,5),r=new fn({name:"CubemapFromEquirect",uniforms:wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Hn});r.uniforms.tEquirect.value=t;let o=new _t(i,r),a=t.minFilter;return t.minFilter===mn&&(t.minFilter=Dt),new jr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},bt=class extends at{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pd={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Pd)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Hs=class extends at{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},rs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zr,this.updateRanges=[],this.version=0,this.uuid=hn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Lt=new L,os=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=cn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=cn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=cn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=cn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=cn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),i=Ke(i,this.array),r=Ke(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Wl=new L,Xl=new qe,ql=new qe,Ld=new L,Yl=new Ue,Fr=new L,Oa=new Bt,Zl=new Ue,Fa=new Sn,Gs=class extends _t{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ga,this.bindMatrix=new Ue,this.bindMatrixInverse=new Ue,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new At),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fr),this.boundingBox.expandByPoint(Fr)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Bt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fr),this.boundingSphere.expandByPoint(Fr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(i),e.ray.intersectsSphere(Oa)!==!1&&(Zl.copy(i).invert(),Fa.copy(e.ray).applyMatrix4(Zl),!(this.boundingBox!==null&&Fa.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Fa)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new qe,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ga?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===zh?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Xl.fromBufferAttribute(i.attributes.skinIndex,e),ql.fromBufferAttribute(i.attributes.skinWeight,e),Wl.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=ql.getComponent(r);if(o!==0){let a=Xl.getComponent(r);Yl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ld.copy(Wl).applyMatrix4(Yl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},as=class extends at{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ws=class extends gt{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Tt,h=Tt,u,d){super(null,o,a,l,c,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kl=new Ue,Dd=new Ue,Xs=class s{constructor(e=[],t=[]){this.uuid=hn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ue)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ue;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Dd;Kl.multiplyMatrices(a,t[r]),Kl.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ws(t,e,e,Jt,nn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new as),this.bones.push(o),this.boneInverses.push(new Ue().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},ti=class extends mt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zi=new Ue,Jl=new Ue,Br=[],$l=new At,Nd=new Ue,Cs=new _t,Is=new Bt,qs=class extends _t{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Nd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new At),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),$l.copy(e.boundingBox).applyMatrix4(Zi),this.boundingBox.union($l)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zi),Is.copy(e.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(n),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zi),Jl.multiplyMatrices(n,Zi),Cs.matrixWorld=Jl,Cs.raycast(e,Br);for(let o=0,a=Br.length;o<a;o++){let l=Br[o];l.instanceId=r,l.object=this,t.push(l)}Br.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(i*this.count),i,this.count,Ao,nn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ba=new L,Ud=new L,Od=new Oe,en=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Ba.subVectors(n,t).cross(Ud.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ba),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Od.getNormalMatrix(e),i=this.coplanarPoint(Ba).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ui=new Bt,Fd=new Ee(.5,.5),zr=new L,cs=class{constructor(e=new en,t=new en,n=new en,i=new en,r=new en,o=new en){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ln,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],g=r[8],x=r[9],m=r[10],f=r[11],E=r[12],T=r[13],v=r[14],R=r[15];if(i[0].setComponents(c-o,p-h,f-g,R-E).normalize(),i[1].setComponents(c+o,p+h,f+g,R+E).normalize(),i[2].setComponents(c+a,p+u,f+x,R+T).normalize(),i[3].setComponents(c-a,p-u,f-x,R-T).normalize(),n)i[4].setComponents(l,d,m,v).normalize(),i[5].setComponents(c-l,p-d,f-m,R-v).normalize();else if(i[4].setComponents(c-l,p-d,f-m,R-v).normalize(),t===ln)i[5].setComponents(c+l,p+d,f+m,R+v).normalize();else if(t===Os)i[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ui.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ui.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ui)}intersectsSprite(e){ui.center.set(0,0,0);let t=Fd.distanceTo(e.center);return ui.radius=.7071067811865476+t,ui.applyMatrix4(e.matrixWorld),this.intersectsSphere(ui)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zr.x=i.normal.x>0?e.max.x:e.min.x,zr.y=i.normal.y>0?e.max.y:e.min.y,zr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ls=class extends zt{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eo=new L,to=new L,jl=new Ue,Ps=new Sn,kr=new Bt,za=new L,Ql=new L,xi=class extends at{constructor(e=new Kt,t=new ls){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)eo.fromBufferAttribute(t,i-1),to.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=eo.distanceTo(to);e.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(i),kr.radius+=r,e.ray.intersectsSphere(kr)===!1)return;jl.copy(i).invert(),Ps.copy(e.ray).applyMatrix4(jl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),E=h.getX(x+1),T=Vr(this,e,Ps,l,f,E,x);T&&t.push(T)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Vr(this,e,Ps,l,x,m,g-1);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=Vr(this,e,Ps,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=Vr(this,e,Ps,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Vr(s,e,t,n,i,r,o){let a=s.geometry.attributes.position;if(eo.fromBufferAttribute(a,i),to.fromBufferAttribute(a,r),t.distanceSqToSegment(eo,to,za,Ql)>n)return;za.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(za);if(!(c<e.near||c>e.far))return{distance:c,point:Ql.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var eh=new L,th=new L,Ys=class extends xi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)eh.fromBufferAttribute(t,i),th.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+eh.distanceTo(th);e.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Zs=class extends xi{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hs=class extends zt{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},nh=new Ue,Za=new Sn,Hr=new Bt,Gr=new L,Ks=class extends at{constructor(e=new Kt,t=new hs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(i),Hr.radius+=r,e.ray.intersectsSphere(Hr)===!1)return;nh.copy(i).invert(),Za.copy(e.ray).applyMatrix4(nh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);Gr.fromBufferAttribute(u,m),ih(Gr,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Gr.fromBufferAttribute(u,g),ih(Gr,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ih(s,e,t,n,i,r,o){let a=Za.distanceSqToPoint(s);if(a<t){let l=new L;Za.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Js=class extends gt{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends gt{constructor(e,t,n=si,i,r,o,a=Tt,l=Tt,c,h=ji,u=1){if(h!==ji&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ts(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},js=class extends gt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var yi=class s extends Kt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let E=f*d-o;for(let T=0;T<c;T++){let v=T*u-r;g.push(v,-E,0),x.push(0,0,1),m.push(T/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let E=0;E<a;E++){let T=E+c*f,v=E+c*(f+1),R=E+1+c*(f+1),w=E+1+c*f;p.push(T,v,w),p.push(v,R,w)}this.setIndex(p),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(x,3)),this.setAttribute("uv",new Yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}};var vi=class extends zt{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kt=class extends vi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var no=class extends zt{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},io=class extends zt{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wr(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Bd(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function zd(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function sh(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function tu(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Bn=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},so=class extends Bn{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wa,endingEnd:Wa}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xa:r=e,a=2*t-n;break;case qa:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xa:o=e,l=2*n-t;break;case qa:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,E=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,T=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let R=0;R!==a;++R)r[R]=f*o[h+R]+E*o[c+R]+T*o[l+R]+v*o[u+R];return r}},ro=class extends Bn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},oo=class extends Bn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Vt=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(t,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new so(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case mi:t=this.InterpolantFactoryMethodDiscrete;break;case gi:t=this.InterpolantFactoryMethodLinear;break;case Xr:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mi;case this.InterpolantFactoryMethodLinear:return gi;case this.InterpolantFactoryMethodSmooth:return Xr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Bd(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Xr,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Vt.prototype.ValueTypeName="";Vt.prototype.TimeBufferType=Float32Array;Vt.prototype.ValueBufferType=Float32Array;Vt.prototype.DefaultInterpolation=gi;var zn=class extends Vt{constructor(e,t,n){super(e,t,n)}};zn.prototype.ValueTypeName="bool";zn.prototype.ValueBufferType=Array;zn.prototype.DefaultInterpolation=mi;zn.prototype.InterpolantFactoryMethodLinear=void 0;zn.prototype.InterpolantFactoryMethodSmooth=void 0;var Qs=class extends Vt{constructor(e,t,n,i){super(e,t,n,i)}};Qs.prototype.ValueTypeName="color";var bn=class extends Vt{constructor(e,t,n,i){super(e,t,n,i)}};bn.prototype.ValueTypeName="number";var ao=class extends Bn{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Nt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Tn=class extends Vt{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new ao(this.times,this.values,this.getValueSize(),e)}};Tn.prototype.ValueTypeName="quaternion";Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends Vt{constructor(e,t,n){super(e,t,n)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=mi;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var En=class extends Vt{constructor(e,t,n,i){super(e,t,n,i)}};En.prototype.ValueTypeName="vector";var er=class{constructor(e="",t=-1,n=[],i=kh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=hn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Vd(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(Vt.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=zd(l);l=sh(l,1,h),c=sh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new bn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=i[u];d||(i[u]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let m=[],f=[];tu(p,m,f,g),m.length!==0&&x.push(new u(d,m,f))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let E=0;E!==d[g].morphTargets.length;++E){let T=d[g];m.push(T.time),f.push(T.morphTarget===x?1:0)}i.push(new bn(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n(En,p+".position",d,"pos",i),n(Tn,p+".quaternion",d,"rot",i),n(En,p+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function kd(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bn;case"vector":case"vector2":case"vector3":case"vector4":return En;case"color":return Qs;case"quaternion":return Tn;case"bool":case"boolean":return zn;case"string":return kn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Vd(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=kd(s.type);if(s.times===void 0){let t=[],n=[];tu(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var yn={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},co=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},nu=new co,An=class{constructor(e){this.manager=e!==void 0?e:nu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};An.DEFAULT_MATERIAL_NAME="__DEFAULT";var On={},Ka=class extends Error{constructor(e,t){super(e),this.response=t}},us=class extends An{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=yn.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(On[e]!==void 0){On[e].push({onLoad:t,onProgress:n,onError:i});return}On[e]=[],On[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=On[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){E();function E(){u.read().then(({done:T,value:v})=>{if(T)f.close();else{x+=v.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let w=0,C=h.length;w<C;w++){let U=h[w];U.onProgress&&U.onProgress(R)}f.enqueue(v),E()}},T=>{f.error(T)})}}});return new Response(m)}else throw new Ka(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{yn.add(`file:${e}`,c);let h=On[e];delete On[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=On[e];if(h===void 0)throw this.manager.itemError(e),c;delete On[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ki=new WeakMap,lo=class extends An{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yn.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Ki.get(o);u===void 0&&(u=[],Ki.set(o,u)),u.push({onLoad:t,onError:i})}return o}let a=Qi("img");function l(){h(),t&&t(this);let u=Ki.get(this)||[];for(let d=0;d<u.length;d++){let p=u[d];p.onLoad&&p.onLoad(this)}Ki.delete(this),r.manager.itemEnd(e)}function c(u){h(),i&&i(u),yn.remove(`image:${e}`);let d=Ki.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(u)}Ki.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yn.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var tr=class extends An{constructor(e){super(e)}load(e,t,n,i){let r=new gt,o=new lo(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},Mi=class extends at{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},nr=class extends Mi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ka=new Ue,rh=new L,oh=new L,ir=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),oh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(oh),t.updateMatrixWorld(),ka.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ja=class extends ir{constructor(){super(new pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=_i*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},sr=class extends Mi{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Ja}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},ah=new Ue,Ls=new L,Va=new L,$a=class extends ir{constructor(){super(new pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ls.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ls),Va.copy(n.position),Va.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Va),n.updateMatrixWorld(),i.makeTranslation(-Ls.x,-Ls.y,-Ls.z),ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah,n.coordinateSystem,n.reversedDepth)}},rr=class extends Mi{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new $a}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Si=class extends ks{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ja=class extends ir{constructor(){super(new Si(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bi=class extends Mi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(at.DEFAULT_UP),this.updateMatrix(),this.target=new at,this.shadow=new ja}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Vn=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Ha=new WeakMap,or=class extends An{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yn.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{if(Ha.has(o)===!0)i&&i(Ha.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(c),r.manager.itemEnd(e),c});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return yn.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ha.set(l,c),yn.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});yn.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ho=class extends pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Sc="\\[\\]\\.:\\/",Hd=new RegExp("["+Sc+"]","g"),bc="[^"+Sc+"]",Gd="[^"+Sc.replace("\\.","")+"]",Wd=/((?:WC+[\/:])*)/.source.replace("WC",bc),Xd=/(WCOD+)?/.source.replace("WCOD",Gd),qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Yd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Zd=new RegExp("^"+Wd+Xd+qd+Yd+"$"),Kd=["material","materials","bones","map"],Qa=class{constructor(e,t,n){let i=n||nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(e){let t=Zd.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Kd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nt.Composite=Qa;nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nt.prototype.GetterByBindingType=[nt.prototype._getValue_direct,nt.prototype._getValue_array,nt.prototype._getValue_arrayElement,nt.prototype._getValue_toArray];nt.prototype.SetterByBindingTypeAndVersioning=[[nt.prototype._setValue_direct,nt.prototype._setValue_direct_setNeedsUpdate,nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_array,nt.prototype._setValue_array_setNeedsUpdate,nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_arrayElement,nt.prototype._setValue_arrayElement_setNeedsUpdate,nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nt.prototype._setValue_fromArray,nt.prototype._setValue_fromArray_setNeedsUpdate,nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var ch=new Ue,ar=class{constructor(e,t,n=0,i=1/0){this.ray=new Sn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ns,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ch),this}intersectObject(e,t=!0,n=[]){return ec(e,this,n,t),n.sort(lh),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)ec(e[i],this,n,t);return n.sort(lh),n}};function lh(s,e){return s.distance-e.distance}function ec(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)ec(r[o],e,t,!0)}}var ni=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ke(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ke(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var cr=class extends vn{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Tc(s,e,t,n){let i=Jd(n);switch(t){case dc:return s*e;case Ao:return s*e/i.components*i.byteLength;case wo:return s*e/i.components*i.byteLength;case pc:return s*e*2/i.components*i.byteLength;case Ro:return s*e*2/i.components*i.byteLength;case fc:return s*e*3/i.components*i.byteLength;case Jt:return s*e*4/i.components*i.byteLength;case Co:return s*e*4/i.components*i.byteLength;case hr:case ur:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dr:case fr:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Po:case Do:return Math.max(s,16)*Math.max(e,8)/4;case Io:case Lo:return Math.max(s,8)*Math.max(e,8)/2;case No:case Uo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Oo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case ko:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Go:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case qo:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Zo:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case $o:case jo:case Qo:return Math.ceil(s/4)*Math.ceil(e/4)*16;case ea:case ta:return Math.ceil(s/4)*Math.ceil(e/4)*8;case na:case ia:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jd(s){switch(s){case gn:case cc:return{byteLength:1,components:1};case fs:case lc:case ps:return{byteLength:2,components:1};case To:case Eo:return{byteLength:2,components:4};case si:case bo:case nn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Au(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function jd(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var Qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,af=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,lf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,df=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,ff=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,pf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,bf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Tf=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ef=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Of=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Ff=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Hf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$f=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Qf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ap=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,lp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sp=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,bp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ep=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Up=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Zp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,$p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,em=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,om=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,am=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_m=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ym=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,vm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Mm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Sm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Tm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Pm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ze={alphahash_fragment:Qd,alphahash_pars_fragment:ef,alphamap_fragment:tf,alphamap_pars_fragment:nf,alphatest_fragment:sf,alphatest_pars_fragment:rf,aomap_fragment:of,aomap_pars_fragment:af,batching_pars_vertex:cf,batching_vertex:lf,begin_vertex:hf,beginnormal_vertex:uf,bsdfs:df,iridescence_fragment:ff,bumpmap_pars_fragment:pf,clipping_planes_fragment:mf,clipping_planes_pars_fragment:gf,clipping_planes_pars_vertex:_f,clipping_planes_vertex:xf,color_fragment:yf,color_pars_fragment:vf,color_pars_vertex:Mf,color_vertex:Sf,common:bf,cube_uv_reflection_fragment:Tf,defaultnormal_vertex:Ef,displacementmap_pars_vertex:Af,displacementmap_vertex:wf,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:If,colorspace_pars_fragment:Pf,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:qf,envmap_vertex:Of,fog_vertex:Ff,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:kf,gradientmap_pars_fragment:Vf,lightmap_pars_fragment:Hf,lights_lambert_fragment:Gf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:Zf,lights_phong_fragment:Kf,lights_phong_pars_fragment:Jf,lights_physical_fragment:$f,lights_physical_pars_fragment:jf,lights_fragment_begin:Qf,lights_fragment_maps:ep,lights_fragment_end:tp,logdepthbuf_fragment:np,logdepthbuf_pars_fragment:ip,logdepthbuf_pars_vertex:sp,logdepthbuf_vertex:rp,map_fragment:op,map_pars_fragment:ap,map_particle_fragment:cp,map_particle_pars_fragment:lp,metalnessmap_fragment:hp,metalnessmap_pars_fragment:up,morphinstance_vertex:dp,morphcolor_vertex:fp,morphnormal_vertex:pp,morphtarget_pars_vertex:mp,morphtarget_vertex:gp,normal_fragment_begin:_p,normal_fragment_maps:xp,normal_pars_fragment:yp,normal_pars_vertex:vp,normal_vertex:Mp,normalmap_pars_fragment:Sp,clearcoat_normal_fragment_begin:bp,clearcoat_normal_fragment_maps:Tp,clearcoat_pars_fragment:Ep,iridescence_pars_fragment:Ap,opaque_fragment:wp,packing:Rp,premultiplied_alpha_fragment:Cp,project_vertex:Ip,dithering_fragment:Pp,dithering_pars_fragment:Lp,roughnessmap_fragment:Dp,roughnessmap_pars_fragment:Np,shadowmap_pars_fragment:Up,shadowmap_pars_vertex:Op,shadowmap_vertex:Fp,shadowmask_pars_fragment:Bp,skinbase_vertex:zp,skinning_pars_vertex:kp,skinning_vertex:Vp,skinnormal_vertex:Hp,specularmap_fragment:Gp,specularmap_pars_fragment:Wp,tonemapping_fragment:Xp,tonemapping_pars_fragment:qp,transmission_fragment:Yp,transmission_pars_fragment:Zp,uv_pars_fragment:Kp,uv_pars_vertex:Jp,uv_vertex:$p,worldpos_vertex:jp,background_vert:Qp,background_frag:em,backgroundCube_vert:tm,backgroundCube_frag:nm,cube_vert:im,cube_frag:sm,depth_vert:rm,depth_frag:om,distanceRGBA_vert:am,distanceRGBA_frag:cm,equirect_vert:lm,equirect_frag:hm,linedashed_vert:um,linedashed_frag:dm,meshbasic_vert:fm,meshbasic_frag:pm,meshlambert_vert:mm,meshlambert_frag:gm,meshmatcap_vert:_m,meshmatcap_frag:xm,meshnormal_vert:ym,meshnormal_frag:vm,meshphong_vert:Mm,meshphong_frag:Sm,meshphysical_vert:bm,meshphysical_frag:Tm,meshtoon_vert:Em,meshtoon_frag:Am,points_vert:wm,points_frag:Rm,shadow_vert:Cm,shadow_frag:Im,sprite_vert:Pm,sprite_frag:Lm},oe={common:{diffuse:{value:new Re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Re(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Rn={basic:{uniforms:It([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:It([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Re(0)}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:It([oe.common,oe.specularmap,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,oe.lights,{emissive:{value:new Re(0)},specular:{value:new Re(1118481)},shininess:{value:30}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:It([oe.common,oe.envmap,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.roughnessmap,oe.metalnessmap,oe.fog,oe.lights,{emissive:{value:new Re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:It([oe.common,oe.aomap,oe.lightmap,oe.emissivemap,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.gradientmap,oe.fog,oe.lights,{emissive:{value:new Re(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:It([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,oe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:It([oe.points,oe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:It([oe.common,oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:It([oe.common,oe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:It([oe.common,oe.bumpmap,oe.normalmap,oe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:It([oe.sprite,oe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distanceRGBA:{uniforms:It([oe.common,oe.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distanceRGBA_vert,fragmentShader:ze.distanceRGBA_frag},shadow:{uniforms:It([oe.lights,oe.fog,{color:{value:new Re(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};Rn.physical={uniforms:It([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Re(0)},specularColor:{value:new Re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var sa={r:0,b:0,g:0},Ri=new dn,Dm=new Ue;function Nm(s,e,t,n,i,r,o){let a=new Re(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?t:e).get(v)),v}function x(T){let v=!1,R=g(T);R===null?f(a,l):R&&R.isColor&&(f(R,1),v=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,v){let R=g(v);R&&(R.isCubeTexture||R.mapping===lr)?(h===void 0&&(h=new _t(new is(1,1,1),new fn({name:"BackgroundCubeMaterial",uniforms:wi(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Ri.copy(v.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dm.makeRotationFromEuler(Ri)),h.material.toneMapped=Ge.getTransfer(R.colorSpace)!==Je,(u!==R||d!==R.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=R,d=R.version,p=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(c===void 0&&(c=new _t(new yi(2,2),new fn({name:"BackgroundMaterial",uniforms:wi(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=R,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ge.getTransfer(R.colorSpace)!==Je,R.matrixAutoUpdate===!0&&R.updateMatrix(),c.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||d!==R.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=R,d=R.version,p=s.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,v){T.getRGB(sa,Mc(s)),n.buffers.color.setClear(sa.r,sa.g,sa.b,v,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),l=v,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:x,addToRenderList:m,dispose:E}}function Um(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,o=!1;function a(M,I,k,V,q){let Z=!1,X=u(V,k,I);r!==X&&(r=X,c(r.object)),Z=p(M,V,k,q),Z&&g(M,V,k,q),q!==null&&e.update(q,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(M,I,k,V),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,I,k){let V=k.wireframe===!0,q=n[M.id];q===void 0&&(q={},n[M.id]=q);let Z=q[I.id];Z===void 0&&(Z={},q[I.id]=Z);let X=Z[V];return X===void 0&&(X=d(l()),Z[V]=X),X}function d(M){let I=[],k=[],V=[];for(let q=0;q<t;q++)I[q]=0,k[q]=0,V[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:k,attributeDivisors:V,object:M,attributes:{},index:null}}function p(M,I,k,V){let q=r.attributes,Z=I.attributes,X=0,ie=k.getAttributes();for(let H in ie)if(ie[H].location>=0){let J=q[H],he=Z[H];if(he===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),J===void 0||J.attribute!==he||he&&J.data!==he.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(M,I,k,V){let q={},Z=I.attributes,X=0,ie=k.getAttributes();for(let H in ie)if(ie[H].location>=0){let J=Z[H];J===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));let he={};he.attribute=J,J&&J.data&&(he.data=J.data),q[H]=he,X++}r.attributes=q,r.attributesNum=X,r.index=V}function x(){let M=r.newAttributes;for(let I=0,k=M.length;I<k;I++)M[I]=0}function m(M){f(M,0)}function f(M,I){let k=r.newAttributes,V=r.enabledAttributes,q=r.attributeDivisors;k[M]=1,V[M]===0&&(s.enableVertexAttribArray(M),V[M]=1),q[M]!==I&&(s.vertexAttribDivisor(M,I),q[M]=I)}function E(){let M=r.newAttributes,I=r.enabledAttributes;for(let k=0,V=I.length;k<V;k++)I[k]!==M[k]&&(s.disableVertexAttribArray(k),I[k]=0)}function T(M,I,k,V,q,Z,X){X===!0?s.vertexAttribIPointer(M,I,k,q,Z):s.vertexAttribPointer(M,I,k,V,q,Z)}function v(M,I,k,V){x();let q=V.attributes,Z=k.getAttributes(),X=I.defaultAttributeValues;for(let ie in Z){let H=Z[ie];if(H.location>=0){let F=q[ie];if(F===void 0&&(ie==="instanceMatrix"&&M.instanceMatrix&&(F=M.instanceMatrix),ie==="instanceColor"&&M.instanceColor&&(F=M.instanceColor)),F!==void 0){let J=F.normalized,he=F.itemSize,Pe=e.get(F);if(Pe===void 0)continue;let $e=Pe.buffer,et=Pe.type,Ye=Pe.bytesPerElement,Y=et===s.INT||et===s.UNSIGNED_INT||F.gpuType===bo;if(F.isInterleavedBufferAttribute){let j=F.data,fe=j.stride,Le=F.offset;if(j.isInstancedInterleavedBuffer){for(let Se=0;Se<H.locationSize;Se++)f(H.location+Se,j.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Se=0;Se<H.locationSize;Se++)m(H.location+Se);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let Se=0;Se<H.locationSize;Se++)T(H.location+Se,he/H.locationSize,et,J,fe*Ye,(Le+he/H.locationSize*Se)*Ye,Y)}else{if(F.isInstancedBufferAttribute){for(let j=0;j<H.locationSize;j++)f(H.location+j,F.meshPerAttribute);M.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let j=0;j<H.locationSize;j++)m(H.location+j);s.bindBuffer(s.ARRAY_BUFFER,$e);for(let j=0;j<H.locationSize;j++)T(H.location+j,he/H.locationSize,et,J,he*Ye,he/H.locationSize*j*Ye,Y)}}else if(X!==void 0){let J=X[ie];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(H.location,J);break;case 3:s.vertexAttrib3fv(H.location,J);break;case 4:s.vertexAttrib4fv(H.location,J);break;default:s.vertexAttrib1fv(H.location,J)}}}}E()}function R(){U();for(let M in n){let I=n[M];for(let k in I){let V=I[k];for(let q in V)h(V[q].object),delete V[q];delete I[k]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let k in I){let V=I[k];for(let q in V)h(V[q].object),delete V[q];delete I[k]}delete n[M.id]}function C(M){for(let I in n){let k=n[I];if(k[M.id]===void 0)continue;let V=k[M.id];for(let q in V)h(V[q].object),delete V[q];delete k[M.id]}}function U(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:U,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:m,disableUnusedAttributes:E}}function Om(s,e,t){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Fm(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Jt&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let U=C===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==gn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==nn&&!U)}function l(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),E=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:E,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:R,maxSamples:w}}function Bm(s){let e=this,t=null,n=0,i=!1,r=!1,o=new en,a=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,T=E*4,v=f.clippingState||null;l.value=v,v=h(g,d,T,p);for(let R=0;R!==T;++R)v[R]=t[R];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,E=d.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<f)&&(m=new Float32Array(f));for(let T=0,v=p;T!==x;++T,v+=4)o.copy(u[T]).applyMatrix4(E,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function zm(s){let e=new WeakMap;function t(o,a){return a===vo?o.mapping=Ti:a===Mo&&(o.mapping=Ei),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===vo||a===Mo)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Qr(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ys=4,iu=[.125,.215,.35,.446,.526,.582],Pi=20,Ec=new Si,su=new Re,Ac=null,wc=0,Rc=0,Cc=!1,Ii=(1+Math.sqrt(5))/2,xs=1/Ii,ru=[new L(-Ii,xs,0),new L(Ii,xs,0),new L(-xs,0,Ii),new L(xs,0,Ii),new L(0,Ii,-xs),new L(0,Ii,xs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],km=new L,aa=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=km}=r;Ac=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=au(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ac,wc,Rc),this._renderer.xr.enabled=Cc,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ti||e.mapping===Ei?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ac=this._renderer.getRenderTarget(),wc=this._renderer.getActiveCubeFace(),Rc=this._renderer.getActiveMipmapLevel(),Cc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dt,minFilter:Dt,generateMipmaps:!1,type:ps,format:Jt,colorSpace:Et,depthBuffer:!1},i=ou(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vm(r)),this._blurMaterial=Hm(r,e,t)}return i}_compileMaterial(e){let t=new _t(this._lodPlanes[0],e);this._renderer.compile(t,Ec)}_sceneToCubeUV(e,t,n,i,r){let l=new pt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(su),u.toneMapping=Gn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(i),u.clearDepth(),u.setRenderTarget(null));let x=new Zt({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),m=new _t(new is,x),f=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,f=!0):(x.color.copy(su),f=!0);for(let T=0;T<6;T++){let v=T%3;v===0?(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[T],r.y,r.z)):v===1?(l.up.set(0,0,c[T]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[T],r.z)):(l.up.set(0,c[T],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[T]));let R=this._cubeSize;ra(i,v*R,T>2?R:0,R,R),u.setRenderTarget(i),f&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===Ti||e.mapping===Ei;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=cu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=au());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new _t(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ra(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ec)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=ru[(i-r-1)%ru.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new _t(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let f=[],E=0;for(let C=0;C<Pi;++C){let U=C/x,S=Math.exp(-U*U/2);f.push(S),C===0?E+=S:C<m&&(E+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/E;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=g,d.mipInt.value=T-n;let v=this._sizeLods[i],R=3*v*(i>T-ys?i-T+ys:0),w=4*(this._cubeSize-v);ra(t,R,w,3*v,2*v),l.setRenderTarget(t),l.render(u,Ec)}};function Vm(s){let e=[],t=[],n=[],i=s,r=s-ys+1+iu.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-ys?l=iu[o-s+ys-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,E=new Float32Array(x*g*p),T=new Float32Array(m*g*p),v=new Float32Array(f*g*p);for(let w=0;w<p;w++){let C=w%3*2/3-1,U=w>2?0:-1,S=[C,U,0,C+2/3,U,0,C+2/3,U+1,0,C,U,0,C+2/3,U+1,0,C,U+1,0];E.set(S,x*g*w),T.set(d,m*g*w);let M=[w,w,w,w,w,w];v.set(M,f*g*w)}let R=new Kt;R.setAttribute("position",new mt(E,x)),R.setAttribute("uv",new mt(T,m)),R.setAttribute("faceIndex",new mt(v,f)),e.push(R),i>ys&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ou(s,e,t){let n=new Mn(s,e,t);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Hm(s,e,t){let n=new Float32Array(Pi),i=new L(0,1,0);return new fn({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function au(){return new fn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function cu(){return new fn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function zc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Gm(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===vo||l===Mo,h=l===Ti||l===Ei;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new aa(s)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(t===null&&(t=new aa(s)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Wm(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&es("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Xm(s,e,t,n){let i={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],s.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let E=p.array;x=p.version;for(let T=0,v=E.length;T<v;T+=3){let R=E[T+0],w=E[T+1],C=E[T+2];d.push(R,w,w,C,C,R)}}else if(g!==void 0){let E=g.array;x=g.version;for(let T=0,v=E.length/3-1;T<v;T+=3){let R=T+0,w=T+1,C=T+2;d.push(R,w,w,C,C,R)}}else return;let m=new(vc(d)?zs:Bs)(d,1);m.version=x;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function qm(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){s.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,r,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let E=0;E<g;E++)f+=p[E]*x[E];t.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ym(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Zm(s,e,t){let n=new WeakMap,i=new qe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let S=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],T=0;p===!0&&(T=1),g===!0&&(T=2),x===!0&&(T=3);let v=a.attributes.position.count*T,R=1;v>e.maxTextureSize&&(R=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*R*4*u),C=new Fs(w,v,R,u);C.type=nn,C.needsUpdate=!0;let U=T*4;for(let M=0;M<u;M++){let I=m[M],k=f[M],V=E[M],q=v*R*4*M;for(let Z=0;Z<I.count;Z++){let X=Z*U;p===!0&&(i.fromBufferAttribute(I,Z),w[q+X+0]=i.x,w[q+X+1]=i.y,w[q+X+2]=i.z,w[q+X+3]=0),g===!0&&(i.fromBufferAttribute(k,Z),w[q+X+4]=i.x,w[q+X+5]=i.y,w[q+X+6]=i.z,w[q+X+7]=0),x===!0&&(i.fromBufferAttribute(V,Z),w[q+X+8]=i.x,w[q+X+9]=i.y,w[q+X+10]=i.z,w[q+X+11]=V.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Ee(v,R)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Km(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(i.get(u)!==c&&(e.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var wu=new gt,lu=new $s(1,1),Ru=new Fs,Cu=new $r,Iu=new Vs,hu=[],uu=[],du=new Float32Array(16),fu=new Float32Array(9),pu=new Float32Array(4);function Ms(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=hu[i];if(r===void 0&&(r=new Float32Array(i),hu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function yt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function la(s,e){let t=uu[e];t===void 0&&(t=new Int32Array(e),uu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Jm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function $m(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2fv(this.addr,e),yt(t,e)}}function jm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xt(t,e))return;s.uniform3fv(this.addr,e),yt(t,e)}}function Qm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4fv(this.addr,e),yt(t,e)}}function eg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;pu.set(n),s.uniformMatrix2fv(this.addr,!1,pu),yt(t,n)}}function tg(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;fu.set(n),s.uniformMatrix3fv(this.addr,!1,fu),yt(t,n)}}function ng(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(xt(t,n))return;du.set(n),s.uniformMatrix4fv(this.addr,!1,du),yt(t,n)}}function ig(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function sg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2iv(this.addr,e),yt(t,e)}}function rg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3iv(this.addr,e),yt(t,e)}}function og(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4iv(this.addr,e),yt(t,e)}}function ag(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function cg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xt(t,e))return;s.uniform2uiv(this.addr,e),yt(t,e)}}function lg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xt(t,e))return;s.uniform3uiv(this.addr,e),yt(t,e)}}function hg(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xt(t,e))return;s.uniform4uiv(this.addr,e),yt(t,e)}}function ug(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(lu.compareFunction=_c,r=lu):r=wu,t.setTexture2D(e||r,i)}function dg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Cu,i)}function fg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Iu,i)}function pg(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ru,i)}function mg(s){switch(s){case 5126:return Jm;case 35664:return $m;case 35665:return jm;case 35666:return Qm;case 35674:return eg;case 35675:return tg;case 35676:return ng;case 5124:case 35670:return ig;case 35667:case 35671:return sg;case 35668:case 35672:return rg;case 35669:case 35673:return og;case 5125:return ag;case 36294:return cg;case 36295:return lg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return fg;case 36289:case 36303:case 36311:case 36292:return pg}}function gg(s,e){s.uniform1fv(this.addr,e)}function _g(s,e){let t=Ms(e,this.size,2);s.uniform2fv(this.addr,t)}function xg(s,e){let t=Ms(e,this.size,3);s.uniform3fv(this.addr,t)}function yg(s,e){let t=Ms(e,this.size,4);s.uniform4fv(this.addr,t)}function vg(s,e){let t=Ms(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Mg(s,e){let t=Ms(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Sg(s,e){let t=Ms(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function bg(s,e){s.uniform1iv(this.addr,e)}function Tg(s,e){s.uniform2iv(this.addr,e)}function Eg(s,e){s.uniform3iv(this.addr,e)}function Ag(s,e){s.uniform4iv(this.addr,e)}function wg(s,e){s.uniform1uiv(this.addr,e)}function Rg(s,e){s.uniform2uiv(this.addr,e)}function Cg(s,e){s.uniform3uiv(this.addr,e)}function Ig(s,e){s.uniform4uiv(this.addr,e)}function Pg(s,e,t){let n=this.cache,i=e.length,r=la(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||wu,r[o])}function Lg(s,e,t){let n=this.cache,i=e.length,r=la(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Cu,r[o])}function Dg(s,e,t){let n=this.cache,i=e.length,r=la(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Iu,r[o])}function Ng(s,e,t){let n=this.cache,i=e.length,r=la(t,i);xt(n,r)||(s.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ru,r[o])}function Ug(s){switch(s){case 5126:return gg;case 35664:return _g;case 35665:return xg;case 35666:return yg;case 35674:return vg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return Tg;case 35668:case 35672:return Eg;case 35669:case 35673:return Ag;case 5125:return wg;case 36294:return Rg;case 36295:return Cg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ng}}var Pc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}},Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ug(t.type)}},Dc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function mu(s,e){s.seq.push(e),s.map[e.id]=e}function Og(s,e,t){let n=s.name,i=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),o=Ic.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){mu(t,c===void 0?new Pc(a,s,e):new Lc(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Dc(a),mu(t,u)),t=u}}}var vs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Og(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function gu(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Fg=37297,Bg=0;function zg(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var _u=new Oe;function kg(s){Ge._getMatrix(_u,Ge.workingColorSpace,s);let e=`mat3( ${_u.elements.map(t=>t.toFixed(4))} )`;switch(Ge.getTransfer(s)){case Us:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function xu(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+zg(s.getShaderSource(e),a)}else return r}function Vg(s,e){let t=kg(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hg(s,e){let t;switch(e){case Dh:t="Linear";break;case Nh:t="Reinhard";break;case Uh:t="Cineon";break;case yo:t="ACESFilmic";break;case Fh:t="AgX";break;case Bh:t="Neutral";break;case Oh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oa=new L;function Gg(){Ge.getLuminanceCoefficients(oa);let s=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function Xg(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qg(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function mr(s){return s!==""}function yu(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nc(s){return s.replace(Yg,Kg)}var Zg=new Map;function Kg(s,e){let t=ze[e];if(t===void 0){let n=Zg.get(e);if(n!==void 0)t=ze[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Nc(t)}var Jg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mu(s){return s.replace(Jg,$g)}function $g(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Su(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function jg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===dh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function Qg(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ti:case Ei:e="ENVMAP_TYPE_CUBE";break;case lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ei:e="ENVMAP_MODE_REFRACTION";break}return e}function t_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case oc:e="ENVMAP_BLENDING_MULTIPLY";break;case Ph:e="ENVMAP_BLENDING_MIX";break;case Lh:e="ENVMAP_BLENDING_ADD";break}return e}function n_(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function i_(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=jg(t),c=Qg(t),h=e_(t),u=t_(t),d=n_(t),p=Wg(t),g=Xg(r),x=i.createProgram(),m,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(mr).join(`
`),f.length>0&&(f+=`
`)):(m=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),f=[Su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Gn?"#define TONE_MAPPING":"",t.toneMapping!==Gn?ze.tonemapping_pars_fragment:"",t.toneMapping!==Gn?Hg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,Vg("linearToOutputTexel",t.outputColorSpace),Gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(mr).join(`
`)),o=Nc(o),o=yu(o,t),o=vu(o,t),a=Nc(a),a=yu(a,t),a=vu(a,t),o=Mu(o),a=Mu(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===xc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let T=E+m+o,v=E+f+a,R=gu(i,i.VERTEX_SHADER,T),w=gu(i,i.FRAGMENT_SHADER,v);i.attachShader(x,R),i.attachShader(x,w),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function C(I){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(x)||"",V=i.getShaderInfoLog(R)||"",q=i.getShaderInfoLog(w)||"",Z=k.trim(),X=V.trim(),ie=q.trim(),H=!0,F=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,R,w);else{let J=xu(i,R,"vertex"),he=xu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+Z+`
`+J+`
`+he)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||ie==="")&&(F=!1);F&&(I.diagnostics={runnable:H,programLog:Z,vertexShader:{log:X,prefix:m},fragmentShader:{log:ie,prefix:f}})}i.deleteShader(R),i.deleteShader(w),U=new vs(i,x),S=qg(i,x)}let U;this.getUniforms=function(){return U===void 0&&C(this),U};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Fg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bg++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=w,this}var s_=0,Uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Oc(e),t.set(e,n)),n}},Oc=class{constructor(e){this.id=s_++,this.code=e,this.usedTimes=0}};function r_(s,e,t,n,i,r,o){let a=new ns,l=new Uc,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,I,k,V){let q=k.fog,Z=V.geometry,X=S.isMeshStandardMaterial?k.environment:null,ie=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),H=ie&&ie.mapping===lr?ie.image.height:null,F=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let J=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,he=J!==void 0?J.length:0,Pe=0;Z.morphAttributes.position!==void 0&&(Pe=1),Z.morphAttributes.normal!==void 0&&(Pe=2),Z.morphAttributes.color!==void 0&&(Pe=3);let $e,et,Ye,Y;if(F){let Ze=Rn[F];$e=Ze.vertexShader,et=Ze.fragmentShader}else $e=S.vertexShader,et=S.fragmentShader,l.update(S),Ye=l.getVertexShaderID(S),Y=l.getFragmentShaderID(S);let j=s.getRenderTarget(),fe=s.state.buffers.depth.getReversed(),Le=V.isInstancedMesh===!0,Se=V.isBatchedMesh===!0,We=!!S.map,wt=!!S.matcap,A=!!ie,rt=!!S.aoMap,Ne=!!S.lightMap,Ce=!!S.bumpMap,ge=!!S.normalMap,ot=!!S.displacementMap,_e=!!S.emissiveMap,Be=!!S.metalnessMap,Mt=!!S.roughnessMap,ut=S.anisotropy>0,b=S.clearcoat>0,_=S.dispersion>0,O=S.iridescence>0,W=S.sheen>0,$=S.transmission>0,G=ut&&!!S.anisotropyMap,Me=b&&!!S.clearcoatMap,se=b&&!!S.clearcoatNormalMap,xe=b&&!!S.clearcoatRoughnessMap,ye=O&&!!S.iridescenceMap,te=O&&!!S.iridescenceThicknessMap,le=W&&!!S.sheenColorMap,we=W&&!!S.sheenRoughnessMap,ve=!!S.specularMap,ae=!!S.specularColorMap,Fe=!!S.specularIntensityMap,P=$&&!!S.transmissionMap,ne=$&&!!S.thicknessMap,re=!!S.gradientMap,de=!!S.alphaMap,Q=S.alphaTest>0,K=!!S.alphaHash,me=!!S.extensions,De=Gn;S.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(De=s.toneMapping);let it={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:$e,fragmentShader:et,defines:S.defines,customVertexShaderID:Ye,customFragmentShaderID:Y,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Se,batchingColor:Se&&V._colorsTexture!==null,instancing:Le,instancingColor:Le&&V.instanceColor!==null,instancingMorph:Le&&V.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?s.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Et,alphaToCoverage:!!S.alphaToCoverage,map:We,matcap:wt,envMap:A,envMapMode:A&&ie.mapping,envMapCubeUVHeight:H,aoMap:rt,lightMap:Ne,bumpMap:Ce,normalMap:ge,displacementMap:d&&ot,emissiveMap:_e,normalMapObjectSpace:ge&&S.normalMapType===Gh,normalMapTangentSpace:ge&&S.normalMapType===gc,metalnessMap:Be,roughnessMap:Mt,anisotropy:ut,anisotropyMap:G,clearcoat:b,clearcoatMap:Me,clearcoatNormalMap:se,clearcoatRoughnessMap:xe,dispersion:_,iridescence:O,iridescenceMap:ye,iridescenceThicknessMap:te,sheen:W,sheenColorMap:le,sheenRoughnessMap:we,specularMap:ve,specularColorMap:ae,specularIntensityMap:Fe,transmission:$,transmissionMap:P,thicknessMap:ne,gradientMap:re,opaque:S.transparent===!1&&S.blending===fi&&S.alphaToCoverage===!1,alphaMap:de,alphaTest:Q,alphaHash:K,combine:S.combine,mapUv:We&&x(S.map.channel),aoMapUv:rt&&x(S.aoMap.channel),lightMapUv:Ne&&x(S.lightMap.channel),bumpMapUv:Ce&&x(S.bumpMap.channel),normalMapUv:ge&&x(S.normalMap.channel),displacementMapUv:ot&&x(S.displacementMap.channel),emissiveMapUv:_e&&x(S.emissiveMap.channel),metalnessMapUv:Be&&x(S.metalnessMap.channel),roughnessMapUv:Mt&&x(S.roughnessMap.channel),anisotropyMapUv:G&&x(S.anisotropyMap.channel),clearcoatMapUv:Me&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:le&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(S.sheenRoughnessMap.channel),specularMapUv:ve&&x(S.specularMap.channel),specularColorMapUv:ae&&x(S.specularColorMap.channel),specularIntensityMapUv:Fe&&x(S.specularIntensityMap.channel),transmissionMapUv:P&&x(S.transmissionMap.channel),thicknessMapUv:ne&&x(S.thicknessMap.channel),alphaMapUv:de&&x(S.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(ge||ut),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Z.attributes.uv&&(We||de),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:V.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Pe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:De,decodeVideoTexture:We&&S.map.isVideoTexture===!0&&Ge.getTransfer(S.map.colorSpace)===Je,decodeVideoTextureEmissive:_e&&S.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(S.emissiveMap.colorSpace)===Je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===tn,flipSided:S.side===Ut,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:me&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&S.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return it.vertexUv1s=c.has(1),it.vertexUv2s=c.has(2),it.vertexUv3s=c.has(3),c.clear(),it}function f(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(E(M,S),T(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function E(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function T(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let M=g[S.type],I;if(M){let k=Rn[M];I=eu.clone(k.uniforms)}else I=S.uniforms;return I}function R(S,M){let I;for(let k=0,V=h.length;k<V;k++){let q=h[k];if(q.cacheKey===M){I=q,++I.usedTimes;break}}return I===void 0&&(I=new i_(s,M,S,r),h.push(I)),I}function w(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function C(S){l.remove(S)}function U(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:R,releaseProgram:w,releaseShaderCache:C,programs:h,dispose:U}}function o_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function a_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function bu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Tu(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,p,g,x,m){let f=s[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},s[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||a_),n.length>1&&n.sort(d||bu),i.length>1&&i.sort(d||bu)}function h(){for(let u=e,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:h,sort:c}}function c_(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Tu,s.set(n,[o])):i>=r.length?(o=new Tu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function l_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Re};break;case"SpotLight":t={position:new L,direction:new L,color:new Re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Re,groundColor:new Re};break;case"RectAreaLight":t={color:new Re,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function h_(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var u_=0;function d_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function f_(s){let e=new l_,t=h_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);let i=new L,r=new Ue,o=new Ue;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,E=0,T=0,v=0,R=0,w=0,C=0;c.sort(d_);for(let S=0,M=c.length;S<M;S++){let I=c[S],k=I.color,V=I.intensity,q=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=k.r*V,u+=k.g*V,d+=k.b*V;else if(I.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(I.sh.coefficients[X],V);C++}else if(I.isDirectionalLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ie=I.shadow,H=t.get(I);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=I.shadow.matrix,E++}n.directional[p]=X,p++}else if(I.isSpotLight){let X=e.get(I);X.position.setFromMatrixPosition(I.matrixWorld),X.color.copy(k).multiplyScalar(V),X.distance=q,X.coneCos=Math.cos(I.angle),X.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),X.decay=I.decay,n.spot[x]=X;let ie=I.shadow;if(I.map&&(n.spotLightMap[R]=I.map,R++,ie.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[x]=ie.matrix,I.castShadow){let H=t.get(I);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=Z,v++}x++}else if(I.isRectAreaLight){let X=e.get(I);X.color.copy(k).multiplyScalar(V),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=X,m++}else if(I.isPointLight){let X=e.get(I);if(X.color.copy(I.color).multiplyScalar(I.intensity),X.distance=I.distance,X.decay=I.decay,I.castShadow){let ie=I.shadow,H=t.get(I);H.shadowIntensity=ie.intensity,H.shadowBias=ie.bias,H.shadowNormalBias=ie.normalBias,H.shadowRadius=ie.radius,H.shadowMapSize=ie.mapSize,H.shadowCameraNear=ie.camera.near,H.shadowCameraFar=ie.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=X,g++}else if(I.isHemisphereLight){let X=e.get(I);X.skyColor.copy(I.color).multiplyScalar(V),X.groundColor.copy(I.groundColor).multiplyScalar(V),n.hemi[f]=X,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=oe.LTC_FLOAT_1,n.rectAreaLTC2=oe.LTC_FLOAT_2):(n.rectAreaLTC1=oe.LTC_HALF_1,n.rectAreaLTC2=oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==p||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==f||U.numDirectionalShadows!==E||U.numPointShadows!==T||U.numSpotShadows!==v||U.numSpotMaps!==R||U.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+R-w,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,U.directionalLength=p,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=f,U.numDirectionalShadows=E,U.numPointShadows=T,U.numSpotShadows=v,U.numSpotMaps=R,U.numLightProbes=C,n.version=u_++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,E=c.length;f<E;f++){let T=c[f];if(T.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(T.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){let v=n.point[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),d++}else if(T.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function Eu(s){let e=new f_(s),t=[],n=[];function i(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function p_(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Eu(s),e.set(i,[a])):r>=o.length?(a=new Eu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function __(s,e,t){let n=new cs,i=new Ee,r=new Ee,o=new qe,a=new no({depthPacking:Hh}),l=new io,c={},h=t.maxTextureSize,u={[un]:Ut,[Ut]:un,[tn]:tn},d=new fn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new Kt;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new _t(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let f=this.type;this.render=function(w,C,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=s.getRenderTarget(),M=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Hn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let V=f!==wn&&this.type===wn,q=f===wn&&this.type!==wn;for(let Z=0,X=w.length;Z<X;Z++){let ie=w[Z],H=ie.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);let F=H.getFrameExtents();if(i.multiply(F),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/F.x),i.x=r.x*F.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/F.y),i.y=r.y*F.y,H.mapSize.y=r.y)),H.map===null||V===!0||q===!0){let he=this.type!==wn?{minFilter:Tt,magFilter:Tt}:{};H.map!==null&&H.map.dispose(),H.map=new Mn(i.x,i.y,he),H.map.texture.name=ie.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();let J=H.getViewportCount();for(let he=0;he<J;he++){let Pe=H.getViewport(he);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),k.viewport(o),H.updateMatrices(ie,he),n=H.getFrustum(),v(C,U,H.camera,ie,this.type)}H.isPointLightShadow!==!0&&this.type===wn&&E(H,U),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,I)};function E(w,C){let U=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(C,null,U,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(C,null,U,p,x,null)}function T(w,C,U,S){let M=null,I=U.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=U.isPointLight===!0?l:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let k=M.uuid,V=C.uuid,q=c[k];q===void 0&&(q={},c[k]=q);let Z=q[V];Z===void 0&&(Z=M.clone(),q[V]=Z,C.addEventListener("dispose",R)),M=Z}if(M.visible=C.visible,M.wireframe=C.wireframe,S===wn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:u[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let k=s.properties.get(M);k.light=U}return M}function v(w,C,U,S,M){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===wn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,w.matrixWorld);let V=e.update(w),q=w.material;if(Array.isArray(q)){let Z=V.groups;for(let X=0,ie=Z.length;X<ie;X++){let H=Z[X],F=q[H.materialIndex];if(F&&F.visible){let J=T(w,F,S,M);w.onBeforeShadow(s,w,C,U,V,J,H),s.renderBufferDirect(U,null,V,J,w,H),w.onAfterShadow(s,w,C,U,V,J,H)}}}else if(q.visible){let Z=T(w,q,S,M);w.onBeforeShadow(s,w,C,U,V,Z,null),s.renderBufferDirect(U,null,V,Z,w,null),w.onAfterShadow(s,w,C,U,V,Z,null)}}let k=w.children;for(let V=0,q=k.length;V<q;V++)v(k[V],C,U,S,M)}function R(w){w.target.removeEventListener("dispose",R);for(let U in c){let S=c[U],M=w.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var x_={[uo]:fo,[po]:_o,[mo]:xo,[pi]:go,[fo]:uo,[_o]:po,[xo]:mo,[go]:pi};function y_(s,e){function t(){let P=!1,ne=new qe,re=null,de=new qe(0,0,0,0);return{setMask:function(Q){re!==Q&&!P&&(s.colorMask(Q,Q,Q,Q),re=Q)},setLocked:function(Q){P=Q},setClear:function(Q,K,me,De,it){it===!0&&(Q*=De,K*=De,me*=De),ne.set(Q,K,me,De),de.equals(ne)===!1&&(s.clearColor(Q,K,me,De),de.copy(ne))},reset:function(){P=!1,re=null,de.set(-1,0,0,0)}}}function n(){let P=!1,ne=!1,re=null,de=null,Q=null;return{setReversed:function(K){if(ne!==K){let me=e.get("EXT_clip_control");K?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),ne=K;let De=Q;Q=null,this.setClear(De)}},getReversed:function(){return ne},setTest:function(K){K?j(s.DEPTH_TEST):fe(s.DEPTH_TEST)},setMask:function(K){re!==K&&!P&&(s.depthMask(K),re=K)},setFunc:function(K){if(ne&&(K=x_[K]),de!==K){switch(K){case uo:s.depthFunc(s.NEVER);break;case fo:s.depthFunc(s.ALWAYS);break;case po:s.depthFunc(s.LESS);break;case pi:s.depthFunc(s.LEQUAL);break;case mo:s.depthFunc(s.EQUAL);break;case go:s.depthFunc(s.GEQUAL);break;case _o:s.depthFunc(s.GREATER);break;case xo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}de=K}},setLocked:function(K){P=K},setClear:function(K){Q!==K&&(ne&&(K=1-K),s.clearDepth(K),Q=K)},reset:function(){P=!1,re=null,de=null,Q=null,ne=!1}}}function i(){let P=!1,ne=null,re=null,de=null,Q=null,K=null,me=null,De=null,it=null;return{setTest:function(Ze){P||(Ze?j(s.STENCIL_TEST):fe(s.STENCIL_TEST))},setMask:function(Ze){ne!==Ze&&!P&&(s.stencilMask(Ze),ne=Ze)},setFunc:function(Ze,In,_n){(re!==Ze||de!==In||Q!==_n)&&(s.stencilFunc(Ze,In,_n),re=Ze,de=In,Q=_n)},setOp:function(Ze,In,_n){(K!==Ze||me!==In||De!==_n)&&(s.stencilOp(Ze,In,_n),K=Ze,me=In,De=_n)},setLocked:function(Ze){P=Ze},setClear:function(Ze){it!==Ze&&(s.clearStencil(Ze),it=Ze)},reset:function(){P=!1,ne=null,re=null,de=null,Q=null,K=null,me=null,De=null,it=null}}}let r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,E=null,T=null,v=null,R=null,w=null,C=new Re(0,0,0),U=0,S=!1,M=null,I=null,k=null,V=null,q=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,ie=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=ie>=1):H.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=ie>=2);let F=null,J={},he=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),$e=new qe().fromArray(he),et=new qe().fromArray(Pe);function Ye(P,ne,re,de){let Q=new Uint8Array(4),K=s.createTexture();s.bindTexture(P,K),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let me=0;me<re;me++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(ne,0,s.RGBA,1,1,de,0,s.RGBA,s.UNSIGNED_BYTE,Q):s.texImage2D(ne+me,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Q);return K}let Y={};Y[s.TEXTURE_2D]=Ye(s.TEXTURE_2D,s.TEXTURE_2D,1),Y[s.TEXTURE_CUBE_MAP]=Ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[s.TEXTURE_2D_ARRAY]=Ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Y[s.TEXTURE_3D]=Ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),j(s.DEPTH_TEST),o.setFunc(pi),Ce(!1),ge(tc),j(s.CULL_FACE),rt(Hn);function j(P){h[P]!==!0&&(s.enable(P),h[P]=!0)}function fe(P){h[P]!==!1&&(s.disable(P),h[P]=!1)}function Le(P,ne){return u[P]!==ne?(s.bindFramebuffer(P,ne),u[P]=ne,P===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ne),P===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ne),!0):!1}function Se(P,ne){let re=p,de=!1;if(P){re=d.get(ne),re===void 0&&(re=[],d.set(ne,re));let Q=P.textures;if(re.length!==Q.length||re[0]!==s.COLOR_ATTACHMENT0){for(let K=0,me=Q.length;K<me;K++)re[K]=s.COLOR_ATTACHMENT0+K;re.length=Q.length,de=!0}}else re[0]!==s.BACK&&(re[0]=s.BACK,de=!0);de&&s.drawBuffers(re)}function We(P){return g!==P?(s.useProgram(P),g=P,!0):!1}let wt={[Qn]:s.FUNC_ADD,[ph]:s.FUNC_SUBTRACT,[mh]:s.FUNC_REVERSE_SUBTRACT};wt[gh]=s.MIN,wt[_h]=s.MAX;let A={[xh]:s.ZERO,[yh]:s.ONE,[vh]:s.SRC_COLOR,[qr]:s.SRC_ALPHA,[Ah]:s.SRC_ALPHA_SATURATE,[Th]:s.DST_COLOR,[Sh]:s.DST_ALPHA,[Mh]:s.ONE_MINUS_SRC_COLOR,[Yr]:s.ONE_MINUS_SRC_ALPHA,[Eh]:s.ONE_MINUS_DST_COLOR,[bh]:s.ONE_MINUS_DST_ALPHA,[wh]:s.CONSTANT_COLOR,[Rh]:s.ONE_MINUS_CONSTANT_COLOR,[Ch]:s.CONSTANT_ALPHA,[Ih]:s.ONE_MINUS_CONSTANT_ALPHA};function rt(P,ne,re,de,Q,K,me,De,it,Ze){if(P===Hn){x===!0&&(fe(s.BLEND),x=!1);return}if(x===!1&&(j(s.BLEND),x=!0),P!==fh){if(P!==m||Ze!==S){if((f!==Qn||v!==Qn)&&(s.blendEquation(s.FUNC_ADD),f=Qn,v=Qn),Ze)switch(P){case fi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ic:s.blendFunc(s.ONE,s.ONE);break;case sc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case fi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ic:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case sc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}E=null,T=null,R=null,w=null,C.set(0,0,0),U=0,m=P,S=Ze}return}Q=Q||ne,K=K||re,me=me||de,(ne!==f||Q!==v)&&(s.blendEquationSeparate(wt[ne],wt[Q]),f=ne,v=Q),(re!==E||de!==T||K!==R||me!==w)&&(s.blendFuncSeparate(A[re],A[de],A[K],A[me]),E=re,T=de,R=K,w=me),(De.equals(C)===!1||it!==U)&&(s.blendColor(De.r,De.g,De.b,it),C.copy(De),U=it),m=P,S=!1}function Ne(P,ne){P.side===tn?fe(s.CULL_FACE):j(s.CULL_FACE);let re=P.side===Ut;ne&&(re=!re),Ce(re),P.blending===fi&&P.transparent===!1?rt(Hn):rt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),o.setFunc(P.depthFunc),o.setTest(P.depthTest),o.setMask(P.depthWrite),r.setMask(P.colorWrite);let de=P.stencilWrite;a.setTest(de),de&&(a.setMask(P.stencilWriteMask),a.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),a.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),_e(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?j(s.SAMPLE_ALPHA_TO_COVERAGE):fe(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(P){M!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),M=P)}function ge(P){P!==hh?(j(s.CULL_FACE),P!==I&&(P===tc?s.cullFace(s.BACK):P===uh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):fe(s.CULL_FACE),I=P}function ot(P){P!==k&&(X&&s.lineWidth(P),k=P)}function _e(P,ne,re){P?(j(s.POLYGON_OFFSET_FILL),(V!==ne||q!==re)&&(s.polygonOffset(ne,re),V=ne,q=re)):fe(s.POLYGON_OFFSET_FILL)}function Be(P){P?j(s.SCISSOR_TEST):fe(s.SCISSOR_TEST)}function Mt(P){P===void 0&&(P=s.TEXTURE0+Z-1),F!==P&&(s.activeTexture(P),F=P)}function ut(P,ne,re){re===void 0&&(F===null?re=s.TEXTURE0+Z-1:re=F);let de=J[re];de===void 0&&(de={type:void 0,texture:void 0},J[re]=de),(de.type!==P||de.texture!==ne)&&(F!==re&&(s.activeTexture(re),F=re),s.bindTexture(P,ne||Y[P]),de.type=P,de.texture=ne)}function b(){let P=J[F];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function _(){try{s.compressedTexImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function O(){try{s.compressedTexImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function W(){try{s.texSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{s.texSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function G(){try{s.compressedTexSubImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Me(){try{s.compressedTexSubImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function se(){try{s.texStorage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xe(){try{s.texStorage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ye(){try{s.texImage2D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function te(){try{s.texImage3D(...arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function le(P){$e.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),$e.copy(P))}function we(P){et.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),et.copy(P))}function ve(P,ne){let re=c.get(ne);re===void 0&&(re=new WeakMap,c.set(ne,re));let de=re.get(P);de===void 0&&(de=s.getUniformBlockIndex(ne,P.name),re.set(P,de))}function ae(P,ne){let de=c.get(ne).get(P);l.get(ne)!==de&&(s.uniformBlockBinding(ne,de,P.__bindingPointIndex),l.set(ne,de))}function Fe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},F=null,J={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,E=null,T=null,v=null,R=null,w=null,C=new Re(0,0,0),U=0,S=!1,M=null,I=null,k=null,V=null,q=null,$e.set(0,0,s.canvas.width,s.canvas.height),et.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:j,disable:fe,bindFramebuffer:Le,drawBuffers:Se,useProgram:We,setBlending:rt,setMaterial:Ne,setFlipSided:Ce,setCullFace:ge,setLineWidth:ot,setPolygonOffset:_e,setScissorTest:Be,activeTexture:Mt,bindTexture:ut,unbindTexture:b,compressedTexImage2D:_,compressedTexImage3D:O,texImage2D:ye,texImage3D:te,updateUBOMapping:ve,uniformBlockBinding:ae,texStorage2D:se,texStorage3D:xe,texSubImage2D:W,texSubImage3D:$,compressedTexSubImage2D:G,compressedTexSubImage3D:Me,scissor:le,viewport:we,reset:Fe}}function v_(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,_){return p?new OffscreenCanvas(b,_):Qi("canvas")}function x(b,_,O){let W=1,$=ut(b);if(($.width>O||$.height>O)&&(W=O/Math.max($.width,$.height)),W<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let G=Math.floor(W*$.width),Me=Math.floor(W*$.height);u===void 0&&(u=g(G,Me));let se=_?g(G,Me):u;return se.width=G,se.height=Me,se.getContext("2d").drawImage(b,0,0,G,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+G+"x"+Me+")."),se}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),b;return b}function m(b){return b.generateMipmaps}function f(b){s.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(b,_,O,W,$=!1){if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let G=_;if(_===s.RED&&(O===s.FLOAT&&(G=s.R32F),O===s.HALF_FLOAT&&(G=s.R16F),O===s.UNSIGNED_BYTE&&(G=s.R8)),_===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(G=s.R8UI),O===s.UNSIGNED_SHORT&&(G=s.R16UI),O===s.UNSIGNED_INT&&(G=s.R32UI),O===s.BYTE&&(G=s.R8I),O===s.SHORT&&(G=s.R16I),O===s.INT&&(G=s.R32I)),_===s.RG&&(O===s.FLOAT&&(G=s.RG32F),O===s.HALF_FLOAT&&(G=s.RG16F),O===s.UNSIGNED_BYTE&&(G=s.RG8)),_===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(G=s.RG8UI),O===s.UNSIGNED_SHORT&&(G=s.RG16UI),O===s.UNSIGNED_INT&&(G=s.RG32UI),O===s.BYTE&&(G=s.RG8I),O===s.SHORT&&(G=s.RG16I),O===s.INT&&(G=s.RG32I)),_===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(G=s.RGB8UI),O===s.UNSIGNED_SHORT&&(G=s.RGB16UI),O===s.UNSIGNED_INT&&(G=s.RGB32UI),O===s.BYTE&&(G=s.RGB8I),O===s.SHORT&&(G=s.RGB16I),O===s.INT&&(G=s.RGB32I)),_===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(G=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(G=s.RGBA16UI),O===s.UNSIGNED_INT&&(G=s.RGBA32UI),O===s.BYTE&&(G=s.RGBA8I),O===s.SHORT&&(G=s.RGBA16I),O===s.INT&&(G=s.RGBA32I)),_===s.RGB&&(O===s.UNSIGNED_INT_5_9_9_9_REV&&(G=s.RGB9_E5),O===s.UNSIGNED_INT_10F_11F_11F_REV&&(G=s.R11F_G11F_B10F)),_===s.RGBA){let Me=$?Us:Ge.getTransfer(W);O===s.FLOAT&&(G=s.RGBA32F),O===s.HALF_FLOAT&&(G=s.RGBA16F),O===s.UNSIGNED_BYTE&&(G=Me===Je?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(G=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(G=s.RGB5_A1)}return(G===s.R16F||G===s.R32F||G===s.RG16F||G===s.RG32F||G===s.RGBA16F||G===s.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function v(b,_){let O;return b?_===null||_===si||_===ms?O=s.DEPTH24_STENCIL8:_===nn?O=s.DEPTH32F_STENCIL8:_===fs&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===si||_===ms?O=s.DEPTH_COMPONENT24:_===nn?O=s.DEPTH_COMPONENT32F:_===fs&&(O=s.DEPTH_COMPONENT16),O}function R(b,_){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==Tt&&b.minFilter!==Dt?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function w(b){let _=b.target;_.removeEventListener("dispose",w),U(_),_.isVideoTexture&&h.delete(_)}function C(b){let _=b.target;_.removeEventListener("dispose",C),M(_)}function U(b){let _=n.get(b);if(_.__webglInit===void 0)return;let O=b.source,W=d.get(O);if(W){let $=W[_.__cacheKey];$.usedTimes--,$.usedTimes===0&&S(b),Object.keys(W).length===0&&d.delete(O)}n.remove(b)}function S(b){let _=n.get(b);s.deleteTexture(_.__webglTexture);let O=b.source,W=d.get(O);delete W[_.__cacheKey],o.memory.textures--}function M(b){let _=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let $=0;$<_.__webglFramebuffer[W].length;$++)s.deleteFramebuffer(_.__webglFramebuffer[W][$]);else s.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)s.deleteFramebuffer(_.__webglFramebuffer[W]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let O=b.textures;for(let W=0,$=O.length;W<$;W++){let G=n.get(O[W]);G.__webglTexture&&(s.deleteTexture(G.__webglTexture),o.memory.textures--),n.remove(O[W])}n.remove(b)}let I=0;function k(){I=0}function V(){let b=I;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),I+=1,b}function q(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function Z(b,_){let O=n.get(b);if(b.isVideoTexture&&Be(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&O.__version!==b.version){let W=b.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,b,_);return}}else b.isExternalTexture&&(O.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+_)}function X(b,_){let O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Y(O,b,_);return}t.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+_)}function ie(b,_){let O=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){Y(O,b,_);return}t.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+_)}function H(b,_){let O=n.get(b);if(b.version>0&&O.__version!==b.version){j(O,b,_);return}t.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+_)}let F={[ei]:s.REPEAT,[xn]:s.CLAMP_TO_EDGE,[$i]:s.MIRRORED_REPEAT},J={[Tt]:s.NEAREST,[So]:s.NEAREST_MIPMAP_NEAREST,[Ai]:s.NEAREST_MIPMAP_LINEAR,[Dt]:s.LINEAR,[ds]:s.LINEAR_MIPMAP_NEAREST,[mn]:s.LINEAR_MIPMAP_LINEAR},he={[Wh]:s.NEVER,[Jh]:s.ALWAYS,[Xh]:s.LESS,[_c]:s.LEQUAL,[qh]:s.EQUAL,[Kh]:s.GEQUAL,[Yh]:s.GREATER,[Zh]:s.NOTEQUAL};function Pe(b,_){if(_.type===nn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Dt||_.magFilter===ds||_.magFilter===Ai||_.magFilter===mn||_.minFilter===Dt||_.minFilter===ds||_.minFilter===Ai||_.minFilter===mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,F[_.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,F[_.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,F[_.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,J[_.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,J[_.minFilter]),_.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,he[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Tt||_.minFilter!==Ai&&_.minFilter!==mn||_.type===nn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");s.texParameterf(b,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,i.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function $e(b,_){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",w));let W=_.source,$=d.get(W);$===void 0&&($={},d.set(W,$));let G=q(_);if(G!==b.__cacheKey){$[G]===void 0&&($[G]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),$[G].usedTimes++;let Me=$[b.__cacheKey];Me!==void 0&&($[b.__cacheKey].usedTimes--,Me.usedTimes===0&&S(_)),b.__cacheKey=G,b.__webglTexture=$[G].texture}return O}function et(b,_,O){return Math.floor(Math.floor(b/O)/_)}function Ye(b,_,O,W){let G=b.updateRanges;if(G.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,O,W,_.data);else{G.sort((te,le)=>te.start-le.start);let Me=0;for(let te=1;te<G.length;te++){let le=G[Me],we=G[te],ve=le.start+le.count,ae=et(we.start,_.width,4),Fe=et(le.start,_.width,4);we.start<=ve+1&&ae===Fe&&et(we.start+we.count-1,_.width,4)===ae?le.count=Math.max(le.count,we.start+we.count-le.start):(++Me,G[Me]=we)}G.length=Me+1;let se=s.getParameter(s.UNPACK_ROW_LENGTH),xe=s.getParameter(s.UNPACK_SKIP_PIXELS),ye=s.getParameter(s.UNPACK_SKIP_ROWS);s.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let te=0,le=G.length;te<le;te++){let we=G[te],ve=Math.floor(we.start/4),ae=Math.ceil(we.count/4),Fe=ve%_.width,P=Math.floor(ve/_.width),ne=ae,re=1;s.pixelStorei(s.UNPACK_SKIP_PIXELS,Fe),s.pixelStorei(s.UNPACK_SKIP_ROWS,P),t.texSubImage2D(s.TEXTURE_2D,0,Fe,P,ne,re,O,W,_.data)}b.clearUpdateRanges(),s.pixelStorei(s.UNPACK_ROW_LENGTH,se),s.pixelStorei(s.UNPACK_SKIP_PIXELS,xe),s.pixelStorei(s.UNPACK_SKIP_ROWS,ye)}}function Y(b,_,O){let W=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(W=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(W=s.TEXTURE_3D);let $=$e(b,_),G=_.source;t.bindTexture(W,b.__webglTexture,s.TEXTURE0+O);let Me=n.get(G);if(G.version!==Me.__version||$===!0){t.activeTexture(s.TEXTURE0+O);let se=Ge.getPrimaries(Ge.workingColorSpace),xe=_.colorSpace===Wn?null:Ge.getPrimaries(_.colorSpace),ye=_.colorSpace===Wn||se===xe?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let te=x(_.image,!1,i.maxTextureSize);te=Mt(_,te);let le=r.convert(_.format,_.colorSpace),we=r.convert(_.type),ve=T(_.internalFormat,le,we,_.colorSpace,_.isVideoTexture);Pe(W,_);let ae,Fe=_.mipmaps,P=_.isVideoTexture!==!0,ne=Me.__version===void 0||$===!0,re=G.dataReady,de=R(_,te);if(_.isDepthTexture)ve=v(_.format===gs,_.type),ne&&(P?t.texStorage2D(s.TEXTURE_2D,1,ve,te.width,te.height):t.texImage2D(s.TEXTURE_2D,0,ve,te.width,te.height,0,le,we,null));else if(_.isDataTexture)if(Fe.length>0){P&&ne&&t.texStorage2D(s.TEXTURE_2D,de,ve,Fe[0].width,Fe[0].height);for(let Q=0,K=Fe.length;Q<K;Q++)ae=Fe[Q],P?re&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ae.width,ae.height,le,we,ae.data):t.texImage2D(s.TEXTURE_2D,Q,ve,ae.width,ae.height,0,le,we,ae.data);_.generateMipmaps=!1}else P?(ne&&t.texStorage2D(s.TEXTURE_2D,de,ve,te.width,te.height),re&&Ye(_,te,le,we)):t.texImage2D(s.TEXTURE_2D,0,ve,te.width,te.height,0,le,we,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){P&&ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,ve,Fe[0].width,Fe[0].height,te.depth);for(let Q=0,K=Fe.length;Q<K;Q++)if(ae=Fe[Q],_.format!==Jt)if(le!==null)if(P){if(re)if(_.layerUpdates.size>0){let me=Tc(ae.width,ae.height,_.format,_.type);for(let De of _.layerUpdates){let it=ae.data.subarray(De*me/ae.data.BYTES_PER_ELEMENT,(De+1)*me/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,De,ae.width,ae.height,1,le,it)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,te.depth,le,ae.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Q,ve,ae.width,ae.height,te.depth,0,ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else P?re&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Q,0,0,0,ae.width,ae.height,te.depth,le,we,ae.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Q,ve,ae.width,ae.height,te.depth,0,le,we,ae.data)}else{P&&ne&&t.texStorage2D(s.TEXTURE_2D,de,ve,Fe[0].width,Fe[0].height);for(let Q=0,K=Fe.length;Q<K;Q++)ae=Fe[Q],_.format!==Jt?le!==null?P?re&&t.compressedTexSubImage2D(s.TEXTURE_2D,Q,0,0,ae.width,ae.height,le,ae.data):t.compressedTexImage2D(s.TEXTURE_2D,Q,ve,ae.width,ae.height,0,ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):P?re&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,ae.width,ae.height,le,we,ae.data):t.texImage2D(s.TEXTURE_2D,Q,ve,ae.width,ae.height,0,le,we,ae.data)}else if(_.isDataArrayTexture)if(P){if(ne&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,ve,te.width,te.height,te.depth),re)if(_.layerUpdates.size>0){let Q=Tc(te.width,te.height,_.format,_.type);for(let K of _.layerUpdates){let me=te.data.subarray(K*Q/te.data.BYTES_PER_ELEMENT,(K+1)*Q/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,te.width,te.height,1,le,we,me)}_.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,le,we,te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ve,te.width,te.height,te.depth,0,le,we,te.data);else if(_.isData3DTexture)P?(ne&&t.texStorage3D(s.TEXTURE_3D,de,ve,te.width,te.height,te.depth),re&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,le,we,te.data)):t.texImage3D(s.TEXTURE_3D,0,ve,te.width,te.height,te.depth,0,le,we,te.data);else if(_.isFramebufferTexture){if(ne)if(P)t.texStorage2D(s.TEXTURE_2D,de,ve,te.width,te.height);else{let Q=te.width,K=te.height;for(let me=0;me<de;me++)t.texImage2D(s.TEXTURE_2D,me,ve,Q,K,0,le,we,null),Q>>=1,K>>=1}}else if(Fe.length>0){if(P&&ne){let Q=ut(Fe[0]);t.texStorage2D(s.TEXTURE_2D,de,ve,Q.width,Q.height)}for(let Q=0,K=Fe.length;Q<K;Q++)ae=Fe[Q],P?re&&t.texSubImage2D(s.TEXTURE_2D,Q,0,0,le,we,ae):t.texImage2D(s.TEXTURE_2D,Q,ve,le,we,ae);_.generateMipmaps=!1}else if(P){if(ne){let Q=ut(te);t.texStorage2D(s.TEXTURE_2D,de,ve,Q.width,Q.height)}re&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,le,we,te)}else t.texImage2D(s.TEXTURE_2D,0,ve,le,we,te);m(_)&&f(W),Me.__version=G.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function j(b,_,O){if(_.image.length!==6)return;let W=$e(b,_),$=_.source;t.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+O);let G=n.get($);if($.version!==G.__version||W===!0){t.activeTexture(s.TEXTURE0+O);let Me=Ge.getPrimaries(Ge.workingColorSpace),se=_.colorSpace===Wn?null:Ge.getPrimaries(_.colorSpace),xe=_.colorSpace===Wn||Me===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xe);let ye=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,le=[];for(let K=0;K<6;K++)!ye&&!te?le[K]=x(_.image[K],!0,i.maxCubemapSize):le[K]=te?_.image[K].image:_.image[K],le[K]=Mt(_,le[K]);let we=le[0],ve=r.convert(_.format,_.colorSpace),ae=r.convert(_.type),Fe=T(_.internalFormat,ve,ae,_.colorSpace),P=_.isVideoTexture!==!0,ne=G.__version===void 0||W===!0,re=$.dataReady,de=R(_,we);Pe(s.TEXTURE_CUBE_MAP,_);let Q;if(ye){P&&ne&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Fe,we.width,we.height);for(let K=0;K<6;K++){Q=le[K].mipmaps;for(let me=0;me<Q.length;me++){let De=Q[me];_.format!==Jt?ve!==null?P?re&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,me,0,0,De.width,De.height,ve,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,me,Fe,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):P?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,me,0,0,De.width,De.height,ve,ae,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,me,Fe,De.width,De.height,0,ve,ae,De.data)}}}else{if(Q=_.mipmaps,P&&ne){Q.length>0&&de++;let K=ut(le[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,Fe,K.width,K.height)}for(let K=0;K<6;K++)if(te){P?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,le[K].width,le[K].height,ve,ae,le[K].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Fe,le[K].width,le[K].height,0,ve,ae,le[K].data);for(let me=0;me<Q.length;me++){let it=Q[me].image[K].image;P?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,me+1,0,0,it.width,it.height,ve,ae,it.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,me+1,Fe,it.width,it.height,0,ve,ae,it.data)}}else{P?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ve,ae,le[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Fe,ve,ae,le[K]);for(let me=0;me<Q.length;me++){let De=Q[me];P?re&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,me+1,0,0,ve,ae,De.image[K]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,me+1,Fe,ve,ae,De.image[K])}}}m(_)&&f(s.TEXTURE_CUBE_MAP),G.__version=$.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function fe(b,_,O,W,$,G){let Me=r.convert(O.format,O.colorSpace),se=r.convert(O.type),xe=T(O.internalFormat,Me,se,O.colorSpace),ye=n.get(_),te=n.get(O);if(te.__renderTarget=_,!ye.__hasExternalTextures){let le=Math.max(1,_.width>>G),we=Math.max(1,_.height>>G);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,G,xe,le,we,_.depth,0,Me,se,null):t.texImage2D($,G,xe,le,we,0,Me,se,null)}t.bindFramebuffer(s.FRAMEBUFFER,b),_e(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,W,$,te.__webglTexture,0,ot(_)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,W,$,te.__webglTexture,G),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Le(b,_,O){if(s.bindRenderbuffer(s.RENDERBUFFER,b),_.depthBuffer){let W=_.depthTexture,$=W&&W.isDepthTexture?W.type:null,G=v(_.stencilBuffer,$),Me=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=ot(_);_e(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se,G,_.width,_.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,se,G,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,G,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Me,s.RENDERBUFFER,b)}else{let W=_.textures;for(let $=0;$<W.length;$++){let G=W[$],Me=r.convert(G.format,G.colorSpace),se=r.convert(G.type),xe=T(G.internalFormat,Me,se,G.colorSpace),ye=ot(_);O&&_e(_)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,xe,_.width,_.height):_e(_)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,xe,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,xe,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Se(b,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(_.depthTexture);W.__renderTarget=_,(!W.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),Z(_.depthTexture,0);let $=W.__webglTexture,G=ot(_);if(_.depthTexture.format===ji)_e(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,$,0);else if(_.depthTexture.format===gs)_e(_)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0,G):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function We(b){let _=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let W=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),W){let $=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,W.removeEventListener("dispose",$)};W.addEventListener("dispose",$),_.__depthDisposeCallback=$}_.__boundDepthTexture=W}if(b.depthTexture&&!_.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");let W=b.texture.mipmaps;W&&W.length>0?Se(_.__webglFramebuffer[0],b):Se(_.__webglFramebuffer,b)}else if(O){_.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[W]),_.__webglDepthbuffer[W]===void 0)_.__webglDepthbuffer[W]=s.createRenderbuffer(),Le(_.__webglDepthbuffer[W],b,!1);else{let $=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer[W];s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,G)}}else{let W=b.texture.mipmaps;if(W&&W.length>0?t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),Le(_.__webglDepthbuffer,b,!1);else{let $=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,G),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,G)}}t.bindFramebuffer(s.FRAMEBUFFER,null)}function wt(b,_,O){let W=n.get(b);_!==void 0&&fe(W.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&We(b)}function A(b){let _=b.texture,O=n.get(b),W=n.get(_);b.addEventListener("dispose",C);let $=b.textures,G=b.isWebGLCubeRenderTarget===!0,Me=$.length>1;if(Me||(W.__webglTexture===void 0&&(W.__webglTexture=s.createTexture()),W.__version=_.version,o.memory.textures++),G){O.__webglFramebuffer=[];for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer[se]=[];for(let xe=0;xe<_.mipmaps.length;xe++)O.__webglFramebuffer[se][xe]=s.createFramebuffer()}else O.__webglFramebuffer[se]=s.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){O.__webglFramebuffer=[];for(let se=0;se<_.mipmaps.length;se++)O.__webglFramebuffer[se]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(Me)for(let se=0,xe=$.length;se<xe;se++){let ye=n.get($[se]);ye.__webglTexture===void 0&&(ye.__webglTexture=s.createTexture(),o.memory.textures++)}if(b.samples>0&&_e(b)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let se=0;se<$.length;se++){let xe=$[se];O.__webglColorRenderbuffer[se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[se]);let ye=r.convert(xe.format,xe.colorSpace),te=r.convert(xe.type),le=T(xe.internalFormat,ye,te,xe.colorSpace,b.isXRRenderTarget===!0),we=ot(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,we,le,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+se,s.RENDERBUFFER,O.__webglColorRenderbuffer[se])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),Le(O.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(G){t.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture),Pe(s.TEXTURE_CUBE_MAP,_);for(let se=0;se<6;se++)if(_.mipmaps&&_.mipmaps.length>0)for(let xe=0;xe<_.mipmaps.length;xe++)fe(O.__webglFramebuffer[se][xe],b,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,xe);else fe(O.__webglFramebuffer[se],b,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(_)&&f(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let se=0,xe=$.length;se<xe;se++){let ye=$[se],te=n.get(ye),le=s.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(le=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(le,te.__webglTexture),Pe(le,ye),fe(O.__webglFramebuffer,b,ye,s.COLOR_ATTACHMENT0+se,le,0),m(ye)&&f(le)}t.unbindTexture()}else{let se=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(se=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,W.__webglTexture),Pe(se,_),_.mipmaps&&_.mipmaps.length>0)for(let xe=0;xe<_.mipmaps.length;xe++)fe(O.__webglFramebuffer[xe],b,_,s.COLOR_ATTACHMENT0,se,xe);else fe(O.__webglFramebuffer,b,_,s.COLOR_ATTACHMENT0,se,0);m(_)&&f(se),t.unbindTexture()}b.depthBuffer&&We(b)}function rt(b){let _=b.textures;for(let O=0,W=_.length;O<W;O++){let $=_[O];if(m($)){let G=E(b),Me=n.get($).__webglTexture;t.bindTexture(G,Me),f(G),t.unbindTexture()}}}let Ne=[],Ce=[];function ge(b){if(b.samples>0){if(_e(b)===!1){let _=b.textures,O=b.width,W=b.height,$=s.COLOR_BUFFER_BIT,G=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Me=n.get(b),se=_.length>1;if(se)for(let ye=0;ye<_.length;ye++)t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer);let xe=b.texture.mipmaps;xe&&xe.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let ye=0;ye<_.length;ye++){if(b.resolveDepthBuffer&&(b.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),se){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let te=n.get(_[ye]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,O,W,0,0,O,W,$,s.NEAREST),l===!0&&(Ne.length=0,Ce.length=0,Ne.push(s.COLOR_ATTACHMENT0+ye),b.depthBuffer&&b.resolveDepthBuffer===!1&&(Ne.push(G),Ce.push(G),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Ce)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ne))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),se)for(let ye=0;ye<_.length;ye++){t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,Me.__webglColorRenderbuffer[ye]);let te=n.get(_[ye]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Me.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,te,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&l){let _=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function ot(b){return Math.min(i.maxSamples,b.samples)}function _e(b){let _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Be(b){let _=o.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function Mt(b,_){let O=b.colorSpace,W=b.format,$=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||O!==Et&&O!==Wn&&(Ge.getTransfer(O)===Je?(W!==Jt||$!==gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),_}function ut(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=V,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=X,this.setTexture3D=ie,this.setTextureCube=H,this.rebindTextures=wt,this.setupRenderTarget=A,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=_e}function M_(s,e){function t(n,i=Wn){let r,o=Ge.getTransfer(i);if(n===gn)return s.UNSIGNED_BYTE;if(n===To)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Eo)return s.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===cc)return s.BYTE;if(n===lc)return s.SHORT;if(n===fs)return s.UNSIGNED_SHORT;if(n===bo)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===nn)return s.FLOAT;if(n===ps)return s.HALF_FLOAT;if(n===dc)return s.ALPHA;if(n===fc)return s.RGB;if(n===Jt)return s.RGBA;if(n===ji)return s.DEPTH_COMPONENT;if(n===gs)return s.DEPTH_STENCIL;if(n===Ao)return s.RED;if(n===wo)return s.RED_INTEGER;if(n===pc)return s.RG;if(n===Ro)return s.RG_INTEGER;if(n===Co)return s.RGBA_INTEGER;if(n===hr||n===ur||n===dr||n===fr)if(o===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Io||n===Po||n===Lo||n===Do)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Fo||n===Bo||n===zo||n===ko||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===Ko||n===Jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Zo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===jo||n===Qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ea||n===ta||n===na||n===ia)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ta)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ia)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new js(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new fn({vertexShader:S_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new _t(new yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends vn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Fc,f={},E=t.getContextAttributes(),T=null,v=null,R=[],w=[],C=new Ee,U=null,S=new pt;S.viewport=new qe;let M=new pt;M.viewport=new qe;let I=[S,M],k=new ho,V=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=R[Y];return j===void 0&&(j=new ss,R[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=R[Y];return j===void 0&&(j=new ss,R[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=R[Y];return j===void 0&&(j=new ss,R[Y]=j),j.getHandSpace()};function Z(Y){let j=w.indexOf(Y.inputSource);if(j===-1)return;let fe=R[j];fe!==void 0&&(fe.update(Y.inputSource,Y.frame,c||o),fe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",ie);for(let Y=0;Y<R.length;Y++){let j=w[Y];j!==null&&(w[Y]=null,R[Y].disconnect(j))}V=null,q=null,m.reset();for(let Y in f)delete f[Y];e.setRenderTarget(T),p=null,d=null,u=null,i=null,v=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(T=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",X),i.addEventListener("inputsourceschange",ie),E.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(C),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let fe=null,Le=null,Se=null;E.depth&&(Se=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=E.stencil?gs:ji,Le=E.stencil?ms:si);let We={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(We),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Mn(d.textureWidth,d.textureHeight,{format:Jt,type:gn,depthTexture:new $s(d.textureWidth,d.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let fe={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,fe),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Mn(p.framebufferWidth,p.framebufferHeight,{format:Jt,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ye.setContext(i),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ie(Y){for(let j=0;j<Y.removed.length;j++){let fe=Y.removed[j],Le=w.indexOf(fe);Le>=0&&(w[Le]=null,R[Le].disconnect(fe))}for(let j=0;j<Y.added.length;j++){let fe=Y.added[j],Le=w.indexOf(fe);if(Le===-1){for(let We=0;We<R.length;We++)if(We>=w.length){w.push(fe),Le=We;break}else if(w[We]===null){w[We]=fe,Le=We;break}if(Le===-1)break}let Se=R[Le];Se&&Se.connect(fe)}}let H=new L,F=new L;function J(Y,j,fe){H.setFromMatrixPosition(j.matrixWorld),F.setFromMatrixPosition(fe.matrixWorld);let Le=H.distanceTo(F),Se=j.projectionMatrix.elements,We=fe.projectionMatrix.elements,wt=Se[14]/(Se[10]-1),A=Se[14]/(Se[10]+1),rt=(Se[9]+1)/Se[5],Ne=(Se[9]-1)/Se[5],Ce=(Se[8]-1)/Se[0],ge=(We[8]+1)/We[0],ot=wt*Ce,_e=wt*ge,Be=Le/(-Ce+ge),Mt=Be*-Ce;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Mt),Y.translateZ(Be),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Se[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let ut=wt+Be,b=A+Be,_=ot-Mt,O=_e+(Le-Mt),W=rt*A/b*ut,$=Ne*A/b*ut;Y.projectionMatrix.makePerspective(_,O,W,$,ut,b),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function he(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let j=Y.near,fe=Y.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),k.near=M.near=S.near=j,k.far=M.far=S.far=fe,(V!==k.near||q!==k.far)&&(i.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,q=k.far),k.layers.mask=Y.layers.mask|6,S.layers.mask=k.layers.mask&3,M.layers.mask=k.layers.mask&5;let Le=Y.parent,Se=k.cameras;he(k,Le);for(let We=0;We<Se.length;We++)he(Se[We],Le);Se.length===2?J(k,S,M):k.projectionMatrix.copy(S.projectionMatrix),Pe(Y,k,Le)};function Pe(Y,j,fe){fe===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(fe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_i*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Y){return f[Y]};let $e=null;function et(Y,j){if(h=j.getViewerPose(c||o),g=j,h!==null){let fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Le=!1;fe.length!==k.cameras.length&&(k.cameras.length=0,Le=!0);for(let A=0;A<fe.length;A++){let rt=fe[A],Ne=null;if(p!==null)Ne=p.getViewport(rt);else{let ge=u.getViewSubImage(d,rt);Ne=ge.viewport,A===0&&(e.setRenderTargetTextures(v,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(v))}let Ce=I[A];Ce===void 0&&(Ce=new pt,Ce.layers.enable(A),Ce.viewport=new qe,I[A]=Ce),Ce.matrix.fromArray(rt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(rt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),A===0&&(k.matrix.copy(Ce.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Le===!0&&k.cameras.push(Ce)}let Se=i.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let A=u.getDepthInformation(fe[0]);A&&A.isValid&&A.texture&&m.init(A,i.renderState)}if(Se&&Se.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let A=0;A<fe.length;A++){let rt=fe[A].camera;if(rt){let Ne=f[rt];Ne||(Ne=new js,f[rt]=Ne);let Ce=u.getCameraImage(rt);Ne.sourceTexture=Ce}}}}for(let fe=0;fe<R.length;fe++){let Le=w[fe],Se=R[fe];Le!==null&&Se!==void 0&&Se.update(Le,j,c||o)}$e&&$e(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Ye=new Au;Ye.setAnimationLoop(et),this.setAnimationLoop=function(Y){$e=Y},this.dispose=function(){}}},Ci=new dn,T_=new Ue;function E_(s,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,Mc(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,E,T,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,E,T):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ut&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ut&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let E=e.get(f),T=E.envMap,v=E.envMapRotation;T&&(m.envMap.value=T,Ci.copy(v),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(Ci)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,E,T){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*E,m.scale.value=T*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,E){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ut&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let E=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function A_(s,e,t,n){let i={},r={},o=[],a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(E,T){let v=T.program;n.uniformBlockBinding(E,v)}function c(E,T){let v=i[E.id];v===void 0&&(g(E),v=h(E),i[E.id]=v,E.addEventListener("dispose",m));let R=T.program;n.updateUBOMapping(E,R);let w=e.render.frame;r[E.id]!==w&&(d(E),r[E.id]=w)}function h(E){let T=u();E.__bindingPointIndex=T;let v=s.createBuffer(),R=E.__size,w=E.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,v),v}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(E){let T=i[E.id],v=E.uniforms,R=E.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let w=0,C=v.length;w<C;w++){let U=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,M=U.length;S<M;S++){let I=U[S];if(p(I,w,S,R)===!0){let k=I.__offset,V=Array.isArray(I.value)?I.value:[I.value],q=0;for(let Z=0;Z<V.length;Z++){let X=V[Z],ie=x(X);typeof X=="number"||typeof X=="boolean"?(I.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,k+q,I.__data)):X.isMatrix3?(I.__data[0]=X.elements[0],I.__data[1]=X.elements[1],I.__data[2]=X.elements[2],I.__data[3]=0,I.__data[4]=X.elements[3],I.__data[5]=X.elements[4],I.__data[6]=X.elements[5],I.__data[7]=0,I.__data[8]=X.elements[6],I.__data[9]=X.elements[7],I.__data[10]=X.elements[8],I.__data[11]=0):(X.toArray(I.__data,q),q+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,I.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(E,T,v,R){let w=E.value,C=T+"_"+v;if(R[C]===void 0)return typeof w=="number"||typeof w=="boolean"?R[C]=w:R[C]=w.clone(),!0;{let U=R[C];if(typeof w=="number"||typeof w=="boolean"){if(U!==w)return R[C]=w,!0}else if(U.equals(w)===!1)return U.copy(w),!0}return!1}function g(E){let T=E.uniforms,v=0,R=16;for(let C=0,U=T.length;C<U;C++){let S=Array.isArray(T[C])?T[C]:[T[C]];for(let M=0,I=S.length;M<I;M++){let k=S[M],V=Array.isArray(k.value)?k.value:[k.value];for(let q=0,Z=V.length;q<Z;q++){let X=V[q],ie=x(X),H=v%R,F=H%ie.boundary,J=H+F;v+=F,J!==0&&R-J<ie.storage&&(v+=R-J),k.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=v,v+=ie.storage}}}let w=v%R;return w>0&&(v+=R-w),E.__size=v,E.__cache={},this}function x(E){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=48,T.storage=48):E.isMatrix4?(T.boundary=64,T.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),T}function m(E){let T=E.target;T.removeEventListener("dispose",m);let v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function f(){for(let E in i)s.deleteBuffer(i[E]);o=[],i={},r={}}return{bind:l,update:c,dispose:f}}var ca=class{constructor(e={}){let{canvas:t=$h(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,E=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Gn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,R=!1;this._outputColorSpace=dt;let w=0,C=0,U=null,S=-1,M=null,I=new qe,k=new qe,V=null,q=new Re(0),Z=0,X=t.width,ie=t.height,H=1,F=null,J=null,he=new qe(0,0,X,ie),Pe=new qe(0,0,X,ie),$e=!1,et=new cs,Ye=!1,Y=!1,j=new Ue,fe=new L,Le=new qe,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},We=!1;function wt(){return U===null?H:1}let A=n;function rt(y,D){return t.getContext(y,D)}try{let y={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",Q,!1),A===null){let D="webgl2";if(A=rt(D,y),A===null)throw rt(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ne,Ce,ge,ot,_e,Be,Mt,ut,b,_,O,W,$,G,Me,se,xe,ye,te,le,we,ve,ae,Fe;function P(){Ne=new Wm(A),Ne.init(),ve=new M_(A,Ne),Ce=new Fm(A,Ne,e,ve),ge=new y_(A,Ne),Ce.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),ot=new Ym(A),_e=new o_,Be=new v_(A,Ne,ge,_e,Ce,ve,ot),Mt=new zm(v),ut=new Gm(v),b=new jd(A),ae=new Um(A,b),_=new Xm(A,b,ot,ae),O=new Km(A,_,b,ot),te=new Zm(A,Ce,Be),se=new Bm(_e),W=new r_(v,Mt,ut,Ne,Ce,ae,se),$=new E_(v,_e),G=new c_,Me=new p_(Ne),ye=new Nm(v,Mt,ut,ge,O,p,l),xe=new __(v,O,Ce),Fe=new A_(A,ot,Ce,ge),le=new Om(A,Ne,ot),we=new qm(A,Ne,ot),ot.programs=W.programs,v.capabilities=Ce,v.extensions=Ne,v.properties=_e,v.renderLists=G,v.shadowMap=xe,v.state=ge,v.info=ot}P();let ne=new Bc(v,A);this.xr=ne,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let y=Ne.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ne.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(y){y!==void 0&&(H=y,this.setSize(X,ie,!1))},this.getSize=function(y){return y.set(X,ie)},this.setSize=function(y,D,B=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=y,ie=D,t.width=Math.floor(y*H),t.height=Math.floor(D*H),B===!0&&(t.style.width=y+"px",t.style.height=D+"px"),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(X*H,ie*H).floor()},this.setDrawingBufferSize=function(y,D,B){X=y,ie=D,H=B,t.width=Math.floor(y*B),t.height=Math.floor(D*B),this.setViewport(0,0,y,D)},this.getCurrentViewport=function(y){return y.copy(I)},this.getViewport=function(y){return y.copy(he)},this.setViewport=function(y,D,B,z){y.isVector4?he.set(y.x,y.y,y.z,y.w):he.set(y,D,B,z),ge.viewport(I.copy(he).multiplyScalar(H).round())},this.getScissor=function(y){return y.copy(Pe)},this.setScissor=function(y,D,B,z){y.isVector4?Pe.set(y.x,y.y,y.z,y.w):Pe.set(y,D,B,z),ge.scissor(k.copy(Pe).multiplyScalar(H).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(y){ge.setScissorTest($e=y)},this.setOpaqueSort=function(y){F=y},this.setTransparentSort=function(y){J=y},this.getClearColor=function(y){return y.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,B=!0){let z=0;if(y){let N=!1;if(U!==null){let ee=U.texture.format;N=ee===Co||ee===Ro||ee===wo}if(N){let ee=U.texture.type,ce=ee===gn||ee===si||ee===fs||ee===ms||ee===To||ee===Eo,pe=ye.getClearColor(),ue=ye.getClearAlpha(),Ae=pe.r,Ie=pe.g,be=pe.b;ce?(g[0]=Ae,g[1]=Ie,g[2]=be,g[3]=ue,A.clearBufferuiv(A.COLOR,0,g)):(x[0]=Ae,x[1]=Ie,x[2]=be,x[3]=ue,A.clearBufferiv(A.COLOR,0,x))}else z|=A.COLOR_BUFFER_BIT}D&&(z|=A.DEPTH_BUFFER_BIT),B&&(z|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",Q,!1),ye.dispose(),G.dispose(),Me.dispose(),_e.dispose(),Mt.dispose(),ut.dispose(),O.dispose(),ae.dispose(),Fe.dispose(),W.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",_n),ne.removeEventListener("sessionend",vl),oi.stop()};function re(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let y=ot.autoReset,D=xe.enabled,B=xe.autoUpdate,z=xe.needsUpdate,N=xe.type;P(),ot.autoReset=y,xe.enabled=D,xe.autoUpdate=B,xe.needsUpdate=z,xe.type=N}function Q(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function K(y){let D=y.target;D.removeEventListener("dispose",K),me(D)}function me(y){De(y),_e.remove(y)}function De(y){let D=_e.get(y).programs;D!==void 0&&(D.forEach(function(B){W.releaseProgram(B)}),y.isShaderMaterial&&W.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,B,z,N,ee){D===null&&(D=Se);let ce=N.isMesh&&N.matrixWorld.determinant()<0,pe=qu(y,D,B,z,N);ge.setMaterial(z,ce);let ue=B.index,Ae=1;if(z.wireframe===!0){if(ue=_.getWireframeAttribute(B),ue===void 0)return;Ae=2}let Ie=B.drawRange,be=B.attributes.position,He=Ie.start*Ae,je=(Ie.start+Ie.count)*Ae;ee!==null&&(He=Math.max(He,ee.start*Ae),je=Math.min(je,(ee.start+ee.count)*Ae)),ue!==null?(He=Math.max(He,0),je=Math.min(je,ue.count)):be!=null&&(He=Math.max(He,0),je=Math.min(je,be.count));let ht=je-He;if(ht<0||ht===1/0)return;ae.setup(N,z,pe,B,ue);let st,tt=le;if(ue!==null&&(st=b.get(ue),tt=we,tt.setIndex(st)),N.isMesh)z.wireframe===!0?(ge.setLineWidth(z.wireframeLinewidth*wt()),tt.setMode(A.LINES)):tt.setMode(A.TRIANGLES);else if(N.isLine){let Te=z.linewidth;Te===void 0&&(Te=1),ge.setLineWidth(Te*wt()),N.isLineSegments?tt.setMode(A.LINES):N.isLineLoop?tt.setMode(A.LINE_LOOP):tt.setMode(A.LINE_STRIP)}else N.isPoints?tt.setMode(A.POINTS):N.isSprite&&tt.setMode(A.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)es("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),tt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ne.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Te=N._multiDrawStarts,ct=N._multiDrawCounts,Xe=N._multiDrawCount,Gt=ue?b.get(ue).bytesPerElement:1,Ui=_e.get(z).currentProgram.getUniforms();for(let Wt=0;Wt<Xe;Wt++)Ui.setValue(A,"_gl_DrawID",Wt),tt.render(Te[Wt]/Gt,ct[Wt])}else if(N.isInstancedMesh)tt.renderInstances(He,ht,N.count);else if(B.isInstancedBufferGeometry){let Te=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,ct=Math.min(B.instanceCount,Te);tt.renderInstances(He,ht,ct)}else tt.render(He,ht)};function it(y,D,B){y.transparent===!0&&y.side===tn&&y.forceSinglePass===!1?(y.side=Ut,y.needsUpdate=!0,vr(y,D,B),y.side=un,y.needsUpdate=!0,vr(y,D,B),y.side=tn):vr(y,D,B)}this.compile=function(y,D,B=null){B===null&&(B=y),f=Me.get(B),f.init(D),T.push(f),B.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),y!==B&&y.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let z=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ee=N.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){let pe=ee[ce];it(pe,B,N),z.add(pe)}else it(ee,B,N),z.add(ee)}),f=T.pop(),z},this.compileAsync=function(y,D,B=null){let z=this.compile(y,D,B);return new Promise(N=>{function ee(){if(z.forEach(function(ce){_e.get(ce).currentProgram.isReady()&&z.delete(ce)}),z.size===0){N(y);return}setTimeout(ee,10)}Ne.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Ze=null;function In(y){Ze&&Ze(y)}function _n(){oi.stop()}function vl(){oi.start()}let oi=new Au;oi.setAnimationLoop(In),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(y){Ze=y,ne.setAnimationLoop(y),y===null?oi.stop():oi.start()},ne.addEventListener("sessionstart",_n),ne.addEventListener("sessionend",vl),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(D),D=ne.getCamera()),y.isScene===!0&&y.onBeforeRender(v,y,D,U),f=Me.get(y,T.length),f.init(D),T.push(f),j.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),et.setFromProjectionMatrix(j,ln,D.reversedDepth),Y=this.localClippingEnabled,Ye=se.init(this.clippingPlanes,Y),m=G.get(y,E.length),m.init(),E.push(m),ne.enabled===!0&&ne.isPresenting===!0){let ee=v.xr.getDepthSensingMesh();ee!==null&&pa(ee,D,-1/0,v.sortObjects)}pa(y,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(F,J),We=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,We&&ye.addToRenderList(m,y),this.info.render.frame++,Ye===!0&&se.beginShadows();let B=f.state.shadowsArray;xe.render(B,y,D),Ye===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(f.setupLights(),D.isArrayCamera){let ee=D.cameras;if(N.length>0)for(let ce=0,pe=ee.length;ce<pe;ce++){let ue=ee[ce];Sl(z,N,y,ue)}We&&ye.render(y);for(let ce=0,pe=ee.length;ce<pe;ce++){let ue=ee[ce];Ml(m,y,ue,ue.viewport)}}else N.length>0&&Sl(z,N,y,D),We&&ye.render(y),Ml(m,y,D);U!==null&&C===0&&(Be.updateMultisampleRenderTarget(U),Be.updateRenderTargetMipmap(U)),y.isScene===!0&&y.onAfterRender(v,y,D),ae.resetDefaultState(),S=-1,M=null,T.pop(),T.length>0?(f=T[T.length-1],Ye===!0&&se.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function pa(y,D,B,z){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)B=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||et.intersectsSprite(y)){z&&Le.setFromMatrixPosition(y.matrixWorld).applyMatrix4(j);let ce=O.update(y),pe=y.material;pe.visible&&m.push(y,ce,pe,B,Le.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||et.intersectsObject(y))){let ce=O.update(y),pe=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Le.copy(y.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Le.copy(ce.boundingSphere.center)),Le.applyMatrix4(y.matrixWorld).applyMatrix4(j)),Array.isArray(pe)){let ue=ce.groups;for(let Ae=0,Ie=ue.length;Ae<Ie;Ae++){let be=ue[Ae],He=pe[be.materialIndex];He&&He.visible&&m.push(y,ce,He,B,Le.z,be)}}else pe.visible&&m.push(y,ce,pe,B,Le.z,null)}}let ee=y.children;for(let ce=0,pe=ee.length;ce<pe;ce++)pa(ee[ce],D,B,z)}function Ml(y,D,B,z){let N=y.opaque,ee=y.transmissive,ce=y.transparent;f.setupLightsView(B),Ye===!0&&se.setGlobalState(v.clippingPlanes,B),z&&ge.viewport(I.copy(z)),N.length>0&&yr(N,D,B),ee.length>0&&yr(ee,D,B),ce.length>0&&yr(ce,D,B),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Sl(y,D,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[z.id]===void 0&&(f.state.transmissionRenderTarget[z.id]=new Mn(1,1,{generateMipmaps:!0,type:Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float")?ps:gn,minFilter:mn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ge.workingColorSpace}));let ee=f.state.transmissionRenderTarget[z.id],ce=z.viewport||I;ee.setSize(ce.z*v.transmissionResolutionScale,ce.w*v.transmissionResolutionScale);let pe=v.getRenderTarget(),ue=v.getActiveCubeFace(),Ae=v.getActiveMipmapLevel();v.setRenderTarget(ee),v.getClearColor(q),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),We&&ye.render(B);let Ie=v.toneMapping;v.toneMapping=Gn;let be=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),f.setupLightsView(z),Ye===!0&&se.setGlobalState(v.clippingPlanes,z),yr(y,B,z),Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let je=0,ht=D.length;je<ht;je++){let st=D[je],tt=st.object,Te=st.geometry,ct=st.material,Xe=st.group;if(ct.side===tn&&tt.layers.test(z.layers)){let Gt=ct.side;ct.side=Ut,ct.needsUpdate=!0,bl(tt,B,z,Te,ct,Xe),ct.side=Gt,ct.needsUpdate=!0,He=!0}}He===!0&&(Be.updateMultisampleRenderTarget(ee),Be.updateRenderTargetMipmap(ee))}v.setRenderTarget(pe,ue,Ae),v.setClearColor(q,Z),be!==void 0&&(z.viewport=be),v.toneMapping=Ie}function yr(y,D,B){let z=D.isScene===!0?D.overrideMaterial:null;for(let N=0,ee=y.length;N<ee;N++){let ce=y[N],pe=ce.object,ue=ce.geometry,Ae=ce.group,Ie=ce.material;Ie.allowOverride===!0&&z!==null&&(Ie=z),pe.layers.test(B.layers)&&bl(pe,D,B,ue,Ie,Ae)}}function bl(y,D,B,z,N,ee){y.onBeforeRender(v,D,B,z,N,ee),y.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(v,D,B,z,y,ee),N.transparent===!0&&N.side===tn&&N.forceSinglePass===!1?(N.side=Ut,N.needsUpdate=!0,v.renderBufferDirect(B,D,z,N,y,ee),N.side=un,N.needsUpdate=!0,v.renderBufferDirect(B,D,z,N,y,ee),N.side=tn):v.renderBufferDirect(B,D,z,N,y,ee),y.onAfterRender(v,D,B,z,N,ee)}function vr(y,D,B){D.isScene!==!0&&(D=Se);let z=_e.get(y),N=f.state.lights,ee=f.state.shadowsArray,ce=N.state.version,pe=W.getParameters(y,N.state,ee,D,B),ue=W.getProgramCacheKey(pe),Ae=z.programs;z.environment=y.isMeshStandardMaterial?D.environment:null,z.fog=D.fog,z.envMap=(y.isMeshStandardMaterial?ut:Mt).get(y.envMap||z.environment),z.envMapRotation=z.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,Ae===void 0&&(y.addEventListener("dispose",K),Ae=new Map,z.programs=Ae);let Ie=Ae.get(ue);if(Ie!==void 0){if(z.currentProgram===Ie&&z.lightsStateVersion===ce)return El(y,pe),Ie}else pe.uniforms=W.getUniforms(y),y.onBeforeCompile(pe,v),Ie=W.acquireProgram(pe,ue),Ae.set(ue,Ie),z.uniforms=pe.uniforms;let be=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(be.clippingPlanes=se.uniform),El(y,pe),z.needsLights=Zu(y),z.lightsStateVersion=ce,z.needsLights&&(be.ambientLightColor.value=N.state.ambient,be.lightProbe.value=N.state.probe,be.directionalLights.value=N.state.directional,be.directionalLightShadows.value=N.state.directionalShadow,be.spotLights.value=N.state.spot,be.spotLightShadows.value=N.state.spotShadow,be.rectAreaLights.value=N.state.rectArea,be.ltc_1.value=N.state.rectAreaLTC1,be.ltc_2.value=N.state.rectAreaLTC2,be.pointLights.value=N.state.point,be.pointLightShadows.value=N.state.pointShadow,be.hemisphereLights.value=N.state.hemi,be.directionalShadowMap.value=N.state.directionalShadowMap,be.directionalShadowMatrix.value=N.state.directionalShadowMatrix,be.spotShadowMap.value=N.state.spotShadowMap,be.spotLightMatrix.value=N.state.spotLightMatrix,be.spotLightMap.value=N.state.spotLightMap,be.pointShadowMap.value=N.state.pointShadowMap,be.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Ie,z.uniformsList=null,Ie}function Tl(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=vs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function El(y,D){let B=_e.get(y);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function qu(y,D,B,z,N){D.isScene!==!0&&(D=Se),Be.resetTextureUnits();let ee=D.fog,ce=z.isMeshStandardMaterial?D.environment:null,pe=U===null?v.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Et,ue=(z.isMeshStandardMaterial?ut:Mt).get(z.envMap||ce),Ae=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ie=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),be=!!B.morphAttributes.position,He=!!B.morphAttributes.normal,je=!!B.morphAttributes.color,ht=Gn;z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(ht=v.toneMapping);let st=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,tt=st!==void 0?st.length:0,Te=_e.get(z),ct=f.state.lights;if(Ye===!0&&(Y===!0||y!==M)){let Pt=y===M&&z.id===S;se.setState(z,y,Pt)}let Xe=!1;z.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==ct.state.version||Te.outputColorSpace!==pe||N.isBatchedMesh&&Te.batching===!1||!N.isBatchedMesh&&Te.batching===!0||N.isBatchedMesh&&Te.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Te.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Te.instancing===!1||!N.isInstancedMesh&&Te.instancing===!0||N.isSkinnedMesh&&Te.skinning===!1||!N.isSkinnedMesh&&Te.skinning===!0||N.isInstancedMesh&&Te.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Te.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Te.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Te.instancingMorph===!1&&N.morphTexture!==null||Te.envMap!==ue||z.fog===!0&&Te.fog!==ee||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==se.numPlanes||Te.numIntersection!==se.numIntersection)||Te.vertexAlphas!==Ae||Te.vertexTangents!==Ie||Te.morphTargets!==be||Te.morphNormals!==He||Te.morphColors!==je||Te.toneMapping!==ht||Te.morphTargetsCount!==tt)&&(Xe=!0):(Xe=!0,Te.__version=z.version);let Gt=Te.currentProgram;Xe===!0&&(Gt=vr(z,D,N));let Ui=!1,Wt=!1,Ts=!1,lt=Gt.getUniforms(),$t=Te.uniforms;if(ge.useProgram(Gt.program)&&(Ui=!0,Wt=!0,Ts=!0),z.id!==S&&(S=z.id,Wt=!0),Ui||M!==y){ge.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),lt.setValue(A,"projectionMatrix",y.projectionMatrix),lt.setValue(A,"viewMatrix",y.matrixWorldInverse);let Ft=lt.map.cameraPosition;Ft!==void 0&&Ft.setValue(A,fe.setFromMatrixPosition(y.matrixWorld)),Ce.logarithmicDepthBuffer&&lt.setValue(A,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&lt.setValue(A,"isOrthographic",y.isOrthographicCamera===!0),M!==y&&(M=y,Wt=!0,Ts=!0)}if(N.isSkinnedMesh){lt.setOptional(A,N,"bindMatrix"),lt.setOptional(A,N,"bindMatrixInverse");let Pt=N.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),lt.setValue(A,"boneTexture",Pt.boneTexture,Be))}N.isBatchedMesh&&(lt.setOptional(A,N,"batchingTexture"),lt.setValue(A,"batchingTexture",N._matricesTexture,Be),lt.setOptional(A,N,"batchingIdTexture"),lt.setValue(A,"batchingIdTexture",N._indirectTexture,Be),lt.setOptional(A,N,"batchingColorTexture"),N._colorsTexture!==null&&lt.setValue(A,"batchingColorTexture",N._colorsTexture,Be));let jt=B.morphAttributes;if((jt.position!==void 0||jt.normal!==void 0||jt.color!==void 0)&&te.update(N,B,Gt),(Wt||Te.receiveShadow!==N.receiveShadow)&&(Te.receiveShadow=N.receiveShadow,lt.setValue(A,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&($t.envMap.value=ue,$t.flipEnvMap.value=ue.isCubeTexture&&ue.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&D.environment!==null&&($t.envMapIntensity.value=D.environmentIntensity),Wt&&(lt.setValue(A,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&Yu($t,Ts),ee&&z.fog===!0&&$.refreshFogUniforms($t,ee),$.refreshMaterialUniforms($t,z,H,ie,f.state.transmissionRenderTarget[y.id]),vs.upload(A,Tl(Te),$t,Be)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(vs.upload(A,Tl(Te),$t,Be),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&lt.setValue(A,"center",N.center),lt.setValue(A,"modelViewMatrix",N.modelViewMatrix),lt.setValue(A,"normalMatrix",N.normalMatrix),lt.setValue(A,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let Pt=z.uniformsGroups;for(let Ft=0,ma=Pt.length;Ft<ma;Ft++){let ai=Pt[Ft];Fe.update(ai,Gt),Fe.bind(ai,Gt)}}return Gt}function Yu(y,D){y.ambientLightColor.needsUpdate=D,y.lightProbe.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function Zu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(y,D,B){let z=_e.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),_e.get(y.texture).__webglTexture=D,_e.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let B=_e.get(y);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0};let Ku=A.createFramebuffer();this.setRenderTarget=function(y,D=0,B=0){U=y,w=D,C=B;let z=!0,N=null,ee=!1,ce=!1;if(y){let ue=_e.get(y);if(ue.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(A.FRAMEBUFFER,null),z=!1;else if(ue.__webglFramebuffer===void 0)Be.setupRenderTarget(y);else if(ue.__hasExternalTextures)Be.rebindTextures(y,_e.get(y.texture).__webglTexture,_e.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let be=y.depthTexture;if(ue.__boundDepthTexture!==be){if(be!==null&&_e.has(be)&&(y.width!==be.image.width||y.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(y)}}let Ae=y.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ce=!0);let Ie=_e.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ie[D])?N=Ie[D][B]:N=Ie[D],ee=!0):y.samples>0&&Be.useMultisampledRTT(y)===!1?N=_e.get(y).__webglMultisampledFramebuffer:Array.isArray(Ie)?N=Ie[B]:N=Ie,I.copy(y.viewport),k.copy(y.scissor),V=y.scissorTest}else I.copy(he).multiplyScalar(H).floor(),k.copy(Pe).multiplyScalar(H).floor(),V=$e;if(B!==0&&(N=Ku),ge.bindFramebuffer(A.FRAMEBUFFER,N)&&z&&ge.drawBuffers(y,N),ge.viewport(I),ge.scissor(k),ge.setScissorTest(V),ee){let ue=_e.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+D,ue.__webglTexture,B)}else if(ce){let ue=D;for(let Ae=0;Ae<y.textures.length;Ae++){let Ie=_e.get(y.textures[Ae]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+Ae,Ie.__webglTexture,B,ue)}}else if(y!==null&&B!==0){let ue=_e.get(y.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,ue.__webglTexture,B)}S=-1},this.readRenderTargetPixels=function(y,D,B,z,N,ee,ce,pe=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ue=_e.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue){ge.bindFramebuffer(A.FRAMEBUFFER,ue);try{let Ae=y.textures[pe],Ie=Ae.format,be=Ae.type;if(!Ce.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ce.textureTypeReadable(be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-z&&B>=0&&B<=y.height-N&&(y.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+pe),A.readPixels(D,B,z,N,ve.convert(Ie),ve.convert(be),ee))}finally{let Ae=U!==null?_e.get(U).__webglFramebuffer:null;ge.bindFramebuffer(A.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(y,D,B,z,N,ee,ce,pe=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ue=_e.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ce!==void 0&&(ue=ue[ce]),ue)if(D>=0&&D<=y.width-z&&B>=0&&B<=y.height-N){ge.bindFramebuffer(A.FRAMEBUFFER,ue);let Ae=y.textures[pe],Ie=Ae.format,be=Ae.type;if(!Ce.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ce.textureTypeReadable(be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,He),A.bufferData(A.PIXEL_PACK_BUFFER,ee.byteLength,A.STREAM_READ),y.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+pe),A.readPixels(D,B,z,N,ve.convert(Ie),ve.convert(be),0);let je=U!==null?_e.get(U).__webglFramebuffer:null;ge.bindFramebuffer(A.FRAMEBUFFER,je);let ht=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await jh(A,ht,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,He),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,ee),A.deleteBuffer(He),A.deleteSync(ht),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,B=0){let z=Math.pow(2,-B),N=Math.floor(y.image.width*z),ee=Math.floor(y.image.height*z),ce=D!==null?D.x:0,pe=D!==null?D.y:0;Be.setTexture2D(y,0),A.copyTexSubImage2D(A.TEXTURE_2D,B,0,0,ce,pe,N,ee),ge.unbindTexture()};let Ju=A.createFramebuffer(),$u=A.createFramebuffer();this.copyTextureToTexture=function(y,D,B=null,z=null,N=0,ee=null){ee===null&&(N!==0?(es("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ee=N,N=0):ee=0);let ce,pe,ue,Ae,Ie,be,He,je,ht,st=y.isCompressedTexture?y.mipmaps[ee]:y.image;if(B!==null)ce=B.max.x-B.min.x,pe=B.max.y-B.min.y,ue=B.isBox3?B.max.z-B.min.z:1,Ae=B.min.x,Ie=B.min.y,be=B.isBox3?B.min.z:0;else{let jt=Math.pow(2,-N);ce=Math.floor(st.width*jt),pe=Math.floor(st.height*jt),y.isDataArrayTexture?ue=st.depth:y.isData3DTexture?ue=Math.floor(st.depth*jt):ue=1,Ae=0,Ie=0,be=0}z!==null?(He=z.x,je=z.y,ht=z.z):(He=0,je=0,ht=0);let tt=ve.convert(D.format),Te=ve.convert(D.type),ct;D.isData3DTexture?(Be.setTexture3D(D,0),ct=A.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Be.setTexture2DArray(D,0),ct=A.TEXTURE_2D_ARRAY):(Be.setTexture2D(D,0),ct=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,D.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,D.unpackAlignment);let Xe=A.getParameter(A.UNPACK_ROW_LENGTH),Gt=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ui=A.getParameter(A.UNPACK_SKIP_PIXELS),Wt=A.getParameter(A.UNPACK_SKIP_ROWS),Ts=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,st.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,st.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ae),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ie),A.pixelStorei(A.UNPACK_SKIP_IMAGES,be);let lt=y.isDataArrayTexture||y.isData3DTexture,$t=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let jt=_e.get(y),Pt=_e.get(D),Ft=_e.get(jt.__renderTarget),ma=_e.get(Pt.__renderTarget);ge.bindFramebuffer(A.READ_FRAMEBUFFER,Ft.__webglFramebuffer),ge.bindFramebuffer(A.DRAW_FRAMEBUFFER,ma.__webglFramebuffer);for(let ai=0;ai<ue;ai++)lt&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(y).__webglTexture,N,be+ai),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,_e.get(D).__webglTexture,ee,ht+ai)),A.blitFramebuffer(Ae,Ie,ce,pe,He,je,ce,pe,A.DEPTH_BUFFER_BIT,A.NEAREST);ge.bindFramebuffer(A.READ_FRAMEBUFFER,null),ge.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||_e.has(y)){let jt=_e.get(y),Pt=_e.get(D);ge.bindFramebuffer(A.READ_FRAMEBUFFER,Ju),ge.bindFramebuffer(A.DRAW_FRAMEBUFFER,$u);for(let Ft=0;Ft<ue;Ft++)lt?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,jt.__webglTexture,N,be+Ft):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,jt.__webglTexture,N),$t?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Pt.__webglTexture,ee,ht+Ft):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,Pt.__webglTexture,ee),N!==0?A.blitFramebuffer(Ae,Ie,ce,pe,He,je,ce,pe,A.COLOR_BUFFER_BIT,A.NEAREST):$t?A.copyTexSubImage3D(ct,ee,He,je,ht+Ft,Ae,Ie,ce,pe):A.copyTexSubImage2D(ct,ee,He,je,Ae,Ie,ce,pe);ge.bindFramebuffer(A.READ_FRAMEBUFFER,null),ge.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else $t?y.isDataTexture||y.isData3DTexture?A.texSubImage3D(ct,ee,He,je,ht,ce,pe,ue,tt,Te,st.data):D.isCompressedArrayTexture?A.compressedTexSubImage3D(ct,ee,He,je,ht,ce,pe,ue,tt,st.data):A.texSubImage3D(ct,ee,He,je,ht,ce,pe,ue,tt,Te,st):y.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ee,He,je,ce,pe,tt,Te,st.data):y.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ee,He,je,st.width,st.height,tt,st.data):A.texSubImage2D(A.TEXTURE_2D,ee,He,je,ce,pe,tt,Te,st);A.pixelStorei(A.UNPACK_ROW_LENGTH,Xe),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Gt),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ui),A.pixelStorei(A.UNPACK_SKIP_ROWS,Wt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Ts),ee===0&&D.generateMipmaps&&A.generateMipmap(ct),ge.unbindTexture()},this.initRenderTarget=function(y){_e.get(y).__webglFramebuffer===void 0&&Be.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Be.setTextureCube(y,0):y.isData3DTexture?Be.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Be.setTexture2DArray(y,0):Be.setTexture2D(y,0),ge.unbindTexture()},this.resetState=function(){w=0,C=0,U=null,ge.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ge._getUnpackColorSpace()}};var Pu={type:"change"},Vc={type:"start"},Du={type:"end"},ha=new Sn,Lu=new en,R_=Math.cos(70*Xn.DEG2RAD),vt=new L,Ht=2*Math.PI,Qe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},kc=1e-6,ua=class extends cr{constructor(e,t=null){super(e,t),this.state=Qe.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ii.ROTATE,MIDDLE:ii.DOLLY,RIGHT:ii.PAN},this.touches={ONE:pn.ROTATE,TWO:pn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new Nt,this._lastTargetPosition=new L,this._quat=new Nt().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ni,this._sphericalDelta=new ni,this._scale=1,this._panOffset=new L,this._rotateStart=new Ee,this._rotateEnd=new Ee,this._rotateDelta=new Ee,this._panStart=new Ee,this._panEnd=new Ee,this._panDelta=new Ee,this._dollyStart=new Ee,this._dollyEnd=new Ee,this._dollyDelta=new Ee,this._dollyDirection=new L,this._mouse=new Ee,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=I_.bind(this),this._onPointerDown=C_.bind(this),this._onPointerUp=P_.bind(this),this._onContextMenu=B_.bind(this),this._onMouseWheel=N_.bind(this),this._onKeyDown=U_.bind(this),this._onTouchStart=O_.bind(this),this._onTouchMove=F_.bind(this),this._onMouseDown=L_.bind(this),this._onMouseMove=D_.bind(this),this._interceptControlDown=z_.bind(this),this._interceptControlUp=k_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Pu),this.update(),this.state=Qe.NONE}update(e=null){let t=this.object.position;vt.copy(t).sub(this.target),vt.applyQuaternion(this._quat),this._spherical.setFromVector3(vt),this.autoRotate&&this.state===Qe.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,i=this.maxAzimuthAngle;isFinite(n)&&isFinite(i)&&(n<-Math.PI?n+=Ht:n>Math.PI&&(n-=Ht),i<-Math.PI?i+=Ht:i>Math.PI&&(i-=Ht),n<=i?this._spherical.theta=Math.max(n,Math.min(i,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+i)/2?Math.max(n,this._spherical.theta):Math.min(i,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(vt.setFromSpherical(this._spherical),vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=vt.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new L(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ha.origin.copy(this.object.position),ha.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ha.direction))<R_?this.object.lookAt(this.target):(Lu.setFromNormalAndCoplanarPoint(this.object.up,this.target),ha.intersectPlane(Lu,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>kc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>kc||this._lastTargetPosition.distanceToSquared(this.target)>kc?(this.dispatchEvent(Pu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ht/60*this.autoRotateSpeed*e:Ht/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){vt.setFromMatrixColumn(t,0),vt.multiplyScalar(-e),this._panOffset.add(vt)}_panUp(e,t){this.screenSpacePanning===!0?vt.setFromMatrixColumn(t,1):(vt.setFromMatrixColumn(t,0),vt.crossVectors(this.object.up,vt)),vt.multiplyScalar(e),this._panOffset.add(vt)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let i=this.object.position;vt.copy(i).sub(this.target);let r=vt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),i=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=i/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ht*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._rotateStart.set(n,i)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panStart.set(n,i)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(i,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ht*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ht*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),i=.5*(e.pageY+t.y);this._panEnd.set(n,i)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,i=e.pageY-t.y,r=Math.sqrt(n*n+i*i);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ee,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function C_(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function I_(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function P_(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Du),this.state=Qe.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function L_(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Qe.DOLLY;break;case ii.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Qe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Qe.ROTATE}break;case ii.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Qe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Qe.PAN}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(Vc)}function D_(s){switch(this.state){case Qe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Qe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Qe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function N_(s){this.enabled===!1||this.enableZoom===!1||this.state!==Qe.NONE||(s.preventDefault(),this.dispatchEvent(Vc),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(Du))}function U_(s){this.enabled!==!1&&this._handleKeyDown(s)}function O_(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case pn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Qe.TOUCH_ROTATE;break;case pn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Qe.TOUCH_PAN;break;default:this.state=Qe.NONE}break;case 2:switch(this.touches.TWO){case pn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Qe.TOUCH_DOLLY_PAN;break;case pn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Qe.TOUCH_DOLLY_ROTATE;break;default:this.state=Qe.NONE}break;default:this.state=Qe.NONE}this.state!==Qe.NONE&&this.dispatchEvent(Vc)}function F_(s){switch(this._trackPointer(s),this.state){case Qe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Qe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Qe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Qe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Qe.NONE}}function B_(s){this.enabled!==!1&&s.preventDefault()}function z_(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function k_(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hc(s,e){if(e===mc)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===_s||e===pr){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===_s)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var da=class extends An{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kc(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new rl(t)}),this.register(function(t){return new ol(t)}),this.register(function(t){return new al(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new el(t)}),this.register(function(t){return new tl(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new nl(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new sl(t)}),this.register(function(t){return new il(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new cl(t)}),this.register(function(t){return new ll(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Vn.extractUrlBase(e);o=Vn.resolveURL(c,this.path)}else o=Vn.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new us(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Bu){try{o[Ve.KHR_BINARY_GLTF]=new hl(e)}catch(u){i&&i(u);return}r=JSON.parse(o[Ve.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new _l(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ve.KHR_MATERIALS_UNLIT:o[u]=new Yc;break;case Ve.KHR_DRACO_MESH_COMPRESSION:o[u]=new ul(r,this.dracoLoader);break;case Ve.KHR_TEXTURE_TRANSFORM:o[u]=new dl;break;case Ve.KHR_MESH_QUANTIZATION:o[u]=new fl;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function V_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var Ve={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qc=class{constructor(e){this.parser=e,this.name=Ve.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Re(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Et);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new bi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new rr(h),c.distance=u;break;case"spot":c=new sr(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Cn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Yc=class{constructor(){this.name=Ve.KHR_MATERIALS_UNLIT}getMaterialType(){return Zt}extendParams(e,t,n){let i=[];e.color=new Re(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Et),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,dt))}return Promise.all(i)}},Zc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Kc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(a,a)}return Promise.all(r)}},Jc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},$c=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},jc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new Re(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Et)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,dt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Qc=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},el=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Re().setRGB(a[0],a[1],a[2],Et),Promise.all(r)}},tl=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nl=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Re().setRGB(a[0],a[1],a[2],Et),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,dt)),Promise.all(r)}},il=class{constructor(e){this.parser=e,this.name=Ve.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},sl=class{constructor(e){this.parser=e,this.name=Ve.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rl=class{constructor(e){this.parser=e,this.name=Ve.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},ol=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},al=class{constructor(e){this.parser=e,this.name=Ve.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},cl=class{constructor(e){this.name=Ve.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,i.mode,i.filter),p})})}else return null}},ll=class{constructor(e){this.name=Ve.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==sn.TRIANGLES&&c.mode!==sn.TRIANGLE_STRIP&&c.mode!==sn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let x=new Ue,m=new L,f=new Nt,E=new L(1,1,1),T=new qs(g.geometry,g.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,v),l.SCALE&&E.fromBufferAttribute(l.SCALE,v),T.setMatrixAt(v,x.compose(m,f,E));for(let v in l)if(v==="_COLOR_0"){let R=l[v];T.instanceColor=new ti(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&g.geometry.setAttribute(v,l[v]);at.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),p.push(T)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},Bu="glTF",gr=12,Nu={JSON:1313821514,BIN:5130562},hl=class{constructor(e){this.name=Ve.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Bu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-gr,r=new DataView(e,gr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Nu.JSON){let c=new Uint8Array(e,gr+o,a);this.content=n.decode(c)}else if(l===Nu.BIN){let c=gr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ul=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ve.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=ml[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=ml[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Ss[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},a,c,Et,d)})})}},dl=class{constructor(){this.name=Ve.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},fl=class{constructor(){this.name=Ve.KHR_MESH_QUANTIZATION}},fa=class extends Bn{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=i-t,u=(n-t)/h,d=u*u,p=d*u,g=e*c,x=g-c,m=-2*p+3*d,f=p-d,E=1-m,T=f-d+u;for(let v=0;v!==a;v++){let R=o[x+v+a],w=o[x+v+l]*h,C=o[g+v+a],U=o[g+v]*h;r[v]=E*R+T*w+m*C+f*U}return r}},H_=new Nt,pl=class extends fa{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return H_.fromArray(r).normalize().toArray(r),r}},sn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ss={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uu={9728:Tt,9729:Dt,9984:So,9985:ds,9986:Ai,9987:mn},Ou={33071:xn,33648:$i,10497:ei},Gc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ml={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ri={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},G_={CUBICSPLINE:void 0,LINEAR:gi,STEP:mi},Wc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function W_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new vi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:un})),s.DefaultMaterial}function Li(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Cn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function X_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function q_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Y_(s){let e,t=s.extensions&&s.extensions[Ve.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Xc(t.attributes):e=s.indices+":"+Xc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Xc(s.targets[n]);return e}function Xc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function gl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Z_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var K_=new Ue,_l=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new V_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new tr(this.options.manager):this.textureLoader=new or(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Li(r,a,i),Cn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ve.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Vn.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Gc[i.type],a=Ss[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new mt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Gc[i.type],c=Ss[i.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=i.byteOffset||0,p=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(p&&p!==u){let f=Math.floor(d/p),E="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+f+":"+i.count,T=t.cache.get(E);T||(x=new c(a,f*p,i.count*p/h),T=new rs(x,p/h),t.cache.add(E,T)),m=new os(T,l,d%p/h,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new mt(x,l,g);if(i.sparse!==void 0){let f=Gc.SCALAR,E=Ss[i.sparse.indices.componentType],T=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new E(o[1],T,i.sparse.count*f),w=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let C=0,U=R.length;C<U;C++){let S=R[C];if(m.setX(S,w[C*l]),l>=2&&m.setY(S,w[C*l+1]),l>=3&&m.setZ(S,w[C*l+2]),l>=4&&m.setW(S,w[C*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Uu[d.magFilter]||Dt,h.minFilter=Uu[d.minFilter]||mn,h.wrapS=Ou[d.wrapS]||ei,h.wrapT=Ou[d.wrapT]||ei,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Tt&&h.minFilter!==Dt,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new gt(x);m.needsUpdate=!0,d(m)}),t.load(Vn.resolveURL(u,r.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Cn(u,o),u.userData.mimeType=o.mimeType||Z_(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ve.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ve.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[Ve.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new hs,zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new ls,zt.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return vi}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[Ve.KHR_MATERIALS_UNLIT]){let u=i[Ve.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Et),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,dt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=tn);let h=r.alphaMode||Wc.OPAQUE;if(h===Wc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Wc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Zt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Zt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Zt){let u=r.emissiveFactor;a.emissive=new Re().setRGB(u[0],u[1],u[2],Et)}return r.emissiveTexture!==void 0&&o!==Zt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,dt)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Cn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Li(i,u,r),u})}createUniqueName(e){let t=nt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ve.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Fu(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=Y_(c),u=i[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Ve.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Fu(new Kt,c,t),i[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?W_(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=o[p],f,E=c[p];if(m.mode===sn.TRIANGLES||m.mode===sn.TRIANGLE_STRIP||m.mode===sn.TRIANGLE_FAN||m.mode===void 0)f=r.isSkinnedMesh===!0?new Gs(x,E):new _t(x,E),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===sn.TRIANGLE_STRIP?f.geometry=Hc(f.geometry,pr):m.mode===sn.TRIANGLE_FAN&&(f.geometry=Hc(f.geometry,_s));else if(m.mode===sn.LINES)f=new Ys(x,E);else if(m.mode===sn.LINE_STRIP)f=new xi(x,E);else if(m.mode===sn.LINE_LOOP)f=new Zs(x,E);else if(m.mode===sn.POINTS)f=new Ks(x,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&q_(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Cn(f,r),m.extensions&&Li(i,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return r.extensions&&Li(i,u[0],r),u[0];let d=new bt;r.extensions&&Li(i,d,r),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new pt(Xn.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Si(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Cn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Ue;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Xs(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){let p=i.channels[u],g=i.samplers[p.sampler],x=p.target,m=x.node,f=i.parameters!==void 0?i.parameters[g.input]:g.input,E=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",E)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],m=u[4],f=[];for(let T=0,v=d.length;T<v;T++){let R=d[T],w=p[T],C=g[T],U=x[T],S=m[T];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let M=n._createAnimationTracks(R,w,C,U,S);if(M)for(let I=0;I<M.length;I++)f.push(M[I])}let E=new er(r,void 0,f);return Cn(E,i),E})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,K_)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new as:c.length>1?h=new bt:c.length===1?h=c[0]:h=new at,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Cn(h,r),r.extensions&&Li(n,h,r),r.matrix!==void 0){let u=new Ue;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!i.associations.has(h))i.associations.set(h,{});else if(r.mesh!==void 0&&i.meshCache.refs[r.mesh]>1){let u=i.associations.get(h);i.associations.set(h,{...u})}return i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new bt;n.name&&(r.name=i.createUniqueName(n.name)),Cn(r,n),n.extensions&&Li(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)r.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of i.associations)(d instanceof zt||d instanceof gt)&&u.set(d,p);return h.traverse(d=>{let p=i.associations.get(d);p!=null&&u.set(d,p)}),u};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ri[r.path]===ri.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ri[r.path]){case ri.weights:c=bn;break;case ri.rotation:c=Tn;break;case ri.translation:case ri.scale:c=En;break;default:switch(n.itemSize){case 1:c=bn;break;case 2:case 3:default:c=En;break}break}let h=i.interpolation!==void 0?G_[i.interpolation]:gi,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+ri[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof Tn?pl:fa;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function J_(s,e,t){let n=e.attributes,i=new At;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){let h=gl(Ss[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new L,l=new L;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=gl(Ss[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new Bt;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Fu(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=ml[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return Ge.workingColorSpace!==Et&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ge.workingColorSpace}" not supported.`),Cn(s,e),J_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?X_(s,e.targets,t):s})}var Ot=s=>document.getElementById(s),Di=Ot("stage"),xr=Ot("explode"),Hu=Ot("status"),$_=new da,xl=[{title:"\u6574\u8F66",detail:"整车状态下，点击车门查看座舱。",value:0},{title:"\u8F66\u8EAB",detail:"前盖与后舱盖升起，左右车门移开，露出座舱和车身内衬。",value:34},{title:"\u8F6E\u7EC4\u4E0E\u5236\u52A8",detail:"轮胎、轮圈与制动盘分层展开，可旋转查看卡钳与悬架。",value:68},{title:"\u5E95\u76D8\u4E0E\u52A8\u529B\u603B\u6210",detail:"中置 V8 升起，底架下移。旋转查看进排气管、弹簧和控制臂。",value:100}],_r=(s,e,t)=>new L(s,e,t),bs=(s,e,t)=>Xn.smoothstep(t,s,e),zu=matchMedia("(prefers-reduced-motion: reduce)").matches,ku=async()=>{return $_.parseAsync(await window.garageModel("italia30.glb"),"")},Gu=()=>{},Wu=!1,Vu=!1;function Ni(){Vu||(Vu=!0,Di.classList.add("engaged"),Ot("enter").hidden=!0)}function Xu(s){let[e,t]=s===3&&!Wu?["\u5E95\u76D8","\u5E95\u76D8\u4E0B\u79FB\uFF0C\u9732\u51FA\u5EA7\u8231\u4E0E\u4E0B\u90E8\u7ED3\u6784\u3002"]:[xl[s].title,xl[s].detail];Ot("part-title").textContent=e,Ot("part-detail").textContent=t,document.querySelectorAll("[data-part]").forEach(n=>n.setAttribute("aria-pressed",String(+n.dataset.part===s)))}function yl(){let s=+xr.value;Ot("percent").textContent=s+"%",xr.style.setProperty("--progress",s+"%"),Xu(s===0?0:s<=45?1:s<=79?2:3),Gu(s/100)}const collection=[
 ['Ferrari <span>458</span> Italia','',4.53,''],
 ['Ferrari <span>SF90</span> Spider','spider',4.66,'珍珠白 · 双座敞篷'],
 ['Lamborghini <span>Huracán</span>','huracan',4.59,'竞速黄 · 双门跑车'],
 ['Lamborghini <span>Urus SE</span>','urus',4.88,'白色车漆 · 亮黑外饰 · 黑紫座舱'],
 ['Mazda <span>RX-7</span> FD','rx7',4.29,'深梅紫 · 双转子 · FD3S']
];
const sceneLocations=[['金鸡湖全景','SUZHOU'],['维多利亚港','HONG KONG'],['上海白玉兰','SHANGHAI']];
async function j_(){let s=new ca({antialias:!0,alpha:!0});s.outputColorSpace=dt,s.toneMapping=yo,s.toneMappingExposure=1.15;
const {createDisplay}=await import('./display.mjs?v=67');
const quality=createDisplay(s,{Scene:Hs,Mesh:_t,Plane:yi,Shader:fn,Texture:gt,Target:Mn});
const phone=quality.device==='phone';
const [shadowSize,ambientHz,mirrorWidth,mirrorHz]={
 phone:[512,15,384,24],tablet:[1024,18,512,30],desktop:[1024,24,640,30],fast:[2048,24,640,40]
}[quality.device];
let fullDpr=1,currentDpr=fullDpr;
s.setPixelRatio(fullDpr),Di.prepend(s.domElement);let e=new Hs,t=new pt(33,1,.05,90),n=new ua(t,s.domElement);n.enablePan=!1,n.enableDamping=!zu,n.minDistance=3,n.maxDistance=28,n.maxPolarAngle=Math.PI*.491,n.minPolarAngle=.26,n.touches.ONE=pn.ROTATE,n.touches.TWO=pn.DOLLY_PAN;let i=_r(-4.65,1.42,6.92),r=_r(-.12,.825,0),o=!1;function a(){n.target.copy(r),t.position.copy(i),n.update()}let l=(F,J,he,Pe,$e)=>{let et=new bi(F,J);et.position.set(he,Pe,$e),e.add(et)};e.add(new nr(10931687,2564394,1.55)),l(16737358,3.15,-4,6,3),l(3667437,1.65,-3,2,-5),l(16755764,3,5,3,1);let c=document.createElement("canvas");c.width=128,c.height=128;let h=c.getContext("2d"),u=h.createRadialGradient(64,64,12,64,64,64);u.addColorStop(0,"rgba(0,0,0,.82)"),u.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=u,h.fillRect(0,0,128,128);let d=new _t(new yi(6,3.7),new Zt({map:new Js(c),transparent:!0,depthWrite:!1}));d.rotation.x=-Math.PI/2,d.position.y=.015,e.add(d);
const pendingCars=new Map();
// The Rosso lighting reference belongs to the 458 material, never the panorama.
const [{scene:p},waterfront,eastbank,lake,
 {cover458,housing458},{coat458},{latchSound},cabin458,{fitCabin},reflectionMap,{clearLayer,sportsRubber,machinedWheel,reflectionAtlas},{fitPanels,engineLiner,dressRotary}]=await Promise.all([
 ku(),...['lakeside-30.webp','eastbank-30.webp','sky30.jpg'].map(panoramaMap),
 import('./optics.mjs?v=73'),import('./rosso/paint.mjs?v=61'),import('./rosso/latches.mjs?v=45'),
 carSource('rosso/cabin'),import('./rosso/cabin.mjs?v=49'),panoramaMap('rosso/lake.webp'),
 import('./vehicle-finish.mjs?v=77'),import('./body-panels.mjs?v=99')
]);
if(window.neonGarage.firstView)await window.neonGarage.firstView
if(!window.neonGarage.skipShowroom())window.warmDefaultCar?.()
e.add(p);let g=F=>p.getObjectByProperty("name",F),x=g("LOD_A_FRONTBUMPER_mm_ext_3"),m=g("LOD_A_REARBUMPER_mm_ext_17");if(!x||!m)throw new Error("Model markers unavailable");let f=F=>new At().setFromObject(F).getCenter(_r()),E=f(x).sub(f(m));p.rotation.y=Math.PI+Math.atan2(E.z,E.x),p.updateMatrixWorld(!0);let T=new At().setFromObject(p);p.scale.setScalar(4.53/T.getSize(_r()).x),p.updateMatrixWorld(!0);let v=new At().setFromObject(p),R=v.getCenter(_r());p.position.set(-R.x,-v.min.y+.025,-R.z),p.updateMatrixWorld(!0);let w=new bt;e.add(w);let C=[new bt,new bt,new bt,new bt];for(let F of C)w.add(F);let U=[],S=[];p.traverse(F=>{F.name.startsWith("LOD_A_")&&S.push(F)});for(let F of S){let J=F.name;if(J.includes("TYRE")){let he=new bt;w.add(he),he.attach(F),U.push({group:he,side:Math.sign(f(he).z)||1}),F.userData.part=2}else{let he=/CHASSIS|EXHAUST/.test(J)?3:/INTERIOR|STEERING|SEAT/.test(J)?0:1;C[he].attach(F),F.userData.part=he}}w.updateMatrixWorld(!0),p.removeFromParent();// Turn each complete assembly outward without a negative scale.
for(const dst of U.filter(item=>item.side<0)){
 const cx=f(dst.group).x;
 const src=U.find(item=>item.side>0 && Math.abs(f(item.group).x-cx)<.1);
 if(!src)continue;
 const paired=src.group.clone(true);
 paired.rotation.y=Math.PI; paired.position.x=2*f(src.group).x;
 dst.group.clear().add(paired);
}
w.updateMatrixWorld(true);
const doors=[1,-1].map(side=>{
 const hinge=new bt;hinge.position.set(-.67,.57,side*.86);C[1].add(hinge);
 const name=side>0?'LEFT':'RIGHT';
 for(const obj of S){
   const part=obj.name.slice(6).split('_mm_')[0];
   if(['DOOR_','GLASS_','MIRROR_','MIRROR_GLASS_'].some(prefix=>part===prefix+name)){
     hinge.attach(obj);obj.userData.doorSide=side;
   }
 }
 return {side,hinge,amount:0,id:0};
});
const surfaceView={value:_r(0,0,0)}
const reflectedCoast={waterfront:reflectionAtlas(Js,waterfront),eastbank:reflectionAtlas(Js,eastbank)}
const realFinish={value:1},driving458={value:0},reflection458={value:reflectionMap}
// Give glazing a separate program from lamp lenses sharing the same material.
for(const part of S)if(/^LOD_A_GLASS_/.test(part.name))part.traverse(o=>{
 if(o.isMesh){o.material=o.material.clone();o.material.name='458_glazing';}
});
// The caliper atlas is also used by the engine and tail lights.
for(const {group} of U)group.traverse(mesh=>{
 if(mesh.isMesh&&mesh.material.name.endsWith('_misc')){
  mesh.material=mesh.material.clone();mesh.material.name='458_caliper';
 }
});
let M=new Set;w.traverse(F=>{if(F.isMesh)for(let J of[F.material].flat())M.add(J)});for(let F of M)/_ext$/.test(F.name)&&(F.roughnessMap=null,F.roughness=.36,F.metalness=.29,F.color.setRGB(.88,.7,.7),"clearcoat"in F&&(F.clearcoat=.14)),/windows/.test(F.name)&&(F.roughnessMap=null,F.roughness=.39,F.metalness=.12,F.color.setRGB(.35,.41,.47));
for(const mat of M){
 const kind=mat.name.split('_').pop();
 if(kind==='windows'||kind==='glazing'){
  mat.transparent=kind==='windows';mat.opacity=1;mat.depthWrite=!mat.transparent;mat.alphaTest=0;
  if(mat.transparent)mat.side=0;
  if('transmission' in mat){mat.transmission=0;mat.transmissionMap=null}
 }
 const finish=({ext:'body',glazing:'glass',wheel:'rim',tyre:'tyre',rotor:'brake'})[kind];
 if(finish){driverFinish(mat,0,finish);continue}
 mat.customProgramCacheKey=()=>kind;
 mat.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 partWorld;varying vec3 panelPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n panelPos=position;partWorld=(modelMatrix*vec4(position,1.)).xyz;');
 shader.fragmentShader='varying vec3 partWorld;varying vec3 panelPos;\n'+shader.fragmentShader.replace('#include <colorspace_fragment>',`
 #include <colorspace_fragment>
 vec3 N=normalize(normal);
 vec3 W=inverseTransformDirection(N,viewMatrix);
 vec3 P=panelPos;
 vec2 uvInk=vec2(P.x+P.z*.71,P.y-P.x*.28+P.z*.17);
 vec2 cell=floor(uvInk*vec2(4.,105.));
 float ink=fract(sin(dot(cell,vec2(41.7,79.3)))*2342.34)-.5;
 float edge=pow(1.-abs(dot(N,normalize(vViewPosition))),3.);
 float light=dot(W,normalize(vec3(-.35,.94,.13)))+.012*ink;
 vec3 c=gl_FragColor.rgb;
 #ifdef CABIN
 c=c*vec3(1.18,1.13,1.08)+vec3(.065,.063,.06)+.055*edge;
 #elif defined(GLASS)
 ${cover458}
 #elif defined(CAL458)
 vec2 wheelFace=vec2(P.y,-P.z);
 float radius458=length(wheelFace);
 vec2 arc458=wheelFace/max(radius458,.001);
 vec3 albedo458=sqrt(max(diffuseColor.rgb,vec3(0.)));
 float key458=light+.23*N.x+.21*arc458.y-.09*arc458.x;
 if(albedo458.r>albedo458.g*1.55&&albedo458.r>.19){
 c=mix(vec3(.47,.019,.047),vec3(.843,.045,.077),smoothstep(-.04,.035,key458));
 c+=vec3(.09,.131,.083)*smoothstep(.6,.68,key458);
 c*=.58+.49*smoothstep(.19,.72,albedo458.r);
 }else c*=.71;
 #else
 c=floor(c*13.+.5)/13.*vec3(.74,.74,.72)+vec3(.043,.038,.035)+ink*.014;
 #ifdef LAMP
 ${housing458}
 #endif
 #endif
 gl_FragColor.rgb=c;
 `);
 if(kind==='lights'||kind==='windows'){
  shader.uniforms.lit=driveLamp;
  shader.fragmentShader='uniform float lit;\n'+shader.fragmentShader;
 }
 shader.defines={...shader.defines,[({windows:'GLASS',cab:'CABIN',caliper:'CAL458',lights:'LAMP'})[kind]||'OTHER']:1};
 }
}
const study={value:0},brakes=[],liners=[],lid=new bt,deck=new bt;
C[1].add(lid,deck);
let I=new bt,frame=new bt,tray=new bt,kitPromise;
function requestKit(){
 if(!kitPromise)kitPromise=buildKit().catch(err=>{kitPromise=null;console.warn(err);if(!activeCar){xr.value=0;yl();hint.textContent='拆解资源加载失败，请重试'}});
 return kitPromise
}
async function buildKit(){
 const kit=(await $_.parseAsync(await window.garageModel('assembly.glb'),'')).scene;
I=kit.getObjectByName('Power'),frame=kit.getObjectByName('Frame'),tray=kit.getObjectByName('Cockpit');
C[3].add(frame);C[0].add(tray);w.add(I);I.userData.part=frame.userData.part=3;Wu=true;
brakes.push(...kit.children);for(let group of brakes){w.add(group);group.userData.part=2}

const hoodRails=brakes.splice(brakes.findIndex(g=>g.name==="HoodRails"),1)[0],deckRails=brakes.splice(brakes.findIndex(g=>g.name==="DeckRails"),1)[0];lid.add(hoodRails);deck.add(deckRails);liners.push(hoodRails,deckRails);
// Separate, untextured brake hardware in exploded view.
for(const group of brakes)group.traverse(mesh=>{
 if(!mesh.isMesh)return;
 const mat=mesh.material=mesh.material.clone();
 if(mat.color.r<=mat.color.g*2){driverFinish(mat,0,'brake',mesh.matrixWorld.clone());return}
 mat.customProgramCacheKey=()=>'458-study-red';
 mat.onBeforeCompile=shader=>{
  shader.fragmentShader=shader.fragmentShader.replace('#include <colorspace_fragment>',`
   #include <colorspace_fragment>
   vec3 axis458=inverseTransformDirection(normalize(normal),viewMatrix);
   float k458=dot(axis458,normalize(vec3(-.35,.94,.13)));
   gl_FragColor.rgb=mix(vec3(.47,.019,.047),vec3(.843,.045,.077),smoothstep(-.04,.035,k458))+vec3(.09,.131,.083)*smoothstep(.6,.68,k458);
  `);
 };
});
for(const part of [I,frame,tray,...brakes,...liners]){
 part.visible=false;part.traverse(o=>{if(o.isMesh)o.castShadow=true})
}
lastFrame='';if(!activeCar){separate(V);if(k>.79)Xu(3)}
}
const originals=[];
for(let {group} of U)group.traverse(o=>{if(o.isMesh&&/_(rotor|misc|caliper)$/.test(o.material.name))originals.push(o)});
for(let o of S){
 let name=o.name.slice(6);
 if(/^HOOD/.test(name))lid.attach(o);
 if(/^(BOOT|GLASS_BOOT)/.test(name))deck.attach(o);
 if(/^CHASSIS_mm_(lights|badges)/.test(name))C[1].attach(o);
 if(/^(CHASSIS_mm_(misc|chassis)|EXHAUST)/.test(name))originals.push(o)
}
w.updateMatrixWorld(true);
// Weld normals across UV seams, bridge open edges, and retain the painted surface.
const linerMat=new vi({color:0x313743,roughness:.51,metalness:.33,side:2});
const hemMat=new vi({color:0x920d18,roughness:.33,metalness:.35,side:2});
function thicken(mesh,depth){
 if(!mesh.geometry){for(let child of mesh.children)thicken(child,depth);return}
 const geo=mesh.geometry,attr=geo.attributes.position,idx=geo.index;
 const points=[],weld=new Map,edges=new Map,tri=[];
 for(let i=0;i<attr.count;i++){
   const p=_r().fromBufferAttribute(attr,i).applyMatrix4(mesh.matrixWorld),key=p.toArray().map(a=>Math.round(a*10000)).join(',');
   if(!weld.has(key))weld.set(key,{p,n:_r(0,0,0),id:i});
   points.push(weld.get(key))
 }
 function edge(a,b){const key=Math.min(a.id,b.id)+'/'+Math.max(a.id,b.id);if(edges.has(key))edges.delete(key);else edges.set(key,[a,b])}
 for(let i=0;i<(idx?.count??attr.count);i+=3){
   let [a,b,c]=[0,1,2].map(j=>points[idx?idx.getX(i+j):i+j]);
   let face=b.p.clone().sub(a.p).cross(c.p.clone().sub(a.p)).normalize();
   for(let q of [a,b,c])q.n.add(face);
   tri.push(a,b,c);edge(a,b);edge(b,c);edge(c,a)
 }
 let inverse=mesh.matrixWorld.clone().invert();
 for(let v of weld.values()){v.inner=v.p.clone().addScaledVector(v.n.normalize(),-depth).applyMatrix4(inverse);v.p.applyMatrix4(inverse)}
 const inside=[],rim=[];
 for(let q of tri)inside.push(...q.inner);
 for(let [a,b] of edges.values())for(let p of [a.p,b.p,b.inner,b.inner,a.inner,a.p])rim.push(...p);
 for(let [list,mat] of [[inside,linerMat],[rim,hemMat]])if(list.length){
   const geo2=new geo.constructor();geo2.setAttribute('position',new attr.constructor(new Float32Array(list),3));geo2.computeVertexNormals();const skin=new _t(geo2,mat);liners.push(skin);mesh.add(skin)
 }
}
for(let o of S)if(/(BODY|BUMPER|DOOR_LEFT|DOOR_RIGHT|HOOD|BOOT)_mm_ext/.test(o.name))thicken(o,/DOOR/.test(o.name)?.029:.019)
// Pivots in the assembled car's coordinates, independent of the exploded transforms.
const lidButtons=[Ot('front458'),Ot('rear458')];
const lids458=[lid,deck].map((node,j)=>{
 const p=j?_r(.78,1.154,0):_r(-.878,.831,0);
 const axis=new bt;axis.userData.lidIndex=j;axis.position.copy(p);C[1].add(axis);
 axis.attach(node);
 return {node,axis,p,u:0,on:false,goal:0,start:0,at:0,length:0}
});
const bootBin=new bt;bootBin.visible=false;C[1].add(bootBin);
const binMat=new vi({color:0x171820,metalness:.06,roughness:.9});
function lining(x,y,z,l,h,b,angle=0){
 const m=new _t(new is(l,h,b),binMat);m.position.set(x,y,z);m.rotation.z=angle;bootBin.add(m)
}
lining(-1.47,.365,0,.97,.055,1.01);
lining(-1.94,.45,0,.055,.22,1.05);
lining(-1.01,.55,0,.05,.351,1.05);
for(const side of [-1,1]){
 lining(-1.47,.49,.501*side,.97,.275,.045,.18);
 lining(-1.47,.622,.537*side,1,.035,.11,.18)
}
for(let j=-5;j<=5;j++)lining(-1.47,.396,j*.069,.71,.01,.018)
function lidLabel(j,on){
 const btn=lidButtons[j];btn.setAttribute('aria-pressed',String(on));
 const action=(on?'关闭':'打开')+(j?'后盖':'前盖');
 btn.setAttribute('aria-label',action);btn.title=action;
 btn.textContent=j?'后盖':'前盖'
}
lidButtons.forEach((_,j)=>lidLabel(j,false));
function stowLids(){
 if(activeCar)loaded.get(activeCar)?.userData.poseLids(0,0);
 for(const {axis} of lids458)axis.rotation.z=0;
 lastFrame='';
 lids458.forEach((panel,j)=>{panel.u=panel.goal=panel.length=0;panel.on=false;lidLabel(j,false)});
}
lidButtons.forEach((btn,j)=>btn.onclick=()=>{
 if(run)return;
 if(!activeCar&&!Wu)requestKit();
 Ni();
 if(k||V>.008){xr.value=0;yl();cancelFlight();V=k=0;restoreAngle()}
 const panel=lids458[j];
 panel.on=!panel.on;panel.start=panel.u;panel.goal=+panel.on;panel.at=performance.now();
 panel.length=zu?1:Math.max(140,Math.abs(panel.goal-panel.u)*(panel.on?960:680));
 lidLabel(j,panel.on);latchSound(panel.on,j);lastFrame='';
});
function tickLids(){
 lids458.forEach((panel,j)=>{
  if(panel.length){
   const k=Math.min(1,(performance.now()-panel.at)/panel.length);
   panel.u=panel.start+(panel.goal-panel.start)*(k*k*(3-2*k));
   if(k>=1){panel.length=0;latchSound(panel.on,j,true)}
   lastFrame=''
  }
 });
}
function hinge458(show,body){
 lids458.forEach((panel,j)=>{
  panel.axis.rotation.z=panel.u*(j?1.03:-1.08);
  panel.node.position.copy(panel.p).multiplyScalar(-1);
  panel.node.position.x+=body*(j?.37:-.41);panel.node.position.y+=body*.34
 });
 const front=lids458[0].u>.001,rear=lids458[1].u>.001;
 bootBin.visible=front;
 if(front||rear)for(const m of liners)m.visible=true;
 I.visible=show||rear;
}

hinge458(false,0);
function separate(v){
 const body=bs(0,.34,v),rims=bs(.34,.68,v),base=bs(.68,1,v);
 study.value=body;
 tickLids();
 if(activeCar){
  loaded.get(activeCar).userData.poseLids(lids458[0].u,lids458[1].u);
  loaded.get(activeCar).userData.explode(v,body,rims,base);
  w.position.y=.32*base;t.zoom=1/(1+.24*body+.23*rims+.15*base);return
 }
 const show=v>.008&&!activeCar;
 for(let g of liners)g.visible=show;study.value=body;
 if(show)for(let d of doors)d.hinge.rotation.y=0;
 frame.visible=I.visible=show;
 for(let o of originals)o.visible=!show;
 for(let g of brakes){g.visible=show;g.position.z=(g.name.endsWith('L')?1:-1)*.57*rims}
 C[1].position.y=.78*body+.31*base;
 C[0].position.y=.19*body+.13*base;C[3].position.y=-.31*base;
 for(let d of doors)if(!d.id){d.hinge.position.z=d.side*(.86+.57*body);d.hinge.position.y=.57-.13*body}
 hinge458(show,body);
 for(let {group,side} of U){group.position.z=side*1.28*rims;group.position.y=.045*rims}
 I.position.set(.88*base,.04*body+.40*base,0);
 w.position.y=.31*base;t.zoom=1/(1+.27*body+.23*rims+.14*base);
}
const dock=new bt;e.add(dock);
async function panoramaMap(path){
 const photo=new Image();photo.src=path;await photo.decode();
 const map=new Js(photo);map.colorSpace=dt;return map;
}

for(const img of [waterfront,eastbank]){img.generateMipmaps=false;img.minFilter=1006;img.needsUpdate=true}
const tide={value:0};
const lakeShader=`uniform float tide;uniform sampler2D kowloon;
uniform sampler2D portArt,cloudArt;
vec3 harbour(vec3 v,float h,float yaw){
 float a=atan(v.x,-v.z)-yaw;
 a=atan(sin(a),cos(a));
 float b=a<0.?a+3.141593:a-3.141593;
 float u=.466+a*.666;
 float wet=smoothstep(.009,.045,-h);
 float ripple=sin(531.*h+8.*sin(a*7.+h*50.)+1.57*tide)+.56*sin(974.*h-25.*a-tide*2.1);
 vec3 sea=texture2D(portArt,vec2(clamp(u+.00067*ripple*wet,.002,.998),clamp(.452+h*1.31+.00028*ripple*wet,.004,.996))).rgb;
 sea*=1.+wet*.074*ripple;
 float glimmer=pow(max(0.,sin(a*96.+ripple*1.8+tide)),9.)*wet;
 sea+=glimmer*(.089*sea+vec3(.0018,.0026,.003));
 float sideU=a<0.?(a+1.92)/1.40:.15+(a-.72)/1.68;
 vec3 coast=texture2D(cloudArt,vec2(clamp(sideU,.003,.997),(a<0.?.5:0.)+.5*clamp(.405+h*1.94,.015,.985))).rgb;
 // Keep the western clock tower on the promenade only. Include the eastern K11 sign.
 float streetU=.678+b*.244;
 vec3 city=texture2D(kowloon,vec2(clamp(streetU,.004,.996),clamp(.536+h*1.23,.01,.99))).rgb;
 float az=abs(a);
 vec3 col=mix(sea,coast,smoothstep(a<0.? .58:.72,a<0.? .68:.797,az));
 col=mix(col,city,smoothstep(a<0.?1.83:2.02,a<0.?1.916:2.13,az));
 col=mix(col,vec3(.009,.014,.024),smoothstep(.135,.198,-h)*(1.-smoothstep(1.8,2.2,az))*smoothstep(.54,.74,az));
 col=mix(col,vec3(.005,.008,.016),smoothstep(.238,.294,h));
 return mix(col,vec3(.006,.008,.02),1.-smoothstep(-.54,-.28,h));
}
uniform float environmentId;
uniform float environmentYaw;
uniform sampler2D eastSky;
uniform sampler2D westSky;
vec3 rooftopColor(vec3 rayDir,float elev){
 float a=atan(rayDir.x,-rayDir.z)-environmentYaw;
 a=atan(sin(a),cos(a));
 float u=.5+.058*exp(-a*a*.92)-.046*exp(-a*a*3.)+.51*a/sqrt(1.+.70*a*a);
 float row=.619+elev*.95;
 vec3 c=texture2D(eastSky,vec2(clamp(u,.002,.998),clamp(row,.004,.996))).rgb;
 float other=.5+(a<0.?a+3.141593:a-3.141593)/4.26;
 vec3 back=texture2D(westSky,vec2(clamp(other,.002,.998),clamp(.56+(row-.5)*1.21,.005,.995))).rgb;
 vec3 tone=texture2D(eastSky,vec2(.128+.103*sin(a*2.),clamp(row,.506,.99))).rgb;
 vec3 b=back*vec3(1.13,.75,.67)+vec3(.072,.025,.062);
 b+=vec3(.285,.074,.089)*smoothstep(.26,.518,row);
 b=mix(b,tone,smoothstep(.668,.746,row));
 c=mix(c,b,smoothstep(1.06,1.41,abs(a)));
 c=mix(c,vec3(.06,.089,.36),smoothstep(.92,1.14,row));
 return mix(c,vec3(.05,.022,.06),1.-smoothstep(-.13,.04,row));
}
uniform vec3 showLight;uniform float study;uniform float lapView;uniform sampler2D waterfront,eastbank;
 vec3 sector(float id,float x,float altitude){
   // Clockwise from west: west, north, east, south.
   bool west=id<.5, south=id>2.5;
   float t=clamp(x,-.55,.55)/.55;
   float focus=south?.42:(west?.46:0.);
   float u=.5+.5*t*(1.+focus*(1.-t*t));
   float waterline=west?mix(373.,389.,smoothstep(.48,.76,u)):(south?384.:(id<1.5?375.:371.));
   float heightScale=south?1990.:(west?1510.:(id==2.?1990.:1760.));
   float height=(altitude+.012)*heightScale;float row=waterline-mix(height,max(height,0.)-110.*(1.-exp(min(height,0.)/340.)),lapView);
   float v=(id<1.5?1.:.5)-clamp(row,5.,505.)/1024.;
   vec2 st=vec2(clamp(u,.002,.998),v);
   vec3 col=(west||south)?texture2D(waterfront,st).rgb:texture2D(eastbank,st).rgb;
   if(row<329. && max(col.r,col.g)<.105){
 vec2 d=vec2(.0022,0.);
 vec3 l=(west||south)?texture2D(waterfront,st-d).rgb:texture2D(eastbank,st-d).rgb;
 vec3 r=(west||south)?texture2D(waterfront,st+d).rgb:texture2D(eastbank,st+d).rgb;
 col=min(col,max(l,r)+.001);
 }
 if(west && u>.59 && u<.92){
     // Atlas coordinates keep the effect anchored to the perforated facade.
     float px=u*1536.;
     float roof=317.-.079*(px-961.)+.000045*pow(abs(px-1120.),2.);
     float base=348.-6.*smoothstep(1120.,1160.,px)-10.*smoothstep(1250.,1310.,px);
     float wall=smoothstep(944.,958.,px)*(1.-smoothstep(1380.,1390.,px))
        *smoothstep(roof-6.,roof+2.,row)*(1.-smoothstep(base-2.,base+3.,row));
     float water=smoothstep(939.,995.,px)*(1.-smoothstep(1205.,1290.,px))
        *smoothstep(390.,401.,row)*(1.-smoothstep(445.,497.,row));
     // Change only red light, retaining white highlights, dark cladding and golden eaves.
     float red=max(0.,col.r-min(col.g,col.b));
     float warmth=(col.r-col.g)/max(.001,col.r-col.b);
     float target=smoothstep(.35,.77,warmth)*smoothstep(.01,.06,red);
     col=max(vec3(0.),col+showLight*red*target*(wall+.73*water));
   }
   // Fade gradually above the skyline. Preserve lights at the top of the
   // wheel and east tower, but never extend the clamped atlas edge upwards.
   float lightsAbove=smoothstep(.035,.115,max(col.r,col.g))*smoothstep(5.,16.,row);
   float upperSky=(1.-smoothstep(5.,128.,row))*(1.-lightsAbove);
   col=mix(col,vec3(.0016,.016,.042),upperSky);
   col=mix(col,vec3(.001,.009,.019),smoothstep(455.,505.,row));
   return col;
 }
 vec3 lakeView(vec3 v,float elevation){
   // A single defined return value survives ANGLE's D3D branch flattening.
   vec3 color=vec3(0.);
   if(environmentId>1.5)color=rooftopColor(v,elevation);
   else if(environmentId>.5)color=harbour(v,elevation,environmentYaw);
   else{
     float dir=(atan(v.x,-v.z)-environmentYaw-.073)/1.570796327;
     float h=elevation+.035;
     float a=floor(dir), x=fract(dir);
     // Blend the same sectors for skyline, clouds and reflections.
     color=sector(mod(a,4.),x,h);
     if(x>.45)color=mix(color,sector(mod(a+1.,4.),x-1.,h),smoothstep(.45,.55,x));
   }
   return color;
 }`;
let sceneIndex=0,dockMode=false;

const sceneMenu=Ot('scene-menu');
const locationsUniform={value:0},orientation={value:0};

const sides={value:eastbank};
// Race and showroom share this texture even if a Suzhou race is opened first.
const port=new Js()
let portPromise,harbourImage
function loadHarbourImage(){
 if(!harbourImage)harbourImage=panoramaMap('harbour26.webp').then(map=>{
  port.copy(map);port.needsUpdate=true;quay.value=port
 }).catch(error=>{harbourImage=null;throw error})
 return harbourImage
}
function loadPort(){
 if(!portPromise)portPromise=Promise.all([panoramaMap('regent.webp'),panoramaMap('coast.webp'),loadHarbourImage()]).then(([a,b])=>{kowloon.value=a;sides.value=b}).catch(err=>{portPromise=null;throw err});
 return portPromise
}
const quay={value:waterfront},kowloon={value:eastbank};
const eastSky={value:waterfront},westSky={value:eastbank};
const sfView={value:0};
let skyPromise,plannedScene=0;
function loadShanghai(){
 if(!skyPromise)skyPromise=Promise.all(['dusk.webp','shanghai-bund.webp'].map(panoramaMap)).then(([a,b])=>{
  eastSky.value=a;westSky.value=b;
 }).catch(err=>{skyPromise=null;throw err});
 return skyPromise;
}
function updateLocation(){
 const [name,city]=sceneLocations[sceneIndex];
 Ot('loc-index').textContent='0'+(sceneIndex+1);Ot('loc-city').textContent=city;Ot('loc-name').textContent=name;
 sceneMenu.dataset.scene=String(sceneIndex);
 document.querySelector('.placename').textContent=(sceneIndex===2?'上海白玉兰广场观景台':name)+(sceneIndex===2?' · 日暮':' · 夜间展厅');
 Di.setAttribute('aria-label',document.querySelector('h1').textContent+' · '+name);
 const labels=['金鸡湖全景','维多利亚港','上海白玉兰广场观景台'];
 for(const [key,delta] of [['prev',2],['next',1]]){
  const el=Ot('scene-'+key);el.title='切换至'+labels[(sceneIndex+delta)%3];el.setAttribute('aria-label',el.title)
 }
}
// Directions in radians from the harbour camera, in clockwise viewing order.
const hkViews=[[0,"维港夜景"],[.277,"湾仔会展"],[.658,"中环摩天轮"],[1.658,"尖沙咀钟楼"],[-2.88,"丽晶酒店"],[-2.035,"K11 MUSEA"],[-1.53,"星光大道"]];
const shViews=[[0,'陆家嘴'],[-1.53,'外滩方向'],[-Math.PI,'城市夜景'],[1.51,'滨江夜色']];
function centerAzimuth(){if(dockMode)return .64;return sceneIndex===2?[.635,.665,.56,.56,.63][activeCar]:(activeCar===1&&!dockMode?.666:activeCar===0?.582:.09)}
async function cycleScene(delta){
 if(run)return;
 const idx=plannedScene=(plannedScene+delta+3)%3;
 if(idx===2||idx===1){
  sceneMenu.setAttribute('aria-busy','true');Ot('loc-name').textContent='载入中…';
  try{await (idx===1?loadPort():loadShanghai())}catch(err){
   if(plannedScene===idx){plannedScene=sceneIndex;sceneMenu.removeAttribute('aria-busy');updateLocation();hint.textContent='全景加载失败，请重试'}
   return
  }
  if(idx!==plannedScene)return
 }
 sceneMenu.removeAttribute('aria-busy');
 if(run){plannedScene=sceneIndex;updateLocation();return}
 if(flight)flight=null;
 sceneIndex=idx;dockMode=idx===1;n.maxDistance=dockMode?13:28;floorMesh.scale.setScalar(dockMode?16:1);locationsUniform.value=idx;
 document.body.classList.toggle('pier',dockMode);
 scenes=idx===2?shViews:idx===1?hkViews:lakeViews;facing=-1;
 if(!k&&!opened&&!cabinMove&&!closeUp){
  if(idx===1)harbourView();else if(idx===2)rooftopView();
  else if(activeCar)defaultAngle(activeCar);else a()
 }
 updateLocation();labelView();lastFrame='';
 if(!zu&&Ot('loc-index').animate){
  for(const el of [Ot('loc-index'),Ot('loc-name')])el.animate([{transform:'translateY('+delta*12+'px)',opacity:.15},{transform:'translateY(0)',opacity:1}],{duration:235,easing:'ease-out'});
  s.domElement.animate([{opacity:.65},{opacity:1}],{duration:320,easing:'ease-out'})
 }
}
Ot('scene-prev').onclick=()=>cycleScene(-1);
Ot('scene-next').onclick=()=>cycleScene(1);
sceneMenu.onkeydown=ev=>{if(['ArrowRight','ArrowLeft'].includes(ev.key)){ev.preventDefault();cycleScene(ev.key==='ArrowRight'?1:-1)}};

// Keep the same sightline over the railing on reset and on a tour of the bay.
const bayRadius=8.55,bayRise=1.16;
function harbourView(){
 cancelFlight();const h=activeCar===3?1.28:1.15;
 n.target.set(0,h,0);
 t.position.set(-Math.sin(.64)*bayRadius,h+bayRise,Math.cos(.64)*bayRadius);
 n.update();lastFrame=''
}
function rooftopView(){
 cancelFlight();const angle=centerAzimuth(),h=2.38;
 n.target.set(0,h,0);t.position.set(-13.4*Math.sin(angle),h+.64,13.4*Math.cos(angle));n.update();
}
const sky=new _t(new is(88,74,88),new fn({
 side:1,depthWrite:false,uniforms:{tide,environmentId:locationsUniform,environmentYaw:orientation,eastSky,westSky,kowloon,portArt:quay,sfView,study,showLight:{value:_r(0,0,0)},lapView:{value:0},cloudArt:sides,waterfront:{value:waterfront},eastbank:{value:eastbank}},
 vertexShader:`varying vec3 ray;void main(){ray=position-cameraPosition;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec3 ray;uniform float sfView;
 ${lakeShader}
 void main(){
   vec3 v=normalize(ray);
   vec3 color=lakeView(v,asin(clamp(v.y,-1.,1.)));
   if(sfView>.5){
 float a=atan(v.x,-v.z)-.666;
 a=atan(sin(a),cos(a));
 float h=asin(clamp(v.y,-1.,1.));
 float rot=a+environmentYaw+.073;
 color=lakeView(vec3(sin(rot),v.y,-cos(rot)),h);
 if(abs(a)<.81)color=mix(sector(0.,a*.71,h*1.29),color,smoothstep(.61,.81,abs(a)));
 }
 if(environmentId<.5)color=mix(color,vec3(.002,.007,.02),smoothstep(.16,.355,v.y));
 gl_FragColor=vec4(mix(color*vec3(.91,.94,.98),vec3(.004,.012,.019),study),1.);
   #include <colorspace_fragment>
 }`
}));dock.add(sky);
const mirror=new Mn(mirrorWidth,mirrorWidth*9/16);
const deckScale={value:1};
const slab=new vi({color:0xffffff,roughness:.85,metalness:0});
slab.onBeforeCompile=g=>{
 Object.assign(g.uniforms,{tide,environmentId:locationsUniform,deckScale,sfView,quay});g.uniforms.study=study;g.uniforms.lake={value:lake};g.uniforms.reflected={value:mirror.texture};
 g.vertexShader='varying vec3 ground;varying vec4 proj;\n'+g.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n ground=(modelMatrix*vec4(position,1.)).xyz;proj=gl_Position;');
 g.fragmentShader='uniform float sfView;uniform sampler2D quay;uniform float tide;uniform float environmentId; uniform float deckScale; varying vec3 ground;varying vec4 proj;uniform float study;uniform sampler2D lake;uniform sampler2D reflected;\n'+g.fragmentShader.replace('#include <colorspace_fragment>',`
 vec2 st=vec2(ground.x+ground.z,ground.z-ground.x);
 float grain=fract(sin(dot(floor(st*vec2(5.,140.)),vec2(22.3,43.6)))*731.)-.5;vec2 tile=vec2(.5+.49*sin(st.x*.31),.14+.125*sin(1.22-st.y*.64+grain*.035));
 vec3 pavement=texture2D(lake,tile).rgb;
 float jitter=fract(sin(dot(floor(st*vec2(11.,210.)),vec2(45.3,13.6)))*1493.)-.5;
 vec2 coord=proj.xy/proj.w*.5+.5;
 vec4 reflectedCar=texture2D(reflected,coord+vec2(jitter*.005,jitter*.028));
 float seams=step(.994,fract(ground.z*.86))+.6*step(.996,fract(ground.x*.38));
 float shadowTerm=clamp(dot(outgoingLight,vec3(.21,.71,.08))*.72,.09,1.);
 vec3 base=(pavement*vec3(.68,.72,.78)+vec3(.004,.007,.011))*(1.-.47*seams)*shadowTerm;
 base=mix(base,vec3(.004,.012,.019)+.011*exp(-.08*dot(ground,ground)),study*.975);gl_FragColor.rgb=base*(1.-reflectedCar.a*.62)+reflectedCar.rgb*(.265+.11*jitter);
 if(environmentId>.5&&environmentId<1.5&&study<1.){
 vec2 xy=vec2(.802*ground.x+.597*ground.z,.802*ground.z-.597*ground.x);
 float cam=.802*cameraPosition.z-.597*cameraPosition.x;
 float dist=length(ground.xz-cameraPosition.xz);
 float water=(1.-smoothstep(-5.87,-5.69,xy.y))*smoothstep(-5.3,-4.65,cam);

 if(water>.99&&dist>24.)discard;
 vec2 stoneUV=xy*vec2(.87,1.47);
 stoneUV.x+=mod(floor(stoneUV.y),2.)*.5;
 vec2 line=abs(fract(stoneUV+.5)-.5);
 float joint=smoothstep(.001,.009,min(line.x,line.y));
 float tileHash=fract(sin(dot(floor(stoneUV),vec2(17.18,86.95)))*744.);
 vec3 tileCol=(vec3(.024,.024,.034)+.009*tileHash+.011*grain+.004*jitter)*(.61+.39*joint)*shadowTerm;
 float inland=smoothstep(-4.,6.,xy.y);
 vec2 wobble=vec2(grain*.07+jitter*.036,jitter*.045);
 float lobe=pow(max(0.,cos(xy.x*1.12+wobble.x*3.)),12.)*(.52+.48*cos(xy.y*.97+grain*1.21));
 vec3 bounce=mix(vec3(.043,.048,.085),vec3(.29,.132,.038),inland);
 tileCol+=bounce*lobe*(.65+jitter*.57)*joint*shadowTerm;
 tileCol+=vec3(.14,.047,.012)*exp(-.26*pow(abs(xy.y+5.45),2.))*pow(max(0.,cos((xy.x-5.1)*.616)),16.);
 vec3 seaRipple=texture2D(quay,vec2(.46+.44*sin(xy.x*.18+jitter*.018),.25+.123*sin(xy.y*3.2+jitter*.8+.028*sin(tide*1.46+xy.x*2.)))).rgb;
 tileCol=mix(tileCol,.01+seaRipple*.51,water);
 gl_FragColor.rgb=mix(tileCol*(1.-.77*reflectedCar.a)+reflectedCar.rgb*(.34+.14*jitter),gl_FragColor.rgb,study);
 }
 if(sfView>.5){
 vec2 q=fract(ground.xz*vec2(.65,1.12));
 float joint=smoothstep(.0,.009,min(q.x,q.y));
 vec3 stone=vec3(.052,.067,.102)+.012*grain+.009*jitter;
 stone+=vec3(.128,.061,.012)*smoothstep(.7,3.,ground.x)+.038*pavement;
 float contact=smoothstep(.55,1.16,length(ground.xz*vec2(.44,1.06)));
 gl_FragColor.rgb=stone*mix(.49,1.,joint)*shadowTerm*mix(.085,1.,contact);
 }
 if(environmentId>1.5){
  float rDeck=length(ground.xz)/deckScale;
  if(rDeck>4.055)discard;
  float aa=max(.002,fwidth(rDeck));
  vec3 stone=mix(vec3(.34,.242,.344),vec3(.56,.397,.441),smoothstep(.2,4.,rDeck));
  stone+=vec3(.006,.008,.01)*(grain*.53+jitter*.35);
  float segment=abs(fract(atan(ground.x,ground.z)*3.8197186+.5)-.5);
  stone*=1.-.16*smoothstep(2.85,3.1,rDeck)*(1.-smoothstep(.0,.009,segment));
  float band=abs(rDeck-3.777);
  float line=(1.-smoothstep(.009,.009+aa,band))*min(1.,.028/aa);
  float thin=abs(rDeck-3.706);
  float inner=(1.-smoothstep(.004,.004+aa,thin))*min(1.,.012/aa);
  vec3 li=vec3(1.,.75,.54)*(line+.58*inner+.17*exp(-band*26.));
  float contact=smoothstep(.4,1.12,length(ground.xz*vec2(.45,.97)));
  gl_FragColor.rgb=stone*shadowTerm*mix(.35,1.,contact)*(1.-reflectedCar.a*.58)+.19*reflectedCar.rgb+li;
 }
 #include <colorspace_fragment>
 `);
};
const floorMesh=new _t(new yi(15,15),slab);floorMesh.position.y=-.01;floorMesh.rotation.x=-Math.PI/2;floorMesh.receiveShadow=true;dock.add(floorMesh);
// White Magnolia • solid tiered observation platform with continuous light coves.
const roof=new bt;dock.add(roof);
function deckBand(r0,y0,r1,y1,color,glow=false){
 const count=192,g=new yi(1,1,count,1),pos=g.attributes.position;
 for(let i=0;i<=count;i++){
  const a=i/count*Math.PI*2,c=Math.cos(a),s=Math.sin(a);
  pos.setXYZ(i,c*r0,y0,s*r0);pos.setXYZ(i+count+1,c*r1,y1,s*r1)
 }
 g.computeVertexNormals();
 const mat=glow?new Zt({color,side:2,toneMapped:false}):new vi({color,side:2,roughness:.44,metalness:.22,emissive:color,emissiveIntensity:.13});
 const panel=new _t(g,mat);panel.raycast=()=>{};roof.add(panel)
}
for(let i=0;i<4;i++){
 const r=4.05+.255*i,y=-.01-.147*i;
 deckBand(r,y,r+.028,y,0x435c73);
 deckBand(r+.028,y,r+.046,y-.022,0xffe1be,true);
 deckBand(r+.046,y-.022,r+.047,y-.038,0xd3b4cf,true);
 deckBand(r+.047,y-.038,r+.047,y-.147,0x0a1626);
 deckBand(r+.047,y-.147,r+.255,y-.147,0x32315a)
}
deckBand(5.06,-.598,5.84,-.598,0x646480,true);
deckBand(5.84,-.598,5.87,-.64,0xffdaad,true);
deckBand(5.87,-.64,5.87,-.88,0x262136,true);
deckBand(5.87,-.88,5.14,-.91,0x161522,true);
deckBand(5.14,-.91,5.14,-2.8,0x292436,true);
deckBand(5.78,.1,5.78,.119,0xffdac3,true);
const crown=new bt;roof.add(crown);crown.rotation.y=-.635;
function detail(x,y,z,w,h,d,color,rot=0){
 const part=new _t(new is(w,h,d),new Zt({color,toneMapped:false}));part.position.set(x,y,z);part.rotation.y=rot;part.raycast=()=>{};crown.add(part);return part
}
for(let j=0;j<48;j++){
 const a=j*Math.PI/24;
 for(let k=0;k<2;k++){
 const ang=a+k*Math.PI/48;
 detail(5.168*Math.sin(ang),-1.82,5.168*Math.cos(ang),.30,1.66,.028,k?0x201f33:0x302638,ang);
 detail(5.2*Math.sin(ang),-1.21,5.2*Math.cos(ang),.17,.034,.023,j%4?0xffbc82:0x9e684d,ang);
 }
 detail(5.78*Math.sin(a),-.25,5.78*Math.cos(a),.018,.7,.018,0x756075)
}
// Rounded three-cornered tower under the circular viewing platform.
{
 const N=144,shape=[];
 let length=0;
 for(let i=0;i<=N;i++){
  const a=i*2*Math.PI/N,x=9.65*Math.sin(a)-1.93*Math.sin(2*a),z=8.95*Math.cos(a)+1.78*Math.cos(2*a);
  if(i)length+=Math.hypot(x-shape[i-1].x,z-shape[i-1].z);
  shape.push({x,z,a,l:length,lift:1.26*Math.pow(Math.max(0,(Math.abs(x)-5.9)/4.42),2)})
 }
 const rings=[[0,0,0],[.31,.06,.31],[.52,.22,.52],[.7,.45,.7],[.88,.73,.88],[1,1,1],[1,1,1.008],[1,1,1.04],[1,.75,2],[1,.36,4],[1,0,7],[1,0,53]];
 const g=new yi(1,1,N,rings.length-1),p=g.attributes.position;
 rings.forEach(([r,k,v],j)=>shape.forEach(({x,z,a,l,lift},i)=>{
  const idx=j*(N+1)+i;
  p.setXYZ(idx,5.08*Math.sin(a)*(1-r)+x*r,-2.52+lift*k-Math.max(0,v-1)*1.12,5.08*Math.cos(a)*(1-r)+z*r);
  g.attributes.uv.setXY(idx,l/length,v)
 }));
 g.deleteAttribute('normal');
 const building=new _t(g,new fn({side:2,vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
 fragmentShader:`varying vec2 st;void main(){
 float u=st.x,v=st.y;
 float sheen=.5+.5*cos(18.84956*u+1.2);
 vec3 c;
 if(v<1.){
 float seam=smoothstep(.453,.498,abs(fract(u*96.)-.5));
 c=mix(vec3(.078,.085,.151),vec3(.31,.265,.355),sheen*v);
 c*=1.-.25*seam;
 c+=vec3(.09,.069,.053)*smoothstep(.85,1.,v);
 }else{
 vec2 grid=vec2(u*138.,v-1.);
 vec2 f=fract(grid);
 float lit=fract(sin(dot(floor(grid),vec2(77.23,13.61)))*3245.);
 float bar=1.-smoothstep(.015,.08,min(f.x,1.-f.x));
 float band=1.-smoothstep(.66,.73,f.y);
 c=mix(vec3(.056,.055,.106),vec3(.26,.19,.23),sheen);
 c+=vec3(.46,.29,.13)*(.26+.74*lit)*band;
 c*=1.-.62*bar;
 c=mix(c,vec3(.114,.093,.142),smoothstep(.7,.8,f.y));
 c+=vec3(.42,.27,.16)*smoothstep(.73,.85,f.y)*(1.-smoothstep(.87,.96,f.y));
 c=mix(c,vec3(1.,.83,.57),1.-smoothstep(.024,.054,abs(f.y-.075)));
 }
 gl_FragColor=vec4(c,1.);}`}));
 building.raycast=()=>{};crown.add(building);
}
for(let i=0;i<24;i++){
 const a=.77-i*.029,y=-.61-i*.08;
 detail(6.18*Math.sin(a),y,6.18*Math.cos(a),.209,.105,.832,0x424666,a);
 detail(6.18*Math.sin(a),y+.052,6.18*Math.cos(a),.026,.018,.81,0xfcd1a3,a);
 if(i%3===0)detail(6.58*Math.sin(a),y+.315,6.58*Math.cos(a),.027,.65,.027,0x8d8b9b,a);
 const hand=detail(6.58*Math.sin(a),y+.65,6.58*Math.cos(a),.22,.025,.028,0xf6d4ae,a);hand.rotation.order='YXZ';hand.rotation.z=.397
}
// Bake static steps, balusters and mullions into a single indexed draw.
{
 const parts=crown.children.filter(m=>m.material.isMeshBasicMaterial),verts=[],colors=[],indices=[];
 const v=crown.position.clone(),g=new yi(1,1),Attr=g.attributes.position.constructor;
 for(const m of parts){
  m.updateMatrix();const geo=m.geometry,base=verts.length/3,c=m.material.color;
  for(let i=0;i<geo.attributes.position.count;i++){
   v.fromBufferAttribute(geo.attributes.position,i).applyMatrix4(m.matrix);
   verts.push(v.x,v.y,v.z);colors.push(c.r,c.g,c.b)
  }
  for(const idx of geo.index.array)indices.push(base+idx);
  crown.remove(m);geo.dispose();m.material.dispose()
 }
 g.deleteAttribute('uv');g.deleteAttribute('normal');g.setIndex(indices);
 g.setAttribute('position',new Attr(new Float32Array(verts),3));
 g.setAttribute('color',new Attr(new Float32Array(colors),3));
 const batch=new _t(g,new Zt({vertexColors:true,toneMapped:false}));batch.raycast=()=>{};crown.add(batch)
}
roof.visible=false;
sky.renderOrder=-50;
const junk=new bt,course=new bt;course.rotation.y=-.64;dock.add(course);course.add(junk);
function plank(x,y,z,l,h,d,color,rot=0){
 const m=new _t(new is(l,h,d),new Zt({color,toneMapped:false}));m.position.set(x,y,z);m.rotation.z=rot;junk.add(m);return m
}
const hull=new is(1,1,1,36,5,4),hp=hull.attributes.position;
for(let i=0;i<hp.count;i++){
 const x=hp.getX(i)*2,f=hp.getY(i)+.5;
 hp.setXYZ(i,3.55*x*(.87+.13*f),.02+f*(.54+.44*x**4),hp.getZ(i)*1.41*(.68+.32*f)*(1-.85*x**4))
}
hull.computeVertexNormals();junk.add(new _t(hull,new Zt({color:0x29171a})));
plank(-.76,.81,0,3.72,.55,1.02,0x4b261b);
plank(-.76,1.12,0,3.98,.07,1.19,0x211417);
for(let j=0;j<14;j++){
 plank(-2.46+.26*j,.91,.52,.176,.19,.035,j%4?0xffaa42:0x774025);
 plank(-2.46+.26*j,.91,.55,.023,.23,.018,0x31191c)
}
for(let j=0;j<=28;j++){
 const x=(j-14)/14,y=.54+.44*x**4,z=.706*(1-.85*x**4);
 plank(3.51*x,y,z,.256,.035,.035,0xaa5724,.48*x**3);
 plank(3.51*x,y+.14,z,.019,.28,.02,0xc07944);
 plank(3.51*x,y+.28,z,.047,.045,.037,0xffd789)
}
for(const [x,h,wid] of [[-2.03,2.75,1.28],[1.86,3.58,1.73]]){
 plank(x,h/2+.41,0,.043,h,.05,0x271619);
 plank(x+.2,h+.32,0,.42,.19,.018,0xd59b28,-.15);
 const g=new yi(1,1,16,24),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
 const u=p.getX(i)+.5,v=p.getY(i)+.5;
 p.setXYZ(i,x+(.26-u)*wid*(1.-.61*v*v)+.17*Math.sin(v*3.14),1.26+v*(h-1.03)-.29*u*v+.094*u,.03+.23*Math.sin(u*Math.PI)*Math.sin(v*Math.PI)+.047*Math.abs(Math.sin(v*18.85)))
 }
 junk.add(new _t(g,new fn({side:2,vertexShader:`varying vec2 sail;void main(){sail=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 sail;void main(){
 float rib=smoothstep(.025,.079,abs(fract(sail.y*6.+.5)-.5));
 float glow=pow(max(0.,sin(3.14159*sail.x)),.55)*(1.-sail.y*.8);
 vec3 c=mix(vec3(.55,.035,.005),vec3(1.23,.235,.015),glow);
 c*=.46+.54*rib;c*=.93+.07*sin(60.*sail.x+4.*sail.y);gl_FragColor=vec4(c,1.);}`})))
}
plank(-.27,2.14,0,.036,3.62,.04,0x27171a);
plank(-.36,1.67,0,1.9,.09,.07,0x9c2316,-.09);
// Match the panorama at the edge of the water patch. Its depth hides the
// submerged hull even as the boat rolls, without moving the water with it.
const seaLevel=-.52;
const waterline=new _t(new yi(25,36),new fn({
 uniforms:sky.material.uniforms,
 vertexShader:`varying vec2 localSea;varying vec3 ray;
 void main(){
   localSea=vec2(position.x,-position.y);
   vec4 world=modelMatrix*vec4(position,1.);
   ray=world.xyz-cameraPosition;
   gl_Position=projectionMatrix*viewMatrix*world;
 }`,
 fragmentShader:`varying vec2 localSea;varying vec3 ray;
 ${lakeShader}
 void main(){
   vec3 v=normalize(ray);
   vec3 c=harbour(v,asin(clamp(v.y,-1.,1.)),environmentYaw);
   float x=localSea.x,z=localSea.y;
   float swash=sin(5.1*z+1.6*x+tide*1.8)+.47*sin(11.7*z-2.2*x-tide*1.4);
   float xo=x+.12*swash*(1.+.38*abs(z));
   float dz=abs(z)-.57*(1.-.85*pow(min(1.,abs(x)/3.25),4.));
   float contact=1.-smoothstep(2.8,3.58,abs(x));
   float d=max(0.,dz+.044*swash);
   c*=1.-contact*(.57*exp(-.7*d)+.33*exp(-3.*d));
   float lamps=(1.-smoothstep(1.6,2.12,abs(xo+.76)))*(.55+.45*cos(24.*xo));
   float sails=exp(-2.7*pow(abs(xo+2.),2.))+exp(-2.*pow(abs(xo-1.58),2.));
   c+=(vec3(.41,.128,.02)*lamps*exp(-d*.27)+vec3(.27,.012,.004)*sails*exp(-d*.14))
     *smoothstep(0.,.32,d)*(.48+.32*swash)*(1.-smoothstep(9.,16.,abs(z)));
   c+=vec3(.06,.09,.125)*contact*exp(-4.*abs(dz+.106*swash))*(.68+.32*swash);
   gl_FragColor=vec4(c*vec3(.91,.94,.98),1.);
   #include <colorspace_fragment>
 }`
}));
waterline.rotation.order='YXZ';
waterline.rotation.x=-Math.PI/2;
course.add(waterline);
let lastWave=-1;
const tideStart=performance.now();
function sailAt(time){
 junk.position.set(-9.95+2.25*Math.sin(.056*time-.28),seaLevel-.185+.035*Math.sin(1.84*time)+.012*Math.sin(2.84*time),-50+.35*Math.cos(time*.056));
 junk.rotation.set(.018*Math.sin(1.49*time),.11+.027*Math.sin(time*.2),.007*Math.cos(time*1.84)+.004*Math.sin(2.31*time));
 waterline.position.set(junk.position.x,seaLevel,junk.position.z);
 waterline.rotation.y=junk.rotation.y;
}
// Reduced motion can keep the same wave tick across a panorama change.
sailAt(0);


const sun=new bi(0xffdfac,3.9);sun.position.set(4,7,-2);sun.castShadow=true;sun.shadow.mapSize.set(shadowSize,shadowSize);sun.shadow.bias=-.00035;sun.shadow.normalBias=.012;e.add(sun);s.shadowMap.enabled=true;
w.traverse(obj=>{if(obj.isMesh)obj.castShadow=true});
d.scale.set(1.12,1.18,1);d.material.opacity=1;
const contacts=U.map(({group})=>{let spot=d.clone();spot.scale.set(.14,.19,1);dock.add(spot);return [group,spot,f(group)]});
const box=(parent,x,y,z,width,height,depth,color)=>{
 let block=new _t(new is(width,height,depth),new Zt({color,toneMapped:false}));block.position.set(x,y,z);parent.add(block);return block
};
const promenade=new bt;dock.add(promenade);promenade.rotation.y=-.64;
for(let y of [.22,.44,.72])box(promenade,0,y,-5.7,68,.037,.05,0x131728);
box(promenade,0,.705,-5.66,68,.014,.014,0x40dada);
for(let j=-21;j<=21;j++)box(promenade,j*1.6,.375,-5.69,.05,.75,.06,0x141926);
for(let x of [-5.1,5.1]){
 box(promenade,x,1.18,-5.51,.064,2.36,.064,0x161427);
 box(promenade,x,2.49,-5.51,.195,.31,.195,0xffd69a);
 box(promenade,x,2.66,-5.51,.315,.056,.315,0x171723)
}
const rails=[];
for(let j=0;j<4;j++){
 let rail=new bt;rail.rotation.y=-.09+j*Math.PI/2;dock.add(rail);rails.push(rail);
 for(let y of [.19,.73]){
 box(rail,0,y,-5.1,10.25,.074,.09,0x14262a);
 box(rail,0,y,-5.05,10.25,.015,.016,0x34cdd3)}
 for(let x=-5.1;x<5.2;x+=1.7)box(rail,x,.4,-5.03,.085,.81,.12,0x172124);
}

// Door cut sections in vehicle space. The model files have different hinge lines and roof heights.
function addThickness(obj,shell,id){
 if(id<2)return;
 const suv=id===3,rx=id===4;
 const group=new bt;group.userData.fairing=true;shell.add(group);shell.updateMatrixWorld(true);
 const trim=new vi({color:0x202533,side:2,roughness:.68,metalness:.15,emissive:0x10131b,emissiveIntensity:.55});
 const seal=new vi({color:0x0c1018,side:2,roughness:.87,emissive:0x090a0e,emissiveIntensity:.32});
 const lip=new vi({color:rx?0x50515e:suv?0x9699a9:0xc47c0a,side:2,roughness:.42,metalness:.3});
 const frame=new vi({color:0x3a4051,side:2,roughness:.59,metalness:.25});
 const Attr=(new yi(1,1)).attributes.position.constructor;
 function build(parent,val,ind,material){
  if(!ind.length)return;
  const g=new yi(1,1);g.deleteAttribute('uv');g.deleteAttribute('normal');
  g.setAttribute('position',new Attr(new Float32Array(val),3));g.setIndex(ind);g.computeVertexNormals();
  const m=new _t(g,material);m.castShadow=true;parent.add(m);
 }
 function skin(parent,sections,mat,loop=false){
  const vs=[],is=[],n=sections[0].length,vsTotal=sections.length*n;
  sections.forEach((section,j)=>{for(let i=0;i<n;i++){
   vs.push(...section[i]);if(!j&&!loop)continue;
   const a=j*n+i,b=j*n+(i+1)%n,c=(a+vsTotal-n)%vsTotal,d=(b+vsTotal-n)%vsTotal;
   is.push(a,b,c,c,b,d)
  }});
  if(!loop)for(let i=2,start=vs.length/3-n;i<n;i++)is.push(0,i,i-1,start,start+i-1,start+i);
  build(parent,vs,is,mat)
 }
 // Attribute data may be duplicated at UV seams. Weld by position before detecting open boundaries.
 function edges(mesh,hinge){
  const geo=mesh.geometry,p=geo.attributes.position,ix=geo.index,idx=ix?.array;
  const map=new Map,pts=[],lookup=[],edges=new Map,parents=[];
  for(let j=0;j<p.count;j++){
   const v=_r().fromBufferAttribute(p,j).applyMatrix4(mesh.matrixWorld);
   const key=Math.round(v.x*10000)*1e10+Math.round(v.y*10000)*1e5+Math.round(v.z*10000);
   if(!map.has(key)){map.set(key,pts.length);parents.push(pts.length);pts.push(v)}
   lookup.push(map.get(key))
  }
  function root(a){while(parents[a]!==a){parents[a]=parents[parents[a]];a=parents[a]}return a}
  const triangles=idx||lookup.map((_,i)=>i);
  if(id===2&&/Mesh1_black1_0/.test(mesh.name)){
   // Discard the disconnected original buckets and interior liner that overlap the interactive cockpit.
   for(let i=0;i<triangles.length;i+=3){
    const a=root(lookup[triangles[i]]);
    parents[root(lookup[triangles[i+1]])]=a;parents[root(lookup[triangles[i+2]])]=a
   }
   const bounds=new Map,cut=new Set;
   pts.forEach((v,i)=>{const j=root(i);if(!bounds.has(j))bounds.set(j,new At);bounds.get(j).expandByPoint(v)});
   for(const [j,{min:a,max:b}] of bounds)
    if(a.x>-.26&&b.x<0&&a.y<.245&&b.y<.435&&a.z>-.61&&b.z<.61||a.x> -1.23&&b.x<.82&&a.y<.37&&b.y>.84&&a.z>-.88&&b.z<.88 || a.x>-.97 && b.x<-.5 && a.y>.65 && b.y<.8)cut.add(j);
   const keep=[];for(let i=0;i<triangles.length;i+=3)if(!cut.has(root(lookup[triangles[i]])))keep.push(triangles[i],triangles[i+1],triangles[i+2]);
   geo.setIndex(keep);return
  }
  const n=pts.length;
  for(let i=0;i<triangles.length;i+=3)for(let k=0;k<3;k++){
   const a=lookup[triangles[i+k]],b=lookup[triangles[i+(k+1)%3]];
   if(a===b)continue;
   const key=Math.min(a,b)*n+Math.max(a,b);
   if(!edges.has(key))edges.set(key,[a,b]);else edges.set(key,null)
  }
  const pos=[],faces=[],origin=hinge?hinge.position:_r(0,0,0);
  for(const edge of edges.values()){
   if(!edge)continue;
   const a=pts[edge[0]],b=pts[edge[1]],x=(a.x+b.x)*.5,y=(a.y+b.y)*.5,z=Math.abs(a.z+b.z)*.5;
   if(!hinge&&z<.35)continue;
   const roof=y>(rx?.78:suv?1.12:.796);
   const window=/Vitre|window|glass/i.test(mesh.name);
   if(hinge&&z>(rx?.832:suv?1.005:1.04))continue;
   // FD has a complete window seal and a separate interior door skin.
   // Extruding every split in the window and the belt line creates spikes.
   if(hinge&&(rx||id===2)&&(window||Math.max(a.y,b.y)>(rx?.67:.65)))continue;
   const depth=window?.012:roof?.037:hinge?.09:.057;
   const offset=pos.length/3;
   for(const q of [a,b]){
    const v=q.clone().sub(origin);pos.push(...v);
    v.z-=Math.sign(q.z)*depth*(roof?.55:1);
    if(roof)v.y-=depth*.64;
    pos.push(...v)
   }
   faces.push(offset,offset+1,offset+2,offset+2,offset+1,offset+3)
  }
  build(hinge||group,pos,faces,hinge?trim:frame)
 }
 // The source SUV leaves alternate triangles missing on the inner rear wheel tubs.
 // Recover their factory lip profile and connect it to the inner wheelhouse in order.
 const tubs=[new Map,new Map];
 if(suv)obj.traverseVisible(o=>{
  if(o.name!=='matt_black_FrameBlack_0')return;
  const g=o.geometry,p=g.attributes.position,ix=g.index;
  const v=Array.from({length:p.count},(_,j)=>_r().fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld));
  const keep=[];
  for(let j=0;j<(ix?.count??p.count);j+=3){
   const ids=[0,1,2].map(k=>ix?ix.getX(j+k):j+k),q=ids.map(i=>v[i]);
   if(q.every(a=>a.x>.968&&a.x<1.945&&a.y<.84)&&q.some(a=>Math.abs(Math.abs(a.z)-.58936)<.001)&&q.some(a=>Math.abs(a.z)>.889)){
    for(const a of q)if(Math.abs(a.z)>.889)tubs[+(a.z>0)].set(a.x.toFixed(4),a)
   }else keep.push(...ids)
  }
  g.setIndex(keep)
 });
 const target=o=>o.isMesh&&o.name&&/phong2|FrontColor|Color_B04_2|WhiteCar|carosserie|glass_003|Vitre_de_l_auto|Mesh1_window|Mesh1_black1_0/.test(o.name);
 obj.traverseVisible(o=>{if(target(o))edges(o,null)});
 const outline=rx?
 [[-.432,.218,.804],[-.432,.407,.785],[-.432,.62,.803],[-.432,.716,.755],[-.432,.766,.609],[-.34,.79,.578],[.17,1.088,.463],[.32,1.088,.505],[.64,1.088,.509],[.854,1.088,.476],[.854,.949,.573],[.854,.825,.658],[.854,.767,.755],[.854,.63,.804],[.854,.41,.805],[.854,.218,.789],[.48,.218,.805],[.12,.218,.806],[-.26,.218,.797]]:
 suv?
 [[-.91,.445,.945],[-.91,.704,.943],[-.91,.92,.925],[-.91,1.10,.842],[-.91,1.144,.736],[-.58,1.35,.62],[-.36,1.47,.578],[-.18,1.47,.65],[.173,1.47,.635],[.72,1.47,.617],[.939,1.47,.605],[1.245,1.114,.82],[1.245,.947,.954],[1.245,.833,.976],[1.153,.751,.976],[.917,.445,.97],[.66,.445,.959],[.39,.445,.916],[.173,.445,.951],[-.45,.445,.957]]:
 [[-.79,.238,.977],[-.79,.39,.98],[-.79,.618,.938],[-.79,.716,.855],[-.79,.822,.8],[-.524,1.012,.675],[-.425,1.053,.602],[-.28,1.053,.659],[.308,1.053,.623],[.55,1.053,.625],[.55,.865,.73],[.55,.773,.834],[.55,.704,.915],[.55,.456,.934],[.55,.238,.881],[.12,.238,.917],[-.42,.238,.955]];
 const belt=rx?.733:suv?1.062:.716;
 // Round the trim in its own section, then ease each bend along the
 // original centre line. Keep the bodywork and the hinge transforms intact.
 function fillet(points,radius){
  const out=[],n=points.length
  for(let i=0;i<n;i++){
   const p=points[i],neighbour=j=>{
    const d=points[(i+j+n)%n].map((x,k)=>x-p[k])
    const t=Math.min(.38,radius/(Math.hypot(...d)||1))
    return d.map(x=>x*t)
   }
   const a=neighbour(-1),b=neighbour(1)
   for(const t of [0,.5,1])out.push(p.map((x,k)=>x+(1-t)**2*a[k]+t*t*b[k]))
  }
  return out
 }
 function band(parent,contour,side,far,near,width,mat){
  const c=parent.position;
  const rounded=(rx||id===2)&&parent!==group;
  if(rounded)contour=fillet(contour,.024);
  skin(parent,contour.map(([x,y,z],i)=>{
   const a=contour[(i+contour.length-1)%contour.length],b=contour[(i+1)%contour.length];
   let u=b[1]-a[1],v=a[0]-b[0],length=Math.hypot(u,v)||1;u/=length;v/=length;
   // Pull the seal proud of the lining, including the inner face of the ring.
   const f=y>belt+.12?.62:1;
   const offset=mat===seal?-.006:mat===lip?-.002:0;
   const profile=[[0,near],[width*.7,near],[width,near+.009],[width,far-.009],[.7*width,far],[0,far]];
   return (rounded?fillet(profile,.004):profile).map(([r,h])=>[x+(r+offset)*u-c.x,y+(r+offset)*v-c.y,(z-h*f)*side-c.z])
  }),mat,true)
 }
 const center=[[.173,.445,.951],[.173,.95,.923],[.173,1.11,.81],[.173,1.47,.635]];
 for(const side of [-1,1]){
  band(group,outline,side,.149,.062,.045,trim);
  band(group,outline,side,.121,.088,.058,seal);
  if(suv){
   skin(group,center.map(([x,y,z])=>[[x-.04,y,side*(z-.154)],[x+.04,y,side*(z-.154)],[x+.026,y,side*(z-.096)],[x-.026,y,side*(z-.096)]]),trim)
  }
  for(const {hinge,side:key} of doors.filter(d=>d.id===id&&Math.sign(d.side)===side)){
   const rear=Math.abs(key)>1;
   // The exported Huracán door includes pieces of the roof, pillar
   // and fixed quarter light. Keep those triangles on the body, sharing
   // the source attributes and paint. Only the main glass opens.
   if(id===2)for(const part of hinge.children.slice()){
    if(!part.name)continue;
    if(/_window_0$/.test(part.name)){shell.attach(part);continue}
    const glass=/_window2_0$/.test(part.name)
    if(!glass&&!/_(phong2|black1|black5)_0$/.test(part.name))continue
    const geo=part.geometry,p=geo.attributes.position,ix=geo.index;
    const fixed=[],moving=[],pt=_r();
    for(let j=0;j<(ix?.count??p.count);j+=3){
     const tri=[0,1,2].map(i=>ix?ix.getX(j+i):j+i);
     const onBody=tri.every(k=>{
      pt.fromBufferAttribute(p,k).applyMatrix4(part.matrixWorld);
      if(glass)return pt.x<-.661||(pt.y>1.0&&pt.x<-.4&&Math.abs(pt.z)<.68)
      return pt.y>.905||(pt.y>.769&&pt.x>.324)
     })
     ;(onBody?fixed:moving).push(...tri)
    }
    if(!fixed.length)continue
    if(!moving.length){shell.attach(part);continue}
    const roof=part.clone(false);
    const src=new yi(1,1);src.attributes={...geo.attributes};src.setIndex(fixed);
    roof.geometry=src;roof.name='Roof edge '+side+' '+part.name;
    hinge.add(roof);shell.attach(roof);
    geo.setIndex(moving)
   }
   const original=hinge.children.filter(o=>o.name);
   if(rx){
    hinge.position.x=-.434;
    for(const m of original)m.position.x-=.232;
    for(const m of hinge.children.filter(o=>!o.name)){
     m.position.x*=.94;m.scale.x*=.92;m.position.y-=.034;m.position.z+=side*.038
    }
   }
   if(id===2)for(const m of hinge.children.filter(o=>!o.name)){m.position.x+=.054;m.position.y-=.045}
   if(suv)for(const m of hinge.children.filter(o=>!o.name)){m.position.x+=.026;m.position.y+=.007;m.position.z-=side*.037}
   hinge.updateMatrixWorld(true);
   for(const m of original)if(target(m))edges(m,hinge);
   // The Huracán's seal stays on the body. Only the original frameless
   // glass travels above the belt. Keep the FD's framed side windows.
   const ring=id===2?[...outline.slice(0,4),[-.67,.727,.871],[.08,.732,.901],[.49,.733,.902],...outline.slice(12)]:!suv?outline:rear?[...outline.slice(8,19),...center.slice(1,3)]:[...outline.slice(0,9),...center.slice(0,3).reverse(),outline[19]];
   band(hinge,ring,side,.091,.047,.018,trim);
   band(hinge,ring,side,.052,.035,.011,lip);
   const bottom=outline[0][1],x0=rear?.173:outline[0][0],x1=rx?.854:suv?(rear?1.245:.173):.55;
   const y0=bottom+.009,y1=belt;
   const contour=rx?[[y0,.746],[.42,.729],[.612,.754],[.69,.727],[y1-.012,.713],[y1-.006,.705]]:
    suv?[[y0,.88],[.66,.89],[.934,.877],[y1,.809]]:
    [[y0,.87],[.36,.902],[.59,.909],[.67,.88],[y1,.838]];
   // Meet the FD frame inside its seals, with a rolled top rather than
   // projecting the rectangular liner through the inner window corners.
   skin(hinge,contour.map(([y,z])=>{
    const end=rear?Math.min(x1,.91+(y-.445)*.94):x1;
    const inset=rx?.016+.036*Math.max(0,(y-.61)/.123):.009;
    const front=x0+inset,back=end-inset,outer=rx?.685:suv?.797:.787;
    const r=hinge.position;
    const section=[[front,z],[back,z],[back,outer+.012],[back-.026,outer],[front+.026,outer],[front,outer+.012]];
    return (rx||id===2?fillet(section,.009):section).map(([x,q])=>[x-r.x,y-r.y,side*q-r.z])
   }),trim)
  }
 }
 const wheel=rx?[-.96,1.22,.316,.322,.788,.513]:suv?[-1.414,1.46,.408,.419,.934,.557]:[-1.18,1.5,.348,.355,.945,.579];
 for(const x of wheel.slice(0,2))for(const sign of [-1,1]){
  const [, ,cy,r,outer,inner]=wheel;
  const arches=[];
  const tub=tubs[+(sign>0)];
  if(x>0&&tub.size>12){
   const angle=a=>Math.atan2(a.y-cy,a.x-x)+((a.y<cy&&a.x<x)?Math.PI*2:0);
   for(const a of Array.from(tub.values()).sort((a,b)=>angle(a)-angle(b))){
    const u=Math.cos(angle(a)),v=Math.sin(angle(a));
    arches.push([[a.x,a.y,inner*sign],[a.x,a.y,a.z],[a.x+.014*u,a.y+.014*v,a.z-.012*sign],[a.x+.014*u,a.y+.014*v,inner*sign]])
   }
  }else for(let j=0;j<=48;j++){
   const a=-.32+(Math.PI+.64)*j/48;
   arches.push([[r,inner],[r,outer],[r+.014,outer],[r+.014,inner]].map(([q,z])=>[x+Math.cos(a)*q,cy+Math.sin(a)*q,z*sign]))
  }
  skin(group,arches,seal);
  const well=[],tris=[];
  for(let j=0;j<arches.length;j++){
   const [a,b]=arches[j][0];well.push(a,b,sign*inner,a,b,sign*(inner-.016));
   if(j>=2)tris.push(0,j*2-2,j*2,1,j*2+1,j*2-1);
   if(j>0)tris.push(j*2,j*2-1,j*2-2,j*2,j*2+1,j*2-1);
  }
  const k=well.length/3;tris.push(0,1,k-1,0,k-1,k-2);
  build(group,well,tris,seal);
 }
 const deck=rx?.178:suv?.326:.19,z=rx?.698:suv?.782:.768;
 const base=rx?[[-.54,z],[.86,z],[.937,.48]]:suv?[[-.989,z],[.967,z],[1.039,.52],[1.243,.52]]:[[-.797,z],[.65,z]];
 skin(group,base.map(([x,w])=>[[x,deck,w],[x,deck,-w],[x,deck-.039,-w],[x,deck-.039,w]]),trim);
 // Close the roof rails with a shallow, sculpted headliner. The centerline sits above the seals.
 const head=rx?[[.177,1.075,.425],[.351,1.114,.468],[.63,1.124,.481],[.875,1.086,.436]]:
  suv?[[-.365,1.464,.552],[-.142,1.508,.594],[.177,1.527,.599],[.709,1.506,.584],[1.022,1.468,.563]]:
  [[-.417,1.041,.546],[-.263,1.069,.608],[.017,1.094,.609],[.334,1.084,.581],[.585,1.061,.551]];
 skin(group,head.map(([x,y,w])=>[[x,y+.01,0],[x,y-.014,w*.78],[x,y-.041,w],[x,y-.056,w],[x,y-.041,w*.78],[x,y-.017,0],[x,y-.041,-w*.78],[x,y-.056,-w],[x,y-.041,-w],[x,y-.014,-w*.78]]),trim);
 for(const side of [-1,1]){
  const sideWall=rx?[[.837,.618],[.875,.596],[.94,.553]]:suv?[[1.023,.694],[1.187,.605],[1.272,.53]]:[[.533,.759],[.643,.724],[.796,.683]];
  skin(group,sideWall.map(([x,w])=>[[x,deck,w*side],[x,belt-.057,w*side],[x,belt-.013,(w+.035)*side],[x,belt-.042,(w+.062)*side],[x,deck,(w+.062)*side]]),trim)
 }
 // Inner firewall and rear partition slide with the bodyshell in the exploded view.
 for(const [x,w,h] of (rx?[[-.655,.662,.652],[.919,.478,.669]]:suv?[[-.997,.798,.981],[1.209,.516,.901]]:[[-.801,.71,.629],[.67,.729,.688]]))
  skin(group,[[deck-.02,w],[h-.07,w],[h,w-.07]].map(([y,a])=>[[x-.021,y,-a],[x-.021,y,a],[x+.021,y,a],[x+.021,y,-a]]),trim)
}

function fitInterior(obj,id,seatKit){
 const shell=new bt;shell.add(obj);shell.updateMatrixWorld(true);
 const suv=id===3,accent=[0,0xee263c,0xd58c05,0x442090,0x2a303a][id],dark=0x10141c,hide=0x232533,metal=0x657080;
 const mats=new Map;
 function pad(parent,x,y,z,a,b,c,color,tilt=0,r=.018){
 if(!mats.has(color))mats.set(color,new vi({color,roughness:.53,metalness:.14,emissive:color,emissiveIntensity:color===accent?(suv?.68:.36):color===0x53f6ff?.86:.66}));
 const rounded=(id===4||id===2)&&parent.userData.doorSide&&r>0;
 const segments=rounded?5:r?6:1;
 const geom=new is(a,b,c,segments,segments,segments),v=geom.attributes.position;
 if(rounded){
  // Concentrate the edge loops within the bevel, even on long, narrow
  // strips. Shared analytic normals avoid a seam between adjacent faces.
  const normals=geom.attributes.normal,half=_r(a/2,b/2,c/2);
  const radius=Math.min(r,.46*Math.min(a,b,c));
  const p=_r(),n=_r();
  for(let i=0;i<v.count;i++){
   p.fromBufferAttribute(v,i);
   for(const axis of ['x','y','z']){
    const k=Math.round((p[axis]/half[axis]+1)*segments/2);
    n[axis]=k<=2?(k-2)/2:(k-3)/2;
    p[axis]=Math.sign(p[axis])*(half[axis]-radius)
   }
   n.normalize();p.addScaledVector(n,radius);
   v.setXYZ(i,p.x,p.y,p.z);normals.setXYZ(i,n.x,n.y,n.z)
  }
 }else if(r){
 r=Math.min(r,a*.48,b*.48,c*.48);
 let hi=_r(a/2-r,b/2-r,c/2-r),lo=hi.clone().negate();
 for(let j=0;j<v.count;j++){
 let q=_r().fromBufferAttribute(v,j),u=q.clone().clamp(lo,hi);q.sub(u).normalize().multiplyScalar(r).add(u);v.setXYZ(j,...q)}
 geom.computeVertexNormals()
 }
 const o=new _t(geom,mats.get(color));o.position.set(x,y,z);o.rotation.z=tilt;parent.add(o);return o
 }
 const nodes=[];obj.traverse(o=>{if(/^D[LR][12]_/.test(o.name))nodes.push(o)});
 for(const side of (suv?[1,-1,2,-2]:[1,-1])){
 const sign=Math.sign(side),rear=Math.abs(side)===2,hinge=new bt;
 const x=rear?.173:[0,-.725,-.79,-.91,-.666][id],z=sign*(id===1?.954:suv?.912:id===4?.737:.89),y=suv?.75:.53;
 shell.add(hinge);hinge.position.set(x,y,z);hinge.userData.doorSide=side;
 if(suv){
   hinge.position.x=obj.position.x+(rear?.16:-.965)*obj.scale.x;
   hinge.position.z=obj.position.z+sign*(rear?.991:.908)*obj.scale.z;
   hinge.userData.closedZ=hinge.position.z;hinge.userData.travelZ=sign*.037*obj.scale.z;hinge.userData.closedX=hinge.position.x;hinge.userData.travelX=rear?.022*obj.scale.x:0
 }
 if(id===1){
  hinge.position.x=obj.position.x+x*obj.scale.x;
  hinge.position.z=obj.position.z+z*obj.scale.z;
  hinge.userData.closedZ=hinge.position.z;
  hinge.userData.travelZ=sign*.03*obj.scale.z;
 }
 for(let node of nodes)if(node.name.startsWith('D'+(sign>0?'L':'R')+Math.abs(side)+'_'))hinge.attach(node)
 doors.push({side,hinge,amount:0,id})
 const len=id===4?1.323:1.17;
 if(seatKit){
 pad(hinge,len*.51,.005,-sign*.083,len,.425,.125,dark,0,.023);
 pad(hinge,len*.51,.056,-sign*.142,len*.88,.212,.05,hide,.045,.012);
 pad(hinge,len*.5,.127,-sign*.17,len*.82,.018,.013,accent,.06,.004);
 pad(hinge,len*.48,-.029,-sign*.176,len*.59,.058,.08,accent);
 pad(hinge,len*.8,.027,-sign*.177,.235,.058,.078,accent,.62);
 pad(hinge,len*.34,.081,-sign*.18,.15,.024,.034,metal,-.16)
 }

 }
 if(seatKit){
 const deck=.187,base=deck+.134;
 pad(shell,-.66,deck+.237,0,.10,.533,1.415,dark,-.12);pad(shell,0,deck,0,1.48,.091,id===4?1.26:1.56,dark);
 pad(shell,.56,base+.126,0,.12,.553,1.43,dark);
 function decal(parent,img,x,y,z,w,h,ry,rz){
 const tex=new Js(img);tex.colorSpace=dt;tex.needsUpdate=true;
 const face=new _t(new yi(w,h),new Zt({map:tex,transparent:true,toneMapped:false}));
 face.rotation.set(0,ry,rz,'ZYX');face.position.set(x,y,z);parent.add(face);return face
 }
 for(const side of [-1,1]){
  pad(shell,0,deck+.03,side*(id===4?.647:.777),1.35,.1,.126,hide)
  pad(shell,0,deck+.083,side*(id===4?.65:.78),1.24,.009,.04,metal,0,0)
 }
 seatKit.installSportSeats(shell,id===2,{Group:bt,Plane:yi,Mesh:_t,Material:vi,pad,decal,redraw(){lastFrame=''}})
 const fx=-.469;
 seatKit.installInstruments(shell,id===2,{Group:bt,Plane:yi,Mesh:_t,Material:vi,pad,decal,redraw(){lastFrame=''}})
 if(id===4)seatKit.fitFdTunnel(shell,pad)
 else{
 const consoleY=base+.166;
 pad(shell,-.018,base+.065,0,1.074,.184,.245,dark,0,.034)
 pad(shell,.046,consoleY,0,.277,.084,.216,hide,0,.037)
 const slope=new bt;shell.add(slope);slope.position.set(fx+.097,consoleY+.082,0);slope.rotation.z=-.83
 pad(slope,0,0,0,.287,.078,.249,hide,0,.023)
 pad(slope,0,.039,0,.237,.009,.206,0x0d1728,0,.003)
 for(let j of [-1,1]){
 pad(shell,-.235,consoleY-.012,.116*j,.643,.036,.028,accent,0,.012)
 pad(shell,-.24,consoleY+.013,.079*j,.156,.051,.035,metal,0,.014)
 pad(shell,-.24,consoleY+.023,.079*j,.109,.049,.024,dark)
 }
 const lcd=document.createElement('canvas');lcd.width=380;lcd.height=410;
 const ctx=lcd.getContext('2d');
 ctx.fillStyle='#090d1d';ctx.fillRect(0,0,380,410);ctx.textAlign='center';
 const tint='#55cfff';
 ctx.fillStyle='#eee';ctx.font='bold 18px sans-serif';ctx.fillText('CORSA      •      SPORT',190,39)
 for(let j of [-1,1]){
 const u=190+j*91;ctx.strokeStyle=tint;ctx.lineWidth=6;ctx.beginPath();ctx.arc(u,152,65,2.2,7.18);ctx.stroke()
 ctx.fillStyle='#eefaff';ctx.font='bold 34px sans-serif';ctx.fillText(j>0?'P':'0',u,162)
 }
 for(let i=0;i<6;i++){
 const u=25+i%3*115,v=248+Math.floor(i/3)*66;ctx.fillStyle='#192639';ctx.fillRect(u,v,101,53);ctx.fillStyle=tint;ctx.font='bold 17px sans-serif';ctx.fillText(['NAV','RADIO','CAR','A/C','AUTO','TEL'][i],u+50,v+32)}
 decal(slope,lcd,0,.047,0,.203,.232,Math.PI/2,Math.PI/2)
 pad(shell,-.244,consoleY+.012,0,.129,.044,.088,metal)
 pad(shell,-.236,consoleY+.039,0,.08,.041,.069,0xf20a1d,-.25,.013)
 }
 }
 if(id===1){
  // The Spider is already open. Preserve the original seats, glazing and wheels.
  for(const part of obj.children.slice()){
   if(part.name.startsWith('Wheel')){
    const hub=new bt;hub.userData.rolling=true;
    hub.position.z=part.name[6]==='L'?.84:-.84;
    shell.add(hub);hub.attach(part);
    part.userData.wheelPart=/Calliper/.test(part.material.name)?'caliper':'tyre'
   }else if(part.name.startsWith('Cockpit'))shell.attach(part)
  }
 }
 if(id===4){
 pad(shell,.91,.443,0,.666,.616,1.215,0x121217);const pods=shell.userData.pods=new bt;shell.add(pods);
 // Continuous radiused sections in the raised position. Both sides share the mesh.
 const makePod=(rows,mat)=>{
   const pos=[],uv=[],idx=[],n=40
   for(let j=0;j<rows.length;j++){
    const [x,y,w,h,round,slope=0]=rows[j]
    for(let i=0;i<n;i++){
     const a=i*2*Math.PI/n,f=t=>Math.sign(t)*Math.pow(Math.abs(t),round)
     let u=f(Math.cos(a)),v=f(Math.sin(a))
     pos.push(x+slope*v,y+v*h*.5,u*w*.5)
     uv.push(.5+.5*u*w/.205,.5+.5*v*h/.132)
     if(j){let b=j*n+i,c=j*n+(i+1)%n;idx.push(b-n,c-n,b,b,c-n,c)}
    }
   }
   let g=new yi(1,1),A=g.attributes.position.constructor
   g.setAttribute('position',new A(new Float32Array(pos),3));g.setAttribute('uv',new A(new Float32Array(uv),2))
   g.deleteAttribute('normal');g.setIndex(idx);g.computeVertexNormals()
   mat.side=2
   return new _t(g,mat)
 }
 const gasket=makePod([[.012,-.054,.183,.04,.5],[-.12,-.052,.232,.16,.46],[-.249,-.024,.258,.21,.47,.009],[-.282,-.016,.255,.196,.48,.005],[-.293,-.012,.248,.18,.51,.004],[-.296,-.009,.224,.148,.48,.004],[-.289,-.009,.204,.129,.48,.004]],new vi({color:0x191922,roughness:.46,metalness:.27}))
 const lid=makePod([[.013,-.009,.188,.012,.42],[-.014,.004,.218,.016,.36],[-.144,.047,.245,.021,.56],[-.246,.078,.255,.019,.55],[-.287,.081,.249,.013,.53],[-.291,.079,.244,.002,.5]],new vi({color:0x523b58,roughness:.25,metalness:.39}))
 shell.userData.fdLid=lid.material
 const optic=makePod([[-.289,-.009,.216,.14,.46,.004],[-.296,-.009,.207,.13,.48,.004],[-.301,-.009,.164,.103,.52,.003],[-.304,-.009,.106,.069,.6,.002],[-.305,-.009,0,0,1]],new fn({
   uniforms:{beam:{value:0}},
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;uniform float beam;
   void main(){
    vec2 p=v*2.-1.;
    float r=length(p);
    float flutes=.5+.5*cos(p.x*55.+p.y*p.y*3.);
    float facets=.55+.45*cos(16.*p.y+3.*p.x*p.x);
    float edge=1.-smoothstep(.83,1.08,max(abs(p.x),abs(p.y)));
    float hotspot=exp(-dot(p*vec2(1.2,1.45),p)*3.7);
    vec3 c=vec3(.32,.36,.40)*(.72+.3*flutes+.4*facets)+vec3(.14)*smoothstep(.48,.89,r);
    c+=beam*vec3(1.,.79,.46)*(.53+.085*flutes+.1*facets+.89*hotspot);
    c*=.63+.37*edge;c.b*=1.-.16*beam;
    c+=vec3(.32)*exp(-abs(p.y-.65+.13*p.x*p.x)*13.);
    gl_FragColor=vec4(c,1.);
   }`
 }))
 for(let sign of [-1,1]){
 const pivot=new bt;pods.add(pivot);pivot.position.set(-1.22,.69,sign*.523)
 pivot.add(gasket.clone(),lid.clone(),optic.clone())
 for(let front of [false,true]){
 let wheel=new bt;wheel.userData.rolling=true;shell.add(wheel);
 let bounds=new At;
 obj.traverse(o=>{if(!/Pneu/.test(o.material?.name))return;
 let p=o.geometry.attributes.position,q=_r();for(let j=0;j<p.count;j++){
 q.fromBufferAttribute(p,j).applyMatrix4(o.matrixWorld);
 if((q.x<0)===front&&q.z*sign>0)bounds.expandByPoint(q)
 }});
 bounds.getCenter(wheel.position);wheel.position.z=sign>0?bounds.max.z:bounds.min.z;
 wheel.scale.setScalar((bounds.max.y-bounds.min.y)/.634);
 
 wheel.rotation.y=sign<0?Math.PI:0;
 function ring(profile,mat,parent=wheel){
 let g=new yi(1,1,72,profile.length-1),p=g.attributes.position;
 for(let i=0;i<p.count;i++){
 let [r,h]=profile[Math.floor(i/73)],a=-Math.PI*2*(i%73)/72;p.setXYZ(i,r*Math.cos(a),r*Math.sin(a),h)
 }
 g.computeVertexNormals();let mesh=new _t(g,mat);parent.add(mesh);return mesh
 }
 const rim=obj.userData.rim??=driverFinish(new vi({color:0xffffff,side:2}),4,'rim');
 ring([[0,-.15],[.224,-.15],[.224,-.015],[.223,-.004],[.216,.002],[.211,0],[.207,-.014],[.202,-.027]],rim)
 ring([[0,-.064],[.199,-.064],[.202,-.017]],new Zt({color:0x17161b,side:2}))
 ring([[0,-.061],[.153,-.061],[.165,-.065]],driverFinish(new vi({color:0x37353a,side:2}),4,'brake')).userData.innerBrake=true
 const padFD=pad(wheel,.133*sign,.028,-.045,.057,.128,.024,0xb8131b,.17*sign,.011);
 padFD.userData.innerBrake=true;padFD.material.emissiveIntensity=.61;
 ring([[0,-.002],[.045,-.002],[.07,-.009],[.085,-.026]],rim)
 ring([[0,.002],[.026,.002],[.032,-.003]],rim)
 for(let j=0;j<5;j++){
 let spoke=new bt;wheel.add(spoke);spoke.rotation.z=j*2*Math.PI/5+.13;
 let o=pad(spoke,0,.13,-.023,.071,.179,.039,metal,0,.012);o.material=rim;
 let g=o.geometry,p=g.attributes.position;
 for(let k=0;k<p.count;k++){let q=p.getY(k)/.09;p.setXYZ(k,p.getX(k)*(.81+.72*q*q),p.getY(k),p.getZ(k)-.013*q+.006*q*q)}
 g.computeVertexNormals()
 let lug=ring([[0,.003],[.009,.003],[.011,-.006]],new Zt({color:0x211f21,side:2}),spoke);lug.position.set(.029,.04,0)
 }
 }
 }
 }
 if(suv){
  const accents=shell.userData.seAccents=[];
  for(const part of obj.children.slice())if(part.name.startsWith('Cockpit'))shell.attach(part)
  shell.traverse(m=>{if(/VioletTrim|Tilling/.test(m.material?.name))accents.push(m.material)});
 }else addThickness(obj,shell,id);
 rigCar(shell,obj,id,pad);return shell
}
// 沪G•LB113 — shared by showroom and race; keep meshes in the race cache for every paint.
function fitUrusPlate(root,shell){
 const cv=document.createElement('img')
 const tex=new Js(cv);cv.onload=()=>{tex.needsUpdate=true;lastFrame=''};cv.src='data:image/webp;base64,UklGRoysAQBXRUJQVlA4WAoAAAAwAAAAJwUAuwEASUNDUMgBAAAAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADZBTFBILgUAAA2gh23b+Ta7k8Ys5iTlrNqdbdu2zc+2bdtWkVmd7XSqnXL45fO/z7E7IiYA/6ozyuV0OJwOK6TbUk9OjifnYrYH/0d14sABQZByrU6Hw+lwReV/++3O+v/YiMF9IPFGDhwY9tMXX/5bLU9e/xPVgkWQexv2G9Z246fX/55fuK9GU2ek93z9lWuKZXdA+G15b+j6X/9GyIzJW32MXA+cCJsx9KF3MOQtCMBxD2hX7gb8+sw07n/hPJbMBTw+Vp6uDADKvA89tjkSMnCXR/bNHfE4sGP2vH3LJ+xqrYEySo+jFkvZ1YGaFyAGq2YNLUxvCSC38xyEbY3RKOYCbfaHnB8OJMtBQF9EpndFrjE2HEjZ2l5hygbalRs8YX4QhrumJ9Z1gLaypLL1VcX361F1LMikhTh8PWSP7iwaNreVwaL4NLHRySln9ZCHVaHWrC5ATZEx9rii9rXUKWgLiVgV7szosj97RAf4fqg6obdWJIIGXbIOH2nUM8lX7c/9VZCKK9xX8MHPPaf6wDOQi0320wOXNEeBjz6hghHmm0I9+NPXIBpvhudsmI/JkI2tcBadbap4QDhC1baG2iIA4yAd65MLvQWA393iEepLIy3ALMjH6mAA6Cog+dT1kJDK9wajOyRkc8c/0FdEgqZWSgJaQ0g2JUlJ+ia3m2QRk3S3naQXk2CXkkyg/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6n/6n/+l/+p/+p//pf/qf/qf/6X/6/3Zbi+1C0vUrTYQkr5hUJSbVi0k2MUkjJmF7kpB07ZiqlYxUgB/7ikhF/lLS9Vz8HmsXkOo8JlT/3ldA8ivoC3w5VEA6OvcS8ElcmHhUFg8AdZvuF4/u6TBYDeBDZ5pwtNW97ciTALDpHuFog2Zg1/MKr0E2+sn8PXBRsRSy8cq5tbviVQACu8lG1TkPoc3+SADqOpVkVOLZABgc6QDyModjb7RKKrKF7TgGWIIA4MW5u6agXi0S1ZXbMg/fHwR3N0WGdyVQECgRXdd4jB/i/ZnuNR7F9SmhE1t6YRCIqvThT2vwXPv1uK7AtbfemNB/neFtmzBUefb6u28AuPhA5MQwH6YZS+D+YuvC2aGi0PEX5vWdFPCZG4gPhu+nzgFASviKNj0FoXTnbyjWjZp1ZiqWHzVYFK4eucdbAdsXRmqHzBWD9p16w50GIP31q15gv0MxAwHq463cS9EyMPEOmwxUWRfbBykZXZBxB5aWA5G7FUnZ8LdVR2TXYmMggOsq8aekuFEQXFB1/q18M9B7VzYQp0AUsKehtyXwq8UAXN/f2iD6VF063r62yNIcANQA4F6Iq9WKJ5ciY/2ugIMdKt419zfXb+vpPRcq9tRooS925kUBFSakr9RvTUHm3klqbRvFT67czbjuH3AwG/hh5Ja1xw2W/ZEFgbUaccdrqO35q+Zot4LIbcn4aEzGHcXquK0pL+K9QalQXl/5JQBYcp8HXmyzEYCl8VcXJpYGnw+Bp9kRl128Kb/U2NtQtT9SteccCsO7oVATvc3xXL87AGhifivCHUjrCVZQOCBopQEAsFkDnQEqKAW8AT4hEIZCIaEJnebwDAECWNu+91X82m2E3of8J9cv336LO5lYJilQR9nOw/jf3/8gYsR2YfV086tzr5AE3ZYV+u/u/7deDbJvoX85/if2//xf7e/MXx72Q+6PuP+S/5n+N/bb7ZPzX/f/0P5i+M3t/+W/93+g9Ljzv9m/5X+A/zH7WfMn/Yf9r/Mf5b4N/0P/Kf+r/O/v/9AX6v/9T/E/5z9sPoL/qv2o93P9e/2f/p/0f+5///yC/o/+E/93+q/2P/1/8H02/53/4/6b9//kd/Uv8z/7v9B/sf//9AP8//w3/z/bn///Nt/0v/57i/+J/6H/8/7HwB/07/Rf/P/cf8b/////6cP+P+3//O////y+zL+t/73/9f7v/kf///3/Yb/UP89/9v9X/wP///+/oA/93///9nxS/wD/0////8+4B/1/Y/7K/0D+e/rd7uvi/6v/Sv63/k/7p/Wv/d6w/iPyD9F/tn+H/t/9a/9X+a+Gr+C/xv7dexP1H92/yP+E/eT+0fAv8U+sX1j+wf3//N/2b9yvvL+z/3n+y/sv/ff2r9ufzT9D/v394/yn+s/uX7e/YL+G/xj+t/13/Cf5j+1//j/j/VZ7z/uf7r/kv/R4g+f/3L/S/4r90v3/+gj1r+a/47+2f43/lf4H92fag/oP8H+739w/+fyN+gf07/Kf3z/K/9T/Ff//8AP5B/Mv8f/bv8f/zf77///+z9i/6P/hf5H9+PSu+qf4//bf578tfsB/lH9J/1f98/zn/d/x////8v4ofun/K/xH+m/8v+n////4+Hf5l/av+H/jP9J/5v9B////V+gf8j/ov+p/un+X/7/+T////m+6H/1fuB///m3+0X/p/0H+x///0X/rT/2P2e///+7MmnpGi9indIcTFQ2kG3LC4j4lPwTx+YXZBlANxempXYbvFD/7JpbL2RkX6Ax3mguuJcdWPUmNdAVmMBEEKcnKbBszxA4QTAivnx9H8eTtVua377BU3tcfHeGwzdoOg0I2UxoEcVgL4lj6TEFMc+Wvoxz+9EAWzOLX+frJpUs2wtj1Nv3kltG45tiSbC+19aCErU9ToO7YqcCvfWdXrV0/kffxZlE71UkL8+wWlFKW+F3YbHw11/ft7D+SsjtflwiiS1iE4nVyOr7f2juyXtiqIowM8B9ffzRWQ6MdKFuvF9NNuF/Oj+d9VaY+tJC+n0cX1f2aimuDsOk62OK0nEmErCGeaqxiqbRXTCjRqXXaXNzXZCMK2VyldGKBTIJ4S2ahyXYKVy0qSPUqg5mgNwbnKBfrbwQTOjbG6UkWXbssTeHYeGwcH+ig2hUAnSh9j552YN7h0I8SXuSgA38QsgJR/Sfmj3fR8X6Uw/QyGPojvYCy/cJeIJBLXhHotGYRWLLtItWJiq5Qs5rMF3zCrgtKWE1G2Dc1qdDZ63c5yP2kTSqgsF8qmCMDXsXRw6GTMAuQ1CxnWM/Z/oeJZqlbXM0Ny121F+5e+G5GJWQncgvrfVU5xO2dbLxPPjySB2RoQxv7mxFWS2MlMsVL4Dc+RF+pVk/Ums1cxl7E8uSePCYf+3/OEtyNNSyMreBg00k2+f6pBi4aHN9764z5KH4UMsT2R9s7V1Fk1kmEnBW+AWlDvWnA2v5rHTBtd4e8jcCh/PQKC4YFBoEB713Iobj7TIMb9+/LqWyiBxNcFmKgZPXo6sDObDIx0EH+ieoxuF8OtwI0AQabmJgPsxOm7zWjfubYbL8d1+E+519gXt3qqJTuhUH+4rCoVpzW9jMbbvJIW3fUjyKxO0TsC7xRXNVRqx67MwvzdiQcq73S7KnOqG3IAeXVcHAlMKxnwUbqOZ3EeA9fLJ6X8z60ed5M2CceC8YSGAC62ORsVqe5sFWqC3n77ut1D/RTuPZeBQxJ7CtKF33LlUDwGEIvuJr3952De45G36kLgg97eWh7DkpDEoLb5LnVj7Kri1j1GYjqVigdivwnUCprquUsMqIRR3SzyBEEmUwq0PkQSiHKX7C8J03MS3bBWjEgfV6rNvksPPdBH3FMPkwZ4EjEyhkQBQQmrMQCrKzA+25rnpQb98zJAyU/sRUffCE/dhA1KsCQGHx/nsT4+CBNYR9lYk6ztC422iqPcS8lWTdO1V8xfeSfYOPeLx4SEbGR1bflrPDL6xIjuuVANcxFSrUC0XfYibotDQVkrIiqvXjEC9Sx+XMoWQ9kXkn803b02wB0Sby5CfSmyHkO2zuhOcKpG7JQHgqy6UkxPqxujGcZmwNqg6YbQh3fwbGuZmC+yWJYI8O22WkOL6tpWQwfOKU8SgLpbct3C1LlLf39QaDXkX7iZtwIZmh8ftzTbsVTDtE4TQy7cHZ7JNSPBQzgsmCy4KgWY7QTsjpIvJH23Sf5cD5/1a7ZVwFnAJKEfxE8ARfIqxee4zDiw8/bpnpDCMOrdXhHzxWzl3cuIJGRK2A3rWDJuwgL26NeTGeV3r3UEUuHHBe1oCHozb7npM8osh1rLQngQDZQmk1eNtJc1gj0BH7YJF6Y//86jFICbxAq/2HIG/63iK5PSnProTHPW8BxWa3VrOBjXbM546efresoNRKIxpEazlrC4J638nJu5E2kXGfRZmwKnI47sFbcd0CTjJTmLwRxf5SpVF4JbvdxoD1COjLqpNW04yZhWbScdsBy5ICP5ZMvu41/irqOrEMCWxh47qLnFlGFSr27zL0whKdRa/fKbW+b2C25OQvCVXtoKkIEZs2qTseuXQo89YyOt7o5hGFFbM7j6JNhsmxE93vHGHWpxe4fts1hvgqiJbwjucT5CHky3QqvgSKge8YB8k1hq4/9YU3HXlDKwgxJ9benQDjUPe6Yw6oPi3KuiaxuxrsFztHNTVojoZWILYKUSjAcsw2HTeSPyncKlTaBSvjT5niOTvIZSaeQSARBbMbaws9lkFFU/tvK14Jpjo3JlBDEgIiKUlQpKh+e4zOsAn0qSkpRL07pG4sSOEPSOgUwA0h8iYTaqpBdDfXxPXtpOjmifoQiNujx5kcvmcZerGTYLNh5pthUZJv0r+fxSv+N1Q/WJd0IrZW2Bh8I1W9rZCeSRsLg8I3pCPGNLARcLNFI+B7R/VAUfLn3u3lD72H/pIQZ0hUh5MWAB3pyZwPyP8xRYRgDDhugIZJqkZJcRl4GWi/RrlQOC7RK6fWe8nqQBn7glv412szeDiXqOE0CzAuBkPXBSwGUr53yhlMKuDjiZwkEHHPReXBSwGUwmh8t5StTwwQ9FEn6AC+xqD59fo19oN4/TW/7v1LXlOT5DGriQIsBt8RPJ72OuX04HygdUHZBWNRmTlDd5RJunNsmr5/YKiLHB+AcZ4dFteMyjZgIsA6rhS1gZ2m1Gq6E7R6Ri1Qcj24ZAn/UpD03ojhMsbGJK605Xolgsru/fdwjeo+JAtRMaos0BdrWt5emEYy2pHqGWDDjt6n55KMT11jIxMaYfQ5NzanSXa5jzg+35nv95RsIV0RSXmIMPHfn359+cMB/vGyju/mU+qZYDddBJGpxckxTsSgzTUXcyAklM2e4+fLXDSCuPx2TxupOjfRU+v7Yy5Y6mWnntG6xcDzyX9luVBcmiKWXZqqR2z6SQ+LcG17minPXWM9qDHzndISQVevZYiTyUHBzUc1EMs9zENk5rVx6B3Se9bBXjMlKZIOlWWCnKS8goxch1CXWxgJqysUxSH2ynJSIxSiwhUhW0Rx/ucHJdJTos+FJgJfXTWtQC/u9Z2JVGxuIwKiGbGYWbiJteSduChkxORyhUIYe4EsKB5QFKO29uiNOdqjLvGEMTFHNrmDzPU+1qVREOQ7obpUW4WMrTte3Thw18UWALHJsxQHt9WCwTpTC1C9OFqEmj6bZvGSzZVxHzrNyHsXXtDSTRPKcvYBJIu5zEguydoqm5GkJ1LP4VMmNYGybAOIf9eIRPzsl0fSxXsKEwjJljRKpwIIPaEFBPS2ae3HMCGc8xCtbHT9d7fsmJ4yn2t9SL74h7ZlLXsPuQzX9IgLtkKo+PthrfqkBoZEDldQHko/qRUdina+QQPqIsE46Hu1nSEFm7/bZB0bZsImRj6HrkEt7br3/OHltgRGBJE+g86/8FNIy7XWrtQKJouAo97oZgqrnIRS8Bxy0kiEQ+Rwn/s9UuuVOy/o7MHKFYbPdp6020dVrmuayGOmanEqDvzfrx3do+yA7E9wM7/fnJQ0p5jocf9zz4kcREolFGhurFzqDkNA50mwY4qLkNO8brXLBQ5+KE0soSJFLaTh7OPe2EU0QR/p13eygoaTadvqzifU0PxN3hhp/AsfLyd5GEp1iL8ZAr7aUrINqi4MWw+L16TOTDavD783a7Rd56TxPHaenRb5Zxe5vW1m5lEWao0+ptSXHEeC4Ur8cvzwpeAHpJ1AbtXW4x/gMjP/uAyywmRuaoqpO9kGnkGWoRo1ZHXZ9FNikNsPVTDiO7XADZR+X+QWwQrSOZSzTEHbnMWol1clzEJ867WIhTpfYNp3KoYk5aPuK6AkzTN/7R0fz3LcbJs0XoA71kdTAVAZTbZxHDnE83P4hdHLA8IP8cvzwhv/MiwsWJamGlOXBN50xYjjR6mlZK1ku45HUshRgq/BUT0eWSR++d+p6J6qRLJKF9e5fZ6fANsF5Rb0wOEb7qPbFIY1mVxKwd7R9GgbckDsT/mzuReAxLGhF1SAJYAm8mfwJ/JvcEIEPmAtDCW+f7uTnh1rrHxzzqnIVyFbefok1/nkn3fug36APGX3KEKM/cZ+vjfDjJ5L7CRNbQQTEqQcGC10Kdv1sSXXibZNFb96Dxia1sfBh/o3OgiGLfWlEYSyDRvBZqIPA6zeeZlqaw2Yo6KwK+BDs8S6XvbSxZQpGi+6GI4aFOKrMXIwVD5Jou6MLMo9Qa7lQpn3PvtX45fnkoCyXOutGOrFTC7dAl+KG/YusSW7seJdTc8Pd4MiNHikHPhUtsAUpmW4gjLQCF/+rtW3gKn/683MnSyQBDMNPb7c9OAfQfxBeZHVM3q3sQtgSEAy5C0FQRd1TXYc+Z/1QMSfU+mFtPF5KDghxmGlTPudbmRJr/MhtzM/PthprA13tmkzOOFrZ9htv/5NOmasUi6mAi8oC2HBgsMxUg1ahGqx6lmOniuvAcY90ZjJ6UFGzoVMKfaqBHxFYDC0KmsdubKPOL2svMamwfBhDc8bjTiThyU6iV2ODpVMUAYBgbhTSFjNwUciCICRVnzkZwxkp33B458P+nf3koNdyoUz7n32r8cvzyPmPseqSqlS3vC8b16E3ngbzrYfxcdJJmG3MEH54DuEyCZW/bmpJ9HFY+UOxVT2pwi/oShgwNdzZpoqpxTAlhyd/RqMVMmpVs1NEC+Bgy/WYAnTgj/cdMKbLKKp2zPtIAYLPXhPLqSqAnoG7qd3Z75h94QrX3SCcUTJ3cJr+hAFXdY+P9o9qtLE1/BZToNkxI5pafHsgWRTvzFjEqaek4sXCJFORyrvxEamvbBvE3Mg8qFcE/NfjMWfuphK41fw0Q6dqffu4Rhrbyq25Euv5C74zBBGPMLugsLvJEtTLd4xNriHfqOwVgVx7C3RAhB181bEVPgSa/oQBV3WPj/aParSxNf5jD8TOBt3/URUXRdyPWDzXCqfNZGWgx8DZu74U7SSE67hrBKG6/JlHIi8Qw/HwOoiggF9ig1pAM8Vrg+nzOEvFis0fDWKBCjMLqfuZPc9Vn7eNu1dbD0LsUHBzPw2eAIRQlbV9YFcqZ7OF01/nkn/NbjHbHuxSPLzZFQP9px0u8m6Mifez6aNatJEr88UrJFHTbFO0nQnCsg9f5+uDs8kH4sHsllbTiNkyPoebLjNoCVw2SDcJ2H6N80YEiL1VJ+OTJTCU3cjZDvLtKUGXDZgLMwetDISsO8KnIVyFCMLz087nxHnl37Snnvyg4IcZhpUz7nW5kSa4voND+CzvmrNNMFr9oI9LEcMp8XViDTaZrvNrKMk3c5OSVfSIhNpylFHFpcKF0QPZhAXmg9yeqwQfxamz1jXzXP5kuPAIja0bGWk5Ovc0UrgaGxmwttkJJ3PdaNTvGIz7O+Cevjw4nG5mokpUQ3fsW2sBRiHrdrD/pnpstz3GpPO/d3Ke+R63WmuXwPau5F8VKurrMqZwWeuVKGtvV4f7+mhW35NF8066KjpznkU1Df9oaED4Ywy87bST8c5QiqrPbCwQOx0XlOvqeHrPTL/TCzVyde3ZwXTBdjUbi2BQxges1rhC5OYS+NJr04WfnOmn284Mb49P2bP9AisXNU457e774KG22V4aFIKguOhYqqswMmv81Wq0sTXa/bVRpYUc9Oy52Pul+s9E2TwJVQi7rHxz48KkfP0OJ2JJTbc2YhArKTjYsyihnu58XndFRjXznTdPPtTb7zYsm2ZEABrJyEz2dx8dmqadZ0mOZfc6TSxjZzt2gGcsL1+CqlVdAGJGP6HE4br34EUqZ9z6wg60YymE0QOVUdHWnqPgl02Vrqac757UnvioXsvy++0cgETye9jp/FJdJmOtwrjX7E8nvXyC+dqd8O+F5XCENA0hOA0iaUiKi5ySJFZfUbxnDFN943ODSnU6lqkbWD4+Xb5SNQFWl69bVUeMBYvnMMcnQBkyZs0Tw5sYeKp02MKUq4atCa/zyUHBzUc1HNRzUc1HNRzUc1HNRzUb9izomuOQ+Rwmk7UpTC78+/Pvz76jQ11ZavJsYqA9kQZH7UNtZrrOmy/z3i2PKfPKoK6j9lJX5M3i7gCWqE2gdvju8EyRzChyc7VV+3r+IvhBhkiCWBk8p7zq73Pvz78+/Pvz78+/Pvz78+/Pvz78+/PvqmiwyrQjc9yJpo6TYB/+l2E8q36tNIfSsE5HNRzUc1HCJ97Il6P/wsGUZ4x4UmG/Xt6DrqVI+qqHTZ9R8u5zoTM6bHAUwq5xODCkfe21J3wHhwGA5X7E6BvY622eeXeCTo8AG60Fm10QhA2osrcO7keIeuClgMphNEDlfsTye9jrmZ7NsqPCCIvqISBLvzKc3vT52OuZntL9ZRiHrgpRg1jAhA5X7E8nvY65mbHSlyOGhR8THKzedWKxCFMxWCM5Vw9OmG3y75nzDg+DDpN/jFBho/HbhWhJFv7os4Bz3uPKC2nXWk6QAD1XiZQXD7pEHWVpK7N5kq11w24L1/qo/sPvKgRGSqAgKdkQ9d5VXYIwfs48Iviz+J+2PbL99onaOX1tiSGVTpr5znfdhbmmiofELahnMz5qLwsXBGqB7V+GS2cT2EMyld0+A1cF1w7hnkmDpIgppVGuwumZfx/vyVQmIVgbZGWw2JX2bsbdBt8nuBV6Vk2On8O+N6oXYU2JlTJ43c57td9B4fUp/1rCsXQa1ZMOqzV5IdbpIAQ2Q6GiRb1niKnaM6H7wEz4KMQVx20TyeQI+LTHMvhSafBx0fZhSO+0V4e8W2sFh+HmxD6DfL+SBuIYILEMQBqQLzadUla1OM5GY/4Kd7uJc3E4n+VDVVXkyvYeunlMmDIAXqMBOZzOVQnxy9tjT6FdI2Vocc/iYeUKz8JRL2LQ4UBmvCqRF+7v59QsiBi9J0FcO/BXgisMr0+6yhuTMbARNrLtZNd79k5NStA2ckpadvMlszMqEZgKvVZBwBBrptcOzjMQDCWZhUFYjJZQDXbPZNSLjQRYJ+BF0cAPhn7XI0AxvwjTIOWiUaQTNEgdY3nazU1N/GRrS+Wcd60Ul8Q6JhU2mmJ6QXPZM1Xf7MQOIFvBpFun8JKeRt/UsC9n3dxtiY6uLPONpmU8cVlHTWZMx4KtK/uf6GwFWRgzh5fAnsZ9k84OKWKOSHMMB2dSewagOSBHDr5zcCFMFszjYG+PnPlucI+lm7spQ2noFZjoRYBGRd/gw8RKqKyQYQ7KjxSJwyRqky4J+09TLYadVHYr4NCRuZETCMC95u6uY3vviMeY1PaukrK4QrcTt/fv37lBX9C6+OvXSvdseQAJq5m7Up7+BU8kj8leYd+TWRPMqwJBicEUF1tOQh7/f9htZnnD56f+ol67/64G84S2m7yJaghSeEUVcaQQwbfPTAPtxUmoiCIkvk/5i+9ntRh71WEypV+vmRjl8/otG6bOnt6A9/YdzNdJWcDB87rrK3vj9g3ndBXdnX/YY4gmGhOvSWvdjgtzXWBt5b5Gsa2Q7AiX9I8Tziyhy5cL97CLeoZBSZec+4Dh9aULk/zs52gznP415RDzlNXKY/MhJJq4aK0X2ubJdP4K8suelIYPSHh0MoJ8ijjkVNBAR0x7xNh9K6VwRDbscodrDQSS0L6BZlI0rT/2c++1iYQHXrgkLjAwM0VUBNkkO9T+zEJELuEP7Ao9TDvjvE+v2AtEcCRspn48ZXS8isc/eB2ZrYhxezEAxjnlTiw4JjKWrdibV/EtzzalGelsaSKT516VG4TG8tOJCIoJ2MXrqM+Puop3HRwUWMvv4fBxeRwCExvN/aMgHocTGlQykRy9aJq4rMB3NSSa3cpQVqy8KD5sxrBiuWBhV0Dq/3vev3jiyXDVy1v9uBOHehXdIa4y2oj64DP0p2NeQemY8UtvbeDEp/VU6SphMfza2vcsyntklg2KcQjcdhMuen2hh9qQvS0e2IPF9UtjZ8CVive66n2eOZ/3KYH57d5FJMta+iNH2WjUPzZiDsBW3KDzXLGctAtkwOyB+1qcdJkibKtIV/Q9n1MbEd8TNTD+soZDwdI1pFfeoTCXE2FRRM9hmAc2N1kQxD6blTSE9FpDqfoXG8sJ4XMjAklte0DSfBgk4nIXoRqmP+rRAJtzqG0evXAw8yjD/eQlvZQQnQBUbBuTV3pDhGJ2+YPRRpqkDbURUygKuMDPh9NbqcCKdoapuw0XD3r74GuAP1P9lVbay/ArdhmRiWRO1mNc5E/Hk9eZC0FT0/tVMG5ADnC7OVhhC9rbaQcNmRiH7pw3ukdwqVMzyd5X+TpCTe5frCfKbme5K03BBr209CAPIjMeZcEBiarYaNST28XoAeYSpGIuL+TDJIvk0EUwnY5F4++Efhk+lpyeUPwnqHmHBUlnJ3iZbD4AFrOu8k723kHbcs1yETsQY2tu0pdbMZn4Zr9WwLARN8iytmEHz5jjqcw6dsOSkwDnEha0vDseqDrVRrCyxVbrwFGTiKSnQFpazNsAXMiwAP7/jiJta/Cq3W2nW9eqLZflb6UykV2NdzhiVArncF28HGZ8/ZMfXswy9kof9XqX7gc2J1VRgTETIoSH2qJ0DTYRljyOPt4e7+qa7QuCZ+tlk4+u5K+fx1NzK3oytbczCuSIEr/zAWB3YbLjne1+ECcryvnmotEUzZdy7gzSgl+t8zoA4ZP+gcN9LtoDg5CG3FUI4iAB5iGpfm3Dghi/JQuGQK6q6lU8r1FzbJAWZicMjl/mb0+9apkOCkkcEVALFLh3OCIFFHDcNT9/zuTa7lRpTUEmdyFKXB00LYQyviq2YEbZsDvl0mBhsmaEthJr8CSI6fN7pOkeiUMnvJhE3nluf1j/twT35pYVSTzmPDrg3kbjAibee0j6Xp7IE5QDfoIkDI2z7D8w8gqWw+MtUrj4PIvHxKqM+ArTJLrl6oIE3H33XTqDmLoZHjCsM5JbIGU0xROjOB768MIx04NJ58HbXFKf8RcidgTir1As3ZiHUROTwEhh0SS3z8e6xrtsLTPe77p6IRJelRKSu5CfObrN/MPudAKTUgNA3xYqmslVEkcJ2rrSi7fNeOSqZbE1zGryztNYQ68kSmDT+/MwtQLI81tkynXm8rTb+5HgJDg/lqLWJRGttwlXVZiM1e8ZpY9mxHj97DwbWmVCAl1kzk1TEZKMigacvLijoQeHxVAUTwAPtIOLbNUGt6ebAZHuFUlIbnUABLi6d4ziT3yib0BAzre82P4GzSV6Npf96sFdRqRAgX5Sx1NejCRTSvtZeQmpVEnPnRiZ8iGVZovnEQTS1agkYSBLSlTjd8gCCxT4559lY/RmGevuasDLeat3VbzMs+Okb5XaSuEwspnqDSEZY+IJxSz98mY1bsHwdT6/BIJwd19fO8zhsCuiHhL74EM5xTG0czTB/jqY/5aNnJ+7bJ6pYj+nYVRY6qkoMame11HvF19niVpHNClsvKUNnIizKsjG5zcJ1kE5k7jzn3pOMRGj2B2YldyfTm9YJGzdu8xtj3dUa61a1Ag2We9Dg0+Zsgb6qsvmJrcbpcAtXbyX4uNFaKkVjmjEyHnypceP2unPsG7MA/S2mN/qMJuAEq9T868IStq9u7m3+QT5oENcBEffMs5N9pq57JOKACaaUAZrX3dSKrE/nkd+BNZBBKTieI484AKakbyrnLfdQRoLYiKpZWXvWs5f1GyZovKpsKdmCcO8FmZJcMf4cR+WtGW+t0noqKWB5VPXvRwrspK5I9Y4E2Zv9UwjesWR4QFqxwwEL9JWULUl1CnCPbu20XA15B53NicFEBEk9eiJ8gmRTQ9Zvh9eTsNtTSRxyHMoTyFLxKl7qeyaJe+0+9g0wHhXTG4h/HRChqFOsLsVWetT4r5W1gGxPFRdDJCC4Elz64RIAeHKwJVLyrbPxJapJ8wcB/hyb3rnU441Hy3yiqW2iyrXb1C3EPHHRnLUGzSHEJss6BXI6/fEsRG6Xk7cs4r24MKawGHLGXgttU9UgKMugxSl8P5guRFlyBXkGsfk6MftzUly/4B2urlZ46PgcmlYkFxsE1nlKZI74FZ8hikws4W53CN9vPMYUm8O7riMGneJ5jitZfKGy0brxyHYhVpH87RAYBgaCMRHp5satj7XOEOXlcBlQE8HrVyhH1NsT5plYbjHUMkEyGHiNW9dd6dKddOUjILJ8cxbTndMUpnI40MDKST+xM9ZoQMTwyQ4IFtDkao7bJywW/pE6awdPUgrMtXKvf6F7G4JPlIAOWoAAf//4L825qNq8y2RzXV3vTDS651by5t12ddkUbDXBENULJi3TkXozujliTmPDlxp5kDMA+z0EJpnBZ+iQsv+b67lZEqpRqJyHUeo0meqp0YSJWh0iLu4d75vXbdWgPhHenMxrl0J0SoQ2fecEXqqVKvjdg2j3MAh0+L3CimsPKyDTpMrqXII4i3jMi1uuI1xemmK/TickAA1eXUzUolejSZYxoqf7hxlwfJK54VMoxG405pqMoHsopVGTmVQPW3LGaR9c/Fjem92tyXw3ofSH0PGZ4n4Wx4wNuivFqQY8kLSWtcYBgJ1lIJF/vPuksJJIRE5BCwPPQMsfv05NP3jd3cnncWUWbhVnt7JlnZ/zlO+1/OoQk9YacKzfRrtmcxNwR+pcA+BhUQfSynUS9kV23qpS07wDezHL3ksMlXL8Ch2VTBOpERO+yaannwDk7RCBwpcLlpsuM3prRjoSm9+vc6xEkU4UIhCoovJEfm3CWA8jdwz19P+MYWNwmc6DbF7UXSyxLRkyPZDJqi6CVPolrY6d+9tQuu1riiFmkuwT+KYW/LZmrA4JtS8Vw4nT+Mc2KdxKCa+A4UOufw8w8xToKeLnxC49lUxlAUj9QN5IgvXu60wohs+YAvuz6BQ+caXr6HO4SzJIxZb5MECvHriRxcY+tQx2mev0TA36TPVyPm5WpoLslclR18lUDjouK/vdkMrH2E/eWMLsl3ss0pBTXHksvStf63jNBOu7vKK9vT1aQeEq3xIzBAhvjdFrVBWxAtTctefTN7+WgtCSoc5X4h1+l2u/8P9bMsC6n2TLipgA9Ku76JtnLLYgr7c+rNvwGxqxFu+LKoVqtUYIlUtzQGWa6pfJ6V75T1iQm7Nf/69Gk5nETvC5et1v2vlBDyR6dEe0nhFqNs8FGLZyQqUUICta0mXWFATHB/m5bedt0FVpB/ky+mjHJiME39DLNFlZThABI7vGNBdtuVs6FcP8IVxo+dFnk03Bs0PKmpCprni192SAi2rzqr1qVveswSG19mMeW4Cd6oEK56gpyTmwX5dsfYDX8zvOKKFeNJC99BSArIYwO/VkvBhwCgfRqqD+bWzGvamvYIr3S95ULrwrWvobOCj/MBEwJ3E4xmu6Vdv95H5h387qje0v0cmuNSZubX+/EWtlcuOYKzOPkVnjBsH3RcMX5sW8H2jD5b5kcMQ7/eiDbuuWonVyuSok5Ab3zbTrtLcf9o2pN9bTvwoQ+WCcyauKKr3CQjbMClBkE+d8lXQsQoDO9u9Zv624VB0j9kT/6YshamLE8Zc9eo/PFsXM7lZoyc7v6GfOzb8bTcrndqeTpWxAbaX7ZRHVkf1xYLXRd2fI1VfFTuBZKVdrhLOj1sutw/8dY3JiGpT3X5PP0/9dJLi6MHvehNV81o5IByNMucvXlZIh5iin8baMZVRZroFtJMToLLeBhKjKVbfGz8M/UdRsWClUiHH4UZ/mHpSg9AYeMqzNqf23eP8IeBRKur6QOuLqFVCYwUU0TyQYtxA+4dWrRe3tjbmBoOyb61/YhPEkI6/uyHcvV5C6U+qUMUUGV0a4yGh0CkbI0EEgNuC7lOdg4Y7INskHbdI1VJa8367x43LrYWHvYIcWyC9cvwTGXhtAHAp5DehFrPFRxu6xWIVP2KfotiJs3+5JXZ0gLJERtngfKWuccMb6ruu+j0VJ9yjNG3CxbsnUDzW3DP0yHTMsQbukFV7i+2fY4U/3I2nF+aV+PovW0En4vMBaR51XcQ7s876dBkCVUgVAq6VO3JBZ7YHbh2ZKdt5YOiTIxfe+fXW44j/fQhQcQO0L9ITh8ODN8ug144WPZt91Yxropk+dlVe65tTpF6PujQVomBGPbIhlQclHh/yxW8p5Wf24dPRo7sQjOgMxUDPdxuSMNrTap0lYuAIYbZTkWhbJ595mkxM0LO2H7Y/AGPiwTWCryThhImHZXzbOTcLiISMM3m4j05NuauLq+O8OoGZ54Q3XMvFx8OgwoKpWePFmhSLo2hGZvDy1ifb7lRUpbuUqYRrZTXc7GQPmE5GvpGsPlkaGCzj/8k/fJqlvrCH9qTL00EU+eSp9lR1NkBBNYxYTaJP0SslwR5LNiTu75eV6P/RCEIpNr2QJviR7xQq3c+9idUAlgLLpOHwe5hZ4OFQ9EkRWEUop75YLOPYLMiOkKADJT3EESL1MhiwNDKiCaxrs6hx8rXpflPzXexWSZXStRvUv213Q/KEmol3ZHZ7a7OdYTWYVztJohP4dQZss6Wg8IIvgUXXVUvt8FBky85TgGfjls3XqwUDTSkBarVK7OC1MLv34SVGohzNxpAT4CtElYo/hxpVZfW+zYfbMm9+qPS1MYMQbcE58hT0GGLFsRMkAD0bFGofRdRkuLk55vV+Ap/XGZuTejIMBQYpa+3OnKweZSb1qnbQA7ZoRcCAaWbiVDFIqXx94rzDUzQLmcKRhhP6AWc2RP6gmIajfAmif8THJZPDPv3won+JXKAu7gT8mwbYtqe9OJ23kYcrY+URzpwx2ZVyUlSvvFrYzd4Ipp45MRQUmUp2xEhWerZ/yUgiWpI53cWnDpoF3VegmWcItwlOoRCD9yS8XJ2xPpbiCQOH/IqnkR9ilBSCWXr/GBkKKvpDpPR+KLiKn9dSz2ekqvSGRrVkHjCP1oCKx3djtGbd186DsivwMYqVV+UjQVjMeM10XveyzGEqZeiOu7NZcqK22r04FCibJ69rPTh2pY7jm5E5VqVq4DxAi/YcjPivnQYMuJva7OrGQQi8/ggw6KNJm9caK9+QzdDMJ7jHKL048oh55Q1Jp4DI024rkqsWInSdOaqOMwc12MOFr4CyG5QS+h6L4if2IOLylKGBw5fQNrEzq5hzyUGQy2qFGQ5TaRrkBZxlb9aN7/3KytRvT1WiRqswHS14LTIrcbpn4iM8219EPpkRvUSLLkGdeuYeqJl9/hqjQ+9J8Po9CtkAW+fNnPQuE58bf4NGaCNTs8BAvlB5Xezf82snFoZ2Oa2sf5MR9QUZrG8NKdNn3TQqwtAhJ+h/+YRPJwBMKpn1t2RFaP1Qwx/MQBFXn/ptRhlcxnAjdDaIYEiPg1DHTxMfr94pYerigJ064ce0XskOlZFJevKOF26Kw0Fe8R8Vv6cjO7RSNQk+0ENM5GK4oVWKe2UFM8D3iuvm9WaJku0exSDgcwa13iaZwCzcNvuMoAGlSs2Mk9EN6fXE+giIqXAK2q5Icq0cqYhSJ5I8HmVc4LlZ0VE+W9ii3bTwAH5rr/87yew1/SHW3Rm+zKyJztR2LQCKAGOJP8QjXnioTTbPCah1qJnDJuZknAZqmk4dZzTZr5wafl9hdHm5oGWzxcnYslRYsn0uQFOnEIMBGBrScgw4llI80A/nIAqd8Xejiqax/Cv7Lv7gK2cRcM+MPF2OZzZHtQgwELJiZgl3DRT59rNKCsmFJOG6e9pqxRUz1rnbLD3Fc5QiKR9cjeTKX4yE36MfLVpwyaRnPiZXe6u6jlE3ucYm3VY1MJ4VwJJOStYT6czOrTWbWlr0FrPbFfPTjTEy6gR0VvWuqy9CxtIPUAOq1OotbZZOiDb2yXH5TjxsqFC1m/ovBL5IQG3COxfw8T3vR+EEExd67a3/OJeaFTOmddJmirCWUCA86JIJOlHBTIG+N98/PXyN/75/zYQuicrT6C92DjC2lR6mN6/qYkuZkW9fiwHO4mRQARZrzHW5KotBoW04EX63tS4Lhu/Im0r7Ld9A+qhVlez+H6KLYB9Vzy6QuXoSqMy7aGO8PpbAaM40gNWZ5Pfiwbyiz5FNSuzjabxanKImLho8QPQjh6qMPvaJLrVx/IWJQIIfsLt5AQ/rhcyx/xHhcJSDc3YHN2SjuOn9ODNNTC0BIoInwRLCp2Vm5PYnn67I7oGqQ94LHqi963OHsHp3xZEqZAItdMuHp+MSRnSwCV9BlFAvmNeKEOc0AjTfJb1mJAlV1PGgks4yCl0aAkzZkEeRm7NMkc352WMsZ6orFeUTmv9xoqIk35EaspH0QjZ7n+QOpUeRifImf8UNeIYTWJ/hjVtMCM1gtuVUeAtmiH7lGQ7EI3CKu6nip35E9m74ktFqzebv89iyjvkwTBj3+78xixD1uGGrVgMVEGjerIO7MJA4ZSM3Ur5nbILUAylnQfjDZnqf/sCu3ooDNCd0KlIE1Gmqi7EqhgOzpSa2drYZA7OI7hGTPJD1D+PDqvWSKWuNQGyYaFG+NBuTyO/3lLLVGY4UdzLR+KBHIY1hhyeFEowNG5ArPan7duyaF09xx3wPelzvPi83GIB/pgseJ2K6NdGCaraiUU+k4kqKYmh9HcDu6yAzUvptzgMtL8sMxfuO8/If1ncDuU4F5ANwrGtf5ZI7uDvRR1+xRSrzZYvak6JqV0iXiH4kj1Y5f9uDX9GT9cu84k4wQgUlyFSgDpTD88Vp+Y9QIqYTQS6LzzS1yPYsl6W8JMDnHp0Ai+7Ed0BkXQCu5rTrJ2+HCFEXJEewyTiLgZGFNXbnA7PDVmWx6LNEUkU2zgYEMA13cjt3zZEg9bWXcNirIa12LW54s0ZIAcYayVsyt/FuQt4jeUZsYCNFM6Ig+Se/uuJ7aKw6oTA8n2SD+vOtw5OD1+rL3SxjD/R373VEAXwI6+QtvkDcHp2wF2ruoiIkXie+D8OTIeCCwMFxnnIz3yQru+mco0bvk3rcQFXK0hZNWRZxp5VOnV0uFLQ8UWl9ExflpTNMkU7IjugOMY8tv7XZoRzGyWWpf+avuUbYhZAewmYzqMKTig5xqVflXdToi6/HkFeYVDO9G3phXMvn78XzE2YJM3gvOAA2nFD9fsd8Zh5u1VD0mNthbB/IfpPq1EwIQr2lVGzc6kv+Eym8+BDlCAhGZ6bWv0ph9i0TooeMKmU+e5a89AxryuOMEfgLOnMm8W3zKuCG4K1fp++H1fOM0iwmiuehetVwMGFdV8WlqkEt5MqNFKf25kUqmnkIDbcfnOmwTB0/DlU9y1jmHLoM1QHxMKzt3YVoukVx1exOiNc6EWwQhzGgKR0a0RgLoH/6qdlnb6vgW9GPaNP4nAD006P71NSKTu6mTVu5PtjtUjrISpxVRJZzHAJXtRwmU14WT5jTIArzorcvXYzbK36hZYu3hDcAWNeeJU3uTFEEQftWqn3RfT2p/w6M/akDHZQByohb9KZhTcUy5h45xHYgwNp2Sz3aIDMhhMPPQG7CfmGRDsLRI2dk4Bm7thaMGY4gyAXylkpPtqQP56Mv1dF+wTi/cGvgFA+zVg5AWRJQkQkXreeIfzzh5PsvE3qpPKqHQlOoJhjXCWUM7IbrR5mbkKtQ2Y+S+Au0zdOhhh5gFUx8hwn61/ghT6Sz9v48Ciom9W0MvDaczW6mZiZ01vDrxK5KiAy7v62zj4nDA6BdyW39PQ6VfcPlABpL5ss9JrIqeOd7rkWzl3N97JTL8R/jYvoqYNkxrgnAOnf5peHilL5Pg324hzwugmAg78bdMs4j4E6HBLBeBoMYirJaJ0WlN617mbX5t1nOWhQJjIbW6tN91cVq+7QDDXrINcRG8jz1JHEDJxe8+MO2O4qFanF3b9J60UrIQEjuobD4kbAqlaM500ZVPbRZacFXGQxLGzMT3orjFGGhblCj9qEsFzcQzP5Moqz4gRH1r/w9t2x+CgJQKTWKiMdTMn6zC8OfeFipsrr3tcFube32pudVXdpmd0p65l7wtF+mdFcP1Fr3d/ZYAYWKssBuvgm7F4QZQcG0lBtKlC/Q1zvugnZK0x5MKfud8iS7jvhyjBnzbCtrAfd9Fk+C8hO0U6MLCtVSp8uxKMMluxmJgXNJ31uRVp/WzN6PIt5IA96ON2cix1AHLPKbU2nxHkx3G6ZQlGJ2KMf0a8vrXQA6LSOoacoObyRqz1rg1HyIc9OMxiJkCChWTGv5lVj4UPP9TsLKai/OTT1UnW8BCpWkwYEIT+ispqBIh93jrF/lYMyHbyg9k55Jee9PggkJHU49d7QoeXLJNy+27Kw8jArQ40qBlyzA4Z0E/cgGuNeeIe98XYhOGQHhpxUzdVViRfThdU/OGvJcrW1Tnmuehu5Nv2hmr+Zle0ltvP8ERpsLZl7sVvFz5qmS+7EKlQXw3LJjbBmzgJHeyO0RB23mIY6ioqFmTL3SYMWhP2vFal+mpbm+pKPfD7gDBqHH2ehGKNjT+2x837MW2XlxBOp+oEtU5FekgUEB8mlr9wxSSUV2Uy3cqUD2N7mSx2LV4cDl6Vaz4uLWpGQucMDObZlC397oy67fOSQRIKqvemr8M6Ijo2YenorG+ECw7t4pKVs//mVEybj0MFcI+7jlTugRVli1pdSjTMp4Ijd5yIAg0K0N3g5Tmkwab3HgbmVzZIgWyuhrYOhJrS8l7+Xzs3/PyqajHgID8zEszPZ9VylEWWHdgb5fxrFc8WQwJ7/S/olSw3jWUn7fT6Yr+/U+4+nNS4etlNg9581RiFxJUScuZ5buYuKOi4eVi2yZ8w42TiV3HPgNlbHnvPJaI6tpLRfqxTBiEmcA5qGzML5fubba6p62vua1XBTbxsjJtj9FIjNxcklqILRzqxRVsGwczWfGgwh3EuuZVC5KpHvdwzeAMDEtk7GASXDLW9uswdYNtc6CaHZLE+55KSV9X8Y4KNvpgU/ll2c2997r5wIKoGDqicSaOA6zD8GSU+XU4DCPeNzvohSJuC6HWt3tS8mFOVqHlYVmMsi6HJje4AEzgZKsgUvnFw7YrQtpL5UAQGzFOUIPTSUzNFX1qV8feHVTgZLQT6OoNklk2hP9fgcHE54+850QgATtuZrvYGxebMyXSSdn4U1x20v0kDUXFHUiX7HSCjeU6Upwcxw13EabQLj271Pk2fL0c8XUDkjVhDzPaEHT/6bft8Vm1vUDSgJpkL8sAkO++zDC5bBjPTs2HQOvMrE8XTNwBWDK6PfToNUrJuF5GMWe+wZ2KuQuN0z1OSbhPZldsi3+BqXvPlAQdf8t35n8h4jiC3xhfjLf5yVcWOQLq9ZmVvdTN++HngP33/Af4aCclf/fPEmzf/7CG3dLdoRNDc/nBBNdwkmjo+rN4TFwwPyMZnOXkOJYn2y3xz9QO+SiwFf6pFwe+p4snhomvBNLZxXwrUA4Mhaon9jKsoepJSqFRVGHHVb0nskVxrCr+lXONH8Y3gVGadkIalpMn9mHjd4Rs4KMpP7R/ASMnSm0K+pLArbsIS6VeKE58pES+QwOWGb6qRM0qpuvp/kBC8tdyTTOMeMluD+NuHaKNhMkRe3Ms/WrUuArUzReK+UEoddZUvcRwHqkTgtf+JYYAeaH1Bk9t0Tef2ubXessqaFgKOOXmf8HTLII0GxsDIqVVBZl6z7Yna3LvbFdo3MIOpt41JiX+LWa/ru9LvzBYI0apqPrJ9XnMyOYsJ8jJhRFvkHjVgBhYveaBymWdQALQ97uJR7W5ILI8Orpnxfx0SQWQebsFOfdgpz1nlD9mpe+cXd22HrEWjLsz3q0PkcXZoMRwW2RYEyUREHh3a4SZxbGKpSUihOASf7Et+NFGHL+Yf9gY+qI7kd1RocU6C8X6eeQcAxa1xYZczaOUmk13fbhKsYwoxxejGeTYSXQg1XHS0Pwp+GeE4usO5naYD9k7e3y3T3DdBY42Fp19WL/oEquczTdA4vh3fbj9QXyYNtJ/dO7y5IRkHFrfR2QVLA2GG+Unelxaj1DYP/ubCb9/+NwkEWbL8EI3rK2XlYWyl56SauJhVf3Sgy4Zt7j2d1mfV4ervKDX6ZDQDoUEhcNhE/ZDKwz6kk8is0E3j/TXkwGXBRS6Z6WNG4Or+FNJf4CPHJqRDe7nGNIPcEMTGmL5+4IE7869GHj9ajvsEeAsSENu/87oJtAVUXdKrg7jY33yGUMTzLZAytFtzXp90D2/4WLGF5fVBe2lqfIL77aHFATAdXPs5gK1UAzGy+9VKfN+zJAieaG6jWB6TFLk/OSFuH/JibRX8tVQOesoptyjZqXMQoET/ACQaHGDs5ojq44C1k67oroBqDjAP9vI1rTDpo5S1PfLCYL3cdRlYKxAeIoYf/Gu98Rh02Sv3igE4s+r4rC+VkwGVHWev3bZg4RyYs6AMf4xxXzOc49VKQhLfHJzNolAWwVmRjs4h8V8WEwCw/lGqZD+sFgpnNZKBqr/O3xqd/6AYHpFMTZHBaBxxKrSleG5eaOtkRo1tD0ZkCscDeKYPBXhwbE4Eb2DUm3yQzj8fwjgWSDTMBXBM3jN3STAXHiT1Ud73HXafv1tBzZyeiMemdWHFEmWEoLKX8WY+SUbrIL3h1SE5Nzkxx1fgaenIyBjb1wOhFTRX24+28cH8B3BlNl/0EEvsjr0DZgwwdwcYVYybzEQ4S7VNn3LyZCuFwzWub6Kwy92Jsv5pdEaIzJ/8OztI+W9+qW+Ds1ezsirR9J+U43tc+c2GSKAqURNc+2YxeNYnq6te5/EqW1j9hmEc+34ek3qZg+g5yICJIVvNtAUhydpTtJuv/Fz8OvocjsaXoO7V8/vlirFLnWUH6oRvwk2E2UyZRXf8sNs55qGXH9CNse2eyRY+aGw6I6YeAQ4/ncZcPHnLsV6HFfCD4qC/hBDZt4EnHavP8hB0H6Vw1KK0lu/x+RnudWpQP6R0AW3isZ75mGIHcna373HVGCkIXuR36ELdVdbNcp3DrRx1cx+AxXwc+AYJ3yp/ywbc+bzqv26oktln9el3xVk82jBtngJxvZo7p+zADFeiU5u7bptJpRNIHk1ZyYz43yz9WAwwWEW2+U0PK1vV5cqs7KA8jgzj9tzyTaDFvDIAlTNSU+3ZTqlT5HbFwqWboMz3QWPvyVcrdcZlJU2fOStc8mSpYM4nC9VW0d777kRDMRrmbGpepqk69RThIzwJHjw3EqdEusYkkinfSajuku3DFjNQbEfo6hx7Ko/kz02pwHkuZjnUg7e1AwUbwgPCklU59/ighWBonUfARRjHALpf++VnrnUbcBE9zfbQ1a9VEcVXBVe8g1OPOyPz6UWdb9ZqwzeKBHNSqgyie2CPRunuJO6Qcx7cPmJRDUv5nJYEemjxkh5brHLbkSqzZDeNrgnV6sSfK4kpkRn1nUWqJidWoy6j6qZDSWDynDmE3oX1llLbbZOtYwZ/b130UTG1HRRi3OpqozHLBSTtxRSLuPdreSE5DAP1UDfzn03DdRhhm6EX1oB6KAs3Ki8qvTHOutu7Y7y81132mt2RdulNW40BLbZa3pLNja3BnpjFsMmlCITV2T564wMeqdshQWm9Bt6JOQ3qBEL6/Ap4js4Tf3czcoKN0vNhHWGvR2dEKUfu9H6bzLhsCR6WGcOG6HmmAW8nJwLrB4+PekOehRqpzP6d8kZQJa7+ErBipxUR7+yFJ77LhAQO0Mmu9yCH5xvHJwL4NfqI6uHe6fTUI11htvCduOqG6pGTVnN5C1NzALJstBq6Tl8n5Q/gbAfumOxrMlb3VW0eNyQkmk1Si6OGMsjPBVpCbr4U4MyHPOXh+iM35CemQaWX1rqqRWBgA/LvOOlFaRUkIvKT7A1CEKU4at+dPySjBlKt2E75igQVziKZ1xPzkZphtxNXBNCtbF3eGabBge8BpdtSaHH3zGW11tr5ayqJmWzJlmDr7fsN4p7bI2vdIF4Kpbb1sDhXXQdy2MXAVkgJU7hCX+2YAGlGA/nbukygw6QBXdrJr65i6cK4zAMhH+j8LcLNHZCLwHWvwpf74yKLZ+O76JjOVpHzGGsLsuf/VaQA2WU3Jj4EOblqrTww/+SKcpBybjwSAtolUDtOSro+icqsWj9Qgho1Qe3qoTItXvlwcQQow2kAcsRx3TCcwUkQa1LZFkVkh9MDgbMORnftcAtsayDasyOMwow8tp9HGJE1SnfBvvQSOhkm9vT6gl4Gzw9IhsR+wPTjcKx7yYg9NGYyI35exs8d07CQd01Jvcn6Gg0j2rz5Mxy+qM7EscyA6m/ui4OxKiuti5Ek53kWYSgIPx3DUwoRxizmJLQxbteo8q18G7vm895hbWDt8iNEs41XZ8SGL20Wm1hLrQOe8fF1qRFLYLToIHzIeytzmSsT/W8NxobY08AuwK/oavQqKzQXy4jvT5QxokEv4BJ25LZgLylEZsDBLBJ2+PG80tyRbgA/S7Dsvg8gW5LktKa6RJDkk65Yx7woHHHvCCtNrOqtPv7VcJyEjm5iIUj/ivM579LwJPmme0+c2uU3JDQd0sNDF1SjMhpMBvl6N9Owr2DX8Bgf3mToAxsrgqxP5Xg1aV9Qtu4ZFW5nDmEPlKDmi/5tF0K2xNK3l+klS0MKkkN7eNpnfUKqCPpsOReTp4GNJXbB+t2CAukEZ8bac4qlZwKyPW61yJYo/bHVXMnPVT22hqMdIk99gr7O9WCXU0C651W7dFFtuFr5aU6DAgmzmYQvJT4M5LhBTm3MiEpJV+CSMZ3qYcDtcV1LKJJ87uWyUjZ6fyWr39wU0qyTypJxNR0WWedA9Gj9wJ4dlaLPSmLZk6lPVKaPUmYmvkU98eshRgivAaCuqtyRYgUBLNCASl9HOgc73D4oxzGG+yIs1Dnw/PkH7Pf6jlVj9v4vcgMT/7eWza6VMr/4SucxyzvPWQ923+m7WroZP0CF4bbvQmycWxSf91T57iuBSJe1QiUVXNJ5aR6iHGoNbt2avvQE1TLQlM4Ihz4z8Z+iKsnrVnpuA61/oHOmf8IuI8zC74UvTlXLVmXgi1VT1NSklBPKZYmzufEUV+1AVANVPvUkKGq8Trw3/UcqgM4GdWU5Ub7iR93lHV2DGCJaejiXekFgT5rxNXfFitkEg5wdUI6nI6xWWaWf5p0tRtvMqDIoPfCxsQi2dPuHZKiML3Wp2ehSFQQ56artHWaMVkIEV2T+CulaVCIMgBiibCg63boXlJGhqG2sbfG5L17DJ3UnX7ZwwRiPzA7oz3wxEHZKujSLyZxjtSVe1RjllxBthApiPkNU/ucnyDA+VG9gnQ2vhj3EC9PzS3Kw2NZTtqHDgKOWYng7Nx7Vkac5BcctjHZuW4Xo5D+mc4bnh3vOQdGP+8U1YnKHShQ4dtoUEDa5vQOzYs/rI72CL8GpPCEtiAjRuryuU4FNa15o7kwhN6uUW6/tHADqTSc1OD6jHDKmizCEe8Zx8N8N4TB9Ae6Jaj6uTV6Bpfzl6Gy+iq5ZJ/54hjR4uPGe9QcqXurDvtzLyw8nEndAt08POhiIidbbsEwsmRuP6X/kIfruZUo2L298fIZ/vlE7UWqZ5hFkKZsJ/brnGtbUTY1glzEnT0s7MnDhsM0YYBqZH4Rtjq8sNC8YtQCtRwQnl0TwDKdlyd+I7B490vug/1MX2SmsXIs8tTpScBePEv7cvRG+aTxgikGdjp+xBXtY4TkD+E4aCbn8vpDZmpT0e9HrRcrDzmkGEggn22gzfiW7K707U9GL03G0ZUdXHbobjDRwWmiNfaUebtafiMsDSPeZ5rm6Ups2jgN2vrnWMXwcX69qhYkW5+UNlWE7cEne0yslhj+JHFlMhNhKd0e536WTgpF9jj9hBmIWJ4QrjO2NkY2H+qTSeB4qu28v1454fYfHiZgHaAZDaGkPemNClPVhhPl5rUMIv6lNJeOZrNZCcflSMsKOpja+k7TI9iVyZcUNgC0S6P2vvJs4vTWyax3HmL+z67aLKPFYKtX1Zr/ZACKe/rEgaEyuURE7rUJuOLecGqoDL7AqP4k5aBUKY2jgU6y66xjdC9/ahJphsFXG1dPFLXkMUBL8vsAIbfgfFrGckItiBCjLRrWcYVe2r3CqqLHYmvjLGT0biSF9uJH4cQfjKs8pe9Of0rOuM5Ds1pcQEbOoBJQpjJeVy5l21nSXPuVDXHNDA9zHNTGCRfBJ13vFHj774+qG0PqiTGxvFSxY3eKcHoBZaSCLCKNT2NkgtDvw/XmCM0hW5a+pdQCe4aPwRo0HSGSPiFQRS/wCiQY/TtIzbudhcyrZW3jpuULAiLGqA4yIUqAS7RfUWCn2Hzh/+ePxV8b15DjNbnIz5xRAy+i7adE+3HrkcUDUc2Mx133pqIKgwysVUUA/7mfHVQ5CwRnW1FThw7633XRB3l6ranOG812nNwOCcgCfyN18vx6452cP44u3dQ5SWksXPWy2j8mutSAUSCp/0i1TW1WJ1EUQod4gXf5Th+0+CvJ54bNItic3uehQdxCkw+E9rbu2QeUJbV3oL7QL0s7hjvr+nBgezdk1olOjYiFluuPLt50RkKf9tDWQvGkLUSSRtBP0e2Z27BoKksGsQEpYTVSvcxK4T46vfpzkgRKzpRl6SDtmERuU3+9f++UDD4KwxIWFIWPEQX+xJcXQIeNq7eL5ptt8pasMab4yljeI/QHedMjojkhCfMRFAgkXnBzo2Sr2m7PtI1LuEhD4U2pam2oX0kH/rbq+0nxYg7D89AWfSdow0sHGex2kiXg5Mej/6NxX6CPvdc1r84zEi7Hk1m3YAn7asV3rVC6M19jsR61LUwxHsLiRHzOIzYz2sLAK71EDeoHcIj+d3u1C6RAj5MEYj3a3xJ01/JfevVrCU8/HYWBFo08jckkOYReclNH+bkXy5sW8JSvM8RXM5yivea4SlabPTqgFcQqMy8xaZRmBSKbMdGbQ3+6ZZRMXzvEAvfACo5kxsX/hGtOWKd9Lf/yRlpoYZhnq5YN66zmdZ7Pbw1F+95ikAwKd8B+IFxV6l5Mxd6kfoqchb+CKaum1+epjdvcImwZAVYjHvzkR1zCk5yzmEa7kUFu8GXNwOvV1vwi3T4SKgENKkwBrdlD5sg6jmu9BpVZPbuUk1j1vX+xzbrMvULPaPnWQML5R1UhMIsbQBzWikt/YZ6azBY5vEsnPZsOeKm9ndKevMyQnXiadmVm4O+sLABXutiZoHDcJJ/AXiBivy0htB4yUrctotSorqFX/KSBaz2f3MQ41apt/Ltopy1L3lYzI60CtlMQ9DAheIDiSzHfi/4kFh2F7l6uySm86GctXQPuCQHzG1rWr/PbEcY7WPRbEfQLZhdCTCxDsrbIOz+GBr32t70y7i8seJtpDOt5M691gptY+3YZ5yZSVX9c5m58HJFiiZDpAhrwnoYJZcrKKV8ucTHMY5HH1w9iXm0QvpT4MY9/ypCOBw56iDzwemDSFBPVVTTJGaN8ZB9aAuYwFktYNYbyn4QQSOFbEBbJN5d1RGq/QwC5q8DL4/pcv+TvqdDZZg4XVd0UYRgt+kGK4WFm+UCeK4rHifZsj/iRErLTZVWjMWBhtcnZnrZsLhOSewqvPsPDH9AuYIUglHuIqkMjNetHJ/ka5y7inDbSSEA06olattKa4Ottqy2Ns8PdRnovEp3Gz3vMxgO2OR+wW4Lc0WYJz2I4c3axRBFixhCQ3yPqjwUWnsr8jr2svthFu8ITFnhSD624tS7OyOqQ3N1GddZrH9mxOqLnYAfaJil7LD5H54g5ohSYyT1AYd5t8nv2vox5getKJqFQ2aZoyUAbst30prlgT++LqTHR/D7ETAVpfc4tWdzDI3aDJpILk5v6PmDVs1KCYIZ1d3TgLBWvWUyFAkG44IRtwZCFwuXsakGWU1Al3DUqXGRds5JSql/jN3x8fIygCBZfwme3lqsxEUQzlUe2XO5LYe0wxyjzTIRS6HsrJnsbyJ121XOMEkW/0zD7rvys0QfON3h0U2J0DAOnGI2/nyP/5si/7fNPxlasdSCaEepgsCfE2zYceGFgMZrOQbxNB5ElYeySRjqWfgnIaU9Ph0UOmv5A8giST9BSfR6LctsUWIijnnhuE3c6U+/iwpBfezwFPHBmSod/TTn2fdpQ1I7qHlmTZht2n+WU0PFpOYv9EGKOURmZTkeoK5jfBbzMNE0flNy2htP27UD7NyUR2sHFapTtg3syguTBu6W0SmCQLkEGAp0EwJN7yB9qVAfmIqMSERrIORrMhPvt9i6PpjMWIsrJEqB9/UsbbmI2+V+hG4HVOO1yqWx27IULEfIUuuvaAzBMZctne2HjrWQr7jqDg/3ndQu3ZHhF+fBGxRjCdTjRwTjjP5xcSkl0vYvgI9tLLhMdgr58iPuJW+8FStRfnXDdIUsIWmE9h1FC7Lsqybb5tbjJZg5zd4OOD97XVm7whyyEOB7DqX2BVvQZUmP/wyqutxTffApek7ec33V+VWI6GwSZf6cSpXUr69+OYhXLxAADSEC3TbU2fywVkympAY8JmOrd9tgyhKT7YsVxhN/DSOoprQ1+gvHKWZNnHOAZzVV+9EZQxCwX0YtGpAtZaJxAB1f3NejF7bczek7CsdypByHd2VOaQLtqHtnIIwlQFuqFkXwcx5EWP4MghpGm/BGVuZBAF1QJ1O5lzhKH7vI6cpy9OOLNfCunIKpqcrKtKNg3dOc+K5ch1x195AYMPe1g2voyIZaZXtPOZk8iVFo4G9EJBUaekioclUhzsd3mvy9V8AqjKO1DOWb/JVrCyaeRuINdxlFJEjx3lVLJwn0qttKMlto5tKoz318Y/jbDFKMgTcB45lUwb54qvc9qpfGdY9lh9IO73VI2CMbs2eX7/0bGTJbloVpB3Q1iGUPByHvvClBR/xgURH5hLHSunxU+gM2dSCTOOAc5E587YkD5ibNMtKlEyUxaNZo8yLFRi8+6Dg0byhH8C7J/hxEp3YEIhE2ZlLy5uesQkg7pppy9eKhjxrDvtKXBg8S+vkZSwY+EgUOdqcwqmri4p4OSLtHSE0xihn4ecSSx4XbSvNcLtJLZk9rYyXMAdfq5BkfueAH8r+APJvtOcg1jjkWuBxR62w2MdQZ1mHC0SqHDCx3p5o23SIxEHAUlHm3DJ34Y37QlhMUOunttH/EbHZGqhiLccs5Ly+aAa/eHeCSEK5nymcG4dTKpYVLpcBK5t8O529CMOnBJF1BdhexWmVYqPeWWIO+Gq5vu3tGb7ehthVOJoN8EAp8v/dYIRExieBypVF1Co0Rz/hZyIdDp1dzqmcMyu5Zixb1CMSLeo5pUwxccCoN5OYeaLnul7yvTtrDDmrepLe1oco1la3snfyBFST20OVeWqtkY4m7FHbBgy8gxjuXAbUSAlpmqOlwmISMf2CX114e7IVE5OhrZEqwcwT51K/Wyfe+dQu590O0LfG01pI25/MR9bOKDaIWrrOv+VO4S9s+A9Kac90frqO2X1xTE/EA/iZ0DRUVHJd5GazvT8Iiyp29XmMJSZRGS6QaVw5hh487jI85YFvL37qr5Gm5a7V7EAOFe8SKSAGv1+yO+nLUgbqtedArCJubx2vey2CtVglujMFKJQomcKiaaPZ1rspXwLTLj8m+NyCQumw5SM0JL0Cqs2pyYUf9X/+N2w6dVpqGdcTf5FFTgKPoLUXwhZX7jBcLyXdgWBZT2ZTgopwp4gsOiBd0rWThiCa9JhJeNYt1V4HYcR1of5+UjkSP+46hw3eghuTsSb+tEwLz+XXVuX6qIp2GnLQlRT3M97Y9UmXn72P0mwQctalEGeWw+boU7WSrJ+ln+f3bwO68FLPiI4vPE9nl6KCV18XsFwJnS0DNqZxlElhWXr2Kl846B6RVbZfI1WYSEWSQhP2hiFw5OusUHdjenz5J7eDzeXDXKq5mqxWzaR2S/sYJyS1oXTcOHwJbMYQqgcHIi9oSrhUpqlwd9tH2Dl3hbwaz2Z6grbAnaEkgWuOMhlcKcXMI9SpEBrx29/DJgmZ+1WVzm4r5rSHNqit+fSt9Y5OFJe7xSV6Xe6+EbEMyAJZm5JCAJ6g1HqyvZi73kQrAzT9h7J61PErURdlHqU7Ee4HMuupPebCl/PkkOZfDnZGG/UDrN9n3jHd/9uT4Q2OntyoBPvCtLtuyuTpWLC2EtBeuipA2xcBzXJzk8V2vsVdSoaw+vddHAECnSAIEibWh7jtH3TAsTfDjIDHgBWdP84qWRJuDTfDddfLAD8X9/QG6862qmgCYaA7TScAAvWJ71xXMHTpT8Pn9dE7/BPafqI0FFtQWeNLbQzSZkhrnbi4efLQhd65OI4nLSePz5JLV/5LJiK0WP8Ht5vaQ4uj6b9QpGE7o2IviU0QXL8p03P5ZUmV4eILzMcGYTM8h5AzsFw9CLbmPH9xARecsdZz8Sx8NSAm4pugQDFFK/Q2Yvcn1o8qmm5hfVRdDs1JjSOphVZGnhY4VAyGOVkiDKnxMxd18888J4aTDOlBrU5LErMXgci8EJxSoyS54EjshDndTmShx7RUP0M42cZbJ3WXRqE51PiIZOmW0SngRGfDgJggKiiCc+AWeKmo6FtluimioNKNwonr7ObMGR5HlyXEsAH7fMOFt4zqiagwejRw7wIwKWI9CFEuoxqrNHK+lSF0Fos7WPv/5Mven6kkHUNqbuaXfwvmR00rdqsz6n7lKSGZBL61usOgdPG44dE7KdQAm5yMZbv7KHe3zMoCfXQikDAfIDhT8f/KAu7LTbCuLDAMhrCB2AL6dYjT4uimaFZpP58nJz6lHEEHXMpKwRhKq4lWvRON5eLYGxF+SDYJvax48IbKHFstUEeDGzwBCQkCgUBiUJyUp20BJWI7oRIPkpzOrPF5rYedt6eJI1YsLYeRzF24mff1L32bFUbminHldZNu3/iXdftB4Jx0nCA3TQL9j/ZecUXRxkjhDJZYP/4uHKxx7ZiqkqprPHuVRCKHtwwWNN47cRUJxnzzuonBgEWQVBfsoFgpUwXPIktH5+koPR6ZhbiF2VMfEnykb4VM8/PwLg9NubVvUod4Xy0vOXnQKgQe4WGWrGTiWfPyJm+hGoL9E0vZgZLi4pvKMD8NSZpKkvB7GMfVjylRaB5ZVYXCjUOVDG8jYSwLyaFbMrPtumPHA6qTi6X7XJgD9RxdgCejkp/NPu6jnzn1I7bEjX/dntrZOHlxl8LO6A0jw9QUyIaAwe96LOu71zf6mZDJ0eu+wjJWtbJsLSR5FGH78qaBZQ8oECFx7LuR466hazRDgVdy07T/Dqb5ysvXXTVSGW8kqUQ5Tx01A/5HiFyYmWzdESLTIz60oLCXZBpsjrfsHgY04AcQBH2W/rcjkgyTgSUTaDNKZJlopvgzwONE9NMok7lz5oguJyaDeuaZXlKcyBg3gLFO6QPLqmFpxWo+cU0Mzdi9MgbEH+kXwm/9NTyiRGFdVXhfti0oXCI7stswQez7XWlT4HjGmKXBrLazO8DlLhfytbkvJBGRcdCTTEaLJJWWtFDUVqPfsb+N9woHGZwP9g665+l4k26muhBxQl+HUX3+dG26EF1S2GsccmFQ5UpuZ5PYwxMkejhTyKogXrA0BZh4cfsCjEs3n/qFq35JbU/EQhGj1yOuQf7SI05qAbg0bRbTJP77koQQiz7aSMHw93N2iHcrzZw2YKNqCXu6S5pXccsUsYwr/7Xlhotx5ZDiyDsBEkcpEBfVUqoZk1OVg3am3ziCPkCQnQhj41ItRrlD3Gg5k0b0uTZre+OJUFZM+19/oVK8Ve6+vTidGg4k3NCzyBk+b+/2DuySCgJAneOEE/LRTa2f967YBzcQgMFhfdWIUaIF+A3Asnfe7tIeSyOCNI29iwFLpIbRVv+LXRCkd3B5S+wck4edVRLaDtCR2tVhFcE3HQO2+o/skk0i5LBXjcE40ZeCcoD4Qd1oSqypI6STzCWtcG4mxJ+sSpL/dPyMSXlEn5F7nRoHdM1jjIcdx7lFz+56vTZDIZCpQjXdgocRNJWI+nPC0AIrCTRClAMb8fjAGjkzfwtkxNyC26E/wjRcWSxMAgyw5A0lNu8owD9CNUSkS+drQBI1lKJxYTPpmmeP7Ibzl27dBDIMd8MjqPFRMVZ1t2EHM/x3fFxFALj4PhtmuTGSCrPSH4qHHho5W/ZDXoWXZmgY1iDrmNEubiyoQGdC59ZD3ut/EGNcSVEvKcA90dJlxVqYf2mbAY6V4icmkn+uZfo1MUVSMhNKdDO6KurKS9DUistNzTa/qyYylARGPE/lymumATsg8uG6zHq1m8uMcq40/xcx1j7CHe/xBLZW76UTnAJDSwWHP/1pLABWFQAZa/Z7Ad17u1zyJop7Filel765rmki5o55sMWGjgORPNeyzQ9CtDq8vRxwXYsIQsF2z53uDB+fIjAwdajHs4T0ALBJy7p0TzMZY4YDoymVDsjxphkqb+N+jTX83xZzW22eB/mq0gnzhirz4OkH8SBVfihBcHIEGtWsNpo0e3nVbQyIjF8Go4ZY6K8+TNTLFTgFIeMMvDeA1e0EEiJ9PXwMj7hxQbg9ctQm2CuGvfyv6cHFtCCM8ELCXW68Fi1RROlqDQMb6hyALMHbnAE+1DXyUcQJQ3+ZsiM0/v4k+WheyWzI59wT/ZiIEhTn3RGoSzNLi4/FMWln7Q4RRzHMZqVq8CRqI3AJ2/jMNxKLms5WSQMKfJtxKpfnpzF7wg5fKltnUv9B8/W74abH9ncW5RArh7sVNNUmsQGGbZXCwFCsliq/dMEwJal5CPejARd3LhQ1liBqxKVe0kbZPHoA531rUu7QkJFKNAoUhYwbyUf54DJr2G5n6xhd1CP0YXDjHygNoDRYNxtflczvriVxdCimNQMW4Z6r/KACfnMbEYsNS3exfL1VYzj2DELZauyWNij+qz3WoeVPFMwrgDrPIfAh/0pcBsY2hboHzElBH6DVg3KoYz8RC+ozqMEPZDfOfzgKxAerK1+iKEsDRa4T9qGHvAj06LHoMng3Xo84MlSUe4ae1jPr5EhABvovmO1vWFDMUq4KK8ebboFbs1B9qUL+Ii0341EaTyujpk0lY5LpaKawExRrRZp7n1rZSGxL9UlMA9HqyYJuYGa4bL92r/xQcvbTJ37Yyp24DOLRE7UXp3h8Bt+5wCAraHsodvN+PcAIMCWwdGQduZya724LxRFiaclfvxBWFJ/FaIPsef7iyyWxUK/qGixL7uezOT5vzJ5+OMtqDwU3rpSgZIyjRwpPi3eOWv0DDPuCAWx0oOSUR3h6ZT5nQbyilrr5r6fan6n7J5p+IjQk7MhVbsWtHhb6lB1XgfUfwuqN0S6FdYKX576U5+Cbnmp1V6omJEUS56dP/O42CWluQFOofecJk54NZThmkwv8v3IO6mz2hEF85mKIkw279BW3DQl16Hr+fjaBeyhK/QRgT7G/Sz1lQHKzBphBdPuddQ6nrycV6jgjlv9v2dBuaFgedI4xr7maByq5lNYslNXBSENBiDRLQuLVsIidoc6+2dvivf7HkCRLQMepVoD1o2QUnBHK56MIp1jLsFBKIp09jNmfWvixptCgajMhzI8JhOqR1rBcTxXFvuwF0f3/oMtJ6l7xZhhmPhyIecUnF5emSLi0U6xh2Vku3/vVSWuXSa+zhSJbOZxYW26ddEg3MJhZPZYLUFXeG9dgqAneWJSxROYvZhYvjZEUKBQ+nfgZHSMypM6Gr/ooWyqCWI20uo0NbTsyzVMB6bJ3VXiC6Qv9jmAn/pzKSh2kYIvrD+g1RrQmnF9IlBoyxBvIJh4QeOo00e5jaCv1Osx4UoHjR9IMp68TBFSuVhL7v6smFzZ2iZBkWsJ1QAGwq7cUWkH+8aotBDAt/jkRiezPLPxYWYdzJSECIvU12lPIq8EvF8PNGjkjU/tOfPC6QQJ9OmgUCB91WEl6eP4UFX0a4B5yQUFvUi/Dy6mZGoUybeKqMdsCaoM+jtF88eQrZUBARtA5oM+0dFr3kJRTK0vDMJpkngcJcYIal2jM+zXFacatjV/KYnVPlvTICkHjq00b3PJbHDj22AYdRMSnuuCFBuPWvq3iTpOaUPza1znPQrgQQ27M8xosNFSzLZuKw/z0Q0zH/+cdHa9GRkhIGnALjO+0pjS2SaBQOylSiVJ/QhbRlIW++Ldx9WDZN3qg4MwDmbe51xB4FzzHE/fssWcQnfHxWN1IYZ/gnhjiOqEUQYHPrF2dMCAdFIc+TDMqBdrzaMVBMsy5xvRO3W5CeMN7b+HFjuJ9CCSm+DPzMmMcr5NCfuUeKa4p6Kn5wb5l0NwIWp7Kg+YglKbB4KcBWME3eYaWt9jphIvznf0R3CSTNA9tE+VsDEmlOT3p/TCD3IIPEPa7cnzvxeImTQ9kkusEwo4fk7e7qZJhJCt8+piffqtnD4s9Fz08aTvmBSugrD9y3Gh+5s3apRlkY3tOj2HrRzbzNtgk/yZJvkOr9GIK6z9XoyV89xoGzSa+cj2XifVXOuxwPGm2OozRyb7Tv81NXeDp8AUGfOuLNuDFJqDFzmrKWxBOprNtKeZ6D2EVeBFCx26SyjSnW5tgrE1JXjkRR7xkoo6ADoeYBY4cWXwJ+BalELCMg+sAhGVKVoAk2IXY3HSvTqpov95Ef6S8T0FpJi7Oq+wRPguktyc3cGt3XmZgKq1gCn3V7E9N+8xDmdVLVms5rilqb6mzoP1l77Qm5Q8Q51ta+rJWTaXy9txBK68rnx30uQtD0QwZ3wsy0Tk+lPP2VgHDvK8T5kghdQf0doWOe9DgMR8/q45XLacdu6eJ3DvUa2HqHTnw/bkrNuv2A65vEesaIdao07FuYpQc14lzenstGuMFNQPeHWGIEc3uNCR++ieExPXjLsLr4X9PWN/lO4n1+olUu4XDFToIjj+pxjrwq7Od6R+yPEh8y44ADkdy+TEqgeAEBpgqMWMG5r8tEfs/OSno2CUKG4h49lLtBcxtaC+F+oP/bdsC6XndhDwV9rjZNGmt40hfNB/GVmHK9xUpVe9t2cuVRj/9xkF9JactW6Up0BKZOpbzXhvGY8Oo4o+ksllbFVa9b3hGduVuNCeITGCYm33DQ4yk4uJHZaRfvJvmwaTvZnktJSK2XLOtYvING+j6TU0Syfw4ukSFm/JHSUyEHQ0JIafqMHt6ost16LHSoltd37VD0HD4CL9GyppF5W20Hs/XRgR3j6KjAgUdr/laSKtiwv5guR/xtBj0O6+bWBtDB6r30fnLWCjoZEEOBbuHYUbDYx1e7ZWN1kT/BFgeDQCkMPzIp9X1Y3Tagm2/0QLZ14/Dzs+aemZ9Xa6z12/7p1+BQsLzosUq7Ptkw/G6QvUl4o73j324B3kBdWDor1VTQeDlCxWB/ECjVEEIJRAP2N6+YXh1ZZnedGXP68RVlT6BA3+ZY6or6LZRlBAFxJ+Y6Z5bfRWfleQCWX81DCywf5yTr4L80fxXmzrD7iIiz9N0go61avdKAKiVIrKij6a/N38sY+UqPqHVMkkHc+3SQWACV0IiP7ebOH4jrRqS12jSBTgORKvakCwqzmF7/vauOcqRIBiM37X5cs0EWS1rIPhpU7/6hVVZX+gD1KLW4CAxg+2zHtJPxtho6rdh/AzZChy247l1F0X3ViKWAVtmFUHJA+bDsu67HTUqBnSJQKQCQUr9p1pLKQufskoluBPxkxNfuxiPXrxsMzmvQSvSgGf+S/jCExl1ohCTM40/DyxyXQREiTUXPnIUysn8dBRFr+EXHiGIMvMf4RANd4lutJKLHR4PIJzFyHWMv6MCQDAWO3l1oZO49eeJexGGwHBnL/GfziyR59IE0EQYiKO/ft5bJiuGPfXx418bBmWBj9oPHQszn5GwIfQIpHXJfBn7Lobro8vEfvNEkqP3/skcpvNyflJlmFsundLdeUv32ROA5bxGpzi6DMde0bwK7y5Xni2RxoggN1bwXNV10DX+reSVfDpKqdIIWUEmMv7jcUvvv03hCThORyW0s4y0Z0LHCyITTyhszRCKbz5xGJ22fLFww5MMeS8fodXaSz0HavYUdbdhNZt4hmrGSdeF2ItLtPsC0/nDFR0QG/JS0aV+SEBH5dZxnWCcoypKJcij98GbsFYbopXSZJV4NdxG+ih53YFvme//1WF8KaNplyJ8A7pkjkTqzw7217n2Z6BK/1Nypd2704NQXxHg4iYLfnkK2qGEZNmLfgjnpI7Fe7/q9J6yb0+kBgDmO/MBL1XK3CQAlSfelE3qG0yA5Hea9+13fUafvK97U9ayfuWG/9yztOBn7RgBEZnsQLPon1hTRqX7pMtPSaytyaoEHA28CGLyFArDAEtAAw4eTLHFPW2mU6x46VNI9SlYX/326+ucgyLDOPb+KXt0vevJz/+GY8sXY8Ok9mrsKgYCxObGiesRWdoiWnYODD6BGlJq0TBXfZdmZzR786BxnzH3auwj54MVuKlkMED7yHRW+Jg7DBT9rIMKTQ5Sl9mx+/4KsAS0xqCwTJLxW+ug6DmpuvXAxmoICes2CLo+NHabJ4cI/izJRvxB+rChdpSnNEKaBbxLnNP2Z9ndVvysYv7GT015RUaEQ9Oqwc/Sg2GjV8cIHsK5CWiIk+sMHHdfYTBj9WSS6baRtgbepPKcefAYzzP5BCXhgYaiAonU0hvU/7lt9lS2h8+0RreomlMSVu9bNMadMcOT75tEGv4HC0aSXMKAknJwaU7zeHKA5gPqpKHGdCrSooyMiWuaWqkG2r1ViCt8XYDOsi8gs3g7/9a1sX4PNxVw7h+UDHxAs5PqaNCw0cci6SiZ70fveHRxYrpRCqxmkgbNn2+C4IQ/QWZ9v8vyi40Zo73PbHjUTUs0gxqUJsxLBkzIjc+S1Bz5vWkmlXKfUFLFHlxph44SbqqhxznKBVz8l15V1xLPeUASwUmESmQ893dPs42AsS6DZhu4KvP5jX2sa0M5KC48Z1ZzXbbCZq7osdhv0iDX0wgInATg7LKqM2NeYJQ41m7/KxNOpMDqDTt9lW43k0CMeEVAqjaf+vMET0NULWWBrof6UoVFvyqwnfYt3uZho4rLT9nfAjlaH5tNYHd7XheWUzAb7zM1Tadcar2aXljFih78IenEgFFD/u61Biym9D0kd/XDGWUAfrLGytgypBjEn4GMH4gys8xPuz6nSQqlOKBsa7H+5ubRnKAIdehiim1LovtDoDXc7PdIw+tmb2g03JICxEyU0qEknLg0FnQZ7HnKGfahUw9w0df/0Xj0kMA9mGvzOjblKmEneTKDQ6owtwdRFXebVRKoEniIFxZTiikdfsafAWXuzUaMTg41skIy0wT8vbdMk6MLxA0D1Umhbuddvcj2BLpsHt3H+hR7NKXcOcIk7D2e9XEd7D+2gwSrswBqBpmtr+Ndv2froTRyXqAxd0DoLuvi0R7YQ6oMXiubLk7GE9zawrTVlpVUbJHf5RFqmn2HkraB+CvDaFbgzByu5tXLRmY9sKrQ/HI083LiSWy2sjMH7+k3S2+AuLFlfA+bI3FEJii0DmEvFidvMVIOZmW9BcC+7aCOzTEpGsYqFdKSjoUa9MJOAl44zqDAfJaoqyDQba9bzTs70HF6ibv1Ve8M4lMAEsniSTdFu47MePhjkt7BFt85S/9LOFs6MknoNAQYBJT+OxeHE93Do2rOY/UM5WOwCkTBCW9LXEl3YyOU/OpF+d07cdoWRzdkVrFgIVOKdZYYFwGd165FaZMtJc92pSUju2dLNgB7VoLe6+JTlvSxfDLyxjnoRuKhBTEl0YCqAQNCMvKFR+iYuZssF/l51GAkrOQ7Bfkj0H7z8vjHzoWQeFZjuKtmVm0JtSapGCse1TO2eDP3SeOcJ84bTtDj+boEjVKOrVYxNMGeZyQENGTnskTBI25exSI0aBBlJ+tUUqhPFSogKtHQej9GJhGbIv1BcWx6vjB2jDCbypOai7V4+NtC4LlLDaf1vT/v7Z9gZ1JFp8kZtlMfP+mmL1zHlXeY6l3BxZcyE4/Sk/zsx7AfJQbbZm4HZpKwIxjZjOdK35I2nt1wteLiKjnGUcsrjAQVUWAteDSkVZS4R+z1C/gkF6VA2Q1o9fs+nWBQ4H1R1lahxB2WMRlrX6eeTLRiibK3UmZr5TrCf5Oar3ve6Li0qUozUdAj8XQFD6EUDmUUrKkBYSaIVhzUzm9Fw0k49KIpEft6N7bWzNBGk7KqEUOcUxcb/uH8OXcvPjyLCsIVCu/GoodxLld+9C4OTBUMmPS4gqd49CVoDs9Z/IPNhSPmzxFbu5ULFo/NEH9ULEi1XVV0Rmb1sD1B1iDY1Mtrsz5Ok/j6Gun6ygd84G7Kk5HukIrOlx2xF2MMPb5HUe8NmgcwcEHXGmCNv5KD/I+z4riXDtDOb09HEKZ32kqI4Tde4VQIWVwxGsbCz8yi5ejnO7lsz9PR2nroIWe9K2r41yl/oV1wYrD0zDvHqToVqVos/W+3oemSk1yGZKqsqEYlxWt2qcRu/EA8zT6/shKHwWRcJHhGL26ghRlPbgO9DtYdqWR2p/mucCC1tbDc6KlRQfXOqfj7AfgjShpdJsayDxUGpgeliP701UKLilBoB8HyZx40IdA4QpTQcqgh9TaSu/sVxOpdtmvgK1JiqoYYG5BJRdAhfCkeiGi6B++vk3duTXZj87Jz+dIlXC94pKv6wot/Ybi6oZAcXFdwirqrXrBUAowH7dNsono85t6KkdSbICh5BAEp45lCcKArr+noP8n3Njl6Gfp7yKNS+A4WiF3HiASW9xu1oW3nPNNh2AbAZt3ZvtL5VCcJYyTAPF9DTLFhneHkiMDWA/77zqvU8tc8WCUiXR6Ioiq/GZ+STsMsH8Ydc0SWwZ5lOVjx3mqXpDBFMyygOR4+XYNaWgQcf8ocmnCeqxUWQWzvRf1aa1sK8hMcAP2H025uXZIWqg8QQiMFoT2Jmc8FV+Jna0LwyKnNljCgUZPAgK03JHlivgyAjjnTtGWanWcu5zWDWmzB7kaQJXJYSUiXnFSI2eQh1Id0zpVWZyhHVVoc8bbPM04xnnMnfJ9RodGLsqFj8Kxk0zSBrZO4V44oKss521tF72j6le0cBtogoMzXXkkc0SLKIIZjDCJlYSF9yY7SUHYBgG7+/L+WBTMVHXd+SIVx4eaSPa4AY3C27pHKVt+YCZTOtvOT/vPb8RyI6rDP2A1CHB5LfFlMa0LkaoWAJmxmyFYdpWwy6K9QH5BHhA0ahFDqmjlAwmibAZGhDg9xH9Nyd6kjW2kXoBbddl1MSyOdGAA4Z8jtbQYf8CUW0A5t43/0GeHYElmnViJ9pyhIijvqPH2DZ9+cMHKF7SJkYUJzXhj5B+/fwTFIGc/UX1u4tl43KrDRm+n3EpAaCfGKUGT6NoZw6rUxY3MVeQXCe4ECxrZANmqIwntSXZhuFws/G7X9Oki4+ua8CusbldkdHpLe1MF17DYgiZlmIOtlRQhuaPilPdSjGM8XMmCL7aM1sMnBfVnUaWq9MuvE7HKDRPVAKTgx//2kkdWv0yLN4O/O5D53PRB9mgJkeP1u0//rq+M4pngV3zX6nySrjevUo0yXAR4TTTIU+Ov5Dpk68ZbqxQTi7Yn4P24xdo/Mukzy28TXQZ031mbOonrGQTbwh4Uk9uLvMt9PfEP727Z16QKU+UQxX0/smY4/c0GCNx19js7wikvxh0wgMPEjENO9U6zIqCSxi2Ap2ZxyXuzWwxyFATui6MapZvFfVoVk34g6sOTmjWtvHrXdoIF/RvB3J1Hrd1nVqEeCMkpUaNlSI94fZYxVgf6v96tjAJ4CKI5iYKX1T9/j2DND/c0/0d+Dtbo15GtvVCVLEHlgHn99PpZZ9zzGgGqrmN/NOirYD8NjBGnzB9TIU/EkQyicpd/PiWMnrdYBYu0wfzZqCYYSFrGra6r4E8UpXoxYUWzfO+K8SR4jjWQTwTSZW5aSUxD9V/iLSq21XmIssmHO6vl2uGaqsa95dCyJvG46SEbBkB437IBAyM7KK9HG8TVUN1+BLkKC+SIAdvYhrrJSD6PqAImldZ9LaTgy3Rf+IFYjtVbIXJsuVl1RaOKETYXSSKaYry4qiXwgxO+yoOXKDLNrZw1dgZUR8k97vAvUopab96XtpQHOsSB+XbK7q9vQ1GAMWPTbWgIjyevHwfCS+bn4A8pG4rx8S3Md25S+h64EEcdrEyEk0u5B/KntJsnnjGNZalmyAZK/VbTew3iPvolAWL55DzCi5x7mMrJJpFVW3GLyXJinBzvpyilAj6o8yUZWTijJiD6zlN0Lmiv3S3VLhtqFakL6Op3hxFP7iEFPxj7XhkxoybnbcKGqCvcrJhTQ2Z4/zygsIIx1tKLnq77V84kgeeCEom9sKLLEDQrHTOf+TSAcecfnnvy2ItH4WojRhoJLC0vc1rqo9abAgH9W5JxGZMUFoIpee+CC4bJmyiN2FXhAj/lfJx18RbOrpfF9Y7seAFBwxBWYP8N8ujdBcCPVaHWMOt+suQyPzHKONexn6/0qNIc02swAa60G0MoO/Y4PokKXQEBHIDIRITeB3Pxs0NXbanBmZcnh/BMcrELD5hYnw2am1f9pCZdvyu9FNADiX08dh5ZHlk76IkHd9bZLzV47xe5olZOIU3ZGBlN31TmiY640QP/z27IlSkMTnqGI+M9bJSE4xVY5qbwHEVKDTm8H7aF4wPA163j1/+WvXcwH6Wi5kZWK4i2a7lz3afEW6LO6rUh+4165xP5mSbLOpgRFrwhS66YXWmBRDh+ng6kacRes2LpdIk0nvnIww6DoeJXdSeNOqc1coVw/f0FR7fLpTbfxyugt4NPyOLzUEaJquO82Oolx9+8t79yTv0u4LM3THyZv6RjI9rJ+nE7IBmFCVU/PN5x+zRMOA2ESS2rM0vJUK8fsA0OR4OBvgoVKOnlvTGnUMw8LaZP+NQgvDM3T/hq7wDSoY4LRdtTvrHmbGtQQDk3SaXJs+s60lF/hndVBcwT5nuphfBb74mJGn4osceFSF1xTLyRagtj6gzgjJM1C0BXcjU2DAs5G84BuxxCDaSIghobsHoewL24NItNP8UIvHoMk441eR1nZsvgtqjhQTvtbdCd/IzlUskH7GUuP5ccd405zKxCJ2TudBS1UfLR6YV2YJZljFynyS1y7GLksDLQ6cc8gJC0rZoxCR6nwqvMGDP7Fu6/UmCnnKCiFVhWkDqoVNziDQfeqo4cPtKFUt7F8XH+FFjfbUHC+ASZD8lLfcAlyaB48w7jdToIgrYPBPM2cZ6oW/XrQu0nRtG0prmBPbtlVWzX8mszypouKZFHF9sIBujs2gfaIzPnZ45jtxSBgyHmpm4+94dxNW/lqk8fk+Xh3ONVHIOJqD37VD/Lq30eg7mkESuFx/xChaTwzXw+F3jY4HpNFl53ScF2jwDkn4idXrjFxPPtJqaq3FqGgw8HrFX14kqyUBGtsu/rzYimiQIXR5RBRXW7w738LQ52rihbIpBuVAr2+xi6B0Ddg+5OJ+C/JXZmxDGpLxITJlRnvxuG1QSw4+ZnYVGRqqBbkSQsKetHZ55e+pv1sYz+HCW92Ep0HuKrscof0O5FN2hIPVY7R3t/D/kuxR370GKE3Lxo5wRFMi1UvYcEPs0CQoqW92lEbzy0GxDZNoghBUX87WKJZ7y02mMM8QEbtVDJCJxdohQ/GuVnMmwM41GCCbDLGfXaHP4pHNM3aEBznIDXIxysiUzE2Yk/6+IUup/rgCxmpoXuhkK8JQ9hfqlMKHItaFtA6d2Dc+bZdV92p/XyMtztxGyyp0a/MhhgcOVv+DXQ+3b9KnLUucLQTro7RWEa6tuRSs3gt4j7+7LygynWlF3GsQJz+uhYZbPujmpNKcYRRK1XuwCVYWx1BVCSi/6N9rSfTagrXjyOcxKzOCWtK5fEFfydbrqcqQu1jKCfwYc+IdMYEfl71DblWbe+HZo5CyWT410B6xl0/SOfKG5HNy3I6zp+qw4bEm6XL8OdjVBo77nS3/9sd+ri+mRC9EUQE3rj5mAWdHll79kjhFaXCA3y2qCAaR/dk/GRAsauYS4z+JW3+hWj1FMdg4n1VvGdSqKMAS2tOSQNBQCwhzpTdGondLqVy9dMddcqmmTVlXlk+7xQWHrulOJCwk6/3ulptnwz8cpheQkmTfnFIAMnIl7YYTXax772Yk0f2AFHuEhf2DatLJD+dC6e1yIQfqaAkYdv3YVVQUgZBboP7MJZop/6pYeRneFwRyeK7KnOoD7aW71K5rTK2BDPDSIbYZKXhi8GNcIZzYR+NkMiN62dXm/XPV6Yk7R2yuQWndnfgmep/B+NSMSTvB9uJWEfLpwcNchtO6UZQm41ozo2e2PIL6Y3GV6IXMrmo/ycDGU3ItO7rA1jlMgPsodfNcOnKhJeHeVpd1agngAqH0kKhmkrvOFR/aYbxdtZNDOn/OkiSu7kP5oNS+9YJLI4MVGbYiYejfuBIFw3q6dsr8r4bw3Zul9aIIMmq7ieU5WbMyuzM/f9l/29N/Z0bIElBvR7jn3DiAEGIeGodcQvczU8UD31WgnrMRS8IVj/fZquZ+2/NWEz0JuM1RLGLKlqu1EPWDTv7WBwQyGQwOgeaOUzsezIHXiY5pXlfH3mlSmdAHFwWaobNg7sZfoBcuxEgL6qWcHIlm2eytyEGM2ynSusJzPwG89XIK8jsTb/JvpVuB7H0/8kEqGm1VLifKo1BmVi3WRqSE0RBOhDaSytCCXqnpXZmbJCY1dj0sGQcwtm4IGgrgFv4NFjdaDVtulY0jHKIi5BvD3qkrIY3SnXIm2u//IDsQ9JaTwizMfh49YSLkgswsE0nxb6twFyx0GCbqCTIXu4rIXAiKM7AipcWpRmsKkpBHrNquqll0E/50rA5P4NMpHOwZA2apgF8h486h4AR2CVoPMze7srika2XzvDOOlEUMkLhAHqqlRNlzKmfNFfVhNeM8cKg36OKugZhwvWtHuLSlzozHm7z8N7B+MTCTcYrII14ZSPcj4oxRkPxWY5miH/DndVv03CPURa4YaQrNKUCJMgXZ/qqRsgAJooQTkjxmgrXJrRTfO8GayDbpV5YPIpFSfzJgfCFYVMzQEiNUdlJRGDKw2MF6osRAnX5P8DSqK8Auhk+Jwoky1DqwISST59kZp5BOX2V8nrh3cGe9wGk1YYao4RFCxfLPfeG49++jCoqErPDNjAjMcr0PJGiXyS61wu0OXxG7H8rxJTZ/ygbneT4Hg6ZizjBeq+EQMWRoMgAQ3xuwllt7JEKwQAtjv/hQX6gYW9S1ilvF/77UKL+P/MTGmi63wYzzv47d3PQ+ocOGx5FV1Yq23kojFIVyJZpuWfanF1QKGXe9UCYOEt5w3SxGSkKKx3y5gFfeROh5aHnRRfzwg9iSPa5Zm2bsMweyLZP3Q3B1U0n3Iv2icp2HcEb8fjKsP/L/UKDdHSykZoEa+wWm0xbuN+RC7ltaC9WvUR+V16t9qcr2J+kwVIHp1C1vZUxrwup24K25oylRRcpazSREhWWCI4H0VmDTBJXquV7hDajW9TYYpEVE8pwKnoYHHiOtADNxk61ouZ+USCEIIC40CPi/802qt19T/CASm8r5s+yJZ2HY1ci2uD2Ox9f+3fTY35HjfOB+iSHg+OXAIJ7gtSxdeWxsWUyd48cGvLg2LRvNhbQvyGfudQbNOQjRAa2H8/gbgOSI/wkfv+MMy7W6h59d3cXRr1GHMl6/sTZeQ4jm0wl/3QpE53/0ePeZdsQEQYFAuGQFDE1LizzXuERbgQIsSJ92mxoXguXcE2EkpGCl6UdAroOjOoga9nLJHg1s7w1ro8wYAUjc/iSDBM0kfLT2vwdpIOhmvgsQ411VzSMbpjd386b7bXzG/5+0F5y0lwS1zTILyewqk/4/zoIcz6qsV0sppRK/q4kGqh7wtzKOXz4RSSB8EYXiwUFWu8UCbnpoqk9wS/UZX987hhhF5PsresD2cQ3mjPPM+xeYh7DxEezTpaDXAXbMcD44EBwE9QjWdn0JWOljEGpBJwTP/uvbbxLGq9p8J1UUmduH4E7Pqtn6T92fiQTwXwcAVdY5/vh7lT/jdOKyxjWaggqnkb/U7bnXzmxonJ1w2wIofZYPXamtu8kRS+QJC+p5Jb6yQUa+40ym71hzQAawvCmxVDXM1opkqG8qEJ2fmf6FA1K897yQobqrfKqAzhuaNE/zrZXsxST2lmRXpf5Fz4lt90Bobf1Hokz+G1ePZfWaqvsGc9rYTSjB3odwG8agkl9iVtngebXvm93oNpu2fOzwtSsregWKjtgs/1n+ZlxeM4xSvyUqIgbfiqTKB1B8gLKGyRs3I54kk9gTUdoP4UHynuWpNzxmridZSYQyO8kNl1ew3HKrVX1Sk/5VRR8XYRy3Q+HuuvgOlyidBlFRLObOV8Ybt/DXr5Ot07xyACcK328APkXn+yGNxL0T3dj2lz/ZnOqMco3ZRzb3Jc96TcdtV7epn61gYjJsWggChWk/vMBtqlG/U8tRNcTyKMkKOru6FqrF4ttWTh2Y+Y+SKky6mAeQNMTocGliwuyvVFQUk3ITnnz0p6GEDPiGgoF9nc4HhSgDTHoDnaeTPzWbXcGULFvt1laORWRXMmnysJscGWLSIBFfAoRRIdTbgB1WA2w9WvzmtAmLK2ZmCByNXWu9M1PLkxHICNNO6IGtS/t/a9y4r+b9b3bWyHBB2POm/H9mjCMictDR5u+/0U9bbKVwooKDqkZqo0qhYS1HhdOZNXY0gHJFvvBq1E3kA8ojSDQj3Z+LU4X5rf5JgppwAuiAmyLbwyVerKiensf+JIm6Ifi1vYa8UyFz2NED/88YTLdsMO2rKLvWeBj460NTTjU7u7vtWQxYavr6+hLbEJJsgeDWgsslxeepnJabvl7e8qmKo3Geo723W63wIdVR5vXgsCrS13dGM1aDb7eedWXE/fp5rljF4KVXSDenFYQKLzG8rRMD2JWoMRMgg7UVpGk8Xtc5MZsGFIogJ0DJ0dy7r0MQaMN5j3hjCi0dji3n8lND0BQSaqSYYE4B1y80zjGp9Y+RdKqxajc5aa6YGOv1wRvfPhGG6Zap4BpvXhbu7wwrOz5KZtR/ExU97M0qMf9OibXfBMHFlLY7e/auLFU/LbZOuNgpVYgAkvoJw4vjgpzy8nHqCMFqWsKVF5RK/LRl3tc2vxyCEPT4BnVwLlaUjlZbF2n5pfyRuUPPGjDF6UJTDCt4GQETE0X4VPKxawmZWI0a5lb0FxAWyMXzKYO9KPQK3fe5nGOQcdHgUh//L0itDI5rvEQMDX9OzFfabWo7jX/Uut9cU/oJmsN1hRzDlGsFhqbTmqjFav/OMaOmadEeqCukHy7h6JD6yB7aUwPL1a0cqaOc4IkGNQrYgs0vxFsks6ivEQacYXStbqC+YDkt38VKSsxwKisYbfhOr6evgPVdOXbeUQoEZ5FtExrKYJ2k5lmUdVOkuanxM3AsAQLrCCzVLIQO5uCGpAq/Zs7Z1czFWyHY5HsnPVyZA7s0KImKJFG5OV5zTg03DuxsusTDdLiakEl4kG010+SQQLJWEEHhBo204zqURHH/g6DJ5qGiN2a3/hI0VDA6fqpefOv5WMdr4OBTLPZ0/yzRDrbxPlKkqp0oKOYIBWfWvZ9lcmsaONczpvYHeCj/UodBG+zSP/PjGrKiBMIyGuJj+zXfBmLqsBthcezG4h3Rs/eIhdcuckXf9IC25lE62C8IKY5RqAc4n9cEvzGl4Cn/E9JChalN0HIwuZt2YcLMWTBLF57jWvi9nLTiihsbjRAwczUntcDompVvhO9D77oV4k67rel5c4zqfa3VSbF5y6gdQAGXyRCyVeQR8cw3ogz/dh5/K+/tbJLD+nYVm0VlKQI1NDKhFpJyhj5wJqkT2smaBne4XzPzPHSo7CPKh0VwP/7FU/YXldJpWFD7zffXA2zacfIY53nW6HID6p5xLyuh+LJbLRXGu2KxMj0582khF7DUMAcPFLph3I98QHHkGS0X2v9AC0RhyEg1ZECbfmx8VZxDJ+R/4//Sy0Cwtjstqj2ChHZzTTdkM+pzFwK0QIYsZfpLXSPetD6bKKkAAh0WzCJ4aalvZFbOBtjJdQdeTlAT8iiNtHV+XWWaJkKsJ2ejwMgZHTNaqjlnWgTquSMHETfK1Nq0BjQqpolBwwl6O1jG1/2IVrH1WDseHG0oeGfbEvGtI+5QoJ2LsDYjxF17KDsHB/rMRVo+Yy8TaW9nKZj9oVt62qLCQ/woxHNZS6Zeo8UfA/bd88ZHhraWEmI0NYTPr8+JS6l4wY6Ma39lQsMhoavJSbnRDd4JCsm2ig5oQa0nL8S7QTpNvkrHAOSqEw64g99PWRwJvXxnx3ATHHyGqbizIauj31kLqX0sO3DMrDliWEL69J6QiYKbNK3Oita3gFFC5o3OFasfber+i9B/E6nEH5hSWAHwLWzUkQy7OojtiZMFGcIgy5sa0L5ZIag82dRShQuw+EuvNKsfudKYW+u0d0dq1DOy+tetZlkJL7Wg5D829NUtIs+uhbEN4SqHx+gtDNQZM0pxdG6zGStlI5TmxIaY4RIMrAJbcEm5vb0VyxK/bidP0unm8hDT5tUlWX79dJUjKpSNgAWJp2jx+7UF5HOtVNIvGH9plsSt+76YKcEWsjwY/+AZ7ylBXptpg/CXyBb12HoyZa8BobsZnJcqb6TRCI5Hd5a0MsloqbwYbfnmCXEj1HI1DkAOpvVFACTktD0SijqgyypgaWoXdvbCtbDhXwleCw26Zsmkhnzw2eKrcI1P5a94Rx/ElUx/nFNAVzLD+rYIX3s7G0lhFZZMSYDp5VhfoospZkcM+RFReBwOSGQketUAyIK25UCcvC+Ii7SD8QRY9Q1UtuQq8eT6V1W3vKwtRMCqWbszwIQUC65PcGygUj+S5cYEn6ecbqzFzrYzJhdT63n3RbmxWvVrOCxIa5C4ZQGNXZUATzEge0fJMH0raK42WV5s9VDlUCiRvmRzYQXt+aLC5vAk0Hip4Mqr2cuPjX96eZbZJE/XUdCXFglIidCx0TAM4rNCbi5jpO94S0jPlQjj7RxXIQQFAK4+l9EEXouMI8i44KjvFmNQ4ZkDEGbxChT8Oelf7iehxhleojGqlb49G3QUKD2EBFOuKYyTHUzCHpdXrIN8w5MaNvWwNl6kbJC4EOdNXC2sldxSwcdHMfoDEoOJrHEB15UrG662Ik2xB1qwCWsWrW+9lNlNvxWZO5h26EIW6ALTlgoPNvmcKNOdcooxBZqfW+Dxp2yRmwADjz0jx0v5QrTrZNqysypTr4hWL4077lLXWYYfSgFzG79F/e03YkYHH57GH4DdYspE+nC9gGJu5xray0fevZVhftLEVGnYmuaISgOxNG/85UEnpsyeH3zzQS5nyhly0pzBACLazsuWMEE6EOxsbmPm8x4FQLbL6h/QiDbBnizvUqL13j87XkqWNj7KbZfKeYXRVmlGOCBYZO2LK+4Z6mznG3zYhPjHnEX9/lo85KUCnkmXLodG/rPA3iu8JcQ0u9VCkqKQ6h91f+UN0g+WdEgt6RO7EWs+Q0Wzuq27SD1oRo4AQovmS9IyloFF8yxe3h7M/gbKcnuaYA8jlUEXdeT0rRgynuXgcSOuHeBkbS9JqzqyGQZ9493h6q6IpqOOen+lFxkNnQhV/dsFsHxAN6PRHrtl1wmATseNoTO53DAKbWnzGZHSsWbRgOCQ9Jt8rpGC8g6dv2q1kHnAejh21WZs2d6/Xih03JmrXYnzNraTEvGx8oWTDe2oSFT1yOX7C2xzDF5d+SQeVs/nLYAxCkkxC3ISK8oBpBf44AGAcLiI+bKN1S4r+FjRdkhOX0khddWA88zezgL4AvsCMufefMyfbjE5i4kCJLuMejlNG8acNIxWk1+B7ZCOAkkA2kPf/WPkkztaTcQz1wd4bSI/6XzfGllF9oJdg2cuojXmiOacxlqBRqH8MNFlHTTLSsJqo8kVmY2PvJhMcg0fl9e1qpErHp2+8nrlzqX3fDJ8ms7+bXscIZ57JsIJ3nDYXfkKhn5p88V2fYOJSwRUv+GWq+/A4TonZJUwRd/y5z3OW09mmvR5v1lotljc63PhMjxgTZh2kQi1wL10fe/wXkTxFNCxjVjgBWJBaEFCmANkyXG573f+g6F/b17bOLgWT/v8WouA5jE6scNzMV/uKrkoY0PXRMZdTQ54YvcY8bKCFUUjFW388En595GiBjvyY7K71MAc2dbFu6z4R7osRCukb/G34zNFoWY/HMigpYTx5G3WAbKj8JcZLFVsxEnQ1tN6eSv4h1StAyRo7vZmZ1mporqogEJ/hFA23f+7pRvtoucc4H5itKaQr+9w0QrjP1fVZ8oteovTpxZn+1fmkC3kpUuBG3jPF/x3XXRdTe+stfrRh4gRvBYgtEU5+7icLLxDHA4Nc2KQwFtqU0mfCXflqOjvofDNi+LLB+RQ+Hs+SzeZlQwlKoYG/x+LowXbjDiJYPN26IYwfia/xoyxhoaJiGUnvaQ4QVFKr9sxoATUI7IR7ZqKvjAVIjdu+dRo3vZDFl1RBGqhpbIeEiEXPrVoEpAY93UtFFEqMkd00xUQdT7yGP8q9o88ZkCuEA7SWR3DAmr28e3eyR9v+3j0YKa7o0f4ME0DL54n5STJZO8+Gm+JqtMsW7dEwICHma4/3x4fVpC6pzMHt+od+DFfVCERG3PVqkOsCrVB8C/luTKuCPeK/7dWad1L7HGAwxhrO4mQBmUuoKFjI2uOW43dyU69LJMEpclIeCpt+UW5+g06G4SL8bN2VjVnQdP8ZEw4iFooSFdBZ17CQCdY3sevSp5nQmqovoM9RZMj47JPsemY4jzNpPM1Z6SHC/UcKI9tCfXYhQhSbkxs5CU/hhqgOE9CpTkOw0C/RaNG4PLS7maodt9KEocL71GE7bpvWaSX0tzuKwqYuwg1OMVYvrBP/VYfzFTpJPZ8CArUp7ix02kCLbetaivbJn8RmsqErnnZm297gZiEGf/cswGYq1d4itMhaGVALPG0GKOETDadA8T4HEcSs1xbLELi7yJI2gfD/6aBY5iX7WUaFBE3ndXyiYth9q+Otq9lugWr9aNMhXrs+1SA900Z5eN/ky4nsnttAHeIcMxAuPLoUlhBMi0V+8zUKi2iBOGeobz+Bq+PBXAd6sMA7lzTYGUNp3HQJKUX1jbMzwpTPHOo24U05VuIZwlcb6xHtAzJiDRvMAZT/yd8EP+AJzqg+opRjLM7QNE0sjx3Ninuy/zyOxKRmxsLyaHufRhVthjKCh92kmKoXYI1ZWIbPTNp0denwb3ykGt1KMW1BQtF20KENmb+epz6NsNj2pgDw9pff+oFa7VN9RUTQ2USwZlE4ChpKKBLgBuvQff4WuGJpBmk70Q01HYwD1mVGhK4BcjxJ8fwHhoUdlXwYmXIaMCMVuLs8BhZFcI+1EMqxwy1oFjggJLIghJnqwwd7nPA02c1EWBacRICL5HR9hh9og6sr6+opQple5o7IuZToUJFuYWimRJiP6Z8qq4/3EACzwe+ZquNSDhElp2Ted7BfVM1tGXuxF/htW9lZvNBgVNd/1wAKP9alQKKLhWnpqKFyLjM04MhTyFIQWhGw26SEtM4c8cWa70mDk7fzmx9xz0LRR1Lf8ysO/wY3jvesPxJl1yIU34DlE4dE5A6TKnGV0qdEyrTdWbpy9t5gz7M1Vd8u+KRdD/MPZUyy5q9vIMzovmQux/ELZts+2A9VmO60IC0RtHvdHA6004TFOq28ZDonc8gGoDHNvCk8IA3ubmTSc5Bsb/MUqcyAHg1j+ydAaD2VGx43YepDNgAdF8XuvyU38u1tnBDAS2w48BDvN2C9i0fvJal3vCZxMNn3mZC4FB1hjV5Qqd0PsZSV1bmwcrJKldsmNcQV/boxWV4Gg1kcSIkg58YsAonHlfkdgKak92wqD/FmMXE1ex5ReTROh3IyJdM3jxkDpsrZGlC+XphWZ0p3dwu7kr46uuXESLOMGzFtjzqVzOH5R4jN91KM7EnikZsUShrrBqQBEMzOiNiMXpaEjTaaNlRwfwVl8Yna1apMmumtoleRx8v+NCwtvs1gQqrpkHgcR+Vb/Xm6HTdUU8RD0rXN/iU3aZB8JiTizpwegTleKjwVB4j3hPVPLeahm3kPFKHw4PiAkvxgG41KgRPL8DTEoOfg6UX+zNo6DlCFx4A5ot8c/UaLipfKNq/MgIwFmGl9GswHnxMRYpNc9sQkNhE35PPRz3IkaT56JlVzVqzY902Wi6gDLFievK+e6J8UBsypOy7rb13W6u2bUQkUs1CJqix/Cex+pz03Szf529h8/OH3b40egEjuwF1reKAqKuAREcQisEPhXZxpLZpPSr6RMwDKkfmGCBVy2isPwQZj25il4SOPHPYYhIhBF/8WnR+S3vxP8YX2gGcp3TzC4Z4NO+pBCHHNbQDGIXW/Y3hfioXOSfynsIEujqh69mz6ILxOo8EkYdF/VklWDgxIujfIV3Fk66ZjxIx1ADjJdkqo6hBS9L1d6A3lElEgU0eysFoy+fgy0dLBbEER8ufiKx0kK51Nia7GQfPHuuBHSqXj3GnnHODGgNf60LMnb3TZOPiyNNlCdxDw82qiL7Epa3NjGp/Yeb0gSGuIjKg48sraaBL3xatgNjupBo8tlqnJ1VcFih6dkRK/svvPhB3MmJ4EX1aAoNQ0Cd3HxPeBTxXAhptOyX/3QK1478HMF6ZjqOrP/Rj5Yhs7iu349+MCqJPfSTls/QT9taHDh3Yy09D2CGxfoDATihDFoOztYpaPZb7Kux8TBfNHcSmgH87FmirCn6fBRmud2JLXF51RoO80a9mgG7+0OpS7MtzHIupGP+n/l4TfK2SiJREyMesbt1pIjjzZh2upWCEx2y8qCtLSNqxGUU+Ys7+ALnYvhBVgBspfLdK2MgO3NJBMfbE9rOkscB/XfDTzvpWhthCs74IW3M38FBuKWGrwWZju3FijH+M0SCJCOTRBPf6bTHujwks/jSLvLRtQPaG7Vhkb9d2VgqemzJGrHhOED8T3eA2YOtvcBcFZzLDcbEZYJZ9iDGuN6Z3VxV2c8Fm6YAegHr7HYqo3L+UKfMwyuWYLiXXA3gYAEAoOaIe9JdhX1jNwYRKB9jUeY0LhaTxQkzp11ZuxxZUyzdj1UHmTrZ53s7v5yqz/YKoPA/lpsmvXLy8z6DKXAMHEvCKM9hFedA42lmktPZlTMpkQV3VuM3+BDoh4r0AmqG4Q5GEyPWKputEg/5qY+gko/3TZa9cGYNS6cuVXg1m7AiaAK5kjFYQQ46AwVz9PM0Ldqnbd7msFR+i6aea/+FzI+e+5Nh4YVyV1jMOhJgQUyqfTgw1i3dYPkLcFmwtJM6NBtElACCKIKmYD+vvIstRvmdJljvptiis1iz/nMNOdmqcHH+WXMJunKtF6ND5eZch5Pac0XQRP01ARa6xvmmJulLZyjLqJX4Z3XJBh9mqE9l/lEE6g3e/5Gej78tTKca1RQHwIJaq6rw2N2FtCdgFUy5ARLHgmom2kNOh94COeZ7oJqJx65RuREkq6xwX3uZWinj5ukOz+N+zHW6W8eHx6Vr+ZD3trmznOGU8EwpJcfbqZ0h0owsijuoS0UTxoINs01d5WzrjrRDI8wc/LL46Y8VQXoRui+pGs+4ArTLxog0W6M8ZJIt0CcTHU8W0GnDYTmG4dEWb+LQSJKJaAsfOrycMU4vh4Tf8RBke973Q7LUSRFub0r52dmXZkBdSUXjxonID7j/yeVVNyxh3hfsaVtieT3UXUZZM//4jKhd7h2Mw14TkJFrq1VgBel5wjDkk9pBIX+osJSHwryOOZhEFk3PdufRQAnW8646CTszpJUxAcXrXw/U3Ui2rYaMARMh5o7SbD7gSMbg7EoqMuW3HoHWj4OO4p0yfMATzJPpmxHuh968RZK5uQKtl6nbVf5mrRZ2u6Sa1BQJDQ64/Ms2az7a1LeimGRC/JaAQEdtPNIRc77AKYuknZL7jTd6RkCcNyIdi7Z3qjCXQaIs6Sk03LW3Q6mgS5+XaolU06c65V/8qNO+kCgDDCn8UkU5ePJcZ8dkGXonUNcb5jwccvmx6mDg7oy/yacmThYUCtg9iiMLRcPKRlqx9wPhi+HGZrQoNND2owkltEmRiGco9cp/9nDKsU3sTm0buUMIpc8Sbljwpq7Kqe/oGNlgruE1zQZJy3NDKe40ah3rIfmt3RV8mF6FsoxGuAQ5l/elt7NjfR5vEdjXIADLcVCMyJ2BajIK3NnPulcPjTYB2rG5Y0cVmL/SMsQ7AuCiOv28+Fu30VSGWb69vHRKqAPiUgKf3V8AVSDFF/Npbkc65TlyEUbSQRL0XIpzNGc75N3xbTujaQWykk2VAwp/oLl52zlmFWsxnIMHtuEbjuG9YIArnH9cqbHtKCw+DANAmWIy2gLwXSgH7se9i/zEUglVmWpkQcJI2u66YdPQp3uVi2CTTfw+j//QF79c+oQ5i5ui7I2/f7bzcisEL5CdiwuqRw6/73kRXpAvmDeOLG70B6xkwpMqKSkok4MFXHaBa205UpcCe4ObJyOh4/qhWNroiUEK9f17s72FQJ39jgS+YUWa6N7dNr8ZRerDK4RgUQEcWtt5koGWtEcKIyo5AY24pJguYPcMzlH++rhhC5demLDa7zuBF04UTVFY30MXzV7AIqCDjYluURR3ox0SXzfmjwsBJE2S8v0metHXSTI6U1wn6zOLXIQF64gUD/lcd2LOIVjCkHYcELWnBOHOctF0yQtuAsDCSha/UTonIzwsFwH1muM/FiyAQFbpAxCjrBI+hMc38SMIOmDz7puNAt10vs7l0keYYRWd9wcpXiiqggF7LxnDsldN9PZG3lm0wfSjPSNU/8KwXYpS+5PBFMKageZ1DelXKoeSvjcMBxBA79DSYiNJ/rAThA7pOhEJh1zf1DNkZpDIy4QNXejuWcHed0li3FRj9ari3D7aHEjZfZPlGidkfZVVybhFZlt/MJr0xzW/u0hqML9O1sHiSTfcBre4zRNNV/VDcbtQhg7hXI67qLMRSNkx2HENMibW+mpWy8YUE37Y5L31Ib224pOXTUnDrLE84PDJqRsTwwyXuwm4u553rReNqPDdDUTEbfvVBvvlTRDX9kVtiqeyhnqQXjAwJyxu+IQNEOL2/IR3EG090tAXTx9xabL1KfqR8IVofV8fQHjxq3FToOrDoOZdcbI5Uwp0ccwr/8frFi+RQ59O7aHl8KV3wByxBDpa8OW9612o5GBWH88PkkJ0px5qyjDU9SGOFzbdK5ObacQIj3hR3hqYlXOI0eIJonuSICRTf/zt4VCQmyKeaNZwiVc2jQVXL4Vt58sw1aBg9/6or7X4nM5tHNyBAfQ9BI96DcXPYDYAQv13V6u8mZ1h0ZDN0wogSvsBEgoFSSAEsdwZ7WoA2OzvfcUPIfntaZXWeIlXRm/Ic9agG22rmX57FwXdQML1ooF7Rw1M4vIHaAXyHXeV66xgOabYC4JjOswnp4bgTalg8LJZhgJmletMfU+kUcxrBVXnGNZC9FlKLLIc7D+Hc2ZInFb+6Kdr31k8HMo1VpzRI2OO2SkNLeEkdowdQhj2YT/9FlJER9es0weFvY7y8bSP3i6FofiRVqA3Y2lsdxbcjXISL62jTB2UWvlA9FthR3lzl9S9FhrpAl4q3SKJKG/Y3zxM/iXWgTNlAsZHAih+BC3ajyXYCiLmvRDEy8gAmHAEvEAP/gB6il2IaJ773lAyo/UqsklMc6Bq35SYhidCIeN0oplkTl4SwBQWCVsTi/T5IoVLBX1LMdPRzxQLkzGTXNYgCUlh7OsN4x/SrGprpGH+kT6K+4RF/gyuiM2Aii7bkYZqg/A1/Wo5oGU9cSABCH3lKUlUBRSx+nKH6XljOo2AQW4CLKsMciPazquFzgcQlDRg37UezqAGLNSajKyU5ldnJdyiYlMltdpqhltkkoSATPm6CRtlkOr11KYp9zilaa7Dhc6A/QkwHaC8Zaa3D/cChH6QGTg18ITppA/JtwZzHg0KvaImmG8aBmkPRSrYZ4BBrJMRL2ajMDfabUGqJqDIJ67cpNuO/Mdq4i9DaMxFOzGcX+u0up6g4xAxKzvFbjGd7dXNp26PQfClm9UxNdD4huge+UrTcwQbsEoCIARYxVpgsfVZaI4uR9xJjqddj5IQHPFzFOKSPRBY47xnC9XUEAEg7MfnrdFQYNm1+aHkz6gMk4j1uvVN6s4wdwaKbVqF0pmi9FSp0O8PI2HKZCGJSANx2A+uqTthEJcCXY1GRYCtCX6cGgOxvK+KJTfVaKs+3aEDiurFyKGmuZKbX7TJoq4zQU+hWB0tgSC3JIoXf7N4qpg2Dbk5UpbpO3LZ6wdYokUIol9M6zRRSiVItbdFTDuWbLV+gxCtqCeQ3HWvMs5I9x70yudyfBetDBbdRUZ4dX9bnkTekW5w8f3ITNPuRMzhTteg6bp0egk26JtJpXV2DkzFKiAA3IAuEgc6/dixHkZEiuvqTpsWaPDfZUKCucqkbag/aScZP0bzVoXIFi7FZFPzPtMnfEpSyzA7dnxXD3FVcveazShw0ElQmfhkxNX9mjsDnokgB5DcXXGuSgxXPP4kWn0OLB+MuoRAigQQmGH9GznGGREgwWNbMI2evgG5BihVi/Lxay1GPD8/RBud8kjHM4kIVuIPP+i2SfwJYOWW86tF6lUfbjWQd0cOJeoJDATUIE+jojpzm8Wmve6QtDrdecZqrrdbPZ1wQybeEm9VhdctCWW4/P9Vd1FyK3iaMooG7SpUUQzNd+sRjPsFNYekfGCQNUGOJAcS4JbhTtAErVlBOLJglRePjkZST8b7BC6aICplMOLXdmuymxxETqQmEGG+JOZnpC8/g9RRF4O0SQXH9HAqdrGinRau6fqVwsCAZ9evvEM5BfnkhfHnVvtpAasd2LN7RKjx33K0gGoSvtsEqk412IZG6z4tPdopVbrK0LI9l+2OpN1Sgc/5tuhIRjqOYMncARAO6c45F4T69VU7FYd+R5Z1t5DCPrViSydQTjriILjPJlWgBnngDJyby2KQ/B3oWbAGw5/+MY8r89iU2KOkl2sMiJX4f8QoANtBmDqUbERg9hTcBB/J6I2tE7m7yXwvuQQ2vuTYNlyNjy2tQkhR8t3fjWSPbl0upvRNm46B5SP0isJhm1p8EC4ROmtAh7jGxq32t1oZRaZoJTLe9eitOUyo17pkrKdMNTuXVSwB0Bfnpnn4yTbI9IKTuCS2fKEPKeqdyOZR8LfMWPvQOpLbnuQX0bvmMiqV3RHf4cYD/lPMkubj/RtyGaRDM481AcVmmqDDdKaP/bojso0q9i/x2/i4kjWt3JW5QvbI9Ebf3CiPcZueSDtnkfvyYrrUP4Smfhd0f4UwYXEdxTA7AHZ7M9ei+lRcgH8PkAqUzNuyL0VuN46JutHxjnWTJJH/NkI5VJo9VA0kD+SYhAwNkLVTc9isntMiA4o24Qt1GDpXVYGFpvzXOs12tfI/rTIquLLa7W3qJfZxWDvSFPMyXPgBj/2f5/tnBDq5iSp94yKggAguUX/5FrPu29gFdkm9VvdQUYJtq2MhXRBdwhMHwTGXaNsTBwxUJH1KOlVA9ZgGlmK/IjmpLpTE+pFRfPYMVfynMNPrFw7nqLEnKVQN/HTL8+q/Vswm2R9TeuTJqePDspFVNg4dHxZC26t02nD5ZWP33V5irMhe3/Tq+xb3OA8KYzDVBZxUkMKSZCRrBqSYvaQsARkN42sOPVfO5OajQE9d+ln9+UqzBRALTX3znoFgXGlQlYpmbgeJO6daEtfkpBhJy9UAxVGt6V/6dPjlns7qZ9ivhkDmT5lKHEHaIsGeR56dQKZMeJN9xz5McctaMUR9TjfCmaNpQjFvxKtjB9MZUPxNLSZLeWC7g//vmueciNQPlQ7eeJosqPDYFTiHi2mHk/pQGDQvHOfmiU2GHQWUijs//jeglx8n9enQMKSvr4fYTgGsgZCX8d33EUty1JdOL6HEH5gUq6nyh9oiB6BQ5jMo5vCNfKvoGqnJOtU945sRHLBqR7nU+r7tXNq2vnafMR7e/SAjXYtOvp9NL47cjI60izdi9MRAcFgpb/+zdyNUXgHcaeMSB5mDrQiuchBJnebfnhCmb/sYtnjx1yK57cpgW2PV53AjQ7Ep21+IDILYPvm2EhkNmxre01EvXpAqSGS0rDL50j7UP8zFv/8taMNaD+2Ps/lk0nEER8ZEUZC07UmcPrbZ82gX18Kza6alWbnDst86JQGOErx4+4HLtJ1V6BYBCvYfzl2qHtfzsjljIGGOhWYG6cTW25JSWOLAZOM3eXeyYkCvUCNninsCHdmA7muhQQL33ni6tY1TZnMKq2FocyACl6M/BkmSf7U5IGrPG8LAApXf1bXzua/8TmmgIYq9fEchgEQnSMawjjLi7Z8ATQGA6ErCe3Jo+f9P2bmGyhTK9TFzlBhzf/t/43rbrgFVPqTWq0JtxudPCnmTYs4/UVD0xAN6bLkkPt2uANXBEVD4o37lSnsRkvnUAeBc9RjAekqCdJGeb40twMFw/mmXMFsOs6oIiqAm8hQr846n9086FLg6KhcZ8hlCyNHg7XLzho8Rme29TRqd0MZ4ELSUo9j9Q27krQ8mMDVWd3W0pFU43SqyMYXQfBhFB7jfBsGXQuZaktWRIjTzZ8WhRvCAz5tSEfAqSgQVnVCw6w5lNfZqtdWTO/QpZqrUqCxJXWUrP0lPuhBmHLnjM+2x2R4oQ0mVb02XzoG8R7FauGVQM/fOhe2XjXbDJF+9B8VmF/2ADrGGfEOCzQS8MGeaoDdm8QF0bilGc7YGdOuQrAR9/E1XFnQJeARPAkRJx1A6t0MvcoUcbGhUBXkdNeMk7XgBUfMLQfVLml7oCB0kEFK4hWr8ZbRz9x4oEPB1xSdgIjXre3kak2yMKkx44P8fr9RaJ6p04HSazbTXj8ysICfruAdrLz8WLLbeg/DDRNPLBYwsFUD3aiE74en5gtc04P6pCAUEOojGy/apkwY3kGEC2xaAI7XxmZeb9x3j384IJf7w9plxyvFZQ36FgNTyOT6nFpAkinN42+C1OEVyJ9/RlXR7GQzW8eEDJBruztsI6M1NyhxwTGkjG9QJgsiZSsdTJF6lhKqB5W81SxtdXapyd3MC399+f7SaLI0W7vlevHUT1b07DGCfd52WgSMMShsW5TVtvdmte2o4K9QRxuIeh5DtFncOhlPD9IUar3vlQceoTAdWpzpQ/8LayJHT5Bp6en+NxO4bHrL+t2u+U8s05P8ukEHFTJDsYE7JHpmvbKmEAJ92BfXi5C+no3Q/6v3mZKZ62y36d0NXVeNV+dZKS05OaRWcfX3+CifzLjrQM90uPyPf9aGnFrHxGe8GuKJZEyrDtTru538Hm2cLPBGVVQFbnqEwBsMnAckwBY4CDIyWNTX2rlqx2ja99CWQpwKUtxz0zVxhAEJuQYuBk46wdMVDSv00BriMJbZ0BtOzNJpFTLo9o9dH3q9uHRZKjcacOMXWp04pok+nPZIb3nyXYkxqnmy1TlcDNk5CDK9/0BezW6Wdxr9p5m6HUTV7ziqQlo0jhLJATXWNMpRi1Iy2tMIuVNuutdvdQmCRJ213fJEcAy/CWGlWX3qucffUzhLAXwhG4vGJl+XtCYL+EsAYs7IBTZYPtPOkL+5E4IYr9Jdky+vrjwDSfpAJlczh1/AlEmP30jZ4T9lyu3oD2EWF2Au8jEaDx+Ab48zFWjpcGM2MmxP/tYhZ7PYmCR4Whx4jatiXqcYvu31j8xBHMh1ZwZ8xnRDv98+RDSJ/Im58tW279rFlonoPe5vhg9mJa1xBtqrMkMGsbS48j3s3Py5Tpz4ePOFqmaMhKeBpanSo7eGnNHdAKexcwuL+6iXx21ALBMgWK1+VDJnCwu7TcCPoG9+EiDup6iTw9lWj+dfJjp62fbLPaj3Z2EYIjVnVe4aSfOix+nC9uRM5zK6VgZzf4a7NvLV2cuu/Q+FQwi9aTOPKkQ9J4QQEZtQ6AZiFVgvl0WeyK0OkaErnuSnXqGtbVjCHOEEx6emz03a7KqT4evyWdJyC87EX31pMfon732JIKfVsb9viYDIpUwJ3ujEQrvL6EwOE9DBsIEQQXYAfaOybK6hwZhM5YE2+nXjlAm78qwEU9vwk/NUejfLUp0QmthBBGiwgG4zEU61PJw6jELlgx81aubYNqEmvdvPbcr9X6LZ8MiCWW2IfcjAGPhO1E2WQcukm/quF0oD8HMo3wdoxBr8/9+6s5AzXjdS3qrqjDHftLhJn1CSRV7mN6gQQXYAA9vkrUx9J6kWtRuRABLGxaWgEVlgTj4X8d4S7DFubcqSbcVrgMXbPgGItZ38cJuAiADhOSw8XZKl/CAibDycsXrIARw3DhI+oEUJrAzo3j6Dan1dpSzrRpDP251VMsNPu8eVaoVHYWwSHDoZhLi3rdax+2+YRJ6j//FZGtefQxkISCfKC9FQDCPQllNyYE79VlIoe5Xe4yD1vPChTVK5C//XtIKH0gSAddFN/eL0MZtKt2+rq7VqI6bgP2qIHgDON1z4UCHH7AAbCKSx+CsyADuYZo5ZPwsrxuAj/e6Ak4JJ8nCXMVNaNWMXrHCxS15aILewAFHIPt4kJWZsaZL2Fax4NMJ93J/p+IhDw+qLdi6Mkq1qsnNLyJXLMvQeI9iiDGbyFZlZnxOgeuePjX6ncZD7wcS7+PGLwEkjkLJdULb1x/xrznfCKRNNOo0O/yCdu3kFlXGO5SbFnlrYVZPkvFfCY/tho6gYL5viD80uimTXfRinvLclR3iKlL9zZ0Lghd4+boUy4PAIJhC1sd6gQmltls7JTej6VLtFwF8lVawlIv16jagUa2cH6nBXIrGpmtp9C03OKlqxRNIu61kyuB7dMDGrtK+X80vA9VkCitw/xrGw+jd1L4g7H+/S6RU2oKXcaAjGSSeidKdY74GkgN77SPjSH4T7LEGf48Kyt0wEWz88s34yGskF9lE+E557pLuJDwrN4qOumNFsfwwKUJPqQCl/PWsPW1kvpeCt+osZhQo6gF475CGTzKI19+uGnIgCifVhgndLvA1ovQRHqUvZLuzJrmGeFyN/A/4jtjljivWrxyutKiAgO63rCFYL8J2CXm0XDDneo+YEQLkPqdS1uePp5iLyZxYQ8b0NvjxkP3eAQ/EfRT37ao+qpLZhJ8XmirSbHgPtgCLUqR4g1VqiptFed06yS7rHpuOP2CvYI8721j9fHrKvIiRbzuZGmRokEQ3ilMSAuaTXhbaeV8ORtNH9CQN5GL0LdrB2R/k2UiEd0g1k647RhBWPpZus8+VeVynTS888xbzXQixTWQ+aGxlJdeP9cG0+C3B4irMsHwfytit/nWlyfom8i573gYx8DqVPnzmyk1eINjhnzcPTIxaFFVafPF7s9+LhbgCF4JDRFFnDYs+9+FDBlOCgzDkt7WuYkGEA086lK7Ngy3AXTDeKUuAGyqg2rZihTWK4HBjCx6ZhuCDz/skAgIdaAOtr+WfxVjY+QHskwBQCJ0EeaNq/9kZWNOnHHRiMVQdzgIrok+hO1u/akMrWHOXvEwB5pEMRtokUVRaNmOlXtdzvMQYN7D3R64W97f5aE4ARPMlQnXezvzGKd5j/ClqwwhcsGVWucij3W9NKMM1qvKl4jXzfNsNx3BL027KyUjF7Vek1FvnL8TN5DTLmgbvtDbP8peMPTh598Z73CQ4PQlLdVY+VL+A28ErrlUpbDQuvgg5BnO/OiuxSHGP3YGcK6CimUgk4Q2dY73OCigMnW4EWhP7TGCP0X0cdct8BNoLbWS2IaGDz/m0tNQCzIKYxWlZyXozsnTlEm08Kiin6r2rUBk+vcu81R4IP1WX3UVilhyKGaY0Vi6Vft1EdNKeVhKaF5VBsIt6D7aBie6ldIj+KXfPWunbPHo5BgLOIJSMG4FTiofgeeAjYsF17/a//VY5E6HZi5l4/PHH2W1ww5Wcl2Q7lmo3jAYxKNyiAJEvgumVwVDIGjFeF0B4RHmbCCrC38TdmK15jo0L9on7/gIM2BytoWaaGPlWN4IG2jMlTaR9hlJfzYM6VF1oDCoHWQ4xERcAYlX98Ye/FovRDYShSK6lITXdcrR7Rz25NKsL+Gw4h+CQqKjV/MNDCpKWeVKcWMDB0Yit4tOEE0NbrOqLIdmO9kvJ8Mhzq57OQCXIZb2B2kBP7HwB3jwzGuSc5VPXxCKmh8hH2CgMJgcAApHJT3ju/vPEDKEb0kySRpWB9qHbosHCnfqp7smmqnBjrWOYCW27vcdGRcxXvdst2sJF2QBRqsi2DH2X3GgDPaj/MsrynrajJhcGos7JO1yDb6lF1/CBwcJtx0tYHX5DWm7DMSYaO92N+egMZWqzvCQI3fV87PGY2LZ+XMHZOuOqgLP3haLiTQnCiykPZLNKaklMcv6liA1Opm82nV0BE+McOwIIgwMa2bCAklieanC7UkxITyHwIfGK/0chBOLMf4nxqi9SmgGFEq4eL3MCN4FVWGan02gEWWC4hwrFwB1yCPosjmlDzaFXXAPhFn8guwzdEp/c1DIyJY2kmHCW3vQTb/hrYKaZRp7719b9tjEpmIHS3hw4CuVT/DPOnvAWtrKZlEKH8TMcefJmaufY9e+cG1c6ir9D916JyFFYHhv52jokwCnzYhkSRZs4WaO3ZgzB+A5vP/bVsL37gZV53+iwqGs/XfX47so9Yoz2pRLWchR5bISG2nplN/Blzm3zB14WBeBbEaq08jo2jww1S7FP7LBF3KGN4qvAAavl8rT+Q5NtasHce4cQEYHmdOEapi3yYC5smP/Btqz/+TWaCuKmg8HxkuqhrAuqVwq3bTABh8SSmHUooIpC9IGlN0dY+yTwL41/EZEjNeMSGFCUbvz5cu7+CMBKxxg+bbQz1HpI6QPiRunsB/89B3LvkkKa9aQM3T2gW9h40D92pG0IJu42n9ZnR1TrsxZrEQ7lwiohUscuY5J9lAk5aWCshghct2Bf1gDhetzxA3jpHvcnYNLE04OdY+/neCUjfXeXv3nlyVXjbA3YKgntyaOGDX0Lo2SQ4UmoU/ocGGQU1JEw8mjnKV/pe6Jy/m6nORr2WO43obk+Znpzn2FE5qv67T8rSaF7QXDNQXVP2iZunLTpAu2k+daV8KHSegs1TU1QgHC7PAJmS5KMvAftk5QE8YKa205tGT1F+UfualCIfOnJp7mZTJjlA+CLrSpmLErYK+jIER962V7djJwBDOyupkJmZSKSubeE1CuVtFz/Mn7+plnVws8PZa4wngX9N1LFFqcWmDVsVtIPfx5R7nT36R5JTXPx9Y0jYa7Z1tgIfoe9nsm809ILBGgxkTlgTFMKjUEh4XRjCR8U05AzTYTgybaE0qiiHmQ9exGDjcF0EARUqguzyy93EWo7xOvwg/4vh1b7DO3jubivYATuLhF5GQ+QTBDG8I6drXJx+tNdC6zEdh+KxhaDU3GiJ269WNr9z3NjDDpQxcOfRnx7biApMc9MdJpDFU+nzQB+PzF1Z1wm8P93i8InjwJ1+ahiccnH3AsDr8ZpxXWjs1pL/F3EIM0NF1re4isnbTmAyP2Vjswq2AvRKavBDD7N5s2EkuUgZRIcqObHdQKG83QOBrQKB/Bm30kUrbD2DZ/fqQaRGHag8XcPRS2SAOd6EURA01cx56gFOI3HTJBHi/tCQoSb2v26K3E54BoxqtJphwcMhodNg9IO5cwr+StsjVHsqtIjTmqVrm8Qo3X4bS3aqc7YD1fIYGJKBw7FGeEdGrDosUrMEFj8sWItFVUNnLw1FDhdk1+/8kPAjygsUFfVG/JovWMNJUuPoZGcKc3ZTg2XBz0eZNgd7k/2RiB8LmYiEhifmUQT1RuIrxue2KQWF1gn+SRN5G9Tj18Q2RxiC7jrjX+HYhgcNj8c4/VPinsOy2aoqmdpfV6fJz2yDnZb42DCFfHY3DbZi+KJwmG7H/o7rZ3xIVPSC1F2pdw5i9EaMN4dc5+l8s3vPhZKGVwBA/mcHotK5kDgfXCtmKOmcf6t8T09AHmwFkF6h8PK5UC32jcRciXCLQHVH7ROlM5a4pQARp4TPeNeBVpyJ9yWyAqOjQ6yK1JT/3SPX7QTNiq5nllwQFwcwnOT8vWSYdSfGbI32Wqd0KQHvrUxYy+XnjLGZeId8jiOKPtRclK89e5C8waHrhjUyPlwu5fLqP+CUwTdqntEyjxaEaEyKmltbxyzzbHdadKBKOkzv0eKX+CcPvZvMJZX0X6c+FwHzAlW9oV0yH3geHnMPbJfiGPte5xt4NIsV5PAxb6iKu4mm7z77HmY4SlGcRq+C3O+XAzry7P0YviB3FAzk/qSzcOBAHX41FM3VqfiwGPwRDnb6fZKIF0mC50FN0p3qrtArGs577or3xHqKPquuxlrQMIOXNmLhik0KCLNd50XITwwIkWN8wFEvYsfiiq6NTfKivOFhx1jKY1x8ccdBGjMBqPAsN//vMSEpEXrYunbvOSccMNkZsjtKbk9Pg/NQI1efJDy1T/yO+5XtKKAxS7g0CFDrtAhrtvbrirakyYgWxnB6O7kd1FxG2wn4Oi4CxZWqNkXctg90Ky1XnIs6CL4vUcPqUW9eslxiVN5DHoEIRJ0CEHa3wF6shrwV2ctvngiTTJ9uoPxiFLwiJP/aBsKVJzB/zExgS2Z9GTdfaFeNGYkhiKMLOQwc2+89fwsXSpULBQwZyAXkqN4HyHMBrSB8UDjVKr3+3sgAAAw5Vap37gDUl0bgrXFZ+kvQRFQxeJLdhPIavMU5g+kxacFjIVCk8623gpkuFK9i+t4pCLjKRXk7SPWkbmLdqjfgS9KRHfhW/1GwdQbbziVjtwvxnzHeMPSkEwFSCFyiMoKlAQSRfDEF2BCymY40sTnpEPJTXwIB9QTWK1nUNWp6ZU2SF+AAEENhudMznp9RYUqks948YgwLUSJ2o2aL3P9KkIoC4XSdG7pAvIC9Ss5qr3QSEPQhgG5bAAROSI/gWtm/VfKB7DR51uuvXceimXErxn5igSQ5FqSjgLwdaCjU8bTQ3to3G3hSZOQNwOAeLxQk9vtYPvvYhSktRm/jmO78a8RivsAVFDUBE1Uwm6Gt6yldvP8+PQUOnzGAFPIAOKdJT5jlEZUEoIx+/+yaKlc91eyNWkvjXStpYgW5f6vZAG2wuWswwG8f6H98HWrWCBdyRv7WFGwSvnXnVm5p4INxHcwsOro+jhdVtuP5hZ+cPDVvQEugxO5TiGFAlPVSWbWqQSvejACMRlLZBXhascN02hRJI+6qOxm9a58Ku+IpI94YBxx/aN3RwS8YdydkYaU5mojOQ2ohV9W+aw4JJNaMgKeFxbAdiB4tVYALncMkaLXt0HpHnJ6pFCKxc7/cNRCuHjkffOI0OeE0qIHUAjqT5UFEWcr8CzbCMypZ9WyfP3nCB3dacDt6tjplHEdqouOmR2UdzUD66fQSq/v1AygGKHdRJxWdaVFSNr6syN/Qb/0iBC5FWKASzd5SHkY4DC5BVlCVUU4dSd+dECKEwYAGav2Jzl7FpYdWYmCbDMVw8EB6Med2BPM2EGmHjaInClAX8yED8zz+ebBK9u76PwQHGofty7PJ/+l8n1Jr6YPaJxdPU8kt+v7VtlckFZxvhkeQEgfLZI8OJuIZm/3u2NaUff003anxk05PhaLImz9BWAAHvaneoTbOvGCmW6TMVq7vXoQoXApl57TR6qclbAqdWBrn4x5/ghVRisQWjjwY/a4nxKkkO+HnPNUzjWQbNVVOgTHCfwGqUo5IIwSLpCHMxI35LitA3BafKYcyp+bvjc77wkHgFCzBTyHAzXqTUDDpNAyPasJBmFQFLgoed6HlR4TwL3yvZ4vSj6AK4yrFwZ3OYHvU0Uw3Ntx1rM2PiognyFou/dPITOweNWP+ua2Zv88t+ynJki9LT848C/fNyTbKEMhxLE/yESt62TpZT+suVsoIW6mzjj8E1xWxEb6f/6U5jyzM+mgMXmb53u/khPUhRXenSru8sllD6whFAD82Rpe+4tR2SseBTT2cUqTmJzcVcXm8bjPlLl8m0Z/L5pdmXYWQmj4aMEGEApt3scp0l37uW91Zigz5Na/B7slohz6Bp2lRns3ngckLXn3X+KZoj97G680e+jMR8dqOQ9a/fTZJ/vJh5Y7zP4TfKjumF8pXf0A8xg68bNvb0sGtKnCBU0mbyLbnpLhYeIM8jU/w3GLxw0zfdQamZFxe3OZtM/1riJc90G1bHJEKxqMWIbOBT9X2bC4fefjVHlRWmIWZKN07w7hoKuCLMMXmnSnlmQP5LWMZrt/xDyD2WiUbDRN/PlNNBKgTQ+2Fsgr9YN84Uphvs0YKbyt3ZpRF/LOBmby/TjkaBTtkxdV2BiTHaD4UTjYK+tZlYjbxbLMDag1BvH/6E+XlFoeHuX2h3SfFRvXzM2WlnFKQyQPxqTGRQM7RlN5X9j8AiZLTTCJBlvhlr7oNRgu1J+GwMuMot1D8RzUhqznjQPFw9GmkmICRWWJWC1WJbr2doF3xOfJu2bhIc1jrdcVoozaNi7EmG8SUzgi4zjlA/B8d3v3KJ74n8YXfL5NRlyPXDWf05PaMHkcyFMLomBVnKz/CVse6a/Khcz8Ma+UskWXUwB3A4o2E85kz89HF+M5jZUwROcxbXxOj0ffC+v7eehms8fOMbAAQSMPMLxk6FkZd0B0g2yMFncZKpiijLLOyHE0xPhCvzOeJLJjQ7BMDrbG2qU3etULhnlv6oBavqMsWFaPOAY0z3/bnD61C8rIjSUVPGQYiryd04WT+gzHxf8ZY0HxM5vIDjj6uSQyYPpBbsoAJI1r0MWgP7xiDX9XNvl89enssGS6J5X03kHgpXp6fVEkfrUpG/rPuk5CiaP34fk1ls2KEmBVxmVqDmtA0Xq0xyVfB0dcDHTgIi/Su4DdEDUsb4aslQPFuUT46R/6Za3q+LaZIvy3+sbUDo8xhliw8jkEnCjc5OX2XEc7VDqY+gQo/P9dLu6AFDYjPNb7F713G2d+8Gf9XFa7ktoF2CNoLYIEfPTVUTgBo3jG+2CYChsXibikqgqgSKDChAB1UnxGKYUNErmBwgj1RzlyHxBB/abTYSBrlTU2fvrLlgcySLEauQEmiDEEPWEf1rhcJCj7UZkOUghlwFXxPiTWgGLEj27uIIeeg7bBQJayez+LJ2i+u6wkvnIX5Zo7/VVtMimquOUjqcQ5scuM/YlHYRkBVaV6P84iF20X1TtP8CwIuGXiis0gfY0/Q8UVNPYPvQ4BOEyE2KySSOVz1CqDfI5lcLIJrIZEwZqdD4vNBMPxZczQt7vEcDPcUGO9Ck24WMvvwOQHn3sA9rafIIxSIbLGe1mnQog9orSmnHt7fH2zQ1lgJ9i1RWOH/YtFbbhxiBZxQXJWR8suDjaZS/2s54cDj/vLti+SneP5nI/TaV0fDNNy1DpnVscKHunQ2pOThsdmyX1vXhpe7chCVjDS2mqCj8rvlzXZZX7X93h0UXE1F5AF6sjK8kt/6PH+O9vdm4Rne7M3lHqDqoOUu30SJNaAuBAsgVZmi4dA4JrQ6Z68Hgnk4fLLwSCKkyOS/4wVJgBwapTMTBVu4ehex5NcMUtBUAKv1roO72myviTQuyE5SUOHreEiMPJab3qPsPgMRjPNCt9uOlVOxSm/LK7eO+QfXAwwXOnewEMNXzR23A2kFJKpVZX+b/+ozzopU6q4XSCUdctdC6KW8wtt8+fPWaiM2iXLgssEGcEcEvIGN2Wm/Sk1r3Sev2CMIF11k2eMP5R7Lme8SZ04z1ayy3oRfd3HDxOHK4Se6NJtE5q5hID2TmmOfA+i/Twgq2/uciwp3YJyACGICT6LmF0BNVTkTxmhmhIb3PZYPf64XAEet1O9JWgJhyUcsTLx7iHYgk+dD8ZHCoGolS+1SudmWv+1N80EHxKgf1Tigu1cxnQ/7wT/mP+l5JPrvRluu3SYkgHwrrPQwaGcuk4RjrqIFT88AgwCwcEfn7zrXc0iYnf4yPRielAqphdD18C75C92elJd+ihWFunuY9sCSK3RmNNu+KwQQFCoQZit4t7RQKpoXIzE7jt9rnEgO122sPbF9Z2gP218DDtL9b8ivXl/aF1g5u9sPxIiamPmFClWIutC0bVVgZjOYbppoelnM7N5WY45WTxttu/mgWmBJjZp2NTNR2XBX7M3vi6Dcs4BRmQjzEQPuFgYLvA/iSbBq9nOSF3EBy001FUpVfaNlcvAFxX4kKAOfwyM+DLhATr1rP3/fNNS1Tby3LXu9IBwXQHSynWeGVnQCGkXExwrPaMPYq3AMyoJA3T+YP+ehYd6IaAGdTpOdAGB+ZLvn4unUBLvTajzO2fIuallkzc0kEqkm04+y5+dq4unUYGcgrkJFde48WhlhTAVDWSl83+VQz1ficFT0k5Tn+16YIjr1yhHMI4LJIqk3p+uyS3+JR+ZcN5lHAbnvmcn7aaWR/gPBHfUTaQ7ZlS/WJb9Ew/icnmh0B7RqSd6VrOuJyiBuCKY9tUVCiyR97hn/F8hWKiqpE7zkxznAqQ20Fs0h/kdNKoN9DbcgoKe2UahGNzbkloC2yXVCgNrNqUPLBx5fuFy23+M353Gh2tpAEpJpoBiDEHdmcmQvydF66Ap5UQITL1TjbCH4jo15nlMOLL9k/kYyXCQVvMPJF6ZSXtW4MWjne8IsBn6N9BPai59VpzU4Ck/IEtRUo1ARlfbUndGUdxkWJzPJkF0AK11xMFcrnQB7i1D4IuEhHRtD0VzkjN9yhG36xlWMFu0tV3jhJ+4Dkh3LthJ9R24/TA8DnOhfgRZfd8bk6x4JBRd9wirIuv9Yx0sQer77AQDxbBkKROVj7gPx4CQt3fh77UwCs87dOm7zICcmAcgkeh7tz36FU7oSVDhIi6H2csj0WnpfXIb8yhdS/q4TVf7Y/DCI6rp1TDthzdtjzRLS16a/HWW6vgp/JzbthIkPBPCws3usYxsDYjr6y+ZptfgVIwPfuJSk7KZr/jmQ4CTMXOugo6CKCnG4239np2UF70szHGJOrj+cxQ4FnYkYpAO2JM0SO2xwoGFKND+KJ0TzyLKp2yfafU1SHR+w3mdgFnNwwLqYemz73q3rjXp8zDFYKJ8GySyhMo/FTxxRW9L9gmy0IDHSvgXcZ4N8AcTHge1wkZty3XlSXljJXXG61sddsuz5Whpnu198djruZUFFtHpaZAxf4x03pt9Pq8pNY2fU1IC00Q4/TCXhC3za7EgT8yPG6qapsAwxeioDgrDTP29Obz5Mgx9A85ZVsMVWRC4NxvfPowp4lW3mfIhQpcopWMESoPdQ7Pe6kpwxuI3Qhi725R56lZIDUFYCyr4j5txYETrIShqtpb5d9uxOlQ9QUkxFPtfBUdcKu+RMnR0+ZbSmBPen5yLQu/3FYZ2spbA1LRAyBuy6vreYgmI98N2gb8q1FltSxNEeq5vBk6tEqegOQlMpOdE2SEHGQINj1yx4pxZ7NAtrFiwyaIAaT2lLhYSamlD+NgGig8eb3Z8uOOKApKrkAQDwpr7WNb9xMFhHA7zyqOXHPbWu5rqEK5uBj/cgRJ4cRCH1PdAHDJOLBktMCQD21M7B4W51zBQ+NBFY6TrhU/gNDZmb3hegyBUNWoatqGYlVNunTa5nqbFnBOu4PpI1FC5elmHxfoc+o3+DGmj30RrkvknXoejE6jCK9Lt6dmUj8ZkUWbsP/Ek6GhZ6/I5efRCj/2adXf4JS5+bytIU4NBupcl4kAVlirVOiuf+K9Za7xubUUEYrSSYNS5gLMHU8YGLs73kc4h1/HdhNIOFwtFJaXl1cytbpH1DG58Vs8ajq+PhbW+6zv3PEkhba4dkEHOSBgxCawxRD/pP8omb18SIa2c0uiD7C2tX+28PJJY5/tSZRvwijZa2v3BapyEoXMJGEl62dR8ZM/CEacpRmka+b4uNeqT7uCVRN6ws9TRAXIGhltuEmDCBSvhVDw43tiJ+fb5m5XvAkKkwhNY0IYCyrQ/6xJ9vA8WefyldOaNie3dO4UbCa2AsfvFDRt+pliTXMrGpPWVOQUiLPAyvhOKNlg+xFiZA61neheVx/x61DaT5Va8TD4h+k57nS+VqTOP3tZ6ApK1G1hKdLFZB9I6pUyFa5S2Ny2F7tjKPMqQeiqxn2RgfSwwsDcXy2bEOuDkbNU3oG/37eStQpqrjsr6Gx87Kko4e6nRdcp1l9rX4xGc2/8lYDCjc8I2F414cK0ftjFMog3jfZ7q3h1UbHZkAppCQ74zqu1HSuOpC3f/Wl4cnMg3qd7phhfqaiHgnw06nxcGKhXUo3IRt/yItcvpYRp/uRxxZWdIOLtdVAaWMpYyd1s13cnw1APdMxcG1WOF0TfbCfR4jFmtxSK91rCaYsWEoA+Rd07BRvYMXwvA/wdUt9F5WvmrD4vii9pKQKvJXTqRyhGAYiP5l0Z0Pt0aOLWuVcQ/vUE5rTknCAhQuM7+BzJFNFdggv/BTsIZ6MViCSW74Uxamj8VjgvcwS4UNpL6UnVfCFvNwkohUfd0ePfu6vOZR6qKkA7fhIMKVQV8wb2fm8MhItDNe6ERXws7JjA3OxlZ7NbxaEB2kPIdKOYnewD40OMr7Py6GWzVLlPcIc2WHRdgPbKQnb2BYWe8Lsmj7Zey6pjvHZYz1idqnCCRILOylAO7XmE2Ov0lcxV07tQIWdxbwdA+kza2ttvEK1A8SC2DnOqUW119I8VNlbiZm9J2Qimx7dB24ZWVJ8thLJbxXBP2aSbuRL5PrA4xVw3KqHG5WBnPIjC7mqANiNpRMcqkcM2ZQSikOr1A7AE6hOIXmHofNQblGjTa+2TRaQx/4mnXc1erQtr2AHvnGEK3QO6eU7NkQO8idasRDNj9+WcabBdsGOOShwAkRHUp/LRaqdU7Phgo6C95v/KW812xFWms7g2TeVmRTnEILsARPX7hvZjbx7R4Edw4HaLuzNmeJ1YftkbOZaQqFSFEwxdK0y4OO6zyZSca1HAXTJw3jRRBPeuRxgCzPQwijKOvmPu65z27w4vrAnJMBdmNVctcjcvYq68z94LpPbyZ3HhHl5mb2b8y0J49H8hFma09OGkkzatb0W4RCTmQeu38ct5PMEYLZa/zrzepBA3AvXvhRohq24PsVVFQQYwRkfYgBBjBP8L9JuXg06s7a4+bB6o8T4+lG0OhzMmt+RNyBILhnuRvPSP3dZSg4SGU2ACod8qNr9VdJP0QMyGMaDsbqc+wlsYYwTW70gJZ3otRaZFWsW9ETeiGXWrqHmy0/XueHu8kImfwuC6ROosZKELtBsrWKY1/08jhautKpMerAVqjszddNEqUAbCQstkejqnuT8Ma9NKU/318f1Ka5sk1n4u/iSEM3+HNnKjaOYD5HwPJ+6EpScYJS4Gk4vAzBldq33wAKE0mpa24QfEZe7mp90ouHPTniEP9ZBevHKrSyKm0j/ge4QdxCKZp7ueWsmJ4b+PxxO0IgxUKnQIb/NnW3T9Ro5zVwLlhVnh9fgUEry2qfQwkrA8mcMUVypT1Xbt3NjMkUuwSyAP7KeWddSTiWoDhAzBR5UaGwE6BhUfYAXmYST90kELgt2hYLVojoN3jgF9HeBAeq+1C5AOgpEFqywDpZJgcVmUcexIDUYMoi+AE27rmzLF6c191pHquvMm7Q3sfw+yhG6V/0PxOCqSUrR8+SrZRZ0FEu61KPGKStZOwbyqO+SD6kO2cAcJWaW44vbDMssowi98SOLf02H01EdwqttVaeDbvuEShhbFEBELkx1dnJ+d9bw+wSjngAjcqIYvXimZjMKku9V4RmQ1oUQEjVjtqDVHM04rxALtn1zRx46M1t+/lZ3Jw2Ioxgppngfgmts9NbVtzxcCWNJpP2VsgwSTWkJvE7gnZ9jA1exmayc9IsWMvEQelTLFGSnP0w12zPLLpdnGMRsGTOY08pypGv7qruWStetr9SY0c8N6s3DqjBzbYlF9nIUOb8LZqruD+0kQpyAGHZjQNW0v5FXEN4rYhJt9TK3Et9SIODvXuqIBPYiLsyuDBb1g//6JYA8zMjH4qAG7MTZCWfwUIEOGCQz3HiJ9jKYvkPS/4U0DWHHS2u2Nx7ObngZ8d9e5Mb8WYtnD54PXeU+gdzNCNkajmyo0/ybGtuN1A7lTYB3msMi0S9+NWtHjoljBfd4DjTymeHTQafxbaiJC0FtMbm/tjkjCK7cuZBoE6Nqv0iVHpoNz2YQMj2zKcXOLgz9mN+QDgZYQwJGpQEb5pnORbNFw55q6KdDoQhUM+WuPjyxgcK4vytA2BCHwm0uOeVNFDeIacTlh8XMG0IdryBjNJaOWHNcFQN4yq0Y0pA5QBinkogs6aGvyGwxpuyWrbsZUxTjPSxuQ8bNFyp8GCLKXAwLSMDAqw6mv07LKZB4NHAOig/gB+r076hjDXNTLH3/YhU5E2uSrhLnxUVtT9cFX9Mcxs1NrTYczfj4am94SrndqlBgY562VpSow6l7fM6oRpd//4XsWaO30FyLFvXPWjaKo7Npf/kOxYyg7LrgjqcyHK39Tj2MuUOa7IawLl/mhNBzf/ioVpGtKr1f1iL66sJ9bXcvneGg8v0RX1V5N+QW7a8ZHoa++qoK2aSA5bBIi9tu0eCPD5b8e7X1dv8GGlXWrQ/I/rx8AN1TsoJT/oZvaFI7He2JcEH7YyecqH1YCkM4xH94T0WHyLLUUEiTVkS84qChickRg3T60hkejr06D/NS2zkQjpxnUvWNB7Q7RS3mZzkviTQ+npDXk/OmRUph3vVHqzoTLJtN8E3H4wrcpJUG2Rbe9fOoVdGncKgUOeE1gOAwHIKQxE5mzAD69H5F4/goLthwCv+cJ4B4jVefmVfy0ydvvpE0v8nmP8qpnVHsod+iLv+AAwY/lrbroRaGAt+WCNATUBvCv9m1m7IRIo7IFrkRxuowLM2ic60bw6klLzUjK2fkAYUfkkyOW+Yp9z60a0NpkghO4d75HkDuDM/I/eM6vgScKJ8GDzhz7VM9fBeVUh/3V2cGMHHHf1R+ABOySzFvkmBK2dOW+SSlR+L5Bg4Hcryyr+34RYgG1ljcw1KLIdftTQdKFzTVs2NlwpkVLwLCW9A2/40dkkAeohDauEX1U7ZzZDcNCEJ/aIUriprV23U9lDdDRgh35bq9w+Iy7mZwMQe8OaUNkgKLE51HzECrsSBCLUgXD/ys5rFY6i8yTBlPbVEEFg4ywh2aL0NbdotNxaTh8PLPXfkTYZmHsrlncnr7H5L/EtbEpafP9zX/JgfGVDOVj5ztZ7z6zTO+7/hQkYoetzqiWIvCbcaOIy8XbDwLEXEtJkqr64PlX/nBLcEQBEkdLD3w8ytN7KIDR77HxfCIkB+CDQv4q1nfBLpDsz62LyWxt3YIv4x8jyhvPiVAd6Popd3A2pMJM2vCG9IFxqWgxfbNJAsasqYo7wOJKKixe5tCgVDPfVtWToGi/ulx1vd/KJ4uaioP5T5BxoYGyeVMjJ5wuKPduSzVaF45/feMpo0PeetWXDEpwm9fdhbieVWdNCmle34DROmLCRAK3tpq0+6gjloGiYKZja7VmSXmgZxXaITgmy9VwE1V4fqdj9TM8oQnUhujoaIyjT+B+TbyCxm1G/aiA4jZTE9sczOWzeNrhMQBwRgawmUf1P/2mQqJJM6uXAJU64V4GRk/P22nsnwzPVEtcSUnKjZMToJB7LVLpxHLg6Hs2RlhhZfdZtKnSfbQQWCrhl+p+PepUeeJ9IYJcDstSw3yl5R1g7EFvOfAc0t+VLqGeJ1954gWLenBIC39FAeodZz5SSAGGXXcigGiT9YS8+bk0sB0hYR6A76E5ZZq7nf8/ImnFcye/cq47tgeJqIqFQrAsX/bDnh0JM22qnbtDeAS2rm8Zh0ZlmoM2EJpkleSxDa9qOHJ04lNvhfxU+/QqyvArSd+2vicFEUSAhAtPiRMqC+/ifsIImqbTUgew+UrYvOW0sGJdgIUMWFPzNLIEGiGo6ZWzRUIzI9Ja+8DrdKHifUAEiQGadevbl85WqdU5Qxmrpx0ugGA+xu2GgcHcDzcUqxknSUybeurungAXisehAAcNEghf7IgmqUwFrBWSULX1dVsCAp9N6LMjWmoTXN+bJJkNAfg0rlSbFxpGRd1UgUz4TNTLz60pray6hcAmfnHbZtaKELlxIOukALwXmi8wjR5qt8A3Kp7rmW0qdMS8uj/Gg5whDFRUCAN0ukLaKQDEtyZu1sp3eN/oQJOEIFD/TXEVANCc/lSCt5zZt16Ml01Y0XBwRBrGD+QBHv0t1tvu0/o/u7ZNcmZZo+MaAbkY1vpisa6qJn1qE7oW2KWyNzKF23YX6s+ZxMM6gS3QZ+jsT4RZChwtAKvQs4dqYA8ntkgMG2/xlw7Sg1SInid+QwtyT6tP95KcKWksBqmf7xOlkcZBHF6WAW3PCNw9QBsWrvv03M4Lb6e7/hLFVgB2sylQuwMIqnaXB+CRyKB5IyKf+XMlQ5Oa53RJp3yJRiE+bNeGsL6UoO8KZaHHrmx7dFvntnd0viZjbT9eEZTxegHEYeuOmzshNE0bQ+I6F75CHBI+cafdIjcIJhAy/z9hLJA952R1xmAcAoVeLIwuD2XYPeDbEvseVo3EgM9EXt8D55z6R+4fR4RHsnZna3tVvlopV89Fhtdjxd60gY1pZRLfRYtQEQhe4/Mdjbar0s/V4Rpa1kVVmsm8/P3qFfXBJdhzegcEUdcrazC2xPXqS1bzEEmL+ApyYXDYXFBhl4gPxbQmel9hX6+cQDLZ3oxYiYmOBXTavSr4s5929HiUQfxp+ASj5nUtt7bezsGDO2Z24xYkg22hOcNfdDccyjDrfeIMiVHNVDa+9cKrT9+wfKPzhHxRvMrSIQ04CAJeNlNOxhbpNKFGvQFlhFHxiKPKNPBncTj3CdOMJyVQuWgpFa/k9U75B5829ixD5CMrbwgeJ67zOeFhjeW0Hdi9f0V1ClKIepdmSycDpkZj5yIDKSb2oin0UYKHywigRrkPDMarEWUxsN0SUQmBoE5+L3XeK+KddoTLpVMhRXz7DqUThVUEMfpVDx8G9ZioMUtdQqlU06Mfo1TODwpmD1oSPMM3lqqSnl94QoILZ1Hh+2s3O++Aa3k5v1/1nFJrXbCklxf/6aUGwAW9oZYnLFv2tidXZYiYGlUXQfaAaM4LspiYfRiO7fjk3hq1E7ms9rPJgAv/g6I1URY96ukgsdTc0csAEEd1GDXkx0yJ6vnpT0cZYLoQzv/MyAY0RajErj7sl/eMc8vA2pQbLSDl+510eWmE3wS2tJxq+RQkRMZtX6lrD2MwQT11HehKiMQk5QfJtXXxY33rwoBZKU+ujcX6VSD5LHEFKMQelsb4cDA+Qiy4evQNUAj0XRiC4qQk/N2Jzp46QWPnRGz12JLe2KM6uSb+BetgaNxwe63B7UxtogRszLh5Kw75qisgS04SX2gV6jZyyo8C33thqIY3Du4wN1xqoL/5aiv7tXjXGqKAiwJ/kX+I/ucjrcx3I7yhOu7OKZ4gLW9FA4rV9u/kBt6fXGX4IX6+ERVKIMoEEsyqxZQQtKgwci+MC3CYynfaxbdQNpos8BXSJEBrRFI3nlA9tMFtZdrc0KWHpdHhViS0GIzdl5fqf3tTUSjYnJrOwraJiLCWvpL8Jb2BScFJIG26Jbpf3A/v3WQajLpLlmn+OgBe3B+M06pCzBm+iXVQLFQIAXEmJ2XZC9rSXcxfWDxVmx7uOCft4Ix+5uGKN944GSIsUWviFmpHz4HHYfqPfyQGCIklyYw65ffTqt7EnkQwUEBmvQDHGgn/i0CosRpv2jnjA+QixxtqFOM39ev5Jpc0gdUw7R8gQN9uO9998lapAtI3kfq6GbEwD5ysL9dIq9AsBoWe5OcJWD+HUB6+dyw0oTXi6PRBopZtBBZGyUCLOzxIYe2/wXAHtPLE1m/h2dfeeIAtx6iZArF1P8RrqL4K8zt8L7jSR2qXneItngRRZAltr0YtUlqhhVVqgUopKm/xD/FTj7xBYcATikQG+SO+Biw98zaKkIWE2jJFovDbEaNtUxIJcNgfRxCaPJ4wlAKRjcMidh8k3L7TCy3CvEVzSE0Ul8TClmfsgiMCzhdPD5dhdRk7ZQUl+NkR3omtiFsG03pDgAAB6AAALxAqYXOQ4JpqeeZxc/CynYft5vgeYyWpvkCz997drKpMQOoT9JOTxRYlU2lymYjwZh7suVqUmAOwW5ndUBlEzCTc0kKoG1wQD/hSLqIEeBuy3W4YxDZsr6o7myQTnzGd7CQ5wRU8/lOymu/kse77J9bL72A4kYoQF7CY3dgMmh5a//swbFQemQK3501xRbt+HVbSyG+983PE/so43ZDDnltiAGkOUKN38muEzunJyU7UgnQrQ9V7ShVWQ9kNtmw4TejW1xraBNYombbhz3Fvj1EqeylbEC6I0l+DR+BTSRuXIHiPo+HBGGlo9ER7JM5MAu+wHKPLLB/BESqJbGtJ2Ak+wBWpAz31V0tRS03E+EBt02RWYL+rg3gArKL8xk4lCoIlXQzUntub22BzmoqnTvmtC9JDGUq5Mtw04pGrKzDjDzuEnlXKMnljvneamgy2SZcBjLErz6bWuXTQbt1yUCp8WsU9NQcQsOLhJ/h1jO09Cx/0UPLFPFNd3JA8Lj/UJUBthnBSnVg96K9cvHqNBmEKqLQ7fAsIy3OUszqPxP6unB8ZO6qtbBR8lSOJz91a4LMkTStlX00eDZdBosQwgr49gCZB/IItXsmNhgMWIo4PQoHu7L7KVJuO72PX3sKGw09bpMZyZG/p9fmLMSiApSU/eT6aA7I2yaghwdbbku0bbzhg7bKkEC0Xfl4YVtbQ8JciPfBBii7x9dofdT5WadWWN6JB1cgcP9LkrtFk736YwDJDhHOKu072pSUCdojXDb6MgWcJCBXaBITYNrTs3X9vJJ8oOzEnbnwoEzPvrqTox04B5D/otYFo9CPGYoHHcXDWIfIloFhcQCDxlTCQlvTvMEnKkgdmT4S2YSudCobSsiK5GQsQIv/FDbMLR+I+q/DDsbNeE1qP4Tt5TpfUWASRtUdNBAPvldQA3Ocz9mKurVqPYdfe4KmWlOG2BGQkB0j7sCoHraqFTW/lB0fFfbuaKxctBTkD2Zf5z3VYEJVGGr6q6TgkBTivPANTaCdxtuJPU2HUYVJ3MyHHEpYqPH+NQaWm2MNOeXvlBWL5rWnlR8k3kNF2kjftWjuU6HVW+P1k6nfz3MI6Q4gWrGkE6d3XJOYgu1V8N6SZvUWstkmciKbuXAd3Cmd+tD9ZYpqC1UtOq8AzvdO4h3Uxr9ovNgk2mfxp2DquRKbmzillrl/tw43Q0bhnLcia3DsDMoSAq0q5uSKo1uCGujToDpmJmPFjC/5s5TFqPfysfDtYDQW6VEZs4vkF2APSgrOwgFTqLia8qT9qoLtVA7eWv36yHHroIa/57TN+jI4VkpYM10NoeON5r8e4wPbcRkWm4ULP/bxr3cjCXBJnWFocM1rbz2KlHhmsSYTjZVNW5E1WKgR6z9+Sf1xioUmVuMANaxO65kkfPkje9pPfhG8Aa3/uCem1ut/a7pVnScAsUhkuKjigP3io8OI/d50zLi5F3EoAnr1Ne4A10FOFl/X0U4YBQL1O+8ky6mndrc1YLq1geU9FcNbVv8/JxrsNcG2YDz2InAYUTZMAR6OQl1qzyKsfZ1VPPY3ExrCUxSlMqWCyMhAyHuYyCU/48Gwlys60bvq2thNLLGGmOr0V3lXey8T5nUqNlE8tGp39Es0nSeUceW/T3QJQeRBRAitIiYEB5j0WGRemvbmWB7tUMnVA9DKVaAg5EfgT/bFDKJfUbjI2kLAU+OR34zmbyDKkAgfqz1/eeMA38/ATFN/Iw71qcL2CtKSO9bYyp8C3DjEax94N/eCTomfQNxsnLUBv93o+4SuNjFzEzPaltqxyGFoubGfv3MK2d2PNQ200QqJulkIssxV41vHgdaAtbfT7p3iLSL+lYVMYHuJ0ADKsiXm1ko0rgv7CquLtccaoaO6lD3Rl2VJEIU6+U0z924GqdyAfeg/enjxDuxl8AS71T/amWU3XQcfVc/1AkrreGGhvN55q8bMMVNwKfUsibrPJwJ66Dys7Q7UjdP0kR97OGbadKvWvQK0Bo8i6/kWu0e5JhEs8m38dTDpjTUT+bYHzO348T83rPjoiHi44qtDOEx/H95aumd9LaXkgCD9uiiVaTCGqoxr1F0a/wm3wFzcBSpRT9Iva8IK+whYrZoVCkjENAsB6JkEgW1J9NUWaQ9tH0W8IYtpitHMXKvBaDffGcceQH8m0wU2vXjKaO7wchfh8jwwyaQcq11GJmj/KaGBiYDnAKHGV04bsgIv/IXDxuNgCDeAAKDAATRg6SLMktJQU/mrAze77bFe3BvUNW2O8YwpvKD2uRuRW37zu4UBppFLN2Vn/DfpA1Zvu4d45LaxgLk89qNpQN9FOAotJXJtjLwHBwdKe6UN5luFvd4eF52Nd+O8OG0dchLA64WA5UE7CkeHfSqtDLJksybY0X6g78jfzLzV/dEdEmMqIHea2mxoaEBQQGa9ANB/NTicPhcuu6ppBYt70vuBIgGb9NJ81kM2ZWwjsHNfBHTFX2C6yxoVOEdQyhKDn/1/6nVXqZlFqOSpbCn7Q7pplW/SAm4P5x6KWVEsAA2GxHeapK+9JmhHzSng8Pn1n5zgShHwapp+k7MG4464OBTf1iIRQ1riRhOmXJHN3NngsEbe99tm2Z7JnTqzBwgOWzF8GotlThnU3X+QmQ3fTPxkTXWF1wmLMapTfXEBhjo93GsWbkdQgeRj5aXOPpVLXDD+BLTyfUTwkJa59hVc/EV0v79t5HDIubFzNJylcQeNMvIA+jmnhFewTt7psP7UXOuxsM8DYRc3rxbPeaRcwk5eGRhqfWEpOOLy//UHTaPdJd6XpFkSGqFk0nQOYjKGN3MuaI9H5i485iFFqLuzJGJd7eMA2vNdXV8K6YXHCb6fHZrAllar70hP8BPBMxxo5QDEepNxBU4uy1rijcMxE5gj0sn9lKA/eB+z2VFawAT8ooPduCzO2EAkZUq5WYmXwv1m8OF5wGTgDYCc9JaSFRktphRSBbTGjut5ma8xBGnS7TgzCjvvTBaAq1HeE3zlSWj1/IWAnVkquNlOHWxdB6YTq7VtnDCtKEDa6RSS9Q/mRBLeyuRVYckOS11se1ChQI2QP5rZpLYhU0Xw9OONFO5zO/nXeBAgAMC9c4ii9gYQx34GpLhdzSUWuG9q5XPJy4c/9UrdtklsKvWpQyjcs95f1GpMyIG4a73JqfU4uAcvUVi/esLfQNd9Ch0UCD1wQSDttkoXj+ulC5wkzNyR4dlo1xtnIApVZSKa/aOQ6wtH+AbJ5KctFW6YToukgCK+TwcZEvIs2rPYb9sD3QiPwM+bFnzKagcosymDkiEulBpZXKwNWH5Ouefd7Oz5dsRzAcRXp8ivbstIJzSAiJhoaZU9q4Q3RMXAeteqxw7UiClqsE4GRGG0nyMQqU1peDRn5E09tFDuelQdBkNCF6vn2RuvUid+YHFd+fqHh/jkKcCp3VmAbgAVeo3a5/buWry9ftncGwz5hduIz58mCQYRIwMLk3NcbZ8g0jtvhni812fdIqlU3ey80uNMAgUnPAnntd4NcD3eVeFYaNdfbrYAJKWQ8vdVkz0l17c+7zH1/4bmIl33VlR690jYZj227BI5kcL6QYsYZrsmpV5mXmhJDdzR9IbgVZBvwNgD/i5epyVE7RzyTwg4f9CUElgYrKUdtt2t2o2rNvKNnosbZzP2lnIL92UgMwnRe8meBwjraXADgSkRNTgOh8vEuTzI0jpaYxxnxa//g5Q7g1+wUS0bWI+GbTxzCzMwqvB+1ifnfCo7OrAK/ABy92xvwk3k3YfmE4u4R7NUtM4US62BkWytTAcnNu9rPWLFQ+sA/hw0SmPERF0zl9wj7fvSkhF7brikVZvZwQV77FTXgCJR8+RoPz8hkti9H5Q0Ut77skPnAh50Zq736Uudmf+AJaVsc5cslAAqnhJh8NcMsRZXuACYoYAhuLWW5ajtUZxDk5usevGSiERy+ragaxkJOTYH/yhFXZJYewZPLhU4/URDT7gpvn+qe2/jFCo7A5zjWZ30YgFK9kCrjJE4BJglVLhLsywtrdnqGx9dZMRQM4EcY7ylJHTEFQuGw8T8uGmcsLQ28Efe5klCAABa/rqQpUmHhjjbdZZFS10O9SO1OABLrV96xMuSzLVxYV7sQvhDWiw8S/CgwvlyF7m3pmz5/txyl5uZowdtI2VReITDGYkz/h1i5fiTS0v4aUpWEPVaktVmq5VIu93WMe4FM6w4Zof7mVO/Vh0KpBCB4pEvqh+Svw5X73gVfju63byTQQAAAr8ABYiAWH/l4LNsoXuutTlBeIS/zHNwfEQK6CRz+ZnxZw1Wg63AjlIk+ZXb9kuMKKkZlVsh/bahbE2jghXcJLamPPL+PvgZIYxwe5KrVcdwOi9sIoT931WwmjCvKj2jutBKammzPGUYFDHkwBdrW2dRMuoQ052FxnE17DNCW7Spb7wPEhQM/d+Gg86KQPoPdm807LuDm5JBTIkoKoW2azxkO5mNAgrKK1J018MWxU9d1jYRQK01KkMh+R4VEZHWScIUl5xMngEePA84xHHkNVu60ce+vq0ieNPNWg4AK73+MZkEVXT32V+1SmcHt1FG3Q36yHRoombqBpewXTCwc6Wm1kZpR7ZsGgX501+h69D4JbKb6RLFfltfaJ1qh5oaFXdUTnfmZB1g4/xWFDYdXKElTF8QhfB9Nu0qxD6nu5YUH2xdIexNzCrmG01rPsP8Xoxr12hHSmuz7IaGYMVN2+EYsnV34eARkuZKyGZtZNDjJg3GmML59mGEC24IQI7Cv1f52dSmyLvxbGHp/KKdrtLC5OS6wT3NnMEFSoBoHVZSMoZ1rxqDxDm7SlWmFLCildJsR1xWrI8XRWdrsrcu2K1Cnq9TPeRF0CYO562jz5D9zCE54y89L9nORM8Sn7SqQTIeIRbB31wpNcJcRq6MlhXt4TRJuSX2F2kIkYt5wJTraJhonDEfvdyBc6nDlaF7g/bKGa+CEaR9nfYOiKETLsiwLafpkdZms7R7UoeD3j9Y7+WaoomeNQeh2tSdOpqGB1qL2DHjvpklw964/lK2F2MGo23r3gjvNHbG2CHM5QEQMZB3nkPfdm5OJSDCCxcNibP/FWI4kTvvx1Q9OQm29jvKzh0Rq6dKz9aLATCn8gXrT/FkkncS2ZgmLvyDv+woy+k2W2oFVOfAiNrsfgDN8ML2CRHkmIbN7y96ZCJCVr0eBAZWS06WQGFRPhRYZ5utNv5k3e+Mo13gpoL3LQ5uTM1nkbAIoXJFhJ1K+Gj44tKnWBu07Sekg4IQ8P8JjNxlydR5S8XtMbMd7rmn2s7pmBDcLsnXqsSeK5NsxMZYQGYRy3SX4lSOdXozObSr8Ty+DdkJIjH8kwbQpm70ZqokttzYUzBA0F/v3DA0HIENM9+FzGRhbXI8sCWUj1kedWCn+xQeNJ80FhpoovmH/XqcFoq9sX6nAV8qhO+w6xsFNqv6Y1d8j/hAX0dHF9ydJc0gKNT6LKim/kOtbYhr1D9h8wHCQtPz50TPjjHlQAHZnDkTPNSx1nScnNSd3g8C39kIsMZrNz5X9VKCA/FeG2G+0DSKQQHlPJatGnaUwV/UPffgwedQaZuCkNfvxTOiaZR4v4NEsA+2dwOQcimxLbZAlP87wyZLIYJTj6QyfEm4P/Sh1H+ck5mKGcK4KEdMZGOAhCuJbbe4Dx7UZwLRCbqc3cksUgpfSQLRknMFCdcnLCNz4LA5WG/OxI9I6fUbM13EmlVzGDUF1/4GUOXv8IgOb2dpTv+KN9kVuxnteo33AD2Cla9n4ubtNWeRrH/Txgc//uQ3r4jOq+ONkvQccYzJ0hU+ZwH5Oyfmx5sFc16C/dKSK8P3TwGhE0xOKtE3o7FSUEqvsUasdQMAFUfV7paMNcWl7hX3SFv1cjLCbN1ptIfrxcOzH2ijRbBnzVvR5K1WHd7FdqU//YlR150nP9f47Jb96DVkp8vw+Z2iZR0xIqdJKfwKAVoeIc6Z7RuGRqqQmeftKxpJR1o2ibW1CKbrYVjoU4/+Q8O1/KgCsf3Q+hgtP744Vy64R0q8tW/o9oYtNRmvPdnrB3G9T7xkqGUasYjEzdBseytiji131rVXKF/eFP0XAWAAD0m715H/HqpI9CLv4PtlmItuEV2V4chQGmwJUpqOMr8SASEGnLYolqqqdQzcuVbRAv64+ErjvO44OE4MF7xkGohKPCLmEiw3LgivuDo89cSsfXQQfB1Am01s/BaLZNO3+dF3B8zPy5PJaCbFCzWIrnUvsdfWY12Yd1sdS+aKiRPwQlKpodlVso95aQ9T3L+ZsqGnEsmKk/ISgNYnMw8eC0D8IAZA5XRALcHS7Uy8FmNPWS2oMPwSId9WjDn1qbzGG3MZG0113L8xlPO++Fl6kOInM0NyhkSRivpP8dMMfT2zG6kAvBIQj+HwTL1cv/Qs00w2UHcq4EP2J+kfveegfTFtY5/dx9uAD2CdKhx24o2jcrPdyKAKx5aVYAkaABJ6DcazsJEHnlPtdStQFRYEH+3Km0YNmEbfh9h2PkIzR5DO0xW7i3W1r8LWM0ShbIjlzGOgmMRseWh9fh12dEuHsrCSyP6G/1OCazeAcXruxcBnyyRNFD49aYx15msXPUE190NyOYmheWcuigybxA22nr1bFaZsbbu4oDYKL22ryeri980Tdms0bH40Mw2t5I6K2To7G5Z7XEnTlBAwi2jpYy4nkfqq+43WLcREGjocdruDTXOYRLPg7/MKJ5BftIhkEZmg0EZsqG5N/U08cruk3qjepttQoLkK9bC0hrWdvcRMHvkJ1cCTUKdJ5l0RkSZeICph42WbjqcsLiFvIuGjJ9J80ac+YKnzv0/Zv0onbLOrXo6E84/Sf4ecHZpoNQZiLyTf6t1Sil/Oxg05omTaEwELXyBlzgP58fE90ee3NbFd9XP48O0hsnFwOQq1/0jJV176BrNSnOMzqvJB+eEcO4lOGew3WWe+TPaHK+0VHu4obvcXOGp4UHlkyWS9SLX8DxiB25s611PupkGrQbg0tRfYYlTXjKIyWHlQQv5zTdbx10XE+BmTAlEKwDWEc3lt4ZNvgydNbROccp6VXdjC70tRR/wBW0CGuA0QutLUn5hYJKSiUD7ckslIJ24yWoWx91nW8WvZ5GrqRdp+L4RdM7Z5vH17b9a3EOVmjNXIS/HrT0jWW7aevqDGEQG4z1+Gyq/nXpQkNjqAAgLcATcibkm6N1GtjeZXIiHYyLt34SeEpoHAC3yckrAGDO8z3jSdvN4YStpfMngyilOnBlSnJdVM+dc2HsHWFPXGyjlkZCNfi35NLIq8E450/UF7Rgya5HTBsBRVLhGvXmWLMGOZApAIZJSwc6Y7y1hFOe7e9K4FmXD0stN0js8BWRsJj8NAW1E2t3tw6DQsjmhCkj42IueHcXJfFirYuk4teak9VcqsfsM7DEweYEELhiMas2qwQVzT1GhMzECkunwk2KsvIPWepEGYXkWRWSOYgaIR33VpIrh7XrpRGs5Pa/TYc5wvbcT9FClMaf3OXRhKdE5TgJhjfs/lMLtvwYNPK7Q9Jmp74MgN969FIHK7MhdRSfH9rrTCxKqze9dfi8FKjgr5dYVqIGaFjPnT/sI96Ii2SQkXXpwn93HkTy9XmbAkBvjrrOaSqqn/OrYW5SWCgdkcs6ZpxsNy3FUKuoYkRxHqCoLmN8E5tgCo0CWSPdxAtDIO+4YuL8zstpZk4RYXkCvQ8IxmWeeuj9a25oCTxs//2AvVfPnVMRPutrtySvV2qO276oxI5hDQFpuZiRPx13troHSgGCAujLEz882NBWkduAIgf5uPScPCjReufW8HG2Pd9stW7OI8NAwVseTVeOPmSkgNLUZQN6vXVj5Oc/4i4DesMbzVXNzNTGxUTzxtMDpaiUkKEUBmJa86fJ2REZzz64sAprYDhPO5IZKmsxf5Xr8lm91iQHD3CsWZN5MRRhG3v19X0NM6DQOqG+KR1erj8D627PvwHJDPaFsd/Y/5DDgB2lfDw+QKDxBYp5VFuU2aTXPyW+/dit916mLz6q4FjggNPwTJkCkADqstkGX1uDA/Z2EP3d7X+c4P3Qq06SoOMe0J0+Lkpg8K70S+pRsL5nE4o92RtE8fo7LvI4WdBnYfoueVCgWSPDbyIweXLtQMMi9ehFcOaWh37N8UpPH0i02lvoMvCZaIVOPvTNqoUcHhgF3/AyvDaeFey+NbusHYyodic1GwIdIlV/e6ucQOixTi/SMuUOLLu7VNCAyICPlamA5OZ70X19ZPFjLPpjDWm/3ywwAHQjLE1dJLeYEWYEPerUsgACJRkM4ASiYr7nLZtV5CpbHrwRutPWCREt25gE5jgYguxeYH/ueyy5P5rwxJ3AsRTj8DDHgLqjrXJWG0keAY9fgEF2ANilOKA1gxSxxrq5BgAx6sGloWWPedBJn/Yrx0S4Oryu+X0IAkkpdr05CUfuw/XwtllQCdlJ95GtSYkzXULUMrfwKzN2pMP6VQHxli2uBTGwqgpBi9+AC0Ux+LU3dt9h3fp3Dr/6CeqGJZwk+PJT/jP1LYGXFxrgQWPfnfubP+9cMGwRlV0kWFmpfCtnl3hRGnbex8+BvsWnvsT5wAFvAAjXkRn/jmBeG+u97NWyp3a01v0s2QwxZAfUQibzwnpYop9SrRk+2MNztLcFfm4J0iWrbvJX7nWq3aLjdTH13v1Kb5s7Qwk1x91pd33dwTmjjoSO1JxXabd5nQjhSeOQfdGtyIyuErTC5kLm4STgTqZahgkRHlpzFwDTJiPzRUX4OazzUQoj1GP0jL3kNeJkGSG7IDNMfkSw3ySz1uzfqjU7mbK03aR6z1u2+obhdG8iQFrNB13gRsxeVmJQ/+4OBtUGg7B0JsG1X6zDMuaBzsuJt7GHRPrg1SWVFyuJTtncFo/xjjlf5Jj62TgUee0pJ59wnHKNEAtPlQFq2aKbYnaz0selp6gLCVrFKVBfJP3ZXrRYEC1UnnAG4oDaZu5h/Rtb3HoDaeAoJ/JR1amzAuqj1JY1ND+4XwrIfgw84l1WLVXpZIojO+NGXUAVlDcsQZEwPuwpWzBSuc+EGzCkLBAe0osv0ntcCr5YjxKvW89xUjxd9ERfGo5fLr+tLoqm30HnO/N+jr9o8DdGlGqAIBAjpPMoQELtxmTZlzAiOYCumLVDtTVpP66Y63sj24EXWXCAHLImAP3Gd7Racv33LgFDdIKPwFbDOoBbhE9rQpvZNY908pPdEIZIuhWxLJNjcLIXKq0VDRf3vzeSFgZdjZxgerCCIJ2Ccid1gyn4sQNjTYJnkXtFGQE7yNBuUePLhzFJ451R5FuGQGXdJYyUP0fdpJi65A4cTQJxyOUTLtNFTKR3gGhoGVCTPzJ6QhldLdwCvNuLH2lGLFDDEsq9/A1UuNqBNlwyrhq9zTPp8+24rSEMhe/KeP7v8p9tbiOJIISG4DZn07lWd/oRMYfNB4olTWt7u9ML1bmllsAXIRcGaZtNfr76bh2F+t0GTPN450uHU+w92y8fZrpwWlNCy3wi3IDDOA2JscvHUbl+QiHzTSE5Rx5QfrWaXEP9zKdG3H1Gtqe19DKrRI/+mXxtul3b8X7NSoz1WHe0Ad2NkaRFzFNGj+kJl6xq17agvleHqhGuU1zWbd1FJqwY3fUqU5Dl+BcNeStEaqoZNaKLzaZlFqfxaIIoZbvvwWWUSrYY9rd9zNMfhXLUD/gn8mQcRQO0UfIvOJq99hytrwFseUQfGjNd41rDXwegAF992J26CjokO9MXte7bvy4OESEE3GpEfCaOAK695P+B0TN6HvkShCz2NsE87nMSo5NxUpe3NtA7EfHovA3MrJtM+eShEjFbJyEnOHfgMYwlMRl4MzXHppexTgkEjQHmZNjJrmbN5XvRGX4oAdaSn3Kn0Ow4xqqjVjn7wyAxBQZjmhjwSElf4J2IboVpKhr1sjk0/tLAJKhJ+owJ5cwrpcqT315ljDQzbmLgqysL53oqX2eDs2Gfd1/i/jeYCAxwx6heUjS9r+Ir5NVMTOW2XurY0ar4Ps2sCN4m+rf3d2+BXk8n++87YaKGPCWBfcP7k53/ML+hrD0KyKvsinAXHsrA7uBfx9r+143dwPjeR0wxZnermob32UZ0nahqMSeS5ZpBigLuaGUISCBW+KUyvGjo8/Uq4zmHpfKx8MjNWbsocOJrxFs0iZ1sZKwrQA6ydfC/hwrtf0l7FAAGyDxNGMqPUWXdwE2NJQBByZ3Aq5TtdbLbCgh+cm5RAnaQiRYqXHrVkjlxk85ONcCFAcD3f85WeuUReFpyqoaCm5CoIgG3NZQW8t76JvJsT7ul6p9U7cYTRv1ywYosZyicShKL4kqHHtcFJhh6RoyN/3VQlJTSsiClBd+HAAD4nmtJfmoXBWfVPKn6Cld/x8yuhf+PO/iHNx/ISNJSrJ8FzIhBgEpb6SAXbPxtDPRNbHJhgBb2Tc9eZHUIVo/mu69Y/oz8PkyM3aRUW42N6jTkNaxXymJCraNvPywNwxJmS8tEk1bjrIwyAQhW+LtmWgiZNrRAdzUrdeLx8QXCtba16GT2myH4ESl8JCLXaf2CZpGsbc/rOUajAC+4AGGwTpgeooRcYXYKhHKqTGYcP57AAwE7SitUnZfrylGtNqFmLMufwkDekXw6FtaBYPOxETc3DpZRjbGvK98DSIQ2yh0o1xY/Q8GEfOlpncBRYzlhCff/UzWIcQCRkQxUGOyrhqdcirSQwm6fvmksuxZ3dmjrhQWIUsBDr5I8/hEX/iVwrfLWcfx5b8FFOAJ6Z5H5aiV9Hs52mAzDuPyc3bbkhb0NuccyYj6nOwv1LuKz2g+t3uQidIHOIfXdDVZGfzOcyEZMSQBRqEfalg9tPll5sR31T7YtUtaYu6FubhNcMOAooeiJl3mf6wqEXMNSYLsFiQgSWejgvBKVxYQSTkr6UOYHndne5J7vTOrceckS9JHU+7IvwcRiQH4my44IZRpo9K6oImJTYFGsjE7yBgf5ICqUW/MKZ9sWRDuh2ILrziQIUd0rU1GLSHI/2aKf+kajJO142G8nYwd8GExqrDb2C8nasRSEVmA2Gr1hS4h7CCAeo8jVzMPEnmFrRy/irCD09X0FD5YzHnIIlJgawM0xjmHo0XxPtpnkP0TcZ6XnYYtSf7McJfajE30CF8hzYkw+9hINjzPtJ7DnfOzph9X3NRYiGHosWmmVR3oowMdxy0kdwJAX8pX9Gyb+sNxTr0ulJa76KMqhFkhHxFWSMzAQdjqO/Av4M8e98JZCTBLxzGJffA6vJjtMt/usaChIDRc7sbZBxY4ckPMJNsKnOVXzeAEY/wgoHblea9BGOUUlVLonx1LS/N9FdMUfqu/d5wpLgIh6sPAglGblWkiIbXh31wM15ZbJkxP0DEspknY9hMMrRk7z3CK/L8yfWH0G1peFzpZr+kUDQ5GiEzX66CHxvH2thAPzYWtIqNQxj6Z3MDSBa4vAp/9Kl72nkvk9C2gMXzr1xD7fsLZx1OsRoyFXY3/WMYOTk88t3FYN4yoMPhNLCx3jCuniLuOsmVbVdXCOG20BL1Fny6Ize8eWtBblsfM405Io89GlaIPIAdusi78zsPjoFRAvDlFzI9GCxz6yjEQ6gZOMshHQrf72Wb0nPw+7k0y+E0dk6bAlBVhXTQtMZGFwA4hHz9S7ny6WnfAXAOXaJYJKXzpJpXo4zEFzbexw4amNuksVcawYQ/XPhYY+KQTNrQqehqMrUwKXlRMh06ftYJf2KIkPacQGpD6oS2TRqIymRohpWwZ+yyK5rM3aQ8LgJvjoPkTMdseoOpLEDBHwTaKr+P52YG04vUxMXDOiykSTbqOBKDsskEdWCyFCXRcXcWZKkyrUqfvvBWpKvmupfgANi0KAPhbGPkEsraNdcPJv3/i2JXvhgLOKD/Ty9lRzgXTiQbWmbd6gvSRjx9ge1LIG8nvQ7+aekafzUd2ItWe4qDG+/gOaWWHVvSkLsTmOgPNWg23Au2/t88c3xHv7KNu49CLrh8+GnzzBKPSQSJZs7gXsDcI0EVB79KMZjO1kYJ26xUv4DuooyfVsl2vS+gWLMYGDhTTk7fE8ZLqDIF9j/t8ZV62w08tkXjmT69to2QIXTl1neQKzPgAVUXOSx7yRFoy0oYl4MgnZKVtvnBL1InT1Ks18nWsN8wHIAW7xfDPzXHiolcMcNOQb+7PjZnUqEjiWL5MkiWt790ZTw9VBoMnOSndDlRS/w/LXQXxBubWdoHyzXJ6NHRNR7nS3XnpiEE5a5RZZiA3VHoo8RmFE/lwhvL4EQDxZZiB69W22nzEKBauWBECfmPhwKi4dWAAGtjC7XCZwxsN3+oUxGoieGo1LULIcQnAecPyz59kr9ONK486zgEJN+TmAMBQiRKmrlY2tu1MwOPKBmSZmeLmKpMm6BYAxM2A54QZJDi4NAGw84AA6SETrJg62qeQaTbwpmgMGdSobIgntAmJG+ONebC+qT3MfbzKbe+5Id1b7inSAYeGGxqgJQ8vEYuom2A8IlaG5HxIBZPeLcV+rvBS3XLrJ8zTqcCAUWRMb9KaKs3LTk/UkvPwTRtCbc/wqdLMti7k3AFnayGY7wc60QdTtoiK+uYP+loL+nMZma5isQ1KGuPtbpG/ZYmlmbMMxFELic3hWlXEAsOdLOPHwhO8bqcNGUARQL6bfy1mspxp1+HD3BkROrVqLOD7NoCm64mg/2gIPle7Y8DWzdfPCEfnBybgA65vmsg+VUwTB+faXYOM0W+KOauiMCrPs2CYZKcdGVb2/90F5i2PbpGNSZQngPOAdna+ER+Ln2IJpHbZzXRkTHovBBM2nJFjpuYzwo7aw1KQKhlHLLn8T/XCtPkMaicj7ejQ9mcYTplj1K6bcOL3DOjBjb9/53DmlQNJKHZ4KeeGkJITK6nnjnOQLSwsdaC/tWaW1mLTh33sTWWxIYq3JOajIXyAFp/P1s4MaTL4+lZv8qBKNujQE2oHTmIFpcVTpTSp7oJICDapTh6qHyHTEj99LTwgBa9ChbTrJUJu1yAE04vlOJ1jMmpzUPMPme7OJ1CgoRxDLkMsJX5BpLzZ1HwwLq1xIYTQOaidXB4e+WeIOj2c2zatzdfzLRrng+LZkv/m0yeQYgOkQ8IfWHcjSoPZv1PK0L/cK88ELI37QC9bY4ZA54aofQALwMTOn17KzdxTF3kyIklFAE8wAran9c1n7yypSueCQUGfIjZt4i1AMRIfndUt0ur1ST39MUjinmdQW15d64NZCFiAtreA2Wxyots1P5ksXkdSGOy6rAUEz36khPeol2AAGHBeg/a0lIEe4sPABy0rl5/iin7FJXgO3zQLeqV0n1vzUEUyZEZrYDANxgWZb2osFUfEbcUgcgjpj9cCdhUy3khCd3pIH3Uofhlr8b+QAiWC6vVkzvKv70JG9mTa4xw+MKDMczt0HB0lwUWOl1WFkgJiaYhKL3PJZEwKKhTyyMWAkZD9+VHghnSF2N/Lk1EFFzF24xNorX7WeUwtBS4U0xUnQeLLpvKnczTFSnmzsOXykzjGUT/7MAOu0YdllSVov4OqBfXhshsavsVj6G8KR/nJGK31Hqyzy6rHmjkZ7OiW+TRiIzQ9hP+QDjorx4/BpUvHjMGSx3NWO+oVIHbnQlN3DslRUTm8CVkodl94IEROGL2sa/jAG/Oc0wIPf8IdUi8A3Pt0l8UvTkeGxHbyc+ssoPmGQ05E3ATzN0rwKOe9ZQUfyhe5aijJ5PSz4PjhdzOd2dmBSUP4PpEtHMUp6/5qszdEg1MsLh08YTla+dZNQKl4cOOtZD37CDA5ItEoHm706f90fBXJXeG+FQdXjutnG8lkmYqmFWH2Nom7dXvM6aYwFlY+LtdaqJ8bOhztr1ts4BNnJ3wmrKkfKOFFwmFaPDRqANXokslqEZz865igJc8gSLWx5DM2w7ZKQldmsy/7JJh5QAfFSSJDpH7JOB/qDyd8G2FCbxr100MZjknj29sPjNk6KHcKoTYOYR6TPZhJ4BljD0l/XhUoILANeoQ8JKsCiyzQK8TDu7ipHdcfltoAcRHVh75Fgd+oBldp+b3hRwoJJjblnQUKMte7GvN/3bwc4vS3znMWCQOhhvSnI2o4R1IjV0S9h0j8pQV9Vd26HlkJruhAWQtVW4wHx3jGSQlck2NKbNb2qZNbxvillynM2Lo+NIv9NtQ6Is7lxIKy3vuqHBse9Mt9qVAzmPbRanSJIGqHfBPx1Nsr1ONeSIPJ27JDgF0eTYEgkrFZUUonmmMvpenaOcMnEk/5Kry+HgCwTvUE6f50w6zB5Hjd/W9MFLEldUwk4D49DjEfEgeW5wF5rNX8PuEEbWvqthFeznr5HpiaG4lnAQkLEl1EG1EU0KhQEpMwX8nggUXAWBUbAcSDoQ2O4+gGAdgydQJ2fIogGmHTbyt6uizH2UY5dTi4in31Tp8LZnNNDxQayV6L0Nq7RRrpdGeTegHd7np9c5ROtg9j6ohx0XTqoZz6TFSevbGYOibFPJOWE5Lab/RCpSksDDMDYmjbKGodccA1V0JD9XNGQLdPliYZjzbdB9M3kWNq+vAMKKmF9IKcUzaBDvFaAC+4AGGwRcAD0LV7kk+j8psXwgpYCGO5i4qHDXzSXCVMXQAhanNwBWZU6zEfifpfJDMVQXVCDsyQAWSEY43fLncuNgPSSco+wyEbJ4ssr/eEjKOQZBVgUVjRBV6+EVkhwAiZqs/DzABLCvvuAsyJINo2ctkaUzsc+PrEMfrwM/cq1+t79yS4QPDUflXFaNFwdKTypQEyBbvpv/+T+Nw/7hjQrNVD4hZQkAKQLxJQ719ZVs8yiT+sHn/lOWD8txlE1TojyOE8JPJ1Nmnqcrcv6Po0M5vIZGKiyLSQxPfeo9dHF2XXtOacW6zcN0mpLayCu+YPf+uJBwDHvrPndzXuwL3hYZy3XtVWMMgY7BrU+IFhXpLJ2m4+A/bTNCdu7aIH/J4slYn7xvMn8Ur39SM2ioDbDCiDCtLEsy4VpfqZr12ZERAw86CM9Z+wM9+c0LLqnbfd0Z4o0n4x9/zzg+qdxaHGyhtKymb0nQYt4MWk+yXyI/JRX+pF9dQn4/u5OgtDWiG01xY6hwkq1rDuUntwEj0qGawJ081ggSWRuKA5k4X4wFnQWdXOIlzv2+6Yvopc7cdsOi6exuNLvkEquuzaDOKP8rqfs+sjkPgQ/Ci+ZbhCnf7PinD2fjLMrUp/wQp8AhmO3IqM4GpkLcN3UbNaQ3XPaiT5aPIclnqV/xpm9nUJowMvlmQXE0OVvobKI1O6Wl506N+gHisfX/7Bijaz+5/U5a8v3H4LfT+tc7Owyo8BEg/vJWgQc8xfVFjMORneky88AOUt5x0o+T8pzYs5UXJsUEs1ryMi69etmMli2xaOaDjWDw9VSl1ZLbfNKMjnbMtVVydT3wF13l6tVA0izsNImxUBDkDn1Rbzp6dAlZOGSNh9prW0AwyFn24pInxkHKetdTWesIF+TVll9Pr3EjnBNoJFtd4ob01J8QLZhVJ7mcaTG/0WUqSyBbrG2na/63Z7EJ/dSh5cBNUFpTiPZQ33iGvLTZH6roSgU5tHgLkrSzBDhz0I9xpYo+tBTKjFXa3VS+fyWhClyx9hSoraWZgu2yItVbTerk/zerXAdymk2pNMJ/0DobsZeL29VxSOfWAcew8Trqgyd+Hf0VAvgLKR2hbYGOal5OEJQfAdYaFQNPVo1L4D85OCJ0TtWQdHP3Y6ms37QPhUu5Fx6cELobpX2CrlUu/JsrLUrtW7wQUT8yZ2JhXiEL9e2Uow+shMGrWJQdW43+qFz16KvU2J7iBtmlA4jkQAOjaN4E3xLWtqgorsyLKeJsIMuklTjEs2a/DJVYTHX2IKMkw7cTsYF/GSn+H0/IC/Fh8O3gR4B6/3wfsBsMOS2PopjR5rbJjbzVdMSQP09iNv831/2WlKIjmJJxTjDYn2D8wKUo5FSRvE66ZyYM5xKaG9ah6gS8Ab1QN0GAxgaEGjGjXlEfGiP2fRYJdp2oOguDqc3t8+XTalwmn9AsACCcj9Q0KEa0E0zG5rLuGBu+pvookkAFx98EYLSd757nLIEI3KKPGMEBz4j+sASoX61kC/Rplg66cIP8RopOEuLw79cHD72OPYela+BQtaPC+HgOooDtZ29A5NXRjPST7rcy2XXkwgn+h0iHqe4ioX8gSMb5TfYB/53vXNuz2YGceR8tzNURy0VS6LAzlcgguuvgeQ/VTrRLd/gSoyEP1em8oZ/NffZu4HIU7CXMcsr+2sitKdZbcyYiFetji3mDyEDDUTF5My0Df4Gt3S8/xY/rYwZZYooIokwxmU6Pup1xbn2zlq2BnZS9hcScKQdkFG+92ODmh1q0DVYLGSiL/GDhKiVGKX1Xxs6e6PyG9gx2BLktGLhcjZXODhmWDBC2KAYZNCaALRAWbjDF/ih7r9VO8hzOWo9Z7H0TtRZEchvS1AUhnyoZFjvTtwwh4LI7pUZLi7Nv01FpdrG2zs4JeCKpJALFFEUQ/gjTPoaDPEH0wVGCAIvpTL0isuuM5NXumqH9clhsZwCxr9qlB2MkXvTAvqGIgtEeQgm4FdrvK240CZ3EaRmmMsFQRHkpZpWvTaQ6W4/h1OWyiYekdCHKvM850Ae1VYEtasdJ9sz3LD6DKF/1mFGgYmhN+WqGyPPu9bqvaZ4yCk8GEEqlm1z7xacrbJZz2kDevUi13ut0/BlizTkrIaI8h9FLzqSVHA8PQBtfc/voJl5BC9x5OOWbMUOJgTwfqUKIcKzYJhCWCk+a6oByy03qTs+6+TC0ciq4FWAZS5XFhtZMQrOv0Crhbqm3ycOk6U/vdWnV+XOsiMqBvktffnnIgShiqYs8F0SvqOk2q9MtKyJFIKGrDihq38a9GDhoZk/xBJv1kuNTlmD4LVx6vh7qQyDFWGroMYgOHig4bHLw6HEQuc7c0E9ON+HQjR3CS+J12lVAKoshXwlOLsMS2HgrJ0WjbzBI1zXzpsbncLrVH5pCVCYHVpfPKOtTI5wAtYuAlzRMW+UK27tNGZwiog9gCofcyCmN5eOUhlcnqI9V5OwINMa04KpeRkrXlm7gcQ+tVYcwJWXKl1sl193szqduhG6K+CeQwd51bsZw4S1LIj0GTyegkWg2FXIGlITNV0KVxMNQ3b+s95Y+nys4662kc/wIpgAwAIsjA+h+9GSJX3rmbjsd/jcQMe1g5xbG6GHSs+rPHjcuMpDKRkOUmag/wYgLDMdOsyjjqsdZuSbdhSLpQSMUqzXxyhUF4R0MDPq9w2IpWwhORmR2sCY8iO0taNiK6XpWto4NTIPino+eiGTxzy8txIj4pD8JcG21rze5QbsQAPtLzVTwVzSfJjI9hnkxrFpxo7VHdalHi4e9DV5UrBkEUho5GXr0BroBslLN9gHAQhgwucQh+WDyy+LV7qT1CgldzxO9kgeVsI+R8W8elezmAHCiWGzfhh5lw1zNZW+bbvVwHY14oxfakEsTXDhLe246yDPfOvgf8ArNKE/4fSOFpuoJK1wOJ/My+DOKjsgHPPqmxFGkQP9CmqU659lZALXwP86QFoDGvJId3LRc1brfjEbuMLibYGq8Q6GYEN5n24Qu7XttWoYismiNpx5PJC2gxsgxercO3glNevCHr90hPRsoMDzG/YFUCPzrJ3v8LNZ/45xag6c21RSk20DYkzps/ReGgDC16ao6biQy232yLpo05o5lF4/rNbeDx2kUCp6//46co7ZzkgQVCuOVNmvu025xwEV1W/SJM2QC6MINSG1NKEQ2PFzElzEo5cv+GceyTmEhXm89PRb0CpRMaVh8yRkc6tXIoEO63DxUBgnxxE7VxSp+G2B6WMTsXDX7dUA2QMiQW64oEuG2SRCNKNu+4IXboqhVayPh9tFq7MlRYpUGq9SLv/EnZzb8wkK0uZWzIJGxCAYdyJQv729YRrErqBPa/+CXIUiI2YO+5edaPZesp4g/3XxqK/eaWU/HNOzLvnkN47fqtO/u0NNUkchcv+tbaXW8wd1+4eCRC7wg5IwezXFIA0eFRKjqZ5G30vwoBv6909heB13aiZgrQK8VMxaEa75c64YVAVehfmsNpBzQzXteIYp38oCVTYdsmvFwjeBOxdzlapV4F3bhn1Vz9fx4vr1ASOaRPSR+gfd+Ya6XOXNMo9GvZ2UBDPulX2FSf58+Ii+3cq2cE/BqW5ab0ZRcFddy7OBLKyPEA4XkDFfZ2clcYyUepWATqHajhhAZCPbE8U/BsDi3J1T0kLhupqZyIh71552uvqYvja6ZAHfVX+dO1SU27R5eHHXcBuhnOtovLhm19cGTgcb1gcfZslo+y77c/qst9o6r3ore/HbQoi+5+DV/zxMoBO+Gu3kDhnwyiCt4WWZe3r6EX5+JtxCYUFsB+6MPN98o3PoFspAWbiZqU2mhUprWJlvaCJkm2aPLtBkVjtqS1hKDIfVGmEVGb7uWF4rmrqOWg5QKdy0ThbXQ5WCk/mRQ3GfgRXY4z2qzDgdJewPqxdtQSyGUD194WXZG1QJMjtCo8kfnvwtgZB5TQSOdJXTQYuVFKlhifYa3bGBxpCxgxQig/4/PoG1oZ0xMQmB1TNSoty0bysHv1dsQ2dNFTFDrPL4bLzeR+6+DbNEejasQ71mpqs2gV+Cj825APYwP/KB3has/iDzeZh59u/xn5wdeJMyKvbEuHxFaJ37WLLM/LMuiA13MzndJ8K4+NhOsdGkI3eFMtAR8RaBPMGEdplguvwDkSnsaWklpjVKwsDcgJoZVwKFL84SK4QHNuxwUNz2U3MfiG1ktgn1m+JE50O4P6HNRkcotTmYlkQeZb29iLXj+MP9yM+LFubVA8R4rQTHobfLpNKe79sV3lkhYdag+JHnTmED5dbQrVOkSsShbwfvIHoJrxHLjQ3F8i4hU728Bsr7vVZQ0SPnOAXHHImIsM8BQ8mbULZz6EsNJfl59F/VcWKhJDWM5zUrufw95fq7QMmyNguM41iTvBl9fBURf+aP5Ra6qgP0VXdYwVKfOqYa8nk+sZQ+YXB+WlYy29zsKKWZ5m3V1+nSGCD8pW0EHgB1jZ/VwQhWTxeg1zMNs3oMp8i3aUlBH2G4JqMUaVqmQ6435CaPz8UkSur7wC2naXQ3DmERR90n0vYbq/RtMgKkgxvegm+oitXTR6Zvj44DPh0jau6xCROsyKiX+2LPE4+9C3eEmNeFVmLS6Jqx2ba862841yTuCFTFmv8iqMEUbSfcPXRC+5IjNlKRY3Frn2UL46u/ozZL4IGa3m2qQSJ5sBFB+JeD0Ez/WKQc1teDrd9M4ZWh8DZB9mDPGjoof2/IMvU9Fz8idAAEighiOA+OhT2L5dKjWKqzT22nC3ComJqOPD6eRQHYjGbC6qV+HoRnTQayTUau7NqLZNjndP6CFZbO+PyFDpTnluj4PdMOijXjVydHd1O5F4+lEFl9K9H5TaWXEyeZaNBWrERLBM7fWXODh9ZnoyKeY2C0Ew4C8T8Thjie+Xzhg16GBkcwb5PqWmglLS3sSdxssPT/zT8iTFrKQWvGcQO1oZWd2KQ1AHHYre5Vz4nso0YRBKZuirzjQTR2KKsRLX06sdswGFjzdFmXvGUq6YUMdE0KgNLpBOMi7V/1GZ0RfC+Fq3uKEAlKveuYY8Lp+hIWGVTCPb2w+OlhzNeyHQuHMivNwZLMgZDFSpFarTj8bXG0DGcJ0Mv3UOHmWuje1C28/Lh6PJSCRKnhfCLvsJM5C9wBdCgIRZ4apPLYDt/P4NimicYHIaqjHgpVsaY2Ozx3nDWk5XsjCXJbfafhMociri3YHmisuZ621VVX1IfLA7koM1G+DK+sVDuM73fjBXHEC4l0ylg6y/ixbRnW/hZUS4LbEABF/+OH8uMwixEQ3BjWx6vdhhFTHUdtr/fS9KXD2SSsM/stoFr+vxh7LLJmtL95P4cftbKXTpRmz9pJc7WsQ33TMCuJaXRxe9YxddmRQRUXGHykr8VK00nb1BUrwa5eG1HkgIjNVFpPV+RLot5wnLEJwz2Aztm4L9gWgAC3gAINprraTAaoP4YXEJrAAAABlyjJNKrnIyCgT+LkHOqB1Vx63JUjP7f6u6Z9hxr09sJ+pQqfL4onuvYaM9eQveFGgjhzNWIj3pEWHZ/e2wSL0dPNaNSO0PgS6to135OpUd9eH8ZC/GgQl5+ptylHoD/MBG5+LLajHJq0sT1p1D7FlqNrTAAlEc0+l82njUt3RAAAMOwUjC/tS/WBn6TXF0AAG+HnxRtDqMl/DCMVjmLOuch0D49YKMwBdO66yGVEtC7lE9n+w4r69dwh5XVte+bOiE6dKHT28dgWxh/YSz4waliRkSjUQwCo3PDwHU5BxXIK93eEwqlFAqoRazvBgOHronRVvXSVBSfGIdYSkAAcZOe+ZvaLJi1Gd0zwYyjW4GOHIvs9fNXR7No0Bm/syofTe/3nfJUESVwoffvoyKVaiXnfDjl65qZcahIBiEjKkcHBiqFFxzCL8M1antgTUPc6+ClFxRY2YUui0l1bGgf42Ky1Hyp7ABDeeXMk8qMGVryJoLa4Ojj0lhRHIJuY1ixObcE8iVBY2m2vOrqIDAuXMnMzM2ZN/o6ZoWqfGPIjpOgMoupjhCKp2HrhTbQ1jh65/dfzqwIXTs9oP7fgtJ9ceWau+yVkUBUWvO4T2rMeOijfz4V0LEepCXQLCWzDC0YSR9txdGA5TmYdIyegHbHPmdjBrx/FiRnkDEbMKH7/o0GaE/IcJf5Y44uBmc3PxuR4LMRf+TJKuQyaBIUfoy/ZPy5729ejW/bJHucFXIK72Gv840zzvH5bTW1vm27+Gd70rqaCrdm2qiLh8XNAspTvfM4pab8hmbVT8EyoNhskrChwfu65Xu3JEQlTI6G1Pwt9LT5EeOW0el4uwjf03B7ZEATT1TaOqH2jNU/L2gN8NPI9MOU+7VhDR7TrtlTn1OgT6iWLBROTh/S1gMQI7yy6tsvew1KaXkyZVomCV4B6qABLgXJgxVjkdEPryVq4lJnShlBFe148sXNtSXCaEhWmqJPuAVYdhwp+MXJDEa3fq1njfTUMAAB2dgnARzDi7fMX5/1CtEIIOc9vhhDNwZrW1D5dwndSeVLwmlI44IjhMdyzCVu9RZMvTOOl+qvQ13XN25VMSQ6qBN0QwO4Ru/90+jVsgySzL1B4E60jT7OyKVyGWpbiQlDPj9p6aBqq6fa0Jigk6nSU6qwavJqJhb/qlvvnusHf0oHfJi5VWqNiLH2nLDAVCnq7y7w6S+aWHzaLeeJlrEBEzttQaGFcP7khAJynLx3B3dTJhkDXGudR3eYxiq/Jz8ZG36tyAUlY2swFIk6le3LYAyOz+VSnPnSsdjQSPTY0OOwIUQfeJES/QGsUaqgwSIG1iFxBpK1gtvumSdP8ibNhs9GKYIMPfrti3e2L2ksVnkvYaIyfNNSd7MJWMTT3gka9CvvM+nF5K3b80YJy+/qWyiTLD/sjgU4c2JDACfAijUwO0a7cPRZHgZIrr/4FUw7OKrceiN9R8klDLdNlhZQ3eTpTglZ5fMnALGej1e3U3HNEAbs7oK+5uiPxUr+dteieT+pOQ7drYFNlJo7UxoE07NX7Ot8qX21oGrtvVYWow7LM35yhAUVH0Tieb2PTkmqPt4KP1gyq0UKM5qd+pH8G3RunwEQmWYYdN9EPG6CozvVWdeqtjY5K6bIovzQDclBeJliNqE1GfwEs8h0KX2awWh3graucREr5xkoSo7vUaxttH35+x8dmsebIT8PFMrB5TyW16dfA3RAFEO6ocHG+kO8VcJPE6+88QAaV/ACqShLDTekvyvilz4ZAws2b+/vuARk0ErGgRuWee01gOjAkCBRbJksQYlBdEfVPRVorPtu7OWNlsIneGeBbeLESBEeHIsAMNmhO8hozEK4iunWGCXmI1Vro6rlA0jxgmUmYbIfTYB4mcfVJFXLKGon9GXUMF1a0O2LJKaVPlkYUN6zcqYWvHz/8QVU0qx2lEsvUIHktlKTEbRsGAUAZdNv0n43RwS48mVFStphB74DJGSDCPwmJ3Rl9AH+gBR5UZYuX4T8AAApXpqgrSRnFUuWUrS5Bv7iIiYz6z7qEbGAAXrJiXkt61W+ibegqHA5MqpYbZ/p5mltyG4MOa9SoYV60hqSPiHDvwz+OJtfA+ghM5A9JqSGesW3MxSPl07i8FHLPB6EJFdkdB3UO0D2QZdJNWzAF9yC7rnCjnsTxGxEHa8eTv45mGdh6eiA+Wm+opze33DvTGCTGaPtYSmKGDU50exqf8umrytKaajnyrHGIkxRS12nJ9BcCoScLXZcAFPJjBEdX1U6IKNAqA2C1XetB/iMbTPdn3xcDqwMNSBuB44CjcANZASy9BiWSmeCduAaNJp2mo0nuFkx/+GlGhAUn5WWIZRRTmzLI0K0BG9t4ZnKaBpNl53DorBJ4BmxAHvwKeLROfoF/xaOVDQX44X1ygbH2YZX3VTnLmzkQkWcgBdATXWmfKWmyugWX+/fQIs6ad6IQk2ahU++Xn3NNlA0Scouxi9/yGjfV93EyYTwZZJ/M0YPG7Ayx9xRCYEUk6KodRTcctl4aFb16THbTFRoZelbc0JUUh2j2ANrQFYMVYH6OcLT/n62okDNjsTuq5WR+iNkMnfA5+FT4moR05o/Q6Z53JYU96AARYzFeLaRqFmYzLJ9ZcRcZn7OnKF9+rjaN6LVTJYnFO+GfhAW62AyqlEVjTX1nBiBCY4eEVXXzLyRpUCDfnZu3R2+ABLaIZXZR06SoHUSpI0jhrQxtFgitrR5HD3bOwWRyiBEAN8wJSd5xsqNUoa4YYm0xk9wN6a2iBR5dmb9rn55FqATC4nqdPVh3QJp3/XhfJdcUKeGRkwbDSlZHR3KsSaNcSXucZ7yLkLRmCS0qh/am/1CEzZqT6q8P+ZuljNbstxcAesBRuA9J4KxNwPzJ8ZXHe8eqZjGIxgFaslp1J6TaJDy/i2+1BeGtJtvFa+is0T5zCFfVzH26+o8o8S2kzUX64IxQxe1l7Xf5YG4o3RqKrhIvv8nJBROpaUhcYWbwwc+5mOQTwa4hpCKiplhUdV+m9xWEdlQhqcKbjXqwoDAA7BJOwzokqakrWKf3QucjL88Q4MCch7yNSzZX7nKg0YPpR+hvVaXVmSSORS0MzOu6DYJz2AnxHzATOrY0h4DeXpa1HxeiJdzvJ6E7kwLlVR9+LxfXaMfNH1VtnEvrUulsGWSBJ44vGlLKZ3sQSeDdMzIr6dqNfo3YZyUWXWDJJvLcz/581JUIUQag9nrArSFE2gK+IK95ZuWTx7lQ8JU0MNTUZ2wuwYPJfqbJg4oCQ1Z6ThPtKsDklEzMR87fZvHfoAkMa89jvJ/DyIHtfnN739NyPbjxLQcXcCdaOSTuvviCpvxdVa8Z87yzktsxv0tBCAA1dTFJDuQ9f37kX8OHNG7tPL2BTw+6dLFEcoHfs8OW/1zRtr+8b5QExKyBg5+7+2JQ7bp2pIB4iy9a9IQ+YpU5u5on/s15ueS2phsh164aJGdIrZgs2Fx1uMet/CwcqlRbu0PgFleJxPS/0idzpsLbd3r1WKTDlFVNz9a25Kdi/IMhh44eviEtoap1X+P3KGfCR43dF4Sh2ltR0jdh0I11wD8JMkd7aCwzZieubMKIosi7HhbyfbNq+JBAF1DO3ovQ9gTQMsJfY1kJCofBi/DCGS2ZQkw0ac62yXzyjSi8LB8nlo1FXc7FeePC8dT3WXaowqU4R1FtRyBw4z8mtcuawcNLCAwbCFkmItoNhhUDENGnD2RVKjGJBB0d2b6yseSxFffCVcsxAHeeU255mUpT3Fi+1CtKN9Gaiv8sLSXwV62MSjq/q4iJBOp8dlHOLfkfl9sbgCSy/Lx5atgrpOQfsRGELVqoyPxqxW3tG0EA/LqFYZFE7LPbhmtA6pS8f4jwAAXb15GMkKS+PaYECMxDLbP4ZHEPcfLXixJfZaC9E3UFjtOsxJM8qYxhe7H0tkbVYUvtRdoe5/BUztK3rOr7Vlf9yxkwATqDh42JAAGbUsDvKL0DMYPGfhFXxXCPeZkkW7oIFnhprabCDWGNotUjFsXn9scfOZyxcR/JOQoE6seuXLaetdlq7qynKKYH8cRM9DkH8NRn2oRQaj4phV5+CjaEetpDqMba7rQYM2o3D1+whmZlQwoXSgAFfprbiDKqfmv+fsJ3vXuasy7p/XquifNCtTPTQ76BpUU09nAZiSZ5UxjC92PpbI2qwpfa+yxAVn1JMD/vE7N+J5AIW0AAAJb+pEY9/L+mEXP74IBlUV/nutUcR9B/VfXZK62ON4pXqLq5FPHSchqFts8ENTOKh4UBrCSx9tqQF64+gfkQFGo5EK4lijyD6nUvObBEac2VccVDgk9qAY+B8lB5A09C6SogOdglwHJYHoljcDMdxial63ryksTCf6FjEgMrO3eRYcKP5oW5s28Ch23sQImQZ5XqWxFqVHDHUtIy8kkNZczmmcF6mNB5Hoyb75CWkqwBFXxxGLYPLN/FuJ79KS4vfLy0Df5+k1Qyz3pnj4i7Ib8muFgf5noYIQqb6x7mIU40Oq5qEdzA1Z2XQ/74ig9QRNfAAo92qGIpId1KgyZdWUIwcN/QGibAsxcVSDJo/bQCbSNYE9j+IYog1lPpM5tp6UNlebPmXIxvPLzeMmflgly9V58EDaTgpcDEJJJfDa7IubrniZ7/D2FRelWjsA2hOX5CmzjYLvQUd6B/6ToFP0nGWqf8eYBcsiHGA77OCBsRhAKk/fnapdZvFdrBn3MjOAgDFkBMAD5xucneHq9zkCAIWsF2VLCzlYotPkSb0sOT4b4OeehqAiKO5pINl3gnjAgVqEDgl6BS3c8oJW9DfB2x9l2p20+lOPWLPFa2DXztc/gmO0PsxNIZTX0D64FjeQpWdk5Cg63uVwrmniSGa6Vh5KBZ0fl1jHPqDvzXr+EGdYQPMqzztngio5V1ST+iNw2yfMQ+0w7sH7qehWmeehCCo2szDpEmhzPRsYlz9Ebz+/krWCY37OKYLN5NCVo1IbgtNoWysnA+CJrKpQrhxMC8uY4Q/cHf0a01ocRw2vSYyv3iqHUci9yrMdAbStiCyNSR3MxfdFmtUX6V6VOAaeVr9vXZofUxGLEl60iArSjXFpXlNBiD1z0evKRW73a3DIavdQ2BFLtW0+wI4kpnzwMeeWmHqMPeg0HywZhyGUwBOyyB8aPD5xYQ6d4/J/eSfWBu3c90f/hLD4+m0qpWEXKc5eoJ1KKOyQaprDI2SDb1mQ/PPamKH/iaaD6bQDJn/gDh42KoXhCfTohuX6iDVQlRjeZ1/n7bHGFgpWvu2n0j/BwrSOhSYd2XIKbyUaqxy4C5Y1gG4y57PcQDUyuvNFNd+08lgNSTqgO1tXe4+Q25ScqVocEKP0oklpzhbukdW0a1Clrx/CbcTEa2A0AVieunEUp4QJnOeMsM6Y6+bYnty/1p2+Q3rF+paoLWR/xxUPe8/oaho3qadqf07Ra9IswWNYVnLTwjbl6ftrPrp4dOEEI2eCKt0YpBAayxgiYMHqEwjQQRgmyhRNeyR4s4OdugOxn/D3ZCAWMHJPgqEgcMfZJQV3AksVWaqD6kAFWJvzRAqwMPqAS34hG0ObvUczM3PtO9dMsj4PxPwoUYMOoT9Y1B/5vBWGw6+WqTXcjW9ag307okAzBrFtdbEq5zObuLadoHmFTB+JkiMljuAqjDcF987Z4ruOl8YOAicuVlUl9fAxjtErN+Fybh1Gzb0miSpHp2MmBVpwu91xeIjs4PtrYOxFNibQFmoQhUquqEfbMJNcNOCHU3h1N4sOk7NF06VAOY+IOVLUoxenhuvIGxiLF1NQMKrPwFli9zcKNJ7CYR/pfWDRt3cXjPwFWS/JJ6nmmm581Av/iVLAK4keqW9FpArhAkNAWdlO+CRxdhrbylp/Z5GrwJW6xVRSG9GVWtAN4N4hc2B0qjKFcjq1izjL22fAopWvlniRdjFJX2MSfNETIlE9M7R91aHmHKFg3NBTtcp9e5qymWFFix0hupGDnspQEr4hYwZjxZwc6f2CXymBo3CWOQMICoU0ACFLEYZK//u8uhvbBV1EmB0AxhYBzzDpn6J50n3OlwVLU1XqEKdC2YoT1yZMDoAv9HItMkHDSKJgg3grDYdY6zh6GOUzQ67NXApEPmifDdOZmnJBZpCUJMeBGE8+WksruN0MdCcrKo3BzhRWGRPsQdK7UTnLW4Wo0g3dO9DYqqnUKi3tztl3nC0p9fZROxCT63NV6aRFgOpupWgueZsdhuOXNivIW49XTbhTH4ljHwkzO5umAFXV3ntOL5ggFe5nK6KokKbJhijgQeZs2KMTXZ26pTqCvF7SBUhx6JW4gsXe1gCAD/4O69ySS1IAA0NdfVjw/GOdy/zc2S8wMCy6rAGdNdsJ1SlqrnKKKqe5g+UKv2AEF8yWqEVFptlU4wdl8cDqP3JSQby0TVYCmjPO7xPMG5LiIVbeV2SMMkUFUj3jAlI7veLnielAjNXev4KCZ04pLSQytJsmNxrMM0LgyOvLgv0bXv0VWJS6bIlUJpOsaAuHCGFj9K+3BJ65zrTkQHS9D9zEH3fZR1NC7wOjAzYR5tzPel6vFXfW5xoh6/pYahs/MlD9Py3O1zh+ivMdcmHo5mHqSzXrZBySOT4tP5cPVQRK7DxlZhgYVC4nHRNJ4rZGneUVVwxuBwZwqkO0nTdyKBMz8A+n8FVdRXnfBUDUvr+3wsAZyfKIZYlZr1v5ZHyy88fXRqV/w71sMLa8WXK4RX6gqmwVregLPR7DajKTncdMfU0as+L6aJxHHtFRk1X/nTmp4fnlw0uRkjEbMQhnJbdZdp2YjzvQIFLoGO8thD5CwFFl0eQ1T5mz0DMm62BAEsnmu0mMGXJcUgKUE+9Ro95zXoBWicM/LKjk90YBdRVyXNqE2+n2TWfg7jPaamIdyC9NZF12O93wEtK0y5o5DG0KNVOkiAjsTmCJXQwG/aH8aH26OlhfLsmENlNnKheRpQY7f20zRsSXXXaVa+2otCKkBTBSWkKI+lPeCoiuVkFokRpyMIPS6wPFkKuZ70D6bOthptKxzDs/MiY6zPz+a1QFVIxSiWNhEE03AKyM2NRgZKsStOJ+Ry90qTl0QIwVC3b6ajESzjDCDYuI4a8yMkkKetruGFi5IuEowJWrwctEkkOJ6E+e3A3/jgjkiHqTXYJFMncOCrDrwvf1WkOUkxyraFaFCcWta6Y4sPCYTBZRcSetfvbNe/AAsGUpvqqnNUaFO+gJhwwVxe2/oNix6SiEw0mtmhrqkQovVOLeJopinf1rlq6AE5krFgW6Igl/mLr0rU9Q23chl/l8Yhb75WfkOPtArlv9LzIO7aqZHrdXGoIElTM+w+/gWLW1H+vkoHTqmwAZYJP8M/u8JaWB9nOGqcSfCgDoW6OAXY8qJvoZnzNXcwXdrp0M3lwRt1vNvGY4mLdHE/rEBOX2EqTSLOMFB/Brr7PdpApRT5fEr65b8KtHfprAHJdkW/u5fSa6rgC4KplB1R3OdFQkXDh2WgJDZ2k/LxFK3zD5y/LnWpLAhlS5ulty+V58OLrsc9pK5X2f6/vkDzKaPMkN9VKFhkXhkHybYbF17ZxOv3ZRnqZeBPKn33CZmcWtc7WdDSrWAbR2QDXXkwtCwtj3c6voeEqydRCV9ByGogOHvsuIRTrs4u3iA+mJnIRYHJxI6Tc/D26P9mouNq+E3G2K6KYFdGZNidVBHFs602yysiXxvwF4FNKcJAalr2hM5q8nOqvhr8lQ7DbaqHTI37voyLCkdbKhmNlXz31KM3GaanyZBoIwCDrmoJIk6AcXz+3kTxlAJyAKbzFbRvWfbOCkHCcM8YKGu8DcXI6a3+b7rMHVs6lU8wuXd7njPyxGXUuvwIlealuoHq4y2GXtSyODt9dslxxZ2r9rvA6MhToektNJKMorpbI+l9Vr8PX94VV2CJ3Fn/XR30hhviq55MYOqxc4D99R97EHLX7CgH5PRirUJaUk7PqVbV5TDEHdNyLbBM8uNziiYD4CoxolhpjTd44AAAAAABLFUN9O3iMrZwMVKlTjQ1zAAJ7le3lckO6VR9kUOBkDewjPE1PBuJN+z9MysOy9/6qnI7Nk4M4l6H001g5LW3inrLTFVyFg2DQFgwbDpsP5/7jZjXPr7I+Qq8FEWvxzpuhZSSq6iDnPZMIvhgwOuX+GJ4VNisHhmpS8dPrXoDhAFM4Al1qSVmGZsI+Lm0zvbfYu9XL6SClW1mvRhCqSdCqPEWaubXREbFmsnJ8jtG8CVQHf4X3bp0RaIwegFQQQl+r+UthZSu58UGh8jtG8CVQHgJtnbp0PiVITKYB1IxfRVjUej9NnJJd9MAE8cK69YJIt6yOsoRbaq1cMUATAGfS8KP7XxsYUdlkRVrsKDhdeuBxk4IDv/mV2S7/o3W/r3EHNVCXZZcceMlXkUuZlXmvY42xspjyEa5I87UFWoHYqeuM3pSolCnZqahsxux79ls4VOhKiLfJ+voxPQUM7s4wwgPANEpEF7BJuDfyusfPNgxU2mPk+8KBOiCLhT8l6OCMT/SBIC9zsgyggiO/gbioZ5U30F/kPmYEx8MeYZujsCbHpTR8swnbVt9hSXJTaVg/ezAZDsrf0QoFf0+wvPGf+jPrKEkES25wy9zT5iIUsXD0qybgcIARvSe9Gijo195+uzgXjxE+nnnoO0vvuFoxw16OTRlG/lwSzeCiiy1YVFflsUg65CzdfP5JNQRMeKezXz4CQj5iNj5OITGwl7azrq5hgRwQY25uggS3CRNtgxUBov1N72jie2fA2XddsNiA3YhRlBR49qz76EWcI0fr6s+0hPhlV3ZMmpn9NZdM5velzNfX3xuOYu7KSy9QeUXnXELbx6mgiSqudCrM/1VELHxoMnfIZOOjSa3ohcKVaQCWzEyQaceQJhudjSpwo03yT/E45gW0OjrdQ8klbdkAxpbYRd86s8I6209QUQ05OJ/o0slwmJ63OnXqG/CA/IGzwCPRJ7+BckMsV7A7e/zlc/dPYUWdkdISabXg7F7dx1V8NyHoxQ9LvGAAS8iOP6beveXI6c+JwCp5+UEMQzoh69p1R4RdnArpPK8tXFHDjArqmApdPg2IvDMC9TbU127JFjhyf5rch0NboJJp2b01eczLqeFO0DN3k7n2M1cPYRUxVL76mw3Qclma8gN35PvvVBh5KrlA+ej0zLggbwV0i4yqap+tL+pTCzV6ze8SVTl4i1MOBXrJ/syaNUsRyFnbC/H9g5h/ndYxrPR1Ru+jfUXWbjeaex0Vvtn1JrF/XuPQZFKqJgbzhb7Vkwj4j2if1tjw1QZ3DU1mgHbnvPKHr9xnmr7oyRAJtANr9XHBXu3zkz1PA63qeoeDDO5R6P63vkT4zy+PHKCC+dc6e35/nu1X7VKJK3bCMHN/cZgpOlb0nEHuU2Q/qpdV+zhTfQDDrDjIYkREKxMtrpsAGxL8THGFZTtTRGH0UvRujloD2sO5ywZNpGo1+EXUu1Ee4Izn7YjomD32Beplqq7NRneblqHDkw/F62hUt3Y0YFSNilOJyDAoH70Oo5U1ZqOvgJ1gRzG7VRsBaJlxsvWd+GKUXmRznvQUpzQgXjNpL0q4LVX1x0dUvsV40I2Yy6riXlCtEdQlDsxp3VgeOzw01OH0paxiQy3HOs7iQYhhFpBhawgKAKrM3WoWdth+0RFXWCZO1Uam6PoG3dBI2rEclK8ezO8Px9bs6rgkI5sRyl4oZiWJ57+ZRatYoRcSLIWAHm5rdUCb1+zX/w+ZmhAHyKqxczjRH9fQTMWoJpAmQrn28/QNbExTnzMnGPsye5djZyhBDcb+pZ4nAe5B2jRjb4ERNgCQz1kSU2QzQgoDrcud1O4yclzfiCJUKP3OXYXIaaJNtILQokQngzBoceAWFthuHTg4dcs+GX6dLzqAMbRRoim002LSTK/hb4vezxQUGrMZ9VerbHRT/84TGDaNIO5GrVJCJ5/yKH+S2199DLHviIEsVmzGZd6hQBwYDyi18yACdZu7+L8Xf4q1XDJxPAwzlPihs1ENZn96zriZG0+3+TfNu0fuIpTqksBjIHUz1YezeoGpIGrGD/f5XADg1p1Me4AsNowjjBIz0jwxCCiYoCGgNsWsT4UGzVjaS9ywIEm0zlxENW5mz1DP22eTlCbZ/NOQtkMxs8A17nBXzOSygFIgDA7O+6FKcNkTZY64zuvEM5KVw5HRsEC1Tfgvtng6Mb2quAG0XgJvfG2hCqgUtc3w1fLplXOcIDfAFYVK1bcreTEdL5ho0DUtBG8hcEcqD+1tV0E/eEWlc7nMoNogu7fFLHmRRd23JMDmcSq7C63yz35WLHh92EjMXiAMUEKQf/PXXn6qVs/LbjVY40dFkRzEt5zyx4Na3tqfIFTP3XA722ImCV3kFA8Wd904aiWP7CABbh92p/Hj0XmXe1MNqLXFN3tUZ9syW9SrloobqRh10/vXviIr6cMUp+6Fsv/0Lf9E9fEyFomPsTzMlKIGfYx358R3K09j6ODUOefowkDCt1xBBwEXXmyZWznN9PDCkyJHo64xubvbXt6Ai0qBC4ARk1dyRyJ5kS6Y4Xp9WJNjvQFfQqigcGjpP825qC4RZTUrSN0EdZm7b3v16Swyqh0smk+891YFDhF/+0Lmukx9GUaJdi3hC8EzBOEVsLBoiJ3N/z6ia+qSc568LreOFZ6V0sFtFzCuMsAuKVyeKo8foKDnpsJYNYwHWGtzdh/Qnw7G0x+V9aMCyE5De5URMCTVj76Zbeg+uH0wiwgVTqDvsP3+Mv3iT3PBkIemuST/kRVzPcx/+iI6+aYMAY6YLvIjv1lepl2kfsb4U33We6f9Jzz6Oe8uAhnkSfthiNd8my7x5B2707+IsQ7dX/D7Yal0i4lb+gSPKVcfVcka+FfmOu35KXlbVyF5WQy00oFQAmyrYJhYJQtZOOn9g119V6F7w2XlxIyQaP+dHWMuABnm7TJkS62ADu6ZDIqH0MvPD5DGuHsYTkMsFD+AE+SPrEZfD/0CTU5fvXkUXirq9icN4G5J3V/PRsmEIW71wPqgxAumszrGNr+xA6MDQosvqObuiW4qWrCHyflDyDgEjVfrZ4HcMCth43s6BmlHQ+gUrX37yfFMB0j9dRo+h8/lOxwsovs0qwOdt8BBHOHFWsOt7tfPqtrV52Mosr+dm+WpbZlv7HJ+ZAmy3WB0Pkxfzs61QBnglgGZts6AxW9zaIfZYMrxKazY+1eMFNW9bB2Ahj/A3mQJ264F7fO4P8ZiCKYOUxphQ9ixmyTOQqEdDo6oGv54udNNJHC2Hbe9aac1tLfidnmXywJg2CVhwhchiaoCM2iSuJch4zi7kFIcRY57l9R/OKfcLg+drdogB54QSVFOC4WIlRUXvvhQjnpbIsMO+btD1JMKiyPG/P9l9AycpkRXTqBLgzahlcAaD4TYRIPP1VDSVEcMdVWukA7EBH9auC5uK9hDPvnP4n/29jNGi7jmHT98LcAEgOu0Fv1K+JYdKnJhHiZr0PttKnIkSKoqXCx599VDCbSYEnVie9o+fwlBzluwyzI4l6PecF3Vr1FHmGAmlSCMXS+vWwwVJ7HJtGzEisDtrDaZSc28DtueEd4uMh2bX8whdfN0sDsIPfDiOUCS2m8cVsJwBbkXrWqF2kO1G8C4/JfQr/+yYws2JoqgVk5Eobx7AIepfFayqiBqdheu98zDynqKW9V/iw78hz1mdohjuhK1qTiSUActgscqzV0jQCFt8IOyIdWvNgHSwGFzUneM1VUNmO7NkynhVd7cBgMQmZZRANdD8nTSKMxIF7XlfQIVpwn/LFI8ucXsyI0quqPbPrt0KGLi4GDfJjLnN6cU9+YwPY56Xvy7zufLNKmuLntm90xFayuy96HCWMxZaihwC1F15fwUh3ihDz9KPsjWvL70AeDn+DNyAAJkF0KNU73nvzFAJTAiTyMS4mdp0YdguUZBon3iKWtC2NnmPulrsEpQhH8XJ+72eg5LXAWcpS7BLG7vjyY1wlo9UaQuW20zGvKQNoom++1IkiKIHyYVN+YNsroQbD7v3yzcsRlOB3gm43TcZ/Z5/acXVGWJSYh1rPyBgvBNLkYsmdI8vHNHt0JvevVbXznra7sdYcmgzgOHXg9+wJT7kp6anFW7NOHvRYGAofA8bRrconobXYHS7TFJPNobrneywJ1Ee4JppJAwAodvODTDSvSfKrpRgTKH6YrJpfntjLCYYctf1eZMNfKqWIe4akLM6XdaYHy/M6ZG3fuc2/L12y1yuYtOVEfWnI0i5o+yOAXpMzXhdoQnY2CsyyosBuSvvvcCuq0bkGnsydrWeTrgW4SFBVRtFmh+AWKjFUqFbOgPyXTYO6sYeD1OH5AlOxgi0rVEoi2CJvoMnkMNzXj0lYmCndxbFpKZJWKDAscxHgDV2ChpRmt5X+AbXzGpc3FykfNwVwBtLUB5KCZYR2yL7suFdUzXKbNhYURM16ferLMnY1JdS8+SyF1yOndJfpSWusmQi6eUryox/ejgsV7T0kJ40V5t/Hhj4dfuPcKzg1jNXkdicPhHTXPVUKoqsjMj2ZjBmXByo6AczomlH+0dz9wOrtsLFvxqzf4qEq90HQQ5eUlSLSxnWGZD2J+Y2d9GlfaJ/rotHxWXUMIIAATqOy34ILOgj9eXsYWliige8VHXNGXKjEis9FT1FGe1wieWjbTQF4KIBatCHb4K32iqMHBVxq/6gwNObpcOGLD4qccsQSeiDqctRxX0Eh6+Gd63oh6ntgmP3ZsOWuc1ziAnEbCkCDOs1FOXVzcl9bbQjZsocqbetQV6dn17x6z0lELpEMKJ6oAOOllMPESp5X0+Y7vjsztvBpK4YP/k90P7K/L0lQnUxNkIN/JsmdtQpBsAovLkT5uo3UIqB2lN+tlQQFEipytV9U0E1Ajz6bwaWFXP+9uAuxrHk3GqfbX94OHPeA8FLuJ99FLA0kNoacr0OZQnDRNhMrP7jX43rSGbwe0/DIVvuQhV9MLdwfqPsBRCyHW4k0tsabRQt/1VNk1ykoKzC5gRq9dvb038e/5i6A+iK723U9JrCTJ8XuJVCnB+WeBP8kQ5NyH7MV/kO9DhTBi33fCz9aRKIgws5g+ebct9rPvPQDZqYPOd2Hv7W9BwLGJmEWi30cOyuxAtF7eSOclrLayMdzXpjBJ87/kKv9D/mm/C3wiooa2IOZbDPuaScIjIrIiQqLwimPsQRU/eGmbpIhzusNAROWwMqPW1P/hLvJ0kTemh9ebXKkvFbbYshOou9Wb2jUJfGSiQiAq8DLDGl7wiBVhi0wsU1WICBz9rWQ5KpWlK35XUqAGBsbC4iJF/5kvRwXUbwNMP2QU+KsjFkNywzLD0wxEIyOLRrPYcD9msljd9SIgarRcnJMx/PlzVtzvcvszUNnB6FQ/Ja8qubtGPvLx+3II+88ch53P4frzAHDo709QcX3uuyULCJzjyIL4SzwwkCM++njCOzWKwvtr3MEZ3N2fIpdmauLHLlAP3oDjr4X5N14YOCjDtBqI0mWslxt2wx5RCMqRMqu+xBvnmukHDdxLvIIpPC4n9v1dCXnp95uRJLHd3T3JkweMyfDvJRFZb4VUixsU+jhflihXQMogB0A3Wiu2vph75Q0EylGGJ4il8p8mYqSsyhqd3g9b0dxLT/tW4cGbd0GxrfpVWwD7oL+XhEuD0zJhMwcCoSJfLBxpzGSIKXloYVLLk04gRvK1GkIrlh794ZJfw6KBMgt2VCq1fpmAHfOzQ8JmX7Tp2HTMfWZ0ct3DgMV7dznG40lYyy2N23i900CJplmQT8LvNBu+NuSdP54Jt298vVvLtWwq0KuQA+VAHfcaUJDNNi3l7PNtmOOfwYGOgmaSRAempkKDgXsbQJzjxABQfQI6rn4a8whEgZ7TDNJY1++Dq0TTw1ixV/WFwxvSGi1mCCuhy/RHLrCm/h8f3lLgiUXwRkDMTTgNdm80x2CxIq5oNj+UFKgcuVrpyfT8osOFpupZMXa+GfALHUiHGswiH8suOmvES4GL+T1SPRKEflmfMS7tu2e4GAMatdC8NhKZpPe3ricx0onPpujfhhFnWmAM6jgJPy4Us6SFrzBfuJsTm6TMukDkxcyBOIZ4/LUhEirZEhFFvnvTtyHThkE/MqhGx2OgltLnnDfUv4SJkFaX/X79pDXh6eR47n6wWFM5dSxgSqb4LSKvwN5vsiwqCYaUTT2PPCgNdUL7e4Of2m+6ZNiyGEey8gJ2OK+sxsUrmyX9+TzLsxCGHTxuuFq6qAo5EIkpZyAtZDERZ58nYPSa3rQSWDSaUJ8DPY+j9Nu9rvi0gVPVH5BokC066FO7lnraCiA3NUFydgG2o+ffO0m+F3ax2Btm/en53BE0+ibsF9i18mW0k6VQW+jiGra5xoQkRHgQ70NCZN/PnymhCyn2GjKWVdwf6fMaqrW7JY59V2S/E0Z5qPazJoEDdtMyq14zUb0pWRiUpmiBCD2/hmpbhfvT/UfjD5tdB5MrWqyvgCQb60KO+9sDlHI9JaQQuOe8UnuYVjVLWx7N17IzLQTi0+g/JPpmbdWt8nYMKzulpBr05tDLejRUHAVeFb07EFg68rZxfp1G5JhOu5PbN5lJtx8Gt2nwahpNOqAvvh5xvIsThwY5Ye76O+fTTD+XH27xGlO5/Ako0JberOqFpVLQAIQZlfk5gzPer4RNeEoXwS4dz7wUq9HmBhqWV9SljsB91PRnEriqcUfP4bu25EZBxIfOrkk/KveBNWwr/fbFoCkc+HS/qUox7HzlugKSgz6vqs+iX1jEPpuUd9kObIWUfIaPOqS/swBBJUrHCY7PyeczYv8k+FPgUr8v1COo0MYK1Uv70Khupd6gSFExvaaYqoapiLV6/50T55fvzynm/wIm6Rqx402Qv3txRQ+kWMXgkBGUOL3KYgycJknq4it9BjULwos3Y6+Gzf0qYLG1oiikl4R/B5s2iWxOhNnTdtv7FeDEiaSYEGmfXhnB6PzjV42ccYFow+vLBx20UnoQKp6wfyeUzOsF/NJ5qpUKNb8RI2SE9RTwidg8iWWZ8KdPBHCUjrY18fOQ8hXVXC2OwM3If8C9+zaLpxXRKmMTm842UPIs9N/BO/0oFBjRjyxVt2B0sQ/wyPRyzlQ7FopaA6joAfLO8+BaUkIFjbM8WdHJT8Bka0TV8xLzfAZwMfVoW4NzoCtCghcTzTKouI4pppausdlVyvdK85kH/KDn5rF3BZUFU6VcKsxA8NClQVHaNE3miGwK9ckuBr35uUHxYbVic/j3eK/NPO5yWqNOa8ClQ14sYn9NagpHAFXN7Pf9vH3RanETw8bvwBsvGalQNn80MUPTQZIXmiNRECQ6y9t0ix3LSdBf8/PVO5UtZP3jESwwb72wCH7yTS0WWzsmgkhMPs1PO1hkehaHRlHSjZx3mTs+tdfJnHLxh67ukXqN13Y0Z8Qgo/4ArQGB6I47tCh/ROgKtgtM4LgWCCyrwfEaptqaeLH28sQepW38ntoXlVJX59YA+0W6sFPh7DXilpBTjho1lIx2kbrHM0Bphk4ivK46AE0i6qn1SenXMBtKMSXMKVzpXc9TWGQ3fdQVZlc56ISBqWLWCVBiGixSMQQ7BdImN5x3zksOAzYhEKOBNzgGjqMTnJ+N/CD7LYprDZ/BIt3WSEZ2huF3qPbqOAaNZzbnOvN/IcQmKKR5Ll47R9zYkW22pjTkVuGZ1T5VbMUflViiZHOI8EHU3KchLRXoCpfJ1Q2Nd6tE2Vlf/Z6ZjY+jUz0fAY4BQuuawRNUji1ewQcPkHsB6Jtc6rdsHBS5XxNU8aN/l15+Q1/D12mK7G9np/7Mnvnjs9MHiNYOmRcxQT+cQ1Lw7Fh7S4fbrpYsZfrecKnfBU9MYwa7SSGmKZdIA3YDkZjGmb4RF/5FtjbAj3hN5UHPqfod6sQAr2AlbF1v5AJQyq5FPoo38O++hVZqx/hYnjeR5+hc5ubv//NjyVFUDhfgjKC0JQknXAb6zGK2kygAsY2A4pL+QWtUuyFXwtYgyoV+mL4malfqMUTgOe7J8ivFp+s8bWq7WHJ245VbsbACIEmZfwRCNmB2hStsuPY2kJKxZANlmS1qFZjS75oGmTKVoa3ZRJLlo1gwVzH0VL7NmpjKM8HLoeLszOp77saARYPL/WV/xPZThEmtAgSlPKNSshWUimadSRT3eI/2wcKQaN/AzA6Ik2Sv2l7QqFeQEOJg96RG/QwgOBvRyMaj3qOqft9usKP807B+K+xGPc8zKAgLJTc4zUTV0VCvqKxRx6LKJ+BI4SrwbTvwIyuRyEya8CaIVJzURl3uI3SNTekeaOXfmCFVbAQvXG656Doa8zuGSSynEsvvHabbVMEkmsRmpYy3hXZsdWIsGNz0s+Ngyr3GRkhioDcFUNJ8mqKRaRhEJSKrE/y/hucZHw7rXXeLDWmAGxxLSr7WqSu0NaRIYYOOaYvllt/DWrmzymcs1nbL1Im3ObKnDQ4zh5DLW1OMN5aCCS2Q0lujIWFJWJ3Qa3zDwzCrukvlmp0vp18fllOXN78Pt2Z7xZrTb9GVhZDWS7izs3EaWq9nDNxTyL+TqHYvP2ZbAgZF4Zezay85HJRLniT7T0Tp339g+UtXqHudJeIijes0pAmWfpr+p3D3ElgQma9GB7uj+krb5dP+jYhBbFd+s4XNqY0dE13wCO4THJVYUbXYTyIs5ap/EuWOaVvrcmNy8i82IJm4X01xzyRB7wHi3e+SL4q4cOnK3ZfvXeLXx6Lo7leKQZCxPzLUgM7aQ2pMBlYursurUrCROyQpLbYtragqihO8D9/cqL5pbUpmfpQeNlzvkiXzAB7bdz5XA/bI2mVsp3jIIK/ZaAhrrEDkh5R2aztKV0RfChAO0qdeqMq3PMHpWdaEGUNS0jW3QodytTCMOQbRVAGEaVbS2DNJrTrmQumCNiLZ1cEwTjWsJ0TTi7AdqMPQ4v5px1zZtV7cyxeyYkCZtxuHt50l0Wv6gF0d/B1hYa8Vl8AkH2YFIuqhTli5Rc4KB5B5zGClfhz8rhBwQuTOlzPtP7YG/uWgeRHaEPEnelKxga+bypuljQqnx+uLAXRLksAJtuxUhnBQ3pA8ri/TDZlF8IZDitZs38XJ0gwYN4lOxsPx7xW8UZlQatuxRW/pIm5YFpAzoRzq65G0HGP/ssMh9KQ6jZWehwSiz2UC/5iaGn7a+lhfCuea5eVO/Py+ghEgoidq5hOngr8zkkuozaa36D5NZRgcRVqSi7n12fMmoyFOgbesJxuvK9sdofrFTZtEV2ovpJI3WCcGyAsUS+Zzfkrepor291EtjCeUsrd8dD6uWuJu4TH+F0spbi2XB2oPrajLrld1/fIPftELmpk4CnNV3G1zWSPkl+cfg5tAAdjVMwvS/fKloEoWijy6wkWIEp8H6RG3eVy8dL6ka1/sSN46Ij0m3uFMhm2I4JXi/Z6IDfsLcVFuj0xn0u6rmRJZ06J07gAlbdSdCIguLGu/eWojg9BvN6YjXaq6FfUHFyws/LoneLf7/wjFyjo1cNPu56rcMWsHuv65wG+cKTNItsQ1PR568IYGSu3uNFLxmsqKwxshfbntcHWJ1ioWtyyjcabGJNGa6WT+iGK0sippUUHFoL1WipRRT34dpTqNjB9qXuVqo/XklyOHK0KUDQFzUEkbcSFbs+LiGLI7I+NpYYSr3SOOMYflHMVLImhHj5NIcDrwugVWDK41/YQkLwNYUtr3RCXZNulXq3HXtOuFqhAVK4PchMGYHJaA8eIZg1tbIkPoCTGPRa36xIFx9DWXTtTv45iCReONpEtS8PKSm7tDRRFz+9qwj/Qy4AtVUjyXTARP7ZFRkb8eskL+VSwQr/27DCZilmGQeg/NTEVyOUe9YontwzGvQc7WSyHDE4DvX176iHvq+O7K4IIBYbvIEivdWxBJSBVUpE4gi5LcuouNvxhqm8dmK16wgGe8Ygz2mjG7yr7VnJpIeOgAx9Hpl38UK3mYL+bDtlXkd4XIQxQI8sBbCXO20+Yku4lbYsp+FuXDNyRMt1V3K+zXHEWwj6EbNyZXfZPMjymgX20Shp4HiWUdEwkotngvLMzkbZqDBSv0hZZC64WSc4dg53V9yDbPQiE+vZu230tivfu+KMlHf1tzTwLX31UMXlQ4ZJYtkddlRqvRodNL8rVXkGEG8Utp8e3zzJFbfaOsQ/Ic7QVYen0sg7YjnabwPIRDPf205KK8c5Zkw+qaRSrEmW+0WIQFlA/a0cj3Ca3MVrj2qxit0tSMLxXQAlfUheM0zxdSaN749mp/YsGE3/sTi4DJdK5E2ergarVDtmZLIQhitjzFkbdZNlb4puhxyNrbI+/HeoBmbqoOhfrDaiWLR2DdmnBfotxzfeudcyQt7Wc55buJql5CPVK4lBF2xK/9OTBMCRjw99bP0IikLo605OON7WZoxW6jjF9uNuDAGDlGAZudEx9cOdWuMJyg3sM6KGA6Dl+Acuv3VV94u2yhIL5PdSpKaGmCLIOo8riw8vNBpnxooNcv9WccZ+ZWAL5OH2SZ5BGaPJPfvcTpbqAYz92wEzrAX5/rMJwm12OeqGLapz4WCAa1Xls1p9Fcov2ISrA0upW+KwiQA3GLEd6V+ZDJT3hzppFcH+WzITct30h3t01QhfBrBDogdZjKwPmBzwAPBcsAWDu39gecUfo1rFrz1rNvklLNRnmClRBrukMwe5hpSvKLRG6p0I6cIQe0FA8iRWgIMZVeMtUIPLb5DhaDhRCVNuGaAS5lbO8KbdyGV2ZlLl2G10/CNqR8xbL1uWJtqjUmyCswRnIZEr3oZKcVc56lfYCtkX26kCCNVgWsMWZ1Qphhd6IfVcBVxmLjnPNonfy2cKvqnUcb3vrE9xAEdw70Q+dvoMAXASKZw2w9dadrrLTrb2NOY1xY5J2KZJ/yEnjQyLd4l++QyK+7wkiJ78lqwU6ejnR8I7OegR8HYl851smwgFCuevtkpBuG5PScnqcumvzubt3/Ep4AU7/dFkvfd8z0rGOXxkTWmtsKbvzO9JHeDNJa2ruIr1FIa4SHotX/PTPWS8SzBZ3n8qUvC2GoowTQoTo1GH72Z/uPX1Ix6BQTOh24eDd42FZ6HG0maifhxKgiHjScLEm1cuv2p7MJ2PcRIyGbMS6GmX+iQxR9RgbtDuOZboIuYTslj0QI/y7Tobf27+nSTEbcXYNc6rIC92N1EK4EiCjYZ+4tbXtHpe3e3anxKW2ZxKyGSuQ99tTm6XA7W/jXUHMbVZvaE5TC8wwU7bWQkkEsSsIPo2gKoNXI0NpX+Ytyqu5s2BQOljw4djRWCPKHVGVpT9B/B39zaesXYweT9Zxd2MIZgRzipsyi8VzFXlhgvofzuhducyynCpvwYYf6NyTWa3ZiGN4Sw0s0LqY047rxjW6l1MqPyLQ++rSJA3jDuS0q3s0dyZ7ztbBEkq7KdyoERUOtU5lZGFIG7AUS2JcXoTz6RDMPkU3Bdrtn83jUgpwEuz6dpwtBpQbpS7Rav/BnhnOoBUMcGquIz0ff45x9M104bS60U2KXmfkKSU1j+imtzV7IrtA0o4jiGRJi1CS3yGW6eak6gnOrTRAZpbZ8wWYJRfA4ePNccEdyZkUxIK0biH67R2t+405FFS4TbncBtZjter0iIUsB2Sel6RXfhvPkWigLsTOAIF+dR1TVAUytCLuEC0wt/g5vBVG4ceIJWJ7kBHQn1UL4fbHk/xZgxQz3T8Yu8avyEok2lK01KkOByanf0iLejLbcLOSnmGTM4JuekRYBj4lnpOQvlh44DOBY68ix7vVmmwSEQpMa5/pXe3GfdEIrDWCtj5ESxNmkqe7zjrysyRTVBpvyxNcKQ47RYXA4+j1QEAfj6RzEtP7AjYTt9geLMsUcZV3pGnFOOBK250+Mo9s8olLyediRhkoGJAENmOVpLpV2mv3tSpXjLSdfUWRNz7wzfKAHu42+cMoD2DhybQx/ztjecgxIj6zm3VePmblPwBIVkwG7AHGp35w/PxLdppkqE++u6MpskbegVia3/Yl5fd22Xxnvd9MFmGsME1mu8lSkzraiKrDee6L2VzJKbaNzNujYXbXOYXZYsEsyArYi7Il7eSi40/EzuwoFaDYtFc9aJ7srrLI2FmVQcOPNG+hhWdvU/grYhVXvoWFm0vU1BKa5wtIzcpqliwVMhafMzKXkJxin+HMlsgZKGpP/xTmVC0tsxj+vNW6kPI3PTu5U1RZpadLGlW8GG4i7tSxFU0T9dmwMWCVVbzhxN0o3MOk3Wt54hrwOplKjKVgN198i20sL+oOFoFRZj71/PCga5Bi0VQUaLEZH6ssNDCNA2PfyUTeuj9/s1hW0mu+9RbGx7IIFUJ+/pHdbFRsqNZAJBPXyo+YnFf9CkUF7BR/LxmWpE0Z/ZHIF+6Y0SeawTeCdB0IfPR9uxTpYAmPz72eK1TOkdOUwj0bBiZK1yYjqwD+7FsiQN3UXzma6X+hQaWMJup5gzIZcnR3GPdy0o1YFd6hU3t5kcr66x0mydJQ7VkoeeZbCbuSdN2HdHfcfMnT8YgcDPamwMVss0F3Kwb58JZQsvobXoL2AAK6qAC1xHM6NCYp7L+57i43BfuM9KCoQMGig/qBhRswWj19xVjvJJnoUOxNlWfWZpXsAUtUC9adqlSTyI6PJhX9lZCwEKDvRgLRFK/rgq7ekXnIm9JmkrprTMSTU+pxZr676LYEbUcGzwKH4OTnACj36PLcfp7fHKGeDsAuYJFEGZg2NmD5+jOqsCd+diFZ7PQ5w1JfsUJrVOxu+vC2eVVZWYhYIHPdtRegshzBMvQOGyJ01C3XkexJ7p0hHMe/J0EXTNHVocp6MviDXFZNq6Z1x13ELCTlCjftsVMsutita+TPrzrgChZcyC7VR0DNnfPqjUTIr6NoS8tqX9ydELsDUgQujKG0xVKhYfe2hyxLEuQPcDMCaDbzbQ4J3RsrctaZFfIvHG6RL6uXvotyCOdIduR9fa8u1zIXuuvkr5r4sNBI4n6Ofci+z2jK4aWvmTu5Q+IiFYoJMTQH0biAG6OHewyOAIsPebYvcKiFHEDikPUyhP67pRS87FwDQKBmpllaRQ8PUTFqlGiI2widldlU+vOgQ3UrWvDMB5g1vtjCbDpi56V4DnMntjOyY0R5K0fveAdz84hlu5QKncUF+Y9nFygabkEmJ+CunXWdPjLlruKJ5QvJNLr/RfBHuuFvMdOrAnZnvp7t2JMkku4Bdtkf7IBiKCfCttIO5dHg3gDjlLrIm+El9vsr8QY/65/v9oOWb0KunbAiNzoHS7Gs7aHrpGInx+bLO2tWST13nw/7tUb7zk76fT6e3BWVSpKX7ZOWUTwSpaYIDhvVtrKCAoJbK7g1nmMC/juu9E3CvLgSqbBT6UxgFYlEOQJFO1w4PxigP+fEHjvma8jShMHe/fUj7/s2g7QRf07Thbn8o8Y51H4NzhILlgl6cemjnrN5G4H0F65HhtoLzHd9or9H0ECLnJ8D2kQNUp7g5dgi2PvHmWq42/1vxtGhSYtctgQlMoyuonL+QSwYTcb5NOihVhurIEvFJLGX8Lt2eE4nz0ZOn4GFL2tx8joeGmSHJr1S/eNW+IRpYZiiN1U0JYseybrNtAh7mjj6IEI4eQOYKHAUx+ZznzO0tSE8h8BsLmb51vKt4vyErlpdRP7M2mf07gOIGamUDvx55aeUUvKn4fmFZIURwasyTJoEQcgleBcGy87mjLWVxBBgx554z3dRJIcg32dFOFML5Qh2T3+Sjd9gxfp9B/ShEjS0SzE9P9Y5WC5pmhyZQFuT6wstBrV26FLhrCag6QhlvRheDVrcINw1P7RisR1lsJiMw1/PsaoCPNFBjmdNF1ZYpqG1EZc1Y1vVzege+SSvDuCANFd+Hp6J/1Kkzg0j1bxEB/imCQEVMWzuYBwjv/TUZCUeTE3jkRnADjch7f3lN7/dNn7iwSs6O8p5Rc4ImgqicvicDD529GfqWh/73JFfgzsSX84dHuXN/fv54WJW9DmargMey+LvNlk9wjYCPq0hkrmQf0xkdt326f79J7jiRqaMRRv5q5XYD+G61NId7gpg5JVTpD1zwNpAFxhmJeAS6rcun1Z2d/UP5JJQLsI1tgrCVdE/68kIVEJ8/oH7aKC87UqY9pKOJswBehSOFzsUhbxZdTBQK6BwenEZ1uwOvfkz5Z3kxlOR30wtKHBzbfOfxLNSNO3pFNXTkxuMzcw++32GABKcMeFgJB6vcZzvbGHwP63IJzsvBmHYCBJKAzn4F22yWNAEuk9opfuRQ2Y9PJanO0dBeOMMlGytKAl95MH8fO2Y8p0kHaGMvy2KyToYzKdItHh9Fc0KfqgNgDqXVK94Wk7L3EdCltWlbSK6YfqpO0shf5dZ8m8bdSqfXCC5Ran2fvSFoeqAmUj1K+/RcCR8iY2S+ua0ptLZMV+tSSRRCu4LILgST9xujVaBkjBcH/DHWOGgJTGNuL+WKjjyDGI0aPJ52NzGlE8cG04mHLrHAfQhM9l0h1xeNZv7EkVXZaacVoZ0UZjv/lahpupnhnSNv4XJCe6qpe3pUUNyUpDxu40DiOil9XB4V2cWOzyhflbPpNUtOmxh9PjiQs6c3XkcYXEPWkTlfe9MCoVvF8YZzMYp2FhoK4SRAK2rCYXWw1pJgOgkOUVsj5KdwaIp/wChzR98S/kKsSE7j4UCOKXf3jMp7SsIc9qAl6n3ollKrMSATw8TAI0TKm7MYY0pKJ6X8Dhos1QgUAjU/7NIEECZmgfUJosuCP0+triyNoI5yFzovfKBrJoqneKR4nVmhyg8JEWAPW3mMTHm3LPJJ2B4SuqDm2CDUeFEcWe6De74yrZXOszwi+41FyL/QjdMrC/oONoAfNLjszXQI+hJr3PNusD3yDW/P4nKtTs1JnVb2orIGDX6j8MGKCmoEq4bVHTzs3l0LwgBK9zwxk3420T5Heqds/Hq+NifHLqr1A/bHMraS5PODVzGaGHK8A5n0tmL6Jd/M6mxSxkc6qC3GK1cxBwf/QUFaU59b8491OjCocLRMoxSGdIiS7WK0EsbN9atsYl4Y0Z+zRFoBhydTu9z/fEjs0uwk4BLI98R6Bna/xoO3fRssayWohBTRLJQkczy/eRwwpao5+Vq1uXf94MUiFg8E+59WhVEYvW/vFfPJwe/elWTEwYklgGSvrcFbd1pazv9BeS/xwjdzgUmgmwDUa09MmWygA+MYRhF9CTlC8Nd+DBlzpgsUAHZYto6X51F+u5Bj+TL9GCmZDizD/Uj3661jvjutl5ybiciHj24JCab/VoghjdyskaDkXck/nPBS7TivtOd67ddzkbdRItAOvvDfMUORlVhfLxzOEm4ikFO83KDecKNDu0OgmJtKqeCqj+C5PmoxYhHYOVvTO4HqhHNh/ucYbXCIIOM9HRFA1Kx5K+5Um0o4dOeELkeun9mrer8x4qWCKNXBA7CTfRHHo4YrzmXB6nD0jPKwmA830xMKAubDPCKvPTFDPphGcRfLwgZZPSV7urBo4m9scSUIMV5w8ZcP2vu5Hw/8APoEhHXDMBxWUhr95q2FHLBf6S0tNcAfkIBdxif2rNmk9OQaeInNs2ccdLW9XSKBaLYiPO6rQ23pwymF8uuGT3Y10PajTSHmyBbFiKFnofmPpbbkjHXelhmfLWduVAfRvx2K0jElkvpY2EvdKXdaLVWAYsVjCBV713KfGN7xlbuk92GfymUu88h1Vg+qcb8Kz9VhDVBuv5ysufK7OteYnpkcidNlL61FKrzUf8IssgvLOY9jAW9DqCzZ9hQtm3Bf9EcmHvLj6uNNfc9/kpQC8ZYrlZWcsdd8q277fXXolt4ID4GmD1noRpJmSjDlSZNzYA296281NFVdealRVKCm5aG60V9Z6D7u7ofvPtRfxrrwPHWxSfi8CLDDuxVHNDUk9MlZfhirB9J+G9ZEeruLTNf/TYcpAdYs+0yvIuJj34O3Ee0XD1ntIG8A7IaQl8c/0AhMtyoKOPEaz6nvDAAzW5Gr07lww4ztB0GGwSV9pzP2xOy/LUb39yXgHF8yhdwnC1pWwwGM8KwxsegqkqGshYIw0qwhOBmd9BD2IJKfCgNWzrTC7Gre04XhrKT8YRDrF1+qIHndlTMrOkKF2wM+BbeffoxCKzZ+LKIGgh/EMlN+7cRE6Y9/iMCrlRYKkXdI8CZeT9umdC+BZHDbMYpSXDlkeZ51atqI9VBShwmDG6utkGhE5iuWv8wARcdEcV65XOJZ4UB9DT8S6ve555gHoM1FZvgTlaniG22hSZ6kbGefFeR6bsmsszZ5VospBAyj4HynA0IvryT79nAn4fdWujAD408ErPHn/bUg1M2eQChSaKZ5vkc/IXg+TfjmNFxEKl88nKObyw5ztBzVwaM1kLFVYJZ72LM7PYSaiNcSx6cko0DOY/FT4F37lUvC5IlcmjNHf6Kg5+3nVfjLMqiuk1d97yC0tdC0te4bcxiUB9uqjgTUhz6d9oW1TBmxiN3KcrqC72KKZTiC7piMQgYQhBThN8TnRoYm/eGglkH80JcdtfEJayYqcp8hEIJUI9gH1DekBAsM0xdo7ZE+ITPbsvEJfvIwu9/rhOn8lhclJg/7AzlRz3h3Eo59xIydJIjL3NAPAbAZGMsbq18D7Z5rdmzQBAR7hGLoA7jQ4PMYYVewqVbsCAfprZjjCkkguXk4hh26QUayFesXY7cB5l7gGMTaxa03K7TkIFdUpWg70HNTtA6j7QkzXX772L6gPdStdLaQi2l6Zx4v37v043ZpeQ29ccrOxzkoWIFfPrmcrcbNhGBWX1NqSZTIMdJEJ3DiD8XgmIFlySw+JbXeODgjN32P+Q4yJsXrFD8l++xPgfGtb05pKC5W1KxTaRse1q9gCimz/bGhuaNEwYFmGY3slziuRlQkIuyVN+lGQP+Gv5D+4VfQQh8vpwF6uttlGRzDlASYoz4kYb/eV3d60CslPrJmLR83351223KKxNYSgcQoK/MlesIbYlEqhd+q/t963eUHb9zYBbjJze3UoaNQh2V716uw7p8QsjP8gE7/EXDficL794r/5+v3ItEC3rx3m/T3cdyNVvo7qcz41+oSdGiM9JCWi8XVtaHcDYks1P4wou5H8sqIZ49F0WjEXuwu6D1Non0dwPGp8ItPYLdv7W6wN/7fL49oLEnpVEU+8jKOi9vK8vg2sjWxY245L+WVBfTw7c8zYtEk3jEQE3xZSbDjXhm7mEEUxLh2pOLE2mCzAEKfVe7Wrren4tnRMg7EYFWL6YI/03+GnHcZlqaWkKmNOt+Fi+04LQECnaYKE5tvCJd4fGRIBX5ttcpVPJfoETbWQ3d5G7+e/gYyUSJ8PSFE6U/0jdWN+LcoAOYaAGvk7u7901Gix3+T3mZ8z50Pjl3DHLX+VkIANQMJiGdVkshX/GrbtzDlz4kqLvvRKM6YQbljXMc0cIpFyzMWOItSRV7kFkaZAH2yszSDp+gLqCk2ayDan92Aj81GaAp4Ivy3S10gotGexT0IDwvnBAnjixXE3mQdWTyXBJyaaT6OSM+JrWH8expgJl+icwv3zbkPBO9ROVxYiWk+Z3W31L6XWcsSG9AXIyniwmy/Osm/XnMLg8Jc5vAKJATvsEaSDj3W6+SmcTqwB9qIsB3V8/VIrWGWHISxhIt0yUMI7KcjwLZM1N9/AsNVURXLKx9y7kbK47wVs8TPy3hgBStoAefOwYjcaR8j7AexHYdyFUvyMfBxGMSP2QMTW4LdL0jmXi47eEAJZqmiDH8yFoLCEGqKrZCXWkoUG5GQQ2JcQki5BxIQeZhlmmLzUUKJ5dXYJqoxdgRbwFF5xSf2O2b0EkZFob1+C2aXeUtRI/XOfjgmEyG8FlCZEkfjX7A09PjN/gvpKFe/eiAxfHce0EnymgJmn2XkJzzs3jg1Ke+goCLS4ZW0un7RO8c6gkaHGvt0XW4+wV9QoU7Y30t9d+GxN80Wl7fDDNYeY76O03ST5FWU3rtaNyzD0kwKHY+OIrkcwLFdJzU22jwyLsHQFf5Zh9h3YKav/o+9Hpm6GeYO2VNJ/2lmQgJQB0WtQJUJhpAPqH7jc3THMBNIfTHGzAl7Bye3ntWNMab+K9ZduRE9Livm83fernwuswjHXhXD6r+n8xufx0U6UKZwIX+9jnDtBfkyBPPUdnQ2r/guqgUnPPnUTtpxW0dJK+/XTp1P7ubpbr2BTCBjP04FmwREvhpK4NsE2k9JOsmj4bLjYqjpI/Slf/Hs7uvLKBnY3nspT7sjkSQN0CdSZjqfUEFtygpOaaJH3Yq459L7PwAvYDwwus1zLit2Ci6LMc5pR7XJGKCuGD1DOI3P4GVJRkeR8nigFuCtgbGpyNVy/wFx7hh6KvruL+Mg6JiFZQwy4cggcMkxK6h5q0uI7zVewZwczfRZb9zGr0TzCPcj2exLuUbbxsPEq6KLAd7S2aRN3388q6sFhilA8OjLNrmhNOxa1fmvsUVR5AupJVhXKvO+WIIv1F7aWleK+SBeWDtoD1NkibjU9jc6xkeCkP8f3UIgtdqn5h30t6V7x/KbVCeK30xqz8Xf4BmOvUnz6KPLqQq2fEeOAIDVLuoDW27+mYzETPV78Gkr+t0vUcA60YRcv5g5wu8h1HCCC+1TP9lYn+8w/b6pTRB6wrJdOL32JtfMwtOOSNrpP3uD8uhd6/Va1KIZ7MBrDPzFwTbV0pfeQaJte7e7KoADpO6XKPqWnpy/WmRORYTvsUBQSKC2fYqppOwoWff8bM224mGfj0oj7lRlaNvjbbrAsPkOrU5T+2rS4GmZ4YaGUNV7C0hlYs47RKfxML9HZPEaT5IcwzKMal7hKEaAfaevqwWbz/uIXblr595Av1SL2ei9WOf8HYF8F2tIQOgZ/oFvkpv7yq8AHjdEA04PC2cui5MySHu/10+xPHfT/KuOcnULBHB5tpUjez4WnqnkGTc7ObClIPO486dp6Z6dxzMtOckKBG0LhsMb8IJV833fY5fU7xm+FymsIkYj3Tv2gWl4/GB4KmBnP+oto3a9YPKXIZa0E+KoMwNtOgh83z6kdF75V9BqAotSTg9q+1asxe+GTHgsSbC0BhQvwuYWY4Oo/hxoXVOFYhsN/wVvg2WGAa+Q3XVXAa0IYZqmvxljVDoSZyuex8804dpzWw9J9WzzTnYB5llp4mH5xW+X5v191GpRAITg8o1FwnSU+Sc8ZafFiGL1wOa7JzokC0vQDYKtXBlRRFNt6gB46AH0/KLxI+/KjaPraCPQlTtwKXvfUPwa90BYDzMe7r00g+RslaErH9uea9PnAafOVnBTWidNxiymNeRiIpuK3q5P/I+Lse9zUPMokvnWQwxd7d0BeMHUREnm/b5KbpK/au5H/VTkV6OU5bgmBV0J/jaFqViS0PwJmuJOWjFcyVQs8SjcurSxNqU8G1gwjQhTvVEiTAHKUhjZpPFCjz9IHRjL9MUlFRNlbBrXc0V4yZY7cA/ncpzr7rx/jtmOZkUHuAleR1sMOKDODExDLIUvi1YQTr7X1KwR1D4S01a797NkN9RQev6JIufFxnRCuTqFNHvxPOCvk6GqjSJ/Bb517g8RBIImkuSsiU4x6YtMlMzyDu8iST3jkew2PU4vr+D4qoLuwzBXa9ai24D8lCT0injb/Wf9CdqS6QZFLmGKJn3SXsT2cQWndmBsifOSeZVKUKkZpNduRiWkaQ8BK/IqVVKAx+PRsRs9cZ0wfji1+2GbjnPmSD+sfbvj80nGabxMtHmTbS1QSVRZ4b1CZvm86jqy7iW1s/PyccUzEnLCPLGgmIq3bbpencF30MCEIoc5QyZ/O1JfJW1xO6xWBkphVfo+fOv3wZPpk9HInJ9ks2dmuSh56rhrPzIq9eWzt5Zc8b8zRnSls3dsuZL6St7rhDKb9TZx4bt6ThzRUwqPINR4gfssRki7yY0ZyYgJX+LUh8BM12Ygca2XlJYKtxaLr6Qrr79lGHer6vrtT4x50JwdsYm9q5A3Rvq7aHwgkI+wzpMGizWS3anK6W6GEQ+CB8TMwXEdGaqtliVcW4hPPuHBGm6uLbTx9SHCAyvZ8tizXfvbxTbzV5cLm45g613NEsHjv6I+Hoxx7ZjhS1n78aPDAMbDlTRaSUlD22gJjQGwhEZW5WHHhmBtsAR7vci8RI8xYmElEn4vpXfty+C2iO56ItcIRsQZiqzUBKjImO0auyfvvUQs1dJFURUzCMEgf5BEDt3PJarR09z4TcYUKzJop+18ULpjLMC1UVjdGXJThXDbnVW57ILpQG3JwG6fsc6uL22Fql//zzHfQMBEDgxI9dK2JerA1s3tPYipS/5LH+Co+3WH7XNd87lBx/661O06BrfMgGuw/2to/4zxL/A4Z3o5NnC4xXoOop3RNf1ftBr2fT64nQUxme5abkjj5CR58dlGxYmikkoGhaGL5CxLsJKsRkNMT8PIyohyh8AHwe756b9ynQHO/a4mM4jbjXtfnzcU33eLKi0gKnTxKx2TpWAeJ6mNUoNYryyDgnYu0k5I05fyIKWjeTduNtnA/7WjsnQfJukPbSyV8v0kCEVnGbyfBGXPYjgDz8zRsf7aPm0A/MruUHhuMuBm9tWURm5h+HgHDd1yyfZ5hPqGb/klo1vfrS1cJqD5YiGv/EUhiSgJp+siR6mgdQGo1nNKFj3r/t1RQgkQU/wcyap9/XUfATYl/ToiYEnjRY7ovS85y3+GZM2Tnjqp3xRNe/hhuSCkHWOUMreC9LR9gF3c1HeBZXJ3cjzx6d3EEYf75gVZ2OObos+z0MZkt6i8iYhPzQxMgdmyzDrs+7b+sf5Hdmho/OKDPIDVZXWBejx0iSqzIjOgCQlF0VViEOn7Xe7CpaNebDdPCKATi6glW35F7maUMHvvf6IMi97gSkQ2UYBoad3AhcefzdiNvhD5htYLfTtuTXrgR/Oi+qPNPOXUkutxdc1C0zYxCWBC5koMCjpzjPjHxnX3/3Ymz92xeLiqpgxrwl1jzsS4esOB9tSOrvblMxlea5eEhZIQ3wm1vsoTVqckcbvA4YH9keKkBLO+eXdiwnSbS2l8D+JwqsA7iNdljRcbeTia1QHpFxUAVIxViL6a8P1imSwDwhrm1P/GCbauuWo0XGho/i3FUPzg+ohqKiRrn/gnXeMTvOQR3YHoEfKjooSnkXNm6kqowksn+2AKnAXdGFMTBoRYjZxxvDv9cbB44EWb9I3j9wnbCciUkRg30OX9ZZA0ar9nQIo8OBrpyKWejFx468P//v1aU4KaeNTfh1zg75tX0jnfe5ATlPVQhDyVwExONI7heiHdnZnhA11BhzHlr95XzTj6ZvQM2fv2gxpwC5Xok5chmwbYGwAb/jbY5Pw9YmYFjWlvv4fiqMUPFQ6MErg6oNR/BXdFmjTD6sIyAiStBQovdnzU1Yz1+j0laTdiHcwNYrQ1khdsLdz2HBBWCnzzNLZeljJ6+vwpSxkA6p7BgKBoFWEVD2vVxxKk/yyV12wng95/583penNXZJOEPFUnqjR9k1GqU7xNcD+CPEmV7cD2Wvw5T9dNd/9At64OoTYoit2YvKpSBqwFAxv7ERdCswWQtJ5MwsyFBgcKCfbIMxd6ZhmThyx1q2rjQVbGWMQIaJY1s1MF9uNeQPgoHBN7L8q1RisDE91QT3XVSi1IKyIK0Mf5j5qxSENGlOF4J4grk+0RI5am+YTKj/WDydx/3dGO2vLeRNUFzIUfK1zrdpi/AvE9L6MWJdq3fjLVAfyzwrFY9FRrEUPwGnh6sAB1PtbPBsk4nZUg2QxwcNQi8iFsqAN3B2PPmAIU7ycxuuLSVM6/9j39MGvtir9F5xs/PxAjFGDSE9IuFWSm2nZhXUreoQeb/VtWlE7a/bULFnI1Ekp6PFEN5voRw9o03W4FYwHUNQ/QQ/IkVMbXTWp2K6j/1ccpWhhNVPsU0aQaC32XDM/g5S0Mh6gRkyi05B+Tj8/82HrN4q9EiIKO4W5H2xH5SOZv4Lt7UtzqwaS3sDuX5biI+otBAxcRcA6CHypsRH4zDGkKUNB6lT6hlEZq8NM/DQznUiHNDmPAS5G53IChwweFvjANuF7oOJkCg+0zEkf9W8h+RTyobb/Avcx9Aut8w6XvSbfBon7yRvn0jFIcY90qhdhp1Mbcd1YyOTl49g6HFqVGMllAoegmHjSiDi1bZbP0C8iCJzFZVdPEgyAB4ysQV1s/eeeb3nC4BZYaiIhdrSy97s44eu5eCeT2TCu7U+hyT1+N1Uk8kAJNTEjho66R5v7F80mxTZvLRLPccz6ZesVX3YBNGHqzzL4Y14VvdXBB6iGOwsaRKtrLVErxJQPeknPaoj9i+fQCAT4+cs3/wunRvTuIDrqTjWnuYHBpGjK/TQu8J5TEmVUfh8XhJ2fnCsCgGZKeTdP8TqZkBye1MSrsuSPjM4j4zRUDVB9twG9cSfLFedRVFUmmuX9e414FBanucr6LPkucsGSKTJFzUG4fGOehN3b+LEgpVmz+fvVuFGVfc9nIc++TJc+e+D/UhYNMuFMNEpvRMkIDtpUFLSSkVvKfiRvng1z5Wor0YBTtzBdUKyuFVaDkYNvtXQK3z4sAnvkvS46ek/mjHt6clgKRCB1CXbW6vm5swQos3S92zN5IWQbI0wWCpgNXeri1tu8jPMH45FiqsqopUaZMw3V7jAqcEHH62BPfkXBF0ZoiKt+G7tSKDbU7LRff945+NqSV1IB43srm9V+jhwrkj6ctWBqCN2r6FTqh+RGn8+n6WR8hS2YeKWDyZY9PlNw3C0kzRuk2DaGk+a39VeTfr6wWia11gSz9L+o8CMQDGxtYO+FQv3kA26puLLbHfrxyU7AYRWSkD8X8CS3omTEfPptk/+/s56LpvnzK5n1NqmFlstNvRZRVhPOaiCMOrZdFTbwIM7mXNarFbUZr+yHaGOkJzXL8m5WYzu5vCrDMw2mknaVjLTnVFtdRnDvT94Y9Fj6ltYK3LOuOo92IW4EeD/aTCeV8M0MKZfhV80YXmU+qDAiW2E6/Fc0zfhlW0a1JXP9mCk+Ryl9NqDY8S81ci6MJRimnhBP8mincdb+54t0XJZ2ChDJuzAgeOZ3c2vUTbtrQU0fY0VLXMPhuAoTbE8/scyZpnAuhgWDVoJ7jLZ91Fsy3Kje9mBfn0C9payW8JXnNyliv7QQGG7zBlXIoFnZ9E79Xw9pJjr3Xnu7YIK+u60Q2gbxYWl5HEERFTx9SLpPjqvxUnZBnFsD3MyCzyPDQ1tqJuvqZ+H5+WAACH12BmWNCNhQMbhoFMFyCTh/tyq/j4eKRHS8/xvcBXBf5kC6yx+BMzETu/cQig6Hal5YXjINlu9NinIzgd/8AkqluGySMAys6p6c+n/fhS+hW9aW+7f1y2pmNp4CjqdgTWJbbeH+K2KuNXiOK9lW/b/cm2JXlK9bvs+7C3J7VxWyzknWkyLWtg/DXc92kdxZDVqOZvCej+LwLEoPv8nSXoM8I3QRGkXtE2SbI8cwUWNto/2EM47H/xxmgf1bZeIVlMzwpCwvR1t4/dMPCljExLendFbg4uy+ho7KrHntGF3NATXXLLHTuG8K/Ls0tktR0asxHtolkSJCzIKR8xYbEhK+1zbDjVIrI3LhFkgYPfdCh3qzwe/nGO+fb5YJdkrqhHBvE18iuASEcE2ahPqKBd2hbZ/THvjM8jAdgGO0Z1075Vu8z6NEslTPp8R9k9ct47odvaQCwM5/qaevXTKWCxukyywYnFs+uw2loyxYMBaGqNp0fsltLM2FOtQjt4DMiSEbQ++HjFS9l5frAMcjP67wWv1tbUtPBVBym12TuZ8XsDlKzKruPrcTrfLB6+YexI1oP9gZplh5rBI5EX7ZnklXagj3l4bg99lDDJjzbfzDFQHPE+UIkFpq59MHeDhtDs5ZexgeCYCCICGaIUaK8ZlUTJ7ad5j+vBTQ5P97EUjNkSLRUHTADnh4ACbAVztdoYfoCNpK737t8WnmxG1kZGGmeplu2BQwyKVdW+dWwwz4OI8f88QXXg/CSklHi7g0R8OD1adyP8JcCRFcwUc4c3jQhLoAUo7f3wFJ4XM7401qqJRuh+98AXBWggHI5cdFuUU38/RTlVimin7mzITNB2sVY6mZC5d46TdQHDzHcRbWsxSjPcr0BYCb2ghCPullChpbqNtLiM4Ou+LZN1Y2px5lspPTQ77utIgQJF/nfCnSJRs+B06LFP4vco//LjC03mBlgffqweA0+bIS24ktjonukrWMwJ6uYMxj8UF3vXMA+/hLjADW2XffY9/k8/yL6w+ZlfZNkSuXyhnGD/gG34arYnXppwuvuBlKuXYdKxMnPytVy3CuRDXcdGTcd3O4+shSEa8Y3ViCu7Mj1fEqWp7OQ3SLLTIBRhZCikiR/RuzZkHMLLE769/OytAeibhJ549lSlFV3wsNyD22Uj4dfwgvUL3CUfGKOvLRcnQVeI4xtflcM1No5j0T/6T+7RNlLh0MC/oWcWpGpuxYqjCC5n29gkm1DmXivBDKv/MitKyjpd/Nm81QiOsKTPMHB7fIv3Idcd6oLeCs0lIwyjPXhfeCwdGcWcnjt6HBZxd1KMqOJC64m/NNlrPttGf4vTGYwhws+pIdPZwcZ7vBeThJwheK6I8yIKqg9K7TXYz1NHJL7SJpodRmOq2STLqTxuANVtupO0lBr4VOosOqOGjKpy5qzV3MfIzixKc21VGoga37liPKHO5WKmVsUzAjkzvQhQ0ywDYLyKPbKUqO5trarTA+pTTLi5gBH2e2qBT/RIoz83Lzbee4+4CO1Bz8B8ID0j0RdcnqmftKYrtbypWOZDDiAiDpuyJtefkRy4QsLTjPomqCS8vIPx9ldPlDganqpCmMaDk1FSko7fMpGuRP/vnr+EzTnmqeDVjWTrwAJzXgj77lseMefcAveHO092KFLCi0jYNlQPjUFsdqIIVnFAJaxDH52rtvPh9FoO2a95fSD/t+1fhQPeix9F7BYBWvP0JTELFz9oB5EzTGZvm3NuTpTq1fY/obAyU3sMUdmOueIB3q5sDoXBtfYy3spNvsr6Cc8uuc2+i0QpiXdKQCPiO867/1nf5sTLFeerF2W87NxpgGlp0KDPrtXNe/JRz43tJ4+TiRIauMOYnfBD+fUBvCyBexpByuN6j3LVqIbh/2KG9Mvg52SI6jIA+mj1IP9oKHdXSLopOJtvOuEH56j6r59hwmlR/4TmtmVkPwc0fiZsMUuqqDYl89dxWeTWxxL7PnUtL02nwCvOQUcCIfcGbgA945geCEUYF1vNSIMDuWX4quk6SvqcKjSi7Rb/ZgfYb7YKIatV7dZQL+nkAVhSgSJC6DLb4VIgv9P/kFmNK/K75XB14F+/fYPKe6+zvsQwn9HzuXG3xBPtiXY+l13kdKzIHLfrKNCPy+26th0gDleTWhoF6bq498m+hR8Oi9iyMzFM9EEH+wFeF6gq0YdCMABh7YuKPZq2b7kc/VNdYlHuFXqGkib36AcslKr8WzH8oOiLQtBWtIeY9q+Mj0mKI6i2asSotQ5/uWvxd3P97FaLqgSODUoTg8A78Svo180vnwFiWGhPsV9zBYonOLx/bRjOytR01mwtKt3wJM11C+zS18pkw/ZUHbS5v0ZGziMPV+fJrT/+6z37up2ekWGE+/llYuaHbXwxqlTnTY1n/PHQOz5Q35woOoAOtGs1ZSFYTlEHavkzbWHpIe7QGDkh7Kz744DOoVBNUW/tMWFm5j0s1bCjyxzaj4ePvaJ5uoIlhncTJgL1EHWn7mm9bnmAKgWf84IM1I3JC4oVEFi3Wlv1QXknghGj1b7WORPrlUbCMHLsCHrdjQb6IyQm3ztX63jZ47ujRvFoX5Hxmxl8IN7yuFJFonMiu/0CQi2rSJpJ8nuPi5O0mXgiDu8in0TVWr3fPVODs9xVFhLsjW1aEmqxhexVM66cDaFiVDd0OL52lS9c2PCSit4hoC0lsNSPDH6vaf25cynSqgZ2qE4dgrlgnoaVQKFHvMlpVE3IJnEXCcJtc15+rnyifdoehvgoMdxxE2o7aq9tJ2AW/K2p+ZD3VQ7fvVoM6LOWf0guhiNSioneSD/vjIJu46MaYM9m1Vsmy/BR/L/Th6PPowReJq6qQlt3+l7DwAdDxMaf128rAvHZaTq99/3wv/GVbwfCcty8hICWLCw9C0mmAptuEmqM+PiBqT3xrjyh+pEtqhsIPHHQ4ie5wmNSeCzb/Om59cfQR+6s2LXvjosZt1x53+QYUt2yvMXT3cUTGg9U1CayxjgJHbFnQqymBZi+bBFmUMJFYtp2YdGEhy5yDbDn/yq+Iflpdrccxzfk4gFd22mwUC9KfEuXfUcw4LmQomdjgURYR0CN4Fv2XY8K0NH6sUVJ+DIa2mPd2RhUcolcwIzHNQGbt3VWgFz122Xi9lcq2I+knZXC4leP3g0TXHJK4EG2vFNZ0bi8tlJJPgZAC0u2/ktJve3tGL/W6tthkjLMmfNL27EMvJnVRW9D3qUlFluTBfyLki4aQs1wrr88GBforYhd/LpDS2MWZn0A+NGLpcocTo3wDg7K+Gv0vjD8PBo4BjD4Mozfuh2vsLw56hQUfsrQfBWhzAYvXsUGlWuNtM4UFcApfMlWmZnCSCPIPCBlIxkz6JOV2uuvo3Ct0lt0fkZMD23MdL6qfvjrYoc3mBaSoQgWVx06Vg8QIYO5Mx/LkqBNHC2Q9YEowwdfLmwFFRYq1BURX0f2Yubiu34CNWi+FRlxyvL//37Ex/yc03ypAEpc9vahx1H4Th29lNP4crmgI2/K8ZkS4vTtFN4zbKABhvyT09Fg2GGBHxpVnHvyjaOPDIWG+eGhAVGpyG9oJgPCeP2brM1TxFq7EsuUUf3sBwTKg4dohk+h2GzozjNL8aKgjbSmWPdB+9wKCSC9SqA2j6zAcMZ77HN4yu1QyDeZ0if5z5+ECf558o+DaQW23OWgqcUvqUne6jOUBBzlaa6jlRcfJGSnkbsvmP4Ex3o17UjHyz/AGysR4DdCF8UGztOPI3cnndiUl2qo5pbBpy0rILjGUi16htxe9PMZ2rLBgarz3CC70N1sZOyaz/4b3BFA6hdKHG/8EkiaViBSo3/kW7kEn1Mi1+l6SaOw5WaiYa2sI7jG2ni0EH3aMXRVDp9b8nfPR/DyGVHNJV+k2hLaamFWqv6Ny2XdrOmThKpbS0X/zZfP8sCzA3yLXOPvslmxZo7RgCuDHdrkDCJIHh6Tnyv1RkYKsDVQqmtuw9yrRR8UUSvNqFp1E9uHvkr/Bx+/ZxTmnpiF8QKRSBJQ/wqUfUjPH3avpET2rJN+Sfcm8ajP9e6RW2KZjhwN0Bg4NOMil/yrrYB6w8iGdvX+Gy4uIku/vRMgX9u5AcUoG4QMc4jr0fqE+TCX2+fjdzkHT1oqs3yzXRr6/ob3sN4xhkanAKZ+2PPwpmyIpoGvjvDeQS89HUT9mBiNDAeBIQoG/E/UK/9DsbgzneaqX35uaWWlLmI7uFC8keaxDpqsIbKKdkfjfpJ3BzjO0MkpEA9gfa+1BTsLpcTjwSyWkeVNoz5MnFdeVgS5mcGTnlSOfQ/peAkZVbE7xG+asFC2eUbUip82WL5e8Pp/SIviGq9tCHzUkq0PDvVrXYkA4GsRrueuzW3I537pW1OOQAAY/NnsXn3Q1WYOCkNnxN1QfuWuFF067wILqe3ZQbQ/p1Ofz8M2l/9HwnOithwMlzGoxrJadLek2Em1Recdp0q+8HVXgW8/pXn09IVom1QvKZc+RW0B4BJvTCl3xdXf/0xi02WxDJ2n2QIwEbARUVamo3fRbdLRKLyHIjIEuRYeAGLmL4K9l6tCAxdE+YOSF+cyimR4vPlIm78vhUS0UhfmiUiEbqz8H76mESNJjlDlDP0VYJ41ip4rYzcX6eIr7GbnC+Kuo4r+SOXFAFTL+v3cwq7zFXleiYwtTCGGCOfWtdsJ4aVlzicK0edOHDcp/E4jlNwPIx+SCP90UZ3FMeTaVcIJnGW5SOYRy6OoPofdSKaNnOL6cncOE50Cu1yVqxQ/VOcdy8P7P/Yz6HUhiFNPHLJy2bzpOd+IaakI54A6I1hs3w0nmRZ9TKat3bfDnNVmKs1J6NYngohFKnS+A3b0SynnX3RxDInjnLbJbAoxbDRWx2RW9XuY7reASKG3t5BLf7j7Q93PZ/aCKmFGOMqwYuTrD/L40/ByhN+W0sFfSCVy1jsi53NgWwbAixE8L37heuhQkXOMVM4NAJusqM8OIDZGgrTSzSfZDAVAR6BwVOP24l1bL9EbwacIpSTU8sLNlGyccefx6j2Pb+eqtdmgGDP20b+l5Z8xHTXirbtMuOIz75rNXdUdxUjleYcda4rmsgmbSIIf/pRcfzGdn4Trgr5ZF4+Q/ZTCbZyhlYzj3ap265ghcMnysD/SXiZ1EqkkGAubz6V7VbEN8i8OkQMpVNut9sdb+V0auDav3YefRiQiKQcS8SJGq8rrgvpD+imoRkLyd+07BWbXi9HR1etwJcscsZagbqZPOV2yvOJPMVsy39mLfPaADoT/o7CSAqAqZY4J6lZvC3cMVWlPPP05wQxsoPIIhGMeptEgzslcFMm6jZmr8ghbxzfro1gm7ajoYlU+xgqr8bj/F/xdxtq95M2YQFW9VS/ruPeUPpRqN/40o0SXwuFaHa/UbH35CBBGT1ynUZ9pwC7xw6qWuwlCvQgbB2yNSjxVT99o8EHfZWruMv9w5Q/3T+aiOH/N5Ci+8Bw4T/cmSksTJDWOiYhuT1AlgYiqMNla6VGW2/MWkuHsPj2r3PZyC0yHHLMSOJC2hNbBDP2xdPEm/UIzNyBpbf9mBs5ltUAugMfaiGtqXDNThbXzJabETzfYAbFgPjQbW0IT1tWAqQ1b3KYV9piNOmAlIStdTJx/FxUJe9oSO35qMGJbbrlF5V0HqhkjzfUjYm2hk67E62ujqjMs9L+6yMSxBq54k5L8zo3Oi9G/8q3qrftRixo7puraVOwvgzON6+oJsp8HLVpy+tf3pM7uiMXQ3Q5L/GAVPSQNShPU1sa874wMSxNL4ojoEqLim77zanAC/o68kh153MXzd8L2dJNNTWECkp9zg2zyKcy4tRVit/79jlxTNKJBWlH3XCwStwEmQLbPTQIgd/Q9EVLIUsexhyOKlmLHsoFwEVrqDac4213JJ6RHwU08oapAQ8INrHqAgFB8K+oqaBJIIC36SgmIZ5jEVU1NA73qff0tbmQTcxMTcekxqWy1hla6LyAXo8XnxBsDFRU/2WIBctbqHK64qXHNoMiPxhbBG+s9uCssMQS4puQtPmKtRBYtE4VTqkH/4EE3nCGS0YcsUOUELGRNFbwYHn0ikRGkV01ySuiubDRDSqSdk1o25DnLb3uEUbq1xm+ul8WB+7wceUWdYifQ3DFBYl96acmqcBKrWRWLDVYjsLBFIg8bArdUIYeLn5zrPMJ/Gs7qyYS+km2LIgyGc6lK0KZiyyoHOjhPAgQARQib2pSCqsN928j8xMe/mGf4ScGv0k4YzCUJ6CexvPNKjTy9wyZ3n4T1fIsbY+rWLAsj+UTrJfI0kLJjvMqJwf3Iq1BRVdRqSiGi3nuNwP4FAhZw9CljUMK8hNKTRy3btPNQff/X2+2IldxkZ4bP4J8sRgnIEoDeD33J7tRNlZjB98h5Rg/6Y0LSaEUvYkQxBGMQqCkA6OfORA5C9mURJr/Kfs9fm8s2illpIPsMBX7Ibpq/Pj29IcN12EYJ85OudiZP4MKMlUAVOD2H2Cj9FVRbm7Sf8R1Jenam7IoI9Jtomry6rw9blN85W3khTJdpX8dwPmrPyL1qrfBYSfu5l7Lywkrzpw4QcnvoEHU9OhTHOCIp/JNoiUHywmVQFGZHxOzJaqAemVNVhUdioLMUpupmjnfQoY+KGKbLjOC35mRfXlyy1wzaEbDwvGl0DtapaZ60oYfkojbLZ42hrU5A6fagKvE1NiPjGcQa+gxyUtJuFQz4c3yS1kXnq8pRWO24cG7A5/rZ8H94i/KLuCBBYeHE3qDP8RhgzbQg9NWAZPfLilCXBrsf5xcTDtueqn75HlF40Z5iZfMXCZ5eEUK1+/JvOnKyu1OGtgkBZtOfL/m+S9H+2DINY8B4jzSigWcXEDoRl9z5QsrcVMECJUAmLJzP85/+MHTBxHisuSrv0fb9ddp27LZ8QFWGIP4VFHWaGvzTVV6Fw/O0OxgNyRkrB9U6exnOHkk9Fh59Eg+iCAGeTJuIs7JjDEFfUJJ9rPHffc8WAj55ksHgouXq4ia4xtGVwNa4e+uJ6NK3vAn407rwpShhbpQ+ZRqaxYWPxj9oJsxba2qHEyhQ/iMmsmNQ6FxwkewumSd3dea1YZSWXZJ5yuVerjObj6dS0Vxvg7LzLiTUHCH26bMoIXCzRbaiEfUWClXi/Y7eoSfH43W3jsNYP5ZCCx1eufulxZnEK/1y4R2uPXqEHzBiqpf9/OjC1CRkL3JEOINW3v4TgTUeB1oCcn+IR/MKO/8toM3F6CNKX5q5BjbltDXlbQGkPz5MUFOy6QrPQfJuCez1Yd06nA+EOMOBk8juV0pEQIjjVRkpJh858R6rpwQcvtWjgODwgck8g8gouL5Hw6NDAqZLkUT5/MyPzC8o3N8MDPVQYqcYX4pZk6znQY2US2HbNcjgHBBRK7e6shBnDU3nqS6xtNbDWE3HQ9td3b02Tiay/3D5TvBWQ/vkOKXrzdNvoNbS32nZks6bTeRYVXoWn3nJGTDLhOmj6q+OYb+Pfb0dfLwxNHSN0QWoNwoLpSr++Phsp4bCT2c1k+ZVXWHmLpbUfV/FSJdCFWkqeFGLmCrl3OehkwVFe5K3ATehPLYKUgOPMQvGXqvi9SvbHTlR2WJtQIHe3CWTqSWBMyakaqtLJl5F7fuE4yNGFpZyHZchm6OikcoheYj+sUfNUSMC0TrVPJXlv5nCF8XNcm/oju5WF4EWPoBbzEhV8gT5I7H+u/mZNO+ktc1TnUlbBxiACAod+pN/VHNgxz9ZgVnzL/Isaz60jJ6vAKcSEosISwp2n2QRelqHQEhuGeS1SuOrs9B8mkxMSA4PiOUSu5ns9IDqkHEPSyM25MkZuGe1kDYelODbFoTahtFlZsrYSMDNgjh/dqDXVTWpuZA1r4Y9NMLjveOMbi7fpweSq2/rLnZEOcPHDBbnQJ9pyYsfF6JudlV7bKqFGc8g6H8eVyJXyopPzRbnMruLg8Vr+BGyCCrGRgDeMV2FauIpvwBi/6gT8pMt571sEBj3c3DzhC/xoLtHH7c97pc8WfV+jdtbc/Ttb7qsL3oSuS4nZXKAbLc1jljSZFxaUjHQV+AV6I2AcHia+xF942ip8kV6f1DAvHLq/YRi4bXGFj6B7TJK2AD9cxMtIp3gddFie4C4KibTBwmmWVEtJhAUa+SCezuXeltvaBbVF/r7M5qD0sEri+/tEx8VU0GtV/x9Cf7xcl+Tsj6VQN9fTO3PXZKu+tZVpn4uSof85tikzyPbMgEuWGcyKiF211rjr/FJLnSop/DTsZkHzQC+F6Usa3PNyuv0ktbglcJ4JT6ZBsbNXYrxn2M4N+vGfWN++b+nRdHLn8Hgot1m8OuGc9e3S9BFvIvBqA0UYfBw6KwWPG0Zc5wEaWfFCkyDVPCmQNef2zDWMMDTn1O4siknkxegISjuy7DOeLPeCZTHNUheJwZvSj54pTJLpDVz28iWqa/lk5CHForCCAwMFcwhfvbGWtwX51DtDUjIPPsAuDOs1J+7hFJT+VsU8Is4+ETVVjboqfyDlt69TQRpBLlrL9JFLpGavjJdoYkPJcqZ3rcixeha8kQsQdqD9iCFj6I8A7/5LMUK3pkshsBHIyy31xAAWCm/8ZSvjRWD+Ffa3dDADMpTNu7iFWRsRgSHFVEuNYDj7Drt6PYxpkqzA+P1K52wohbtSJCmGS82iLudyc4kA3pqs2j1sNFmzO8aSU5oWNjgwcGD2FvvnKJrnNW4vC7sZmI829JIFfikV5kHT2fIbHvuDzicwsLlKvK6jj5SKEeUJt+b4werjzNJ2yekbUFZ/OHCCPp0DG72t9lf2tGluz8tFNZ/ELIXgjC2Cw0nxENvVjiKhs9wlJRcW7TaJG1HHnoEdA1q9B2dL48Q2U5ctuJzR4Zcx1REe1F3XguWfIBUmmWeQs0bBzbfDruxQMjM2C/siqiUU3GmVxfvlLuwWuitwOazuKKZr3/arM1tvrjNQxVAok0hcWRD58T5YM0Syd4ZEwSSxbRqFRtPOgfVeHaVTSWuY9PLdrUvizJicwhtFizryme5dBczYufkg7WgPFu8JptbDqortWovQ2vHJzrEfz2EFzampDO7VKi3zhONUSDz6r9yOB/wnqltDlTXW+l4zrBkLefhcO+Yk9fBPsmaqBHIVwet1rKF+aFc9zuMmCIU0lgkFKfVTuyt6eGsPR68+//c7bOvJxTXgOUmN6w35W+RvOuO8Z/P1OEsOnSP4OGc3bIAr5YuBeUxECKrb2lganQrFquBdHY33+5PDvNrRWg7hb07kxHefj+iuh/K/VuYYc6PoLJd7lrt/U9UB//YhG0W2BisWLI3xiXFz6dny/Z2oUza2TBlTouZS57lbiJbGuvlLWtpjRIyyv0MYXLgk5Q2a1VK6O6T7PudX5LNpKH4k8u1kK25i28Vmdi7xFvtI1PL/ImyxfnOrdi5UZyZ+abRkV5SlyX/d2bwysux5u61XEWsNgnBPmTfTj45UO1y+PVXelnUl2uN+Bb2Lr9rwNkWxqpV+z32x736XkIBZjomxGN1xDN+sLm65xhKxPmo2WdqWSy2R6X8CD+nDQyEecjR63XXmavWcjM3yBTp4Y4LNqV0Av+JG3qI60u0Q/JzmwsGog3pB89LSK0YNdFmG9NFaBsMrauR+Zn6VEtovNsvbCwFJGSag2AH6WiSgKK8TztRnw2s6A3IkgtPRu43q7uG7EL5qKamGOq/i9CdM6CHyUXdlHXP7QUZxdjOvRHMCEQfTEAhgDaql/UJd7s1MMJOikO42E5XLesTdVaavUT2SJQ8B0yMQkE0MJJmy3pIz/EeQacxjAD3wvHyCwUllUnKyB7EW/go0SadPxOxEeGU20IJhnMQamTKN8gasQ5gxbQB3i7ZTKEOUCCFQtNGiATzH8cicWrmMMZQZxtmvdxn3Y2+vPjTg6MxvGYGe3zd0ZXV3dA8XN0QIOBlSXZsIqOHx9xbgyUvjrIOgaCa9jA6SQJ7O2/PYT5MA1T8itaeQM3rN7FmWPGhQu7puEQRuzLItGft24bRIfsKghb+yb7tUEyjajOZFIwinbGbQu7H9wQuxgKRAYDS6tt6gCdL0qW7BlagCh09gs86HZwmSZF1l2kTXXvwfQs4k3YHA0U8q+xvu9bK0T/RB02ZM7kSb3TbCVHvsX/C/s3oO0wyjrMQD6kvZXCCDBbfdSjU2tYKIln7b+TYEVxdKfq2hu9L5wQ2QrAMdku4pAgAhe8g0NhKbSolYTdHfRiRg8ulRxvXIHyvB62Y++1wCg6lxj7Dg9b30WA6uA2/UJ4JaiCxod9mtdjhcFrdKbp532BKa1ZcTMn8HtLDpJG7CNyO9vjeNpbPptqWHxxchdaHdGeeL1wOaToG1pJun32NHFdCxBFMQGVAGeF2DCZWi7f4WU8kQ5pQRHpMT4KChO4t3dYYk4B9FWOzRpCfWKJtTTZxaUr4K0DX2HhQ2aqUlDEu8EKqCGJcGga4v20dHeXRP573l0d9k25QpDtQpjRpPbfa+FkzsYns47puJqtsO81CrXK/pJmCwrKV70tXaejv7Nn3uaEnI2yHAPDO3QW5mjOkmH6DQXEbA91PqKxU5nS0J1JcSjRDopDPWz8WLIdnriQCvv3OZVdjcEvH736ZA77w4BEo5BLVqq4ra8SsYxYA3Sij6XGFQN8J8mE4ZLRpDluVocZNwxxb2ihjzXKuod8+kgeZx+0D7zMBe+rwVAssua3elwAVeB95IcSa3b6SDkKG17brwYQuHu8gT4n9xdQG5phdRQXXYaImvLvDI+j4JjRVHDpJ/IkQ/ZV9hE+mHtyeoVnqCzOLuaZsi8MI0b1D9S03HNppNMRHSmQUihlRFs91dN7lYQA02AvXM4rg2rsa+yqkX6Z+VFZzeWj0+DM4inhknmTfDAWSgaw5RvKi8U8O2++4nsc41na9xbjgK0Ix+MH8oUU7FLrHNsz9q9r4LUUN4czULI4TjKUWF/R4M7tTa4ydiCuZLd5P36NM+ni5tZkRHvB8ODwKMT+OqgqBmjmPrMkenk6QDO5Cbr5CedUfiJ/bgKnRBUaxX4hn3l5yzMcfO1vetXHDkPgZXUblDzAxrSgmKgb1Xx4hE7V6EriY5+iZs7Y1PLUFkLjIZOVccJSmx9UPMq2zkXABkaT/vgLZ/C1ahd+844OzGQOzEyPrZRPTsIETV4zX2/y57s8vfYjE4iuk9wij2v4QI69efONgV6W9V2m3r6aYoynhkiLNC4xCMMAeBt+h9L6yXd++byblRxecXPVQ1Eggn1LAms3OSjxxdIlefplyHFeuYak0k3bI8400aZPJLdhV2r1InPV8u314GG6S7r8Q9gcoTtbn7iICAhLmLPsrKPS8XROBmlH/HJyYJpc/Lw8O8y8TgLi788sFCfnhNelEjoIsVqXOr5P6776VWJ5qap7LrdB+5Mqz8VBWELv+VQ1ZabL0hMXHnBnxSGnv9ooH2KwLEY3Y4cYqdHtJuVaPwA/TIfTQIP39mJhHOnySvu1NCBg/oG0d8TDr8XB481oix5Jo6wRy4hd3IbjQJc/uhPov8Jg570K4s7N/HeKqebkfpQ+rIHAV2dRgxhgF4N4sVmnGTPqhx+6iQcyJjm/LzAEXPToFAl5UXVo8Ichg10jRjLju7BITRVOvHNX0IkakDrY0YoZvuSDWHLLkUCpX9Gkj4LN5C7P5Caf7zOWXzXQgqL4VhDUKSQoarqDp/jM4b9S8lkgzhBBRPjCUOed/pry3nv48hS1H0CGz2FhLbiANWqXhY29dB5nheIyi54Qlj/S7OjDVDlrxKfNTtzWsIFqWtBMGHXXlyBV2YSp6uwGYtJ8nxfPTNgroCaibJlFOsU5D9DGuL5rk0Y/NcmcoITONA7MiKWNrShauPzlnJKXFqRaR5pJ8seBozmHlKVJ3Noc9j+RxxPoziTQ+lYqpPtF6k62CuiixFfYGkw3x9KOSQlfrlRc3GqnyPVjgw1G2RmW8VagwUPLwy02ZiwgDr3gRBYlcRIG/OCZkldFvHuGmVU3Z/w5BwVOcgKXYGrFzTcB0PZXftNPcAyK1CNCJg6T+rFbjR8/nsL1cSVDh+808rZM8NvdGmhtnZyckWOLADqg0HL/Jb9EULE9mnvIpiWZw/RAdq0bbZ8X8JL6F+eVypZSCzFcnx56zkN1zGV3D6lfDPxW7zfmGgIhZdqrzBhpzbOmZXM68r9x+I80nNbhL6pt2AeqElOXK8YCYz0NLAofw1Ek//uRTbJ3YEiKwEWSQ6PZ0/xDNthIUvvFoj0Ye0/pKEaOYGxiUwVHCdoyR449tHiAmpL+3qdufjUEyj/5V3cWcbAd0k8d4MPPpPK/ZoRHzD35h+jeoiiK1nB0m92JxG91ihakFMWLwdER6YF6aklMzcVy7+C01Cn8HGJnUmZUr3wCQOYT4x4Tdo/TLOKEC9PcGcm0SxNB/Aihg5UeYLNrUzr+T9Y1vwWnGwhKO9bRhbzcdwUBGynrHLxynQ4OqCTQyiOCTLHbHqpMiKGDCzOCRC3GQTsWe5qjEzHwqKO7wUERx4AZaMip6V8QoiknUQG9P9Mg5CibFyhXp75zHsiXc3q6c0cIXVTjLx356mwSCCicewIhQ52+NPc6dX1OxoPjnDegWB4iorE8f/IXezZfAk1RlXlG1jALtAsxeZUAErGjL4bkIqKEoMda7raEtreEL0CO+h2MNyRByMPmeNVuDtK/Pl0cqE5oFscv4ze0YXM6cZWR9NlskzvbPhnfVoBBQ2XHW+QI9A9EFklhaHrf06U3gIBlKZGIaOISdSepGbqQb4zPaVQdbDOXcctCKx9/Qf7t7apEimthcdEYOwxjkNgYgzSVq61Qd0pCC8rnd+sPGnJJa5r55c6tJwYAj+iC0G2o0sPN/R+Kdg0+g2NDWOvK1QUkOfSWhhSvXpaC+F38ozcy92uJM0mgv6RkxMA/YfRIPorniuVNJakKhCaVOFe0zZJ5FBSQ1K/2hZxTueI38AMkq5jTJHQlOcvPEvAo7ggsxqK2eoBEP++VuioGvt70oSJJtKntFV/5rPNY/DNXR+wIKB6diTFaDcYFghKG6+VoYmnz9lfwCNyBkzo7UkL7Mj6lTttDQ9fGfcBLROgzRJZY55RN+rn+CQkn6BaYK31hq7DPM6e+Myy17Po8IjVwWjdxq/nOagYPT9I+zaTmyEIBtpd3AWyAcLsE9gzyFIqz++q0qLsZBxcMgUf+1n58B0mXo9JkiEuaPY69tZw8a0hX2UD7pCOelZUsf+I5O+GVRXFTIyo4/ss24uqzah5LbOCJbpTdNzs+iBbFyzD1r6IUMUcdazPSqySv9ceMpyqKbn9SB8bNmyoR0pwvjLEwVWbjrLUd0ohaxdtW0IX/B6A3BrO0gpsf+P53+qIDYIxtD7lvdnmVuqe9gYSJ9r9NE2mkh5nygA9FIGnNZyT8DgO79XWDE0QcsHogSwM4wuiay98ZRyhYYexaUFlU4PYvAjzK4CUVC30CYBUMZbBxcnV1kSHqfoLEYO+TBgW3oxgwj3pnfNz2RWAwujLEG0TiQ6JwFNKYenSZraglypdZW97gg/Jpw4wD0pjjeG1ry/Ic1Db7V7UuQXdWN4pTi4YvMLeFq7dalOnQqbbNwo9amBvIh9jV4GEodLzGSCzyc1Hj9pfT/28aEWeK7osNhbkFdIcHgpxKX2yOpT0oJv2rSLrfafHgQuWkesT98xEwWee6HkfKSiIniA7uRCx3SvAF9zbVrsUTU4KxpC5emLYD5Uc9i9Pxb1SUlEED4XKUHq7ZV712sLD0YwXJv2KCP6w7wJ54RR55eRfWrhJyjWA0wffawYBrk6CxhynEYDbcETBeXbVDqkbBDS7JUjJwkylwmtxAMyP81vU0juMBFwZ/WYSIBk35zoh2z1NkbnnQaHjbqrkQ40t/ihfIBT9om7jNyjerOULrjYm14X1EFk1YI7HcVHiOAbFXX6ukek0hj+AnGlBMF/19j4sS0/kYylGYfl7AGSd92PGKT4adGrmNG6cxOBkxyfaxCK7RTDekZLEcluKUoUJBftMjBUTSTS1M5EQfwqoEkc3pewU3P5xGcUF/8Et/Y43c1+kjg9g76Xfkzc0nc9CPzYWF7IfPVzVf6hyszlehiYUBXDmEq7XfX1aIRX1a823hQAUUv+PKDoH2dB71dxDMt2bqxfLoAnTQCLxyCfAfwtLInJPShJuc0X5LB0QTW9wMy0TenriOFQnHVlH0pgX2QnOaAt4tHxhsbFNzmwOJrMrqk5WNfEykGSkhXp8R9XCGQj0zvMB+VD7NYEaIBi37IDNaqJHT2fWqZyBEH9GQD9PEQ8WIoVbVrPjeWn/VyB4rOCVMMpL5ogCYh+qgPQf55GoZGQFuzUbyEMEnOCehx3lRWAnFL7L3i+AEwcBaoX0HH2LkxjIndl2GgbkcQ/sYKN7mwXtpuXqwl7i4EN2jMqfyw74TW0vS7DrbsBNPlqd8HIeOBM6/XjCOJ6ttGtGqWA//ydxqgru5X/SIApE45HyszXQ8ZrvzhKpYjRPWHdFUpVMzcOGtMF4Tjl0AV1fc71Ptl8Z5unzgOm7L9Js1lZMRzT86swmKf44mi7ELCHLEcL1fKxLtm8URUYZQUpRmKb6yyajfJaCWvFdEjOU7hJCjbpmdHS3ZVrEQoPgFkNhzZchQe4eDzLrHeMPUREiyD6MsQ9kn/8vF52YlyYh8c7UhQvhrsj7LERiPqUPcUJcJjkuuGkKGjOLNDXKUDKtXYTRckwi7c+FUL2w87eQ/wVo7lO/+pQJ5OC1z6zjvyi6/0MSpheBQxnrdvcDJm8cHMTAUIxKdAMkCHe/H32lTz0Zn4TvkE0ChJP9NNJqTD0zQ+RGWPFUGoVoUs2uezkiRNIeK0FKCTR8yQUCHa/6HgGlfntzB1Y9RYgOzvLyLIk4uLG49kM27xxc+8LzmwuvZ3AS9KO15OkwnYTdXGSFIeyEZ41QWOy2L96qjHhs8PWOTTr/g03ksAj0yB82zqk1QkspWktXjQ4uOOkWX/5T80OYBZsMSDjgyCDAVrsjli4i8VeEnUXtmwZXH9GqKG05nzDBJppNgKJV3cTDZYsWaIbOFYTKfw1Jy1QhD5SZ3CBEeWIYmeDWVT10BGN3Rzctl4PbEb5HXAXDKNvN8FCtgr19GsYJmJ+RnPbbgJ3MQ64MPbkksZGHM7bjInav+kiZhfNtz06UXCFGr3ktKZY7NUN4IMfetDd90FQ+9p3k7QJDVkN/uMV3hodm9oyjhOYgDfHAcyWL+mbV7bk6iU99NZhoVFB8aGB37P/4T41FMiadFf+g/kE8akp0LRl7DuI9Jg8Uq+MscgtlNRAjO5UCeFtemupZkWI8YFYRXHx6EvTktULyJEp019pn3SPlLfRjTl4B/WL356xJJowsaIg8j9svG/jqhfRMcTQTeNL1PeFPIaP8ZmyJQIXCyyuSLO1cubTtrf0DDCFcwc5Oo3YEtVHIB+L6PRRnAJUiCWTY3ElUkxjZJXj1YvNvfGqnhCkKMOp5ibj/ri4KoLW//OKyIfV+GAhJabGlyKvbIIh854uNizjHI/Y3pvLxLxc0sXB+zQOE7RizVkF4KzGnOdf6TrVAl2Cyxr4Jwm4UbgUSXRbVLC7K2rNwEkcroiCZtVv94HNHIY5sx3RjuFpO0vDRGQTUiM5l04Z43IlrxBsFdqHgbXF3Ajhlk4wUfC8qm0FpU0dO97PYA7YqWqWxKKuLvgji9XZfqqvkoUvRis5srESIf8+Dxu3iS8Nb4ibfkx563lGNFrhRqQff9dLe9ydsQIHo+flSyAkKeq0k8nRy2WmH99SlpTIpxQvieu5EoM+sXbGhotbpGEeOLiC0MBTlQSFcJu/52CcTek9kJZhZoGuJN1N+lhNxNRvV5ZuEFZ/DW41i2IGgSAhHSaucI1NtEpcNP2XMkOh6BGg7M/dXZHd2CLkgoFwFrcqD9Ph4QMsMWfePrGHqR/GrmzGyeSqBvN665P3bHx3dIu5N95nJ6craRuFBmTRzxrjTBfGmnlzhdUhBUif8QbhBatdo8KDT6LiQrkbQL8UB+N2y5kIY8tGnaRm5Z7/qr7hara0VITRc6Ow265yQN596vbcqBxX83TdDo0z/D4+XVx9VgkZriYEAnIlfmEr+K227aBj5fzMOjViAQEy1jBES4HNvWm0tRYqukfug5kvXA8WWdyLkAEA1yapIXjMTH0ApVuOw1N1zbETpPwKxJuDrwIO7SThpw4u204fnCBZNJV5niK5WF6Ni2woMDn/1gk2e2gBNQn0W+Xkd2Uvai02Lt4zAiBCqqYtT+P7RCk91aBm892nSEq1+3i2J5p7etA/eKRQwTb3EPhZLf8rPhI/ZKCRBmlR4aFjcuSMHLorJy98WrE4ofX1bRZW6A48uXdv0Q3oOk1CQJAM1pbxKi9xel/A+8jXZKHbAzW22QziwfzIz0ZlIIaXF9OyepjD0NoCLLb/VTe1r623KSgK/pKk2RDB5ZS7jS2q59Rsmgrs4IRDyUaz2vfHxMpO9cOU4JFh1eTv2bHreJqwAIaPLZapPuBfI3qBTt00Y3KUyD8+3L7aShpYWv+FQKOP0VdzbtlE+gg4FKyTsFn5WCF3XonLcizfiZXBG3HH3Lt/1cUbGFmhAHeclxyDtdJPZHgec2uI5UqvwBUsNK22ChyqZr+yVbQdIjaDSdLCfr9tFIdVO2MfXPJ8NPaHtDP1c+p7jlc6NKJDwlNILtZtqOB7qEeM3z3XlIhvPadzFCKl9dz80NlB0pYSsunotng50pNZdzoGDIPGzC3NmN4AqR6e4HeoUsrYEpfsAXdS6nMdIPLrFm4eKhO/6b3MSeOH+7pIjU+DNqGEvEL8MDxlOPjcJTCYIsf9Gk/pSL8Y7k2zxN0eBm6Dwre9FTnZp9CK64Qdv0xATHuYOsYuJ+uK66LgopdXEYbT6s1MFipSN0WYoVbGmujIvdpGp4nmH3PbBuo2Xz/7TUXTpqwZo/3HVWtjtzezAvebiHsP9P4cfa7Pt4qbz8AfiXc2aC4hkImBDsyqOfAhQeGvVi+nj3fVDwz3nKN/fO37EzRj9FCtJEVPeD2xhNXH4rJPOmAWKb8JXNIJRWFiwsetWQFSmxw742E7t1WjYgUhl0mDf1fT8wQO/7+Qq0vO86+pMmfR7mWTihgsofuuUaXrzrIFJMusNJ7AHRajAzGjL2usaJBuGvC489vF3+g8MenGvUYylW7JMY9mhKPaeJgI9T8J9JTnLkH3KKN8iYb11T40yzGByim05TYmJ7WIniAYvWvoG0cFukg1JtaE5eopqlKWWqFtNB36xBdqg9MMDjWIrEtkHObF3IpKgT7Ixm+b/Kv8C4LiQtPVcs5cHldWuKR8iUkTfymVU0bFOJ32ZeCCb8HjfWY/ekwXMmBhdD3zAfc9IiXXp8mhc1BKeg4ZJYqMIUdBfVvBuc5Z4xxmwCu2634/cQL7LUJzTME13zHby/3cx2L+vW3qAYEIThxmE+dyNyVUgPcup3fsgxD5Uk6lNWbe+2UwmL7X+pvEU5WNqUk2AMwf3jusRHYRSQuPd2PtVOBc/I6UNFn0S4i5enMq/Sh5znIKXlU6xzKxD1o2SWIhK1zXNu/F+qrZy4Vo9iQ3edhM6q0WPflfQcunoAIz53DkeY+46mxeLINez3joxTpLkOxAOqw6MjCmupeA4TRlPkuwa0dcYOLXn609WK81a9gwbq9qFi3h7xp2k/u8NzRy8fU6HMaJg1sGBx641pz3j2Q992mUhLyYniuGNyso3lZqzb78JkxPQ3pms5AdoZzgqCOuG/XCyOYb7hSO+zcob50SwHxHPcrrSrz2J5HsIui4jLQdZJUroZQ33lkKO6CyJhvY8CmI1B8Q+Cud4sTxsksa0UGgRhqzqH90jUxyXDo42+aTJAtMqxOOerQDxypM4MZPnQJPritiPxAAaaO87aBZ1YgpzRZLwJy/+kYPmWHJDy+HsDl2uVawaE8KfchcbZSmzJvD/mghViX4KqO3peFUYnUMdRQAZa6Bw4bu/7M2mgjDO3lEpk65h92qC2w8BccztyPpdN9TVtPGZ8wHLwr2h2E2Ee7Ks29jiDQjD+nlUoTTPRMwt3UwuytLVRolH8kog/vcaX4Y3uuNY9or0OtiSsWG2FZTN7FWPEUkP+/4dsBWMDxmEyisf+M83LsI8d7ALzcmSAjVfqpKxzVhU8LuyVslkZokbFFVGvwvC+KF87eu3mC0oGRJLcugkKzqSwk7txqePZJxGYmr2GGquwmsc2ByVCGsX+943CDRfJkUQ4Z7bWaA8PNbdj596e0UkuX9lpQMkXiJvyRuCx0C6Prdr3sQAmX72OAE8V7IqW6/nYRTmKzALaVeimAEl4n6nD489Eq54OI+0sXUrcSCvvsDIULkoMBmPDbf0az3d+hyTVc6cbJ0Nq6199Blvu3TUOuWeG5KO6KSOcX9Vp8/8/YiPHltl1u2e8FAzQw3x9sg4MTfyapPdvXge4Oa1DFC4SVTYcBnUqNrtxtJqrzPEd6hYQlwdY/LDhrtOs5SokNiDJlb1ccaOXDZpJPhvmNpxAPUaAZ5I2vh9a2uHfm6jrShT/8J3n4tPwEui1b2Nz7Xbyf6WeQXiHZ8TZrdq8WyoqWlc8IrdfMKl22yzPKC/vnkSDEBhEmYqSPTi1k0PAXkz5zaS4XW5cBUTZEcEFYMvhv5S+0qUXAPi0Zus5n7SysHy/+2hX345nI4XYklFpLEPj+mohBsAW0oQxNEnKmUQuL7ziV6QUE2tWUV/CgxK0uwGH5JGiBsLUzVKUVdCFnvKLvdT85tIeB5qxgx/I7wBEipMxRVJXceTdJy9I5QJZ/w4O/fwqNOXseczAWFPTRtUrx47EzK+nuZbQ6fEACs1s79LX9N7TPsOI6J5HLsXGbXmS1i2+KsLPoog8gp5Har3vtX9mDdeAzL5TrB3b+VJSLTy34O0Tma/HXjjTFaXE1RSUHnX2u5ZxFKfhNMn2GYr+p1zbRsQetJKIsilElkgsn/iXlNJn9+mj8ZqUFUG+3b444nwyfoRhwPnW352Ie/wagHjlAWggxrSB/Ah6O8wrVbRycS+I6q8+XgMFTJlaAjvg3XvKEEAcatztRjee8e0XlAf8Civb3BaDItqg+TSUEiqu84oeiR59auEERdWXX1gx0o08jhU8syfpfEk1K1uFPbWOvcN2IwOaJPqmDEj6mEUNBxM99KNXLXak1YYWy+Cmb1jaNMo8ZfI+DnL/1wWQTAs3O1ZXwKJ8uv9pBCNgB7cYDrXGy09b6PK2OpNGF8CkdUa0REj2uEqL3uDmMDIjgkXMld19Gxj8cs60BHgm8ygNTfVD4byBMbGJV0MU+0EjtYT+tsG5Cfg2Q5mZohxGhFirzCpYNGZEh0mFDbUFQtaZ48I9UgAxbugrlL0Knfezgbk0YuGplVZkfGZbZSxqgj5haN8KmD60SAUTdBTUmICOgQj5UDNdBHiTSO3KAWnbpDgqKDAQghD50Gl+KMkgDPoFRoOvWYHR2L7dysvTlo/9seoVEEf+vROrZdWGZC8IY5LB2vyYDaNOim+BrbGZrt1/CPr+GBi7kcpfl3uf0Dyza43a2+D5U7B1GNE9w3SSVShB8c8Tm2Kcs51GTvBQpHNbzhjNMTtj3jDHGVeseUSP3ffJcxIsgNbK93lRVNtjNWWSTKwdBTzBVsQqtE4IFQCUuF1fvcNUJxaEutOzWQWovQGpeUUumxrTpHM+Ev110PzvkBwXz9cpTWmDDi/+dd4atBwyxh9kJgu1bOxCSiwUqjg9yZLCULBnSFkgIOrQJJpBozcGNNJyZVgdbwAdoEmNFL7Ul8c3YAvZPfgND+P8pi6xE0Szg5BYCdAx7raAUWKSFO+OnL8n+TjnwKXPN7iE1aF9R75hGHpiR8r3vkh0pEE446dPPF4DgjiTwpqvDniYEBdrplStH8s8yclPJV0xTNjaTgFBya9O9e95eftHlkLi632XqqlKVwDQmfuZj8nFwjSGwHOjCiza3y4YrrN1HIGeMTZAXw8JEFpwBQlz+uHeCtGu0IJNPShdyNn+mer/vFkWbcko+X+N/onwwQUSBIpiano97Gnp4idXmcAmJU4165svJDXgtKvzRt9jJM2WPFFa5BkxuCpfziyKzbGiEkkYH3FSnIefq8kOupzJ1wrXkBem3ez0d3YoE82BdPscQcZcPZv3hgMNWX4Kz4r5thF3QmcWpUBUosxyQ0pJggsMWp2Ul6aNVsdgBrerJVEYsmO9n+nGMpDuPI2Dt6PgHhgxTLsbWl8n/9pACV2QIsoBrE4HolM5J/u8EO6Q8G3Yzlzys3SnR8s3KtK5L4r/gzMxPqK98tYI5CgHxuB6+R5pJ4Zs1lJBEndqfacmLISYA8y3I8noI17fpguZH0MlYlTd99/zIL10aFqu3xIpvaaU4DXVhiKtIgSEVhrpyCfbqN6FjqX4JeNd6pkFG1FRPd4tzzk6d0y32gs/lzbx+017tFRIW2Vb1JuBqaF/DROfedzD8adEIgBusH+l6EGq1s9ZuqqTZmoKJdfLNyIYEk+PrHBtSEZo1nYhuPHWJXD7mo7wMXO8HC0OHEDkiTE+yTMq2IiEK+Q2WiLZZEkO5Ltz+vAnXUXBLP7ceqPNSt/0XUdK8uVFrf5/JNGa0yC0D5LSJ4lICPeG4Xok4F8aTAIMo9TBfx77iv8u76sVRkR642VlsMH1YEgQuPzAR6KJYyxBwGADrZ02cyv6V/vaOZYv6s8sA6cvR2PleiFsrLgL0Lst5UlLwV1UwFylNkQraHfjJkw/pbf9jofa7Q6O0VEy5f8jvGhaOsYiLTHlZYjD3adzrtdb5DsKRH9bLr+pLV30xHmAsoyK1v1TI9xjd2bZJFZQsGb7e6MnYiWdiU6EYhB3jYbI+jys+C15cQ4d4aVuSl2cAABs4mcim3smiLJY4ICRACSw6n+lXZF/JFup1zDvdcyr59C/JlYmzGbjdViaVNsQaEiaICBnC/O+5CtGk0TrrgDYzMpmQ/3kVLjJIAq1Mf+CdfDX0+Z4brBDKahytCN9OLKvvFrwcouwNoQLWFgM4WUDOWVtUBtqpmXIyrmcCHHP9lygQnqNJL1JSOHCQJfzqLRncZjRyGOVkI5bsV77S551Ujk5bo8AoJq/YKwHIBmlTk/895fi/czqwNuVhTY0ZEsPnpi6tYzkPpB2hopdyM5EN9qSvP4tkjtd51LWQrB+1wVRPnON2fpYi+KVRjgTy9KLdPyOnyCnMyrcM7H4FU83Y84KBcNsPfIhCxMYaLnP1ypiN2xuawjfg3M4eSCMWvnEfyBUniHMoM9f0skqnd4+DRnkzV3lObsSjeY+PFCfXaY6w955dRU60qQG6g7FO749aAKDvIQ99iNS7UPHUu1w6pZGZVn4QcWDEoD8Zvgj7zML1LXscCCnQmkTlTXzd1hS6EepEUtpJUzdmh3gDAGzPs+AIaX3znGyVDrcNQJFDwCgW07DB3vJMGEYNfFeWyBvEue8vRltxImlJeOFHuT9rfD1e3+6Nmq5qeG2hQ/imfnAlExZPtZ2T9xuGMF3UmitYie/Vul7QqWX3xBJJFEf3nlfxluMMI6gPrMGAAA';tex.anisotropy=4

 const mat=new fn({uniforms:{tab:{value:tex}},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec2 q;uniform sampler2D tab;void main(){
 vec2 xy=q*vec2(1320.,444.);vec2 d=abs(xy-vec2(660.,222.))-vec2(624.,186.);
 if(length(max(d,0.))>36.)discard;
 vec3 rgb=texture2D(tab,q).rgb;
 float border=smoothstep(-2.,5.,max(d.x,d.y));vec2 cell=floor(xy*.10);
 float k=fract(52.982*fract(dot(cell,vec2(.06711056,.00583715))));
 rgb+=border*(.48*pow(k,7.)+.104*sin(xy.x*.027+xy.y*.039));
 gl_FragColor=vec4(rgb,1.);
 }`})
 shell.userData.plateMaterial=mat
 for(const side of [-1,1]){
 const group=new bt();root.add(group);group.position.set(side===1?2.388:-2.456,side===1?.582:.566,0)
 group.rotation.order='YXZ';group.rotation.y=side*Math.PI/2;group.rotation.x=side===1?-.22:-.045
 const board=new _t(new yi(.46,.1547),mat);board.name="沪G•LB113";group.add(board)
 }
}
function rigCar(shell,obj,id,pad){
 const children=shell.children.slice();
 function group(part,parent=shell){const q=new bt;parent.add(q);q.userData.part=part;return q}
 const body=group(1),seating=group(0),floor=group(3),power=group(3),left=group(1),right=group(1);
 const wheels=[group(2),group(2)],stops=[group(2),group(2)],axles=[null,[-1.104,1.504,.374,.835],[-1.18,1.5,.348,.873],[-1.414,1.46,.408,.858],[-.96,1.22,.316,.72]][id];
 const [front,rear,height,track]=axles,mid=id<=2,rx=id===4,suv=id===3;
 const steel=0x818996,iron=0x313744,black=0x141922,red=0xc32a24,brass=0xaa8052,bright=0xbac8ce;
 const hiddenDiscs=[];
 for(const o of children){
  if(o===obj||o===shell.userData.pods||o.userData.fairing){body.add(o);continue}
  if(o.userData.doorSide){(o.userData.doorSide>0?left:right).add(o);continue}
  if(o.userData.rolling){
   wheels[+(o.position.z>0)].add(o);
   for(const m of o.children)if(m.userData.innerBrake)hiddenDiscs.push(m);
  }else seating.add(o);
 }
 shell.updateMatrixWorld(true);
 // A single mesh can contain all four tires. Split its index by side, retaining shared attributes.
 const meshes=[];obj.traverseVisible(o=>{if(o.isMesh)meshes.push(o)});
 for(const mesh of meshes){
  const name=mesh.name,mat=mesh.material.name;
  const wheel=id===2?/^Mesh1_(M_0136|M_0129|Profiel|Tyre|de1|c2_|disc_|d_|c_)/.test(name):
    suv?/TiresGum|^Whl_HD|^Universal_Caliper|^wheel003/.test(name):rx&&/Pneu/.test(mat);
  if(!wheel)continue;
  if(suv)mesh.userData.wheelPart=/TiresGum|^wheel003/.test(name)?'tyre':/^Universal_Caliper/.test(name)?'caliper':/^Whl_HD/.test(name)?'rotor':'wheel';
  const brake=id===2?/^Mesh1_(c2_|disc_|d_|c_)/.test(name):suv&&/Caliper|Whl_HD/.test(name);
  const targets=brake?stops:wheels,g=mesh.geometry,idx=g.index,p=g.attributes.position,sets=[[],[]],v=_r();
  for(let i=0;i<(idx?.count??p.count);i+=3){
   const a=idx?idx.getX(i):i;
   sets[+(v.fromBufferAttribute(p,a).applyMatrix4(mesh.matrixWorld).z>0)].push(a,idx?idx.getX(i+1):i+1,idx?idx.getX(i+2):i+2)
  }
  if(!sets[0].length||!sets[1].length){targets[+!!sets[1].length].attach(mesh);continue}
  for(let side=0;side<2;side++){
   const partGeo=new g.constructor();for(const [key,attr] of Object.entries(g.attributes))partGeo.setAttribute(key,attr);partGeo.setIndex(sets[side]);const copy=new _t(partGeo,mesh.material);copy.castShadow=true;if(suv)copy.userData.wheelPart=mesh.userData.wheelPart;
   mesh.matrixWorld.decompose(copy.position,copy.quaternion,copy.scale);targets[side].add(copy)
  }
  mesh.removeFromParent()
 }
 const metal=new Map();
 function tube(parent,a,b,r,color,r2=r){
  const A=_r(...a),B=_r(...b),d=B.clone().sub(A),len=d.length(),seg=r>.09?48:16;
  if(!metal.has(color))metal.set(color,new vi({color,side:2,metalness:.42,roughness:.36,emissive:color,emissiveIntensity:.24}));
  const g=new yi(1,1,seg,5),p=g.attributes.position;
  for(let j=0;j<p.count;j++){
   const row=Math.floor(j/(seg+1)),theta=(j%(seg+1))*Math.PI*2/seg,rad=[0,r,r,r2,r2,0][row];
   p.setXYZ(j,rad*Math.cos(theta),rad*Math.sin(theta),row<3?0:len)
  }
  g.computeVertexNormals();const part=new _t(g,metal.get(color));parent.add(part);part.position.copy(A);part.quaternion.setFromUnitVectors(_r(0,0,1),d.normalize());return part
 }
 // Bind the lens shader once per material, before indices split across hinges.
 frontGuide(body,id)
 // The Urus tailgate trim was detached with the cabin in fitInterior.
 const panels=fitPanels(body,suv?shell:obj,id,{Group:bt,Mesh:_t,vec:_r})
 const bays=[new bt,new bt]
 for(const bay of bays){bay.visible=false;body.add(bay)}
 // Dark liners sit below the shut lines. The two mid-engine models already
 // include their rear power units. The Spider also has its original frunk.
 function tub(bay,x,y,len,width,height,slope){
  const inset=new bt;bay.add(inset);inset.position.set(x,y,0);inset.rotation.z=slope
  pad(inset,0,0,0,len,.045,width,black,0,.018)
  for(const side of [-1,1]){
   pad(inset,0,height/2,side*width/2,len,height,.058,black)
   pad(inset,side*len/2,height/2,0,.052,height,width,black)
   pad(inset,0,height,side*width/2,len,.018,.048,iron)
  }
  for(let j=-4;j<=4;j++)pad(inset,0,.025,j*width*.094,len*.8,.012,.019,iron)
 }
 if(id===2)tub(bays[0],-1.68,.32,.77,.90,.19,.26)
 if(!mid){
  const liner=new yi(1,1),Attr=liner.attributes.position.constructor
  liner.setIndex(null);liner.deleteAttribute('uv');liner.deleteAttribute('normal')
  liner.setAttribute('position',new Attr(engineLiner(id),3));liner.computeVertexNormals()
  bays[0].add(new _t(liner,new vi({color:0x0e121a,roughness:.8,side:2})))
  // Intake hoses, strut towers and a brace framing the front engine.
  const bay=bays[0],x=suv?-1.48:-.94,y=suv?.82:.60,z=suv?.53:.449
  for(const side of [-1,1]){
   const edge=z*side
   tube(bay,[x,y-.13,edge],[x,y,edge],.094,iron,.076)
   tube(bay,[x,y,edge],[x,y+.014,edge],.044,steel)
   tube(bay,[x-.52,y-.16,edge*.74],[x-.17,y-.045,edge*.86],.055,black)
   tube(bay,[x-.17,y-.045,edge*.86],[x+.05,y-.09,edge*.45],.053,iron)
   pad(bay,x-.50,y-.17,edge*.7,.20,.14,.18,iron)
   pad(bay,x+.22,y-.05,edge*.79,.17,.104,.17,black)
  }
  if(suv)tube(bay,[x,y+.03,-z],[x,y+.03,z],.018,steel)
  // Urus has a complete cargo bay in Cockpit_16, including the threshold.
  if(rx)tub(bays[1],1.54,.542,.69,1.08,.225,0)
 }
 // Build once on the first open. Batch the fixed fittings into one draw.
 let rotaryReady=false
 function rotaryHardware(){
  const parts=new bt
  dressRotary(parts,pad,tube)
  const positions=[],normals=[],colors=[],indices=[]
  for(const m of parts.children){
   m.updateMatrix()
   const g=m.geometry.applyMatrix4(m.matrix),base=positions.length/3
   const {position,normal}=g.attributes,color=m.material.color
   positions.push(...position.array);normals.push(...normal.array)
   for(let j=0;j<position.count;j++)colors.push(color.r,color.g,color.b)
   for(const ix of g.index.array)indices.push(base+ix)
   g.dispose()
  }
  const geo=new yi(1,1),Attr=geo.attributes.position.constructor
  geo.deleteAttribute('uv')
  for(const [name,values] of [['position',positions],['normal',normals],['color',colors]])
   geo.setAttribute(name,new Attr(new Float32Array(values),3))
  geo.setIndex(indices)
  const motor=new _t(geo,new vi({vertexColors:true,metalness:.39,roughness:.42,side:2}))
  motor.name='FD-engine-bay'
  bays[0].add(motor)
  rotaryReady=true
 }
 shell.userData.poseLids=(front,rear)=>{
  panels[0].hinge.rotation.z=front*panels[0].angle
  panels[1].hinge.rotation.z=rear*panels[1].angle
  bays[0].visible=front>.001;bays[1].visible=rear>.001
  if(rx&&bays[0].visible&&!rotaryReady)rotaryHardware()
 }
 // The rear view sees -Z on the right. Retain the single jet anchor for the close twin tips.
 if(rx){
  const lip=0x838b94,bore=0x08090b
  for(let z of [-.53,-.449]){
   tube(body,[1.78,.262,z],[2.013,.258,z],.034,iron,.039)
   tube(body,[1.977,.258,z],[2.058,.258,z],.039,lip,.038)
   tube(body,[2.058,.258,z],[2.059,.258,z],.0315,bore)
  }
  Object.assign(metal.get(lip),{metalness:.72,roughness:.23,emissiveIntensity:.17})
  shell.userData.outlet=[2.058,.258,-.4895]
  const frame=pad(body,2.094,.426,0,.033,.167,.308,0x151518,0,.011)
  const plate=document.createElement('canvas');plate.width=384;plate.height=192
  const ctx=plate.getContext('2d')
  ctx.fillStyle='#ecece4';ctx.fillRect(0,0,384,192)
  ctx.fillStyle='#183e37';ctx.textAlign='center'
  ctx.font='bold 35px sans-serif';ctx.fillText('MAZDA   ３００',192,50)
  ctx.font='italic bold 102px sans-serif';ctx.fillText('RX-7',192,159)
  for(let x of [36,348]){
   ctx.beginPath();ctx.arc(x,34,7,0,Math.PI*2);ctx.fill()
   ctx.fillStyle='#acb4ad';ctx.fillRect(x-4,32,8,3);ctx.fillStyle='#183e37'
  }
  const mark=new Js(plate);mark.colorSpace=dt;mark.anisotropy=2
  const plaque=new _t(new yi(.292,.149),new Zt({map:mark,color:0xd0d2d2,toneMapped:false}))
  plaque.rotation.y=Math.PI/2;plaque.position.set(2.111,.426,0);body.add(plaque)
 }
 // Schematic service components scaled to the axle positions of each car.
 const hardware=[group(2,stops[0]),group(2,stops[1])];
 for(const side of [-1,1]){
  const hub=hardware[+(side>0)],z=side*track;
  pad(floor,(front+rear)/2,.167,side*.43,rear-front+.72,.105,.092,iron);
  for(const x of [front,rear]){
   const radius=rx?.144:suv?.204:.185;
   if(id!==2){
    const disc=tube(hub,[x,height,z-.034*side],[x,height,z],radius,steel);
    if(rx)disc.material=driverFinish(disc.material.clone(),4,'brake');
    tube(hub,[x,height,z],[x,height,z+.023*side],radius*.53,iron);
    if(!suv)pad(hub,x+.78*radius,height,z,.072,.188,.087,red,.13);
    for(let j=0;j<16;j++){
     const a=j*.392699,px=x+Math.cos(a)*radius*.84,py=height+Math.sin(a)*radius*.84;
     tube(hub,[px,py,z],[px,py,z+.002*side],.005,black)
    }
   }
   tube(hub,[x,height,z+.02*side],[x,height,z+.054*side],.047,bright);
   for(const dy of [.18,.38])for(const dx of [-.19,.19])tube(floor,[x+dx,dy,.34*side],[x,dy+.04,.69*side],.021,steel);
   tube(floor,[x,.21,.67*side],[x,.61,.54*side],.033,black);
   for(let j=0;j<7;j++)tube(floor,[x,.33+j*.034,(.631-j*.011)*side],[x,.345+j*.034,(.626-j*.011)*side],.061,red);
  }
 }
 for(const x of [front,0,rear]){
  pad(floor,x,.155,0,.129,.093,1.03,iron);
  if(x)tube(floor,[x,height,-.727],[x,height,.727],.039,steel)
 }
 pad(floor,.04,.146,0,suv?2.04:1.51,.051,.801,black);
 tube(floor,[front,.249,0],[rear,.249,0],.061,iron);
 const px=mid?rear-.18:front+.2;
 power.position.x=px;
 pad(power,0,.35,0,.706,.276,.446,iron,0,.046);
 const cylinders=id===2?5:4,accent=id===1?red:id===2?0xf0ae1c:suv?0x515363:0x9a3430;
 if(rx){
  for(let j=-2;j<=2;j++)tube(power,[j*.12-.055,.455,0],[j*.12+.055,.455,0],.232,j%2?steel:iron);
  for(let j=0;j<2;j++)tube(power,[-.15+j*.28,.52,.17],[-.15+j*.28,.52,.33],.099,brass);
  pad(power,0,.684,0,.53,.06,.205,accent)
 }else{
  for(const sign of [-1,1]){
   const cover=pad(power,0,.59,sign*.206,.78,.155,.216,accent,0,.038);cover.rotation.x=sign*.49;
   for(let j=0;j<cylinders;j++){
    const x=(j-(cylinders-1)/2)*.144;
    tube(power,[x,.33,sign*.066],[x,.57,sign*.206],.074,steel);
    tube(power,[x,.49,sign*.269],[x*.74,.32,sign*.383],.032,brass);
    pad(power,x,.659,sign*.206,.034,.035,.14,black)
   }
   tube(power,[-.365,.3,sign*.38],[.365,.3,sign*.38],.049,brass)
  }
  pad(power,0,.641,0,.68,.097,.203,black,0,.036);
  for(let i=-3;i<=3;i++)pad(power,i*.08,.699,0,.024,.019,.181,steel);
  if(id===1)for(const z of [-.24,.24]){
   tube(floor,[front,.381,z-.112],[front,.381,z+.112],.148,steel);
   tube(floor,[front,.381,z-.026],[front,.381,z+.026],.153,0xf2782d)
  }
 }
 tube(power,[.35,.355,0],[.78,.355,0],.192,steel,.083);
 if(mid)power.rotation.y=Math.PI;
 shell.userData.explode=(v,b,r,f)=>{
  body.position.y=1.21*b+.48*f;seating.position.y=.2*b+.21*f;
  left.position.set(0,.68*b+.24*f,1.06*b);right.position.set(0,left.position.y,-left.position.z);
  for(let i=0;i<2;i++){
   wheels[i].position.z=(i?1:-1)*1.37*r;stops[i].position.z=(i?1:-1)*.62*r;
   hardware[i].visible=r>.01
  }
  hiddenDiscs.forEach(o=>o.visible=r<=.01);
  power.position.set(px+(mid?1:-1)*1.18*f,.52*f,0);power.visible=f>.005||(suv&&bays[0].visible);
  floor.visible=b>.01;floor.position.y=-.32*f;
 };
 shell.userData.explode(0,0,0,0);attachTails(body,id)
 if(suv){attachTails(body,id,panels[1].hinge);fitUrusPlate(body,shell)}
}

const driveLamp={get value(){return driving458.value||lightLevel.value}};
const lensData=[[-1.934,.595,.698],[-1.948,.571,.656],[-1.894,.475,.607],[-2.20,.821,.628],[-1.493,.697,.458]];
const lampBtn=Ot('lamps'),lightLevel={value:0},glows=[],wash=[];
let lights=false,rxLift=0,rxTime=0,rxBeam=0;
function tickRX(){
 const group=loaded.get(4)?.userData.pods;if(!group)return;
 const now=performance.now(),dt=Math.min(.05,Math.max(0,(now-rxTime)/1000));rxTime=now;
 const dest=lights&&activeCar===4?1:0;
 rxLift=Xn.clamp(rxLift+(dest?1:-1)*dt/(dest?.47:.40),0,1);
 const travel=.5-.5*Math.cos(Math.PI*rxLift);
 group.visible=rxLift>0;
 rxBeam=dest?bs(.78,.985,rxLift):0;
 for(const pivot of group.children){
 pivot.rotation.z=.725*(1-travel);
 pivot.children[2].material.uniforms.beam.value=rxBeam;
 }
}
function setLights(state){
 lights=state;lightLevel.value=+lights;lampBtn.setAttribute('aria-pressed',String(state));lampBtn.lastElementChild.textContent=state?'关闭车灯':'打开车灯';
 lastFrame=''
}
lampBtn.onclick=()=>{Ni();setLights(!lights)};
function lensTexture(){
 let c=document.createElement('canvas');c.width=c.height=128;
 let ctx=c.getContext('2d'),g=ctx.createRadialGradient(64,64,0,64,64,64);
 for(let [r,a] of [[0,1],[.07,.93],[.17,.41],[.42,.113],[1,0]])g.addColorStop(r,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,128,128);return new Js(c)
}
const glowMap=lensTexture();
for(let side of [1,-1]){
 for(let j=0;j<2;j++){
 let plane=new _t(new yi(1,1),new Zt({map:glowMap,transparent:true,blending:2,depthWrite:false,toneMapped:false,side:2}));
 plane.renderOrder=6;plane.raycast=()=>{};w.add(plane);
 if(j){plane.rotation.x=-Math.PI/2;plane.scale.set(6.1,1.97,1);wash.push({plane,side})}
 else glows.push({plane,side})
 }
}
function renderLights(){tickRX();const shine=activeCar===4?rxBeam:+lights;
 const [x,y,z]=lensData[activeCar],eye=t.position.clone().sub(n.target).normalize().applyQuaternion(w.quaternion.clone().invert());
 for(let {plane,side} of glows){
 plane.visible=shine>0&&V<.01;
 if(activeCar===0){
  // Position the bloom on the clear outer shell rather than behind the bumper.
  plane.position.set(-1.897,.64,side*.702);plane.scale.set(.66,.39,1)
 }else if(activeCar===4){plane.position.set(-1.537,.681,side*.523);plane.scale.set(.435,.288,1)}else{
  plane.position.set(x-.063,y+.033,side*(z+.046));plane.scale.set(activeCar===1?.55:.86,activeCar===1?.31:.57,1)
 }
 plane.quaternion.copy(w.quaternion).invert().multiply(t.quaternion);
 plane.material.color.setHex(activeCar===4?0xffdab0:activeCar===0?0xf8faff:0xf3faff);plane.material.opacity=activeCar===0
  ?shine*.91*bs(.04,.64,-eye.x+.54*side*eye.z+.27*eye.y)
  :shine*(activeCar===4?.67:.54)*bs(-.02,.6,-eye.x+.52*side*eye.z)
 }
 for(let {plane,side} of wash){plane.visible=shine>0&&V<.01;plane.position.set(x-1.48,.004,side*.95);plane.material.color.setHex(activeCar===4?0xffd6a2:activeCar===0?0xfdfbff:0xf2f8ff);plane.material.opacity=shine}
}
// Keep the light pattern in the car's rest frame, including during a drift.
function frontGuide(root,id){
 const match=[null,/Window_Material|LightA_Material/,/^(Head_Lights|f_light1)$/, /LLight_Geo|LWindow_Geo/][id]
 if(!match)return
 const paths=[null,
  [[[.555,.545],[.745,.544],[.84,.619],[.78,.632]]],
  [[[.509,.469],[.594,.467],[.64,.435]],[[.594,.467],[.648,.524]],[[.644,.497],[.716,.502],[.76,.49]],[[.716,.502],[.79,.566]]],
  [[[.416,.823],[.59,.824],[.736,.79],[.812,.863],[.771,.892],[.677,.878]]]
 ][id]
 const bulbs=[null,[[.637,.588],[.707,.594]],[[.57,.501],[.709,.545]],[[.534,.85],[.595,.854],[.657,.853]]][id]
 const lines=paths.flatMap(path=>path.slice(1).map((p,i)=>'rail=min(rail,ledSeg(lq,vec2('+path[i]+'),vec2('+p+')));')).join('\n')
 const dots=bulbs.map(p=>'spot=min(spot,length((lq-vec2('+p+'))*vec2(.67,1.)));').join('\n')
 root.updateWorldMatrix(true,true)
 const inv=root.matrixWorld.clone().invert()
 root.traverse(o=>{
  if(!o.isMesh||!match.test(o.material?.name||''))return
  const mat=o.material,rest=inv.clone().multiply(o.matrixWorld),prev=mat.onBeforeCompile,key=mat.customProgramCacheKey()
  mat.customProgramCacheKey=()=>key+'-optics'+id
  mat.onBeforeCompile=h=>{
   prev.call(mat,h)
   h.uniforms.guideSpace={value:rest};h.uniforms.driveLamp=driveLamp
   h.vertexShader='uniform mat4 guideSpace; varying vec3 lensPos;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlensPos=(guideSpace*vec4(position,1.)).xyz;')
   h.fragmentShader=`varying vec3 lensPos;uniform float driveLamp;
    float ledSeg(vec2 q,vec2 a,vec2 b){vec2 d=b-a;return length(q-a-clamp(dot(q-a,d)/dot(d,d),0.,1.)*d);}
   `+h.fragmentShader.replace('#include <dithering_fragment>',`#include <dithering_fragment>
    if(driveLamp>0. && lensPos.x<${[0,-1.52,-1.35,-1.90][id]} && lensPos.y>${[0,.485,.39,.735][id]} && lensPos.y<${[0,.68,.62,.94][id]} && abs(lensPos.z)>.38){
     vec2 lq=vec2(abs(lensPos.z),lensPos.y);float rail=1.,spot=1.;
     ${lines}
     ${dots}
     float aa=clamp(fwidth(rail)*.53,.001,.009);
     float bar=1.-smoothstep(.009-aa,.009+aa,rail);
     float low=1.-smoothstep(.009,.018,spot);
     vec3 white=vec3(${[null,'.96,.981,1.','.96,.985,1.','.935,.97,1.'][id]});
     gl_FragColor.rgb=.27*gl_FragColor.rgb+white*(1.12*bar+1.3*low+.45*exp(-rail*69.)+.60*exp(-spot*48.));
     gl_FragColor.a=1.;
    }`)
  }
 })
}
const loaded=new Map(),switches=[...document.querySelectorAll('[data-car]')];
let activeCar=0,serial=0;
const lacquer={value:_r(-1,0,0)},choices=[0,3,1,3,4],factory=choices.slice();
function paintRGB(car,id){
 if(car===3&&id===4)return [.471,.482,.49];
 if(car===3&&id===1)return [1,.424,0];const colors=car===4?[[.741,.137,.188],[.09,.098,.122],[.149,.482,.459],[.96,.98,1],[.318,.235,.345]]:car===2?[[.514,.871,.098],[1,.769,0],[1,.384,0],[0,.651,.871],[.125,.129,.153]]:[[.97,.055,.07],[1,.72,.04],[.1,.47,1],[.96,.98,1],[.155,.18,.22]]
 return colors[id]
}
// Linear RGB. Shared by the embossed leather and the four door inserts.
function setSETrim(m,orange=false){
 m.color.setRGB(...(orange?[1,.162,.003]:[.057,.014,.27]))
 m.emissive.set(orange?0x8d3704:0x28105c)
 m.emissiveIntensity=orange?.42:.28
}
function setPaint(id){
 choices[activeCar]=id;
 if(activeCar===3){
   const plate=loaded.get(3)?.userData.plateMaterial
   if(plate)plate.visible=id===3
   const orange=id===1;
   Ot('car-info').textContent=['经典红','原厂橙','海蓝','珍珠白','原厂灰 · Grigio Telesto'][id]+(orange?' · 橙黑座舱':' · 黑紫座舱')+' · 四门独立开合';
   for(const m of loaded.get(3)?.userData.seAccents||[])setSETrim(m,orange)
 }
 if(activeCar===2)Ot('car-info').textContent=document.querySelector('[data-paint="'+id+'"]').title+' · 双门跑车 · 拆解为结构示意';
 if(activeCar===4)Ot('car-info').textContent=document.querySelector('[data-paint="'+id+'"]').title+' · 双转子 · FD3S · 拆解为结构示意';
 const paint=paintRGB(activeCar,id)
 if(activeCar===4&&loaded.get(4)?.userData.fdLid)loaded.get(4).userData.fdLid.color.setRGB(...paint.map(v=>Math.pow(v,2.2)))
 if(activeCar!==4&&id===factory[activeCar])lacquer.value.set(-1,0,0);else lacquer.value.set(...paint)
 document.querySelectorAll('[data-paint]').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===id)))
 lastFrame=''
}
document.querySelectorAll('[data-paint]').forEach((b,j)=>b.onclick=()=>setPaint(j))

// Driving and display share the material objects. Position detail in the
// unposed model, but compute reflection and gloss from the current camera.
// These base shaders serve the 458, Huracán and FD. The SF90 and Urus keep
// their own paint and lighting paths.
// Use a single coat for all vehicle views.
// Preserve the native material for lamps, painted-in trim and turn signals.
function seriesCoat(h,id,glass,point){
 const atlas=point==='driverPoint'
 Object.assign(h.uniforms,{seriesTint:lacquer,driving458})
 if(!atlas)Object.assign(h.uniforms,reflectedCoast,{surfaceView})
 const protect=id===1&&glass?'p.x < -1.46 || p.x > 1.7':
   id===3&&!glass?'(p.y>1.47 && p.z<.51 && p.x>-.35 && p.x<.96)||coachTrim>.5||(p.z>.93&&p.y>1.105)':
   id===2&&!glass?'p.y<.15||(p.y<.22&&p.x>1.5)':'false'
 const color=id===2?'vec3(1.,.68,.012)':'vec3(.96,.975,1.)'
 // The realistic coat runs before the legacy paint path. Use the same
 // low-res race atlases as the 458, retaining the selected garage sky.
 const block=`
 {
   vec3 p=vec3(${point}.xy,abs(${point}.z));
   vec3 n=normalize(normal),eye=normalize(vViewPosition);
   vec3 w=inverseTransformDirection(n,viewMatrix);
   vec3 r=inverseTransformDirection(reflect(-eye,n),viewMatrix);
   float edge=pow(clamp(1.-abs(dot(n,eye)),0.,1.),4.);
   float h=r.y+.11*r.x-.05*r.z;
   float aa=max(.004,fwidth(h));
   float key=.5+.5*dot(w,normalize(vec3(-.5,.84,.53)));
   float rise=smoothstep(-.1,.93,w.y);
   vec3 sky=sqrt(max(vec3(0.),reflectedSky(r,-.038+.156*h)))*(1.-.82*study);
   float belt=1.-smoothstep(.003,.031+aa,abs(h-.37));
   float rim=1.-smoothstep(.0,.018+aa,abs(h-.89));
   float band=(belt+.73*rim)*(.033/(aa+.033));
   float zone=smoothstep(-.65,.72,r.x-.38*r.z);
   vec3 neon=mix(vec3(.02,.74,1.),vec3(1.,.085,.47),zone);
   vec3 glint=clearGlint(r,edge)+vec3(.72,.85,1.)*band*(.26+.37*edge);
   glint+=neon*(.045+.12*edge)*(1.-smoothstep(.01,.19,abs(h-.14)));
   ${glass?`
   vec3 finish=vec3(.012,.027,.046)+sky*vec3(.33,.42,.48)*(.86+.83*edge)+glint*.58+.064*edge;
   float alpha=${atlas?'clamp(.46+.32*edge+.1*band+.12*driving458,.46,.94)':'1.'};
   `:`
   vec3 pigment=seriesTint.r<0.?${color}:seriesTint;
   float height=smoothstep(.08,${id===3?'1.12':'.76'},p.y);
   float light=(.29+.38*key+.21*rise)*(.59+.41*height);
   float flakes=metallicFlake(p)*(.031+.077*rise);
   vec3 finish=pigment*light+mix(pigment,vec3(1.),.52)*flakes;
   finish+=sky*(.13+.41*edge)+glint+vec3(.044,.07,.105)*edge;
   finish+=min(vec3(.22),reflectedLight.directSpecular*.27);
   ${id===3?`if(p.x>2.18&&p.y>.70&&p.y<1.19){
     float hatch=smoothstep(2.18,2.23,p.x)*(1.-smoothstep(.63,.82,p.z))*smoothstep(.72,.78,p.y)*(1.-smoothstep(.96,1.0,p.y));
     finish=mix(finish,pigment*(.56+.23*smoothstep(.75,.995,p.y))+vec3(.026,.034,.05)+glint*.10,.84*hatch);
   }`:''}
   float alpha=1.;
   `}
   if(!(${protect})){
    gl_FragColor=vec4(finish,alpha);
    return;
   }
 }
 `
 const marker=atlas?'vec3 N=normalize(normal),V=normalize(vViewPosition);':'#include <colorspace_fragment>'
 // The driver shader has an outer local scope, the coach shader starts
 // after output conversion. Both emit display-space colour.
 const at=h.fragmentShader.lastIndexOf(marker)
 if(at<0)throw Error('Missing finish hook')
 const split=at+(atlas?0:marker.length)
 h.fragmentShader='uniform float driving458;uniform vec3 seriesTint;\n'+
   h.fragmentShader.slice(0,split) +
   block+h.fragmentShader.slice(split)
 if(!atlas)h.fragmentShader=h.fragmentShader.replace(/void main\s*\(\s*\)\s*\{/,clearLayer+'\n$&')
}

function driverFinish(m,id,kind,rest=null){
 const paint=kind==='body',glass=kind==='glass',coated=paint||glass;
 const original458=id===0&&!rest;
 if(paint||kind==='tyre'||glass)m.userData.raceHull=true;
 const key=['driverFinish61',id,kind,Boolean(rest)].join(':');
 m.customProgramCacheKey=()=>key;
 m.roughness=paint?.26:glass?.12:kind==='tyre'?.9:kind==='brake'?.44:.28;
 m.metalness=paint?.36:glass||kind==='tyre'?0:.88;
 m.onBeforeCompile=h=>{
  if(coated)Object.assign(h.uniforms,sky.material.uniforms,reflectedCoast,{surfaceView});
  if(paint)h.uniforms.driverColor=lacquer;
  if(rest)h.uniforms.driverRest={value:rest};
  const local='varying vec3 driverPoint;\n';
  h.vertexShader=local+(rest?'uniform mat4 driverRest;\n':'')+h.vertexShader.replace(
   '#include <begin_vertex>',
   '#include <begin_vertex>\n driverPoint='+(rest?'(driverRest*vec4(position,1.)).xyz':'position')+';');
  // Composite in linear light, upstream of Three's tone map and sRGB output.
  h.fragmentShader=local+(coated?lakeShader+'\n'+clearLayer:'')+(paint?'uniform vec3 driverColor;\n':'')+
   h.fragmentShader.replace('#include <opaque_fragment>',`
   {
    vec3 N=normalize(normal),V=normalize(vViewPosition);
    vec3 W=inverseTransformDirection(N,viewMatrix);
    vec3 R=inverseTransformDirection(reflect(-V,N),viewMatrix);
    vec3 P=driverPoint;
    float facing=clamp(abs(dot(N,V)),0.,1.);
    float rimLight=pow(1.-facing,4.);
    float keyLight=dot(W,normalize(vec3(-.43,.86,.41)));
    ${coated?clearFinish(id,glass):wheelFinish(id,kind,original458)}
   }
   #include <opaque_fragment>`);
  // Keep the FD's clearFinish for paint and glass. The series coat would
  // bypass its tone-mapped skyline reflections and specular highlights.
  if(id!==0&&id!==4&&coated)seriesCoat(h,id,glass,'driverPoint')
  if(id===0&&coated){
   Object.assign(h.uniforms,{reflection458,realFinish,driving458})
   coat458(h,glass)
  }
 };
 return m
}

function clearFinish(id,glass){
 // One panorama sample per surface. Compress its elevation to put the
 // skyline across the shoulder, and use a soft horizon below it.
 return `
  float skyY=R.y+.12*R.x-.075*R.z;
  float skyWeight=smoothstep(-.21,.15,skyY);
  vec3 skyColor=reflectedSky(R,${glass?'-.063+.143*skyY':'-.023+.126*skyY'});
  vec3 env=mix(vec3(.012,.014,.021),vec3(.088,.123,.164),skyWeight);
  float skyDetail=1.-smoothstep(.024,.14,length(fwidth(R)));
  env+=skyColor*(1.-.8*study)*mix(.48,2.15,skyWeight)*(.16+.84*skyDetail);
  float softbox=abs(skyY-.52);
  float blur=clamp(fwidth(skyY),.003,.20);
  float strip=(1.-smoothstep(.002,.035+blur,softbox))*.022/(.022+blur);
  float sunSpot=pow(max(0.,dot(R,normalize(vec3(.53,.77,-.37)))),150.);
  vec3 lamps=vec3(.66,.83,1.)*strip+vec3(1.,.82,.57)*sunSpot*3.;
  ${glass?`
    vec3 tint=vec3(.004,.010,.018)+vec3(.005,.009,.012)*skyWeight;
    outgoingLight=tint+(env*vec3(.66,.87,1.)+lamps*.46)*(.118+.42*rimLight)+clearGlint(R,rimLight)*.37;
    diffuseColor.a=clamp(.51+.38*rimLight+.14*skyWeight,.48,.94);
    ${id===4?'if(P.x < -1.35)outgoingLight+=vec3(.49,.043,.002)*smoothstep(.48,.53,abs(P.z));':''}
  `:`
    vec3 factoryColor=${id===0?'mix(vec3(.82,.036,.056),vec3(.93,.052,.071),max(realFinish,driving458))':id===2?'vec3(1.,.634,.012)':'vec3(.318,.235,.345)'};
    vec3 base=driverColor.r>=0.?driverColor:factoryColor;
    base=pow(base,vec3(2.2));
    float flakes=metallicFlake(P);
    float flakeLight=pow(max(0.,dot(R,normalize(vec3(-.72,.63,.19)))),9.);
    float crown=smoothstep(-.68,.88,keyLight);
    float heightFade=smoothstep(.12,.85,${id===0?'-P.z':'P.y'});
    float upward=smoothstep(-.18,.74,W.y+.09*keyLight);
    float shade=.064+(.048+.234*crown+.51*upward)*(.46+.54*heightFade);
    float gloss=.044+.41*rimLight;
    vec3 coat=(env+lamps*1.41)*(gloss+.023)+clearGlint(R,rimLight);
    vec3 color=base*(shade+.29*flakeLight+flakes*(.042+.32*flakeLight));
    color+=sqrt(base)*(.19*env+.061*flakeLight);
    color+=min(reflectedLight.directSpecular,vec3(1.5))*.19;
    color=coat+color*(1.-gloss);
    ${id===4?`
    // Give the FD's white pearl room for reflected colour. Keep the other
    // lacquers on their original curve, and use the existing panorama sample.
    if(driverColor.r>.9 && driverColor.g>.9 && driverColor.b>.9){
      float dusk=step(1.5,environmentId)*(1.-step(.5,surfaceView.z));
      float harbourLight=step(.5,environmentId)*(1.-dusk);
      float shoulder=smoothstep(-.2,.55,skyY);
      // Blue-violet skylight in the flanks, neutral pearl on upward faces.
      // At sunset the roof catches the warm sky above the cooler street.
      vec3 fill=mix(vec3(.43,.47,.97),vec3(.74,.81,1.),upward);
      fill=mix(fill,vec3(.98,.77,.69),dusk*(.32+.53*upward));
      vec3 cool=mix(vec3(.15,.4,1.),vec3(.37,.19,1.),harbourLight);
      vec3 warm=mix(vec3(1.,.52,.17),vec3(1.,.18,.51),harbourLight);
      float line=1.-smoothstep(.008,.068+blur,abs(skyY+.12));
      float edgeGlow=1.-smoothstep(.02,.24+blur,abs(skyY-.25));
      vec3 bounce=mix(cool,warm,smoothstep(-.5,.6,R.x-.3*R.z));
      vec3 city=sqrt(max(skyColor,vec3(0.)))*(.20+.17*rimLight)*(.32+.68*skyDetail);
      vec3 pigment=base*fill*(shade*.75+.14*flakeLight+flakes*.045);
      color=pigment*(1.-gloss)+coat+(.96-.72*study)*(city+bounce*(line*.18+edgeGlow*.096)+cool*.084*(1.-shoulder));
    }
    ` : ''}
    ${id===0?`
      // The 458 atlas also contains unpainted grilles, seams and trim.
      float paintMask=smoothstep(.022,.076,diffuseColor.r-1.48*diffuseColor.g);
      color*=.66+.34*smoothstep(.04,.57,diffuseColor.r);
      outgoingLight=mix(outgoingLight*.59,color,paintMask);
    `:id===2?`
      if(P.y<.15||(P.y<.22&&P.x>1.5))color*=vec3(.15,.17,.21);
      outgoingLight=color;
    `:`
      if(P.x< -1.72&&P.y<.49&&P.y>.415&&abs(P.z)>.36&&abs(P.z)<.62)
        color=mix(vec3(.012,.01,.009),vec3(.53,.096,.004),smoothstep(.48,.535,abs(P.z)));
      outgoingLight=color;
    `}
  `}
 `
}

// Wheel dimensions are in the local coordinates of each asset. The 458
// rotates around X, the RX-7 uses separate procedural rims. Huracán and
// RX-7 tyres each share a single mesh across their four wheel wells.
function wheelFinish(id,kind,original458){
 const rubber=kind==='tyre',disc=kind==='brake';
 const hub=original458?'vec2(P.y,-P.z)':id===0?'P.xy-vec2(P.x<0.?-1.16:1.50,.38)':
   id===2?'P.xy-vec2(P.x<0.?-1.1916:1.5009,.3457)':rubber?
   'P.xy-(P.x<0.?vec2(-1.2433,.3423):vec2(1.1324,.3487))':'P.xy';
 return `
  vec2 face=${hub};
  float radius=length(face);
  ${rubber?`
   float wheelRadius=${original458?'.299':id===2?'(P.x<0.?.3054:.3207)':'(P.x<0.?.3174:.3198)'};
   float widthAt=${original458?'(P.x+.108)/.101':id===2?'(abs(P.z)-(P.x<0.?.8767:.8622))/(P.x<0.?.137:.174)':'(abs(P.z)-(P.x<0.?.7174:.706))/.162'};
   float shoulder=radius/wheelRadius;
   ${sportsRubber}
   ${original458?'rubberColor*=.76+.52*clamp(diffuseColor.g*24.,0.,1.);':''}
   outgoingLight=rubberColor*(1.-.83*tread*cuts);
  `:`
   // Derive the anisotropic highlight axis from the actual surface
   // gradients, including models without tangent attributes.
   float groove=${disc?'radius':'dot(face,vec2(.82,.572))+.13*P.z'};
   float grainAA=1.-smoothstep(.0006,.0036,fwidth(groove));
   float grain=(.63*sin(groove*1723.)+.37*sin(groove*2689.))*grainAA;
   vec3 T=dFdx(vViewPosition)*dFdy(groove)-dFdy(vViewPosition)*dFdx(groove);
   T*=inversesqrt(max(dot(T,T),1.e-19));
   vec3 H=V+mat3(viewMatrix)*normalize(vec3(-.36,.78,.51));
   H*=inversesqrt(max(dot(H,H),1.e-8));
   float along=dot(T,H),across=dot(cross(N,T),H);
   float sheen=exp(-62.*along*along-4.8*across*across)*max(0.,dot(N,H));
   float reflection=.09+.45*smoothstep(-.21,.11,R.y)+.30*max(0.,R.y);
   vec3 skyTint=mix(vec3(.68,.62,.63),vec3(.75,.86,1.),smoothstep(-.52,.46,R.y));
   vec3 alloy=skyTint*reflection*(.43+.26*keyLight)+vec3(.92,.88,.79)*sheen*.59;
   alloy+=.18*min(reflectedLight.directSpecular,vec3(1.8))+.044*rimLight;
   ${machinedWheel}
   ${disc?`
     float band=smoothstep(.076,.106,radius);
     vec3 steel=alloy*(.17+.245*band)+vec3(.023,.024,.027)*band*(1.+.20*lathe);
     ${original458?'steel*=.42+.64*smoothstep(.02,.31,diffuseColor.g);':''}
     outgoingLight=steel;
   `:original458?`
     float silver=smoothstep(.014,.20,diffuseColor.g);
     outgoingLight=(diffuseColor.r>diffuseColor.b*2.8&&diffuseColor.g>.13)?
       diffuseColor.rgb:mix(min(outgoingLight,vec3(.38))*.73,alloy,silver);
   `:`
     outgoingLight=alloy*${id===2?'.57':'.86'};
   `}
  `}
 `
}

function finishPaint(h){
 h.uniforms.lacquer=lacquer;
 const i=h.fragmentShader.lastIndexOf('}')
 h.fragmentShader='uniform vec3 lacquer;\n'+h.fragmentShader.slice(0,i)+`
 if(lacquer.r>=0.){
 vec3 base31=gl_FragColor.rgb;
 float peak31=max(base31.r,max(base31.g,base31.b));
 float shine31=min(base31.r,min(base31.g,base31.b));
 gl_FragColor.rgb=lacquer*(.12+.93*peak31)+vec3(.28*shine31*shine31+.12*pow(max(peak31,0.),5.));
 }
 }`
}

function pearl(m,matrix,glass){
 m.map=null;m.metalness=.23;m.roughness=.3;m.side=2;m.opacity=1;m.depthWrite=true;m.transparent=false;m.alphaTest=0;
 m.customProgramCacheKey=()=>glass?'spider-windscreen':'spider-pearl';
 m.onBeforeCompile=h=>{
 Object.assign(h.uniforms,sky.material.uniforms);h.uniforms.frameRest={value:matrix};h.uniforms.switchLight=driveLamp;
 h.vertexShader='uniform mat4 frameRest; varying vec3 coach;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ncoach=(frameRest*vec4(position,1.)).xyz;')
 h.fragmentShader=lakeShader+'\nvarying vec3 coach;uniform float switchLight;\n'+h.fragmentShader.replace('#include <colorspace_fragment>',`
 #include <colorspace_fragment>
 vec3 N=normalize(normal),V=normalize(vViewPosition),P=vec3(coach.xy,abs(coach.z));
 vec3 R=inverseTransformDirection(reflect(-V,N),viewMatrix),W=inverseTransformDirection(N,viewMatrix);
 float edge=pow(max(0.,1.-abs(dot(N,V))),3.);
 vec2 uv=vec2(coach.x+.72*coach.z,coach.y-.21*coach.x+.31*coach.z);
 float nib=fract(sin(dot(floor(uv*vec2(6.,93.)),vec2(37.1,55.1)))*1347.)-.5;
 float sfV=R.y+.19*R.x+nib*.094;
 float strip=smoothstep(.41,.46,sfV)*(1.-smoothstep(.53,.57,sfV))+.72*smoothstep(.85,.89,sfV)*(1.-smoothstep(.92,.99,sfV));
 vec3 env=sqrt(max(vec3(0.),lakeView(R,.05+.21*(sfV-.37))));
 ${glass?`
 vec3 c=vec3(.028,.062,.103)+vec3(.084,.137,.188)*strip+min(env,vec3(.37))* .24+edge*.13;
 if(P.x< -1.46)c=vec3(.03,.05,.071)+.24*env+vec3(.36,.47,.54)*switchLight;
 if(P.x>1.7)c=vec3(.41,.019,.008)+.13*env;
 `:`
 float fenderBlend=smoothstep(1.11,1.27,P.x)*(1.-smoothstep(1.89,2.13,P.x))*smoothstep(.78,.855,P.y)*smoothstep(.74,.835,P.z);
 float up=smoothstep(-.45,.82,W.y+.13*W.z-.12*W.x);
 vec3 c=mix(vec3(.25,.235,.276),vec3(.635,.646,.699),up);
 c+=vec3(.098,.086,.074)*smoothstep(.15,.85,-W.x)+.104*edge;
 c+=vec3(.16,.14,.131)*strip+env*.13+vec3(.26,.135,.037)*smoothstep(.55,.98,R.x)*(.31+.66*strip);
 c+=.032*nib+.048*smoothstep(.14,.165,sfV);
 c=mix(c,vec3(.49,.49,.54)+vec3(.235,.245,.262)*smoothstep(.792,.964,P.y)+.028*nib+.033*strip,fenderBlend*.91);
 `}
 gl_FragColor.rgb=c;`);if(!glass)finishPaint(h);seriesCoat(h,1,glass,'coach');
 }
}

// The brush grain follows the unposed metal. Reflections respond to orbit and environment.
function seRimMaterial(m){
 m.customProgramCacheKey=()=>'urus-se-alloy4';
 m.onBeforeCompile=h=>{
   const vary='varying vec3 seWheelPoint;\n';
   h.vertexShader=vary+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nseWheelPoint=position;');
   h.fragmentShader=vary+`// The Urus SE atlas reserves the short grey swatch at the top for the alloy.
// Keep rubber, valve, badge, fasteners and brake disc on their original maps.
vec3 seAlloy(vec2 st,vec3 point,vec3 N,vec3 V,vec3 original){
 if(st.y>.091 || st.x<.367 || st.x>.431) return original;
 vec3 R=reflect(-V,N);
 vec2 hub=point.x<0.0?vec2(-1.512,.395):vec2(1.495,.395);
 vec2 d=point.xy-hub;
 float cut=abs(point.z)-(point.x<0.0?.845:.867);
 float face=abs(dot(V,N)), r=length(d);
 float lip=smoothstep(.276,.288,r)*(1.-smoothstep(.302,.313,r));
 float bright=smoothstep(.045,.117,cut);
 float edge=1.-face;
 float strip=R.y+.29*R.x+.46*d.y-.21*d.x;
 float key=1.-smoothstep(.026,.145,abs(strip-.32));
 float line=1.-smoothstep(.02,.095,abs(strip+.21));
 float sky=smoothstep(-.22,.65,strip);
 float cutLight=clamp(.60+.37*N.y-.11*N.x,.19,1.);
 vec3 metal=mix(vec3(.054,.069,.094),vec3(.42,.51,.64),sky)*cutLight;
 metal+=vec3(1.12,1.10,1.04)*key+vec3(.28,.38,.46)*line;
 metal+=vec3(.49,.26,.103)*smoothstep(.68,.97,R.x)*smoothstep(-.4,.4,strip);
 metal+=vec3(.24,.30,.37)*edge*edge+.075*lip;
 return mix(original*.7,metal*(.21+bright*.48+.14*lip),smoothstep(.0,.046,cut)) + min(original,.70)*.12;
}
`+h.fragmentShader.replace('#include <opaque_fragment>',`
    #ifdef USE_MAP
     outgoingLight=seAlloy(vMapUv,seWheelPoint,inverseTransformDirection(normal,viewMatrix),inverseTransformDirection(normalize(vViewPosition),viewMatrix),outgoingLight);
    #endif
    #include <opaque_fragment>`);
 }
}
function finishCoachwork(obj,id){
 obj.traverse(mesh=>{
  if(!mesh.isMesh)return;
  const m=mesh.material,name=m.name,n=mesh.name,fd=id===4,suv=id===3;
  const body=fd?/carosserie/i.test(name):suv?name==='WhiteCar':/^(FrontColor|phong2|Color_B04_2)$/.test(name);
  const glass=fd?/Vitre_de/i.test(name):suv?/glass_003/i.test(n):/^window/.test(name);
  const kind=body?'body':glass?'glass':
   (fd?/Pneu/.test(name):suv?/TiresGum/.test(n):/^Mesh1_(Profiel|Tyre)/.test(n))?'tyre':
   (suv&&/gloss_black|matt_black|silver_002_ChromeBLurred/.test(n)||id===2&&/Carbon_Fiber|^black[125]?$/.test(name)||fd&&/Join_de|Garde_boue/.test(name))?'trim':
   (fd?/Roue/.test(name):suv?/^wheel003/.test(n):/^Mesh1_(M_0136|M_0129|de1)/.test(n))?'rim':
   (suv?/^Universal_Caliper/.test(n):id===2&&/^Mesh1_(c2_|c_)/.test(n))?'caliper':
   (suv?/^Whl_HD/.test(n):id===2&&/^Mesh1_(disc_|d_)/.test(n))?'brake':'';
  if(suv&&kind==='rim'&&m.map){seRimMaterial(m);return}
  if(!kind||suv&&kind!=='body')return;
  const trim=suv&&body&&!!mesh.geometry.attributes._trim,rest=mesh.matrixWorld.clone();
  const metal=kind==='rim',rubber=kind==='tyre',isFDWheel=fd&&metal;
  m.map=null;m.roughness=rubber?.81:.39;m.metalness=rubber?0:.33;m.transparent=false;m.depthWrite=true;m.alphaTest=0;m.opacity=1;
  if(body||glass||fd)m.side=2;
  if(isFDWheel)obj.userData.rim=m;
  if(!suv&&(body||glass||metal||rubber||kind==='brake')){
   if(glass){m.transparent=true;m.depthWrite=false;m.forceSinglePass=true}
   driverFinish(m,id,kind,isFDWheel?null:rest);
   return;
  }
  m.customProgramCacheKey=()=>['brush21',id,kind,trim].join('-');
  m.onBeforeCompile=h=>{
   if(body||glass)Object.assign(h.uniforms,sky.material.uniforms);
   h.uniforms.coachRest={value:rest};
   const vary='varying vec3 coachPoint;varying float coachTrim;\n';
   h.vertexShader=vary+(trim?'attribute float _trim;':'')+'uniform mat4 coachRest;\n'+h.vertexShader.replace('#include <begin_vertex>',`
   #include <begin_vertex>
   coachPoint=${isFDWheel?'position':'(coachRest*vec4(position,1.)).xyz'};coachTrim=${trim?'_trim':'0.'};`);
   h.fragmentShader=((glass||body)?lakeShader+'\n':'')+vary+h.fragmentShader.replace('#include <colorspace_fragment>',`
   #include <colorspace_fragment>
   vec3 N=normalize(normal),V=normalize(vViewPosition);
   vec3 R=inverseTransformDirection(reflect(-V,N),viewMatrix);
   vec3 W=inverseTransformDirection(N,viewMatrix),P=vec3(coachPoint.xy,abs(coachPoint.z));
   float edge=pow(max(0.,1.-abs(dot(N,V))),3.);
   float key=dot(W,normalize(vec3(-.35,.94,.13)))+.16*N.x;
   vec2 mark=vec2(coachPoint.x+.7*coachPoint.z,coachPoint.y-.215*coachPoint.x+.34*coachPoint.z);
   float ink=fract(sin(dot(floor(mark*vec2(4.,90.)),vec2(41.7,79.3)))*2342.34)-.5;
   float fleck=fract(sin(dot(floor(mark*vec2(3.3,28.)),vec2(38.3,62.8)))*1782.13)-.5;
   float nib=(ink*.41+fleck*.59)*(1.-smoothstep(.015,.057,fwidth(mark.y)));
   float feather=clamp(.52*fwidth(key),.015,.078);
   vec3 c=vec3(0.);
   ${body||glass?`
    float ribbon=R.y+.18*R.x-.11*R.z+.13*nib;
    float high=smoothstep(.41,.46,ribbon)*(1.-smoothstep(.52,.57,ribbon))+.69*smoothstep(.85,.88,ribbon)*(1.-smoothstep(.92,.96,ribbon));
    float stroke=smoothstep(.014,.039,ribbon)*(1.-smoothstep(.044,.08,ribbon));
    float warm=smoothstep(.32,.98,R.x+.22*R.z);
    vec3 env=sqrt(max(vec3(0.),lakeView(R,.044+.16*(ribbon-.48))));
    vec3 reflection=min(env,vec3(.52,.51,.57))*(1.-.77*study);
    vec3 tint=vec3(.038,.06,.086)+vec3(.07,.123,.177)*high+.27*reflection+vec3(.09,.12,.14)*edge+.014*nib;
    ${glass?`
     c=tint+vec3(.028,.061,.08)*stroke;
     ${fd?'if(P.x< -1.35)c=vec3(.135,.13,.145)+reflection*.34+vec3(.65,.19,.015)*smoothstep(.48,.53,P.z);':''}
    `:`
     float band=key+.035*nib;
     float mid=smoothstep(.136-feather,.199+feather,band);
     float lit=smoothstep(.53-feather,.59+feather,band);
     float fold=smoothstep(.77-feather,.79+feather,band)*(1.-smoothstep(.914-feather,.95+feather,band));
     float face=smoothstep(-.5,.72,band);
     vec3 bounce=mix(vec3(.037,.106,.126),vec3(.188,.092,.024),warm);
     ${fd?`
      c=mix(vec3(.071,.073,.092),vec3(.211,.209,.228),face)+.034*mid+.053*lit-.047*fold;
      c+=vec3(.113,.119,.14)*high+.108*stroke+.132*reflection+.102*edge;
      c+=vec3(.148,.086,.041)*warm*(edge+.74*high);
      if(P.x< -1.72&&P.y<.49&&P.y>.415&&P.z>.36&&P.z<.62)c=mix(vec3(.105,.102,.092),vec3(.76,.305,.028),smoothstep(.48,.535,P.z));
     `:suv?`
      c=mix(vec3(.279,.272,.326),vec3(.576,.593,.648),face)+.064*mid+.108*lit-.082*fold;
      c+=vec3(.141,.144,.155)*high+.093*stroke+.174*reflection+.123*edge;
      c+=vec3(.204,.107,.022)*warm*(.24+edge+.54*high);
     `:`
      c=mix(vec3(.31,.132,.046),vec3(.857,.484,.029),face);
      c+=vec3(.086,.083,.012)*mid+vec3(.071,.173,.027)*lit-vec3(.121,.157,.018)*fold;
      c+=vec3(.155,.185,.18)*high+vec3(.131,.129,.067)*stroke+.15*reflection+vec3(.24,.169,.074)*edge;
     `}
     c+=vec3(.19,.154,.107)*smoothstep(.91,.983,dot(N,normalize(vec3(.68,.62,.37))));
     c+=vec3(.125,.111,.09)*smoothstep(.95,.97,dot(N,normalize(vec3(-.53,.8,.33))));
     c+=bounce*(.47*stroke+.39*edge)+nib*(.041+.11*high);
     ${suv?'if((P.y>1.47&&P.z<.51&&P.x>-.35&&P.x<.96)||coachTrim>.5||(P.z>.93&&P.y>1.105))c=tint*.68;':''}
    `}
   `:`
    vec2 hub=${isFDWheel?'vec2(0.)':suv?'vec2(P.x<0.?-1.414:1.46,.408)':fd?'vec2(P.x<0.?-.96:1.22,.316)':'vec2(P.x<0.?-1.18:1.50,.348)'};
    float r=length(P.xy-hub);
    vec2 arc=(P.xy-hub)/max(r,.001);
    float k=key+.075*N.x+.215*arc.y-.102*arc.x+.02*ink;
    vec3 bounce=mix(vec3(.102,.046,.151),vec3(.024,.162,.187),smoothstep(-.3,.5,arc.y-.41*arc.x));
    ${kind==='trim'?`
     c=vec3(.032,.039,.053)+vec3(.058,.061,.071)*smoothstep(-.51,.96,key)+.04*smoothstep(.41,.46,key)+.075*edge+.016*ink;
     c+=mix(vec3(.003,.035,.048),vec3(.068,.033,.016),smoothstep(.22,.9,R.x))*smoothstep(.03,.45,R.y);
    `:metal?`
     c=mix(vec3(.08,.087,.113),vec3(.262,.268,.319),smoothstep(-.24-feather,-.24+feather,k));
     c=mix(c,vec3(.59,.61,.648),smoothstep(.07-feather,.07+feather,k));
     c=mix(c,vec3(.938,.923,.89),smoothstep(.50-feather,.50+feather,k));
     c*=${fd?'.77':suv?'.57':'.63'};
     c+=.093*smoothstep(.915,.942,dot(N,normalize(vec3(-.39,.66,.71))))+bounce*(.30+.55*edge)+.016*ink;
    `:rubber?`
     float crown=smoothstep(.36,.46,k);
     c=vec3(.038,.041,.048)+bounce*(.095+.22*crown+.26*edge)+.028*crown+.011*ink;
     float sweep=r+.0024*arc.x+.002*sin(10.*arc.x);
     float brush=(1.-smoothstep(.0009,.0016+fwidth(r),abs(sweep-${suv?'.357':fd?'.273':'.302'})))*smoothstep(.24,.7,sin(17.*arc.x+4.*arc.y)+.4*arc.y);
     c+=brush*(bounce+.064)*smoothstep(.53,.83,abs(W.z));
    `:kind==='caliper'?`
     c=mix(vec3(.418,.023,.042),vec3(.872,.054,.068),smoothstep(-.04,.035,k))+.13*smoothstep(.6,.68,k);
    `:`
     c=vec3(.183,.19,.209)+.094*smoothstep(.08,.14,k)+bounce*.19+.017*ink;
    `}
   `}
   ${id===2&&body?`if(P.y<.15||P.y<.22&&P.x>1.5)c*=vec3(.18,.2,.39);`:''}
   ${suv&&body?`if(P.x>2.18&&coachTrim<.5){
     float rear=smoothstep(2.18,2.23,P.x)*(1.-smoothstep(.63,.82,P.z))*smoothstep(.72,.78,P.y)*(1.-smoothstep(.96,1.0,P.y));
     c=mix(c,vec3(.60,.612,.66)+.15*smoothstep(.76,.97,P.y)+.05*reflection,.79*rear);
   }`:''}
   gl_FragColor.rgb=clamp(c,0.,1.);`);if(body&&fd){
    h.uniforms.lacquer=lacquer
    h.fragmentShader='uniform vec3 lacquer;\n'+h.fragmentShader.replace('c+=vec3(.113,.119,.14)*high',`
      if(lacquer.r>=0.){
       float shade=.31+.52*face+.09*mid+.14*lit-.108*fold;
       c=lacquer*shade+vec3(.014,.019,.032)*(1.-face);
      }
      c+=vec3(.113,.119,.14)*high`)
   }else if(body)finishPaint(h);
   if(suv&&(body||glass))seriesCoat(h,3,glass,'coachPoint');
  }
 })
}

// SE: keep the original mesh and its UVs. Work in the unposed vehicle
// frame, including when the driving camera or exploded view moves it.
function seRearTrim(mesh){
 const mat=mesh.material;
 const layer=({
  'Body_14':`if(p.y>.97&&p.y<1.12){
       vec2 tile=vec2(p.z,p.y-1.)*29.;
       vec2 cell=vec2(1.73205,1.);
       vec2 a=abs(mod(tile,cell)-.5*cell),b=abs(mod(tile-.5*cell,cell)-.5*cell);
       vec2 q=dot(a,a)<dot(b,b)?a:b;
       float edge=max(q.y,dot(q,vec2(.866025,.5)));
       float web=smoothstep(.396,.476,edge);
       col=.24*col+vec3(.019,.024,.031)+web*vec3(.055,.06,.067);
     }else if(p.y<.74&&p.x>2.13){
       if(p.z<.662||p.y>.465)col=.29*col+vec3(.025,.031,.04);
       else col=.82*vec3(dot(col,vec3(.27,.58,.15)))+.18*col;
     }`,
  'Body_4':`if(p.y>.96&&p.y<1.13)col=col*.16+vec3(.012,.016,.024);
       if(p.y<.73&&p.z<.62)col=.41*col+vec3(.019,.023,.03);`,
  'Body_3':`if(p.y>.995&&p.y<1.055&&p.z<.198)
       col=vec3(.65,.68,.72)+.28*vec3(dot(col,vec3(.29,.58,.13)));`,
  'glass_004_LightsGlassFront_19':`if(p.x>2.05&&p.y>.55&&p.y<.635&&p.z>.49){
       col=vec3(.24,.008,.017)+vec3(.51,.048,.039)*dot(col,vec3(.29,.58,.13));
     }`,
  'glass_003_21':`if(p.y>1.15&&p.z<.69){
       float k=smoothstep(1.15,1.51,p.y);
       col=.20*col+mix(vec3(.016,.029,.046),vec3(.047,.077,.119),k);
       gl_FragColor.a=max(gl_FragColor.a,.90);
     }else if(p.y>.98&&p.y<1.12&&p.z>.34){
       col*=.4;gl_FragColor.a*=.37;
     }`
 })[mesh.name];
 if(!layer)return;
 const rest=mesh.matrixWorld.clone();
 mat.customProgramCacheKey=()=>'se-rear-2:'+mesh.name;
 mat.onBeforeCompile=h=>{
  h.uniforms.seRest={value:rest}
  const vary='varying vec3 sePosition;\n'
  h.vertexShader=vary+'uniform mat4 seRest;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsePosition=(seRest*vec4(position,1.)).xyz;');
  h.fragmentShader=vary+h.fragmentShader.replace('#include <colorspace_fragment>',`#include <colorspace_fragment>
  if(sePosition.x>1.51){
    vec3 p=vec3(sePosition.xy,abs(sePosition.z)),col=gl_FragColor.rgb;
    ${layer}
    gl_FragColor.rgb=col;
  }`);
 };
}
function prepCar(obj,id,seatKit){
 obj.rotation.y=(id===1||id===3)?0:-Math.PI/2;
 if(id===4){
 // Keep the exact registration of the donor before its unused wheels were stripped.
 obj.scale.setScalar(.0024559777145625717);obj.position.set(.1803547816360429,.6015344351770086,7.495049181294178e-8)
 obj.updateMatrixWorld(true)
 }else{
 let bounds=new At().setFromObject(obj);
 obj.scale.setScalar(collection[id][2]/bounds.getSize(_r()).x);
 bounds=new At().setFromObject(obj);let center=bounds.getCenter(_r());
 obj.position.set(-center.x,.025-bounds.min.y,-center.z);obj.updateMatrixWorld(true);
 }
 obj.traverse(mesh=>{
 if(!mesh.isMesh)return;
 mesh.castShadow=true;
 const mat=mesh.material=mesh.material.clone(),name=mat.name;
 if(id===4){
 mat.side=2;mat.transparent=false;mat.depthWrite=true;mat.alphaTest=0;mat.opacity=1;mat.metalness=.24;mat.roughness=.45;
 if(/Cligno__ptit/.test(name)){
  mat.map=null;mat.metalness=.14;mat.roughness=.31;mat.color.set(0x640914)
  mat.customProgramCacheKey=()=>'fd-marker'
  mat.onBeforeCompile=h=>{
   const vary='varying vec3 markerPos;\n'
   h.uniforms.fdRest={value:mesh.matrixWorld.clone()}
   h.vertexShader=vary+'uniform mat4 fdRest;\n'+h.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmarkerPos=(fdRest*vec4(position,1.)).xyz;')
   h.fragmentShader=vary+h.fragmentShader.replace('#include <colorspace_fragment>',`#include <colorspace_fragment>
   if(markerPos.x>1.7){
    vec3 p=markerPos;float s=abs(p.z);
    float clear=1.-smoothstep(.021,.026,length(vec2(s-.453,(p.y-.472)*1.24)));
    float stripe=.5+.5*cos(553.*s)*max(0.,1.-fwidth(s)*120.);
    vec3 c=mix(vec3(.30,.023,.046)+.24*gl_FragColor.rgb,vec3(.53,.55,.56),clear);
    c*=.85+.15*stripe;
    c+=vec3(.18)*exp(-abs(p.y-.488)*195.);
    gl_FragColor.rgb=c;
   }`)
  }
 }
 else if(/Pneu|Garde|Cache|Join|grille/.test(name)){mat.color.set(0x101216);mat.metalness=0;mat.roughness=.82;}
 return
 }
 if(id===1){
 if(/Paint_Material/.test(name)){pearl(mat,mesh.matrixWorld.clone(),false);return}
 if(/Window_Material/.test(name)){
  pearl(mat,mesh.matrixWorld.clone(),true);mat.transparent=true;mat.opacity=.29;mat.depthWrite=false;mesh.castShadow=false
  const previous=mat.onBeforeCompile
  mat.onBeforeCompile=h=>{previous(h);h.fragmentShader=h.fragmentShader.replace('#include <dithering_fragment>','gl_FragColor.a=coach.x < -1.46 ? .48+.42*switchLight : .29;\n#include <dithering_fragment>')}
  return
 }
 mat.roughness=Math.max(.32,mat.roughness);mat.metalness=Math.min(.52,mat.metalness)
 if(/Interior|Carbon|Base_Material|Coloured/.test(name)){
  mat.emissive.set(0x15151d);mat.roughness=.69;mat.metalness=.08
 }
 if(/RED_GLASS/.test(name)){mat.emissive.set(0x210001);mat.color.set(0x61070b);mat.roughness=.26}
 return
 }
 if(id===3){
  seRearTrim(mesh);
  if(/Interior|VioletTrim/.test(name)){
    const violet=/VioletTrim|Tilling/.test(name);
    if(violet)setSETrim(mat)
    else{mat.emissive.set(0x161621);mat.emissiveIntensity=.19}
  }
  if(/LWindow/.test(name)){mat.transparent=true;mat.depthWrite=false;mat.forceSinglePass=true}
  return
 }
 if(id===1&&/Interior/.test(name)){mat.emissive.set(0x423749);mat.emissiveIntensity=.31;mat.side=2}
 const paint=id===1?/Paint_Material|phong1/.test(name):id===2?/^(FrontColor|phong2|Color_B04_2)$/.test(name):name==='WhiteCar';
 if(paint){
 mat.map=null;mat.color.set([0,0xeff6ff,0xffb800,0xf7f8ff][id]);mat.metalness=.34;mat.roughness=.33;
 }else if((id===2&&/^window/.test(name))||(id===3&&/glass_003/i.test(mesh.name))){
 mat.side=2;mat.color.set(0x182934);mat.metalness=.18;mat.roughness=.3;mat.opacity=1;mat.transparent=false;
 }else{
 if(id===3&&/glass_001/.test(mesh.name)){mat.color.set(0x21354b);mat.opacity=.84;mat.transparent=true} mat.metalness=Math.min(.46,mat.metalness);mat.roughness=Math.max(.26,mat.roughness);
 if(!mat.map&&mat.color.r+mat.color.g+mat.color.b<.016)mat.color.set(0x171b21);
 }
 });
 if(id>=2)finishCoachwork(obj,id);
 return fitInterior(obj,id,seatKit)
}
function frameCar(theta=.09,up=.27){if(opened||returnPose)setDoor(0,true);
 cancelFlight();const high=activeCar===3;
 n.target.set(-.07,high?1.05:.86,0);
 t.position.set(-Math.sin(theta)*(high?8.12:7.48),up,Math.cos(theta)*(high?8.12:7.48)).add(n.target);
 n.update();lastFrame=''
}
function defaultAngle(id){if(id===1){frameCar(.686,.54);n.target.set(-.128,.677,-.09);t.position.set(-4.24,1.119,4.56);n.update()}else if(id===4){frameCar(.628,.475);n.target.set(-.29,.687,-.188);t.position.set(-4.18,1.04,4.19);n.update()}else frameCar(.46,id===1?1.54:.68)}
async function carSource(file,signal){
 if(!pendingCars.has(file)){
 const version=['spider','urus','rx7'].includes(file)?'?v=77':''
 const job=window.garageModel(file+'.glb'+version,signal).then(buf=>$_.parseAsync(buf,'')).then(g=>g.scene).finally(()=>pendingCars.delete(file));
 pendingCars.set(file,job)
 }
 const pending=pendingCars.get(file)
 // Decoding the optional model may already have begun. Let a new friends
 // race use the ready 458 without waiting for that decode or fitting a shell.
 if(signal)return Promise.race([pending,new Promise((_,reject)=>{signal.onabort=()=>reject(signal.reason)})])
 return pending
}
async function changeCar(id,signal){
 const request=++serial;Ot('challenge').disabled=true;window.syncGarage(id);
 const [title,file,len,detail]=collection[id];
 Hu.setAttribute('aria-busy','true');Hu.textContent='载入中…';
 try{
 if(id&&!loaded.has(id)){
 const [obj,seatKit]=await Promise.all([carSource(file,signal),
  id===2||id===4?import('./sport-seats.mjs?v=105'):null]);
 if(request!==serial)return;
 const shell=prepCar(obj,id,seatKit);loaded.set(id,shell);w.add(shell)
 }
 if(request!==serial)return;
 finishDrift();stopAudio();cancelFlight();setDoor(0,true);xr.value=0;yl();cancelFlight();V=k=0;stowLids();separate(0);activeCar=id;setPaint(choices[id]);separate(0);setLights(false);sound.src=['458-italia','sf90','huracan-evo','urus','rx7'][id]+'.mp3';driftSound.src=id===2?'drift-huracan-evo.mp3':'drift'+id+'.mp3';
 for(const group of [...C,...U.map(item=>item.group)])group.visible=!id;
 for(const [key,model] of loaded)model.visible=key===id;
 for(const [,spot] of contacts)spot.visible=!id;
 if(I)I.visible=false;for(let g of brakes)g.visible=false;
 document.body.classList.toggle('tour',!!id);document.body.classList.toggle('rx',id===4);
 document.querySelector('h1').innerHTML=title;
 updateLocation();facing=-1;
 Ot('panel-title').textContent='车辆拆解';
 const motorName=['V8','混动','V10','V8','转子'][id];
 Ot('motor').textContent=motorName+' 特写';
 xl[1].detail=id?'外壳上移，车门向两侧展开，可查看独立座舱。':'前盖与后舱盖升起，左右车门移开，露出座舱和车身内衬。';
 xl[3].detail=['中置 V8 升起，底架下移。旋转查看进排气管、弹簧和控制臂。','中置 V8 向后展开，前轴展示双电机。','中置 V10 向后展开，可查看双排气缸与排气歧管。','前置 V8 向前展开，可查看四门座舱、传动轴与悬架。','前置双转子向前展开，可查看转子壳体与传动轴。'][id]+(id?' 底盘与动力为结构示意。':'');
 Xu(0);
 if(id!==4&&id!==2&&id!==3)Ot('car-info').textContent=(detail||'经典红 · 中置 V8')+' · 拆解为结构示意';

 hint.textContent='点击车盖、车门或车灯 · 拖动旋转';
 switches.forEach((el,idx)=>el.setAttribute('aria-pressed',String(idx===id)));
 restoreAngle();
 lastFrame='';Hu.textContent='3D 就绪';Hu.setAttribute('aria-busy','false')
 }catch(err){
  if(request!==serial)return
  Hu.setAttribute('aria-busy','false')
  if(signal?.aborted){Hu.textContent='3D 就绪';return}
  console.error(err);Hu.textContent='加载失败，请重试'
 }
 finally{if(request===serial){window.syncGarage(activeCar);Ot('challenge').disabled=false}}
}
let switching
switches.forEach((el,idx)=>{
 el.disabled=false
 el.onclick=async()=>{
  if(switching===el)return
  switching?.removeAttribute('aria-busy')
  switching=el
  el.setAttribute('aria-busy','true')
  const request=serial+1
  try{await changeCar(idx)}finally{
   if(request===serial){el.removeAttribute('aria-busy');switching=null}
  }
 }
});
document.querySelectorAll('[data-view]').forEach(el=>el.onclick=()=>{
 const [theta,up]=el.dataset.view.split(',').map(Number);if(k){frameCar(theta,up);n.target.y=1.49;t.position.y=1.49+up;n.update()}else if((activeCar===4||activeCar===1)&&theta===.65)defaultAngle(activeCar);else frameCar(theta,up)
});

const lakeViews=[[0,"东方之门"],[-1.793,"摩天轮与飞翔"],[-3.04,"湖东天际线"],[1.52,"会展中心"],[.415,"月光码头"]];
let scenes=lakeViews;const nextView=Ot("view-next");updateLocation();
let opened=0,returnPose=null,cabinMove=null;
const seats=Ot('seats'),dash=Ot('dashview');
let cabinZoom=1;
seats.onclick=()=>{if(!opened||run)return;
 if(!activeCar){
   n.minDistance=.25
   return moveCabin({position:_r(-.39,1.038,Math.sign(opened)*.67),target:_r(.205,.691,.181),fov:64})
 }
 const high=activeCar===3,dir=Math.sign(opened);n.minDistance=.34;
 if(activeCar===2||activeCar===4){
  const fd=activeCar===4
  return moveCabin({position:_r(-.287,.775,dir*.03),target:_r(fd?.197:.165,.664,0),fov:83})
 }
 moveCabin({position:_r(high?-.49:-.331,high?1.19:.855,dir*.747),target:_r(high?-.018:.168,high?.987:.662,-dir*.32)})};
dash.onclick=()=>{if(!opened||run)return;n.minDistance=.34;
 if(!activeCar)return moveCabin({position:_r(.123,.863,.08),target:_r(-.507,.652,.222),fov:66})
 const high=activeCar===3;
 moveCabin({position:_r(high?.132:.147,high?1.22:.885,.061),target:_r(high?-.56:-.469,high?.892:.552,0)})};
Ot('seat458').onclick=()=>seats.click()
Ot('dashboard458').onclick=()=>dash.click()
const cabinButton=Ot('cabin'),hint=Ot('hint');
function moveCabin(end){
 const toZoom=end.fov?Math.min(1,Math.tan(t.fov*Math.PI/360)/(Math.tan(end.fov*Math.PI/360)*Math.max(1,1.36/t.aspect))):1
 cabinMove={from:t.position.clone(),target:n.target.clone(),end,time:performance.now(),fromZoom:cabinZoom,toZoom};
}
// Panel resonance, decay, latch brightness and latch delay by vehicle.
const doorVoices=[
 [102,.061,.38,.021], // 458
 [124,.045,.47,.015], // SF90
 [94,.052,.55,.018], // Huracan
 [72,.084,.26,.029], // Urus
 [139,.071,.62,.034] // RX-7
];
let doorAudio,doorSample,doorPending;
// A two-step latch, damped hinge movement and detent, synced to hinge travel.
let openingDoor=null,openingNodes=[];
function stopOpening(){
 openingDoor=null;
 for(const source of openingNodes)try{source.stop()}catch{}
 openingNodes=[];
}
function openingBuffers(id,ctx){
 const [hz,decay,click,lag]=doorVoices[id],rate=ctx.sampleRate;
 return [.19,.68,.17].map((duration,kind)=>{
  const buffer=ctx.createBuffer(1,Math.ceil(rate*duration),rate),out=buffer.getChannelData(0);
  let peak=.0001,low=0,high=0;
  for(let i=0;i<out.length;i++){
   const t=i/rate,r=t/duration,noise=Math.random()*2-1;
   low+=(noise-low)*(1-Math.exp(-hz*16/rate));high+=(noise-high)*(1-Math.exp(-hz*106/rate));
   const band=high-low;
   const impact=(time,tone)=>time<0?0:Math.min(1,time/.001)*(
    (band*click*2.3+low)*Math.exp(-time/.008)+
    (.26*Math.sin(time*tone*6.283)+.13*Math.sin(time*tone*9.89)+low)*Math.exp(-time/(decay*.47)));
   const value=kind===0?.63*impact(t,hz*6.5)+impact(t-lag*2.3,hz*2.16):
    kind===1?(low+.12*band)*Math.sin(Math.PI*r)**2*(.73+.21*Math.sin(29*r)+.06*Math.cos(hz*r)):
    impact(t,hz*1.48)+.32*impact(t-lag,hz*3.1);
   out[i]=value*Math.min(1,(duration-t)/.024);peak=Math.max(peak,Math.abs(out[i]))
  }
  const gain=.65*[.55,.15,.25][kind]/peak;
  for(let i=0;i<out.length;i++)out[i]*=gain;
  return buffer
 })
}
function openingCue(kind){
 if(!doorSample||doorSample.id!==activeCar||!doorAudio||doorAudio.state==='closed')return;
 try{
  const node=doorAudio.createBufferSource();
  node.buffer=doorSample.opening[kind];node.connect(doorAudio.destination);node.start();openingNodes.push(node)
 }catch{}
}
function armDoorSound(id){
 try{
  const ctx=doorAudio??=new (window.AudioContext||window.webkitAudioContext)();
  if(ctx.state!=='running')ctx.resume().catch(()=>{});
  if(doorSample?.id===id)return;
  const [hz,decay,click,lag]=doorVoices[id],rate=ctx.sampleRate;
  const buffer=ctx.createBuffer(1,Math.ceil(rate*.58),rate),data=buffer.getChannelData(0);
  let low=0,mid=0,prev=0,peak=.01;
  for(let i=0;i<data.length;i++){
   const time=i/rate,u=Math.max(0,time-lag),noise=Math.random()*2-1;
   low+=(noise-low)*(1-Math.exp(-1450/rate));
   mid+=(noise-mid)*(1-Math.exp(-9500/rate));
   const phase=2*Math.PI*hz*(time+.006*(1-Math.exp(-time/.016)));
   const body=(.35*Math.sin(phase)+.23*Math.sin(phase*1.57)+low*3)*Math.exp(-time/decay);
   const seal=(mid-low)*1.4*Math.exp(-time/.022);
   const latch=click*((noise-prev)*.42+mid+Math.sin(49*hz*u)*.24)*
     (.52*Math.exp(-time/.005)+(u>0?Math.exp(-u/.009):0));
   prev=noise;
   data[i]=Math.tanh(body+seal+latch)*Math.min(1,time/.0015);
   peak=Math.max(peak,Math.abs(data[i]));
  }
  for(let i=0;i<data.length;i++)data[i]*=.65/peak;
  doorSample={id,buffer,opening:openingBuffers(id,ctx)};
 }catch{doorSample=null}
}
function playDoorSound(id){
 if(doorAudio?.state!=='running'||doorSample?.id!==id)return;
 const node=doorAudio.createBufferSource();
 node.buffer=doorSample.buffer;node.connect(doorAudio.destination);node.start();
}
const openDoorSides=new Set();
function doorTarget(d){return (d.id===1||d.id===3)?openDoorSides.has(d.side):d.side===opened}
function toggleSide(side){
 if(!openDoorSides.has(side)){setDoor(side);return}
 openDoorSides.delete(side)
 if(!openDoorSides.size){setDoor(0);return}
 opened=Array.from(openDoorSides).pop()
 stopOpening();armDoorSound(activeCar);doorPending=doors.find(d=>d.id===activeCar&&d.side===side)
 lastFrame=''
}
function setDoor(side,instant=false){
 if(!side)openDoorSides.clear()
 else if(activeCar===1||activeCar===3)openDoorSides.add(side)

 doorPending=!instant&&!side&&opened?doors.find(d=>d.id===activeCar&&d.side===opened&&d.amount>0):null;
 stopOpening();
 if(!instant)armDoorSound(activeCar);
 if(!instant&&side){
  openingDoor=doors.find(d=>d.id===activeCar&&d.side===side);
  if(openingDoor?.amount===0)openingCue(0);
  if(openingDoor&&!zu&&openingDoor.amount<.8)openingCue(1)
 }
 flight=null;
 if(side){
   if(!returnPose)returnPose={position:t.position.clone(),target:n.target.clone()};
   const high=activeCar===3,rear=Math.abs(side)>1,dir=Math.sign(side);
   if(activeCar===1){
    n.minDistance=.32;
    moveCabin({position:_r(2.68,2.06,dir*5.14),target:_r(-.14,.61,dir*.57)})
    }else if(activeCar===3){
    n.minDistance=.38;
    if(openDoorSides.size===1)moveCabin({position:_r(1.94,1.9,dir*5.7),target:_r(.08,.82,dir*.56)})
   }else if(activeCar===4){
    n.minDistance=.3;moveCabin({position:_r(1.15,1.21,dir*3.34),target:_r(.09,.62,.37*dir)})
   }else if(activeCar>=2){
   n.minDistance=.3;
   moveCabin({position:_r((rear?.74:high?-.14:.12),high?1.34:1.01,dir*2.49),target:_r(rear?.65:high?-.16:.012,high?.904:.61,dir*.383)})
   }else moveCabin({position:_r(rear?1.1:high?.53:1.23,high?1.57:1.49,dir*(high?4.57:4.12)),target:_r(rear?.65:-.06,high?.96:.72,dir*.54)});
 }else if(returnPose){n.minDistance=3;
   if(instant){t.position.copy(returnPose.position);n.target.copy(returnPose.target);cabinMove=null;n.update()}
   else moveCabin(returnPose);
   returnPose=null;
 }
 opened=side;seats.hidden=dash.hidden=!side;
 for(const name of ['seat458','dashboard458','trim458'])Ot(name).hidden=!side||!!activeCar;
 cabinButton.setAttribute('aria-pressed',String(!!side));
 cabinButton.lastElementChild.textContent=side?'关闭车门':'打开车门';
 hint.textContent=side&&activeCar===3?'四门独立开合 · 轻点门板或车窗':side&&activeCar===1?'左右车门可独立开合 · 拖动旋转':side?'拖动查看内饰 · 点击车门关闭':'点击车盖、车门或车灯 · 拖动旋转';
 if(side&&!activeCar){Xu(0);Ot('part-title').textContent=side>0?'驾驶席':'副驾驶席';Ot('part-detail').textContent='拖动旋转视角，滚轮或双指缩放查看座舱。'}
 else if(!instant&&!activeCar)Xu(0);
 if(instant)cabinZoom=1;
 if(instant)for(const d of doors){d.amount=0;d.hinge.rotation.y=0;if(d.id===3)d.hinge.position.x=d.hinge.userData.closedX;if(d.id===1||d.id===3)d.hinge.position.z=d.hinge.userData.closedZ}
}
cabinButton.onclick=()=>{Ni();if(+xr.value||V){xr.value=0;yl();cancelFlight();V=k=0;separate(0);restoreAngle()}setDoor(opened?0:(t.position.z>=0?1:-1))};
let lastDoorTick=0;
function tickDoors(){
 const now=performance.now(),delta=zu?1:Math.min(.16,(now-lastDoorTick)/700);lastDoorTick=now;
 for(const d of doors){
   if(d.id!==activeCar)continue;d.amount=Xn.clamp(d.amount+(doorTarget(d)?delta:-delta),0,1);
   d.hinge.rotation.y=-Math.sign(d.side)*(d.id===1?1.05:d.id===3?1.02:1.19)*bs(0,1,d.amount);
   if(d.id===1||d.id===3)d.hinge.position.z=d.hinge.userData.closedZ+d.hinge.userData.travelZ*bs(0,d.id===3?.25:.27,d.amount);
   if(d.id===3)d.hinge.position.x=d.hinge.userData.closedX+d.hinge.userData.travelX*bs(0,.25,d.amount);
   if(d===openingDoor&&d.amount===1){
    openingDoor=null;if(!zu)openingCue(2)
   }
   if(d===doorPending&&d.amount===0){doorPending=null;playDoorSound(d.id)}
 }
 if(cabinMove){
   const m=cabinMove,k=zu?1:bs(0,1,(now-m.time)/890);
   cabinZoom=m.fromZoom+(m.toZoom-m.fromZoom)*k;
   t.position.lerpVectors(m.from,m.end.position,k);
   n.target.lerpVectors(m.target,m.end.target,k);
   if(k===1)cabinMove=null;
 }
}
let facing=-1,flight=null;
function labelView(){
 const a=Math.atan2(n.target.x-t.position.x,t.position.z-n.target.z)-centerAzimuth();
 let best=0;
 for(let j=1;j<scenes.length;j++)if(Math.cos(a-scenes[j][0])>Math.cos(a-scenes[best][0]))best=j;
 if(best!==facing){facing=best;const name=scenes[(best+1)%scenes.length][1];nextView.textContent=name+(dockMode?"  ›":" →");nextView.setAttribute("aria-label","切换至"+name);}
}
function cancelFlight(){flight=null;cabinMove=null}
n.addEventListener("start",cancelFlight);
nextView.onclick=()=>{
 if(dockMode&&(flight||run))return;
 if(opened||returnPose)setDoor(0,true);if(dockMode)n.target.set(0,activeCar===3?1.28:1.15,0);else if(sceneIndex!==2&&activeCar)n.target.set(-.07,k?1.49:activeCar===3?1.05:.86,0);cancelFlight();Xu(+xr.value===0?0:+xr.value<=45?1:+xr.value<=79?2:3);Ni();const current=t.position.clone().sub(n.target);
 const start=Math.atan2(-current.x,current.z);
 const delta=scenes[(facing+1)%scenes.length][0]+centerAzimuth()-start;
 const bay=dockMode&&facing===scenes.length-1;
 flight={start,delta:Math.atan2(Math.sin(delta),Math.cos(delta)),time:performance.now(),y:current.y,radius:Math.hypot(current.x,current.z),
   endRadius:dockMode?bayRadius:7.23,endY:bay?bayRise:dockMode?.48:.27};
};
function animateView(){
 if(flight){
   const f=flight,dt=zu?1:Math.min(1,(performance.now()-f.time)/780);
   const k=dt*dt*(3-2*dt),theta=f.start+f.delta*k,radius=f.radius+(f.endRadius-f.radius)*k;
   t.position.set(-Math.sin(theta)*radius,f.y+(f.endY-f.y)*k,Math.cos(theta)*radius).add(n.target);
   if(dt>=1)flight=null;
 }
 labelView()
}
const driftButton=Ot('drift'), driftLabel=Ot('drift-text');
let run=null,fx=null;
function makeFX(){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=768;
 const ctx=canvas.getContext('2d'),map=new Js(canvas);map.generateMipmaps=false;map.minFilter=1006;
 const marks=new _t(new yi(10,10),new Zt({map,transparent:true,depthWrite:false,toneMapped:false}));
 marks.position.set(0,.004,0);marks.rotation.x=-Math.PI/2;marks.visible=false;dock.add(marks);
 const puff=document.createElement('canvas');puff.width=puff.height=128;
 const pen=puff.getContext('2d');
 for(let j=0;j<42;j++){
   const x=64+Math.cos(j*2.4)*Math.sqrt(j)*5.2,y=64+Math.sin(j*2.4)*Math.sqrt(j)*5.2;
   const g=pen.createRadialGradient(x,y,0,x,y,23+j%6);
   g.addColorStop(0,'rgba(255,255,255,.46)');g.addColorStop(1,'rgba(255,255,255,0)');
   pen.fillStyle=g;pen.fillRect(0,0,128,128);
 }
 const mist=new Js(puff),quad=new yi(1,1);
 const smoke=Array.from({length:40},(_,j)=>{
   const sprite=new _t(quad,new Zt({color:j%4===0?0xe9d8c5:0xb2cbd5,map:mist,transparent:true,depthWrite:false,toneMapped:false}));
   sprite.visible=false;dock.add(sprite);return sprite;
 });
 return {ctx,map,marks,smoke}
}
// The car follows a closed circle. Yaw leads the tangent while the rear tyres slide.
function pathAt(p){
 const a=p*2*Math.PI,slip=.76*Math.sin(Math.PI*p)**.68;
 return {x:-1.36*Math.sin(a),z:1.36*(1-Math.cos(a)),yaw:a+slip}
}
function tyre(p,side){
 const {x,z,yaw}=pathAt(p),axle=[1.495,1.46,1.32,1.49,1.14][activeCar],track=[.815,.795,.86,.825,.765][activeCar]*side;
 return [x+axle*Math.cos(yaw)+track*Math.sin(yaw),z-axle*Math.sin(yaw)+track*Math.cos(yaw)]
}
function finishDrift(){
 if(!run)return;
 stopAudio();const old=run;run=null;
 sky.material.uniforms.lapView.value=0;w.rotation.y=0;w.position.set(0,0,0);d.position.set(0,.015,0);d.rotation.set(-Math.PI/2,0,0);
 for(const [group] of contacts){group.rotation.set(0,0,0);group.position.set(0,0,0)}
 fx.marks.visible=false;fx.smoke.forEach(o=>o.visible=false);
 n.enabled=true;t.position.copy(old.eye);n.target.copy(old.aim);n.update();
 hint.textContent=old.hint;driftLabel.textContent='漂移一圈';driftButton.setAttribute('aria-pressed','false');
 driftButton.style.setProperty('--lap','0%');Di.classList.remove('drifting');
 for(const el of old.locked)el.disabled=false;
 lastFrame='';
}
driftButton.onclick=()=>{
 if(run){finishDrift();return}
 cancelFlight();Ni();
 if(opened||returnPose)setDoor(0,true);setLights(false);stopAudio();driftSound.play().catch(()=>{});
 if(!activeCar||k||V){xr.value=0;yl();cancelFlight();k=V=0;separate(0);restoreAngle()}
 if(!fx)fx=makeFX();
 fx.ctx.clearRect(0,0,768,768);fx.marks.visible=true;
 stowLids();const locked=[...document.querySelectorAll('.detail458 button,#lids458 button,nav button,.location button,.angles button,.step,#cabin,#engine,#lamps,#explode,#view-next,.stage-tools button')].filter(el=>!el.disabled);
 locked.forEach(el=>el.disabled=true);
 const aim=n.target.clone(),eye=t.position.clone(),offset=eye.clone().sub(aim);
 offset.y=0;if(offset.length()<.01)offset.z=1;offset.setLength(11.25);offset.y=2.12;
 run={start:performance.now(),aim,eye,offset,locked,hint:hint.textContent,last:0};
 n.enabled=false;Di.classList.add('drifting');H=null;
 driftLabel.textContent='停止漂移';driftButton.setAttribute('aria-pressed','true');hint.textContent='漂移中 · 360°';
};
function tickDrift(){
 if(!run)return;
 const elapsed=(performance.now()-run.start)/1000;
 if(elapsed>=4.8){finishDrift();return}
 const u=Xn.clamp((elapsed-.63)/3.24,0,1);
 const p=u-Math.sin(u*2*Math.PI)*.76/(2*Math.PI);
 const blend=bs(0,.92,elapsed)*(1-bs(3.75,4.8,elapsed));
 sky.material.uniforms.lapView.value=blend;
 const {x,z,yaw}=pathAt(p);
 const aim=_r(.25*x,.90,1.03+.25*z);
 n.target.lerpVectors(run.aim,aim,blend);t.position.lerpVectors(run.eye,aim.clone().add(run.offset),blend);
 w.position.set(x,0,z);w.rotation.y=yaw;
 d.position.set(x,.015,z);d.rotation.set(-Math.PI/2,0,yaw);
 if(!activeCar)for(const [group,,center] of contacts){
   const rear=center.x>0;
   group.rotation.set(0,rear?0:-.32*Math.sin(p*Math.PI),p*Math.PI*(rear?12:8),'YXZ');
   group.position.copy(center).sub(center.clone().applyQuaternion(group.quaternion));
 }
 const {ctx,map,marks,smoke}=fx;
 if(p>run.last){
   const steps=Math.ceil((p-run.last)*180);
   for(const sign of [-1,1]){
     ctx.beginPath();
     for(let j=0;j<=steps;j++){
       const [tx,tz]=tyre(run.last+(p-run.last)*j/steps,sign);
       ctx.lineTo(384+tx*76.8,384+tz*76.8)
     }
     ctx.lineCap='round';ctx.lineJoin='round';const wear=(sceneIndex===2?.28:.84)*Math.sin(Math.PI*p)**.75*(.78+.17*Math.sin(p*43+sign)+.05*Math.sin(p*113));
     ctx.strokeStyle='rgba(30,22,28,'+wear*.28+')';ctx.lineWidth=15;ctx.stroke();
     ctx.strokeStyle='rgba(23,19,24,'+wear*.42+')';ctx.lineWidth=8+Math.sin(p*23);ctx.stroke()
   }
   run.last=p;map.needsUpdate=true
 }
 marks.material.opacity=(sceneIndex===2?.55:.87)*(1-bs(3.14,4.67,elapsed));
 smoke.forEach((o,j)=>{
   const birth=.78+Math.floor(j/2)*.148,age=(elapsed-birth)/1.07;
   o.visible=age>0&&age<1;if(!o.visible)return;
   const b=(birth-.63)/3.24,phase=b-.76*Math.sin(b*2*Math.PI)/(2*Math.PI);
   const [tx,tz]=tyre(phase,j%2?1:-1);
   o.position.set(tx+age*(.2+.48*Math.sin(j*37)),.125+age*(.42+.23*Math.cos(j)),tz+age*.32*Math.cos(j*12));
   o.quaternion.copy(t.quaternion);o.rotateZ(j+age*.5);
   o.scale.setScalar(.53+age*1.65);o.material.opacity=.315*Math.sin(Math.PI*age)**.8*Math.sin(Math.PI*b)**.5;
 });
 driftButton.style.setProperty('--lap',100*elapsed/4.8+'%');lastFrame=''
}

const lightStart=performance.now();
const lightKeys=[_r(-.97,.29,1.14),_r(-.47,.036,1.04),_r(0,0,0)];
let previousLight=-1,lastFrame="",lastPose="",mirrorAt=-Infinity,mirrorPending=false;
let lastMotion=-Infinity,prevMotion=-Infinity,slowScore=0,lastResize=-Infinity;
function adapt(now,moving){
 if(moving){
  const ms=now-prevMotion;prevMotion=lastMotion=now;
  if(ms>0&&ms<150)slowScore=Xn.clamp(slowScore+(ms>24?1:-.55),0,22);
  else slowScore=0
 }
 const rest=now-lastMotion>210;
 const desired=rest||!quality.auto?fullDpr:slowScore>=10?fullDpr*.8:currentDpr;
 if(Math.abs(currentDpr-desired)>.025&&(rest||now-lastResize>900)){
  currentDpr=desired;lastResize=now;s.setPixelRatio(desired);return true
 }
 return false
}

let lastStep=-Infinity;
 n.addEventListener('change',()=>{lastStep=-Infinity});
 document.addEventListener('visibilitychange',()=>{lastFrame='';lastStep=-Infinity;prevMotion=-Infinity;if(document.hidden&&run)finishDrift()});
function showroomOrbit(){
 if(run)t.lookAt(n.target);else n.update()
}
function wetRender(){
 if(document.hidden)return;const now=performance.now();
 course.visible=dockMode&&V<.01;
 const bearing=Math.atan2(n.target.x-t.position.x,t.position.z-n.target.z)-.64;
 const wave=dockMode&&!zu&&Math.cos(bearing)>-.39?Math.floor((now-tideStart)*ambientHz/1000):0;
 tide.value=wave/ambientHz;
 if(dockMode&&wave!==lastWave)sailAt(tide.value);
 sfView.value=activeCar===1&&sceneIndex===0?1:0;orientation.value=centerAzimuth();
 promenade.visible=dockMode&&V<.18&&t.position.z*.802-t.position.x*.597> -4.9;
 roof.visible=sceneIndex===2;deckScale.value=1+.32*sky.material.uniforms.lapView.value;
 roof.scale.set(deckScale.value,1,deckScale.value);
 if(roof.visible){t.zoom*=1.-.22*(1.-study.value)*(1.-bs(.0,.85,Math.max(...doors.map(d=>d.amount))));t.updateProjectionMatrix()}
 renderLights();
 const direction=Math.atan2(n.target.x-t.position.x,t.position.z-n.target.z)-centerAzimuth();
 const visible=Math.cos(direction-.38)>Math.cos(.4+Math.atan(.418/t.zoom));
 const phase=((performance.now()-lightStart)%15000)/5000;
 const key=Math.floor(phase);
 const mixAmount=Math.round(48*bs(.36,1,phase-key))/48;
 const lightTick=sceneIndex===0&&!zu&&(visible||(!activeCar&&V<.34))?key+mixAmount:0;
const pose=[activeCar,rxLift,V,...doors.map(d=>d.amount),...lids458.map(l=>l.u)].join(',');
 const stamp=[pose,sceneIndex,t.zoom,run?1:0,t.position.x,t.position.y,t.position.z,t.aspect,n.target.x,n.target.y,n.target.z].join(",");
 const moved=lastFrame!==stamp;
 const resized=adapt(now,moved);
 const idle=!moved&&!resized&&!mirrorPending;
 if(idle&&previousLight===lightTick&&lastWave===wave)return;lastWave=wave;
 previousLight=lightTick;
 sky.material.uniforms.showLight.value.lerpVectors(lightKeys[key],lightKeys[(key+1)%3],mixAmount);
 if(idle){
   // Lighting-only frames reuse the shadow and car reflection maps.
   s.shadowMap.autoUpdate=false;s.render(e,t);s.shadowMap.autoUpdate=true;quality.finish(t,now);return
 }
 const changed=pose!==lastPose||!!run||!lastFrame;
 const refresh=changed||resized||!moved||now-mirrorAt>=1000/mirrorHz-.35;
 mirrorPending=!refresh;
 lastPose=pose;lastFrame=stamp;
 for(let rail of rails)rail.visible=sceneIndex===0&&V<.2&&t.position.x*Math.sin(rail.rotation.y)+t.position.z*Math.cos(rail.rotation.y)>-1;
 for(let [group,spot,center] of contacts){spot.position.set(center.x,.012,center.z+(run?0:group.position.z));if(run)spot.position.applyQuaternion(w.quaternion).add(w.position)}
 if(refresh){mirrorAt=now;dock.visible=d.visible=false;s.shadowMap.autoUpdate=false;
 w.position.y*=-1;w.scale.y=-1;s.setRenderTarget(mirror);s.render(e,t);s.setRenderTarget(null);w.position.y*=-1;w.scale.y=1;
 dock.visible=d.visible=true;}s.shadowMap.autoUpdate=changed;s.render(e,t);s.shadowMap.autoUpdate=true;quality.finish(t,now)
}

// Light guides follow the outer lens triangles in body-local coordinates.
// The rear housings ride with their parent during door, drift and exploded views.
function attachTails(root,id,hatch=null){
 if((hatch||root).children.some(n=>n.name==='rear-optics'))return;
 const matches=[/_mm_lights$/, /RED_GLASS$/, /^r_light0$/, /^glass_004_LightsGlassFront/, /^Vitre_phare_ar/][id];
 const verts=[],v0=_r(),v1=_r(),v2=_r();
 root.updateWorldMatrix(true,true);
 const inverse=root.matrixWorld.clone().invert();
 root.traverseVisible(o=>{
  if(id===3&&(hatch?o.parent!==hatch:o.parent.userData.lidIndex===1))return;
  if(!o.isMesh||!matches.test(id===3?o.name:o.material?.name||''))return;
  const g=o.geometry,p=g.attributes.position,idx=g.index,m=inverse.clone().multiply(o.matrixWorld);
  const point=(v,i)=>v.fromBufferAttribute(p,idx?idx.getX(i):i).applyMatrix4(m);
  for(let i=0;i<(idx?.count??p.count);i+=3){
   point(v0,i);point(v1,i+1);point(v2,i+2);
   if(id===3&&(v0.x<1.9||v0.y<.97||v0.y>1.15||Math.abs(v0.z)<.34))continue;
   if(id===0&&(v0.x<2||Math.abs(v0.z)<.65||v0.y<.72))continue;
   if(id===1&&(v0.x<1.85||v0.y<.72||v0.y>.89||Math.abs(v0.z)<.43))continue;
   for(const v of [v0,v1,v2])verts.push(v.x,v.y,v.z)
  }
 });
 if(!verts.length)return;
 const optics=new bt;optics.name='rear-optics';root.add(optics);if(hatch)hatch.attach(optics);
 const geom=new yi(1,1),Attr=geom.attributes.position.constructor;
 geom.setIndex(null);geom.deleteAttribute('uv');geom.deleteAttribute('normal');
 geom.setAttribute('position',new Attr(new Float32Array(verts),3));
 // Each profile below is fitted to the actual lens contour of its GLB.
 const signature=[
  // 458, a round single lamp with a recessed dark centre.
  `float rad=length(q-vec2(.773,.831));
   if(rad>.084)discard;
   float dist=abs(rad-.066);
   float band=.011;
   float tint=.24+.43*smoothstep(.048,.055,rad);
   float detail=step(.051,rad)*(.5+.5*cos(36.*atan(y-.831,z-.773))); `,
  // Pair of rounded rectangular lenses per side.
  `vec2 d=abs(vec2(min(abs(z-.568),abs(z-.735)),y-(.815-.017*z)))-vec2(.037,.013);
   float dist=abs(length(max(d,vec2(0.)))+min(max(d.x,d.y),0.)-.026);
   float band=.008;
   float tint=.15+.23*smoothstep(.011,.035,d.x+.037);
   float detail=.5+.5*cos(415.*z);`,
  // Huracán, split Y.
  `float line=.775-.094*(z-.53)-.151*(z-.53)*(z-.53);
   float dist=min(length(vec2(max(.433-z,max(0.,z-.742)),y-line)),min(
    seg(q,vec2(.738,.749),vec2(.754,.777)),seg(q,vec2(.738,.749),vec2(.802,.674))));
   float band=.009;
   float tint=.27;
   float detail=.5+.5*cos(402.*z);`,
  // Urus, wider trunk blade, joint, and swept outer wings.
  `float line=1.081+.003*(z-.4)-.89*pow(max(0.,z-.632),2.);
   float dist=min(length(vec2(max(.420-z,max(0.,z-.737)),y-line)),min(
     seg(q,vec2(.734,1.072),vec2(.784,1.102)),seg(q,vec2(.734,1.072),vec2(.812,1.014))));
   float band=.0078;
   float tint=.151;
   float detail=.5+.5*cos(374.*z);`,
  // FD, paired circular elements behind a smoked lens.
  `float rad=min(length(q-vec2(.477,.728)),length(q-vec2(.574,.714)));
   float dist=abs(rad-.025);
   float band=.0078;
   float tint=.31+.23*(1.-smoothstep(.021,.028,rad));
   float detail=1.-smoothstep(.004,.018,rad);
   if(z<.415)tint=.18;`
 ][id];
 const cover=new fn({
  uniforms:{power:lightLevel},side:2,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,toneMapped:false,
  vertexShader:`varying vec3 guide;
  void main(){guide=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform float power;varying vec3 guide;
  float seg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-clamp(dot(p-a,d)/dot(d,d),0.,1.)*d);}
  void main(){
   float z=abs(guide.z),y=guide.y;vec2 q=vec2(z,y);
   ${id===4?`
   vec2 a=q-vec2(.465,.725),b=q-vec2(.566,.717);
   float d=min(length(a),length(b));
   float aa=clamp(.58*fwidth(d),.0008,.015);
   float ring=1.-smoothstep(.035-aa,.043+aa,d);
   float mirror=.55+.45*cos(346.*d)*max(0.,1.-aa*92.);
   float center=1.-smoothstep(.007,.024,d);
   float surround=1.-smoothstep(.02,.048,d);
   vec3 c=vec3(.042,.033,.052)+vec3(.045,.049,.062)*smoothstep(.71,.79,y);
   c+=vec3(.22,.012,.013)*surround;
   c+=ring*vec3(.185,.024,.018)*(.48+.46*mirror);
   c+=vec3(1.10,.154,.093)*min(1.25,power)*ring*(.65+.27*mirror+.21*center);
   c+=vec3(.72,.16,.095)*smoothstep(1.,3.,power)*surround;
   c+=vec3(.21,.19,.16)*exp(-110.*abs(y-.76+.045*(z-.46)));
   c+=vec3(.12,.105,.108)*exp(-160.*abs(y-.674+.038*(z-.5)));
   gl_FragColor=vec4(c,1.);
   `:`
   ${signature}
   float aa=clamp(fwidth(dist)*.55,.0005,.012);
   float strip=1.-smoothstep(band-aa,band+aa,dist);
   float core=1.-smoothstep(.0005,band+aa,dist);
   float halo=exp(-dist*${id===3?'113.':'55.'});
   vec3 ruby=vec3(tint,.021,.043)+vec3(.085,.021,.024)*detail*halo;
   vec3 c=mix(ruby,vec3(.48,.025,.048),strip*.52);
   c+=min(1.,power)*(vec3(.69,.029,.022)*halo+strip*vec3(.36,.113,.082)+core*vec3(.135,.29,.204))+max(power-1.,0.)*(vec3(.26,.042,.023)*halo+strip*vec3(.16,.099,.067));
   ${id===3?`c+=vec3(.26,.093,.051)*strip*min(power,1.);
   c+=vec3(.094,.025,.022)*exp(-180.*abs(y-1.105));`:''}
   gl_FragColor=vec4(c,1.);
   `}
  }`
 });
 const lens=new _t(geom,cover);lens.renderOrder=2;lens.name='rear-light-guide';optics.add(lens);
 // Soft, depth-tested emission at the rear face. Size remains proportional to the car.
 const sources=[
  [[2.075,.831,.773,.39,.34]],
  [[2.208,.806,.564,.31,.163],[2.145,.804,.731,.29,.155]],
  [[2.162,.769,.593,.61,.212],[2.072,.742,.748,.32,.22]],
  [[2.285,1.082,.538,.55,.136],[2.146,1.064,.747,.266,.15]],
  [[2.014,.722,.526,.309,.141]]
 ][id];
 const bloom=new fn({
  uniforms:{power:lightLevel},transparent:true,blending:2,depthWrite:false,side:2,toneMapped:false,
  vertexShader:`varying vec2 p;varying float gain;
  void main(){
   p=uv*2.-1.;
   vec4 v=modelViewMatrix*vec4(0.,0.,0.,1.);
   vec3 axis=normalize(modelViewMatrix[0].xyz);
   gain=smoothstep(.02,.63,dot(axis,normalize(-v.xyz)));
   v.xy+=position.xy*vec2(length(modelViewMatrix[0].xyz),length(modelViewMatrix[1].xyz));
   gl_Position=projectionMatrix*v;
  }`,
  fragmentShader:`varying vec2 p;varying float gain;uniform float power;
  void main(){float f=max(0.,1.-dot(p,p));gl_FragColor=vec4(1.,.022,.012,power*gain*${id===4?".23":".39"}*f*f*f);}`
 });
 const plane=new yi(1,1);
 for(const side of [-1,1])for(const [x,y,z,width,height] of sources){
  if(id===3&&!!hatch!==(z<.63))continue;
  const halo=new _t(plane,bloom);
  halo.position.set(x,y,side*z);halo.scale.set(width,height,1);
  halo.frustumCulled=false;halo.renderOrder=7;halo.raycast=()=>{};optics.add(halo)
 }
}
attachTails(C[1],0);
let racing=null,raceModule;
const garageCar=new bt;
w.updateMatrixWorld(true);
w.traverseVisible(m=>{
 if(!m.isMesh)return;
 const copy=new _t(m.geometry,m.material);
 const kind=m.material.name.split('_').pop()
 if(['tyre','wheel','rotor','caliper'].includes(kind))copy.userData.wheelPart=kind
 copy.applyMatrix4(m.matrixWorld);copy.renderOrder=m.renderOrder;garageCar.add(copy)
});
// Keep the lightweight driving copy above. Fit the showroom cabin once, with
// both hinges at rest, so paint and panorama changes never swap interior parts.
fitCabin(cabin458,{C,doors,parts:S,redraw(){lastFrame=''}})

// The showroom always uses the realistic finish, regardless of old saved preferences.
for(const m of M){
 if(m.name==='458_glazing'&&!m.transparent){
  m.transparent=true
  m.depthWrite=false
  m.needsUpdate=true
 }
}
function restoreAngle(){
 if(dockMode)harbourView()
 else if(sceneIndex===2)rooftopView()
 else if(activeCar)defaultAngle(activeCar)
 else a()
}
const launch=Ot('goRace');Ot('challenge').disabled=false;
const raceCars=new Map()
function buildDriver(id){
 const shell=loaded.get(id),out=new bt()
 out.userData.outlet=shell.userData.outlet
 setDoor(0,true);shell.userData.explode(0,0,0,0)
 const pods=shell.userData.pods,shown=pods?.visible,pose=pods?.children.map(p=>p.rotation.z)
 if(pods){pods.visible=true;for(const p of pods.children)p.rotation.z=0}
 shell.updateWorldMatrix(true,true)
 const inverse=w.matrixWorld.clone().invert()
 shell.traverseVisible(m=>{
  if(!m.isMesh)return
  const copy=new _t(m.geometry,m.material)
  copy.applyMatrix4(inverse.clone().multiply(m.matrixWorld));copy.renderOrder=m.renderOrder
  const name=m.material.name
  if(id===2){
   // rigCar splits these by side and preserves their source materials.
   if(/^(Profiel02|Tyre_Side)$/.test(name))copy.userData.wheelPart='tyre'
   if(/^(M_0136_Charcoal|M_0129_WhiteSmoke|material_30)$/.test(name))copy.userData.wheelPart='wheel'
   if(/^(disc|material_33)$/.test(name))copy.userData.wheelPart='rotor'
   if(/^(material_31|material_34)$/.test(name))copy.userData.wheelPart='caliper'
  }else if(id===3){
   copy.userData.wheelPart=m.userData.wheelPart
  }else if(id===1||id===4){
   if(/Pneu/.test(name))copy.userData.wheelPart='tyre'
   for(let p=m.parent;p&&p!==shell;p=p.parent)if(p.userData.rolling){
    copy.userData.wheelPart=m.userData.wheelPart||(m.userData.innerBrake?'caliper':'wheel')
    break
   }
  }
  if(m.material.uniforms?.power){
   copy.material=m.material.clone();copy.material.uniforms.power.value=1
  }
  if(m.material.uniforms?.beam){copy.material=m.material.clone();copy.material.uniforms.beam.value=1}
  out.add(copy)
 })
 if(pods){pods.visible=shown;pods.children.forEach((p,i)=>p.rotation.z=pose[i])}
 // Batch only small rigid, untextured parts that share one material.
 const bins=new Map()
 for(const part of out.children){
  if(part.userData.wheelPart)continue
  const mat=part.material,geo=part.geometry
  if(!mat.isMeshStandardMaterial||mat.map||mat.transparent||mat.vertexColors||part.renderOrder||mat.onBeforeCompile!==vi.prototype.onBeforeCompile||!geo.attributes.normal||geo.attributes.position.count>2000)continue
  if(!bins.has(mat))bins.set(mat,[])
  bins.get(mat).push(part)
 }
 for(const [mat,parts] of bins){
  if(parts.length<3)continue
  const vertices=[],normals=[],indices=[]
  for(const part of parts){
   const g=part.geometry.clone().applyMatrix4(part.matrix),base=vertices.length/3
   const pos=g.attributes.position,norm=g.attributes.normal
   for(let j=0;j<pos.count;j++){
    vertices.push(pos.getX(j),pos.getY(j),pos.getZ(j))
    normals.push(norm.getX(j),norm.getY(j),norm.getZ(j))
   }
   const flipped=part.matrix.determinant()<0
   for(let j=0;j<(g.index?.count??pos.count);j+=3)for(const k of (flipped?[0,2,1]:[0,1,2]))indices.push(base+(g.index?g.index.getX(j+k):j+k))
   out.remove(part)
  }
  const batch=new yi(1,1),Attr=batch.attributes.position.constructor
  batch.deleteAttribute('uv');batch.setAttribute('position',new Attr(new Float32Array(vertices),3));batch.setAttribute('normal',new Attr(new Float32Array(normals),3));batch.setIndex(indices)
  out.add(new _t(batch,mat))
 }
 return out
}
launch.disabled=false;
launch.onclick=()=>enterRace(null)
// Give the importer time to fetch the driving modules while the driver
// chooses a course. No scene, vehicles or render targets are built here.
Ot('challenge').addEventListener('click',()=>{
 if(!navigator.connection?.saveData && Ot('challenge').getAttribute('aria-disabled')!=='true')
   import('./race.js?v=114').catch(()=>{})
},{once:true})
let preparing
async function prepareRace(route){
 // Opening Friends while a showroom model is changing must not advertise
 // readiness before enterRace() can actually take the renderer.
 const challenge=Ot('challenge')
 if(challenge.disabled)await new Promise(resolve=>{
  const observer=new MutationObserver(()=>{
   if(challenge.disabled)return
   observer.disconnect()
   resolve()
  })
  observer.observe(challenge,{attributes:true,attributeFilter:['disabled']})
 })
 if(!preparing){
  preparing=(async()=>{
   const {createRace}=await import('./race.js?v=114');
   raceModule=await createRace({s,car:garageCar,shanghaiViews:async()=>{await loadShanghai();return [eastSky.value.image,westSky.value.image]},harbour:port,waterfront,eastbank,surfaceView,reflectedCoast,shadow:d,phone,quality,target:Mn,scene:Hs,cam:pt,group:bt,mesh:_t,plane:yi,material:Zt,shader:fn,texture:Js,light:bi,hemi:nr,vec:_r,exit(){
    driving458.value=0;surfaceView.value.set(0,0,0);setPaint(choices[activeCar]);racing=null;Di.prepend(s.domElement);n.enabled=true;lastFrame='';quality.enter(false);q();launch.disabled=false;Ot('challenge').focus({preventScroll:true})
   }})
  })().catch(err=>{preparing=null;throw err})
 }
 await preparing
 if(route==='central'||route==='crossing')await loadHarbourImage()
 await raceModule.loadDistrict(route,Ot('modes').dataset.choice==='free')
}
async function enterRace(link){
 if(racing||launch.disabled||Ot('challenge').disabled){
  if(link)throw Error('Garage busy')
  return
 }
 if(!link&&(![0,1,2,3,4].includes(activeCar)||!['0','1','2','3','4'].includes(Ot('modes').dataset.driver)))return
 launch.disabled=true;Ot('modes').classList.add('entering');
 try{
  if(run)finishDrift();stowLids();separate(0);stopAudio();
  const driver=link?0:Number(Ot('modes').dataset.driver)
  if(!link&&driver!==activeCar){
   launch.textContent='载入车辆 …'
   await changeCar(driver)
   if(activeCar!==driver){Ot('rule').textContent='车辆加载失败，请重试';launch.disabled=false;return}
  }
  if(driver&&!raceCars.has(driver))raceCars.set(driver,buildDriver(driver))
  if(!raceModule)launch.textContent='载入赛道 …'
  await prepareRace(link?.rules.route||Ot('modes').dataset.route)
  if(link?.stopped){launch.disabled=false;return}
  if(link)lacquer.value.set(...link.paint)
  driving458.value=1;Ot('modes').close();n.enabled=false;racing=raceModule
  racing.start(link?'race':Ot('modes').dataset.choice,raceCars.get(driver),driver,link?.paint||paintRGB(driver,choices[driver]),link)
 }catch(err){console.error(err);Ot('modes').close();driving458.value=0;surfaceView.value.set(0,0,0);setPaint(choices[activeCar]);racing=null;Di.prepend(s.domElement);n.enabled=true;Ot('race').hidden=true;document.body.classList.remove('driving');document.querySelector('main').inert=false;quality.enter(false);q();launch.disabled=false;Ot('hint').textContent='赛道加载失败，请重试';if(link)throw err}
 finally{Ot('modes').classList.remove('entering');launch.textContent='进入赛道　❯❯'}
}
let k=0,V=0,closeUp=false;
function inspect(pos,target,focus=true){
 if(run)return;
 if(focus&&k<1){xr.value=100;yl()}
 cancelFlight();Ni();closeUp=focus;moveCabin({position:pos,target})
}
Ot('overview').onclick=()=>inspect(_r(-3.24,3.84,6.1),_r(0,1.24,0),false);
Ot('motor').onclick=()=>{
 if(!activeCar)return inspect(_r(4.62,2.86,1.49),_r(2,1.26,0));
 const x=[0,2.42,2.5,-2.39,-1.94][activeCar];inspect(_r(x+Math.sign(x)*1.84,2.24,1.52),_r(x,1.31,0))
};
Ot('rotor').onclick=()=>inspect(_r(-3.75,1.94,2.48),_r([-1.16,-1.126,-1.18,-1.414,-.96][activeCar],.68,activeCar?1.44:1.08));
Gu=F=>{if(F)stowLids();if(F&&!activeCar&&!Wu)requestKit();Ot('study').hidden=!F;if(closeUp&&F){Ot('overview').onclick()}closeUp=false;if(opened||returnPose)setDoor(0,true);if(cabinMove){n.target.copy(cabinMove.end.target);t.position.copy(cabinMove.end.position);cabinMove=null}if(!run&&!!F!==!!k){cancelFlight();if(!F&&dockMode)harbourView();else if(!F&&sceneIndex===2)rooftopView();else if(!F&&activeCar)defaultAngle(activeCar);else moveCabin(F?{target:_r(0,activeCar?1.49:1.24,0),position:_r(-3.24,activeCar?4.15:3.84,6.1)}:{target:r,position:i})}k=F;hint.textContent=F?'拖动旋转 · 点击部件查看':'点击车盖、车门或车灯 · 拖动旋转'},a();function q(){
 if(racing)return;
 const F=Di.clientWidth,J=Di.clientHeight;
 if(!F||!J)return;
 const compact=document.body.classList.contains('compact'),wide=F>680||F>J;
 const portrait=compact && matchMedia('(orientation: portrait)').matches;
 o=F/J<1.27;t.aspect=F/J;
 const fit=portrait ? (F<600 ? .465 : .438) : compact && F<=940 ? .487 : .435;
 t.fov=114.592*Math.atan(Math.max(fit/t.aspect,.178));
 // Frame the car above the mobile dock, leaving space for the landscape rail.
 const dx=compact ? (portrait ? 0 : .038) : (wide ? .107 : 0);
 const dy=compact ? (portrait ? -.008 : .108) : (wide ? -.018 : .069);
 t.setViewOffset(F,J,F*dx,J*dy,F,J);
 t.updateProjectionMatrix();fullDpr=quality.ratio(F,J);currentDpr=fullDpr;
 s.setDrawingBufferSize(F,J,fullDpr);lastFrame=""
}
quality.bind(q);new ResizeObserver(q).observe(Di),q(),a(),Ot("zoom-in").onclick=()=>Z(.86),Ot("zoom-out").onclick=()=>Z(1.17);function Z(F){cancelFlight();Ni();let J=t.position.clone().sub(n.target);J.setLength(Xn.clamp(J.length()*F,n.minDistance,n.maxDistance)),t.position.copy(n.target).add(J),n.update()}Ot("reset").onclick=()=>{stowLids();finishDrift();setLights(false);if(dockMode){xr.value=0;yl();harbourView();return}if(sceneIndex===2){xr.value=0;yl();rooftopView();return}if(activeCar){xr.value=0;yl();defaultAngle(activeCar);return}cancelFlight();Ni(),xr.value=0,yl(),cancelFlight(),a()},Ot("enter").onclick=()=>{Ni(),s.domElement.focus()},n.addEventListener("start",Ni),s.domElement.tabIndex=0,s.domElement.setAttribute("aria-label","3D \u8F66\u8F86\u89C6\u7A97\u3002\u65B9\u5411\u952E\u65CB\u8F6C\uFF0C\u52A0\u51CF\u53F7\u7F29\u653E\u3002"),s.domElement.addEventListener("keydown",F=>{if(run)return;if(F.key==="+"||F.key==="=")Z(.86);else if(F.key==="-")Z(1.17);else if(F.key.startsWith("Arrow")){let J=new ni().setFromVector3(t.position.clone().sub(n.target));F.key==="ArrowLeft"&&(J.theta-=.14),F.key==="ArrowRight"&&(J.theta+=.14),F.key==="ArrowUp"&&(J.phi-=.1),F.key==="ArrowDown"&&(J.phi+=.1),J.phi=Xn.clamp(J.phi,.26,Math.PI*.491),t.position.setFromSpherical(J).add(n.target),n.update(),Ni()}else return;F.preventDefault()});let X=new ar,ie=new Ee,H;s.domElement.addEventListener("pointerdown",F=>{H=[F.clientX,F.clientY]}),s.domElement.addEventListener("pointerup",F=>{if(run)return;if(!H||Math.hypot(F.clientX-H[0],F.clientY-H[1])>5)return;let J=Di.getBoundingClientRect();ie.set((F.clientX-J.left)/J.width*2-1,1-(F.clientY-J.top)/J.height*2),X.setFromCamera(ie,t);let he=X.intersectObjects(activeCar?[loaded.get(activeCar)]:[w],true).find(h=>{for(let o=h.object;o;o=o.parent)if(!o.visible)return false;return true});if(he&&V<.01&&k===0){
 for(let node=he.object;node;node=node.parent){
  if(node.userData.lidIndex!==undefined){lidButtons[node.userData.lidIndex].click();return}
 }
 if(he.object.name==='rear-light-guide'||X.intersectObjects(activeCar?[loaded.get(activeCar)]:[C[1]],true).some(h=>h.object.name==='rear-light-guide'&&Math.abs(h.distance-he.distance)<.008)){Ni();setLights(!lights);return}
 let [px,py,pz]=lensData[activeCar],hit=he.point;
 if(Math.abs(hit.x-px)<.38&&Math.abs(hit.y-py)<.213&&Math.abs(Math.abs(hit.z)-pz)<.251){Ni();setLights(!lights);return}
 }
 for(let obj=he?.object;obj;obj=obj.parent)if(obj.userData.doorSide&&V<.01&&k===0){
 Ni();if(activeCar===1||activeCar===3)toggleSide(obj.userData.doorSide);else setDoor(opened?0:obj.userData.doorSide);return
}
for(let Pe=he?.object;Pe;Pe=Pe.parent)if(Pe.userData.part!==void 0){Xu(Pe.userData.part);break}});
// Queue the model's hidden liners and lights with its visible materials.
// The renderer can compile these in parallel without fetching assembly.glb.
if(!window.neonGarage.skipShowroom()&&s.extensions.has('KHR_parallel_shader_compile'))s.compile(w,t,e);
function renderFrame(){
 if(racing){racing.frame();return}if(Ot('modes').open||Ot('onlineRoom')?.open||window.neonGarage.skipShowroom())return;V=zu||Math.abs(k-V)<.001?k:V+(k-V)*.15;
 if(document.hidden)return;
 // Keep the rendered car behind the guide without submitting ambient frames.
 // Asset loads and resize invalidate lastFrame and still get a fresh draw.
 if(lastFrame&&!run&&Ot('drivingGuide').open)return;
 if(!activeCar&&V>0&&!Wu){requestKit();V=0}
 const time=performance.now();
 if(!run&&!flight&&!cabinMove&&!lids458.some(panel=>panel.length)&&V===k&&lastFrame&&!mirrorPending&&time-lastMotion>300&&time-lastStep<1000/(sceneIndex===2?6:ambientHz)-.5&&Math.abs(rxLift-Number(activeCar===4&&lights))<.001&&!doors.some(d=>d.id===activeCar&&d.amount!==Number(doorTarget(d))))return;
 lastStep=time;separate(V);
 const pct=String(Math.round(V*100));if(s.domElement.dataset.exploded!==pct)s.domElement.dataset.exploded=pct;
 tickDoors();if(!opened&&!cabinMove)cabinZoom=1;t.zoom*=cabinZoom;
 // Leave room for the car title when rotating a phone into landscape.
 if(!activeCar&&!opened&&!run)t.zoom*=1-.115*bs(1.86,2.36,t.aspect)
 t.updateProjectionMatrix();animateView();tickDrift();showroomOrbit();wetRender()
}
// Keep the loading artwork in place until the first draw is submitted.
renderFrame();
Hu.setAttribute("aria-busy","false");Hu.textContent="3D 就绪";
Ot("enter").disabled=false;
document.querySelectorAll("[data-control]").forEach(F=>F.disabled=false);
Di.dataset.ready="true";
s.setAnimationLoop(renderFrame)
// A QR guest already has the race's 458 loaded. An asynchronous showroom
// model switch during admission could otherwise disable the first start.
if(!window.neonGarage.skipShowroom()&&!location.search.includes('manual')){
 const controller=new AbortController(),initial=serial+1
 window.neonGarage.cancelDefault=()=>{if(serial===initial)controller.abort()}
 const previewScene=new URLSearchParams(location.search).get("scene")
 if(previewScene==="sh"&&plannedScene===0)await cycleScene(2)
 if(!controller.signal.aborted)await changeCar(4,controller.signal)
 delete window.neonGarage.cancelDefault
}
window.neonGarage.ready(enterRace,prepareRace)
}
const driftSound=new Audio();driftSound.preload='none';driftSound.src='drift0.mp3';const sound=Ot('engine-sound'),playEngine=Ot('engine');
function audioState(active,msg){
 playEngine.setAttribute('aria-pressed',String(active));
 Ot('audio-label').textContent=msg||(active?'停止播放':'发动机声浪');
 if(!active)playEngine.style.setProperty('--elapsed','0%');
}
function stopAudio(){driftSound.pause();driftSound.currentTime=0;sound.pause();sound.currentTime=0;audioState(false)}
playEngine.onclick=async()=>{
 if(!sound.paused){stopAudio();return}
 try{audioState(true);await sound.play()}
 catch(error){if(error.name!=='AbortError')audioState(false,'重试播放')}
};
sound.ontimeupdate=()=>{if(sound.duration&&!sound.paused)playEngine.style.setProperty('--elapsed',100*sound.currentTime/sound.duration+'%')};
sound.onended=stopAudio;
sound.onerror=()=>audioState(false,'重试播放');
window.addEventListener('pagehide',stopAudio);
Ot('reset').addEventListener('click',stopAudio);
xr.addEventListener("input",()=>{Ni(),yl()});document.querySelectorAll("[data-part]").forEach(s=>s.addEventListener("click",()=>{Ni(),xr.value=xl[+s.dataset.part].value,yl()}));// Accessible stills rendered from these same five rigs when WebGL2 cannot start.
function startStills(){
 const box=document.createElement('section')
 box.style.cssText='position:fixed;inset:0;z-index:99999;display:grid;grid-template-rows:auto minmax(0,1fr) auto;justify-items:center;text-align:center;background:#101621;color:#f2f8ff;overflow:auto;padding:2vh 3vw 4vh;font:14px system-ui'
 box.innerHTML=`<style>#stillbuttons button{border:1px solid #96b7c458;color:white;background:#1c2535;border-radius:10px;padding:10px 14px;margin:3px}#stillbuttons button[aria-pressed=true]{background:#11403e;border-color:#50ffde;color:#66fce7}</style><div style="text-align:left;width:min(100%,1100px);padding:8px"><b style="font:italic 900 clamp(22px,4vw,44px) Arial">Lamborghini <span style="color:#66fce7">Urus SE</span></b></div><img alt="Urus SE" style="width:100%;height:100%;object-fit:contain;min-height:0"><div id="stillbuttons"><button>珍珠白</button><button>原厂橙</button><button>四门开启</button><button>近看门板</button><button>黑紫座舱</button><button>橙黑座舱</button><p style="margin:8px 0;color:#a5b6ca;font-size:12px">当前为模型渲染图预览。实时车库与驾驶需要 WebGL 2，<a href="" style="color:#77ffe3">重新加载</a></p></div>`
 document.body.append(box);document.querySelector('main.layout').hidden=true
 const image=box.querySelector('img'),buttons=[...box.querySelectorAll('button')]
 function show(i){
  const file='se-'+['white','orange','open','near','seat','amber'][i]+'.webp'
  image.src=typeof reviewURL==='function'?reviewURL(file):file
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  image.alt='Urus SE · '+buttons[i].textContent
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i))
 show(0)
}
// File URLs cannot fetch the GLBs or load ES modules in Chrome. Only
// forward a local file when the local garage is already serving its assets.
function openLocalGarage(){
 const url='http://127.0.0.1:8464/';
 const badge=new Image();
 const timer=setTimeout(fallback,1600);
 function fallback(){
  clearTimeout(timer);
  badge.onload=badge.onerror=null;
  startStills();
 }
 badge.onload=()=>{
  if(badge.naturalWidth!==54||badge.naturalHeight!==68)return fallback();
  clearTimeout(timer);
  location.replace(url);
 };
 badge.onerror=fallback;
 badge.src=url+'ferrari.png?check='+Date.now();
}
if(location.protocol==='file:')openLocalGarage();
else j_().catch(err=>{window.neonGarage.failed(err);console.error(err);startStills()});})();
