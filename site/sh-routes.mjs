// A closed Shanghai street course. The start faces +X, with the river on
// the right. Control points describe a racing line, not a navigation map.
const bund = [
  [-360,0],[-180,0],[0,0],[180,0],[360,0],[550,0],
  [864,-40],[1067,-146],[1187,-330],
  // Collinear through the Waibaidu Bridge span (1450–1640 m).
  [1227,-495],[1227,-665],[1227,-795],[1227,-976],[1227,-1105],
  [1132,-1190],[954,-1230],[723,-1125],[539,-1198],[412,-1300],
  [255,-1270],[112,-1145],[-116,-1150],
  // Turn inland, then link the S bends back onto the starting straight.
  [-285,-1070],[-300,-908],[-149,-805],[30,-894],[147,-773],[60,-605],
  [-190,-660],[-283,-512],[-528,-531],[-630,-390],[-420,-292],
  [-573,-101],[-523,0]
]
const bundDrift = [
  [-95,0],[0,0],[95,0],[185,0],[230,-70],[166,-160],
  [89,-59],[15,-78],[44,-189],[-13,-250],[-65,-143],[-148,-84],
  [-167,-237],[-294,-221],[-224,-103],[-302,-51],[-246,0]
]
// West Bund blue hour. Fictional riverside loop, not public-road directions.
// The gallery straight leads into a long open sweep; the return folds
// through the industrial blocks and rejoins on the start tangent.
const xuhui = [
 [-320,0],[-160,0],[0,0],[160,0],[320,0],[540,0],
 [850,-75],[1140,-253],[1280,-519],[1305,-745],
 [1240,-984],[1090,-1110],[910,-1070],[730,-920],
 [533,-940],[403,-1130],[188,-1190],[-9,-1060],
 [47,-886],[263,-833],[350,-633],[175,-524],
 [-50,-675],[-311,-732],[-503,-590],[-457,-402],
 [-257,-327],[-282,-159],[-485,-130],[-502,0]
]
const routes = {
  xuhui:{nodes:xuhui,L:5600,segments:4480,title:'徐汇滨江·滨江蓝调',banner:'WEST BUND',practice:1120,west:true},
  bund:{nodes:bund,L:4800,segments:3840,title:'北外滩·浦江暮色',banner:'NORTH BUND',practice:1330},
  bundDrift:{nodes:bundDrift,L:1250,segments:960,title:'北外滩·滨江漂移',banner:'NORTH BUND DRIFT'}
}

export function shRoute(drift,choice){
  if(!Object.hasOwn(routes,choice))return null
  const key=drift?'bundDrift':choice
  return {...routes[key],key,sh:true}
}
