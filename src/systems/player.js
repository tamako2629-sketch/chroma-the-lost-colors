const WALK_SPRITE_MALE_URL =
  'https://lh3.googleusercontent.com/d/1v_Ih752pXKxz-nK_mbi_TbXv9pxdft_N';
const WALK_SPRITE_FEMALE_URL =
  'https://lh3.googleusercontent.com/d/1f9Nr3vuyEJDcov7_nMvSfBZVaTLsPeYX';

// ตั้งค่าตาราง Sprite Sheet (3 คอลัมน์ x 4 แถว สำหรับเดิน 4 ทิศทาง)
const SPRITE_GRID_CONFIG = {
  male: { cols: 3, rows: 4 },
  female: { cols: 3, rows: 4 },
};

export class PlayerSystem {
  constructor(scene, x, y, character = null) {
    this.scene = scene;
    this.character = character;
    this.speed = 175;
    this.walkTime = 0;
    this.facing = 'down';

    this.isFemale = this.detectIsFemale(character);
    this.genderKey = this.isFemale ? 'female' : 'male';
    this.hasSpriteSheet = false;
    this.sheetCols = 1;
    this.sheetRows = 1;
    this.totalFrames = 1;
    this.animFrameTimer = 0;
    this.animFrameIndex = 0;

    const fallbackKey = this.createFallbackAdventurerTexture(scene, character);
    this.sprite = scene.physics.add.sprite(x, y, fallbackKey);
    this.sprite.setDepth(8);
    this.sprite.setCollideWorldBounds(true);

    // เงาใต้เท้าให้ตัวละครดูยืนติดพื้นไม่ลอย
    this.groundShadow = scene.add
      .ellipse(x, y + 20, 22, 8, 0x2d422c, 0.35)
      .setDepth(7);

    this.sprite.body.setSize(18, 14);
    this.sprite.body.setOffset(7, 20);

    this.loadGenderWalkSprite();
  }

  detectIsFemale(character) {
    if (!character) return false;
    if (typeof character === 'string') {
      const val = character.trim().toLowerCase();
      return ['female', 'solis', 'girl', 'woman', 'f'].includes(val);
    }
    const genderVal = String(character.gender || '').trim().toLowerCase();
    const idVal = String(character.id || '').trim().toLowerCase();
    return (
      ['female', 'girl', 'woman', 'f'].includes(genderVal) ||
      ['solis', 'female'].includes(idVal)
    );
  }

  // เก็บขอบขาว/ขอบฝ้า และจัดแต่ละเฟรมให้ตรงกลางช่อง ไม่ให้เฟรมข้างๆ โผล่มาซ้อน
  buildNormalizedSheetCanvas(img, cols, rows) {
    const srcCanvas = document.createElement('canvas');
    srcCanvas.width = img.width;
    srcCanvas.height = img.height;
    const srcCtx = srcCanvas.getContext('2d');
    srcCtx.imageSmoothingEnabled = false;
    srcCtx.drawImage(img, 0, 0);

    const imgData = srcCtx.getImageData(0, 0, srcCanvas.width, srcCanvas.height);
    const data = imgData.data;

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      if (a === 0) continue;

      const isLightEdge = r >= 210 && g >= 210 && b >= 210;
      if (a < 160 && isLightEdge) {
        data[i + 3] = 0;
      } else if (a < 215 && isLightEdge) {
        data[i + 3] = Math.round(a * 0.2);
      } else if (a < 95) {
        data[i + 3] = 0;
      }
    }
    srcCtx.putImageData(imgData, 0, 0);

    const cellW = Math.floor(img.width / cols);
    const cellH = Math.floor(img.height / rows);

    // หาขอบเขตพิกเซลจริงของตัวละครในแต่ละช่องเพื่อจัดกึ่งกลางให้เท่ากันทุกเฟรม
    let maxBoxW = 1;
    let maxBoxH = 1;
    const boxes = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = c * cellW;
        const cy = r * cellH;
        const cData = srcCtx.getImageData(cx, cy, cellW, cellH).data;

        let minX = cellW;
        let maxX = -1;
        let minY = cellH;
        let maxY = -1;

        for (let py = 0; py < cellH; py++) {
          for (let px = 0; px < cellW; px++) {
            const alpha = cData[(py * cellW + px) * 4 + 3];
            if (alpha > 40) {
              if (px < minX) minX = px;
              if (px > maxX) maxX = px;
              if (py < minY) minY = py;
              if (py > maxY) maxY = py;
            }
          }
        }

