<!-- eslint-disable @typescript-eslint/no-unused-vars -->
<script setup lang="ts">
import * as z from 'zod'
import { ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useToast } from '@nuxt/ui/runtime/composables/useToast.js'
import { useRouter } from 'vue-router'
import type { AuthFormField, FormSubmitEvent } from '@nuxt/ui'

// ----------------- Schema -----------------
const schema = z.object({
  email: z.string().email('Format Email Salah'),
  password: z.string().min(8, 'Password minimal 8 karakter'),
})

type Schema = z.input<typeof schema>

// ----------------- Fields -----------------
const fields: AuthFormField[] = [
  { name: 'email', type: 'email', label: 'Email', placeholder: 'Masukan email anda', required: true },
  { name: 'password', type: 'password', label: 'Password', placeholder: 'Masukan Password', required: true },
]

// ----------------- Composables -----------------
const authStore = useAuthStore()
const { login } = authStore
const toast = useToast()
const router = useRouter()

// ----------------- Form Errors -----------------
const formError = ref<Partial<Record<keyof Schema, string[]>>>({})

const isSubmitting = ref(false)

async function onSubmit(event: FormSubmitEvent<Schema>) {
  event.preventDefault()
  event.stopPropagation()

  if (isSubmitting.value) return
  isSubmitting.value = true
  formError.value = {}

  const result = schema.safeParse(event.data)
  if (!result.success) {
    for (const issue of result.error.issues) {
      const key = issue.path[0] as keyof Schema
      if (!formError.value[key]) formError.value[key] = []
      formError.value[key]?.push(issue.message)
    }
    isSubmitting.value = false
    return
  }

  try {
    await new Promise(resolve => setTimeout(resolve, 1000)) // delay

    await authStore.login(result.data)

    let routeName = 'app.home'

    const role = authStore.user?.role

    if (role === 'ADMIN') {
      routeName = 'admin.dashboard'
    } else {
      routeName = 'app.home'
    }

    toast.add({ title: "Success", description: "Login berhasil", color: "success" })
    router.push({ name: routeName })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } catch (err: any) {
    let description = "Terjadi kesalahan, coba lagi"
    if (err?.response?.status === 404 || err?.message === "Email not found") description = "Email belum terdaftar"
    else if (err?.response?.status === 401 || err?.message === "Password incorrect") description = "Password salah"

    toast.add({ title: "Error", description, color: "error" })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <div class="flex flex-col items-center justify-center gap-4 p-4">
    <UPageCard class="w-full max-w-sm">
      <UAuthForm :schema="schema" :fields="fields" @submit="onSubmit">
        <template #title>
          <div class="flex flex-col items-center gap-1">
            <img src="/img/logo-kab.png" alt="Logo" class="w-10 h-10 object-contain" />
            <h2 class="text-lg font-semibold">Selamat Datang!</h2>
          </div>
        </template>
        <template #description>
          Harap Login Terlebih dahulu
        </template>

        <template #validation>
          <UAlert v-if="Object.keys(formError).length" color="error" icon="i-lucide-info"
            :title="Object.values(formError).flat().join(', ')" />
        </template>

        <template #footer>
          Belum mempunyai account?
          <ULink to="/auth/register" class="text-primary font-medium">Daftar</ULink>.
        </template>

        <template #submit>
          <UButton type="submit" :disabled="isSubmitting" :loading="isSubmitting"
            class="w-full mt-4 items-center justify-center">
            Masuk
          </UButton>
        </template>
      </UAuthForm>
    </UPageCard>
  </div>
</template>
