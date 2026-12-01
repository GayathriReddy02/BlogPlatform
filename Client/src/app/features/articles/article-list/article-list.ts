import { Component, inject, signal, OnInit } from '@angular/core';

import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';

import { Navbar } from '../../../layout/navbar/navbar';

import { Auth } from '../../../core/services/auth';
import { User } from '../../../core/models/auth.model';

import { RouterLink } from '@angular/router';
import { ArticleService } from '../../../core/services/article';

import { Article, Pagination } from '../../../core/models/article.model';

@Component({
  selector: 'app-article-list',
  standalone: true,
  imports: [
    Navbar,
    DatePipe,
    FormsModule,
    InputTextModule,
    ButtonModule,
    CardModule,
    TagModule,
    RouterLink,
  ],
  templateUrl: './article-list.html',
  styleUrl: './article-list.scss',
})
export class ArticleList implements OnInit {
  private articleService = inject(ArticleService);
  private authService = inject(Auth);

  articles = signal<Article[]>([]);

  pagination = signal<Pagination | null>(null);

  loading = signal(false);

  errorMessage = signal('');

  searchText = signal('');

  selectedTag = signal('');

  sortOrder = signal('newest');
  currentUser = signal<User | null>(null);

  ngOnInit(): void {
    this.loadCurrentUser();
    this.loadArticles();
  }

  loadCurrentUser(): void {
    this.authService.getMe().subscribe({
      next: (response) => {
        this.currentUser.set(response.data);
      },

      error: (error) => {
        this.currentUser.set(null);
        console.error('Unable to load current user:', error.status);
      },
    });
  }

  loadArticles(page: number = 1): void {
    if (this.loading()) {
      return;
    }

    this.loading.set(true);
    this.errorMessage.set('');

    this.articleService
      .getAllArticles(page, 10, this.searchText(), this.selectedTag(), this.sortOrder())
      .subscribe({
        next: (response) => {
          console.log('Article list response:', response);

          this.articles.set(response.data);

          this.pagination.set(response.pagination);

          this.loading.set(false);
        },

        error: (error) => {
          this.errorMessage.set(error.error?.message || 'Unable to load articles');

          this.loading.set(false);
        },
      });
  }

  searchArticles(): void {
    console.log('Searching for:', this.searchText());

    this.loadArticles(1);
  }

  nextPage(): void {
    const pagination = this.pagination();

    if (pagination?.hasNextPage) {
      this.loadArticles(pagination.page + 1);
    }
  }

  previousPage(): void {
    const pagination = this.pagination();

    if (pagination?.hasPreviousPage) {
      this.loadArticles(pagination.page - 1);
    }
  }
}
