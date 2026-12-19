# Deploy YK Web Solutions on Netlify

The site builds with `npm run build` and publishes `dist`. Vite generates the canonical tags, `robots.txt`, and `sitemap.xml` from the Netlify site URL. Set `VITE_SITE_URL` only if you need to override that URL.

The enquiry form uses Netlify Forms. Its static definition in `index.html` must stay in sync with the form in `App.jsx`. Once a deploy has registered the `enquiry` form, submissions appear in the project's Forms tab. Local rendering does not verify delivery.

## Preview checks

- Open the homepage and check the section links at desktop and mobile widths.
- Choose a pricing package and check that the enquiry form selects it.
- Send a test enquiry from the deployed site and confirm it appears under `enquiry` in Netlify Forms.
- Verify that `/robots.txt` and `/sitemap.xml` use the expected production domain.
- Verify the project examples, sample testimonials, and pricing before promoting the preview to production.
