import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas/index.js'
import {SECTIONS} from './sections.js'

const SINGLETONS = ['settings', 'page']

const structure = (S) =>
  S.list()
    .title('Content')
    .items([
      S.listItem().title('Home & About').id('settings').child(S.document().schemaType('settings').documentId('settings')),
      S.divider(),
      ...SECTIONS.map((s) =>
        S.listItem()
          .title(s.title)
          .id(s.key)
          .child(
            S.list()
              .title(s.title)
              .items([
                S.listItem().title('Heading & tabs').id(`page-${s.key}`).child(S.document().schemaType('page').documentId(`page-${s.key}`)),
                S.listItem()
                  .title('Entries')
                  .id(`entries-${s.key}`)
                  .child(
                    S.documentList()
                      .title(`${s.title} — entries`)
                      .schemaType('entry')
                      .filter('_type == "entry" && section == $s')
                      .params({s: s.key})
                      .defaultOrdering([{field: 'category', direction: 'asc'}, {field: 'order', direction: 'asc'}])
                      .initialValueTemplates([S.initialValueTemplateItem('entry-in-section', {section: s.key})]),
                  ),
              ]),
          ),
      ),
      S.divider(),
      S.documentTypeListItem('post').title('Blog'),
    ])

export default defineConfig({
  name: 'default',
  title: 'Nubras Samayeen',
  basePath: '/studio',
  projectId: '12fbxutl',
  dataset: 'production',
  plugins: [structureTool({structure}), visionTool({defaultApiVersion: '2025-01-01'})],
  schema: {
    types: schemaTypes,
    templates: (prev) => [
      ...prev.filter((t) => !SINGLETONS.includes(t.schemaType)),
      {
        id: 'entry-in-section',
        title: 'Entry',
        schemaType: 'entry',
        parameters: [{name: 'section', type: 'string'}],
        value: ({section}) => ({section, order: 1000}),
      },
    ],
  },
  document: {
    actions: (input, ctx) =>
      SINGLETONS.includes(ctx.schemaType) ? input.filter(({action}) => ['publish', 'discardChanges', 'restore'].includes(action)) : input,
    newDocumentOptions: (prev) => prev.filter((i) => !SINGLETONS.includes(i.templateId)),
  },
})
