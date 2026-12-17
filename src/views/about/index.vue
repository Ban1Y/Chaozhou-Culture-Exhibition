<script setup>
import PageHero from '@/components/common/PageHero.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import AppImage from '@/components/common/AppImage.vue'
import { site, siteStats } from '@/data/site'

import heroImg from '@/assets/images/home/architecture.jpg'
import aboutImg from '@/assets/images/home/about-us.jpg'

const entries = [
  {
    no: '01',
    title: '民俗活动',
    desc: '从正月营老爷到中秋烧塔，按节令梳理潮汕全年的民间庆典。',
    to: { name: 'folk-activities' },
    linkText: '走进民俗活动'
  },
  {
    no: '02',
    title: '非遗技艺',
    desc: '潮绣、木雕、枫溪陶瓷、嵌瓷，四项技艺的图文展陈与传承人故事。',
    to: { name: 'heritage' },
    linkText: '走进非遗技艺'
  },
  {
    no: '03',
    title: '文化溯源',
    desc: '从语言、饮食、建筑与信仰，理解潮汕文化的来处与底色。',
    to: { name: 'home', hash: '#origin' },
    linkText: '回到文化溯源'
  }
]

const credits = [
  { name: '林智成', skill: '潮绣' },
  { name: '陈培臣', skill: '木雕' },
  { name: '吴渭阳', skill: '枫溪陶瓷' },
  { name: '许少雄', skill: '嵌瓷' }
]
</script>

<template>
  <div class="about-page">
    <PageHero :image="heroImg" eyebrow="ABOUT US">
      <template #title>关于<span class="accent-gold">潮韵风华</span></template>
      <template #subtitle>让世界看见潮汕的千年底色</template>
    </PageHero>

    <!-- 缘起 -->
    <section class="section section--paper story">
      <div class="container">
        <div class="story-grid">
          <div v-reveal class="story-copy">
            <p class="eyebrow">OUR STORY</p>
            <h2 class="story-title">缘起 · 一方水土</h2>
            <blockquote class="story-quote">“前世不修，今生潮州。”</blockquote>
            <p class="story-text">
              潮韵风华是一个面向公众的潮汕文化数字展馆。我们想把散落在乡间祠堂、屋脊檐下、茶桌戏台里的文化线索，用图像与文字重新梳理，让不熟悉潮汕的人也能走近它，让熟悉潮汕的人重新看见它。
            </p>
            <p class="story-text">
              从民俗节令到非遗技艺，从一碗工夫茶到一座嵌瓷屋脊——这些看似日常的细节，正是潮汕人世代相传的生活秩序与审美。
            </p>
          </div>

          <div v-reveal="120" class="story-visual">
            <div class="story-frame">
              <AppImage :src="aboutImg" alt="潮汕民居与人文风貌" ratio="4 / 5" />
            </div>
            <span class="story-seal" aria-hidden="true">潮韵</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 数据带 -->
    <section class="stats-band">
      <div class="container stats-grid">
        <div v-for="item in siteStats" :key="item.label" v-reveal class="stat">
          <p class="stat-value">
            {{ item.value }}<span class="stat-unit">{{ item.unit }}</span>
          </p>
          <p class="stat-label">{{ item.label }}</p>
        </div>
      </div>
    </section>

    <!-- 我们呈现 -->
    <section class="section section--surface entries">
      <div class="container">
        <SectionHeader
          eyebrow="WHAT WE PRESENT"
          title="我们"
          accent="呈现"
          desc="三个入口，三种走近潮汕文化的方式。"
        />

        <div class="entry-grid">
          <router-link
            v-for="(entry, index) in entries"
            :key="entry.no"
            v-reveal="index * 80"
            class="entry-card"
            :to="entry.to"
          >
            <span class="entry-no" aria-hidden="true">{{ entry.no }}</span>
            <h3 class="entry-title">{{ entry.title }}</h3>
            <p class="entry-desc">{{ entry.desc }}</p>
            <span class="link-more"
              >{{ entry.linkText }} <span class="arrow" aria-hidden="true">→</span></span
            >
          </router-link>
        </div>
      </div>
    </section>

    <!-- 内容说明与致谢 -->
    <section class="section section--paper2 credit">
      <div class="container credit-grid">
        <div v-reveal class="credit-copy">
          <SectionHeader
            eyebrow="ACKNOWLEDGEMENT"
            title="内容"
            accent="说明"
            align="left"
            desc="本站图片与文字用于潮汕文化的公益展示与学习。"
          />
          <p class="credit-text">
            非遗技艺部分的传承人信息，参考了公开资料中对潮汕非遗代表性传承人的介绍：
            <template v-for="(person, index) in credits" :key="person.name">
              <span class="credit-person">{{ person.name }}（{{ person.skill }}）</span
              ><span v-if="index < credits.length - 1">、</span>
            </template>
            。如有疏漏或表述不当，欢迎通过邮箱与我们联系指正。
          </p>
          <p class="credit-text">
            本站不提供商业服务，页面中的活动时间与地点为一般性民俗介绍，实际以各地当年安排为准。
          </p>
        </div>

        <div v-reveal="100" class="credits-card">
          <p class="credits-title">传承人物</p>
          <ul class="credits-list">
            <li v-for="person in credits" :key="person.name" class="credits-item">
              <span class="credits-name">{{ person.name }}</span>
              <span class="credits-skill">{{ person.skill }}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 联系我们 -->
    <section id="contact" class="section contact">
      <div class="container">
        <div v-reveal class="contact-card">
          <div class="contact-copy">
            <p class="eyebrow contact-eyebrow">CONTACT</p>
            <h2 class="contact-title">与我们联系</h2>
            <p class="contact-text">
              内容纠错、图片补充、合作交流，欢迎来信。我们会尽快回复每一封邮件。
            </p>
          </div>
          <div class="contact-actions">
            <a class="btn btn--primary" :href="`mailto:${site.email}`">发送邮件</a>
            <p class="contact-mail">{{ site.email }}</p>
            <p class="contact-address">{{ site.address }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* ---------- 缘起 ---------- */
.story-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 44px;
  align-items: center;
}

