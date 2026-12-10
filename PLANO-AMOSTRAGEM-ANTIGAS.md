# Plano de amostragem das normas ANTIGAS (anteriores a 03/02/2009)

Rascunho de 10/12/2026 (regra 12). **Nada deste plano mexe em código, em `dados/` ou no `norma-core.js`.** Os números abaixo foram medidos direto em `dados/estruturado/sapl/*.json` + catálogo (`dados/catalogo/sapl/tipo-*.jsonl`), com `epocaDaNorma` (mesma conta do `RELATORIO.md`); o script de contagem e de sorteio é descartável e fica no scratchpad da sessão.

## 1. Por que agora

Concluída a carga (10/12, "EM DIA"), as **antigas somam 3.839 normas: 2.205 aceitas e 1.634 a revisar (57,4% de aceitação)**; as recentes ficaram em 93%. O levantamento anterior (`PLANO-REVISOES-E-ANTIGAS.md`, 27/11) cobriu **498 antigas** e afirmava que não havia lei ordinária antiga estruturada. Hoje há: **3.333 das 3.839 são leis ordinárias** (tipo 5 do catálogo; 469 são Leis Complementares, 29 Emendas à Lei Orgânica e 8 Leis Orgânicas), das quais, pela ementa, 1.267 denominam logradouro ou próprio público, 350 autorizam algo e 105 declaram utilidade pública (as outras 1.611 não caem em nenhum desses três padrões), e as famílias daquele levantamento (digitalização datilografada, compilação da fonte, promulgação parcial…) precisam ser **re-medidas na população inteira**. A CLAUDE.md já diz que falha dessa época **não é, por si só, defeito do motor**; falta saber **quanto do 1.634 é técnica antiga legítima, quanto é leitura errada do motor, quanto é defeito de fonte e quanto é falso alarme** — e se há **falso aceite** entre as 2.205 aceitas.

## 2. Perguntas que a amostra responde

1. **Causa real** de cada motivo de revisão nas antigas (técnica antiga × leitura errada × defeito de fonte × conferência rigorosa demais × erro do próprio ato).
2. **Quais famílias têm remédio determinístico** (classe 1) ou conferência por IA com amostra humana (classe 2, decisão 58), e quais ficam para revisão humana (classe 3) ou "fora da revisão" (classe 4, decisão 63).
3. **Falso aceite nas antigas aceitas** (erro silencioso: artigo engolido, bloco não lido, fecho errado), principalmente nas 523 aceitas com aviso `cabecalho_fora_do_padrao` (identidade vinda do catálogo) e nas 66 aceitas por OCR.
4. **Quanto da fila afeta texto vigente** (a norma é lei-base com alteradoras, é alteradora, ou não se liga a nada), para ordenar o que rever primeiro.

## 3. O que se sabe (medido em 10/12/2026)

| Década | 1890–1940 | 1950 | 1960 | 1970 | 1980 | 1990 | 2000–08 |
|---|---|---|---|---|---|---|---|
| aceitas / a revisar | 0/40 | 6/53 | 4/133 | 4/177 | 15/503 | 254/430 | 1.922/301 |

**A década decide mais do que o motivo.** Antes de 1990 praticamente nada é aceito.

| Método de extração | A revisar | Aceitas |
|---|---|---|
| `pdftotext` (inclui digitalização com camada de texto da própria fonte) | 844 | 7 |
| `ocr` (coletor, aviso `texto_de_ocr`) | 391 | 66 |
| `html_sirel` | 362 | 2.000 |
| `docx` | 37 | 132 |

