import {Game} from "./game.js";
import {createInput} from "./input.js";
import {getUI} from "./ui.js";
const canvas=document.getElementById("gameCanvas"),ui=getUI(),game=new Game(canvas,ui);
const input=createInput(canvas,game);game.setKeys(input.keys);
ui.startButton.addEventListener("click",()=>{if(game.finished&&game.levelIndex===0&&ui.startButton.textContent.includes("Continue")){game.nextLevel();return}if(game.finished&&game.levelIndex===1){game.levelIndex=0}game.restart()});
ui.pauseButton.addEventListener("click",()=>game.togglePause());
ui.soundButton.addEventListener("click",()=>{game.sound=!game.sound;ui.soundButton.textContent=`Sound: ${game.sound?"On":"Off"}`;ui.status.textContent=game.sound?"Sound indicator enabled (visual build).":"Sound disabled."});
