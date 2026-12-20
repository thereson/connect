<template>
  <div class="min-h-screen bg-gray-50 text-gray-900 font-sans">
    <!-- Global Navbar -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-20">
      <div class="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        <!-- Logo -->
        <NuxtLink to="/landing" class="text-lg font-bold tracking-tight text-indigo-600 shrink-0">
          CareerConnect
        </NuxtLink>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex items-center space-x-1 text-sm font-medium">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="px-3 py-1.5 rounded-lg transition flex items-center gap-1.5"
            :class="isActive(link.to)
              ? 'bg-indigo-50 text-indigo-700'
              : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'"
          >
            <span>{{ link.icon }}</span>
            <span>{{ link.label }}</span>
          </NuxtLink>
        </nav>

        <!-- Right: Search + Avatar -->
        <div class="flex items-center space-x-3 shrink-0">
          <div class="hidden lg:block">
            <input
              type="search"
              placeholder="Search..."
              class="w-44 px-3 py-1.5 text-sm bg-gray-100 border border-transparent rounded-lg focus:bg-white focus:border-gray-300 focus:outline-none transition"
            />
          </div>
          <NuxtLink to="/profile">
            <img
              :src="'https://i.pravatar.cc/150?u=alex'"
              alt="Avatar"
              class="w-8 h-8 rounded-full border border-gray-200 hover:ring-2 hover:ring-indigo-300 transition"
            />
          </NuxtLink>
        </div>
      </div>

      <!-- Mobile Nav -->
      <nav class="md:hidden flex overflow-x-auto border-t border-gray-100 bg-white">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          class="flex-shrink-0 px-4 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition"
          :class="isActive(link.to)
            ? 'text-indigo-700 border-indigo-600'
            : 'text-gray-500 border-transparent hover:text-gray-800'"
        >
          {{ link.icon }} {{ link.label }}
        </NuxtLink>
      </nav>
    </header>

    <!-- Page Content -->
    <main class="max-w-6xl mx-auto px-4 py-6">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { currentUser } = usePlatform()
const route = useRoute()

const navLinks = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/projects', label: 'Marketplace', icon: '🛒' },
  { to: '/performers', label: 'Top Performers', icon: '🏆' },
  { to: '/store', label: 'Store', icon: '🏪' },
  { to: '/posts', label: 'Posts', icon: '📰' },
]

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}
</script>