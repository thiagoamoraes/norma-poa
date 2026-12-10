# Resultado da amostragem das normas antigas (10/12/2026)

Amostra de 214 normas anteriores a 03/02/2009 (144 a revisar + 70 aceitas), semente 20261210, 8 agentes só de leitura (L1–L8). Plano: `PLANO-AMOSTRAGEM-ANTIGAS.md`; decisão 71.

**Status desta versão:** relatório **preliminar**. Os 214 resultados dos agentes foram recebidos e agregados. A reconferência independente (plano §6) está **parcial**: o que foi reconferido pela sessão principal está marcado **[reconferido]**; o resto é afirmação de agente (**[agente]**), insumo e não autoridade. Contagens são **brutas da amostra**; a amostra não certifica taxa por estrato (decisão 71).

## 1. Respostas às perguntas do plano

1. **Causa dominante na fila a revisar (144):** defeito de fonte (arquivo trocado, HTML truncado, PDF sem camada de texto confiável, OCR ruim, cabeçalho sem número) domina nos estratos de PDF e OCR. Leitura errada do motor aparece em todos os estratos, em menor número, e concentra-se em poucas famílias (seção 3). Conferência rigorosa demais: 6 casos em 214 [agente].
2. **Erro silencioso nas aceitas (70):** os agentes marcaram **17 "sim", 16 "talvez" e 37 "não"** [agente]. Dois "sim" foram reconferidos como reais (seção 2). **A taxa de falso aceite entre as antigas aceitas não é desprezível**: a família dominante é a **perda ou colagem de palavras nos HTML do SIREL**, que a conferência de conservação não vê por comparar o texto estruturado com o próprio texto lido.
3. **Texto vigente afetado:** 67 casos "lei-base", 36 "alteradora", 21 "ambas", 90 "nenhuma" [agente].

## 2. Achados reconferidos pela sessão principal

| # | Achado | Evidência independente |
|---|---|---|
| 1 | **Timbre de página "PREFEITURA MUNICIPAL DE PORTO ALEGRE" sem data abre o fecho no meio do corpo.** | `norma-core.js:611-613`: a 1ª alternativa do `reFecho` não exige data nem fim de linha (as outras três exigem a linha inteira). Medido em `dados/estruturado/`: **8 normas aceitas com "Art." dentro do fecho** (26970, 27865, 28068, 28212, 28506, 29253, 37372, 42223); 28068 está aceita com 1 artigo e os Arts. 2º–4º ficaram no fecho. No acervo, 659 textos têm o timbre sem data depois do 1º "Art.", 351 reprovados por `fecho_com_texto_demais`. **Contradiz a regra "regex estrita: a linha inteira"** do `CLAUDE.md`. |
| 2 | **OCR "inciso |" (id 28507, LC 377/1996, aceita):** o motor emitiu `replace_text` no art. 38 inteiro. | `dados/historico/sapl/25559.json`: o estado de `art-38` desde a LC 377 é ".. \| - Murá-los ou cercá-los…", isto é, o caput foi trocado pelo texto do inciso I; `art-38/inc-I` ficou intacto. **Erro silencioso que chega ao texto vigente.** |
| 3 | Famílias de rótulo mal lido, no acervo inteiro (não só antigas) | Medido por regex simples: "Art. lº/Iº/\|º" no início de linha: **64, todas a revisar**. "$ 1º"/"( 1º" no lugar de "§": **64 (9 aceitas)**. Ponto/vírgula solto antes de "Art.": **124 (5 aceitas)**. Glifo "®": **72 (41 aceitas)**. A regex de "Art. 19/29/39" ficou ruidosa (artigos 19/29/39 legítimos) e **não vale como medida**. |

**Mais reconferidos (10/12/2026, tarde):**

