<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

function goBack() {
  router.back()
}
</script>

<template>
  <UError :error="{
    statusCode: 404,
    statusMessage: 'Page not found',
    message: 'The page you are looking for does not exist.'
  }">
    <template #links>
      <UButton size="lg" color="primary" variant="solid" label="Kembali" @click="goBack" />
    </template>
  </UError>
</template>
