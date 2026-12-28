<script setup lang="ts">
import { useId } from 'vue'

/** With `broken`, both hands spin the way they do while the web UI loads or cannot reach the API */
defineProps<{ broken?: boolean }>()

const pending = useId()

// Seven episodes are done, one is pending, and four are left
const petal = (n: number) => (n <= 7 ? 'var(--done)' : n === 8 ? `url(#${pending})` : 'var(--todo)')
</script>

<template>
  <svg class="clock" :class="{ broken }" viewBox="30 30 452 452" aria-hidden="true">
    <pattern
      :id="pending"
      width="42"
      height="42"
      patternUnits="userSpaceOnUse"
      patternTransform="rotate(-26)"
    >
      <path d="M0 0h42v42H0z" style="fill: var(--shade)" />
      <path d="M0 0h42v21H0z" style="fill: var(--pending)" />
    </pattern>
    <ellipse
      v-for="n in 12"
      :key="n"
      cx="256"
      cy="98"
      rx="34"
      ry="60"
      :style="{ fill: petal(n) }"
      :transform="`rotate(${n * 30 - 15} 256 256)`"
    />
    <g class="hands" stroke-width="34" stroke-linecap="round">
      <path class="hour" d="M256 256v-46" />
      <path class="minute" d="M256 256v-64" />
    </g>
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

.hands {
  stroke: var(--hands);
}

/* Every step ends at a petal */
.hour,
.minute {
  transform-origin: 256px 256px;
  animation: turn 12s steps(12) infinite;
}

.hour {
  --from: 225deg;
  animation-duration: 144s;
}

.minute {
  --from: 345deg;
}

.broken .hour {
  animation: turn 2.3s ease-in-out infinite reverse;
}

.broken .minute {
  animation: turn 1.7s ease-in-out infinite;
}

@keyframes turn {
  from {
    transform: rotate(var(--from));
  }
  to {
    transform: rotate(calc(var(--from) + 360deg));
  }
}

@media (prefers-reduced-motion: reduce) {
  .hour,
  .minute,
  .broken .hour,
  .broken .minute {
    transform: rotate(var(--from));
    animation: none;
  }
}
</style>
