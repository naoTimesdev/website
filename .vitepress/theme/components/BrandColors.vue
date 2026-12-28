<script setup lang="ts">
import { ref } from 'vue'

defineProps<{ colors: { name: string; hex: string; note?: string }[] }>()

const copied = ref('')

async function copy(hex: string) {
  try {
    await navigator.clipboard.writeText(hex)
    copied.value = hex
  } catch {
    // Not allowed here, the code can still be selected
    copied.value = ''
  }
}
</script>

<template>
  <div class="colors">
    <button
      v-for="color in colors"
      :key="color.name"
      type="button"
      :aria-label="`Salin ${color.hex}, ${color.name}`"
      @click="copy(color.hex)"
    >
      <span class="swatch" :style="{ background: color.hex }" />
      <strong>{{ color.name }}</strong>
      <code>{{ color.hex }}</code>
      <span v-if="color.note" class="note">{{ color.note }}</span>
    </button>
  </div>
  <p class="status" role="status">{{ copied ? `${copied} disalin` : '' }}</p>
</template>

<style scoped>
.colors {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

button {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  font-size: 14px;
  line-height: 22px;
  text-align: start;
  user-select: text;
}

.swatch {
  width: 100%;
  height: 72px;
  margin-bottom: 6px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
}

button:hover .swatch {
  border-color: var(--vp-c-text-3);
}

.note {
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.status {
  min-height: 24px;
  margin: 4px 0 16px;
  color: var(--vp-c-text-2);
  font-size: 13px;
}
</style>
