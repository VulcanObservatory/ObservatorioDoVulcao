---
title: "Referência técnica completa"
description: "Referência técnica do código do Observatório do Vulcão: arquitetura, coletores, fontes, pipeline de dados, publicação e operação."
sidebar:
  label: Referência técnica completa
  order: 1
---
![Ilustração de anéis topográficos em laranja sobre fundo escuro](/ObservatorioDoVulcao/readme/planalto.svg)

**Um arquivo vivo do Planalto Alcalino.** Dados públicos, mapas, jornal, acervo audiovisual e ferramentas feitas para quem vive, trabalha e pesquisa no território, entre o sul de Minas e o leste paulista.

[Abrir o Observatório](https://vulcanobservatory.github.io/) · [Explorar o território](https://vulcanobservatory.github.io/explorar/) · [Ler o Jornal](https://vulcanobservatory.github.io/jornal/) · [Abrir o Corta!](https://vulcanobservatory.github.io/ferramentas/reels/)

## Índice

1. [Território e arquitetura](#território-e-arquitetura)
2. [Interface, navegação e modo offline](#interface-navegação-e-modo-offline)
3. [Mapa, indicadores e municípios](#mapa-indicadores-e-municípios)
4. [Água, mineração e transparência](#água-mineração-e-transparência)
5. [Pessoas, lugares e participação](#pessoas-lugares-e-participação)
6. [Jornal, boletim e perguntas](#jornal-boletim-e-perguntas)
7. [Biblioteca, vídeos e câmeras](#biblioteca-vídeos-e-câmeras)
8. [Corta!, Rádio e DJ Vulcão](#corta-rádio-e-dj-vulcão)
9. [Conta, Rede do Vulcão e administração](#conta-rede-do-vulcão-e-administração)
10. [Pipeline de dados](#pipeline-de-dados)
11. [Coletores, fontes e parsing](#coletores-fontes-e-parsing)
12. [Armazenamento, publicação e operação](#armazenamento-publicação-e-operação)
13. [Desenvolvimento e contribuições](#desenvolvimento-e-contribuições)
14. [Licença e créditos](#licença-e-créditos)

## Território e arquitetura

O projeto conecta 13 municípios: **Caldas, Poços de Caldas, Andradas, Santa Rita de Caldas, Ibitiúra de Minas, Bandeira do Sul e Botelhos** em Minas Gerais; **Águas da Prata, São João da Boa Vista, Divinolândia, Santo Antônio do Jardim, São Sebastião da Grama e Vargem Grande do Sul** em São Paulo. O [cadastro dos coletores](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/municipios-config.json) guarda identificadores IBGE, referências geográficas e configurações por cidade. Nem toda base histórica tem o mesmo recorte: o boletim de barragens segue o recorte próprio do seu adaptador, e várias camadas ambientais são específicas de Minas Gerais.

**O site é estático onde pode, dinâmico onde precisa.** Nuxt 3 e Vue geram as páginas e a navegação; JavaScript no navegador abre o mapa, aplica filtros e carrega dados. O GitHub Pages pode servir o resultado sem rodar servidor Node. O Cloudflare Worker cuida de conta, leitura das visões públicas, dados editoriais e operações com permissão. A edição, o tratamento de vídeos e a pesquisa por endereço próximo a uma área acontecem em componentes próprios, não dentro do gerador estático.

- [`pages/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/pages) define rotas; [`components/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/components) tem telas parciais e controles; [`composables/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/composables) separa estado, carregamento e integração do restante da interface.
- [`content/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/content) guarda textos, traduções, catálogo editorial e configuração que estão no código. [`public/data/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/public/data) recebe JSON e GeoJSON gerados ou mantidos com fonte. [`public/jornal/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/public/jornal) guarda os PDFs e seus índices.
- [`scripts/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/scripts) coleta, filtra, gera e testa os dados. [Actions](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/.github/workflows) declararam os gatilhos, a validação e a publicação. [`workers/vulcan-api/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/workers/vulcan-api) implementa a API, as regras de revisão e as migrações SQL.
- O conteúdo anterior sob [`public/legacy/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/public/legacy) é uma área à parte. Uma rota de compatibilidade nem sempre indica que o código ou o arquivo por trás dela está neste repositório.

> Este documento descreve o código do [espelho público do Observatório](https://github.com/VulcanObservatory/vulcanobservatory.github.io) e é a referência técnica mais detalhada do projeto. Uma implementação presente no código não comprova que a integração, as credenciais ou a publicação de produção correspondentes estão ativas. Estado de uma fonte, status editorial e disponibilidade em tempo real são coisas diferentes.

## Interface, navegação e modo offline

### Início, menu e preferências

A [página inicial](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/index.vue) combina a abertura editorial, carrosséis, destaques de território, mineração, barragens, fauna, cultura e o mapa. Carrosséis e prateleiras têm conteúdo padrão e podem receber seleção editorial pela API. A página usa componentes como [`HomeContour`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/HomeContour.vue), [`HomeNow`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/HomeNow.vue), [`CulturePanel`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/CulturePanel.vue) e [`AnmProcessos`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/AnmProcessos.vue); áreas pesadas são montadas mais tarde, em vez de disputar a abertura com o conteúdo principal.

O [app base](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/app.vue) compartilha cabeçalho, [dock inferior](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/BottomDock.vue), [dock Vulcão](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/VolcanoDock.vue) conforme a preferência, seção Mais e busca. O [onboarding](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/Onboarding.vue) apresenta os caminhos iniciais; a [paleta de busca](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/CommandSearch.vue) reaproveita a navegação e carrega quando é aberta. [Localidade](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/composables/useLocale.ts), [tema](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/composables/useTheme.ts), [escala de texto](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/FontScale.vue) e controle de [som](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/SoundToggle.vue) são separados do conteúdo. Ilustrações e vídeos de fundo pertencem à camada visual; não são fonte dos indicadores.

**Páginas de apoio:** [Links](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/links.vue) junta atalhos e lê o índice dos municípios; [Sobre](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/sobre.vue) apresenta o projeto; [Soberania](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/soberania.vue) expõe as regras editoriais e de governança; [Currículo](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/curriculo.vue) é uma página editorial, não o diretório de pessoas. [Termos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/termos.vue) e [Privacidade](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/privacidade.vue) compartilham o componente de documento legal. As variantes estáticas ficam em [`public/legal/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/public/legal).

### PWA

O [manifesto](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/public/manifest.json), [plugin de instalação](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/plugins/pwa.client.ts) e [service worker](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/public/sw.js) permitem instalar o site onde o navegador oferece o recurso. A navegação e os dados tentam a rede primeiro e usam cópias salvas quando ela falha; uma página sem cópia cai em `offline.html`. Arquivos Nuxt com hash têm cache próprio, com verificação do tipo de resposta. O cache é isolado pela base do site. API, administração, legado, outros domínios, requisições parciais e mídia de áudio/vídeo ficam de fora. Isso permite reler o que já foi carregado, sem prometer mapas externos, login, transmissões ou vídeos funcionando offline.

## Mapa, indicadores e municípios

### Mapa e Explorar

O [Mapa](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/mapa.vue) encaixa a superfície geográfica do EG-Maps. Outras telas usam MapLibre para sobrepor mapas-base e dados em GeoJSON. A [lista de processos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/AnmProcessos.vue), as [unidades de conservação](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/ProtectedAreas.vue) e a leitura de geoentidades distinguem as feições no mapa das contagens, datas e fontes que dão contexto a elas. Um polígono no cadastro da ANM não quer dizer, sozinho, que já existe lavra ou que a obra foi licenciada.

[Explorar](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/explorar.vue) combina o anel de cidades, painéis de indicadores, processos minerários e um diretório pesquisável de itens do território. Os [painéis](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/ExplorarPanels.vue) separam números de população (IBGE), energia armazenada em reservatórios (ONS), lista de unidades de conservação (CNUC/MMA) e séries mensais modeladas (NASA POWER). Energia armazenada não é altura da água; reanálise não é leitura de uma estação; lista do CNUC não é um polígono.

### Páginas municipais

A rota [`/municipio/[slug]`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/municipio/%5Bslug%5D.vue) monta uma ficha por cidade a partir do índice e de `public/data/municipios/<slug>.json`. Ela cruza textos e referências históricas, população e área, câmaras e notícias, geossítios, patrimônio, cultura, natureza, unidades de conservação, passeios, hospedagem, cachoeiras, hidrografia e edições locais. As seções exibem o que existe para aquele município, sem transformar um campo vazio em contagem zero. Abaixo, a seção de coletores detalha os 20 blocos que alimentam essas fichas.

O [guia de cachoeiras](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/CachoeiraGuide.vue) e os [mapas hidrográficos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/HydroMap.vue) reaproveitam feições catalogadas e dados por município. A página de município pode mostrar um ponto ou um lugar no mapa; uma referência no catálogo não garante acesso público, segurança de banho ou condições atuais. Informações editoriais de acesso e nomes preservam fonte, data ou nota quando cadastradas.

## Água, mineração e transparência

### Ferramentas para ler o território

- **[Isso me afeta?](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/isso-me-afeta.vue):** marca um ponto no mapa, usa a geolocalização com permissão ou pesquisa uma rua na lista que vem com o site. O [módulo de geometria](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/composables/afetaGeo.ts) normaliza o nome e mede proximidade das feições de mineração e das áreas de resíduos que a base cobre. O endereço não vai para um geocodificador remoto. Distância geométrica indica proximidade, não exposição individual nem situação de emergência.
- **[Quem bebe daqui](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/quem-bebe.vue):** liga captações, sedes municipais, prestadores de abastecimento e órgãos da bacia a suas fontes documentais. O [mapa de captações](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/QbMap.vue) usa pontos do [catálogo editorial](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/quem-bebe.ts). Não estima o destino da água na torneira de um endereço específico.
- **[Água em números](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/agua-em-numeros.vue):** lê as tabelas editoriais de [`content/agua-numeros.ts`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/agua-numeros.ts) para comparar dados e suas origens. É uma leitura de referência, distinta do painel de dados atualizados do ONS.
- **Barragens:** [`DamBlock`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/DamBlock.vue) apresenta o recorte do boletim da ANM, mantém o link do PDF e distingue o dado publicado de conteúdo audiovisual ou explicativo. A atualização depende da publicação oficial e do parser descrito abaixo.
- **[Boatos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/boatos.vue):** usa fichas de [`content/boatos.ts`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/boatos.ts) para expor alegação, contexto e fontes. É edição humana, não detecção automática de desinformação.
- **[Leitor de estudos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/leitor.vue):** põe o trecho literal de um documento ao lado da afirmação, da página original e, quando houver, da resposta da parte citada. Começa com [`content/leitor.ts`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/leitor.ts) e pode combinar os registros aprovados do Worker. O [formulário](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/LeitorForm.vue) recebe sugestões que precisam ser conferidas antes de aparecer.
- **[Superfície exposta](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/superficie-exposta.vue):** publica agregados sobre serviços visíveis na internet e orientações de proteção. Usa um recorte apresentado em [`content/exposicao.ts`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/exposicao.ts); a página pública é leitura de estatísticas, não uma ferramenta para testar equipamentos ou listar alvos.

## Pessoas, lugares e participação

### Acervo vivo

- **[Pessoas](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/pessoas.vue)** consulta a API pública e normaliza perfis e papéis do diretório. [Perfis individuais](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/PersonProfile.vue) e [conexões](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/PeopleConnections.vue) mostram a relação com projetos, lugares e fontes. [Adicionar pessoa](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/adicionar-pessoa.vue) abre um formulário, não cria publicação imediata.
- **[Lugares e agentes](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/PlaceProfile.vue):** a rota de lugar e a rota de agente compartilham a ficha. Slugs e referências a fontes preservam a identidade do registro quando o público chega por um link. A API, as entidades estáticas e os dados aprovados alimentam as telas; nomes repetidos exigem conferir fonte e posição antes de juntar registros.
- **Cultura regional:** [CulturePanel](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/CulturePanel.vue) organiza espaços culturais, pontos turísticos, coletivos/pessoas e pontos de cultura. [`usePlaces`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/composables/usePlaces.ts) e os dados editoriais separam o acervo publicado de candidatos e sugestões.
- **[Projetos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/projetos/index.vue)** e [ficha de projeto](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/projeto.vue) exibem iniciativas com vínculos, referências e formas de contribuir; o Worker fornece a seleção pública. [Oportunidades](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/oportunidades.vue) carrega editais, chamadas, oficinas e vagas que a API devolve como verificadas. Valor, prazo e regra de participação devem ser conferidos no edital original.
- **[Posts](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/posts.vue), [post individual](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/post.vue) e reações:** a interface pode combinar catálogo estático e conteúdo público do Worker, com componentes separados de compartilhamento e reação. Vídeos da própria publicação e materiais com origem editorial aprovada têm prioridade. HTML ou presença de um link não são autorização para copiar a publicação de terceiros.

### Sugestões, projetos e anexos

[Contribuir](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/contribuir.vue) e o [modal](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/ContributeModal.vue) encaminham correções e propostas. [Enviar projeto](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/projetos/enviar.vue) tem consentimento, fonte HTTPS e verificação antispam quando configurada. O Worker devolve protocolo e status pendente; na revisão, a publicação exige vínculo a um perfil ou lugar já publicado e registro da ação editorial. Uma recusa oculta em vez de promover os dados para a visão pública.

O módulo de [mídia de projetos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/workers/vulcan-api/project-media.mjs) é opcional por ambiente. O desenho usa dois buckets privados (originais e derivados), controle de volume e processamento separado. O processador gera JPEG ou MP4 com metadados extras removidos; reencodificar não apaga rostos, placas nem falas contidos na imagem ou no som. A equipe escolhe os derivados publicáveis. O [guia da API](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/workers/vulcan-api/README.md) detalha formatos, quotas, retenção, testes e dependências. A presença do módulo não significa que o upload está habilitado no espelho.

## Jornal, boletim e perguntas

### Jornal do Vulcão

[Jornal](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/jornal.vue) oferece **edições semanais e mensais**, com filtros, PDFs e listas por cidade. A página lê `public/jornal/index.json` e os índices municipais. O snapshot guarda como os dados estavam no fechamento; a edição não consulta novamente a internet para recompor o número impresso. Isso permite comparar duas datas sem confundir números que mudaram depois da publicação.

1. [`backfill.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/jornal/backfill.mjs) recompõe datas disponíveis pelo histórico Git; [`snapshot.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/jornal/snapshot.mjs) grava snapshots, diffs, estado por item e séries em [`jornal/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/jornal).
2. [`annotations.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/jornal/annotations.json) marca quebras metodológicas, como a entrada de uma base ANM mais completa. O gráfico não trata salto de cobertura como fato novo no território.
3. [`issue.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/jornal/issue.mjs) monta a edição regional; [`city-issue.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/jornal/city-issue.mjs) gera as municipais. [charts.mjs](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/jornal/charts.mjs) constrói gráficos SVG e [`collage.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/jornal/collage.mjs) compõe as peças. O Chrome headless imprime a edição em PDF A4. O índice guarda período, número, páginas, arquivo e métricas publicadas.
4. A validação impede contato pessoal, usa título/fonte/link de notícias, exige crédito para imagens publicadas e restringe publicações sem fonte. Veja o [contrato e as regras do Jornal](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/docs/jornal.md); para os horários deste espelho, valem os YAMLs listados mais abaixo.

<details>
<summary>Ver GIF: filtros do Jornal</summary>

![A lista muda ao selecionar Todas, Semanais e Mensais](/ObservatorioDoVulcao/readme/jornal-filtros.gif)

[Reproduzir de novo](/ObservatorioDoVulcao/readme/jornal-filtros.gif) · [Abrir o Jornal](https://vulcanobservatory.github.io/jornal/)

</details>

### Boletim, perguntas e acompanhamento

O [Boletim](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/boletim.vue) usa preferências de cidade para reunir notícias, recortes pesquisados, perguntas e demandas públicas, relatórios institucionais, status de barragens e edições do Jornal. O painel de conta gerencia preferências e o envio por e-mail é uma integração separada do Worker: [`boletim.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/workers/vulcan-api/boletim.mjs), [`prefs.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/workers/vulcan-api/prefs.mjs) e [`send-boletim.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/send-boletim.mjs). O script local é apenas prévia e não envia; não há workflow de envio neste espelho. O envio real depende da configuração do Worker e do serviço de e-mail. Edições e dados abertos continuam consultáveis na web.

[Perguntas sem resposta](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/perguntas.vue) organiza perguntas técnicas, destinatário institucional, status e referências. Tenta a API e usa `perguntas.json` como alternativa. [Fontes](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/fontes.vue) é o caminho para conferir a procedência; a saúde de coleta, quando gerada, fica em [health.json](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/public/data/health.json). Ausência de um item não é prova de ausência do fato pesquisado.

## Biblioteca, vídeos e câmeras

- **[Biblioteca do Vulcão](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/biblioteca/index.vue):** catálogo de pesquisas, publicações, grupos, território e história, organizado a partir de [`content/library.ts`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/library.ts) e das seleções de [pesquisa](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/library-research-preview.json) e [cultura](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/library-culture-preview.json). É curadoria com referências, não um espelho integral de todo título indexado.
- **Prata Ativa:** as entradas em [Biblioteca](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/biblioteca/documentarios/prata-ativa.vue) e [Vídeos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/videos/prata-ativa.vue) compartilham [`PrataCuts`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/PrataCuts.vue) e dados editoriais. Os recortes reaproveitam o documentário e seus pontos de entrada, sem transformar cada referência em um novo arquivo bruto.
- **[Universo de vídeos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/videos/index.vue):** reúne reels disponíveis e acervos por evento com índices/manifestos. [10.12](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/videos/10.12.vue) usa uma galeria de sessão; [ALMG](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/videos/almg.vue) separa manifesto público, galeria e player. Os componentes cuidam de reprodução, metadados e downloads quando há arquivos publicados. [Evento 12/dez](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/evento-12-dez.vue) é uma página editorial com fluxo separado de envio de cobertura.
- **[Câmeras](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/cameras.vue):** usa os players ou streams das próprias fontes e oferece link de origem. A página não reospeda a transmissão. O navegador pode usar reprodução HLS nativa ou a adaptação do player, conforme a fonte e o aparelho; indisponibilidade na origem continua sendo indisponibilidade.
- **Legendas e mídia editorial:** [`build-captions.py`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/build-captions.py) produz dados de legendas a partir de um resultado de transcrição fornecido ao script. [BgCaptions](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/BgCaptions.vue) e [players](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/VideoPlayer.vue) são consumo, não transcrição automática de qualquer vídeo carregado na página.

## Corta!, Rádio e DJ Vulcão

### Corta!: do vídeo ao reel

[Corta!](https://vulcanobservatory.github.io/ferramentas/reels/) é uma aplicação Vite independente em [`tools-art/corta/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/tools-art/corta). [`build-corta.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/build-corta.mjs) instala, testa, compila e copia a saída para `ferramentas/reels/` dentro do build do site; inclui avisos de licenças das dependências. O editor recebe um arquivo local, permite cortes manuais, importação de SRT, ajustes de enquadramento e legendas, e exporta arquivos verticais sem enviar o vídeo original para uma API.

- [`main.js`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/tools-art/corta/src/main.js) liga estado do editor, controles, cortes e preview. [`planner.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/tools-art/corta/src/planner.mjs) tem funções de planejamento; [`media.js`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/tools-art/corta/src/media.js) trabalha com as faixas de mídia; [`style-reel.js`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/tools-art/corta/src/style-reel.js) monta a camada visual.
- A transcrição opcional roda em um [worker do navegador](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/tools-art/corta/src/asr.worker.js): Transformers.js e Whisper, com WebGPU quando disponível e CPU/WASM como alternativa. O modelo é baixado, não recebe o arquivo do usuário. A análise sugere cortes e temas; a pessoa revisa palavras, pausas e limites. O modo manual não precisa de transcrição.
- Canvas, WebCodecs e Mediabunny participam da composição e codificação. A saída tenta MP4 H.264/AAC, com WebM conforme o navegador. [`destination.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/tools-art/corta/src/destination.mjs) separa o destino local; o seletor de pasta exige suporte e contexto seguro. A ferramenta não promete uma exportação em aparelho sem essas APIs. Consulte o [manual e as dependências](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/tools-art/corta/LEIA-ME.md).

<details>
<summary>Ver GIF: edição manual no Corta!</summary>

![Corta aberto sem vídeo, com vídeo sintético carregado e com um corte manual marcado](/ObservatorioDoVulcao/readme/corta-edicao.gif)

[Reproduzir de novo](/ObservatorioDoVulcao/readme/corta-edicao.gif) · [Abrir o Corta!](https://vulcanobservatory.github.io/ferramentas/reels/)

</details>

### Rádio

[Rádio](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/radio.vue) abre os players oficiais listados em [`content/stations.ts`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/content/stations.ts), sem retransmitir o sinal. A lista guarda estação, cidade e frequência quando cadastrada. Rádio e DJ são superfícies diferentes: o diretório de emissoras não tem a função de mixer, servidor de streaming ou relay de áudio.

### DJ Vulcão

O recorte da raiz contém [entradas estáticas do DJ](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/public/dj) para as superfícies oficiais; no espelho elas não são cópias da mesa. O código da mesa é tratado no [repositório DJ Vulcão](https://github.com/guardioesdaterra/dj-vulcao). A mesa tem decks e transporte, waveform/BPM, mixer/EQ, crossfader, efeitos, sampler, biblioteca e gravação. Os caminhos de convidado e estúdio não são prova de paridade: separar DSP e controles no código não garante que todas as ações e saídas estejam validadas em todos os dispositivos.

- **Entrada:** mouse, toque e teclado precisam ter caminhos equivalentes por controle; há validação de bancada e emulação para partes da mesa, não a matriz inteira em celulares físicos.
- **Saída:** gravação, cue em saída separada, arquivos importados e periféricos dependem do navegador e do sistema. No estado auditado, microfone/AUX não estavam habilitados; saída separada dependia do suporte do navegador. Não presumir paridade entre Safari móvel, Chromium e desktop.
- **Limite desta documentação:** o artefato lançado do Convidado é mais recente que a árvore pública auditada. O recorte daqui não contém o fonte integral daquela versão e não é correto chamar o DJ de 100% modular ou 100% cross-device.

## Conta, Rede do Vulcão e administração

- **[Conta Google](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/conta.vue):** [`GoogleSignIn`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/GoogleSignIn.vue) inicia a sessão e [`useVulcanAuth`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/composables/useVulcanAuth.ts) compartilha as verificações entre telas. O Worker verifica credenciais e papéis; na origem do Worker usa cookie de sessão, e no Pages usa sessão de aba com a API de outra origem. Credenciais e papéis não são decisões confiadas ao front. O login do site serve recursos vinculados à conta, como preferências de boletim e curadoria.
- **Rede do Vulcão:** é a rede social do Observatório. A experiência reúne o perfil do Observatório, publicações, comentários e interação com pessoas e coletivos. Entrar com Google não publica nada por si só. A proposta de perfil único permite atualizar aparência e informações do próprio perfil; a reivindicação de um perfil já listado no Mapa da Cultura ou na Floresta Ativista vai para revisão, sem confundir inscrição com titularidade. Feed, vídeos e salas fazem parte do projeto da Rede. A versão nova tem uma trilha de revisão própria antes da publicação e não consta no build público deste espelho.
- **Administração editorial:** [interface de configuração](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/pages/admin-interface.vue), [layouts](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/workers/vulcan-api/layouts.mjs), catálogo de lugares/candidatos, hero, prateleiras, posts, perguntas, eventos, acervo, sugestões e auditoria. O [roteador](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/workers/vulcan-api/api.mjs) valida acesso; operações públicas leem visões aprovadas e as de revisão conferem o papel antes de alterar estado. A existência do componente no código não cria uma sessão de administrador nem comprova que o painel usa a mesma implantação pública.
- **Formulários:** consentimento, antispam quando configurado, validação do campo/fonte e fila. O navegador não expõe chaves de serviço, nem o README deve listar valores. No desenvolvimento, os caminhos que precisam de API usam o [mock local](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/workers/vulcan-api/dev-mock.mjs), não registros fictícios em produção.

## Pipeline de dados

```text
Fontes públicas e curadoria
  ↓ Coleta por fonte
  ↓ Parsing e normalização
  ↓ Recorte e deduplicação
  ↓ Validação e auditoria
  ↓ JSON / GeoJSON
  ├→ Site Nuxt
  ├→ Jornal: séries e PDFs
  └→ Ingest municipal autorizado
       ↓ Worker e banco
```

**Como ler a confiabilidade de cada linha.** `published_at` é data de publicação quando o fornecedor a informa; `collected_at` e `fetched_at` documentam coleta; `generated_at` indica quando um arquivo consolidado foi montado. Uma coleta hoje pode usar uma referência de 2022. Uma falha pode deixar o último bloco válido marcado como `stale`. Uma fonte conhecida e um link oficial não implicam que uma manchete esteja verificada editorialmente. IDs IBGE, slugs do site, IDs OSM, números de processo ANM e links são preservados onde ajudam a relacionar registros sem perder o original.

**O que é scraping aqui.** Alguns adaptadores leem API ou feed estruturado; outros extraem campos de listagens HTML, de PDF de boletim ou de CSV. Não é um crawler único que copia páginas. Cada fonte tem contrato próprio, e os catálogos são mantidos no código. URLs comerciais de hospedagem são links externos, não cópias de descrições, fotos ou avaliações. **Coleta ligada ao Instagram está desativada:** a documentação não descreve passos para reativar, não reutiliza acervo restrito e não confunde reels publicados pelo Observatório com coleta da plataforma.

### Agenda de automação deste espelho

Os horários abaixo são **UTC**, configurados no GitHub Actions; o disparo pode atrasar. Descrevem o agendamento do código, não confirmam que as gravações de produção estão habilitadas.

- **06:41 diário:** [Explorar](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/collect-explorar.yml) valida referências fixas e busca ONS/NASA. Manualmente permite atualização de referência.
- **07:17 diário:** [Coleta diária](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/collect-daily.yml) agrega OSM, notícias, EG-Maps e boletim de barragens.
- **07:23 diário:** [Institucional](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/collect-institucional.yml) reúne relatórios, notícias e páginas oficiais.
- **08:23 diário:** [Municípios](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/collect-municipios.yml) monta os blocos locais e tem a etapa de ingest condicional.
- **08:47 diário:** [snapshot do Jornal](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/jornal-snapshot.yml) fecha retrato, diferenças e séries.
- **00:23, 06:23, 12:23 e 18:23:** [Notícias](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/collect-news.yml) atualiza manchetes sem substituir outras entidades.
- **Segunda às 06:37:** [Candidatos de lugares](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/collect-gmaps.yml) para o fluxo de curadoria.
- **Domingo às 11:30 e dia 1 às 12:00:** [Jornal semanal e mensal](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/jornal-issue.yml). Há fechamento manual; a edição mensal programada usa o mês anterior.
- **A cada 15 min, ou push para `main`:** [Espelho R2](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/r2-sync.yml) quando habilitado. Existe modo manual de simulação separado.
- **[CI](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/ci.yml) e [Pages](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/.github/workflows/deploy.yml):** validam e empacotam o site em mudanças; publicam a saída estática somente nas condições do workflow. Não são fontes de dados.

## Coletores, fontes e parsing

### 1. Coleta de base: entidades, imprensa, EG-Maps e ANM

**OpenStreetMap.** [`collect-osm.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-osm.mjs) pede objetos e tags do Overpass no recorte regional. Lê `node`, `way` e `relation`, usa o ponto ou centro disponível, classifica nascentes, pomares, turismo e cultura, e associa a uma cidade próxima pelo [helper geográfico](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/lib.mjs). Escreve entidades com referência ao objeto e atribuição ODbL. As consultas municipais são separadas e usam a relação territorial em vez do recorte regional.

**Notícias.** [`news-sources.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/news-sources.json) define feeds municipais e regionais, sites oficiais e consultas de RSS do Google News e Bing News. [`collect-news.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-news.mjs) lê o RSS/Atom, resolve entidades XML e CDATA, extrai título, link, data e fonte; para portais Plone, lê cartões da listagem pública paginada. Trechos quando disponíveis servem ao filtro, não viram artigos no site. A [variante compacta de RSS](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-rss.mjs) tem catálogo [próprio](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/sources.json) e é um ponto de entrada separado; não confundir com a rotina principal.

O [`news-filter.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/news-filter.mjs) identifica municípios e região em ordem que evita confundir Santa Rita de Caldas com Caldas. Pontua território e temas (água, barragens, mineração, terras raras, ambiente, ciência, clima e poder público); penaliza temas alheios; normaliza manchetes retirando acentos e pontuação para juntar duplicatas. Quando um município fica com poucos resultados, aplica uma segunda rodada mais larga, ainda por local e tema; o último nível aceita notícia local pelo nome explícito da cidade, sem a chamar de tema central. A triagem usa uma janela de até 400 dias, procura atingir quatro itens onde houver material e guarda até 40 por município. Sai `entities.json`; [`news-audit.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/public/data/news-audit.json) guarda totais, consultas e amostra de motivos de descarte, e [`health.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/public/data/health.json) registra saúde das fontes. O job independente de notícias preserva entidades não jornalísticas. A coleta diária tenta conservar as últimas manchetes de feeds que falharam.

**EG-Maps.** [`collect-eg.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-eg.mjs) recebe a exportação pública do Mapa Cultura, Floresta Ativista, processos ANM/SIGMINE e áreas protegidas. Filtra agentes no recorte, deduplica por fonte/ID, reduz precisão geométrica para diminuir arquivos e guarda só campos que a interface usa. Rejeita o pacote de mineração quando os indicadores de cobertura denunciam ausência de processos oficiais. A coleta diária grava `eg-agents.json`, `eg-claims.geojson`, `eg-protected.geojson` e `eg-summary.json`; a execução independente também gera `eg-processos.json`. [O filtro de áreas públicas](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/protected-areas-public.mjs) tem suíte própria.

**Barragens da ANM.** [`collect-dam.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-dam.mjs) procura o boletim mensal oficial, checa o tipo PDF e usa `pdftotext -layout`. Reconhece datas e totais e lê colunas de UF, município e situação nas linhas de alerta/emergência. Normaliza nomes para recorte, deduplica e só aceita o documento quando reconhece os campos mínimos. O resultado é `dam-board.json`; a fonte é o boletim para a data informada, não telemetria em tempo real. Se falhar, a coleta diária não apaga o último arquivo.

### 2. INB, CNEN, ANSN, LAPOC, IRD e Ibama

[`collect-institucional.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-institucional.mjs) tem adaptadores para listagens do INB, sitemaps de órgãos em `gov.br`, RSS do Ibama e listagem de relatórios e páginas permanentes. Os links novos e suas datas são conferidos no documento ou página; o filtro pelo tema mantém Caldas, UDC, LAPOC, rejeitos e referências da região, em vez de importar todas as atividades nacionais dos órgãos. Junta título, data, tipo e URL em `institucional.json`. Se uma fonte falha, seus itens anteriores podem ser preservados. O Boletim lê esse catálogo sem confundir notícia institucional com série estatística.

### 3. Os 20 blocos das fichas municipais

O [`collect-municipios.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-municipios.mjs) recebe uma lista de slugs e pode filtrar blocos. O adaptador HTTP usa timeout, tentativas limitadas e decodificação explícita, inclusive gzip sem cabeçalho confiável e fontes em Windows-1252. Cada município tem um arquivo com `blocks`, `status`, data, UF e código IBGE. O índice geral guarda contagens e IDs de blocos com falha. Um parser que não acha registros onde deveria é anotado como falha, em vez de publicar um bloco vazio como sucesso. Se houver bloco anterior, mantém seus dados com `stale: true`. A geração por um único slug não reescreve o índice de todas as cidades.

1. **`wikipedia`:** API de resumo em português e consulta de revisões. Guarda trecho, link, data de revisão, crédito/licença e versão em inglês quando disponível.
2. **`wikidata`:** busca entidade pelo artigo, lê propriedades e qualificadores, guarda QID, ano da população declarada, área, altitude, site e código IBGE quando presentes. Wikidata e IBGE não são tratados como medições da mesma data.
3. **`photos`:** busca geográfica no Commons; restringe a tipos de imagem aceitos e exige autoria e licença. Preserva página, autor, licença, miniatura e data quando fornecida.
4. **`inat`:** localiza município com nome/UF correspondentes no iNaturalist, limita a observações em grau de pesquisa, resume espécies por grupo e inclui crédito/licença individual de foto quando retornados. É um recorte de observações, não inventário completo de biodiversidade.
5. **`camara`:** seleciona o adaptador pelo cadastro local. SAPL fornece JSON de matérias e tipos; WordPress/RSS usa o parser de feed; outras câmaras fornecem cartões HTML, às vezes com data na própria notícia. Em RSS com descrição, só um trecho curto; em SAPL, ementa abreviada. Uma câmara sem feed/API pode ter apenas link. Datas de feed são lidas no dia civil de Brasília.
6. **`culture`:** lê lugares da API pública ou do último recorte salvo, filtra pela cidade e agrupa por tipo. Mantém verificação, origem e licença já atribuídas ao lugar. Usa `municipios/_places.json` como recuperação se o endpoint falhar.
7. **`munic`:** lê metadados e linhas SIDRA da Pesquisa de Informações Básicas Municipais. Identifica dimensões da tabela, elimina totais e registros sem resposta válida; cobre plano de cultura, fundo, conferência e proteção de patrimônio.
8. **`pnab`:** lê links oficiais e de imprensa levantados para a Política Nacional Aldir Blanc em [`scripts/sources/pnab.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/sources/pnab.json) e inclui o link de adesão ao Sistema Nacional de Cultura. Não inventa prazo nem condição de pagamento.
9. **`osm`:** consulta Overpass pela relação municipal (a referência vem do cadastro) para cruzar locais e áreas no território; faz requisições por vez e recua quando o serviço está sobrecarregado. Resultados parciais e indisponibilidade não são tratados como mapa completo.
10. **`wikisections`:** identifica seções do artigo em português, recorta a abertura no fim da frase e mantém link para a seção. Não espelha o artigo inteiro.
11. **`ibge`:** lê SIDRA 4714 para população, área e densidade; usa 6579 para estimativa quando disponível. Valida o valor numérico e registra o período usado.
12. **`heritage`:** referências editoriais de patrimônio em [`heritage.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/sources/heritage.json), com órgão, dossiê ou página fonte.
13. **`spots`:** fichas editoriais de atrativos com [`spots.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/sources/spots.json); não inferem abertura atual com base num item encontrado no mapa.
14. **`geopark`:** fatos, figuras com crédito e geossítios retirados de pesquisa com licença indicada em [`geopark.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/sources/geopark.json).
15. **`osmplaces`:** Overpass por área, com tags de turismo, natureza e patrimônio; extrai nome, categoria, posição e link OSM. Separa onde visitar e onde ficar, elimina repetições e ordena por categoria/nome.
16. **`falls`:** cachoeiras nomeadas no OSM mais registros elegíveis do catálogo. Mantém origem, posição e fonte; deduplica por nome e usa candidatos filtrados de lugares quando o algoritmo encontra correspondência válida para a cidade.
17. **`gmapsplaces`:** compara candidatos de lugares com OSM e com a cidade correta. Usa somente o subconjunto verificado pelo algoritmo; isso não equivale a uma aprovação editorial de cada item.
18. **`visit`:** verifica referência de Wikivoyage e constrói links de busca de hospedagem em sites externos. Não extrai anúncios, descrições, fotos, preços ou avaliações desses portais.
19. **`cnuc`:** procura o CSV do Cadastro Nacional de Unidades de Conservação no catálogo oficial. Decodifica Windows-1252, respeita aspas e separador `;`, cruza o campo de municípios por nome/UF normalizados e pode combinar complementos editoriais em [`ucs-extra.json`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/sources/ucs-extra.json).
20. **`news`:** une fontes locais e os índices de manchetes, cruza pelo município, conserva data/fonte, tira URLs repetidas e ordena os itens mais recentes. Pode juntar notícias do portal da prefeitura quando existe adaptador específico.

### 4. Explorar: dois conjuntos fixos, dois atualizados

[`collect-explorar.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-explorar.mjs) produz quatro arquivos sob [`public/data/explorar/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/public/data/explorar):

- **População:** SIDRA 4714/Censo 2022. Faz o join por código IBGE e valida os 13 registros. O agendamento testa essa referência fixa; a atualização explícita consulta o IBGE.
- **Reservatórios:** ONS publica CSV anual de Energia Armazenada Diária. O parser encontra as colunas pelo nome, escolhe Furnas e Caconde, guarda último valor e janela de até 120 observações por reservatório. Se o ano atual não estiver disponível, tenta o anterior.
- **Unidades:** no agendamento, valida a referência CNUC de março de 2026. Ao atualizar manualmente, lê CSV Latin-1, aspas e separadores, valida o cabeçalho e seleciona municípios e UF sem acentos. Essa referência fixa é diferente da busca do catálogo feita pelo adaptador municipal.
- **Clima:** NASA POWER retorna JSON mensal para o ponto de referência regional. Exclui agregados anuais e valores inválidos e guarda temperatura e precipitação modeladas. Não é previsão nem pluviômetro local.

O script exige contagens mínimas e impede uma queda grande do volume anterior sem análise. Se uma fonte falhar, conserva seu arquivo anterior e devolve status de falha. O painel mostra a origem e o período do dado, não a última hora em que o GitHub executou.

### 5. Candidatos do Google Maps, curadoria e deduplicação

O workflow usa uma versão fixada de `gosom/google-maps-scraper` para **candidatos** de cachoeiras, turismo e espaços culturais. [`collect-gmaps.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-gmaps.mjs) monta pesquisas por cidade/categoria e lê JSON linha por linha. Retém nome, categoria, coordenadas, endereço, link, notas/contagens numéricas quando fornecidas e identificador; não grava telefone, e-mail, texto de avaliações ou fotos. Verifica se a cidade do resultado pertence ao recorte e se o ponto está dentro do limite regional aplicado.

[`gmaps-curate.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/gmaps-curate.mjs) limpa nomes e categorias, afasta negócios/serviços e outros resultados inadequados, normaliza sinônimos e compara registros conhecidos por nomes e distância. [`gmaps-merge.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/gmaps-merge.mjs) aplica comparação por município e OSM e escreve o subconjunto `gmaps-checked.json`; o catálogo principal de candidatos não equivale a uma lista publicada automaticamente na API. Regras de merge em fichas municipais podem expor itens de candidatos geograficamente filtrados com atribuição, sem indicar aprovação editorial. A UI administrativa tem fluxo próprio de candidatos, aprovação e auditoria. Revise permissão da fonte e termos de uso antes de habilitar uma coleta em novo ambiente; a licença da ferramenta não licencia os dados.

### 6. Geometria, cultura e importações pontuais

- **Hidrografia:** [`build-hydro.py`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/build-hydro.py) lê malhas IBGE, trechos ANA/SNIRH, nascentes e ottobacias no IDE-Sisema e outros cadastros oficiais. Converte TopoJSON/JSON de origem, usa Shapely para ajustar o recorte à cidade, simplifica geometrias e grava `municipios/hydro/<slug>.json` e o índice regional. Camadas estaduais de MG não se estendem automaticamente a SP. [Fatos hidrográficos](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/sources/hydro-facts.json) têm origem documental separada.
- **Terra-raras por município:** [`terras-raras-municipios.py`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/terras-raras-municipios.py) cruza polígonos ANM com malhas IBGE e calcula área em projeção métrica. A contagem `principal` atribui o processo ao município com maior sobreposição sem contar duas vezes; `tocando` pode contar em mais de um, a partir de um hectare. O grupo regional `ree` inclui substâncias associadas e não é o mesmo que a substância explicitamente cadastrada como terras raras.
- **Cultura e fotos:** [`collect-culture-panel.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/collect-culture-panel.mjs) cruza lugares conhecidos com agentes/espaços do Mapa Cultura e um catálogo de consultas do Commons; junta por nome ou ID e mantém autor/licença. [`fetch-city-images.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/cities/fetch-city-images.mjs) constrói o índice editorial de imagens de cidades. A etapa de preparar e creditar as imagens é separada de havê-las encontrado numa busca.
- **Unificação de lugares:** [`build-places.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/places/build-places.mjs) normaliza título e URL, faz cruzamento por fonte, proximidade e município, junta registros do EG-Maps/OSM e produz relatório com candidatos a duplicata. A execução de relatório é diferente do modo de inserção em banco. [`build-comitiva.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/places/build-comitiva.mjs) monta uma seleção com evidências de fontes e não integra o cron dos coletores.
- **PNAB/SECULT-MG:** [`pnab-secult-mg-import.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/pnab-secult-mg-import.mjs) lê JSONL de resultados já extraídos e um índice de URLs de editais, filtra municípios e gera SQL com chave de importação estável por edital e linha. Gerar o SQL não aplica a importação e não transforma oportunidade em registro público revisado.
- **Mídia, índice e metadados:** o [gerador de descoberta](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/discoverability.mjs) monta sitemap e artefatos para ler o site; [`agent-slugs.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/agent-slugs.mjs) ajuda na manutenção de slugs; o [script legal](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/legal-static.mjs) lida com variantes estáticas. Esses são passos de empacotamento, não coletores periódicos de campo.

## Armazenamento, publicação e operação

### Da coleta ao consumo

**Git e Pages.** O [wrapper das coletas](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/commit-collection.sh) restringe o commit aos arquivos declarados e mantém o commit apenas no runner se a trava de escrita não estiver aberta. Quando há autorização e a configuração habilita escrita, a action pode enviar as mudanças do branch permitido. Dados e publicações estáticas passam a fazer parte do build apenas quando entram na árvore publicada. O Pages recebe `.output/public/`, adiciona `.nojekyll` e usa `NUXT_APP_BASE_URL=/` no espelho raiz. O Worker não é instalado automaticamente por um push para Pages.

**Worker e Supabase.** [`push-municipios.mjs`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/push-municipios.mjs) converte blocos públicos em itens com IDs/fontes. Em GitHub Actions pode usar token OIDC de curta duração, em vez de segredo fixo para ingest municipal. O [endpoint](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/workers/vulcan-api/municipios.mjs) confere a autorização e verifica os itens antes de gravar; [`sql/`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/tree/main/workers/vulcan-api/sql) documenta o esquema. A allowlist do Worker do ambiente precisa incluir o repositório/workflow autorizado, e o espelho deve continuar sem enviar dados até a transição ser validada. As páginas municipais estáticas podem ser lidas mesmo sem essa gravação. Autorização de dois produtores para migração não significa executar duas escritas simultâneas.

**R2.** [`upload-r2.sh`](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/scripts/upload-r2.sh) espelha arquivos por namespace do repositório e mantém manifesto com identificação da árvore. O Jornal separa séries e edições quando a rotina de cópia roda; mídia de projeto é outro fluxo, com buckets privados dedicados. Simulação não escreve objetos. Não use nomes de secrets ou buckets de um ambiente para deduzir permissão no outro.

### Travas e verificação

- `VULCAN_COLLECTOR_WRITES` controla publicação de saídas dos coletores; `VULCAN_MUNICIPAL_INGEST` controla a etapa de envio municipal em conjunto com a escrita dos coletores; `VULCAN_R2_WRITES` controla sincronização produtiva do R2.
- R2 usa `R2_ACCOUNT_ID`, `R2_BUCKET`, `R2_ACCESS_KEY_ID` e `R2_SECRET_ACCESS_KEY` como segredos configurados no GitHub. Não colocar valores em código, screenshots, logs ou documentação. A configuração de OAuth, armazenamento, antispam e sessões do Worker é separada da do Pages.
- Para verificar um release, confira de forma independente: commit/artefato; rotas e dados públicos; estado e datas dos coletores; escrita e leitura de retorno em ambiente autorizado; login, formulários e dependências externas. Uma action verde em modo de validação não comprova gravação em produção.
- Para mudar o domínio oficial, mantenha a origem antiga até a nova servir o conteúdo esperado. Os redirecionamentos de compatibilidade (inclusive os do DJ e de edições anteriores) precisam de destinos que não retornem à própria rota após a mudança. Domínio, HTTPS, associação do Pages e Worker são verificações separadas. Este README não executa nem autoriza o corte.

## Desenvolvimento e contribuições

### Rodar no computador

Use **Node.js 22** e **pnpm 10.9.0** na raiz. O endereço local é o que o Nuxt informa no terminal. Para imitar o espelho raiz, use `NUXT_APP_BASE_URL=/` ao iniciar o Nuxt ou gerar o site.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm test
pnpm typecheck
NUXT_APP_BASE_URL=/ pnpm generate
```

O build escreve em `.output/public/`. A parte do Corta! pode buscar arquivos do modelo no primeiro build. O `pnpm test` roda as suítes da raiz e do Worker; o `pnpm typecheck` roda antes de gerar na CI. Coleta ao vivo não é necessária para editar UI. Para validar uma mudança de parser, prefira fixtures e uma cópia isolada, além do teste específico da fonte. A ANM usa Poppler; os scripts geoespaciais usam bibliotecas Python próprias; a geração do Jornal usa Chrome headless.

```sh
# Verifica as referências fixas e busca ONS/NASA; altera arquivos locais.
node scripts/collect-explorar.mjs --scheduled
# Exemplo de uma cidade e dois blocos; altera a ficha local, não faz POST de ingest.
node scripts/collect-municipios.mjs caldas --blocks=ibge,camara
# Testes de classificação e do protocolo de ingest com dados de teste.
node --test scripts/news-filter.test.mjs
node workers/vulcan-api/test-municipios.mjs
```

**Antes de propor uma mudança:** abra uma issue ou um PR pequeno e diga como conferiu. Se mexer na interface, mostre desktop e celular. Se mexer em dados, indique fonte, campo, período, licença, testes de parsing, comportamento em falha e quais arquivos mudam. Se trocar um arquivo de mídia, confirme crédito e permissão. Não inclua segredos, anexos privados, contatos pessoais ou cópias integrais de notícias. Para correção no território, use [Contribuir](https://vulcanobservatory.github.io/contribuir/) e inclua link verificável. O [ROADMAP](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/ROADMAP.md) distingue decisões em desenvolvimento da interface já entregue.

## Licença e créditos

O código original que o **Observatório do Vulcão** pode licenciar segue a [GNU General Public License, versão 3](https://www.gnu.org/licenses/gpl-3.0.html) (`GPL-3.0-only`). Dados, mapas, fontes, modelos, mídias e dependências mantêm suas próprias licenças. Isso não licencia o repositório nem o site inteiro sob um único termo. Preserve avisos de código e créditos por obra, como o [aviso de Vue Bits](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/components/vo/NOTICE.md) e as [licenças do Corta!](https://github.com/VulcanObservatory/vulcanobservatory.github.io/blob/main/tools-art/corta/LEIA-ME.md#desenvolvimento). As fontes abertas, as comunidades locais e a curadoria do Observatório tornam este trabalho possível.

*made by Tupã Levi and its tech tools* · **Observatório do Vulcão**
