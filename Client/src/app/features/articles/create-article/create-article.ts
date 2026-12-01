import { Component, inject, signal, OnInit } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { Router, RouterLink } from '@angular/router';

import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { MultiSelectModule } from 'primeng/multiselect';

import { Navbar } from '../../../layout/navbar/navbar';

import { ArticleService } from '../../../core/services/article';

import { TagService } from '../../../core/services/tag';

import { Tag } from '../../../core/models/tag.model';

@Component({
  selector: 'app-create-article',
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
  templateUrl: './create-article.html',
  styleUrl: './create-article.scss',
})
export class CreateArticle implements OnInit {
  private fb = inject(FormBuilder);

  private articleService = inject(ArticleService);

  private tagService = inject(TagService);

  private router = inject(Router);

  loading = signal(false);

  tagsLoading = signal(false);

  errorMessage = signal('');

  tagError = signal('');

  tags = signal<Tag[]>([]);

  articleForm = this.fb.nonNullable.group({
    title: ['', Validators.required],

    summary: ['', Validators.required],

    body: ['', Validators.required],

    tags: this.fb.nonNullable.control<string[]>([]),
  });

  ngOnInit(): void {
    this.loadTags();
  }

  loadTags(): void {
    this.tagsLoading.set(true);
    this.tagError.set('');

    this.tagService.getAllTags().subscribe({
      next: (response) => {
        this.tags.set(response.data);

        this.tagsLoading.set(false);
      },

      error: (error) => {
        this.tagError.set(error.error?.message || 'Unable to load tags');

        this.tagsLoading.set(false);
      },
    });
  }

  onSubmit(): void {
    if (this.loading()) {
      return;
    }

    this.errorMessage.set('');

    if (this.articleForm.invalid) {
      this.articleForm.markAllAsTouched();

      return;
    }

    const formData = this.articleForm.getRawValue();

    const articleData = {
      title: formData.title.trim(),
      summary: formData.summary.trim(),
      body: formData.body.trim(),
      tags: formData.tags,
    };

    if (!articleData.title || !articleData.summary || !articleData.body) {
      this.errorMessage.set('Title, summary and content are required');

      return;
    }

    this.loading.set(true);

    this.articleService.createArticle(articleData).subscribe({
      next: (response) => {
        this.loading.set(false);

        this.router.navigate(['/author/dashboard']);
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Unable to create article');

        this.loading.set(false);
      },
    });
  }
}
