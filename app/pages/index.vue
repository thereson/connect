<template>
  <div class="space-y-6">
    <!-- Hero / status strip -->
    <section class="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
      <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div class="flex items-center gap-4">
          <img :src="currentUser.avatar" class="w-14 h-14 rounded-full border border-gray-200" />
          <div>
            <h1 class="text-xl font-bold tracking-tight">Welcome back, {{ firstName }}</h1>
            <div class="flex flex-wrap items-center gap-2 mt-1 text-xs">
              <span class="px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded border border-indigo-100 font-medium">
                {{ currentUser.role }}
              </span>
              <span class="text-gray-500">{{ activeTeams.length }} active team{{ activeTeams.length === 1 ? '' : 's' }}</span>
              <span class="text-gray-300">•</span>
              <span class="text-gray-500">{{ recruitingProjects.length }} project{{ recruitingProjects.length === 1 ? '' : 's' }} recruiting</span>
            </div>
          </div>
        </div>
        <div class="flex gap-2">
          <NuxtLink to="/projects" class="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition">
            Browse Marketplace
          </NuxtLink>
          <NuxtLink to="/profile" class="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition">
            My Profile
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Stats row -->
    <section class="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div
        v-for="stat in stats"
        :key="stat.label"
        class="bg-white rounded-xl border border-gray-200 shadow-sm p-4"
      >
        <p class="text-xs text-gray-500 uppercase tracking-wide">{{ stat.label }}</p>
        <p class="text-2xl font-bold mt-1" :class="stat.accent">{{ stat.value }}</p>
      </div>
    </section>

    <!-- Main grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left + center span (2 cols) -->
      <div class="lg:col-span-2 space-y-6">
        <!-- My Teams -->
        <section class="bg-white rounded-2xl border border-gray-200 shadow-sm">
          <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 class="font-semibold text-sm">My Teams</h2>
            <NuxtLink to="/projects" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">View all</NuxtLink>
          </div>
          <div v-if="activeTeams.length" class="divide-y divide-gray-100">
            <div v-for="team in activeTeams" :key="team.id" class="px-5 py-4 flex items-center justify-between gap-4">
              <div class="min-w-0">
                <p class="font-medium text-sm truncate">{{ team.title }}</p>
                <p class="text-xs text-gray-500 mt-0.5">{{ team.type }} • owner {{ team.owner }}</p>
              </div>
              <div class="flex items-center gap-2 shrink-0">
                <div class="flex -space-x-2">
                  <img
                    v-for="n in filledSlots(team)"
                    :key="n"
                    :src="`https://i.pravatar.cc/60?u=team${team.id}-${n}`"
                    class="w-7 h-7 rounded-full border-2 border-white"
                  />
                  <div
                    v-for="n in (totalSlots(team) - filledSlots(team))"
                    :key="'empty-' + n"
                    class="w-7 h-7 rounded-full border-2 border-white bg-gray-100 text-gray-400 text-xs flex items-center justify-center"
                  >
                    +
                  </div>
                </div>
                <span class="text-xs font-medium text-indigo-600">{{ filledSlots(team) }}/{{ totalSlots(team) }}</span>
              </div>
            </div>
          </div>
          <p v-else class="px-5 py-6 text-sm text-gray-400">You're not on a team yet. Join a project to get started.</p>
        </section>

        <!-- Recruiting projects (slot-first cards) -->
        <section class="bg-white rounded-2xl border border-gray-200 shadow-sm">
          <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 class="font-semibold text-sm">Projects recruiting on your path</h2>
            <NuxtLink to="/projects" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Marketplace</NuxtLink>
          </div>
          <div class="p-4 grid sm:grid-cols-2 gap-4">
            <div
              v-for="project in recruitingProjects"
              :key="project.id"
              class="border border-gray-200 rounded-xl p-4 flex flex-col justify-between hover:border-indigo-200 transition"
            >
              <div>
                <div class="flex items-center justify-between mb-2">
                  <span
                    class="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide"
                    :class="project.type === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'"
                  >{{ project.type }}</span>
                  <span class="text-[10px] text-gray-400">{{ project.owner }}</span>
                </div>
                <p class="font-semibold text-sm leading-snug">{{ project.title }}</p>
                <p class="text-xs text-gray-500 mt-1 line-clamp-2">{{ project.description }}</p>

                <!-- Roles as field tags -->
                <div class="flex flex-wrap gap-1 mt-2">
                  <span v-for="role in project.roles" :key="role.field" class="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded">
                    {{ role.field }}
                  </span>
                </div>
              </div>
              <div class="mt-3 pt-3 border-t border-gray-100">
                <!-- Slot meter -->
                <div class="flex items-center justify-between text-xs mb-1.5">
                  <span class="text-gray-500">Slots</span>
                  <span class="font-medium text-indigo-600">{{ filledSlots(project) }}/{{ totalSlots(project) }}</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    class="h-1.5 rounded-full bg-indigo-500 transition-all"
                    :style="{ width: (filledSlots(project) / totalSlots(project)) * 100 + '%' }"
                  ></div>
                </div>
                <NuxtLink
                  to="/projects"
                  class="mt-3 block text-center w-full py-1.5 text-xs font-medium rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition"
                >
                  Show interest
                </NuxtLink>
              </div>
            </div>
          </div>
          <p v-if="!recruitingProjects.length" class="px-5 py-6 text-sm text-gray-400">No open projects on your path right now.</p>
        </section>

        <!-- Recent activity (feed, demoted to a panel) -->
        <section class="bg-white rounded-2xl border border-gray-200 shadow-sm">
          <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
            <h2 class="font-semibold text-sm">Recent activity</h2>
          </div>
          <div class="px-5 py-4 border-b border-gray-100">
            <div class="flex gap-3">
              <img :src="currentUser.avatar" class="w-9 h-9 rounded-full" />
              <div class="flex-1">
                <textarea
                  v-model="newPost"
                  rows="2"
                  placeholder="Share an update, ask a question, or post what's on your mind..."
                  class="w-full text-sm border-none focus:ring-0 resize-none placeholder-gray-400"
                ></textarea>

                <!-- Image URL input (optional) -->
                <input
                  v-if="showImageInput"
                  v-model="imageUrl"
                  type="url"
                  placeholder="Paste an image URL (https://...)"
                  class="w-full mt-2 px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-indigo-300 focus:outline-none transition"
                />

                <!-- Image preview -->
                <div v-if="imageUrl" class="mt-2 relative">
                  <img :src="imageUrl" class="w-full max-h-40 object-cover rounded-lg border border-gray-200" />
                  <button
                    @click="imageUrl = ''"
                    class="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white text-xs hover:bg-black/80 transition"
                  >✕</button>
                </div>

                <div class="flex items-center justify-between mt-1">
                  <button
                    @click="showImageInput = !showImageInput"
                    class="px-2 py-1 text-xs font-medium rounded hover:bg-gray-100 transition"
                    :class="showImageInput ? 'text-indigo-600 bg-indigo-50' : 'text-gray-500'"
                  >📷 Photo</button>
                  <button
                    @click="handlePost"
                    :disabled="!newPost.trim()"
                    class="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
                  >Post</button>
                </div>
              </div>
            </div>
          </div>
          <ul class="divide-y divide-gray-100">
            <li v-for="post in recentPosts" :key="post.id" class="px-5 py-4">
              <div class="flex items-center gap-3 mb-1.5">
                <img :src="post.author.avatar" class="w-8 h-8 rounded-full" />
                <div class="min-w-0">
                  <p class="text-sm font-medium truncate">{{ post.author.name }}</p>
                  <p class="text-[11px] text-gray-500">{{ post.author.role }} • {{ post.timestamp }}</p>
                </div>
              </div>
              <p class="text-sm text-gray-700 leading-relaxed">{{ post.content }}</p>
              <!-- Post image attachment -->
              <img
                v-if="post.image"
                :src="post.image"
                class="mt-2 w-full rounded-lg border border-gray-200 object-cover max-h-40"
                alt="Post attachment"
              />
            </li>
          </ul>
        </section>
      </div>

      <!-- Right column -->
      <aside class="space-y-6">
        <!-- Career path card -->
        <section class="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <h2 class="font-semibold text-sm mb-3">Your path</h2>
          <p class="text-xs text-gray-500 mb-3">People matching your career path</p>
          <div class="space-y-3">
            <div v-for="person in suggestions" :key="person.name" class="flex items-center gap-3">
              <img :src="person.avatar" class="w-8 h-8 rounded-full" />
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium truncate">{{ person.name }}</p>
                <p class="text-[11px] text-gray-500 truncate">{{ person.role }}</p>
              </div>
              <button class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Follow</button>
            </div>
          </div>
        </section>

        <!-- Store snapshot -->
        <section class="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-semibold text-sm">Store picks</h2>
            <NuxtLink to="/store" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Browse</NuxtLink>
          </div>
          <div class="space-y-3">
            <div v-for="item in storeItems.slice(0, 3)" :key="item.id" class="flex items-center justify-between gap-2">
              <div class="min-w-0">
                <p class="text-sm font-medium truncate">{{ item.title }}</p>
                <p class="text-[11px] text-gray-500">{{ item.type }} • {{ item.seller }}</p>
              </div>
              <span class="text-sm font-bold text-gray-900 shrink-0">{{ item.price }}</span>
            </div>
          </div>
        </section>

        <!-- Top performers teaser -->
        <section class="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <div class="flex items-center justify-between mb-3">
            <h2 class="font-semibold text-sm">Top performers</h2>
            <NuxtLink to="/performers" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Leaderboard</NuxtLink>
          </div>
          <div class="space-y-2">
            <div v-for="(p, i) in performers.slice(0, 3)" :key="p.name" class="flex items-center gap-2 text-sm">
              <span class="w-5 text-center text-xs font-bold text-gray-400">{{ i + 1 }}</span>
              <img :src="p.avatar" class="w-7 h-7 rounded-full" />
              <span class="flex-1 truncate">{{ p.name }}</span>
              <span class="text-xs font-medium text-indigo-600">{{ p.rating }} ★</span>
            </div>
          </div>
        </section>
      </aside>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  currentUser,
  feedPosts,
  projects,
  storeItems,
  applications,
  totalSlots,
  filledSlots,
  addPost,
} = usePlatform()

