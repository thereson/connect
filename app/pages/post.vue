<!-- app/pages/posts.vue -->
<template>
  <div class="max-w-2xl mx-auto space-y-4">
    <!-- Header -->
    <div class="mb-2">
      <h1 class="text-xl font-bold tracking-tight">Posts</h1>
      <p class="text-gray-500 text-sm mt-1">What everyone on your path is sharing.</p>
    </div>

    <!-- Composer (unchanged) -->
    <div class="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm">
      <!-- ... your existing composer markup ... -->
    </div>

    <!-- Feed -->
    <div v-for="post in feed" :key="post.post_id" class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
      <div class="flex items-center space-x-3 mb-3">
        <img
          :src="post.profile_profileImageUrl || 'https://i.pravatar.cc/150?u=' + post.profile_user_id"
          class="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p class="font-semibold text-sm">
            {{ post.profile_firstName || 'Anonymous' }} {{ post.profile_lastName || '' }}
          </p>
          <p class="text-xs text-gray-500">
            {{ post.profile_role || 'Member' }} • {{ formatDate(post.post_createdAt) }}
          </p>
        </div>
      </div>
      <p class="text-gray-800 text-sm leading-relaxed">{{ post.post_content }}</p>

      <img
        v-if="post.post_imageUrl"
        :src="post.post_imageUrl"
        class="mt-3 w-full rounded-xl border border-gray-200 object-cover max-h-96"
        alt="Post attachment"
      />

      <!-- ACTION BAR -->
      <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
        <button
          class="flex items-center gap-1.5 transition"
          :class="isLiked(post.post_id) ? 'text-indigo-600' : 'hover:text-indigo-600'"
          @click="handleLike(post)"
        >{{ isLiked(post.post_id) ? '❤️' : '🤍' }} {{ post.post_likeCount }}</button>
        <button
          class="flex items-center gap-1.5 hover:text-indigo-600 transition"
          @click="toggleComments(post.post_id)"
        >💬 {{ post.commentCount }}</button>
        <button class="flex items-center gap-1.5 hover:text-indigo-600 transition">🔁 Share</button>
      </div>

      <!-- COMMENT SECTION -->
      <div v-if="openComments[post.post_id]" class="mt-3 pt-3 border-t border-gray-100 space-y-3">
        <!-- Top-level Composer -->
        <div class="flex space-x-2">
          <img :src="currentUser?.avatar || 'https://i.pravatar.cc/150?u=default'" class="w-8 h-8 rounded-full object-cover" />
          <div class="flex-1 flex items-end space-x-2">
            <textarea
              v-model="commentDrafts[post.post_id]"
              rows="1"
              placeholder="Write a comment..."
              class="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 resize-none focus:border-indigo-300 focus:outline-none"
              @keydown.enter.exact.prevent="submitComment(post)"
            ></textarea>
            <button
              @click="submitComment(post)"
              :disabled="!commentDrafts[post.post_id]?.trim()"
              class="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
            >Send</button>
          </div>
        </div>

        <!-- Loading -->
        <p v-if="loadingComments[post.post_id]" class="text-xs text-gray-400 pl-10">Loading comments…</p>

        <!-- Direct children — each CommentItem manages its own nested replies -->
        <div v-else-if="comments[post.post_id]?.length" class="space-y-3 pl-4 mt-4">
          <CommentItem
            v-for="c in comments[post.post_id]"
            :key="c.post_id"
            :comment="c"
            :post-id="post.post_id"
            @reply-added="() => handleReplyAdded(post)"
          />
        </div>

        <p v-else class="text-xs text-gray-400 pl-10">No comments yet — be the first.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Comment } from '#imports'

const {
  currentUser,
  Add,
  Fetchpost,
  Likepost,
  FetchComments,
  AddComment,
} = usePlat()

const newPost = ref('')
const imageUrl = ref('')
const feed = ref<posst[]>([])
const showImageInput = ref(false)
const isPosting = ref(false)

