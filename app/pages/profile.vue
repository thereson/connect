<!-- app/pages/profile.vue -->
<template>
  <div class="max-w-3xl mx-auto space-y-6">
    <!-- Header card -->
    <section class="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
      <div class="h-24 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
      <div class="px-6 pb-6 -mt-10">
        <div class="flex items-end justify-between gap-4">
          <img
            :src="currentUser.avatar"
            class="w-20 h-20 rounded-full border-4 border-white shadow"
          />
          <button
            @click="editing = !editing"
            class="px-4 py-1.5 text-sm font-medium rounded-lg transition"
            :class="editing ? 'bg-gray-100 text-gray-700 hover:bg-gray-200' : 'bg-indigo-600 text-white hover:bg-indigo-700'"
          >
            {{ editing ? 'Cancel' : 'Edit profile' }}
          </button>
        </div>

        <!-- View mode -->
        <div v-if="!editing" class="mt-3">
          <h1 class="text-xl font-bold tracking-tight">{{ profile.name }}</h1>
          <p class="text-sm text-indigo-600 font-medium">{{ profile.role }}</p>
          <div class="flex flex-wrap gap-2 mt-2">
            <span
              v-for="skill in profile.skills"
              :key="skill"
              class="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded border border-gray-200"
            >{{ skill }}</span>
          </div>
          <p class="text-sm text-gray-600 mt-3 leading-relaxed">{{ profile.bio }}</p>
          <p class="text-xs text-gray-400 mt-2">📍 {{ profile.location }} • Joined {{ profile.joined }}</p>
        </div>

        <!-- Edit mode -->
        <div v-else class="mt-4 space-y-4">
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">Display name</label>
            <input
              v-model="draft.name"
              class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
            />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">Career path / role</label>
            <input
              v-model="draft.role"
              class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
            />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">Location</label>
            <input
              v-model="draft.location"
              class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
            />
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">Bio</label>
            <textarea
              v-model="draft.bio"
              rows="4"
              placeholder="Tell people what you're working on and what you're looking for..."
              class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none resize-none"
            ></textarea>
          </div>
          <div>
            <label class="block text-xs font-medium text-gray-500 mb-1">Skills (comma separated)</label>
            <input
              v-model="draft.skillsInput"
              placeholder="Vue, Nuxt, Tailwind, UI Design"
              class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
            />
          </div>
          <div class="flex justify-end gap-2">
            <button
              @click="cancelEdit"
              class="px-4 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
            >Cancel</button>
            <button
              @click="saveProfile"
              class="px-4 py-1.5 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
            >Save changes</button>
          </div>
        </div>
      </div>
    </section>

    <!-- Portfolio / stats -->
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

    <!-- Projects & listings -->
    <div class="grid md:grid-cols-2 gap-6">
      <section class="bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 class="font-semibold text-sm">My Projects</h2>
          <NuxtLink to="/projects" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">View board</NuxtLink>
        </div>
        <div class="divide-y divide-gray-100">
          <div v-for="project in myProjects" :key="project.id" class="px-5 py-3">
            <p class="font-medium text-sm truncate">{{ project.title }}</p>
            <p class="text-xs text-gray-500 mt-0.5">
              {{ project.type }} • {{ filledSlots(project) }}/{{ totalSlots(project) }} slots filled
            </p>
          </div>
          <p v-if="!myProjects.length" class="px-5 py-6 text-sm text-gray-400">
            No projects yet. <NuxtLink to="/projects" class="text-indigo-600 hover:underline">Start one</NuxtLink>.
          </p>
        </div>
      </section>

      <section class="bg-white rounded-2xl border border-gray-200 shadow-sm">
        <div class="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h2 class="font-semibold text-sm">My Store Listings</h2>
          <NuxtLink to="/store" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">Store</NuxtLink>
        </div>
        <div class="divide-y divide-gray-100">
          <div v-for="item in myItems" :key="item.id" class="px-5 py-3 flex items-center justify-between gap-3">
            <div class="min-w-0">
              <p class="font-medium text-sm truncate">{{ item.title }}</p>
              <p class="text-xs text-gray-500">{{ item.type }}</p>
            </div>
            <span class="text-sm font-bold text-gray-900 shrink-0">{{ item.price }}</span>
          </div>
          <p v-if="!myItems.length" class="px-5 py-6 text-sm text-gray-400">
            Nothing listed. <NuxtLink to="/store" class="text-indigo-600 hover:underline">Add an item</NuxtLink>.
          </p>
        </div>
      </section>
    </div>

    <!-- Account settings -->
    <section class="bg-white rounded-2xl border border-gray-200 shadow-sm">
      <div class="px-5 py-4 border-b border-gray-100">
        <h2 class="font-semibold text-sm">Account settings</h2>
        <p class="text-xs text-gray-500 mt-0.5">Manage your account and security.</p>
      </div>
      <div class="divide-y divide-gray-100">
        <!-- Email -->
        <div class="px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p class="text-sm font-medium">Email</p>
            <p class="text-xs text-gray-500">{{ profile.email }}</p>
          </div>
          <button @click="notify('Email change coming soon')" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">
            Change
          </button>
        </div>

        <!-- Reset password -->
        <div class="px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p class="text-sm font-medium">Password</p>
            <p class="text-xs text-gray-500">Reset your password via email.</p>
          </div>
          <button
            @click="resetPassword"
            class="px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
          >
            Reset password
          </button>
        </div>

        <!-- Notifications -->
        <div class="px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p class="text-sm font-medium">Email notifications</p>
            <p class="text-xs text-gray-500">Get updates about projects and messages.</p>
          </div>
          <button
            @click="toggleNotifications"
            class="relative w-10 h-5 rounded-full transition"
            :class="notificationsOn ? 'bg-indigo-600' : 'bg-gray-300'"
          >
            <span
              class="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform"
              :class="notificationsOn ? 'translate-x-5' : ''"
            ></span>
          </button>
        </div>

        <!-- Logout -->
        <div class="px-5 py-4 flex items-center justify-between gap-4">
          <div>
            <p class="text-sm font-medium">Log out</p>
            <p class="text-xs text-gray-500">Sign out of this device.</p>
          </div>
          <button
            @click="logout"
            class="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
          >
            Log out
          </button>
        </div>
      </div>
    </section>

    <!-- Toast -->
    <div
      v-if="toast"
      class="fixed bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-gray-900 text-white text-sm rounded-lg shadow-lg"
    >
      {{ toast }}
    </div>
  </div>
