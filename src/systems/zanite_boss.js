const ZANITE_BOSS_ASSETS = {
  bossSprite: 'https://lh3.googleusercontent.com/d/1i-zVBRRZBoZ2xzpACtv7iRDHBvSt1SLq=s0',
  tarotBack: 'https://lh3.googleusercontent.com/d/1UXZC8UbC-O-Yi_M07Py8o3EcrkNq5oiu=s0',
  questionFrame: 'https://lh3.googleusercontent.com/d/1pKcjZpnftWxmQqGUXmS38Qd6quhDZtAI=s0',
  nameplate: 'https://lh3.googleusercontent.com/d/1hUoCfVYh25Xje_PpHGHllnEfLzykDb0U=s0',
  crystalFull: 'https://lh3.googleusercontent.com/d/1i-zVBRRZBoZ2xzpACtv7iRDHBvSt1SLq=s0',
};

export const ZANITE_BOSS_QUESTIONS = [
  {
    id: 1,
    q: 'ข้อ 1/10: สีใดต่อไปนี้จัดอยู่ในกลุ่ม "สีวรรณะร้อน" ที่เฟลมมี่สอน?',
    choices: ['ก. สีแดง', 'ข. สีฟ้า', 'ค. สีเขียว', 'ง. สีม่วง'],
    answerIndex: 0,
    reason: 'สีแดงอยู่ในวรรณะร้อน ให้ความรู้สึกอบอุ่น มีพลัง และกระตุ้นความตื่นตัว',
  },
  {
    id: 2,
    q: 'ข้อ 2/10: ข้อใดคือกลุ่มสี "วรรณะเย็น" ทั้งหมดที่ลูนาริสแนะนำ?',
    choices: [
      'ก. แดง ส้ม เหลือง',
      'ข. ฟ้า เขียว ม่วง',
      'ค. แดง เหลือง เขียว',
      'ง. ส้ม ฟ้า ม่วง',
    ],
    answerIndex: 1,
    reason: 'สีฟ้า สีเขียว และสีม่วง เป็นสีวรรณะเย็นที่ช่วยให้รู้สึกสงบและสบายตา',
  },
  {
    id: 3,
    q: 'ข้อ 3/10: จากป้ายความรู้สึกของสีในหมู่บ้าน สีใดให้ความรู้สึกเย็นสบาย ร่มเย็น และผ่อนคลายสายตา?',
    choices: ['ก. สีส้ม', 'ข. สีเหลือง', 'ค. สีเขียว', 'ง. สีแดง'],
    answerIndex: 2,
    reason: 'สีเขียวเชื่อมโยงกับธรรมชาติและใบไม้ ช่วยให้สายตาและอารมณ์ผ่อนคลาย',
  },
  {
    id: 4,
    q: 'ข้อ 4/10: หลักการจัดสมดุลสีแบบ 70 : 30 เน้นเรื่องใดเป็นสำคัญ?',
    choices: [
      'ก. ใช้สีสดจัดทุกสีเท่าๆ กัน',
      'ข. ใช้สีหลักประมาณ 70% และสีเน้นประมาณ 30% เพื่อไม่ให้ภาพสับสน',
      'ค. ใช้สีขาวดำทั้งหมด',
      'ง. ห้ามใช้สีโทนเย็นร่วมกับโทนร้อนเด็ดขาด',
    ],
    answerIndex: 1,
    reason: 'สัดส่วน 70:30 ช่วยให้ภาพรวมมีเอกภาพและมีจุดเด่นชัดเจนโดยไม่แย่งสายตากัน',
  },
  {
    id: 5,
    q: 'ข้อ 5/10: สีใดมักเชื่อมโยงกับความร่าเริง สดใส และความกระตือรือร้นแบบเป็นกันเอง?',
    choices: ['ก. สีส้ม', 'ข. สีน้ำเงินเข้ม', 'ค. สีม่วงหม่น', 'ง. สีเทา'],
    answerIndex: 0,
    reason: 'สีส้มผสมความอบอุ่นของสีแดงกับความสว่างของสีเหลือง จึงดูสดใสและเป็นมิตร',
  },
  {
    id: 6,
    q: 'ข้อ 6/10: สีคู่ตรงข้าม (Complementary) ในวงจรสีคือคู่ใด?',
    choices: [
      'ก. เหลือง กับ ส้ม',
      'ข. ฟ้า กับ เขียว',
      'ค. แดง กับ เขียว',
      'ง. ส้ม กับ เหลืองอมส้ม',
    ],
    answerIndex: 2,
    reason: 'สีแดงและสีเขียวอยู่ตรงข้ามกันในวงจรสี เมื่อนำมาตัดกันจะช่วยขับเน้นให้โดดเด่น',
  },
  {
    id: 7,
    q: 'ข้อ 7/10: สีใดที่มักช่วยให้ใจที่กำลังว้าวุ่นรู้สึกสงบนิ่ง มีสมาธิ และไว้วางใจได้มากขึ้น?',
    choices: ['ก. สีแดงเพลิง', 'ข. สีฟ้า-น้ำเงิน', 'ค. สีส้มจัด', 'ง. สีเหลืองจ้า'],
    answerIndex: 1,
    reason: 'สีฟ้าและสีน้ำเงินชวนให้นึกถึงท้องฟ้าและผืนน้ำกว้าง จึงช่วยให้ใจสงบและมีสมาธิ',
  },
  {
    id: 8,
    q: 'ข้อ 8/10: การใช้ "สีข้างเคียง" (Analogous) เช่น เหลือง-ส้ม-แดง จะให้ผลลัพธ์อย่างไร?',
    choices: [
      'ก. กลมกลืนและต่อเนื่องกันอย่างเป็นธรรมชาติ',
      'ข. ขัดแย้งกันรุนแรงที่สุด',
      'ค. ทำให้มองไม่เห็นความแตกต่างของสีเลย',
      'ง. ใช้ได้เฉพาะภาพขาวดำเท่านั้น',
    ],
    answerIndex: 0,
    reason: 'สีข้างเคียงอยู่ติดกันบนวงจรสี จึงเชื่อมโยงกันได้นุ่มนวลและกลมกลืน',
  },
  {
    id: 9,
    q: 'ข้อ 9/10: สีใดที่มักสื่อถึงความสว่างไสว ความหวัง และความคิดสร้างสรรค์?',
    choices: ['ก. สีเหลือง', 'ข. สีน้ำเงินเข้ม', 'ค. สีเขียวแก่', 'ง. สีเทาหม่น'],
    answerIndex: 0,
    reason: 'สีเหลืองเปรียบเสมือนแสงแดดที่ช่วยให้บรรยากาศดูสว่างสดใสและปลุกความคิดสร้างสรรค์',
  },
  {
    id: 10,
    q: 'ข้อ 10/10: สิ่งใดช่วยปกป้องหมู่บ้านรูบิซ่าจากความหม่นหมองของ "ซาไนท" ได้อย่างแท้จริง?',
    choices: [
      'ก. การใช้สีอย่างเข้าใจและสมดุล',
      'ข. การซ่อนสีทั้งหมดไว้ในความมืด',
      'ค. การใช้สีหม่นเพียงสีเดียวตลอดไป',
      'ง. การไม่สังเกตอารมณ์ของสีเลย',
    ],
    answerIndex: 0,
    reason: 'ความเข้าใจทั้งวรรณะสี ความรู้สึกของสี และสมดุลสีช่วยให้ใช้สีสันได้อย่างลงตัว',
  },
];

