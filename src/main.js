import Phaser from 'phaser';
import { TitleScene } from './scenes/TitleScene.js';
import { CutsceneScene } from './scenes/CutsceneScene.js';
import { CharacterSelectScene } from './scenes/CharacterSelectScene.js';
import { GameScene } from './scenes/GameScene.js';

const dpr = Math.min(window.devicePixelRatio || 1, 2);

const config = {
  type: Phaser.AUTO,
  parent: 'app',
  width: 1280,
  height: 720,
  resolution: dpr,
  backgroundColor: '#241b38',
  antialias: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
  scene: [TitleScene, CutsceneScene, CharacterSelectScene, GameScene],
};

const game = new Phaser.Game(config);
window.chromaGame = game;