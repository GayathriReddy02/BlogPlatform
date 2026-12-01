# BlogPlatform

## Project Overview

BlogPlatform is a full-stack web application that allows users to
create, manage, publish, read and interact with blog articles.

The application supports two roles: Reader and Author.
Each role has different permissions and responsibilities.

The application uses Angular for the frontend, Node.js and Express.js
for the backend, and MongoDB for database management.

JWT authentication and role-based authorization are used to secure
the application and restrict unauthorized access.

## Technology Stack

### Frontend

- Angular
- TypeScript
- PrimeNG
- PrimeIcons
- HTML
- SCSS
- RxJS
- Angular Signals
- Reactive Forms

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt
- dotenv
- CORS
- Nodemon

### Development Tools

- Visual Studio Code
- Postman
- MongoDB Compass
- Git and GitHub

## Project Features

### Authentication

- User registration
- User login
- JWT-based authentication
- Password hashing using bcrypt
- Role-based authorization
- Protected routes using Angular Guards
- Automatic JWT attachment using HTTP Interceptor
- User logout

### Reader Features

- View all published articles
- Read individual articles
- Search articles by title, summary and tags
- View article details
- View comments
- Create comments
- Edit own comments
- Delete own comments

### Author Features

- Access Author Dashboard
- Create articles
- View own articles
- Edit articles
- Delete articles
- Preview articles
- Publish articles
- Unpublish articles
- Archive articles
- Create, view, update and delete tags
- Read and search published articles
- Create comments
- Edit own comments
- Delete own comments
- Delete comments posted by other users

## Role-Based Permissions

| Operation | Reader | Author |
|---|---|---|
| Register and Login | Yes | Yes |
| Read Articles | Yes | Yes |
| Search Articles | Yes | Yes |
| Create Articles | No | Yes |
| Edit Articles | No | Yes |
| Delete Articles | No | Yes |
| Preview Articles | No | Yes |
| Publish Articles | No | Yes |
| Unpublish Articles | No | Yes |
| Archive Articles | No | Yes |
| View Tags | Yes | Yes |
| Manage Tags | No | Yes |
| Create Comments | Yes | Yes |
| Read Comments | Yes | Yes |
| Edit Own Comments | Yes | Yes |
| Delete Own Comments | Yes | Yes |
| Edit Others' Comments | No | No |
| Delete Others' Comments | No | Yes |

## Prerequisites

Before running the project, make sure the following software
is installed:

- Node.js
- npm
- Angular CLI
- MongoDB
- Git

Check the installed versions:

```bash
node -v
npm -v
ng version
git --version
```

Install Angular CLI if it is not installed:

```bash
npm install -g @angular/cli
```

## Installation and Running the Application

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd BlogPlatform
```

If the project is already available locally, open the
BlogPlatform folder in Visual Studio Code.

### Step 2: Backend Setup

Navigate to the Server directory:

```bash
cd Server
```

Install the backend dependencies:

```bash
npm install
```

Create a `.env` file inside the Server directory.

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/blog_platform
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
```

Use the environment variable names defined in the actual
backend configuration.

Make sure MongoDB is running before starting the backend.

Start the backend server:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

### Step 3: Frontend Setup

Open another terminal and navigate to the Client directory:

```bash
cd Client
```

Install frontend dependencies:

```bash
npm install
```

Start the Angular application:

```bash
ng serve
```

The frontend runs at:

```text
http://localhost:4200
```

Open the URL in your browser to access the application.

### Step 4: Frontend Production Build

To generate a production build:

```bash
ng build
```

## Project Folder Structure

