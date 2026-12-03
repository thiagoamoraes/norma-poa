# Situação do acervo

Gerado em 2026-12-03T06:28:59.092Z por `ingestao/situacao.mjs`. Não editar à mão.

**Estado: EM CARGA**

## O que fazer agora

- 790 norma(s) aguardam revisão da leitura automática (motivo mais frequente: `fecho_com_texto_demais`, 289): ROTEIRO.md, tarefa 1.
- 278 histórico(s) incompleto(s) e 0 com erro: ROTEIRO.md, tarefa 4.
- 1 arquivo(s) tiveram o download adiado por falha da fonte (`falha_temporaria` em `dados/textos/sapl/_indice.jsonl`); são tentados de novo sozinhos. Só é preciso agir se o número crescer noite após noite.
- 9 arquivo(s) baixado(s) sem extração de texto (formato não suportado ou falha): conferir `dados/textos/sapl/_indice.jsonl`. Lei em .doc/.odt sem link do SIREL fica só em aviso (decisão 70); anexo gráfico com link do SIREL é refeito pelo HTML (decisão 69).

## Critérios de "em dia"

| | Critério | Situação |
|---|---|---|
| ✓ | Catálogo completo (todos os tipos do escopo) | tipo 1: completo · tipo 2: completo · tipo 5: completo · tipo 6: completo |
| ✓ | Vínculos completos | completos |
| ✗ | Fila de textos vazia | 2922 arquivo(s) a baixar |
| ✓ | Últimas 3 execuções sem erro | 0 com erro entre as últimas 3 |
| ✓ | Normas do Diário Oficial já presentes no catálogo (publicadas há mais de 7 dias) | nenhuma pendente |

Ritmo: 2641 arquivo(s) baixados nos últimos 7 dias (cerca de 440 por dia ativo); previsão de esvaziar a fila: **cerca de 7 dia(s)**, se o ritmo se mantiver.

## Números

- Fila de textos: 2922 · situações dos arquivos já tratados: ok 5432 · texto_curto 30 · erro_definitivo 10 · formato_sem_extracao 9 · ocr_sem_texto 5 · baixado 1 · falha_temporaria 1
- Estruturação: 4672 aceita(s), 790 em revisão (85.5% de aceitação)
- Histórico: 1193 lei(s) com alteradoras conhecidas; 125 completa(s), 278 incompleta(s), 790 aguardando o texto da lei-base
- Diário Oficial: 0 ausente(s) do catálogo há mais de 7 dias; 3 ato(s) que só o Diário traz
- Tamanho de `dados/` + `docs/`: 172 MB

## Últimas execuções da rotina

| Quando (UTC) | Disparo | Duração | Erros | Etapas |
|---|---|---|---|---|
| 2026-12-03T06:28:58Z | workflow_dispatch | 323 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-12-02T09:19:56Z | workflow_dispatch | 161 min | 0 | textos: ok |
| 2026-12-02T06:29:44Z | workflow_dispatch | 325 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-11-30T09:19:20Z | workflow_dispatch | 161 min | 0 | textos: ok |
| 2026-11-30T06:29:27Z | workflow_dispatch | 325 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |
| 2026-11-29T09:19:17Z | workflow_dispatch | 161 min | 0 | textos: ok |
| 2026-11-29T06:29:39Z | workflow_dispatch | 325 min | 0 | novidades: ok, dopa: ok, catalogo: ok, vinculos: ok, textos: ok |

Relatórios de detalhe: `dados/catalogo/COBERTURA.md` · `dados/estruturado/RELATORIO.md` · `dados/historico/RELATORIO.md` · `dados/dopa/CONFERENCIA.md`.