.story-title {
  margin-top: 14px;
  font-size: var(--fs-h2);
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--c-ink);
}

.story-quote {
  margin-top: 22px;
  padding-left: 16px;
  border-left: 3px solid var(--c-red);
  font-family: var(--font-serif);
  font-size: clamp(1.1rem, 1.8vw, 1.3rem);
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--c-ink);
}

.story-text {
  margin-top: 18px;
  font-size: 0.96rem;
  line-height: 1.95;
  color: var(--c-ink-2);
}

.story-visual {
  position: relative;
  padding: 0 0 28px 28px;
}

.story-visual::before {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 62%;
  height: 66%;
  border: 1px solid var(--c-gold);
  border-radius: var(--radius-lg);
  opacity: 0.55;
}

.story-frame {
  position: relative;
  overflow: hidden;
  border-radius: var(--radius-lg);
  box-shadow: 0 30px 60px -30px rgba(31, 26, 23, 0.5);
}

.story-seal {
  position: absolute;
  top: 16px;
  right: -10px;
  display: grid;
  place-items: center;
  padding: 9px 8px;
  border-radius: 8px;
  font-family: var(--font-serif);
  font-size: 1.02rem;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: 0.08em;
  color: #faf6ef;
  background: var(--c-red);
  box-shadow: inset 0 0 0 1.5px rgba(233, 215, 184, 0.5), 0 10px 20px -10px rgba(124, 31, 26, 0.8);
  writing-mode: vertical-rl;
}

/* ---------- 数据带 ---------- */
.stats-band {
  background: var(--c-ink-deep);
  color: #faf6ef;
  padding: clamp(36px, 5vw, 56px) 0;
  background-image: radial-gradient(
    800px 260px at 12% 0%,
    rgba(181, 56, 46, 0.28),
    transparent 65%
  );
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 26px 16px;
}

.stat {
  padding-left: 16px;
  border-left: 1px solid rgba(233, 215, 184, 0.35);
}

.stat-value {
  font-family: var(--font-serif);
  font-size: clamp(1.7rem, 3vw, 2.3rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--c-gold-soft);
}

.stat-unit {
  margin-left: 4px;
  font-family: var(--font-sans);
  font-size: 0.82rem;
  font-weight: 400;
  color: rgba(250, 246, 239, 0.66);
}

.stat-label {
  margin-top: 8px;
  font-size: 0.84rem;
  letter-spacing: 0.12em;
  color: rgba(250, 246, 239, 0.66);
}

