import { PlayerSystem } from '../systems/player.js';
import { QuestSystem } from '../systems/quest.js';
import { BattleSystem } from '../systems/battle.js';
import { SaveSystem } from '../systems/save.js';

const ELDER_SPRITE_URL =
  'https://lh3.googleusercontent.com/d/1mjYUqBRj7a0OCstUtNEau-Dmx9NteRmu';
const ELDER_PORTRAIT_URL =
  'https://lh3.googleusercontent.com/d/1fqe51kHL_Xadvk_oZHs1An6oUnDR3I3O';
const ELDER_FRAME_URL =
  'https://lh3.googleusercontent.com/d/1CWsSbBdhMVjZ88YOPOberSQ3QMP7A-Et';

const LUMIERE_SPEAKER_NAME = 'ลูมิแอร์';

// ปรับ AUDIO_BASE_PATH ให้ตรงกับโฟลเดอร์ที่เก็บไฟล์ .mp3 (เช่น './', '/', './audio/', '/assets/audio/')
const AUDIO_BASE_PATH = './';

const LUMIERE_OPENING_SCENES = [
  {
    text: 'ยินดีต้อนรับสู่หมู่บ้านรูบิซ่านะ ผู้กอบกู้... เธอมาถึงได้ถูกเวลาพอดีเลย ตอนที่ท้องฟ้าและกำแพงบ้านกำลังลืมวิธีหายใจด้วยสีสัน',
    portraitUrl: 'https://lh3.googleusercontent.com/d/1RoxAdrQojge535E_ylLidL4TSK7_IQxe',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_open_1.mp3`,
  },
  {
    text: 'รู้ไหมว่าในโลกใบนี้ "สี" ไม่ใช่แค่สิ่งที่ตาเห็น แต่มันคือภาษาของอารมณ์ที่คอยกระซิบเล่าเรื่องราวแทนคำพูด — บางสีปลุกหัวใจให้ตื่นตัว บางสีโอบกอดให้สงบลง',
    portraitUrl: 'https://lh3.googleusercontent.com/d/1AB6NXehR5QbS-f0M6q9Dy2Vzb4_nA3dy',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_open_2.mp3`,
  },
  {
    text: 'แต่น่าเสียดาย... ตอนนี้หมอกสีหม่นกำลังกลืนกินความชัดของสีไปทีละนิด แม้แต่สไลม์ตัวเล็กๆ รอบหมู่บ้านก็ยังซึมซับความหม่นหมองนั้นเอาไว้',
    portraitUrl: 'https://lh3.googleusercontent.com/d/1B89SyMSbN7g4o3x7veH57Ibygp8Iga6a',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_open_3.mp3`,
  },
  {
    text: 'ถ้าเธออยากเปิดประตูสู่หมู่บ้านถัดไป ลองเดินสำรวจและไขความลับของสีในหมู่บ้านนี้ให้ครบก่อนสิ... ส่วนฉัน จะคอยมองดูอยู่ตรงนี้ เฝ้าดูว่าเธอจะไปได้ไกลแค่ไหน',
    portraitUrl: 'https://lh3.googleusercontent.com/d/1RFrKXBPNv-GgCjUu6-VczaQl2MMSGbSY',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_open_4.mp3`,
  },
];

const LUMIERE_WARN_LINES = [
  {
    text: 'จงระวังตัวด้วย สไลม์อาจดูอ่อนแอ แต่พลังสีหม่นกำลังแพร่กระจาย',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_warn_1.mp3`,
  },
];

const LUMIERE_CLEAR_SCENES = [
  {
    text: 'เจ้าทำได้แล้ว! สีสันเริ่มกลับคืนสู่หมู่บ้าน',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_clear_1.mp3`,
  },
  {
    text: 'รับโพชั่นเป็นรางวัล และออกเดินทางสู่ป่าแห่งชีวิต',
    audioUrl: `${AUDIO_BASE_PATH}lumiere_clear_2.mp3`,
  },
];

function resolveAudioUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const clean = url.trim();
  if (!clean) return '';
  const driveMatch =
    clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (driveMatch && driveMatch[1]) {
    return `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
  }
  return clean;
}

export class GameScene extends Phaser.Scene {
  constructor() {
    super('World');
    this.saveSystem = new SaveSystem();
    this.stats = {
      level: 1,
      exp: 0,
      nextExp: 100,
      hp: 100,
      maxHp: 100,
      mp: 30,
      maxMp: 30,
      gold: 0,
      potions: 2,
    };
  }

  preload() {
    this.load.setCORS('anonymous');
    this.load.image('tx_woods_16', '/free_pixel_16_woods.png');

    if (ELDER_SPRITE_URL && !this.textures.exists('npc_elder_external')) {
      this.load.image('npc_elder_external', ELDER_SPRITE_URL);
    }

    this.load.on('loaderror', (file) => {
      console.warn('โหลดไฟล์ไม่สำเร็จ (ใช้กราฟิกสำรองแทน):', file.key);
    });
  }

  sanitizeCoord(val, fallback, min, max) {
    const num = Number(val);
    if (!Number.isFinite(num)) return fallback;
    return Math.min(max, Math.max(min, num));
  }

  create() {
    try {
      this.cameras.main.setBackgroundColor('#88d482');
      this.cameras.main.setRoundPixels(true);
      this.cameras.main.setZoom(1);
      this.cameras.main.fadeIn(160, 0, 0, 0);

      ['tx_woods_16', 'npc_elder_external'].forEach((k) => {
        if (this.textures.exists(k)) {
          this.textures.get(k).setFilter(Phaser.Textures.FilterMode.NEAREST);
        }
      });

      this.drawWorld();

      const hudEl = document.querySelector('.hud');
      if (hudEl) hudEl.style.display = '';

      const saved = this.saveSystem.load() || {};
      this.selectedCharacter =
        saved.character ||
        (saved.playerGender
          ? { id: saved.playerGender, gender: saved.playerGender }
          : null);

      if (saved.stats && typeof saved.stats === 'object') {
        this.stats = { ...this.stats, ...saved.stats };
      }

      this.quests = new QuestSystem();
      if (saved.quests && typeof saved.quests === 'object') {
        Object.assign(this.quests, saved.quests);
      }

      const startX = Math.round(this.sanitizeCoord(saved.x, 480, 60, 2140));
      const startY = Math.round(this.sanitizeCoord(saved.y, 330, 60, 1540));

      this.player = new PlayerSystem(this, startX, startY, this.selectedCharacter);
      if (this.player?.sprite) {
        if (this.player.sprite.texture) {
          this.player.sprite.texture.setFilter(Phaser.Textures.FilterMode.NEAREST);
        }
        if (this.obstacles) {
          this.physics.add.collider(this.player.sprite, this.obstacles);
        }
        this.cameras.main.startFollow(this.player.sprite, true, 0.16, 0.16);
      }

      this.cameras.main.setBounds(0, 0, 2200, 1600);
      this.physics.world.setBounds(0, 0, 2200, 1600);

      this.keys = this.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.UP,
        down: Phaser.Input.Keyboard.KeyCodes.DOWN,
        left: Phaser.Input.Keyboard.KeyCodes.LEFT,
        right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
        w: Phaser.Input.Keyboard.KeyCodes.W,
        a: Phaser.Input.Keyboard.KeyCodes.A,
        s: Phaser.Input.Keyboard.KeyCodes.S,
        d: Phaser.Input.Keyboard.KeyCodes.D,
        e: Phaser.Input.Keyboard.KeyCodes.E,
        space: Phaser.Input.Keyboard.KeyCodes.SPACE,
      });

      this.ui = window.chromaUI;
      this.setupDialoguePortraitSystem();
      this.setupTouchControls();
      this.battle = new BattleSystem(this);
      this.nearby = null;
      this.interactCooldown = 0;

      const dpr = Math.max(window.devicePixelRatio || 1, 2);

      const titleTxt = this.add
        .text(28, 22, '✦ หมู่บ้านรูบิซ่า', {
          fontFamily: 'Prompt',
          fontSize: '18px',
          color: '#ffffff',
          stroke: '#587d64',
          strokeThickness: 4,
        })
        .setScrollFactor(0)
        .setDepth(50);
      titleTxt.setResolution?.(dpr);

      this.subTxt = this.add
        .text(
          28,
          52,
          this.quests.talkedToElder
            ? 'รับฟังเรื่องเล่าจากลูมิแอร์แล้ว'
            : 'เดินไปคุยกับ "ลูมิแอร์" ผู้นำหมู่บ้าน',
          {
            fontFamily: 'Prompt',
            fontSize: '11px',
            color: '#ffffff',
            stroke: '#587d64',
            strokeThickness: 3,
          }
        )
        .setScrollFactor(0)
        .setDepth(50);
      this.subTxt.setResolution?.(dpr);

      this.refreshHUD();
      this.updateQuest();

      this.introSeen = Boolean(saved.introSeen);
      if (!this.introSeen && this.ui?.say) {
        this.time.delayedCall(180, () => {
          if (!this.scene?.isActive('World')) return;
          this.ui.say(
            'เสียงแห่งคริสตัล',
            [
              'ผู้กอบกู้... ในที่สุดเจ้าก็มาถึงหมู่บ้านรูบิซ่า',
              'สีสันรอบกายกำลังเลือนหายไปทีละน้อย แสงแห่งชีวิตต้องการผู้เข้ามาปลุกมันอีกครั้ง',
              'ลองเดินเข้าไปพูดคุยกับ "ลูมิแอร์" เอลว์ผู้นำหมู่บ้านที่อยู่ใกล้ๆ ดูสิ',
            ],
            () => {
              this.introSeen = true;
              this.saveGame();
            }
          );
        });
      }

      if (!this._visibilityHooked) {
        this._visibilityHooked = true;
        document.addEventListener('visibilitychange', () => {
          if (document.hidden && this.scene?.isActive('World')) {
            this.saveGame();
          }
        });
      }
    } catch (err) {
      console.error('เกิดข้อผิดพลาดใน GameScene.create():', err);
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor('#241b38');
      this.add
        .text(
          width / 2,
          height / 2 - 20,
          'กำลังกู้คืนหน้าจอเกม... กดเพื่อกลับสู่หน้าหลัก',
          {
            fontFamily: 'Prompt, sans-serif',
            fontSize: '18px',
            color: '#ffffff',
          }
        )
        .setOrigin(0.5);

      const backBtn = this.add
        .text(width / 2, height / 2 + 24, 'กลับหน้าหลัก', {
          fontFamily: 'Prompt, sans-serif',
          fontSize: '16px',
          color: '#ffe699',
          backgroundColor: '#593a88',
          padding: { x: 20, y: 10 },
        })
        .setOrigin(0.5)
        .setInteractive({ useHandCursor: true });

      backBtn.on('pointerdown', () => {
        this.saveSystem.clear();
        this.scene.start('TitleScene');
      });
    }
  }

  findPortraitTargetContainer(dialogueEl) {
    const cgScene = dialogueEl.querySelector('.cg-scene');
    if (cgScene) return cgScene;
    const candidates = dialogueEl.querySelectorAll(
      '[class*="card"], [class*="panel"], [class*="modal"], [class*="dialogue-box"], [class*="vn"], [class*="scene"]'
    );
    for (const el of candidates) {
      const rect = el.getBoundingClientRect();
      if (rect.width >= 320 && rect.height >= 240) {
        return el;
      }
    }
    return dialogueEl;
  }

  injectDialogueFrameStyles() {
    const existing = document.getElementById('chroma-custom-dialogue-styles');
    if (existing) existing.remove();
    const style = document.createElement('style');
    style.id = 'chroma-custom-dialogue-styles';
    style.textContent = `
      .dialogue-frame.chroma-themed-frame {
        position: absolute !important;
        left: 50% !important;
        right: auto !important;
        bottom: 16px !important;
        transform: translateX(-50%) !important;
        width: min(92vw, 960px) !important;
        max-height: 42dvh !important;
        height: auto !important;
        aspect-ratio: 1000 / 356 !important;
        min-width: 0 !important;
        min-height: 0 !important;
        padding: 0 !important;
        margin: 0 !important;
        background: transparent !important;
        border: none !important;
        border-radius: 0 !important;
        outline: none !important;
        box-shadow: none !important;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
        overflow: visible !important;
        pointer-events: auto !important;
        z-index: 40 !important;
      }
      @media (orientation: landscape) and (max-height: 540px) {
        .dialogue-frame.chroma-themed-frame {
          width: min(82vw, calc(46dvh * (1000 / 356))) !important;
          max-height: 46dvh !important;
          bottom: 18px !important;
        }
      }
      .dialogue-frame.chroma-themed-frame::before,
      .dialogue-frame.chroma-themed-frame::after,
      .dialogue-frame.chroma-themed-frame .frame-gem {
        display: none !important;
        content: none !important;
      }
      .dialogue-frame.chroma-themed-frame .chroma-frame-bg {
        display: block !important;
        position: absolute !important;
        inset: 0 !important;
        width: 100% !important;
        height: 100% !important;
        object-fit: fill !important;
        pointer-events: none !important;
        user-select: none !important;
        z-index: 0 !important;
        filter: drop-shadow(0 8px 18px rgba(24, 14, 42, 0.38));
      }
      .dialogue-frame.chroma-themed-frame #speaker,
      .dialogue-frame.chroma-themed-frame .speaker {
        position: absolute !important;
        top: 17.5% !important;
        left: 14.5% !important;
        width: 22.5% !important;
        height: 12% !important;
        min-width: 0 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        margin: 0 !important;
        padding: 0 8px !important;
        color: #fff6e5 !important;
        font-weight: 600 !important;
        font-size: clamp(11px, 1.5vw, 18px) !important;
        line-height: 1.15 !important;
        white-space: nowrap !important;
        overflow: hidden !important;
        text-overflow: ellipsis !important;
        text-shadow: 0 1px 4px rgba(28, 16, 48, 0.9) !important;
        background: transparent !important;
        border: none !important;
        pointer-events: none !important;
        z-index: 2 !important;
      }
      .dialogue-frame.chroma-themed-frame #dialogue-text {
        position: absolute !important;
        top: 56% !important;
        left: 14.5% !important;
        width: 72% !important;
        max-height: 36% !important;
        transform: translateY(-50%) !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: center !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
        color: #2f2342 !important;
        font-size: clamp(11px, 1.55vw, 19px) !important;
        line-height: 1.35 !important;
        text-align: left !important;
        overflow-y: auto !important;
        pointer-events: auto !important;
        z-index: 2 !important;
      }
      .dialogue-frame.chroma-themed-frame .dialogue-controls {
        position: absolute !important;
        bottom: 12% !important;
        right: 10.5% !important;
        margin: 0 !important;
        padding: 0 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: flex-end !important;
        gap: 8px !important;
        pointer-events: auto !important;
        z-index: 10 !important;
      }
      .dialogue-frame.chroma-themed-frame .dialogue-controls button {
        font-size: clamp(11px, 1.1vw, 14px) !important;
        line-height: 1.2 !important;
        padding: 5px 11px !important;
        border-radius: 8px !important;
        pointer-events: auto !important;
        touch-action: manipulation !important;
      }
      @media (orientation: landscape) and (max-height: 540px) {
        .hud,
        [class*="sidebar"],
        [class*="quest-panel"],
        [class*="adventure-log"] {
          max-width: min(32vw, 240px) !important;
          max-height: 58dvh !important;
          overflow-y: auto !important;
          font-size: 12px !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  setupDialoguePortraitSystem() {
    if (!this.ui || !this.ui.dialogue || this.ui._portraitHooked) return;
    this.ui._portraitHooked = true;

    this.injectDialogueFrameStyles();

    const preloadUrls = [
      ELDER_PORTRAIT_URL,
      ELDER_FRAME_URL,
      ...LUMIERE_OPENING_SCENES.map((s) => s.portraitUrl),
    ];
    preloadUrls.forEach((url) => {
      if (url) {
        const img = new Image();
        img.decoding = 'async';
        img.src = url;
      }
    });

    this.ui.portraits = {
      [LUMIERE_SPEAKER_NAME]: ELDER_PORTRAIT_URL,
      ...(this.ui.portraits || {}),
    };

    this.ui.dialogueThemes = {
      [LUMIERE_SPEAKER_NAME]: {
        frameUrl: ELDER_FRAME_URL,
        speakerColor: '#fff6e5',
        textColor: '#2f2342',
      },
      ...(this.ui.dialogueThemes || {}),
    };

    const portraitWrap = document.createElement('div');
    portraitWrap.id = 'chroma-portrait-layer';
    Object.assign(portraitWrap.style, {
      position: 'absolute',
      inset: '0',
      width: '100%',
      height: '100%',
      borderRadius: 'inherit',
      overflow: 'hidden',
      pointerEvents: 'none',
      opacity: '0',
      transition: 'opacity 0.16s ease',
      zIndex: '1',
      backgroundColor: '#1b1429',
    });

    const portraitImg = document.createElement('img');
    portraitImg.id = 'chroma-portrait-img';
    Object.assign(portraitImg.style, {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: '46% 18%',
      display: 'block',
    });

    const gradientMask = document.createElement('div');
    Object.assign(gradientMask.style, {
      position: 'absolute',
      inset: '0',
      background:
        'linear-gradient(to bottom, rgba(24,18,38,0.04) 0%, rgba(24,18,38,0.0) 56%, rgba(28,20,44,0.45) 82%, rgba(28,20,44,0.72) 100%)',
    });

    portraitWrap.appendChild(portraitImg);
    portraitWrap.appendChild(gradientMask);

    if (!this._voicePlayer) {
      this._voicePlayer = new Audio();
      this._voicePlayer.preload = 'auto';
    }

    let activeSpeaker = null;
    let activeLinePortraits = null;
    let activeLineAudios = null;
    let pendingAudioUrl = '';

    const stopVoice = () => {
      pendingAudioUrl = '';
      if (this._voicePlayer) {
        try {
          this._voicePlayer.pause();
          this._voicePlayer.currentTime = 0;
        } catch (_) {}
      }
    };

    const playAudioForLine = (idx) => {
      const rawUrl = Array.isArray(activeLineAudios)
        ? activeLineAudios[idx]
        : '';
      const resolved = resolveAudioUrl(rawUrl);
      if (!resolved) {
        stopVoice();
        return;
      }
      pendingAudioUrl = resolved;
      try {
        this._voicePlayer.pause();
        this._voicePlayer.src = resolved;
        this._voicePlayer.currentTime = 0;
        const p = this._voicePlayer.play();
        if (p && typeof p.catch === 'function') {
          p.catch((err) => {
            console.warn('เล่นเสียงบทสนทนาไม่สำเร็จ:', resolved, err);
          });
        }
      } catch (err) {
        console.warn('เกิดข้อผิดพลาดระหว่างเล่นเสียง:', err);
      }
    };

    const unlockVoiceOnGesture = () => {
      if (pendingAudioUrl && this._voicePlayer && this._voicePlayer.paused) {
        this._voicePlayer.play().catch(() => {});
      }
    };
    if (!this._voiceGestureHooked) {
      this._voiceGestureHooked = true;
      window.addEventListener('pointerdown', unlockVoiceOnGesture, { passive: true });
      window.addEventListener('keydown', unlockVoiceOnGesture, { passive: true });
    }

    const updateForCurrentLine = () => {
      const idx = this.ui.index || 0;
      const lineUrl = Array.isArray(activeLinePortraits)
        ? activeLinePortraits[idx]
        : null;
      const url = lineUrl || this.ui.portraits?.[activeSpeaker];
      if (url) {
        portraitImg.src = url;
        portraitWrap.style.opacity = '1';
      } else {
        portraitWrap.style.opacity = '0';
      }
      playAudioForLine(idx);
    };

    const applyDialogueTheme = (speaker) => {
      const frameEl = this.ui.dialogue.querySelector('.dialogue-frame');
      if (!frameEl) return;

      const theme = this.ui.dialogueThemes?.[speaker];
      let frameBgImg = frameEl.querySelector('.chroma-frame-bg');

      if (theme && theme.frameUrl) {
        if (!frameBgImg) {
          frameBgImg = document.createElement('img');
          frameBgImg.className = 'chroma-frame-bg';
          frameEl.insertBefore(frameBgImg, frameEl.firstChild);
        }
        frameBgImg.src = theme.frameUrl;
        frameBgImg.style.display = 'block';
        frameEl.classList.add('chroma-themed-frame');

        const speakerEl = frameEl.querySelector('.speaker');
        const textEl = frameEl.querySelector('#dialogue-text');
        if (speakerEl && theme.speakerColor) {
          speakerEl.style.color = theme.speakerColor;
        }
        if (textEl && theme.textColor) {
          textEl.style.color = theme.textColor;
        }
      } else {
        frameEl.classList.remove('chroma-themed-frame');
        if (frameBgImg) frameBgImg.style.display = 'none';

        const speakerEl = frameEl.querySelector('.speaker');
        const textEl = frameEl.querySelector('#dialogue-text');
        if (speakerEl) speakerEl.style.removeProperty('color');
        if (textEl) textEl.style.removeProperty('color');
      }
    };

    const mountPortrait = () => {
      const target = this.findPortraitTargetContainer(this.ui.dialogue);

      if (getComputedStyle(target).position === 'static') {
        target.style.position = 'relative';
      }
      target.style.overflow = 'hidden';

      Array.from(target.children).forEach((child) => {
        if (child !== portraitWrap) {
          if (getComputedStyle(child).position === 'static') {
            child.style.position = 'relative';
          }
          const isInteractiveDialogue =
            child.classList?.contains('dialogue-frame') ||
            child.querySelector?.('.dialogue-controls, #dialogue-text');
          if (!child.style.zIndex) {
            child.style.zIndex = isInteractiveDialogue ? '25' : '2';
          }
          if (isInteractiveDialogue) {
            child.style.pointerEvents = 'auto';
          }
        }
      });

      if (portraitWrap.parentElement !== target) {
        target.insertBefore(portraitWrap, target.firstChild);
      }
    };

    const restorePortrait = () => {
      stopVoice();
      activeSpeaker = null;
      activeLinePortraits = null;
      activeLineAudios = null;
      portraitWrap.style.opacity = '0';
      applyDialogueTheme(null);
      this.syncTouchControlsVisibility?.();
    };

    const originalRenderLine = this.ui.renderLine.bind(this.ui);
    this.ui.renderLine = () => {
      originalRenderLine();
      if (activeSpeaker) {
        updateForCurrentLine();
      }
    };

    const originalSay = this.ui.say.bind(this.ui);
    this.ui.say = (
      speaker,
      lines,
      onDone,
      linePortraits = null,
      lineAudios = null
    ) => {
      activeSpeaker = speaker;
      activeLinePortraits = linePortraits;
      activeLineAudios = lineAudios;
      const result = originalSay(speaker, lines, () => {
        restorePortrait();
        if (typeof onDone === 'function') onDone();
      });

      requestAnimationFrame(() => {
        mountPortrait();
        applyDialogueTheme(speaker);
        updateForCurrentLine();
        this.syncTouchControlsVisibility?.();
      });

      return result;
    };

    const originalHide = this.ui.hideDialogue?.bind(this.ui);
    if (originalHide) {
      this.ui.hideDialogue = () => {
        restorePortrait();
        return originalHide();
      };
    }
  }

  setupTouchControls() {
    if (this._touchControlsInitialized) return;
    this._touchControlsInitialized = true;

    const isTouchDevice =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia('(pointer: coarse)').matches ||
      window.innerWidth <= 900;

    if (!document.getElementById('chroma-touch-controls-style')) {
      const style = document.createElement('style');
      style.id = 'chroma-touch-controls-style';
      style.textContent = `
        #chroma-touch-controls {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 900;
          display: none;
          user-select: none;
          -webkit-user-select: none;
          -webkit-touch-callout: none;
        }
        #chroma-touch-controls.is-active {
          display: block;
        }
        .chroma-dpad {
          position: fixed;
          left: 20px;
          bottom: 24px;
          width: 144px;
          height: 144px;
          pointer-events: auto;
          touch-action: none;
        }
        .chroma-pad-btn {
          position: absolute;
          width: 48px;
          height: 48px;
          border-radius: 14px;
          border: 1.5px solid rgba(255, 246, 229, 0.72);
          background: rgba(36, 24, 58, 0.72);
          color: #fff6e5;
          font-family: 'Prompt', sans-serif;
          font-size: 16px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(18, 10, 32, 0.35);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          touch-action: none;
          cursor: pointer;
        }
        .chroma-pad-btn:active,
        .chroma-pad-btn.is-pressed {
          transform: scale(0.94);
          background: rgba(139, 92, 246, 0.88);
          border-color: #ffe699;
        }
        .chroma-btn-up    { left: 48px; top: 0; }
        .chroma-btn-down  { left: 48px; bottom: 0; }
        .chroma-btn-left  { left: 0; top: 48px; }
        .chroma-btn-right { right: 0; top: 48px; }

        .chroma-action-pad {
          position: fixed;
          right: 22px;
          bottom: 28px;
          display: flex;
          flex-direction: column;
          gap: 12px;
          pointer-events: auto;
          touch-action: none;
        }
        .chroma-act-btn {
          min-width: 78px;
          height: 52px;
          padding: 0 14px;
          border-radius: 16px;
          border: 1.5px solid rgba(255, 246, 229, 0.78);
          background: rgba(42, 27, 68, 0.78);
          color: #fff6e5;
          font-family: 'Prompt', sans-serif;
          font-size: 14px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          box-shadow: 0 4px 14px rgba(18, 10, 32, 0.38);
          backdrop-filter: blur(4px);
          -webkit-backdrop-filter: blur(4px);
          touch-action: none;
          cursor: pointer;
        }
        .chroma-act-btn.space-btn {
          background: rgba(92, 53, 148, 0.84);
        }
        .chroma-act-btn:active,
        .chroma-act-btn.is-pressed {
          transform: scale(0.95);
          background: rgba(167, 112, 255, 0.92);
          border-color: #ffe699;
        }
        @media (max-width: 600px) {
          .chroma-dpad {
            left: 14px;
            bottom: 18px;
            transform: scale(0.92);
            transform-origin: bottom left;
          }
          .chroma-action-pad {
            right: 14px;
            bottom: 20px;
          }
          .chroma-act-btn {
            min-width: 72px;
            height: 48px;
            font-size: 13px;
          }
        }
        @media (orientation: landscape) and (max-height: 520px) {
          .chroma-dpad {
            left: 14px;
            bottom: 12px;
            transform: scale(0.82);
            transform-origin: bottom left;
          }
          .chroma-action-pad {
            right: 14px;
            bottom: 12px;
            transform: scale(0.86);
            transform-origin: bottom right;
          }
        }
      `;
      document.head.appendChild(style);
    }

    let wrap = document.getElementById('chroma-touch-controls');
    if (wrap) wrap.remove();

    wrap = document.createElement('div');
    wrap.id = 'chroma-touch-controls';
    wrap.innerHTML = `
      <div class="chroma-dpad" aria-label="ปุ่มควบคุมทิศทาง">
        <button type="button" class="chroma-pad-btn chroma-btn-up" data-dir="up" aria-label="เดินขึ้น">▲</button>
        <button type="button" class="chroma-pad-btn chroma-btn-left" data-dir="left" aria-label="เดินซ้าย">◀</button>
        <button type="button" class="chroma-pad-btn chroma-btn-right" data-dir="right" aria-label="เดินขวา">▶</button>
        <button type="button" class="chroma-pad-btn chroma-btn-down" data-dir="down" aria-label="เดินลง">▼</button>
      </div>
      <div class="chroma-action-pad" aria-label="ปุ่มแอ็กชัน">
        <button type="button" class="chroma-act-btn" data-action="e" aria-label="ปุ่ม E คุยหรือตรวจสอบ"><b>E</b><span>คุย</span></button>
        <button type="button" class="chroma-act-btn space-btn" data-action="space" aria-label="ปุ่ม Space โจมตี"><b>Space</b><span>โจมตี</span></button>
      </div>
    `;
    const hostContainer = document.getElementById('app') || document.body;
    hostContainer.appendChild(wrap);

    this.syncTouchControlsVisibility = () => {
      const hasTouch =
        'ontouchstart' in window ||
        navigator.maxTouchPoints > 0 ||
        window.matchMedia('(pointer: coarse)').matches;
      const smallViewport = window.innerWidth <= 1024;
      const dialogueOpen =
        this.ui?.dialogue && !this.ui.dialogue.classList.contains('hidden');
      const battleOpen = this.battle?.active;

      if (
        (hasTouch || smallViewport || isTouchDevice) &&
        !dialogueOpen &&
        !battleOpen
      ) {
        wrap.classList.add('is-active');
      } else {
        wrap.classList.remove('is-active');
      }
    };

    this.syncTouchControlsVisibility();
    window.addEventListener('resize', this.syncTouchControlsVisibility);
    window.addEventListener('orientationchange', () => {
      setTimeout(() => this.syncTouchControlsVisibility?.(), 150);
    });

    const triggerJustDown = (keyObj) => {
      if (!keyObj) return;
      keyObj.isDown = true;
      keyObj._justDown = true;
      const origJustDown = Phaser.Input.Keyboard.JustDown;
      if (!Phaser.Input.Keyboard._chromaJustDownWrapped) {
        Phaser.Input.Keyboard._chromaJustDownWrapped = true;
        Phaser.Input.Keyboard.JustDown = (key) => {
          if (key && key._justDown) {
            key._justDown = false;
            return true;
          }
          return origJustDown.call(Phaser.Input.Keyboard, key);
        };
      }
    };

    const activePointers = new Map();

    const setDirState = (dir, pressed) => {
      if (!this.keys) return;
      if (dir === 'up') {
        if (this.keys.up) this.keys.up.isDown = pressed;
        if (this.keys.w) this.keys.w.isDown = pressed;
      } else if (dir === 'down') {
        if (this.keys.down) this.keys.down.isDown = pressed;
        if (this.keys.s) this.keys.s.isDown = pressed;
      } else if (dir === 'left') {
        if (this.keys.left) this.keys.left.isDown = pressed;
        if (this.keys.a) this.keys.a.isDown = pressed;
      } else if (dir === 'right') {
        if (this.keys.right) this.keys.right.isDown = pressed;
        if (this.keys.d) this.keys.d.isDown = pressed;
      }
    };

    const releasePointer = (pointerId) => {
      const info = activePointers.get(pointerId);
      if (!info) return;
      info.el.classList.remove('is-pressed');
      if (info.dir) {
        setDirState(info.dir, false);
      } else if (info.action === 'e' && this.keys?.e) {
        this.keys.e.isDown = false;
      } else if (info.action === 'space' && this.keys?.space) {
        this.keys.space.isDown = false;
      }
      activePointers.delete(pointerId);
    };

    wrap.querySelectorAll('button').forEach((btn) => {
      const dir = btn.dataset.dir || null;
      const action = btn.dataset.action || null;

      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        btn.setPointerCapture?.(e.pointerId);
        btn.classList.add('is-pressed');
        activePointers.set(e.pointerId, { el: btn, dir, action });

        if (dir) {
          setDirState(dir, true);
        } else if (action === 'e') {
          triggerJustDown(this.keys?.e);
        } else if (action === 'space') {
          triggerJustDown(this.keys?.space);
        }
      });

      btn.addEventListener('pointerup', (e) => {
        e.preventDefault();
        e.stopPropagation();
        releasePointer(e.pointerId);
      });

      btn.addEventListener('pointercancel', (e) => {
        releasePointer(e.pointerId);
      });

      btn.addEventListener('lostpointercapture', (e) => {
        releasePointer(e.pointerId);
      });
    });

    window.addEventListener('blur', () => {
      Array.from(activePointers.keys()).forEach((id) => releasePointer(id));
    });
  }

  getVillageTreeCoords() {
    return [
      [130, 145], [265, 210], [430, 125], [540, 235], [990, 125], [1645, 230],
      [1350, 910], [200, 880], [480, 920], [1050, 930], [955, 190], [95, 680],
      [1760, 175], [1930, 310], [2040, 520], [1860, 760], [1980, 980], [1690, 1270],
      [1390, 1390], [1190, 1455], [620, 1400], [250, 1260], [175, 1040], [120, 840],
    ];
  }

  getVillageHouses() {
    return [
      { x: 650, y: 330, roofColor: 0xe88da8, roofDark: 0xb55a72, roofLight: 0xffb8cb, baseColor: 0xf5e3cc, pathDir: 'down' },
      { x: 900, y: 695, roofColor: 0xdca852, roofDark: 0xa47225, roofLight: 0xffd388, baseColor: 0xf0dfcc, pathDir: 'up' },
      { x: 320, y: 695, roofColor: 0x9b8dbf, roofDark: 0x67588b, roofLight: 0xc9bbf0, baseColor: 0xf5e8d8, pathDir: 'up' },
      { x: 1760, y: 390, roofColor: 0x76a3cc, roofDark: 0x416d95, roofLight: 0xacd2f5, baseColor: 0xf5edd8, pathDir: 'down' },
      { x: 1780, y: 1040, roofColor: 0xe08f62, roofDark: 0xa35c32, roofLight: 0xffb98f, baseColor: 0xf2e2cc, pathDir: 'down' },
      { x: 420, y: 1320, roofColor: 0x78ab78, roofDark: 0x467546, roofLight: 0xa3cca3, baseColor: 0xeae1cf, pathDir: 'up' },
      { x: 950, y: 330, roofColor: 0xe39a74, roofDark: 0xa66241, roofLight: 0xffc6a8, baseColor: 0xf6e7d4, pathDir: 'down' },
      { x: 1260, y: 400, roofColor: 0x8fb5db, roofDark: 0x567ba1, roofLight: 0xc2defa, baseColor: 0xf4eadc, pathDir: 'down' },
      { x: 1250, y: 710, roofColor: 0xd98ba5, roofDark: 0x9c556e, roofLight: 0xffbdd4, baseColor: 0xf5e5d0, pathDir: 'up' },
      { x: 1030, y: 1320, roofColor: 0xcba15c, roofDark: 0x916b2f, roofLight: 0xf5cf8e, baseColor: 0xf2e3cf, pathDir: 'up' },
    ];
  }

  getSignposts() {
    return [
      { x: 672, y: 468 }, { x: 896, y: 468 }, { x: 1612, y: 468 },
      { x: 672, y: 1096 }, { x: 1260, y: 468 }, { x: 1030, y: 1096 },
    ];
  }

  getStreetLamps() {
    return [
      { x: 678, y: 632 }, { x: 892, y: 632 }, { x: 1418, y: 468 }, { x: 1592, y: 632 },
      { x: 892, y: 1096 }, { x: 1418, y: 1236 }, { x: 1245, y: 468 }, { x: 1245, y: 632 },
    ];
  }

  getWoodenFences() {
    return [
      { x: 470, y: 468, count: 8 }, { x: 930, y: 468, count: 3 }, { x: 450, y: 632, count: 3 },
      { x: 930, y: 632, count: 9 }, { x: 1625, y: 632, count: 8 }, { x: 470, y: 1096, count: 8 },
      { x: 1090, y: 468, count: 6 }, { x: 1090, y: 1096, count: 7 },
    ];
  }

  isNearAnyHouse(x, y, minDx = 95, minDyTop = 120, minDyBottom = 85) {
    for (const h of this.getVillageHouses()) {
      const dx = Math.abs(x - h.x);
      const dy = y - h.y;
      if (dx < minDx && dy > -minDyTop && dy < minDyBottom) {
        return true;
      }
    }
    return false;
  }

  isOnMainPathOrPond(x, y) {
    const onHorizontalRoad = (y >= 460 && y <= 635) || (y >= 1090 && y <= 1240);
    const onVerticalRoad = (x >= 680 && x <= 890) || (x >= 1420 && x <= 1590);
    const onPond = x >= 1085 && x <= 1435 && y >= 95 && y <= 335;
    return onHorizontalRoad || onVerticalRoad || onPond;
  }

  createCleanTreeTexture() {
    const key = 'prop_clean_tree_v10';
    if (this.textures.exists(key)) return key;
    const srcTex = this.textures.get('tx_woods_16');
    const img = srcTex?.getSourceImage?.();
    if (!img || !img.width || !img.height) return null;

    const sx = Math.max(0, Math.round(img.width * 0.785));
    const sy = Math.max(0, Math.round(img.height * 0.045));
    const sw = Math.min(img.width - sx, Math.round(img.width * 0.18));
    const sh = Math.min(img.height - sy, Math.round(img.height * 0.39));

    const canvas = document.createElement('canvas');
    canvas.width = sw * 2;
    canvas.height = sh * 2;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

    const tex = this.textures.addCanvas(key, canvas);
    tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    return key;
  }

  createElderTexture() {
    if (this.textures.exists('npc_elder_external')) {
      const extTex = this.textures.get('npc_elder_external');
      const img = extTex?.getSourceImage?.();
      if (img && img.width > 0) {
        const sharpKey = 'npc_elder_external_sharp_v5';
        if (this.textures.exists(sharpKey)) {
          return { key: sharpKey, isExternal: true };
        }
        const targetH = 112;
        const targetW = Math.max(
          1,
          Math.round((img.width / img.height) * targetH)
        );
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        ctx.imageSmoothingEnabled = false;
        ctx.drawImage(img, 0, 0, targetW, targetH);

        const sharpTex = this.textures.addCanvas(sharpKey, canvas);
        sharpTex.setFilter(Phaser.Textures.FilterMode.NEAREST);
        return { key: sharpKey, isExternal: true };
      }
    }

    const key = 'npc_elder_elf_16bit_v7';
    if (this.textures.exists(key)) return { key, isExternal: false };

    const canvas = document.createElement('canvas');
    canvas.width = 40;
    canvas.height = 44;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const px = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    px(10, 40, 20, 3, 'rgba(92, 74, 48, 0.35)');
    px(9, 10, 22, 23, '#574c6e');
    px(10, 11, 20, 21, '#e8e4f5');
    px(11, 12, 18, 19, '#cfc8e6');
    px(11, 22, 18, 18, '#2b1e38');
    px(12, 23, 16, 16, '#432d59');
    px(14, 23, 12, 16, '#261b33');
    px(18, 24, 4, 15, '#f5effa');
    px(19, 25, 2, 2, '#ffd97d');
    px(19, 27, 2, 2, '#9e82ff');
    px(19, 30, 2, 2, '#ffd97d');
    px(19, 32, 2, 2, '#9e82ff');
    px(9, 21, 22, 6, '#2b1e38');
    px(10, 22, 20, 4, '#593d75');
    px(10, 25, 20, 1, '#ffd97d');
    px(13, 18, 2, 10, '#f5f2ff');
    px(25, 18, 2, 10, '#dcd6f0');
    px(10, 16, 1, 4, '#ffd97d');
    px(10, 19, 1, 2, '#9e82ff');
    px(29, 16, 1, 4, '#ffd97d');
    px(29, 19, 1, 2, '#9e82ff');
    px(8, 13, 3, 2, '#f7d8be');
    px(29, 13, 3, 2, '#e3be9e');
    px(13, 9, 14, 12, '#3b2c47');
    px(14, 10, 12, 10, '#fae0ca');
    px(23, 10, 3, 10, '#e3be9e');
    px(11, 5, 18, 7, '#4c4263');
    px(12, 6, 16, 5, '#f7f5ff');
    px(13, 7, 14, 3, '#e3def2');
    px(15, 14, 2, 2, '#d99826');
    px(23, 14, 2, 2, '#d99826');
    px(14, 13, 4, 1, '#c99b42');
    px(14, 16, 4, 1, '#c99b42');
    px(18, 14, 4, 1, '#c99b42');
    px(22, 13, 4, 1, '#c99b42');
    px(22, 16, 4, 1, '#c99b42');
    px(13, 39, 5, 3, '#261b33');
    px(22, 39, 5, 3, '#261b33');
    px(14, 39, 3, 1, '#ffd97d');
    px(23, 39, 3, 1, '#ffd97d');

    const tex = this.textures.addCanvas(key, canvas);
    tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    return { key, isExternal: false };
  }

  getValidTreeCoords() {
    return this.getVillageTreeCoords().filter(
      ([x, y]) => !this.isOnMainPathOrPond(x, y) && !this.isNearAnyHouse(x, y)
    );
  }

  placeFullTrees() {
    const treeKey = this.createCleanTreeTexture();
    const validCoords = this.getValidTreeCoords();

    for (const [x, y] of validCoords) {
      if (treeKey) {
        this.add
          .image(x, y + 16, treeKey)
          .setOrigin(0.5, 0.88)
          .setScale(0.5)
          .setDepth(7);
      } else {
        const g = this.add.graphics().setDepth(7);
        g.fillStyle(0x986d50);
        g.fillRect(x - 6, y + 10, 12, 24);
        g.fillStyle(0x438d63);
        g.fillCircle(x, y, 20);
        g.fillStyle(0x6eb77a);
        g.fillCircle(x - 8, y - 7, 11);
        g.fillStyle(0x9ad38b);
        g.fillCircle(x + 7, y - 9, 8);
      }
    }
  }

  drawPixel16Paths(g) {
    g.fillStyle(0xebd8ab, 1);
    g.fillRect(0, 490, 2200, 120);
    g.fillRect(710, 0, 150, 1600);
    g.fillRect(1450, 0, 110, 1600);
    g.fillRect(0, 1120, 2200, 95);

    for (let x = 0; x < 2200; x += 8) {
      const stepA = ((x / 8) % 3) * 4;
      const stepB = ((x / 8 + 1) % 3) * 4;
      g.fillStyle(0xd9c191, 0.9);
      g.fillRect(x, 486 - stepA, 8, 4 + stepA);
      g.fillRect(x, 610, 8, 4 + stepB);

      const stepC = ((x / 8) % 2) * 4;
      g.fillRect(x, 1116 - stepC, 8, 4 + stepC);
      g.fillRect(x, 1215, 8, 4 + ((x / 8) % 3) * 3);
    }

    for (let y = 0; y < 1600; y += 8) {
      const stepV1 = ((y / 8) % 3) * 4;
      g.fillStyle(0xd9c191, 0.85);
      g.fillRect(706 - stepV1, y, 4 + stepV1, 8);
      g.fillRect(860, y, 4 + ((y / 8 + 1) % 3) * 4, 8);
    }

    for (let i = 0; i < 65; i++) {
      const px = ((i * 173) % 2120) + 40;
      const py = i % 2 === 0 ? 520 + ((i * 19) % 60) : 1140 + ((i * 13) % 50);
      g.fillStyle(0xdec593, 0.55);
      g.fillRect(px, py, 16, 4);
      g.fillStyle(0xf5e8c8, 0.55);
      g.fillRect(px + 4, py - 2, 10, 2);
    }

    g.fillStyle(0xd4b882, 0.8);
    for (let x = 8; x < 2200; x += 32) {
      g.fillRect(x, 548, 12, 3);
    }
  }

  drawCuteFlowersAndGrass(g) {
    const grassClumps = [
      [180, 195], [350, 265], [510, 185], [930, 195], [1630, 255],
      [215, 395], [595, 415], [965, 425], [1325, 415], [1685, 435],
      [215, 775], [545, 795], [930, 825], [1245, 765], [1645, 825],
      [295, 1025], [645, 1035], [1025, 1025], [1385, 1045], [1725, 1285],
    ];

    for (const [x, y] of grassClumps) {
      if (this.isOnMainPathOrPond(x, y) || this.isNearAnyHouse(x, y, 72, 95, 65)) {
        continue;
      }
      g.fillStyle(0x5da85c, 0.55);
      g.fillRect(x - 7, y + 1, 16, 3);
      g.fillStyle(0x3f7d47, 0.95);
      g.fillRect(x - 7, y - 4, 2, 5);
      g.fillRect(x - 3, y - 6, 2, 7);
      g.fillRect(x + 1, y - 5, 2, 6);
      g.fillRect(x + 5, y - 3, 2, 4);
      g.fillStyle(0x74cb72, 1);
      g.fillRect(x - 6, y - 3, 2, 4);
      g.fillRect(x - 2, y - 5, 2, 6);
      g.fillRect(x + 2, y - 4, 2, 5);
      g.fillRect(x + 6, y - 2, 2, 3);
    }

    const petalColors = [0xffb3de, 0xffe680, 0xb8e0ff, 0xe2c2ff];
    const centerColors = [0xfff8cc, 0xff9ebb, 0xffffff, 0xffe680];

    for (let i = 0; i < 210; i++) {
      const x = ((i * 193) % 2130) + 35;
      const y = ((i * 127) % 1530) + 35;
      if (this.isOnMainPathOrPond(x, y) || this.isNearAnyHouse(x, y, 70, 95, 65)) {
        continue;
      }

      const petal = petalColors[i % petalColors.length];
      const center = centerColors[i % centerColors.length];

      g.fillStyle(0x4b7752, 0.45);
      g.fillRect(x - 4, y - 2, 9, 7);

      g.fillStyle(petal, 0.98);
      g.fillRect(x - 3, y - 1, 2, 2);
      g.fillRect(x + 1, y - 1, 2, 2);
      g.fillRect(x - 1, y - 3, 2, 2);
      g.fillRect(x - 1, y + 1, 2, 2);

      g.fillStyle(center, 1);
      g.fillRect(x - 1, y - 1, 2, 2);
    }
  }

  drawSignpost(g, x, y) {
    g.fillStyle(0x5da85c, 0.55);
    g.fillRect(x - 9, y + 7, 18, 4);
    g.fillStyle(0x3b291e, 1);
    g.fillRect(x - 3, y - 2, 6, 11);
    g.fillStyle(0x8d6243, 1);
    g.fillRect(x - 2, y - 1, 4, 9);
    g.fillStyle(0x3b291e, 1);
    g.fillRect(x - 11, y - 15, 22, 14);
    g.fillStyle(0xc49263, 1);
    g.fillRect(x - 9, y - 13, 18, 10);
    g.fillStyle(0xdfb082, 1);
    g.fillRect(x - 8, y - 12, 14, 3);
    g.fillStyle(0x5c3d28, 1);
    g.fillRect(x - 5, y - 8, 8, 2);
    g.fillRect(x + 1, y - 9, 2, 4);
  }

  drawWoodenFence(g, startX, y, count) {
    const postSpacing = 18;
    const totalWidth = (count - 1) * postSpacing + 6;
    g.fillStyle(0x5da85c, 0.45);
    g.fillRect(startX - 4, y + 6, totalWidth + 4, 4);
    g.fillStyle(0x3b291e, 1);
    g.fillRect(startX, y - 10, totalWidth, 4);
    g.fillRect(startX, y - 3, totalWidth, 4);
    g.fillStyle(0xb88656, 1);
    g.fillRect(startX + 1, y - 9, totalWidth - 2, 2);
    g.fillRect(startX + 1, y - 2, totalWidth - 2, 2);

    for (let i = 0; i < count; i++) {
      const px = startX + i * postSpacing;
      g.fillStyle(0x3b291e, 1);
      g.fillRect(px - 1, y - 15, 8, 21);
      g.fillStyle(0xc89664, 1);
      g.fillRect(px, y - 14, 6, 19);
      g.fillStyle(0xe0b384, 1);
      g.fillRect(px + 1, y - 13, 2, 6);
    }
  }

  drawStreetLamp(g, x, y) {
    g.fillStyle(0xffe885, 0.16);
    g.fillCircle(x, y - 24, 18);
    g.fillStyle(0x5da85c, 0.55);
    g.fillRect(x - 6, y + 6, 12, 4);
    g.fillStyle(0x37313d, 1);
    g.fillRect(x - 5, y + 3, 10, 4);
    g.fillRect(x - 2, y - 18, 4, 22);
    g.fillStyle(0x635b6b, 1);
    g.fillRect(x - 1, y - 17, 2, 20);
    g.fillStyle(0x37313d, 1);
    g.fillRect(x - 7, y - 29, 14, 3);
    g.fillRect(x - 5, y - 26, 10, 9);
    g.fillStyle(0xfff099, 1);
    g.fillRect(x - 4, y - 25, 8, 7);
    g.fillStyle(0xffffff, 0.85);
    g.fillRect(x - 2, y - 24, 3, 3);
  }

  drawFlowerPot(g, x, y, flowerColor) {
    if (this.isOnMainPathOrPond(x, y)) return;
    g.fillStyle(0x5da85c, 0.6);
    g.fillEllipse(x, y + 7, 15, 5);
    g.fillStyle(0x3b6e44, 1);
    g.fillRect(x - 2, y - 5, 4, 4);
    g.fillStyle(0x5ab35c, 1);
    g.fillRect(x - 1, y - 5, 2, 4);
    g.fillStyle(0x523b4a, 0.75);
    g.fillRect(x - 5, y - 11, 10, 5);
    g.fillStyle(flowerColor, 1);
    g.fillRect(x - 4, y - 8, 3, 3);
    g.fillRect(x + 1, y - 8, 3, 3);
    g.fillRect(x - 1.5, y - 10, 3, 3);
    g.fillStyle(0xfff9cc, 1);
    g.fillRect(x - 1, y - 8, 2, 2);
    g.fillStyle(0x5c3728, 1);
    g.fillRect(x - 7, y - 4, 14, 10);
    g.fillStyle(0xc87d55, 1);
    g.fillRect(x - 5, y - 2, 10, 7);
    g.fillStyle(0xdc936b, 1);
    g.fillRect(x - 6, y - 3, 12, 2);
  }

  drawHousePath(g, house) {
    const { x, y, pathDir } = house;
    const stepColor = 0xe3cca0;
    const borderColor = 0xb59868;
    const highlightColor = 0xf6e8ca;

    if (pathDir === 'down') {
      const startY = y + 44;
      const endY = 486;
      for (let py = startY; py <= endY; py += 12) {
        const offsetX = Math.sin(py * 0.08) * 3;
        g.fillStyle(borderColor, 0.85);
        g.fillRoundedRect(x - 10 + offsetX, py - 1, 20, 10, 3);
        g.fillStyle(stepColor, 0.98);
        g.fillRoundedRect(x - 9 + offsetX, py, 18, 8, 3);
        g.fillStyle(highlightColor, 0.85);
        g.fillRect(x - 6 + offsetX, py + 1, 10, 2);
      }
    } else if (pathDir === 'up') {
      const targetRoadY = y > 900 ? 1215 : 612;
      const startY = y - 36;
      const step = targetRoadY < startY ? -12 : 12;
      const count = Math.abs(Math.floor((targetRoadY - startY) / step));
      for (let i = 0; i <= count; i++) {
        const py = startY + i * step;
        const offsetX = Math.cos(py * 0.08) * 3;
        g.fillStyle(borderColor, 0.85);
        g.fillRoundedRect(x - 10 + offsetX, py - 1, 20, 10, 3);
        g.fillStyle(stepColor, 0.98);
        g.fillRoundedRect(x - 9 + offsetX, py, 18, 8, 3);
        g.fillStyle(highlightColor, 0.85);
        g.fillRect(x - 6 + offsetX, py + 1, 10, 2);
      }
    }
  }

  drawWorld() {
    const g = this.add.graphics().setDepth(0);

    g.fillStyle(0x88d482, 1);
    g.fillRect(0, 0, 2200, 1600);

    for (let y = 0; y < 1600; y += 32) {
      for (let x = 0; x < 2200; x += 32) {
        const hash = (x * 7 + y * 13) % 17;
        if (hash < 3) {
          g.fillStyle(0x7ac775, 0.75);
          g.fillRect(x + 6, y + 6, 8, 6);
        } else if (hash < 6) {
          g.fillStyle(0xa4e699, 0.65);
          g.fillRect(x + 18, y + 14, 6, 4);
        }
      }
    }

    this.drawPixel16Paths(g);
    this.drawCuteFlowersAndGrass(g);

    g.fillStyle(0x4a8ea3, 0.9);
    g.fillRoundedRect(1106, 116, 308, 198, 46);
    g.fillStyle(0x77c8d7);
    g.fillRoundedRect(1110, 120, 300, 190, 45);
    g.lineStyle(5, 0xc3f4f0);
    g.strokeRoundedRect(1110, 120, 300, 190, 45);
    g.fillStyle(0xe8ffff, 0.7);
    g.fillRect(1145, 152, 28, 4);
    g.fillRect(1285, 236, 36, 4);

    this.placeFullTrees();

    for (const fence of this.getWoodenFences()) {
      this.drawWoodenFence(g, fence.x, fence.y, fence.count);
    }
    for (const sign of this.getSignposts()) {
      this.drawSignpost(g, sign.x, sign.y);
    }
    for (const lamp of this.getStreetLamps()) {
      this.drawStreetLamp(g, lamp.x, lamp.y);
    }
    for (const house of this.getVillageHouses()) {
      this.drawHouse(g, house.x, house.y, house);
    }

    const extraPots = [
      [580, 472, 0xffb3de], [990, 472, 0xffe680], [1180, 472, 0xb8e0ff],
      [580, 628, 0xe2c2ff], [1180, 628, 0xffb3de], [580, 1100, 0xffe680],
      [990, 1100, 0xb8e0ff],
    ];
    for (const [px, py, col] of extraPots) {
      this.drawFlowerPot(g, px, py, col);
    }

    const aura = this.add.circle(790, 502, 24, 0xc29eff, 0.22).setDepth(7);
    const ring = this.add
      .circle(790, 502, 28, 0xffdf85, 0)
      .setStrokeStyle(1.5, 0xffdf85, 0.65)
      .setDepth(7);

    this.tweens.add({
      targets: aura,
      scale: { from: 0.92, to: 1.15 },
      alpha: { from: 0.16, to: 0.34 },
      duration: 1800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.tweens.add({
      targets: ring,
      scale: { from: 0.96, to: 1.12 },
      alpha: { from: 0.35, to: 0.8 },
      duration: 2100,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    const elderInfo = this.createElderTexture();
    this.elder = this.add
      .image(790, 515, elderInfo.key)
      .setOrigin(0.5, 0.62)
      .setDepth(8);

    if (elderInfo.isExternal) {
      this.elder.setScale(0.45);
    }

    this.tweens.add({
      targets: this.elder,
      y: 512,
      duration: 1700,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    const elderLabel = this.add
      .text(790, 472, '✦ ลูมิแอร์ · ผู้นำหมู่บ้าน ✦', {
        fontFamily: 'Prompt',
        fontSize: '12px',
        color: '#fff6d6',
        stroke: '#563c7a',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(9);
    elderLabel.setResolution?.(Math.max(window.devicePixelRatio || 1, 2));

    this.slime = this.add
      .ellipse(1120, 550, 32, 25, 0x86d68c)
      .setStrokeStyle(2, 0xffffff)
      .setDepth(8);
    this.add.circle(1112, 547, 3, 0x3f6650).setDepth(9);
    this.add.circle(1126, 547, 3, 0x3f6650).setDepth(9);
    this.physics.add.existing(this.slime, true);
    const slimeLabel = this.add
      .text(1120, 520, 'Slime', {
        fontFamily: 'Prompt',
        fontSize: '10px',
        color: '#fff',
        stroke: '#466f53',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(9);
    slimeLabel.setResolution?.(Math.max(window.devicePixelRatio || 1, 2));

    this.obstacles = this.physics.add.staticGroup();
    const obstacleBoxes = [
      ...this.getValidTreeCoords().map(([x, y]) => [x, y + 6, 44, 36]),
      ...this.getVillageHouses().map((h) => [h.x, h.y + 4, 104, 64]),
      ...this.getWoodenFences().map((f) => {
        const w = (f.count - 1) * 18 + 8;
        return [f.x + w / 2 - 1, f.y - 4, w, 12];
      }),
      ...this.getStreetLamps().map((l) => [l.x, l.y + 2, 10, 10]),
      [1260, 210, 300, 190],
    ];
    for (const [x, y, w, h] of obstacleBoxes) {
      const r = this.add.rectangle(x, y, w, h, 0x000000, 0);
      this.physics.add.existing(r, true);
      this.obstacles.add(r);
    }
  }

  drawHouse(g, x, y, config) {
    const { roofColor, roofDark, roofLight, baseColor, pathDir } = config;

    if (pathDir) {
      this.drawHousePath(g, { x, y, pathDir });
    }

    g.fillStyle(0x549b53, 0.6);
    g.fillRoundedRect(x - 56, y + 36, 112, 14, 5);

    g.fillStyle(0x3a2e28, 1);
    g.fillRect(x + 28, y - 76, 16, 32);
    g.fillStyle(0x6e5246, 1);
    g.fillRect(x + 30, y - 74, 12, 28);
    g.fillStyle(0x8a6c5f, 1);
    g.fillRect(x + 32, y - 72, 8, 6);
    g.fillStyle(0x3a2e28, 1);
    g.fillRect(x + 26, y - 78, 20, 5);
    g.fillStyle(0x564238, 1);
    g.fillRect(x + 28, y - 77, 16, 2);
    g.fillStyle(0xffffff, 0.25);
    g.fillCircle(x + 36, y - 86, 4);
    g.fillCircle(x + 40, y - 94, 6);
    g.fillStyle(0xffffff, 0.15);
    g.fillCircle(x + 44, y - 102, 8);

    g.fillStyle(0x3b2b36, 1);
    g.fillRect(x - 51, y - 38, 102, 80);

    g.fillStyle(baseColor);
    g.fillRect(x - 49, y - 36, 98, 76);

    g.fillStyle(0x6e4e3a);
    g.fillRect(x - 49, y - 36, 6, 76);
    g.fillRect(x + 43, y - 36, 6, 76);
    g.fillRect(x - 49, y - 4, 98, 5);
    g.fillRect(x - 22, y - 36, 4, 76);
    g.fillRect(x + 18, y - 36, 4, 76);

    g.fillStyle(0x52433d);
    g.fillRect(x - 49, y + 25, 98, 15);
    g.fillStyle(0x857169);
    for (let bx = x - 47; bx < x + 45; bx += 12) {
      g.fillRect(bx, y + 27, 9, 11);
      g.fillStyle(0xa69289, 1);
      g.fillRect(bx + 1, y + 28, 4, 3);
      g.fillStyle(0x52433d);
    }

    g.lineStyle(3, 0x3b2b36, 1);
    g.fillStyle(roofColor);
    g.fillTriangle(x - 62, y - 36, x, y - 92, x + 62, y - 36);
    g.strokeTriangle(x - 62, y - 36, x, y - 92, x + 62, y - 36);

    g.fillStyle(roofDark);
    for (let ty = y - 44; ty > y - 84; ty -= 8) {
      const ratio = (y - 36 - ty) / 56;
      const w = Math.round(60 * (1 - ratio));
      g.fillRect(x - w, ty, w * 2, 3);
    }
    g.fillStyle(roofLight);
    for (let ty = y - 40; ty > y - 86; ty -= 8) {
      const ratio = (y - 36 - ty) / 56;
      const w = Math.round(56 * (1 - ratio));
      g.fillRect(x - w + 2, ty - 2, 6, 2);
      g.fillRect(x + w - 8, ty - 2, 6, 2);
    }

    g.fillStyle(0x543a28);
    g.fillRect(x - 3, y - 82, 6, 46);
    g.fillStyle(0x3b2b36, 0.35);
    g.fillRect(x - 49, y - 36, 98, 8);

    g.fillStyle(0x33202d);
    g.fillRect(x - 15, y + 1, 30, 39);
    g.fillStyle(0x785342);
    g.fillRect(x - 12, y + 4, 24, 36);
    g.fillStyle(0x9a6f59);
    g.fillRect(x - 10, y + 6, 8, 33);
    g.fillStyle(0x33202d);
    g.fillRect(x - 12, y + 15, 24, 2);
    g.fillRect(x - 12, y + 26, 24, 2);
    g.fillStyle(0xffd700);
    g.fillRect(x + 6, y + 20, 3, 3);

    g.fillStyle(0x3a2e28);
    g.fillRect(x - 20, y + 6, 2, 5);
    g.fillStyle(0xffe680);
    g.fillRect(x - 22, y + 10, 4, 6);
    g.fillStyle(0xdf9320);
    g.fillRect(x - 21, y + 12, 2, 3);

    const windows = [x - 39, x + 19];
    for (const wx of windows) {
      g.fillStyle(0x33202d);
      g.fillRect(wx - 1, y - 22, 22, 22);
      g.fillStyle(0x8c6d56);
      g.fillRect(wx, y - 21, 20, 20);
      g.fillStyle(0x406a78);
      g.fillRect(wx + 2, y - 19, 16, 16);
      g.fillStyle(0x73b2c4);
      g.fillRect(wx + 2, y - 19, 6, 16);
      g.fillStyle(0xffffff, 0.75);
      g.fillRect(wx + 3, y - 17, 4, 4);
      g.fillRect(wx + 11, y - 10, 4, 4);
      g.fillStyle(0x33202d);
      g.fillRect(wx + 9, y - 19, 2, 16);
      g.fillRect(wx + 2, y - 11, 16, 2);
    }

    g.fillStyle(0x403632);
    g.fillRect(x - 17, y + 38, 34, 7);
    g.fillStyle(0x7d6c65);
    g.fillRect(x - 16, y + 39, 32, 5);
    g.fillStyle(0x9e8c85);
    g.fillRect(x - 14, y + 39, 28, 2);

    this.drawFlowerPot(g, x - 58, y + 26, 0xffb3de);
    this.drawFlowerPot(g, x + 58, y + 26, 0xffe680);
  }

  update(time, delta) {
    try {
      this.syncTouchControlsVisibility?.();
      const dialogueHidden =
        !this.ui?.dialogue || this.ui.dialogue.classList.contains('hidden');
      if (
        dialogueHidden &&
        !this.battle?.active &&
        this.player?.update &&
        this.keys
      ) {
        this.player.update(this.keys);
        if (this.player?.sprite && this.slime) {
          this.physics.overlap(this.player.sprite, this.slime, () => {
            if (time - this.interactCooldown > 1300) {
              this.interactCooldown = time;
              this.battle?.start?.();
            }
          });
        }
        if (this.player?.sprite) {
          const d = Phaser.Math.Distance.Between(
            this.player.sprite.x,
            this.player.sprite.y,
            790,
            515
          );
          this.nearby = d < 65 ? 'elder' : null;
        }
        if (
          this.keys.e &&
          Phaser.Input.Keyboard.JustDown(this.keys.e) &&
          this.nearby === 'elder'
        ) {
          this.talkElder();
        }
        if (
          this.keys.space &&
          Phaser.Input.Keyboard.JustDown(this.keys.space) &&
          !this.nearby
        ) {
          this.ui?.toast?.('สำรวจต่อไปเพื่อค้นหามอนสเตอร์');
        }
      }
    } catch (_) {}
  }

  talkElder() {
    if (!this.quests.talkedToElder) {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        LUMIERE_OPENING_SCENES.map((s) => s.text),
        () => {
          this.quests.talkedToElder = true;
          this.subTxt?.setText('รับฟังเรื่องเล่าจากลูมิแอร์แล้ว');
          this.updateQuest();
          this.addExp(20);
          this.ui.toast('รับฟังเรื่องเล่าจากลูมิแอร์เรียบร้อยแล้ว');
          this.saveGame();
        },
        LUMIERE_OPENING_SCENES.map((s) => s.portraitUrl),
        LUMIERE_OPENING_SCENES.map((s) => s.audioUrl)
      );
    } else if (this.quests.slimesDefeated < 1) {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        LUMIERE_WARN_LINES.map((s) => s.text),
        undefined,
        null,
        LUMIERE_WARN_LINES.map((s) => s.audioUrl)
      );
    } else {
      this.ui.say(
        LUMIERE_SPEAKER_NAME,
        LUMIERE_CLEAR_SCENES.map((s) => s.text),
        () => {
          this.stats.potions += 2;
          this.stats.gold += 30;
          this.addExp(60);
          this.updateQuest();
          this.saveGame();
          this.ui.toast('ได้รับโพชั่น 2 ชิ้น และ 30 Gold');
        },
        null,
        LUMIERE_CLEAR_SCENES.map((s) => s.audioUrl)
      );
    }
  }

  addExp(n) {
    this.stats.exp += n;
    while (this.stats.exp >= this.stats.nextExp) {
      this.stats.exp -= this.stats.nextExp;
      this.stats.level++;
      this.stats.nextExp = Math.round(this.stats.nextExp * 1.45);
      this.stats.maxHp += 15;
      this.stats.maxMp += 5;
      this.stats.hp = this.stats.maxHp;
      this.stats.mp = this.stats.maxMp;
      this.ui.toast('เลเวลเพิ่มขึ้น! Level ' + this.stats.level);
    }
    this.refreshHUD();
    this.saveGame();
  }

  refreshHUD() {
    const s = this.stats;
    const levelEl = document.getElementById('level-label');
    const hpLabelEl = document.getElementById('hp-label');
    const mpLabelEl = document.getElementById('mp-label');
    const hpBarEl = document.getElementById('hp-bar');
    const mpBarEl = document.getElementById('mp-bar');

    if (levelEl) levelEl.textContent = 'Lv. ' + s.level;
    if (hpLabelEl) hpLabelEl.textContent = `HP ${s.hp}/${s.maxHp}`;
    if (mpLabelEl) mpLabelEl.textContent = `MP ${s.mp}/${s.maxMp}`;
    if (hpBarEl) hpBarEl.style.width = (s.hp / s.maxHp) * 100 + '%';
    if (mpBarEl) mpBarEl.style.width = (s.mp / s.maxMp) * 100 + '%';
  }

  updateQuest() {
    const questLabelEl = document.getElementById('quest-label');
    const questProgressEl = document.getElementById('quest-progress');
    if (questLabelEl) {
      questLabelEl.textContent = this.quests.talkedToElder
        ? this.quests.text || 'สำรวจหมู่บ้านรูบิซ่า'
        : 'คุยกับ "ลูมิแอร์" ผู้นำหมู่บ้าน';
    }
    if (questProgressEl) {
      questProgressEl.textContent = this.quests.talkedToElder
        ? this.quests.progress || 'พร้อมรับภารกิจถัดไป'
        : '0/1';
    }
  }

  saveGame() {
    this.saveSystem.save({
      character: this.selectedCharacter,
      playerGender: this.selectedCharacter?.gender || 'male',
      stats: this.stats,
      quests: {
        talkedToElder: this.quests?.talkedToElder || false,
        slimesDefeated: this.quests?.slimesDefeated || 0,
      },
      x: this.player?.sprite?.x ?? 480,
      y: this.player?.sprite?.y ?? 330,
      introSeen: this.introSeen,
    });
  }
}