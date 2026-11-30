function emberLeafColor(seed,height) {
 const warm=height<115?.40:.12;
 if(seed<warm*.24)return [1,.81,.53];
 if(seed<warm)return [1,.32,.095];
 if(seed>.94)return [.82,.90,1];
 if(seed>.65)return [.30,.64,.73];
 return [.34,.42,.62];
}

function buildEmberTree(hash) {
 const points=[], hairs=[], links=[];
 let seed=0;
 const random=()=>hash(++seed,403);
 function put(buffer,p,color,gain,birth) {
  buffer.push(...p,color[0]*gain,color[1]*gain,color[2]*gain,random(),birth);
 }
 const bark=[.19,.26,.28];
 // A tapered bundle of strands follows each fork. Terminal forks carry
 // irregular sprays of points, denser and warmer on the lower boughs.
 function branch(a,b,radius,start,end,twist){
  const strands=Math.max(1,Math.ceil(radius*1.15)),steps=14;
  for(let j=0;j<strands;j++){
   const phi=j*2.39996;
   let last,lastBirth;
   for(let i=0;i<=steps;i++){
    const t=i/steps,curve=Math.sin(Math.PI*t);
    const r=radius*(1-.78*t);
    const p=[a[0]+(b[0]-a[0])*t+curve*twist+Math.cos(phi+t*2)*r,
             a[1]+(b[1]-a[1])*t+curve*(radius+2.5),
             a[2]+(b[2]-a[2])*t+.7*curve*twist+Math.sin(phi+t*2)*r];
    const birth=start+(end-start)*t;
    if(last){put(hairs,last,bark,.31,lastBirth);put(hairs,p,bark,.37,birth);}
    if(i%3===0)put(points,p,bark,.3+.66*random(),birth);
    last=p;lastBirth=birth;
   }
  }
 }
 branch([0,1,0],[-3,41,1],9,.48,.57,3.5);
 for(let i=0;i<28;i++){
  const a=i*2.39996+.25*random(), reach=12+24*random();
  branch([0,9,0],[reach*Math.cos(a),1,reach*Math.sin(a)],1.15,.52,.63,2);
 }
 for(let i=0;i<48;i++){
  const az=i*2.39996+random()*.27, radial=Math.sqrt((i+.8)/48);
  const reach=145*radial, height=i%3===0?61+24*random():60+114*Math.sqrt(1-radial*radial);
  const start=.55+.09*random(),forkTime=start+.09,tipTime=forkTime+.09;
  const fork=[Math.cos(az)*reach*.43,height*.63,Math.sin(az)*reach*.43];
  branch([-3,31+i%12,1],fork,3+random(),start,forkTime,12*random()-6);
  for(let j=0;j<6;j++){
   const angle=az+(random()-.5)*.63, distance=reach*(.74+.25*random());
   const tip=[Math.cos(angle)*distance,height-9+random()*16,Math.sin(angle)*distance];
   branch(fork,tip,.8,forkTime,tipTime,8*random()-4);
   for(let k=0;k<6;k++){
    const phi=random()*Math.PI*2, span=5+random()*19;
    const end=[tip[0]+span*Math.cos(phi),tip[1]+(random()-.48)*16,tip[2]+span*Math.sin(phi)];
    const bud=tipTime+.025+.09*random();
    put(links,tip,bark,.49,tipTime);put(links,end,bark,.42,bud);
    for(let n=0;n<17;n++){
     const t=random(),s=Math.sin(t*Math.PI);
     const p=tip.map((v,d)=>v+(end[d]-v)*t+(random()-.5)*s*(d===1?9:14));
     const exposure=Math.min(1.15,Math.max(.40,1.15-(p[1]-75)/145));
     const sparkle=random();
     const gain=exposure*(.33+.86*sparkle**2)+(sparkle>.95?.25:0);
     put(points,p,emberLeafColor(random(),p[1]),gain,bud+t*.040+random()*.022);
    }
   }
  }
 }
 return {points:new Float32Array(points),hairs:new Float32Array(hairs),links:new Float32Array(links)};
}

// Pigment and groove spacing are fixed to the wafer. The WebGL material
// lights this procedural etching using the current viewing direction.
function makeOrbitWafer(hash){
 const tile=document.createElement('canvas');tile.width=tile.height=1200;
 const c=tile.getContext('2d'),radius=594;
 const stops=[
  [0,[6,10,17]],[.09,[14,26,42]],[.145,[64,84,110]],[.18,[197,216,239]],
  [.215,[255,224,178]],[.27,[246,151,67]],[.34,[226,77,28]],[.415,[156,25,16]],
  [.46,[53,24,32]],[.53,[10,17,26]],[.60,[46,77,116]],[.655,[167,194,224]],
  [.683,[210,223,235]],[.72,[58,95,151]],[.79,[31,52,83]],[.89,[12,23,42]],[1,[7,13,24]]
 ];
 c.save();c.translate(600,600);c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.clip();
 c.fillStyle='#090d14';c.fillRect(-600,-600,1200,1200);
 for(let i=1,j=1;i<=360;i++){
  const t=i/360;
  while(t>stops[j][0])j++;
  const [lo,a]=stops[j-1],[hi,b]=stops[j],f=(t-lo)/(hi-lo);
  const gain=.64+.50*hash(i,11)+.12*Math.cos(i*.49);
  const rgb=a.map((v,k)=>Math.round(Math.min(255,(v+(b[k]-v)*f)*gain)));
  const r=t*radius;
  c.lineWidth=(.80+.58*hash(i,13))*radius/360;
  c.strokeStyle='rgb('+rgb.join(',')+')';
  c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.stroke();
  const angle=hash(i,17)*Math.PI*2;
  c.lineWidth=.90;c.strokeStyle=t>.52?'rgba(151,194,253,.46)':'rgba(255,222,190,.43)';
  c.beginPath();c.arc(0,0,r,angle,angle+.15+.9*hash(i,19));c.stroke();
 }
 for(let i=0;i<9000;i++){
  const r=radius*Math.sqrt(hash(i,23)),angle=hash(i,29)*Math.PI*2;
  c.fillStyle=r>radius*.50?'#b2d3ff5c':'#ffe5c561';
  c.fillRect(Math.cos(angle)*r,Math.sin(angle)*r,.9,.9);
 }
 c.restore();return tile;
}
