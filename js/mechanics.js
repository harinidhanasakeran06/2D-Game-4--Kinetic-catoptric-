export function clamp(v,min,max){return Math.max(min,Math.min(max,v))}
export function reflectAngle(tilt,rotation){return tilt+rotation}
export function beamHitsReceiver(angle,receiverX,receiverY,originX,originY){
  const rad=angle*Math.PI/180;
  const dx=Math.cos(rad),dy=Math.sin(rad);
  const vx=receiverX-originX,vy=receiverY-originY;
  const along=vx*dx+vy*dy;
  const cross=Math.abs(vx*dy-vy*dx);
  return along>0 && cross<22 && along<900;
}
export function gustState(level,elapsed){
  if(!level.gustCycle)return "CALM";
  const phase=elapsed%level.gustCycle;
  if(phase<2.4)return "LULL";
  if(phase<4.2)return "BUILDING";
  return "WIND";
}