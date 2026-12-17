<script setup>
import { computed, ref } from 'vue'
import { Calendar, Location } from '@element-plus/icons-vue'
import PageHero from '@/components/common/PageHero.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import AppImage from '@/components/common/AppImage.vue'
import ActivityCard from '@/components/cards/ActivityCard.vue'

import { activities, activityTypes, countByType, typeMeta } from '@/data/activities'
import { timelineEvents } from '@/data/timeline'
import folkBg from '@/assets/images/folk-activities/folk-activities-bg.jpg'
import yinggeDetail from '@/assets/images/folk-activities/yingge-detail.jpg'
import yinglaoyeDetail from '@/assets/images/folk-activities/yinglaoye-detail.jpg'

const filterType = ref('all')

const filters = computed(() => [
  { key: 'all', label: '全部' },
  ...Object.entries(activityTypes).map(([key, meta]) => ({ key, label: meta.label }))
])

const filteredActivities = computed(() =>
  filterType.value === 'all'
    ? activities
    : activities.filter((item) => item.type === filterType.value)
)

// 活动详情弹窗
const dialogVisible = ref(false)
const current = ref(null)
const currentMeta = computed(() => (current.value ? typeMeta(current.value.type) : null))

const openDetail = (activity) => {
  current.value = activity
  dialogVisible.value = true
}

const openYingge = () => openDetail(activities.find((item) => item.id === 1))

