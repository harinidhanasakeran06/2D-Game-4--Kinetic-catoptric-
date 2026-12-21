export function createInput(canvas,game){
  const keys=new Set();
  window.addEventListener("keydown",e=>{
    if(["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"," "].includes(e.key))e.preventDefault();
    keys.add(e.key.toLowerCase());
    if(e.key===" "&&!e.repeat)game.toggleMirror();
    if(e.key.toLowerCase()==="r")game.restart();
    if(e.key.toLowerCase()==="p"&&!e.repeat)game.togglePause();
  });
  window.addEventListener("keyup",e=>keys.delete(e.key.toLowerCase()));
  canvas.addEventListener("pointerdown",e=>{canvas.setPointerCapture(e.pointerId);game.pointerStart(e,canvas)});
  canvas.addEventListener("pointermove",e=>{if(e.buttons)game.pointerMove(e,canvas)});
  canvas.addEventListener("pointerup",()=>game.pointerEnd());
  return {keys};
}