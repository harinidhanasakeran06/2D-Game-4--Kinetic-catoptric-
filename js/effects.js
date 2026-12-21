export function makeDust(count=55,width=960,height=390){
  return Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,a:Math.random()*.35+.08}));
}
export function updateDust(particles,dt,elapsed,momentum){
  for(const p of particles){p.x-=dt*(8+momentum*.12);p.y+=Math.sin(elapsed+p.x)*dt*4;if(p.x<0)p.x=960;}
}
