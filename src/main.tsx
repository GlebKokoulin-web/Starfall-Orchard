import Phaser from "phaser";
import { MainScene } from "./game/scenes/MainScene";
import { GAME_WIDTH, GAME_HEIGHT } from "./game/config";

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: "#0d1b2a",
  physics: {
    default: "arcade",
    arcade: { debug: false, gravity: { x: 0, y: 0 } },
  },
  scene: [MainScene],
};

new Phaser.Game(config);
