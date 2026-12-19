# YK Web Solutions

A public React and Vite site for the YK Web Solutions studio. The service descriptions, project examples, sample testimonials, and pricing are maintained in `data.js`.

## Local development

1. Use the Node.js version in `.node-version` and run `npm ci`.
2. Run `npm run dev` to open the site, or `netlify dev --port 8889` for the local Netlify proxy.

## Netlify deployment

Use `npm run build` as the build command and `dist` as the publish directory. See `DEPLOY.md` for the enquiry form and deployment checks. This version does not include the original admin dashboard, authentication, or Supabase backend.
