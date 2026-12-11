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

  // รองรับปุ่มสัมผัสบนมือถือ / แท็บเล็ต ให้ส่งสัญญาณคีย์บอร์ดเข้าเกม
  const keyMap = {
    ArrowUp: { key: 'ArrowUp', code: 'ArrowUp', keyCode: 38 },
    ArrowDown: { key: 'ArrowDown', code: 'ArrowDown', keyCode: 40 },
    ArrowLeft: { key: 'ArrowLeft', code: 'ArrowLeft', keyCode: 37 },
    ArrowRight: { key: 'ArrowRight', code: 'ArrowRight', keyCode: 39 },
    KeyE: { key: 'e', code: 'KeyE', keyCode: 69 },
    Space: { key: ' ', code: 'Space', keyCode: 32 },
  };

  document.querySelectorAll('#touch-controls [data-key]').forEach((btn) => {
    const info = keyMap[btn.getAttribute('data-key')];
    if (!info) return;

    const press = (e) => {
      e.preventDefault();
      window.dispatchEvent(
        new KeyboardEvent('keydown', { ...info, bubbles: true })
      );
    };
    const release = (e) => {
      e.preventDefault();
      window.dispatchEvent(
        new KeyboardEvent('keyup', { ...info, bubbles: true })
      );
    };

    btn.addEventListener('pointerdown', press);
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
    btn.addEventListener('pointerleave', release);
  });
}

bootGame();

// Fullscreen controls: enter/exit browser fullscreen without stretching the game.
const app = document.getElementById('app');
const enterButton = document.getElementById('fullscreen-btn');

async function enterFullscreen() {
  try {
    if (!document.fullscreenElement && app?.requestFullscreen) {
      await app.requestFullscreen();
    }
  } catch (error) {
    console.error('CHROMA fullscreen could not be started:', error);
    ui.toast('เบราว์เซอร์ไม่อนุญาตให้เปิดเต็มหน้าจอ');
  }
}

async function exitFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
  } catch (error) {
    console.error('CHROMA fullscreen could not be closed:', error);
  }
}

enterButton?.addEventListener('click', enterFullscreen);
document.addEventListener('click', (event) => {
  if (event.target?.closest?.('#fullscreen-exit')) {
    exitFullscreen();
  }
});

document.addEventListener('fullscreenchange', () => {
  const active = document.fullscreenElement === app;
  const exitButton = document.getElementById('fullscreen-exit');
  app?.classList.toggle('fullscreen-active', active);
  enterButton?.classList.toggle('hidden', active);
  exitButton?.classList.toggle('hidden', !active);
  requestAnimationFrame(() => {
    gameInstance?.scale?.refresh();
    window.dispatchEvent(new Event('resize'));
  });
});