const scrollToTimeline = () => {
  document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const yinggeFacts = [
  { label: '起源', value: '明代，已有 400 多年历史' },
  { label: '特点', value: '刚劲有力，节奏明快' },
  { label: '地区', value: '普宁、潮阳、潮南等地' },
  { label: '时间', value: '春节、元宵、重大庆典' }
]

const processSteps = [
  { step: '01', title: '请神', desc: '从庙中请出神像' },
  { step: '02', title: '巡游', desc: '绕境巡游，接受祭拜' },
  { step: '03', title: '祭拜', desc: '民众设香案祭拜' },
  { step: '04', title: '回銮', desc: '将神像送回庙中' }
]
</script>

<template>
  <div class="folk-page">
    <PageHero :image="folkBg" eyebrow="FOLK ACTIVITIES">
      <template #title>潮汕<span class="accent-gold">民俗</span>活动</template>
      <template #subtitle>感受千年传承的民间庆典，体验独具特色的潮汕风情</template>
    </PageHero>

    <!-- 活动列表 -->
    <section class="section section--paper activities">
      <div class="container">
        <SectionHeader
          eyebrow="ACTIVITIES"
          title="特色"
          accent="活动"
          desc="沉浸式体验潮汕民俗的魅力与特色"
        />

        <div class="filter-bar">
          <div class="chips" role="tablist" aria-label="活动分类筛选">
            <button
              v-for="item in filters"
              :key="item.key"
              class="chip"
              :class="{ 'is-active': filterType === item.key }"
              type="button"
              role="tab"
              :aria-selected="filterType === item.key"
              @click="filterType = item.key"
            >
              {{ item.label }}
              <span class="chip-count">{{ countByType(item.key) }}</span>
            </button>
          </div>
          <p class="filter-result" aria-live="polite">
            共 <strong>{{ filteredActivities.length }}</strong> 项
          </p>
        </div>

        <TransitionGroup name="grid" tag="div" class="activity-grid">
          <ActivityCard
            v-for="activity in filteredActivities"
            :key="activity.id"
            :activity="activity"
            @open="openDetail"
          />
        </TransitionGroup>
      </div>
    </section>

    <!-- 岁时节令时间轴 -->
    <section id="timeline" class="section section--surface timeline-section">
      <div class="container">
        <SectionHeader
          eyebrow="ANNUAL CALENDAR"
          title="岁时"
          accent="节令"
          desc="潮汕民俗活动贯穿全年，不同时节有不同庆典。"
        />

        <ol class="timeline">
          <li v-for="event in timelineEvents" :key="event.month" v-reveal class="tl-item">
            <div class="tl-card">
              <div class="tl-media">
                <AppImage
                  :src="event.image"
                  :alt="`${event.month} · ${event.title}`"
                  ratio="16 / 10"
                />
              </div>
              <div class="tl-body">
                <p class="tl-en">{{ event.en }}</p>
                <h3 class="tl-title">
                  <span class="tl-month" :class="`tone-${event.tone}`">{{ event.month }}</span>
                  <span>{{ event.title }}</span>
                </h3>
                <p class="tl-desc">{{ event.description }}</p>
              </div>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- 重点活动详解 -->
    <section class="section section--paper highlight">
      <div class="container">
        <SectionHeader
          eyebrow="HIGHLIGHTS"
          title="重点活动"
          accent="详解"
          desc="深入了解潮汕最具代表性的两项民俗活动。"
        />

        <!-- 英歌舞 -->
        <article class="hl-row">
          <div v-reveal class="hl-media">
            <AppImage :src="yinggeDetail" alt="英歌舞表演现场" ratio="4 / 3" />
            <span class="hl-caption">英歌舞表演现场</span>
          </div>
          <div v-reveal="100" class="hl-content">
            <p class="eyebrow">NATIONAL HERITAGE</p>
            <h3 class="hl-title">英歌舞</h3>
            <p class="hl-desc">
              英歌舞是潮汕地区独具特色的民间舞蹈，融合了舞蹈、武术和戏剧元素，被誉为“中华战舞”。表演者脸画脸谱、手持短棍，伴随锣鼓节奏，展现阳刚威武的气势。英歌舞源于梁山好汉的故事，是潮汕人勇武精神的象征，常在春节、元宵等重大节庆期间表演。
            </p>
            <ul class="hl-facts">
              <li v-for="fact in yinggeFacts" :key="fact.label" class="hl-fact">
                <span class="hl-fact-label">{{ fact.label }}</span>
                <span class="hl-fact-value">{{ fact.value }}</span>
              </li>
            </ul>
            <div class="hl-actions">
              <el-button type="primary" round @click="openYingge">查看活动详情</el-button>
            </div>
          </div>
        </article>

        <!-- 营老爷 -->
        <article class="hl-row hl-row--reverse">
          <div v-reveal class="hl-content">
            <p class="eyebrow">GRAND PARADE</p>
            <h3 class="hl-title">营老爷</h3>
            <p class="hl-desc">
              “营老爷”是潮汕地区最盛大的民间游神活动，是民间信仰与社区庆典的完美结合。各村各社将神庙中的神像请出，由青壮年抬着游遍乡里，沿途民众设香案祭拜，祈求合境平安、风调雨顺。活动通常包括锣鼓队、标旗队、英歌舞等表演队伍，场面宏大，热闹非凡。
            </p>
            <h4 class="hl-sub">活动流程</h4>
            <ol class="process">
              <li v-for="item in processSteps" :key="item.step" class="process-step">
                <span class="process-no">{{ item.step }}</span>
                <span class="process-title">{{ item.title }}</span>
                <span class="process-desc">{{ item.desc }}</span>
              </li>
            </ol>
            <div class="hl-actions">
              <el-button type="primary" plain round @click="scrollToTimeline"
                >查看活动日程</el-button
              >
            </div>
          </div>
          <div v-reveal="100" class="hl-media">
            <AppImage :src="yinglaoyeDetail" alt="营老爷巡游队伍" ratio="4 / 3" />
            <span class="hl-caption">营老爷巡游队伍</span>
          </div>
        </article>
      </div>
    </section>

    <!-- 活动详情弹窗 -->
    <el-dialog v-model="dialogVisible" width="min(680px, 92vw)" align-center append-to-body>
      <div v-if="current" class="detail">
        <AppImage :src="current.image" :alt="current.title" ratio="16 / 10" />
        <div class="detail-body">
          <span
            class="detail-type"
            :style="{ color: currentMeta.color, backgroundColor: currentMeta.soft }"
          >
            {{ currentMeta.label }}
          </span>
          <h3 class="detail-title">{{ current.title }}</h3>
          <p class="detail-desc">{{ current.detail }}</p>
          <ul class="detail-meta">
            <li>
              <el-icon :size="15"><Calendar /></el-icon>
              <span>{{ current.time }}</span>
            </li>
            <li>
              <el-icon :size="15"><Location /></el-icon>
              <span>{{ current.location }}</span>
            </li>
          </ul>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
/* ---------- 筛选栏 ---------- */
.filter-bar {
  position: sticky;
  top: calc(var(--header-h) + 12px);
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 32px;
  padding: 10px 16px;
  border-radius: 22px;
  background: rgba(250, 246, 239, 0.88);
  border: 1px solid var(--c-line);
  box-shadow: 0 14px 30px -24px rgba(42, 36, 32, 0.45);
  -webkit-backdrop-filter: blur(12px);
  backdrop-filter: blur(12px);
}

.chips {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  scrollbar-width: none;
}

.chips::-webkit-scrollbar {
  display: none;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  padding: 8px 16px;
  border-radius: 999px;
  font-size: 0.88rem;
  letter-spacing: 0.04em;
  color: var(--c-ink-2);
  border: 1px solid transparent;
  transition: background-color var(--dur) var(--ease-out), color var(--dur) var(--ease-out),
    border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.chip:hover {
  color: var(--c-red);
  border-color: rgba(181, 56, 46, 0.25);
}

.chip.is-active {
  color: #fff;
  background: var(--c-red);
  border-color: var(--c-red);
  box-shadow: 0 10px 20px -12px rgba(181, 56, 46, 0.85);
}

.chip-count {
  font-size: 0.72rem;
  opacity: 0.65;
}

.filter-result {
  display: none;
  padding: 0 6px;
  font-size: 0.8rem;
  letter-spacing: 0.04em;
  color: var(--c-ink-3);
}

.filter-result strong {
  color: var(--c-red);
  font-weight: 600;
}

/* ---------- 活动网格 ---------- */
.activity-grid {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  gap: 22px;
}

.grid-move {
  transition: transform 0.4s var(--ease-out);
}

.grid-enter-active,
.grid-leave-active {
  transition: opacity 0.3s ease, transform 0.35s var(--ease-out);
}

.grid-enter-from,
.grid-leave-to {
  opacity: 0;
  transform: translateY(14px) scale(0.98);
}

/* ---------- 时间轴 ---------- */
.timeline {
  position: relative;
  max-width: 980px;
  margin: 0 auto;
  padding: 8px 0;
}

.timeline::before {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 13px;
  width: 1px;
  background: linear-gradient(
    180deg,
    transparent,
    var(--c-gold) 6%,
    var(--c-gold) 94%,
    transparent
  );
  opacity: 0.55;
}

.tl-item {
  position: relative;
  padding: 0 0 30px 42px;
}

.tl-item:last-child {
  padding-bottom: 0;
}

.tl-item::after {
  content: '';
  position: absolute;
  top: 34px;
  left: 8px;
  width: 11px;
  height: 11px;
  background: var(--c-surface);
  border: 2px solid var(--c-gold);
  transform: rotate(45deg);
}

.tl-card {
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.tl-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-card-hover);
}

.tl-media {
  overflow: hidden;
}

.tl-media :deep(.app-image img) {
  transition: transform 0.6s var(--ease-out);
}

.tl-card:hover .tl-media :deep(.app-image img) {
  transform: scale(1.04);
}

.tl-body {
  padding: 20px 22px 22px;
}

.tl-en {
  font-size: 0.64rem;
  letter-spacing: 0.28em;
  color: var(--c-gold);
}

.tl-title {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 10px;
  margin-top: 8px;
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--c-ink);
}

