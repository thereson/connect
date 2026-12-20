export interface Comment {
  comment_id: number
  comment_content: string
  comment_createdAt: string
  comment_likeCount: number
  comment_isLiked?: boolean
  comment_parentId: number | null
  profile_firstName: string
  profile_profileImageUrl: string
  replies?: Comment[]
}