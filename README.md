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

Enquiries are saved in Supabase before the visitor receives confirmation. A Netlify scheduled function sends notifications through Resend, retrying failures every five minutes. Accepted emails are not proof of inbox delivery; monitor bounces and delivery in Resend. WhatsApp remains a user-confirmed fallback.

Before deploying this change:

1. Create a Supabase project and run `netlify/enquiries.sql` in its SQL editor. Confirm the `delete-expired-enquiries` cron job is active. It deletes database records older than 90 days daily, including undelivered ones. Restrict dashboard access, enable backups as appropriate, and set a separate retention policy for email copies and backups.
2. Verify a sending domain in Resend and create a restricted sending API key. Configure these **server-side** Netlify environment variables for Functions; never use a `VITE_` prefix or commit secrets:
   - `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (keep the service-role key secret).
   - `RESEND_API_KEY`, `ENQUIRY_FROM_EMAIL` (on the verified domain), and `ENQUIRY_TO_EMAIL`.
   - `ENQUIRY_HEALTH_TOKEN`: a long, unique secret used only for monitoring.
3. Configure an independent uptime monitor to request `https://YOUR-DOMAIN/.netlify/functions/enquiry-health` with `Authorization: Bearer YOUR-ENQUIRY-HEALTH-TOKEN` and alert an operator on a non-200 response or a timeout. It reports failure when the database is unavailable, email configuration is missing, the worker has not run for five minutes, or an unsent enquiry is older than 15 minutes. Store the token securely in the monitor; do not put it in the URL. Without this monitor, alerts are not configured.
4. Deploy to production and verify Netlify's deploy logs confirm the `/api/enquiry` rate-limit rule. Scheduled functions run automatically only on published production deploys. Send a real test enquiry with the owner's permission and verify the database record, email delivery, health monitor, and retry after a simulated email-provider failure. Netlify function logs contain failure diagnostics, not enquiry content.

The scheduled function handles up to one enquiry per minute. Resend idempotency keys reduce duplicate notifications for 24 hours, but retries after uncertain failures may still produce duplicates. Review Resend delivery events and monitor queue backlog. Requests are rate-limited per IP and include a honeypot, but these do not eliminate spam. `npm run dev` alone does not run Netlify Functions; use Netlify's local development tooling or deployed previews for end-to-end testing.

## Analytics and Search

Set these optional variables in Netlify under **Site configuration > Environment variables**:

- `VITE_GA_MEASUREMENT_ID`: Google Analytics 4 measurement ID.
- `VITE_GOOGLE_SITE_VERIFICATION`: Google Search Console verification token.
- `VITE_BING_SITE_VERIFICATION`: Bing Webmaster Tools verification token.

After setting verification tokens, deploy the site, verify ownership in each webmaster portal, and submit `https://ckglobals.com/sitemap.xml`.

## Content Integrity

Credibility content uses verified company scope and service facts. Add named clients, testimonials, certifications, or measured project results only after written approval to publish them.
