<script setup lang='ts'>
import { toRefs } from 'vue'
import { useI18n } from 'vue-i18n'
import { LotteryStatus } from '@/views/Home/type'

interface Props {
    currentStatus: LotteryStatus
    tableData: any[]
    countdown: number | null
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
  <output v-if="countdown !== null" class="draw-countdown" role="timer">{{ countdown }}</output>
  <div class="stage-controls">
    <button
      v-if="tableData.length > 0 && (currentStatus === LotteryStatus.init || currentStatus === LotteryStatus.ready)"
      class="stage-button"
      :disabled="countdown !== null"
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
  position: fixed;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  z-index: 20;
  pointer-events: none;
  display: grid;
  place-items: center;
  width: clamp(6rem, 16vw, 11rem);
  aspect-ratio: 1;
  border-radius: 1rem;
  border: 1px solid #f4d392;
  background: #10212bf5;
  color: #ffe8b4;
  font-size: clamp(3.75rem, 11vw, 7.5rem);
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 1rem 4rem #0009;
}
</style>
