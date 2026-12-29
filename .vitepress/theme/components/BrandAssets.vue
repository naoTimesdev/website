<script setup lang="ts">
import { withBase } from 'vitepress'

/** `file` is the name in `/assets/brand/`, which has an SVG and a PNG of each */
defineProps<{
  items: { name: string; note?: string; file: string; on?: 'light' | 'dark'; small?: boolean }[]
}>()

const url = (file: string, type: string) => withBase(`/assets/brand/${file}.${type}`)
</script>

<template>
  <div class="assets">
    <div v-for="item in items" :key="item.file" class="asset">
      <div class="preview" :class="item.on">
        <img :src="url(item.file, 'svg')" :alt="`Logo ${item.name}`" width="112" height="112" />
      </div>
      <strong>{{ item.name }}</strong>
      <span v-if="item.note" class="note">{{ item.note }}</span>
      <span class="links">
        <a :href="url(item.file, 'svg')" download>SVG</a>
        <a :href="url(item.file, 'png')" download>PNG</a>
        <template v-if="item.small">
          <a :href="url(`${item.file}-small`, 'svg')" download>SVG kecil</a>
          <a :href="url(`${item.file}-small`, 'png')" download>PNG kecil</a>
        </template>
      </span>
    </div>
  </div>
</template>

<style scoped>
.assets {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 24px 16px;
  margin: 16px 0;
}

.asset {
  display: flex;
  flex-direction: column;
  font-size: 14px;
  line-height: 24px;
}

.preview {
  display: flex;
  justify-content: center;
  margin-bottom: 8px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

/* These show one theme, whatever the theme of the page is */
.preview.light {
  background: #fff;
}

.preview.dark {
  background: #1b1b1f;
}

.note {
  color: var(--vp-c-text-2);
}

.links {
  display: flex;
  flex-wrap: wrap;
  gap: 0 12px;
}
</style>
