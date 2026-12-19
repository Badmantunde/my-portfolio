import { absoluteUrl, allSitemapPaths } from '../src/lib/seo.ts'

/**
 * Tells Bing and other IndexNow engines that the site's pages changed. Run it by hand after a deploy is live:
 * npm run indexnow. Google does not use IndexNow; use Search Console for that.
 */
const key = '91bee33547697173012679b95180512c' // Public by design: engines check it against /<key>.txt.
const keyLocation = absoluteUrl(`/${key}.txt`)

const live = await fetch(keyLocation)
if (!live.ok || (await live.text()).trim() !== key) {
  throw new Error(`${keyLocation} is not live yet. Deploy first, then run this again.`)
}

const urlList = allSitemapPaths().map(absoluteUrl)
const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(keyLocation).host, key, keyLocation, urlList }),
})
if (!response.ok) throw new Error(`IndexNow rejected the submission: ${response.status} ${await response.text()}`)
console.log(`Submitted ${urlList.length} URLs (${response.status}).`)
