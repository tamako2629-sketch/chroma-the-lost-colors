import { SaveSystem } from '../systems/save.js';

function normalizeDriveImageUrl(url) {
  if (!url) return '';
  const clean = url.trim();
  const match =
    clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://lh3.googleusercontent.com/d/${match[1]}=s0`;
  }
  return clean;
}

const CHAR_SELECT_BG_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1McGg19fLXFg8qSiyBmo1_FRRq25S7-hg/view?usp=drive_link'
);

const CHAR_FRAME_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1kui437PvBubmuceq8XtqHahJp-q00FuW/view?usp=drive_link'
);

const CHAR_MALE_IMAGE_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1UibbM53XBD_lA84Fjtn7Ocldx8FUV4LC/view?usp=drive_link'
);

const CHAR_FEMALE_IMAGE_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1mN2zJEqN_fOew_aCIgw1bafBqj5KCzwe/view?usp=sharing'
);

const GENERATED_TEXTURE_KEYS = [
  'char_select_bg_crisp',
  'frame_ui_male_split',
  'frame_ui_female_split',
  'char_oval_crisp_lumina',
  'char_oval_crisp_solis',
];

export class CharacterSelectScene extends Phaser.Scene {
  constructor() {
    super('CharacterSelect');
    this.saveSystem = new SaveSystem();
    this.sparkleTimer = null;
    this.cardRefs = [];
  }

  init() {
    this.characters = [
      {
        id: 'lumina',
        gender: 'male',
        genderLabel: 'เพศชาย (♂)',
        genderSymbol: '♂',
        pronoun: 'ผม',
        titleAddress: 'เจ้าหนุ่มผู้กล้า',
        name: 'ลูมินา',
        hp: 100,
        mp: 30,
        capeColors: ['#60a5fa', '#38bdf8', '#c084fc'],
        accentHex: 0x38bdf8,
        glowHex: 0x60a5fa,
        sparkleHex: 0xbae6fd,
        imageUrl: CHAR_MALE_IMAGE_URL,
        desc: 'สายผู้กล้าหนุ่ม • โทนแสงฟ้า',
        storyNote:
          'ผู้เฒ่าจะเรียก "เจ้าหนุ่มผู้กล้า" และเนื้อเรื่องจะเน้นเส้นทางผู้พิทักษ์แห่งแสงฟ้า',
      },
      {
        id: 'solis',
        gender: 'female',
        genderLabel: 'เพศหญิง (♀)',
        genderSymbol: '♀',
        pronoun: 'หนู',
        titleAddress: 'แม่หนูผู้กล้า',
        name: 'โซลิส',
        hp: 90,
        mp: 40,
        capeColors: ['#f472b6', '#e879f9', '#fde047'],
        accentHex: 0xe879f9,
        glowHex: 0xf472b6,
        sparkleHex: 0xfde047,
        imageUrl: CHAR_FEMALE_IMAGE_URL,
        desc: 'สายผู้กล้าหญิง • โทนมนตราชมพู-ม่วง',
        storyNote:
          'ผู้เฒ่าจะเรียก "แม่หนูผู้กล้า" และเนื้อเรื่องจะเน้นเส้นทางผู้ฟื้นฟูสีสันแห่งมนตรา',
      },
    ];
    this.selectedId = this.characters[0].id;
    this.cardRefs = [];
  }

  preload() {
    this.load.setCORS('anonymous');

    if (CHAR_SELECT_BG_URL && !this.textures.exists('char_select_bg_ext')) {
      this.load.image('char_select_bg_ext', CHAR_SELECT_BG_URL);
    }
    if (CHAR_FRAME_URL && !this.textures.exists('char_frame_single_ext')) {
      this.load.image('char_frame_single_ext', CHAR_FRAME_URL);
    }
    this.characters.forEach((c) => {
      const key = `char_portrait_${c.id}`;
      if (c.imageUrl && !this.textures.exists(key)) {
        this.load.image(key, c.imageUrl);
      }
    });
  }

