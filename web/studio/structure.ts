import type { StructureResolver } from 'sanity/structure';

// Pages first (grouped by site section), then insights.
// Each group is a GROQ filter on the page path, so new pages land in the right
// group without changing this file. "Company" catches anything not matched above it.
const engagementPaths = ['/services/sprint', '/services/build', '/services/crew'];

const groups: { title: string; filter: string; params?: Record<string, unknown> }[] = [
  {
    title: 'Ways to start (Sprint, Build, Crew)',
    filter: '_type == "bmkPage" && path in $paths',
    params: { paths: engagementPaths },
  },
  {
    title: 'What we do',
    filter: '_type == "bmkPage" && path match "/services*" && !(path in $paths)',
    params: { paths: engagementPaths },
  },
  { title: 'AI', filter: '_type == "bmkPage" && path match "/ai*"' },
  { title: 'Who we work with', filter: '_type == "bmkPage" && path match "/for*"' },
  {
    title: 'Our work and case studies',
    filter: '_type == "bmkPage" && (path match "/our-work*" || path == "/case-studies")',
  },
  {
    title: 'Company',
    filter:
      '_type == "bmkPage" && !(path match "/services*") && !(path match "/ai*") && !(path match "/for*") && !(path match "/our-work*") && path != "/case-studies"',
  },
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title('bmkrs content')
    .items([
      ...groups.map((g) =>
        S.listItem()
          .title(g.title)
          .child(
            S.documentList()
              .title(g.title)
              .schemaType('bmkPage')
              .filter(g.filter)
              .params(g.params ?? {})
              .defaultOrdering([{ field: 'path', direction: 'asc' }]),
          ),
      ),
      S.divider(),
      S.documentTypeListItem('bmkPage').title('All pages'),
      S.documentTypeListItem('insight').title('Insights'),
    ]);
