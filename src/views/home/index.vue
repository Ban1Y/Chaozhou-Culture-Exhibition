<script setup>
import SectionHeader from '@/components/common/SectionHeader.vue'
import AppImage from '@/components/common/AppImage.vue'
import { siteStats } from '@/data/site'

import heroBg from '@/assets/images/home/hero-bg.jpg'
import yinggeImg from '@/assets/images/home/yingge-dance.jpg'
import yinglaoyeImg from '@/assets/images/home/yinglaoye.jpg'
import teaImg from '@/assets/images/home/kungfu-tea.jpg'
import archImg from '@/assets/images/home/architecture.jpg'
import aboutImg from '@/assets/images/home/about-us.jpg'
import foodImg from '@/assets/images/home/chaoshan-food.jpg'

import chaoxiuImg from '@/assets/images/Intangible-cultural-heritage-techniques/chaoxiu-main.jpg'
import woodcarvingImg from '@/assets/images/Intangible-cultural-heritage-techniques/woodcarving-main.jpg'
import ceramicsImg from '@/assets/images/Intangible-cultural-heritage-techniques/ceramics-work2.jpg'
import qianciImg from '@/assets/images/Intangible-cultural-heritage-techniques/qianci-panorama.jpg'

const features = [
  {
    no: '01',
    title: '英歌舞',
    desc: '被誉为“中华战舞”，刚劲奔放，是潮汕人勇武精神的象征。',
    image: yinggeImg
  },
  {
    no: '02',
    title: '营老爷',
    desc: '潮汕最盛大的游神赛会，祈求合境平安，场面宏大热闹。',
    image: yinglaoyeImg
  },
  {
    no: '03',
    title: '工夫茶',
    desc: '“茶三酒四”，一杯工夫茶，泡出潮汕人的待客之道与精致生活。',
    image: teaImg
  },
  {
    no: '04',
    title: '建筑瑰宝',
    desc: '驷马拖车、四点金，屋顶上的嵌瓷栩栩如生，尽显工匠智慧。',
    image: archImg
  }
]

const crafts = [
  {
    key: 'embroidery',
    name: '潮绣',
    en: 'CHAOXIU',
    desc: '金银线绣 · 立体垫高',
    image: chaoxiuImg
  },
  {
    key: 'woodcarving',
    name: '潮汕木雕',
    en: 'WOODCARVING',
    desc: '多层镂通 · 金漆生辉',
    image: woodcarvingImg
  },
  {
    key: 'ceramics',
    name: '枫溪陶瓷',
    en: 'CERAMICS',
    desc: '薄如纸 · 细如丝',
    image: ceramicsImg
  },
  { key: 'qianci', name: '嵌瓷', en: 'QIANCI', desc: '碎瓷成画 · 历久不褪', image: qianciImg }
]

const originTags = [
  { label: '核心精神', value: '团结 · 拼搏' },
  { label: '代表美食', value: '牛肉丸 · 卤鹅' },
  { label: '非遗项目', value: '英歌舞 · 潮剧' },
  { label: '特色建筑', value: '四点金 · 下山虎' }
]
</script>

