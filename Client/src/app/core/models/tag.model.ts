export interface Tag {
  _id: string;
  name: string;
  slug: string;
}

export interface TagListResponse {
  success: boolean;
  message: string;
  data: Tag[];
}

export interface TagResponse {
  success: boolean;
  message: string;
  data: Tag;
}

export interface CreateTagRequest {
  name: string;
}

export interface UpdateTagRequest {
  name: string;
}
