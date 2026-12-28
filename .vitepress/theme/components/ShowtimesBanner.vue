<script setup lang="ts">
const ROLES = [
  ['TL', '#ef4444'],
  ['TLC', '#eab308'],
  ['ENC', '#22c55e'],
  ['ED', '#3b82f6'],
  ['TM', '#6366f1'],
  ['TS', '#a855f7'],
  ['QC', '#f43f5e'],
]
const ROWS = 9
const COLUMNS = 21

// Every row starts with another role
const chip = (row: number, column: number) => ROLES[(row * 3 + column) % ROLES.length]
const isDone = (row: number, column: number) => (row * 5 + column * 3) % 11 < 6

// The logo: seven episodes are done, one is pending, and four are left
const petal = (n: number) => (n <= 7 ? 'var(--done)' : n === 8 ? 'url(#banner-pending)' : 'var(--todo)')
</script>

<template>
  <div class="banner">
    <div class="chips" aria-hidden="true">
      <div v-for="row in ROWS" :key="row" class="row">
        <span
          v-for="column in COLUMNS"
          :key="column"
          class="chip"
          :class="{ done: isDone(row, column) }"
          :style="{ '--role': chip(row, column)[1] }"
          >{{ isDone(row, column) ? '✓ ' : '' }}{{ chip(row, column)[0] }}</span
        >
      </div>
    </div>
    <div class="content">
      <svg viewBox="30 30 452 452" aria-hidden="true">
        <pattern
          id="banner-pending"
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
      <span>Showtimes</span>
    </div>
  </div>
</template>

<style scoped>
/* The same colors as the logo of the web UI */
.banner {
  --ground: #fdeee6;
  --text: #46302c;
  --chip-text: #000;
  --chip-done: #a98d83;
  --chip-done-border: #e6cfc4;
  --done: #b24b6b;
  --pending: #7fa32b;
  --shade: #d5e3ae;
  --todo: #ebc3c4;
  --hands: #46302c;
  position: relative;
  height: 200px;
  margin-bottom: 32px;
  overflow: hidden;
  border-radius: 12px;
  background: var(--ground);
  user-select: none;
}

.dark .banner {
  --ground: #30241f;
  --text: #fff;
  --chip-text: #fff;
  --chip-done: #7d675f;
  --chip-done-border: #56443d;
  --done: #f46fa9;
  --pending: #c8ea76;
  --shade: #66733f;
  --todo: #6b544e;
  --hands: #fbdbcb;
}

.chips {
  position: absolute;
  inset: 0 -20%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 10px;
  transform: rotate(-12deg);
}

.row {
  display: flex;
  justify-content: center;
  gap: 10px;
}

.chip {
  flex-shrink: 0;
  padding: 3px 12px;
  border: 1px solid var(--role);
  border-radius: 6px;
  background: color-mix(in srgb, var(--role) 30%, var(--ground));
  color: color-mix(in srgb, var(--role) 55%, var(--chip-text));
  font-family: var(--vp-font-family-mono);
  font-size: 13px;
  font-weight: 600;
  line-height: 20px;
}

.chip.done {
  border-color: var(--chip-done-border);
  background: none;
  color: var(--chip-done);
}

.content {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background: radial-gradient(
    ellipse 60% 95% at center,
    var(--ground) 55%,
    color-mix(in srgb, var(--ground) 40%, transparent) 100%
  );
  color: var(--text);
  font-size: 44px;
  font-weight: 700;
  letter-spacing: -0.02em;
}

.content svg {
  width: 116px;
  height: 116px;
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

@keyframes turn {
  from {
    transform: rotate(var(--from));
  }
  to {
    transform: rotate(calc(var(--from) + 360deg));
  }
}

@media (max-width: 480px) {
  .banner {
    height: 150px;
  }

  .content {
    gap: 14px;
    font-size: 32px;
  }

  .content svg {
    width: 84px;
    height: 84px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .hour,
  .minute {
    transform: rotate(var(--from));
    animation: none;
  }
}
</style>
