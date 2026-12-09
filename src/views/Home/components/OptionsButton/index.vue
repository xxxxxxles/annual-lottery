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
  <div id="menu">
    <div v-if="tableData.length > 0 && (currentStatus === LotteryStatus.init || currentStatus === LotteryStatus.ready)" class="start">
      <button class="btn-stars" :disabled="countdown !== null" @click="startLottery">
        <strong>{{ t('button.start') }}</strong>
        <div id="container-stars">
          <div id="stars" />
        </div>

        <div id="glow">
          <div class="circle" />
          <div class="circle" />
        </div>
      </button>
    </div>

    <button v-if="currentStatus === LotteryStatus.running && countdown === null" class="btn-neon btn glass btn-lg" @click="stopLottery">
      {{ t('button.selectLucky') }}
    </button>

    <div v-if="currentStatus === LotteryStatus.end" class="flex justify-center gap-6 enStop">
      <div class="start">
        <button class="btn-stars" @click="continueLottery">
          <strong>{{ t('button.continue') }}</strong>
          <div id="container-stars">
            <div id="stars" />
          </div>

          <div id="glow">
            <div class="circle" />
            <div class="circle" />
          </div>
        </button>
      </div>

      <div class="start">
        <button class="btn-stars btn-cancel" @click="quitLottery">
          <strong>{{ t('button.cancel') }}</strong>
          <div id="container-stars">
            <div id="stars" />
          </div>

          <div id="glow">
            <div class="circle" />
            <div class="circle" />
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@use './index.scss';

.draw-countdown {
  position: fixed;
  inset: 50% auto auto 50%;
  transform: translate(-50%, -50%);
  z-index: 20;
  pointer-events: none;
  display: grid;
  place-items: center;
  width: clamp(6rem, 16vw, 12rem);
  aspect-ratio: 1;
  border-radius: 50%;
  border: 2px solid #ffd77a;
  background: #161128ed;
  color: #ffe7a6;
  font-size: clamp(3.75rem, 11vw, 8rem);
  font-weight: 800;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  box-shadow: 0 0 2rem #ffd77a66;
}
</style>