Motivos nas 1.634 (uma norma pode ter vários): `cabecalho_nao_reconhecido` 1.162 · `rotulo_nao_confere_com_a_origem` 928 · `sem_fecho` 683 · `fecho_com_texto_demais` 322 · `sem_artigos` 190 · `tabela_no_corpo` 179 · `trecho_nao_localizado_na_origem` 124 · `texto_fora_da_arvore` 109 · `bloco_de_alteracao_sem_dono` 94 · `data_diverge_do_catalogo` 29 · `bloco_sem_fechamento_de_aspas` 23 · demais ≤ 19.
**Número de motivos por norma a revisar:** 1 → 485 · 2 → 411 · 3 → 509 · 4 ou mais → 229. As de 3+ motivos (738) são, pela hipótese do levantamento de 27/11, **texto ruim de digitalização/OCR** que derruba tudo junto (cabeçalho, rótulo, fecho); a amostra confere isso.

**Hipóteses já registradas, a confirmar ou derrubar (insumo, não autoridade):** (a) `fecho_com_texto_demais` com um só motivo (197) é a cópia do SIREL com timbre/fecho repetido (decisão 28 + pendência de 04/12 sobre o sufixo "- cr"); (b) `cabecalho_nao_reconhecido` isolado (116) é autógrafo sem epígrafe numerada, com identidade do catálogo; (c) `rotulo_nao_confere_com_a_origem` isolado (99) é ordinal datilografado ("Art19", "Art. lº") ou "§ 1º" sozinho; (d) `data_diverge_do_catalogo` (24) cai na decisão 59 quando há duas evidências independentes.

## 4. Desenho da amostra

**População:** as 3.839 antigas (`epocaDaNorma` = antiga). **Sorteio estratificado com semente fixa (20261210)**, sem reposição, ids em ordem crescente antes de embaralhar (reprodutível). **214 normas: 144 a revisar e 70 aceitas.** Estratos disjuntos, somando exatamente os universos (1.634 e 2.205):

| Estrato (a revisar) | Universo | n |
|---|---|---|
| R1 vários motivos · pdftotext · ≤1979 | 234 | 14 |
| R2 vários motivos · pdftotext · 1980s | 294 | 16 |
| R3 vários motivos · pdftotext · 1990s | 259 | 14 |
| R4 vários motivos · OCR · ≤1979 | 110 | 10 |
| R5 vários motivos · OCR · 1980–2008 | 146 | 10 |
| R6 vários motivos · HTML | 81 | 10 |
| R7 só `fecho_com_texto_demais` | 197 | 12 |
| R8 só `cabecalho_nao_reconhecido` | 116 | 12 |
| R9 só `rotulo_nao_confere_com_a_origem` | 99 | 12 |
| R10 só `sem_fecho` | 27 | 8 |
| R11 só `data_diverge_do_catalogo` | 24 | 6 |
| R12 só `bloco_sem_fechamento_de_aspas` | 12 | 4 |
| R13 promulgação parcial + vários motivos (docx e pdf de 2000–08) | 25 | 6 |
| R14 motivos raros isolados (**censo**) | 10 | 10 |

| Estrato (aceitas) | Universo | n |
|---|---|---|
| A1 HTML · 2000–08 · cabeçalho no padrão | 1.572 | 15 |
| A2 HTML · 2000–08 · `cabecalho_fora_do_padrao` | 232 | 10 |
| A3 HTML · 1990s | 172 | 10 |
| A4 OCR · 1990 em diante | 61 | 8 |
| A5 DOCX | 132 | 8 |
| A6 ≤ 1989 (qualquer forma, exceto DOCX) | 29 | 12 |
| A7 pdftotext (resto) | 7 | 7 |

**O que a amostra mede e o que não mede (honestidade estatística).** Com n entre 4 e 16 por estrato, ela **descobre famílias de causa e dá ordem de grandeza**, não certifica taxa por estrato (0 erros em 12 deixa o teto de 95% em ~25%, regra dos três). O único número com alguma força é o **erro silencioso nas aceitas**: 0 erros em 70 ⇒ teto de ~4% (aproximado, estratificado); ≥ 1 erro vira investigação da família inteira, não do caso. Estimativas por extrapolação (peso = universo/n do estrato) vêm sempre com a contagem bruta ao lado.

## 5. Protocolo de conferência (por norma)

