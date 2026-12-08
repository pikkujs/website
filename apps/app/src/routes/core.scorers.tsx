import { createFileRoute } from '@tanstack/react-router'
import Page from '@/views/core/scorers'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/core/scorers')({
  head: () => pageHead({ title: "Scorers and judges in Pikku: grade your agents' answers", description: "Grade finished agent runs with plain code or a judge model. Pikku samples live runs onto a queue so grading never slows the answer, saves each grade with the run, and lets a scenario grade a run against the right answer.", path: '/core/scorers' }),
  component: Page,
})
