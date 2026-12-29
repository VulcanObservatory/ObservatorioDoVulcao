// Gera o estado dos repositórios da organização: último fluxo de integração de cada projeto.
// Uso local: GITHUB_TOKEN=... node scripts/hub-status.mjs
// No GitHub Actions: roda em hub-status.yml e escreve STATUS.md.
import { writeFileSync } from 'node:fs'

const ORG = 'VulcanObservatory'
const PROJETOS = [
  'Vulcan-Observatory',
  'vulcan-desktop',
  'vulcan-ios',
  'vulcan-android',
  'vulcao-protege-plus',
  'dj-vulcao',
  'vulcan-support',
  'VulcanObservatory'
]

const token = process.env.GITHUB_TOKEN || process.env.HUB_TOKEN || ''
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'hub-status' }
if (token) headers.Authorization = `Bearer ${token}`

const buscar = async (caminho) => {
  const r = await fetch(`https://api.github.com${caminho}`, { headers })
  if (!r.ok) return null
  return r.json()
}

const icone = (conclusao, estado) => {
  if (estado === 'in_progress' || estado === 'queued') return '⏳ em andamento'
  if (conclusao === 'success') return '✅ passou'
  if (conclusao === 'failure') return '❌ falhou'
  if (conclusao === 'cancelled') return '⚪ cancelado'
  return '— sem execução'
}

const linhas = ['# Estado dos projetos', '', `Atualizado em ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC.`, '', '| Projeto | Último fluxo | Estado | Quando | Link |', '| --- | --- | --- | --- | --- |']

for (const nome of PROJETOS) {
  const execucoes = await buscar(`/repos/${ORG}/${nome}/actions/runs?per_page=1`)
  const run = execucoes?.workflow_runs?.[0]
  if (!run) {
    linhas.push(`| ${nome} | — | — sem execução | — | [repo](https://github.com/${ORG}/${nome}) |`)
    continue
  }
  const quando = run.created_at.slice(0, 16).replace('T', ' ')
  linhas.push(`| ${nome} | ${run.name} | ${icone(run.conclusion, run.status)} | ${quando} UTC | [execução](${run.html_url}) |`)
}

const texto = linhas.join('\n') + '\n'
writeFileSync('STATUS.md', texto)
console.log(texto)