.tl-month {
  font-size: 1.5rem;
  font-weight: 700;
  letter-spacing: 0.08em;
}

.tone-red {
  color: var(--c-red);
}

.tone-gold {
  color: #a57c3a;
}

.tone-teal {
  color: var(--c-teal);
}

.tl-desc {
  margin-top: 10px;
  font-size: 0.9rem;
  line-height: 1.85;
  color: var(--c-ink-2);
}

/* ---------- 重点活动 ---------- */
.hl-row {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: center;
  margin-bottom: clamp(48px, 7vw, 96px);
}

.hl-row:last-child {
  margin-bottom: 0;
}

.hl-media {
  position: relative;
  padding: 8px;
  border-radius: calc(var(--radius-lg) + 6px);
  background: var(--c-surface);
  box-shadow: 0 30px 60px -34px rgba(31, 26, 23, 0.55);
}

.hl-media :deep(.app-image) {
  border-radius: var(--radius-lg);
}

.hl-caption {
  position: absolute;
  left: 24px;
  bottom: 24px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  color: #faf6ef;
  background: rgba(31, 26, 23, 0.6);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.hl-content .eyebrow {
  margin-bottom: 12px;
}

.hl-title {
  font-size: clamp(1.7rem, 2.8vw, 2.2rem);
  font-weight: 700;
  color: var(--c-ink);
}

.hl-desc {
  margin-top: 16px;
  font-size: 0.98rem;
  line-height: 1.95;
  color: var(--c-ink-2);
}

.hl-facts {
  display: grid;
  grid-template-columns: 1fr;
  gap: 10px;
  margin-top: 24px;
}

.hl-fact {
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 11px 16px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid var(--c-line);
}

.hl-fact-label {
  flex-shrink: 0;
  width: 2.4em;
  font-size: 0.76rem;
  letter-spacing: 0.12em;
  color: var(--c-gold);
}

.hl-fact-value {
  font-size: 0.9rem;
  color: var(--c-ink);
}

.hl-sub {
  margin-top: 26px;
  margin-bottom: 14px;
  font-size: 0.96rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--c-ink);
}

