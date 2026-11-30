// ingestao/estrutura.mjs
//
// Do texto extraído de uma norma para dados estruturados, com VERIFICAÇÃO.
// Funções puras (sem rede, sem disco). Usa o norma-core.js como leitor e não
// altera nada nele.
//
// Saída de estruturarNorma():
//   { versaoEstruturador, cabecalho, ementa, preambulo, fecho,
//     dispositivos: [{ id, pai, tipo, rotulo, texto, agrupadores?, vetado?, revogado? }],
//     verificacao: { situacao: 'aceita' | 'revisar', motivos: [], avisos: [], metricas: {} } }
//
// `id` de dispositivo = caminho estável feito dos rótulos (desFixo), nunca da
// posição: "art-5", "art-5-A/par-2", "art-13/inc-XXIV/ali-b". É o endereço que
// a busca e a redação de alteradoras vão usar.
//
// Uma norma só é 'aceita' quando passa em TODAS as conferências. O resto vai
// para 'revisar' com o motivo — nada é aceito em silêncio.

import { parseLeiPublicada, atribuirDesFixoOriginal, detectNRCandidates, extrairReferenciasLei, extrairReferenciaLeiOrganica, extrairComandosLei } from '../norma-core.js';

/**
 * Corte de época (orientação do mantenedor, 20/11/2026): a LC 611/2009, sancionada
 * em 03/02/2009, fixa a técnica legislativa de hoje. Antes dela a redação era
 * diferente e falhas de compilação são esperadas (não são, por si, defeito do motor).
 */
export const DATA_CORTE_EPOCA = '2009-02-03';

/** 'antiga' (antes da sanção da LC 611) | 'recente' | 'indefinida' (sem data nem ano que decida). */
export function epocaDaNorma(registro) {
  const data = String(registro?.data ?? '');
  if (/^\d{4}-\d{2}-\d{2}/.test(data)) return data.slice(0, 10) < DATA_CORTE_EPOCA ? 'antiga' : 'recente';
  const ano = Number(registro?.ano);
  if (!Number.isInteger(ano) || ano < 1000) return 'indefinida';
  return ano < 2009 ? 'antiga' : ano > 2009 ? 'recente' : 'indefinida'; // só o ano 2009 não decide
}

// Introdução FORTE de alteração: verbo de alteração + lei citada + fecha com "conforme segue:" e afins.
const RE_INTRO_VERBO = /\b(?:fic(?:a|am)\s+(?:alterad|acrescid|inclu[ií]d|criad|modificad)\w*|altera-se|(?:passa|passam)\s+a\s+(?:vigorar|ter)|d[aá]-se\s+nova\s+reda[çc][ãa]o|nova\s+reda[çc][ãa]o)/i;
const RE_INTRO_CUE = /(?:conforme\s+segue|seguintes?\s+reda[çc][ãa](?:o|es|ões)|com\s+a\s+seguinte\s+reda[çc][ãa]o|seguinte\s+teor)\s*:?\s*$/i;

/**
 * Artigos da alteradora com introdução forte ("Fica alterado o art. X da Lei Y, conforme segue:") em que
 * NENHUM bloco de redação alterada foi lido (`nrBloco`). Se a norma fosse aceita assim, a lei-alvo teria sido
 * lida como dispositivo da alteradora e ninguém saberia (falso aceite silencioso). Decisão do mantenedor,
 * 20/11/2026: a norma é reprovada com o motivo `alteracao_sem_aspas_nao_delimitada`.
 */
export function introsDeAlteracaoSemBloco(artigos) {
  const achados = [];
  for (const a of artigos || []) {
    if (a.nrBloco) continue;
    const t = String(a.texto || '').replace(/\s+/g, ' ').trim();
    if (RE_INTRO_VERBO.test(t) && RE_INTRO_CUE.test(t) && (extrairReferenciasLei(t).length || extrairReferenciaLeiOrganica(t))) achados.push(t.slice(0, 160));
  }
  return achados;
}

/** Mudar este número faz o estruturar.mjs reprocessar tudo. */
export const VERSAO_ESTRUTURADOR = 33;
const RE_ROTULO_EMBUTIDO = /[:;]\s*(?:e\s+|ou\s+)?(?:[IVXLCDM]{1,9}|(?=[IVXLCDM]*l)[IVXLCDMl]{1,9})\s*[–—-]\s+\S/;

export const alnum = (s) => (s || '').normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '');
const soDigitos = (s) => String(s ?? '').replace(/\D/g, '');

