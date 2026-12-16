# Foodies Frontend

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## API Client & Authentication

### Overview

The application uses a centralized Axios instance to communicate with the backend. The API client is configured in `src/lib/api/` and provides automatic access-token management, token refresh, request retrying, and centralized error normalization.

Import the API client and error normalizer from `@/lib/api`:

```ts
import { apiClient, normalizeApiError } from "@/lib/api";
```

Axios interceptors are registered globally by `ApiProvider`, which is included in the application's provider composition. You do not need to register interceptors manually.

### Configuration

The API base URL is configured through the `NEXT_PUBLIC_API_URL` environment variable.

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

The Axios instance is configured with:

- `baseURL` — backend API URL from environment variables.
- `withCredentials: true` — allows the browser to send and receive cookies.
- Automatic JSON serialization for regular JavaScript objects.
- Automatic multipart handling for `FormData` requests.

**Important:** Do not manually set the `Content-Type` header for `FormData`. Axios and the browser handle the multipart boundary automatically.

### Authentication and Token Management

The application uses two tokens:

- **Access token** — stored in Zustand (`authStore`) in memory only. It is sent in the `Authorization: Bearer <token>` header when making API requests.
- **Refresh token** — stored in an HttpOnly cookie managed by the backend. It is not accessible through JavaScript.

The access token is intentionally not persisted in localStorage or sessionStorage.

#### Request interceptor

Before sending a request, the request interceptor checks the Zustand auth store for an access token.

If a token exists, it automatically attaches it to the request:

```http
Authorization: Bearer <access_token>
```

Developers do not need to manually add authorization headers to API requests.

#### Successful authentication responses

The response interceptor extracts and stores the access token returned by the login and registration endpoints.

The interceptor updates the access token in Zustand. User data and the authenticated state are managed separately by the authentication flow.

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

### Session Restoration on Page Reload

Session restoration is handled by `AuthProvider`, which runs when the application initializes.

The provider restores an existing session as follows:

1. Sets the authentication loading state.
2. Calls the refresh endpoint using the HttpOnly refresh-token cookie.
3. Saves the newly issued access token to Zustand.
4. Fetches the current user's data from `/users/me` using TanStack Query.
5. Saves the access token and user data to Zustand and marks the user as authenticated.
6. Makes the application available after the restoration process finishes.

The current user is fetched and cached using:

```ts
const user = await queryClient.query({
  queryKey: ["currentUser"],
  queryFn: getCurrentUser,
  meta: { requiresAuth: true },
});
```

This allows the current-user data to be cached and reused by other components instead of making unnecessary duplicate requests.

The `requiresAuth` metadata identifies authenticated queries so they can be removed when the session expires or is cleared.

If the refresh endpoint or current-user request returns `401 Unauthorized`, the session is cleared.

### Protected Routes and Login Redirect

Unauthenticated users cannot access protected routes.

When an unauthenticated user attempts to access a protected route:

1. `ProtectedRoute` checks the authentication and loading states.
2. If session restoration has finished and the user is unauthenticated, they are redirected to Home.
3. The original destination, including its pathname, query parameters, and hash, is preserved in the `returnTo` query parameter.
4. The global Sign In modal is opened.

After successful login:

1. The authentication state is updated in Zustand.
2. The original destination is retrieved from the `returnTo` query parameter and validated to prevent external redirects.
3. The Sign In modal is closed.
4. The user is redirected to the original destination using `router.replace()`.

If no valid return destination exists, the user is redirected to Home.

Closing the Sign In modal without logging in leaves the user on Home.

### Making API Requests

Use the centralized `apiClient` for all backend requests.

**GET request:**

```ts
const response = await apiClient.get("/recipes");
return response.data;
```

**POST request:**

```ts
const response = await apiClient.post("/recipes", recipeData);
return response.data;
```

**File upload:**

```ts
const formData = new FormData();
formData.append("image", file);

const response = await apiClient.post("/upload", formData);
return response.data;
```

No manual authorization header or cookie configuration is necessary.

### Error Handling

The API module provides `normalizeApiError()` to convert different error types into a consistent application-level error format.

Use it in API services to normalize errors while preserving the ability of components to handle specific cases.

```ts
const getRecipes = async () => {
  try {
    const response = await apiClient.get("/recipes");
    return response.data;
  } catch (error) {
    throw normalizeApiError(error);
  }
};
```

The response interceptor handles authentication and token refresh. It does not display notifications or replace service-specific error handling.

Components can therefore handle particular errors, such as validation failures or conflicts, according to their own requirements.

### Development Guidelines

When working with the API:

- Always use `apiClient` imported from `@/lib/api`.
- Do not create separate Axios instances for regular backend requests.
- Do not manually attach access tokens to request headers.
- Do not store access tokens in localStorage or sessionStorage.
- Do not attempt to read or manually manage the refresh-token cookie.
- Do not manually set `Content-Type` for `FormData` requests.
- Use `normalizeApiError()` in API services to provide consistent error handling.
- Use TanStack Query for fetching and caching server data.
- Use Zustand for client-side authentication state and the access token.
- Mark authenticated queries with `meta: { requiresAuth: true }` so they can be cleared when the session ends.
- Handle endpoint-specific errors in the corresponding service or component.

**Note:** Automatic token refresh handles expired access tokens during API requests. Session restoration on page reload is handled separately by `AuthProvider`, which refreshes the access token and fetches the current user before rendering the application.