<template>
  <div class="home">
    <!-- Hero -->
    <section class="home-hero" :style="{ backgroundImage: `url(${heroBg})` }">
      <div class="hero-veil" aria-hidden="true"></div>
      <div class="container hero-inner">
        <p class="hero-eyebrow">CHAOSHAN · CHAOZHOU · SHANTOU · JIEYANG</p>
        <h1 class="hero-title">
          传承千载<br />
          <span class="hero-accent">潮汕风情</span>
        </h1>
        <p class="hero-sub">探索岭南文化的瑰宝，感受“营老爷”的热血与工夫茶的温润。</p>
        <div class="hero-actions">
          <router-link class="btn btn--primary" :to="{ name: 'folk-activities' }">
            探索民俗 <span class="arrow" aria-hidden="true">→</span>
          </router-link>
          <router-link class="btn btn--ghost" :to="{ name: 'heritage' }">走进非遗</router-link>
        </div>

        <dl class="hero-stats">
          <div v-for="item in siteStats" :key="item.label" class="hero-stat">
            <dt class="hero-stat-value">
              {{ item.value }}<span class="hero-stat-unit">{{ item.unit }}</span>
            </dt>
            <dd class="hero-stat-label">{{ item.label }}</dd>
          </div>
        </dl>
      </div>

      <span class="hero-side" aria-hidden="true">广东 · 潮州 / 汕头 / 揭阳</span>
      <a class="hero-scroll" href="#customs" aria-label="向下浏览">
        <span class="hero-scroll-line"></span>
      </a>
    </section>

    <!-- 特色民俗 -->
    <section id="customs" class="section section--paper features">
      <div class="container">
        <SectionHeader
          eyebrow="FOLK CUSTOMS"
          title="特色"
          accent="民俗"
          desc="这里有最热血的英歌舞，也有最讲究的工夫茶与最热闹的游神赛会。"
        />

        <div class="feature-grid">
          <router-link
            v-for="(item, index) in features"
            :key="item.no"
            v-reveal="index * 70"
            class="feature-card"
            :to="{ name: 'folk-activities' }"
          >
            <div class="feature-media">
              <AppImage :src="item.image" :alt="item.title" ratio="4 / 5" />
              <span class="feature-no" aria-hidden="true">{{ item.no }}</span>
            </div>
            <div class="feature-body">
              <h3 class="feature-title">{{ item.title }}</h3>
              <p class="feature-desc">{{ item.desc }}</p>
              <span class="link-more"
                >了解更多 <span class="arrow" aria-hidden="true">→</span></span
              >
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 非遗技艺预览 -->
    <section class="section section--surface craft-preview">
      <div class="container">
        <SectionHeader
          eyebrow="INTANGIBLE HERITAGE"
          title="非遗"
          accent="技艺"
          desc="一雕一嵌，一针一线，匠心传承千年。"
        />

        <div class="craft-grid">
          <router-link
            v-for="(craft, index) in crafts"
            :key="craft.key"
            v-reveal="index * 70"
            class="craft-card"
            :to="{ name: 'heritage', query: { craft: craft.key } }"
            :aria-label="`查看${craft.name}`"
          >
            <AppImage :src="craft.image" :alt="craft.name" ratio="4 / 5" />
            <span class="craft-shade" aria-hidden="true"></span>
            <span class="craft-info">
              <span class="craft-en">{{ craft.en }}</span>
              <span class="craft-name">{{ craft.name }}</span>
              <span class="craft-desc">{{ craft.desc }}</span>
            </span>
            <span class="craft-mark" aria-hidden="true">→</span>
          </router-link>
        </div>
      </div>
    </section>

    <!-- 文化溯源 -->
    <section id="origin" class="section section--paper2 origin">
      <div class="container origin-grid">
        <div v-reveal class="origin-visual">
          <div class="origin-frame">
            <AppImage :src="aboutImg" alt="潮汕民居与人文风貌" ratio="4 / 5" />
          </div>
          <div class="origin-small">
            <AppImage :src="foodImg" alt="潮汕粿品与卤鹅" ratio="1 / 1" />
          </div>
          <span class="origin-seal" aria-hidden="true">潮韵</span>
        </div>

        <div v-reveal="120" class="origin-content">
          <SectionHeader eyebrow="ORIGIN" title="文化" accent="溯源" align="left" />
          <blockquote class="origin-quote">“前世不修，今生潮州。”</blockquote>
          <p class="origin-text">
            潮汕文化，是古中原文化与百越土著文化相融合的瑰宝。这里有“前世不修，今生潮州”的拼搏精神，也有“厝角头”下的一抹乡愁。
          </p>
          <p class="origin-text">
            从正月营老爷的锣鼓，到祠堂檐上的嵌瓷；从一盏工夫茶的等待，到戏台上婉转的潮腔——潮汕人把对生活的郑重，藏进了日常。
          </p>

          <ul class="origin-tags">
            <li v-for="tag in originTags" :key="tag.label" class="origin-tag">
              <span class="origin-tag-label">{{ tag.label }}</span>
              <span class="origin-tag-value">{{ tag.value }}</span>
            </li>
          </ul>

          <router-link class="btn btn--outline origin-btn" :to="{ name: 'about' }">
            了解更多 <span class="arrow" aria-hidden="true">→</span>
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---------- Hero ---------- */
.home-hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: min(100svh, 920px);
  padding-top: var(--header-h);
  padding-bottom: 120px;
  color: #fff;
  background-color: var(--c-ink-deep);
  background-size: cover;
  background-position: center;
  overflow: hidden;
}

