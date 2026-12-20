<template>
  <div>
    <div class="mb-6">
      <h1 class="text-2xl font-bold tracking-tight">🏆 Top Performers</h1>
      <p class="text-gray-500 text-sm mt-1">The most active and highly-rated members of CareerConnect.</p>
    </div>

    <!-- Podium: top 3 -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <div
        v-for="(performer, i) in topThree"
        :key="performer.name"
        class="bg-white rounded-xl border border-gray-200 shadow-sm p-5 text-center"
        :class="i === 0 ? 'sm:order-2 ring-2 ring-yellow-300' : i === 1 ? 'sm:order-1' : 'sm:order-3'"
      >
        <div class="text-2xl mb-1">{{ ['🥇', '🥈', '🥉'][i] }}</div>
        <img :src="performer.avatar" class="w-16 h-16 rounded-full mx-auto border-2 border-white shadow" />
        <p class="font-semibold mt-2 text-sm">{{ performer.name }}</p>
        <p class="text-xs text-gray-500">{{ performer.role }}</p>
        <div class="mt-3 pt-3 border-t border-gray-100 grid grid-cols-2 text-xs">
          <div>
            <p class="font-bold text-indigo-600 text-base">{{ performer.projects }}</p>
            <p class="text-gray-500">Projects</p>
          </div>
          <div>
            <p class="font-bold text-indigo-600 text-base">{{ performer.rating }}</p>
            <p class="text-gray-500">Rating</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Leaderboard -->
    <div class="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <table class="w-full text-sm">
        <thead class="bg-gray-50 text-gray-500 text-xs uppercase tracking-wide">
          <tr>
            <th class="text-left px-4 py-3">#</th>
            <th class="text-left px-4 py-3">Member</th>
            <th class="text-right px-4 py-3">Projects</th>
            <th class="text-right px-4 py-3">Rating</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="(performer, i) in allPerformers"
            :key="performer.name"
            class="border-t border-gray-100 hover:bg-gray-50 transition"
          >
            <td class="px-4 py-3 text-gray-400 font-medium">{{ i + 1 }}</td>
            <td class="px-4 py-3">
              <div class="flex items-center space-x-3">
                <img :src="performer.avatar" class="w-8 h-8 rounded-full" />
                <div>
                  <p class="font-medium">{{ performer.name }}</p>
                  <p class="text-xs text-gray-500">{{ performer.role }}</p>
                </div>
              </div>
            </td>
            <td class="px-4 py-3 text-right font-medium">{{ performer.projects }}</td>
            <td class="px-4 py-3 text-right font-medium text-indigo-600">{{ performer.rating }} ★</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
const performers = [
  { name: 'Jamie Chen', role: 'UI/UX Designer', avatar: 'https://i.pravatar.cc/150?u=jamie', projects: 18, rating: 4.9 },
  { name: 'Sam Wilson', role: 'Backend Engineer', avatar: 'https://i.pravatar.cc/150?u=sam', projects: 15, rating: 4.8 },
  { name: 'Alex Rivera', role: 'Fullstack Developer', avatar: 'https://i.pravatar.cc/150?u=alex', projects: 14, rating: 4.8 },
  { name: 'Taylor Smith', role: 'Product Marketer', avatar: 'https://i.pravatar.cc/150?u=taylor', projects: 11, rating: 4.7 },
  { name: 'Jordan Lee', role: 'Mobile Developer', avatar: 'https://i.pravatar.cc/150?u=jordan', projects: 9, rating: 4.6 },
  { name: 'Riley Patel', role: 'Data Scientist', avatar: 'https://i.pravatar.cc/150?u=riley', projects: 8, rating: 4.5 },
]

const topThree = performers.slice(0, 3)
const allPerformers = performers
</script>