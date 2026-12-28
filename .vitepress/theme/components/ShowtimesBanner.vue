<script setup lang="ts">
import LogoClock from './LogoClock.vue'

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
      <LogoClock />
      <span>Showtimes</span>
    </div>
  </div>
</template>

<style scoped>
.banner {
  --ground: #fdeee6;
  --text: #46302c;
  --chip-text: #000;
  --chip-done: #a98d83;
  --chip-done-border: #e6cfc4;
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
</style>
