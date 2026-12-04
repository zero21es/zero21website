// Fails if any platform docs link on the site does not answer 200, so a renamed or unpublished
// docs page is caught before deploy. Usage: npm run check:docs
import { createServer } from 'vite'

const vite = await createServer({
  appType: 'custom',
  server: { middlewareMode: true },
  optimizeDeps: { noDiscovery: true },
  logLevel: 'error',
})

let urls
try {
  const { docLinks, docUrl, architectureExplorerUrl } = await vite.ssrLoadModule('/src/data/platformDocs.ts')
  const { projects } = await vite.ssrLoadModule('/src/data/content.ts')
  const paths = ['/', ...docLinks.map((link) => link.path), ...projects.flatMap((project) => (project.docLinks ?? []).map((link) => link.path))]
  urls = [...new Set([architectureExplorerUrl, ...paths.map(docUrl)])]
} finally {
  await vite.close()
}

const results = await Promise.all(
  urls.map(async (url) => {
    try {
      const response = await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) })
      return { url, status: response.status }
    } catch (error) {
      return { url, status: error instanceof Error ? error.message : String(error) }
    }
  }),
)

const failures = results.filter(({ status }) => status !== 200)
for (const { url, status } of results) console.log(`${status === 200 ? 'ok  ' : 'FAIL'} ${status} ${url}`)

if (failures.length) {
  console.error(`\n${failures.length} of ${results.length} docs links failed.`)
  process.exit(1)
}
console.log(`\nAll ${results.length} docs links answered 200.`)
