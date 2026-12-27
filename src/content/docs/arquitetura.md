---
title: Mapa da arquitetura
description: Veja como se separam a documentação, o Observatório e seus módulos.
---

![Fontes públicas, módulos, revisão e publicação, nesta ordem.](/ObservatorioDoVulcao/assets/fluxo.svg)

| Camada | O que fica nela | Como conferir |
| --- | --- | --- |
| Documentação | Entradas, estado, integração, limites e como contribuir | Esta documentação e o histórico de PRs |
| Interface pública | Biblioteca, mapa, Jornal, rádios e ferramentas do Observatório | [Site do Observatório](https://vulcao.org/) |
| Conteúdo editorial | Fontes, registro de decisões e edições do Jornal | [Jornal do Vulcão](https://vulcao.org/jornal/) |
| Serviços interativos | Funções com login, gravação ou comunicação em tempo real | Veja os limites em cada módulo. Uma página estática não substitui esses serviços. |

A documentação não abre os bastidores de contas, credenciais ou dados pessoais. Quando um módulo depende de outro, registramos o ponto de integração público e o teste que falta, sem colocar detalhes operacionais no repositório.
