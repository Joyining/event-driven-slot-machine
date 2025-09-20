class OldSlotMachine {
  constructor(reels = 3, symbols = ['7️⃣', '🍒', '🍋', '🍊', '🍇', '🍌', '🍓', '🔔']) {
    this.reels = reels;        // Number of reels
    this.symbols = symbols;    // Possible symbols
    this.currentReels = Array(this.reels).fill(null);

    // Old-style event properties
    this.onReset = null;
    this.onSpinStart = null;
    this.onReelStop = null;
    this.onAllReelsStop = null;
    this.onWin = null;
    this.onLose = null;
    this.onJackpot = null;
  }

  // Reset reels
  reset() {
    this.currentReels = Array(this.reels).fill(null);
    if (this.onReset) this.onReset();
  }

  // Generate symbol for single reel
  spinReel() {
    const idx = Math.floor(Math.random() * this.symbols.length);
    return this.symbols[idx];
  }

  // Player pulls lever
  spin() {
    if (this.onSpinStart) this.onSpinStart();

    this.currentReels = [];

    // Simulate each reel stopping
    for (let i = 0; i < this.reels; i++) {
      const symbol = this.spinReel();
      this.currentReels.push(symbol);
      if (this.onReelStop) this.onReelStop(i + 1, symbol);
    }

    if (this.onAllReelsStop) this.onAllReelsStop(this.currentReels);

    // Determine result
    const [first] = this.currentReels;
    const win = this.currentReels.every(s => s === first);

    if (!win) {
      if (this.onLose) this.onLose(this.currentReels);
      return;
    }

    if (first === '7️⃣') {
      if (this.onJackpot) this.onJackpot(this.currentReels);
      return;
    }

    if (this.onWin) this.onWin(this.currentReels);
  }
}

export default OldSlotMachine;