Cada agente recebe um lote (Apêndice B) e, **por norma**, abre o texto (`dados/textos/sapl/<id>.txt`), o estruturado (`dados/estruturado/sapl/<id>.json`), o registro do catálogo e, quando existirem, o histórico (`dados/historico/sapl/<id>.json`) e os vínculos (`dados/catalogo/sapl/vinculos.jsonl`). Grava **uma linha JSON** com:

- `causa`: `tecnica_antiga` (o motor reprova corretamente) · `leitura_errada_do_motor` (citar regex/função candidata, sem editar) · `defeito_de_fonte` (OCR ruim, arquivo vazio/trocado, dois documentos, cópia repetida) · `conferencia_rigorosa_demais` (texto e estrutura certos; o motivo é falso alarme) · `erro_do_proprio_ato` (a lei publicada tem a falha) · `indeterminada` (dizer o que falta).
- `classe`: 1 regra determinística · 2 IA propõe, humano amostra (decisão 58) · 3 humano ponto a ponto · 4 defeito de fonte / fora da revisão (decisão 63). Para as aceitas: `erro_silencioso` = `sim` / `nao` / `talvez`, com o ponto exato.
- `afeta_texto_vigente`: `lei_base` · `alteradora` · `ambas` · `nenhuma`, com a conta tirada do histórico/vínculos (não do palpite).
- `evidencia`: **trecho curto literal do texto** + linha (nunca paráfrase); `confianca` alta/média/baixa.
- Para cada norma em que o agente disser "o motor erra", a **menor reprodução** (id + linha) que permita escrever teste de texto real depois.

**Regras para os agentes (regra 12):** prompt autocontido (Apêndice C); **somente leitura** do repositório, exceto o relatório e o JSONL pedidos no scratchpad; **nunca commit, push, coletor ou `estruturar.mjs`**; scripts só no scratchpad; não tratar texto de OCR como se estivesse certo, **nunca "corrigir" o texto**; não usar a palavra "consolidado" para texto vigente; **resposta do agente é insumo**.

## 6. Integração (sessão principal)

1. **Reconferência independente (regra 6):** abrir pessoalmente **todo** achado "leitura errada do motor", **todo** "erro silencioso" e **uma amostra de 20%** do restante (sorteada com semente), contra o texto, antes de aceitar a afirmação.
2. **Consolidar por família:** causa, contagem bruta na amostra, extrapolação ponderada para o universo (com a contagem bruta ao lado), classe, regra candidata, exemplo real mínimo, impacto em texto vigente.
3. **Relatório único** `PLANO-AMOSTRAGEM-ANTIGAS-RESULTADO.md` e perguntas ao mantenedor em rodadas (regra 11), cada pergunta com evidência real, alternativas e recomendação.
4. **Só depois** vêm correções: uma rodada por família, com teste de texto real que falha no código antigo, bateria antes/depois e CHANGELOG. Esta etapa **não implementa nada**.

## 7. Critério de término e travas

**Termina** quando houver, para cada estrato, causa dominante conhecida e destino (classe 1–4), e a resposta à pergunta 3 (erro silencioso). Não persegue 100% de aceitação. **Trava:** não afrouxar conferência para "passar" mais normas (a conferência existe para a norma duvidosa não ser dada como certa); nenhuma regra nova de leitura sem exemplo real e decisão do mantenedor; a norma "aceita" por proposta de IA leva selo próprio e nunca se confunde com "aceita por humano" (decisão 58).

## 8. Decisões do mantenedor (regra 11) — respondidas em 10/12/2026

1. **Tamanho:** 214 normas em 8 agentes (lotes de ~27), todos só de leitura.
2. **Incluir as 70 aceitas:** sim, para medir falso aceite (erro silencioso).
3. **Ordem de tratamento depois da amostra:** por volume (famílias que tiram mais normas da fila), com as leis de peso em plano à parte, em paralelo.

## Apêndice A — ids sorteados por estrato (semente 20261210)

