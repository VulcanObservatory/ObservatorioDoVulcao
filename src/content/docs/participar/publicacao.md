---
title: Como a documentação é publicada
description: Validação nos PRs, publicação em main e recuperação de conteúdo.
---

| Etapa | O que a automação confere | O que cabe à revisão |
| --- | --- | --- |
| PR aberto | Instalação por lockfile, build, páginas esperadas, links internos e recursos visuais | Fontes, status do módulo, atribuição, leitura em mobile e pelo teclado |
| Alteração chega a main | Novo build e envio do artefato estático ao Pages | Conferir a URL publicada e uma rota interna de exemplo |
| Correção | A mesma validação, em um novo PR | Se algo saiu errado, reverta a mudança em vez de editar o site à mão |

Os PRs não precisam de chaves privadas. A permissão para publicar é separada da validação e só entra na etapa de publicação de `main`. Nenhuma configuração do domínio oficial ou banco de dados faz parte deste fluxo.

### Ilustrações e capturas

Use SVG para mapas e fluxos quando possível. Inclua um texto alternativo curto e explique a mesma informação no texto quando o desenho for essencial. Para passos de interface, guarde uma captura legível que não revele dados pessoais. GIFs devem ser curtos, opcionais e ter uma alternativa estática.
