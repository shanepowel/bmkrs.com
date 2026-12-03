import { defineArrayMember, defineField, defineType } from 'sanity';

/**
 * bmkrs content pages (services, AI, who we work with, company, work).
 * The shape mirrors client/src/content/bmk-types.ts so the site can render
 * Sanity content and the bundled fallback with the same template.
 */

const imageOptions = [
  { title: 'Person in VR headset', value: 'vr' },
  { title: 'Megaphone, yellow wall', value: 'megaphone' },
  { title: 'Loudspeakers, violet sky', value: 'speakers' },
  { title: 'Headphones, red jumper', value: 'headphones' },
  { title: '"What now?" road sign', value: 'whatNow' },
  { title: 'Violet data mesh', value: 'mesh' },
  { title: 'Portrait, orange jumper', value: 'portrait' },
  { title: 'Hands holding laptop', value: 'laptop' },
  { title: 'Team workshop, sticky notes', value: 'workshop' },
  { title: 'Work: Podcast Studio London site', value: 'workPsl' },
  { title: 'Work: Podcast Studio London site, phone', value: 'workPslMobile' },
  { title: 'Work: Kaizen Ed site', value: 'workKaizened' },
  { title: 'Work: Kaizen Ed site, phone', value: 'workKaizenedMobile' },
  { title: 'Work: EmberNest site', value: 'workEmbernest' },
  { title: 'Work: EmberNest site, phone', value: 'workEmbernestMobile' },
  { title: 'Work: Viralyz site', value: 'workViralyz' },
  { title: 'Work: Viralyz site, phone', value: 'workViralyzMobile' },
  { title: 'Work: FreelanceNearMe site', value: 'workFnm' },
  { title: 'Work: FreelanceNearMe site, phone', value: 'workFnmMobile' },
  { title: 'Work: OneScope site', value: 'workOnescope' },
];

const imageKey = (name: string, title = 'Image') =>
  defineField({ name, title, type: 'string', options: { list: imageOptions } });

const sectionHead = [
  defineField({ name: 'code', title: 'Section code', type: 'string', description: 'Small label, e.g. § 01' }),
  defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
  defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
];

const titleBody = (name: string, title: string, extra: ReturnType<typeof defineField>[] = []) =>
  defineArrayMember({
    name,
    title,
    type: 'object',
    fields: [
      defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
      defineField({ name: 'body', title: 'Body', type: 'text', rows: 3 }),
      ...extra,
    ],
  });

