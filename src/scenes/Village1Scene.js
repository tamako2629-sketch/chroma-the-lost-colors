export const VILLAGE1_OPENING_CONFIG = {
    villageTitle: 'หมู่บ้านปริซึมที่หม่นหมอง',
    welcomeBannerText:
      'หมู่บ้านปริซึมที่หม่นหมอง — สีสันรอบกายเริ่มเลือนหาย ลองเดินเข้าไปพูดคุยกับ "ลูมิแอร์" เอลว์ผู้นำหมู่บ้านที่อยู่ใกล้ๆ ดูสิ',
    afterTalkBannerText:
      'ลูมิแอร์ได้เล่าเรื่องภาษาของสีให้ฟังแล้ว — เตรียมพร้อมรับภารกิจแรกของหมู่บ้านปริซึมได้เลย',
    speakerName: 'ลูมิแอร์ · ผู้เฒ่าแห่งหมู่บ้าน',
    portraitUrl:
      'https://drive.google.com/file/d/1Cb8TXOMr_cBm_2V0AzYg_ZYyCb-xjW4y/view?usp=sharing',
    frameUrl:
      'https://drive.google.com/file/d/1NPRHTLEddsYa4FEH6LmdVtTA68mXVse_/view?usp=sharing',
    choiceButtonUrl:
      'https://drive.google.com/file/d/19bf8wOj3PCQHYTKvNUrPG8vd-kPmT82O/view?usp=sharing',
    openingLines: [
      'ยินดีต้อนรับสู่หมู่บ้านปริซึมนะ ผู้กอบกู้... เธอมาถึงได้ถูกเวลาพอดีเลย ตอนที่ท้องฟ้าและกำแพงบ้านกำลังลืมวิธีหายใจด้วยสีสัน',
      'รู้ไหมว่าในโลกใบนี้ "สี" ไม่ใช่แค่สิ่งที่ตาเห็น แต่มันคือภาษาของอารมณ์ที่คอยกระซิบเล่าเรื่องราวแทนคำพูด — บางสีปลุกหัวใจให้ตื่นตัว บางสีโอบกอดให้สงบลง',
      'แต่น่าเสียดาย... ตอนนี้หมอกสีหม่นกำลังกลืนกินความชัดของสีไปทีละนิด แม้แต่สไลม์ตัวเล็กๆ รอบหมู่บ้านก็ยังซึมซับความหม่นหมองนั้นเอาไว้',
      'ถ้าเธออยากเปิดประตูสู่หมู่บ้านถัดไป ลองเดินสำรวจและไขความลับของสีในหมู่บ้านนี้ให้ครบก่อนสิ... ส่วนฉัน จะคอยมองดูอยู่ตรงนี้ เฝ้าดูว่าเธอจะไปได้ไกลแค่ไหน',
    ],
    interactDistance: 95,
  };
  
  function extractDriveId(url) {
    if (!url) return null;
    const match =
      url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    return match ? match[1] : null;
  }
  
  function getCandidateUrls(url) {
    if (!url) return [];
    const id = extractDriveId(url);
    if (!id) return [url];
    return [
      `https://lh3.googleusercontent.com/d/${id}=s0`,
      `https://drive.google.com/thumbnail?id=${id}&sz=w2000`,
      `https://drive.google.com/uc?export=view&id=${id}`,
    ];
  }
  
  export class Village1Scene extends Phaser.Scene {
    constructor() {
      super('Village1');
      this.isDialogueOpen = false;
      this.lineIndex = 0;
      this.hasCompletedOpeningTalk = false;
      this.loadingKeys = new Set();
    }
  
    init(data) {
      this.selectedCharacter = data?.character || null;
      this.isDialogueOpen = false;
      this.lineIndex = 0;
      this.hasCompletedOpeningTalk = false;
    }
  
    preload() {
      this.load.setCORS('anonymous');
  
      const assets = [
        ['v1_lumiere_portrait', VILLAGE1_OPENING_CONFIG.portraitUrl],
        ['v1_dialogue_frame', VILLAGE1_OPENING_CONFIG.frameUrl],
        ['v1_choice_btn', VILLAGE1_OPENING_CONFIG.choiceButtonUrl],
      ];
  
      assets.forEach(([key, url]) => {
        const urls = getCandidateUrls(url);
        if (urls[0] && !this.textures.exists(key)) {
          this.load.image(key, urls[0]);
        }
      });
    }
  
    create() {
      const hudEl = document.querySelector('.hud');
      if (hudEl) hudEl.style.display = 'none';
  
      const { width, height } = this.scale;
      this.cameras.main.setBackgroundColor('#241c38');
      this.cameras.main.fadeIn(260, 22, 16, 38);
  
      this.drawVillageGround(width, height);
      this.createLumiereNpc(width * 0.62, height * 0.56);
      this.createPlayer(width * 0.32, height * 0.58);
      this.createTopBanner(width, VILLAGE1_OPENING_CONFIG.welcomeBannerText);
      this.createDialogueUI(width, height);
      this.bindControls();
      this.ensureTextures();
  
      this.scale.on('resize', () => {
        if (this.scene.isActive('Village1')) {
          this.scene.restart({ character: this.selectedCharacter });
        }
      });
    }
  
    isTextureReady(key) {
      return Boolean(
        this.textures &&
          this.textures.exists(key) &&
          this.textures.get(key).key !== '__MISSING'
      );
    }
  
    ensureTextures() {
      const list = [
        ['v1_lumiere_portrait', VILLAGE1_OPENING_CONFIG.portraitUrl],
        ['v1_dialogue_frame', VILLAGE1_OPENING_CONFIG.frameUrl],
        ['v1_choice_btn', VILLAGE1_OPENING_CONFIG.choiceButtonUrl],
      ];
  
      list.forEach(([key, url]) => {
        if (!url || this.isTextureReady(key)) return;
        this.loadImageFallback(key, getCandidateUrls(url), () => {
          if (key === 'v1_dialogue_frame' || key === 'v1_choice_btn') {
            this.rebuildDialogueBox();
          }
        });
      });
    }
  
    loadImageFallback(key, urls, onReady) {
      if (!urls?.length || this.isTextureReady(key) || this.loadingKeys.has(key)) {
        return;
      }
      this.loadingKeys.add(key);
      let idx = 0;
  
      const tryLoad = () => {
        if (idx >= urls.length || !this.scene || !this.scene.isActive('Village1')) {
          this.loadingKeys.delete(key);
          return;
        }
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          this.loadingKeys.delete(key);
          if (this.textures && !this.isTextureReady(key)) {
            if (this.textures.exists(key)) this.textures.remove(key);
            this.textures.addImage(key, img);
          }
          onReady?.();
        };
        img.onerror = () => {
          idx += 1;
          tryLoad();
        };
        img.src = urls[idx];
      };
  
      tryLoad();
    }
  
    makeText(x, y, text, style = {}) {
      const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.5), 2);
      const t = this.add.text(x, y, text, {
        fontFamily: "'Prompt', sans-serif",
        ...style,
      });
      t.setResolution(dpr);
      return t;
    }
  
    drawVillageGround(width, height) {
      // พื้นลานหมู่บ้านปริซึมที่เริ่มซีดจาง
      this.add.rectangle(width / 2, height / 2, width, height, 0x2b2242).setDepth(1);
      this.add.ellipse(width / 2, height * 0.58, width * 0.72, height * 0.44, 0x43385e, 0.75).setDepth(2);
  
      // ตกแต่งบ้าน/เสาไฟจำลองฉากเปิดรอบลาน (ยังไม่ใส่เควสต์ย่อย)
      for (let i = 0; i < 4; i += 1) {
        const hx = width * (0.18 + i * 0.21);
        const hy = height * 0.24;
        this.add.rectangle(hx, hy, 96, 68, 0x3b3154, 0.95).setStrokeStyle(1.5, 0x9ca3af, 0.45).setDepth(3);
        this.add.triangle(hx - 54, hy - 34, hx, hy - 68, hx + 54, hy - 34, 0x524670, 0.95).setDepth(3);
      }
  
      this.makeText(24, height - 34, 'เดิน: WASD / ลูกศร   |   คุยกับลูมิแอร์: กด E / Space หรือคลิกตัวละคร', {
        fontSize: '13px',
        color: '#ddd6fe',
      }).setDepth(10);
    }
  
    createLumiereNpc(x, y) {
      this.lumierePos = { x, y };
      const shadow = this.add.ellipse(x, y + 24, 52, 16, 0x0f0a1f, 0.55).setDepth(4);
      const body = this.add.circle(x, y, 22, 0xc4b5fd, 1).setStrokeStyle(2, 0xfde68a, 0.9).setDepth(5);
      const hair = this.add.ellipse(x, y - 10, 32, 18, 0xf3e8ff, 1).setDepth(6);
      const nameTag = this.makeText(x, y - 42, 'ลูมิแอร์ (ผู้นำหมู่บ้าน)', {
        fontSize: '13px',
        fontStyle: '700',
        color: '#fef08a',
        stroke: '#19102e',
        strokeThickness: 4,
      })
        .setOrigin(0.5)
        .setDepth(7);
  
      this.interactPrompt = this.makeText(x, y + 42, '[E] คุยกับลูมิแอร์', {
        fontSize: '12px',
        fontStyle: '700',
        color: '#fffbeb',
        backgroundColor: '#4c1d95',
        padding: { x: 8, y: 4 },
      })
        .setOrigin(0.5)
        .setDepth(8)
        .setVisible(false);
  
      const hitZone = this.add
        .circle(x, y, 36, 0xffffff, 0)
        .setDepth(9)
        .setInteractive({ useHandCursor: true });
  
      hitZone.on('pointerdown', () => {
        if (!this.isDialogueOpen) {
          this.openOpeningDialogue();
        }
      });
  
      this.tweens.add({
        targets: [body, hair],
        y: '-=3',
        duration: 1400,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
  
      return { shadow };
    }
  
    createPlayer(x, y) {
      this.playerShadow = this.add.ellipse(x, y + 22, 44, 14, 0x0f0a1f, 0.55).setDepth(4);
      this.playerBody = this.add.circle(x, y, 20, 0x38bdf8, 1).setStrokeStyle(2, 0xffffff, 0.9).setDepth(6);
      this.playerLabel = this.makeText(x, y - 34, 'ผู้กอบกู้', {
        fontSize: '12px',
        fontStyle: '600',
        color: '#e0f2fe',
        stroke: '#19102e',
        strokeThickness: 3,
      })
        .setOrigin(0.5)
        .setDepth(7);
    }
  
    createTopBanner(width, initialText) {
      const bannerW = Math.min(width - 48, 860);
      const bannerH = 44;
      const bx = width / 2;
      const by = 36;
  
      this.bannerBg = this.add
        .rectangle(bx, by, bannerW, bannerH, 0x170f2b, 0.9)
        .setStrokeStyle(1.5, 0xfde68a, 0.75)
        .setDepth(15);
  
      this.bannerText = this.makeText(bx, by, initialText, {
        fontSize: '13.5px',
        fontStyle: '600',
        color: '#fef9c3',
        wordWrap: { width: bannerW - 28, useAdvancedWrap: true },
      })
        .setOrigin(0.5)
        .setDepth(16);
    }
  
    createDialogueUI(width, height) {
      this.dialogueLayer = this.add.container(0, 0).setDepth(30).setVisible(false);
  
      const dim = this.add.rectangle(width / 2, height / 2, width, height, 0x0d081a, 0.55);
      this.dialogueLayer.add(dim);
  
      this.portraitSprite = this.add
        .image(width * 0.5, height * 0.42, '__MISSING')
        .setVisible(false);
      this.dialogueLayer.add(this.portraitSprite);
  
      this.dialogueBoxHolder = this.add.container(0, 0);
      this.dialogueLayer.add(this.dialogueBoxHolder);
      this.rebuildDialogueBox();
    }
  
    rebuildDialogueBox() {
      if (!this.dialogueBoxHolder) return;
      this.dialogueBoxHolder.removeAll(true);
  
      const { width, height } = this.scale;
      const boxW = Math.min(width - 36, 940);
      const boxH = Math.max(165, Math.min(height * 0.34, 225));
      const boxX = width / 2;
      const boxY = height - boxH / 2 - 16;
  
      if (this.isTextureReady('v1_portrait_bg')) {
        // เผื่ออนาคต
      }
  
      if (this.isTextureReady('v1_lumiere_portrait') && this.portraitSprite) {
        this.portraitSprite.setTexture('v1_lumiere_portrait').setVisible(true);
        const scale = Math.max(width / this.portraitSprite.width, height / this.portraitSprite.height);
        this.portraitSprite.setPosition(width / 2, height / 2).setScale(scale);
      }
  
      if (this.isTextureReady('v1_dialogue_frame')) {
        const frame = this.add.image(boxX, boxY, 'v1_dialogue_frame').setDisplaySize(boxW, boxH);
        this.dialogueBoxHolder.add(frame);
      } else {
        const panel = this.add
          .rectangle(boxX, boxY, boxW, boxH, 0x22163d, 0.96)
          .setStrokeStyle(2, 0xfde68a, 0.9);
        this.dialogueBoxHolder.add(panel);
      }
  
      const speakerPill = this.add
        .rectangle(boxX - boxW * 0.28, boxY - boxH * 0.42, 230, 32, 0x3b1d66, 0.98)
        .setStrokeStyle(1.5, 0xfde68a, 0.9);
      const speakerTxt = this.makeText(
        boxX - boxW * 0.28,
        boxY - boxH * 0.42,
        VILLAGE1_OPENING_CONFIG.speakerName,
        {
          fontSize: '14px',
          fontStyle: '700',
          color: '#fffbeb',
        }
      ).setOrigin(0.5);
      this.dialogueBoxHolder.add([speakerPill, speakerTxt]);
  
      const currentLine = VILLAGE1_OPENING_CONFIG.openingLines[this.lineIndex] || '';
      this.dialogueLineText = this.makeText(
        boxX - boxW * 0.44,
        boxY - boxH * 0.16,
        currentLine,
        {
          fontSize: `${Math.max(14, Math.min(18, Math.round(width * 0.017)))}px`,
          fontStyle: '600',
          color: '#fffaf0',
          stroke: '#23123d',
          strokeThickness: 4,
          wordWrap: { width: boxW * 0.88, useAdvancedWrap: true },
          lineSpacing: 6,
        }
      );
      this.dialogueBoxHolder.add(this.dialogueLineText);
  
      const stepCounter = this.makeText(
        boxX - boxW * 0.44,
        boxY + boxH * 0.34,
        `บทสนทนา ${this.lineIndex + 1} / ${VILLAGE1_OPENING_CONFIG.openingLines.length}`,
        {
          fontSize: '13px',
          color: '#fde68a',
        }
      ).setOrigin(0, 0.5);
      this.dialogueBoxHolder.add(stepCounter);
  
      const btnW = 144;
      const btnH = 38;
      const btnX = boxX + boxW * 0.44 - btnW / 2;
      const btnY = boxY + boxH * 0.34;
      const isLast = this.lineIndex >= VILLAGE1_OPENING_CONFIG.openingLines.length - 1;
      const label = isLast ? 'รับทราบ ✓' : 'ถัดไป ▶';
  
      const btnTxt = this.makeText(btnX, btnY, label, {
        fontSize: '14px',
        fontStyle: '700',
        color: '#ffffff',
      })
        .setOrigin(0.5)
        .setDepth(33);
  
      if (this.isTextureReady('v1_choice_btn')) {
        const btnImg = this.add
          .image(btnX, btnY, 'v1_choice_btn')
          .setDisplaySize(btnW, btnH)
          .setInteractive({ useHandCursor: true });
        btnImg.on('pointerdown', () => this.advanceOpeningLine());
        this.dialogueBoxHolder.add([btnImg, btnTxt]);
      } else {
        const btnRect = this.add
          .rectangle(btnX, btnY, btnW, btnH, 0x6d28d9, 0.98)
          .setStrokeStyle(1.5, 0xfde68a, 0.95)
          .setInteractive({ useHandCursor: true });
        btnRect.on('pointerdown', () => this.advanceOpeningLine());
        this.dialogueBoxHolder.add([btnRect, btnTxt]);
      }
    }
  
    openOpeningDialogue() {
      this.isDialogueOpen = true;
      this.lineIndex = 0;
      this.rebuildDialogueBox();
      this.dialogueLayer.setVisible(true);
    }
  
    advanceOpeningLine() {
      if (this.lineIndex < VILLAGE1_OPENING_CONFIG.openingLines.length - 1) {
        this.lineIndex += 1;
        this.rebuildDialogueBox();
      } else {
        this.closeOpeningDialogue();
      }
    }
  
    closeOpeningDialogue() {
      this.isDialogueOpen = false;
      this.dialogueLayer.setVisible(false);
      this.hasCompletedOpeningTalk = true;
      this.bannerText?.setText(VILLAGE1_OPENING_CONFIG.afterTalkBannerText);
      this.events.emit('village1:openingTalkCompleted');
    }
  
    bindControls() {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.wasd = this.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D,
      });
  
      this.input.keyboard.on('keydown-E', () => {
        if (!this.isDialogueOpen && this.isNearLumiere()) {
          this.openOpeningDialogue();
        }
      });
  
      this.input.keyboard.on('keydown-SPACE', () => {
        if (this.isDialogueOpen) {
          this.advanceOpeningLine();
        } else if (this.isNearLumiere()) {
          this.openOpeningDialogue();
        }
      });
    }
  
    isNearLumiere() {
      if (!this.playerBody || !this.lumierePos) return false;
      return (
        Phaser.Math.Distance.Between(
          this.playerBody.x,
          this.playerBody.y,
          this.lumierePos.x,
          this.lumierePos.y
        ) <= VILLAGE1_OPENING_CONFIG.interactDistance
      );
    }
  
    update(_time, delta) {
      if (this.isDialogueOpen) {
        this.interactPrompt?.setVisible(false);
        return;
      }
  
      const speed = (220 * delta) / 1000;
      let vx = 0;
      let vy = 0;
  
      if (this.cursors?.left.isDown || this.wasd?.left.isDown) vx -= 1;
      if (this.cursors?.right.isDown || this.wasd?.right.isDown) vx += 1;
      if (this.cursors?.up.isDown || this.wasd?.up.isDown) vy -= 1;
      if (this.cursors?.down.isDown || this.wasd?.down.isDown) vy += 1;
  
      if (vx !== 0 && vy !== 0) {
        const inv = 1 / Math.SQRT2;
        vx *= inv;
        vy *= inv;
      }
  
      if (this.playerBody) {
        const { width, height } = this.scale;
        this.playerBody.x = Phaser.Math.Clamp(this.playerBody.x + vx * speed, 36, width - 36);
        this.playerBody.y = Phaser.Math.Clamp(this.playerBody.y + vy * speed, 95, height - 54);
        this.playerShadow.setPosition(this.playerBody.x, this.playerBody.y + 22);
        this.playerLabel.setPosition(this.playerBody.x, this.playerBody.y - 34);
      }
  
      this.interactPrompt?.setVisible(this.isNearLumiere());
    }
  }