.process {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 10px;
}

.process-step {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 14px 14px 14px 16px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid var(--c-line);
  border-left: 2px solid var(--c-gold);
}

.process-no {
  font-size: 0.66rem;
  letter-spacing: 0.18em;
  color: var(--c-gold);
}

.process-title {
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 700;
  color: var(--c-ink);
}

.process-desc {
  font-size: 0.78rem;
  line-height: 1.65;
  color: var(--c-ink-3);
}

.hl-actions {
  margin-top: 26px;
}

@media (min-width: 640px) {
  .activity-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .filter-bar {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    border-radius: 999px;
  }
  .filter-result {
    display: block;
    flex-shrink: 0;
  }
  .hl-facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .process {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (min-width: 900px) {
  /* 时间轴：中轴 + 左右交替 */
  .timeline::before {
    left: 50%;
  }
  .tl-item {
    width: 50%;
    padding: 0 44px 52px 0;
  }
  .tl-item:nth-child(even) {
    margin-left: 50%;
    padding: 0 0 52px 44px;
  }
  .tl-item::after {
    left: auto;
    right: -6px;
    top: 40px;
  }
  .tl-item:nth-child(even)::after {
    left: -6px;
    right: auto;
  }
  .tl-item:nth-child(odd) .tl-body {
    text-align: right;
  }
  .tl-item:nth-child(odd) .tl-title {
    justify-content: flex-end;
  }
  .tl-item:last-child {
    padding-bottom: 0;
  }
}

@media (min-width: 1024px) {
  .activity-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 26px;
  }
  .hl-row {
    grid-template-columns: 1fr 1fr;
    gap: clamp(40px, 5vw, 72px);
  }
  .hl-row--reverse .hl-content {
    order: 1;
  }
  .hl-row--reverse .hl-media {
    order: 2;
  }
}

/* ---------- 弹窗内容 ---------- */
.detail :deep(.app-image) {
  border-radius: 0;
}

.detail-body {
  padding: 26px 28px 28px;
}

.detail-type {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.76rem;
  font-weight: 500;
  letter-spacing: 0.06em;
}

.detail-title {
  margin-top: 12px;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--c-ink);
}

.detail-desc {
  margin-top: 12px;
  font-size: 0.94rem;
  line-height: 1.95;
  color: var(--c-ink-2);
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 24px;
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px dashed var(--c-line);
  font-size: 0.86rem;
  color: var(--c-ink-3);
}

.detail-meta li {
  display: flex;
  align-items: center;
  gap: 7px;
}
</style>
