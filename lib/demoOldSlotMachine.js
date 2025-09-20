import OldSlotMachine from './OldSlotMachine.js';

const machine = new OldSlotMachine();

// Register events
machine.onSpinStart = () => console.log('Pull the lever! Start spinning!');
machine.onReelStop = (i, symbol) => console.log(`Reel ${i} stopped: ${symbol}`);
machine.onAllReelsStop = reels => console.log('All reels stopped!');
machine.onWin = reels => console.log(`You win! Reels: ${reels}`);
machine.onLose = reels => console.log(`You lose! Reels: ${reels}`);
machine.onJackpot = reels => console.log(`JACKPOT!!! Reels: ${reels}`);
machine.onReset = () => console.log('Reels have been reset!');

// Demo
machine.reset();
machine.spin();
