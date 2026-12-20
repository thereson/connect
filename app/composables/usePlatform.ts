import { useApi } from "#imports"
import type { Comment } from "#imports"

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

export interface StoreItem {
  id: number
  title: string
  price: string
  type: string
  seller: string
}

export const usePlatform = () => {
  // Current user
  const currentUser = useState<User>('currentUser', () => ({
    id: 4,
    name: 'Alex Rivera',
    role: 'Fullstack Developer',
    avatar: 'https://i.pravatar.cc/150?u=alex',
  }))
 
  // Projects
  const projects = useState<Project[]>('projects', () => [
    {
      id: 1,
      title: 'AI-Powered Recipe App',
      description: 'Building a mobile app that generates recipes based on ingredients you have at home.',
      owner: 'Alex Rivera',
      ownerId: 1,
      type: 'Paid',
      roles: [
        { field: 'Frontend', slots: 1, filled: 1 },
        { field: 'Backend', slots: 1, filled: 0 },
        { field: 'Designer', slots: 1, filled: 0 },
      ],
      status: 'recruiting',
    },
    {
      id: 2,
      title: 'Open Source Portfolio Template',
      description: 'Creating a high-quality, accessible portfolio template for developers.',
      owner: 'Jamie Chen',
      ownerId: 2,
      type: 'Free',
      roles: [
        { field: 'Designer', slots: 1, filled: 0 },
        { field: 'Vue Developer', slots: 1, filled: 0 },
      ],
      status: 'recruiting',
    },
  ])

  // Applications
  const applications = useState<Application[]>('applications', () => [])

  // Derived slot totals
  const totalSlots = (p: Project) => p.roles.reduce((sum, r) => sum + r.slots, 0)
  const filledSlots = (p: Project) => p.roles.reduce((sum, r) => sum + r.filled, 0)

  // Create a project
  const createProject = (input: {
    title: string
    description: string
    type: 'Free' | 'Paid'
    roles: { field: string; slots: number }[]
  }) => {
    const project: Project = {
      id: Date.now(),
      title: input.title,
      description: input.description,
      owner: currentUser.value.name,
      ownerId: currentUser.value.id,
      type: input.type,
      roles: input.roles.map(r => ({ ...r, filled: 0 })),
      status: 'recruiting',
    }
    projects.value.unshift(project)
    return project
  }

  // Apply to a project
  const applyToProject = (projectId: number, field: string, message: string) => {
    const project = projects.value.find(p => p.id === projectId)
    if (!project) return

    // Prevent duplicate pending applications
    const already = applications.value.find(
      a => a.projectId === projectId && a.applicantId === currentUser.value.id && a.status === 'pending'
    )
    if (already) return

    applications.value.unshift({
      id: Date.now(),
      projectId,
      applicantId: currentUser.value.id,
      applicantName: currentUser.value.name,
      applicantRole: currentUser.value.role,
      applicantAvatar: currentUser.value.avatar,
      field,
      message,
      status: 'pending',
      createdAt: 'Just now',
    })
  }

  // Owner accepts or rejects
  const decideApplication = (applicationId: number, decision: 'accepted' | 'rejected') => {
    const app = applications.value.find(a => a.id === applicationId)
    if (!app || app.status !== 'pending') return
    app.status = decision

    if (decision === 'accepted') {
      const project = projects.value.find(p => p.id === app.projectId)
      if (!project) return
      const role = project.roles.find(r => r.field === app.field)
      if (role && role.filled < role.slots) {
        role.filled++
      }
      // Update project status
      if (filledSlots(project) >= totalSlots(project)) {
        project.status = 'full'
      }
    }
  }

  // Feed
  const feedPosts = useState<Post[]>('feedPosts', () => [
    {
      id: 1,
      author: { id: 2, name: 'Jamie Chen', role: 'UI/UX Designer', avatar: 'https://i.pravatar.cc/150?u=jamie' },
      content: 'Just finished the wireframes for the Open Source Portfolio Template. Looking for a Vue dev to bring it to life. Check the Marketplace! 🎨',
      timestamp: '2 hours ago',
      likes: 12,
      comments: 3,
      image: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800&q=80',
    },    
    {
      id: 2,
      author: { id: 3, name: 'Sam Wilson', role: 'Backend Engineer', avatar: 'https://i.pravatar.cc/150?u=sam' },
      content: 'What is everyone using for state management in Nuxt 4? Pinia still the go-to or is useState enough for small projects?',
      timestamp: '5 hours ago',
      likes: 8,
      comments: 15,
    },
    {
      id: 3,
      author: { id: 4, name: 'Taylor Smith', role: 'Product Marketer', avatar: 'https://i.pravatar.cc/150?u=taylor' },
      content: 'Shipped the new landing page for the farmers market project. Feedback welcome — especially on the hero section.',
      timestamp: 'Yesterday',
      likes: 24,
      comments: 6,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
    },
  ])

  // Store
  const storeItems = useState<StoreItem[]>('storeItems', () => [
    { id: 1, title: 'SaaS Landing Page Template', price: '$49', type: 'Design + Code', seller: 'Jamie Chen' },
    { id: 2, title: 'Vue 3 Dashboard UI Kit', price: '$29', type: 'Design Only', seller: 'Alex Rivera' },
    { id: 3, title: 'Nuxt Auth Boilerplate', price: '$19', type: 'Code Only', seller: 'Sam Wilson' },
  ])

  // Add post
  const addPost = (content: string, image?: string) => {
    feedPosts.value.unshift({
      id: Date.now(),
      author: currentUser.value,
      content,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      image,
    })
  }

  // API Requests
  const fetchpost = async (): Promise<posst[]> => {
    const res = await useApi().get("/posts")
    await console.log(res)
    return res
  }

  const fetchComments = async (postId: number) => {
    // flat list; each row has comment_parentId (null for top-level)
    return await $fetch(`/api/posts/${postId}/comments`)
  }

  const addComment = async (postId: number, content: string, parentId: number | null = null): Promise<Comment> => {
    return await $fetch(`/api/posts/${postId}/comments`, {
      method: 'POST',
      body: { content, parentId, userId: currentUser.value.id },
    })
  }

  const likeComment = async (userId: number, commentId: number) => { 
    return await $fetch(`/api/comments/${commentId}/like`, {
      method: 'POST',
      body: { userId },
    })
  }

  const likepost = async (userId: number, postid: number) => {
    const res = await useApi().post(`/posts/${postid}/like`, { userId })
    return res
  }
  
  const add = async (
    authorId: number,
    content: string
  ): Promise<any> => {
    const res = await useApi().post('/posts', {
      authorId,
      content,
    })
    return res
  }

  // ✅ Single, final return statement containing everything
  return {
    currentUser,
    projects,
    feedPosts,
    storeItems,
    applications,
    fetchpost,
    fetchComments,
    addComment,
    likeComment,
    add,
    likepost,
    totalSlots,
    filledSlots,
    createProject,
    applyToProject,
    decideApplication,
    addPost,
  }
}