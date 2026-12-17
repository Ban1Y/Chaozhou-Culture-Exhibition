<template>
  <section class="not-found">
    <div class="not-found-pattern" aria-hidden="true"></div>
    <div class="container not-found-inner">
      <p class="not-found-en">404 · PAGE NOT FOUND</p>
      <p class="not-found-code" aria-hidden="true">四〇四</p>
      <h1 class="not-found-title">此路不通，且回巷口</h1>
      <p class="not-found-text">
        你要找的页面也许已经散入巷陌。不妨回到首页，或者去听听正月里的锣鼓。
      </p>
      <div class="not-found-actions">
        <router-link class="btn btn--primary" :to="{ name: 'home' }">
          返回首页 <span class="arrow" aria-hidden="true">→</span>
        </router-link>
        <router-link class="btn btn--outline" :to="{ name: 'folk-activities' }"
          >逛逛民俗活动</router-link
        >
      </div>
    </div>
  </section>
</template>

<style scoped>
.not-found {
  position: relative;
  display: flex;
  align-items: center;
  min-height: 100svh;
  padding: calc(var(--header-h) + 48px) 0 72px;
  overflow: hidden;
  background: var(--c-paper);
}

.not-found-pattern {
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Cg fill='none' stroke='%23c9a063' stroke-width='1'%3E%3Cpath d='M36 6 L66 36 L36 66 L6 36 Z'/%3E%3Cpath d='M36 20 L52 36 L36 52 L20 36 Z'/%3E%3C/g%3E%3C/svg%3E");
  background-size: 72px 72px;
  opacity: 0.16;
  -webkit-mask-image: radial-gradient(ellipse at center, #000 0%, transparent 72%);
  mask-image: radial-gradient(ellipse at center, #000 0%, transparent 72%);
  pointer-events: none;
}

.not-found-inner {
  position: relative;
  text-align: center;
}

.not-found-en {
  font-size: 0.74rem;
  font-weight: 500;
  letter-spacing: 0.34em;
  color: var(--c-gold);
}

.not-found-code {
  margin-top: 10px;
  font-family: var(--font-serif);
  font-size: clamp(4.5rem, 14vw, 9rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: 0.12em;
  color: var(--c-red);
  opacity: 0.9;
}

.not-found-title {
  margin-top: 8px;
  font-size: var(--fs-h2);
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--c-ink);
}

.not-found-text {
  max-width: 32em;
  margin: 16px auto 0;
  font-size: 0.95rem;
  line-height: 1.9;
  color: var(--c-ink-2);
}

.not-found-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 14px;
  margin-top: 32px;
}
</style>
