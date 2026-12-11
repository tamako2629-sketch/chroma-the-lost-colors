export class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
    this.menuItems = [];
    this.selectedIndex = 0;
    this.hasSaveData = false;
  }

  extractDriveId(url) {
    if (!url) return null;
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  }

  getDriveUrls(url) {
    const id = this.extractDriveId(url);
    if (!id) return [url];
    return [
      `https://lh3.googleusercontent.com/d/${id}=w2000`,
      `https://drive.google.com/thumbnail?id=${id}&sz=w2000`,
      `https://drive.google.com/uc?export=view&id=${id}`,
    ];
  }

  preload() {
    this.assetsConfig = {
      title_bg: this.getDriveUrls('https://drive.google.com/file/d/1WSts-cdR9UxSZBWzzQjB5do7CKlgVGuf/view?usp=sharing'),
      title_logo_raw: this.getDriveUrls('https://drive.google.com/file/d/1sXf-F0tM_h05Ftw6IJHzfFSEF6jZvAv8/view?usp=sharing'),
      btn_new_raw: this.getDriveUrls('https://drive.google.com/file/d/1LWt4LZVCxj-f_yRogB9RH3RzQEm8VIqC/view?usp=sharing'),
      btn_continue_raw: this.getDriveUrls('https://drive.google.com/file/d/1h9UvkRD88__hHgzSNGvd5EQYBCS_k41e/view?usp=sharing'),
      btn_exit_raw: this.getDriveUrls('https://drive.google.com/file/d/1jrqM0CSdPGM-eEzcyMMxl_SQGol4BD7O/view?usp=sharing'),
    };

    this.load.setCORS('anonymous');
    Object.entries(this.assetsConfig).forEach(([key, urls]) => {
      if (urls[0]) this.load.image(key, urls[0]);
    });
  }

  loadFallbackImages(keys, onAllDone) {
    let pending = 0;
    let finished = false;

    const done = () => {
      if (!finished) {
        finished = true;
        onAllDone();
      }
    };

    const guardTimer = setTimeout(done, 2500);

    keys.forEach((key) => {
      if (this.textures.exists(key) && this.textures.get(key).key !== '__MISSING') return;
      const urls = this.assetsConfig[key] || [];
      if (urls.length <= 1) return;

      pending++;
      let attempt = 1;

      const tryLoad = () => {
        if (attempt >= urls.length) {
          pending--;
          if (pending <= 0) {
            clearTimeout(guardTimer);
            done();
          }
          return;
        }
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (!this.textures.exists(key) || this.textures.get(key).key === '__MISSING') {
            this.textures.addImage(key, img);
          }
          pending--;
          if (pending <= 0) {
            clearTimeout(guardTimer);
            done();
          }
        };
        img.onerror = () => {
          attempt++;
          tryLoad();
        };
        img.src = urls[attempt];
      };

      tryLoad();
    });

    if (pending === 0) {
      clearTimeout(guardTimer);
      done();
    }
  }

  trimTransparentTexture(rawKey, trimmedKey) {
    if (!this.textures.exists(rawKey) || this.textures.get(rawKey).key === '__MISSING' || this.textures.exists(trimmedKey)) return;
    const srcImage = this.textures.get(rawKey).getSourceImage();
    if (!srcImage || !srcImage.width || !srcImage.height) return;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = srcImage.width;
      canvas.height = srcImage.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(srcImage, 0, 0);

      const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let minX = width, minY = height, maxX = -1, maxY = -1;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const alpha = data[(y * width + x) * 4 + 3];
          if (alpha > 10) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX < minX || maxY < minY) {
        this.textures.addCanvas(trimmedKey, canvas);
        return;
      }

      const trimW = maxX - minX + 1;
      const trimH = maxY - minY + 1;
      const outCanvas = document.createElement('canvas');
      outCanvas.width = trimW;
      outCanvas.height = trimH;
      outCanvas.getContext('2d').drawImage(canvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);

      this.textures.addCanvas(trimmedKey, outCanvas);
    } catch (_) {
      this.textures.addImage(trimmedKey, srcImage);
    }
  }

  checkExistingSave() {
    try {
      const saveSystem = window.chromaUI?.save;
      if (saveSystem && typeof saveSystem.hasSave === 'function') {
        return Boolean(saveSystem.hasSave());
      }
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.toLowerCase().includes('chroma')) {
          const val = localStorage.getItem(key);
          if (val && val !== '{}' && val !== 'null') {
            const parsed = JSON.parse(val);
            if (parsed && (parsed.started || parsed.character || parsed.level || parsed.x !== undefined)) {
              return true;
            }
          }
        }
      }
    } catch (_) {}
    return false;
  }

  create() {
    this.loadFallbackImages(
      ['title_bg', 'title_logo_raw', 'btn_new_raw', 'btn_continue_raw', 'btn_exit_raw'],
      () => this.buildTitleScreen()
    );
  }

  buildTitleScreen() {
    const { width, height } = this.scale;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.trimTransparentTexture('title_logo_raw', 'title_logo');
    this.trimTransparentTexture('btn_new_raw', 'btn_new');
    this.trimTransparentTexture('btn_continue_raw', 'btn_continue');
    this.trimTransparentTexture('btn_exit_raw', 'btn_exit');

    if (this.textures.exists('title_bg') && this.textures.get('title_bg').key !== '__MISSING') {
      const bg = this.add.image(width / 2, height / 2, 'title_bg');
      const scale = Math.max(width / bg.width, height / bg.height);
      bg.setScale(scale);
    } else {
      this.cameras.main.setBackgroundColor('#1b1630');
    }

    if (this.textures.exists('title_logo') && this.textures.get('title_logo').key !== '__MISSING') {
      const logo = this.add.image(width / 2, height * 0.24, 'title_logo');
      const maxLogoW = Math.min(width * 0.65, 720);
      const maxLogoH = height * 0.34;
      const logoScale = Math.min(maxLogoW / logo.width, maxLogoH / logo.height);
      logo.setScale(logoScale);
    } else {
      this.add
        .text(width / 2, height * 0.22, 'CHROMA', {
          fontFamily: 'Prompt, sans-serif',
          fontSize: '56px',
          fontStyle: 'bold',
          color: '#ffffff',
          stroke: '#6c4ca8',
          strokeThickness: 8,
        })
        .setOrigin(0.5)
        .setResolution(dpr);

      this.add
        .text(width / 2, height * 0.33, 'THE LOST COLORS', {
          fontFamily: 'Prompt, sans-serif',
          fontSize: '18px',
          letterSpacing: 6,
          color: '#edd8ff',
        })
        .setOrigin(0.5)
        .setResolution(dpr);
    }

    this.hasSaveData = this.checkExistingSave();

    const buttonDefs = [
      {
        key: 'btn_new',
        fallbackLabel: 'เริ่มเกมใหม่',
        enabled: true,
        action: () => this.startNewGame(),
      },
      {
        key: 'btn_continue',
        fallbackLabel: 'เล่นต่อ',
        enabled: this.hasSaveData,
        action: () => this.continueGame(),
      },
      {
        key: 'btn_exit',
        fallbackLabel: 'ออกจากเกม',
        enabled: true,
        action: () => this.exitGame(),
      },
    ];

    const startY = height * 0.56;
    const gapY = Math.min(height * 0.125, 86);
    const targetBtnHeight = Math.min(height * 0.095, 64);

    this.menuItems = [];
    this.selectedIndex = 0;

    buttonDefs.forEach((def, index) => {
      const y = startY + index * gapY;
      let btnObj;
      let baseScale = 1;

      if (this.textures.exists(def.key) && this.textures.get(def.key).key !== '__MISSING') {
        btnObj = this.add.image(width / 2, y, def.key);
        baseScale = targetBtnHeight / btnObj.height;
        btnObj.setScale(baseScale);
      } else {
        btnObj = this.add
          .text(width / 2, y, def.fallbackLabel, {
            fontFamily: 'Prompt, sans-serif',
            fontSize: '26px',
            fontStyle: 'bold',
            color: '#ffffff',
            backgroundColor: '#5c4684',
            padding: { x: 32, y: 12 },
          })
          .setOrigin(0.5)
          .setResolution(dpr);
      }

      if (def.enabled) {
        btnObj.setInteractive({ useHandCursor: true });
        if (btnObj.width && btnObj.height) {
          btnObj.setSize(
            Math.max(btnObj.width, 180),
            Math.max(btnObj.height, 48)
          );
          if (btnObj.input?.hitArea) {
            btnObj.input.hitArea.setTo(0, 0, btnObj.width, btnObj.height);
          }
        }

        let triggered = false;
        const activateButton = () => {
          if (triggered) return;
          triggered = true;
          this.selectedIndex = index;
          this.updateSelectionVisuals();
          this.tweens.add({
            targets: btnObj,
            scale: baseScale * 0.94,
            duration: 60,
            yoyo: true,
            onComplete: () => def.action(),
          });
        };

        btnObj.on('pointerover', () => {
          this.selectedIndex = index;
          this.updateSelectionVisuals();
        });
        btnObj.on('pointerdown', activateButton);
        btnObj.on('pointerup', activateButton);
      } else {
        btnObj.setAlpha(0.42);
        if (btnObj.setTint) {
          btnObj.setTint(0x9a9a9a);
        }
      }

      this.menuItems.push({
        obj: btnObj,
        baseScale,
        enabled: def.enabled,
        action: def.action,
      });
    });

    if (!this.hasSaveData) {
      this.add
        .text(width / 2, startY + buttonDefs.length * gapY - 12, 'ยังไม่มีข้อมูลการเล่นก่อนหน้า (กด "เริ่มเกมใหม่" เพื่อเริ่มต้น)', {
          fontFamily: 'Prompt, sans-serif',
          fontSize: '14px',
          color: '#f5ecff',
          stroke: '#231938',
          strokeThickness: 4,
        })
        .setOrigin(0.5)
        .setResolution(dpr);
    }

    this.updateSelectionVisuals();

    this.input.keyboard?.on('keydown-UP', () => this.moveSelection(-1));
    this.input.keyboard?.on('keydown-W', () => this.moveSelection(-1));
    this.input.keyboard?.on('keydown-DOWN', () => this.moveSelection(1));
    this.input.keyboard?.on('keydown-S', () => this.moveSelection(1));
    this.input.keyboard?.on('keydown-ENTER', () => this.triggerSelected());
    this.input.keyboard?.on('keydown-SPACE', () => this.triggerSelected());
  }

  moveSelection(step) {
    const total = this.menuItems.length;
    for (let i = 1; i <= total; i++) {
      const nextIdx = (this.selectedIndex + step * i + total) % total;
      if (this.menuItems[nextIdx]?.enabled) {
        this.selectedIndex = nextIdx;
        this.updateSelectionVisuals();
        break;
      }
    }
  }

  updateSelectionVisuals() {
    this.menuItems.forEach((item, idx) => {
      if (!item.enabled) return;
      const isSelected = idx === this.selectedIndex;
      this.tweens.add({
        targets: item.obj,
        scale: isSelected ? item.baseScale * 1.06 : item.baseScale,
        duration: 120,
        ease: 'Quad.easeOut',
      });
      if (item.obj.clearTint && item.obj.setTint) {
        if (isSelected) {
          item.obj.setTint(0xffffff);
        } else {
          item.obj.setTint(0xe8e2f5);
        }
      }
    });
  }

  triggerSelected() {
    const current = this.menuItems[this.selectedIndex];
    if (current && current.enabled) {
      current.action();
    }
  }

  startNewGame() {
    try {
      window.chromaUI?.save?.reset?.();
    } catch (_) {}

    if (this.scene.get('CutsceneScene')) {
      this.scene.start('CutsceneScene');
    } else if (this.scene.get('CharacterSelectScene')) {
      this.scene.start('CharacterSelectScene');
    } else if (this.scene.get('World')) {
      this.scene.start('World');
    } else if (this.scene.get('GameScene')) {
      this.scene.start('GameScene');
    }
  }

  continueGame() {
    if (!this.hasSaveData) return;
    if (this.scene.get('World')) {
      this.scene.start('World');
    } else if (this.scene.get('GameScene')) {
      this.scene.start('GameScene');
    }
  }

  exitGame() {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    } catch (_) {}

    const { width, height } = this.scale;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x0e0c1a, 0.92).setDepth(100);
    const title = this.add
      .text(width / 2, height / 2 - 24, 'ขอบคุณที่ร่วมผจญภัยใน CHROMA: The Lost Colors', {
        fontFamily: 'Prompt, sans-serif',
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setResolution(dpr);

    const sub = this.add
      .text(width / 2, height / 2 + 22, 'สามารถปิดหน้าต่างนี้ได้ทันที หรือแตะหน้าจอเพื่อกลับสู่หน้าหลัก', {
        fontFamily: 'Prompt, sans-serif',
        fontSize: '15px',
        color: '#cbbbe2',
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setResolution(dpr);

    overlay.setInteractive({ useHandCursor: true });
    overlay.on('pointerdown', () => {
      overlay.destroy();
      title.destroy();
      sub.destroy();
    });

    try {
      window.close();
    } catch (_) {}
  }
}export class TitleScene extends Phaser.Scene {
  constructor() {
    super('TitleScene');
    this.menuItems = [];
    this.selectedIndex = 0;
    this.hasSaveData = false;
  }

  extractDriveId(url) {
    if (!url) return null;
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  }

  getDriveUrls(url) {
    const id = this.extractDriveId(url);
    if (!id) return [url];
    return [
      `https://lh3.googleusercontent.com/d/${id}=w2000`,
      `https://drive.google.com/thumbnail?id=${id}&sz=w2000`,
      `https://drive.google.com/uc?export=view&id=${id}`,
    ];
  }

  preload() {
    this.assetsConfig = {
      title_bg: this.getDriveUrls('https://drive.google.com/file/d/1WSts-cdR9UxSZBWzzQjB5do7CKlgVGuf/view?usp=sharing'),
      title_logo_raw: this.getDriveUrls('https://drive.google.com/file/d/1sXf-F0tM_h05Ftw6IJHzfFSEF6jZvAv8/view?usp=sharing'),
      btn_new_raw: this.getDriveUrls('https://drive.google.com/file/d/1LWt4LZVCxj-f_yRogB9RH3RzQEm8VIqC/view?usp=sharing'),
      btn_continue_raw: this.getDriveUrls('https://drive.google.com/file/d/1h9UvkRD88__hHgzSNGvd5EQYBCS_k41e/view?usp=sharing'),
      btn_exit_raw: this.getDriveUrls('https://drive.google.com/file/d/1jrqM0CSdPGM-eEzcyMMxl_SQGol4BD7O/view?usp=sharing'),
    };

    this.load.setCORS('anonymous');
    Object.entries(this.assetsConfig).forEach(([key, urls]) => {
      if (urls[0]) this.load.image(key, urls[0]);
    });
  }

  loadFallbackImages(keys, onAllDone) {
    let pending = 0;
    let finished = false;

    const done = () => {
      if (!finished) {
        finished = true;
        onAllDone();
      }
    };

    const guardTimer = setTimeout(done, 2500);

    keys.forEach((key) => {
      if (this.textures.exists(key) && this.textures.get(key).key !== '__MISSING') return;
      const urls = this.assetsConfig[key] || [];
      if (urls.length <= 1) return;

      pending++;
      let attempt = 1;

      const tryLoad = () => {
        if (attempt >= urls.length) {
          pending--;
          if (pending <= 0) {
            clearTimeout(guardTimer);
            done();
          }
          return;
        }
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          if (!this.textures.exists(key) || this.textures.get(key).key === '__MISSING') {
            this.textures.addImage(key, img);
          }
          pending--;
          if (pending <= 0) {
            clearTimeout(guardTimer);
            done();
          }
        };
        img.onerror = () => {
          attempt++;
          tryLoad();
        };
        img.src = urls[attempt];
      };

      tryLoad();
    });

    if (pending === 0) {
      clearTimeout(guardTimer);
      done();
    }
  }

  trimTransparentTexture(rawKey, trimmedKey) {
    if (!this.textures.exists(rawKey) || this.textures.get(rawKey).key === '__MISSING' || this.textures.exists(trimmedKey)) return;
    const srcImage = this.textures.get(rawKey).getSourceImage();
    if (!srcImage || !srcImage.width || !srcImage.height) return;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = srcImage.width;
      canvas.height = srcImage.height;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(srcImage, 0, 0);

      const { data, width, height } = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let minX = width, minY = height, maxX = -1, maxY = -1;

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const alpha = data[(y * width + x) * 4 + 3];
          if (alpha > 10) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      if (maxX < minX || maxY < minY) {
        this.textures.addCanvas(trimmedKey, canvas);
        return;
      }

      const trimW = maxX - minX + 1;
      const trimH = maxY - minY + 1;
      const outCanvas = document.createElement('canvas');
      outCanvas.width = trimW;
      outCanvas.height = trimH;
      outCanvas.getContext('2d').drawImage(canvas, minX, minY, trimW, trimH, 0, 0, trimW, trimH);

      this.textures.addCanvas(trimmedKey, outCanvas);
    } catch (_) {
      this.textures.addImage(trimmedKey, srcImage);
    }
  }

  checkExistingSave() {
    try {
      const saveSystem = window.chromaUI?.save;
      if (saveSystem && typeof saveSystem.hasSave === 'function') {
        return Boolean(saveSystem.hasSave());
      }
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.toLowerCase().includes('chroma')) {
          const val = localStorage.getItem(key);
          if (val && val !== '{}' && val !== 'null') {
            const parsed = JSON.parse(val);
            if (parsed && (parsed.started || parsed.character || parsed.level || parsed.x !== undefined)) {
              return true;
            }
          }
        }
      }
    } catch (_) {}
    return false;
  }

  create() {
    this.loadFallbackImages(
      ['title_bg', 'title_logo_raw', 'btn_new_raw', 'btn_continue_raw', 'btn_exit_raw'],
      () => this.buildTitleScreen()
    );
  }

  buildTitleScreen() {
    const { width, height } = this.scale;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.trimTransparentTexture('title_logo_raw', 'title_logo');
    this.trimTransparentTexture('btn_new_raw', 'btn_new');
    this.trimTransparentTexture('btn_continue_raw', 'btn_continue');
    this.trimTransparentTexture('btn_exit_raw', 'btn_exit');

    if (this.textures.exists('title_bg') && this.textures.get('title_bg').key !== '__MISSING') {
      const bg = this.add.image(width / 2, height / 2, 'title_bg');
      const scale = Math.max(width / bg.width, height / bg.height);
      bg.setScale(scale);
    } else {
      this.cameras.main.setBackgroundColor('#1b1630');
    }

    if (this.textures.exists('title_logo') && this.textures.get('title_logo').key !== '__MISSING') {
      const logo = this.add.image(width / 2, height * 0.24, 'title_logo');
      const maxLogoW = Math.min(width * 0.65, 720);
      const maxLogoH = height * 0.34;
      const logoScale = Math.min(maxLogoW / logo.width, maxLogoH / logo.height);
      logo.setScale(logoScale);
    } else {
      this.add
        .text(width / 2, height * 0.22, 'CHROMA', {
          fontFamily: 'Prompt, sans-serif',
          fontSize: '56px',
          fontStyle: 'bold',
          color: '#ffffff',
          stroke: '#6c4ca8',
          strokeThickness: 8,
        })
        .setOrigin(0.5)
        .setResolution(dpr);

      this.add
        .text(width / 2, height * 0.33, 'THE LOST COLORS', {
          fontFamily: 'Prompt, sans-serif',
          fontSize: '18px',
          letterSpacing: 6,
          color: '#edd8ff',
        })
        .setOrigin(0.5)
        .setResolution(dpr);
    }

    this.hasSaveData = this.checkExistingSave();

    const buttonDefs = [
      {
        key: 'btn_new',
        fallbackLabel: 'เริ่มเกมใหม่',
        enabled: true,
        action: () => this.startNewGame(),
      },
      {
        key: 'btn_continue',
        fallbackLabel: 'เล่นต่อ',
        enabled: this.hasSaveData,
        action: () => this.continueGame(),
      },
      {
        key: 'btn_exit',
        fallbackLabel: 'ออกจากเกม',
        enabled: true,
        action: () => this.exitGame(),
      },
    ];

    const startY = height * 0.56;
    const gapY = Math.min(height * 0.125, 86);
    const targetBtnHeight = Math.min(height * 0.095, 64);

    this.menuItems = [];
    this.selectedIndex = 0;

    buttonDefs.forEach((def, index) => {
      const y = startY + index * gapY;
      let btnObj;
      let baseScale = 1;

      if (this.textures.exists(def.key) && this.textures.get(def.key).key !== '__MISSING') {
        btnObj = this.add.image(width / 2, y, def.key);
        baseScale = targetBtnHeight / btnObj.height;
        btnObj.setScale(baseScale);
      } else {
        btnObj = this.add
          .text(width / 2, y, def.fallbackLabel, {
            fontFamily: 'Prompt, sans-serif',
            fontSize: '26px',
            fontStyle: 'bold',
            color: '#ffffff',
            backgroundColor: '#5c4684',
            padding: { x: 32, y: 12 },
          })
          .setOrigin(0.5)
          .setResolution(dpr);
      }

      if (def.enabled) {
        btnObj.setInteractive({ useHandCursor: true });
        if (btnObj.width && btnObj.height) {
          btnObj.setSize(
            Math.max(btnObj.width, 180),
            Math.max(btnObj.height, 48)
          );
          if (btnObj.input?.hitArea) {
            btnObj.input.hitArea.setTo(0, 0, btnObj.width, btnObj.height);
          }
        }

        let triggered = false;
        const activateButton = () => {
          if (triggered) return;
          triggered = true;
          this.selectedIndex = index;
          this.updateSelectionVisuals();
          this.tweens.add({
            targets: btnObj,
            scale: baseScale * 0.94,
            duration: 60,
            yoyo: true,
            onComplete: () => def.action(),
          });
        };

        btnObj.on('pointerover', () => {
          this.selectedIndex = index;
          this.updateSelectionVisuals();
        });
        btnObj.on('pointerdown', activateButton);
        btnObj.on('pointerup', activateButton);
      } else {
        btnObj.setAlpha(0.42);
        if (btnObj.setTint) {
          btnObj.setTint(0x9a9a9a);
        }
      }

      this.menuItems.push({
        obj: btnObj,
        baseScale,
        enabled: def.enabled,
        action: def.action,
      });
    });

    if (!this.hasSaveData) {
      this.add
        .text(width / 2, startY + buttonDefs.length * gapY - 12, 'ยังไม่มีข้อมูลการเล่นก่อนหน้า (กด "เริ่มเกมใหม่" เพื่อเริ่มต้น)', {
          fontFamily: 'Prompt, sans-serif',
          fontSize: '14px',
          color: '#f5ecff',
          stroke: '#231938',
          strokeThickness: 4,
        })
        .setOrigin(0.5)
        .setResolution(dpr);
    }

    this.updateSelectionVisuals();

    this.input.keyboard?.on('keydown-UP', () => this.moveSelection(-1));
    this.input.keyboard?.on('keydown-W', () => this.moveSelection(-1));
    this.input.keyboard?.on('keydown-DOWN', () => this.moveSelection(1));
    this.input.keyboard?.on('keydown-S', () => this.moveSelection(1));
    this.input.keyboard?.on('keydown-ENTER', () => this.triggerSelected());
    this.input.keyboard?.on('keydown-SPACE', () => this.triggerSelected());
  }

  moveSelection(step) {
    const total = this.menuItems.length;
    for (let i = 1; i <= total; i++) {
      const nextIdx = (this.selectedIndex + step * i + total) % total;
      if (this.menuItems[nextIdx]?.enabled) {
        this.selectedIndex = nextIdx;
        this.updateSelectionVisuals();
        break;
      }
    }
  }

  updateSelectionVisuals() {
    this.menuItems.forEach((item, idx) => {
      if (!item.enabled) return;
      const isSelected = idx === this.selectedIndex;
      this.tweens.add({
        targets: item.obj,
        scale: isSelected ? item.baseScale * 1.06 : item.baseScale,
        duration: 120,
        ease: 'Quad.easeOut',
      });
      if (item.obj.clearTint && item.obj.setTint) {
        if (isSelected) {
          item.obj.setTint(0xffffff);
        } else {
          item.obj.setTint(0xe8e2f5);
        }
      }
    });
  }

  triggerSelected() {
    const current = this.menuItems[this.selectedIndex];
    if (current && current.enabled) {
      current.action();
    }
  }

  startNewGame() {
    try {
      window.chromaUI?.save?.reset?.();
    } catch (_) {}

    if (this.scene.get('CutsceneScene')) {
      this.scene.start('CutsceneScene');
    } else if (this.scene.get('CharacterSelectScene')) {
      this.scene.start('CharacterSelectScene');
    } else if (this.scene.get('World')) {
      this.scene.start('World');
    } else if (this.scene.get('GameScene')) {
      this.scene.start('GameScene');
    }
  }

  continueGame() {
    if (!this.hasSaveData) return;
    if (this.scene.get('World')) {
      this.scene.start('World');
    } else if (this.scene.get('GameScene')) {
      this.scene.start('GameScene');
    }
  }

  exitGame() {
    try {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    } catch (_) {}

    const { width, height } = this.scale;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const overlay = this.add.rectangle(width / 2, height / 2, width, height, 0x0e0c1a, 0.92).setDepth(100);
    const title = this.add
      .text(width / 2, height / 2 - 24, 'ขอบคุณที่ร่วมผจญภัยใน CHROMA: The Lost Colors', {
        fontFamily: 'Prompt, sans-serif',
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#ffffff',
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setResolution(dpr);

    const sub = this.add
      .text(width / 2, height / 2 + 22, 'สามารถปิดหน้าต่างนี้ได้ทันที หรือแตะหน้าจอเพื่อกลับสู่หน้าหลัก', {
        fontFamily: 'Prompt, sans-serif',
        fontSize: '15px',
        color: '#cbbbe2',
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setResolution(dpr);

    overlay.setInteractive({ useHandCursor: true });
    overlay.on('pointerdown', () => {
      overlay.destroy();
      title.destroy();
      sub.destroy();
    });

    try {
      window.close();
    } catch (_) {}
  }
}