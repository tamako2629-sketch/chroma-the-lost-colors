import { SaveSystem } from '../systems/save.js';

function normalizeDriveImageUrl(url) {
  if (!url) return '';
  const clean = url.trim();
  const match =
    clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    // =s0 บังคับให้ Google Drive ส่งไฟล์ภาพความละเอียดต้นฉบับเต็มไม่ย่อขนาด
    return `https://lh3.googleusercontent.com/d/${match[1]}=s0`;
  }
  return clean;
}

// พื้นหลังหน้าเลือกตัวละคร
const CHAR_SELECT_BG_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1vt9nLzkFMNNpLAaXoFwjbj2V-uJdrdW1/view?usp=sharing'
);

// ภาพกรอบคริสตัลปีกนางฟ้า (ซ้าย = เพศชาย, ขวา = เพศหญิง)
const CHAR_FRAME_SHEET_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1KWYg-29_QRLj-WEck80164Ds_r-o4Wla/view?usp=sharing'
);

// ภาพตัวละครชาย / หญิง
const CHAR_MALE_IMAGE_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1vGLRzBMPNKIPtPhgdL1s-OHmSG1qHyY8/view?usp=sharing'
);
const CHAR_FEMALE_IMAGE_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1NUd1toJ65xCZI8wEM-dE7Z-i0FRLmGdK/view?usp=sharing'
);

export class CharacterSelectScene extends Phaser.Scene {
  constructor() {
    super('CharacterSelect');
    this.saveSystem = new SaveSystem();
    this.sparkleTimer = null;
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
  }

  preload() {
    this.load.setCORS('anonymous');

    if (CHAR_SELECT_BG_URL) {
      this.load.image('char_select_bg_ext', CHAR_SELECT_BG_URL);
    }
    if (CHAR_FRAME_SHEET_URL) {
      this.load.image('char_frame_sheet_ext', CHAR_FRAME_SHEET_URL);
    }
    this.characters.forEach((c) => {
      if (c.imageUrl) {
        this.load.image(`char_portrait_${c.id}`, c.imageUrl);
      }
    });

    this.load.on('loaderror', (file) => {
      console.warn('โหลดรูปภาพหน้าเลือกตัวละครไม่สำเร็จ:', file.key, file.url);
    });
  }

  createCrispText(x, y, text, style = {}) {
    const dpr = Math.max(window.devicePixelRatio || 1, 2);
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

  prepareFrameTextures() {
    if (!this.textures.exists('char_frame_sheet_ext')) return false;
    const srcImg = this.textures.get('char_frame_sheet_ext').getSourceImage();
    if (!srcImg || !srcImg.width || !srcImg.height) return false;

    const halfW = Math.floor(srcImg.width / 2);
    const fullH = srcImg.height;

    const extractHalf = (texKey, startX, width) => {
      if (this.textures.exists(texKey)) {
        this.textures.remove(texKey);
      }
      const rawCanvas = document.createElement('canvas');
      rawCanvas.width = width;
      rawCanvas.height = fullH;
      const rCtx = rawCanvas.getContext('2d');
      rCtx.imageSmoothingEnabled = true;
      rCtx.imageSmoothingQuality = 'high';
      rCtx.drawImage(srcImg, startX, 0, width, fullH, 0, 0, width, fullH);

      const imgData = rCtx.getImageData(0, 0, width, fullH).data;
      let minX = width,
        minY = fullH,
        maxX = 0,
        maxY = 0;
      let found = false;

      for (let y = 0; y < fullH; y += 2) {
        for (let x = 0; x < width; x += 2) {
          const alpha = imgData[(y * width + x) * 4 + 3];
          if (alpha > 8) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
            found = true;
          }
        }
      }

      if (!found) {
        minX = 0;
        minY = 0;
        maxX = width - 1;
        maxY = fullH - 1;
      }

      const cropW = Math.max(1, maxX - minX + 1);
      const cropH = Math.max(1, maxY - minY + 1);
      const trimmedCanvas = document.createElement('canvas');
      trimmedCanvas.width = cropW;
      trimmedCanvas.height = cropH;
      const tCtx = trimmedCanvas.getContext('2d');
      tCtx.imageSmoothingEnabled = true;
      tCtx.imageSmoothingQuality = 'high';
      tCtx.drawImage(rawCanvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);

      const tex = this.textures.addCanvas(texKey, trimmedCanvas);
      if (tex) {
        tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
      }
    };

    extractHalf('frame_ui_male_crisp', 0, halfW);
    extractHalf('frame_ui_female_crisp', halfW, srcImg.width - halfW);
    return true;
  }

