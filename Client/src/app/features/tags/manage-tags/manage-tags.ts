import { Component, inject, signal, OnInit } from '@angular/core';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { DialogModule } from 'primeng/dialog';

import { Navbar } from '../../../layout/navbar/navbar';

import { TagService } from '../../../core/services/tag';

import { Tag } from '../../../core/models/tag.model';

@Component({
  selector: 'app-manage-tags',
  standalone: true,
  imports: [Navbar, ReactiveFormsModule, ButtonModule, InputTextModule, TableModule, DialogModule],
  templateUrl: './manage-tags.html',
  styleUrl: './manage-tags.scss',
})
export class ManageTags implements OnInit {
  private tagService = inject(TagService);

  private fb = inject(FormBuilder);

  tags = signal<Tag[]>([]);

  loading = signal(false);

  saving = signal(false);

  errorMessage = signal('');

  successMessage = signal('');

  dialogError = signal('');

  dialogVisible = false;

  editingTag = signal<Tag | null>(null);

  tagForm = this.fb.nonNullable.group({
    name: ['', Validators.required],
  });

  ngOnInit(): void {
    this.loadTags();
  }

  // READ TAGS

  loadTags(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.tagService.getAllTags().subscribe({
      next: (response) => {
        this.tags.set(response.data);
        this.loading.set(false);
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Unable to load tags');

        this.loading.set(false);
      },
    });
  }

  // OPEN CREATE DIALOG

  openCreateDialog(): void {
    this.editingTag.set(null);

    this.tagForm.reset();

    this.dialogError.set('');

    this.dialogVisible = true;
  }

  // OPEN EDIT DIALOG

  openEditDialog(tag: Tag): void {
    this.editingTag.set(tag);

    this.tagForm.patchValue({
      name: tag.name,
    });

    this.dialogError.set('');

    this.dialogVisible = true;
  }

  // CREATE OR UPDATE

  saveTag(): void {
    if (this.saving()) {
      return;
    }

    this.dialogError.set('');
    this.successMessage.set('');

    if (this.tagForm.invalid) {
      this.tagForm.markAllAsTouched();

      return;
    }

    const data = {
      name: this.tagForm.getRawValue().name.trim(),
    };

    if (!data.name) {
      this.dialogError.set('Tag name is required');

      return;
    }

    this.saving.set(true);

    const existingTag = this.editingTag();

    const request$ = existingTag
      ? this.tagService.updateTag(existingTag._id, data)
      : this.tagService.createTag(data);

    request$.subscribe({
      next: () => {
        this.saving.set(false);

        this.dialogVisible = false;

        this.successMessage.set(
          existingTag ? 'Tag updated successfully' : 'Tag created successfully',
        );

        this.loadTags();
      },

      error: (error) => {
        this.dialogError.set(error.error?.message || 'Unable to save tag');

        this.saving.set(false);
      },
    });
  }

  // DELETE TAG

  deleteTag(tag: Tag): void {
    const confirmed = window.confirm(`Are you sure you want to delete "${tag.name}"?`);

    if (!confirmed) {
      return;
    }

    this.errorMessage.set('');
    this.successMessage.set('');

    this.tagService.deleteTag(tag._id).subscribe({
      next: () => {
        this.successMessage.set('Tag deleted successfully');

        this.loadTags();
      },

      error: (error) => {
        this.errorMessage.set(error.error?.message || 'Unable to delete tag');
      },
    });
  }
}
