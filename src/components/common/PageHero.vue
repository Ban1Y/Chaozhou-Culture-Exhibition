<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  subtitle: { type: String, default: '' },
  image: { type: String, default: '' },
  // image：图片背景；pattern：朱砂渐变 + 回纹（用于非遗页）
  variant: { type: String, default: 'image' }
})
</script>

<template>
  <section
    class="page-hero"
    :class="`page-hero--${variant}`"
    :style="variant === 'image' && image ? { backgroundImage: `url(${image})` } : null"
  >
    <div class="hero-scrim" aria-hidden="true"></div>
    <div class="container hero-inner">
      <p v-if="eyebrow" class="hero-eyebrow">{{ eyebrow }}</p>
      <h1 class="hero-title">
        <slot name="title">{{ title }}</slot>
      </h1>
      <p v-if="subtitle || $slots.subtitle" class="hero-subtitle">
        <slot name="subtitle">{{ subtitle }}</slot>
      </p>
    </div>
    <div class="hero-ornament" aria-hidden="true">
      <span class="hero-line"></span>
      <span class="hero-diamond">◆</span>
      <span class="hero-line"></span>
    </div>
  </section>
</template>

<style scoped>
.page-hero {
  position: relative;
  display: flex;
  align-items: center;
  min-height: clamp(340px, 46vh, 460px);
  padding-top: var(--header-h);
  padding-bottom: 40px;
  color: #fff;
  background-color: var(--c-ink-deep);
  background-size: cover;
  background-position: center;
  overflow: hidden;
}

.page-hero--pattern {
  background-image: linear-gradient(135deg, #8e261f 0%, #7c1f1a 52%, #57140f 100%);
}

.page-hero--pattern::before {
  content: '';
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cg fill='none' stroke='%23e9d7b8' stroke-width='1'%3E%3Cpath d='M36 6 L66 36 L36 66 L6 36 Z'/%3E%3Cpath d='M36 20 L52 36 L36 52 L20 36 Z'/%3E%3Ccircle cx='36' cy='36' r='3'/%3E%3C/g%3E%3C/svg%3E");
  background-size: 72px 72px;
  opacity: 0.14;
  pointer-events: none;
}

.page-hero--pattern::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(900px 320px at 78% 20%, rgba(233, 215, 184, 0.16), transparent 65%);
  pointer-events: none;
}

.hero-scrim {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    rgba(31, 26, 23, 0.5) 0%,
    rgba(31, 26, 23, 0.32) 42%,
    rgba(124, 31, 26, 0.78) 100%
  );
}

.page-hero--pattern .hero-scrim {
  background: linear-gradient(
    180deg,
    rgba(31, 26, 23, 0.3),
    rgba(31, 26, 23, 0.05) 55%,
    rgba(31, 26, 23, 0.35)
  );
}

.hero-inner {
  position: relative;
  z-index: 2;
  text-align: center;
}

.hero-eyebrow {
  display: inline-block;
  margin-bottom: 18px;
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.36em;
  text-transform: uppercase;
  color: var(--c-gold-soft);
}

.hero-title {
  font-size: var(--fs-h1);
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.22;
  text-shadow: 0 2px 24px rgba(31, 26, 23, 0.45);
}

.hero-title :deep(.accent-gold),
.hero-title :deep(.accent) {
  color: var(--c-gold-soft);
}

.hero-subtitle {
  max-width: 34em;
  margin: 18px auto 0;
  font-size: clamp(0.95rem, 1.4vw, 1.08rem);
  letter-spacing: 0.04em;
  line-height: 1.9;
  color: rgba(255, 255, 255, 0.82);
}

.hero-ornament {
  position: absolute;
  left: 50%;
  bottom: 22px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 12px;
  transform: translateX(-50%);
  color: var(--c-gold-soft);
  opacity: 0.75;
}

.hero-line {
  width: 46px;
  height: 1px;
  background: linear-gradient(90deg, transparent, currentColor);
}

.hero-line:last-child {
  background: linear-gradient(90deg, currentColor, transparent);
}

.hero-diamond {
  font-size: 0.5rem;
  line-height: 1;
}
</style>
