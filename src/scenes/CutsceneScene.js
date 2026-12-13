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
      audioKey: 'vo_flotiana_line_1',
      audioUrl: './line1.mp3',
    },
    {
      text: 'ฉันเฝ้ารอการมาถึงของเธอมานานเลยนะ... ท่ามกลางผืนฟ้าที่เคยสว่างไสว แต่กลับถูกหมอกสีเทาเข้ามาบดบังจนดูหม่นหมองไปหมด',
      imageUrl:
        'https://drive.google.com/file/d/1X-hmWoruVDt_oUBJBoKRHHvCKGWfVq_6/view?usp=sharing',
      audioKey: 'vo_flotiana_line_2',
      audioUrl: './line2.mp3',
    },
    {
      text: 'ทั้ง 5 หมู่บ้าน — รูบิซ่า ซิทริเนีย เวอร์ดีเรีย อะซูเรีย และอเมทิสเทีย — กำลังรอคอยสีสันแห่งชีวิตให้กลับคืนมาอยู่นะรู้ไหม',
      imageUrl:
        'https://drive.google.com/file/d/1gHk_yM8zqqcYG-v0g04LbHbgX0G-wfxJ/view?usp=sharing',
      audioKey: 'vo_flotiana_line_3',
      audioUrl: './line3.mp3',
    },
    {
      text: 'พลังในตัวเธอคือประกายแสงน่ารักๆ ที่หมอกสีเทาไม่อาจกลืนกินได้เลย โลกใบนี้ต้องการหัวใจที่กล้าหาญและสดใสแบบเธอที่สุดเลย!',
      imageUrl:
        'https://drive.google.com/file/d/1QDLjqYbI1k2XQ0ZYdE2nwu4qT_H4LXx_/view?usp=sharing',
      audioKey: 'vo_flotiana_line_4',
      audioUrl: './line4.mp3',
    },
    {
      text: 'ตั้งสติให้ดีแล้วมารับพลังแห่งสีสันไปด้วยกันนะ... เพราะการผจญภัยครั้งสำคัญของเธอกำลังจะเริ่มขึ้นต่อจากนี้แล้ว!',
      imageUrl:
        'https://drive.google.com/file/d/1BXRRx49EemErUUrC2NAsmuJeabpzqxvM/view?usp=sharing',
      audioKey: 'vo_flotiana_line_5',
      audioUrl: './line5.mp3',
    },
  ],
  questionText: 'แล้วเธอละ... พร้อมจุติเพื่อกอบกู้โลกแห่งนี้หรือยัง?',
  questionImageUrl:
    'https://drive.google.com/file/d/1Cb8TXOMr_cBm_2V0AzYg_ZYyCb-xjW4y/view?usp=sharing',
  questionAudioKey: 'vo_flotiana_question',
  questionAudioUrl: './question.mp3',
  nextLineButtonLabel: 'ถัดไป ▶',
  hesitateButtonLabel: 'ขอทำใจแป๊บนะ',
  readyButtonLabel: 'พร้อมจุติแล้ว!',
  hesitateReplies: [
    {
      text: 'ไม่เป็นไรเลยนะ... ฟลอเทียน่าเข้าใจดีว่าภารกิจนี้อาจดูยิ่งใหญ่ แต่ปีกแห่งแสงของฉันจะคอยโอบอุ้มเธอไว้เสมอ พร้อมจุติเพื่อกอบกู้โลกแห่งนี้หรือยังจ๊ะ?',
      audioKey: 'vo_flotiana_hesitate_1',
      audioUrl: './hesitate1.mp3',
    },
    {
      text: 'ฟังเสียงสายลมสิ... หมู่บ้านทั้ง 5 กำลังรอคอยประกายแสงจากเธออยู่นะ ไม่ต้องกลัวไปหรอก ฉันจะคอยนำทางให้เธอเอง ตกลงพร้อมจุติหรือยังเอ่ย?',
      audioKey: 'vo_flotiana_hesitate_2',
      audioUrl: './hesitate2.mp3',
    },
    {
      text: 'คิกๆ ต่อให้เธออยากพักอีกนิด แต่โชคชะตาก็เลือกเธอแล้วล่ะ! มาเถอะผู้กอบกู้ กด "พร้อมจุติแล้ว!" แล้วเริ่มออกเดินทางกันเถอะ!',
      audioKey: 'vo_flotiana_hesitate_3',
      audioUrl: './hesitate3.mp3',
    },
  ],
  layout: {
    speakerOffsetX: -0.18,
    speakerOffsetY: -0.29,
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
    audioKey: 'vo_intro_1',
    audioUrl: './intro1.mp3',
    text: 'นานหลายล้านปีมาแล้ว โลกใบนี้ไม่ได้มีเพียงผืนดินและท้องฟ้า แต่มี "สีสัน" คือลมหายใจแรกของสรรพสิ่ง แสงสีบริสุทธิ์โปรยปรายลงมาจากฟากฟ้า ก่อกำเนิดเป็นดินแดนแห่งสีที่รุ่งเรืองและเปี่ยมด้วยพลังชีวิต',
  },
  {
    id: 2,
    title: 'อาณาจักรแห่งห้าหมู่บ้าน',
    imageUrl: 'https://lh3.googleusercontent.com/d/1xUpkR2_OR-2hFpD3Bxsf_4ZPYKkxSVT0',
    audioKey: 'vo_intro_2',
    audioUrl: './intro2.mp3',
    text: 'แสงสีเหล่านั้นได้หล่อเลี้ยงดินแดนจนแตกแขนงออกเป็น 5 หมู่บ้าน ได้แก่ รูบิซ่า ซิทริเนีย เวอร์ดีเรีย อะซูเรีย และอเมทิสเทีย แต่ละแห่งต่างส่องประกายตามเอกลักษณ์ของตน เชื่อมโยงกันเป็นอาณาจักรอันงดงามที่ไม่มีวันเหงา',
  },
  {
    id: 3,
    title: 'วิถีแห่งสีสันและความรื่นรมย์',
    imageUrl: 'https://lh3.googleusercontent.com/d/1GWMPpGE_n3n3P7ijb9t0ndUuv0q9azq1',
    audioKey: 'vo_intro_3',
    audioUrl: './intro3.mp3',
    text: 'ตลอดหลายยุคสมัย ทุกหมู่บ้านคือดินแดนที่มีแต่สีสัน ความสุข เสียงดนตรี ความสนุก และความเพลิดเพลิน ผู้คนใช้ชีวิตอยู่ร่วมกับสีเหล่านั้นอย่างกลมกลืน ทุกก้าวเดินคือรอยยิ้ม และทุกค่ำคืนคือความทรงจำอันอบอุ่น',
  },
  {
    id: 4,
    title: 'รอยร้าวในความสงบสุข',
    imageUrl: 'https://lh3.googleusercontent.com/d/1ijztjYh6gX0wkTAA1-zSWgOe57djHlx4',
    audioKey: 'vo_intro_4',
    audioUrl: './intro4.mp3',
    text: 'ทว่าความรุ่งเรืองที่ยืนยาวกลับซ่อนรอยร้าวที่ไม่มีใครคาดคิด เมื่อขอบฟ้าเริ่มหม่นหมอง ลมเย็นยะเยือกพัดผ่าน และเงาประหลาดเริ่มคืบคลานเข้ามาเงียบงัน ท่ามกลางความเพลิดเพลินที่ยังไม่ทันจางหาย',
  },
  {
    id: 5,
    title: 'สงครามหมอกสีเทา',
    imageUrl: 'https://lh3.googleusercontent.com/d/1850VR4A-D9E3a9cALE2h2frcw6Of7YNm',
    audioKey: 'vo_intro_5',
    audioUrl: './intro5.mp3',
    text: 'แล้วปรากฏการณ์ไม่คาดคิดก็อุบัติขึ้น สงครามหมอกสีเทาโหมกระหน่ำเข้าใส่ทั่วทั้งแผ่นดิน หมอกแห่งความว่างเปล่าดูดกลืนสีสันเหล่านั้นไปจนหมดสิ้น ทิ้งไว้เพียงความเงียบงันและโลกที่ซีดจางจากหมู่บ้านทั้ง 5',
  },
  {
    id: 6,
    title: 'เสียงเรียกก่อนการจุติ',
    imageUrl: 'https://lh3.googleusercontent.com/d/1wWfBPHvLpKqJhn0YpwA1nQ-XhAQEtyHM',
    audioKey: 'vo_intro_6',
    audioUrl: './intro6.mp3',
    text: 'เมื่อสีสันสุดท้ายเลือนหาย แสงแห่งความหวังก็ริบหรี่ลงจนแทบดับสูญ แต่ในห้วงลึกของความว่างเปล่า ยังมีประกายแสงหนึ่งรอคอยผู้ที่จะก้าวเข้ามาปลุกสีสันทั้งห้าให้กลับคืนมาอีกครั้ง...',
  },
];

