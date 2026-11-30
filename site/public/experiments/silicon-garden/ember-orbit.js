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

// Build the galaxy once in wafer coordinates so the stars and dust remain
// anchored to the etched surface as the camera and specular light move.
function makeOrbitWafer(hash){
 const tile=document.createElement('canvas');
 tile.width=tile.height=1200;
 const c=tile.getContext('2d'),radius=594,tau=Math.PI*2;
 function glow(r,stops){
  const gradient=c.createRadialGradient(0,0,0,0,0,r);
  for(const [p,color] of stops)gradient.addColorStop(p,color);
  c.fillStyle=gradient;c.fillRect(-r,-r,2*r,2*r);
 }
 function cloud(rgb){
  const sprite=document.createElement('canvas');sprite.width=sprite.height=64;
  const g=sprite.getContext('2d'), fade=g.createRadialGradient(32,32,0,32,32,32);
  for(const [p,a] of [[0,.95],[.20,.76],[.52,.30],[1,0]])fade.addColorStop(p,'rgba('+rgb+','+a+')');
  g.fillStyle=fade;g.fillRect(0,0,64,64);
  return sprite;
 }
 const gas=[cloud('119,156,246'),cloud('210,196,233'),cloud('224,160,98'),cloud('201,111,161')];
 const dust=cloud('12,11,22');
 function spiral(t,arm){
  return .25+arm*Math.PI + 3.55*Math.log(1+6.4*t)+.10*Math.sin(9*t+arm);
 }
 function spread(i,salt){
  return hash(i,salt)+hash(i,salt+1)+hash(i,salt+2)-1.5;
 }
 function deposit(sprite,r,angle,width,alpha){
  const x=Math.cos(angle)*r*radius,y=Math.sin(angle)*r*radius;
  c.globalAlpha=alpha;c.drawImage(sprite,x-width,y-width,2*width,2*width);
 }
 c.save();c.translate(600,600);c.beginPath();c.arc(0,0,radius,0,tau);c.clip();
 c.fillStyle='#080d19';c.fillRect(-600,-600,1200,1200);
 glow(radius,[[0,'#907069'],[.13,'#625062'],[.35,'#313249'],[.69,'#182238'],[1,'#090e19']]);
 c.globalCompositeOperation='screen';
 // Broad interstellar haze and broken spurs soften the spaces between arms.
 for(let i=0;i<2400;i++){
  const t=hash(i,125),arm=i%2,r=.04+.90*t;
  const spur=.36+.27*Math.sin(10*t+arm);
  const angle=spiral(t,arm)+spur+spread(i,131)*.49;
  deposit(gas[t<.32?2:0],r,angle,19+hash(i,136)*27,.036*(1-.5*t));
 }
 for(let i=0;i<5400;i++){
  const arm=i%2,t=Math.pow(hash(i,31),.87),r=.035+.95*t;
  const width=10+hash(i,38)*21+(1-t)*12;
  const angle=spiral(t,arm)+spread(i,72)*(.23+.35*t);
  const palette=t<.26?2:hash(i,44)<.13?3:hash(i,46)<.24?1:0;
  const clump=.62+.38*Math.cos(24*t+arm*3+.7*Math.sin(15*t));
  deposit(gas[palette],r,angle,width,(.050+.16*hash(i,51))*clump*(1-.62*t));
 }
 c.globalCompositeOperation='source-over';
 for(let i=0;i<1850;i++){
  const t=.04+.93*hash(i,81),arm=i%2;
  const angle=spiral(t,arm)-.17+.06*Math.sin(t*19+arm)+spread(i,84)*.105;
  deposit(dust,t,angle,4+13*hash(i,90),.08+.13*hash(i,91));
 }
 c.globalAlpha=1;c.globalCompositeOperation='screen';
 glow(radius*.34,[[0,'#fff4d9'],[.08,'#ffe5b4'],[.25,'#d39d6b'],[.56,'#7b484640'],[1,'#33233700']]);
 const starColors=['#b1ceff','#dae6ff','#e5cce0','#ffdaac'];
 for(let i=0;i<30000;i++){
  const field=i%4===0,t=Math.sqrt(hash(i,101));
  const angle=field?hash(i,103)*tau:spiral(t,i%2)+spread(i,104)*.38;
  const x=radius*t*Math.cos(angle),y=radius*t*Math.sin(angle);
  const flux=hash(i,110),size=.55+1.1*flux**5;
  c.globalAlpha=(field?.18:.35)+flux*.52;
  c.fillStyle=starColors[Math.floor(hash(i,113)*4)];
  c.fillRect(x,y,size,size);
  if(flux>.9985){
   c.globalAlpha=.53;c.drawImage(gas[t<.35?2:0],x-5,y-5,10,10);
   c.globalAlpha=.94;c.fillRect(x,y,1.9,1.9);
  }
 }
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
 c.lineWidth=1.8;c.strokeStyle='#7588a5';c.beginPath();c.arc(0,0,radius-1,0,tau);c.stroke();
 c.restore();return tile;
}
