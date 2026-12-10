# Mega Project

A React-based publishing application built with Vite, React Router, Redux Toolkit, and Appwrite. Users can create an account, sign in, browse published posts, and manage post content with featured images.

## Tech stack

- **Frontend:** React 19, Vite 7
- **Routing:** React Router
- **State management:** Redux Toolkit and React Redux
- **Forms:** React Hook Form
- **Backend services:** Appwrite Account, Databases, and Storage
- **Styling:** Tailwind CSS 4

## Getting started

### Requirements

- Node.js 20.19+ or 22.12+
- npm
- An Appwrite project with an Account service, database collection, and storage bucket configured

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a local `.env` file in the project root using `.env.example` as the template.

| Variable | Purpose |
| --- | --- |
| `VITE_APPWRITE_URL` | Appwrite API endpoint |
| `VITE_PROJECT_ID` | Appwrite project ID |
| `VITE_DATABASE_ID` | Database containing post documents |
| `VITE_COLLECTION_ID` | Collection containing posts |
| `VITE_BUCKET_ID` | Storage bucket for featured images |

These values are exposed to the browser by Vite. Never put Appwrite server API keys or other privileged secrets in `VITE_*` variables.

### Run locally

```bash
npm run dev
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint |

## Main application routes

| Route | Purpose |
| --- | --- |
| `/` | Home page |
| `/login` | Sign in |
| `/signup` | Create an account |
| `/all-posts` | Browse active posts |
| `/add-post` | Create a post |
| `/edit-post/:slug` | Edit a post |
| `/post/:slug` | View a post |

Authentication-gated routes are wrapped with the app's `AuthLayout` component.

## Appwrite data model

The post service expects a collection with fields matching the post payload:

- `title`
- `content`
- `featuredImage`
- `status`
- `userId`

Post documents use the post slug as their document ID when creating a post. Featured image files are stored in the configured Appwrite bucket.

Configure collection and bucket permissions in Appwrite for the operations your application allows. Keep write permissions restricted to authenticated users and enforce ownership checks for edits and deletes.

## Project structure

```text
src/
  appwrite/       # Appwrite authentication and post services
  components/     # Shared UI, forms, and page components
  conf/           # Environment configuration
  futter/         # Footer component
  store/          # Redux store and authentication slice
  App.jsx         # Session bootstrap and shared layout
  main.jsx        # Router and application entry point
```

## Deployment

Build the static site with `npm run build` and deploy the generated `dist/` directory to a static hosting provider. Configure the same `VITE_*` environment variables in the hosting provider before building. For client-side routes, configure the host to rewrite unknown paths to `index.html`.

## Notes

- The Appwrite endpoint, project ID, database ID, collection ID, and bucket ID are client configuration, not server secrets.
- A successful frontend build does not verify Appwrite permissions or live backend connectivity. Test authentication, post CRUD, and image uploads against your configured Appwrite project before release.
