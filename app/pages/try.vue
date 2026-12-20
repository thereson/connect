<template>
  <div class="min-h-screen bg-gray-50 py-8 px-4">
    <div class="max-w-2xl mx-auto">
      
      <!-- Dummy Post -->
      <div class="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm">
        <div class="flex items-center space-x-3 mb-3">
          <img src="https://i.pravatar.cc/150?u=taylor" class="w-10 h-10 rounded-full object-cover" />
          <div>
            <p class="font-semibold text-sm">Taylor Smith</p>
            <p class="text-xs text-gray-500">Product Marketer • 2 hours ago</p>
          </div>
        </div>
        <p class="text-gray-800 text-sm leading-relaxed">
          Shipped the new landing page for the farmers market project. Feedback welcome — especially on the hero section!
        </p>
        
        <!-- Action Bar -->
        <div class="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-sm text-gray-500">
          <button class="flex items-center gap-1.5 hover:text-indigo-600 transition">❤️ 24</button>
          
          <!-- Toggle Button -->
          <button 
            @click="showComments = !showComments"
            class="flex items-center gap-1.5 transition px-3 py-1.5 rounded-md border border-gray-200"
            :class="showComments ? 'text-indigo-600 bg-indigo-50 border-indigo-200 font-bold' : 'hover:bg-gray-50'"
          >
            💬 {{ showComments ? 'Hide Comments' : `${comments.length} Comments` }}
          </button>
          
          <button class="flex items-center gap-1.5 hover:text-indigo-600 transition">🔁 Share</button>
        </div>

        <!-- COMMENT SECTION TOGGLED BY BUTTON -->
        <div v-if="showComments" class="mt-4 pt-4 border-t border-gray-100">
          <p class="text-xs text-blue-500 font-bold mb-4">▼ COMMENTS SECTION OPEN ▼</p>
          
          <!-- Top Level Composer -->
          <div class="flex space-x-2 mb-6">
            <img :src="currentUser.avatar" class="w-8 h-8 rounded-full object-cover" />
            <div class="flex-1 flex items-end space-x-2">
              <textarea
                v-model="newCommentText"
                rows="1"
                placeholder="Write a comment..."
                class="flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 resize-none focus:border-indigo-300 focus:outline-none"
                @keydown.enter.exact.prevent="addTopLevelComment"
              ></textarea>
              <button
                @click="addTopLevelComment"
                :disabled="!newCommentText.trim()"
                class="px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition"
              >
                Send
              </button>
            </div>
          </div>

          <!-- Comment List -->
          <div class="space-y-4"> 
            <CommentItem
              v-for="comment in comments"
              :key="comment.comment_id"
              :comment="comment"
              :depth="0"
            />
          </div>
          <!-- <div class="space-y-4"> 
            <CommentItem
              :comment=comments
              :postId=1
              :depth="0"
            />
          </div> -->
        </div>

      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, defineComponent, h } from 'vue'

// 1. Toggle State
const showComments = ref(false)
const newCommentText = ref('')
const currentUser = { avatar: 'https://i.pravatar.cc/150?u=current' }

// 2. FAKE COMMENT DATA
const comments = ref([
  {
    comment_id: 1,
    profile_firstName: 'Alex Rivera',
    profile_profileImageUrl: 'https://i.pravatar.cc/150?u=alex',
    comment_content: 'This is a top-level comment. The indentation should look clean here.',
    comment_createdAt: new Date().toISOString(),
    comment_likeCount: 3,
    comment_isLiked: false,
    // replies: [
    //   {
    //     comment_id: 2,
    //     profile_firstName: 'Jamie Chen',
    //     profile_profileImageUrl: 'https://i.pravatar.cc/150?u=jamie',
    //     comment_content: 'This is a nested reply to Alex. Notice the smaller avatar and left border.',
    //     comment_createdAt: new Date().toISOString(),
    //     comment_likeCount: 1,
    //     comment_isLiked: true,
    //     // replies: [
    //     //   {
    //     //      comment_id: 3,
    //     //      profile_firstName: 'Sam Wilson',
    //     //      profile_profileImageUrl: 'https://i.pravatar.cc/150?u=sam',
    //     //      comment_content: 'A deeper nested reply! The depth is increasing, but the UI still holds up.',
    //     //      comment_createdAt: new Date().toISOString(),
    //     //      comment_likeCount: 0,
    //     //      comment_isLiked: false,
    //     //      replies: []
    //     //   }
    //     // ]
    //   }
    // ]
  },
  {
    comment_id: 4,
    profile_firstName: 'Taylor Smith',
    profile_profileImageUrl: 'https://i.pravatar.cc/150?u=taylor',
    comment_content: 'Another top-level comment to show how multiple root nodes look.',
    comment_createdAt: new Date().toISOString(),
    comment_likeCount: 5,
    comment_isLiked: false,
    replies: []
  }
])

