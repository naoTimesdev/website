<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, useId } from 'vue'

/** With `broken`, both hands spin the way they do while the web UI loads or cannot reach the API */
const { broken } = defineProps<{ broken?: boolean }>()

const PETAL = { cy: -158, rx: 34, ry: 60 }

const clip = useId()
// Eight o'clock, as in the logo. They only count up, a hand must not turn back
const tick = ref(8 * 12)
const hour = computed(() => Math.floor(tick.value / 12))
const pending = computed(() => hour.value % 12 || 12)

let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  if (broken) {
    return
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

  timer = setInterval(() => {
    if (!document.hidden && !reduced.matches) {
      tick.value++
    }
  }, 1000)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <!-- `LogoClock.vue` of the web UI: the short hand goes to the next petal after each turn of the long one -->
  <svg class="clock" :class="{ broken }" viewBox="-226 -226 452 452" aria-hidden="true">
    <clipPath :id="clip"><ellipse v-bind="PETAL" /></clipPath>
    <g v-for="n in 12" :key="n" :transform="`rotate(${n * 30 - 15})`">
      <ellipse v-bind="PETAL" class="todo" />
      <g :clip-path="`url(#${clip})`" class="fade" :class="{ hidden: n !== pending }">
        <path d="M-34-218h68v120h-68z" class="shade" />
        <path d="M-52-158 52-210M-52-116 52-168M-52-74 52-126" class="stripes" />
      </g>
      <ellipse v-bind="PETAL" class="done fade" :class="{ hidden: n >= pending }" />
    </g>
    <path d="M0 0V-46" class="hand short" :style="{ transform: `rotate(${hour * 30 - 15}deg)` }" />
    <path d="M0 0V-64" class="hand long" :style="{ transform: `rotate(${tick * 30 - 15}deg)` }" />
  </svg>
</template>

<style scoped>
/* The same colors as the logo of the web UI */
.clock {
  --done: #b24b6b;
  --pending: #7fa32b;
  --shade: #d5e3ae;
  --todo: #ebc3c4;
  --hands: #46302c;
}

.dark .clock {
  --done: #f46fa9;
  --pending: #c8ea76;
  --shade: #66733f;
  --todo: #6b544e;
  --hands: #fbdbcb;
}

.todo {
  fill: var(--todo);
}

.done {
  fill: var(--done);
}

.shade {
  fill: var(--shade);
}

.stripes {
  stroke: var(--pending);
  stroke-width: 21;
}

.fade {
  transition: opacity 0.3s;
}

.hidden {
  opacity: 0;
}

/* A little too far and back, like the hand of a real clock */
.hand {
  stroke: var(--hands);
  stroke-width: 34;
  stroke-linecap: round;
  transition: transform 0.25s cubic-bezier(0.4, 2.2, 0.6, 1);
}

/* Each hand its own way */
@media (prefers-reduced-motion: no-preference) {
  .broken .short {
    animation: mad-short 2.3s ease-in-out infinite;
  }

  .broken .long {
    animation: mad-long 1.7s ease-in-out infinite;
  }
}

@keyframes mad-long {
  from {
    transform: rotate(-15deg);
  }
  40% {
    transform: rotate(585deg);
  }
  55% {
    transform: rotate(625deg);
  }
  to {
    transform: rotate(1065deg);
  }
}

@keyframes mad-short {
  from {
    transform: rotate(225deg);
  }
  30% {
    transform: rotate(-75deg);
  }
  45% {
    transform: rotate(-105deg);
  }
  to {
    transform: rotate(-495deg);
  }
}
</style>
