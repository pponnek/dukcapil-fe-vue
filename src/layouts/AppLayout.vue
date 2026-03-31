<script setup lang="ts">
import FooterView from '@/components/FooterView.vue';
import NavBar from '@/components/Navbar/NavBar.vue';

</script>

<template>
  <NavBar />
  <UMain>
    <UContainer>
      <RouterView />
    </UContainer>
  </UMain>
  <FooterView/>
</template>