| # | Achado | Evidência independente |
|---|---|---|
| 4 | **Id 30818 (LC 458/2000, aceita): bloco de alteração fechado no 1º "(NR)" com a aspa ainda aberta.** | Texto: o art. 2º traz `“Art. 194 … devem ser; (NR)` seguido de `Parágrafo único. …”`; o art. 5º traz `§ 1º … § 2º … ...” (NR)`. Árvore estruturada: `art-2/par-unico` e `art-5/par-2` existem como dispositivos da PRÓPRIA alteradora (fantasmas); a inclusão do parágrafo único do art. 194 e o § 2º do art. 266 da LC 420 não viram comando. O glifo "®" (º do DOCX) também fica no texto. **Erro silencioso confirmado**, afeta lei-base (LC 420, de peso). |
| 5 | **Histórico gerado sobre base que o estruturador não aceitou, sem aviso.** Caso 27526 (LC 317/1994): "Art. lº" foi engolido pelo preâmbulo; `art-4` da árvore é o Art. 5º original ("O proprietário que custear…"), e o histórico aplicou a LC 616/2009 (`replace_text` com o texto do Art. 4º novo) sobre ele. | `dados/historico/sapl/27526.json`: `baseConferida=false`, `aConferir` vazio. **Medido no acervo:** 109 históricos com mais de um estado por dispositivo estão sobre base "a revisar" (`baseConferida=false`); **32 deles sem `aConferir`** (ex.: 27526, 26526, 37422, 28799, 38364). Falta verificar se a consulta mostra aviso de base não conferida (decisão 57-3 prevê "a conferir" só para alteradora a revisar). |

## 3. Famílias de causa (insumo dos agentes; a reconferir antes de qualquer regra)

| Família | Exemplos (ids) | Classe sugerida | Observação |
|---|---|---|---|
| A. Timbre sem data abre o fecho | 16120, 33620, 20615, 26970, 29498, 28068 | 1 (regra determinística) | **Reconferido (achado 1).** Maior volume; corrigir exige edição pontual no core (regra 10) e bateria antes/depois. |
| B. Palavras perdidas/coladas nos HTML do SIREL | 25138, 35465, 28570, 30729, 13018, 13149, 30290, 29952, 32483, 34388, 27441, 35050 | 3 (humano) até achar a causa | **Causa indeterminada:** falta o HTML bruto (`dados/_bruto` fora do git). `htmlSirelParaTexto` não separa `<td>` (células coladas) [agente]. Próximo passo: obter os HTMLs de 6–8 ids e comparar. |
| C. OCR: "º" lido como 9/2/Q, "l" no lugar de 1, "11/111" no lugar de II/III | 16101, 22698, 22879, 22932, 23453, 20614, 22866, 24957, 21518, 22796, 25378 | 4 / pergunta | Todas reprovadas corretamente pela conferência de rótulo. Corrigir esbarra em "OCR nunca é corrigido" e na decisão 32; **pergunta ao mantenedor**. |
| D. "$" ou "(" no lugar de "§" (OCR) | 27975, 29319, 24318 | 1 se houver regra segura | 9 aceitas medidas (achado 3): falso aceite sem acusação. |
| E. Ponto solto antes do rótulo | 25669; aceitas 25639, 25645, 32986 | 1 | Dispositivos engolidos nas 3 aceitas [agente]; contagens medidas no achado 3. |
| F. Cópias repetidas com carimbo final diferente ("10499- cr", "10441- a") | 35050, 35654, 35531, 35704, 35526, 35537, 35302 | 1, decisão 28 estendida | Já havia pergunta aberta (decisão não respondida sobre "- cr"); a amostra a reforça. |
| G. Bloco de alteração fechado no 1º "(NR)" com aspa ainda aberta | 30818 (aceita), 31563 | 3 | 30818: dois comandos da LC 458 sobre a LC 420 perdidos [agente]. |
| H. Histórico gerado sobre base reprovada, deslocada ou já compilada | 27526, 15027, 12519, 22932, 18887, 29512, 26743, 14895, 23346 | 1/3 | 27526: "Art. lº" engoliu o Art. 1º e o histórico aplicou alteradoras no artigo errado, sem aviso [agente]. LC 420 (29512) e LC 284 (26743) são edições já compiladas: candidatas à lista da decisão 57(2). |
| I. Rótulo × acento ("Paragrafo unico") | 27928, 27752, 27759 | 1 | Relaxar conferência exige decisão do mantenedor (decisão 25: só restringe). |
| J. "§ 1º - texto" lido como "Parágrafo único." | 16854 (32 normas no acervo [agente]) | 1 | Decisão 5 só vale sem travessão. |
| K. Ementa do catálogo com palavra quebrada ("de\r\nzembro") | 30565 | 1 | Limite superior de 75 ementas, 52 antes de 2009 [agente]. |
| L. Promulgação parcial com histórico de lei inteira; arquivo com dois documentos | 32299, 32300, 24447 | 3 | Decisões 66 e 67. |
| M. Outros | 17478 (LC 7: o texto está em `lc 07.doc`, o HTML é casca), 16471 (livreto de 1975/76 com histórico, contra a decisão 63), 30292 (`artigosQueMexemEmAnexo` corta na 1ª aspa), 10150 e 10025 (alíneas sob artigo sem nó), 33600 (continuação de caput vira "§ 6º" falso) | 3/4 | Cada um com exemplo real mínimo. |