```text
BlogPlatform/
│
├── Client/
│   ├── src/
│   │   ├── app/
│   │   │   │
│   │   │   ├── core/
│   │   │   │   ├── models/
│   │   │   │   │   ├── auth.model.ts
│   │   │   │   │   ├── article.model.ts
│   │   │   │   │   ├── tag.model.ts
│   │   │   │   │   └── comment.model.ts
│   │   │   │   │
│   │   │   │   ├── services/
│   │   │   │   │   ├── auth.ts
│   │   │   │   │   ├── article.ts
│   │   │   │   │   ├── tag.ts
│   │   │   │   │   └── comment.ts
│   │   │   │   │
│   │   │   │   ├── guards/
│   │   │   │   │   ├── auth-guard.ts
│   │   │   │   │   └── role-guard.ts
│   │   │   │   │
│   │   │   │   └── interceptors/
│   │   │   │       └── auth-interceptor.ts
│   │   │   │
│   │   │   ├── features/
│   │   │   │   ├── auth/
│   │   │   │   │   ├── login/
│   │   │   │   │   └── register/
│   │   │   │   │
│   │   │   │   ├── articles/
│   │   │   │   │   ├── article-list/
│   │   │   │   │   ├── article-detail/
│   │   │   │   │   ├── author-dashboard/
│   │   │   │   │   ├── create-article/
│   │   │   │   │   └── edit-article/
│   │   │   │   │
│   │   │   │   ├── tags/
│   │   │   │   │   └── manage-tags/
│   │   │   │   │
│   │   │   │   └── comments/
│   │   │   │       └── comment-list/
│   │   │   │
│   │   │   ├── layout/
│   │   │   │   └── navbar/
│   │   │   │
│   │   │   ├── app.routes.ts
│   │   │   └── app.config.ts
│   │   │
│   │   ├── environments/
│   │   ├── styles.scss
│   │   └── main.ts
│   │
│   ├── angular.json
│   └── package.json
│
├── Server/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   │
│   │   ├── models/
│   │   │   ├── user.model.js
│   │   │   ├── article.model.js
│   │   │   ├── tag.model.js
│   │   │   └── comment.model.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── article.controller.js
│   │   │   ├── tag.controller.js
│   │   │   ├── comment.controller.js
│   │   │   └── user.controller.js
│   │   │
│   │   ├── services/
│   │   │   ├── auth.service.js
│   │   │   ├── article.service.js
│   │   │   ├── tag.service.js
│   │   │   ├── comment.service.js
│   │   │   └── user.service.js
│   │   │
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── article.routes.js
│   │   │   ├── tag.routes.js
│   │   │   ├── comment.routes.js
│   │   │   └── user.routes.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── role.middleware.js
│   │   │
│   │   ├── validators/
│   │   │   ├── auth.validator.js
│   │   │   ├── article.validator.js
│   │   │   ├── comment.validator.js
│   │   │   ├── tag.validator.js
│   │   │   └── user.validator.js
│   │   │
│   │   ├── utils/
│   │   └── app.js
│   │
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md
```

## Folder Responsibilities

### Frontend

| Folder | Responsibility |
|---|---|
| models | Defines TypeScript interfaces |
| services | Communicates with backend APIs |
| guards | Protects routes based on authentication and roles |
| interceptors | Attaches JWT to HTTP requests |
| features | Contains application components |
| layout | Contains reusable layout components |
| environments | Stores environment-specific configuration |

### Backend

| Folder | Responsibility |
|---|---|
| config | Handles database connection |
| models | Defines MongoDB schemas |
| controllers | Handles HTTP requests and responses |
| services | Contains business logic |
| routes | Defines API endpoints |
| middleware | Handles authentication and authorization |
| validators | Validates incoming request data |
| utils | Contains reusable helper functions |

## API Endpoints

Base URL:

```text
http://localhost:5000/api
```

### Authentication Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /auth/register | Register a new user | Public |
| POST | /auth/login | Login user | Public |
| GET | /auth/me | Get current user details | Reader, Author |

### Article Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /articles | Create article | Author |
| GET | /articles | Get published articles | Reader, Author |
| GET | /articles/mine | Get own articles | Author |
| GET | /articles/manage | Get managed articles | Author |
| GET | /articles/slug/:slug | Get article details | Reader, Author |
| PATCH | /articles/:id | Update article | Author |
| DELETE | /articles/:id | Delete article | Author |
| GET | /articles/:id/preview | Preview article | Author |
| PATCH | /articles/:id/publish | Publish article | Author |
| PATCH | /articles/:id/unpublish | Unpublish article | Author |
| PATCH | /articles/:id/archive | Archive article | Author |

### Tag Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /tags | Create tag | Author |
| GET | /tags | Get all tags | Reader, Author |
| PATCH | /tags/:id | Update tag | Author |
| DELETE | /tags/:id | Delete tag | Author |

### Comment Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /articles/:id/comments | Create comment | Reader, Author |
| GET | /articles/:id/comments | Get article comments | Reader, Author |
| PATCH | /comments/:id | Update own comment | Reader, Author |
| DELETE | /comments/:id | Delete comment | Owner or Author |

### User Endpoints

| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /users | Get all users | Author |
| GET | /users/:id | Get user details | Author |
| PATCH | /users/:id/role | Update user role | Author |
| GET | /users/:id/articles | Get articles by user | Reader, Author |

## API Authentication

Protected API endpoints require a valid JWT token.

The token must be passed in the Authorization header.

