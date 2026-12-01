import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  CommentListResponse,
  CommentResponse,
  CreateCommentRequest,
  UpdateCommentRequest,
  DeleteCommentResponse,
} from '../models/comment.model';

@Injectable({
  providedIn: 'root',
})
export class CommentService {
  private http = inject(HttpClient);

  private apiUrl = environment.apiUrl;

  getComments(articleId: string): Observable<CommentListResponse> {
    return this.http.get<CommentListResponse>(`${this.apiUrl}/articles/${articleId}/comments`);
  }

  createComment(articleId: string, data: CreateCommentRequest): Observable<CommentResponse> {
    return this.http.post<CommentResponse>(`${this.apiUrl}/articles/${articleId}/comments`, data);
  }

  updateComment(commentId: string, data: UpdateCommentRequest): Observable<CommentResponse> {
    return this.http.patch<CommentResponse>(`${this.apiUrl}/comments/${commentId}`, data);
  }

  deleteComment(commentId: string): Observable<DeleteCommentResponse> {
    return this.http.delete<DeleteCommentResponse>(`${this.apiUrl}/comments/${commentId}`);
  }
}
