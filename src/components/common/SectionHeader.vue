<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, default: '' },
  accent: { type: String, default: '' },
  desc: { type: String, default: '' },
  align: { type: String, default: 'center' },
  light: { type: Boolean, default: false }
})
</script>

<template>
  <header class="section-head" :class="[`is-${align}`, { 'is-light': light }]">
    <p v-if="eyebrow" class="eyebrow" :class="{ 'eyebrow--center': align === 'center' }">
      {{ eyebrow }}
    </p>
    <h2 class="section-head-title">
      {{ title }}<span v-if="accent" class="accent"> {{ accent }}</span>
    </h2>
    <span class="gold-rule" :class="{ 'is-center': align === 'center' }" aria-hidden="true"></span>
    <p v-if="desc || $slots.default" class="section-head-desc">
      <slot>{{ desc }}</slot>
    </p>
  </header>
</template>

<style scoped>
.section-head {
  margin-bottom: clamp(36px, 5vw, 56px);
}

.section-head.is-center {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.section-head-title {
  margin-top: 14px;
  font-size: var(--fs-h2);
  font-weight: 700;
  letter-spacing: 0.06em;
  color: var(--c-ink);
}

.section-head-title .accent {
  margin-left: 0.15em;
}

.gold-rule {
  display: block;
  width: 40px;
  height: 2px;
  margin-top: 18px;
  border-radius: 2px;
  background: linear-gradient(90deg, var(--c-gold), rgba(201, 160, 99, 0.15));
}

.gold-rule.is-center {
  margin-inline: auto;
}

.section-head-desc {
  margin-top: 16px;
  max-width: 40em;
  font-size: 0.98rem;
  line-height: 1.9;
  color: var(--c-ink-3);
  letter-spacing: 0.02em;
}

.section-head.is-light .section-head-title {
  color: #faf6ef;
}

.section-head.is-light .section-head-desc {
  color: rgba(250, 246, 239, 0.7);
}
</style>
