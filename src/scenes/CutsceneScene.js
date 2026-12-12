const ELDER_PORTRAIT_URL =
  'https://lh3.googleusercontent.com/d/1fqe51kHL_Xadvk_oZHs1An6oUnDR3I3O';
const ELDER_FRAME_URL =
  'https://lh3.googleusercontent.com/d/1CWsSbBdhMVjZ88YOPOberSQ3QMP7A-Et';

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

const HESITATE_REPLIES = [
  'โธ่... ผู้กอบกู้ หมู่บ้านทั้ง 5 กำลังซีดจางลงทุกวินาที ข้าขอร้องล่ะ มีเพียงเจ้าเท่านั้นที่ปลุกสีสันให้กลับคืนมาได้ เจ้าพร้อมที่จะจุติแล้วใช่ไหม?',
  'เวลาของโลก Chroma เหลือน้อยเต็มทีแล้วนะ... ไม่ต้องกังวล ข้าจะคอยชี้แนะเจ้าเอง ตกลงเจ้าพร้อมที่จะจุติเพื่อกอบกู้โลกแห่งนี้หรือยัง?',
  'ฮ่าๆๆ ต่อให้เจ้าอยากคิดดูก่อน แต่โชคชะตาก็ได้เลือกเจ้าไว้แล้วล่ะ! มาเถอะผู้กอบกู้ กด "พร้อมแล้ว!" เพื่อเริ่มต้นการเดินทางกันเถอะ!',
];

export class CutsceneScene extends Phaser.Scene {
  constructor() {
    super('CutsceneScene');
    this.currentIndex = 0;
    this.hesitateCount = 0;
    this.nextSceneKey = 'CharacterSelect';
    this.overlay = null;
  }

  init(data) {
    if (data?.nextScene) {
      this.nextSceneKey = data.nextScene;
    }
    this.currentIndex = 0;
    this.hesitateCount = 0;
  }

  create() {
    this.cameras.main.setBackgroundColor('#120d1d');
    const hudEl = document.querySelector('.hud');
    if (hudEl) hudEl.style.display = 'none';

    this.injectStyles();
    this.buildOverlay();
    this.renderSlide(0);

    this.events.once('shutdown', () => this.cleanup());
    this.events.once('destroy', () => this.cleanup());
  }

