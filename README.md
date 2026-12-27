<div align="center">

<img src="public/assets/vulcao.svg" width="168" alt="Contorno de um vulcão ao nascer do sol">

# Observatório do Vulcão

**Guia público dos módulos do Observatório no Planalto de Poços de Caldas.**

[Visite o Observatório](https://vulcao.org/) · [Mapa técnico](src/content/docs/arquitetura.md) · [Referência técnica completa](src/content/docs/referencia/readme-completo.md) · [Como contribuir](src/content/docs/participar/contribuir.md)

</div>

## O que está no ar e o que vem depois

| Módulo | Estado | Comece por aqui |
| --- | --- | --- |
| DJ Vulcão | Mesa publicada; uso entre dispositivos em validação | [Guia da mesa](src/content/docs/modulos/dj.md) · [Abrir como convidado](https://vulcao.org/dj/convidado/) |
| Jornal do Vulcão | Publicado | [Fluxo editorial](src/content/docs/modulos/jornal.md) · [Edições](https://vulcao.org/jornal/) |
| Rádio Vulcão | Diretório publicado; rádio comunitária P2P e distribuída em integração | [Guia da rádio](src/content/docs/modulos/radio.md) · [Diretório](https://vulcao.org/radio/) |
| Vulcão+ | Proposta; sem lançamento público confirmado | [Escopo e testes esperados](src/content/docs/modulos/vulcao-mais.md) |
| Biblioteca, Mapa e Estúdio Corta! | Entradas públicas disponíveis | [Abrir os módulos](src/content/docs/modulos/observatorio.md) |

![Quatro etapas: fontes públicas, módulos, revisão e publicação.](public/assets/fluxo.svg)

<details>
<summary>Ver a transição curta entre as quatro etapas (GIF opcional)</summary>

![Um destaque passa de Fontes a Módulos, Revisão e Publicação, uma vez.](public/assets/fluxo.gif)

</details>

## Editar e conferir

```sh
npm ci
npm run dev
npm run build
npm test
```

A documentação usa Markdown e pode ser lida aqui no repositório. Nos PRs, a validação confere o build e os links internos. Ao chegar a `main`, o mesmo build poderá publicar no GitHub Pages. O Observatório em produção, seus serviços e seus dados seguem separados deste repositório.

## Licença

Os arquivos originais desta vitrine são publicados sob a [GNU General Public License v3.0](LICENSE). Dependências, conteúdos de terceiros e materiais acessados por links externos mantêm suas próprias licenças. Veja também [como contribuir](src/content/docs/participar/contribuir.md).
