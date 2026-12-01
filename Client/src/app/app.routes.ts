import { Routes } from '@angular/router';

import { Login } from './features/auth/login/login';

import { Register } from './features/auth/register/register';

import { ArticleList } from './features/articles/article-list/article-list';

import { authGuard } from './core/guards/auth-guard';
import { ArticleDetail } from './features/articles/article-detail/article-detail';
import { AuthorDashboard } from './features/articles/author-dashboard/author-dashboard';

import { CreateArticle } from
  './features/articles/create-article/create-article';

import { EditArticle } from
  './features/articles/edit-article/edit-article';
import { ManageTags } from
  './features/tags/manage-tags/manage-tags';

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
  },

  {
    path: 'register',
    component: Register,
  },
{
  path: 'articles/create',
  component: CreateArticle,
  canActivate: [authGuard, roleGuard],
  data: {
    roles: ['author']
  }
},
{
  path: 'articles/edit/:id',
  component: EditArticle,
  canActivate: [authGuard, roleGuard],
  data: {
    roles: ['author']
  }
},
{
  path: 'articles/slug/:slug',
  component: ArticleDetail,
  canActivate: [authGuard]
},
{
  path: 'articles',
  component: ArticleList,
  canActivate: [authGuard]
},
{
  path: 'author/dashboard',
  component: AuthorDashboard,
  canActivate: [authGuard, roleGuard],
  data: {
    roles: ['author']
  }
},
  {
    path: 'articles/edit/:id',
    component: EditArticle,
    canActivate: [authGuard, roleGuard],
    data: {
      roles: ['author']
    }
  },

  {
  path: 'tags/manage',
  component: ManageTags,
  canActivate: [authGuard, roleGuard],
  data: {
    roles: ['author']
  }
},


  {
    path: '**',
    redirectTo: 'login',
  },
];
