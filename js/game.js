import {LEVELS} from "./levels.js";
import {clamp,beamHitsReceiver,gustState} from "./mechanics.js";
import {drawScene} from "./renderer.js";

export class Game{
 constructor(canvas,ui){this.canvas=canvas;this.ctx=canvas.getContext("2d");this.ui=ui;this.levelIndex=0;this.particles=[];this.sound=false;this.resetState();this.loop=this.loop.bind(this);this.last=0;requestAnimationFrame(this.loop)}
 get level(){return LEVELS[this.levelIndex]}
 resetState(){this.tilt=-12;this.rotation=0;this.momentum=35;this.power=0;this.time=this.level.time;this.elapsed=0;this.gust="CALM";this.hit=false;this.running=false;this.paused=false;this.finished=false;this.pointer=null;this.particles=Array.from({length:55},()=>({x:Math.random()*960,y:Math.random()*390,a:Math.random()*.35+.08}))}
 start(){this.running=true;this.paused=false;this.finished=false;this.ui.overlay.classList.add("hidden");this.ui.status.textContent="The mechanism turns. Find the receiver."}
 restart(){this.resetState();this.start()}
 nextLevel(){if(this.levelIndex===0){this.levelIndex=1;this.resetState();this.ui.overlayTitle.textContent="THE HOLLOW GALE";this.ui.overlayText.textContent=LEVELS[1].description;this.ui.startButton.textContent="Start Level 2";this.ui.overlay.classList.remove("hidden")}else this.levelIndex=0}
 toggleMirror(){if(!this.running||this.paused)return;this.rotation=(this.rotation+45)%360;this.momentum=clamp(this.momentum+12,0,100);this.ui.status.textContent=`Mirror rotated to ${this.rotation}°. Keep the crank moving.`}
 togglePause(){if(!this.running||this.finished)return;this.paused=!this.paused;this.ui.pauseButton.textContent=this.paused?"Resume":"Pause";this.ui.status.textContent=this.paused?"Paused. Press P or Resume to continue.":"The mechanism is moving again."}
 pointerStart(e,c){const r=c.getBoundingClientRect();this.pointer={x:(e.clientX-r.left)*960/r.width,y:(e.clientY-r.top)*540/r.height};this.pointerMove(e,c)}
 pointerMove(e,c){if(!this.pointer)return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*960/r.width,y=(e.clientY-r.top)*540/r.height;this.tilt=clamp(Math.atan2(y-350,x-219)*180/Math.PI,-65,65)}
 pointerEnd(){this.pointer=null}
 finish(win){this.running=false;this.finished=true;this.ui.overlayTitle.textContent=win?"LIGHT RESTORED":"THE WIND HAS DIED";this.ui.overlayText.textContent=win?"The receiver is charged. The catoptric mechanism falls silent.": "The gust lull drained the mechanism before the receiver could charge. Try a faster crank rhythm.";this.ui.startButton.textContent=win&&this.levelIndex===0?"Continue to Level 2":"Restart Level";this.ui.status.textContent=win?"Receiver successfully charged.":"The chamber has gone dark.";this.ui.overlay.classList.remove("hidden")}
 update(dt,keys){if(!this.running||this.paused)return;this.elapsed+=dt;this.time-=dt;this.gust=gustState(this.level,this.elapsed);
  if(keys.has("arrowleft"))this.tilt=clamp(this.tilt-dt*42,-65,65);if(keys.has("arrowright"))this.tilt=clamp(this.tilt+dt*42,-65,65);
  if(keys.has("w")||keys.has("arrowup"))this.momentum=clamp(this.momentum+dt*38,0,100);
  if(keys.has("s")||keys.has("arrowdown"))this.momentum=clamp(this.momentum-dt*25,0,100);
  const active=this.gust==="LULL";this.momentum=clamp(this.momentum-(active?this.level.windDrain*dt:this.level.windDrain*.22*dt),0,100);
  if(this.momentum>25&&!active)this.momentum=clamp(this.momentum+this.level.windRecover*dt,0,100);
  const angle=this.tilt+this.rotation;this.hit=beamHitsReceiver(angle,this.level.receiver.x,this.level.receiver.y,219,350)&&this.momentum>12;
  if(this.hit)this.power=clamp(this.power+dt*(this.momentum/100)*22,0,100);else this.power=clamp(this.power-dt*2.2,0,100);
  if(this.time<=0||this.momentum<=0){this.finish(false)}else if(this.power>=this.level.target){this.finish(true)}
  this.particles.forEach(p=>{p.x-=dt*(8+this.momentum*.12);p.y+=Math.sin(this.elapsed+p.x)*dt*4;if(p.x<0)p.x=960});
  this.ui.powerLabel.textContent=`${Math.floor(this.power)}%`;this.ui.powerBar.style.width=`${this.power}%`;this.ui.timeLabel.textContent=Math.max(0,Math.ceil(this.time));this.ui.gustLabel.textContent=this.gust;this.ui.levelLabel.textContent=`0${this.levelIndex+1} / 02`;
  this.ui.gustLabel.style.color=this.gust==="LULL"?"#e36b63":"#d8e66b";
 }
 loop(now){const dt=Math.min((now-this.last)/1000||0,0.05);this.last=now;this.update(dt,this.keys||new Set());drawScene(this.ctx,this);requestAnimationFrame(this.loop)}
 setKeys(keys){this.keys=keys}
}