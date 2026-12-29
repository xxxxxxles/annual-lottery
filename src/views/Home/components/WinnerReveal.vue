<script setup lang="ts">
import type { IPersonConfig } from '@/types/storeType'
import { useI18n } from 'vue-i18n'

defineProps<{
    winners: IPersonConfig[]
    columns: number
    layout: 'center' | 'left' | 'sides'
    showLatestInCenter: boolean
    revealed: number
    total: number
    cardColor: string
}>()

const { t } = useI18n()
</script>

<template>
  <section class="winner-reveal" :class="`winner-reveal--${layout}`" :style="{ '--winner-columns': columns, '--winner-color': cardColor }">
    <div class="winner-stage">
      <p class="winner-progress" role="status">
        {{ t('viewTitle.revealProgress', { revealed, total }) }}
      </p>
      <TransitionGroup tag="div" name="winner" class="winner-grid">
        <div
          v-for="(winner, index) in winners"
          :key="winner.id"
          class="winner-card"
          :class="{ 'winner-card--spotlight': layout !== 'center' && showLatestInCenter && index === winners.length - 1 }"
        >
          <span class="winner-name">{{ winner.name }}</span>
          <span v-if="winner.department" class="winner-department">{{ winner.department }}</span>
        </div>
      </TransitionGroup>
    </div>
  </section>
</template>

<style scoped>
.winner-reveal {
  position: fixed;
  inset: 0;
  z-index: 20;
  display: grid;
  place-items: center;
  pointer-events: none;
}

.winner-reveal::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: radial-gradient(ellipse at center, #070e1738, #070e17a8);
  animation: reveal-backdrop 520ms ease-out both;
}

.winner-stage {
  width: min(calc(100vw - 2rem), calc(var(--winner-columns) * 15rem));
  padding-inline: clamp(.25rem, 1.5vw, 1rem);
  color: #ffe0a0;
}

.winner-progress {
  margin: 0 0 1rem;
  text-align: center;
  font-size: clamp(.9rem, 2vw, 1.15rem);
  font-variant-numeric: tabular-nums;
  text-shadow: 0 2px 8px #000;
}

.winner-grid {
  display: grid;
  grid-template-columns: repeat(var(--winner-columns), minmax(0, 1fr));
  gap: clamp(.4rem, 2vw, 1rem);
  min-height: clamp(7rem, 20vw, 12rem);
}

.winner-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: .5rem;
  padding: clamp(.45rem, 2vw, 1rem);
  border: 1px solid #f7d88c;
  border-radius: 1rem;
  background: linear-gradient(145deg, #fff1cb18, #17051048), var(--winner-color);
  box-shadow: inset 0 0 0 4px #edc77535, 0 1rem 2.5rem #0007;
  text-align: center;
  animation: winner-arrival 850ms cubic-bezier(.22, .61, .36, 1) backwards;
}

.winner-reveal:not(.winner-reveal--center)::before {
  display: none;
}

.winner-reveal:not(.winner-reveal--center) .winner-stage {
  position: absolute;
  inset: 0;
  width: auto;
  padding: 0;
}

.winner-reveal:not(.winner-reveal--center) .winner-progress {
  position: absolute;
  inset: auto 0 max(6rem, 13vh);
  margin: 0;
}

.winner-reveal:not(.winner-reveal--center) .winner-grid {
  position: absolute;
  inset: 0 clamp(.65rem, 3vw, 3.5rem);
  grid-template-columns: minmax(0, min(17vw, 16rem)) 1fr minmax(0, min(17vw, 16rem));
  grid-template-rows: repeat(3, minmax(0, 1fr));
  grid-auto-flow: column;
  gap: clamp(.45rem, 1.4vh, .9rem) 0;
  align-content: center;
  height: clamp(12rem, 49vh, 28rem);
  margin-block: auto;
}

.winner-reveal:not(.winner-reveal--center) .winner-card {
  grid-column: 1;
  min-width: 0;
}

.winner-reveal--sides .winner-grid .winner-card:nth-child(n + 4) {
  grid-column: 3;
}

.winner-reveal:not(.winner-reveal--center) .winner-name {
  font-size: clamp(.75rem, 2.1vw, 2rem);
}

@media (max-width: 650px) and (orientation: portrait) {
  .winner-reveal:not(.winner-reveal--center) .winner-grid {
    inset: auto .75rem 8rem;
    grid-template-columns: minmax(0, 1fr) .5rem minmax(0, 1fr);
    height: auto;
    min-height: 0;
    grid-template-rows: repeat(3, 2rem);
    gap: .25rem 0;
  }

  .winner-reveal:not(.winner-reveal--center) .winner-progress {
    bottom: 6rem;
  }

  .winner-reveal:not(.winner-reveal--center) .winner-card {
    padding: .2rem .35rem;
    border-radius: .45rem;
  }

  .winner-reveal:not(.winner-reveal--center) .winner-department {
    display: none;
  }
}

.winner-name, .winner-department {
  overflow-wrap: anywhere;
}

.winner-name {
  font-size: clamp(1rem, 4vw, 2.5rem);
  font-weight: 750;
  line-height: 1.2;
}

.winner-department {
  font-size: clamp(.7rem, 2vw, 1rem);
  color: #fff2d3;
}

.winner-reveal:not(.winner-reveal--center) .winner-card--spotlight {
  position: fixed;
  top: 50%;
  left: 50%;
  z-index: 1;
  translate: -50% -50%;
  width: min(15rem, calc(100vw - 2rem));
  min-height: clamp(7rem, 20vw, 12rem);
}

.winner-reveal:not(.winner-reveal--center) .winner-card--spotlight .winner-name {
  font-size: clamp(1.2rem, 4vw, 2.4rem);
}

.winner-move {
  transition: transform 600ms cubic-bezier(.22, .61, .36, 1);
}

@keyframes reveal-backdrop {
  from { opacity: 0; }
}

@keyframes winner-arrival {
  from { opacity: 0; transform: translateY(.9rem) scale(.96); filter: blur(6px); }
  to { opacity: 1; transform: none; filter: none; }
}

@media (prefers-reduced-motion: reduce) {
  .winner-reveal::before, .winner-card { animation: none; }
  .winner-move { transition: none; }
}
</style>
