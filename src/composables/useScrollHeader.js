import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * 导航随滚动切换为实底
 * @param {number} threshold 触发阈值（px）
 */
export function useScrollHeader(threshold = 40) {
  const scrolled = ref(false)
  let ticking = false

  const update = () => {
    scrolled.value = window.scrollY > threshold
    ticking = false
  }

  const onScroll = () => {
    if (ticking) return
    ticking = true
    window.requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
  })

  return { scrolled }
}
