export const SUMMON_NPC_CONFIG = {
  speakerName: 'ฟลอเทียน่า',
  portraitUrl:
    'https://drive.google.com/file/d/1Cb8TXOMr_cBm_2V0AzYg_ZYyCb-xjW4y/view?usp=sharing',
  frameUrl:
    'https://drive.google.com/file/d/1NPRHTLEddsYa4FEH6LmdVtTA68mXVse_/view?usp=sharing',
  choiceButtonUrl:
    'https://drive.google.com/file/d/19bf8wOj3PCQHYTKvNUrPG8vd-kPmT82O/view?usp=sharing',
  introLines: [
    {
      text: 'ยินดีที่ได้พบกันนะ ผู้กอบกู้! ฉันชื่อ ฟลอเทียน่า นะ ยินดีที่ได้รู้จักจริงๆ ในที่สุดแสงแห่งดวงจิตของเธอก็ส่องมาถึงวิหารฟากฟ้าแห่งนี้แล้วล่ะ!',
      imageUrl:
        'https://drive.google.com/file/d/1rpKkjBTm0SQIW9m_j-nge6KZNChYep2Z/view?usp=sharing',
    },
    {
      text: 'ฉันเฝ้ารอการมาถึงของเธอมานานเลยนะ... ท่ามกลางผืนฟ้าที่เคยสว่างไสว แต่กลับถูกหมอกสีเทาเข้ามาบดบังจนดูหม่นหมองไปหมด',
      imageUrl:
        'https://drive.google.com/file/d/1X-hmWoruVDt_oUBJBoKRHHvCKGWfVq_6/view?usp=sharing',
    },
    {
      text: 'ทั้ง 5 หมู่บ้าน — รูบิซ่า ซิทริเนีย เวอร์ดีเรีย อะซูเรีย และอเมทิสเทีย — กำลังรอคอยสีสันแห่งชีวิตให้กลับคืนมาอยู่นะรู้ไหม',
      imageUrl:
        'https://drive.google.com/file/d/1gHk_yM8zqqcYG-v0g04LbHbgX0G-wfxJ/view?usp=sharing',
    },
    {
      text: 'พลังในตัวเธอคือประกายแสงน่ารักๆ ที่หมอกสีเทาไม่อาจกลืนกินได้เลย โลกใบนี้ต้องการหัวใจที่กล้าหาญและสดใสแบบเธอที่สุดเลย!',
      imageUrl:
        'https://drive.google.com/file/d/1QDLjqYbI1k2XQ0ZYdE2nwu4qT_H4LXx_/view?usp=sharing',
    },
    {
      text: 'ตั้งสติให้ดีแล้วมารับพลังแห่งสีสันไปด้วยกันนะ... เพราะการผจญภัยครั้งสำคัญของเธอกำลังจะเริ่มขึ้นต่อจากนี้แล้ว!',
      imageUrl:
        'https://drive.google.com/file/d/1BXRRx49EemErUUrC2NAsmuJeabpzqxvM/view?usp=sharing',
    },
  ],
  questionText: 'แล้วเธอละ... พร้อมจุติเพื่อกอบกู้โลกแห่งนี้หรือยัง?',
  questionImageUrl:
    'https://drive.google.com/file/d/1Cb8TXOMr_cBm_2V0AzYg_ZYyCb-xjW4y/view?usp=sharing',
  nextLineButtonLabel: 'ถัดไป ▶',
  hesitateButtonLabel: 'ขอทำใจแป๊บนะ',
  readyButtonLabel: 'พร้อมจุติแล้ว!',
  hesitateReplies: [
    'ไม่เป็นไรเลยนะ... ฟลอเทียน่าเข้าใจดีว่าภารกิจนี้อาจดูยิ่งใหญ่ แต่ปีกแห่งแสงของฉันจะคอยโอบอุ้มเธอไว้เสมอ พร้อมจุติเพื่อกอบกู้โลกแห่งนี้หรือยังจ๊ะ?',
    'ฟังเสียงสายลมสิ... หมู่บ้านทั้ง 5 กำลังรอคอยประกายแสงจากเธออยู่นะ ไม่ต้องกลัวไปหรอก ฉันจะคอยนำทางให้เธอเอง ตกลงพร้อมจุติหรือยังเอ่ย?',
    'คิกๆ ต่อให้เธออยากพักอีกนิด แต่โชคชะตาก็เลือกเธอแล้วล่ะ! มาเถอะผู้กอบกู้ กด "พร้อมจุติแล้ว!" แล้วเริ่มออกเดินทางกันเถอะ!',
  ],
  layout: {
    speakerOffsetX: -0.22,
    speakerOffsetY: -0.36,
    textOffsetX: -0.35,
    textOffsetY: -0.10,
    textWidthRatio: 0.70,
    choiceOffsetX: 0.36,
    choiceOffsetY: 0.28,
    choiceGap: 22,
  },
};