export const bmkGrid = defineType({
  name: 'bmkGrid',
  title: 'Card grid',
  type: 'object',
  fields: [
    ...sectionHead,
    defineField({ name: 'lead', title: 'Lead', type: 'text', rows: 2 }),
    defineField({ name: 'cols', title: 'Columns', type: 'number', options: { list: [2, 3] }, initialValue: 3 }),
    defineField({
      name: 'layout',
      title: 'Layout',
      type: 'string',
      description:
        'Cards (default), a list of full-width rows (reads better for menus of pages), or a showcase: big cover cards with filters built from each card\'s group, for portfolios.',
      options: {
        list: [
          { title: 'Cards', value: 'cards' },
          { title: 'List', value: 'list' },
          { title: 'Showcase', value: 'showcase' },
        ],
        layout: 'radio',
      },
    }),
    defineField({
      name: 'promo',
      title: 'Promo card (showcase only)',
      type: 'object',
      description: 'A card placed inside the showcase grid that opens the call form.',
      fields: [
        defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
        defineField({ name: 'title', title: 'Title', type: 'string' }),
        defineField({ name: 'body', title: 'Body', type: 'text', rows: 2 }),
        defineField({ name: 'label', title: 'Button label', type: 'string' }),
      ],
    }),
    defineField({
      name: 'items',
      title: 'Cards',
      type: 'array',
      of: [
        titleBody('gridItem', 'Card', [
          defineField({ name: 'code', title: 'Code', type: 'string' }),
          imageKey('image', 'Thumbnail'),
          defineField({ name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] }),
          defineField({ name: 'href', title: 'Link', type: 'string' }),
          defineField({ name: 'external', title: 'External link', type: 'boolean' }),
          defineField({
            name: 'group',
            title: 'Filter group (showcase only)',
            type: 'string',
            description: 'Cards with the same group share a filter, e.g. Our products or Client work.',
          }),
        ]),
      ],
    }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Card grid' }) },
});

export const bmkSteps = defineType({
  name: 'bmkSteps',
  title: 'Numbered steps',
  type: 'object',
  fields: [
    ...sectionHead,
    defineField({ name: 'lead', title: 'Lead', type: 'text', rows: 2 }),
    defineField({ name: 'items', title: 'Steps', type: 'array', of: [titleBody('step', 'Step')] }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Steps' }) },
});

export const bmkSplit = defineType({
  name: 'bmkSplit',
  title: 'Text and image',
  type: 'object',
  fields: [
    ...sectionHead,
    defineField({ name: 'paragraphs', title: 'Paragraphs', type: 'array', of: [{ type: 'text', rows: 3 }] }),
    imageKey('image'),
    defineField({ name: 'figLabel', title: 'Image label', type: 'string', description: 'e.g. FIG. 02 / VOICE' }),
    defineField({ name: 'listTitle', title: 'List title', type: 'string' }),
    defineField({ name: 'list', title: 'List', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'reverse', title: 'Image on the left', type: 'boolean' }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Text and image' }) },
});

export const bmkLedger = defineType({
  name: 'bmkLedger',
  title: 'Ledger (numbered rows)',
  type: 'object',
  fields: [
    ...sectionHead,
    defineField({ name: 'lead', title: 'Lead', type: 'text', rows: 2 }),
    defineField({ name: 'footnote', title: 'Footnote', type: 'string' }),
    defineField({
      name: 'items',
      title: 'Rows',
      type: 'array',
      of: [titleBody('ledgerRow', 'Row', [defineField({ name: 'meta', title: 'Result / meta', type: 'string' })])],
    }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Ledger' }) },
});

export const bmkCallout = defineType({
  name: 'bmkCallout',
  title: 'Callout banner',
  type: 'object',
  fields: [
    defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'body', title: 'Body', type: 'text', rows: 2 }),
    defineField({ name: 'href', title: 'Link', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'linkLabel', title: 'Link label', type: 'string' }),
    defineField({ name: 'external', title: 'External link', type: 'boolean' }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Callout' }) },
});

export const bmkStatement = defineType({
  name: 'bmkStatement',
  title: 'Big statement',
  type: 'object',
  fields: [
    defineField({ name: 'text', title: 'Text', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'accent', title: 'Coral accent text', type: 'string' }),
  ],
  preview: { select: { title: 'text' }, prepare: ({ title }) => ({ title, subtitle: 'Statement' }) },
});

export const bmkQuote = defineType({
  name: 'bmkQuote',
  title: 'Client quote',
  type: 'object',
  description: 'Words a client actually said, with their permission. Never write one on their behalf.',
  fields: [
    defineField({ name: 'text', title: 'Quote', type: 'text', rows: 3, validation: (r) => r.required() }),
    defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
    defineField({ name: 'role', title: 'Role and organisation', type: 'string', description: 'e.g. Founder, Podcast Studio London' }),
  ],
  preview: { select: { title: 'name', subtitle: 'text' } },
});

export const bmkFaq = defineType({
  name: 'bmkFaq',
  title: 'Questions',
  type: 'object',
  fields: [
    defineField({ name: 'code', title: 'Section code', type: 'string' }),
    defineField({ name: 'title', title: 'Title', type: 'string', validation: (r) => r.required() }),
    defineField({
      name: 'items',
      title: 'Questions',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'faqItem',
          type: 'object',
          fields: [
            defineField({ name: 'q', title: 'Question', type: 'string' }),
            defineField({ name: 'a', title: 'Answer', type: 'text', rows: 3 }),
          ],
          preview: { select: { title: 'q' } },
        }),
      ],
    }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Questions' }) },
});

export const bmkPeople = defineType({
  name: 'bmkPeople',
  title: 'People',
  type: 'object',
  fields: [
    ...sectionHead,
    defineField({ name: 'lead', title: 'Lead', type: 'text', rows: 2 }),
    defineField({
      name: 'items',
      title: 'People',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'person',
          type: 'object',
          fields: [
            defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'role', title: 'Role', type: 'string' }),
            defineField({ name: 'bio', title: 'Short bio', type: 'text', rows: 3 }),
            defineField({ name: 'focus', title: 'Focus areas', type: 'array', of: [{ type: 'string' }] }),
            defineField({ name: 'linkedin', title: 'LinkedIn URL', type: 'url' }),
            defineField({
              name: 'portrait',
              title: 'Portrait hair style',
              type: 'string',
              description: 'Hair shape for the illustrated, animated portrait.',
              options: {
                list: [
                  { title: 'Short crop', value: 'crop' },
                  { title: 'Side parting', value: 'side' },
                  { title: 'Wavy', value: 'wave' },
                  { title: 'Long', value: 'long' },
                  { title: 'Bun', value: 'bun' },
                ],
              },
            }),
          ],
          preview: { select: { title: 'name', subtitle: 'role' } },
        }),
      ],
    }),
    defineField({ name: 'note', title: 'Note under the cards', type: 'text', rows: 2 }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'People' }) },
});

