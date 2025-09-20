class SlotMachine {

  constructor(reels = 3, symbols = ['7️⃣', '🍒', '🍋', '🍊', '🍇', '🍌', '🍓', '🔔']) {
    this.reels = reels;        // Number of reels
    this.symbols = symbols;    // Possible symbols
    this.events = {};          // Store event callbacks
  }

  // Register event callback
  on(eventName, callback) {
    if (!this.events[eventName]) this.events[eventName] = [];
    this.events[eventName].push(callback);
    return this; // Enable chaining
  }

  // Trigger event
  #emit(eventName, ...args) {
    (this.events[eventName] || []).forEach(cb => cb(...args));
  }

  // Reset reels
  reset() {
    this.currentReels = Array(this.reels).fill(null);
    this.#emit('reset');
    return this; // Enable chaining
  }

  // Generate symbol for single reel
  spinReel() {
    const idx = Math.floor(Math.random() * this.symbols.length);
    return this.symbols[idx];
  }

  // Player pulls lever
  spin() {
    this.#emit('spinStart');

    this.currentReels = [];

    // Simulate each reel stopping
    for (let i = 0; i < this.reels; i++) {
      const symbol = this.spinReel();
      this.currentReels.push(symbol);
      this.#emit('reelStop', i + 1, symbol);
    }

    this.#emit('allReelsStop', this.currentReels);

    // Determine result
    const [first] = this.currentReels;
    const win = this.currentReels.every(s => s === first);

    if (!win) {
      this.#emit('lose', this.currentReels);
      return;
    }
    if (first === '7️⃣') {
      this.#emit('jackpot', this.currentReels);
      return;
    }
    this.#emit('win', this.currentReels);
  }
}

export default SlotMachine;
