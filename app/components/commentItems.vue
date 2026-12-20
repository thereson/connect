<template>
  <div class="flex space-x-2">
    <img
      :src="comment.profile_profileImageUrl || 'https://i.pravatar.cc/150?u=' + comment.profile_user_id"
      :class="depth > 0 ? 'w-6 h-6' : 'w-7 h-7'"
      class="rounded-full shrink-0 object-cover"
    />
    <div class="flex-1 min-w-0">
      <div class="bg-gray-50 rounded-lg px-3 py-2">
        <p class="text-xs font-semibold">{{ comment.profile_firstName || 'User' }}</p>
        <p class="text-sm text-gray-800 leading-relaxed whitespace-pre-line">
          {{ comment.post_content }}
        </p>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-3 mt-1 pl-2 text-xs text-gray-500">
        <button
          @click=""
          class="flex items-center gap-1 hover:text-indigo-600 transition"
          :class="comment.post_isLiked ? 'text-indigo-600' : ''"
        >❤️ {{ comment.post_likeCount || 0 }}</button>
        <button @click="showReply = !showReply" class="hover:text-indigo-600 transition">Reply</button>
        <span class="text-gray-400">{{ formatDate(comment.post_createdAt) }}</span>
      </div>
 
      <!-- Inline reply composer -->
      <div v-if="showReply" class="flex space-x-2 mt-2">
        <img :src="currentUser?.avatar || 'https://i.pravatar.cc/150?u=default'" class="w-6 h-6 rounded-full shrink-0 object-cover" />
        <div class="flex-1 flex items-end space-x-2">
          <textarea
            v-model="replyText"
            rows="1"
            :placeholder="`Reply to ${comment.profile_firstName || 'User'}…`"
            class="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 resize-none focus:border-indigo-300 focus:outline-none"
            @keydown.enter.exact.prevent=""
          ></textarea>
          <button
            @click="    "
            :disabled="!replyText.trim()"
            class="px-3 py-1 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >Send</button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import type { Comment } from '#imports'
import { ref, computed } from 'vue'

defineOptions({ name: 'CommentItem' })

const props = defineProps<{
  comment: Comment 
  postId: number
  depth?: number
}>()

const emit = defineEmits<{
  (e: 'reply-added', payload: { parentId: number; comment: Comment }): void
}>()

// NOTE: composable/method names here differ from posts.vue
// (usePlatform/addComment/likeComment vs usePlat/AddComment/Likepost).
// I'm keeping them as-is — see "one thing I couldn't fix" below.
const { currentUser, AddComment, LikeComment, FetchComments } = usePlat()

const depth = computed(() => props.depth ?? 0)
const showReply = ref(false)
const replyText = ref('')





const formatDate = (dateString: string) => {
  if (!dateString) return 'Just now'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  }).format(new Date(dateString))
}
</script>