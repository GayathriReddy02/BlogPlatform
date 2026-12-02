import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';

import { Register } from './features/auth/register/register';

import { ArticleList } from './features/articles/article-list/article-list';

import { authGuard } from './core/guards/auth-guard';
import { ArticleDetail } from './features/articles/article-detail/article-detail';
import { AuthorDashboard } from './features/articles/author-dashboard/author-dashboard';

import { CreateArticle } from './features/articles/create-article/create-article';

import { EditArticle } from './features/articles/edit-article/edit-article';
import { ManageTags } from './features/tags/manage-tags/manage-tags';

import { NotFound } from './features/errors/not-found/not-found';

import { roleGuard } from './core/guards/role-guard';
export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },

  {
    path: 'login',
    component: Login,
    canActivate: [roleGuard],
  },
  {
    path: 'register',
    component: Register,
    canActivate: [roleGuard],
  },
  {
    path: 'author/dashboard',
    component: AuthorDashboard,
    canActivate: [authGuard],
    data: {
      roles: ['author'],
    },
  },
  {
    path: 'articles/create',
    component: CreateArticle,
    canActivate: [authGuard],
    data: {
      roles: ['author'],
    },
  },
  {
    path: 'articles',
    component: ArticleList,
    canActivate: [authGuard],
    data: {
      roles: ['reader', 'author'],
    },
  },
  {
    path: 'articles/slug/:slug',
    component: ArticleDetail,
    canActivate: [authGuard],
    data: {
      roles: ['reader', 'author'],
    },
  },
  {
    path: 'articles/edit/:id',
    component: EditArticle,
    canActivate: [authGuard],
    data: {
      roles: ['author'],
    },
  },
  {
    path: 'tags/manage',
    component: ManageTags,
    canActivate: [authGuard],
    data: {
      roles: ['author'],
    },
  },
  {
    path: '**',
    component: NotFound,
    canActivate: [authGuard],
  },
];
