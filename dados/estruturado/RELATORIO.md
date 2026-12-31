# Estruturação — relatório

Gerado em 2026-12-31T17:19:06.108Z por `ingestao/estruturar.mjs` (versão do estruturador: 33). Não editar à mão.

Uma norma só é **aceita** quando passa em todas as conferências: cabeçalho igual ao do catálogo (número, data, tipo), artigos numerados sem salto, rótulos iguais aos do texto de origem, nenhum texto fora da árvore, fecho presente. O resto vai para **revisar**, com o motivo.

Textos baixados: 8440 · com texto extraído e estruturados: 8397

| Situação | Normas | % |
|---|---|---|
| aceita | 6448 | 76.8% |
| revisar | 1949 | 23.2% |

## Por época (corte: sanção da LC 611, 03/02/2009)

Antes do corte a técnica legislativa era outra: falhas de compilação são esperadas e não medem o leitor. **A taxa das recentes é a que mede o motor.**

| Época | Aceitas | A revisar | Taxa de aceitação |
|---|---|---|---|
| recente | 4243 | 315 | 93.1% |
| antiga | 2205 | 1634 | 57.4% |

## Revisão humana

O motor lê; o revisor decide em `docs/revisao.html`. **Aceita pelo motor** e **aceita por humano** são contadas separadamente: só a primeira mede o leitor. Decisão de versão antiga do texto ou do leitor volta como **desatualizada**.

| Situação | Recentes | Antigas | Total |
|---|---|---|---|
| aceita motor | 4243 | 2205 | 6448 |
| aceita humano | 0 | 0 | 0 |
| corrigida | 0 | 0 | 0 |
| defeito de fonte | 0 | 0 | 0 |
| encaminhada | 0 | 0 | 0 |
| pendente | 315 | 1634 | 1949 |
| desatualizada | 0 | 0 | 0 |



### Motivos de revisão nas recentes

| Motivo | Normas |
|---|---|
| `fecho_com_texto_demais` | 89 |
| `rotulo_nao_confere_com_a_origem` | 83 |
| `data_diverge_do_catalogo` | 47 |
| `cabecalho_nao_reconhecido` | 37 |
| `sem_fecho` | 37 |
| `promulgacao_parcial` | 21 |
| `sem_artigos` | 17 |
| `tabela_no_corpo` | 17 |
| `bloco_sem_fechamento_de_aspas` | 15 |
| `endereco_repetido` | 10 |
| `bloco_de_alteracao_sem_dono` | 9 |
| `numero_diverge_do_catalogo` | 9 |
| `trecho_nao_localizado_na_origem` | 8 |
| `rotulo_embutido_no_texto` | 8 |
| `texto_fora_da_arvore` | 6 |
| `alteracao_sem_aspas_nao_delimitada` | 6 |
| `aspa_de_abertura_ausente` | 5 |

## Motivos de revisão (todas as épocas)

(uma norma pode ter mais de um)

| Motivo | Normas | % do total |
|---|---|---|
| `cabecalho_nao_reconhecido` | 1199 | 14.3% |
| `rotulo_nao_confere_com_a_origem` | 1011 | 12% |
| `sem_fecho` | 720 | 8.6% |
| `fecho_com_texto_demais` | 411 | 4.9% |
| `sem_artigos` | 207 | 2.5% |
| `tabela_no_corpo` | 196 | 2.3% |
| `trecho_nao_localizado_na_origem` | 132 | 1.6% |
| `texto_fora_da_arvore` | 115 | 1.4% |
| `bloco_de_alteracao_sem_dono` | 103 | 1.2% |
| `data_diverge_do_catalogo` | 76 | 0.9% |
| `bloco_sem_fechamento_de_aspas` | 38 | 0.5% |
| `promulgacao_parcial` | 38 | 0.5% |
| `rotulo_embutido_no_texto` | 27 | 0.3% |
| `endereco_repetido` | 17 | 0.2% |
| `numero_diverge_do_catalogo` | 14 | 0.2% |
| `alteracao_sem_aspas_nao_delimitada` | 11 | 0.1% |
| `tipo_sem_suporte` | 8 | 0.1% |
| `aspa_de_abertura_ausente` | 5 | 0.1% |
| `tipo_diverge_do_catalogo` | 1 | 0% |

## Textos idênticos em registros diferentes

A fonte liga o mesmo texto a mais de um registro; o catálogo não é corrigido e o dashboard avisa.

- `1` = `41598`
- `3528` = `42474`
- `4820` = `43067`
- `7693` = `44366`
- `8079` = `8080`
- `8080` = `8079`
- `9101` = `9103`, `9102`
- `9102` = `9103`, `9101`
- `9103` = `9102`, `9101`
- `10335` = `33953`, `33952`, `33935`, `33911`, `33910`
- `11660` = `11675`
- `11675` = `11660`
- `18218` = `19746`
- `18490` = `21857`, `19808`, `19667`, `19519`, `19021`, `18502`
- `18502` = `21857`, `19808`, `19667`, `19519`, `19021`, `18490`
- `19021` = `21857`, `19808`, `19667`, `19519`, `18502`, `18490`
- `19330` = `29170`
- `19519` = `21857`, `19808`, `19667`, `19021`, `18502`, `18490`
- `19667` = `21857`, `19808`, `19519`, `19021`, `18502`, `18490`
- `19675` = `33244`, `36914`, `36188`, `31822`, `34136`, `26624`
- `19746` = `18218`
- `19808` = `21857`, `19667`, `19519`, `19021`, `18502`, `18490`
- `20569` = `20835`
- `20835` = `20569`
- `21857` = `19808`, `19667`, `19519`, `19021`, `18502`, `18490`
- `23346` = `23347`
- `23347` = `23346`
- `23562` = `23681`
- `23681` = `23562`
- `24374` = `24447`
- `24447` = `24374`
- `25554` = `25626`
- `25626` = `25554`
- `26196` = `26363`
- `26363` = `26196`
- `26624` = `33244`, `36914`, `36188`, `31822`, `34136`, `19675`
- `29170` = `19330`
- `30971` = `31030`, `30973`
- `30973` = `31030`, `30971`
- `31030` = `30973`, `30971`
- `31822` = `33244`, `36914`, `36188`, `34136`, `26624`, `19675`
- `32299` = `32300`
- `32300` = `32299`
- `33244` = `36914`, `36188`, `31822`, `34136`, `26624`, `19675`
- `33814` = `33945`, `33816`, `33815`
- `33815` = `33945`, `33816`, `33814`
- `33816` = `33945`, `33815`, `33814`
- `33910` = `33953`, `33952`, `33935`, `33911`, `10335`
- `33911` = `33953`, `33952`, `33935`, `33910`, `10335`
- `33935` = `33953`, `33952`, `33911`, `33910`, `10335`
- `33945` = `33816`, `33815`, `33814`
- `33952` = `33953`, `33935`, `33911`, `33910`, `10335`
- `33953` = `33952`, `33935`, `33911`, `33910`, `10335`
- `34136` = `33244`, `36914`, `36188`, `31822`, `26624`, `19675`
- `36188` = `33244`, `36914`, `31822`, `34136`, `26624`, `19675`
- `36914` = `33244`, `36188`, `31822`, `34136`, `26624`, `19675`
- `39468` = `39472`
- `39472` = `39468`
- `39836` = `40476`
- `40476` = `39836`
- `41219` = `41220`
- `41220` = `41219`
- `41381` = `41384`
- `41384` = `41381`
- `41434` = `41435`
- `41435` = `41434`
- `41598` = `1`
- `41770` = `41771`
- `41771` = `41770`
- `41842` = `41853`
- `41853` = `41842`
- `41860` = `41864`
- `41864` = `41860`
- `42454` = `42455`
- `42455` = `42454`
- `42474` = `3528`
- `42987` = `43595`
- `43067` = `4820`
- `43595` = `42987`
- `43808` = `43809`
- `43809` = `43808`
- `44366` = `7693`
- `45243` = `45261`
- `45261` = `45243`
- `47858` = `47859`
- `47859` = `47858`
- `49601` = `49602`
- `49602` = `49601`

