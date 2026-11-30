const EMBER_TREE_SCALE=1.5;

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
  buffer.push(p[0]*EMBER_TREE_SCALE,p[1]*EMBER_TREE_SCALE,p[2]*EMBER_TREE_SCALE,color[0]*gain,color[1]*gain,color[2]*gain,random(),birth);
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

// Repeating reticle fields are separated by dark dicing streets. The oxide
// color varies across the disc while the metal layout repeats in every die.
function makeOrbitWafer(hash){
 const tile=document.createElement('canvas');
 tile.width=tile.height=1200;
 const c=tile.getContext('2d'),radius=594;
 c.save();c.translate(600,600);
 c.beginPath();c.arc(0,0,radius,0,Math.PI*2);c.clip();
 c.fillStyle='#222a39';c.fillRect(-600,-600,1200,1200);
 const pitchX=54,pitchY=42;
 for(let row=-15;row<=14;row++)for(let col=-12;col<=11;col++){
  const x=col*pitchX,y=row*pitchY;
  const band=(x+.34*y)/radius;
  const copper=Math.exp(-(((band-.19)*3.6)**2));
  const cobalt=Math.exp(-(((band+.47)*3.1)**2));
  const sheen=.84+.18*hash(row,col,22);
  const rgb=[47+118*copper-10*cobalt,65+35*copper+21*cobalt,85-21*copper+48*cobalt];
  function layer(gain){
   return 'rgb('+rgb.map(v=>Math.min(255,Math.round(v*gain*sheen))).join(',')+')';
  }
  c.fillStyle=layer(1);c.fillRect(x+1.4,y+1.4,51.2,39.2);
  c.fillStyle=layer(1.19);c.fillRect(x+3,y+4,24,26);
  c.fillStyle=layer(.70);c.fillRect(x+29,y+4,20,17);
  c.fillStyle=layer(.80);c.fillRect(x+3,y+32,46,5);
  c.fillStyle=layer(.91);
  for(let k=0;k<8;k++)c.fillRect(x+4,y+6+k*3,22,.9);
  c.fillStyle=layer(1.32);
  for(let k=0;k<5;k++)c.fillRect(x+30+k*3.6,y+5,.9,14);
  c.fillStyle='#bb9366';c.fillRect(x+28,y+23,22,1);
  for(let k=0;k<5;k++)c.fillRect(x+29+k*4.2,y+24,2.5,4.8);
  c.fillStyle='#bfcbdb55';c.fillRect(x+1.7,y+1.7,50.5,.9);
 }
 c.strokeStyle='#a8b6ca';c.lineWidth=2;c.beginPath();
 c.arc(0,0,radius-1,0,2*Math.PI);c.stroke();c.restore();
 return tile;
}
