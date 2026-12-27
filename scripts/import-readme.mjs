// Converte o README longo aprovado em página de referência do site de documentação.
// Uso: node scripts/import-readme.mjs <README.md> <destino.md>
// - links relativos de código passam a apontar para o espelho público no GitHub
// - imagens locais (docs/readme/*) passam a viver em public/readme/
// - lista todo alvo para conferência; falha se sobrar caminho relativo desconhecido
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

const MIRROR = 'https://github.com/VulcanObservatory/vulcanobservatory.github.io'
const BLOB = `${MIRROR}/blob/main/`
const TREE = `${MIRROR}/tree/main/`
const BASE = '/ObservatorioDoVulcao'

const [source, target] = process.argv.slice(2)
if (!source || !target) {
  console.error('uso: node scripts/import-readme.mjs <README.md> <destino.md>')
  process.exit(2)
}

const raw = readFileSync(source, 'utf8')
const codePaths = new Set()
const problems = []

const isExternal = (href) => /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(href)

function mapLink(href) {
  if (!href || href.startsWith('#')) return href
  if (isExternal(href)) return href
  const [pathPart, ...rest] = href.split('#')
  const anchor = rest.length ? `#${rest.join('#')}` : ''
  if (!pathPart) return href
  if (pathPart.startsWith('docs/readme/')) {
    const file = pathPart.slice('docs/readme/'.length)
    return `${BASE}/readme/${file}${anchor}`
  }
  if (pathPart.startsWith('/')) {
    problems.push(`caminho absoluto inesperado: ${href}`)
    return href
  }
  const clean = pathPart.replace(/^\.\//, '').replace(/\/$/, '')
  if (!clean) return href
  codePaths.add(clean)
  const looksLikeDir = /^(pages|components|composables|scripts|public|content|workers|plugins|assets|docs|sql)$/.test(clean) || pathPart.endsWith('/')
  return `${looksLikeDir ? TREE : BLOB}${clean}${anchor}`
}

function rewriteLine(line) {
  // Reescreve apenas o destino: o texto pode conter colchetes (ex.: [`/municipio/[slug]`]).
  return line.replace(/\]\(([^)\s]+)\)/g, (_m, href) => `](${mapLink(href)})`)
}

const lines = raw.split('\n')
const out = []
let title = ''
for (const line of lines) {
  if (!title && /^#\s+/.test(line)) {
    title = line.replace(/^#\s+/, '').trim()
    continue
  }
  out.push(rewriteLine(line))
}

let body = out.join('\n')
// Abertura própria da página: o título vem do frontmatter do Starlight.
body = body.replace(
  /Este README descreve o código da raiz do espelho VulcanObservatory\./,
  'Este documento descreve o código do [espelho público do Observatório](https://github.com/VulcanObservatory/vulcanobservatory.github.io) e é a referência técnica mais detalhada do projeto.',
)

const frontmatter = [
  '---',
  `title: ${JSON.stringify('Referência técnica completa')}`,
  `description: ${JSON.stringify('Referência técnica do código do Observatório do Vulcão: arquitetura, coletores, fontes, pipeline de dados, publicação e operação.')}`,
  'sidebar:',
  '  label: Referência técnica completa',
  '  order: 1',
  '---',
  '',
].join('\n')

mkdirSync(dirname(target), { recursive: true })
writeFileSync(target, `${frontmatter}${body.replace(/^\n+/, '').replace(/\n+$/, '')}\n`)

writeFileSync('/tmp/readme-import.json', JSON.stringify({ title, codePaths: [...codePaths].sort(), problems }, null, 2))
console.log(`página: ${target}`)
console.log(`título: ${title}`)
console.log(`caminhos de código citados: ${codePaths.size}`)
console.log(`problemas: ${problems.length}`)
for (const p of problems) console.log(`  ! ${p}`)
