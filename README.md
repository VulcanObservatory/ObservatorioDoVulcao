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
| [Vulcan-Observatory](https://github.com/VulcanObservatory/Vulcan-Observatory) | Site oficial (vulcao.org): Nuxt 3, páginas, dados do planalto, PWA. | espelho do original | Nuxt 3 · Vue 3 | produção | https://vulcao.org |
| [vulcan-desktop](https://github.com/VulcanObservatory/vulcan-desktop) | Aplicativos de mesa (Windows, macOS, Linux) em Tauri. | espelho do original | Rust · Tauri | build contínuo | — |
| [vulcan-ios](https://github.com/VulcanObservatory/vulcan-ios) | Aplicativo iOS. | espelho do original | Swift | em desenvolvimento | — |
| [vulcan-android](https://github.com/VulcanObservatory/vulcan-android) | Aplicativo Android. | espelho do original | Kotlin | em desenvolvimento | — |
| [vulcao-protege-plus](https://github.com/VulcanObservatory/vulcao-protege-plus) | App Android de proteção civil da região. | espelho do original | Kotlin | publicado (APK em releases) | — |
| [dj-vulcao](https://github.com/VulcanObservatory/dj-vulcao) | Entrada da prévia do DJ Vulcão (mesa de áudio no navegador). | espelho do original | JS | prévia | https://vulcao.org/dj/ |
| [vulcan-support](https://github.com/VulcanObservatory/vulcan-support) | Site de apoio (HTML/CSS/JS estático). | espelho do original | HTML · CSS · JS | estável | — |
| [vulcanobservatory.github.io](https://github.com/VulcanObservatory/vulcanobservatory.github.io) | Cópia antiga do site publicada na raiz da org. | espelho do original | Nuxt 3 | arquivar (substituído pelo Vulcan-Observatory) | — |

Cada projeto tem o seu próprio fluxo de integração. O estado atual de todos pode ser visto em [Actions da organização](https://github.com/VulcanObservatory) ou gerado por `scripts/hub-status.mjs` (veja abaixo).

## Ferramentas de código aberto que usamos (forks)

Os forks ficam como referência direta dos projetos originais e como base para propor correções a eles. Não são cópias de trabalho nosso: o trabalho acontece nos repositórios acima. **Nenhum é descartável** — a organização mantém todos de propósito.

Alguns forks não são espelho: levam personalização nossa. A coluna Estado diz qual é o caso.

| Fork | Para que usamos | Estado |
| --- | --- | --- |
| [AdGuardHome](https://github.com/VulcanObservatory/AdGuardHome) | DNS com bloqueio | espelho do original |
| [Awesome-Design-Tools](https://github.com/VulcanObservatory/Awesome-Design-Tools) | acompanhamento do projeto original | espelho do original |
| [BlockNote](https://github.com/VulcanObservatory/BlockNote) | Editor de texto em blocos | espelho do original |
| [OpenCut](https://github.com/VulcanObservatory/OpenCut) | Edição de vídeo | espelho do original |
| [Sortable](https://github.com/VulcanObservatory/Sortable) | Listas reordenáveis | espelho do original |
| [Stirling-PDF](https://github.com/VulcanObservatory/Stirling-PDF) | Ferramentas de PDF | espelho do original |
| [Tone.js](https://github.com/VulcanObservatory/Tone.js) | Áudio no navegador (DJ Vulcão) | espelho do original |
| [auto-editor](https://github.com/VulcanObservatory/auto-editor) | Corte automático de vídeo | espelho do original |
| [awesome](https://github.com/VulcanObservatory/awesome) | acompanhamento do projeto original | espelho do original |
| [awesome-audio-plugins-dev](https://github.com/VulcanObservatory/awesome-audio-plugins-dev) | acompanhamento do projeto original | espelho do original |
| [awesome-design-systems](https://github.com/VulcanObservatory/awesome-design-systems) | acompanhamento do projeto original | espelho do original |
| [awesome-pdf](https://github.com/VulcanObservatory/awesome-pdf) | acompanhamento do projeto original | espelho do original |
| [awesome-privacy](https://github.com/VulcanObservatory/awesome-privacy) | acompanhamento do projeto original | espelho do original |
| [awesome-selfhosted](https://github.com/VulcanObservatory/awesome-selfhosted) | acompanhamento do projeto original | espelho do original |
| [cryptpad](https://github.com/VulcanObservatory/cryptpad) | Documentos colaborativos | espelho do original |
| [demucs](https://github.com/VulcanObservatory/demucs) | Separação de faixas de áudio | espelho do original |
| [design-resources-for-developers](https://github.com/VulcanObservatory/design-resources-for-developers) | acompanhamento do projeto original | espelho do original |
| [dns-blocklists](https://github.com/VulcanObservatory/dns-blocklists) | Listas de bloqueio | espelho do original |
| [docuseal](https://github.com/VulcanObservatory/docuseal) | Assinatura de documentos | espelho do original |
| [docx-editor](https://github.com/VulcanObservatory/docx-editor) | Edição de DOCX | espelho do original |
| [excalidraw](https://github.com/VulcanObservatory/excalidraw) | Lousa usada em /ferramentas/excalidraw | build self-hosted publicado em /ferramentas/excalidraw |
| [ffmpeg.wasm](https://github.com/VulcanObservatory/ffmpeg.wasm) | Conversão de mídia no navegador | espelho do original |
| [fontsource](https://github.com/VulcanObservatory/fontsource) | Fontes self-hosted | espelho do original |
| [hedgedoc](https://github.com/VulcanObservatory/hedgedoc) | Notas colaborativas | espelho do original |
| [iconify](https://github.com/VulcanObservatory/iconify) | Ícones | espelho do original |
| [interact.js](https://github.com/VulcanObservatory/interact.js) | Arrastar e redimensionar | espelho do original |
| [miniPaint](https://github.com/VulcanObservatory/miniPaint) | Editor de imagem em /ferramentas/minipaint | **personalizado (Vulcanic)**: tema, cabeçalho integrado, seleções e campos com arrastar. O build publicado em vulcao.org sai daqui; o código-fonte da personalização ainda vive fora da org (ver abaixo) |
| [motion](https://github.com/VulcanObservatory/motion) | Animações de interface | espelho do original |
| [motion-canvas](https://github.com/VulcanObservatory/motion-canvas) | Animação por código | espelho do original |
| [navidrome](https://github.com/VulcanObservatory/navidrome) | Servidor de áudio | espelho do original |
| [open-source-alternatives](https://github.com/VulcanObservatory/open-source-alternatives) | acompanhamento do projeto original | espelho do original |
| [openverse](https://github.com/VulcanObservatory/openverse) | Busca de mídia livre | espelho do original |
| [pagedjs](https://github.com/VulcanObservatory/pagedjs) | Paginação de páginas para impressão | espelho do original |
| [pandoc](https://github.com/VulcanObservatory/pandoc) | Conversão de documentos | espelho do original |
| [paperless-ngx](https://github.com/VulcanObservatory/paperless-ngx) | Acervo documental | espelho do original |
| [pdf-lib](https://github.com/VulcanObservatory/pdf-lib) | Gerar e editar PDF | espelho do original |
| [pdf.js](https://github.com/VulcanObservatory/pdf.js) | Leitura de PDF no navegador | espelho do original |
| [penpot](https://github.com/VulcanObservatory/penpot) | Referência de editor de design | espelho do original |
| [public-apis](https://github.com/VulcanObservatory/public-apis) | Catálogo de APIs públicas | espelho do original |
| [typst](https://github.com/VulcanObservatory/typst) | Composição tipográfica | espelho do original |
| [uBlock](https://github.com/VulcanObservatory/uBlock) | Bloqueio de anúncios (referência) | espelho do original |
| [wavesurfer.js](https://github.com/VulcanObservatory/wavesurfer.js) | Forma de onda de áudio | espelho do original |
| [whisper.cpp](https://github.com/VulcanObservatory/whisper.cpp) | Transcrição de áudio | espelho do original |
| [yjs](https://github.com/VulcanObservatory/yjs) | Colaboração em tempo real | espelho do original |

## Onde vive o código personalizado

O app do miniPaint publicado em `vulcao.org/ferramentas/minipaint/` é o upstream **com a camada Vulcanic**: tema escuro/claro do site, cabeçalho integrado, seleções no padrão do site, campos numéricos com arrastar, painel de Assets e o console Python com Pyodide local. Hoje essa camada é aplicada por patch no momento do build e o código-fonte dela ainda não está neste fork; a publicação dele aqui é trabalho pendente e está anotada como tal.

O miniPaint personalizado tem casa oficial aqui: branch [`vulcan/theme-header-plugins`](https://github.com/VulcanObservatory/miniPaint/tree/vulcan/theme-header-plugins) do fork, um commit único sobre o upstream `5e7a189` com a camada Vulcanic inteira (169 arquivos). O bundle compilado continua indo nos pacotes de publicação do site, sem `dist/` no repositório.

Os demais forks não têm commit nosso: são referência dos projetos originais e ficam mantidos como estão.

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
