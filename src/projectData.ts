export type ProjectCategory = {
  slug: string
  number: string
  title: string
  countLabel: string
  description: string
  note?: string
  projects: {
    name: string
    type: string
    summary: string
    url?: string
  }[]
}

export const projectCategories: ProjectCategory[] = [
  {
    slug: 'enterprise-systems',
    number: '01',
    title: 'Enterprise Systems',
    countLabel: '6 projects',
    description: 'Production business systems and enterprise solutions.',
    projects: [
      { name: 'Spares Handover System', type: 'Operations', summary: 'A production system supporting structured spares handover workflows and reliable operational records.' },
      { name: 'Apex WMS Packing Station', type: 'Warehouse', summary: 'A focused packing-station experience designed for practical warehouse operations.' },
      { name: 'BMG Rejection Station', type: 'Quality control', summary: 'A business workflow for capturing and managing rejected warehouse items.' },
      { name: 'BMG Reporting System', type: 'Reporting', summary: 'Operational reporting software that turns business data into clear, useful information.' },
      { name: 'GPW Examination Paper Reporting', type: 'Reporting', summary: 'A reporting solution supporting examination paper production and operational visibility.' },
      { name: 'DSV Receiving and Putaway', type: 'Warehouse', summary: 'Warehouse functionality supporting receiving and putaway processes.' },
    ],
  },
  {
    slug: 'backend-api-integration',
    number: '02',
    title: 'Backend & API Integration',
    countLabel: '4 showcase entries',
    description: 'Backend services, integrations, APIs and data processing.',
    note: 'These are technical case-study views of existing work, not additional independent projects. Each entry focuses only on implemented features.',
    projects: [
      { name: 'BMG WMS API Integration', type: 'Integration', summary: 'A technical view of API integration work connecting warehouse workflows and business systems.' },
      { name: 'Apex WMS API Services', type: 'Backend services', summary: 'Backend service work supporting Apex warehouse operations and application communication.' },
      { name: 'Spares Handover Backend Services', type: 'Backend services', summary: 'Service-layer functionality supporting the Spares Handover System.' },
      { name: 'DSV Receiving / PreAdvice Integration', type: 'Data integration', summary: 'Integration work supporting receiving and pre-advice data flows.' },
    ],
  },
  {
    slug: 'web-applications',
    number: '03',
    title: 'Web Applications',
    countLabel: '4 projects',
    description: 'Independent applications and full-stack development.',
    projects: [
      { name: 'Guest House Management System', type: 'Full-stack application', summary: 'A practical application for managing guest-house operations and day-to-day information.' },
      { name: 'React Warehouse Management System', type: 'React application', summary: 'An independent warehouse management interface built around clear operational workflows.' },
      { name: 'Gym Management System', type: 'Management software', summary: 'A web application concept for managing gym members and everyday administration.', url: 'https://gymkoki.vercel.app/',},
      { name: 'Uniq Salon POS', type: 'Point of sale', summary: 'A focused point-of-sale application designed for a salon business.' },
    ],
  },]

export function getProjectCategory(slug: string | undefined) {
  return projectCategories.find((category) => category.slug === slug)
}
