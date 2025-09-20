<script setup>
import SlotMachine from '../../lib/SlotMachine';

const props = defineProps({
  reels: {
    type: Number,
    default: undefined,
  },
  symbols: {
    type: Array,
    default: undefined,
  },
  onSpinStart: {
    type: Function,
    default: () => {},
  },
  onReelStop: {
    type: Function,
    default: () => {},
  },
  onAllReelsStop: {
    type: Function,
    default: () => {},
  },
  onWin: {
    type: Function,
    default: () => {},
  },
  onLose: {
    type: Function,
    default: () => {},
  },
  onJackpot: {
    type: Function,
    default: () => {},
  },
  onReset: {
    type: Function,
    default: () => {},
  },
});

const machine = new SlotMachine(props.reels, props.symbols);

machine.on('spinStart', () => props.onSpinStart);
machine.on('reelStop', (i, symbol) => props.onReelStop(i, symbol));
machine.on('allReelsStop', reels => props.onAllReelsStop(reels));
machine.on('win', reels => props.onWin(reels));
machine.on('lose', reels => props.onLose(reels));
machine.on('jackpot', reels => props.onJackpot(reels));
machine.on('reset', () => props.onReset());

const handleClick = () => {
  machine.reset();
  machine.spin();
};
</script>

<template>
  <button
    @click="handleClick"
  >
    Spin
  </button>
</template>