  setHudVisibility(visible) {
    const hudEl = document.querySelector('.hud');
    if (hudEl) {
      hudEl.style.display = visible ? '' : 'none';
    }

    const exitBtn = document.getElementById('fullscreen-exit');
    if (exitBtn) {
      if (!visible) {
        exitBtn.style.left = 'auto';
        exitBtn.style.right = '18px';
        exitBtn.style.top = '14px';
        exitBtn.style.transform = 'none';
        exitBtn.style.zIndex = '999';
      } else {
        exitBtn.style.left = '';
        exitBtn.style.right = '';
        exitBtn.style.top = '';
        exitBtn.style.transform = '';
        exitBtn.style.zIndex = '';
      }
    }
  }

  createCrispText(x, y, text, style = {}) {
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
    const txt = this.add.text(x, y, text, {
      fontFamily: "'Prompt', sans-serif",
      ...style,
    });
    txt.setResolution(dpr);
    txt.updateText();
    if (txt.texture) {
      txt.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
    }
    return txt;
  }

  drawSmoothToCanvas(source, targetW, targetH, srcRect = null) {
    const w = Math.max(1, Math.round(targetW));
    const h = Math.max(1, Math.round(targetH));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    if (srcRect) {
      ctx.drawImage(source, srcRect.x, srcRect.y, srcRect.w, srcRect.h, 0, 0, w, h);
    } else {
      ctx.drawImage(source, 0, 0, w, h);
    }
    return canvas;
  }

  createCrispOvalPortrait(srcKey, outKey, ovalW, ovalH, supersample = 1.25) {
    if (!this.textures.exists(srcKey)) return false;
    const srcImg = this.textures.get(srcKey).getSourceImage();
    if (!srcImg || !srcImg.width || !srcImg.height) return false;

    if (this.textures.exists(outKey)) {
      this.textures.remove(outKey);
    }

    const cw = Math.round(ovalW * supersample);
    const ch = Math.round(ovalH * supersample);
    const scale = Math.max(cw / srcImg.width, ch / srcImg.height);
    const drawW = Math.round(srcImg.width * scale);
    const drawH = Math.round(srcImg.height * scale);

    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cw / 2, ch / 2, cw / 2 - 1, ch / 2 - 1, 0, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    const offsetX = Math.round((cw - drawW) / 2);
    const offsetY = Math.round((ch - drawH) * 0.18);
    ctx.drawImage(srcImg, offsetX, offsetY, drawW, drawH);
    ctx.restore();

    const tex = this.textures.addCanvas(outKey, canvas);
    if (tex) {
      tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
    }
    return true;
  }

  prepareSplitCrystalFrames(targetBoxW, targetBoxH, supersample = 1.25) {
    if (!this.textures.exists('char_frame_single_ext')) return false;
    const srcImg = this.textures.get('char_frame_single_ext').getSourceImage();
    if (!srcImg || !srcImg.width || !srcImg.height) return false;

    const isDualSheet = srcImg.width > srcImg.height * 1.35;
    const halfW = isDualSheet ? Math.floor(srcImg.width / 2) : srcImg.width;
    const fullH = srcImg.height;

    const buildHalf = (outKey, startX, width) => {
      if (this.textures.exists(outKey)) {
        this.textures.remove(outKey);
      }

      const fitScale = Math.min(
        (targetBoxW * supersample) / width,
        (targetBoxH * supersample) / fullH
      );
      const outW = Math.max(1, Math.round(width * fitScale));
      const outH = Math.max(1, Math.round(fullH * fitScale));

      const crispCanvas = this.drawSmoothToCanvas(srcImg, outW, outH, {
        x: startX,
        y: 0,
        w: width,
        h: fullH,
      });

      const tex = this.textures.addCanvas(outKey, crispCanvas);
      if (tex) {
        tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
      }
    };

    buildHalf('frame_ui_male_split', 0, halfW);
    buildHalf(
      'frame_ui_female_split',
      isDualSheet ? halfW : 0,
      isDualSheet ? srcImg.width - halfW : halfW
    );
    return true;
  }

