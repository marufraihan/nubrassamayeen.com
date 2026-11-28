import {createClient} from '@sanity/client'
import {createImageUrlBuilder} from '@sanity/image-url'
import fs from 'node:fs'

export const projectId = '12fbxutl'
export const dataset = 'production'

const client = createClient({projectId, dataset, apiVersion: '2025-01-01', useCdn: false, perspective: 'published'})
const builder = createImageUrlBuilder({projectId, dataset})

// LOCAL_SEED=path lets the site build offline from an exported JSON file (used for testing only).
let seed = null
if (process.env.LOCAL_SEED) seed = JSON.parse(fs.readFileSync(process.env.LOCAL_SEED, 'utf8'))

let cache = null
async function all() {
  if (cache) return cache
  if (seed) {
    const byId = Object.fromEntries(seed.map((d) => [d._id, d]))
    cache = {
      settings: byId.settings || {},
      pages: seed.filter((d) => d._type === 'page'),
      entries: seed.filter((d) => d._type === 'entry' && !d.hidden).sort((a, b) => (a.order ?? 1e9) - (b.order ?? 1e9)),
      posts: seed.filter((d) => d._type === 'post'),
    }
    return cache
  }
  cache = await client.fetch(`{
    "settings": *[_id == "settings"][0]{..., "cvUrl": cv.asset->url},
    "pages": *[_type == "page"],
    "entries": *[_type == "entry" && hidden != true] | order(coalesce(order, 1e9) asc, _createdAt asc),
    "posts": *[_type == "post" && defined(slug.current)] | order(date desc)
  }`)
  return cache
}

export const getSettings = async () => (await all()).settings || {}
export const getPosts = async () => (await all()).posts || []

export async function getSection(key) {
  const {pages, entries} = await all()
  const page = pages.find((p) => p.key === key) || {}
  const list = entries.filter((e) => e.section === key)
  let tabs = page.tabs?.length ? [...page.tabs] : []
  // Any category used by an entry but missing from the tab list still gets a tab.
  for (const e of list) if (e.category && !tabs.includes(e.category)) tabs.push(e.category)
  return {page, tabs: tabs.map((name) => ({name, entries: list.filter((e) => e.category === name)}))}
}

export const img = (source, w, h) => {
  if (!source?.asset) return null
  let b = builder.image(source).auto('format').fit('max').width(w)
  if (h) b = b.height(h).fit('crop')
  return b.url()
}
