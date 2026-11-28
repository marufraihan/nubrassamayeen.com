import fs from 'node:fs'
import E from './entries.mjs'
const A = {
  slides: ['4144e7871ddbd5e044349831b8acff0537a7cec7-2048x1536-jpg','a41cfc372fabd8467954f3c8b514d8735c02ada4-2048x1536-jpg','a2ec044f30c4b1c7dff3b3353d53b94e112dc0ae-2048x1536-jpg','0672cca63ba862816cd5a6a7cee9e4dd54b0310f-1536x2048-jpg','963f3e38f0cb6dcba747265007352a5263cd9cc1-1536x2048-jpg','907161caf0e4d6667a5121bda1e8bed4f0059a9f-1536x2048-jpg'].map(x=>'image-'+x),
  profile: 'image-3a29799e3059acb0f2c3e4c8bdad4380c1a4de83-1500x2000-jpg',
  cv: 'file-de89834c0a6a8c66ffdc8997f3a3266afb97de15-pdf',
}
let k = 0; const key = () => 'k' + (++k).toString(36).padStart(4, '0')
const block = (text) => ({_type: 'block', _key: key(), style: 'normal', markDefs: [], children: [{_type: 'span', _key: key(), text, marks: []}]})
const about = fs.readFileSync(new URL('./about.txt', import.meta.url), 'utf8').split('\n\nContact')[0].replace(/^About\n\n/, '').split('\n\n').map(s=>s.trim()).filter(Boolean)
const docs = []
docs.push({
  _id: 'settings', _type: 'settings',
  name: 'Nubras Samayeen',
  seoDescription: 'Nubras Samayeen — architect, urban designer and scholar of landscape architecture. Ph.D. candidate, University of Illinois Urbana-Champaign.',
  footer: '© 2023 by Nubras Samayeen',
  intro: 'is a Ph.D. candidate in the joint program of Landscape Architecture and Architecture with a minor in heritage at the University of Illinois, Urbana-Champaign.',
  profileImage: {_type: 'image', asset: {_type: 'reference', _ref: A.profile}},
  slides: A.slides.map((r) => ({_type: 'image', _key: key(), asset: {_type: 'reference', _ref: r}})),
  about: about.map(block),
  email: 'samayee2@illinois.edu',
  phone: '+1 647 564 5959',
  links: [
    ['LinkedIn', 'https://www.linkedin.com/in/samayeen/'],
    ['Academia.edu', 'https://coll-serv.academia.edu/NubrasSamayeen'],
    ['ResearchGate', 'https://www.researchgate.net/profile/Nubras-Samayeen'],
    ['Unit for Criticism, Illinois', 'https://criticism.illinois.edu/spotlight/student/nubras-samayeen'],
    ['Illinois blog', 'https://publish.illinois.edu/nubrassamayeen/2018/11/05/hello-world/'],
  ].map(([label, url]) => ({_type: 'object', _key: key(), label, url})),
  cv: {_type: 'file', asset: {_type: 'reference', _ref: A.cv}},
})
const pages = {
  academic: ['Academic Engagements', ['Teaching', 'Invited Speaker', 'Guest Critic', 'Services', 'Affiliation', 'Research']],
  designworks: ['Design Works', ['Architecture', 'Urban Design', 'Photography']],
  publications: ['Publications', ['Book Chapter', 'News Paper', 'Journal', 'Other Writing']],
  professional: ['Professional Experience', ['Practice']],
  achievements: ['Achievements', ['Awards', 'Grants', 'Honors', 'Design Awards']],
  exhibitions: ['Exhibitions', ['Exhibitions']],
  education: ['Education', ['Degrees', 'Workshops & Summer Schools']],
}
for (const [kk, [title, tabs]] of Object.entries(pages)) {
  docs.push({_id: 'page-' + kk, _type: 'page', key: kk, title, tabs})
  for (const e of E.filter((x) => x.section === kk)) if (!tabs.includes(e.category)) throw new Error('bad cat ' + e.category)
}
E.forEach((e, i) => {
  const d = {_id: 'entry-' + String(i + 1).padStart(3, '0'), _type: 'entry', section: e.section, category: e.category, title: e.title, order: e.order, hidden: false}
  if (e.year) d.year = e.year
  if (e.details) d.details = e.details
  if (e.link) d.link = e.link
  docs.push(d)
})
fs.writeFileSync(new URL('./seed.json', import.meta.url), JSON.stringify(docs))
console.log(docs.length, 'docs', JSON.stringify(docs).length, 'bytes')