| Estrato | Universo | n | ids |
|---|---|---|---|
| R1 multi·pdf·≤1979 | 234 | 14 | 11440, 12519, 13839, 14538, 14894, 15001, 15209, 15289, 16101, 16104, 16471, 18478, 18887, 44366 |
| R2 multi·pdf·1980s | 294 | 16 | 21498, 21518, 21529, 21628, 22783, 22796, 22932, 22962, 23453, 23697, 24128, 24252, 24304, 24447, 24957, 25085 |
| R3 multi·pdf·1990s | 259 | 14 | 25378, 25539, 25675, 25707, 26294, 26318, 26526, 26584, 27078, 27643, 27948, 28124, 28156, 28300 |
| R4 multi·ocr·≤1979 | 110 | 10 | 14895, 15027, 15214, 16120, 16842, 16876, 17837, 19330, 20614, 20615 |
| R5 multi·ocr·1980-2008 | 146 | 10 | 21510, 22866, 22875, 22879, 22911, 26225, 26232, 26572, 29169, 29498 |
| R6 multi·html | 81 | 10 | 9523, 15329, 16854, 17478, 18218, 19746, 21857, 27454, 33244, 34529 |
| R7 só fecho_com_texto_demais | 197 | 12 | 32317, 33965, 34038, 35050, 35300, 35302, 35526, 35531, 35537, 35654, 35704, 35939 |
| R8 só cabecalho_nao_reconhecido | 116 | 12 | 22787, 22797, 23154, 23356, 23789, 23796, 24253, 24281, 24320, 24693, 24801, 25108 |
| R9 só rotulo_nao_confere | 99 | 12 | 22698, 23803, 25669, 27441, 27526, 27752, 27759, 27928, 28977, 31563, 35288, 35357 |
| R10 só sem_fecho | 27 | 8 | 9188, 27975, 28370, 32168, 32868, 35365, 35582, 35729 |
| R11 só data_diverge | 24 | 6 | 30906, 32561, 33673, 34388, 34403, 34876 |
| R12 só bloco_sem_fechamento | 12 | 4 | 28859, 29705, 33299, 34079 |
| R13 promulgação parcial + multi·docx/pdf resto | 25 | 6 | 3, 27549, 30950, 32299, 32300, 33620 |
| R14 raros (censo) | 10 | 10 | 13651, 24318, 25679, 27873, 29129, 29512, 34530, 34856, 35123, 35933 |
| A1 aceita·html·2000-08·cab ok | 1572 | 15 | 30851, 30988, 31494, 32870, 33287, 33318, 34435, 34620, 34674, 34747, 34987, 35036, 35465, 35483, 35586 |
| A2 aceita·html·2000-08·cab fora do padrão | 232 | 10 | 30336, 30339, 30537, 30562, 30613, 30646, 30729, 31840, 32483, 33117 |
| A3 aceita·html·1990s | 172 | 10 | 28570, 29737, 29952, 30026, 30182, 30190, 30241, 30290, 30292, 30327 |
| A4 aceita·ocr·1990+ | 61 | 8 | 25644, 26863, 27764, 27771, 28359, 28507, 29319, 29329 |
| A5 aceita·docx | 132 | 8 | 28791, 29543, 30774, 30818, 33600, 34904, 35164, 35334 |
| A6 aceita·≤1989 (todas as formas) | 29 | 12 | 10150, 11078, 11442, 13018, 13149, 19672, 22668, 23530, 24452, 24762, 24930, 25138 |
| A7 aceita·pdf (resto) | 7 | 7 | 26970, 30565, 31460, 31601, 31971, 31975, 31979 |

## Apêndice B — lotes para os agentes (rodízio dentro de cada estrato)