</template>

<script setup lang="ts">
const { currentUser, projects, storeItems, filledSlots, totalSlots } = usePlatform()
const router = useRouter()

// Profile state (seeded from currentUser; dummy persistence in memory)
const profile = reactive({
  name: currentUser.value.name,
  role: currentUser.value.role,
  location: 'Lagos, Nigeria',
  email: 'alex.rivera@example.com',
  joined: 'March 2025',
  bio: "Fullstack developer focused on building tools for creators. Currently exploring Nuxt 4 and looking for design collaborators for a side project.",
  skills: ['Vue', 'Nuxt', 'TypeScript', 'Tailwind', 'Node.js'],
})

// Edit mode
const editing = ref(false)
const draft = reactive({ ...profile, skillsInput: profile.skills.join(', ') })

const startEdit = () => {
  Object.assign(draft, profile, { skillsInput: profile.skills.join(', ') })
  editing.value = true
}

const cancelEdit = () => {
  editing.value = false
}

const saveProfile = () => {
  profile.name = draft.name
  profile.role = draft.role
  profile.location = draft.location
  profile.bio = draft.bio
  profile.skills = draft.skillsInput.split(',').map(s => s.trim()).filter(Boolean)

  // Keep the global currentUser in sync so the navbar updates
  currentUser.value.name = profile.name
  currentUser.value.role = profile.role

  editing.value = false
  notify('Profile updated')
}

// Toggle edit when the button is clicked
watch(editing, (val) => { if (val) startEdit() })

// Derived data — filter by ownerId so renames don't break the mapping
const myProjects = computed(() => projects.value.filter(p => p.ownerId === currentUser.value.id))
const myItems = computed(() => storeItems.value.filter(i => i.seller === currentUser.value.name))

const stats = computed(() => [
  { label: 'Projects', value: myProjects.value.length, accent: 'text-indigo-600' },
  { label: 'Listings', value: myItems.value.length, accent: 'text-indigo-600' },
  { label: 'Connections', value: 128, accent: 'text-gray-900' },
  { label: 'Rating', value: '4.8', accent: 'text-gray-900' },
])

// Settings actions (dummy)
const notificationsOn = ref(true)
const toggleNotifications = () => {
  notificationsOn.value = !notificationsOn.value
  notify(`Notifications ${notificationsOn.value ? 'on' : 'off'}`)
}

const resetPassword = () => {
  notify(`Password reset link sent to ${profile.email}`)
}

const logout = () => {
  // Dummy logout — real app would clear auth and redirect
  notify('Logged out')
  setTimeout(() => router.push('/landing'), 800)
}

// Toast helper
const toast = ref('')
let toastTimer: ReturnType<typeof setTimeout> | null = null
const notify = (msg: string) => {
  toast.value = msg
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 2200)
}
</script>