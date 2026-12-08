/* Kelas 1: STACK - riwayat aktivitas & undo */

    class ActivityStack {
      constructor() { this.items = []; }
      push(action) { this.items.push({ ...action, timestamp: getFormattedNow() }); }
      pop() { return this.items.pop() || null; }
      peek() { return this.items[this.items.length - 1] || null; }
      toArrayReversed() { return [...this.items].reverse(); }
    }