function resolvePublicAudioUrl(rawUrl) {
  if (!rawUrl) return '';
  if (/^https?:\/\//i.test(rawUrl)) return rawUrl;
  const cleanPath = rawUrl.replace(/^\/+/, '');
  const base =
    typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL
      ? import.meta.env.BASE_URL
      : '/';
  return `${base.replace(/\/+$/, '')}/${cleanPath}`;
}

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

function normalizeDialogueEntry(entry) {
  if (typeof entry === 'string') {
    return { text: entry, imageUrl: '', audioKey: '', audioUrl: '' };
  }
  return {
    text: entry?.text || '',
    imageUrl: entry?.imageUrl || '',
    audioKey: entry?.audioKey || '',
    audioUrl: entry?.audioUrl || '',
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
    this.voiceMuted = false;
    this.currentVoiceSound = null;
    this.fallbackAudioEl = null;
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
    this.stopCurrentVoice();
  }

  preload() {
    this.load.setCORS('anonymous');

    INTRO_CUTSCENES.forEach((slide, idx) => {
      const key = `intro_sheet_${idx + 1}`;
      const urls = getCandidateUrls(slide.imageUrl);
      if (urls[0] && !this.textures.exists(key)) {
        this.load.image(key, urls[0]);
      }
    });

    const singleAssets = [
      ['cutscene_summon_portrait', SUMMON_NPC_CONFIG.portraitUrl],
      ['cutscene_summon_question_bg', SUMMON_NPC_CONFIG.questionImageUrl],
      ['cutscene_summon_frame', SUMMON_NPC_CONFIG.frameUrl],
      ['cutscene_choice_btn', SUMMON_NPC_CONFIG.choiceButtonUrl],
    ];

    singleAssets.forEach(([key, url]) => {
      const urls = getCandidateUrls(url);
      if (urls[0] && !this.textures.exists(key)) {
        this.load.image(key, urls[0]);
      }
    });

    (SUMMON_NPC_CONFIG.introLines || []).forEach((item, idx) => {
      const { imageUrl } = normalizeDialogueEntry(item);
      const urls = getCandidateUrls(imageUrl);
      const key = `summon_line_bg_${idx + 1}`;
      if (urls[0] && !this.textures.exists(key)) {
        this.load.image(key, urls[0]);
      }
    });

    const voiceEntries = [
      ...INTRO_CUTSCENES,
      ...(SUMMON_NPC_CONFIG.introLines || []),
      {
        audioKey: SUMMON_NPC_CONFIG.questionAudioKey,
        audioUrl: SUMMON_NPC_CONFIG.questionAudioUrl,
      },
      ...(SUMMON_NPC_CONFIG.hesitateReplies || []),
    ];

    voiceEntries.forEach((entry) => {
      const { audioKey, audioUrl } = normalizeDialogueEntry(entry);
      const resolvedUrl = resolvePublicAudioUrl(audioUrl);
      if (audioKey && resolvedUrl && !this.cache.audio.exists(audioKey)) {
        this.load.audio(audioKey, resolvedUrl);
      }
    });
  }

  create() {
    const hudEl = document.querySelector('.hud');
    if (hudEl) hudEl.style.display = 'none';

    if (this.sound && this.sound.locked) {
      this.sound.unlock();
    }

    this.cameras.main.setBackgroundColor('#161026');
    this.cameras.main.fadeIn(250, 22, 16, 38);

    this.buildSceneUI();
    this.renderStorySlide(0, true);
    this.ensureAllTexturesLoaded();

    this.events.once('shutdown', () => this.stopCurrentVoice());
    this.events.once('destroy', () => this.stopCurrentVoice());

    this.scale.on('resize', () => {
      if (this.scene.isActive('CutsceneScene')) {
        this.rebuildKeepState();
      }
    });
  }

  stopCurrentVoice() {
    if (this.currentVoiceSound) {
      try {
        this.currentVoiceSound.stop();
        this.currentVoiceSound.destroy();
      } catch {
        // ข้าม error กรณี sound ถูกทำลายไปแล้ว
      }
      this.currentVoiceSound = null;
    }

    if (this.fallbackAudioEl) {
      try {
        this.fallbackAudioEl.pause();
        this.fallbackAudioEl.currentTime = 0;
        this.fallbackAudioEl.src = '';
      } catch {
        // ข้าม error กรณี audio element ถูกทำลายไปแล้ว
      }
      this.fallbackAudioEl = null;
    }
  }

  playVoiceEntry(audioKey, audioUrl) {
    this.stopCurrentVoice();
    if (this.voiceMuted) return;

    if (this.sound && this.sound.locked) {
      this.sound.unlock();
    }

    if (
      audioKey &&
      this.cache &&
      this.cache.audio &&
      this.cache.audio.exists(audioKey)
    ) {
      const snd = this.sound.add(audioKey, { volume: 1 });
      this.currentVoiceSound = snd;
      snd.play();
      return;
    }

    const resolvedUrl = resolvePublicAudioUrl(audioUrl);
    if (!resolvedUrl) return;

    const el = new Audio(resolvedUrl);
    el.volume = 1;
    this.fallbackAudioEl = el;
    const promise = el.play();
    if (promise && typeof promise.catch === 'function') {
      promise.catch((err) => {
        console.warn('[CutsceneScene] Voice playback failed:', resolvedUrl, err);
      });
    }
  }

  updateVoiceToggleLabel() {
    if (!this.voiceToggleText) return;
    this.voiceToggleText.setText(this.voiceMuted ? '🔇 ปิดเสียงพากย์' : '🔊 เปิดเสียงพากย์');
  }

  isTextureReady(key) {
    return Boolean(
      this.textures &&
        this.textures.exists(key) &&
        this.textures.get(key).key !== '__MISSING'
    );
  }

  ensureAllTexturesLoaded() {
    INTRO_CUTSCENES.forEach((slide, idx) => {
      const key = `intro_sheet_${idx + 1}`;
      if (!this.isTextureReady(key)) {
        this.loadTextureWithFallback(key, getCandidateUrls(slide.imageUrl), () => {
          if (this.mode === 'story' && this.currentIndex === idx) {
            this.applyStoryBackground(idx);
          }
        });
      }
    });

    const assetJobs = [
      ['cutscene_summon_portrait', SUMMON_NPC_CONFIG.portraitUrl, () => this.applySummonBackground()],
      ['cutscene_summon_question_bg', SUMMON_NPC_CONFIG.questionImageUrl, () => this.applySummonBackground()],
      ['cutscene_summon_frame', SUMMON_NPC_CONFIG.frameUrl, () => this.rebuildKeepState()],
      ['cutscene_choice_btn', SUMMON_NPC_CONFIG.choiceButtonUrl, () => this.rebuildKeepState()],
    ];

    assetJobs.forEach(([key, url, onReady]) => {
      if (!url || this.isTextureReady(key)) return;
      this.loadTextureWithFallback(key, getCandidateUrls(url), () => {
        if (this.mode === 'elder') {
          onReady();
        }
      });
    });

    (SUMMON_NPC_CONFIG.introLines || []).forEach((item, idx) => {
      const { imageUrl } = normalizeDialogueEntry(item);
      if (!imageUrl) return;
      const key = `summon_line_bg_${idx + 1}`;
      if (!this.isTextureReady(key)) {
        this.loadTextureWithFallback(key, getCandidateUrls(imageUrl), () => {
          if (this.mode === 'elder' && !this.summonChoiceReady && this.summonLineIndex === idx) {
            this.applySummonBackground();
          }
        });
      }
    });
  }

  loadTextureWithFallback(key, urls, onReady) {
    if (!urls || urls.length === 0 || this.isTextureReady(key) || this.loadingKeys.has(key)) {
      return;
    }
    this.loadingKeys.add(key);

    let attempt = 0;
    const tryNext = () => {
      if (attempt >= urls.length || !this.scene || !this.scene.isActive('CutsceneScene')) {
        this.loadingKeys.delete(key);
        return;
      }

      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        this.loadingKeys.delete(key);
        if (this.textures && !this.isTextureReady(key)) {
          if (this.textures.exists(key)) {
            this.textures.remove(key);
          }
          this.textures.addImage(key, img);
        }
        if (typeof onReady === 'function') {
          onReady();
        }
      };
      img.onerror = () => {
        attempt += 1;
        tryNext();
      };
      img.src = urls[attempt];
    };

    tryNext();
  }

  rebuildKeepState() {
    const prevMode = this.mode;
    const prevIdx = this.currentIndex;
    this.children.removeAll(true);
    this.buildSceneUI();
    if (prevMode === 'elder') {
      this.showElderPrompt(true, false);
    } else {
      this.renderStorySlide(prevIdx, false);
    }
  }

  fitCover(obj, width, height) {
    if (!obj || !obj.width || !obj.height) return;
    const scale = Math.max(width / obj.width, height / obj.height);
    obj.setPosition(width / 2, height / 2).setScale(scale);
  }

  fadeInImage(imgObj) {
    if (!imgObj) return;
    this.tweens.killTweensOf(imgObj);
    imgObj.setAlpha(0.25);
    this.tweens.add({
      targets: imgObj,
      alpha: 1,
      duration: 240,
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

  getCurrentSummonState() {
    const lines = SUMMON_NPC_CONFIG.introLines || [];
    const replies = SUMMON_NPC_CONFIG.hesitateReplies || [];

    if (this.summonChoiceReady) {
      if (this.hesitateCount > 0 && replies.length > 0) {
        const replyEntry = normalizeDialogueEntry(
          replies[(this.hesitateCount - 1) % replies.length]
        );
        return {
          text: replyEntry.text,
          audioKey: replyEntry.audioKey,
          audioUrl: replyEntry.audioUrl,
        };
      }
      return {
        text: SUMMON_NPC_CONFIG.questionText,
        audioKey: SUMMON_NPC_CONFIG.questionAudioKey || '',
        audioUrl: SUMMON_NPC_CONFIG.questionAudioUrl || '',
      };
    }

    const current = normalizeDialogueEntry(lines[this.summonLineIndex]);
    return {
      text: current.text || SUMMON_NPC_CONFIG.questionText,
      audioKey: current.audioKey,
      audioUrl: current.audioUrl,
    };
  }

  applySummonBackground() {
    if (!this.summonBgImage) return;
    const { width, height } = this.scale;
    const lines = SUMMON_NPC_CONFIG.introLines || [];
    const current = normalizeDialogueEntry(lines[this.summonLineIndex]);
    const lineKey = `summon_line_bg_${this.summonLineIndex + 1}`;

    if (this.summonChoiceReady && this.isTextureReady('cutscene_summon_question_bg')) {
      this.summonBgImage.setTexture('cutscene_summon_question_bg').setVisible(true);
      this.fitCover(this.summonBgImage, width, height);
      this.fadeInImage(this.summonBgImage);
      return;
    }

    if (!this.summonChoiceReady && current.imageUrl && this.isTextureReady(lineKey)) {
      this.summonBgImage.setTexture(lineKey).setVisible(true);
      this.fitCover(this.summonBgImage, width, height);
      this.fadeInImage(this.summonBgImage);
      return;
    }

    if (this.isTextureReady('cutscene_summon_portrait')) {
      this.summonBgImage.setTexture('cutscene_summon_portrait').setVisible(true);
      this.fitCover(this.summonBgImage, width, height);
      this.fadeInImage(this.summonBgImage);
      return;
    }

    this.summonBgImage.setVisible(false);
  }

  syncSummonStepState(shouldPlayVoice = true) {
    const showChoices = this.summonChoiceReady;
    this.nextLineGroup?.setVisible(!showChoices);
    this.choiceGroup?.setVisible(showChoices);
    this.applySummonBackground();

    const { text, audioKey, audioUrl } = this.getCurrentSummonState();
    if (this.elderDialogueText) {
      this.elderDialogueText.setText(text);
      this.tweens.killTweensOf(this.elderDialogueText);
      this.elderDialogueText.setAlpha(0.2);
      this.tweens.add({
        targets: this.elderDialogueText,
        alpha: 1,
        duration: 200,
        ease: 'Cubic.easeOut',
      });
    }

    if (shouldPlayVoice) {
      this.playVoiceEntry(audioKey, audioUrl);
    }
  }

  createStyledChoiceButton(x, y, w, h, label, isPrimary, onClick) {
    const elements = [];

    const txt = this.makeText(x, y, label, {
      fontSize: isPrimary ? '14px' : '13px',
      fontStyle: '700',
      color: isPrimary ? '#fff9eb' : '#3b2559',
      stroke: isPrimary ? '#2c1452' : '#fffaf2',
      strokeThickness: 3,
    }).setOrigin(0.5);

    if (this.isTextureReady('cutscene_choice_btn')) {
      const btnImg = this.add
        .image(x, y, 'cutscene_choice_btn')
        .setDisplaySize(w, h)
        .setInteractive({ useHandCursor: true });

      if (!isPrimary) {
        btnImg.setTint(0xf3e8ff).setAlpha(0.92);
      }

      btnImg.on('pointerover', () => {
        btnImg.setScale(btnImg.scaleX * 1.04, btnImg.scaleY * 1.04);
        txt.setScale(1.04);
      });
      btnImg.on('pointerout', () => {
        btnImg.setDisplaySize(w, h);
        txt.setScale(1);
      });
      btnImg.on('pointerdown', () => {
        this.tweens.add({
          targets: txt,
          scaleX: 0.92,
          scaleY: 0.92,
          duration: 60,
          yoyo: true,
          onComplete: onClick,
        });
      });
      elements.push(btnImg);
    } else {
      const bg = this.add
        .rectangle(x, y, w, h, isPrimary ? 0x6d28d9 : 0xfff8eb, 0.96)
        .setStrokeStyle(1.5, isPrimary ? 0xfde68a : 0x7c3aed, 0.95)
        .setInteractive({ useHandCursor: true });
      bg.on('pointerover', () => {
        bg.setScale(1.04);
        txt.setScale(1.04);
      });
      bg.on('pointerout', () => {
        bg.setScale(1);
        txt.setScale(1);
      });
      bg.on('pointerdown', () => {
        this.tweens.add({
          targets: [bg, txt],
          scaleX: 0.93,
          scaleY: 0.93,
          duration: 60,
          yoyo: true,
          onComplete: onClick,
        });
      });
      elements.push(bg);
    }

    elements.push(txt);
    return elements;
  }

  buildSceneUI() {
    const { width, height } = this.scale;

    this.storyContainer = this.add.container(0, 0).setDepth(10);

    const storyFallbackBg = this.add
      .rectangle(width / 2, height / 2, width, height, 0x1a1230, 1)
      .setOrigin(0.5);
    this.storyContainer.add(storyFallbackBg);

    this.storyBgImage = this.add.image(width / 2, height / 2, '__MISSING').setVisible(false);
    this.storyContainer.add(this.storyBgImage);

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
    this.storyContainer.add(this.storyText);

    const nextW = 148;
    const nextH = 38;
    const nextX = boxX + boxW / 2 - nextW / 2 - 16;
    const nextY = boxY + boxH / 2 - nextH / 2 - 12;

    const nextBg = this.add
      .rectangle(nextX, nextY, nextW, nextH, 0x6d28d9, 0.96)
      .setStrokeStyle(1.5, 0xfde68a, 0.95)
      .setInteractive({ useHandCursor: true });
    this.nextBtnLabel = this.makeText(nextX, nextY, 'ถัดไป ▶', {
      fontSize: '15px',
      fontStyle: '700',
      color: '#ffffff',
    }).setOrigin(0.5);

    nextBg.on('pointerover', () => {
      nextBg.setScale(1.04);
      this.nextBtnLabel.setScale(1.04);
    });
    nextBg.on('pointerout', () => {
      nextBg.setScale(1);
      this.nextBtnLabel.setScale(1);
    });
    nextBg.on('pointerdown', () => {
      this.tweens.add({
        targets: [nextBg, this.nextBtnLabel],
        scaleX: 0.93,
        scaleY: 0.93,
        duration: 60,
        yoyo: true,
        onComplete: () => {
          if (this.currentIndex < INTRO_CUTSCENES.length - 1) {
            this.renderStorySlide(this.currentIndex + 1, true);
          } else {
            this.showElderPrompt(false, true);
          }
        },
      });
    });

    this.storyContainer.add([nextBg, this.nextBtnLabel]);

    this.elderContainer = this.add.container(0, 0).setDepth(20).setVisible(false);

    const elderFallback = this.add
      .rectangle(width / 2, height / 2, width, height, 0x1a1230, 1)
      .setOrigin(0.5);
    this.elderContainer.add(elderFallback);

    this.summonBgImage = this.add.image(width / 2, height / 2, '__MISSING').setVisible(false);
    this.elderContainer.add(this.summonBgImage);

    // ปุ่มเปิด/ปิดเสียงพากย์ (แสดงมุมขวาบนตลอดทั้งฉากบทนำและฉากฟลอเทียน่า)
    const muteW = 156;
    const muteH = 34;
    const muteX = width - 24 - muteW / 2;
    const muteY = 24 + muteH / 2;
    const muteBg = this.add
      .rectangle(muteX, muteY, muteW, muteH, 0x1e1338, 0.88)
      .setStrokeStyle(1.5, 0xfde68a, 0.85)
      .setDepth(30)
      .setInteractive({ useHandCursor: true });
    this.voiceToggleText = this.makeText(muteX, muteY, '', {
      fontSize: '13px',
      fontStyle: '700',
      color: '#fef08a',
    })
      .setOrigin(0.5)
      .setDepth(31);
    this.updateVoiceToggleLabel();

    muteBg.on('pointerdown', () => {
      this.voiceMuted = !this.voiceMuted;
      this.updateVoiceToggleLabel();
      if (this.voiceMuted) {
        this.stopCurrentVoice();
      } else if (this.mode === 'elder') {
        const { audioKey, audioUrl } = this.getCurrentSummonState();
        this.playVoiceEntry(audioKey, audioUrl);
      } else {
        const slide = INTRO_CUTSCENES[this.currentIndex];
        if (slide) {
          this.playVoiceEntry(slide.audioKey, slide.audioUrl);
        }
      }
    });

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

    const initialState = this.getCurrentSummonState();
    this.elderDialogueText = this.makeText(
      dlgX + dlgW * L.textOffsetX,
      dlgY + dlgH * L.textOffsetY,
      initialState.text,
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
    this.elderContainer.add(this.elderDialogueText);

    const choiceY = dlgY + dlgH * L.choiceOffsetY;
    const gap = L.choiceGap ?? 22;

    const summonNextW = 140;
    const summonNextH = 40;
    const summonNextX = dlgX + dlgW * L.choiceOffsetX - summonNextW / 2;

    const nextEls = this.createStyledChoiceButton(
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
          this.syncSummonStepState(true);
        } else {
          this.summonChoiceReady = true;
          this.hesitateCount = 0;
          this.syncSummonStepState(true);
        }
      }
    );

    this.nextLineGroup = this.add.container(0, 0, nextEls);
    this.elderContainer.add(this.nextLineGroup);

    const readyW = 148;
    const hesitateW = 148;
    const choiceH = 40;
    const readyX = dlgX + dlgW * L.choiceOffsetX - readyW / 2;
    const hesitateX = readyX - readyW / 2 - gap - hesitateW / 2;

    const replies = SUMMON_NPC_CONFIG.hesitateReplies;
    const hesitateEls = this.createStyledChoiceButton(
      hesitateX,
      choiceY,
      hesitateW,
      choiceH,
      SUMMON_NPC_CONFIG.hesitateButtonLabel,
      false,
      () => {
        const reply = normalizeDialogueEntry(
          replies[this.hesitateCount % replies.length]
        );
        this.hesitateCount += 1;
        if (this.elderDialogueText) {
          this.elderDialogueText.setText(reply.text);
        }
        this.playVoiceEntry(reply.audioKey, reply.audioUrl);
      }
    );

    const readyEls = this.createStyledChoiceButton(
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

    this.choiceGroup = this.add.container(0, 0, [...hesitateEls, ...readyEls]);
    this.elderContainer.add(this.choiceGroup);

    this.syncSummonStepState(false);
  }

  applyStoryBackground(index) {
    const slide = INTRO_CUTSCENES[index];
    if (!slide || !this.storyBgImage) return;

    const { width, height } = this.scale;
    const texKey = `intro_sheet_${index + 1}`;

    if (this.isTextureReady(texKey)) {
      this.storyBgImage.setTexture(texKey).setVisible(true);
      this.fitCover(this.storyBgImage, width, height);
      this.fadeInImage(this.storyBgImage);
    } else {
      this.storyBgImage.setVisible(false);
      this.loadTextureWithFallback(texKey, getCandidateUrls(slide.imageUrl), () => {
        if (this.mode === 'story' && this.currentIndex === index) {
          this.applyStoryBackground(index);
        }
      });
    }
  }

  renderStorySlide(index, shouldPlayVoice = true) {
    this.mode = 'story';
    this.currentIndex = index;
    const slide = INTRO_CUTSCENES[index];
    if (!slide) return;

    this.applyStoryBackground(index);
    this.stepLabel.setText(`บทนำ ${index + 1} / ${INTRO_CUTSCENES.length}`);
    this.chapterLabel.setText(`✦ ${slide.title}`);
    this.storyText.setText(slide.text);
    this.nextBtnLabel.setText(
      index === INTRO_CUTSCENES.length - 1 ? 'เข้าสู่เสียงเพรียก ▶' : 'ถัดไป ▶'
    );

    if (shouldPlayVoice && slide.audioUrl) {
      this.playVoiceEntry(slide.audioKey, slide.audioUrl);
    }
  }

  showElderPrompt(keepProgress, shouldPlayVoice = true) {
    this.mode = 'elder';
    if (!keepProgress) {
      this.summonLineIndex = 0;
      this.summonChoiceReady = false;
      this.hesitateCount = 0;
    }
    this.storyContainer?.setVisible(false);
    this.elderContainer?.setVisible(true);
    this.syncSummonStepState(shouldPlayVoice);
    this.cameras.main.flash(240, 245, 232, 255);
  }

  goToCharacterSelect() {
    this.stopCurrentVoice();
    const candidates = [
      this.nextSceneKey,
      'CharacterSelect',
      'CharacterSelectScene',
      'World',
    ];
    const target = candidates.find((key) => this.scene.manager.keys[key]);
    this.cameras.main.fadeOut(220, 255, 248, 231);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.scene.start(target || 'CharacterSelect');
    });
  }
}