import {SECTIONS} from '../sections.js'

const sectionOptions = SECTIONS.map((s) => ({title: s.title, value: s.key}))

export const settings = {
  name: 'settings',
  title: 'Home & About',
  type: 'document',
  groups: [
    {name: 'home', title: 'Home', default: true},
    {name: 'about', title: 'About & Contact'},
    {name: 'site', title: 'Site'},
  ],
  fields: [
    {name: 'name', title: 'Name', type: 'string', group: 'site', validation: (r) => r.required()},
    {name: 'seoDescription', title: 'Search engine description', type: 'text', rows: 2, group: 'site'},
    {name: 'footer', title: 'Footer text', type: 'string', group: 'site'},
    {name: 'profileImage', title: 'Profile photo', type: 'image', options: {hotspot: true}, group: 'home'},
    {name: 'intro', title: 'Short bio (home page)', type: 'text', rows: 3, group: 'home'},
    {
      name: 'slides',
      title: 'Slideshow photos',
      type: 'array',
      group: 'home',
      of: [{type: 'image', options: {hotspot: true}, fields: [{name: 'alt', title: 'Description', type: 'string'}]}],
      options: {layout: 'grid'},
    },
    {name: 'about', title: 'About text', type: 'array', of: [{type: 'block'}], group: 'about'},
    {name: 'email', title: 'Email', type: 'string', group: 'about'},
    {name: 'phone', title: 'Phone', type: 'string', group: 'about'},
    {
      name: 'links',
      title: 'Links',
      type: 'array',
      group: 'about',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'label', type: 'string'},
            {name: 'url', type: 'url', validation: (r) => r.uri({scheme: ['http', 'https', 'mailto']})},
          ],
          preview: {select: {title: 'label', subtitle: 'url'}},
        },
      ],
    },
    {name: 'cv', title: 'CV (PDF)', type: 'file', options: {accept: 'application/pdf'}, group: 'about'},
  ],
  preview: {prepare: () => ({title: 'Home & About'})},
}

export const page = {
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    {name: 'key', title: 'Page', type: 'string', options: {list: sectionOptions}, readOnly: true},
    {name: 'title', title: 'Heading', type: 'string'},
    {name: 'intro', title: 'Intro text (optional)', type: 'text', rows: 3},
    {
      name: 'tabs',
      title: 'Tabs (in order)',
      description: 'Each tab shows the entries whose Category matches its name exactly. A tab with no entries shows “To be updated soon”.',
      type: 'array',
      of: [{type: 'string'}],
    },
  ],
  preview: {select: {title: 'title'}},
}

export const entry = {
  name: 'entry',
  title: 'Entry',
  type: 'document',
  orderings: [{title: 'Manual order', name: 'order', by: [{field: 'order', direction: 'asc'}]}],
  fields: [
    {name: 'section', title: 'Page', type: 'string', options: {list: sectionOptions}, validation: (r) => r.required()},
    {name: 'category', title: 'Category (tab)', type: 'string', description: 'Must match a tab name on that page, e.g. “Teaching” or “Journal”.', validation: (r) => r.required()},
    {name: 'year', title: 'Year / date', type: 'string'},
    {name: 'title', title: 'Title', type: 'string', validation: (r) => r.required()},
    {name: 'details', title: 'Details', type: 'text', rows: 3},
    {name: 'link', title: 'Link', type: 'url', validation: (r) => r.uri({scheme: ['http', 'https']})},
    {name: 'image', title: 'Image (optional)', type: 'image', options: {hotspot: true}},
    {name: 'order', title: 'Order', type: 'number', description: 'Lower numbers show first.'},
    {name: 'hidden', title: 'Hide on website', type: 'boolean', initialValue: false},
  ],
  preview: {
    select: {title: 'title', year: 'year', category: 'category', media: 'image'},
    prepare: ({title, year, category, media}) => ({title, subtitle: [category, year].filter(Boolean).join(' · '), media}),
  },
}

export const post = {
  name: 'post',
  title: 'Blog post',
  type: 'document',
  fields: [
    {name: 'title', type: 'string', validation: (r) => r.required()},
    {name: 'slug', type: 'slug', options: {source: 'title'}, validation: (r) => r.required()},
    {name: 'date', type: 'date', initialValue: () => new Date().toISOString().slice(0, 10)},
    {name: 'cover', title: 'Cover image', type: 'image', options: {hotspot: true}},
    {name: 'excerpt', type: 'text', rows: 2},
    {
      name: 'body',
      type: 'array',
      of: [{type: 'block'}, {type: 'image', options: {hotspot: true}, fields: [{name: 'caption', type: 'string'}]}],
    },
  ],
  orderings: [{title: 'Newest', name: 'date', by: [{field: 'date', direction: 'desc'}]}],
  preview: {select: {title: 'title', subtitle: 'date', media: 'cover'}},
}

export const schemaTypes = [settings, page, entry, post]
