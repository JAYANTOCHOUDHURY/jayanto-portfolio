# Release checks

The December 2026 revision was checked locally with Node.js 24 and headless Chromium.

## Browser and layout

- Development server, production build and local preview ran successfully. The project archive and direct section links survived reloads.
- The tested widths in CSS pixels were 320, 360, 375, 390, 430, 540, 640, 768, 820, 912, 1024, 1080, 1280, 1366, 1440, 1920 and 2560. The tested containers had no horizontal overflow.
- Both résumé downloads matched the supplied Word file byte for byte. The telephone, Gmail and LinkedIn links were checked for the exact target at every rendered occurrence.
- Tested all 16 dialogs, focus restoration, Escape, mobile navigation, filters, empty results, contact validation, scroll reveals and reduced motion. The archive contains 13 distinct website links and all thumbnail images decoded.
- The selected axe WCAG A/AA checks reported no violations on the home, archive, project dialog and phone views. No unexpected console errors were detected. Hardware devices and Safari were outside this Chromium test.
- A mobile Lighthouse 12.8.2 simulation against the optimized local build returned 92 performance, 100 accessibility, 100 best practices and 100 SEO. Results vary by environment. Browser automation and these checks do not establish full accessibility conformance.

## Contact

- Tested malformed requests, field validation, missing configuration, rate limiting, fixed recipient, Reply-To, SMTP acceptance, rejection and connection failure. The automated browser test preserved typed text on an unsuccessful response, retried and confirmed success on the same URL.
- An additional mobile browser test submitted the form through both local Vite servers to a temporary local TLS mail server. It checked the message, recipient, Reply-To and inline confirmation. This test used test credentials and a loopback server.
- Live Gmail authentication, inbox placement, outbound mail access on the final host and a public Netlify deployment require owner configuration. The archive includes no credentials. Use the checklist in the README.

## External links

All 13 requested website homepages were opened and captured in the original review. Their contents can change. The GitHub profile and property plugin source were accessible during review. The LinkedIn link uses the exact supplied URL. The AWS portal allows a visitor to check the credential ID. This release does not assert independent issuer verification.