  prepareCrispBackground(width, height, supersample = 1.25) {
    if (!this.textures.exists('char_select_bg_ext')) return false;
    const srcImg = this.textures.get('char_select_bg_ext').getSourceImage();
    if (!srcImg || !srcImg.width || !srcImg.height) return false;

    const outKey = 'char_select_bg_crisp';
    if (this.textures.exists(outKey)) {
      this.textures.remove(outKey);
    }

    const targetW = Math.round(width * supersample);
    const targetH = Math.round(height * supersample);
    const scale = Math.max(targetW / srcImg.width, targetH / srcImg.height);
    const drawW = Math.round(srcImg.width * scale);
    const drawH = Math.round(srcImg.height * scale);

    const bgCanvas = this.drawSmoothToCanvas(srcImg, drawW, drawH);
    const tex = this.textures.addCanvas(outKey, bgCanvas);
    if (tex) {
      tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
    }
    return true;
  }

  createCrystalButton(x, y, btnW, btnH, labelText) {
    const g = this.add.graphics({ x, y }).setDepth(12);
    const hw = btnW / 2;
    const hh = btnH / 2;
    const tip = 24;

    const drawBtn = (hovered) => {
      g.clear();

      g.fillStyle(hovered ? 0xdbeafe : 0xc7d2fe, 0.92);
      g.lineStyle(1.5, 0xfff3c4, 0.9);

      g.beginPath();
      g.moveTo(-hw + 6, -4);
      g.lineTo(-hw - 26, -15);
      g.lineTo(-hw - 16, 0);
      g.lineTo(-hw - 22, 11);
      g.lineTo(-hw + 8, 8);
      g.closePath();
      g.fillPath();
      g.strokePath();

      g.beginPath();
      g.moveTo(hw - 6, -4);
      g.lineTo(hw + 26, -15);
      g.lineTo(hw + 16, 0);
      g.lineTo(hw + 22, 11);
      g.lineTo(hw - 8, 8);
      g.closePath();
      g.fillPath();
      g.strokePath();

      g.fillGradientStyle(
        hovered ? 0x6d5dfc : 0x4f46b5,
        hovered ? 0xc084fc : 0x9353d3,
        hovered ? 0x3b358c : 0x2c2366,
        hovered ? 0x7e3af2 : 0x5b2b8a,
        0.96
      );
      g.lineStyle(2.5, hovered ? 0xfff6cc : 0xfde68a, 1);

      g.beginPath();
      g.moveTo(-hw + tip, -hh);
      g.lineTo(hw - tip, -hh);
      g.lineTo(hw, 0);
      g.lineTo(hw - tip, hh);
      g.lineTo(-hw + tip, hh);
      g.lineTo(-hw, 0);
      g.closePath();
      g.fillPath();
      g.strokePath();

      g.lineStyle(1, 0xffffff, 0.45);
      g.beginPath();
      g.moveTo(-hw + tip + 3, -hh + 4);
      g.lineTo(hw - tip - 3, -hh + 4);
      g.lineTo(hw - 6, 0);
      g.lineTo(hw - tip - 3, hh - 4);
      g.lineTo(-hw + tip + 3, hh - 4);
      g.lineTo(-hw + 6, 0);
      g.closePath();
      g.strokePath();
    };

    drawBtn(false);

    const label = this.createCrispText(x, y, labelText, {
      fontSize: '18px',
      fontStyle: '600',
      color: '#fffdf7',
      stroke: '#1e1138',
      strokeThickness: 4,
    })
      .setOrigin(0.5)
      .setDepth(13);

    const zone = this.add
      .zone(x, y, btnW + 44, btnH + 12)
      .setInteractive({ useHandCursor: true })
      .setDepth(14);

    zone.on('pointerover', () => {
      drawBtn(true);
      this.tweens.killTweensOf([g, label]);
      this.tweens.add({
        targets: [g, label],
        scaleX: 1.04,
        scaleY: 1.04,
        duration: 120,
        ease: 'Power2',
      });
      this.spawnSparkles(x, y, btnW * 0.4, 14, 0xfff3b0, 3);
    });

    zone.on('pointerout', () => {
      drawBtn(false);
      this.tweens.killTweensOf([g, label]);
      this.tweens.add({
        targets: [g, label],
        scaleX: 1,
        scaleY: 1,
        duration: 120,
      });
    });

    return { graphics: g, label, zone };
  }