/** Rótulo (desFixo) → pedaço de caminho. Devolve null se não reconhecer. */
export function slugDoRotulo(tipo, rotulo) {
  const r = String(rotulo || '').trim();
  let m;
  if (tipo === 'artigo' && (m = /^Art\.?\s*(\d+)\s*[º°]?(?:-([A-Za-z]))?/.exec(r))) return `art-${m[1]}${m[2] ? '-' + m[2].toUpperCase() : ''}`;
  if (tipo === 'paragrafo') {
    if (/^Par[áa]grafo\s+[úu]nico/i.test(r)) return 'par-unico';
    if ((m = /^§\s*(\d+)\s*[º°]?(?:-([A-Za-z]))?/.exec(r))) return `par-${m[1]}${m[2] ? '-' + m[2].toUpperCase() : ''}`;
  }
  if (tipo === 'inciso' && (m = /^([IVXLCDM]+)(?:-([A-Z]))?/.exec(r))) return `inc-${m[1]}${m[2] ? '-' + m[2] : ''}`;
  if (tipo === 'alinea' && (m = /^([a-z]{1,2})(?:-([a-z]{1,2}))?\)?/.exec(r))) return `ali-${m[1]}${m[2] ? '-' + m[2] : ''}`;
  if (tipo === 'item' && (m = /^(\d+)(?:-([A-Z]))?/.exec(r))) return `item-${m[1]}${m[2] ? '-' + m[2] : ''}`;
  return null;
}

/** Número do artigo a partir do rótulo: "Art. 5º-A" → { n: 5, letra: 'A' }. */
function numeroDoArtigo(rotulo) {
  const m = /(\d+)\s*[º°]?(?:-([A-Za-z]))?/.exec(String(rotulo || ''));
  return m ? { n: Number(m[1]), letra: (m[2] || '').toUpperCase() } : null;
}

const TIPO_ATO_ESPERADO = { 2: 'EMENDA À LEI ORGÂNICA', 5: 'LEI', 6: 'LEI COMPLEMENTAR' };

/**
 * Anexos que o leitor NÃO leu (decisões 34 a 36, 21/11/2026): depois do fecho o leitor guarda tudo em `doc.fecho` e a
 * conferência de conservação o conta como coberto, de modo que um anexo inteiro (tabela, lista, glossário) passava
 * despercebido numa norma "aceita". Aqui o fecho é varrido atrás de cabeçalhos estritos de anexo ("ANEXO", "ANEXO I",
 * "ANEXO 2 – título"); cada anexo é a faixa até o próximo cabeçalho. É "gráfico/título" (mapa, planta, croqui em imagem,
 * carimbo de assinatura) o anexo com no máximo 6 linhas e 160 caracteres; os demais são "com conteúdo" (texto ou tabela).
 */
export function classificarAnexosNoFecho(fecho) {
  const L = String(fecho || '').split('\n');
  const re = /^\s*ANEXO\b(?:\s+(?:[IVXLCDM]+|\d+[A-Z]?|ÚNICO|UNICO))?\b/;
  const idx = [];
  L.forEach((l, k) => { if (re.test(l) && l.trim().length <= 140) idx.push(k); });
  return idx.map((k, n) => {
    const corpo = L.slice(k + 1, idx[n + 1] ?? L.length).filter((x) => x.trim());
    const chars = corpo.join('').length;
    return { cabecalho: L[k].trim(), linhas: corpo.length, caracteres: chars, graficoOuTitulo: corpo.length <= 6 && chars <= 160 };
  });
}

/**
 * Anexo como nó (decisões 35 e 38, 21/11/2026): o `doc.fecho` do leitor traz tudo o que vem depois da data/assinatura.
 * Aqui ele é dividido no PRIMEIRO cabeçalho estrito de anexo: antes, o fecho de verdade (local, data, assinaturas); dali em
 * diante, os anexos, cada um com rótulo ESCRITO ("ANEXO I", "ANEXO 1.2", "ANEXO"), título (resto da linha do cabeçalho),
 * texto bruto preservado (linhas exatas, sem interpretar células) e `vetado` quando o corpo é só "VETADO.". Não interpreta
 * tabela nem lê imagem; só dá identidade e fronteira.
 */
