---
title: DJ Vulcão
description: Mesa de DJ no navegador, modos de acesso e testes entre dispositivos.
sidebar:
  order: 1
---

**Estado: publicado como mesa de DJ. Recursos entre dispositivos: em validação.**

A mesa reúne controles de decks, forma de onda, níveis, EQ e BPM. Para abrir a mesa, use o [modo convidado](https://vulcao.org/dj/convidado/) ou a [entrada com conta](https://vulcao.org/dj/). O [repositório do DJ Vulcão](https://github.com/guardioesdaterra/dj-vulcao) é separado da documentação.

| Bloco | Função | Limite |
| --- | --- | --- |
| Mixer | Interface dos decks e controles de áudio | Latência e suporte a áudio em segundo plano dependem do dispositivo. |
| Modos de acesso | Entrada com conta ou como convidado | Abrir a página não comprova sincronização de sessão. |
| Integração entre dispositivos | Layout responsivo, controle remoto e retomada são questões separadas | Não damos compatibilidade integral sem teste em dispositivos físicos. |
| Rádio | Integração futura para transmissão | A presença de uma mesa não confirma que haja uma rádio transmitindo. |

Um teste entre dispositivos precisa registrar modelo e navegador, modo de acesso e se resultado de áudio e controles correspondeu ao esperado.
