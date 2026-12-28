// Після `vite build`: статичний HTML для кожного маршруту + 404.html, sitemap, robots.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const serverDir = resolve(root, 'dist-ssr')
const { render, PAGES, NOT_FOUND_META, SITE } = await import(pathToFileURL(resolve(serverDir, 'entry-server.js')).href)

const template = await readFile(resolve(dist, 'index.html'), 'utf8')
const escape = (value) => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const absolute = (path) => `${SITE.url}${path === '/' ? '/' : `${path}/`}`

function page(meta, { indexable }) {
  const tags = indexable
    ? [
        `<link rel="canonical" href="${absolute(meta.path)}" />`,
        `<meta property="og:type" content="website" />`,
        `<meta property="og:locale" content="it_IT" />`,
        `<meta property="og:title" content="${escape(meta.title)}" />`,
        `<meta property="og:description" content="${escape(meta.description)}" />`,
        `<meta property="og:url" content="${absolute(meta.path)}" />`,
      ]
    : ['<meta name="robots" content="noindex" />']

  return template
    .replace(/<title>.*?<\/title>/, () => `<title>${escape(meta.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, (_, a, b) => a + escape(meta.description) + b)
    .replace('</head>', () => `  ${tags.join('\n    ')}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${render(meta.path)}</div>`)
}

for (const meta of PAGES) {
  const file = resolve(dist, `.${meta.path}`, 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, page(meta, { indexable: true }))
}
await writeFile(resolve(dist, '404.html'), page(NOT_FOUND_META, { indexable: false }))

const urls = PAGES.map((meta) => `  <url><loc>${absolute(meta.path)}</loc></url>`).join('\n')
await writeFile(resolve(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(resolve(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`)

await rm(serverDir, { recursive: true, force: true })
console.log(`Prerendered ${PAGES.length} pages + 404`)