const newPost = ref('')
const imageUrl = ref('')
const showImageInput = ref(false)

const firstName = computed(() => currentUser.value.name.split(' ')[0])

// A team = a project where the current user has a filled slot or is owner
const activeTeams = computed(() =>
  projects.value.filter(p => p.ownerId === currentUser.value.id || filledSlots(p) > 0)
)

// Recruiting = status is recruiting, has open slots, and isn't owned by current user
const recruitingProjects = computed(() =>
  projects.value.filter(
    p => p.status === 'recruiting' &&
         filledSlots(p) < totalSlots(p) &&
         p.ownerId !== currentUser.value.id
  )
)

const recentPosts = computed(() => feedPosts.value.slice(0, 3))

const stats = computed(() => [
  { label: 'Active teams', value: activeTeams.value.length, accent: 'text-indigo-600' },
  { label: 'Recruiting', value: recruitingProjects.value.length, accent: 'text-indigo-600' },
  { label: 'My projects', value: projects.value.filter(p => p.ownerId === currentUser.value.id).length, accent: 'text-gray-900' },
  { label: 'Store listings', value: storeItems.value.filter(i => i.seller === currentUser.value.name).length, accent: 'text-gray-900' },
])

// Suggestions now have ids, in case we wire Trail later
const suggestions = [
  { id: 2, name: 'Jamie Chen', role: 'UI/UX Designer', avatar: 'https://i.pravatar.cc/150?u=jamie' },
  { id: 3, name: 'Sam Wilson', role: 'Backend Engineer', avatar: 'https://i.pravatar.cc/150?u=sam' },
  { id: 4, name: 'Taylor Smith', role: 'Product Marketer', avatar: 'https://i.pravatar.cc/150?u=taylor' },
]

const performers = [
  { name: 'Jamie Chen', role: 'UI/UX Designer', avatar: 'https://i.pravatar.cc/150?u=jamie', projects: 18, rating: 4.9 },
  { name: 'Sam Wilson', role: 'Backend Engineer', avatar: 'https://i.pravatar.cc/150?u=sam', projects: 15, rating: 4.8 },
  { name: 'Alex Rivera', role: 'Fullstack Developer', avatar: 'https://i.pravatar.cc/150?u=alex', projects: 14, rating: 4.8 },
]

const handlePost = () => {
  if (!newPost.value.trim()) return
  addPost(newPost.value, imageUrl.value || undefined)
  newPost.value = ''
  imageUrl.value = ''
  showImageInput.value = false
}
</script>