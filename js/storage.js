const BEST_KEY="kinetic-catoptric-best-power";
export function saveBestPower(value){const old=Number(localStorage.getItem(BEST_KEY)||0);if(value>old)localStorage.setItem(BEST_KEY,String(Math.round(value)));}
export function loadBestPower(){return Number(localStorage.getItem(BEST_KEY)||0);}
