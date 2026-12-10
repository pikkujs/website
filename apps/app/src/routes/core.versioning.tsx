import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/versioning'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/versioning')({
  head: () => pageHead({ title: "Versioning in Pikku: change a contract without breaking callers", description: "Pikku records each function's input and output contract in versions.pikku.json. Keep getItem@v1 answering beside v2, pin running workflows to the version they started on, and fail CI on a changed published contract.", path: '/core/versioning' }),
  component: Page,
})
