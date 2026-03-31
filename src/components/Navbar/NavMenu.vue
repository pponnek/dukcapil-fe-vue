<script setup lang="ts">
import type { NavigationMenuItem } from '@nuxt/ui';
import { computed } from 'vue';
import { useRoute } from 'vue-router';


const route = useRoute()


function isActive(path: string) {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}


const items = computed < NavigationMenuItem[] > (() => [
  { label: 'Home', to: '/', active: isActive('/') },
  { label: 'Antrian', to: '/antrian', active: isActive('/antrian') },
  { label: 'About', to: '/about', active: isActive('/about') }
])

</script>


<template>
  <!-- DESKTOP -->
  <UNavigationMenu
    :items="items"
    class="hidden lg:flex w-full"
    variant="link"
    highlight
    highlight-color="primary" :ui="{list:'flex gap-8'}"
  />

  <!-- MOBILE (VERTICAL) -->
  <div class="flex flex-col lg:hidden gap-2 p-4">
    <RouterLink
      v-for="item in items"
      v-show="item.to"
      :key="item.label"
      :to="item.to!"
      class="px-4 py-2 rounded-md"
      :class="item.active ? 'bg-primary text-white' : 'hover:bg-gray-100'"
    >
      {{ item.label }}
    </RouterLink>
  </div>
</template>
