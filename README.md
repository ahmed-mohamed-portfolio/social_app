# SocialApp

Angular 20 frontend with posts, profiles, real-time chat, Google sign-in, and push notifications.

[Live app](https://social-app-a0mn.onrender.com) · [Backend](https://socialmedia-backend-l68c.onrender.com)

## Run locally

Use the Node.js version in `.node-version`.

```bash
npm ci --force
npm start
```

Open `http://localhost:4200`. Start the backend on `http://localhost:3000`.
Development settings are in `src/environments/environment.development.ts`.
`--force` handles the current Angular/ngx-cookie-service dependency conflict.

## Production

```bash
npm run build
```

Output: `dist/social_app/browser`.
The backend URL is configured in `src/environments/environment.ts`.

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

The backend must support `GET /users/me`, authenticate Socket.IO via cookies,
and allow the frontend origin with credentials in HTTP and Socket.IO CORS.
Google sign-in requires the frontend origin and backend login redirect URI in the OAuth client settings.