/* ---------- 我们呈现 ---------- */
.entry-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
}

.entry-card {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 30px 26px 26px;
  border-radius: var(--radius-lg);
  background: var(--c-paper);
  border: 1px solid var(--c-line);
  overflow: hidden;
  transition: transform var(--dur) var(--ease-out), box-shadow var(--dur) var(--ease-out),
    border-color var(--dur) var(--ease-out);
}

.entry-card::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, var(--c-gold), transparent);
  opacity: 0;
  transition: opacity var(--dur) var(--ease-out);
}

.entry-card:hover {
  transform: translateY(-6px);
  border-color: transparent;
  box-shadow: var(--shadow-card-hover);
}

.entry-card:hover::after {
  opacity: 1;
}

.entry-no {
  font-family: var(--font-serif);
  font-size: 1.9rem;
  font-weight: 700;
  line-height: 1;
  color: var(--c-gold);
}

.entry-title {
  margin-top: 18px;
  font-size: var(--fs-h3);
  font-weight: 700;
  color: var(--c-ink);
}

.entry-desc {
  flex: 1;
  margin-top: 10px;
  font-size: 0.9rem;
  line-height: 1.85;
  color: var(--c-ink-2);
}

.entry-card .link-more {
  margin-top: 20px;
}

/* ---------- 内容说明 ---------- */
.credit-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  align-items: center;
}

.credit-copy :deep(.section-head) {
  margin-bottom: 6px;
}

.credit-text {
  margin-top: 16px;
  font-size: 0.94rem;
  line-height: 1.95;
  color: var(--c-ink-2);
}

.credit-person {
  color: var(--c-ink);
  font-weight: 500;
}

.credits-card {
  padding: 28px 26px;
  border-radius: var(--radius-lg);
  background: var(--c-surface);
  box-shadow: var(--shadow-card);
}

.credits-title {
  padding-left: 12px;
  margin-bottom: 18px;
  border-left: 2px solid var(--c-gold);
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: var(--c-ink);
}

.credits-list {
  display: flex;
  flex-direction: column;
}

.credits-item {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  padding: 13px 4px;
  border-bottom: 1px dashed var(--c-line);
}

.credits-item:last-child {
  border-bottom: none;
}

.credits-name {
  font-family: var(--font-serif);
  font-size: 1.08rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: var(--c-ink);
}

.credits-skill {
  font-size: 0.82rem;
  letter-spacing: 0.08em;
  color: var(--c-gold);
}

/* ---------- 联系 ---------- */
.contact {
  background: var(--c-paper);
}

.contact-card {
  display: grid;
  grid-template-columns: 1fr;
  gap: 28px;
  align-items: center;
  padding: clamp(32px, 5vw, 56px);
  border-radius: var(--radius-lg);
  color: #faf6ef;
  background-color: var(--c-ink-deep);
  background-image: radial-gradient(700px 300px at 88% 0%, rgba(181, 56, 46, 0.35), transparent 65%),
    radial-gradient(500px 260px at 0% 100%, rgba(201, 160, 99, 0.16), transparent 65%);
  box-shadow: 0 30px 60px -34px rgba(31, 26, 23, 0.7);
}

.contact-eyebrow {
  color: var(--c-gold-soft);
}

.contact-title {
  margin-top: 12px;
  font-size: var(--fs-h2);
  font-weight: 700;
  letter-spacing: 0.06em;
}

.contact-text {
  margin-top: 14px;
  max-width: 34em;
  font-size: 0.94rem;
  line-height: 1.9;
  color: rgba(250, 246, 239, 0.68);
}

.contact-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
}

.contact-mail {
  margin-top: 8px;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  letter-spacing: 0.04em;
  color: var(--c-gold-soft);
}

.contact-address {
  font-size: 0.86rem;
  color: rgba(250, 246, 239, 0.6);
}

@media (min-width: 640px) {
  .stats-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
  .entry-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (min-width: 1024px) {
  .story-grid {
    grid-template-columns: 1fr 1fr;
    gap: clamp(48px, 6vw, 88px);
  }
  .credit-grid {
    grid-template-columns: 1.35fr 1fr;
    gap: clamp(40px, 5vw, 72px);
  }
  .contact-card {
    grid-template-columns: 1.4fr 1fr;
  }
  .contact-actions {
    align-items: flex-end;
    text-align: right;
  }
}
</style>
