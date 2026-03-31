<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore'
import NavMenu from './NavMenu.vue'
import { onMounted } from 'vue'
// import { useRouter } from 'vue-router'
import { useScroll } from '@/composable/useScroll'
import ProfileDropdown from './ProfileDropdown.vue'

const { scrolled } = useScroll()
const auth = useAuthStore()
const { fetchUser } = auth


onMounted(async () => {
  await fetchUser(true)
})

</script>

<template>
  <UBanner class="mt-16" icon="i-lucide-construction" title="Nuxt UI v4 has been released!" close
    close-icon="i-lucide-x-circle" />
  <UHeader :class="[
    'fixed top-0 left-0 w-full z-50 transition-all duration-300',
    scrolled
      ? 'bg-white/60 backdrop-blur-md shadow'
      : 'bg-transparent'
  ]" :ui="{ root: '' }" mode="slideover">
    <template #title>
      <div class="flex items-center justify-center">
        <RouterLink to="/">
          <img src="/img/logo-kab.png" alt="" srcset="" class="w-auto h-10 shrink-0">
        </RouterLink>
        <div>
          <h1>Sistem E-dukcapil</h1>
          <p class="text-sm text-primary">kabupaten klaten</p>
        </div>
      </div>
    </template>
    <NavMenu />
    <template #top>

    </template>
    <template #body>
      <NavMenu />
    </template>
    <template #right>
      <div v-if="auth.isAuthenticated" >
        <ProfileDropdown/>
      </div>
      <div v-else>
        <UButton label="Login" variant="subtle" to="/auth/login" />
      </div>
    </template>
  </UHeader>
</template>
