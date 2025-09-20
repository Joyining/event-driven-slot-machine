import SlotMachine from './SlotMachine.js';

const machine = new SlotMachine();

// Register events
machine
    .on('spinStart', () => console.log('Pull the lever! Start spinning!'))
    .on('reelStop', (i, symbol) => console.log(`Reel ${i} stopped: ${symbol}`))
    .on('allReelsStop', reels => console.log('All reels stopped!'))
    .on('win', reels => console.log(`You win! Reels: ${reels}`))
    .on('lose', reels => console.log(`You lose! Reels: ${reels}`))
    .on('jackpot', reels => console.log(`JACKPOT!!! Reels: ${reels}`))
    .on('reset', () => console.log('Reels have been reset!'))
    .reset()
    .spin();
// machine.on('hello', () => console.log('Hello world!'));

// Demo
// machine.reset();
// machine.spin();
// machine.emit('hello');
