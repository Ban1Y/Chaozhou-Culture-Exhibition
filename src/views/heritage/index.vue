<script setup>
import { nextTick, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { CircleCheck } from '@element-plus/icons-vue'
import PageHero from '@/components/common/PageHero.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import AppImage from '@/components/common/AppImage.vue'
import { craftTabs, chaoxiu, woodcarving, ceramics, qianci } from '@/data/crafts'
import { inheritors } from '@/data/inheritors'

const route = useRoute()
const validKeys = craftTabs.map((tab) => tab.key)

const resolveKey = (value) => (validKeys.includes(value) ? value : 'all')

// 支持从首页带 ?craft=xxx 进入
const activeCategory = ref(resolveKey(route.query.craft))

watch(
  () => route.query.craft,
  (value) => {
    const key = resolveKey(value)
    if (key !== activeCategory.value) activeCategory.value = key
  }
)

const selectCategory = (key) => {
  if (activeCategory.value === key) return
  activeCategory.value = key
  nextTick(() => {
    const anchor = document.getElementById('crafts')
    if (anchor) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      anchor.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
  })
}

// 潮绣图片切换
const activeChaoxiu = ref(0)
</script>

<template>
  <div class="heritage-page">
    <PageHero variant="pattern" eyebrow="INTANGIBLE HERITAGE">
      <template #title>潮汕<span class="accent-gold">非遗</span>技艺</template>
      <template #subtitle>一雕一嵌，一针一线，匠心传承千年技艺</template>
    </PageHero>

    <!-- 分类导航 -->
    <div class="craft-nav-wrap">
      <div class="container">
        <div class="craft-nav" role="tablist" aria-label="非遗技艺分类">
          <button
            v-for="tab in craftTabs"
            :key="tab.key"
            class="craft-tab"
            :class="{ 'is-active': activeCategory === tab.key }"
            type="button"
            role="tab"
            :aria-selected="activeCategory === tab.key"
            @click="selectCategory(tab.key)"
          >
            {{ tab.label }}
          </button>
        </div>
      </div>
    </div>

    <!-- 非遗技艺展示 -->
    <section id="crafts" class="section section--paper crafts">
      <div class="container">
        <!-- 潮绣 -->
        <article
          v-if="activeCategory === 'all' || activeCategory === 'embroidery'"
          class="craft-block"
        >
          <div v-reveal class="craft-media">
            <div class="gallery-main">
              <AppImage
                :src="chaoxiu.gallery[activeChaoxiu].src"
                :alt="`${chaoxiu.name} · ${chaoxiu.gallery[activeChaoxiu].label}`"
                ratio="4 / 5"
              />
              <span class="gallery-caption">{{ chaoxiu.gallery[activeChaoxiu].label }}</span>
            </div>
            <div class="gallery-thumbs" role="group" aria-label="潮绣图片切换">
              <button
                v-for="(item, index) in chaoxiu.gallery"
                :key="item.label"
                class="gallery-thumb"
                :class="{ 'is-active': activeChaoxiu === index }"
                type="button"
                :aria-label="`查看：${item.label}`"
                :aria-pressed="activeChaoxiu === index"
                @click="activeChaoxiu = index"
              >
                <img :src="item.src" :alt="item.label" loading="lazy" decoding="async" />
              </button>
            </div>
          </div>

          <div v-reveal="100" class="craft-copy">
            <p class="eyebrow">{{ chaoxiu.en }}</p>
            <h2 class="craft-name">{{ chaoxiu.name }}</h2>
            <ul class="craft-tags">
              <li v-for="tag in chaoxiu.tags" :key="tag" class="tag">{{ tag }}</li>
            </ul>
            <p class="craft-desc">{{ chaoxiu.desc }}</p>

            <div class="craft-features">
              <h4 class="craft-sub">技艺特点</h4>
              <ul class="feature-list">
                <li v-for="feature in chaoxiu.features" :key="feature" class="feature-item">
                  <el-icon color="#b5382e" :size="16"><CircleCheck /></el-icon>
                  <span>{{ feature }}</span>
                </li>
              </ul>
            </div>
          </div>
        </article>

        <!-- 木雕 -->
        <article
          v-if="activeCategory === 'all' || activeCategory === 'woodcarving'"
          class="craft-block craft-block--reverse"
        >
          <div v-reveal class="craft-copy">
            <p class="eyebrow">{{ woodcarving.en }}</p>
            <h2 class="craft-name">{{ woodcarving.name }}</h2>
            <ul class="craft-tags">
              <li v-for="tag in woodcarving.tags" :key="tag" class="tag">{{ tag }}</li>
            </ul>
            <p class="craft-desc">{{ woodcarving.desc }}</p>

            <div class="craft-features">
              <h4 class="craft-sub">主要工具</h4>
              <ul class="tool-list">
                <li v-for="tool in woodcarving.tools" :key="tool.name" class="tool-card">
                  <span class="tool-char" aria-hidden="true">{{ tool.char }}</span>
                  <span class="tool-name">{{ tool.name }}</span>
                  <span class="tool-desc">{{ tool.desc }}</span>
                </li>
              </ul>
            </div>
          </div>

          <div v-reveal="100" class="craft-media">
            <div class="craft-frame">
              <AppImage :src="woodcarving.image" :alt="woodcarving.name" ratio="4 / 5" />
              <span class="gallery-caption">{{ woodcarving.caption }}</span>
            </div>
          </div>
        </article>

        <!-- 枫溪陶瓷 -->
        <article
          v-if="activeCategory === 'all' || activeCategory === 'ceramics'"
          class="craft-block craft-block--column"
        >
          <div v-reveal class="craft-head">
            <p class="eyebrow">{{ ceramics.en }}</p>
            <h2 class="craft-name">{{ ceramics.name }}</h2>
            <p class="craft-lead">{{ ceramics.subtitle }}</p>
          </div>

          <div class="ceramic-grid">
            <figure
              v-for="(work, index) in ceramics.works"
              :key="work.title"
              v-reveal="index * 80"
              class="ceramic-card"
            >
              <div class="ceramic-media">
                <AppImage :src="work.image" :alt="work.title" ratio="4 / 5" />
              </div>
              <figcaption class="ceramic-info">
                <h3 class="ceramic-title">{{ work.title }}</h3>
                <p class="ceramic-desc">{{ work.desc }}</p>
              </figcaption>
            </figure>
          </div>

          <div v-reveal class="process-wrap">
            <h4 class="craft-sub">制作工艺</h4>
            <ol class="process-grid">
              <li v-for="item in ceramics.process" :key="item.step" class="process-card">
                <span class="process-no">{{ item.step }}</span>
                <h5 class="process-title">{{ item.title }}</h5>
                <p class="process-desc">{{ item.desc }}</p>
              </li>
            </ol>
          </div>
        </article>

        <!-- 嵌瓷 -->
        <article
          v-if="activeCategory === 'all' || activeCategory === 'qianci'"
          class="craft-block craft-block--qianci"
        >
          <div v-reveal class="craft-copy">
            <p class="eyebrow">{{ qianci.en }}</p>
            <h2 class="craft-name">{{ qianci.name }}</h2>
            <ul class="craft-tags">
              <li v-for="tag in qianci.tags" :key="tag" class="tag">{{ tag }}</li>
            </ul>
            <p class="craft-desc">{{ qianci.desc }}</p>

            <div class="craft-features">
              <h4 class="craft-sub">应用部位</h4>
              <ul class="use-tags">
                <li v-for="use in qianci.uses" :key="use" class="use-tag">{{ use }}</li>
              </ul>
            </div>
          </div>

          <div v-reveal="100" class="qianci-collage">
            <div class="qianci-main">
              <AppImage :src="qianci.panorama" alt="嵌瓷屋顶全景" ratio="4 / 3" />
            </div>
            <div class="qianci-details">
              <figure v-for="detail in qianci.details" :key="detail.caption" class="qianci-detail">
                <AppImage :src="detail.image" :alt="`嵌瓷细节 · ${detail.caption}`" ratio="1 / 1" />
                <figcaption>{{ detail.caption }}</figcaption>
              </figure>
            </div>
          </div>
        </article>

        <!-- 非遗传承人 -->
        <div v-if="activeCategory === 'all'" v-reveal class="inheritors">
          <SectionHeader
            eyebrow="INHERITORS"
            title="传承"
            accent="人物"
            desc="守护技艺，匠心传承。"
          />
          <div class="inheritor-grid">
            <article v-for="person in inheritors" :key="person.name" class="inheritor-card">
              <div class="inheritor-media">
                <AppImage :src="person.image" :alt="person.name" ratio="3 / 4" />
              </div>
              <div class="inheritor-body">
                <span class="inheritor-level">{{ person.level }}传承人</span>
                <h3 class="inheritor-name">{{ person.name }}</h3>
                <p class="inheritor-skill">{{ person.skill }}</p>
                <p class="inheritor-desc">{{ person.description }}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---------- 分类导航 ---------- */
.craft-nav-wrap {
  position: sticky;
  top: var(--header-h);
  z-index: 30;
  background: rgba(250, 246, 239, 0.9);
  border-bottom: 1px solid var(--c-line);
  -webkit-backdrop-filter: blur(14px);
  backdrop-filter: blur(14px);
}

.craft-nav {
  display: flex;
  gap: 6px;
  padding: 12px 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.craft-nav::-webkit-scrollbar {
  display: none;
}

.craft-tab {
  flex-shrink: 0;
  padding: 8px 20px;
  border-radius: 999px;
  font-size: 0.92rem;
  letter-spacing: 0.06em;
  color: var(--c-ink-2);
  border: 1px solid transparent;
  transition: color var(--dur) var(--ease-out), background-color var(--dur) var(--ease-out),
    border-color var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.craft-tab:hover {
  color: var(--c-red);
  border-color: rgba(181, 56, 46, 0.25);
}

.craft-tab.is-active {
  color: #fff;
  background: var(--c-red);
  border-color: var(--c-red);
  box-shadow: 0 10px 20px -12px rgba(181, 56, 46, 0.85);
}

/* ---------- 展陈单元 ---------- */
.craft-block {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: center;
}

.craft-block + .craft-block {
  margin-top: clamp(48px, 6vw, 84px);
  padding-top: clamp(48px, 6vw, 84px);
  border-top: 1px solid var(--c-line);
}

.craft-block--column {
  display: block;
}

.craft-block--column + .craft-block {
  border-top: none;
}

.craft-head {
  text-align: center;
  margin-bottom: 32px;
}

.craft-name {
  margin-top: 12px;
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--c-ink);
}

.craft-head .craft-name {
  margin-top: 10px;
}

.craft-lead {
  margin-top: 10px;
  font-size: 0.95rem;
  letter-spacing: 0.06em;
  color: var(--c-ink-3);
}

.craft-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}

.tag {
  padding: 5px 14px;
  border-radius: 999px;
  font-size: 0.78rem;
  letter-spacing: 0.04em;
  color: var(--c-ink-2);
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid var(--c-line);
}

.tag:first-child {
  color: var(--c-red);
  background: var(--c-red-soft);
  border-color: transparent;
}

.craft-desc {
  margin-top: 18px;
  font-size: 0.96rem;
  line-height: 1.95;
  color: var(--c-ink-2);
}

.craft-sub {
  padding-left: 12px;
  margin-bottom: 14px;
  border-left: 2px solid var(--c-gold);
  font-family: var(--font-serif);
  font-size: 0.98rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--c-ink);
}

