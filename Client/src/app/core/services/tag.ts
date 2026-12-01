import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';

import {
  TagListResponse,
  TagResponse,
  CreateTagRequest,
  UpdateTagRequest,
} from '../models/tag.model';

@Injectable({
  providedIn: 'root',
})
export class TagService {
  private http = inject(HttpClient);

  private apiUrl = `${environment.apiUrl}/tags`;

  getAllTags(): Observable<TagListResponse> {
    return this.http.get<TagListResponse>(this.apiUrl);
  }

  createTag(data: CreateTagRequest): Observable<TagResponse> {
    return this.http.post<TagResponse>(this.apiUrl, data);
  }

  updateTag(id: string, data: UpdateTagRequest): Observable<TagResponse> {
    return this.http.patch<TagResponse>(`${this.apiUrl}/${id}`, data);
  }

  deleteTag(id: string): Observable<{
    success: boolean;
    message: string;
  }> {
    return this.http.delete<{
      success: boolean;
      message: string;
    }>(`${this.apiUrl}/${id}`);
  }
}
