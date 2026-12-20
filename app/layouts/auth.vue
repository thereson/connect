<!-- app/layouts/auth.vue -->
<template>
  <div class="min-h-screen bg-gray-50 flex items-center justify-center p-4">
    <div class="w-full max-w-md">
      <NuxtLink to="/landing" class="block text-center text-lg font-bold tracking-tight text-indigo-600 mb-6">
        CareerConnect
      </NuxtLink>
      <slot />
    </div>
  </div>
</template>