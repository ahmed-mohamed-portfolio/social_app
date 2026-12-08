# backend
https://documenter.getpostman.com/view/5709532/2sA3JT4Jzs#1144f8eb-27f9-4fe9-9376-5b5da1d555d7

# SocialApp
This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.1.

## Deploy to Render

This repository is an Angular frontend. Deploy it as a **Static Site**.

Production uses `https://socialmedia-backend-l68c.onrender.com`, configured as
`baseUrl` in `src/environments/environment.ts` without a trailing slash. Update
this value if the backend URL changes. Local development uses
`src/environments/environment.development.ts` and connects to
`http://localhost:3000`.

Push the changes to GitHub, then choose **New > Static Site** in Render and connect
this repository with these settings:

| Setting | Value |
| --- | --- |
| Branch | `master` |
| Root Directory | Leave empty |
| Build Command | `npm ci --include=dev && npm run build` |
| Publish Directory | `dist/social_app/browser` |

Set the environment variable `SKIP_INSTALL_DEPS=true` so the build command handles
dependency installation. Node.js is pinned in `.node-version`.

In **Redirects/Rewrites**, add `/*` to `/index.html` with action **Rewrite** so
refreshing Angular routes works. No start command is needed for a Static Site.

Alternatively, create a Render Blueprint from the included `render.yaml`, which
defines the same build settings and rewrite.

Configure your backend's HTTP and Socket.IO CORS settings to allow the deployed
frontend origin. The app uses cookies, so allow credentials and configure the
backend cookies for HTTPS and cross-site use where required. If using Google
sign-in, add the deployed frontend origin to the OAuth client's authorized
JavaScript origins.

The navbar loads the signed-in user's profile from `GET /users/me` using the
backend session cookie. The Socket.IO server must also authenticate the
`accessToken` cookie from its handshake request. Deploy these backend changes
before deploying the frontend; frontend JavaScript cannot read cookies belonging
to the separate backend domain.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