export const INTRO_CUTSCENES = [
  {
    id: 1,
    title: 'ปฐมกาลแห่งแสงสี',
    imageUrl: 'https://lh3.googleusercontent.com/d/1680W94vby9nt0cHrN3OLkd8Oql8Llg5v',
    text: 'นานหลายล้านปีมาแล้ว โลกใบนี้ไม่ได้มีเพียงผืนดินและท้องฟ้า แต่มี "สีสัน" คือลมหายใจแรกของสรรพสิ่ง แสงสีบริสุทธิ์โปรยปรายลงมาจากฟากฟ้า ก่อกำเนิดเป็นดินแดนแห่งสีที่รุ่งเรืองและเปี่ยมด้วยพลังชีวิต',
  },
  {
    id: 2,
    title: 'อาณาจักรแห่งห้าหมู่บ้าน',
    imageUrl: 'https://lh3.googleusercontent.com/d/1xUpkR2_OR-2hFpD3Bxsf_4ZPYKkxSVT0',
    text: 'แสงสีเหล่านั้นได้หล่อเลี้ยงดินแดนจนแตกแขนงออกเป็น 5 หมู่บ้าน ได้แก่ รูบิซ่า ซิทริเนีย เวอร์ดีเรีย อะซูเรีย และอเมทิสเทีย แต่ละแห่งต่างส่องประกายตามเอกลักษณ์ของตน เชื่อมโยงกันเป็นอาณาจักรอันงดงามที่ไม่มีวันเหงา',
  },
  {
    id: 3,
    title: 'วิถีแห่งสีสันและความรื่นรมย์',
    imageUrl: 'https://lh3.googleusercontent.com/d/1GWMPpGE_n3n3P7ijb9t0ndUuv0q9azq1',
    text: 'ตลอดหลายยุคสมัย ทุกหมู่บ้านคือดินแดนที่มีแต่สีสัน ความสุข เสียงดนตรี ความสนุก และความเพลิดเพลิน ผู้คนใช้ชีวิตอยู่ร่วมกับสีเหล่านั้นอย่างกลมกลืน ทุกก้าวเดินคือรอยยิ้ม และทุกค่ำคืนคือความทรงจำอันอบอุ่น',
  },
  {
    id: 4,
    title: 'รอยร้าวในความสงบสุข',
    imageUrl: 'https://lh3.googleusercontent.com/d/1ijztjYh6gX0wkTAA1-zSWgOe57djHlx4',
    text: 'ทว่าความรุ่งเรืองที่ยืนยาวกลับซ่อนรอยร้าวที่ไม่มีใครคาดคิด เมื่อขอบฟ้าเริ่มหม่นหมอง ลมเย็นยะเยือกพัดผ่าน และเงาประหลาดเริ่มคืบคลานเข้ามาเงียบงัน ท่ามกลางความเพลิดเพลินที่ยังไม่ทันจางหาย',
  },
  {
    id: 5,
    title: 'สงครามหมอกสีเทา',
    imageUrl: 'https://lh3.googleusercontent.com/d/1850VR4A-D9E3a9cALE2h2frcw6Of7YNm',
    text: 'แล้วปรากฏการณ์ไม่คาดคิดก็อุบัติขึ้น สงครามหมอกสีเทาโหมกระหน่ำเข้าใส่ทั่วทั้งแผ่นดิน หมอกแห่งความว่างเปล่าดูดกลืนสีสันเหล่านั้นไปจนหมดสิ้น ทิ้งไว้เพียงความเงียบงันและโลกที่ซีดจางจากหมู่บ้านทั้ง 5',
  },
  {
    id: 6,
    title: 'เสียงเรียกก่อนการจุติ',
    imageUrl: 'https://lh3.googleusercontent.com/d/1wWfBPHvLpKqJhn0YpwA1nQ-XhAQEtyHM',
    text: 'เมื่อสีสันสุดท้ายเลือนหาย แสงแห่งความหวังก็ริบหรี่ลงจนแทบดับสูญ แต่ในห้วงลึกของความว่างเปล่า ยังมีประกายแสงหนึ่งรอคอยผู้ที่จะก้าวเข้ามาปลุกสีสันทั้งห้าให้กลับคืนมาอีกครั้ง...',
  },
];