export function dividirFechoEAnexos(fecho, articulado = '') {
  const L = String(fecho || '').split('\n');
  const re = /^\s*ANEXO\b(?:\s+(?:[IVXLCDM]+|\d+[A-Z]?(?:\.\d+)*|ÚNICO|UNICO))?\b/;
  const idx = [];
  L.forEach((l, k) => { if (re.test(l) && l.trim().length <= 140) idx.push(k); });
  // R-D7 (decisão 62): cabeçalho de anexo em CAIXA MISTA ("Anexo 2", "Anexo 1 à Lei Complementar nº 626."), só com as duas travas:
  // (1) o fecho antes do 1º cabeçalho tem no máximo 600 caracteres; (2) o articulado cita "Anexo N" com o mesmo N. Sem isso a linha
  // continua sendo texto do fecho (uma linha de quadro que comece por "Anexo 3 …" não vira anexo).
  if (!idx.length) {
    const reMista = /^\s*Anexo\s+(?:([IVXLCDM]+|\d+(?:\.\d+)*|[ÚU]nico))\b(?:\s+(?:à|a|da)\s+Lei\b.*)?\.?$/;
    const mistos = [];
    L.forEach((l, k) => { const m = reMista.exec(l); if (m && l.trim().length <= 140 && new RegExp('\\bAnexo\\s+' + m[1].replace(/\./g, '\\.') + '\\b', 'i').test(String(articulado))) mistos.push(k); });
    if (mistos.length && L.slice(0, mistos[0]).join('\n').trim().length <= 600) {
      idx.push(...mistos);
      const reMistaRotulo = /^\s*Anexo\s+(?:[IVXLCDM]+|\d+(?:\.\d+)*|[ÚU]nico)\b/;
      return montarAnexos(L, idx, reMistaRotulo);
    }
  }
  if (!idx.length) return { fecho: String(fecho || ''), anexos: [] };
  return montarAnexos(L, idx, re);
}

/** Monta os nós de anexo a partir das linhas do fecho e dos índices dos cabeçalhos (usado pelo cabeçalho estrito e pelo de caixa mista). */
function montarAnexos(L, idx, re) {
  const anexos = idx.map((k, n) => {
    const linhas = L.slice(k, idx[n + 1] ?? L.length);
    const cab = L[k].trim();
    const m = re.exec(cab);
    const rotulo = m[0].trim();
    const titulo = cab.slice(m[0].length).replace(/^[\s–—:.-]+/, '').trim() || null;
    const corpo = linhas.slice(1).filter((x) => x.trim());
    const chars = corpo.join('').length;
    return { rotulo, titulo, bruto: linhas.join('\n').replace(/\s+$/, ''), linhas: corpo.length, caracteres: chars,
      graficoOuTitulo: corpo.length <= 6 && chars <= 160, vetado: corpo.length > 0 && corpo.every((x) => /^\(?\s*VETAD[OA]\.?\s*\)?$/i.test(x.trim())) };
  });
  return { fecho: L.slice(0, idx[0]).join('\n').replace(/\s+$/, ''), anexos };
}

/** Endereço do anexo pelo rótulo escrito: "ANEXO I" → "anexo-i"; "ANEXO 1.2" → "anexo-1-2"; "ANEXO" → "anexo". */
export const slugDoAnexo = (rotulo) => String(rotulo || 'anexo').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'anexo';

/**
 * Tamanho do fecho SEM o carimbo de assinatura eletrônica (decisão 40): na Câmara, a lei sai com "Documento assinado
 * eletronicamente por …", "A autenticidade deste documento pode ser conferida …" e a linha "… (CMPA) 123 SEI … / pg. 2";
 * isso é carimbo, não texto de lei. O que sobra acima de 600 caracteres é texto depois da assinatura que ninguém leu.
 */
export function tamanhoDoFechoSemCarimbo(fecho) {
  const L = String(fecho || '').split('\n');
  // R-D6 (decisão 62): "Documento assinado eletronicamente por" e "A autenticidade deste documento" valem em QUALQUER ponto da linha
  // (o OCR põe sujeira antes: "| , “4 Documento assinado eletronicamente…"); o corte continua no 1º carimbo e o que vem antes conta.
  const i = L.findIndex((l) => /^\s*(?:Assinado (?:eletronicamente|digitalmente))/i.test(l) || /Documento assinado eletronicamente por|A autenticidade deste documento/i.test(l) || /\(CMPA\)\s+\d+\s+SEI\b/.test(l));
  return (i >= 0 ? L.slice(0, i) : L).join('\n').trim().length;
}

/**
 * Linha de tabela de PDF (decisões 39 e 42): 3 ou mais colunas separadas por 3+ espaços, cada célula curta; ou 2 colunas,
 * ambas curtas (≤ 30). Devolve `{ n, off }` (nº de colunas e posição onde começa a 2ª célula) ou null.
 */
