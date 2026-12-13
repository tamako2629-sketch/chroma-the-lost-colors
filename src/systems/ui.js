import { SaveSystem } from "./save.js";

export class UI {
  constructor(save) {
    this.save = save || new SaveSystem();
    this.lines = [];
    this.index = 0;
    this.auto = false;
    this.autoTimer = null;
    this.onDone = null;
    this.onDialogueOpen = null;
    this.onDialogueClose = null;
    this.questHint = 'ภารกิจ: เดินไปคุยกับ "ลูมิแอร์" ผู้นำหมู่บ้านปริซึม';

    this.dialogue = document.getElementById("dialogue");
    this.speakerEl = document.getElementById("speaker");
    this.textEl = document.getElementById("dialogue-text");

    document.getElementById("next-btn")?.addEventListener("click", () => this.next());
    document.getElementById("skip-btn")?.addEventListener("click", () => this.finish());
    document.getElementById("auto-btn")?.addEventListener("click", (e) => {
      this.auto = !this.auto;
      e.currentTarget.textContent = `AUTO: ${this.auto ? "ON" : "OFF"}`;
      if (this.auto) {
        this.scheduleAuto();
      } else {
        clearTimeout(this.autoTimer);
      }
    });
    document.getElementById("save-btn")?.addEventListener("click", () => {
      const worldScene =
        window.chromaGame?.scene?.getScene?.("World") ||
        window.chromaGame?.scene?.scenes?.[0];
      worldScene?.saveGame?.();
      this.toast("บันทึกความคืบหน้าแล้ว");
    });
    document.getElementById("help-btn")?.addEventListener("click", () => this.showHelp());
    document.getElementById("quest-btn")?.addEventListener("click", () => {
      this.toast(this.questHint);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        this.hideDialogue();
        this.hideBattle();
      }
    });
  }

  setQuestHint(text) {
    if (typeof text === "string" && text.trim()) {
      this.questHint = text.trim();
    }
  }

  say(speaker, lines, onDone = () => {}) {
    this.lines = Array.isArray(lines) ? lines : [lines];
    this.index = 0;
    this.onDone = typeof onDone === "function" ? onDone : null;

    if (this.speakerEl) {
      this.speakerEl.textContent = speaker || "";
    }
    if (this.dialogue) {
      this.dialogue.classList.remove("hidden");
    }

    this.renderLine();
    if (this.auto) {
      this.scheduleAuto();
    }

    if (typeof this.onDialogueOpen === "function") {
      this.onDialogueOpen(speaker);
    }
  }

  renderLine() {
    if (this.textEl) {
      this.textEl.textContent = this.lines[this.index] || "";
    }
  }

  next() {
    if (this.index < this.lines.length - 1) {
      this.index++;
      this.renderLine();
      if (this.auto) {
        this.scheduleAuto();
      }
    } else {
      this.finish();
    }
  }

  finish() {
    clearTimeout(this.autoTimer);
    this.autoTimer = null;
    if (this.dialogue) {
      this.dialogue.classList.add("hidden");
    }
    if (typeof this.onDialogueClose === "function") {
      this.onDialogueClose();
    }
    const cb = this.onDone;
    this.onDone = null;
    if (cb) cb();
  }

  hideDialogue() {
    clearTimeout(this.autoTimer);
    this.autoTimer = null;
    if (this.dialogue) {
      this.dialogue.classList.add("hidden");
    }
    if (typeof this.onDialogueClose === "function") {
      this.onDialogueClose();
    }
  }

  scheduleAuto() {
    clearTimeout(this.autoTimer);
    this.autoTimer = setTimeout(() => this.next(), 3500);
  }

  showBattle() {
    document.getElementById("battle")?.classList.remove("hidden");
  }

  hideBattle() {
    document.getElementById("battle")?.classList.add("hidden");
  }

  toast(msg) {
    const n = document.getElementById("notice");
    if (!n) return;
    n.textContent = msg;
    n.classList.remove("hidden");
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      n.classList.add("hidden");
    }, 2200);
  }

  showHelp() {
    this.say(
      "วิธีเล่น",
      [
        "ใช้ WASD หรือปุ่มลูกศร (หรือปุ่มทิศทางบนจอ) เพื่อเดินสำรวจหมู่บ้าน",
        'เข้าใกล้ "ลูมิแอร์" แล้วกด E (หรือปุ่มคุย) เพื่อรับฟังเรื่องเล่าและคำแนะนำ',
        "เดินสำรวจรอบหมู่บ้านเพื่อพบสไลม์และรับมือกับการต่อสู้",
        "ทำภารกิจและเก็บ EXP เพื่อเพิ่มเลเวล แล้วกลับมาฟื้นฟูสีสันให้โลก Chroma",
      ],
      () => {}
    );
  }
}