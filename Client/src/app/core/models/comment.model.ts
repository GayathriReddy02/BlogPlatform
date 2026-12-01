export interface Comment {
  _id: string;
  content: string;
  user: {
    _id: string;
    displayName: string;
  } | null;
  article?: string;
  isHidden?: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface CommentListResponse {
  success: boolean;
  count?: number;
  data: Comment[];
}

export interface CommentResponse {
  success: boolean;
  message: string;
  data: Comment;
}

export interface CreateCommentRequest {
  content: string;
}

export interface UpdateCommentRequest {
  content: string;
}

export interface DeleteCommentResponse {
  success: boolean;
  message: string;
}
