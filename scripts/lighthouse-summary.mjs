// Prints a Markdown table of Lighthouse scores per page from .lighthouse/reports.
// In GitHub Actions it also writes the table to the job summary.
import { appendFileSync, readFileSync } from 'node:fs'

const manifest = JSON.parse(
  readFileSync('.lighthouse/reports/manifest.json', 'utf8')
)
const categories = [
  ['performance', 'Performance', 85],
  ['accessibility', 'Accessibility', 95],
  ['best-practices', 'Best practices', 95],
  ['seo', 'SEO', 95],
]

const cell = (score, min) => {
  const value = Math.round(score * 100)
  return value >= min ? `${value}` : `**${value}** ❌`
}

const rows = manifest
  .filter((run) => run.isRepresentativeRun)
  .map((run) => {
    const page = new URL(run.url).pathname.replace('/work-portfolio', '')
    const scores = categories.map(([key, , min]) => cell(run.summary[key], min))
    return `| \`${page}\` | ${scores.join(' | ')} |`
  })

const table = [
  '## Lighthouse scores',
  '',
  `| Page | ${categories.map(([, label, min]) => `${label} (≥ ${min})`).join(' | ')} |`,
  `| --- | ${categories.map(() => '---').join(' | ')} |`,
  ...rows,
  '',
].join('\n')

console.log(table)
if (process.env.GITHUB_STEP_SUMMARY) {
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, table)
}
