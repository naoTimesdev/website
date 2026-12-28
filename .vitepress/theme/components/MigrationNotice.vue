<script setup lang="ts">
import { useData } from 'vitepress'

const { page } = useData()
</script>

<template>
  <div
    v-if="page.relativePath === 'index.md' || page.relativePath.startsWith('docs/')"
    class="warning custom-block migration-notice"
  >
    <p>
      naoTimes akan pindah ke versi baru pada <strong>awal Januari 2027</strong> ke infrastruktur baru!
      <a href="/blog/2026-12-28-migrasi">Baca selengkapnya</a>
    </p>
  </div>
</template>

<style scoped>
.migration-notice {
  max-width: 1152px;
  margin: 16px auto 24px;
}

.custom-block.migration-notice {
  padding: 16px;
}

.migration-notice p {
  margin: 0;
}
</style>
