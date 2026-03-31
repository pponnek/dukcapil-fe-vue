<script setup lang="ts">
import * as z from 'zod'
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from '@nuxt/ui/runtime/composables/useToast.js'
import { useRouter } from 'vue-router'
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'

const schema = z.object({
  name: z.string('Masukan Nama anda'),
  email: z.string().email('Format Email Salah'),
  password: z.string().min(8, 'Password minimal 8 karakter'),
})

type Schema = z.input<typeof schema>

const fields: AuthFormField[] = [
  { name: 'name', type: 'text', label: 'Name', placeholder: 'Masukan Nama anda', required: true },
  { name: 'email', type: 'email', label: 'Email', placeholder: 'Masukan email anda', required: true },
  { name: 'password', type: 'password', label: 'Password', placeholder: 'Masukan Password', required: true },
]

const authStore = useAuthStore()
const toast = useToast()
const router = useRouter()

const formError = ref<Partial<Record<keyof Schema, string[]>>>({})
const isSubmitting = ref(false)

async function onSubmit(event: FormSubmitEvent<Schema>) {
  if (isSubmitting.value) return
  isSubmitting.value = true
  formError.value = {}

  // 1. VALIDASI ZOD
  const parsed = schema.safeParse(event.data)

  if (!parsed.success) {
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof Schema
      if (!formError.value[key]) formError.value[key] = []
      formError.value[key]?.push(issue.message)
    }

    isSubmitting.value = false
    return
  }

  // 2. HIT API

  await new Promise(resolve => setTimeout(resolve, 1000)) // del

  const result = await authStore.register(parsed.data)

  // 3. HANDLE ERROR (dari backend)
  if (result === 'user already exists') {
    toast.add({
      title: "Error",
      description: authStore.error || "Terjadi kesalahan",
      color: "error"
    })

    isSubmitting.value = false
    return
  } else {
    toast.add({
      title: "Success",
      description: "Register berhasil",
      color: "success"
    })

    isSubmitting.value = false
    router.push({ name: 'auth.login' })
  }

}
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-4 p-4">
    <UPageCard class="w-full max-w-sm">
      <UAuthForm :schema="schema" :fields="fields" @submit="onSubmit">

        <template #title>
          <h2 class="text-lg font-semibold text-center">Register</h2>
        </template>

        <template #validation>
          <UAlert v-if="Object.keys(formError).length" color="error" icon="i-lucide-info"
            :title="Object.values(formError).flat().join(', ')" />
        </template>

        <template #submit>
          <UButton type="submit" :disabled="isSubmitting" :loading="isSubmitting" class="w-full mt-4">
            Daftar
          </UButton>
        </template>

      </UAuthForm>
    </UPageCard>
  </div>
</template>
