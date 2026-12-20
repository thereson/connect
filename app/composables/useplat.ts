import { useApi } from "#imports"
import type { Comment } from "#imports"
import type { Ref } from "vue" // Import Ref for type safety

export interface User {
  id: number
  name: string
  role: string
  avatar: string
}

export interface ProjectRole {
  field: string
  slots: number
  filled: number
}

export interface Project {
  id: number
  title: string
  description: string
  owner: string
  ownerId: number
  type: 'Free' | 'Paid'
  roles: ProjectRole[]
  status: 'recruiting' | 'full' | 'building' | 'shipped'
}

export interface Application {
  id: number
  projectId: number
  applicantId: number
  applicantName: string
  applicantRole: string
  applicantAvatar: string
  field: string
  message: string
  status: 'pending' | 'accepted' | 'rejected'
  createdAt: string
}

export interface Post {
  id: number
  author: User
  content: string
  timestamp: string
  likes: number
  comments: number
  image?: string
}

export interface posst {
  post_id: number
  post_imageUrl: any
  post_content: any
  post_authorId: any
  post_createdAt: any
  post_updatedAt: any
  profile_id: any
  profile_gender: any
  profile_firstName: any
  profile_lastName: any
  profile_bio: any
  profile_role: any
  profile_profileImageUrl: any
  profile_user_id: any
  profile_createdAt: any
  post_likeCount: any
  commentCount: any
}

export interface PostResponse {
  post_id: number;
  post_imageUrl: string | null;
  post_content: string;
  post_authorId: number;
  post_parentCommentId: number | null;
  post_createdAt: string; // Or Date if you parse it
  post_updatedAt: string;
  profile_id: number;
  profile_gender: string | null;
  profile_firstName: string | null;
  profile_lastName: string | null;
  profile_bio: string | null;
  profile_role: string | null;
  profile_profileImageUrl: string | null;
  profile_user_id: number;
  profile_createdAt: string;
  post_likeCount: string; // API is returning this as a string
  commentCount: string;   // API is returning this as a string
}

export interface StoreItem {
  id: number
  title: string
  price: string
  type: string
  seller: string
}

export interface usePlatformReturnTypes {
  currentUser: Ref<User> // Fixed: useState returns a Ref, not a function
  Fetchpost: () => Promise<posst[]>
  FetchComments: (postId: number) => Promise<any> // Fixed: returns a Promise
  Add: (authorId: number, content: string) => Promise<any>
  AddComment: (postId: number, content: string, parentId: number | null) => Promise<Comment>
  Likepost: (userId: number, postid: number) => Promise<any> // Fixed: returns a Promise
  LikeComment: (userId: number, commentId: number) => Promise<any> // Fixed: returns a Promise
}

export const usePlat = (): usePlatformReturnTypes => {
  // Current user
  // Fixed: Changed variable name from 'currentuser' to 'currentUser' to match the interface
  const currentUser = useState<User>('currentUser', () => ({
    id: 4,
    name: 'Alex Rivera',
    role: 'Fullstack Developer',
    avatar: 'https://i.pravatar.cc/150?u=alex',
  }))

  const Fetchpost = async (): Promise<posst[]> => {
    const res = await useApi().get("/posts")
    console.log(res)
    return res
  }

  const FetchComments = async (postId: number) => {
    // flat list; each row has comment_parentId (null for top-level)
    return await $fetch(`/api/posts/${postId}/comments`)
  }

  const AddComment = async (postId: number, content: string, parentId: number | null = null): Promise<Comment> => {
    return await $fetch(`/api/posts/${postId}/comments`, {
      method: 'POST',
      body: { content, parentId, userId: currentUser.value.id },
    })
  }

  const LikeComment = async (userId: number, commentId: number) => {
    return await $fetch(`/api/comments/${commentId}/like`, {
      method: 'POST',
      body: { userId },
    })
  }

  // like post
  const Likepost = async (userId: number, postid: number) => {
    const res = await useApi().post(`/posts/${postid}/like`, { userId })
    return res
  }

  const Add = async (authorId: number, content: string): Promise<any> => {
    const res = await useApi().post('/posts', {
      authorId,
      // title,
      content,
    })
    return res
  }

  return {
    currentUser, // Return the correctly named variable
    FetchComments,
    Fetchpost,
    AddComment,
    LikeComment,
    Add,
    Likepost
  }
}