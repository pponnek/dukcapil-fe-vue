<script setup lang="ts">
// import { onMounted } from 'vue';
// import { useLayananStore } from './stores/layananStore';
// import { storeToRefs } from 'pinia';

// const layananStore = useLayananStore()
// const { fetchLayanan } = layananStore
// const { layanan } = storeToRefs(layananStore)

// onMounted(() => {
//   fetchLayanan()
// })
</script>

<template>
  <UApp>
    <!-- <div>
      <h1>Daftar Post</h1>
      <ul>
        <li v-for="items in layanan" :key="items.id">
          {{ items.nama }}
        </li>
      </ul>
    </div> -->
    <RouterView />
  </UApp>
</template>
