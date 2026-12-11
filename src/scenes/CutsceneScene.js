export class CutsceneScene extends Phaser.Scene {
  constructor() {
    super('CutsceneScene');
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
    const txt = this.add.text(x, y, text, {
      fontFamily: "'Prompt', sans-serif",
      resolution: Math.max(window.devicePixelRatio || 1, 2),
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
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, 0x1b1429);

    // กรอบรูป CG ชั่วคราว (รอใส่ภาพคัตซีนทีหลัง)
    this.add
      .rectangle(
        width / 2,
        height * 0.42,
        Math.min(width * 0.72, 680),
        height * 0.44,
        0x2f2347
      )
      .setStrokeStyle(2, 0xb99cff);

    this.slideTitleText = this.createCrispText(width / 2, height * 0.27, '', {
      fontSize: '18px',
      fontStyle: '600',
      color: '#ffe699',
    }).setOrigin(0.5);

    this.slideBodyText = this.createCrispText(width / 2, height * 0.44, '', {
      fontSize: '21px',
      color: '#fff6e5',
      align: 'center',
      wordWrap: { width: Math.min(width * 0.62, 580) },
    }).setOrigin(0.5);

    this.renderSlide();

    this.addButton(width / 2 - 110, height * 0.78, 'ข้าม', () => {
      this.goToNextScene();
    });

    this.addButton(width / 2 + 110, height * 0.78, 'ถัดไป', () => {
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
    this.slideTitleText.setText(current.title);
    this.slideBodyText.setText(current.text);
  }

  addButton(x, y, label, onClick) {
    const btn = this.add
      .rectangle(x, y, 160, 44, 0x593a88, 0.95)
      .setStrokeStyle(2, 0xffe699)
      .setInteractive({ useHandCursor: true });

    this.createCrispText(x, y, label, {
      fontSize: '17px',
      fontStyle: '600',
      color: '#fff6e5',
    }).setOrigin(0.5);

    btn.on('pointerup', onClick);
  }
}