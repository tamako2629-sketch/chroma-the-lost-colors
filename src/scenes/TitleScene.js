import { SaveSystem } from '../systems/save.js';

function normalizeDriveImageUrl(url) {
  if (!url) return '';
  const clean = url.trim();
  const match =
    clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) ||
    clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match && match[1]) {
    return `https://lh3.googleusercontent.com/d/${match[1]}`;
  }
  return clean;
}

// 1. พื้นหลังหน้าเริ่มเกม
const TITLE_BG_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1WSts-cdR9UxSZBWzzQjB5do7CKlgVGuf/view?usp=sharing'
);

// 2. โลโก้เกม CHROMA: The Lost Colors
const TITLE_LOGO_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/1sXf-F0tM_h05Ftw6IJHzfFSEF6jZvAv8/view?usp=sharing'
);

// 3. ปุ่ม UI 3 ส่วน (เริ่มเกมใหม่ / เล่นต่อ / ออกจากเกม)
const TITLE_MENU_UI_URL = normalizeDriveImageUrl(
  'https://drive.google.com/file/d/12DxQHVd3jeO6SJu7fTpVcjDEpYLRv-6v/view?usp=sharing'
);

export class TitleScene extends Phaser.Scene {
  constructor() {
    super('Title');
    this.saveSystem = new SaveSystem();
    this.exitModalGroup = null;
  }

