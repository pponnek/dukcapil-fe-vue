import { onMounted, onUnmounted, ref } from "vue"

// useScroll.ts
export function useScroll() {
  const scrolled = ref(false)

  const handleScroll = () => {
    scrolled.value = window.scrollY > 20
  }

  onMounted(() => window.addEventListener('scroll', handleScroll))
  onUnmounted(() => window.removeEventListener('scroll', handleScroll))

  return { scrolled }
}
