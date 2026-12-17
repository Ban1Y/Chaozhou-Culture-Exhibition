<script setup>
import { footerExplore } from '@/config/nav'
import { site } from '@/data/site'

const backToTop = () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <div class="footer-brand-head">
            <span class="footer-seal" aria-hidden="true">潮</span>
            <div>
              <p class="footer-name">{{ site.name }}</p>
              <p class="footer-en">{{ site.en }}</p>
            </div>
          </div>
          <p class="footer-tagline">{{ site.tagline }}</p>
          <p class="footer-intro">{{ site.intro }}</p>
        </div>

        <nav class="footer-col" aria-label="页脚导航">
          <h4 class="footer-heading">探索</h4>
          <ul class="footer-links">
            <li v-for="link in footerExplore" :key="link.name">
              <router-link class="footer-link" :to="{ name: link.name }">
                <span>{{ link.label }}</span>
                <span class="footer-arrow" aria-hidden="true">→</span>
              </router-link>
            </li>
          </ul>
        </nav>

        <div class="footer-col">
          <h4 class="footer-heading">联系</h4>
          <ul class="footer-contact">
            <li>
              <span class="footer-label">邮箱</span>
              <a class="footer-mail" :href="`mailto:${site.email}`">{{ site.email }}</a>
            </li>
            <li>
              <span class="footer-label">地址</span>
              <span>{{ site.address }}</span>
            </li>
            <li>
              <span class="footer-label">范围</span>
              <span>{{ site.region }}</span>
            </li>
          </ul>
          <button class="to-top" type="button" @click="backToTop">
            回到顶部 <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>

      <div class="footer-bar">
        <p>{{ site.copyright }}</p>
        <p class="footer-note">宣纸 · 朱砂 · 描金 —— 以新中式视觉讲述潮汕故事</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  position: relative;
  color: rgba(250, 246, 239, 0.72);
  background-color: var(--c-ink-deep);
  background-image: radial-gradient(
      1200px 400px at 85% 0%,
      rgba(181, 56, 46, 0.22),
      transparent 60%
    ),
    radial-gradient(800px 300px at 0% 100%, rgba(201, 160, 99, 0.12), transparent 60%);
  padding-top: clamp(56px, 7vw, 88px);
}

.site-footer::before {
  content: '';
  position: absolute;
  inset: 0 0 auto 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--c-gold), transparent);
  opacity: 0.7;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding-bottom: 48px;
}

.footer-brand-head {
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-seal {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 700;
  color: #faf6ef;
  background: var(--c-red);
  box-shadow: inset 0 0 0 1.5px rgba(233, 215, 184, 0.5);
}

.footer-name {
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #faf6ef;
  line-height: 1.2;
}

.footer-en {
  margin-top: 4px;
  font-size: 0.58rem;
  letter-spacing: 0.24em;
  color: var(--c-gold);
}

.footer-tagline {
  margin-top: 20px;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  color: rgba(250, 246, 239, 0.9);
}

.footer-intro {
  margin-top: 8px;
  max-width: 30em;
  font-size: 0.88rem;
  line-height: 1.9;
  color: rgba(250, 246, 239, 0.55);
}

.footer-heading {
  position: relative;
  padding-bottom: 12px;
  margin-bottom: 16px;
  font-family: var(--font-serif);
  font-size: 0.98rem;
  font-weight: 600;
  letter-spacing: 0.16em;
  color: #faf6ef;
}

.footer-heading::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 24px;
  height: 2px;
  border-radius: 2px;
  background: var(--c-gold);
}

.footer-links {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.92rem;
  color: rgba(250, 246, 239, 0.68);
  transition: color var(--dur) var(--ease-out);
}

.footer-arrow {
  opacity: 0;
  transform: translateX(-4px);
  transition: opacity var(--dur) var(--ease-out), transform var(--dur) var(--ease-out);
}

.footer-link:hover,
.footer-link:focus-visible {
  color: var(--c-gold-soft);
}

.footer-link:hover .footer-arrow,
.footer-link:focus-visible .footer-arrow {
  opacity: 1;
  transform: none;
}

.footer-contact {
  display: flex;
  flex-direction: column;
  gap: 12px;
  font-size: 0.9rem;
}

.footer-contact li {
  display: flex;
  gap: 12px;
}

.footer-label {
  flex-shrink: 0;
  width: 2.6em;
  color: var(--c-gold);
  font-size: 0.82rem;
  letter-spacing: 0.08em;
}

.footer-mail {
  color: rgba(250, 246, 239, 0.78);
  border-bottom: 1px solid rgba(250, 246, 239, 0.25);
  transition: color var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out);
}

.footer-mail:hover {
  color: var(--c-gold-soft);
  border-color: var(--c-gold-soft);
}

.to-top {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 24px;
  padding: 8px 18px;
  border-radius: 999px;
  font-size: 0.82rem;
  letter-spacing: 0.08em;
  color: rgba(250, 246, 239, 0.8);
  border: 1px solid rgba(250, 246, 239, 0.25);
  transition: background-color var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out),
    color var(--dur) var(--ease-out);
}

.to-top:hover {
  color: var(--c-ink-deep);
  background: var(--c-gold);
  border-color: var(--c-gold);
}

.footer-bar {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 22px 0 28px;
  border-top: 1px solid rgba(250, 246, 239, 0.1);
  font-size: 0.8rem;
  color: rgba(250, 246, 239, 0.42);
  letter-spacing: 0.04em;
}

@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 1.5fr 1fr 1fr;
    gap: 48px;
  }
  .footer-bar {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