## 4. Tabela de causa por estrato (contagem bruta, agente)

| Estrato | n | Defeito de fonte | Leitura errada do motor | Técnica antiga | Erro do ato | Rigorosa demais | Aceita/indeterm. |
|---|---|---|---|---|---|---|---|
| R1 multi·pdf ≤1979 | 14 | 13 | 0 | 1 | 0 | 0 | 0 |
| R2 multi·pdf 1980s | 16 | 14 | 2 | 0 | 0 | 0 | 0 |
| R3 multi·pdf 1990s | 14 | 11 | 2 | 0 | 0 | 0 | 1 |
| R4 multi·ocr ≤1979 | 10 | 8 | 2 | 0 | 0 | 0 | 0 |
| R5 multi·ocr 1980–2008 | 10 | 7 | 3 | 0 | 0 | 0 | 0 |
| R6 multi·html | 10 | 9 | 1 | 0 | 0 | 0 | 0 |
| R7 só fecho_com_texto_demais | 12 | 10 | 0 | 1 | 0 | 1 | 0 |
| R8 só cabeçalho não reconhecido | 12 | 12 | 0 | 0 | 0 | 0 | 0 |
| R9 só rótulo não confere | 12 | 5 | 3 | 0 | 1 | 3 | 0 |
| R10 só sem fecho | 8 | 3 | 2 | 0 | 3 | 0 | 0 |
| R11 só data diverge | 6 | 6 | 0 | 0 | 0 | 0 | 0 |
| R12 só bloco sem fechamento | 4 | 0 | 1 | 2 | 1 | 0 | 0 |
| R13 promulgação parcial + resto | 6 | 4 | 1 | 1 | 0 | 0 | 0 |
| R14 raros | 10 | 3 | 3 | 1 | 1 | 2 | 0 |

As aceitas (A1–A7, 70 normas) estão na seção 1, item 2. Extrapolação ponderada para o universo **não foi feita**: a amostra não certifica taxa por estrato (decisão 71).

## 5. O que falta para fechar o plano

1. Reconferir pessoalmente os demais achados "leitura errada do motor" (30) e "erro silencioso: sim" (17), mais 20% do restante com semente. Feitos até aqui: achados 1–3 da seção 2.
2. Obter os HTMLs brutos de uma amostra pequena (25138, 35465, 28570, 30729, 13018, 29543) para decidir se a perda de palavras (família B) é da fonte ou do extrator. Sem isso a família B fica sem classe.
3. Perguntar ao mantenedor (regra 11) em rodadas, **por volume**: (a) timbre sem data (família A), (b) "- cr" na decisão 28 (família F), (c) OCR em ordinais e romanos (C), (d) "$" no lugar de "§" (D), (e) LC 420 e LC 284 na decisão 57(2) (H), (f) LC 7: ler o `lc 07.doc` (M).
4. Só depois: uma rodada de código por família, com teste de texto real que falha no código antigo, bateria antes/depois e CHANGELOG. **Esta etapa não implementa nada.**
