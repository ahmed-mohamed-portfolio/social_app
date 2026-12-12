# SocialApp

Social media frontend built with Angular 20, featuring posts, profiles, real-time chat, Google sign-in, and Firebase push notifications. The backend is a separate service and is not included in this repository.

[Project Overview ](https://base-for-social-media.vercel.app/) · [Live app](https://social-app-q7jk.onrender.com) · [Backend](https://socialmedia-backend-5c5o.onrender.com)

## Features

- Email/password registration, email verification, sign-in, and password changes.
- Google sign-in through a backend redirect.
- Cookie-based authentication, protected routes, and automatic access-token refresh when the API reports `jwt expired`.
- Timeline with infinite scrolling; create, edit, and delete posts with image attachments.
- Create, edit, and delete comments, plus individual post detail pages.
- User profiles with profile photo uploads and user posts.
- Real-time direct messaging with Socket.IO, conversation search, online/offline status, and paginated message history.
- Firebase Cloud Messaging (FCM) notifications in the foreground and background.
- Loading indicators, skeleton cards, and toast messages.

## Tech stack

Angular 20.3 standalone components, signals, zoneless change detection, TypeScript 5.9, and RxJS 7.8. The UI uses Tailwind CSS 4, Flowbite 4, PrimeNG 20 with the Aura theme, SCSS, Font Awesome, and PrimeIcons. Chat uses Socket.IO Client 4; notifications use Firebase.

## Run locally

Use Node.js **22.22.1**, as specified in `.node-version`, and npm.

```bash
npm ci --force
npm start
```

Open `http://localhost:4200`. Run the separate backend on `http://localhost:3000`, or update the development `baseUrl` to point to your backend.

`--force` is needed because the current `ngx-cookie-service` 22 dependency declares Angular 22 peer dependencies while this project uses Angular 20.

## Configuration

| Configuration | File | Current value / purpose |
| --- | --- | --- |
| Development API and socket URL | `src/environments/environment.development.ts` | `http://localhost:3000` |
| Production API and socket URL | `src/environments/environment.ts` | `https://socialmedia-backend-5c5o.onrender.com` |
| Firebase client and VAPID key | `src/app/firebase-config.ts` | FCM project settings and web push key |
| Firebase background messaging | `public/firebase-messaging-sw.js` | Service worker configuration for the same Firebase project |
| Google OAuth client ID | `src/app/features/auth/login/login.component.ts` | Google Identity Services client configuration |

`npm start` uses the development environment; `npm run build` uses production. Both HTTP requests and Socket.IO connections use the selected environment's `baseUrl`. Uploaded images are served from the backend's `/uploads/` path.

For your own Firebase project, update both Firebase configuration files and the VAPID key. Notifications require browser support, permission, and HTTPS or localhost. The login page requests an FCM token and includes it in the email/password sign-in request.

Google sign-in uses `${baseUrl}/users/signup/gmail` as its login redirect URI. Configure the frontend origin and this backend URI in the Google OAuth client, and update the client ID when using your own credentials.

## Backend integration

- Backend HTTP requests include cookies through the header interceptor. Socket.IO also uses `withCredentials: true`.
- Route guards check the session through `GET /get-cookie`.
- The navbar loads the signed-in user through `GET /users/me`, stores the user ID and provider locally, then connects Socket.IO. The socket does not send a separate authorization token in its auth payload.
- Expired access tokens are refreshed through `GET /users/generate-access-token`, followed by a retry of the original request. If refresh fails, the app attempts to sign out from all devices.
- The backend must allow the frontend origin with credentials in both HTTP and Socket.IO CORS and set authentication cookies suitable for the deployment.

Socket event names are defined in `src/app/core/socket/socket-events.ts`. They cover conversation lists (`getUsersInChat`, `usersInChat`), messaging (`sendMessage`, `newMessage`, `successMessage`), and presence (`checkStatus`, `onlineOrOffline`, `online_user`, `offline_user`). Message history is fetched over HTTP using `GET /chat/:id?page=...&size=...`.

## Available commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start the development server |
| `npm run build` | Create a production build |
| `npm run watch` | Rebuild automatically with the development configuration |
| `npm test` | Run the Jasmine/Karma tests in a browser |

## Routes

| Path | Page |
| --- | --- |
| `/login` | Sign in |
| `/register` | Create an account |
| `/code` | Verify an email address |
| `/timeLine` | Timeline; also the redirect target for `/` |
| `/profile/:id` | User profile |
| `/details/:id` | Post details |
| `/chat` and `/chat/:id` | Conversations and direct messages |
| `/changePassword` | Change password |

The main application pages require authentication. Unknown paths show the guarded not-found page.

## Project structure

```text
src/app/
  core/       # Layouts, guards, interceptors, shared services, and socket events
  features/   # Authentication, timeline, profiles, post details, and chat
  shared/     # Reusable inputs, posts, comments, post creation, and skeleton cards
src/environments/  # Development and production backend URLs
public/            # Static assets and Firebase messaging service worker
```

## Production

```bash
npm run build
```

Output: `dist/social_app/browser`.
The backend URL is configured in `src/environments/environment.ts`. Configure the host to rewrite application routes to `/index.html` so direct links and page refreshes work.

## Render

Create a **Static Site** with these settings:

| Setting | Value |
| --- | --- |
| Branch | `master` |
| Root Directory | Leave empty |
| Build Command | `npm ci --include=dev --force && npm run build` |
| Publish Directory | `dist/social_app/browser` |
| Environment | `SKIP_INSTALL_DEPS=true` |
| Redirects/Rewrites | `/*` → `/index.html`, action **Rewrite** |

Use the backend integration and Google OAuth settings above for the deployed frontend origin.
