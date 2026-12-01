# TMC feedback preview

Public URL: https://tmc-feedback-demo.netlify.app/

Separate static website for TMC restaurant feedback. The existing menu website is unchanged.

- Thumbs up opens `dist/google-review-demo.html`, an explicitly labelled placeholder. Replace links in all three HTML pages and the like-button destination in `dist/app.js` when the real Google review URL is provided.
- Thumbs down opens a private feedback form. Customers can also open this form from the home page.
- The home, private feedback, and confirmation screens omit the additional public-review section. The thumbs-up button still opens the review placeholder.
- Green and red accents match the TMC logo.
- Netlify Forms stores submissions privately. A `submission_created` email hook is configured for the restaurant’s privately configured recipient with subject **New TMC private feedback**.
- Netlify filters submissions for spam. Only verified submissions trigger email notifications; review the Spam view periodically.
- The form includes an invisible honeypot, length limits, required-field validation, safe text rendering, pending-submit state, and retry on errors. No analytics or local storage.
- Customer contact is optional. Do not request sensitive information.

## Preview

Run `python3 -m http.server 5190 --bind 127.0.0.1 --directory dist` from this directory and open http://127.0.0.1:5190. Real form delivery requires the Netlify deployment; the plain local server does not handle POST requests.

## Deploy

Link your Netlify project locally with `netlify link`.

Use Node 22+ and a logged-in Netlify CLI:

```sh
netlify deploy --dir dist --no-build --prod
```

The site has form detection enabled (`processing_settings.ignore_html_forms=false`). `netlify.toml` supplies security headers. There are no credentials in these files. Email settings are private Netlify configuration.

Manage submissions and email notifications in your Netlify project’s Forms tab.

## Validation

Install the optional browser test dependency with `npm install`. Start the preview server, then run `npm test` (Google Chrome must be installed).

`checks/feedback.cjs` exercises mobile overflow, navigation, required/whitespace validation, failed-submit recovery, safe rendering of markup as text, reset, and direct private-form links. Browser checks passed on Chrome at 390px and 1280px.

A labelled setup test was accepted on the published website. Netlify initially classified it as spam; it was manually marked verified via the API. Email hook is enabled without pending recipient confirmation. Inbox delivery has not been independently confirmed.

`TMC-Feedback-QR.png` encodes the public URL and was decoded independently to verify it. This is a preview QR: the Google review URL remains a placeholder.