export const bmkStats = defineType({
  name: 'bmkStats',
  title: 'Market stats',
  type: 'object',
  fields: [
    ...sectionHead,
    defineField({ name: 'lead', title: 'Lead', type: 'text', rows: 2 }),
    defineField({ name: 'footnote', title: 'Footnote', type: 'string', description: 'e.g. when the figures were last checked' }),
    defineField({
      name: 'items',
      title: 'Stats',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'stat',
          type: 'object',
          fields: [
            defineField({ name: 'value', title: 'Figure', type: 'string', description: 'e.g. 37%', validation: (r) => r.required() }),
            defineField({ name: 'label', title: 'What it means', type: 'text', rows: 2, validation: (r) => r.required() }),
            defineField({ name: 'source', title: 'Source and date', type: 'string', validation: (r) => r.required() }),
            defineField({ name: 'href', title: 'Source link', type: 'url' }),
          ],
          preview: { select: { title: 'value', subtitle: 'source' } },
        }),
      ],
    }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Market stats' }) },
});

export const bmkLinks = defineType({
  name: 'bmkLinks',
  title: 'Related links',
  type: 'object',
  fields: [
    ...sectionHead,
    defineField({
      name: 'items',
      title: 'Links',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'linkItem',
          type: 'object',
          fields: [
            defineField({ name: 'label', title: 'Label', type: 'string' }),
            defineField({ name: 'href', title: 'Link', type: 'string' }),
            defineField({ name: 'desc', title: 'Description', type: 'string' }),
            defineField({ name: 'external', title: 'External link', type: 'boolean' }),
          ],
          preview: { select: { title: 'label', subtitle: 'href' } },
        }),
      ],
    }),
  ],
  preview: { select: { title: 'title' }, prepare: ({ title }) => ({ title, subtitle: 'Links' }) },
});