export class ZaniteBossSystem {
  constructor(scene) {
    this.scene = scene;
    this.active = false;
    this.totalCards = 10;
    this.maxMistakesAllowed = 3; // ตอบผิดเกิน 3 ครั้ง (ครั้งที่ 4) แพ้ทันที
    this.mistakes = 0;
    this.correctCount = 0;
    this.remainingQuestions = [];
    this.currentQuestion = null;
    this.angleOffset = 0;
    this.rafId = null;
    this.rootEl = null;
  }

  startEncounter() {
    if (this.active) return;
    this.active = true;
    this.mistakes = 0;
    this.correctCount = 0;
    this.currentQuestion = null;
    this.remainingQuestions = ZANITE_BOSS_QUESTIONS.slice(0, this.totalCards).map(
      (item, idx) => ({
        ...item,
        cardId: idx + 1,
      })
    );

    this.scene.setMovementLocked?.(true);
    this.scene.syncTouchControlsVisibility?.();
    this.mountUI();
    this.startOrbitLoop();
  }

  mountUI() {
    this.destroyUI();

    const style = document.createElement('style');
    style.id = 'zanite-boss-style';
    style.textContent = `
      #zanite-boss-overlay {
        position: fixed;
        inset: 0;
        z-index: 1200;
        background: radial-gradient(circle at center, rgba(46, 16, 68, 0.92), rgba(14, 8, 24, 0.97));
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: safe center;
        font-family: 'Prompt', sans-serif;
        color: #fff6ff;
        padding: 16px;
        box-sizing: border-box;
        max-height: 100dvh;
        overflow-y: auto;
      }

      .zb-header {
        text-align: center;
        margin-bottom: 8px;
        padding: 12px 28px;
        background: url('${ZANITE_BOSS_ASSETS.nameplate}') center/contain no-repeat;
      }
      .zb-title {
        font-size: clamp(18px, 2.6vw, 26px);
        font-weight: 700;
        color: #ff9ec4;
        text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85), 0 0 14px rgba(255, 79, 145, 0.65);
      }
      .zb-subtitle {
        font-size: 13px;
        color: #e4d4f7;
        text-shadow: 0 1px 4px rgba(0, 0, 0, 0.9);
      }
      .zb-hud {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        justify-content: center;
        align-items: center;
        margin: 8px 0 14px;
        font-size: 13px;
      }
      .zb-badge {
        display: flex;
        align-items: center;
        gap: 6px;
        background: rgba(255, 255, 255, 0.08);
        border: 1px solid rgba(255, 180, 220, 0.35);
        padding: 4px 12px;
        border-radius: 999px;
      }
      .zb-crystal-icon {
        width: 18px;
        height: 18px;
        object-fit: contain;
        vertical-align: middle;
        transition: opacity 0.2s ease, filter 0.2s ease;
      }
      .zb-crystal-icon.is-broken {
        opacity: 0.25;
        filter: grayscale(1);
      }
      .zb-arena {
        position: relative;
        width: min(92vw, 440px);
        height: min(62vw, 320px);
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .zb-boss-core {
        width: 130px;
        height: 130px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        z-index: 2;
        user-select: none;
      }
      .zb-boss-img {
        width: 130px;
        height: 130px;
        object-fit: contain;
        filter: drop-shadow(0 0 18px rgba(255, 77, 141, 0.75));
      }
      .zb-orbit-card {
        position: absolute;
        width: 44px;
        height: 60px;
        margin-left: -22px;
        margin-top: -30px;
        left: 50%;
        top: 50%;
        border-radius: 8px;
        border: 1.5px solid #ffe699;
        background: url('${ZANITE_BOSS_ASSETS.tarotBack}') center/cover no-repeat;
        color: #fff3c4;
        font-weight: 700;
        font-size: 13px;
        cursor: pointer;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
        transition: transform 0.12s ease, box-shadow 0.12s ease;
        z-index: 4;
      }
      .zb-orbit-card:hover {
        transform: scale(1.14);
        box-shadow: 0 0 14px #ffd166;
      }
      .zb-draw-btn {
        margin-top: 8px;
        padding: 9px 22px;
        border-radius: 12px;
        border: 1.5px solid #ffd166;
        background: linear-gradient(90deg, #9d4edd, #c9184a);
        color: #fff;
        font-family: 'Prompt', sans-serif;
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
      }
      .zb-modal {
        width: min(94vw, 560px);
        max-height: 90dvh;
        overflow-y: auto;
        background: linear-gradient(rgba(22, 10, 36, 0.86), rgba(22, 10, 36, 0.92)),
                    url('${ZANITE_BOSS_ASSETS.questionFrame}') center/100% 100% no-repeat;
        border: 2px solid #e0aaff;
        border-radius: 16px;
        padding: 22px;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.7);
        box-sizing: border-box;
      }
      .zb-q-text {
        font-size: 16px;
        font-weight: 600;
        margin-bottom: 14px;
        line-height: 1.45;
      }
      .zb-choices {
        display: grid;
        grid-template-columns: 1fr;
        gap: 8px;
      }
      .zb-choice-btn {
        text-align: left;
        padding: 10px 14px;
        border-radius: 10px;
        border: 1px solid rgba(224, 170, 255, 0.45);
        background: rgba(255, 255, 255, 0.08);
        color: #fff;
        font-family: 'Prompt', sans-serif;
        font-size: 14px;
        cursor: pointer;
      }
      .zb-choice-btn:hover {
        background: rgba(157, 78, 221, 0.35);
        border-color: #ffd166;
      }
      .zb-feedback {
        margin-top: 12px;
        padding: 12px;
        border-radius: 10px;
        font-size: 14px;
        line-height: 1.45;
      }
      .zb-feedback.is-correct {
        background: rgba(46, 204, 113, 0.18);
        border: 1px solid #2ecc71;
        color: #d4ffea;
      }
      .zb-feedback.is-wrong {
        background: rgba(231, 76, 60, 0.22);
        border: 1px solid #ff6b6b;
        color: #ffd6d6;
      }
      .zb-next-btn {
        margin-top: 12px;
        padding: 8px 18px;
        border-radius: 10px;
        border: none;
        background: #ffd166;
        color: #241236;
        font-family: 'Prompt', sans-serif;
        font-weight: 700;
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);

    const overlay = document.createElement('div');
    overlay.id = 'zanite-boss-overlay';
    overlay.innerHTML = `
      <div class="zb-header">
        <div class="zb-title">ซาไนท · เจ้ามารแห่งการทำลาย (ร่างจริงของโรแมน)</div>
        <div class="zb-subtitle">เทพแห่งการทำร้ายสีสันผู้ล็อกประตูสู่เมือง — จุ่มไพ่ที่หมุนรอบตัวบอสเพื่อตอบคำถาม 10 ข้อ</div>
      </div>
      <div class="zb-hud">
        <div class="zb-badge" id="zb-left-cards">ไพ่คงเหลือ: 10/10</div>
        <div class="zb-badge" id="zb-score">ตอบถูก: 0/10 ข้อ</div>
        <div class="zb-badge" id="zb-mistakes">ผิดพลาด: 0 / 3</div>
      </div>
      <div id="zb-stage-orbit" style="display:flex;flex-direction:column;align-items:center;">
        <div class="zb-arena" id="zb-arena">
          <div class="zb-boss-core">
            <img src="${ZANITE_BOSS_ASSETS.bossSprite}" alt="ซาไนท" class="zb-boss-img" />
          </div>
        </div>
        <button type="button" class="zb-draw-btn" id="zb-random-draw">✦ จุ่มไพ่สุ่มจากวงโคจร ✦</button>
      </div>
      <div id="zb-stage-question" style="display:none;"></div>
    `;

    const host = document.getElementById('app') || document.body;
    host.appendChild(overlay);
    this.rootEl = overlay;

    overlay.querySelector('#zb-random-draw')?.addEventListener('click', () => {
      if (!this.remainingQuestions.length || this.currentQuestion) return;
      const randIdx = Math.floor(Math.random() * this.remainingQuestions.length);
      this.pickQuestionByIndex(randIdx);
    });

    this.renderOrbitCards();
    this.updateHUD();
  }

  updateHUD() {
    if (!this.rootEl) return;
    const total = this.totalCards;
    const left = this.remainingQuestions.length;
    const leftEl = this.rootEl.querySelector('#zb-left-cards');
    const scoreEl = this.rootEl.querySelector('#zb-score');
    const errEl = this.rootEl.querySelector('#zb-mistakes');

    if (leftEl) leftEl.textContent = `ไพ่คงเหลือ: ${left}/${total}`;
    if (scoreEl) scoreEl.textContent = `ตอบถูก: ${this.correctCount}/${total} ข้อ`;
    if (errEl) {
      let crystalsHtml = '';
      for (let i = 0; i < this.maxMistakesAllowed; i++) {
        const isBroken = i < this.mistakes;
        crystalsHtml += `<img src="${ZANITE_BOSS_ASSETS.crystalFull}" alt="คริสตัล" class="zb-crystal-icon ${isBroken ? 'is-broken' : ''}" />`;
      }
      errEl.innerHTML = `${crystalsHtml} <span>ผิด: ${this.mistakes}/${this.maxMistakesAllowed}</span>`;
    }
  }

  renderOrbitCards() {
    const arena = this.rootEl?.querySelector('#zb-arena');
    if (!arena) return;
    arena.querySelectorAll('.zb-orbit-card').forEach((el) => el.remove());

    const count = this.remainingQuestions.length;
    const rx = Math.min(165, arena.clientWidth * 0.36 || 150);
    const ry = Math.min(115, arena.clientHeight * 0.36 || 105);

    this.remainingQuestions.forEach((qObj, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'zb-orbit-card';
      btn.textContent = '';
      btn.title = `จุ่มไพ่ใบที่ ${idx + 1}`;

      const baseAngle = (idx / Math.max(count, 1)) * Math.PI * 2;
      const x = Math.cos(baseAngle + this.angleOffset) * rx;
      const y = Math.sin(baseAngle + this.angleOffset) * ry;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;

      btn.addEventListener('click', () => {
        if (this.currentQuestion) return;
        const currentIdx = this.remainingQuestions.findIndex(
          (item) => item.cardId === qObj.cardId
        );
        if (currentIdx !== -1) {
          this.pickQuestionByIndex(currentIdx);
        }
      });

      arena.appendChild(btn);
    });
  }

  startOrbitLoop() {
    this.stopOrbitLoop();
    let lastTime = performance.now();

    const tick = (now) => {
      if (!this.active) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!this.currentQuestion) {
        this.angleOffset += dt * 0.9;
        const arena = this.rootEl?.querySelector('#zb-arena');
        const cards = arena ? Array.from(arena.querySelectorAll('.zb-orbit-card')) : [];
        const count = cards.length;
        const rx = Math.min(165, (arena?.clientWidth || 400) * 0.36);
        const ry = Math.min(115, (arena?.clientHeight || 300) * 0.36);

        cards.forEach((card, i) => {
          const angle = (i / Math.max(count, 1)) * Math.PI * 2 + this.angleOffset;
          const x = Math.cos(angle) * rx;
          const y = Math.sin(angle) * ry;
          card.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
        });
      }

      this.rafId = requestAnimationFrame(tick);
    };

    this.rafId = requestAnimationFrame(tick);
  }

  stopOrbitLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  pickQuestionByIndex(idx) {
    const [picked] = this.remainingQuestions.splice(idx, 1);
    if (!picked) return;
    this.currentQuestion = picked;
    this.renderOrbitCards();
    this.updateHUD();

    const orbitStage = this.rootEl?.querySelector('#zb-stage-orbit');
    const qStage = this.rootEl?.querySelector('#zb-stage-question');
    if (orbitStage) orbitStage.style.display = 'none';
    if (!qStage) return;

    const answeredSoFar = this.totalCards - this.remainingQuestions.length;
    qStage.style.display = 'block';
    qStage.innerHTML = `
      <div class="zb-modal">
        <div style="font-size:12px;color:#ffd166;margin-bottom:6px;">
          ไพ่ที่จุ่มได้ · ลำดับที่ ${answeredSoFar} / ${this.totalCards} (ไพ่ใบนี้หายไปแล้ว จะไม่ถามซ้ำ)
        </div>
        <div class="zb-q-text">${picked.q}</div>
        <div class="zb-choices">
          ${picked.choices
            .map(
              (c, cIdx) =>
                `<button type="button" class="zb-choice-btn" data-cidx="${cIdx}">${c}</button>`
            )
            .join('')}
        </div>
        <div id="zb-answer-result"></div>
      </div>
    `;

    qStage.querySelectorAll('.zb-choice-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = Number(btn.dataset.cidx);
        this.handleAnswer(picked, chosen, qStage);
      });
    });
  }

  handleAnswer(questionObj, chosenIndex, qStage) {
    qStage.querySelectorAll('.zb-choice-btn').forEach((b) => {
      b.disabled = true;
    });

    const isCorrect = chosenIndex === questionObj.answerIndex;
    if (isCorrect) {
      this.correctCount += 1;
    } else {
      this.mistakes += 1;
    }
    this.updateHUD();

    const resultBox = qStage.querySelector('#zb-answer-result');
    const exceededMistakes = this.mistakes > this.maxMistakesAllowed;
    const noCardsLeft = this.remainingQuestions.length === 0;

    const statusLabel = isCorrect
      ? '✔ ข้อนี้ตอบถูก!'
      : `✘ ข้อนี้ตอบผิด! (ผิดไปแล้ว ${this.mistakes} ครั้ง · ผิดเกิน ${this.maxMistakesAllowed} ครั้งแพ้ทันที)`;

    const explanationHtml = isCorrect
      ? `<div style="margin-top:4px;"><b>เฉลยและเหตุผล:</b> ${questionObj.reason}</div>`
      : `<div style="margin-top:4px;"><b>เฉลยที่ถูก:</b> ${questionObj.choices[questionObj.answerIndex]} — ${questionObj.reason}</div>`;

    let actionText = 'จุ่มไพ่ใบถัดไป';
    if (exceededMistakes) {
      actionText = 'ผิดเกิน 3 ครั้ง — ดูผลแพ้บอส';
    } else if (noCardsLeft) {
      actionText = 'ตอบครบทั้ง 10 ข้อ — ดูผลสรุปการต่อสู้';
    }

    if (resultBox) {
      resultBox.innerHTML = `
        <div class="zb-feedback ${isCorrect ? 'is-correct' : 'is-wrong'}">
          <div><b>${statusLabel}</b></div>
          ${explanationHtml}
        </div>
        <button type="button" class="zb-next-btn" id="zb-continue-btn">${actionText}</button>
      `;
    }

    resultBox.querySelector('#zb-continue-btn')?.addEventListener('click', () => {
      this.currentQuestion = null;
      if (exceededMistakes) {
        this.renderDefeatScreen(qStage);
      } else if (noCardsLeft) {
        this.renderVictoryScreen(qStage);
      } else {
        qStage.style.display = 'none';
        const orbitStage = this.rootEl?.querySelector('#zb-stage-orbit');
        if (orbitStage) orbitStage.style.display = 'flex';
      }
    });
  }

  renderDefeatScreen(qStage) {
    this.stopOrbitLoop();
    qStage.innerHTML = `
      <div class="zb-modal" style="text-align:center;">
        <div style="font-size:20px;font-weight:700;color:#ff8585;margin-bottom:8px;">
          พ่ายแพ้ให้แก่ ซาไนท · เจ้ามารแห่งการทำลาย!
        </div>
        <div style="font-size:14px;color:#f3e5f5;margin-bottom:14px;">
          คุณตอบผิดเกิน 3 ครั้ง (ตอบถูก ${this.correctCount}/${this.totalCards} ข้อ · ผิด ${this.mistakes} ครั้ง)<br/>
          พลังแห่งความหม่นหมองยังคงปิดผนึกประตูสู่เมืองไว้ ลองตั้งสติแล้วเริ่มจุ่มไพ่ 10 ใบใหม่อีกครั้ง!
        </div>
        <button type="button" class="zb-next-btn" id="zb-retry-btn">↻ เริ่มสู้ซาไนทใหม่ (ไพ่ 10 ใบ)</button>
      </div>
    `;

    qStage.querySelector('#zb-retry-btn')?.addEventListener('click', () => {
      this.active = false;
      this.startEncounter();
    });
  }

  renderVictoryScreen(qStage) {
    this.stopOrbitLoop();
    const total = this.totalCards;
    const scorePercent = Math.round((this.correctCount / total) * 100);

    qStage.innerHTML = `
      <div class="zb-modal">
        <div style="font-size:20px;font-weight:700;color:#7ef5c4;margin-bottom:8px;text-align:center;">
          ✦ เอาชนะ ซาไนท ได้สำเร็จ & ปลดล็อกประตูสู่เมืองแล้ว! ✦
        </div>
        <div style="font-size:14px;line-height:1.6;margin-bottom:12px;">
          <div>• <b>ผลคะแนน:</b> ตอบถูก ${this.correctCount} / ${total} ข้อ (${scorePercent}%) · ผิด ${this.mistakes} ครั้ง</div>
          <div>• <b>รางวัลที่ได้รับ:</b> +150 Gold, โพชั่น +3 ชิ้น, +150 EXP</div>
          <div>• <b>สถานะประตูสู่เมือง:</b> เปิดออกแล้ว พร้อมเดินทางสู่เมืองถัดไป!</div>
        </div>
        <div style="text-align:center;">
          <button type="button" class="zb-next-btn" id="zb-finish-btn">เปิดประตูสู่เมืองและกลับสู่หมู่บ้าน</button>
        </div>
      </div>
    `;

    qStage.querySelector('#zb-finish-btn')?.addEventListener('click', () => {
      this.finishVictory();
    });
  }

  finishVictory() {
    const s = this.scene;
    if (s.quests) {
      s.quests.zaniteDefeated = true;
      s.quests.subQuest3Completed = true;
    }
    if (s.stats) {
      s.stats.gold = (s.stats.gold || 0) + 150;
      s.stats.potions = (s.stats.potions || 0) + 3;
    }
    s.addExp?.(150);
    s.syncSubQuest3Visibility?.();
    s.updateQuest?.();
    s.saveGame?.();

    this.active = false;
    this.destroyUI();
    s.setMovementLocked?.(false);
    s.syncTouchControlsVisibility?.();

    s.ui?.say?.(
      'ซาไนท · เจ้ามารแห่งการทำลาย',
      [
        'โรแมน... ไม่สิ ข้าคือ "ซาไนท" เทพแห่งการทำร้ายสีสัน ผู้ซ่อนตัวอยู่เบื้องหลังความหม่นหมองของหมู่บ้านรูบิซ่า!',
        'ไม่น่าเชื่อเลยว่าเจ้าจะเข้าใจความหมายของวรรณะสี ความรู้สึกของสี และสมดุลสีได้ครบถ้วนทั้ง 10 ข้อเช่นนี้...',
        'ผนึกแห่งความมืดที่ประตูสู่เมืองสลายไปแล้ว! จงก้าวผ่านประตูแห่งแสงสีไปสู่เมืองถัดไปเถิด!',
      ],
      () => {
        s.ui?.toast?.('✦ ปราบซาไนทสำเร็จ! ประตูสู่เมืองเปิดออกแล้ว ✦');
      }
    );
  }

  destroyUI() {
    this.stopOrbitLoop();
    this.rootEl?.remove();
    this.rootEl = null;
    document.getElementById('zanite-boss-style')?.remove();
  }
}
