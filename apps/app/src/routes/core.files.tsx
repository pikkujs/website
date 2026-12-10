import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/files'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/files')({
  head: () => pageHead({ title: 'Pikku files: uploads, signed URLs and storage', description: 'File storage in Pikku: buckets declared in pikku.config.json, signed upload and download URLs from your functions, and files kept on disk, in S3 or in Backblaze B2.', path: '/core/files' }),
  component: Page,
})