## Avisos (não reprovam)

| Aviso | Normas | % do total |
|---|---|---|
| `tem_anexo` | 1015 | 12.1% |
| `cabecalho_fora_do_padrao` | 841 | 10% |
| `anexo_preservado_nao_interpretado` | 562 | 6.7% |
| `texto_de_ocr` | 476 | 5.7% |
| `anexo_grafico_nao_lido` | 452 | 5.4% |
| `revogacao_nao_interpretada` | 76 | 0.9% |
| `dispositivo_muito_longo` | 66 | 0.8% |
| `paragrafo_numerado_sem_irmao` | 42 | 0.5% |
| `possivel_dispositivo_embutido` | 34 | 0.4% |

## Fila de revisão — recentes (prioridade; só pendentes e desatualizadas)

- Emenda à Lei Orgânica nº 43, de 25 de maio de 2017 (`44305`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Emenda à Lei Orgânica nº 42, de 03 de agosto de 2016 (`44307`): cabecalho_nao_reconhecido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Emenda à Lei Orgânica nº 35, de 18 de junho de 2012 (`38297`): bloco_sem_fechamento_de_aspas
- Emenda à Lei Orgânica nº 31, de 15 de junho de 2011 (`37352`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 1.075, de 14 de julho de 2026 (`51485`): promulgacao_parcial, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 1.074, de 09 de julho de 2026 (`51463`): bloco_sem_fechamento_de_aspas, aspa_de_abertura_ausente
- Lei Complementar municipal nº 1.062, de 15 de dezembro de 2025 (`50793`): data_diverge_do_catalogo
- Lei Complementar municipal nº 1.037, de 02 de fevereiro de 2025 (`49739`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 1.031, de 30 de janeiro de 2025 (`49654`): data_diverge_do_catalogo
- Lei Complementar municipal nº 1.011, de 10 de maio de 2024 (`48437`): aspa_de_abertura_ausente
- Lei Complementar municipal nº 964, de 22 de dezembro de 2022 (`48226`): aspa_de_abertura_ausente
- Lei Complementar municipal nº 957, de 28 de setembro de 2022 (`44376`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 951, de 17 de agosto de 2022 (`44158`): sem_artigos, sem_fecho
- Lei Complementar municipal nº 932, de 06 de janeiro de 2022 (`43595`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 925, de 20 de dezembro de 2021 (`43543`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 915, de 29 de setembro de 2021 (`43376`): rotulo_nao_confere_com_a_origem, alteracao_sem_aspas_nao_delimitada
- Lei Complementar municipal nº 896, de 05 de janeiro de 2021 (`42987`): numero_diverge_do_catalogo, data_diverge_do_catalogo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 882, de 21 de maio de 2020 (`42586`): data_diverge_do_catalogo
- Lei Complementar municipal nº 878, de 15 de maio de 2020 (`42577`): data_diverge_do_catalogo
- Lei Complementar municipal nº 872, de 10 de janeiro de 2020 (`42401`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 868, de 10 de dezembro de 2019 (`42356`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 859, de 03 de setembro de 2019 (`42216`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 853, de 02 de julho de 2019 (`42122`): tabela_no_corpo
- Lei Complementar municipal nº 835, de 26 de julho de 2018 (`41723`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 822, de 12 de dezembro de 2017 (`41463`): data_diverge_do_catalogo
- Lei Complementar municipal nº 818, de 11 de setembro de 2017 (`41347`): sem_fecho, alteracao_sem_aspas_nao_delimitada
- Lei Complementar municipal nº 813, de 20 de março de 2017 (`41179`): cabecalho_nao_reconhecido, sem_fecho, bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 810, de 04 de janeiro de 2017 (`41098`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 790, de 10 de fevereiro de 2016 (`40514`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 780, de 20 de novembro de 2015 (`40350`): tabela_no_corpo
- Lei Complementar municipal nº 779, de 03 de novembro de 2015 (`40318`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 777, de 28 de outubro de 2015 (`40311`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 775, de 23 de outubro de 2015 (`40303`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 766, de 21 de julho de 2015 (`40134`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 757, de 14 de janeiro de 2015 (`39862`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 755, de 30 de dezembro de 2014 (`39825`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 743, de 02 de setembro de 2014 (`39600`): sem_fecho
- Lei Complementar municipal nº 738, de 02 de maio de 2014 (`39395`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 733, de 24 de janeiro de 2014 (`39258`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 721, de 29 de novembro de 2013 (`39138`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 701, de 18 de julho de 2012 (`38364`): tabela_no_corpo
- Lei Complementar municipal nº 698, de 25 de junho de 2012 (`38309`): tabela_no_corpo
- Lei Complementar municipal nº 694, de 21 de maio de 2012 (`38249`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 690, de 17 de fevereiro de 2012 (`38051`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 688, de 15 de fevereiro de 2012 (`38041`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 677, de 19 de julho de 2011 (`37422`): tabela_no_corpo
- Lei Complementar municipal nº 663, de 28 de dezembro de 2010 (`37090`): fecho_com_texto_demais, endereco_repetido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 661, de 07 de dezembro de 2010 (`37042`): rotulo_embutido_no_texto, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 660, de 07 de dezembro de 2010 (`37041`): rotulo_embutido_no_texto, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 652, de 13 de setembro de 2010 (`36914`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 646, de 22 de julho de 2010 (`36841`): fecho_com_texto_demais, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono, bloco_sem_fechamento_de_aspas, alteracao_sem_aspas_nao_delimitada
- Lei Complementar municipal nº 638, de 04 de março de 2010 (`36634`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 630, de 01 de outubro de 2009 (`36372`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 628, de 17 de agosto de 2009 (`36316`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 624, de 25 de junho de 2009 (`36190`): sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem
- Lei Complementar municipal nº 623, de 23 de junho de 2009 (`36188`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei municipal nº 14.675, de 30 de outubro de 2026 (`51819`): data_diverge_do_catalogo
- Lei municipal nº 14.667, de 25 de setembro de 2026 (`51804`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 14.619, de 31 de julho de 2026 (`51579`): data_diverge_do_catalogo
- Lei municipal nº 14.504, de 11 de março de 2026 (`51122`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei municipal nº 14.481, de 14 de janeiro de 2026 (`50876`): promulgacao_parcial, bloco_de_alteracao_sem_dono
- Lei municipal nº 14.456, de 07 de janeiro de 2026 (`50841`): fecho_com_texto_demais
- Lei municipal nº 14.433, de 05 de janeiro de 2026 (`50929`): numero_diverge_do_catalogo
- Lei municipal nº 14.337, de 03 de outubro de 2025 (`50525`): promulgacao_parcial
- Lei municipal nº 14.325, de 22 de setembro de 2025 (`50526`): promulgacao_parcial
- Lei municipal nº 14.321, de 15 de setembro de 2025 (`50521`): promulgacao_parcial
- Lei municipal nº 14.310, de 13 de agosto de 2025 (`50477`): promulgacao_parcial
- Lei municipal nº 14.309, de 13 de agosto de 2025 (`50476`): promulgacao_parcial
- Lei municipal nº 14.272, de 09 de julho de 2025 (`50408`): promulgacao_parcial
- Lei municipal nº 14.271, de 09 de julho de 2025 (`50359`): promulgacao_parcial
- Lei municipal nº 14.248, de 05 de junho de 2025 (`50186`): promulgacao_parcial
- Lei municipal nº 14.240, de 28 de maio de 2025 (`50178`): promulgacao_parcial
- Lei municipal nº 14.239, de 27 de maio de 2025 (`50149`): bloco_sem_fechamento_de_aspas
- Lei municipal nº 14.222, de 30 de abril de 2025 (`50056`): data_diverge_do_catalogo
- Lei municipal nº 14.211, de 11 de abril de 2025 (`50214`): rotulo_embutido_no_texto, rotulo_nao_confere_com_a_origem
- Lei municipal nº 14.144, de 23 de dezembro de 2024 (`49601`): numero_diverge_do_catalogo, data_diverge_do_catalogo
- Lei municipal nº 14.086, de 25 de novembro de 2024 (`49374`): data_diverge_do_catalogo
- Lei municipal nº 13.956, de 24 de junho de 2024 (`48774`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 13.953, de 04 de junho de 2024 (`48729`): data_diverge_do_catalogo
- Lei municipal nº 1.372, de 04 de janeiro de 2024 (`47858`): numero_diverge_do_catalogo
- Lei municipal nº 13.772, de 12 de dezembro de 2023 (`47766`): data_diverge_do_catalogo
- Lei municipal nº 13.761, de 08 de dezembro de 2023 (`47747`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei municipal nº 13.745, de 01 de dezembro de 2023 (`47715`): data_diverge_do_catalogo
- Lei municipal nº 13.644, de 04 de outubro de 2023 (`47282`): data_diverge_do_catalogo
- Lei municipal nº 13.657, de 02 de outubro de 2023 (`47477`): data_diverge_do_catalogo
- Lei municipal nº 13.604, de 29 de agosto de 2023 (`47052`): data_diverge_do_catalogo
- Lei municipal nº 13.608, de 28 de agosto de 2023 (`47057`): data_diverge_do_catalogo
- Lei municipal nº 13.580, de 24 de julho de 2023 (`46843`): data_diverge_do_catalogo
- Lei municipal nº 13.574, de 17 de julho de 2023 (`46770`): rotulo_nao_confere_com_a_origem, alteracao_sem_aspas_nao_delimitada
- Lei municipal nº 13.517, de 29 de junho de 2023 (`46547`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 13.501, de 14 de junho de 2023 (`46403`): rotulo_nao_confere_com_a_origem, aspa_de_abertura_ausente
- Lei municipal nº 13.486, de 30 de maio de 2023 (`46278`): aspa_de_abertura_ausente
- Lei municipal nº 13.473, de 19 de maio de 2023 (`46229`): rotulo_embutido_no_texto, rotulo_nao_confere_com_a_origem
- Lei municipal nº 13.461, de 09 de maio de 2023 (`46079`): data_diverge_do_catalogo
- Lei municipal nº 13.433, de 11 de abril de 2023 (`45810`): data_diverge_do_catalogo
- Lei municipal nº 13.396, de 20 de março de 2023 (`45738`): rotulo_embutido_no_texto
- Lei municipal nº 13.162, de 01 de julho de 2022 (`44038`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei municipal nº 13.051, de 29 de abril de 2022 (`43865`): data_diverge_do_catalogo
- Lei municipal nº 12.954, de 07 de fevereiro de 2022 (`43710`): data_diverge_do_catalogo
- Lei municipal nº 12.943, de 30 de dezembro de 2021 (`43581`): trecho_nao_localizado_na_origem
- Lei municipal nº 12.939, de 23 de dezembro de 2021 (`43565`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.824, de 29 de março de 2021 (`43105`): data_diverge_do_catalogo
- Lei municipal nº 12.785, de 19 de dezembro de 2020 (`42947`): data_diverge_do_catalogo
- Lei municipal nº 12.784, de 19 de dezembro de 2020 (`42946`): data_diverge_do_catalogo
- Lei municipal nº 12.708, de 28 de maio de 2020 (`42590`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.706, de 07 de abril de 2020 (`42532`): data_diverge_do_catalogo
- Lei municipal nº 12.703, de 01 de abril de 2020 (`42523`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.656, de 27 de dezembro de 2019 (`42382`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.655, de 27 de dezembro de 2019 (`42380`): promulgacao_parcial, sem_artigos, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei municipal nº 12.627, de 05 de novembro de 2019 (`42298`): endereco_repetido
- Lei municipal nº 12.545, de 23 de maio de 2019 (`42068`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.501, de 24 de janeiro de 2019 (`41955`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.840, de 11 de dezembro de 2018 (`41864`): numero_diverge_do_catalogo
- Lei municipal nº 12.482, de 11 de dezembro de 2018 (`41862`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.475, de 27 de novembro de 2018 (`41842`): cabecalho_nao_reconhecido
- Lei municipal nº 12.466, de 09 de novembro de 2018 (`41812`): data_diverge_do_catalogo
- Lei municipal nº 12.457, de 11 de outubro de 2018 (`41789`): endereco_repetido
- Lei municipal nº 12.454, de 25 de setembro de 2018 (`41771`): numero_diverge_do_catalogo
- Lei municipal nº 12.440, de 23 de julho de 2018 (`41718`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.423, de 14 de junho de 2018 (`41680`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.420, de 08 de junho de 2018 (`41676`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.234, de 20 de novembro de 2017 (`41434`): numero_diverge_do_catalogo
- Lei municipal nº 12.317, de 24 de outubro de 2017 (`41397`): data_diverge_do_catalogo
- Lei municipal nº 13.313, de 05 de outubro de 2017 (`41384`): numero_diverge_do_catalogo
- Lei municipal nº 12.288, de 24 de julho de 2017 (`41307`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.272, de 04 de julho de 2017 (`41273`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.271, de 04 de julho de 2017 (`41272`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.247, de 17 de maio de 2017 (`41221`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.246, de 17 de maio de 2017 (`41220`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.246, de 17 de maio de 2017 (`41219`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.234, de 28 de março de 2017 (`41185`): promulgacao_parcial, cabecalho_nao_reconhecido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei municipal nº 12.233, de 28 de março de 2017 (`41184`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.232, de 13 de março de 2017 (`41174`): cabecalho_nao_reconhecido
- Lei municipal nº 12.231, de 23 de fevereiro de 2017 (`41165`): cabecalho_nao_reconhecido
- Lei municipal nº 12.230, de 22 de fevereiro de 2017 (`41163`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.227, de 15 de fevereiro de 2017 (`41154`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.193, de 05 de janeiro de 2017 (`41099`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.168, de 19 de dezembro de 2016 (`40966`): promulgacao_parcial, cabecalho_nao_reconhecido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono, alteracao_sem_aspas_nao_delimitada
- Lei municipal nº 12.162, de 09 de dezembro de 2016 (`40950`): trecho_nao_localizado_na_origem
- Lei municipal nº 12.158, de 06 de dezembro de 2016 (`40946`): fecho_com_texto_demais
- Lei municipal nº 12.154, de 17 de novembro de 2016 (`40921`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 12.138, de 11 de outubro de 2016 (`40879`): endereco_repetido
- Lei municipal nº 12.108, de 05 de agosto de 2016 (`40777`): bloco_sem_fechamento_de_aspas
- Lei municipal nº 11.765, de 02 de janeiro de 2016 (`40476`): data_diverge_do_catalogo
- Lei municipal nº 11.974, de 12 de dezembro de 2015 (`40399`): data_diverge_do_catalogo
- Lei municipal nº 11.964, de 30 de novembro de 2015 (`40374`): tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.939, de 13 de outubro de 2015 (`40283`): endereco_repetido
- Lei municipal nº 11.922, de 23 de setembro de 2015 (`40241`): rotulo_nao_confere_com_a_origem, alteracao_sem_aspas_nao_delimitada
- Lei municipal nº 11.910, de 15 de setembro de 2015 (`40216`): data_diverge_do_catalogo
- Lei municipal nº 12.041, de 26 de abril de 2015 (`40008`): data_diverge_do_catalogo
- Lei municipal nº 11.808, de 27 de março de 2015 (`39958`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.807, de 25 de março de 2015 (`39953`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.981, de 23 de janeiro de 2015 (`39879`): data_diverge_do_catalogo
- Lei municipal nº 11.777, de 13 de janeiro de 2015 (`39858`): data_diverge_do_catalogo
- Lei municipal nº 11.743, de 18 de dezembro de 2014 (`39784`): data_diverge_do_catalogo
- Lei municipal nº 11.733, de 08 de dezembro de 2014 (`39759`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.711, de 30 de outubro de 2014 (`39701`): data_diverge_do_catalogo
- Lei municipal nº 11.706, de 29 de outubro de 2014 (`39695`): endereco_repetido
- Lei municipal nº 11.701, de 08 de outubro de 2014 (`39670`): tabela_no_corpo
- Lei municipal nº 11.640, de 04 de junho de 2014 (`39478`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.632, de 30 de maio de 2014 (`39468`): numero_diverge_do_catalogo, data_diverge_do_catalogo
- Lei municipal nº 11.599, de 23 de abril de 2014 (`39379`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.549, de 17 de janeiro de 2014 (`39237`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei municipal nº 11.541, de 06 de janeiro de 2014 (`39215`): data_diverge_do_catalogo
- Lei municipal nº 11.534, de 02 de janeiro de 2014 (`39205`): data_diverge_do_catalogo
- Lei municipal nº 11.520, de 23 de dezembro de 2013 (`39182`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei municipal nº 11.501, de 12 de dezembro de 2013 (`39159`): data_diverge_do_catalogo
- Lei municipal nº 11.507, de 26 de novembro de 2013 (`39132`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.492, de 25 de outubro de 2013 (`39089`): endereco_repetido
- Lei municipal nº 11.474, de 02 de setembro de 2013 (`39025`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei municipal nº 11.448, de 27 de junho de 2013 (`38937`): sem_fecho
- Lei municipal nº 11.447, de 27 de junho de 2013 (`38936`): sem_fecho
- Lei municipal nº 11.446, de 27 de junho de 2013 (`38935`): sem_fecho
- Lei municipal nº 11.445, de 27 de junho de 2013 (`38934`): sem_fecho
- Lei municipal nº 11.444, de 27 de junho de 2013 (`38933`): sem_fecho
- Lei municipal nº 11.443, de 27 de junho de 2013 (`38932`): sem_fecho
- Lei municipal nº 11.442, de 24 de junho de 2013 (`38928`): sem_fecho
- Lei municipal nº 11.441, de 21 de junho de 2013 (`38927`): sem_fecho
- Lei municipal nº 11.440, de 18 de junho de 2013 (`38924`): sem_fecho
- Lei municipal nº 11.429, de 14 de maio de 2013 (`38881`): bloco_sem_fechamento_de_aspas
- Lei municipal nº 11.367, de 29 de outubro de 2012 (`38584`): endereco_repetido
- Lei municipal nº 11.353, de 26 de setembro de 2012 (`38512`): cabecalho_nao_reconhecido, fecho_com_texto_demais
- Lei municipal nº 11.348, de 13 de setembro de 2012 (`38484`): tabela_no_corpo
- Lei municipal nº 11.328, de 03 de agosto de 2012 (`38397`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.266, de 24 de abril de 2012 (`38187`): sem_fecho
- Lei municipal nº 11.254, de 04 de abril de 2012 (`38140`): tabela_no_corpo
- Lei municipal nº 11.243, de 04 de abril de 2012 (`38129`): tabela_no_corpo
- Lei municipal nº 11.235, de 27 de março de 2012 (`38113`): tabela_no_corpo
- Lei municipal nº 11.214, de 13 de fevereiro de 2012 (`38030`): data_diverge_do_catalogo
- Lei municipal nº 11.209, de 26 de janeiro de 2012 (`38005`): tabela_no_corpo
- Lei municipal nº 11.205, de 16 de janeiro de 2012 (`37986`): tabela_no_corpo
- Lei municipal nº 11.212, de 13 de janeiro de 2012 (`37984`): data_diverge_do_catalogo
- Lei municipal nº 11.187, de 04 de janeiro de 2012 (`37957`): tabela_no_corpo
- Lei municipal nº 11.149, de 03 de novembro de 2011 (`37731`): endereco_repetido
- Lei municipal nº 11.145, de 26 de outubro de 2011 (`37717`): data_diverge_do_catalogo
- Lei municipal nº 11.135, de 03 de outubro de 2011 (`37649`): tabela_no_corpo
- Lei municipal nº 11.133, de 22 de setembro de 2011 (`37618`): fecho_com_texto_demais
- Lei municipal nº 11.112, de 17 de agosto de 2011 (`37484`): fecho_com_texto_demais
- Lei municipal nº 11.110, de 11 de agosto de 2011 (`37469`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.108, de 09 de agosto de 2011 (`37465`): sem_artigos, sem_fecho
- Lei municipal nº 11.101, de 25 de julho de 2011 (`37432`): tabela_no_corpo
- Lei municipal nº 11.091, de 22 de junho de 2011 (`37376`): data_diverge_do_catalogo
- Lei municipal nº 11.087, de 21 de junho de 2011 (`37371`): fecho_com_texto_demais
- Lei municipal nº 11.086, de 21 de junho de 2011 (`37370`): fecho_com_texto_demais
- Lei municipal nº 11.085, de 21 de junho de 2011 (`37369`): fecho_com_texto_demais
- Lei municipal nº 11.077, de 30 de maio de 2011 (`37334`): fecho_com_texto_demais
- Lei municipal nº 11.076, de 30 de maio de 2011 (`37333`): fecho_com_texto_demais
- Lei municipal nº 11.116, de 28 de maio de 2011 (`37332`): data_diverge_do_catalogo
- Lei municipal nº 11.073, de 16 de maio de 2011 (`37309`): tabela_no_corpo
- Lei municipal nº 11.071, de 16 de maio de 2011 (`37307`): fecho_com_texto_demais
- Lei municipal nº 11.064, de 13 de abril de 2011 (`37256`): fecho_com_texto_demais
- Lei municipal nº 11.062, de 06 de abril de 2011 (`37250`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.058, de 11 de março de 2011 (`37211`): cabecalho_nao_reconhecido, sem_fecho
- Lei municipal nº 11.055, de 28 de janeiro de 2011 (`37160`): fecho_com_texto_demais
- Lei municipal nº 11.054, de 28 de janeiro de 2011 (`37159`): fecho_com_texto_demais
- Lei municipal nº 11.053, de 26 de janeiro de 2011 (`37154`): fecho_com_texto_demais
- Lei municipal nº 11.051, de 26 de janeiro de 2011 (`37152`): fecho_com_texto_demais
- Lei municipal nº 11.047, de 26 de janeiro de 2011 (`37148`): rotulo_embutido_no_texto
- Lei municipal nº 11.025, de 30 de dezembro de 2010 (`37095`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei municipal nº 11.024, de 28 de dezembro de 2010 (`37089`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 11.021, de 22 de dezembro de 2010 (`37078`): fecho_com_texto_demais
- Lei municipal nº 11.017, de 17 de dezembro de 2010 (`37069`): fecho_com_texto_demais
- Lei municipal nº 11.016, de 17 de dezembro de 2010 (`37068`): fecho_com_texto_demais
- Lei municipal nº 11.015, de 17 de dezembro de 2010 (`37067`): fecho_com_texto_demais
- Lei municipal nº 11.005, de 13 de dezembro de 2010 (`37055`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.995, de 07 de dezembro de 2010 (`37031`): fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.994, de 07 de dezembro de 2010 (`37030`): fecho_com_texto_demais
- Lei municipal nº 10.993, de 07 de dezembro de 2010 (`37029`): fecho_com_texto_demais
- Lei municipal nº 10.992, de 07 de dezembro de 2010 (`37028`): fecho_com_texto_demais
- Lei municipal nº 10.991, de 07 de dezembro de 2010 (`37027`): fecho_com_texto_demais
- Lei municipal nº 10.990, de 07 de dezembro de 2010 (`37026`): fecho_com_texto_demais
- Lei municipal nº 10.986, de 06 de dezembro de 2010 (`37021`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.971, de 01 de novembro de 2010 (`36975`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.950, de 30 de agosto de 2010 (`36898`): fecho_com_texto_demais
- Lei municipal nº 10.949, de 30 de agosto de 2010 (`36897`): fecho_com_texto_demais
- Lei municipal nº 10.948, de 30 de agosto de 2010 (`36896`): fecho_com_texto_demais
- Lei municipal nº 10.947, de 30 de agosto de 2010 (`36895`): fecho_com_texto_demais
- Lei municipal nº 10.946, de 30 de agosto de 2010 (`36894`): fecho_com_texto_demais
- Lei municipal nº 10.945, de 30 de agosto de 2010 (`36893`): fecho_com_texto_demais
- Lei municipal nº 10.939, de 02 de agosto de 2010 (`36854`): bloco_sem_fechamento_de_aspas
- Lei municipal nº 10.936, de 27 de julho de 2010 (`36847`): fecho_com_texto_demais
- Lei municipal nº 10.935, de 27 de julho de 2010 (`36846`): fecho_com_texto_demais
- Lei municipal nº 10.934, de 27 de julho de 2010 (`36845`): fecho_com_texto_demais
- Lei municipal nº 10.933, de 14 de julho de 2010 (`36823`): fecho_com_texto_demais
- Lei municipal nº 10.932, de 14 de julho de 2010 (`36822`): fecho_com_texto_demais
- Lei municipal nº 10.931, de 14 de julho de 2010 (`36821`): rotulo_embutido_no_texto, rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.930, de 14 de julho de 2010 (`36820`): rotulo_embutido_no_texto
- Lei municipal nº 10.925, de 24 de junho de 2010 (`36801`): fecho_com_texto_demais
- Lei municipal nº 10.924, de 24 de junho de 2010 (`36800`): fecho_com_texto_demais
- Lei municipal nº 10.923, de 24 de junho de 2010 (`36799`): fecho_com_texto_demais
- Lei municipal nº 10.922, de 24 de junho de 2010 (`36798`): fecho_com_texto_demais
- Lei municipal nº 10.921, de 24 de junho de 2010 (`36797`): fecho_com_texto_demais
- Lei municipal nº 10.920, de 24 de junho de 2010 (`36796`): sem_fecho
- Lei municipal nº 10.916, de 15 de junho de 2010 (`36786`): fecho_com_texto_demais
- Lei municipal nº 10.915, de 15 de junho de 2010 (`36785`): fecho_com_texto_demais
- Lei municipal nº 10.914, de 15 de junho de 2010 (`36784`): fecho_com_texto_demais
- Lei municipal nº 10.913, de 15 de junho de 2010 (`36783`): fecho_com_texto_demais
- Lei municipal nº 10.912, de 09 de junho de 2010 (`36778`): fecho_com_texto_demais, bloco_de_alteracao_sem_dono
- Lei municipal nº 10.911, de 09 de junho de 2010 (`36777`): fecho_com_texto_demais
- Lei municipal nº 10.905, de 31 de maio de 2010 (`36765`): fecho_com_texto_demais
- Lei municipal nº 10.904, de 31 de maio de 2010 (`36764`): fecho_com_texto_demais
- Lei municipal nº 10.903, de 31 de maio de 2010 (`36763`): endereco_repetido
- Lei municipal nº 10.898, de 25 de maio de 2010 (`36751`): sem_fecho
- Lei municipal nº 10.897, de 25 de maio de 2010 (`36750`): sem_fecho
- Lei municipal nº 10.896, de 24 de maio de 2010 (`36749`): sem_fecho
- Lei municipal nº 10.895, de 24 de maio de 2010 (`36748`): fecho_com_texto_demais
- Lei municipal nº 10.894, de 24 de maio de 2010 (`36747`): fecho_com_texto_demais
- Lei municipal nº 10.889, de 18 de maio de 2010 (`36736`): fecho_com_texto_demais
- Lei municipal nº 10.877, de 15 de abril de 2010 (`36701`): fecho_com_texto_demais
- Lei municipal nº 10.861, de 22 de março de 2010 (`36670`): fecho_com_texto_demais
- Lei municipal nº 10.821, de 19 de janeiro de 2010 (`36573`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.810, de 08 de janeiro de 2010 (`36542`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.802, de 29 de dezembro de 2009 (`36525`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei municipal nº 10.793, de 18 de dezembro de 2009 (`36505`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.777, de 26 de novembro de 2009 (`36469`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.758, de 16 de outubro de 2009 (`36401`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.757, de 14 de outubro de 2009 (`36393`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.738, de 30 de julho de 2009 (`36283`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.734, de 28 de julho de 2009 (`36276`): fecho_com_texto_demais
- Lei municipal nº 10.728, de 15 de julho de 2009 (`36254`): fecho_com_texto_demais
- Lei municipal nº 10.725, de 13 de julho de 2009 (`36238`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.703, de 03 de julho de 2009 (`36214`): data_diverge_do_catalogo
- Lei municipal nº 10.706, de 01 de julho de 2009 (`36200`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.689, de 10 de junho de 2009 (`36164`): rotulo_nao_confere_com_a_origem
- Lei municipal nº 10.687, de 29 de maio de 2009 (`36150`): bloco_sem_fechamento_de_aspas
- Lei municipal nº 10.654, de 02 de março de 2009 (`36035`): fecho_com_texto_demais
- Lei municipal nº 10.653, de 02 de março de 2009 (`36034`): fecho_com_texto_demais
- Lei municipal nº 10.652, de 02 de março de 2009 (`36033`): fecho_com_texto_demais
- Lei municipal nº 10.651, de 02 de março de 2009 (`36032`): fecho_com_texto_demais
- Lei municipal nº 10.650, de 02 de março de 2009 (`36031`): fecho_com_texto_demais
- Lei municipal nº 10.649, de 02 de março de 2009 (`36030`): fecho_com_texto_demais
- Lei municipal nº 10.648, de 02 de março de 2009 (`36029`): fecho_com_texto_demais
- Lei municipal nº 10.647, de 02 de março de 2009 (`36028`): fecho_com_texto_demais
- Lei municipal nº 10.645, de 02 de março de 2009 (`36026`): fecho_com_texto_demais
- Lei municipal nº 10.644, de 02 de março de 2009 (`36025`): fecho_com_texto_demais
- Lei municipal nº 10.643, de 02 de março de 2009 (`36024`): fecho_com_texto_demais
- Lei municipal nº 10.642, de 02 de março de 2009 (`36023`): fecho_com_texto_demais
- Lei municipal nº 10.640, de 02 de março de 2009 (`36021`): fecho_com_texto_demais
- Lei municipal nº 10.639, de 02 de março de 2009 (`36020`): fecho_com_texto_demais
- Lei municipal nº 10.638, de 02 de março de 2009 (`36019`): fecho_com_texto_demais
- Lei municipal nº 10.637, de 02 de março de 2009 (`36018`): fecho_com_texto_demais
- Lei municipal nº 10.636, de 02 de março de 2009 (`36017`): fecho_com_texto_demais
- Lei municipal nº 10.635, de 02 de março de 2009 (`36016`): fecho_com_texto_demais
- Lei municipal nº 10.634, de 02 de março de 2009 (`36015`): fecho_com_texto_demais
- Lei municipal nº 10.632, de 02 de março de 2009 (`36013`): fecho_com_texto_demais
- Lei municipal nº 10.631, de 02 de março de 2009 (`36012`): fecho_com_texto_demais
- Lei municipal nº 10.626, de 18 de fevereiro de 2009 (`35994`): fecho_com_texto_demais
- Lei municipal nº 10.625, de 18 de fevereiro de 2009 (`35993`): fecho_com_texto_demais
- Lei municipal nº 10.624, de 18 de fevereiro de 2009 (`35992`): fecho_com_texto_demais
- Lei municipal nº 10.623, de 18 de fevereiro de 2009 (`35991`): fecho_com_texto_demais
- Lei municipal nº 10.622, de 18 de fevereiro de 2009 (`35990`): fecho_com_texto_demais
- Lei municipal nº 10.621, de 18 de fevereiro de 2009 (`35989`): fecho_com_texto_demais
- Lei municipal nº 10.620, de 18 de fevereiro de 2009 (`35988`): fecho_com_texto_demais
- Lei municipal nº 12.112, de 22 de setembro de 2016 (`40844`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 1.088, de 28 de dezembro de 2026 (`52127`): fecho_com_texto_demais

## Fila de revisão — antigas (antes da LC 611; revisão humana esperada)

Mostrando 300 de 1634.

- Lei Orgânica nº 1, de 03 de abril de 1990 (`25277`): cabecalho_nao_reconhecido, tipo_sem_suporte, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Orgânica nº 1, de 15 de dezembro de 1970 (`16471`): cabecalho_nao_reconhecido, tipo_sem_suporte, fecho_com_texto_demais, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Orgânica nº 1, de 24 de setembro de 1962 (`13529`): cabecalho_nao_reconhecido, tipo_sem_suporte, sem_fecho, tabela_no_corpo, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Orgânica nº 1, de 21 de setembro de 1956 (`11440`): cabecalho_nao_reconhecido, tipo_sem_suporte, sem_fecho, tabela_no_corpo, rotulo_embutido_no_texto, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Orgânica nº 1, de 03 de abril de 1948 (`9133`): cabecalho_nao_reconhecido, tipo_sem_suporte, sem_fecho, tabela_no_corpo, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Orgânica-PMPA nº 1, de 05 de março de 1936 (`8079`): cabecalho_nao_reconhecido, tipo_sem_suporte, sem_fecho, tabela_no_corpo, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Orgânica-Intendência nº 1, de 09 de abril de 1928 (`44366`): cabecalho_nao_reconhecido, tipo_sem_suporte, sem_fecho, tabela_no_corpo, rotulo_embutido_no_texto, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Orgânica-Intendência nº 1, de 14 de outubro de 1892 (`44328`): cabecalho_nao_reconhecido, tipo_sem_suporte, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Emenda à Lei Orgânica nº 24, de 31 de agosto de 2006 (`34476`): cabecalho_nao_reconhecido
- Emenda à Lei Orgânica nº 21, de 11 de junho de 2004 (`33244`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Emenda à Lei Orgânica nº 17, de 14 de setembro de 2001 (`31419`): sem_artigos, sem_fecho, texto_fora_da_arvore, bloco_de_alteracao_sem_dono
- Emenda à Lei Orgânica nº 16, de 10 de outubro de 2000 (`30834`): data_diverge_do_catalogo, bloco_sem_fechamento_de_aspas
- Emenda à Lei Orgânica nº 15, de 26 de novembro de 1999 (`30198`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Emenda à Lei Orgânica nº 14, de 10 de agosto de 1998 (`29490`): cabecalho_nao_reconhecido, sem_fecho, bloco_de_alteracao_sem_dono
- Emenda à Lei Orgânica nº 13, de 12 de dezembro de 1997 (`29170`): cabecalho_nao_reconhecido, sem_fecho
- Emenda à Lei Orgânica nº 12, de 12 de dezembro de 1997 (`29169`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Emenda à Lei Orgânica nº 10, de 13 de dezembro de 1996 (`28780`): sem_fecho
- Emenda à Lei Orgânica nº 9, de 04 de abril de 1995 (`28032`): cabecalho_nao_reconhecido
- Emenda à Lei Orgânica nº 7, de 26 de setembro de 1994 (`27784`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem, bloco_sem_fechamento_de_aspas
- Emenda à Lei Orgânica nº 6, de 15 de dezembro de 1993 (`27395`): trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Emenda à Lei Orgânica nº 5, de 08 de dezembro de 1993 (`27386`): cabecalho_nao_reconhecido, sem_fecho
- Emenda à Lei Orgânica nº 4, de 22 de novembro de 1993 (`27350`): sem_fecho, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Emenda à Lei Orgânica nº 3, de 04 de novembro de 1992 (`26754`): cabecalho_nao_reconhecido, sem_fecho
- Emenda à Lei Orgânica nº 2, de 31 de março de 1992 (`26405`): rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Emenda à Lei Orgânica nº 13, de 25 de novembro de 1977 (`19330`): cabecalho_nao_reconhecido, sem_fecho
- Emenda à Lei Orgânica nº 11, de 15 de dezembro de 1970 (`16472`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 609, de 08 de janeiro de 2009 (`35948`): fecho_com_texto_demais
- Lei Complementar municipal nº 608, de 08 de janeiro de 2009 (`35947`): fecho_com_texto_demais
- Lei Complementar municipal nº 606, de 29 de dezembro de 2008 (`35933`): alteracao_sem_aspas_nao_delimitada
- Lei Complementar municipal nº 604, de 29 de dezembro de 2008 (`35931`): data_diverge_do_catalogo
- Lei Complementar municipal nº 584, de 27 de dezembro de 2007 (`35288`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 582, de 17 de dezembro de 2007 (`35266`): fecho_com_texto_demais
- Lei Complementar municipal nº 577, de 16 de outubro de 2007 (`35123`): rotulo_embutido_no_texto
- Lei Complementar municipal nº 544, de 26 de janeiro de 2006 (`34142`): data_diverge_do_catalogo
- Lei Complementar municipal nº 540, de 29 de dezembro de 2005 (`34079`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 534, de 28 de dezembro de 2005 (`34065`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 519, de 29 de dezembro de 2004 (`33620`): fecho_com_texto_demais, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 501, de 30 de dezembro de 2003 (`32958`): fecho_com_texto_demais, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 493, de 19 de agosto de 2003 (`32661`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 482, de 26 de dezembro de 2002 (`32300`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 482, de 26 de dezembro de 2002 (`32299`): promulgacao_parcial, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 478, de 26 de setembro de 2002 (`32105`): promulgacao_parcial, sem_artigos, sem_fecho
- Lei Complementar municipal nº 473, de 02 de abril de 2002 (`31822`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 472, de 07 de janeiro de 2002 (`31736`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 471, de 02 de janeiro de 2002 (`31725`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 466, de 06 de setembro de 2001 (`31404`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 465, de 23 de agosto de 2001 (`31373`): texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 463, de 23 de janeiro de 2001 (`31066`): promulgacao_parcial, cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 461, de 28 de dezembro de 2000 (`31027`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 460, de 22 de dezembro de 2000 (`31004`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 459, de 07 de dezembro de 2000 (`30950`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 455, de 01 de setembro de 2000 (`30749`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 453, de 02 de agosto de 2000 (`30711`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 451, de 28 de julho de 2000 (`30698`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 450, de 06 de julho de 2000 (`30641`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 447, de 10 de maio de 2000 (`30519`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 445, de 19 de abril de 2000 (`30483`): texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 437, de 29 de dezembro de 1999 (`30298`): rotulo_nao_confere_com_a_origem, bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 434, de 01 de dezembro de 1999 (`30209`): fecho_com_texto_demais, tabela_no_corpo, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 426, de 29 de dezembro de 1998 (`29705`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 425, de 13 de outubro de 1998 (`29581`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 424, de 18 de setembro de 1998 (`29544`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 422, de 09 de setembro de 1998 (`29528`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 420, de 25 de agosto de 1998 (`29512`): tabela_no_corpo
- Lei Complementar municipal nº 418, de 16 de junho de 1998 (`29418`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 417, de 10 de junho de 1998 (`29409`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 415, de 07 de abril de 1998 (`29327`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 410, de 02 de abril de 1998 (`29316`): promulgacao_parcial, sem_artigos, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 412, de 24 de março de 1998 (`29309`): sem_fecho
- Lei Complementar municipal nº 410, de 20 de janeiro de 1998 (`29259`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 404, de 14 de novembro de 1997 (`29125`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 402, de 25 de setembro de 1997 (`29061`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 400, de 27 de junho de 1997 (`28977`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 399, de 14 de janeiro de 1997 (`28863`): fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 398, de 13 de janeiro de 1997 (`28859`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 397, de 13 de janeiro de 1997 (`28858`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 395, de 26 de dezembro de 1996 (`28813`): sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 390, de 05 de dezembro de 1996 (`28766`): sem_fecho
- Lei Complementar municipal nº 388, de 07 de novembro de 1996 (`28716`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 385, de 18 de setembro de 1996 (`28637`): texto_fora_da_arvore, bloco_de_alteracao_sem_dono, bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 380, de 01 de julho de 1996 (`28547`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 379, de 24 de junho de 1996 (`28539`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 375, de 24 de maio de 1996 (`28496`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 373, de 25 de janeiro de 1996 (`28404`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 372, de 22 de janeiro de 1996 (`28399`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 371, de 18 de janeiro de 1996 (`28392`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 370, de 16 de janeiro de 1996 (`28387`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 369, de 16 de janeiro de 1996 (`28386`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 368, de 08 de janeiro de 1996 (`28369`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 367, de 08 de janeiro de 1996 (`28368`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 364, de 28 de dezembro de 1995 (`28340`): cabecalho_nao_reconhecido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 363, de 28 de dezembro de 1995 (`28339`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 361, de 19 de dezembro de 1995 (`28320`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 360, de 06 de dezembro de 1995 (`28300`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 359, de 29 de novembro de 1995 (`28289`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 357, de 02 de outubro de 1995 (`28203`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 356, de 15 de setembro de 1995 (`28190`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 354, de 23 de agosto de 1995 (`28156`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 352, de 08 de agosto de 1995 (`28148`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_embutido_no_texto, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 351, de 10 de julho de 1995 (`28118`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 350, de 10 de julho de 1995 (`28117`): cabecalho_nao_reconhecido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 349, de 13 de junho de 1995 (`28092`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 347, de 30 de maio de 1995 (`28080`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 346, de 17 de abril de 1995 (`28047`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 345, de 17 de abril de 1995 (`28046`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 344, de 20 de março de 1995 (`28021`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 342, de 09 de março de 1995 (`28014`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 340, de 12 de janeiro de 1995 (`27973`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 339, de 12 de janeiro de 1995 (`27972`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 338, de 12 de janeiro de 1995 (`27971`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem
- Lei Complementar municipal nº 337, de 10 de janeiro de 1995 (`27968`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 336, de 06 de janeiro de 1995 (`27966`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 334, de 27 de dezembro de 1994 (`27924`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 331, de 25 de novembro de 1994 (`27875`): rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 329, de 06 de setembro de 1994 (`27750`): bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 328, de 27 de julho de 1994 (`27707`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 326, de 11 de julho de 1994 (`27684`): cabecalho_nao_reconhecido, sem_fecho, bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 325, de 07 de julho de 1994 (`27682`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 324, de 25 de maio de 1994 (`27605`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 323, de 25 de maio de 1994 (`27604`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 320, de 02 de maio de 1994 (`27569`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 318, de 28 de março de 1994 (`27533`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 317, de 22 de março de 1994 (`27526`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 316, de 20 de janeiro de 1994 (`27475`): cabecalho_nao_reconhecido, fecho_com_texto_demais, tabela_no_corpo, rotulo_embutido_no_texto, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 315, de 06 de janeiro de 1994 (`27459`): fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 314, de 04 de janeiro de 1994 (`27453`): cabecalho_nao_reconhecido, sem_fecho, trecho_nao_localizado_na_origem
- Lei Complementar municipal nº 312, de 29 de dezembro de 1993 (`27449`): fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 311, de 28 de dezembro de 1993 (`27443`): cabecalho_nao_reconhecido, bloco_sem_fechamento_de_aspas
- Lei Complementar municipal nº 308, de 28 de dezembro de 1993 (`27441`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 305, de 21 de dezembro de 1993 (`27406`): promulgacao_parcial, cabecalho_nao_reconhecido, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 303, de 20 de dezembro de 1993 (`27404`): texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 299, de 06 de outubro de 1993 (`27249`): sem_fecho
- Lei Complementar municipal nº 297, de 27 de julho de 1993 (`27111`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 282, de 22 de junho de 1993 (`27049`): promulgacao_parcial, sem_artigos, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 292, de 15 de janeiro de 1993 (`26885`): sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 291, de 15 de janeiro de 1993 (`26884`): cabecalho_nao_reconhecido, fecho_com_texto_demais, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 289, de 13 de janeiro de 1993 (`26874`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 286, de 29 de dezembro de 1992 (`26844`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 285, de 29 de dezembro de 1992 (`26843`): cabecalho_nao_reconhecido, tabela_no_corpo, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 284, de 27 de outubro de 1992 (`26743`): fecho_com_texto_demais, tabela_no_corpo, endereco_repetido, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 283, de 23 de outubro de 1992 (`26739`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 282, de 16 de outubro de 1992 (`26729`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 279, de 17 de agosto de 1992 (`26639`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 278, de 24 de junho de 1992 (`26547`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 277, de 20 de maio de 1992 (`26465`): fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 276, de 23 de abril de 1992 (`26424`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 275, de 06 de abril de 1992 (`26412`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 267, de 30 de março de 1992 (`26402`): sem_artigos, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 274, de 25 de março de 1992 (`26393`): cabecalho_nao_reconhecido, sem_fecho, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 258, de 28 de fevereiro de 1992 (`26363`): promulgacao_parcial, cabecalho_nao_reconhecido, tabela_no_corpo, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 270, de 20 de fevereiro de 1992 (`26353`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 269, de 22 de janeiro de 1992 (`26317`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 268, de 21 de janeiro de 1992 (`26315`): fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 267, de 16 de janeiro de 1992 (`26309`): fecho_com_texto_demais
- Lei Complementar municipal nº 266, de 15 de janeiro de 1992 (`26307`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 263, de 28 de dezembro de 1991 (`26276`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 260, de 11 de dezembro de 1991 (`26224`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 258, de 29 de novembro de 1991 (`26196`): promulgacao_parcial, cabecalho_nao_reconhecido, tabela_no_corpo, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 257, de 27 de novembro de 1991 (`26189`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 256, de 06 de novembro de 1991 (`26156`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 254, de 22 de outubro de 1991 (`26118`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 252, de 08 de outubro de 1991 (`26076`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 251, de 25 de julho de 1991 (`25978`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 250, de 11 de julho de 1991 (`25946`): sem_fecho
- Lei Complementar municipal nº 248, de 23 de janeiro de 1991 (`25789`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 247, de 22 de janeiro de 1991 (`25788`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 245, de 18 de janeiro de 1991 (`25781`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 244, de 14 de janeiro de 1991 (`25770`): cabecalho_nao_reconhecido, texto_fora_da_arvore, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 243, de 11 de janeiro de 1991 (`25757`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 242, de 09 de janeiro de 1991 (`25748`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 241, de 04 de janeiro de 1991 (`25739`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 239, de 28 de dezembro de 1990 (`25723`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 238, de 26 de dezembro de 1990 (`25709`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 237, de 17 de dezembro de 1990 (`25687`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 236, de 10 de dezembro de 1990 (`25679`): trecho_nao_localizado_na_origem
- Lei Complementar municipal nº 235, de 19 de outubro de 1990 (`25573`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 233, de 05 de outubro de 1990 (`25553`): promulgacao_parcial, cabecalho_nao_reconhecido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 232, de 21 de setembro de 1990 (`25522`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 231, de 05 de setembro de 1990 (`25504`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 230, de 24 de julho de 1990 (`25446`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 229, de 18 de julho de 1990 (`25426`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 228, de 27 de junho de 1990 (`25391`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 227, de 19 de junho de 1990 (`25378`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 226, de 07 de junho de 1990 (`25350`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 225, de 05 de junho de 1990 (`25339`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 224, de 25 de maio de 1990 (`25324`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 206, de 02 de maio de 1990 (`25306`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 203, de 02 de maio de 1990 (`25305`): promulgacao_parcial, sem_artigos, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 223, de 23 de abril de 1990 (`25294`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 222, de 19 de abril de 1990 (`25291`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 221, de 31 de janeiro de 1990 (`25226`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 220, de 19 de janeiro de 1990 (`25208`): promulgacao_parcial, fecho_com_texto_demais, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 219, de 19 de janeiro de 1990 (`25207`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 218, de 16 de janeiro de 1990 (`25202`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 217, de 12 de janeiro de 1990 (`25193`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 216, de 12 de janeiro de 1990 (`25192`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 215, de 12 de janeiro de 1990 (`25191`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 214, de 04 de janeiro de 1990 (`25159`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 213, de 28 de dezembro de 1989 (`25143`): fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 212, de 28 de dezembro de 1989 (`25142`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 211, de 28 de dezembro de 1989 (`25141`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 209, de 28 de dezembro de 1989 (`25139`): fecho_com_texto_demais, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 204, de 28 de dezembro de 1989 (`25134`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 202, de 28 de dezembro de 1989 (`25132`): promulgacao_parcial, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 201, de 18 de dezembro de 1989 (`25081`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 200, de 30 de maio de 1989 (`24811`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 199, de 15 de maio de 1989 (`24795`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 195, de 30 de dezembro de 1988 (`24667`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 193, de 28 de dezembro de 1988 (`24616`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 192, de 27 de dezembro de 1988 (`24601`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 191, de 27 de dezembro de 1988 (`24600`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 189, de 27 de dezembro de 1988 (`24598`): cabecalho_nao_reconhecido, fecho_com_texto_demais
- Lei Complementar municipal nº 182, de 28 de setembro de 1988 (`24430`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 180, de 18 de agosto de 1988 (`24368`): cabecalho_nao_reconhecido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono, alteracao_sem_aspas_nao_delimitada
- Lei Complementar municipal nº 177, de 03 de fevereiro de 1988 (`24154`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 176, de 29 de janeiro de 1988 (`24152`): cabecalho_nao_reconhecido, fecho_com_texto_demais
- Lei Complementar municipal nº 175, de 20 de janeiro de 1988 (`24140`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 174, de 13 de janeiro de 1988 (`24128`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 170, de 31 de dezembro de 1987 (`24099`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 169, de 29 de dezembro de 1987 (`24086`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 162, de 17 de dezembro de 1987 (`24028`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 160, de 19 de setembro de 1987 (`23877`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 159, de 22 de julho de 1987 (`23830`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 158, de 22 de julho de 1987 (`23829`): cabecalho_nao_reconhecido, endereco_repetido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 153, de 04 de fevereiro de 1987 (`23686`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 150, de 12 de janeiro de 1987 (`23652`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 173, de 08 de janeiro de 1987 (`23646`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 149, de 08 de janeiro de 1987 (`23645`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 148, de 30 de dezembro de 1986 (`23623`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 147, de 16 de dezembro de 1986 (`23576`): cabecalho_nao_reconhecido, texto_fora_da_arvore, trecho_nao_localizado_na_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 144, de 14 de novembro de 1986 (`23540`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 140, de 22 de julho de 1986 (`23454`): cabecalho_nao_reconhecido, fecho_com_texto_demais
- Lei Complementar municipal nº 139, de 22 de julho de 1986 (`23453`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 136, de 22 de julho de 1986 (`23450`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 135, de 22 de julho de 1986 (`23449`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 134, de 13 de janeiro de 1986 (`23364`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 133b, de 31 de dezembro de 1985 (`23347`): fecho_com_texto_demais, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 133, de 31 de dezembro de 1985 (`23346`): fecho_com_texto_demais, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 131, de 10 de dezembro de 1985 (`23254`): cabecalho_nao_reconhecido
- Lei Complementar municipal nº 129, de 05 de dezembro de 1985 (`23247`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 128, de 27 de novembro de 1985 (`23237`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 126, de 05 de novembro de 1985 (`23208`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem, alteracao_sem_aspas_nao_delimitada
- Lei Complementar municipal nº 124, de 22 de outubro de 1985 (`23188`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 123, de 09 de outubro de 1985 (`23172`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 117, de 09 de janeiro de 1985 (`22979`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 114, de 28 de dezembro de 1984 (`22961`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 113, de 21 de dezembro de 1984 (`22932`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 111, de 18 de dezembro de 1984 (`22911`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 110, de 23 de novembro de 1984 (`22858`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 109, de 22 de outubro de 1984 (`22821`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 108, de 28 de setembro de 1984 (`22802`): cabecalho_nao_reconhecido, sem_fecho, texto_fora_da_arvore, rotulo_nao_confere_com_a_origem, bloco_de_alteracao_sem_dono
- Lei Complementar municipal nº 107, de 27 de julho de 1984 (`22769`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 106, de 27 de abril de 1984 (`22711`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 105, de 17 de abril de 1984 (`22701`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 104, de 16 de abril de 1984 (`22700`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 103, de 16 de janeiro de 1984 (`22675`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 102, de 13 de janeiro de 1984 (`22673`): cabecalho_nao_reconhecido, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 101, de 11 de janeiro de 1984 (`22669`): cabecalho_nao_reconhecido, sem_fecho
- Lei Complementar municipal nº 100, de 05 de janeiro de 1984 (`22652`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 99, de 04 de janeiro de 1984 (`22651`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 98, de 04 de janeiro de 1984 (`22650`): cabecalho_nao_reconhecido, fecho_com_texto_demais, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 92, de 21 de dezembro de 1983 (`22600`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 91, de 13 de dezembro de 1983 (`22566`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 89, de 25 de novembro de 1983 (`22552`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 88, de 10 de novembro de 1983 (`22537`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 87, de 08 de novembro de 1983 (`22535`): cabecalho_nao_reconhecido, fecho_com_texto_demais
- Lei Complementar municipal nº 86, de 27 de janeiro de 1983 (`22312`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 85, de 27 de janeiro de 1983 (`22311`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 84, de 20 de janeiro de 1983 (`22307`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 83, de 20 de janeiro de 1983 (`22306`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 82, de 17 de janeiro de 1983 (`22304`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 80, de 11 de janeiro de 1983 (`22296`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 79, de 10 de janeiro de 1983 (`22291`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 76, de 15 de dezembro de 1982 (`22196`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 75, de 23 de novembro de 1982 (`22159`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 73, de 30 de junho de 1982 (`21968`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 72, de 06 de janeiro de 1982 (`21858`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 71, de 06 de janeiro de 1982 (`21857`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 70, de 06 de janeiro de 1982 (`21856`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 67, de 04 de janeiro de 1982 (`21849`): cabecalho_nao_reconhecido, fecho_com_texto_demais, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 65, de 22 de dezembro de 1981 (`21812`): cabecalho_nao_reconhecido, sem_fecho, rotulo_embutido_no_texto, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 63, de 11 de dezembro de 1981 (`21758`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 60, de 25 de maio de 1981 (`21462`): cabecalho_nao_reconhecido, sem_fecho, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 57, de 27 de janeiro de 1981 (`21396`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 55, de 31 de dezembro de 1980 (`21375`): cabecalho_nao_reconhecido, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 54, de 29 de dezembro de 1980 (`21359`): cabecalho_nao_reconhecido, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 53, de 29 de dezembro de 1980 (`21358`): cabecalho_nao_reconhecido, sem_fecho, tabela_no_corpo, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 51, de 15 de dezembro de 1980 (`21317`): rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 49, de 02 de dezembro de 1980 (`21280`): cabecalho_nao_reconhecido, fecho_com_texto_demais, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 44, de 27 de novembro de 1979 (`20533`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 43, de 21 de julho de 1979 (`20255`): sem_fecho, rotulo_embutido_no_texto, texto_fora_da_arvore, trecho_nao_localizado_na_origem, rotulo_nao_confere_com_a_origem
- Lei Complementar municipal nº 41, de 11 de dezembro de 1978 (`19808`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 39, de 17 de novembro de 1978 (`19746`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 37, de 13 de setembro de 1978 (`19667`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 36, de 19 de abril de 1978 (`19519`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 34, de 31 de maio de 1977 (`19021`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 26, de 21 de julho de 1976 (`18502`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 24, de 16 de julho de 1976 (`18490`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 23, de 09 de julho de 1976 (`18469`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
- Lei Complementar municipal nº 17, de 02 de dezembro de 1975 (`18218`): cabecalho_nao_reconhecido, sem_artigos, sem_fecho