        if (maxX >= minX && maxY >= minY) {
          const bw = maxX - minX + 1;
          const bh = maxY - minY + 1;
          maxBoxW = Math.max(maxBoxW, bw);
          maxBoxH = Math.max(maxBoxH, bh);
          boxes.push({ cx, cy, minX, maxX, minY, maxY, bw, bh, empty: false });
        } else {
          boxes.push({ cx, cy, empty: true });
        }
      }
    }

    const padX = 6;
    const padY = 6;
    const outFrameW = maxBoxW + padX * 2;
    const outFrameH = maxBoxH + padY * 2;

    const outCanvas = document.createElement('canvas');
    outCanvas.width = outFrameW * cols;
    outCanvas.height = outFrameH * rows;
    const outCtx = outCanvas.getContext('2d');
    outCtx.imageSmoothingEnabled = false;

    boxes.forEach((box, idx) => {
      if (box.empty) return;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const destX = col * outFrameW + Math.floor((outFrameW - box.bw) / 2);
      const destY = row * outFrameH + (outFrameH - padY - box.bh);

      outCtx.drawImage(
        srcCanvas,
        box.cx + box.minX,
        box.cy + box.minY,
        box.bw,
        box.bh,
        destX,
        destY,
        box.bw,
        box.bh
      );
    });

    return {
      canvas: outCanvas,
      frameW: outFrameW,
      frameH: outFrameH,
    };
  }

  loadGenderWalkSprite() {
    const texKey = `chroma_player_walk_${this.genderKey}_norm_v1`;
    const url = this.isFemale ? WALK_SPRITE_FEMALE_URL : WALK_SPRITE_MALE_URL;

    if (this.scene.textures.exists(texKey)) {
      this.applyLoadedTexture(texKey);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!this.scene || !this.scene.textures || !this.sprite || !this.sprite.active) {
        return;
      }
      const cfg = SPRITE_GRID_CONFIG[this.genderKey] || {};
      const cols = cfg.cols || 3;
      const rows = cfg.rows || 4;
      const built = this.buildNormalizedSheetCanvas(img, cols, rows);

      if (!this.scene.textures.exists(texKey)) {
        const tex = this.scene.textures.addSpriteSheet(texKey, built.canvas, {
          frameWidth: built.frameW,
          frameHeight: built.frameH,
        });
        if (tex) {
          tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
          tex._customCols = cols;
          tex._customRows = rows;
          tex._customFrameW = built.frameW;
          tex._customFrameH = built.frameH;
        }
      }
      this.applyLoadedTexture(texKey);
    };
    img.onerror = () => {
      console.warn(`โหลดภาพเดินตัวละคร (${this.genderKey}) ไม่สำเร็จ`);
    };
    img.src = url;
  }

  applyLoadedTexture(texKey) {
    const tex = this.scene.textures.get(texKey);
    if (!tex) return;

    const cols = tex._customCols || 3;
    const rows = tex._customRows || 4;
    const frameW = tex._customFrameW || Math.floor((tex.getSourceImage()?.width || 96) / cols);
    const frameH = tex._customFrameH || Math.floor((tex.getSourceImage()?.height || 128) / rows);

    this.hasSpriteSheet = cols > 1 || rows > 1;
    this.sheetCols = cols;
    this.sheetRows = rows;
    this.totalFrames = cols * rows;

    const idleCol = cols === 3 ? 1 : 0;
    this.sprite.setTexture(texKey, idleCol);
    this.fitSpriteScale(frameW, frameH);
  }

  fitSpriteScale(frameW, frameH) {
    const targetHeight = 46;
    const scale = targetHeight / frameH;
    this.sprite.setScale(scale);

    const bodyW = Math.max(14, Math.round(frameW * 0.42));
    const bodyH = Math.max(12, Math.round(frameH * 0.26));
    this.sprite.body.setSize(bodyW, bodyH);
    this.sprite.body.setOffset(
      Math.round((frameW - bodyW) / 2),
      Math.round(frameH - bodyH - 2)
    );
  }

  createFallbackAdventurerTexture(scene, character = null) {
    const key = `chroma_adventurer_16bit_${this.genderKey}`;
    if (scene.textures.exists(key)) return key;

    const [capeLeft, capeMid, capeRight] = character?.capeColors || (this.isFemale
      ? ['#f472b6', '#e879f9', '#fde047']
      : ['#60a5fa', '#38bdf8', '#c084fc']);

    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 36;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const px = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    px(7, 32, 18, 3, 'rgba(52, 92, 54, 0.45)');
    px(9, 27, 5, 5, '#473345');
    px(10, 28, 3, 3, this.isFemale ? '#a855f7' : '#7a5248');
    px(18, 27, 5, 5, '#473345');
    px(19, 28, 3, 3, this.isFemale ? '#a855f7' : '#7a5248');

    if (this.isFemale) {
      px(10, 25, 4, 3, '#ffe0c4');
      px(18, 25, 4, 3, '#ebbe99');
      px(8, 22, 16, 4, '#6d28d9');
      px(9, 23, 14, 2, '#a855f7');
    } else {
      px(10, 24, 4, 4, '#3b5278');
      px(18, 24, 4, 4, '#2d4061');
    }

    px(9, 17, 14, 7, '#3b2e3d');
    px(10, 18, 12, 5, '#fff8eb');
    px(18, 18, 4, 5, '#e6d8c5');

    px(7, 16, 18, 3, '#3b2e3d');
    px(8, 17, 5, 2, capeLeft);
    px(13, 17, 6, 2, capeMid);
    px(19, 17, 5, 2, capeRight);

    px(10, 22, 12, 2, '#5c3c2e');
    px(15, 22, 2, 2, this.isFemale ? '#f472b6' : '#38bdf8');

    px(6, 19, 3, 6, '#3b2e3d');
    px(7, 20, 2, 4, '#ffd7b5');
    px(23, 19, 3, 6, '#3b2e3d');
    px(23, 20, 2, 4, '#e5b38c');

    px(8, 5, 16, 13, '#3b2e3d');
    px(9, 6, 14, 11, '#ffe0c4');
    px(20, 6, 3, 11, '#ebbe99');

    px(11, 11, 2, 3, '#2d2438');
    px(11, 11, 1, 1, '#ffffff');
    px(19, 11, 2, 3, '#2d2438');
    px(19, 11, 1, 1, '#ffffff');
    px(10, 14, 2, 1, '#ff9eb5');
    px(20, 14, 2, 1, '#ff9eb5');

    if (this.isFemale) {
      px(8, 3, 16, 5, '#581c87');
      px(9, 4, 14, 3, '#ec4899');
      px(10, 4, 7, 2, '#f9a8d4');
      px(6, 7, 3, 12, '#db2777');
      px(23, 7, 3, 12, '#be185d');
    } else {
      px(8, 3, 16, 5, '#2b1e2e');
      px(9, 4, 14, 3, '#5c4033');
      px(10, 4, 7, 2, '#85604d');
      px(8, 7, 2, 5, '#4a3226');
      px(22, 7, 2, 5, '#38251c');
    }

    const tex = scene.textures.addCanvas(key, canvas);
    tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    return key;
  }

  update(keys) {
    let vx = 0;
    let vy = 0;

    if (keys.left?.isDown || keys.a?.isDown) vx -= 1;
    if (keys.right?.isDown || keys.d?.isDown) vx += 1;
    if (keys.up?.isDown || keys.w?.isDown) vy -= 1;
    if (keys.down?.isDown || keys.s?.isDown) vy += 1;

    if (vx !== 0 && vy !== 0) {
      const inv = 1 / Math.SQRT2;
      vx *= inv;
      vy *= inv;
    }

    this.sprite.setVelocity(vx * this.speed, vy * this.speed);

    if (this.groundShadow && this.sprite) {
      this.groundShadow.setPosition(this.sprite.x, this.sprite.y + 20);
    }

    const moving = vx !== 0 || vy !== 0;
    if (moving) {
      if (Math.abs(vx) > Math.abs(vy)) {
        this.facing = vx < 0 ? 'left' : 'right';
      } else {
        this.facing = vy < 0 ? 'up' : 'down';
      }

      if (this.hasSpriteSheet && this.sheetRows > 1 && this.sheetCols > 1) {
        const dirRowMap = { down: 0, left: 1, right: 2, up: 3 };
        const row = dirRowMap[this.facing] ?? 0;
        const walkSequence = this.sheetCols === 3 ? [0, 1, 2, 1] : [0, 1, 2, 3];
        this.animFrameTimer += 1;
        if (this.animFrameTimer >= 7) {
          this.animFrameTimer = 0;
          this.animFrameIndex = (this.animFrameIndex + 1) % walkSequence.length;
        }
        const col = walkSequence[this.animFrameIndex] % this.sheetCols;
        this.sprite.setFlipX(false);
        this.sprite.setAngle(0);
        this.sprite.setFrame(row * this.sheetCols + col);
      } else {
        this.walkTime += 0.22;
        this.sprite.y += Math.sin(this.walkTime * 2) * 0.55;
        this.sprite.setAngle(Math.sin(this.walkTime) * 3.2);
        if (this.facing === 'left') this.sprite.setFlipX(true);
        else if (this.facing === 'right') this.sprite.setFlipX(false);
      }
    } else {
      this.walkTime = 0;
      this.animFrameTimer = 0;
      this.animFrameIndex = 0;
      this.sprite.setAngle(0);
      if (this.hasSpriteSheet && this.sheetRows > 1 && this.sheetCols > 1) {
        const dirRowMap = { down: 0, left: 1, right: 2, up: 3 };
        const row = dirRowMap[this.facing] ?? 0;
        const idleCol = this.sheetCols === 3 ? 1 : 0;
        this.sprite.setFrame(row * this.sheetCols + idleCol);
      }
    }
  }
}