.hero-veil {
  position: absolute;
  inset: 0;
  background: linear-gradient(
      90deg,
      rgba(31, 26, 23, 0.82) 0%,
      rgba(31, 26, 23, 0.52) 46%,
      rgba(59, 16, 13, 0.38) 100%
    ),
    linear-gradient(180deg, rgba(31, 26, 23, 0.35) 0%, transparent 26%, rgba(31, 26, 23, 0.6) 100%);
}

.hero-inner {
  position: relative;
  z-index: 2;
}

.hero-eyebrow {
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.34em;
  color: var(--c-gold-soft);
}

.hero-title {
  margin-top: 22px;
  font-size: var(--fs-display);
  font-weight: 700;
  line-height: 1.16;
  letter-spacing: 0.05em;
  text-shadow: 0 4px 32px rgba(31, 26, 23, 0.5);
}

.hero-accent {
  color: var(--c-gold-soft);
}

.hero-sub {
  max-width: 30em;
  margin-top: 22px;
  font-size: clamp(0.98rem, 1.5vw, 1.12rem);
  line-height: 1.9;
  letter-spacing: 0.03em;
  color: rgba(255, 255, 255, 0.82);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 36px;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px 12px;
  max-width: 620px;
  margin-top: 52px;
  padding-top: 28px;
  border-top: 1px solid rgba(255, 255, 255, 0.16);
}

.hero-stat {
  padding-left: 16px;
  border-left: 1px solid rgba(233, 215, 184, 0.35);
}

.hero-stat-value {
  font-family: var(--font-serif);
  font-size: clamp(1.5rem, 2.6vw, 2rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--c-gold-soft);
}

.hero-stat-unit {
  margin-left: 3px;
  font-family: var(--font-sans);
  font-size: 0.8rem;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.7);
}

.hero-stat-label {
  margin-top: 6px;
  font-size: 0.8rem;
  letter-spacing: 0.1em;
  color: rgba(255, 255, 255, 0.66);
}

.hero-side {
  display: none;
  position: absolute;
  right: 34px;
  bottom: 110px;
  z-index: 2;
  writing-mode: vertical-rl;
  font-size: 0.72rem;
  letter-spacing: 0.32em;
  color: rgba(255, 255, 255, 0.5);
}

.hero-scroll {
  position: absolute;
  left: 50%;
  bottom: 30px;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 24px;
  height: 46px;
  transform: translateX(-50%);
}

.hero-scroll-line {
  position: relative;
  display: block;
  width: 1px;
  height: 100%;
  background: rgba(255, 255, 255, 0.28);
  overflow: hidden;
}

.hero-scroll-line::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 40%;
  background: var(--c-gold-soft);
  animation: scroll-cue 2.2s var(--ease-out) infinite;
}

@keyframes scroll-cue {
  0% {
    transform: translateY(-100%);
  }
  60%,
  100% {
    transform: translateY(260%);
  }
}

@media (max-width: 480px) {
  .hero-eyebrow {
    font-size: 0.62rem;
    letter-spacing: 0.16em;
  }
}

@media (min-width: 640px) {
  .hero-stats {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

@media (min-width: 1200px) {
  .hero-side {
    display: block;
  }
}

/* ---------- 特色民俗 ---------- */
.feature-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
}

.feature-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.feature-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.feature-media {
  position: relative;
  overflow: hidden;
}

.feature-media :deep(.app-image img) {
  transition: transform 0.6s var(--ease-out);
}

.feature-card:hover .feature-media :deep(.app-image img) {
  transform: scale(1.05);
}

.feature-no {
  position: absolute;
  top: 14px;
  left: 16px;
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--c-gold-soft);
  text-shadow: 0 1px 12px rgba(31, 26, 23, 0.6);
}

.feature-body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 22px 22px 24px;
}

.feature-title {
  font-size: var(--fs-h3);
  font-weight: 700;
}

