import { Component, inject, signal, OnInit } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { MultiSelectModule } from 'primeng/multiselect';

import { Navbar } from '../../../layout/navbar/navbar';

import { ArticleService } from '../../../core/services/article';
import { TagService } from '../../../core/services/tag';

import { Tag } from '../../../core/models/tag.model';

import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-edit-article',
  standalone: true,
  imports: [
    Navbar,
    ReactiveFormsModule,
    RouterLink,
    InputTextModule,
    TextareaModule,
    ButtonModule,
    MultiSelectModule,
  ],
  templateUrl: './edit-article.html',
  styleUrl: './edit-article.scss',
})
export class EditArticle implements OnInit {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  private articleService = inject(ArticleService);
  private tagService = inject(TagService);

  articleId = '';

  loading = signal(false);
  saving = signal(false);
  articleLoaded = signal(false);

  errorMessage = signal('');

  tags = signal<Tag[]>([]);

  articleForm = this.fb.nonNullable.group({
    title: ['', Validators.required],

    summary: ['', Validators.required],

    body: ['', Validators.required],

    tags: this.fb.nonNullable.control<string[]>([]),
  });

  ngOnInit(): void {
    this.articleId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.articleId) {
      this.errorMessage.set('Article ID is missing');
      return;
    }

    this.loadArticle();
  }

  loadArticle(): void {
    this.loading.set(true);
    this.articleLoaded.set(false);
    this.errorMessage.set('');

    forkJoin({
      article: this.articleService.previewArticle(this.articleId),

      tags: this.tagService.getAllTags(),
    }).subscribe({
      next: (response) => {
        const article = response.article.data;

        this.tags.set(response.tags.data);

        this.articleForm.patchValue({
          title: article.title,

          summary: article.summary,

          body: article.body || '',

          tags: article.tags.map((tag) => (typeof tag === 'string' ? tag : tag._id)),
        });

        this.articleLoaded.set(true);
        this.loading.set(false);
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Unable to load article');

        this.loading.set(false);
      },
    });
  }

  onSubmit(): void {
    if (this.saving() || !this.articleLoaded()) {
      return;
    }

    this.errorMessage.set('');

    if (this.articleForm.invalid) {
      this.articleForm.markAllAsTouched();

      return;
    }

    const formData = this.articleForm.getRawValue();

    const data = {
      title: formData.title.trim(),

      summary: formData.summary.trim(),

      body: formData.body.trim(),

      tags: formData.tags,
    };

    if (!data.title || !data.summary || !data.body) {
      this.errorMessage.set('All required fields must be completed');

      return;
    }

    this.saving.set(true);

    this.articleService.updateArticle(this.articleId, data).subscribe({
      next: () => {
        this.saving.set(false);

        this.router.navigate(['/author/dashboard']);
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Unable to update article');

        this.saving.set(false);
      },
    });
  }
}
