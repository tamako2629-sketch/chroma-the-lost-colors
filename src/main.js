import { createConfig } from './systems/config.js';
import { TitleScene } from './scenes/TitleScene.js';
import { CutsceneScene } from './scenes/CutsceneScene.js';
import { CharacterSelectScene } from './scenes/CharacterSelectScene.js';
import { GameScene } from './scenes/GameScene.js';
import { UI } from './systems/ui.js';
import { SaveSystem } from './systems/save.js';

const save = new SaveSystem();
const ui = new UI(save);

const config = createConfig(TitleScene);
config.scene = [TitleScene, CutsceneScene, CharacterSelectScene, GameScene];
config.resolution = Math.min(window.devicePixelRatio || 1, 2);
config.roundPixels = true;

let gameInstance = null;

async function bootGame() {
  if (document.fonts && document.fonts.ready) {
    try {
      await Promise.race([
        document.fonts.load('700 28px "Prompt"'),
        document.fonts.load('600 18px "Prompt"'),
        document.fonts.load('400 16px "Prompt"'),
        document.fonts.ready,
      ]);
    } catch (_) {}
  }

  gameInstance = new Phaser.Game(config);
  window.chromaGame = gameInstance;
  window.chromaUI = ui;
  bindResponsiveResize();
}

function bindResponsiveResize() {
  const containerEl = document.getElementById('game-container');
  if (typeof ResizeObserver !== 'undefined' && containerEl) {
    const ro = new ResizeObserver(() => {
      gameInstance?.scale?.refresh();
    });
    ro.observe(containerEl);
  }

  window.addEventListener('orientationchange', () => {
    setTimeout(() => {
      gameInstance?.scale?.refresh();
      window.dispatchEvent(new Event('resize'));
    }, 180);
  });
}

bootGame();

// Fullscreen controls: uses native Fullscreen API when supported, with CSS fallback for iOS/Safari.
const app = document.getElementById('app');
const enterButton = document.getElementById('fullscreen-btn');
let pseudoFullscreen = false;

function syncFullscreenState(active) {
  const exitButton = document.getElementById('fullscreen-exit');
  app?.classList.toggle('fullscreen-active', active);
  document.body.classList.toggle('no-scroll', active);
  enterButton?.classList.toggle('hidden', active);
  exitButton?.classList.toggle('hidden', !active);
  requestAnimationFrame(() => {
    gameInstance?.scale?.refresh();
    window.dispatchEvent(new Event('resize'));
  });
}

async function enterFullscreen() {
  try {
    if (!document.fullscreenElement && app?.requestFullscreen) {
      await app.requestFullscreen();
      return;
    }
  } catch (_) {}
  pseudoFullscreen = true;
  syncFullscreenState(true);
}

async function exitFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }
  } catch (_) {}
  pseudoFullscreen = false;
  syncFullscreenState(false);
}

enterButton?.addEventListener('click', enterFullscreen);
document.addEventListener('click', (event) => {
  if (event.target?.closest?.('#fullscreen-exit')) {
    exitFullscreen();
  }
});

document.addEventListener('fullscreenchange', () => {
  const active = document.fullscreenElement === app || pseudoFullscreen;
  syncFullscreenState(active);
});