  create() {
    this.events.once('shutdown', this.cleanup, this);
    this.events.once('destroy', this.cleanup, this);
    this.setHudVisibility(false);

    const { width, height } = this.scale;
    const supersample = 1.25;
    const displayScale = 1 / supersample;
    const frameTargetW = 330;
    const frameTargetH = 355;
    const ovalW = 166;
    const ovalH = 232;

    const hasCrispBg = this.prepareCrispBackground(width, height, supersample);
    const hasCrystalFrames = this.prepareSplitCrystalFrames(
      frameTargetW,
      frameTargetH,
      supersample
    );

    if (hasCrispBg && this.textures.exists('char_select_bg_crisp')) {
      const bgImg = this.add.image(width / 2, height / 2, 'char_select_bg_crisp');
      bgImg.setScale(displayScale);
      this.add.rectangle(width / 2, height / 2, width, height, 0x100922, 0.16);
    } else {
      this.add.rectangle(width / 2, height / 2, width, height, 0x1c1230, 1);
    }

    this.createCrispText(
      width / 2,
      height * 0.06,
      'เลือกเพศและตัวละครเริ่มต้น',
      {
        fontSize: '30px',
        fontStyle: '700',
        color: '#fffaf0',
        stroke: '#160b2e',
        strokeThickness: 6,
      }
    ).setOrigin(0.5);

    this.add
      .rectangle(
        width / 2,
        height * 0.122,
        Math.min(width * 0.84, 860),
        34,
        0x140b29,
        0.82
      )
      .setStrokeStyle(1.5, 0xfde68a, 0.65);

    this.storyHintText = this.createCrispText(width / 2, height * 0.122, '', {
      fontSize: '14.5px',
      fontStyle: '500',
      color: '#fef08a',
      stroke: '#140b29',
      strokeThickness: 3,
    }).setOrigin(0.5);

    this.cardRefs = [];
    const frameCenterY = height * 0.455;
    const spreadX = Math.min(290, width * 0.228);
    const ovalOffsetY = -2;

    this.characters.forEach((char, idx) => {
      const cx = width / 2 + (idx === 0 ? -spreadX : spreadX);
      const cy = frameCenterY;
      const ovalY = cy + ovalOffsetY;

      const auraGlow = this.add
        .ellipse(cx, cy, ovalW + 76, ovalH + 76, char.glowHex, 0.16)
        .setDepth(1);

      const innerBack = this.add
        .ellipse(cx, ovalY, ovalW, ovalH, 0x150d2b, 0.92)
        .setDepth(2);

      let portraitVisual;
      const srcPortraitKey = `char_portrait_${char.id}`;
      const crispOvalKey = `char_oval_crisp_${char.id}`;
      const hasOval = this.createCrispOvalPortrait(
        srcPortraitKey,
        crispOvalKey,
        ovalW - 4,
        ovalH - 4,
        supersample
      );

      if (hasOval && this.textures.exists(crispOvalKey)) {
        portraitVisual = this.add.image(cx, ovalY, crispOvalKey).setDepth(3);
        portraitVisual.setScale(displayScale);
      } else {
        portraitVisual = this.createCrispText(
          cx,
          ovalY,
          `${char.genderSymbol}\n${char.name}`,
          {
            fontSize: '18px',
            fontStyle: '600',
            color: '#fff6e5',
            align: 'center',
          }
        )
          .setOrigin(0.5)
          .setDepth(3);
      }

      const frameKey =
        char.gender === 'male'
          ? 'frame_ui_male_split'
          : 'frame_ui_female_split';
      let frameVisual;
      if (hasCrystalFrames && this.textures.exists(frameKey)) {
        frameVisual = this.add.image(cx, cy, frameKey).setDepth(4);
        frameVisual.setScale(displayScale);
      } else {
        frameVisual = this.add
          .ellipse(cx, ovalY, ovalW + 12, ovalH + 12)
          .setStrokeStyle(4, char.accentHex, 1)
          .setDepth(4);
      }

      const badgeY = ovalY + ovalH / 2 - 12;
      const badgeDiamond = this.add
        .rectangle(cx, badgeY, 34, 34, 0x1a1036, 0.96)
        .setAngle(45)
        .setStrokeStyle(2.5, char.accentHex, 1)
        .setDepth(5);

      const badgeSymbol = this.createCrispText(cx, badgeY, char.genderSymbol, {
        fontSize: '19px',
        fontStyle: '700',
        color: '#ffffff',
        stroke: '#140a29',
        strokeThickness: 3,
      })
        .setOrigin(0.5)
        .setDepth(6);

      const infoY = cy + frameTargetH * 0.48;
      const infoPlate = this.add
        .rectangle(cx, infoY + 18, 286, 66, 0x130a26, 0.88)
        .setStrokeStyle(2, char.accentHex, 0.85)
        .setDepth(5);

      const nameText = this.createCrispText(
        cx,
        infoY + 5,
        `${char.name}  •  ${char.genderLabel}`,
        {
          fontSize: '16.5px',
          fontStyle: '700',
          color: '#ffffff',
          stroke: '#120824',
          strokeThickness: 4,
        }
      )
        .setOrigin(0.5)
        .setDepth(6);

      const statText = this.createCrispText(
        cx,
        infoY + 29,
        `HP ${char.hp}  |  MP ${char.mp}  •  ${char.desc}`,
        {
          fontSize: '12.5px',
          fontStyle: '500',
          color: '#fde68a',
          stroke: '#120824',
          strokeThickness: 3,
        }
      )
        .setOrigin(0.5)
        .setDepth(6);

      const hitZone = this.add
        .zone(cx, cy + 16, frameTargetW * 0.86, frameTargetH * 0.96)
        .setInteractive({ useHandCursor: true })
        .setDepth(10);

      const animTargets = [
        auraGlow,
        innerBack,
        portraitVisual,
        frameVisual,
        badgeDiamond,
        badgeSymbol,
        infoPlate,
        nameText,
        statText,
      ];

      animTargets.forEach((obj) => {
        obj.setData('baseScaleX', obj.scaleX);
        obj.setData('baseScaleY', obj.scaleY);
      });

      hitZone.on('pointerover', () => {
        if (this.selectedId === char.id) return;

        animTargets.forEach((obj) => {
          const baseX = obj.getData('baseScaleX');
          const baseY = obj.getData('baseScaleY');
          this.tweens.killTweensOf(obj);
          this.tweens.add({
            targets: obj,
            scaleX: baseX * 1.03,
            scaleY: baseY * 1.03,
            duration: 140,
            ease: 'Power2',
          });
        });

        this.tweens.killTweensOf(auraGlow);
        this.tweens.add({
          targets: auraGlow,
          fillAlpha: { from: 0.18, to: 0.36 },
          duration: 480,
          yoyo: true,
          repeat: -1,
        });

        this.spawnSparkles(cx, ovalY, 85, 100, char.sparkleHex, 3);
      });

      hitZone.on('pointerout', () => {
        if (this.selectedId === char.id) return;
        this.tweens.killTweensOf(auraGlow);
        this.refreshSelection(false);
      });

      hitZone.on('pointerdown', () => {
        const isNewPick = this.selectedId !== char.id;
        this.selectedId = char.id;
        this.refreshSelection(isNewPick);
      });

      this.cardRefs.push({
        id: char.id,
        char,
        cx,
        cy,
        ovalY,
        auraGlow,
        badgeDiamond,
        infoPlate,
        animTargets,
      });
    });

    this.refreshSelection(false);

    const btnY = height * 0.92;
    const confirmBtn = this.createCrystalButton(
      width / 2,
      btnY,
      290,
      46,
      '✦ ยืนยันและเข้าสู่เนื้อเรื่อง ✦'
    );

    confirmBtn.zone.on('pointerdown', () => {
      const chosen = this.characters.find((c) => c.id === this.selectedId);
      this.spawnSparkles(width / 2, btnY, 120, 20, 0xfff099, 8);

      this.saveSystem.save({
        character: chosen,
        playerGender: chosen.gender,
        stats: {
          level: 1,
          exp: 0,
          nextExp: 100,
          hp: chosen.hp,
          maxHp: chosen.hp,
          mp: chosen.mp,
          maxMp: chosen.mp,
          gold: 0,
          potions: 2,
        },
        x: 480,
        y: 330,
        introSeen: true,
        storyBranch: chosen.gender,
      });

      this.time.delayedCall(200, () => {
        this.setHudVisibility(true);
        this.scene.start('World');
      });
    });
  }

