export interface Author {
  _id: string;
  displayName: string;
}

export interface Tag {
  _id: string;
  name: string;
  slug: string;
}

export interface Article {
  _id: string;
  title: string;
  slug: string;
  summary: string;
  body?: string;
  author: Author;
  tags: Tag[];
  readingTime: number;
  status: 'draft' | 'published' | 'archived';
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  totalArticles: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface ArticleListResponse {
  success: boolean;
  count: number;
  data: Article[];
  pagination: Pagination;
}

export interface ArticleResponse {
  success: boolean;
  message: string;
  data: Article;
}

export interface CreateArticleRequest {
  title: string;
  summary: string;
  body: string;
  tags: string[];
}

export interface UpdateArticleRequest {
  title?: string;
  summary?: string;
  body?: string;
  tags?: string[];
}