const colunasDaLinha = (l) => {
  const t = String(l).trim();
  const c = t.split(/\s{3,}/).filter(Boolean);
  if (c.length < 2 || c.some((x) => x.length > 60)) return null;
  const curtas = c.filter((x) => x.length <= 30).length;
  if (curtas < 2) return null;
  // não é tabela a linha que abre com rótulo de dispositivo ("XI -   texto", "Art. 5º   texto", "a)   texto")
  if (/^(?:Art\b|§|Parágrafo|[IVXLC]+\s*[-–—.)]|[a-z]\)|\d+[.)º°Q])/i.test(c[0])) return null;
  if (c.length === 2) {
    // 2 colunas: células de pelo menos 2 caracteres e sem ruído de OCR
    if (c.some((x) => x.length < 2)) return null;
    if ((t.match(/[A-Za-zÀ-ÿ0-9]/g) || []).length < 0.7 * t.replace(/\s/g, '').length) return null;
  }
  return { n: c.length, off: String(l).indexOf(c[1], String(l).indexOf(c[0]) + c[0].length) };
};
const linhaTabular = (l) => colunasDaLinha(l) !== null;

/**
 * Tabela no meio do ato (decisão 39): 3 ou mais linhas tabulares seguidas, DENTRO do articulado (depois do 1º artigo, antes do
 * fecho) e FORA de bloco de alteração (a tabela dentro do bloco fica guardada com o bloco). O leitor funde essas linhas ao
 * dispositivo anterior; por isso a norma sai "a revisar" com `tabela_no_corpo`.
 */
export function tabelaNoCorpo(linhas, blocos, iInicio, iFim) {
  const dentro = (i) => (blocos || []).some((b) => i >= b.startIdx && i <= b.endIdx);
  let corrida = 0, melhor = 0, onde = -1, anterior = null;
  for (let i = Math.max(iInicio, 0); i < iFim; i++) {
    if (!linhas[i]) continue;
    const col = dentro(i) ? null : colunasDaLinha(linhas[i]);
    // 2 colunas só contam se a 2ª célula começa no mesmo lugar da linha anterior da corrida (±2): tabela alinha; texto justificado não
    const alinha = col && (col.n >= 3 || !anterior || anterior.n >= 3 || Math.abs(col.off - anterior.off) <= 2);
    if (col && corrida > 0 && !alinha) { corrida = 1; anterior = col; continue; }
    if (col) anterior = col;
    if (col) { corrida++; if (corrida >= 3 && corrida > melhor) { melhor = corrida; onde = i; } } else corrida = 0;
  }
  return melhor >= 3 ? { linhas: melhor, ate: onde } : null;
}

/**
 * Conservação do texto: cada trecho que a árvore guarda tem de aparecer no
 * texto de origem, na ordem. O que sobra entre um trecho e outro (lacuna) só
 * pode ser rótulo de dispositivo/agrupador; lacuna grande = texto que o leitor
 * deixou cair. Compara só letras e algarismos (espaço e pontuação variam com a
 * quebra de linha do arquivo).
 */
