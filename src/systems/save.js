export class SaveSystem {
  constructor() {
    this.key = 'chroma-lost-colors-save-v1';
  }

  load() {
    try {
      return JSON.parse(localStorage.getItem(this.key)) || null;
    } catch {
      return null;
    }
  }

  save(data) {
    localStorage.setItem(this.key, JSON.stringify({ ...data, savedAt: Date.now() }));
    const el = document.getElementById('save-status');
    if (el) el.textContent = 'บันทึกแล้ว ✓';
  }

  hasSave() {
    return Boolean(this.load());
  }

  clear() {
    localStorage.removeItem(this.key);
  }
}