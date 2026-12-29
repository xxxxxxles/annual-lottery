<script setup lang="ts">
import { storeToRefs } from 'pinia'
import useStore from '@/store'
import HeaderTitle from './components/HeaderTitle/index.vue'
import OptionButton from './components/OptionsButton/index.vue'
import PrizeList from './components/PrizeList/index.vue'
import StarsBackground from './components/StarsBackground/index.vue'
import WinnerReveal from './components/WinnerReveal.vue'
import { LotteryStatus } from './type'
import { useViewModel } from './useViewModel'
import 'vue-toast-notification/dist/theme-sugar.css'

const viewModel = useViewModel()
const { setDefaultPersonList, tableData, currentStatus, countdown, stopLottery, containerRef, startLottery, continueLottery, quitLottery, isInitialDone, titleFont, titleFontSyncGlobal, visibleWinners, revealedCount, showLatestInCenter, totalWinners, winnerGroupSize, winnerLayout, luckyColor } = viewModel
const globalConfig = useStore().globalConfig

const { getTopTitle: topTitle, getTextColor: textColor, getTextSize: textSize, getBackground: homeBackground } = storeToRefs(globalConfig)
</script>

<template>
  <HeaderTitle
    :table-data="tableData"
    :text-size="textSize"
    :text-color="textColor"
    :top-title="topTitle"
    :set-default-person-list="setDefaultPersonList"
    :is-initial-done="isInitialDone"
    :title-font="titleFont"
    :title-font-sync-global="titleFontSyncGlobal"
  />
  <div id="container" ref="containerRef" class="3dContainer" :style="{ color: textColor }">
    <WinnerReveal
      v-if="revealedCount"
      :winners="visibleWinners"
      :columns="winnerGroupSize"
      :layout="winnerLayout"
      :show-latest-in-center="showLatestInCenter"
      :revealed="revealedCount"
      :total="totalWinners"
      :card-color="luckyColor"
    />
    <OptionButton
      :current-status="currentStatus"
      :table-data="tableData"
      :countdown="countdown"
      :start-lottery="startLottery"
      :stop-lottery="stopLottery"
      :continue-lottery="continueLottery"
      :quit-lottery="quitLottery"
    />
  </div>
  <StarsBackground :home-background="homeBackground" />
  <PrizeList
    v-show="!revealedCount || winnerLayout === 'center'"
    class="absolute left-0 top-32"
    :inert="countdown !== null || currentStatus === LotteryStatus.running || revealedCount > 0"
  />
</template>

<style scoped lang="scss">
</style>