export function conferirConservacao(textoOrigem, trechos, limiteLacuna = 40) {
  const origem = alnum(textoOrigem);
  let cursor = 0;
  let coberto = 0;
  const lacunas = [];
  const naoLocalizados = [];
  const rotulosDivergentes = [];
  // Posições (aditivo, para o dashboard de revisão): em coordenadas do texto só com letras e algarismos.
  const ancoras = []; // uma por trecho, na ordem: { i, pos, len, situacao: 'ok' | 'rotulo_diverge' | 'nao_localizado' }
  const posLacunas = []; // paralela a `lacunas`: { ini, fim, noFim? }
  // Fronteira do rótulo (decisão 25, 20/11/2026): "endsWith" sozinho aceitava "I" onde está escrito "XXXI" e "5" onde
  // está "15". Depois que o sufixo confere, o caractere ANTES do rótulo, no texto original, não pode ser letra nem
  // algarismo (salvo a palavra "Art"/"Artigo"/"Parágrafo" colada ao número, comum em extração ruim). Só restringe:
  // nunca aceita o que antes recusava.
  let mapaRaw = null;
  const rawNFC = String(textoOrigem).normalize('NFC');
  const fronteiraDoRotuloNoTexto = (marca, pos) => {
    if (!mapaRaw) { mapaRaw = []; const re = /[\p{L}\p{N}]/gu; let m; while ((m = re.exec(rawNFC)) !== null) for (let k = 0; k < m[0].length; k++) mapaRaw.push(m.index + k); }
    let j = pos - 1; // fim do rótulo em `origem`
    if (j >= 0 && origem[j].toLowerCase() === 'o' && !marca.endsWith('o')) j--; // "5o" no lugar de "5º"
    while (j >= 0 && /[º°ª]/u.test(origem[j])) j--;
    let k = marca.length - 1;
    for (; k >= 0 && j >= 0; j--) { if (/[º°ª]/u.test(origem[j])) continue; if (origem[j].toLowerCase() !== marca[k]) return true; k--; }
    if (k >= 0) return true; // não deu para localizar: não restringe
    const iraw = mapaRaw[j + 1];
    if (iraw === undefined || iraw === 0) return true;
    const c = rawNFC[iraw - 1];
    if (!/[\p{L}\p{N}]/u.test(c)) return true;
    return /(?:art|artigo|par[áa]grafo)$/i.test(rawNFC.slice(Math.max(0, iraw - 10), iraw));
  };
  let indice = -1;
  for (const item of trechos) {
    indice++;
    // item: string, ou { texto, rotulo } — com `rotulo`, o que vem logo ANTES do
    // trecho na origem tem de terminar com o número/letra do rótulo. É a prova
    // de que o endereço dado ao dispositivo é o que está escrito, não o da posição.
    const t = typeof item === 'string' ? item : item.texto;
    const a = alnum(t);
    const rotulo = typeof item === 'string' ? null : item.rotulo;
    const pos = a ? origem.indexOf(a, cursor) : cursor;
    if (pos < 0) { naoLocalizados.push(String(t).slice(0, 80)); ancoras.push({ i: indice, pos: -1, len: a.length, situacao: 'nao_localizado' }); continue; }
    let situacaoDoTrecho = 'ok';
    if (rotulo) {
      const marca = fichaDoRotulo(rotulo);
      const antes = origem.slice(Math.max(cursor, pos - 30), pos).toLowerCase().replace(/[º°ª]/gu, '');
      // "Art. 5o" (letra "o" no lugar de "º") também vale
      if (marca && ((!antes.endsWith(marca) && !antes.replace(/o$/, '').endsWith(marca)) || !fronteiraDoRotuloNoTexto(marca, pos))) { rotulosDivergentes.push({ rotulo, naOrigem: origem.slice(Math.max(cursor, pos - 20), pos) }); situacaoDoTrecho = 'rotulo_diverge'; }
    }
    ancoras.push({ i: indice, pos, len: a.length, situacao: situacaoDoTrecho });
    if (!a) continue;
    if (pos - cursor > limiteLacuna) { lacunas.push({ tamanho: pos - cursor, amostra: origem.slice(cursor, cursor + 80) }); posLacunas.push({ ini: cursor, fim: pos }); }
    coberto += a.length;
    cursor = pos + a.length;
  }
  if (origem.length - cursor > limiteLacuna) { lacunas.push({ tamanho: origem.length - cursor, amostra: origem.slice(cursor, cursor + 80), noFim: true }); posLacunas.push({ ini: cursor, fim: origem.length, noFim: true }); }
  return { total: origem.length, coberto, cobertura: origem.length ? coberto / origem.length : 0, lacunas, naoLocalizados, rotulosDivergentes, ancoras, posLacunas };
}

/** "Art. 5º-A" → "5a" · "§ 2º" → "2" · "Parágrafo único." → "único" · "XXIV –" → "xxiv" · "b)" → "b". */
function fichaDoRotulo(rotulo) {
  const r = String(rotulo).trim();
  if (/^Par[áa]grafo\s+[úu]nico/i.test(r)) return 'único';
  const m = /^(?:Art\.?|§)?\s*([0-9IVXLCDMa-z]+)\s*[º°]?(?:-([A-Za-z]{1,2}))?/.exec(r);
  return m ? (m[1] + (m[2] || '')).toLowerCase() : null;
}

/**
 * texto: texto extraído da norma. registro: registro do catálogo (normalizarRegistroSapl)
 * — usado como conferência independente de número, data e tipo.
 * opcoes.ocr: o texto veio de reconhecimento óptico (vira aviso, não reprova).
 */