export const bmkPage = defineType({
  name: 'bmkPage',
  title: 'Page',
  type: 'document',
  groups: [
    { name: 'hero', title: 'Hero', default: true },
    { name: 'content', title: 'Sections' },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'pageId',
      title: 'Page ID',
      type: 'string',
      description: 'Fixed key the site uses to find this page. Do not change.',
      readOnly: true,
      validation: (r) => r.required(),
    }),
    defineField({ name: 'path', title: 'URL path', type: 'string', readOnly: true }),
    defineField({
      name: 'style',
      title: 'Page style',
      type: 'string',
      group: 'hero',
      description: 'Leave empty to use the style set in code.',
      options: { list: [
        { title: 'Data (AI pages: figures and charts)', value: 'data' },
        { title: 'People (About: led by the team)', value: 'people' },
        { title: 'Portfolio (services and work: screenshots)', value: 'portfolio' },
      ] },
    }),
    defineField({ name: 'metaTitle', title: 'Meta title', type: 'string', group: 'seo' }),
    defineField({ name: 'metaDescription', title: 'Meta description', type: 'text', rows: 3, group: 'seo' }),
    defineField({
      name: 'hero',
      title: 'Hero',
      type: 'object',
      group: 'hero',
      fields: [
        defineField({ name: 'code', title: 'Code', type: 'string' }),
        defineField({ name: 'eyebrow', title: 'Eyebrow', type: 'string' }),
        defineField({ name: 'title', title: 'Headline', type: 'string', validation: (r) => r.required() }),
        defineField({ name: 'accent', title: 'Coral second line', type: 'string' }),
        defineField({ name: 'lead', title: 'Lead', type: 'text', rows: 3 }),
        imageKey('image'),
        defineField({
          name: 'visual',
          title: 'Drawn visual (replaces the image)',
          type: 'string',
          description: 'Leave empty to use the visual set in code, if any.',
          options: { list: ['readout', 'costBars', 'pipeline', 'team', 'mosaic'] },
        }),
        defineField({ name: 'figLabel', title: 'Image label', type: 'string' }),
        defineField({
          name: 'primaryCta',
          title: 'Primary button',
          type: 'object',
          fields: [
            defineField({ name: 'label', type: 'string' }),
            defineField({ name: 'href', type: 'string' }),
          ],
        }),
        defineField({
          name: 'secondaryCta',
          title: 'Secondary button',
          type: 'object',
          fields: [
            defineField({ name: 'label', type: 'string' }),
            defineField({ name: 'href', type: 'string' }),
            defineField({ name: 'external', type: 'boolean' }),
          ],
        }),
        defineField({
          name: 'facts',
          title: 'Fact strip',
          type: 'array',
          of: [
            defineArrayMember({
              name: 'fact',
              type: 'object',
              fields: [
                defineField({ name: 'label', type: 'string' }),
                defineField({ name: 'value', type: 'string' }),
              ],
              preview: { select: { title: 'label', subtitle: 'value' } },
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: 'blocks',
      title: 'Sections',
      type: 'array',
      group: 'content',
      of: [
        { type: 'bmkGrid' },
        { type: 'bmkSteps' },
        { type: 'bmkSplit' },
        { type: 'bmkLedger' },
        { type: 'bmkCallout' },
        { type: 'bmkStatement' },
        { type: 'bmkQuote' },
        { type: 'bmkFaq' },
        { type: 'bmkLinks' },
        { type: 'bmkPeople' },
        { type: 'bmkStats' },
      ],
    }),
    defineField({
      name: 'cta',
      title: 'Closing call to action',
      type: 'object',
      group: 'content',
      fields: [
        defineField({ name: 'title', title: 'Outline line', type: 'string' }),
        defineField({ name: 'accent', title: 'Coral line', type: 'string' }),
        defineField({ name: 'lead', title: 'Lead', type: 'text', rows: 2 }),
        defineField({ name: 'label', title: 'Button label', type: 'string' }),
        defineField({ name: 'serviceType', title: 'Enquiry type', type: 'string' }),
      ],
    }),
  ],
  preview: {
    select: { title: 'hero.title', subtitle: 'path' },
  },
});

export const bmkPageTypes = [bmkGrid, bmkSteps, bmkSplit, bmkLedger, bmkCallout, bmkStatement, bmkQuote, bmkFaq, bmkLinks, bmkPeople, bmkStats, bmkPage];
