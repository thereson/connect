<!-- app/pages/posts.vue -->
<template>
  <div class="max-w-2xl mx-auto space-y-4">
    <!-- Header -->
    <div class="mb-2">
      <h1 class="text-xl font-bold tracking-tight">Posts</h1>
      <p class="text-gray-500 text-sm mt-1">What everyone on your path is sharing.</p>
    </div>

    <!-- Composer -->
    <div class="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
      <div class="flex space-x-3">
        <img :src="'https://i.pravatar.cc/150?u=alex'" class="w-10 h-10 rounded-full" />
        <div class="flex-1">
          <textarea
            v-model="newPost"
            rows="2"
            placeholder="Share an update, ask a question, or post what's on your mind..."
            class="w-full text-sm border-none focus:ring-0 resize-none placeholder-gray-400"
          ></textarea>

          <!-- Image URL input -->
          <input
            v-if="showImageInput"
            v-model="imageUrl"
            type="url"
            placeholder="Paste an image URL (https://...)"
            class="w-full mt-2 px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 rounded-lg focus:bg-white focus:border-indigo-300 focus:outline-none transition"
          />

          <!-- Image preview -->
          <div v-if="imageUrl" class="mt-2 relative">
            <img :src="imageUrl" class="w-full max-h-48 object-cover rounded-lg border border-gray-200" />
            <button
              @click="imageUrl = ''"
              class="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 text-white text-xs hover:bg-black/80 transition"
            >✕</button>
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-gray-100 mt-2">
            <div class="flex space-x-1 text-gray-500">
              <button
                @click="showImageInput = !showImageInput"
                class="px-2 py-1 text-xs font-medium rounded hover:bg-gray-100 transition"
                :class="showImageInput ? 'text-indigo-600 bg-indigo-50' : ''"
              >📷 Photo</button>
              <button class="px-2 py-1 text-xs font-medium rounded hover:bg-gray-100 transition">🔗 Link</button>
              <button class="px-2 py-1 text-xs font-medium rounded hover:bg-gray-100 transition">📁 Project</button>
            </div>
            <button
              @click="handlePost"
              :disabled="!newPost.trim()"
              class="px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Feed -->
    <div v-for="post in feedPosts" :key="post.id" class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
      <div class="flex items-center space-x-3 mb-3">
        <img :src="post.author.avatar" class="w-10 h-10 rounded-full" />
        <div>
          <p class="font-semibold text-sm">{{ post.author.name }}</p>
          <p class="text-xs text-gray-500">{{ post.author.role }} • {{ post.timestamp }}</p>
        </div>
      </div>
      <p class="text-gray-800 text-sm leading-relaxed">{{ post.content }}</p>
      <img
        v-if="post.image"
        :src="post.image"
        class="mt-3 w-full rounded-xl border border-gray-200 object-cover max-h-96"
        alt="Post attachment"
      />
      <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
        <button class="flex items-center gap-1.5 hover:text-indigo-600 transition">❤️ {{ post.likes }}</button>
        <button class="flex items-center gap-1.5 hover:text-indigo-600 transition">💬 {{ post.comments }}</button>
        <button class="flex items-center gap-1.5 hover:text-indigo-600 transition">🔁 Share</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { currentUser, feedPosts, addPost, add,fetchpost } = usePlatform()
const newPost = ref('')
const imageUrl = ref('')
const showImageInput = ref(false)
const feedPost =fetchpost()

const handlePost = () => {
  if (!newPost.value.trim()) return
  addPost(newPost.value, imageUrl.value || undefined)
  add(3,newPost.value)
  newPost.value = ''
  imageUrl.value = ''
  showImageInput.value = false
}
</script>