  injectStyles() {
    const existing = document.getElementById('chroma-intro-cutscene-style');
    if (existing) existing.remove();

    const style = document.createElement('style');
    style.id = 'chroma-intro-cutscene-style';
    style.textContent = `
      #chroma-intro-overlay {
        position: fixed;
        inset: 0;
        z-index: 2500;
        background: #120d1d;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        align-items: center;
        overflow: hidden;
        font-family: 'Prompt', sans-serif;
        user-select: none;
        -webkit-user-select: none;
      }
      #chroma-intro-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center;
        transition: opacity 0.45s ease, transform 6s ease;
        z-index: 1;
      }
      #chroma-intro-vignette {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to bottom,
          rgba(16, 11, 28, 0.25) 0%,
          rgba(16, 11, 28, 0.1) 45%,
          rgba(16, 11, 28, 0.78) 78%,
          rgba(12, 8, 22, 0.96) 100%
        );
        z-index: 2;
        pointer-events: none;
      }
      .chroma-intro-topbar {
        position: absolute;
        top: 14px;
        left: 16px;
        right: 16px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        z-index: 10;
      }
      .chroma-intro-step {
        background: rgba(24, 16, 42, 0.72);
        border: 1px solid rgba(255, 230, 153, 0.45);
        color: #ffe699;
        padding: 5px 14px;
        border-radius: 999px;
        font-size: clamp(12px, 1.4vw, 15px);
        backdrop-filter: blur(4px);
      }
      .chroma-intro-storybox {
        position: relative;
        z-index: 10;
        width: min(92vw, 880px);
        margin-bottom: clamp(14px, 3vh, 28px);
        padding: clamp(14px, 2.2vw, 22px) clamp(18px, 3vw, 28px);
        background: rgba(24, 16, 44, 0.84);
        border: 1.5px solid rgba(255, 224, 145, 0.55);
        border-radius: 18px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
        backdrop-filter: blur(6px);
      }
      .chroma-intro-chapter {
        color: #ffd97d;
        font-size: clamp(13px, 1.5vw, 16px);
        font-weight: 600;
        margin-bottom: 6px;
      }
      .chroma-intro-text {
        color: #fffaf0;
        font-size: clamp(14px, 1.75vw, 19px);
        line-height: 1.6;
        min-height: 3.2em;
        margin: 0 0 12px 0;
      }
      .chroma-intro-actions {
        display: flex;
        justify-content: flex-end;
        gap: 10px;
      }
      .chroma-intro-btn {
        background: linear-gradient(135deg, #8b5cf6, #6d28d9);
        color: #ffffff;
        border: 1.5px solid #ffe699;
        border-radius: 12px;
        padding: 8px 20px;
        font-family: 'Prompt', sans-serif;
        font-size: clamp(13px, 1.5vw, 16px);
        font-weight: 600;
        cursor: pointer;
        touch-action: manipulation;
        box-shadow: 0 4px 14px rgba(109, 40, 217, 0.45);
      }
      .chroma-intro-btn:active {
        transform: scale(0.96);
      }

      #chroma-elder-summon {
        position: fixed;
        inset: 0;
        z-index: 2600;
        display: none;
        background: #181028;
      }
      #chroma-elder-summon.is-open {
        display: block;
      }
      #chroma-elder-summon .elder-bg {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: 46% 18%;
      }
      #chroma-elder-summon .elder-grad {
        position: absolute;
        inset: 0;
        background: linear-gradient(
          to bottom,
          rgba(24, 18, 38, 0.05) 0%,
          rgba(24, 18, 38, 0.0) 52%,
          rgba(24, 16, 40, 0.65) 82%,
          rgba(24, 16, 40, 0.88) 100%
        );
      }
      #chroma-elder-summon .elder-frame-wrap {
        position: absolute;
        left: 50%;
        bottom: 14px;
        transform: translateX(-50%);
        width: min(92vw, 940px);
        max-height: 44dvh;
        aspect-ratio: 1000 / 356;
        z-index: 10;
      }
      @media (orientation: landscape) and (max-height: 540px) {
        #chroma-elder-summon .elder-frame-wrap {
          width: min(82vw, calc(48dvh * (1000 / 356)));
          max-height: 48dvh;
          bottom: 14px;
        }
        .chroma-intro-storybox {
          padding: 10px 16px;
          margin-bottom: 10px;
        }
        .chroma-intro-text {
          font-size: 13px;
          line-height: 1.45;
          min-height: 2.6em;
          margin-bottom: 8px;
        }
      }
      #chroma-elder-summon .elder-frame-img {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: fill;
        pointer-events: none;
        filter: drop-shadow(0 8px 18px rgba(24, 14, 42, 0.45));
      }
      #chroma-elder-summon .elder-speaker {
        position: absolute;
        top: 17.5%;
        left: 14.5%;
        width: 22.5%;
        height: 12%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #fff6e5;
        font-weight: 600;
        font-size: clamp(11px, 1.5vw, 18px);
        text-shadow: 0 1px 4px rgba(28, 16, 48, 0.9);
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      #chroma-elder-summon .elder-dialogue-text {
        position: absolute;
        top: 52%;
        left: 14.5%;
        width: 72%;
        max-height: 36%;
        transform: translateY(-50%);
        color: #2f2342;
        font-size: clamp(12px, 1.55vw, 19px);
        line-height: 1.38;
        overflow-y: auto;
      }
      #chroma-elder-summon .elder-choice-bar {
        position: absolute;
        bottom: 11%;
        right: 10.5%;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 20;
      }
      .elder-choice-btn {
        font-family: 'Prompt', sans-serif;
        font-size: clamp(11px, 1.25vw, 15px);
        font-weight: 600;
        padding: 6px 14px;
        border-radius: 10px;
        cursor: pointer;
        touch-action: manipulation;
        transition: transform 0.12s ease;
      }
      .elder-choice-btn:active {
        transform: scale(0.95);
      }
      .elder-choice-btn.ready {
        background: linear-gradient(135deg, #7c3aed, #5b21b6);
        color: #fff8e7;
        border: 1.5px solid #ffd97d;
        box-shadow: 0 4px 12px rgba(91, 33, 182, 0.35);
      }
      .elder-choice-btn.hesitate {
        background: rgba(255, 248, 235, 0.92);
        color: #4a3566;
        border: 1.5px solid #b89fd9;
      }
    `;
    document.head.appendChild(style);
  }