.craft-features {
  margin-top: 26px;
}

.feature-list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
  color: var(--c-ink-2);
}

/* ---------- 图片区 ---------- */
.craft-media {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.gallery-main,
.craft-frame {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: 0 30px 60px -34px rgba(31, 26, 23, 0.5);
}

.gallery-main :deep(.app-image img),
.craft-frame :deep(.app-image img) {
  transition: transform 0.7s var(--ease-out);
}

.gallery-main:hover :deep(.app-image img),
.craft-frame:hover :deep(.app-image img) {
  transform: scale(1.035);
}

.gallery-caption {
  position: absolute;
  left: 18px;
  bottom: 18px;
  padding: 6px 14px;
  border-radius: 999px;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  color: #faf6ef;
  background: rgba(31, 26, 23, 0.58);
  -webkit-backdrop-filter: blur(6px);
  backdrop-filter: blur(6px);
}

.gallery-thumbs {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 10px;
}

.gallery-thumb {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1 / 1;
  border-radius: var(--radius-sm);
  border: 2px solid transparent;
  opacity: 0.62;
  transition: opacity var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out),
    transform var(--dur) var(--ease-out);
}

.gallery-thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.gallery-thumb:hover {
  opacity: 0.9;
}

.gallery-thumb.is-active {
  opacity: 1;
  border-color: var(--c-red);
  transform: translateY(-2px);
}

