# C&K Global Solutions Website

Production website for C&K Global Solutions (OPC) Private Limited, built with React, TypeScript, Vite, and React Router.

## Development

```powershell
npm install
npm run dev
```

Quality checks:

```powershell
npm run build
npm run lint
npm run test:e2e
```

## Deployment

The project is configured for Netlify in `netlify.toml`. The SPA rewrite supports direct visits to routes such as `/services` and `/privacy`.

## Enquiry Delivery

FormSubmit delivers activated enquiries to `support@ckglobals.com`. The form includes service qualification, consent, a honeypot, and FormSubmit CAPTCHA configuration. WhatsApp is a user-confirmed prefilled chat because automatic delivery requires Meta Business API credentials.

## Analytics and Search

Set these optional variables in Netlify under **Site configuration > Environment variables**:

- `VITE_GA_MEASUREMENT_ID`: Google Analytics 4 measurement ID.
- `VITE_GOOGLE_SITE_VERIFICATION`: Google Search Console verification token.
- `VITE_BING_SITE_VERIFICATION`: Bing Webmaster Tools verification token.

After setting verification tokens, deploy the site, verify ownership in each webmaster portal, and submit `https://ckglobals.com/sitemap.xml`.

## Content Integrity

Credibility content uses verified company scope and service facts. Add named clients, testimonials, certifications, or measured project results only after written approval to publish them.
