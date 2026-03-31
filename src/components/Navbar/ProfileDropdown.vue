<script setup lang="ts">
import { useAuthStore } from '@/stores/authStore'
import type { DropdownMenuItem } from '@nuxt/ui'
import { useToast } from '@nuxt/ui/runtime/composables/useToast.js'
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'

const auth = useAuthStore()
const router = useRouter()
const toast = useToast()

const isSubmitting = ref(false)

// tombol logout dengan delay dan toast
const handleLogout = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true

  try {
    console.log('Logout clicked')

    // jalankan logout dan delay minimal 1 detik
    await Promise.all([
      auth.logout(), // panggil store
      new Promise(resolve => setTimeout(resolve, 1000))
    ])

    toast.add({
      title: "Success",
      description: "Logout berhasil",
      color: "secondary"
    })

  } catch (err) {
    toast.add({
      title: "Error",
      description: `Error: ${err}`,
      color: "error"
    })
  } finally {
    isSubmitting.value = false
  }
}

// label tombol
const userLabel = computed(() => `Hallo, ${auth.user?.name || ''}`)

// dropdown items reactive
const itemsmenu = computed<DropdownMenuItem[][]>(() => [
  [
    { label: auth.user?.name || '', type: 'label' }
  ],
  [
    { label: 'Riwayat Antrian', onSelect: () => router.push('/riwayat') }
  ],
  [
    {
      label: 'Logout',
      icon: 'i-lucide-log-out',
      color: 'error',
      onSelect: handleLogout
    }
  ]
])
</script>

<template>
  <UDropdownMenu :items="itemsmenu">
    <UButton
      :label="isSubmitting ? 'Loading...' : userLabel"
      variant="subtle"
      :disabled="isSubmitting"
    />
  </UDropdownMenu>
</template>