/* ---------- 木雕工具 ---------- */
.tool-list {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.tool-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 18px 10px 16px;
  text-align: center;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--c-line);
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.tool-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-soft);
}

.tool-char {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  margin-bottom: 4px;
  border-radius: 9px;
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 700;
  color: #faf6ef;
  background: var(--c-red);
  box-shadow: inset 0 0 0 1.5px rgba(233, 215, 184, 0.5);
}

.tool-name {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--c-ink);
}

.tool-desc {
  font-size: 0.74rem;
  line-height: 1.6;
  color: var(--c-ink-3);
}

/* ---------- 陶瓷 ---------- */
.ceramic-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.ceramic-card {
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.ceramic-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.ceramic-media {
  overflow: hidden;
}

.ceramic-media :deep(.app-image img) {
  transition: transform 0.6s var(--ease-out);
}

.ceramic-card:hover .ceramic-media :deep(.app-image img) {
  transform: scale(1.05);
}

.ceramic-info {
  padding: 18px 20px 20px;
}

.ceramic-title {
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--c-ink);
}

.ceramic-desc {
  margin-top: 6px;
  font-size: 0.88rem;
  color: var(--c-ink-3);
}

.process-wrap {
  margin-top: clamp(34px, 4vw, 48px);
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.process-card {
  padding: 20px 18px;
  border-radius: var(--radius-md);
  background: rgba(255, 255, 255, 0.76);
  border: 1px solid var(--c-line);
  border-top: 2px solid var(--c-gold);
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.process-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-soft);
}

