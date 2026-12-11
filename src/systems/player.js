export class PlayerSystem {
  constructor(scene, x, y, character = null) {
    this.scene = scene;
    this.character = character;
    this.speed = 175;
    this.walkTime = 0;
    this.facing = 'down';

    const texKey = this.createAdventurerTexture(scene, character);
    this.sprite = scene.physics.add.sprite(x, y, texKey);
    this.sprite.setDepth(8);
    this.sprite.setCollideWorldBounds(true);

    // ตั้งกล่องฟิสิกส์ให้กระชับบริเวณลำตัวและเท้าเพื่อเดินผ่านทางเดินและช่องว่างได้ลื่นไหล
    this.sprite.body.setSize(18, 16);
    this.sprite.body.setOffset(7, 18);
  }

  createAdventurerTexture(scene, character = null) {
    const variantKey = character?.id || 'default';
    const key = `chroma_adventurer_16bit_${variantKey}`;
    if (scene.textures.exists(key)) return key;

    const [capeLeft, capeMid, capeRight] = character?.capeColors || [
      '#ff9ec7',
      '#ffe37d',
      '#9bd4ff',
    ];

    // วาดกราฟิกพิกเซล 16-bit ขนาด 32x36 พิกเซล (คมชัดระดับพิกเซลอาร์ต)
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 36;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const px = (x, y, w, h, color) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    // เงาใต้เท้า
    px(7, 32, 18, 3, 'rgba(52, 92, 54, 0.45)');

    // รองเท้าบูทนักผจญภัย + เงา
    px(9, 27, 5, 5, '#473345');
    px(10, 28, 3, 3, '#7a5248');
    px(18, 27, 5, 5, '#473345');
    px(19, 28, 3, 3, '#7a5248');

    // กางเกง/ขา
    px(10, 24, 4, 4, '#4d658a');
    px(18, 24, 4, 4, '#3e5273');

    // เสื้อนักผจญภัยสีขาวครีม + ขอบเข้ม
    px(9, 17, 14, 8, '#3b2e3d');
    px(10, 18, 12, 6, '#fff8eb');
    px(18, 18, 4, 6, '#e6d8c5'); // เงาด้านขวาของเสื้อ

    // ผ้าคลุมแห่งสีสัน CHROMA ตามตัวละครที่เลือก
    px(7, 16, 18, 3, '#3b2e3d');
    px(8, 17, 5, 2, capeLeft);
    px(13, 17, 6, 2, capeMid);
    px(19, 17, 5, 2, capeRight);

    // เข็มขัดและอัญมณีสีสันตรงกลาง
    px(10, 23, 12, 2, '#5c3c2e');
    px(15, 23, 2, 2, '#ff7eb6');

    // แขนซ้าย-ขวา
    px(6, 19, 3, 6, '#3b2e3d');
    px(7, 20, 2, 4, '#ffd7b5');
    px(23, 19, 3, 6, '#3b2e3d');
    px(23, 20, 2, 4, '#e5b38c');

    // ศีรษะ + เส้นขอบพิกเซล
    px(8, 5, 16, 13, '#3b2e3d');
    px(9, 6, 14, 11, '#ffe0c4');
    px(20, 6, 3, 11, '#ebbe99'); // เงาด้านขวาของใบหน้า

    // ดวงตาสดใสและแก้มชมพูระเรื่อ
    px(11, 11, 2, 3, '#2d2438');
    px(11, 11, 1, 1, '#ffffff');
    px(19, 11, 2, 3, '#2d2438');
    px(19, 11, 1, 1, '#ffffff');
    px(10, 14, 2, 1, '#ff9eb5');
    px(20, 14, 2, 1, '#ff9eb5');

    // ผมสีน้ำตาลอบอุ่น + ไฮไลท์แสงด้านบน
    px(8, 3, 16, 5, '#3b2e3d');
    px(9, 4, 14, 3, '#7a543e');
    px(10, 4, 7, 2, '#a37558'); // แสงตกกระทบเส้นผม
    px(8, 7, 3, 7, '#6b4834');
    px(21, 7, 3, 7, '#543626');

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
      this.walkTime += 0.22;
      // แอนิเมชันก้าวเดินแบบ 16-bit น่ารักๆ
      this.sprite.y += Math.sin(this.walkTime * 2) * 0.65;
      this.sprite.setAngle(Math.sin(this.walkTime) * 3.5);
      if (this.facing === 'left') this.sprite.setFlipX(true);
      else if (this.facing === 'right') this.sprite.setFlipX(false);
    } else {
      this.walkTime = 0;
      this.sprite.setAngle(0);
    }
  }
}
