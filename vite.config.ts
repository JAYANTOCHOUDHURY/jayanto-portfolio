import { localContact } from './server/local'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const configured = env.VITE_SITE_URL || (env.NETLIFY === 'true' && env.URL)
  const site = configured ? new URL(configured) : null
  if (site && !['https:', 'http:'].includes(site.protocol))
    throw Error('Use an HTTP(S) VITE_SITE_URL')
  const base = site ? site.origin + site.pathname.replace(/\/+$/, '') : ''
  return {
    base: './',
    plugins: [
      react(),
      localContact(env.GMAIL_APP_PASSWORD),
      tailwindcss(),
      {
        name: 'portfolio-metadata',
        transformIndexHtml(html) {
          if (!base) return html
          return html.replace(
            '<!-- public-url -->',
            [
              '<link rel="canonical" href="' + base + '/">',
              '<meta property="og:url" content="' + base + '/">',
              '<meta property="og:image" content="' + base + '/images/social.webp">',
              '<meta name="twitter:image" content="' + base + '/images/social.webp">',
            ].join('\n    '),
          )
        },
      },
    ],
  }
})
