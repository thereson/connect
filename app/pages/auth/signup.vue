<!-- app/pages/auth/signup.vue -->
<template>
  <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
    <div>
      <h1 class="text-xl font-bold tracking-tight">Create your account</h1>
      <p class="text-sm text-gray-500 mt-1">Join people on your career path.</p>
    </div>

    <form @submit.prevent="submit" class="space-y-4">
      <div>
        <label class="block text-xs font-medium text-gray-500 mb-1">Email *</label>
        <input
          v-model="email"
          type="email"
          required
          placeholder="you@example.com"
          class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
        />
      </div>

      <div>
        <label class="block text-xs font-medium text-gray-500 mb-1">Password *</label>
        <input
          v-model="password"
          type="password"
          required
          placeholder="At least 8 characters"
          class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
        />
      </div>

      <div>
        <label class="block text-xs font-medium text-gray-500 mb-1">Confirm password *</label>
        <input
          v-model="confirm"
          type="password"
          required
          placeholder="Repeat your password"
          class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
        />
      </div>

      <p v-if="error" class="text-xs text-red-600">{{ error }}</p>

      <button
        type="submit"
        :disabled="loading"
        class="w-full py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
      >
        {{ loading ? 'Creating account…' : 'Create account' }}
      </button>
    </form>

    <p class="text-sm text-gray-500 text-center">
      Already have an account?
      <NuxtLink to="/auth/signin" class="font-medium text-indigo-600 hover:text-indigo-800">Sign in</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const { signup } = useAuth()
const { currentUser } = usePlatform()
const api = useApi()
const router = useRouter()

const email = ref('')
const password = ref('')
const confirm = ref('')
const error = ref('')
const loading = ref(false)

const submit = async () => {
  error.value = ''
  if (!email.value.trim()) return (error.value = 'Email is required.')
  if (password.value.length < 8) return (error.value = 'Password must be at least 8 characters.')
  if (password.value !== confirm.value) return (error.value = 'Passwords do not match.')

  loading.value = true
  try {
    const res = await api.post<{ token?: string; user?: { email: string } }>(
      '/auth/signup',
      {
        email: email.value.trim(),
        password: password.value,
      }
    )

    signup({ email: email.value.trim() })

    // Don't override the platform user's name — the profile page owns that.
    // Only seed the email so the profile shows the right account.
    if (!currentUser.value.name) {
      currentUser.value.name = email.value.split('@')[0]
    }

    if (res?.token) {
      useCookie('auth_token').value = res.token
    }

    router.push('/')
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>