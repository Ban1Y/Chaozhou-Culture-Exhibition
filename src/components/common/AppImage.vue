<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  ratio: { type: String, default: '4 / 3' },
  priority: { type: Boolean, default: false }
})

const failed = ref(false)

watch(
  () => props.src,
  () => {
    failed.value = false
  }
)
</script>

<template>
  <div class="app-image" :style="{ aspectRatio: ratio }">
    <img
      v-if="!failed"
      :src="src"
      :alt="alt"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : 'auto'"
      decoding="async"
      @error="failed = true"
    />
    <div v-else class="app-image-fallback" role="img" :aria-label="alt || '图片暂缺'">
      <span>潮</span>
    </div>
  </div>
</template>

<style scoped>
.app-image {
  position: relative;
  width: 100%;
  overflow: hidden;
  background: linear-gradient(135deg, var(--c-paper-3), var(--c-paper-2));
}

.app-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.app-image-fallback {
  display: grid;
  place-items: center;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, #9a2c24, #6f1b16);
  color: rgba(233, 215, 184, 0.85);
  font-family: var(--font-serif);
  font-size: 1.8rem;
}

.app-image-fallback span {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 10px;
  border: 1px solid rgba(233, 215, 184, 0.45);
}
</style>
