import { createFileRoute } from '@tanstack/react-router'
import { listAddons } from '@/lib/catalogue'
import Browse from '@/components/AddonCatalogue/Browse'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/addons/')({
  // The addons are prerendered (client navigation fetches /__data/addons.json); the connectors are fetched by the page
  loader: () => listAddons(),
  head: () => pageHead({ title: 'Addons: ready-made and from OpenAPI specs', description: 'One search for hundreds of ready-made Pikku addons and thousands of connectors: install an addon, or generate one from an OpenAPI spec.', path: '/addons' }),
  component: () => <Browse addons={Route.useLoaderData() as any} />,
})
