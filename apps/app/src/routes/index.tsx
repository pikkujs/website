import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/index'
import { pageHead, SITE } from '@/lib/seo'

export const Route = createFileRoute('/')({
  head: () => pageHead({ title: 'Pikku: the full-stack TypeScript platform', description: 'Pikku is the full-stack TypeScript platform for the agentic era: one typed function, checked the same way, called from your web, desktop and mobile apps, HTTP, queues, agents and workflows, shipped as one binary or to the cloud.', path: '/',
    jsonLd: { '@graph': [
      { '@type': 'Organization', '@id': SITE + '/#org', name: 'Pikku', url: SITE, logo: SITE + '/img/pikku.png', sameAs: ['https://github.com/pikkujs/pikku'] },
      { '@type': 'WebSite', '@id': SITE + '/#site', url: SITE, name: 'Pikku', publisher: { '@id': SITE + '/#org' } },
      { '@type': 'SoftwareSourceCode', name: 'Pikku', url: SITE, codeRepository: 'https://github.com/pikkujs/pikku', programmingLanguage: 'TypeScript', license: 'https://opensource.org/licenses/MIT', author: { '@id': SITE + '/#org' } },
    ] } }),
  component: Page,
})
