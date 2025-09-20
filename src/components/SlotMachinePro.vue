<script setup>
import { ref } from 'vue';
import SlotMachine from './SlotMachine.vue';

const resultRef = ref();
const prizeRef = ref();

const awardPrize = (amount) => {};
const playAnimation = () => {};
const notifyLeaderboard = () => {};

const handleWin = reels => {
  const amount = 500;
  awardPrize(amount);
  notifyLeaderboard();
  resultRef.value.textContent = `You win! Reels: ${reels}`;
  prizeRef.value.textContent = `+${amount} coins`;
};

const handleLose = reels => {
  const amount = 0;
  resultRef.value.textContent = `You lose! Reels: ${reels}`;
  prizeRef.value.textContent = `+${amount} coins`;
};

const handleJackpot = reels => {
  const amount = 5000;
  awardPrize(amount);
  notifyLeaderboard();
  playAnimation();
  resultRef.value.textContent = `JACKPOT!!! Reels: ${reels}`;
  prizeRef.value.textContent = `+${amount} coins`;
};
</script>

<template>
  <div class="card">
    <h3>The Pro Slot Machine</h3>
    <SlotMachine
      :reels="5"
      :symbols="['7️⃣', '🍒', '🍋', '🍊', '🍇', '🍌', '🍓']"
      :on-win="handleWin"
      :on-lose="handleLose"
      :on-jackpot="handleJackpot"
    />
    <h4>
      <span ref="resultRef">&nbsp;</span>
      <br>
      <span ref="prizeRef" style="margin-left: 0.5em">&nbsp;</span>
    </h4>
  </div>
</template>