  buildOverlay() {
    this.cleanup();

    const overlay = document.createElement('div');
    overlay.id = 'chroma-intro-overlay';
    overlay.innerHTML = `
      <img id="chroma-intro-bg" alt="ฉากเนื้อเรื่อง" />
      <div id="chroma-intro-vignette"></div>
      <div class="chroma-intro-topbar">
        <div class="chroma-intro-step" id="chroma-intro-step">บทนำ 1 / 6</div>
      </div>
      <div class="chroma-intro-storybox">
        <div class="chroma-intro-chapter" id="chroma-intro-chapter"></div>
        <p class="chroma-intro-text" id="chroma-intro-text"></p>
        <div class="chroma-intro-actions">
          <button type="button" class="chroma-intro-btn" id="chroma-intro-next">ถัดไป ▶</button>
        </div>
      </div>

      <div id="chroma-elder-summon">
        <img class="elder-bg" src="${ELDER_PORTRAIT_URL}" alt="ผู้เฒ่าแห่งหมู่บ้าน" />
        <div class="elder-grad"></div>
        <div class="elder-frame-wrap">
          <img class="elder-frame-img" src="${ELDER_FRAME_URL}" alt="" />
          <div class="elder-speaker">ผู้เฒ่าแห่งหมู่บ้าน</div>
          <div class="elder-dialogue-text" id="elder-summon-text">
            ในที่สุดเสียงเพรียกของคริสตัลก็ส่งไปถึงเจ้า... ผู้กอบกู้ เจ้าพร้อมที่จะจุติเพื่อกอบกู้โลกแห่งนี้หรือไม่?
          </div>
          <div class="elder-choice-bar">
            <button type="button" class="elder-choice-btn hesitate" id="btn-elder-hesitate">คิดก่อนได้ไหม</button>
            <button type="button" class="elder-choice-btn ready" id="btn-elder-ready">พร้อมแล้ว!</button>
          </div>
        </div>
      </div>
    `;

    const host = document.getElementById('app') || document.body;
    host.appendChild(overlay);
    this.overlay = overlay;

    INTRO_CUTSCENES.forEach((slide) => {
      const img = new Image();
      img.src = slide.imageUrl;
    });

    overlay.querySelector('#chroma-intro-next').addEventListener('click', () => {
      if (this.currentIndex < INTRO_CUTSCENES.length - 1) {
        this.renderSlide(this.currentIndex + 1);
      } else {
        this.openElderSummon();
      }
    });

    overlay.querySelector('#btn-elder-hesitate').addEventListener('click', () => {
      const textEl = overlay.querySelector('#elder-summon-text');
      const reply = HESITATE_REPLIES[this.hesitateCount % HESITATE_REPLIES.length];
      this.hesitateCount += 1;
      if (textEl) {
        textEl.textContent = reply;
      }
    });

    overlay.querySelector('#btn-elder-ready').addEventListener('click', () => {
      this.proceedToCharacterSelect();
    });
  }

  renderSlide(index) {
    this.currentIndex = index;
    const slide = INTRO_CUTSCENES[index];
    if (!slide || !this.overlay) return;

    const bgEl = this.overlay.querySelector('#chroma-intro-bg');
    const stepEl = this.overlay.querySelector('#chroma-intro-step');
    const chapterEl = this.overlay.querySelector('#chroma-intro-chapter');
    const textEl = this.overlay.querySelector('#chroma-intro-text');
    const nextBtn = this.overlay.querySelector('#chroma-intro-next');

    bgEl.style.opacity = '0.35';
    requestAnimationFrame(() => {
      bgEl.src = slide.imageUrl;
      bgEl.style.opacity = '1';
    });

    stepEl.textContent = `บทนำ ${index + 1} / ${INTRO_CUTSCENES.length}`;
    chapterEl.textContent = `✦ ${slide.title}`;
    textEl.textContent = slide.text;
    nextBtn.textContent =
      index === INTRO_CUTSCENES.length - 1 ? 'เข้าสู่เสียงเพรียก ▶' : 'ถัดไป ▶';
  }

  openElderSummon() {
    if (!this.overlay) return;
    const summonEl = this.overlay.querySelector('#chroma-elder-summon');
    if (summonEl) {
      summonEl.classList.add('is-open');
    }
  }

  proceedToCharacterSelect() {
    this.cleanup();
    const candidateScenes = [
      this.nextSceneKey,
      'CharacterSelect',
      'CharacterSelectScene',
      'CharacterScene',
      'SelectScene',
      'World',
    ];
    const target = candidateScenes.find((key) => this.scene.manager.keys[key]);
    this.scene.start(target || 'CharacterSelect');
  }

  cleanup() {
    const el = document.getElementById('chroma-intro-overlay');
    if (el) el.remove();
    const st = document.getElementById('chroma-intro-cutscene-style');
    if (st) st.remove();
    this.overlay = null;
  }
}