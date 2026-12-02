import { Component, inject, signal, input, effect, untracked, OnInit } from '@angular/core';

import { DatePipe } from '@angular/common';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ButtonModule } from 'primeng/button';

import { TextareaModule } from 'primeng/textarea';

import { CommentService } from '../../../core/services/comment';

import { Auth } from '../../../core/services/auth';

import { Comment } from '../../../core/models/comment.model';

import { User } from '../../../core/models/auth.model';

@Component({
  selector: 'app-comment-list',
  standalone: true,
  imports: [DatePipe, ReactiveFormsModule, ButtonModule, TextareaModule],
  templateUrl: './comment-list.html',
  styleUrl: './comment-list.scss',
})
export class CommentList implements OnInit {
  private commentService = inject(CommentService);

  private authService = inject(Auth);

  private fb = inject(FormBuilder);

  articleId = input.required<string>();

  comments = signal<Comment[]>([]);

  currentUser = signal<User | null>(null);

  editingCommentId = signal<string | null>(null);

  loading = signal(false);

  submitting = signal(false);

  errorMessage = signal('');

  successMessage = signal('');

  commentForm = this.fb.nonNullable.group({
    content: ['', Validators.required],
  });

  editForm = this.fb.nonNullable.group({
    content: ['', Validators.required],
  });

  constructor() {
    effect(() => {
      const id = this.articleId();

      untracked(() => this.loadComments(id));
    });
  }

  ngOnInit(): void {
    this.loadCurrentUser();
  }

  loadCurrentUser(): void {
    this.authService.getMe().subscribe({
      next: (response) => {
        this.currentUser.set(response.data);

        console.log('Current user:', response.data);
      },

      error: (error) => {
        console.error('Unable to load current user:', error.status);
      },
    });
  }

  loadComments(id: string = this.articleId()): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.commentService.getComments(id).subscribe({
      next: (response) => {
        if (id !== this.articleId()) {
          return;
        }
        console.log('Comments loaded:', response);
        this.comments.set(response.data);
        this.loading.set(false);
      },

      error: (error) => {
        if (id !== this.articleId()) {
          return;
        }

        console.error('Get Comments Error:', error);

        this.errorMessage.set(error.error?.message || 'Unable to load comments');

        this.loading.set(false);
      },
    });
  }

  onSubmit(): void {
    if (this.submitting()) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.commentForm.invalid) {
      this.commentForm.markAllAsTouched();

      return;
    }

    const content = this.commentForm.getRawValue().content.trim();

    if (!content) {
      this.errorMessage.set('Comment cannot be empty');

      return;
    }

    this.submitting.set(true);

    this.commentService.createComment(this.articleId(), { content }).subscribe({
      next: () => {
        this.submitting.set(false);

        this.commentForm.reset();

        this.successMessage.set('Comment posted successfully');

        this.loadComments();
      },

      error: (error) => {
        this.submitting.set(false);

        this.errorMessage.set(error.error?.message || 'Unable to post comment');
      },
    });
  }

  isOwner(comment: Comment): boolean {
    const user = this.currentUser();

    return !!user && user.id === comment.user?._id;
  }

  canDelete(comment: Comment): boolean {
    return this.isOwner(comment) || this.currentUser()?.role === 'author';
  }

  editComment(comment: Comment): void {
    if (!this.isOwner(comment) || this.submitting()) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.editingCommentId.set(comment._id);

    this.editForm.reset({
      content: comment.content,
    });
  }

  cancelEdit(): void {
    this.editingCommentId.set(null);

    this.editForm.reset();
  }

  updateComment(comment: Comment): void {
    if (this.submitting() || !this.isOwner(comment) || this.editingCommentId() !== comment._id) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();

      return;
    }

    const content = this.editForm.getRawValue().content.trim();

    if (!content) {
      this.errorMessage.set('Comment cannot be empty');

      return;
    }

    this.submitting.set(true);

    this.commentService.updateComment(comment._id, { content }).subscribe({
      next: () => {
        this.submitting.set(false);

        this.cancelEdit();

        this.successMessage.set('Comment updated successfully');

        this.loadComments();
      },

      error: (error) => {
        this.submitting.set(false);

        this.errorMessage.set(error.error?.message || 'Unable to update comment');
      },
    });
  }

  deleteComment(comment: Comment): void {
    if (this.submitting() || !this.canDelete(comment)) {
      return;
    }

    const confirmed = window.confirm('Are you sure you want to delete this comment?');

    if (!confirmed) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.submitting.set(true);

    this.commentService.deleteComment(comment._id).subscribe({
      next: () => {
        this.submitting.set(false);

        if (this.editingCommentId() === comment._id) {
          this.cancelEdit();
        }

        this.successMessage.set('Comment deleted successfully');

        this.loadComments();
      },

      error: (error) => {
        this.submitting.set(false);

        this.errorMessage.set(error.error?.message || 'Unable to delete comment');
      },
    });
  }
}