// --- like state ---
const likedPosts = ref<Set<number>>(new Set())
const isLiked = (postId: number) => likedPosts.value.has(postId)

// --- comment state ---
// Flat array per post. Each item optionally has a `replies` array
// that its own CommentItem populates lazily.
const comments = ref<Record<number, any[]>>({})
const commentDrafts = ref<Record<number, string>>({})
const openComments = ref<Record<number, boolean>>({})
const loadingComments = ref<Record<number, boolean>>({})

// ==========================================
// HELPERS
// ==========================================
const bumpCommentCount = (post: posst, delta = 1) => {
  const current = Number(post.commentCount) || 0
  post.commentCount = String(Math.max(0, current + delta))
}

const formatDate = (dateString: string) => {
  if (!dateString) return 'Just now'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit',
  }).format(new Date(dateString))
}

// ==========================================
// FEED
// ==========================================
const loadFeed = async () => {
  try {
    const raw: any[] = await Fetchpost()
    // Only top-level posts belong in the feed. Everything with a
    // parentPostId is a comment/reply.
    feed.value = raw.filter(p => p.post_parentPostId === null)
  } catch (error) {
    console.error('Failed to load posts:', error)
  }
}

onMounted(() => loadFeed())

// ==========================================
// POST ACTIONS
// ==========================================
const handlePost = async () => {
  if (!newPost.value.trim() || !currentUser.value) return
  isPosting.value = true
  try {
    await Add(currentUser.value.id, newPost.value, imageUrl.value || undefined)
    newPost.value = ''
    imageUrl.value = ''
    showImageInput.value = false
    await loadFeed()
  } catch (error) {
    console.error('Failed to create post:', error)
  } finally {
    isPosting.value = false
  }
}

const handleLike = async (post: posst) => {
  if (!currentUser.value) return
  const wasLiked = isLiked(post.post_id)
  const prevCount = Number(post.post_likeCount) || 0

  // Optimistic
  if (wasLiked) {
    likedPosts.value.delete(post.post_id)
    post.post_likeCount = String(Math.max(0, prevCount - 1))
  } else {
    likedPosts.value.add(post.post_id)
    post.post_likeCount = String(prevCount + 1)
  }

  try {
    await Likepost(currentUser.value.id, post.post_id)
  } catch (error) {
    // Rollback
    post.post_likeCount = String(prevCount)
    if (wasLiked) likedPosts.value.add(post.post_id)
    else likedPosts.value.delete(post.post_id)
    console.error('Failed to toggle like:', error)
  }
}

// ==========================================
// COMMENTS
// ==========================================
const toggleComments = async (postId: number) => {
  openComments.value[postId] = !openComments.value[postId]
  if (!openComments.value[postId]) return

  // Always refetch on open so new replies show up
  loadingComments.value[postId] = true
  try {
    // FetchComments(postId) returns *direct children* of that post.
    // No tree to build — each CommentItem will lazily fetch its own
    // children when the user expands it.
    const children = await FetchComments(postId)
    comments.value[postId] = children
  } catch (error) {
    console.error('Failed to load comments:', error)
  } finally {
    loadingComments.value[postId] = false
  }
}

const submitComment = async (post: posst) => {
  const content = commentDrafts.value[post.post_id]?.trim()
  if (!content || !currentUser.value) return

  try {
    const created = await AddComment(post.post_id, content, null)
    if (!comments.value[post.post_id]) comments.value[post.post_id] = []
    comments.value[post.post_id].push(created)
    commentDrafts.value[post.post_id] = ''
    bumpCommentCount(post, 1)
  } catch (error) {
    console.error('Failed to add comment:', error)
  }
}

// A reply added anywhere (direct or nested) bubbles up to here.
// The reply is already inserted into its parent's `replies` array
// by the CommentItem that handled it — we only need to bump the
// top-level post's comment count.
const handleReplyAdded = (post: posst) => {
  bumpCommentCount(post, 1)
}
</script>