# Situação do acervo

Gerado em 2026-12-17T07:23:09.612Z por `ingestao/situacao.mjs`. Não editar à mão.

**Estado: EM CARGA**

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
| ✗ | Últimas 3 execuções sem erro | 1 com erro entre as últimas 3 |
| ✓ | Normas do Diário Oficial já presentes no catálogo (publicadas há mais de 7 dias) | nenhuma pendente |

## Números

- Fila de textos: 0 · situações dos arquivos já tratados: ok 8312 · texto_curto 47 · erro_definitivo 20 · ocr_sem_texto 20 · baixado 14 · formato_sem_extracao 9
- Estruturação: 6411 aceita(s), 1948 em revisão (76.7% de aceitação)
- Histórico: 1194 lei(s) com alteradoras conhecidas; 192 completa(s), 533 incompleta(s), 469 aguardando o texto da lei-base
- Diário Oficial: 0 ausente(s) do catálogo há mais de 7 dias; 8 ato(s) que só o Diário traz
- Tamanho de `dados/` + `docs/`: 208 MB

## Últimas execuções da rotina

| Quando (UTC) | Disparo | Duração | Erros | Etapas |
|---|---|---|---|---|
| 2026-12-17T07:23:09Z | schedule | 18 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-16T17:19:47Z | workflow_dispatch | 1 min | 0 | dopa: ok |
| 2026-12-16T02:43:11Z | schedule | 5 min | 1 | novidades: erro, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-15T17:19:40Z | workflow_dispatch | 1 min | 0 | dopa: ok |
| 2026-12-15T02:46:01Z | schedule | 8 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-14T17:19:40Z | workflow_dispatch | 0 min | 0 | dopa: ok |
| 2026-12-11T17:19:41Z | workflow_dispatch | 1 min | 0 | dopa: ok |

Relatórios de detalhe: `dados/catalogo/COBERTURA.md` · `dados/estruturado/RELATORIO.md` · `dados/historico/RELATORIO.md` · `dados/dopa/CONFERENCIA.md`.
