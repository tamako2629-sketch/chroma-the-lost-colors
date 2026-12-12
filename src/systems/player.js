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

    this.sprite.body.setSize(18, 16);
    this.sprite.body.setOffset(7, 18);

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

  loadGenderWalkSprite() {
    const texKey = `chroma_player_walk_${this.genderKey}_v3`;
    const url = this.isFemale ? WALK_SPRITE_FEMALE_URL : WALK_SPRITE_MALE_URL;

    if (this.scene.textures.exists(texKey)) {
      this.applyLoadedTexture(texKey);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (!this.scene || !this.scene.textures || !this.sprite || !this.sprite.active) return;
      if (!this.scene.textures.exists(texKey)) {
        const tex = this.scene.textures.addImage(texKey, img);
        if (tex) tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
      }
      this.applyLoadedTexture(texKey);
    };
    img.onerror = () => {
      console.warn(`โหลดภาพเดินตัวละคร (${this.genderKey}) ไม่สำเร็จ`);
    };
    img.src = url;
  }

  resolveGridSize(w, h) {
    const cfg = SPRITE_GRID_CONFIG[this.genderKey] || {};
    if (cfg.cols && cfg.rows) {
      return { cols: Math.max(1, cfg.cols), rows: Math.max(1, cfg.rows) };
    }

    const ratio = w / h;
    if (Math.abs(ratio - 0.75) < 0.08 && w >= 72 && h >= 96) {
      return { cols: 3, rows: 4 };
    }
    if (Math.abs(ratio - 1.0) < 0.08 && w >= 128 && h >= 128) {
      return { cols: 4, rows: 4 };
    }
    if (ratio >= 2.2 && w > h) {
      return { cols: 4, rows: 1 };
    }
    if (ratio <= 0.45 && h > w) {
      return { cols: 1, rows: 4 };
    }
    return { cols: 1, rows: 1 };
  }

  applyLoadedTexture(texKey) {
    const tex = this.scene.textures.get(texKey);
    const src = tex?.getSourceImage?.();
    if (!src || !src.width || !src.height) return;

    const w = src.width;
    const h = src.height;
    const { cols, rows } = this.resolveGridSize(w, h);

    if (cols > 1 || rows > 1) {
      const sheetKey = `${texKey}_grid_${cols}x${rows}`;
      if (!this.scene.textures.exists(sheetKey)) {
        const frameW = Math.max(1, Math.floor(w / cols));
        const frameH = Math.max(1, Math.floor(h / rows));
        const sheetTex = this.scene.textures.addSpriteSheet(sheetKey, src, {
          frameWidth: frameW,
          frameHeight: frameH,
        });
        if (sheetTex) sheetTex.setFilter(Phaser.Textures.FilterMode.NEAREST);
      }
      this.hasSpriteSheet = true;
      this.sheetCols = cols;
      this.sheetRows = rows;
      this.totalFrames = cols * rows;
      const idleCol = cols === 3 ? 1 : 0;
      this.sprite.setTexture(sheetKey, idleCol);
      this.fitSpriteScale(Math.floor(w / cols), Math.floor(h / rows));
    } else {
      this.hasSpriteSheet = false;
      this.sheetCols = 1;
      this.sheetRows = 1;
      this.totalFrames = 1;
      this.sprite.setTexture(texKey);
      this.fitSpriteScale(w, h);
    }
  }

  fitSpriteScale(frameW, frameH) {
    const targetHeight = 48;
    const scale = targetHeight / frameH;
    this.sprite.setScale(scale);

    const bodyW = Math.max(14, Math.round(frameW * 0.42));
    const bodyH = Math.max(12, Math.round(frameH * 0.28));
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
      } else if (this.hasSpriteSheet && this.totalFrames > 1) {
        this.animFrameTimer += 1;
        if (this.animFrameTimer >= 7) {
          this.animFrameTimer = 0;
          this.animFrameIndex = (this.animFrameIndex + 1) % this.totalFrames;
        }
        this.sprite.setAngle(0);
        this.sprite.setFrame(this.animFrameIndex);
        if (this.facing === 'left') this.sprite.setFlipX(true);
        else if (this.facing === 'right') this.sprite.setFlipX(false);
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
      } else if (this.hasSpriteSheet && this.totalFrames > 1) {
        this.sprite.setFrame(0);
      }
    }
  }
}