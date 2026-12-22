# Situação do acervo

Gerado em 2026-12-22T07:40:05.942Z por `ingestao/situacao.mjs`. Não editar à mão.

**Estado: EM DIA**

## O que fazer agora

- 1948 norma(s) aguardam revisão da leitura automática (motivo mais frequente: `cabecalho_nao_reconhecido`, 1199): ROTEIRO.md, tarefa 1.
- 534 histórico(s) incompleto(s) e 0 com erro: ROTEIRO.md, tarefa 4.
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

- Fila de textos: 0 · situações dos arquivos já tratados: ok 8319 · texto_curto 47 · erro_definitivo 20 · ocr_sem_texto 20 · baixado 14 · formato_sem_extracao 9
- Estruturação: 6418 aceita(s), 1948 em revisão (76.7% de aceitação)
- Histórico: 1196 lei(s) com alteradoras conhecidas; 193 completa(s), 534 incompleta(s), 469 aguardando o texto da lei-base
- Diário Oficial: 0 ausente(s) do catálogo há mais de 7 dias; 8 ato(s) que só o Diário traz
- Tamanho de `dados/` + `docs/`: 207 MB

## Últimas execuções da rotina

| Quando (UTC) | Disparo | Duração | Erros | Etapas |
|---|---|---|---|---|
| 2026-12-22T07:40:05Z | schedule | 10 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-21T17:20:31Z | workflow_dispatch | 1 min | 0 | dopa: ok |
| 2026-12-21T07:14:44Z | schedule | 8 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-20T06:12:27Z | schedule | 8 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-19T06:12:02Z | schedule | 7 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-18T17:19:49Z | workflow_dispatch | 1 min | 0 | dopa: ok |
| 2026-12-18T06:39:20Z | schedule | 12 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |

Relatórios de detalhe: `dados/catalogo/COBERTURA.md` · `dados/estruturado/RELATORIO.md` · `dados/historico/RELATORIO.md` · `dados/dopa/CONFERENCIA.md`.
