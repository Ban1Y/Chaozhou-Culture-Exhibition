<script setup>
import { computed } from 'vue'
import { Calendar, Location } from '@element-plus/icons-vue'
import AppImage from '@/components/common/AppImage.vue'
import { typeMeta } from '@/data/activities'

const props = defineProps({
  activity: { type: Object, required: true }
})
const emit = defineEmits(['open'])

const meta = computed(() => typeMeta(props.activity.type))
</script>

<template>
  <article
    class="activity-card"
    role="button"
    tabindex="0"
    :aria-label="`查看「${activity.title}」详情`"
    @click="emit('open', activity)"
    @keydown.enter.prevent="emit('open', activity)"
    @keydown.space.prevent="emit('open', activity)"
  >
    <div class="card-media">
      <AppImage :src="activity.image" :alt="activity.title" ratio="4 / 3" />
      <span class="card-type" :style="{ color: meta.color, backgroundColor: meta.soft }">
        {{ meta.label }}
      </span>
      <span v-if="activity.isHot" class="card-hot"><i aria-hidden="true"></i>热门</span>
    </div>

    <div class="card-body">
      <h3 class="card-title">{{ activity.title }}</h3>
      <p class="card-desc">{{ activity.description }}</p>
      <ul class="card-meta">
        <li>
          <el-icon :size="14"><Calendar /></el-icon>
          <span>{{ activity.time }}</span>
        </li>
        <li>
          <el-icon :size="14"><Location /></el-icon>
          <span>{{ activity.location }}</span>
        </li>
      </ul>
      <span class="link-more">了解详情 <span class="arrow" aria-hidden="true">→</span></span>
    </div>
  </article>
</template>

<style scoped>
.activity-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
  cursor: pointer;
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.activity-card:hover,
.activity-card:focus-visible {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.activity-card:focus-visible {
  outline: 2px solid var(--c-red);
  outline-offset: 4px;
}

.card-media {
  position: relative;
  overflow: hidden;
}

.card-media :deep(.app-image img) {
  transition: transform 0.6s var(--ease-out);
}

.activity-card:hover .card-media :deep(.app-image img) {
  transform: scale(1.05);
}

.card-type {
  position: absolute;
  top: 14px;
  left: 14px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.card-hot {
  position: absolute;
  top: 14px;
  right: 14px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.76rem;
  letter-spacing: 0.08em;
  color: #faf6ef;
  background: rgba(31, 26, 23, 0.55);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.card-hot i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--c-gold);
}

.card-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 22px 22px 20px;
}

.card-title {
  font-size: var(--fs-h3);
  font-weight: 700;
  color: var(--c-ink);
}

.card-desc {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-top: 10px;
  min-height: 3.2em;
  font-size: 0.9rem;
  line-height: 1.75;
  color: var(--c-ink-2);
}

.card-meta {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 16px;
  padding-top: 14px;
  border-top: 1px dashed var(--c-line);
  font-size: 0.82rem;
  color: var(--c-ink-3);
}

.card-meta li {
  display: flex;
  align-items: center;
  gap: 7px;
}

.card-body .link-more {
  margin-top: 16px;
}
</style>
