<!-- app/pages/projects.vue -->
<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div>
        <h1 class="text-xl font-bold tracking-tight">Collaboration Board</h1>
        <p class="text-gray-500 text-sm mt-1">Projects move from discovery to shipped as teams fill their slots.</p>
      </div>
      <button
        @click="openNewProject"
        class="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition self-start"
      >
        + New Project
      </button>
    </div>

    <!-- Owner review panel -->
    <section v-if="myPendingApplications.length" class="bg-amber-50 border border-amber-200 rounded-2xl p-4">
      <h2 class="font-semibold text-sm text-amber-900 mb-3">Applications waiting for your review</h2>
      <div class="space-y-3">
        <div
          v-for="app in myPendingApplications"
          :key="app.id"
          class="bg-white rounded-xl border border-amber-200 p-4"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <img :src="app.applicantAvatar" class="w-9 h-9 rounded-full" />
              <div class="min-w-0">
                <p class="text-sm font-medium truncate">{{ app.applicantName }}</p>
                <p class="text-xs text-gray-500">
                  wants to join <span class="font-medium text-gray-700">{{ projectTitle(app.projectId) }}</span>
                  as <span class="font-medium text-indigo-600">{{ app.field }}</span>
                </p>
              </div>
            </div>
            <div class="flex gap-2 shrink-0">
              <button
                @click="decideApplication(app.id, 'rejected')"
                class="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition"
              >Reject</button>
              <button
                @click="decideApplication(app.id, 'accepted')"
                class="px-3 py-1.5 text-xs font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
              >Accept</button>
            </div>
          </div>
          <p v-if="app.message" class="mt-3 text-sm text-gray-600 bg-gray-50 rounded-lg px-3 py-2">
            "{{ app.message }}"
          </p>
        </div>
      </div>
    </section>

    <!-- Board -->
    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
      <div v-for="column in columns" :key="column.key" class="bg-gray-100/70 rounded-2xl p-3">
        <!-- Column header -->
        <div class="flex items-center justify-between px-1 mb-3">
          <div class="flex items-center gap-2">
            <span class="w-2 h-2 rounded-full" :class="column.dot"></span>
            <h2 class="text-sm font-semibold">{{ column.label }}</h2>
          </div>
          <span class="text-xs font-medium text-gray-500 bg-white rounded-full px-2 py-0.5 border border-gray-200">
            {{ projectsByStage(column.key).length }}
          </span>
        </div>

        <!-- Cards -->
        <div class="space-y-3 min-h-[80px]">
          <div
            v-for="project in projectsByStage(column.key)"
            :key="project.id"
            class="bg-white rounded-xl border border-gray-200 shadow-sm p-4"
          >
            <div class="flex items-center justify-between mb-2">
              <span
                class="px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wide"
                :class="project.type === 'Paid' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'"
              >{{ project.type }}</span>
              <span class="text-[10px] text-gray-400 truncate max-w-[80px]">{{ project.owner }}</span>
            </div>

            <p class="font-semibold text-sm leading-snug">{{ project.title }}</p>
            <p class="text-xs text-gray-500 mt-1 line-clamp-2">{{ project.description }}</p>

            <!-- Roles + slot counts -->
            <div class="mt-2 space-y-1">
              <div v-for="role in project.roles" :key="role.field" class="flex items-center justify-between text-[11px]">
                <span class="text-gray-600">{{ role.field }}</span>
                <span class="font-medium" :class="role.filled >= role.slots ? 'text-red-600' : 'text-indigo-600'">
                  {{ role.filled }}/{{ role.slots }}
                </span>
              </div>
            </div>

            <!-- Slot avatars -->
            <div class="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
              <div class="flex -space-x-2">
                <img
                  v-for="n in filledSlots(project)"
                  :key="n"
                  :src="`https://i.pravatar.cc/60?u=p${project.id}-${n}`"
                  class="w-6 h-6 rounded-full border-2 border-white"
                />
                <div
                  v-for="n in (totalSlots(project) - filledSlots(project))"
                  :key="'e-' + n"
                  class="w-6 h-6 rounded-full border-2 border-white bg-gray-100 text-gray-400 text-[10px] flex items-center justify-center"
                >+</div>
              </div>
              <span class="text-[11px] font-medium text-indigo-600">
                {{ filledSlots(project) }}/{{ totalSlots(project) }}
              </span>
            </div>

            <!-- Action -->
            <button
              v-if="project.status === 'recruiting' && project.ownerId !== currentUser.id"
              @click="openApply(project)"
              :disabled="hasApplied(project.id)"
              class="mt-3 w-full py-1.5 text-xs font-medium rounded-lg transition"
              :class="hasApplied(project.id)
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100'"
            >
              {{ hasApplied(project.id) ? 'Application pending' : 'Show interest' }}
            </button>
            <p
              v-else-if="project.ownerId === currentUser.id"
              class="mt-3 text-[11px] text-center text-gray-400"
            >
              Your project
            </p>
            <div v-else-if="column.key === 'forming'" class="mt-3">
              <div class="w-full bg-gray-200 rounded-full h-1.5">
                <div
                  class="h-1.5 rounded-full bg-amber-400 transition-all"
                  :style="{ width: (filledSlots(project) / totalSlots(project)) * 100 + '%' }"
                ></div>
              </div>
            </div>
            <button
              v-else-if="column.key === 'building'"
              class="mt-3 w-full py-1.5 text-xs font-medium rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition"
            >Open workspace</button>
            <p v-else class="mt-3 text-[11px] text-gray-400 text-center">Completed project</p>
          </div>

          <p v-if="!projectsByStage(column.key).length" class="text-xs text-gray-400 text-center py-6">
            Nothing here yet
          </p>
        </div>
      </div>
    </div>

    <!-- New Project modal -->
    <div v-if="showNewProject" class="fixed inset-0 z-30 bg-black/40 flex items-center justify-center p-4" @click.self="showNewProject = false">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 space-y-4 max-h-[90vh] overflow-y-auto">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-bold">New Project</h2>
          <button @click="showNewProject = false" class="text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-500 mb-1">Project name *</label>
          <input
            v-model="form.title"
            class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
            placeholder="e.g. AI-Powered Recipe App"
          />
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-500 mb-1">Description *</label>
          <textarea
            v-model="form.description"
            rows="3"
            class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none resize-none"
            placeholder="What are you building and who do you need?"
          ></textarea>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-500 mb-1">Project type *</label>
          <div class="flex gap-2">
            <button
              v-for="t in ['Free', 'Paid'] as const"
              :key="t"
              @click="form.type = t"
              class="flex-1 py-2 text-sm font-medium rounded-lg border transition"
              :class="form.type === t
                ? 'bg-indigo-50 border-indigo-300 text-indigo-700'
                : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'"
            >{{ t }}</button>
          </div>
        </div>

        <div>
          <div class="flex items-center justify-between mb-2">
            <label class="text-xs font-medium text-gray-500">Fields & members needed *</label>
            <button @click="addRole" class="text-xs font-medium text-indigo-600 hover:text-indigo-800">+ Add field</button>
          </div>
          <div class="space-y-2">
            <div v-for="(role, i) in form.roles" :key="i" class="flex gap-2 items-center">
              <input
                v-model="role.field"
                placeholder="Field (e.g. Designer)"
                class="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
              />
              <input
                v-model.number="role.slots"
                type="number"
                min="1"
                class="w-20 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
              />
              <button
                v-if="form.roles.length > 1"
                @click="form.roles.splice(i, 1)"
                class="text-gray-400 hover:text-red-500 px-1"
              >✕</button>
            </div>
          </div>
        </div>

        <p v-if="formError" class="text-xs text-red-600">{{ formError }}</p>

        <div class="flex justify-end gap-2 pt-2">
          <button @click="showNewProject = false" class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
            Cancel
          </button>
          <button @click="submitProject" class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
            Create project
          </button>
        </div>
      </div>
    </div>

    <!-- Apply modal -->
    <div v-if="applyTarget" class="fixed inset-0 z-30 bg-black/40 flex items-center justify-center p-4" @click.self="applyTarget = null">
      <div class="bg-white rounded-2xl shadow-xl w-full max-w-md p-6 space-y-4">
        <div class="flex items-center justify-between">
          <h2 class="text-lg font-bold">Show interest</h2>
          <button @click="applyTarget = null" class="text-gray-400 hover:text-gray-600">✕</button>
        </div>
        <p class="text-sm text-gray-600">
          You're applying to <span class="font-medium">{{ applyTarget.title }}</span>. The owner will review your request.
        </p>

        <div>
          <label class="block text-xs font-medium text-gray-500 mb-1">Which field?</label>
          <select
            v-model="applyField"
            class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none"
          >
            <option value="" disabled>Select a field</option>
            <option
              v-for="role in openRoles(applyTarget)"
              :key="role.field"
              :value="role.field"
            >{{ role.field }} ({{ role.slots - role.filled }} open)</option>
          </select>
        </div>

        <div>
          <label class="block text-xs font-medium text-gray-500 mb-1">Message to owner</label>
          <textarea
            v-model="applyMessage"
            rows="3"
            placeholder="Tell them why you're a good fit..."
            class="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-indigo-300 focus:outline-none resize-none"
          ></textarea>
        </div>

        <div class="flex justify-end gap-2 pt-2">
          <button @click="applyTarget = null" class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
            Cancel
          </button>
          <button
            @click="submitApplication"
            :disabled="!applyField"
            class="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Send request
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const {
  currentUser,
  projects,
  applications,
  totalSlots,
  filledSlots,
  createProject,
  applyToProject,
  decideApplication,
} = usePlatform()

