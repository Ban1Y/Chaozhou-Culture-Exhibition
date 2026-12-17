<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navLinks } from '@/config/nav'
import { site } from '@/data/site'
import { useScrollHeader } from '@/composables/useScrollHeader'

const route = useRoute()
const { scrolled } = useScrollHeader(40)
const open = ref(false)

// 所有页面首屏都有深色 Hero；无 Hero 的页面（404）始终使用实底
const hasHero = computed(() => route.meta.hero !== false)
const solid = computed(() => scrolled.value || !hasHero.value || open.value)

const setLock = (locked) => {
  document.body.style.overflow = locked ? 'hidden' : ''
}

const toggle = () => {
  open.value = !open.value
}
const close = () => {
  open.value = false
}

watch(open, (val) => setLock(val))
watch(
  () => route.fullPath,
  () => close()
)

const onKeydown = (e) => {
  if (e.key === 'Escape' && open.value) close()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  setLock(false)
})
</script>

<template>
  <header class="site-header" :class="{ 'is-solid': solid, 'is-open': open }">
    <div class="container header-inner">
      <router-link class="brand" :to="{ name: 'home' }" aria-label="潮韵风华 首页">
        <span class="brand-seal" aria-hidden="true">潮</span>
        <span class="brand-text">
          <strong>潮韵风华</strong>
          <small>CHAOSHAN CULTURE</small>
        </span>
      </router-link>

      <nav class="desktop-nav" aria-label="主导航">
        <router-link
          v-for="link in navLinks"
          :key="link.name"
          class="nav-link"
          :class="{ 'is-active': route.name === link.name }"
          :to="{ name: link.name }"
        >
          {{ link.label }}
        </router-link>
      </nav>

      <div class="header-actions">
        <router-link class="header-cta" :to="{ name: 'about', hash: '#contact' }">
          联系我们 <span class="cta-arrow" aria-hidden="true">→</span>
        </router-link>
        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="open"
          :aria-label="open ? '关闭菜单' : '打开菜单'"
          @click="toggle"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <transition name="drawer">
      <div v-if="open" class="drawer-root">
        <div class="drawer-mask" @click="close"></div>
        <aside class="drawer-panel" aria-label="移动端导航">
          <div class="drawer-head">
            <span class="brand brand--drawer">
              <span class="brand-seal" aria-hidden="true">潮</span>
              <span class="brand-text">
                <strong>潮韵风华</strong>
                <small>CHAOSHAN CULTURE</small>
              </span>
            </span>
            <button class="drawer-close" type="button" aria-label="关闭菜单" @click="close">
              <span></span>
              <span></span>
            </button>
          </div>

          <nav class="drawer-nav">
            <router-link
              v-for="(link, index) in navLinks"
              :key="link.name"
              class="drawer-link"
              :class="{ 'is-active': route.name === link.name }"
              :to="{ name: link.name }"
              @click="close"
            >
              <span class="drawer-index">0{{ index + 1 }}</span>
              <span class="drawer-label">{{ link.label }}</span>
              <span class="drawer-arrow" aria-hidden="true">→</span>
            </router-link>
          </nav>

          <div class="drawer-foot">
            <router-link
              class="drawer-cta"
              :to="{ name: 'about', hash: '#contact' }"
              @click="close"
            >
              联系我们
            </router-link>
            <p class="drawer-contact">{{ site.email }}</p>
            <p class="drawer-contact">{{ site.address }}</p>
          </div>
        </aside>
      </div>
    </transition>
  </Teleport>
</template>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  height: var(--header-h);
  color: #fff;
  transition: background-color var(--dur) var(--ease-out), color var(--dur) var(--ease-out),
    box-shadow var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out);
  border-bottom: 1px solid transparent;
}

.site-header.is-solid {
  color: var(--c-ink);
  background-color: rgba(250, 246, 239, 0.9);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  backdrop-filter: blur(14px) saturate(1.2);
  border-bottom-color: var(--c-line);
  box-shadow: 0 12px 32px -24px rgba(42, 36, 32, 0.4);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: 100%;
}

/* 品牌 */
.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.brand-seal {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 9px;
  font-family: var(--font-serif);
  font-size: 1.25rem;
  font-weight: 700;
  color: #faf6ef;
  background: var(--c-red);
  box-shadow: inset 0 0 0 1.5px rgba(233, 215, 184, 0.55), 0 6px 14px -8px rgba(124, 31, 26, 0.8);
  transition: transform var(--dur) var(--ease-out);
}

.brand:hover .brand-seal {
  transform: rotate(-4deg) scale(1.05);
}

.brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.brand-text strong {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.brand-text small {
  margin-top: 3px;
  font-size: 0.58rem;
  letter-spacing: 0.24em;
  opacity: 0.6;
}

/* 桌面导航 */
.desktop-nav {
  display: none;
  align-items: center;
  gap: 6px;
}

.nav-link {
  position: relative;
  padding: 8px 16px;
  font-size: 0.95rem;
  letter-spacing: 0.08em;
  opacity: 0.82;
  transition: opacity var(--dur) var(--ease-out), color var(--dur) var(--ease-out);
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 2px;
  width: 0;
  height: 2px;
  border-radius: 2px;
  background: var(--c-gold);
  transform: translateX(-50%);
  transition: width var(--dur) var(--ease-out);
}

.nav-link:hover,
.nav-link:focus-visible {
  opacity: 1;
}

.nav-link:hover::after,
.nav-link:focus-visible::after,
.nav-link.is-active::after {
  width: 22px;
}

.nav-link.is-active {
  opacity: 1;
  font-weight: 600;
}

.site-header.is-solid .nav-link.is-active {
  color: var(--c-red);
}

/* 右侧操作 */
.header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-cta {
  display: none;
  align-items: center;
  gap: 6px;
  padding: 9px 20px;
  border-radius: 999px;
  font-size: 0.9rem;
  letter-spacing: 0.06em;
  border: 1px solid rgba(255, 255, 255, 0.55);
  color: #fff;
  transition: background-color var(--dur) var(--ease-out), border-color var(--dur) var(--ease-out),
    color var(--dur) var(--ease-out), transform var(--dur) var(--ease-out);
}

.header-cta:hover {
  background: var(--c-red);
  border-color: var(--c-red);
  transform: translateY(-1px);
}

.header-cta .cta-arrow {
  transition: transform var(--dur) var(--ease-out);
}

.header-cta:hover .cta-arrow {
  transform: translateX(3px);
}

.site-header.is-solid .header-cta {
  background: var(--c-red);
  border-color: var(--c-red);
  color: #fff;
  box-shadow: 0 10px 22px -14px rgba(181, 56, 46, 0.9);
}

.site-header.is-solid .header-cta:hover {
  background: #9f2f26;
  border-color: #9f2f26;
}

/* 汉堡按钮 */
.menu-toggle {
  display: inline-flex;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
  width: 42px;
  height: 42px;
  padding: 0 10px;
  border-radius: 12px;
  border: 1px solid currentColor;
  border-color: rgba(255, 255, 255, 0.35);
  transition: background-color var(--dur) var(--ease-out);
}

.site-header.is-solid .menu-toggle {
  border-color: var(--c-line-strong);
}

.menu-toggle span {
  display: block;
  height: 1.5px;
  width: 100%;
  border-radius: 2px;
  background: currentColor;
  transition: transform var(--dur) var(--ease-out);
}

.site-header.is-open .menu-toggle span:nth-child(1) {
  transform: translateY(6.5px) rotate(45deg);
}

.site-header.is-open .menu-toggle span:nth-child(2) {
  opacity: 0;
}

.site-header.is-open .menu-toggle span:nth-child(3) {
  transform: translateY(-6.5px) rotate(-45deg);
}

@media (min-width: 900px) {
  .desktop-nav {
    display: flex;
  }
  .header-cta {
    display: inline-flex;
  }
  .menu-toggle {
    display: none;
  }
}

/* 抽屉 */
.drawer-root {
  position: fixed;
  inset: 0;
  z-index: 150;
}

.drawer-mask {
  position: absolute;
  inset: 0;
  background: rgba(31, 26, 23, 0.55);
  -webkit-backdrop-filter: blur(3px);
  backdrop-filter: blur(3px);
  opacity: 1;
  transition: opacity 0.3s ease;
}

.drawer-panel {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  width: min(86vw, 360px);
  display: flex;
  flex-direction: column;
  padding: 20px 24px 32px;
  color: var(--c-ink);
  background: var(--c-paper);
  box-shadow: -24px 0 60px -24px rgba(31, 26, 23, 0.45);
  transform: translateX(0);
  transition: transform 0.35s var(--ease-out);
  overflow-y: auto;
}

.drawer-enter-from .drawer-mask,
.drawer-leave-to .drawer-mask {
  opacity: 0;
}

.drawer-enter-from .drawer-panel,
.drawer-leave-to .drawer-panel {
  transform: translateX(100%);
}

.drawer-enter-active,
.drawer-leave-active {
  transition: opacity 0.3s ease;
}

.drawer-enter-active .drawer-panel,
.drawer-leave-active .drawer-panel {
  transition: transform 0.35s var(--ease-out);
}

.drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--c-line);
}

.brand--drawer .brand-text strong {
  font-size: 1.2rem;
}

.drawer-close {
  position: relative;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  border: 1px solid var(--c-line-strong);
}

.drawer-close span {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 16px;
  height: 1.5px;
  background: var(--c-ink);
}

.drawer-close span:first-child {
  transform: translate(-50%, -50%) rotate(45deg);
}

.drawer-close span:last-child {
  transform: translate(-50%, -50%) rotate(-45deg);
}

.drawer-nav {
  display: flex;
  flex-direction: column;
  padding: 12px 0;
}

.drawer-link {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 4px;
  border-bottom: 1px solid var(--c-line);
  font-family: var(--font-serif);
  font-size: 1.2rem;
  letter-spacing: 0.06em;
  transition: color var(--dur) var(--ease-out);
}

.drawer-index {
  font-family: var(--font-sans);
  font-size: 0.72rem;
  letter-spacing: 0.16em;
  color: var(--c-gold);
}

.drawer-arrow {
  margin-left: auto;
  font-size: 1rem;
  opacity: 0.35;
  transition: transform var(--dur) var(--ease-out), opacity var(--dur) var(--ease-out);
}

.drawer-link:hover,
.drawer-link.is-active {
  color: var(--c-red);
}

.drawer-link:hover .drawer-arrow,
.drawer-link.is-active .drawer-arrow {
  opacity: 1;
  transform: translateX(4px);
}

.drawer-foot {
  margin-top: auto;
  padding-top: 28px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.drawer-cta {
  display: inline-flex;
  align-items: center;
  padding: 11px 26px;
  margin-bottom: 8px;
  border-radius: 999px;
  color: #fff;
  background: var(--c-red);
  font-size: 0.92rem;
  letter-spacing: 0.08em;
  box-shadow: 0 12px 24px -14px rgba(181, 56, 46, 0.9);
}

.drawer-contact {
  font-size: 0.85rem;
  color: var(--c-ink-3);
}
</style>
