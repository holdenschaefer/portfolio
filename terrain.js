// Generate the landscape locally. No map service or API key needed.
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d');
ctx.scale(2,2);
const n=170, sin=Math.sin,cos=Math.cos;
function height(x,y){
 const peak=(a,b,w)=>Math.exp(-((x-a)**2+(y-b)**2)/w);
 return (150*peak(.37,.32,.048)+111*peak(.72,.48,.032)+70*peak(.26,.71,.04)+26*peak(.65,.82,.02))*(1+.105*sin(20*x+4*sin(9*y))+.07*cos(25*y-8*x)+.03*sin(51*x+27*y))+5*sin(x*13)*cos(y*13)+9
}
const pts=Array.from({length:n+1},(_,i)=>Array.from({length:n+1},(_,j)=>{
 let x=i/n,y=j/n,z=height(x,y);
 return [360+326*(x-y),145+166*(x+y)-z,z]
}));
function line(a,b,color,width=1){
 ctx.beginPath();ctx.moveTo(...a.slice(0,2));ctx.lineTo(...b.slice(0,2));ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()
}
function draw(mode){
 ctx.clearRect(0,0,720,533);
 for(let i=0;i<=n;i+=10){
 for(const edge of [pts[n][i],pts[i][n]])line(edge,[edge[0],edge[1]+26],'#91a6b2',.7)
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
 let a=pts[i][j],b=pts[i+1][j],c=pts[i+1][j+1],d=pts[i][j+1];
 let dx=b[2]-a[2],dy=d[2]-a[2],z=a[2],s=Math.hypot(dx,dy);
 let light=Math.max(13,Math.min(85,24+z*.235+dx*5-dy*3));
 let color=mode===1?'#192f41':mode===2?s>5?'#c09b60':s>3?'#b7c3ca':s>1.5?'#426986':'#213644':'hsl('+(209-z*.025)+' 25% '+light+'%)';
 ctx.beginPath();for(let p of [a,b,c,d])ctx.lineTo(p[0],p[1]);ctx.closePath();ctx.fillStyle=ctx.strokeStyle=color;ctx.lineWidth=.85;ctx.fill();ctx.stroke();
 if(mode!==2){
 let step=mode?5:10;
 for(let h=Math.ceil(Math.min(a[2],b[2],c[2],d[2])/step)*step;h<=Math.max(a[2],b[2],c[2],d[2]);h+=step){
 let cuts=[];
 for(let [p,q] of [[a,b],[b,c],[c,d],[d,a]])if((p[2]<h)!=(q[2]<h)){
 let t=(h-p[2])/(q[2]-p[2]);cuts.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}
 if(cuts.length>=2)line(...cuts.slice(0,2),mode?'#bbcad3':'#e1e7e9aa',h%50?1:1.8)
 }}
 }
 ctx.font='15px monospace';
 for(let [x,y,z] of [pts[63][54],pts[123][82]]){
 line([x,y],[x,y-43],'#e0bc81',1.6);ctx.fillStyle='#e0bc81';ctx.beginPath();ctx.arc(x,y,5,0,7);ctx.fill();ctx.fillText(Math.round(z)+' m',x+9,y-38)
 }
}
const buttons=document.querySelectorAll('.tabs button');
buttons.forEach((btn,i)=>btn.onclick=()=>{
 buttons.forEach(b=>b.setAttribute('aria-pressed',b===btn));
 document.querySelector('output').textContent=['Simulated terrain','5 m interval · demo','Gold = steep · demo'][i];draw(i)
});
draw(0)
