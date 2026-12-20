<!-- app/pages/auth/signin.vue -->
<template>
  <div class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-5">
    <div>
      <h1 class="text-xl font-bold tracking-tight">Welcome back</h1>
      <p class="text-sm text-gray-500 mt-1">Sign in to your account.</p>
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
        <div class="flex items-center justify-between mb-1">
          <label class="block text-xs font-medium text-gray-500">Password *</label>
          <button type="button" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">
            Forgot?
          </button>
        </div>
        <input
          v-model="password"
          type="password"
          required
          placeholder="••••••••"
          class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
        />
      </div>

      <p v-if="error" class="text-xs text-red-600">{{ error }}</p>

      <button
        type="submit"
        :disabled="loading"
        class="w-full py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
      >
        {{ loading ? 'Signing in…' : 'Sign in' }}
      </button>
    </form>

    <p class="text-sm text-gray-500 text-center">
      Don't have an account?
      <NuxtLink to="/auth/signup" class="font-medium text-indigo-600 hover:text-indigo-800">Sign up</NuxtLink>
    </p>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const { signin } = useAuth()
const { currentUser } = usePlatform()
const api = useApi()
const router = useRouter()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

const submit = async () => {
  error.value = ''
  if (!email.value.trim()) return (error.value = 'Email is required.')
  if (!password.value) return (error.value = 'Password is required.')

  loading.value = true
  try {
    const res = await api.post('/auth/login', {
      email: email.value.trim(),
      password: password.value,
    })

    // Persist identity
    // signin(email.value.trim())

    // if (res?.token) {
    //   useCookie('auth_token').value = res.token
    // }

    console.log("before")

    // Seed the platform user if the API returned a name
    if (res?.user?.name) {
      currentUser.value.name = res.user.name
    } else if (!currentUser.value.name) {
      currentUser.value.name = email.value.split('@')[0]
    }

    console.log("after")

    router.push('/index')
  } catch (e: any) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}
</script>