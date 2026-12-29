<script setup lang='ts'>
import type { DrawCountdown } from '@/views/Home/type'
import { toRefs } from 'vue'
import { useI18n } from 'vue-i18n'
import { LotteryStatus } from '@/views/Home/type'

interface Props {
    currentStatus: LotteryStatus
    tableData: any[]
    countdown: DrawCountdown | null
    startLottery: () => void
    stopLottery: () => void
    continueLottery: () => void
    quitLottery: () => void
}
const props = defineProps<Props>()

const { currentStatus, tableData, countdown, startLottery, stopLottery, continueLottery, quitLottery } = toRefs(props)
const { t } = useI18n()
</script>

<template>
  <template v-if="countdown">
    <div
      v-if="countdown.remaining <= 2"
      :key="countdown.remaining"
      class="countdown-pulse"
      aria-hidden="true"
    />
  </template>
  <Transition name="countdown-fade">
      <div v-if="countdown" class="draw-countdown" :class="{ 'draw-countdown--final': countdown.remaining <= 2 }">
        <span class="countdown-label">{{ t('viewTitle.drawCountdown') }}</span>
        <div class="countdown-lights" aria-hidden="true">
          <span
            v-for="light in 5"
            :key="light"
            :class="{ 'countdown-light--lit': light <= Math.ceil(5 * countdown.remaining / countdown.total) }"
          />
        </div>
        <output class="countdown-clock" role="timer" :aria-label="t('viewTitle.drawCountdown')">
          <span :key="countdown.remaining" class="countdown-number">{{ countdown.remaining }}</span>
        </output>
      </div>
  </Transition>
  <div class="stage-controls">
    <button
      v-if="countdown === null && tableData.length > 0 && (currentStatus === LotteryStatus.init || currentStatus === LotteryStatus.ready)"
      class="stage-button"
      @click="startLottery"
    >
      <span aria-hidden="true">✦</span>
      {{ t('button.start') }}
    </button>

    <button
      v-if="currentStatus === LotteryStatus.running && countdown === null"
      class="stage-button"
      @click="stopLottery"
    >
      {{ t('button.selectLucky') }}
    </button>

    <template v-if="currentStatus === LotteryStatus.end">
      <button class="stage-button" @click="continueLottery">
        {{ t('button.continue') }}
      </button>
      <button class="stage-button stage-button--secondary" @click="quitLottery">
        {{ t('button.cancel') }}
      </button>
    </template>
  </div>
</template>

<style scoped>
.stage-controls {
  position: fixed;
  inset: auto 0 max(2rem, 5vh);
  z-index: 21;
  display: flex;
  justify-content: center;
  gap: .75rem;
  pointer-events: none;
}

.stage-button {
  min-height: 3.5rem;
  padding: .65rem clamp(1.25rem, 5vw, 3.25rem);
  border: 1px solid #ffe3a1;
  border-radius: .5rem;
  background: #f4d392;
  color: #10212b;
  box-shadow: 0 .5rem 2rem #0006;
  font-size: clamp(1rem, 2.5vw, 1.375rem);
  font-weight: 700;
  cursor: pointer;
  pointer-events: auto;
}

.stage-button span {
  margin-inline-end: .25em;
}

.stage-button:hover:not(:disabled) {
  background: #ffe8b4;
}

.stage-button:focus-visible {
  outline: 3px solid #81e5dc;
  outline-offset: 5px;
}

.stage-button:disabled {
  opacity: .5;
  cursor: default;
}

.stage-button--secondary {
  background: #112733;
  color: #ffe8b4;
}

.stage-button--secondary:hover:not(:disabled) {
  background: #254450;
}

.draw-countdown {
  --countdown-accent: #f4d392;
  position: fixed;
  inset: auto auto max(2rem, 5vh, env(safe-area-inset-bottom)) 50%;
  z-index: 20;
  display: grid;
  grid-template-columns: auto minmax(3.5rem, 1fr) minmax(1.75rem, auto);
  align-items: center;
  gap: clamp(.6rem, 2vw, 1.25rem);
  width: min(23rem, calc(100vw - 2rem));
  padding: .75rem clamp(.85rem, 3vw, 1.5rem);
  transform: translateX(-50%);
  border: 1px solid #f4d39262;
  border-radius: 2rem;
  background: #0c1c29c9;
  backdrop-filter: blur(12px);
  color: #f8ebd0;
  pointer-events: none;
}

.draw-countdown--final {
  --countdown-accent: #ffae70;
}

.countdown-label {
  font-size: clamp(.75rem, 2.5vw, 1rem);
  font-weight: 600;
  white-space: nowrap;
}

.countdown-lights {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: clamp(.2rem, 1vw, .45rem);
}

.countdown-lights span {
  height: .24rem;
  border-radius: 1rem;
  background: #f8ebd030;
  transition: background-color 300ms ease, box-shadow 300ms ease;
}

.countdown-lights .countdown-light--lit {
  background: var(--countdown-accent);
  box-shadow: 0 0 .7rem var(--countdown-accent);
}

.countdown-clock {
  color: var(--countdown-accent);
  font-size: clamp(1.25rem, 4vw, 1.85rem);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  text-align: end;
  line-height: 1;
}

.countdown-number {
  display: inline-block;
  animation: focus-count 400ms ease-out both;
}

.countdown-pulse {
  position: fixed;
  inset: 0;
  z-index: 19;
  pointer-events: none;
  box-shadow: inset 0 0 clamp(3rem, 10vw, 8rem) #ff9b605c;
  animation: stage-pulse 900ms ease-out both;
}

@keyframes focus-count {
  from { opacity: .35; filter: blur(4px); transform: translateY(3px); }
  to { opacity: 1; filter: blur(0); transform: translateY(0); }
}

@keyframes stage-pulse {
  0%, 100% { opacity: 0; }
  24% { opacity: .72; }
}

.countdown-fade-leave-active {
  transition: opacity 260ms ease-out, filter 260ms ease-out;
}

.countdown-fade-leave-to {
  opacity: 0;
  filter: blur(4px);
}

@media (prefers-reduced-motion: reduce) {
  .countdown-number, .countdown-pulse { animation: none; }
  .countdown-pulse { opacity: .3; }
  .countdown-lights span, .countdown-fade-leave-active { transition: none; }
}
</style>