| Lote | n | ids |
|---|---|---|
| L1 | 27 | 11440, 15289, 15329, 19330, 19746, 21510, 22783, 23356, 24281, 25085, 25138, 25675, 28300, 29129, 29329, 29543, 30190, 30613, 30906, 31563, 31979, 32299, 33117, 35300, 35465, 35582, 35586 |
| L2 | 27 | 9188, 13839, 17837, 18478, 21857, 22962, 23530, 23796, 24252, 24801, 25707, 27454, 27873, 27948, 28359, 28977, 29169, 29952, 30290, 30774, 30950, 30988, 31460, 32483, 34388, 34435, 35526 |
| L3 | 27 | 10150, 15209, 16104, 20614, 22866, 23697, 24320, 24957, 25539, 25669, 27441, 27643, 28507, 30292, 30327, 30646, 31975, 32300, 32868, 33244, 33287, 34747, 34876, 35050, 35123, 35334, 35654 |
| L4 | 27 | 11442, 16101, 16120, 16471, 16854, 22668, 22698, 22879, 22932, 23453, 24693, 25644, 25679, 26318, 26526, 27928, 29737, 30537, 30851, 31601, 32561, 33600, 33620, 35036, 35365, 35531, 35704 |
| L5 | 27 | 14538, 16842, 18218, 19672, 20615, 21498, 21628, 22911, 23154, 24318, 24762, 26970, 27549, 27975, 28124, 28791, 28859, 29319, 30241, 30339, 33965, 34620, 34674, 35288, 35357, 35939, 44366 |
| L6 | 27 | 3, 12519, 14894, 15027, 16876, 23803, 24128, 24253, 24447, 24452, 24930, 26232, 26584, 27526, 27764, 28570, 30729, 31494, 31971, 32317, 33299, 34529, 34856, 35164, 35302, 35483, 35729 |
| L7 | 26 | 9523, 13018, 13149, 15214, 18887, 21518, 22796, 22797, 25108, 25378, 26225, 26863, 27752, 28156, 28370, 29498, 29512, 30026, 30336, 30818, 32870, 33673, 34079, 34530, 34987, 35537 |
| L8 | 26 | 11078, 13651, 14895, 15001, 17478, 21529, 22787, 22875, 23789, 24304, 26294, 26572, 27078, 27759, 27771, 29705, 30182, 30562, 30565, 31840, 32168, 33318, 34038, 34403, 34904, 35933 |

## Apêndice C — prompt-modelo do agente (autocontido)

> Você é um agente de **pesquisa somente leitura** do projeto Norma (texto vigente da legislação de Porto Alegre; precisão técnica é o critério; na dúvida diga "indeterminada", nunca chute). Repositório: `/home/user/norma-poa`. **Proibido:** editar qualquer arquivo do repositório, `git commit/push`, rodar `ingestao/estruturar.mjs`, coletores ou qualquer script que escreva em `dados/`/`docs/`; "corrigir" texto de lei ou de OCR; chamar o texto vigente de "consolidado". Scripts temporários só em `<scratchpad>/amostra/L<n>/`. **Tarefa:** para cada id do seu lote (`<lista>`), abra `dados/textos/sapl/<id>.txt` (texto lido), `dados/estruturado/sapl/<id>.json` (`verificacao.motivos`, `avisos`, `dispositivos`), o registro do catálogo (`dados/catalogo/sapl/tipo-*.jsonl`, última ocorrência do `idSapl`), e o histórico/vínculos se existirem. Contexto: a norma é anterior a 03/02/2009 (técnica legislativa diferente; falha dessa época não é, por si só, defeito do motor). Leia `CLAUDE.md` (seções "Invariantes de domínio" e "Decisões do mantenedor") antes. **Entrega:** (1) `<scratchpad>/amostra/L<n>/resultado.jsonl`, uma linha por id, campos `id, causa, classe, erro_silencioso (só aceitas), afeta_texto_vigente, evidencia (trecho literal curto + linha), confianca, reproducao_minima, observacao`; (2) `<scratchpad>/amostra/L<n>/relatorio.md` com resumo por estrato, padrões que se repetem e o que ficou indeterminado. Taxonomia de `causa` e de `classe` no §5 do plano (`PLANO-AMOSTRAGEM-ANTIGAS.md`). Responda só com os caminhos dos dois arquivos e 5 linhas de resumo.
