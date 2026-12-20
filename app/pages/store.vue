<template>
  <div>
    <div class="mb-6">
      <h1 class="text-2xl font-bold tracking-tight">Asset Store</h1>
      <p class="text-gray-500 text-sm mt-1">Buy and sell designs, templates, and code.</p>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div v-for="item in storeItems" :key="item.id" class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div class="h-32 bg-gray-100 flex items-center justify-center text-gray-400 text-sm font-medium">
          {{ item.type }}
        </div>
        <div class="p-4">
          <h3 class="font-semibold text-gray-900 text-sm truncate">{{ item.title }}</h3>
          <p class="text-xs text-gray-500 mt-1">by {{ item.seller }}</p>
          <div class="mt-3 flex items-center justify-between">
            <span class="text-lg font-bold text-gray-900">{{ item.price }}</span>
            <button class="px-3 py-1.5 bg-gray-900 text-white text-xs font-medium rounded-lg hover:bg-gray-800 transition">
              View
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { storeItems } = usePlatform()
</script>