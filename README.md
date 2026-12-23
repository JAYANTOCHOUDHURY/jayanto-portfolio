# Jayanto Choudhury | DevOps engineering and cloud support

This portfolio leads with AWS infrastructure, Azure DevOps release automation and RideBasket. The 13 website case studies connect client delivery to hosting, troubleshooting and post-deployment checks. The homepage features nine projects. The searchable archive includes all 16.

## Run locally

1. Extract the ZIP. In VS Code, open the `jayanto-portfolio` folder containing `package.json`.
2. Install Node.js 22.12+ or 24 with npm.
3. Open a terminal in the project folder and run these commands.

```sh
npm install
npm run dev
```

Open the URL Vite prints, usually [http://localhost:5173](http://localhost:5173). Everything except actual email delivery is available without credentials. Stop the server with **Ctrl+C** before testing the production build.

```sh
npm run build
npm run preview
```

The build checks TypeScript and regenerates `dist/`. Preview normally runs at [http://localhost:4173](http://localhost:4173). Use a server to view the app. For a repeatable clean installation, use `npm ci` with the included lockfile.

## Your résumé

The supplied Word résumé is already in `public/Jayanto-Choudhury-Resume.docx`. To update it, replace that single file with another Word document with the same filename. Restart the dev server if needed. Rebuild and redeploy after changes. Both download buttons use the same file. Editing `dist/` directly will lose changes at the next build.

The résumé, email address and telephone number are public once you publish the site. The Word file is an unedited copy, including its original embedded links and document metadata.

## Set up direct Gmail delivery

Visitors enter their name, email address and message. **Send message** posts to `/api/contact` on this site. The server sends to `joychoudhury123dhn@gmail.com` through Gmail. The form never opens a mail application or a new page. The separate envelope link opens Gmail for visitors who prefer to use their own account. The telephone link uses `tel:+919110935278`.

### Local development and preview

1. Sign in to [Google Account Security](https://myaccount.google.com/security) as **joychoudhury123dhn@gmail.com** and enable 2-Step Verification.
2. Open [App Passwords](https://myaccount.google.com/apppasswords) and create one for this portfolio. Use the generated 16-character app password. Keep your normal Google password private. See [Google’s guide](https://support.google.com/accounts/answer/185833?hl=en) if your account lacks this option.
3. Make a file named `.env.local` next to `package.json`. On Windows PowerShell, use `Copy-Item .env.example .env.local` for the first setup. On macOS or Linux use `cp .env.example .env.local`.
4. Edit `.env.local` in VS Code and paste the private app password directly after the equals sign. The server strips spaces in grouped passwords.

```dotenv
GMAIL_APP_PASSWORD=
```

5. Save the file and restart `npm run dev` or `npm run preview`. Submit a short message from the contact section. Check the inbox and Spam folder. Use **Reply** to verify that Gmail addresses the response to the email entered on the form.

Never put a password in a variable beginning with `VITE_`, a React component, a ZIP shared with others or a Git commit. The included `.gitignore` excludes `.env.local`. Revoke an exposed password in Google Account and replace it in each environment.

### Publish from GitHub to Netlify

Use a deployment that runs the server function. Copying only `dist/` to a static host such as GitHub Pages leaves the contact endpoint unavailable.

1. Push the project source to your GitHub repository. Include `netlify.toml`, `netlify/functions/`, `server/`, `public/` and the lockfile. Check that `.env.local` and `node_modules/` are excluded.
2. Import the repository into Netlify. Use the folder containing `netlify.toml` as the site base, usually the repository root. If you pushed the outer folder, set the base to `jayanto-portfolio`.
3. The included configuration uses Node 22, runs `npm run build`, publishes `dist` and deploys `netlify/functions/contact.mjs` at `/api/contact`.
4. Add `GMAIL_APP_PASSWORD` in Netlify’s environment variables for the production context with Functions runtime access. Paste the value without quotes. Prefer a separate app password for production. No Netlify Forms configuration is required.
5. Optionally set the public build variable `VITE_SITE_URL` to the final HTTPS homepage. The Netlify site URL is used by default. This sets the canonical link and absolute social image links.
6. Deploy or redeploy after setting variables. Confirm that Netlify lists the contact function. Open the deployed site and test the contact form, résumé, telephone and [LinkedIn](https://www.linkedin.com/in/joyc7/) links, then refresh the archive at `#/projects`.

Netlify references include [Functions](https://docs.netlify.com/build/functions/overview/) and [function environment variables](https://docs.netlify.com/build/functions/environment-variables/).

### Form behaviour and troubleshooting

- The confirmation **Message sent successfully** appears only after SMTP accepts the configured recipient. Inbox placement can still depend on Gmail filtering. The page preserves the visitor’s message if it cannot confirm success.
- The sender and recipient are fixed to the portfolio account. The visitor’s address becomes Reply-To. The server sends plain text, checks the size and content, uses a hidden bot field and permits up to five send attempts per IP per ten minutes per running instance. Configure host-level controls if you need a limit shared across all instances.
- The application stores no message database. Email travels through the hosting provider and Gmail. The server keeps temporary rate-limit counters in memory.
- A 404 or an HTML reply at the endpoint suggests a missing function. A 503 indicates a missing or incorrectly sized app password. A 502 means the server could not confirm SMTP acceptance. Check the credential, Google account restrictions and outbound connectivity to Gmail SMTP on port 465. A 429 means the visitor should wait for the rate limit to clear.

## Project map

| Location | Purpose |
| --- | --- |
| `src/main.tsx`, `src/App.tsx` | React 19, Motion preferences, section links, archive and project dialog state |
| `src/components/Navigation.tsx`, `Common.tsx` | Header, mobile menu, progress, footer, links and shared UI |
| `src/components/Hero.tsx`, `Background.tsx` | Cloud illustration, introduction, career focus, skills, employment, credentials and education |
| `src/components/Projects.tsx` | Technical diagrams, gallery, filters, search and project dialogs |
| `src/components/Contact.tsx` | Form validation, submission, retry and confirmation |
| `src/data/profile.ts`, `src/data/projects.ts` | Profile and project content |
| `src/styles.css` | Tailwind CSS v4, typography, responsive layouts and motion |
| `index.html`, `vite.config.ts` | SEO metadata, structured data, local server, React and Tailwind plugins |
| `public/` | Résumé, JC mark, browser and touch icons, social image, robots file, cloud art and 13 screenshot pairs |
| `server/contact.mjs`, `server/local.ts` | Shared email handler and Vite server adapter |
| `netlify/functions/contact.mjs`, `netlify.toml` | Production endpoint and deployment settings |
| `scripts/`, `docs/` | Mail and browser checks, project sources and release notes |

Keep visible contact links in `src/data/profile.ts` consistent with the structured data in `index.html`. A change of receiving account also requires updating the mailbox in `server/contact.mjs`, the app password and the relevant tests. The site uses local Inter and Manrope fonts, Lucide icons and React Icons.

## Automated checks

Run the following after installing dependencies. The first command downloads the Chromium browser used for testing.

```sh
npx playwright install chromium
npm run build
npm test
```

The test suite uses simulated delivery and can run without a Gmail password. Use `CHROME_PATH` to specify an existing Chromium executable. See [QA notes](docs/qa.md) for test coverage and [project sources](docs/project-review.md) for the website review.