.feature-desc {
  flex: 1;
  margin-top: 10px;
  font-size: 0.9rem;
  line-height: 1.8;
  color: var(--c-ink-2);
}

.feature-body .link-more {
  margin-top: 18px;
}

/* ---------- 非遗预览 ---------- */
.craft-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.craft-card {
  position: relative;
  display: block;
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-card);
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out);
}

.craft-card:hover {
  transform: translateY(-6px);
  box-shadow: var(--shadow-card-hover);
}

.craft-card :deep(.app-image img) {
  transition: transform 0.7s var(--ease-out);
}

.craft-card:hover :deep(.app-image img) {
  transform: scale(1.06);
}

.craft-shade {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(31, 26, 23, 0.05) 0%,
    rgba(31, 26, 23, 0.25) 48%,
    rgba(31, 26, 23, 0.88) 100%
  );
  transition: opacity var(--dur) var(--ease-out);
}

.craft-info {
  position: absolute;
  left: 20px;
  right: 20px;
  bottom: 20px;
  display: flex;
  flex-direction: column;
  color: #fff;
}

.craft-en {
  font-size: 0.64rem;
  letter-spacing: 0.28em;
  color: var(--c-gold-soft);
}

.craft-name {
  margin-top: 8px;
  font-family: var(--font-serif);
  font-size: clamp(1.25rem, 2vw, 1.6rem);
  font-weight: 700;
  letter-spacing: 0.08em;
}

.craft-desc {
  margin-top: 6px;
  font-size: 0.8rem;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.72);
}

.craft-mark {
  position: absolute;
  top: 18px;
  right: 18px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 0.95rem;
  color: #fff;
  background: rgba(31, 26, 23, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.3);
  opacity: 0;
  transform: translate(-6px, 6px);
  transition: opacity var(--dur) var(--ease-out), transform var(--dur) var(--ease-out),
    background-color var(--dur) var(--ease-out);
}

.craft-card:hover .craft-mark,
.craft-card:focus-visible .craft-mark {
  opacity: 1;
  transform: none;
  background: var(--c-red);
  border-color: var(--c-red);
}

/* ---------- 文化溯源 ---------- */
.origin-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: center;
}

.origin-visual {
  position: relative;
  padding: 0 28px 36px 0;
}

.origin-frame {
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: 0 30px 60px -30px rgba(31, 26, 23, 0.5);
}

.origin-small {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 42%;
  overflow: hidden;
  border-radius: var(--radius-md);
  border: 6px solid var(--c-surface);
  box-shadow: 0 20px 40px -18px rgba(31, 26, 23, 0.45);
}

.origin-seal {
  position: absolute;
  top: 18px;
  left: -14px;
  display: grid;
  place-items: center;
  width: 52px;
  padding: 8px 0;
  border-radius: 8px;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: 0.08em;
  color: #faf6ef;
  background: var(--c-red);
  box-shadow: inset 0 0 0 1.5px rgba(233, 215, 184, 0.5), 0 10px 20px -10px rgba(124, 31, 26, 0.8);
  writing-mode: vertical-rl;
}

.origin-content :deep(.section-head) {
  margin-bottom: 24px;
}

.origin-quote {
  padding-left: 16px;
  border-left: 3px solid var(--c-red);
  font-family: var(--font-serif);
  font-size: clamp(1.1rem, 1.8vw, 1.3rem);
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--c-ink);
}

.origin-text {
  margin-top: 18px;
  font-size: 0.96rem;
  line-height: 1.95;
  color: var(--c-ink-2);
}

.origin-tags {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  margin-top: 26px;
}

.origin-tag {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 12px 16px;
  border-radius: var(--radius-md);
  background: rgba(250, 246, 239, 0.7);
  border: 1px solid var(--c-line);
}

.origin-tag-label {
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  color: var(--c-gold);
}

.origin-tag-value {
  font-size: 0.92rem;
  color: var(--c-ink);
}

.origin-btn {
  margin-top: 28px;
}

@media (min-width: 640px) {
  .feature-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .feature-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .craft-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 20px;
  }
  .origin-grid {
    grid-template-columns: 1.05fr 1fr;
    gap: clamp(48px, 6vw, 88px);
  }
}
</style>
