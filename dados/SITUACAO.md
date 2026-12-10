# Situação do acervo

Gerado em 2026-12-10T01:13:58.974Z por `ingestao/situacao.mjs`. Não editar à mão.

**Estado: EM DIA**

## O que fazer agora

- 1948 norma(s) aguardam revisão da leitura automática (motivo mais frequente: `cabecalho_nao_reconhecido`, 1199): ROTEIRO.md, tarefa 1.
- 533 histórico(s) incompleto(s) e 0 com erro: ROTEIRO.md, tarefa 4.
- 9 arquivo(s) baixado(s) sem extração de texto (formato não suportado ou falha): conferir `dados/textos/sapl/_indice.jsonl`. Lei em .doc/.odt sem link do SIREL fica só em aviso (decisão 70); anexo gráfico com link do SIREL é refeito pelo HTML (decisão 69).

## Critérios de "em dia"

| | Critério | Situação |
|---|---|---|
| ✓ | Catálogo completo (todos os tipos do escopo) | tipo 1: completo · tipo 2: completo · tipo 5: completo · tipo 6: completo |
| ✓ | Vínculos completos | completos |
| ✓ | Fila de textos vazia | 0 arquivo(s) a baixar |
| ✓ | Últimas 3 execuções sem erro | 0 com erro entre as últimas 3 |
| ✓ | Normas do Diário Oficial já presentes no catálogo (publicadas há mais de 7 dias) | nenhuma pendente |

## Números

- Fila de textos: 0 · situações dos arquivos já tratados: ok 8303 · texto_curto 47 · erro_definitivo 20 · ocr_sem_texto 20 · baixado 14 · formato_sem_extracao 9
- Estruturação: 6402 aceita(s), 1948 em revisão (76.7% de aceitação)
- Histórico: 1194 lei(s) com alteradoras conhecidas; 192 completa(s), 533 incompleta(s), 469 aguardando o texto da lei-base
- Diário Oficial: 0 ausente(s) do catálogo há mais de 7 dias; 8 ato(s) que só o Diário traz
- Tamanho de `dados/` + `docs/`: 206 MB

## Últimas execuções da rotina

| Quando (UTC) | Disparo | Duração | Erros | Etapas |
|---|---|---|---|---|
| 2026-12-10T01:13:58Z | workflow_dispatch | 9 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-09T07:57:23Z | workflow_dispatch | 79 min | 0 | textos: ok |
| 2026-12-09T06:30:22Z | workflow_dispatch | 326 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-08T09:19:22Z | workflow_dispatch | 161 min | 0 | textos: ok |
| 2026-12-08T06:30:03Z | workflow_dispatch | 326 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-07T09:19:04Z | workflow_dispatch | 161 min | 0 | textos: ok |
| 2026-12-07T06:29:39Z | workflow_dispatch | 325 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |

Relatórios de detalhe: `dados/catalogo/COBERTURA.md` · `dados/estruturado/RELATORIO.md` · `dados/historico/RELATORIO.md` · `dados/dopa/CONFERENCIA.md`.