function extractDriveId(url) {
  if (!url) return null;
  const match =
    url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

// สร้างลิงก์สำรองหลายรูปแบบให้เลือกโหลดจนกว่าจะสำเร็จ
function getCandidateUrls(url, maxWidth = 1600) {
  if (!url) return [];
  const id = extractDriveId(url);
  if (!id) return [url];
  return [
    `https://lh3.googleusercontent.com/d/${id}=w${maxWidth}`,
    `https://lh3.googleusercontent.com/d/${id}=s0`,
    `https://drive.google.com/uc?export=view&id=${id}`,
    `https://drive.google.com/thumbnail?id=${id}&sz=w${maxWidth}`,
  ];
}

function normalizeIntroLine(entry) {
  if (typeof entry === 'string') {
    return { text: entry, imageUrl: '' };
  }
  return {
    text: entry?.text || '',
    imageUrl: entry?.imageUrl || '',
  };
}

export class CutsceneScene extends Phaser.Scene {
  constructor() {
    super('CutsceneScene');
    this.currentIndex = 0;
    this.summonLineIndex = 0;
    this.summonChoiceReady = false;
    this.hesitateCount = 0;
    this.nextSceneKey = 'CharacterSelect';
    this.mode = 'story';
    this.loadingKeys = new Set();
    this.activeStoryBgKey = null;
    this.activeSummonBgKey = null;
    this.isTransitioning = false;
  }

  init(data) {
    if (data?.nextScene) {
      this.nextSceneKey = data.nextScene;
    }
    this.currentIndex = 0;
    this.summonLineIndex = 0;
    this.summonChoiceReady = false;
    this.hesitateCount = 0;
    this.mode = 'story';
    this.activeStoryBgKey = null;
    this.activeSummonBgKey = null;
    this.isTransitioning = false;
  }

  preload() {
    this.load.setCORS('anonymous');

    const firstSlide = INTRO_CUTSCENES[0];
    if (firstSlide) {
      const urls = getCandidateUrls(firstSlide.imageUrl, 1600);
      if (urls[0] && !this.textures.exists('intro_sheet_1')) {
        this.load.image('intro_sheet_1', urls[0]);
      }
    }
  }

  create() {
    const hudEl = document.querySelector('.hud');
    if (hudEl) hudEl.style.display = 'none';

    this.cameras.main.setBackgroundColor('#161026');
    this.cameras.main.fadeIn(350, 22, 16, 38);

    this.buildSceneUI();
    this.renderStorySlide(0, true);
    this.startProgressiveBackgroundPreload();

    this.scale.on('resize', () => {
      if (this.scene.isActive('CutsceneScene')) {
        this.rebuildKeepState();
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

  // จัดลำดับคิวใหม่: โหลดภาพของฟลอเทียน่า + กรอบ + ปุ่ม ก่อน แล้วค่อยตามด้วยบทนำ 2-6
  startProgressiveBackgroundPreload() {
    const queue = [];

    (SUMMON_NPC_CONFIG.introLines || []).forEach((item, idx) => {
      const { imageUrl } = normalizeIntroLine(item);
      if (!imageUrl) return;
      const key = `summon_line_bg_${idx + 1}`;
      if (!this.isTextureReady(key)) {
        queue.push({
          key,
          urls: getCandidateUrls(imageUrl, 1600),
          onReady: () => {
            if (this.mode === 'elder' && !this.summonChoiceReady && this.summonLineIndex === idx) {
              this.applySummonBackground(false);
            }
          },
        });
      }
    });

    if (SUMMON_NPC_CONFIG.questionImageUrl && !this.isTextureReady('cutscene_summon_question_bg')) {
      queue.push({
        key: 'cutscene_summon_question_bg',
        urls: getCandidateUrls(SUMMON_NPC_CONFIG.questionImageUrl, 1600),
        onReady: () => {
          if (this.mode === 'elder' && this.summonChoiceReady) {
            this.applySummonBackground(false);
          }
        },
      });
    }

    if (SUMMON_NPC_CONFIG.portraitUrl && !this.isTextureReady('cutscene_summon_portrait')) {
      queue.push({
        key: 'cutscene_summon_portrait',
        urls: getCandidateUrls(SUMMON_NPC_CONFIG.portraitUrl, 1600),
        onReady: () => {
          if (this.mode === 'elder') {
            this.applySummonBackground(false);
          }
        },
      });
    }

    if (!this.isTextureReady('cutscene_summon_frame')) {
      queue.push({
        key: 'cutscene_summon_frame',
        urls: getCandidateUrls(SUMMON_NPC_CONFIG.frameUrl, 1200),
        onReady: () => {
          if (this.mode === 'elder') this.rebuildKeepState();
        },
      });
    }

    if (!this.isTextureReady('cutscene_choice_btn')) {
      queue.push({
        key: 'cutscene_choice_btn',
        urls: getCandidateUrls(SUMMON_NPC_CONFIG.choiceButtonUrl, 512),
        onReady: () => {
          if (this.mode === 'elder') this.rebuildKeepState();
        },
      });
    }

    INTRO_CUTSCENES.forEach((slide, idx) => {
      const key = `intro_sheet_${idx + 1}`;
      if (!this.isTextureReady(key)) {
        queue.push({
          key,
          urls: getCandidateUrls(slide.imageUrl, 1600),
          onReady: () => {
            if (this.mode === 'story' && this.currentIndex === idx) {
              this.applyStoryBackground(idx, false);
            }
          },
        });
      }
    });

    let cursor = 0;
    const concurrency = 2;
    const pumpNext = () => {
      if (!this.scene || !this.scene.isActive('CutsceneScene') || cursor >= queue.length) {
        return;
      }
      const job = queue[cursor++];
      this.loadTextureWithFallback(
        job.key,
        job.urls,
        () => {
          if (typeof job.onReady === 'function') job.onReady();
          pumpNext();
        },
        pumpNext
      );
    };

    for (let i = 0; i < concurrency; i += 1) {
      pumpNext();
    }
  }

  // โหลดภาพพร้อม fallback หลาย URL และลองโหมดไม่บังคับ CORS หากจำเป็น
  loadTextureWithFallback(key, urls, onReady, onFailAll) {
    if (!urls || urls.length === 0 || this.isTextureReady(key)) {
      if (typeof onReady === 'function') onReady();
      return;
    }
    if (this.loadingKeys.has(key)) return;
    this.loadingKeys.add(key);

    let attempt = 0;
    const tryNext = (useCors = true) => {
      if (attempt >= urls.length || !this.scene || !this.scene.isActive('CutsceneScene')) {
        this.loadingKeys.delete(key);
        if (typeof onFailAll === 'function') onFailAll();
        return;
      }

      const img = new Image();
      if (useCors) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        this.loadingKeys.delete(key);
        if (this.textures && !this.isTextureReady(key)) {
          this.textures.addImage(key, img);
        }
        if (typeof onReady === 'function') onReady();
      };
      img.onerror = () => {
        if (useCors) {
          // ลองโหลด URL เดิมแบบไม่ตั้ง crossOrigin เผื่อเซิร์ฟเวอร์ตอบกลับ Header CORS ขาดบางจังหวะ
          tryNext(false);
        } else {
          attempt += 1;
          tryNext(true);
        }
      };
      img.src = urls[attempt];
    };

    tryNext(true);
  }

  rebuildKeepState() {
    const prevMode = this.mode;
    const prevIdx = this.currentIndex;
    this.activeStoryBgKey = null;
    this.activeSummonBgKey = null;
    this.children.removeAll(true);
    this.buildSceneUI();
    if (prevMode === 'elder') {
      this.showElderPrompt(true, true);
    } else {
      this.renderStorySlide(prevIdx, true);
    }
  }

  getCoverScale(obj, width, height) {
    if (!obj || !obj.width || !obj.height) return 1;
    return Math.max(width / obj.width, height / obj.height);
  }

  fitCover(obj, width, height) {
    if (!obj || !obj.width || !obj.height) return 1;
    const scale = this.getCoverScale(obj, width, height);
    obj.setPosition(width / 2, height / 2).setScale(scale);
    return scale;
  }

  crossfadeBackground(frontImg, backImg, texKey, immediate = false) {
    if (!frontImg || !backImg) return;
    const { width, height } = this.scale;

    if (!this.isTextureReady(texKey)) {
      frontImg.setVisible(false);
      backImg.setVisible(false);
      return;
    }

    this.tweens.killTweensOf([frontImg, backImg]);

    if (immediate || !frontImg.visible) {
      backImg.setVisible(false);
      frontImg.setTexture(texKey).setAlpha(1).setVisible(true);
      const baseScale = this.fitCover(frontImg, width, height);
      this.tweens.add({
        targets: frontImg,
        scaleX: baseScale * 1.035,
        scaleY: baseScale * 1.035,
        duration: 7500,
        ease: 'Sine.easeOut',
      });
      return;
    }

    backImg
      .setTexture(frontImg.texture.key)
      .setPosition(frontImg.x, frontImg.y)
      .setScale(frontImg.scaleX, frontImg.scaleY)
      .setAlpha(1)
      .setVisible(true);

    frontImg.setTexture(texKey).setAlpha(0).setVisible(true);
    const targetScale = this.fitCover(frontImg, width, height);

    this.tweens.add({
      targets: frontImg,
      alpha: 1,
      duration: 420,
      ease: 'Cubic.easeOut',
      onComplete: () => {
        backImg.setVisible(false);
      },
    });

    this.tweens.add({
      targets: frontImg,
      scaleX: targetScale * 1.035,
      scaleY: targetScale * 1.035,
      duration: 7500,
      ease: 'Sine.easeOut',
    });
  }

  spawnClickSparkles(x, y) {
    const colors = [0xfde68a, 0xf9a8d4, 0xc4b5fd, 0xffffff];
    for (let i = 0; i < 10; i += 1) {
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 24 + Math.random() * 34;
      const size = 2.5 + Math.random() * 2.5;
      const color = colors[i % colors.length];

      const dot = this.add.circle(x, y, size, color, 1).setDepth(100);

      this.tweens.add({
        targets: dot,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist - 8,
        alpha: 0,
        scale: 0.2,
        duration: 380 + Math.random() * 140,
        ease: 'Cubic.easeOut',
        onComplete: () => dot.destroy(),
      });
    }
  }

  animateDialogueText(textObj) {
    if (!textObj) return;
    this.tweens.killTweensOf(textObj);
    const targetY = textObj.getData('baseY') ?? textObj.y;
    textObj.setData('baseY', targetY);
    textObj.setAlpha(0.15).setY(targetY + 6);
    this.tweens.add({
      targets: textObj,
      alpha: 1,
      y: targetY,
      duration: 260,
      ease: 'Cubic.easeOut',
    });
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

  getCurrentSummonLine() {
    const lines = SUMMON_NPC_CONFIG.introLines || [];
    const replies = SUMMON_NPC_CONFIG.hesitateReplies || [];

    if (this.summonChoiceReady) {
      if (this.hesitateCount > 0 && replies.length > 0) {
        return replies[(this.hesitateCount - 1) % replies.length];
      }
      return SUMMON_NPC_CONFIG.questionText;
    }

    const current = normalizeIntroLine(lines[this.summonLineIndex]);
    return current.text || SUMMON_NPC_CONFIG.questionText;
  }

  // เลือกภาพฉากหลังฟลอเทียน่า + เร่งโหลดทันทีหากยังไม่เสร็จ + มีภาพสำรองไม่ให้หน้าจอดำ
  applySummonBackground(immediate = false) {
    if (!this.summonBgImage || !this.summonBgBackImage) return;
    const lines = SUMMON_NPC_CONFIG.introLines || [];
    const current = normalizeIntroLine(lines[this.summonLineIndex]);
    const lineKey = `summon_line_bg_${this.summonLineIndex + 1}`;

    let desiredKey = null;
    let desiredUrl = null;

    if (this.summonChoiceReady) {
      desiredKey = 'cutscene_summon_question_bg';
      desiredUrl = SUMMON_NPC_CONFIG.questionImageUrl || SUMMON_NPC_CONFIG.portraitUrl;
    } else if (current.imageUrl) {
      desiredKey = lineKey;
      desiredUrl = current.imageUrl;
    } else if (SUMMON_NPC_CONFIG.portraitUrl) {
      desiredKey = 'cutscene_summon_portrait';
      desiredUrl = SUMMON_NPC_CONFIG.portraitUrl;
    }

    if (desiredKey && desiredUrl && !this.isTextureReady(desiredKey)) {
      this.loadTextureWithFallback(desiredKey, getCandidateUrls(desiredUrl, 1600), () => {
        if (this.mode === 'elder') {
          this.applySummonBackground(false);
        }
      });
    }

    // เลือกภาพพร้อมใช้ที่ดีที่สุด (ภาพตรงบทก่อน -> ภาพพอร์ตเทรตฟลอเทียน่า -> ภาพบทนำสุดท้ายเป็น fallback ชั่วคราว)
    let fallbackKey = null;
    if (this.isTextureReady('cutscene_summon_portrait')) {
      fallbackKey = 'cutscene_summon_portrait';
    } else if (this.isTextureReady('intro_sheet_6')) {
      fallbackKey = 'intro_sheet_6';
    }

    const targetKey =
      desiredKey && this.isTextureReady(desiredKey) ? desiredKey : fallbackKey;

    if (!targetKey) {
      this.summonBgImage.setVisible(false);
      this.summonBgBackImage.setVisible(false);
      return;
    }

    if (this.activeSummonBgKey === targetKey && !immediate && this.summonBgImage.visible) {
      return;
    }
    this.activeSummonBgKey = targetKey;
    this.crossfadeBackground(this.summonBgImage, this.summonBgBackImage, targetKey, immediate);
  }

  syncSummonStepState(immediate = false) {
    const showChoices = this.summonChoiceReady;
    this.nextLineGroup?.setVisible(!showChoices);
    this.choiceGroup?.setVisible(showChoices);
    this.applySummonBackground(immediate);

    if (this.elderDialogueText) {
      this.elderDialogueText.setText(this.getCurrentSummonLine());
      if (!immediate) {
        this.animateDialogueText(this.elderDialogueText);
      }
    }
  }

  createAnimatedButton(x, y, w, h, label, isPrimary, onClick) {
    const btnContainer = this.add.container(x, y);

    if (this.isTextureReady('cutscene_choice_btn')) {
      const btnImg = this.add
        .image(0, 0, 'cutscene_choice_btn')
        .setDisplaySize(w, h);
      if (!isPrimary) {
        btnImg.setTint(0xf3e8ff).setAlpha(0.94);
      }
      btnContainer.add(btnImg);
    } else {
      const bg = this.add
        .rectangle(0, 0, w, h, isPrimary ? 0x6d28d9 : 0xfff8eb, 0.96)
        .setStrokeStyle(1.5, isPrimary ? 0xfde68a : 0x7c3aed, 0.95);
      btnContainer.add(bg);
    }

    const txt = this.makeText(0, 0, label, {
      fontSize: isPrimary ? '14px' : '13px',
      fontStyle: '700',
      color: isPrimary ? '#fff9eb' : '#3b2559',
      stroke: isPrimary ? '#2c1452' : '#fffaf2',
      strokeThickness: 3,
    }).setOrigin(0.5);
    btnContainer.add(txt);

    btnContainer.setSize(w, h);
    btnContainer.setInteractive(
      new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h),
      Phaser.Geom.Rectangle.Contains
    );
    if (btnContainer.input) {
      btnContainer.input.cursor = 'pointer';
    }

    btnContainer.on('pointerover', () => {
      this.tweens.add({
        targets: btnContainer,
        scaleX: 1.05,
        scaleY: 1.05,
        duration: 120,
        ease: 'Back.easeOut',
      });
    });

    btnContainer.on('pointerout', () => {
      this.tweens.add({
        targets: btnContainer,
        scaleX: 1,
        scaleY: 1,
        duration: 120,
        ease: 'Sine.easeOut',
      });
    });

    btnContainer.on('pointerdown', () => {
      if (this.isTransitioning) return;
      this.spawnClickSparkles(x, y);

      this.tweens.add({
        targets: btnContainer,
        scaleX: 0.92,
        scaleY: 0.92,
        duration: 75,
        yoyo: true,
        ease: 'Quad.easeOut',
        onComplete: () => {
          onClick();
        },
      });
    });

    return btnContainer;
  }

  buildSceneUI() {
    const { width, height } = this.scale;

    this.storyContainer = this.add.container(0, 0).setDepth(10);

    const storyFallbackBg = this.add
      .rectangle(width / 2, height / 2, width, height, 0x1a1230, 1)
      .setOrigin(0.5);
    this.storyContainer.add(storyFallbackBg);

    this.storyBgBackImage = this.add.image(width / 2, height / 2, '__MISSING').setVisible(false);
    this.storyBgImage = this.add.image(width / 2, height / 2, '__MISSING').setVisible(false);
    this.storyContainer.add([this.storyBgBackImage, this.storyBgImage]);

    const badgeW = 140;
    const badgeH = 34;
    const stepBadgeBg = this.add
      .rectangle(24 + badgeW / 2, 24 + badgeH / 2, badgeW, badgeH, 0x19102e, 0.85)
      .setStrokeStyle(1.5, 0xfde68a, 0.75);
    this.stepLabel = this.makeText(24 + badgeW / 2, 24 + badgeH / 2, 'บทนำ 1 / 6', {
      fontSize: '14px',
      fontStyle: '600',
      color: '#fef08a',
    }).setOrigin(0.5);
    this.storyContainer.add([stepBadgeBg, this.stepLabel]);

    const boxW = Math.min(width - 40, 920);
    const boxH = Math.max(126, Math.min(height * 0.28, 185));
    const boxX = width / 2;
    const boxY = height - boxH / 2 - 18;

    const boxBg = this.add
      .rectangle(boxX, boxY, boxW, boxH, 0x170f2b, 0.88)
      .setStrokeStyle(2, 0xfde68a, 0.75);
    this.storyContainer.add(boxBg);

    this.chapterLabel = this.makeText(
      boxX - boxW / 2 + 20,
      boxY - boxH / 2 + 14,
      '',
      {
        fontSize: '15px',
        fontStyle: '700',
        color: '#ffd97d',
      }
    ).setOrigin(0, 0);
    this.storyContainer.add(this.chapterLabel);

    this.storyText = this.makeText(
      boxX - boxW / 2 + 20,
      boxY - boxH / 2 + 40,
      '',
      {
        fontSize: `${Math.max(14, Math.min(19, Math.round(width * 0.018)))}px`,
        color: '#fffaf0',
        wordWrap: { width: boxW - 40, useAdvancedWrap: true },
        lineSpacing: 5,
      }
    ).setOrigin(0, 0);
    this.storyText.setData('baseY', boxY - boxH / 2 + 40);
    this.storyContainer.add(this.storyText);

    const nextW = 148;
    const nextH = 38;
    const nextX = boxX + boxW / 2 - nextW / 2 - 16;
    const nextY = boxY + boxH / 2 - nextH / 2 - 12;

    const storyNextBtnContainer = this.add.container(nextX, nextY);
    const nextBg = this.add
      .rectangle(0, 0, nextW, nextH, 0x6d28d9, 0.96)
      .setStrokeStyle(1.5, 0xfde68a, 0.95);
    this.nextBtnLabel = this.makeText(0, 0, 'ถัดไป ▶', {
      fontSize: '15px',
      fontStyle: '700',
      color: '#ffffff',
    }).setOrigin(0.5);
    storyNextBtnContainer.add([nextBg, this.nextBtnLabel]);
    storyNextBtnContainer.setSize(nextW, nextH);
    storyNextBtnContainer.setInteractive(
      new Phaser.Geom.Rectangle(-nextW / 2, -nextH / 2, nextW, nextH),
      Phaser.Geom.Rectangle.Contains
    );
    if (storyNextBtnContainer.input) {
      storyNextBtnContainer.input.cursor = 'pointer';
    }

    storyNextBtnContainer.on('pointerover', () => {
      this.tweens.add({
        targets: storyNextBtnContainer,
        scaleX: 1.05,
        scaleY: 1.05,
        duration: 120,
        ease: 'Back.easeOut',
      });
    });

    storyNextBtnContainer.on('pointerout', () => {
      this.tweens.add({
        targets: storyNextBtnContainer,
        scaleX: 1,
        scaleY: 1,
        duration: 120,
        ease: 'Sine.easeOut',
      });
    });

    storyNextBtnContainer.on('pointerdown', () => {
      if (this.isTransitioning) return;
      this.spawnClickSparkles(nextX, nextY);

      this.tweens.add({
        targets: storyNextBtnContainer,
        scaleX: 0.92,
        scaleY: 0.92,
        duration: 75,
        yoyo: true,
        ease: 'Quad.easeOut',
        onComplete: () => {
          if (this.currentIndex < INTRO_CUTSCENES.length - 1) {
            this.renderStorySlide(this.currentIndex + 1, false);
          } else {
            this.transitionToGoddessScene();
          }
        },
      });
    });

    this.storyContainer.add(storyNextBtnContainer);

    this.elderContainer = this.add.container(0, 0).setDepth(20).setVisible(false);

    const elderFallback = this.add
      .rectangle(width / 2, height / 2, width, height, 0x1a1230, 1)
      .setOrigin(0.5);
    this.elderContainer.add(elderFallback);

    this.summonBgBackImage = this.add.image(width / 2, height / 2, '__MISSING').setVisible(false);
    this.summonBgImage = this.add.image(width / 2, height / 2, '__MISSING').setVisible(false);
    this.elderContainer.add([this.summonBgBackImage, this.summonBgImage]);

    const dlgW = Math.min(width - 32, 980);
    const dlgH = Math.max(162, Math.min(height * 0.37, 245));
    const dlgX = width / 2;
    const dlgY = height - dlgH / 2 - 10;

    if (this.isTextureReady('cutscene_summon_frame')) {
      const frameImg = this.add
        .image(dlgX, dlgY, 'cutscene_summon_frame')
        .setDisplaySize(dlgW, dlgH);
      this.elderContainer.add(frameImg);
    } else {
      const frameBox = this.add
        .rectangle(dlgX, dlgY, dlgW, dlgH, 0x22163d, 0.94)
        .setStrokeStyle(2, 0xfde68a, 0.85);
      this.elderContainer.add(frameBox);
    }

    const L = SUMMON_NPC_CONFIG.layout;

    const speakerTag = this.makeText(
      dlgX + dlgW * L.speakerOffsetX,
      dlgY + dlgH * L.speakerOffsetY,
      SUMMON_NPC_CONFIG.speakerName,
      {
        fontSize: '16px',
        fontStyle: '700',
        color: '#fffdf7',
        stroke: '#321654',
        strokeThickness: 5,
      }
    ).setOrigin(0.5);
    this.elderContainer.add(speakerTag);

    const dialogueBaseY = dlgY + dlgH * L.textOffsetY;
    this.elderDialogueText = this.makeText(
      dlgX + dlgW * L.textOffsetX,
      dialogueBaseY,
      this.getCurrentSummonLine(),
      {
        fontSize: `${Math.max(13, Math.min(17.5, Math.round(width * 0.0165)))}px`,
        fontStyle: '600',
        color: '#2b1d42',
        stroke: '#fffaf2',
        strokeThickness: 3,
        wordWrap: { width: dlgW * L.textWidthRatio, useAdvancedWrap: true },
        lineSpacing: 3,
      }
    ).setOrigin(0, 0);
    this.elderDialogueText.setData('baseY', dialogueBaseY);
    this.elderContainer.add(this.elderDialogueText);

    const choiceY = dlgY + dlgH * L.choiceOffsetY;
    const gap = L.choiceGap ?? 22;

    const summonNextW = 140;
    const summonNextH = 40;
    const summonNextX = dlgX + dlgW * L.choiceOffsetX - summonNextW / 2;

    this.nextLineGroup = this.createAnimatedButton(
      summonNextX,
      choiceY,
      summonNextW,
      summonNextH,
      SUMMON_NPC_CONFIG.nextLineButtonLabel,
      true,
      () => {
        const totalLines = (SUMMON_NPC_CONFIG.introLines || []).length;
        if (this.summonLineIndex < totalLines - 1) {
          this.summonLineIndex += 1;
          this.syncSummonStepState(false);
        } else {
          this.summonChoiceReady = true;
          this.hesitateCount = 0;
          this.syncSummonStepState(false);
        }
      }
    );
    this.elderContainer.add(this.nextLineGroup);

    const readyW = 148;
    const hesitateW = 148;
    const choiceH = 40;
    const readyX = dlgX + dlgW * L.choiceOffsetX - readyW / 2;
    const hesitateX = readyX - readyW / 2 - gap - hesitateW / 2;

    const replies = SUMMON_NPC_CONFIG.hesitateReplies;
    const hesitateBtn = this.createAnimatedButton(
      hesitateX,
      choiceY,
      hesitateW,
      choiceH,
      SUMMON_NPC_CONFIG.hesitateButtonLabel,
      false,
      () => {
        const reply = replies[this.hesitateCount % replies.length];
        this.hesitateCount += 1;
        if (this.elderDialogueText) {
          this.elderDialogueText.setText(reply);
          this.animateDialogueText(this.elderDialogueText);
        }
      }
    );

    const readyBtn = this.createAnimatedButton(
      readyX,
      choiceY,
      readyW,
      choiceH,
      SUMMON_NPC_CONFIG.readyButtonLabel,
      true,
      () => {
        this.goToCharacterSelect();
      }
    );

    this.choiceGroup = this.add.container(0, 0, [hesitateBtn, readyBtn]);
    this.elderContainer.add(this.choiceGroup);

    this.syncSummonStepState(true);
  }

  applyStoryBackground(index, immediate = false) {
    const slide = INTRO_CUTSCENES[index];
    if (!slide || !this.storyBgImage) return;

    const texKey = `intro_sheet_${index + 1}`;

    if (this.isTextureReady(texKey)) {
      if (this.activeStoryBgKey === texKey && !immediate && this.storyBgImage.visible) {
        return;
      }
      this.activeStoryBgKey = texKey;
      this.crossfadeBackground(this.storyBgImage, this.storyBgBackImage, texKey, immediate);
    } else {
      this.loadTextureWithFallback(texKey, getCandidateUrls(slide.imageUrl, 1600), () => {
        if (this.mode === 'story' && this.currentIndex === index) {
          this.applyStoryBackground(index, false);
        }
      });
    }
  }

  renderStorySlide(index, immediate = false) {
    this.mode = 'story';
    this.currentIndex = index;
    const slide = INTRO_CUTSCENES[index];
    if (!slide) return;

    this.applyStoryBackground(index, immediate);
    this.stepLabel.setText(`บทนำ ${index + 1} / ${INTRO_CUTSCENES.length}`);
    this.chapterLabel.setText(`✦ ${slide.title}`);
    this.storyText.setText(slide.text);
    if (!immediate) {
      this.animateDialogueText(this.storyText);
    }
    this.nextBtnLabel.setText(
      index === INTRO_CUTSCENES.length - 1 ? 'เข้าสู่เสียงเพรียก ▶' : 'ถัดไป ▶'
    );
  }

  transitionToGoddessScene() {
    if (this.isTransitioning) return;
    this.isTransitioning = true;

    // เร่งโหลดภาพบทแรกของฟลอเทียน่าทันทีก่อนสลับฉาก
    const firstLine = normalizeIntroLine((SUMMON_NPC_CONFIG.introLines || [])[0]);
    if (firstLine.imageUrl && !this.isTextureReady('summon_line_bg_1')) {
      this.loadTextureWithFallback(
        'summon_line_bg_1',
        getCandidateUrls(firstLine.imageUrl, 1600),
        () => {
          if (this.mode === 'elder' && !this.summonChoiceReady && this.summonLineIndex === 0) {
            this.applySummonBackground(false);
          }
        }
      );
    }

    const { width, height } = this.scale;
    const veil = this.add
      .rectangle(width / 2, height / 2, width, height, 0xf5e8ff, 0)
      .setDepth(90);

    this.tweens.add({
      targets: veil,
      alpha: 0.92,
      duration: 300,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        this.showElderPrompt(false, true);
        this.tweens.add({
          targets: veil,
          alpha: 0,
          duration: 420,
          ease: 'Cubic.easeOut',
          onComplete: () => {
            veil.destroy();
            this.isTransitioning = false;
          },
        });
      },
    });
  }

  showElderPrompt(keepProgress, immediate = false) {
    this.mode = 'elder';
    this.activeSummonBgKey = null;
    if (!keepProgress) {
      this.summonLineIndex = 0;
      this.summonChoiceReady = false;
      this.hesitateCount = 0;
    }
    this.storyContainer?.setVisible(false);
    this.elderContainer?.setVisible(true);
    this.syncSummonStepState(immediate);
  }

  goToCharacterSelect() {
    if (this.isTransitioning) return;
    this.isTransitioning = true;

    const candidates = [
      this.nextSceneKey,
      'CharacterSelect',
      'CharacterSelectScene',
      'World',
    ];
    const target = candidates.find((key) => this.scene.manager.keys[key]) || 'CharacterSelect';

    const { width, height } = this.scale;
    const flash = this.add
      .rectangle(width / 2, height / 2, width, height, 0xfff8e7, 0)
      .setDepth(95);

    this.tweens.add({
      targets: flash,
      alpha: 1,
      duration: 360,
      ease: 'Cubic.easeIn',
      onComplete: () => {
        this.scene.start(target);
      },
    });
  }
}