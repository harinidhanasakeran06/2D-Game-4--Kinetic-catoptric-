export function drawScene(ctx,g){
  const w=960,h=540,level=g.level;
  const grad=ctx.createLinearGradient(0,0,0,h);grad.addColorStop(0,"#172422");grad.addColorStop(1,"#090f10");ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
  // distant clockwork silhouettes
  ctx.strokeStyle="#263a34";ctx.lineWidth=2;
  for(let i=0;i<9;i++){let x=35+i*112;ctx.beginPath();ctx.arc(x,110+(i%2)*28,27,0,Math.PI*2);ctx.stroke();for(let a=0;a<8;a++){let r=a*Math.PI/4;ctx.beginPath();ctx.moveTo(x+Math.cos(r)*28,110+(i%2)*28+Math.sin(r)*28);ctx.lineTo(x+Math.cos(r)*36,110+(i%2)*28+Math.sin(r)*36);ctx.stroke()}}
  ctx.fillStyle="#182522";ctx.fillRect(0,400,w,140);ctx.strokeStyle="#405148";ctx.beginPath();ctx.moveTo(0,400);ctx.lineTo(w,400);ctx.stroke();
  // receiver
  const rx=level.receiver.x,ry=level.receiver.y;ctx.fillStyle="#d7e66b";ctx.fillRect(rx-19,ry-12,38,24);ctx.fillStyle="#26352b";ctx.fillRect(rx-12,ry-6,24,12);ctx.fillStyle="#a6b65b";ctx.fillRect(rx-4,ry-23,8,11);
  // reflector base and parabolic dish
  ctx.fillStyle="#65746a";ctx.fillRect(210,360,18,40);ctx.fillRect(180,396,78,8);
  const angle=g.tilt+g.rotation;ctx.save();ctx.translate(219,350);ctx.rotate(angle*Math.PI/180);
  ctx.fillStyle="#9baea0";ctx.strokeStyle="#e1e8d8";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-100,0);ctx.quadraticCurveTo(0,75,100,0);ctx.stroke();ctx.fillStyle="#627d72";ctx.beginPath();ctx.moveTo(-92,0);ctx.quadraticCurveTo(0,65,92,0);ctx.fill();ctx.restore();
  // crank and momentum wheel
  ctx.strokeStyle="#a4b5a7";ctx.lineWidth=5;ctx.beginPath();ctx.arc(365,355,34,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(365,355);ctx.lineTo(389,329);ctx.stroke();ctx.fillStyle="#d8e66b";ctx.beginPath();ctx.arc(389,329,6,0,Math.PI*2);ctx.fill();
  // beam visual
  const rad=angle*Math.PI/180,ox=219,oy=350,ex=ox+Math.cos(rad)*700,ey=oy+Math.sin(rad)*700;
  ctx.save();ctx.globalAlpha=g.hit?0.95:0.45;ctx.strokeStyle=g.hit?"#f5ef9c":"#c4d4a0";ctx.lineWidth=g.hit?8:3;ctx.shadowColor="#e6f28b";ctx.shadowBlur=g.hit?25:8;ctx.beginPath();ctx.moveTo(ox,oy);ctx.lineTo(ex,ey);ctx.stroke();ctx.restore();
  // gust shutters in finale
  if(g.levelIndex===1){for(let i=0;i<4;i++){let x=490+i*78,y=150+Math.sin(g.elapsed*2+i)*22;ctx.fillStyle=g.gust==="LULL"?"#8c4e51":"#33433c";ctx.fillRect(x,y,15,230);ctx.fillStyle="#65776a";ctx.fillRect(x+3,y+8,3,210)}}
  // atmospheric particles
  for(const p of g.particles){ctx.fillStyle=`rgba(205,220,160,${p.a})`;ctx.fillRect(p.x,p.y,2,2)}
  // labels
  ctx.fillStyle="#8b9d91";ctx.font="12px monospace";ctx.fillText("PARABOLIC REFLECTOR",130,435);ctx.fillText("MOMENTUM CRANK",320,435);ctx.fillText("SOLAR RECEIVER",750,245);
  ctx.fillStyle="#d8e66b";ctx.font="13px monospace";ctx.fillText(`TILT ${Math.round(g.tilt)}°`,130,465);ctx.fillText(`MIRROR ${g.rotation}°`,320,465);ctx.fillText(`MOMENTUM ${Math.round(g.momentum)}%`,320,485);
  if(g.gust==="LULL"){ctx.fillStyle="#e36b63";ctx.font="bold 24px monospace";ctx.fillText("WIND LULL",420,80)}
}