const columns = [
  { key: 'discover', label: 'Discover', dot: 'bg-indigo-500' },
  { key: 'forming', label: 'Forming', dot: 'bg-amber-400' },
  { key: 'building', label: 'Building', dot: 'bg-emerald-500' },
  { key: 'shipped', label: 'Shipped', dot: 'bg-gray-400' },
]

// Derive board stage from project status + slots
const stageOf = (p: any) => {
  if (p.status === 'shipped') return 'shipped'
  if (filledSlots(p) === 0) return 'discover'
  if (filledSlots(p) < totalSlots(p)) return 'forming'
  return 'building'
}
const projectsByStage = (stage: string) => projects.value.filter(p => stageOf(p) === stage)

// --- New project modal ---
const showNewProject = ref(false)
const formError = ref('')
const form = reactive({
  title: '',
  description: '',
  type: 'Free' as 'Free' | 'Paid',
  roles: [{ field: '', slots: 1 }],
})

const openNewProject = () => {
  form.title = ''
  form.description = ''
  form.type = 'Free'
  form.roles = [{ field: '', slots: 1 }]
  formError.value = ''
  showNewProject.value = true
}

const addRole = () => form.roles.push({ field: '', slots: 1 })

const submitProject = () => {
  formError.value = ''
  if (!form.title.trim()) { formError.value = 'Project name is required.'; return }
  if (!form.description.trim()) { formError.value = 'Description is required.'; return }
  const validRoles = form.roles.filter(r => r.field.trim() && r.slots > 0)
  if (!validRoles.length) { formError.value = 'Add at least one field and number of members needed.'; return }


  createProject({
    title: form.title.trim(),
    description: form.description.trim(),
    type: form.type,
    roles: validRoles.map(r => ({ field: r.field.trim(), slots: r.slots })),
  })
  showNewProject.value = false
}

// --- Apply modal ---
const applyTarget = ref<any>(null)
const applyField = ref('')
const applyMessage = ref('')

const openRoles = (project: any) => project.roles.filter((r: any) => r.filled < r.slots)

const openApply = (project: any) => {
  applyTarget.value = project
  applyField.value = ''
  applyMessage.value = ''
}

const submitApplication = () => {
  if (!applyTarget.value || !applyField.value) return
  applyToProject(applyTarget.value.id, applyField.value, applyMessage.value.trim())
  applyTarget.value = null
}

const hasApplied = (projectId: number) =>
  applications.value.some(
    a => a.projectId === projectId && a.applicantId === currentUser.value.id && a.status === 'pending'
  )

// --- Owner review ---
const projectTitle = (id: number) => projects.value.find(p => p.id === id)?.title ?? 'Unknown project' 

const myPendingApplications = computed(() => {
  const myProjectIds = projects.value.filter(p => p.ownerId === currentUser.value.id).map(p => p.id)
  return applications.value.filter(a => a.status === 'pending' && myProjectIds.includes(a.projectId))
})
</script>