```http
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

The Angular HTTP Interceptor automatically attaches the
JWT token to protected API requests.

## Example API Requests

### Register User

```http
POST /api/auth/register
```

```json
{
  "displayName": "Test User",
  "email": "test@example.com",
  "password": "Test@12345"
}
```

Newly registered users receive the reader role by default.

### Login User

```http
POST /api/auth/login
```

```json
{
  "email": "test@example.com",
  "password": "Test@12345"
}
```

### Create Article

```http
POST /api/articles
```

```json
{
  "title": "Introduction to Angular",
  "summary": "Learn the fundamentals of Angular.",
  "body": "Angular is a framework for building web applications.",
  "tags": []
}
```

The tags array contains valid MongoDB tag IDs when tags
are selected.

### Create Tag

```http
POST /api/tags
```

```json
{
  "name": "Angular"
}
```

### Create Comment

```http
POST /api/articles/:id/comments
```

```json
{
  "content": "This article is very informative."
}
```

### Update Comment

```http
PATCH /api/comments/:id
```

```json
{
  "content": "Updated comment."
}
```

## Article Search and Pagination

Articles can be searched using title, summary and tag names.

### Get Published Articles

```http
GET /api/articles?page=1&limit=10
```

### Search Articles

```http
GET /api/articles?search=Angular
```

### Filter by Tag

```http
GET /api/articles?tag=angular
```

### Sort Articles

```http
GET /api/articles?sort=newest
```

### Combined Search

```http
GET /api/articles?page=1&limit=10&search=Angular&sort=newest
```

| Parameter | Description |
|---|---|
| page | Current page number |
| limit | Number of articles per page |
| search | Search by title, summary or tags |
| tag | Filter using tag slug |
| sort | Sort by newest or oldest |

## Article Lifecycle

Articles have three different statuses.

| Status | Description |
|---|---|
| Draft | Article is created but not published |
| Published | Article is available in the published article list |
| Archived | Article is removed from the published article list |

```text
Create Article
      |
      v
    Draft
      |
    Publish
      |
      v
  Published
      |
      +------ Unpublish -----> Draft
      |
      +------ Archive -------> Archived
```

## Database Collections

Database name:

```text
blog_platform
```

### Users

Stores registered user information.

- displayName
- email
- password (hashed)
- role
- createdAt
- updatedAt

### Articles

Stores article information.

- title
- slug
- summary
- body
- author
- tags
- status
- readingTime
- publishedAt
- createdAt
- updatedAt

### Tags

Stores article categories or keywords.

- name
- slug

### Comments

Stores comments associated with articles and users.

- article
- user
- content
- isHidden
- createdAt
- updatedAt

## Application Architecture

The application follows a layered architecture.

```text
Angular Component
       |
       v
Angular Service
       |
       v
HTTP Interceptor
       |
       v
Express Routes
       |
       v
Authentication Middleware
       |
       v
Authorization Middleware
       |
       v
Request Validator
       |
       v
Controller
       |
       v
Backend Service
       |
       v
Mongoose Model
       |
       v
MongoDB
```

The backend returns a JSON response to Angular.
Angular updates the UI dynamically using Signals and
Observables.

## Authentication and Authorization

Authentication verifies the identity of the user.

Authorization determines which operations the authenticated
user is permitted to perform.

The application uses:

- JWT for authentication
- bcrypt for password hashing
- Auth Guard for protected frontend routes
- Role Guard for role-specific frontend routes
- HTTP Interceptor for JWT attachment
- Backend middleware for authentication and authorization
- Ownership validation for comment update and delete operations

Frontend role checks control the visibility of UI elements.
Actual access permissions are enforced by the backend.

## HTTP Status Codes

| Status Code | Description |
|---|---|
| 200 | Request successful |
| 201 | Resource created successfully |
| 400 | Invalid request or validation error |
| 401 | Authentication required or invalid token |
| 403 | Insufficient permissions |
| 404 | Resource not found |
| 409 | Conflict or duplicate resource |
| 500 | Internal server error |

## Testing

The application can be tested using Postman and the browser.

Important test scenarios:

- Register and login with valid credentials.
- Verify authentication for protected routes.
- Verify reader and author permissions.
- Create, edit and delete articles.
- Publish, unpublish and archive articles.
- Perform tag CRUD operations.
- Search and filter published articles.
- Create, edit and delete own comments.
- Verify that authors can delete other users' comments.
- Verify that readers cannot delete other users' comments.
- Verify that users cannot edit comments belonging to others.
- Refresh the page and verify database persistence.

## Security Features

- Passwords are hashed before database storage.
- Protected API requests require JWT authentication.
- Role-based authorization restricts unauthorized operations.
- Input validation is performed in the frontend and backend.
- Comment ownership is validated before modification.
- Sensitive configuration is stored in environment variables.
- Password fields are excluded from normal user queries.

Do not commit the `.env` file, JWT secrets or actual user
credentials to GitHub.

## Future Enhancements

- User profile update functionality
- Change password functionality
- User account deletion
- User management dashboard
- Improved notification system
- Article image uploads
- Rich text editor
- Article likes and bookmarks
- Improved responsive design
- Automated unit and integration testing

## Conclusion

BlogPlatform demonstrates full-stack application development
using Angular, Node.js, Express.js and MongoDB.

The project implements authentication, authorization,
role-based dashboards, article management, tag management,
comment management and dynamic API integration using a
structured and maintainable application architecture.
