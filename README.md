# 🍲 Foodies — Frontend

> Find a recipe, cook it, share your own. 👩‍🍳

Welcome to **Foodies**, a place for people who love food! Browse recipes by category, filter them by ingredient or cuisine, save the ones you like, share your own creations, and follow cooks whose taste you trust.

This repo is the frontend. The backend (Node.js, Express, Prisma, PostgreSQL) lives in [its own repository](https://github.com/danavykhovanets-hub/foodie_project_back_end).

Cooked up with ❤️ by **Team 3** as the final team project of the Node.js course at Neoversity (GoIT).

## 🔗 Links

| | URL |
|---|---|
| Live site | https://foodie-project-front-end.vercel.app |
| Backend API | https://foodie-project-back-ends.onrender.com |
| API docs (Swagger) | https://foodie-project-back-ends.onrender.com/api-docs |
| Backend repository | https://github.com/danavykhovanets-hub/foodie_project_back_end |

> 😴 Heads up: the backend runs on Render's free plan and naps when nobody visits. The first request after a pause can take up to a minute. Give it a moment, it's warming up the oven.

## 📸 Screenshots

<table>
  <tr>
    <td align="center"><b>Home page</b></td>
    <td align="center"><b>Recipes by category</b></td>
    <td align="center"><b>Add recipe</b></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/home.png" alt="Home page"></td>
    <td><img src="docs/screenshots/category.png" alt="Recipes by category"></td>
    <td><img src="docs/screenshots/add-recipe.png" alt="Add recipe"></td>
  </tr>
</table>

## ✨ What you can do

- **Home:** hero section, recipe categories, and testimonials slider.
- **Recipes by category:** recipe cards with ingredient and area filters and server-side pagination. Filters and the page number are kept in the URL, so links can be shared.
- **Recipe page:** photo, description, author, ingredients, preparation steps, add/remove favorites, and popular recipes.
- **Add recipe:** a form with photo upload, validation, ingredient list, and a draft saved in `localStorage`.
- **User profile:**
  - **Own profile:** My recipes, My favorites, Followers, and Following tabs. You can change your avatar and delete your recipes or favorites.
  - **Another user's profile:** Recipes and Followers tabs, plus Follow and Unfollow.
- **Authentication:** sign up, sign in, and log out in modal windows. The session is restored on page reload, and protected pages redirect to sign-in and return the user to the page they wanted after login.
- Responsive layout for mobile (375px), tablet (768px), and desktop (1440px).

## 🛠️ Tech stack

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Server state | TanStack Query |
| Client state | Zustand (auth, modals) |
| HTTP | Axios with interceptors |
| Forms | Formik + Yup |
| Styling | CSS Modules, CSS variables, modern-normalize |
| UI | react-hot-toast, react-loader-spinner, Embla Carousel |
| Images | `next/image`, Cloudinary |
| Code quality | ESLint, Prettier |
| Hosting | Vercel |

## 🚀 Getting started

Ready to run it locally? It takes about two minutes.

### Prerequisites

- Node.js 20.9 or newer
- A running backend: either locally (see the backend README) or the deployed one on Render

### Installation

```bash
git clone https://github.com/danavykhovanets-hub/foodie_project_front_end.git
cd foodie_project_front_end
npm install
cp .env.example .env.local
```

Fill in `.env.local` (see below), then start the dev server:

```bash
npm run dev
```

Open http://localhost:3001 and you're in! 🎉 The frontend runs on port **3001** because the backend already uses 3000 locally.

### Environment variables

| Variable | Description | Local example |
|---|---|---|
| `NEXT_PUBLIC_API_URL` | Backend base URL, no trailing slash | `http://localhost:3000` |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name. Must match `CLOUDINARY_CLOUD_NAME` of the backend you use, because image URLs are built from the public IDs it returns | `your_cloud_name` |

Variables with the `NEXT_PUBLIC_` prefix are embedded into the browser bundle. **Never put secrets in them.** `.env.local` is ignored by Git, and `.env.example` lists all variables.

The backend only accepts requests from origins in its `ALLOWED_ORIGINS` variable. `http://localhost:3001` must be in that list for local development.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server on port 3001 |
| `npm run build` | Build for production |
| `npm run start` | Run the production build on port 3001 |
| `npm run lint` | Check the code with ESLint |
| `npm run lint:fix` | Fix ESLint issues automatically |
| `npm run typecheck` | Generate Next.js route types and run the TypeScript check |
| `npm run format` | Format all files with Prettier |
| `npm run format:check` | Check formatting without changing files |

🧹 Before opening a pull request, run `npm run format`, `npm run lint`, and `npm run typecheck`. Your reviewers will thank you.

## 🗺️ Routes

| Route | Page | Access |
|---|---|---|
| `/` | Home: hero, categories, testimonials | Public |
| `/category/[category]` | Recipes of a category with filters and pagination | Public |
| `/recipe/[id]` | Recipe page | Public |
| `/recipe/add` | Add recipe form | Protected |
| `/user/[id]` | Redirects to `/user/[id]/recipes` | Protected |
| `/user/[id]/recipes` | User's recipes | Protected |
| `/user/[id]/favorites` | Favorite recipes (own profile only) | Protected |
| `/user/[id]/followers` | User's followers | Protected |
| `/user/[id]/following` | Users the current user follows (own profile only) | Protected |
| `/ui-sandbox/*` | Shared UI components preview (buttons, icons, inputs, images, states) | Development only, 404 in production |

Route groups organize layouts without changing URLs:

- `(home)` has a dark header inside the hero block and is used by Home and category pages.
- `(main)` has a light header and is used by recipe and profile pages.

## 📁 Project structure

Where things live, so you don't have to go hunting:

```
public/
├── assets/
│   ├── hero/            # Hero section images
│   ├── placeholders/    # Fallback images (avatar, category, recipe)
│   └── sprite.svg       # SVG icon sprite
└── fonts/               # Mulish variable font

src/
├── app/                 # Routes, layouts, loading and 404 pages
│   ├── (home)/          # Home and category pages
│   ├── (main)/          # Recipe, add recipe and profile pages
│   └── ui-sandbox/      # Component previews (development only)
├── components/
│   ├── auth/            # ProtectedRoute
│   ├── buttons/         # Button, IconButton
│   ├── categories/      # Categories section
│   ├── common/          # Shared UI: titles, images, pagination, dropdown, states, RecipeCard
│   ├── forms/           # Sign in / sign up forms
│   ├── inputs/          # Input, Textarea, Stepper, CharCounter
│   ├── layout/          # Header, Footer, Nav, AuthBar, UserBar, Loader, ScrollToTopButton
│   ├── modals/          # Modal and its contents (sign in, sign up, log out)
│   ├── profile/         # Profile page: user info, tabs, recipe and user lists
│   ├── recipes/         # Recipe lists, filters, recipe page sections, popular recipes
│   ├── testimonials/    # Testimonials section and slider
│   ├── AddRecipeForm/   # Add recipe form, validation, draft
│   └── HeroSection/
├── constants/           # Error messages, storage keys
├── hooks/               # Data and behavior hooks (favorites, follow, profile lists)
├── lib/
│   ├── api/             # Axios client, interceptors, error normalization
│   ├── auth/            # returnTo helpers for post-login redirect
│   └── providers/       # Query, API, Auth and Toast providers
├── schemas/             # Yup schemas for auth forms
├── services/            # API calls grouped by resource
├── store/               # Zustand stores (auth, modal)
├── types/               # Shared TypeScript types
└── utils/               # Image helpers, file validation
```

**Import alias:** `@/` points to `src/`, for example `import { apiClient } from "@/lib/api"`.

## 🖼️ Images

Recipe, category and avatar images come from two sources:

- **Cloudinary.** The backend returns a `publicId`, and the frontend builds the URL with `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`.
- **ftp.goit.study.** Seed images for ingredients and some recipes come from here as direct URLs.

Use the shared `ContentImage` component: it picks the right source and shows a placeholder if the image is missing or fails to load. Both hosts are allowed in `images.remotePatterns` in `next.config.ts`. A new external image host must be added there, or `next/image` will reject it.

## 🔐 API client and authentication

### Overview

The application uses a centralized Axios instance to communicate with the backend. The API client is configured in `src/lib/api/` and provides automatic access-token management, token refresh, request retrying, and centralized error normalization.

Import the API client and error normalizer from `@/lib/api`:

```ts
import { apiClient, normalizeApiError } from "@/lib/api";
```

Axios interceptors are registered globally by `ApiProvider`, which is included in the application's provider composition. You do not need to register interceptors manually.

The Axios instance is configured with:

- `baseURL` — `NEXT_PUBLIC_API_URL` (the app throws an error on start if it is missing).
- `withCredentials: true` — allows the browser to send and receive cookies.
- Automatic JSON serialization for regular JavaScript objects.
- Automatic multipart handling for `FormData` requests.

**Important:** Do not manually set the `Content-Type` header for `FormData`. Axios and the browser handle the multipart boundary automatically.

### Tokens

The application uses two tokens:

- **Access token.** Stored in Zustand (`authStore`) in memory only and sent in the `Authorization: Bearer <token>` header. It lives 15 minutes.
- **Refresh token.** Stored in an HttpOnly cookie managed by the backend and not accessible through JavaScript. It lives 7 days.

The access token is intentionally not persisted in `localStorage` or `sessionStorage`.

#### Request interceptor

Before sending a request, the request interceptor checks the Zustand auth store for an access token. If a token exists, it attaches it to the request:

```http
Authorization: Bearer <access_token>
```

Developers do not need to manually add authorization headers to API requests.

#### Successful authentication responses

The response interceptor extracts and stores the access token returned by the login and registration endpoints. User data and the authenticated state are managed separately by the authentication flow.

The refresh request uses a separate Axios request to avoid going through the same interceptors. Its returned access token is explicitly saved to Zustand by the refresh utility or session restoration flow.

#### Automatic token refresh

When a protected API request returns `401 Unauthorized`, the response interceptor:

1. Checks whether the request is eligible for token refresh.
2. Prevents the same request from being retried more than once.
3. Calls the backend refresh endpoint using the refresh-token cookie.
4. Stores the newly issued access token in Zustand.
5. Retries the original request with the new access token.

If multiple requests receive `401` responses simultaneously, they share a single refresh request. This prevents unnecessary refresh calls and conflicts caused by refresh-token rotation.

If refreshing fails with `401 Unauthorized`, the authentication state is cleared from Zustand and authenticated queries are removed from the TanStack Query cache.

Login, registration, refresh, and logout requests are excluded from automatic 401 refresh handling to prevent refresh loops.

### Session restoration on page reload

Session restoration is handled by `AuthProvider`, which runs when the application initializes. A full-screen loader is shown while it works.

1. Sets the authentication loading state.
2. Calls the refresh endpoint using the HttpOnly refresh-token cookie.
3. Saves the newly issued access token to Zustand.
4. Fetches the current user's data from `/users/me` using TanStack Query.
5. Saves the access token and user data to Zustand and marks the user as authenticated.
6. Makes the application available after the restoration process finishes.

The current user is cached under the `["currentUser"]` query key with `meta: { requiresAuth: true }`, so other components can reuse it instead of making duplicate requests. `/users/me` also returns `favoriteIds` and `followingIds`, which drive the heart and Follow buttons across the app.

If the refresh endpoint or the current-user request returns `401 Unauthorized`, the session is cleared.

### Protected routes and login redirect

Protected pages are wrapped in `ProtectedRoute` through their layouts (`src/app/(main)/user/layout.tsx` and `src/app/(main)/recipe/add/layout.tsx`).

When an unauthenticated user opens a protected route:

1. `ProtectedRoute` waits until session restoration has finished.
2. If the user is not authenticated, they are redirected to Home.
3. The original destination, including its pathname, query parameters and hash, is saved in the `returnTo` query parameter.
4. The global Sign In modal is opened.

After a successful login:

1. The authentication state is updated in Zustand.
2. The `returnTo` destination is validated to prevent external redirects.
3. The Sign In modal is closed.
4. The user is redirected to the original destination with `router.replace()`.

If there is no valid return destination, the user stays on Home. Closing the Sign In modal without logging in also leaves the user on Home.

### Modals

All modals are rendered by a single global `Modal` in the root layout. Open one from anywhere with the modal store:

```ts
const openModal = useModalStore((state) => state.openModal);
openModal("signIn"); // "signIn" | "signUp" | "logOut"
```

### Making API requests

Put requests in a service in `src/services/`, and call them from TanStack Query hooks.

```ts
// GET with query parameters
const { data } = await apiClient.get("/recipes", {
  params: { categoryId, page, limit },
});

// POST with JSON
const { data } = await apiClient.post(`/recipes/${recipeId}/favorite`);

// File upload
const formData = new FormData();
formData.append("avatar", file);
const { data } = await apiClient.patch("/users/me/avatar", formData);
```

No manual authorization header or cookie configuration is necessary.

### Error handling

`normalizeApiError()` converts Axios, network and unknown errors into one consistent shape with `status` and `message`. Use it where the error is shown to the user, usually in a component or a mutation's `onError`:

```ts
onError: (error) => {
  toast.error(normalizeApiError(error).message);
},
```

The response interceptor handles authentication and token refresh only. It does not show notifications, so each component decides how to handle specific errors, such as validation failures or conflicts.

### ✅ Development guidelines

A few house rules to keep the kitchen clean:

- Always use `apiClient` imported from `@/lib/api`. Do not create separate Axios instances for backend requests.
- Do not manually attach access tokens to request headers.
- Do not store access tokens in `localStorage` or `sessionStorage`.
- Do not try to read or manage the refresh-token cookie.
- Do not manually set `Content-Type` for `FormData` requests.
- Use TanStack Query for server data and Zustand only for client state (auth, modals).
- Mark authenticated queries with `meta: { requiresAuth: true }` so they are cleared when the session ends.
- Use the shared components (`Button`, `IconButton`, `Input`, `Modal`, `Loader`, `ContentImage`, `EmptyState`, `ErrorState`) instead of building new ones.
- Use CSS variables from `src/app/globals.css` for colors, spacing and z-index.

## ☁️ Deployment

The frontend is deployed on **Vercel**:

- Every push to `main` deploys to production.
- Every pull request gets its own preview URL, posted by the Vercel bot in the PR.
- Environment variables are set in Vercel: **Project → Settings → Environment Variables**. After changing them, redeploy for the change to take effect.

The production backend must list the Vercel URL in its `ALLOWED_ORIGINS`, otherwise the browser blocks API requests (CORS).

## 👋 Meet the team

The cooks behind Foodies:

| Name | Role |
|---|---|
| Dana Vykhovanets | Team Lead |
| Liudmyla Deinychenko | Scrum Master |
| Inna Boiko | Developer |
| Iuliia Voskoboinyk | Developer |
| Kostiantyn Shevchuk | Developer |
| Oleksandr Ponomarenko | Developer |
| Ruslan Stupak | Developer |
| Volodymyr Burmitskyi | Developer |
| Yuliia Zahorovska | Developer |
| Zlatoslava Vyshkivska | Developer |

---

Bon appétit! 🍽️
