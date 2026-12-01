import { Component, inject, signal, OnInit } from '@angular/core';

import { DatePipe } from '@angular/common';

import { ActivatedRoute, RouterLink } from '@angular/router';

import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

import { Navbar } from '../../../layout/navbar/navbar';
import { CommentList } from '../../comments/comment-list/comment-list';

import { ArticleService } from '../../../core/services/article';

import { Article } from '../../../core/models/article.model';

@Component({
  selector: 'app-article-detail',
  standalone: true,
  imports: [Navbar, RouterLink, DatePipe, ButtonModule, TagModule, CommentList],
  templateUrl: './article-detail.html',
  styleUrl: './article-detail.scss',
})
export class ArticleDetail implements OnInit {
  private route = inject(ActivatedRoute);

  private articleService = inject(ArticleService);

  article = signal<Article | null>(null);

  loading = signal(false);

  errorMessage = signal('');

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug');

    if (slug) {
      this.loadArticle(slug);
    } else {
      this.errorMessage.set('Article slug is missing');
    }
  }

  loadArticle(slug: string): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.articleService.getArticleBySlug(slug).subscribe({
      next: (response) => {
        this.article.set(response.data);

        this.loading.set(false);
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Unable to load article');

        this.loading.set(false);
      },
    });
  }
}
