import { Component, inject, signal, computed, OnInit } from '@angular/core';

import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

import { ButtonModule } from 'primeng/button';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';

import { Navbar } from '../../../layout/navbar/navbar';

import { ArticleService } from '../../../core/services/article';

import { Article } from '../../../core/models/article.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-author-dashboard',
  standalone: true,
  imports: [Navbar, RouterLink, DatePipe, ButtonModule, TableModule, TagModule],
  templateUrl: './author-dashboard.html',
  styleUrl: './author-dashboard.scss',
})
export class AuthorDashboard implements OnInit {
  private articleService = inject(ArticleService);

  articles = signal<Article[]>([]);

  loading = signal(false);

  errorMessage = signal('');
  successMessage = signal('');

  actionLoading = signal(false);

  totalArticles = computed(() => this.articles().length);

  publishedArticles = computed(
    () => this.articles().filter((article) => article.status === 'published').length,
  );

  draftArticles = computed(
    () => this.articles().filter((article) => article.status === 'draft').length,
  );

  archivedArticles = computed(
    () => this.articles().filter((article) => article.status === 'archived').length,
  );

  ngOnInit(): void {
    this.loadMyArticles();
  }

  loadMyArticles(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.articleService.getMyArticles().subscribe({
      next: (response) => {
        this.articles.set(response.data);

        this.loading.set(false);
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Unable to load articles');

        this.loading.set(false);
      },
    });
  }

  publishArticle(id: string): void {
    this.executeAction(this.articleService.publishArticle(id), 'Article published successfully');
  }

  unpublishArticle(id: string): void {
    this.executeAction(
      this.articleService.unpublishArticle(id),
      'Article unpublished successfully',
    );
  }

  archiveArticle(id: string): void {
    if (!window.confirm('Do you want to archive this article?')) {
      return;
    }

    this.executeAction(this.articleService.archiveArticle(id), 'Article archived successfully');
  }

  deleteArticle(id: string): void {
    if (!window.confirm('Are you sure you want to permanently delete this article?')) {
      return;
    }

    this.executeAction(this.articleService.deleteArticle(id), 'Article deleted successfully');
  }

  private executeAction(request$: Observable<unknown>, message: string): void {
    if (this.actionLoading()) {
      return;
    }

    this.actionLoading.set(true);
    this.errorMessage.set('');
    this.successMessage.set('');

    request$.subscribe({
      next: () => {
        this.actionLoading.set(false);

        this.successMessage.set(message);

        this.loadMyArticles();
      },

      error: (error) => {
        this.actionLoading.set(false);

        this.errorMessage.set(error.error?.message || 'Unable to perform operation');
      },
    });
  }
}
