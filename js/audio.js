// Audio hook kept separate so sound effects can be added without changing game logic.
export class AudioController {
  constructor(){this.enabled=false;}
  toggle(){this.enabled=!this.enabled;return this.enabled;}
  play(_soundName){if(!this.enabled)return;/* Add licensed audio playback here. */}
}