// 3. Add new top-level comment
const addTopLevelComment = () => {
  if (!newCommentText.value.trim()) return
  
  comments.value.unshift({
    comment_id: Date.now(),
    profile_firstName: 'You',
    profile_profileImageUrl: currentUser.avatar,
    comment_content: newCommentText.value,
    comment_createdAt: new Date().toISOString(),
    comment_likeCount: 0,
    comment_isLiked: false,
    replies: []
  })
  
  newCommentText.value = ''
}

// 4. Define the recursive component using a render function (h)
// This avoids the Vite template compiler limitation entirely
const CommentItem = defineComponent({
  name: 'CommentItem',
  props: {
    comment: { type: Object as () => any, required: true },
    depth: { type: Number, default: 0 }
  },
  setup(props) {
    const showReply = ref(false)
    const replyText = ref('')

    const toggleReply = () => { showReply.value = !showReply.value }
    
    const submitReply = () => {
      if (!replyText.value.trim()) return
      if (!props.comment.replies) props.comment.replies = []
      props.comment.replies.push({
        comment_id: Date.now(),
        profile_firstName: 'You',
        profile_profileImageUrl: 'https://i.pravatar.cc/150?u=current',
        comment_content: replyText.value,
        comment_createdAt: new Date().toISOString(),
        comment_likeCount: 0,
        comment_isLiked: false,
        replies: []
      })
      replyText.value = ''
      showReply.value = false
    }

    const handleLike = () => {
      const wasLiked = props.comment.comment_isLiked
      props.comment.comment_isLiked = !wasLiked
      props.comment.comment_likeCount = Number(props.comment.comment_likeCount) + (wasLiked ? -1 : 1)
    }

    return () => {
      const avatarClass = `rounded-full shrink-0 object-cover mt-1 border border-gray-200 ${props.depth > 0 ? 'w-6 h-6' : 'w-8 h-8'}`
      
      return h('div', { class: 'flex space-x-2' }, [
        h('img', {
          src: props.comment.profile_profileImageUrl || 'https://i.pravatar.cc/150?u=' + props.comment.comment_id,
          class: avatarClass
        }),
        h('div', { class: 'flex-1 min-w-0' }, [
          h('div', { class: 'bg-gray-50 rounded-lg px-3 py-2 border border-gray-100 shadow-sm' }, [
            h('p', { class: 'text-xs font-bold text-gray-900' }, props.comment.profile_firstName || 'Anonymous'),
            h('p', { class: 'text-sm text-gray-800 mt-0.5 whitespace-pre-line' }, props.comment.comment_content)
          ]),
          h('div', { class: 'flex items-center gap-3 mt-1 pl-1 text-xs text-gray-500' }, [
            h('button', { 
              class: `hover:text-indigo-600 transition ${props.comment.comment_isLiked ? 'text-indigo-600 font-bold' : ''}`,
              onClick: handleLike
            }, `❤️ ${props.comment.comment_likeCount || 0}`),
            h('button', { class: 'hover:text-indigo-600 transition font-medium', onClick: toggleReply }, 'Reply')
          ]),
          showReply.value ? h('div', { class: 'flex space-x-2 mt-2' }, [
            h('img', { src: 'https://i.pravatar.cc/150?u=current', class: 'w-6 h-6 rounded-full mt-1 object-cover' }),
            h('div', { class: 'flex-1 flex items-end space-x-2' }, [
              h('textarea', {
                class: 'flex-1 text-sm border border-gray-200 rounded-lg px-3 py-1.5 resize-none focus:border-indigo-300 focus:outline-none',
                rows: 1,
                value: replyText.value,
                onInput: (e: any) => replyText.value = e.target.value,
                onKeydown: (e: any) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    submitReply()
                  }
                }
              }),
              h('button', { 
                class: 'px-3 py-1.5 bg-indigo-600 text-white text-xs font-medium rounded-lg hover:bg-indigo-700 disabled:opacity-50 transition',
                onClick: submitReply,
                disabled: !replyText.value.trim()
              }, 'Send')
            ])
          ]) : null,
          props.comment.replies && props.comment.replies.length > 0 ? h('div', { 
            class: props.depth < 3 ? 'mt-3 pl-3 border-l-2 border-gray-200' : 'mt-3' 
          }, props.comment.replies.map((reply: any) => h(CommentItem, {
            comment: reply,
            depth: props.depth + 1,
            key: reply.comment_id
          }))) : null
        ])
      ])
    }
  }
})
</script>