  fitImageToBox(img, boxW, boxH, mode = 'cover') {
    const tex = this.textures.get(img.texture.key);
    if (tex) {
      tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
    }
    const src = tex?.getSourceImage?.();
    if (!src || !src.width || !src.height) {
      img.setDisplaySize(boxW, boxH);
      return;
    }
    const scaleX = boxW / src.width;
    const scaleY = boxH / src.height;
    const scale =
      mode === 'contain' ? Math.min(scaleX, scaleY) : Math.max(scaleX, scaleY);
    img.setScale(scale);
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
      this.tweens.add({
        targets: [g, label],
        scaleX: 1.04,
        scaleY: 1.04,
        duration: 120,
        ease: 'Power2',
      });
      this.spawnSparkles(x, y, btnW * 0.45, 18, 0xfff3b0, 6);
    });

    zone.on('pointerout', () => {
      drawBtn(false);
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
    // ซ่อน HUD ด้านซ้ายไม่ให้โผล่มาทับหน้าเลือกตัวละคร
    const hudEl = document.querySelector('.hud');
    if (hudEl) hudEl.style.display = 'none';

    // จัดตำแหน่งปุ่มออกจากเต็มจอ (X) ให้ไปอยู่มุมขวาบน ไม่บังหัวข้อกลางจอ
    const exitBtn = document.getElementById('fullscreen-exit');
    if (exitBtn) {
      exitBtn.style.left = 'auto';
      exitBtn.style.right = '18px';
      exitBtn.style.top = '14px';
      exitBtn.style.transform = 'none';
    }

    const { width, height } = this.scale;
    const hasCrystalFrames = this.prepareFrameTextures();

    if (CHAR_SELECT_BG_URL && this.textures.exists('char_select_bg_ext')) {
      const bgImg = this.add.image(width / 2, height / 2, 'char_select_bg_ext');
      this.fitImageToBox(bgImg, width, height, 'cover');
      this.add.rectangle(width / 2, height / 2, width, height, 0x100922, 0.24);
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
    const spreadX = Math.min(285, width * 0.225);
    const frameTargetW = 365;
    const frameTargetH = 365;

    const ovalW = 158;
    const ovalH = 216;
    const ovalOffsetY = -5;

    this.characters.forEach((char, idx) => {
      const cx = width / 2 + (idx === 0 ? -spreadX : spreadX);
      const cy = frameCenterY;
      const ovalY = cy + ovalOffsetY;

      const auraGlow = this.add
        .ellipse(cx, cy, ovalW + 70, ovalH + 70, char.glowHex, 0.15)
        .setDepth(1);

      const innerBack = this.add
        .ellipse(cx, ovalY, ovalW, ovalH, 0x150d2b, 0.82)
        .setDepth(2);

      const maskGfx = this.make.graphics({ x: 0, y: 0, add: false });
      maskGfx.fillStyle(0xffffff, 1);
      maskGfx.fillEllipse(cx, ovalY, ovalW - 4, ovalH - 4);
      const ovalMask = maskGfx.createGeometryMask();

      let portraitVisual;
      const portraitKey = `char_portrait_${char.id}`;
      if (char.imageUrl && this.textures.exists(portraitKey)) {
        portraitVisual = this.add.image(cx, ovalY + 4, portraitKey).setDepth(3);
        this.fitImageToBox(portraitVisual, ovalW - 4, ovalH - 4, 'cover');
        portraitVisual.setMask(ovalMask);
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
          ? 'frame_ui_male_crisp'
          : 'frame_ui_female_crisp';
      let frameVisual;
      if (hasCrystalFrames && this.textures.exists(frameKey)) {
        frameVisual = this.add.image(cx, cy, frameKey).setDepth(4);
        this.fitImageToBox(frameVisual, frameTargetW, frameTargetH, 'contain');
      } else {
        frameVisual = this.add
          .ellipse(cx, ovalY, ovalW + 12, ovalH + 12)
          .setStrokeStyle(4, char.accentHex, 1)
          .setDepth(4);
      }

      const badgeY = ovalY + ovalH / 2 - 14;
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

      const infoY = cy + frameTargetH * 0.455;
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

      hitZone.on('pointerover', () => {
        if (this.selectedId === char.id) return;

        animTargets.forEach((obj) => {
          const baseX = obj.getData('baseScaleX') ?? obj.scaleX;
          const baseY = obj.getData('baseScaleY') ?? obj.scaleY;
          if (obj.getData('baseScaleX') === undefined) {
            obj.setData('baseScaleX', baseX);
            obj.setData('baseScaleY', baseY);
          }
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
          fillAlpha: { from: 0.18, to: 0.38 },
          duration: 420,
          yoyo: true,
          repeat: -1,
        });

        this.spawnSparkles(cx, ovalY, 90, 110, char.sparkleHex, 6);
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
      this.spawnSparkles(width / 2, btnY, 140, 24, 0xfff099, 18);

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

      this.time.delayedCall(250, () => {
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
        const baseX = obj.getData('baseScaleX') ?? obj.scaleX;
        const baseY = obj.getData('baseScaleY') ?? obj.scaleY;
        if (obj.getData('baseScaleX') === undefined) {
          obj.setData('baseScaleX', baseX);
          obj.setData('baseScaleY', baseY);
        }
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
          playTwinkleBurst ? 0.45 : 0.26
        );
        if (playTwinkleBurst) {
          this.tweens.add({
            targets: ref.auraGlow,
            fillAlpha: 0.26,
            duration: 320,
            ease: 'Quad.easeOut',
          });
          this.spawnSparkles(ref.cx, ref.ovalY, 95, 115, 0xfff099, 14);
        }

        this.sparkleTimer = this.time.addEvent({
          delay: 520,
          loop: true,
          callback: () => {
            this.spawnSparkles(
              ref.cx,
              ref.ovalY,
              90,
              110,
              ref.char.sparkleHex,
              3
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
      const star = this.add.star(sx, sy, 4, 2, 8, color, 1).setDepth(20);

      this.tweens.add({
        targets: star,
        scale: { from: 0.2, to: 1.25 },
        alpha: { from: 1, to: 0 },
        angle: Phaser.Math.Between(-75, 75),
        y: sy - Phaser.Math.Between(12, 34),
        duration: Phaser.Math.Between(420, 720),
        ease: 'Power2',
        onComplete: () => star.destroy(),
      });
    }
  }
}