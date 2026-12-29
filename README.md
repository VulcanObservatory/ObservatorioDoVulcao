<div align="center">

<img src="public/assets/vulcao.svg" width="168" alt="Contorno de um vulcão ao nascer do sol">

# Observatório do Vulcão — hub da organização

**Um mapa dos repositórios: o que cada um faz, em que estado está e onde publica.**

[Site](https://vulcao.org/) · [Guia dos módulos](src/content/docs/index.mdx) · [Arquitetura](src/content/docs/arquitetura.md) · [Como contribuir](src/content/docs/participar/contribuir.md)

</div>

Este repositório é o ponto de entrada da organização. Os projetos vivem em repositórios próprios; aqui ficam o guia dos módulos, a matriz de repositórios e a orquestração dos fluxos de integração.

O guia que ficava neste README está preservado em [README-GUIA.md](README-GUIA.md) e publicado como [Referência completa](src/content/docs/referencia/readme-completo.md).

## Projetos

| Repositório | O que é | Pilha | Estado | Onde ver |
| --- | --- | --- | --- | --- |
| [Vulcan-Observatory](https://github.com/VulcanObservatory/Vulcan-Observatory) | Site oficial (vulcao.org): Nuxt 3, páginas, dados do planalto, PWA. | Nuxt 3 · Vue 3 | produção | https://vulcao.org |
| [vulcan-desktop](https://github.com/VulcanObservatory/vulcan-desktop) | Aplicativos de mesa (Windows, macOS, Linux) em Tauri. | Rust · Tauri | build contínuo | — |
| [vulcan-ios](https://github.com/VulcanObservatory/vulcan-ios) | Aplicativo iOS. | Swift | em desenvolvimento | — |
| [vulcan-android](https://github.com/VulcanObservatory/vulcan-android) | Aplicativo Android. | Kotlin | em desenvolvimento | — |
| [vulcao-protege-plus](https://github.com/VulcanObservatory/vulcao-protege-plus) | App Android de proteção civil da região. | Kotlin | publicado (APK em releases) | — |
| [dj-vulcao](https://github.com/VulcanObservatory/dj-vulcao) | Entrada da prévia do DJ Vulcão (mesa de áudio no navegador). | JS | prévia | https://vulcao.org/dj/ |
| [vulcan-support](https://github.com/VulcanObservatory/vulcan-support) | Site de apoio (HTML/CSS/JS estático). | HTML · CSS · JS | estável | — |
| [vulcanobservatory.github.io](https://github.com/VulcanObservatory/vulcanobservatory.github.io) | Cópia antiga do site publicada na raiz da org. | Nuxt 3 | arquivar (substituído pelo Vulcan-Observatory) | — |

Cada projeto tem o seu próprio fluxo de integração. O estado atual de todos pode ser visto em [Actions da organização](https://github.com/VulcanObservatory) ou gerado por `scripts/hub-status.mjs` (veja abaixo).

## Ferramentas de código aberto que usamos (forks)

Os forks existem para acompanhar e, quando preciso, propor correções aos projetos originais. Não são cópias de trabalho nosso: o trabalho acontece nos repositórios acima.

| Fork | Para que usamos |
| --- | --- |
| [AdGuardHome](https://github.com/VulcanObservatory/AdGuardHome) | DNS com bloqueio |
| [Awesome-Design-Tools](https://github.com/VulcanObservatory/Awesome-Design-Tools) | acompanhamento do projeto original |
| [BlockNote](https://github.com/VulcanObservatory/BlockNote) | Editor de texto em blocos |
| [OpenCut](https://github.com/VulcanObservatory/OpenCut) | Edição de vídeo |
| [Sortable](https://github.com/VulcanObservatory/Sortable) | Listas reordenáveis |
| [Stirling-PDF](https://github.com/VulcanObservatory/Stirling-PDF) | Ferramentas de PDF |
| [Tone.js](https://github.com/VulcanObservatory/Tone.js) | Áudio no navegador (DJ Vulcão) |
| [auto-editor](https://github.com/VulcanObservatory/auto-editor) | Corte automático de vídeo |
| [awesome](https://github.com/VulcanObservatory/awesome) | acompanhamento do projeto original |
| [awesome-audio-plugins-dev](https://github.com/VulcanObservatory/awesome-audio-plugins-dev) | acompanhamento do projeto original |
| [awesome-design-systems](https://github.com/VulcanObservatory/awesome-design-systems) | acompanhamento do projeto original |
| [awesome-pdf](https://github.com/VulcanObservatory/awesome-pdf) | acompanhamento do projeto original |
| [awesome-privacy](https://github.com/VulcanObservatory/awesome-privacy) | acompanhamento do projeto original |
| [awesome-selfhosted](https://github.com/VulcanObservatory/awesome-selfhosted) | acompanhamento do projeto original |
| [cryptpad](https://github.com/VulcanObservatory/cryptpad) | Documentos colaborativos |
| [demucs](https://github.com/VulcanObservatory/demucs) | Separação de faixas de áudio |
| [design-resources-for-developers](https://github.com/VulcanObservatory/design-resources-for-developers) | acompanhamento do projeto original |
| [dns-blocklists](https://github.com/VulcanObservatory/dns-blocklists) | Listas de bloqueio |
| [docuseal](https://github.com/VulcanObservatory/docuseal) | Assinatura de documentos |
| [docx-editor](https://github.com/VulcanObservatory/docx-editor) | Edição de DOCX |
| [excalidraw](https://github.com/VulcanObservatory/excalidraw) | Lousa usada em /ferramentas/excalidraw |
| [ffmpeg.wasm](https://github.com/VulcanObservatory/ffmpeg.wasm) | Conversão de mídia no navegador |
| [fontsource](https://github.com/VulcanObservatory/fontsource) | Fontes self-hosted |
| [hedgedoc](https://github.com/VulcanObservatory/hedgedoc) | Notas colaborativas |
| [iconify](https://github.com/VulcanObservatory/iconify) | Ícones |
| [interact.js](https://github.com/VulcanObservatory/interact.js) | Arrastar e redimensionar |
| [miniPaint](https://github.com/VulcanObservatory/miniPaint) | Editor de imagem em /ferramentas/minipaint |
| [motion](https://github.com/VulcanObservatory/motion) | Animações de interface |
| [motion-canvas](https://github.com/VulcanObservatory/motion-canvas) | Animação por código |
| [navidrome](https://github.com/VulcanObservatory/navidrome) | Servidor de áudio |
| [open-source-alternatives](https://github.com/VulcanObservatory/open-source-alternatives) | acompanhamento do projeto original |
| [openverse](https://github.com/VulcanObservatory/openverse) | Busca de mídia livre |
| [pagedjs](https://github.com/VulcanObservatory/pagedjs) | Paginação de páginas para impressão |
| [pandoc](https://github.com/VulcanObservatory/pandoc) | Conversão de documentos |
| [paperless-ngx](https://github.com/VulcanObservatory/paperless-ngx) | Acervo documental |
| [pdf-lib](https://github.com/VulcanObservatory/pdf-lib) | Gerar e editar PDF |
| [pdf.js](https://github.com/VulcanObservatory/pdf.js) | Leitura de PDF no navegador |
| [penpot](https://github.com/VulcanObservatory/penpot) | Referência de editor de design |
| [public-apis](https://github.com/VulcanObservatory/public-apis) | Catálogo de APIs públicas |
| [typst](https://github.com/VulcanObservatory/typst) | Composição tipográfica |
| [uBlock](https://github.com/VulcanObservatory/uBlock) | Bloqueio de anúncios (referência) |
| [wavesurfer.js](https://github.com/VulcanObservatory/wavesurfer.js) | Forma de onda de áudio |
| [whisper.cpp](https://github.com/VulcanObservatory/whisper.cpp) | Transcrição de áudio |
| [yjs](https://github.com/VulcanObservatory/yjs) | Colaboração em tempo real |

## Orquestração

- `.github/workflows/hub-status.yml` — de hora em hora (e sob demanda), consulta a API do GitHub e atualiza `STATUS.md` com o último resultado de cada projeto.
- `.github/workflows/hub-dispatch.yml` — dispara, sob demanda, o fluxo de integração de outro repositório da organização (com a opção de acompanhar até o fim).

Os fluxos usam um token com leitura dos repositórios da organização (`HUB_TOKEN`). Sem o segredo, o fluxo de estado roda em modo leitura apenas do próprio repositório.

## Editar e conferir

```sh
npm ci
npm run dev      # guia dos módulos
npm run build
npm test
node scripts/hub-status.mjs   # imprime o estado dos repositórios
```

## Licença

O conteúdo e o código deste repositório seguem a licença do arquivo `LICENSE`.