  refreshSelection(playTwinkleBurst) {
    const activeChar = this.characters.find((c) => c.id === this.selectedId);
    if (this.storyHintText && activeChar) {
      this.storyHintText.setText(
        `เลือก: ${activeChar.genderLabel} — ${activeChar.storyNote}`
      );
    }

    if (this.sparkleTimer) {
      this.sparkleTimer.remove(false);
      this.sparkleTimer = null;
    }

    this.cardRefs.forEach((ref) => {
      const active = ref.id === this.selectedId;
      this.tweens.killTweensOf(ref.auraGlow);

      ref.infoPlate.setStrokeStyle(
        active ? 2.5 : 1.5,
        active ? 0xfef08a : ref.char.accentHex,
        active ? 1 : 0.65
      );
      ref.badgeDiamond.setStrokeStyle(
        active ? 3 : 2,
        active ? 0xfef08a : ref.char.accentHex,
        1
      );

      const targetScale = active ? 1.05 : 0.97;
      ref.animTargets.forEach((obj) => {
        const baseX = obj.getData('baseScaleX');
        const baseY = obj.getData('baseScaleY');
        this.tweens.killTweensOf(obj);
        this.tweens.add({
          targets: obj,
          scaleX: baseX * targetScale,
          scaleY: baseY * targetScale,
          duration: 160,
          ease: 'Back.easeOut',
        });
      });

      if (active) {
        ref.auraGlow.setFillStyle(
          ref.char.glowHex,
          playTwinkleBurst ? 0.42 : 0.25
        );
        if (playTwinkleBurst) {
          this.tweens.add({
            targets: ref.auraGlow,
            fillAlpha: 0.25,
            duration: 300,
            ease: 'Quad.easeOut',
          });
          this.spawnSparkles(ref.cx, ref.ovalY, 90, 105, 0xfff099, 6);
        }

        this.sparkleTimer = this.time.addEvent({
          delay: 1100,
          loop: true,
          callback: () => {
            this.spawnSparkles(
              ref.cx,
              ref.ovalY,
              85,
              100,
              ref.char.sparkleHex,
              2
            );
          },
        });
      } else {
        ref.auraGlow.setFillStyle(ref.char.glowHex, 0.08);
      }
    });
  }

  spawnSparkles(centerX, centerY, spreadX, spreadY, color, count) {
    for (let i = 0; i < count; i++) {
      const sx = centerX + Phaser.Math.Between(-spreadX, spreadX);
      const sy = centerY + Phaser.Math.Between(-spreadY, spreadY);
      const star = this.add.star(sx, sy, 4, 2, 7, color, 1).setDepth(20);

      this.tweens.add({
        targets: star,
        scale: { from: 0.25, to: 1.15 },
        alpha: { from: 1, to: 0 },
        angle: Phaser.Math.Between(-60, 60),
        y: sy - Phaser.Math.Between(10, 28),
        duration: Phaser.Math.Between(420, 650),
        ease: 'Power2',
        onComplete: () => {
          if (star && star.active) star.destroy();
        },
      });
    }
  }

  cleanup() {
    if (this.sparkleTimer) {
      this.sparkleTimer.remove(false);
      this.sparkleTimer = null;
    }

    if (this.tweens) {
      this.tweens.killAll();
    }

    if (this.textures) {
      GENERATED_TEXTURE_KEYS.forEach((key) => {
        if (this.textures.exists(key)) {
          this.textures.remove(key);
        }
      });
    }

    this.cardRefs = [];
  }
}