export function estruturarNorma(texto, registro, opcoes = {}) {
  const motivos = [];
  const avisos = [];
  const blocos = detectNRCandidates(texto);
  const linhasOrigem = texto.split(/\r?\n/).map((l) => l.trim());
  const doc = parseLeiPublicada(texto, blocos);
  atribuirDesFixoOriginal(doc);
  let proximoBloco = 0;

  // ── dispositivos, em lista plana com caminho estável ───────────────────────
  const dispositivos = [];
  const vistos = new Map();
  let semRotulo = 0;
  let numeradoSemIrmao = false; // "§ 1º" escrito sozinho na lei: o endereço segue o rótulo escrito (aviso, não reprova)
  const trechos = [doc.cabecalhoTexto || '', doc.ementa?.texto || '', doc.preambulo || '']; // carimbo/timbre/epígrafe (decisão 52) vêm antes da ementa; entram na conferência de conservação
  const andar = (nos, pai) => {
    for (const n of nos || []) {
      const slug = slugDoRotulo(n.tipo, n.desFixo);
      if (!slug) semRotulo++;
      let id = (pai ? pai + '/' : '') + (slug || `${n.tipo}-sem-rotulo`);
      const vezes = (vistos.get(id) || 0) + 1;
      vistos.set(id, vezes);
      if (vezes > 1) id += `~${vezes}`; // repetido: mantém, marca e reprova abaixo
      const d = { id, pai: pai || null, tipo: n.tipo, rotulo: n.desFixo || null, texto: n.texto };
      if (n.gruposAntes && n.gruposAntes.length) d.agrupadores = n.gruposAntes.map((g) => ({ tipo: g.tipo, numero: g.numero, titulo: g.titulo }));
      if (n.vetado) d.vetado = true;
      if (n.revogado) d.revogado = true;
      if (n.omitido) d.omitido = true;
      if (n.numeradoSemIrmao) numeradoSemIrmao = true;
      dispositivos.push(d);
      for (const g of n.gruposAntes || []) trechos.push(g.titulo || '');
      trechos.push({ texto: n.texto || '', rotulo: n.desFixo });
      if (n.nrBloco) {
        // Bloco de redação alterada (lei alteradora): fica guardado como texto,
        // preso ao dispositivo que o introduz — não vira dispositivo desta lei.
        const b = blocos[proximoBloco++];
        d.blocoDeAlteracao = b ? linhasOrigem.slice(b.startIdx, b.endIdx + 1).filter(Boolean).join('\n') : null;
        trechos.push(d.blocoDeAlteracao || '');
      }
      andar(n.children, id);
    }
  };
  andar(doc.artigos, null);
  const { fecho: fechoReal, anexos: anexosLidos } = dividirFechoEAnexos(doc.fecho, texto);
  trechos.push(fechoReal || '');
  // anexos: nó próprio na raiz, texto bruto preservado, rótulo ESCRITO (decisões 35 e 38)
  for (const x of anexosLidos) {
    let id = slugDoAnexo(x.rotulo);
    const vezes = (vistos.get(id) || 0) + 1;
    vistos.set(id, vezes);
    if (vezes > 1) id += `~${vezes}`;
    const d = { id, pai: null, tipo: 'anexo', rotulo: x.rotulo, texto: x.bruto };
    if (x.titulo) d.titulo = x.titulo;
    if (x.vetado) d.vetado = true;
    if (x.graficoOuTitulo) d.semTexto = true;
    dispositivos.push(d);
    trechos.push(x.bruto);
  }

  // ── conferências ───────────────────────────────────────────────────────────
  if (doc.promulgacaoParcial?.parcial) motivos.push('promulgacao_parcial');
  // Cabeçalho que o motor não reconhece, mas que É o da norma do catálogo: a
  // identidade vem do catálogo (número, data e tipo já estão lá, vindos da fonte).
  // Casos reais: "LEI COMPLEMENTAR Nº 449" (sem data), "LEI COMPLEMENTAR 474, de
  // 21 de maio de 2002." (sem "Nº"), "LEI COMPLEMENTAR Nº 692, DE 29 DEDE 2012."
  // (arquivo com palavra faltando, depois de linhas de timbre). Só vale se, antes
  // do 1º artigo, houver uma linha que comece pelo tipo do ato e traga o número
  // do registro — senão pode ser o arquivo errado anexado à norma.
  let cabecalhoDoCatalogo = false;
  if (!doc.numero && registro && (registro.tipoSapl === 5 || registro.tipoSapl === 6)) {
    // Palavras coladas pela extração (PDFs de 2011–2014): "LEICOMPLEMENTAR Nº 719",
    // "LEI COMPLEMENTAR723", "LEI COMPLEMENTARNº 741" — o tipo é aceito sem o espaço.
    const reTipo = registro.tipoSapl === 6 ? /^LEI\s*COMPLEMENTAR(?=\s|\d|N[º°o.]|[,.:;]|$)/i : /^LEI\b(?!\s+COMPLEMENTAR)/i;
    const ate = texto.search(/^\s*Art\.\s*1\s*[º°o]?\b/m);
    const cabeca = (ate > 0 ? texto.slice(0, ate) : texto.slice(0, 3000)).split(/\r?\n/).map((l) => l.trim());
    // duas leituras do número: o 1º bloco de algarismos, ou com espaço no meio ("Nº 67 4");
    // vale se QUALQUER uma for o número do registro ("Nº: 358 072" segue lido como 358)
    const numerosDaLinha = (l) => {
      const resto = l.replace(reTipo, '');
      return [/\d[\d.]*/, /\d(?:[\d.]|\s(?=\d))*/].map((re) => soDigitos((re.exec(resto) || [''])[0]));
    };
    cabecalhoDoCatalogo = cabeca.some((l) => reTipo.test(l) && numerosDaLinha(l).includes(soDigitos(registro.numero)));
    if (cabecalhoDoCatalogo) avisos.push('cabecalho_fora_do_padrao');
  }
  if (!doc.numero && !cabecalhoDoCatalogo) motivos.push('cabecalho_nao_reconhecido');
  if (doc.tipoNaoSuportado) motivos.push('tipo_sem_suporte');
  if (registro) {
    if (doc.numero && soDigitos(doc.numero) !== soDigitos(registro.numero)) motivos.push('numero_diverge_do_catalogo');
    if (doc.dataPublicacao && registro.data && doc.dataPublicacao !== registro.data) motivos.push('data_diverge_do_catalogo');
    const esperado = TIPO_ATO_ESPERADO[registro.tipoSapl];
    if (!esperado) motivos.push('tipo_sem_suporte');
    else if (doc.tipoAto && doc.tipoAto !== esperado) motivos.push('tipo_diverge_do_catalogo');
  }
  const artigos = dispositivos.filter((d) => d.tipo === 'artigo');
  if (!artigos.length) motivos.push('sem_artigos');
  let tabelaDoCorpo = null;
  if (!doc.fecho) motivos.push('sem_fecho');
  if (doc.fecho && tamanhoDoFechoSemCarimbo(fechoReal) > 600) motivos.push('fecho_com_texto_demais');
  {
    const iArt = linhasOrigem.findIndex((l) => /^Art\.?\s*1/.test(l));
    const primeira = (fechoReal || '').split('\n')[0]?.trim();
    let iFecho = primeira ? linhasOrigem.findIndex((l, i) => i > iArt && l === primeira) : -1;
    if (iFecho < 0) iFecho = linhasOrigem.length;
    if (iArt >= 0) { tabelaDoCorpo = tabelaNoCorpo(linhasOrigem, blocos, iArt, iFecho); if (tabelaDoCorpo) motivos.push('tabela_no_corpo'); }
  }
  if (semRotulo) motivos.push('dispositivo_sem_rotulo');
  if ([...vistos.values()].some((v) => v > 1)) motivos.push('endereco_repetido');
  // Rótulo de inciso EMBUTIDO no texto de outro dispositivo (decisão 57, item 4): depois de ":" ou ";" aparece um rótulo romano com
  // travessão ("; e Vll – …", ": I – …"). O inciso foi engolido (rótulo mal lido, como "Vll", ou número perdido pela extração) e a norma
  // saía "aceita" com o dispositivo incompleto: a conferência de rótulos não vê o que some no fim da sequência. Medido nas 2.880 aceitas
  // de 27/11/2026: 3 normas, as 3 falsos aceites reais (ids 42533, 45738, 35123).
  if (dispositivos.filter((d) => d.tipo !== 'anexo').some((d) => RE_ROTULO_EMBUTIDO.test(d.texto || ''))) motivos.push('rotulo_embutido_no_texto');

  // numeração dos artigos: começa em 1 e anda de 1 em 1 (ou repete o número com letra)
  let saltos = 0;
  let ant = null;
  for (const a of artigos) {
    const nr = numeroDoArtigo(a.rotulo);
    if (!nr) { saltos++; continue; }
    if (ant === null ? nr.n !== 1 : !(nr.n === ant.n + 1 || (nr.n === ant.n && nr.letra && nr.letra !== ant.letra))) saltos++;
    ant = nr;
  }
  if (saltos) motivos.push('numeracao_de_artigos_com_salto');

  const cons = conferirConservacao(texto.slice(Math.max(0, texto.search(/\S/))), trechos);
  // o que vem antes da ementa (brasão, epígrafe) é a 1ª lacuna e é esperado
  const lacunasReais = cons.lacunas.filter((l, i) => !(i === 0 && l.tamanho < 400 && !l.noFim));
  if (lacunasReais.length) motivos.push('texto_fora_da_arvore');
  if (cons.naoLocalizados.length) motivos.push('trecho_nao_localizado_na_origem');
  if (cons.rotulosDivergentes.length) motivos.push('rotulo_nao_confere_com_a_origem');
  if (proximoBloco !== blocos.length) motivos.push('bloco_de_alteracao_sem_dono');
  // fronteira de bloco INFERIDA (decisões 9 e 11 do mantenedor): aplicada, mas a norma nunca fica "aceita limpa"
  const fronteirasInferidas = blocos.filter((b) => b.sem_fecho || b.sem_abertura).map((b) => ({ tipo: b.sem_fecho ? 'sem_fechamento_de_aspas' : 'sem_abertura_de_aspas', linhaIni: b.startIdx + 1, linhaFim: b.endIdx + 1, confianca: b.confianca }));
  if (blocos.some((b) => b.sem_fecho)) motivos.push('bloco_sem_fechamento_de_aspas');
  if (blocos.some((b) => b.sem_abertura)) motivos.push('aspa_de_abertura_ausente');
  if (introsDeAlteracaoSemBloco(doc.artigos).length) motivos.push('alteracao_sem_aspas_nao_delimitada');

  if (numeradoSemIrmao) avisos.push('paragrafo_numerado_sem_irmao');
  if (opcoes.ocr) avisos.push('texto_de_ocr'); // lido de imagem: pode ter troca de caracteres
  if (/^\s*ANEXO\b/m.test(texto)) avisos.push('tem_anexo');
  // Revogação que o motor reconhece como revogação mas não interpreta (lista com item ilegível, Tabela, caput isolado, intervalo sem lei-base,
  // revogação condicionada…): só aviso, a norma segue aceita (decisão 48). Cada ponto vira `indeterminado` com `codigoMotivo` `revogacao_*`.
  let revogacoesNaoLidas = 0;
  try { revogacoesNaoLidas = extrairComandosLei(doc, {}).filter((k) => k.operacao === 'indeterminado' && /^revogacao_/.test(k.codigoMotivo || '')).length; } catch { /* o leitor de comandos nunca derruba a estruturação */ }
  if (revogacoesNaoLidas) avisos.push('revogacao_nao_interpretada');
  const anexosDoFecho = anexosLidos;
  if (anexosDoFecho.some((x) => !x.graficoOuTitulo)) avisos.push('anexo_preservado_nao_interpretado');
  if (anexosDoFecho.some((x) => x.graficoOuTitulo)) avisos.push('anexo_grafico_nao_lido');
  const maior = dispositivos.filter((d) => d.tipo !== 'anexo').reduce((m, d) => Math.max(m, (d.texto || '').length), 0);
  if (maior > 4000) avisos.push('dispositivo_muito_longo');
  if (dispositivos.filter((d) => d.tipo !== 'anexo').some((d) => /\s(?:Art\.\s*\d+\s*[º°.]|§\s*\d+\s*[º°]|Parágrafo único\s*[.\-–])\s+[A-ZÀ-Ú]/.test(d.texto || ''))) avisos.push('possivel_dispositivo_embutido');

  return {
    versaoEstruturador: VERSAO_ESTRUTURADOR,
    cabecalho: cabecalhoDoCatalogo
      ? { tipoAto: TIPO_ATO_ESPERADO[registro.tipoSapl], numero: registro.numero, ano: String(registro.ano), data: registro.data, epigrafe: doc.epigrafe || null, proveniencia: doc.proveniencia || null, fonte: 'catalogo' }
      : { tipoAto: doc.tipoAto || null, numero: doc.numero || null, ano: doc.ano || null, data: doc.dataPublicacao || null, epigrafe: doc.epigrafe || null, proveniencia: doc.proveniencia || null },
    ...(doc.cabecalhoTexto ? { cabecalhoTexto: doc.cabecalhoTexto } : {}), // carimbo de processo + epígrafe, fora da ementa (decisão 52)
    ementa: doc.ementa?.texto || null,
    preambulo: doc.preambulo || null,
    fecho: fechoReal || null,
    dispositivos,
    verificacao: {
      situacao: motivos.length ? 'revisar' : 'aceita',
      motivos: [...new Set(motivos)],
      avisos,
      metricas: {
        artigos: artigos.length, dispositivos: dispositivos.length,
        cobertura: Math.round(cons.cobertura * 1000) / 1000,
        blocosDeAlteracao: blocos.length,
        ...(tabelaDoCorpo ? { tabelaNoCorpo: tabelaDoCorpo } : {}),
        ...(revogacoesNaoLidas ? { revogacoesNaoLidas } : {}),
        ...(anexosDoFecho.length ? { anexos: anexosDoFecho.slice(0, 12).map((x) => ({ cabecalho: x.rotulo, linhas: x.linhas, caracteres: x.caracteres, graficoOuTitulo: x.graficoOuTitulo, ...(x.vetado ? { vetado: true } : {}) })), totalDeAnexos: anexosDoFecho.length } : {}),
        lacunas: lacunasReais.slice(0, 5), naoLocalizados: cons.naoLocalizados.slice(0, 5), rotulosDivergentes: cons.rotulosDivergentes.slice(0, 5),
        ...(fronteirasInferidas.length ? { fronteirasInferidas } : {}),
      },
    },
  };
}
