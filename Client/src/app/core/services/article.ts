import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  Article,
  ArticleListResponse,
  ArticleResponse,
  CreateArticleRequest,
  UpdateArticleRequest,
} from '../models/article.model';

@Injectable({
  providedIn: 'root',
})
export class ArticleService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/articles`;

  getAllArticles(
    page = 1,
    limit = 10,
    search = '',
    tag = '',
    sort = 'newest',
  ): Observable<ArticleListResponse> {
    let params = new HttpParams().set('page', page).set('limit', limit).set('sort', sort);

    if (search.trim()) {
      params = params.set('search', search.trim());
    }

    if (tag) {
      params = params.set('tag', tag);
    }

    return this.http.get<ArticleListResponse>(this.apiUrl, { params });
  }

  getArticleBySlug(slug: string): Observable<ArticleResponse> {
    return this.http.get<ArticleResponse>(`${this.apiUrl}/slug/${encodeURIComponent(slug)}`);
  }

  createArticle(data: CreateArticleRequest): Observable<ArticleResponse> {
    return this.http.post<ArticleResponse>(this.apiUrl, data);
  }

  // Get logged-in author's articles
  getMyArticles(): Observable<{
    success: boolean;
    message: string;
    data: Article[];
  }> {
    return this.http.get<{
      success: boolean;
      message: string;
      data: Article[];
    }>(`${this.apiUrl}/mine`);
  }

  getManagedArticles(): Observable<{
    success: boolean;
    message: string;
    data: Article[];
  }> {
    return this.http.get<{
      success: boolean;
      message: string;
      data: Article[];
    }>(`${this.apiUrl}/manage`);
  }

  updateArticle(id: string, data: UpdateArticleRequest): Observable<ArticleResponse> {
    return this.http.patch<ArticleResponse>(`${this.apiUrl}/${id}`, data);
  }

  deleteArticle(id: string): Observable<{
    success: boolean;
    message: string;
  }> {
    return this.http.delete<{
      success: boolean;
      message: string;
    }>(`${this.apiUrl}/${id}`);
  }

  previewArticle(id: string): Observable<ArticleResponse> {
    return this.http.get<ArticleResponse>(`${this.apiUrl}/${id}/preview`);
  }

  publishArticle(id: string): Observable<ArticleResponse> {
    return this.http.patch<ArticleResponse>(`${this.apiUrl}/${id}/publish`, {});
  }

  unpublishArticle(id: string): Observable<ArticleResponse> {
    return this.http.patch<ArticleResponse>(`${this.apiUrl}/${id}/unpublish`, {});
  }

  archiveArticle(id: string): Observable<ArticleResponse> {
    return this.http.patch<ArticleResponse>(`${this.apiUrl}/${id}/archive`, {});
  }
}
