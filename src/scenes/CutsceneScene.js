export class CutsceneScene extends Phaser.Scene {
  constructor() {
    super('CutsceneScene');
    this.pulseTween = null;
  }

  init() {
    this.stepIndex = 0;
    this.slides = [
      {
        title: 'คัตซีนที่ 1 / 3',
        text: 'กาลครั้งหนึ่ง โลก Chroma เคยเปล่งประกายด้วยสีสันแห่งชีวิตทั้งห้า...',
      },
      {
        title: 'คัตซีนที่ 2 / 3',
        text: 'แต่เมื่อพลังสีหม่นเข้าปกคลุม แสงสว่างและสีสันค่อยๆ เลือนหายไปจากผู้คน',
      },
      {
        title: 'คัตซีนที่ 3 / 3',
        text: 'ถึงเวลาที่ผู้กอบกู้คนใหม่จะก้าวออกมาฟื้นฟูสีสันให้กลับคืนมาอีกครั้ง',
      },
    ];
  }

  createCrispText(x, y, text, style = {}) {
    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.25), 2);
    const txt = this.add.text(x, y, text, {
      fontFamily: "'Prompt', sans-serif",
      resolution: dpr,
      ...style,
    });
    if (txt.texture) {
      txt.texture.setFilter(Phaser.Textures.FilterMode.LINEAR);
    }
    return txt;
  }

  goToNextScene() {
    if (this.scene.get('CharacterSelectScene')) {
      this.scene.start('CharacterSelectScene');
    } else if (this.scene.get('CharacterSelect')) {
      this.scene.start('CharacterSelect');
    } else if (this.scene.get('GameScene')) {
      this.scene.start('GameScene');
    }
  }

  create() {
    this.events.once('shutdown', this.cleanup, this);
    this.events.once('destroy', this.cleanup, this);

    const { width, height } = this.scale;
    const boxW = Math.min(width * 0.76, 760);
    const boxH = Math.min(height * 0.48, 340);
    const boxY = height * 0.43;

    // พื้นหลังไล่โทนกรมท่า-ม่วงเข้มรับกับธีมวังคริสตัล
    this.add.rectangle(width / 2, height / 2, width, height, 0x130b26);
    this.add.circle(width / 2, boxY - 30, Math.min(width, height) * 0.28, 0x6d28d9, 0.14);
    this.add.circle(width / 2, boxY - 30, Math.min(width, height) * 0.16, 0x38bdf8, 0.1);

    // เงาเรืองแสงและกรอบกล่องคัตซีน
    const glowBorder = this.add
      .rectangle(width / 2, boxY, boxW + 8, boxH + 8, 0x7e3af2, 0.18)
      .setStrokeStyle(1.5, 0x93c5fd, 0.55);

    this.pulseTween = this.tweens.add({
      targets: glowBorder,
      alpha: { from: 0.75, to: 1 },
      duration: 1600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    this.add
      .rectangle(width / 2, boxY, boxW, boxH, 0x1e113d, 0.94)
      .setStrokeStyle(2.5, 0xfde68a, 0.85);

    // แถบป้ายลำดับคัตซีนด้านบนกล่อง
    this.add
      .rectangle(width / 2, boxY - boxH * 0.5, 220, 34, 0x2d1859, 0.98)
      .setStrokeStyle(1.5, 0xfde68a, 0.9);

    this.slideTitleText = this.createCrispText(
      width / 2,
      boxY - boxH * 0.5,
      '',
      {
        fontSize: '17px',
        fontStyle: '700',
        color: '#fde68a',
        stroke: '#140a29',
        strokeThickness: 3,
      }
    ).setOrigin(0.5);

    this.slideBodyText = this.createCrispText(width / 2, boxY + 12, '', {
      fontSize: '21px',
      fontStyle: '500',
      color: '#fffaf0',
      align: 'center',
      lineSpacing: 10,
      stroke: '#130926',
      strokeThickness: 4,
      wordWrap: { width: boxW - 76 },
    }).setOrigin(0.5);

    this.renderSlide();

    this.addButton(width / 2 - 115, height * 0.82, 'ข้าม', () => {
      this.goToNextScene();
    });

    this.addButton(width / 2 + 115, height * 0.82, 'ถัดไป', () => {
      if (this.stepIndex < this.slides.length - 1) {
        this.stepIndex++;
        this.renderSlide();
      } else {
        this.goToNextScene();
      }
    });
  }

  renderSlide() {
    const current = this.slides[this.stepIndex];
    this.slideTitleText.setText(`✦ ${current.title} ✦`);
    this.slideBodyText.setText(current.text);
  }

  addButton(x, y, label, onClick) {
    const btn = this.add
      .rectangle(x, y, 168, 46, 0x4c3596, 0.96)
      .setStrokeStyle(2, 0xfde68a, 0.88)
      .setInteractive({ useHandCursor: true });

    const txt = this.createCrispText(x, y, label, {
      fontSize: '17px',
      fontStyle: '600',
      color: '#fffaf0',
      stroke: '#190d33',
      strokeThickness: 3,
    }).setOrigin(0.5);

    btn.on('pointerover', () => {
      btn.setFillStyle(0x6d48c7, 1);
      btn.setStrokeStyle(2.5, 0xfef08a, 1);
      txt.setScale(1.04);
    });

    btn.on('pointerout', () => {
      btn.setFillStyle(0x4c3596, 0.96);
      btn.setStrokeStyle(2, 0xfde68a, 0.88);
      txt.setScale(1);
    });

    btn.on('pointerup', onClick);
  }

  cleanup() {
    if (this.pulseTween) {
      this.pulseTween.stop();
      this.pulseTween = null;
    }
    if (this.tweens) {
      this.tweens.killAll();
    }
  }
}