  preload() {
    this.load.setCORS('anonymous');

    if (TITLE_BG_URL) {
      this.load.image('title_bg_ext', TITLE_BG_URL);
    }
    if (TITLE_LOGO_URL) {
      this.load.image('title_logo_ext', TITLE_LOGO_URL);
    }
    if (TITLE_MENU_UI_URL) {
      this.load.image('title_menu_ui_ext', TITLE_MENU_UI_URL);
    }

    this.load.on('loaderror', (file) => {
      console.warn('โหลดรูปภาพหน้าเริ่มเกมไม่สำเร็จ:', file.key, file.url);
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

  // ตัดขอบโปร่งใสรอบโลโก้ออกอัตโนมัติเพื่อให้วางตำแหน่งได้แม่นยำ
  prepareTrimmedLogo(srcKey, outKey) {
    if (!this.textures.exists(srcKey)) return false;
    const srcImg = this.textures.get(srcKey).getSourceImage();
    if (!srcImg || !srcImg.width || !srcImg.height) return false;

    const w = srcImg.width;
    const h = srcImg.height;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(srcImg, 0, 0);

    const data = ctx.getImageData(0, 0, w, h).data;
    let minX = w,
      minY = h,
      maxX = 0,
      maxY = 0;
    let found = false;

    for (let y = 0; y < h; y += 2) {
      for (let x = 0; x < w; x += 2) {
        if (data[(y * w + x) * 4 + 3] > 12) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          found = true;
        }
      }
    }

    if (!found) return false;

    const cropW = Math.max(1, maxX - minX + 1);
    const cropH = Math.max(1, maxY - minY + 1);
    const trimmed = document.createElement('canvas');
    trimmed.width = cropW;
    trimmed.height = cropH;
    trimmed
      .getContext('2d')
      .drawImage(canvas, minX, minY, cropW, cropH, 0, 0, cropW, cropH);

    if (this.textures.exists(outKey)) {
      this.textures.remove(outKey);
    }
    const tex = this.textures.addCanvas(outKey, trimmed);
    if (tex) tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
    return true;
  }

  /**
   * ตรวจจับและตัดแยกปุ่มทั้ง 3 ส่วน (เริ่มเกมใหม่ / เล่นต่อ / ออกจากเกม)
   */
  extractThreeButtons(sheetKey) {
    if (!this.textures.exists(sheetKey)) return [];
    const srcImg = this.textures.get(sheetKey).getSourceImage();
    if (!srcImg || !srcImg.width || !srcImg.height) return [];

    const w = srcImg.width;
    const h = srcImg.height;
    const scanCanvas = document.createElement('canvas');
    scanCanvas.width = w;
    scanCanvas.height = h;
    const ctx = scanCanvas.getContext('2d');
    ctx.drawImage(srcImg, 0, 0);

    const data = ctx.getImageData(0, 0, w, h).data;

    // ตรวจจับแถบปุ่มตามช่องว่างโปร่งใสแนวนอน
    const rowHasContent = new Array(h).fill(false);
    for (let y = 0; y < h; y++) {
      let solidCount = 0;
      for (let x = 0; x < w; x += 2) {
        if (data[(y * w + x) * 4 + 3] > 20) {
          solidCount++;
          if (solidCount >= 6) {
            rowHasContent[y] = true;
            break;
          }
        }
      }
    }

    const bands = [];
    let inBand = false;
    let startY = 0;
    const minBandHeight = Math.max(16, Math.floor(h * 0.035));

    for (let y = 0; y < h; y++) {
      if (rowHasContent[y] && !inBand) {
        inBand = true;
        startY = y;
      } else if (!rowHasContent[y] && inBand) {
        inBand = false;
        if (y - startY >= minBandHeight) {
          bands.push({ y1: startY, y2: y - 1 });
        }
      }
    }
    if (inBand && h - startY >= minBandHeight) {
      bands.push({ y1: startY, y2: h - 1 });
    }

    // หากตรวจได้ไม่ครบ 3 ส่วน ให้แบ่งแนวตั้งเป็น 3 ส่วนเท่ากันอัตโนมัติ
    if (bands.length !== 3) {
      const third = Math.floor(h / 3);
      bands.length = 0;
      bands.push({ y1: 0, y2: third - 1 });
      bands.push({ y1: third, y2: third * 2 - 1 });
      bands.push({ y1: third * 2, y2: h - 1 });
    }

    const keys = [];
    bands.forEach((band, idx) => {
      let minX = w;
      let maxX = 0;
      let foundX = false;
      for (let y = band.y1; y <= band.y2; y += 2) {
        for (let x = 0; x < w; x += 2) {
          if (data[(y * w + x) * 4 + 3] > 15) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            foundX = true;
          }
        }
      }
      if (!foundX) {
        minX = 0;
        maxX = w - 1;
      }

      const cropW = Math.max(1, maxX - minX + 1);
      const cropH = Math.max(1, band.y2 - band.y1 + 1);
      const outCanvas = document.createElement('canvas');
      outCanvas.width = cropW;
      outCanvas.height = cropH;
      outCanvas
        .getContext('2d')
        .drawImage(scanCanvas, minX, band.y1, cropW, cropH, 0, 0, cropW, cropH);

      const texKey = `title_ui_btn3_${idx}`;
      if (this.textures.exists(texKey)) {
        this.textures.remove(texKey);
      }
      const tex = this.textures.addCanvas(texKey, outCanvas);
      if (tex) tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
      keys.push(texKey);
    });

    return keys;
  }

  create() {
    this.setHudVisible(false);
    const { width, height } = this.scale;
    const saved = this.saveSystem.load();

    // 1. พื้นหลังเกมเต็มหน้าจอ
    if (TITLE_BG_URL && this.textures.exists('title_bg_ext')) {
      const bg = this.add.image(width / 2, height / 2, 'title_bg_ext');
      this.fitImageToBox(bg, width, height, 'cover');

      // เงาไล่ระดับอ่อนๆ ด้านล่างเพื่อขับให้ปุ่ม UI 3 ปุ่มโดดเด่น
      const shade = this.add.graphics();
      shade.fillGradientStyle(
        0x100822,
        0x100822,
        0x100822,
        0x100822,
        0,
        0,
        0.5,
        0.5
      );
      shade.fillRect(0, height * 0.45, width, height * 0.55);
    } else {
      const fallbackBg = this.add.graphics();
      fallbackBg.fillGradientStyle(0x24193b, 0x24193b, 0x4b3273, 0x6b4b9c, 1);
      fallbackBg.fillRect(0, 0, width, height);
    }

    // 2. โลโก้เกมช่วงบนกลางจอ + แอนิเมชันลอยเบาๆ
    const hasTrimmedLogo = this.prepareTrimmedLogo(
      'title_logo_ext',
      'title_logo_clean'
    );
    if (hasTrimmedLogo || this.textures.exists('title_logo_ext')) {
      const logoKey = hasTrimmedLogo ? 'title_logo_clean' : 'title_logo_ext';
      const logoY = height * 0.255;
      const logo = this.add.image(width / 2, logoY, logoKey).setDepth(8);
      this.fitImageToBox(
        logo,
        Math.min(width * 0.58, 700),
        height * 0.34,
        'contain'
      );

      this.tweens.add({
        targets: logo,
        y: logoY - 7,
        duration: 2100,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    } else {
      this.createCrispText(
        width / 2,
        height * 0.26,
        'CHROMA: The Lost Colors',
        {
          fontSize: '42px',
          fontStyle: '700',
          color: '#fff6e5',
          stroke: '#1e1233',
          strokeThickness: 6,
        }
      ).setOrigin(0.5);
    }

    // 3. ละอองแสงระยิบระยับในฉากหลัง
    this.time.addEvent({
      delay: 680,
      loop: true,
      callback: () => {
        const sx = Phaser.Math.Between(width * 0.12, width * 0.88);
        const sy = Phaser.Math.Between(height * 0.12, height * 0.88);
        this.spawnSparkle(sx, sy, 0xfff3b0, 1);
      },
    });

    // 4. ปุ่ม UI 3 ส่วน (เริ่มเกมใหม่ / เล่นต่อ / ออกจากเกม)
    const buttonKeys = this.extractThreeButtons('title_menu_ui_ext');

    const menuItems = [
      {
        label: 'เริ่มเกมใหม่',
        enabled: true,
        y: height * 0.57,
        onClick: () => {
          // เริ่มต้นใหม่ทั้งหมด
          this.saveSystem.clear();
          this.cameras.main.fadeOut(260, 16, 8, 34);
          this.time.delayedCall(260, () => {
            this.scene.start('Cutscene');
          });
        },
      },
      {
        label: 'เล่นต่อ',
        enabled: Boolean(saved),
        y: height * 0.705,
        onClick: () => {
          // เล่นต่อจากเซฟที่ค้างไว้
          if (!saved) {
            this.showNotice(
              'ยังไม่มีข้อมูลบันทึกการผจญภัย กรุณากดเริ่มเกมใหม่'
            );
            return;
          }
          this.cameras.main.fadeOut(260, 16, 8, 34);
          this.time.delayedCall(260, () => {
            this.scene.start('World');
          });
        },
      },
      {
        label: 'ออกจากเกม',
        enabled: true,
        y: height * 0.84,
        onClick: () => {
          // เปิดหน้าต่างยืนยันการปิดเกม/ปิดระบบ
          this.openExitConfirmDialog();
        },
      },
    ];

    menuItems.forEach((item, idx) => {
      const texKey = buttonKeys[idx];
      if (texKey && this.textures.exists(texKey)) {
        this.createImageUiButton(
          width / 2,
          item.y,
          texKey,
          340,
          76,
          item.enabled,
          item.onClick
        );
      } else {
        this.createFallbackButton(
          width / 2,
          item.y,
          280,
          48,
          item.label,
          item.enabled,
          item.onClick
        );
      }
    });

    // แถบแจ้งเตือนด้านล่างสุด
    this.noticeText = this.createCrispText(width / 2, height * 0.945, '', {
      fontSize: '14px',
      fontStyle: '500',
      color: '#fef08a',
      stroke: '#160b2e',
      strokeThickness: 4,
    })
      .setOrigin(0.5)
      .setDepth(30)
      .setAlpha(0);
  }

  createImageUiButton(x, y, texKey, maxW, maxH, enabled, onClick) {
    const glow = this.add
      .ellipse(x, y, maxW * 0.85, maxH * 0.7, 0xfde68a, enabled ? 0.14 : 0)
      .setDepth(9);

    const btnImg = this.add.image(x, y, texKey).setDepth(10);
    this.fitImageToBox(btnImg, maxW, maxH, 'contain');

    const baseScaleX = btnImg.scaleX;
    const baseScaleY = btnImg.scaleY;

    if (!enabled) {
      btnImg.setTint(0x8a809c);
      btnImg.setAlpha(0.62);
    }

    const hitW = btnImg.displayWidth * 0.92;
    const hitH = btnImg.displayHeight * 0.82;
    const hitZone = this.add
      .zone(x, y, hitW, hitH)
      .setInteractive({ useHandCursor: enabled })
      .setDepth(12);

    hitZone.on('pointerover', () => {
      if (!enabled || this.exitModalGroup) return;
      btnImg.setTint(0xfffbe6);
      this.tweens.add({
        targets: btnImg,
        scaleX: baseScaleX * 1.055,
        scaleY: baseScaleY * 1.055,
        duration: 130,
        ease: 'Back.easeOut',
      });
      this.tweens.add({
        targets: glow,
        fillAlpha: 0.34,
        scaleX: 1.08,
        scaleY: 1.08,
        duration: 140,
      });
      this.spawnSparkle(x, y, 0xfff3b0, 6, hitW * 0.42, hitH * 0.35);
    });

    hitZone.on('pointerout', () => {
      if (!enabled) return;
      btnImg.clearTint();
      this.tweens.add({
        targets: btnImg,
        scaleX: baseScaleX,
        scaleY: baseScaleY,
        duration: 130,
        ease: 'Power2',
      });
      this.tweens.add({
        targets: glow,
        fillAlpha: 0.14,
        scaleX: 1,
        scaleY: 1,
        duration: 140,
      });
    });

    hitZone.on('pointerdown', () => {
      if (this.exitModalGroup) return;

      if (!enabled) {
        this.tweens.add({
          targets: btnImg,
          x: { from: x - 5, to: x + 5 },
          duration: 45,
          yoyo: true,
          repeat: 2,
          onComplete: () => btnImg.setX(x),
        });
        onClick();
        return;
      }

      this.tweens.add({
        targets: btnImg,
        scaleX: baseScaleX * 0.95,
        scaleY: baseScaleY * 0.95,
        duration: 70,
        yoyo: true,
        ease: 'Quad.easeOut',
      });
      this.spawnSparkle(x, y, 0xfff3b0, 14, hitW * 0.45, hitH * 0.4);
      this.time.delayedCall(120, onClick);
    });
  }

  createFallbackButton(x, y, btnW, btnH, label, enabled, onClick) {
    const box = this.add
      .rectangle(
        x,
        y,
        btnW,
        btnH,
        enabled ? 0x5c3b94 : 0x2c233d,
        enabled ? 0.94 : 0.65
      )
      .setStrokeStyle(2, enabled ? 0xfde68a : 0x7c728f)
      .setDepth(10);

    this.createCrispText(x, y, label, {
      fontSize: '18px',
      fontStyle: '600',
      color: enabled ? '#fffaf0' : '#a398b5',
      stroke: '#160b2e',
      strokeThickness: 3,
    })
      .setOrigin(0.5)
      .setDepth(11);

    box.setInteractive({ useHandCursor: enabled });
    box.on('pointerup', () => {
      if (!this.exitModalGroup) onClick();
    });
  }

  /**
   * หน้าต่างยืนยันและปิดระบบเกมเมื่อกดปุ่ม "ออกจากเกม"
   */
  openExitConfirmDialog() {
    if (this.exitModalGroup) return;
    const { width, height } = this.scale;
    const elements = [];

    const backdrop = this.add
      .rectangle(width / 2, height / 2, width, height, 0x090414, 0.72)
      .setInteractive()
      .setDepth(40);
    elements.push(backdrop);

    const panel = this.add
      .rectangle(width / 2, height / 2, 430, 220, 0x1d1138, 0.96)
      .setStrokeStyle(2.5, 0xfde68a, 1)
      .setDepth(41);
    elements.push(panel);

    const title = this.createCrispText(
      width / 2,
      height / 2 - 58,
      'ออกจากเกม CHROMA',
      {
        fontSize: '22px',
        fontStyle: '700',
        color: '#fffaf0',
        stroke: '#120824',
        strokeThickness: 4,
      }
    )
      .setOrigin(0.5)
      .setDepth(42);
    elements.push(title);

    const desc = this.createCrispText(
      width / 2,
      height / 2 - 14,
      'ต้องการปิดเกมและออกจากระบบใช่หรือไม่?',
      {
        fontSize: '15px',
        color: '#e9d5ff',
      }
    )
      .setOrigin(0.5)
      .setDepth(42);
    elements.push(desc);

    const makeDialogBtn = (bx, by, text, fillColor, strokeColor, handler) => {
      const b = this.add
        .rectangle(bx, by, 154, 42, fillColor, 1)
        .setStrokeStyle(2, strokeColor, 1)
        .setInteractive({ useHandCursor: true })
        .setDepth(42);
      const t = this.createCrispText(bx, by, text, {
        fontSize: '16px',
        fontStyle: '600',
        color: '#ffffff',
      })
        .setOrigin(0.5)
        .setDepth(43);

      b.on('pointerover', () => b.setScale(1.04));
      b.on('pointerout', () => b.setScale(1));
      b.on('pointerup', handler);
      elements.push(b, t);
    };

    // ปุ่มยืนยันปิดระบบ
    makeDialogBtn(
      width / 2 - 90,
      height / 2 + 52,
      'ยืนยันออกจากเกม',
      0x991b1b,
      0xfca5a5,
      () => this.shutdownGameSystem()
    );

    // ปุ่มยกเลิก
    makeDialogBtn(
      width / 2 + 90,
      height / 2 + 52,
      'ยกเลิก',
      0x4c1d95,
      0xfde68a,
      () => {
        elements.forEach((el) => el.destroy());
        this.exitModalGroup = null;
      }
    );

    this.exitModalGroup = elements;
  }

  /**
   * ปิดระบบเกมทั้งหมดและพยายามปิดหน้าต่างเบราว์เซอร์
   */
  shutdownGameSystem() {
    this.cameras.main.fadeOut(300, 8, 4, 18);
    this.time.delayedCall(320, () => {
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        }
      } catch (_) {}

      // ทำลายอินสแตนซ์เกม Phaser และปิดหน้าต่าง
      try {
        this.game.destroy(true);
      } catch (_) {}

      window.open('', '_self');
      window.close();

      // แสดงหน้าจอปิดระบบสมบูรณ์ในกรณีที่เบราว์เซอร์ไม่อนุญาตให้สคริปต์ปิดแท็บเอง
      document.body.innerHTML = `
        <div style="
          min-height:100vh;display:flex;flex-direction:column;
          align-items:center;justify-content:center;gap:14px;
          background:#0f091f;color:#fff6e5;font-family:'Prompt',sans-serif;
          text-align:center;padding:24px;
        ">
          <div style="font-size:34px;color:#fde68a;">✦ CHROMA: The Lost Colors ✦</div>
          <div style="font-size:18px;color:#e9d5ff;">ปิดระบบเกมเรียบร้อยแล้ว สามารถปิดหน้าต่างนี้ได้ทันที</div>
          <button onclick="location.reload()" style="
            margin-top:10px;padding:10px 24px;border-radius:12px;
            border:1.5px solid #fde68a;background:#4c1d95;color:#fff;
            font-family:'Prompt',sans-serif;font-size:15px;cursor:pointer;
          ">เปิดเกมอีกครั้ง</button>
        </div>
      `;
    });
  }

  showNotice(message) {
    if (!this.noticeText) return;
    this.tweens.killTweensOf(this.noticeText);
    this.noticeText.setText(message);
    this.noticeText.setAlpha(1);
    this.tweens.add({
      targets: this.noticeText,
      alpha: 0,
      delay: 1800,
      duration: 400,
    });
  }

  spawnSparkle(cx, cy, color, count = 1, spreadX = 0, spreadY = 0) {
    for (let i = 0; i < count; i++) {
      const sx = cx + (spreadX ? Phaser.Math.Between(-spreadX, spreadX) : 0);
      const sy = cy + (spreadY ? Phaser.Math.Between(-spreadY, spreadY) : 0);
      const star = this.add.star(sx, sy, 4, 2, 7.5, color, 1).setDepth(20);
      this.tweens.add({
        targets: star,
        scale: { from: 0.2, to: 1.25 },
        alpha: { from: 0.95, to: 0 },
        y: sy - Phaser.Math.Between(12, 30),
        duration: Phaser.Math.Between(480, 820),
        ease: 'Power2',
        onComplete: () => star.destroy(),
      });
    }
  }

  setHudVisible(visible) {
    const hudEl = document.querySelector('.hud');
    if (hudEl) hudEl.style.display = visible ? '' : 'none';
  }
}