.process-no {
  font-family: var(--font-serif);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--c-gold);
  letter-spacing: 0.08em;
}

.process-title {
  margin-top: 8px;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 700;
  color: var(--c-ink);
}

.process-desc {
  margin-top: 6px;
  font-size: 0.83rem;
  line-height: 1.7;
  color: var(--c-ink-3);
}

/* ---------- 嵌瓷 ---------- */
.use-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.use-tag {
  padding: 8px 18px;
  border-radius: var(--radius-sm);
  font-size: 0.86rem;
  color: var(--c-ink);
  background: rgba(255, 255, 255, 0.78);
  border: 1px solid var(--c-line);
  border-bottom: 2px solid var(--c-gold);
}

.qianci-collage {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.qianci-main {
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: 0 30px 60px -34px rgba(31, 26, 23, 0.5);
}

.qianci-details {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.qianci-detail {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-md);
}

.qianci-detail :deep(.app-image img) {
  transition: transform 0.6s var(--ease-out);
}

.qianci-detail:hover :deep(.app-image img) {
  transform: scale(1.06);
}

.qianci-detail figcaption {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  padding: 20px 14px 10px;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  color: #faf6ef;
  background: linear-gradient(180deg, transparent, rgba(31, 26, 23, 0.78));
}

/* ---------- 传承人 ---------- */
.inheritors {
  margin-top: clamp(56px, 7vw, 96px);
  padding-top: clamp(48px, 6vw, 84px);
  border-top: 1px solid var(--c-line);
}

.inheritor-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 18px;
}

.inheritor-card {
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.inheritor-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.inheritor-media {
  overflow: hidden;
}

.inheritor-media :deep(.app-image img) {
  filter: grayscale(0.35) saturate(0.95);
  transition: transform 0.6s var(--ease-out), filter 0.6s var(--ease-out);
}

.inheritor-card:hover .inheritor-media :deep(.app-image img) {
  filter: none;
  transform: scale(1.04);
}

.inheritor-body {
  padding: 18px 18px 20px;
}

.inheritor-level {
  font-size: 0.7rem;
  letter-spacing: 0.16em;
  color: var(--c-gold);
}

.inheritor-name {
  margin-top: 6px;
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--c-ink);
}

.inheritor-skill {
  margin-top: 4px;
  font-size: 0.84rem;
  color: var(--c-red);
  letter-spacing: 0.04em;
}

.inheritor-desc {
  margin-top: 10px;
  font-size: 0.84rem;
  line-height: 1.75;
  color: var(--c-ink-3);
}

/* ---------- 响应式 ---------- */
@media (min-width: 640px) {
  .ceramic-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
  .process-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (min-width: 900px) {
  .inheritor-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 22px;
  }
}

@media (min-width: 1024px) {
  .craft-block {
    grid-template-columns: 1.02fr 1fr;
    gap: clamp(40px, 5vw, 80px);
  }
  .craft-block--column {
    display: block;
  }
}
</style>
