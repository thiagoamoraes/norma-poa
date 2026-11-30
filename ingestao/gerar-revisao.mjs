#!/usr/bin/env node
// ingestao/gerar-revisao.mjs
//
// Gera os dados do dashboard de revisão (PLANO-REVISAO.md, F1) em docs/dados/revisao/:
//   fila.json      índice leve das normas RECENTES (sanção da LC 611 em diante) em revisão
//   n/<id>.cmd.json comandos de uma alteradora: o que o extrator entendeu e, com a lei-alvo na base, antes/depois (F2)
//   n/<id>.json    uma norma: texto de origem, dispositivos com âncora e situação, lacunas
//   historico/<id>.json + historico-lista.json  históricos apurados das leis alteradas, para comparar com a compilação do leis.org (F3)
//   guia.json      famílias de motivos com as menores normas primeiro (guia de revisão da página)
//   decisoes.jsonl cópia de dados/revisao/decisoes.jsonl (as decisões já entregues)
// e copia o módulo de decisões para docs/js/ingestao/ (roda no navegador).
// Sem rede. Executa ao ser importado (como os demais coletores): use `node --check` para checar sintaxe.
// Uso: node ingestao/gerar-revisao.mjs

import { readFile, writeFile, mkdir, readdir, copyFile, rm } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { lerJsonl, agora } from './sapl-io.mjs';
import { epocaDaNorma } from './estrutura.mjs';
import { urlDoTextoDaLei } from './sapl-comum.mjs';
import { prepararTextoExtraido } from './extracao-texto.mjs';
import { ancorarConferencia } from './revisao-ancoras.mjs';
import { dataDoFecho } from './revisao.mjs';
import { descreverComandos, fonteDoRegistroCatalogo, TIPO_ATO_DO_CATALOGO } from './revisao-comandos.mjs';
import { chaveLei } from '../norma-core.js';

const DIR_EST = './dados/estruturado/sapl';
const SAIDA = './docs/dados/revisao';
const textosIguais = existsSync('./dados/estruturado/_textos_iguais.json') ? JSON.parse(readFileSync('./dados/estruturado/_textos_iguais.json', 'utf8')) : {}; // id → outros ids com o MESMO texto
const NOMES = { 1: 'Lei Orgânica', 2: 'Emenda à Lei Orgânica', 5: 'Lei', 6: 'Lei Complementar' };

const catalogo = new Map();
for (const f of (await readdir('./dados/catalogo/sapl')).filter((f) => /^tipo-\d+\.jsonl$/.test(f))) {
  for (const r of await lerJsonl(path.join('./dados/catalogo/sapl', f))) catalogo.set(r.idSapl, r);
}

// F2: lei-alvo → { registro, texto } quando o texto dela está na base
const porChave = new Map();
for (const r of catalogo.values()) if (TIPO_ATO_DO_CATALOGO[r.tipoSapl]) porChave.set(chaveLei(TIPO_ATO_DO_CATALOGO[r.tipoSapl], r.numero, String(r.ano)), r);
const resolverBase = (chave) => {
  const r = porChave.get(chave);
  const arq = r && `./dados/textos/sapl/${r.idSapl}.txt`;
  return r && existsSync(arq) ? { registro: r, texto: prepararTextoExtraido(readFileSync(arq, 'utf8')) } : null;
};

await rm(path.join(SAIDA, 'n'), { recursive: true, force: true });
await mkdir(path.join(SAIDA, 'n'), { recursive: true });
await mkdir('./docs/js/ingestao', { recursive: true });

const fila = [];
for (const f of (await readdir(DIR_EST)).filter((f) => /^\d+\.json$/.test(f))) {
  const reg = JSON.parse(await readFile(path.join(DIR_EST, f), 'utf8'));
  if (reg.verificacao.situacao !== 'revisar') continue;
  const cat = catalogo.get(reg.idSapl) || {};
  if (epocaDaNorma(cat) !== 'recente') continue;
  const arq = `./dados/textos/sapl/${reg.idSapl}.txt`;
  if (!existsSync(arq)) continue;
  const a = ancorarConferencia(prepararTextoExtraido(await readFile(arq, 'utf8')), reg);

  const porId = new Map(a.itens.filter((i) => i.ref === 'dispositivo').map((i) => [i.id, i]));
  const blocos = new Map(a.itens.filter((i) => i.ref === 'bloco').map((i) => [i.id, i]));
  const dispositivos = reg.dispositivos.map((d) => {
    const it = porId.get(d.id);
    const o = { id: d.id, pai: d.pai, tipo: d.tipo, rotulo: d.rotulo, texto: d.texto, situacao: it.situacao };
    if (it.ini !== undefined) { o.ini = it.ini; o.fim = it.fim; }
    if (it.naOrigem) o.naOrigem = it.naOrigem;
    if (d.vetado) o.vetado = true;
    if (d.revogado) o.revogado = true;
    const b = blocos.get(d.id);
    if (b) o.bloco = { situacao: b.situacao, ini: b.ini, fim: b.fim };
    return o;
  });
  const especiais = a.itens.filter((i) => ['cabecalho', 'ementa', 'preambulo', 'fecho'].includes(i.ref)).map((i) => ({ ref: i.ref, situacao: i.situacao, ini: i.ini, fim: i.fim }));
  const urlFonte = urlDoTextoDaLei(cat).url || null; // decisão 69: o anexo gráfico não é ligado
  const norma = {
    idSapl: reg.idSapl, rotulo: reg.rotulo, tipo: NOMES[cat.tipoSapl] || String(cat.tipoSapl), numero: cat.numero, data: cat.data,
    motivos: reg.verificacao.motivos, avisos: reg.verificacao.avisos, urlFonte,
    ...(textosIguais[reg.idSapl] ? { textoIgualA: textosIguais[reg.idSapl] } : {}),
    sha256Origem: reg.sha256Origem, versaoEstruturador: reg.versaoEstruturador,
    contexto: {
      datas: { catalogo: cat.data || null, cabecalho: reg.cabecalho?.data || null, fecho: dataDoFecho(reg.fecho), publicacaoCatalogo: cat.dataPublicacao || null },
      anexos: reg.verificacao.metricas.anexos || [],
      ...(reg.verificacao.metricas.tabelaNoCorpo ? { tabela: { linhas: reg.verificacao.metricas.tabelaNoCorpo.linhas, trecho: prepararTextoExtraido(await readFile(arq, 'utf8')).split(/\r?\n/).slice(Math.max(0, reg.verificacao.metricas.tabelaNoCorpo.ate - reg.verificacao.metricas.tabelaNoCorpo.linhas - 2), reg.verificacao.metricas.tabelaNoCorpo.ate + 2).join('\n') } } : {}),
      arquivo: { nome: decodeURIComponent((urlFonte || '').split('/').pop() || ''), caracteres: a.texto.length, linhas: a.texto.split('\n').length, metodo: reg.verificacao.avisos.includes('texto_de_ocr') ? 'OCR (digitalização)' : 'camada de texto', ementa: String(cat.ementa || '').replace(/\s+/g, ' ').slice(0, 280), outrosLinks: [...new Set(String(cat.observacao || '').match(/https?:[^\s"'<>]+/g) || [])].filter((l) => l !== urlFonte).slice(0, 4) },
    },
    resumo: a.resumo, texto: a.texto, dispositivos, especiais, lacunas: a.lacunas.filter((l) => !l.esperada),
  };
  // fronteiras de bloco INFERIDAS (sem aspa de fechamento ou de abertura): deslocamentos no texto base da página
  const inferidas = reg.verificacao.metricas.fronteirasInferidas;
  if (inferidas?.length) {
    const textoPrep = prepararTextoExtraido(await readFile(arq, 'utf8'));
    const iniLinhas = [0]; const reNl = /\r?\n/g; let mNl; while ((mNl = reNl.exec(textoPrep))) iniLinhas.push(mNl.index + mNl[0].length);
    const corte = Math.max(0, textoPrep.search(/\S/));
    norma.fronteiras = inferidas.map((f) => {
      const ini = Math.max(0, (iniLinhas[f.linhaIni - 1] ?? 0) - corte);
      const fim = Math.max(ini, (iniLinhas[f.linhaFim] ?? textoPrep.length) - corte - 1);
      return { tipo: f.tipo, confianca: f.confianca, linhaIni: f.linhaIni, linhaFim: f.linhaFim, ini, fim: Math.min(fim, a.texto.length) };
    });
  }
  // datas lado a lado quando divergem (regra de 20/11/2026: o motor nunca escolhe; o revisor decide caso a caso)
  if (reg.verificacao.motivos.includes('data_diverge_do_catalogo')) norma.datas = { arquivo: reg.cabecalho?.data ?? null, catalogo: cat.data ?? null };
  await writeFile(path.join(SAIDA, 'n', `${reg.idSapl}.json`), JSON.stringify(norma) + '\n');
  const cmd = descreverComandos(await readFile(arq, 'utf8').then(prepararTextoExtraido), fonteDoRegistroCatalogo(cat), resolverBase);
  if (cmd.comandos.length) await writeFile(path.join(SAIDA, 'n', `${reg.idSapl}.cmd.json`), JSON.stringify(cmd) + '\n');
  fila.push({
    idSapl: reg.idSapl, rotulo: reg.rotulo, tipo: norma.tipo, numero: norma.numero, data: norma.data, motivos: reg.verificacao.motivos,
    ...(textosIguais[reg.idSapl] ? { textoIgualA: textosIguais[reg.idSapl] } : {}),
    ocr: reg.verificacao.avisos.includes('texto_de_ocr'), pontos: a.resumo.rotulosDivergentes + a.resumo.naoLocalizados + a.resumo.lacunasReais,
    sha256Origem: reg.sha256Origem, versaoEstruturador: reg.versaoEstruturador, urlFonte,
    comandos: cmd.comandos.length, comandosAVer: cmd.comandos.filter((k) => ['recusado', 'dispositivo_nao_encontrado', 'alvo_nao_identificado'].includes(k.situacao)).length,
  });
}
fila.sort((x, y) => (x.data < y.data ? 1 : x.data > y.data ? -1 : y.idSapl - x.idSapl));
// Guia de revisão: famílias de normas pela combinação de motivos, com as MENORES primeiro (menos pontos a olhar),
// e o que a revisão de cada família ensina ao motor. A página filtra o que já foi revisado.
const DICAS = [
  ['cabecalho_nao_reconhecido', 'Quase sempre NÃO é o texto da norma (folha de protocolo, anexo, arquivo trocado) ou digitalização ilegível: confira o início do arquivo; se for o caso, marque defeito de fonte.'],
  ['data_diverge_do_catalogo', 'A data escrita no arquivo difere da do catálogo (as duas aparecem lado a lado). Decida caso a caso qual está certa: o motor nunca escolhe.'],
  ['promulgacao_parcial', 'Fragmento de promulgação parcial (só os dispositivos de veto derrubado): confira se o objeto do "promulgo" é "dispositivo da Lei nº N".'],
  ['bloco_de_alteracao_sem_dono', 'Um bloco de redação alterada não se ligou a nenhum dispositivo da alteradora. Veja se a introdução ("Fica alterado… conforme segue:") está inteira e se as aspas abrem e fecham onde deveriam.'],
  ['bloco_sem_fechamento_de_aspas', 'O motor INFERIU o fim do bloco de alteração (antes do próximo artigo), pois faltam as aspas de fechamento: o trecho aparece em azul no texto de origem. Confira se o bloco termina onde deveria e se a lei-alvo não ficou misturada com dispositivos da própria alteradora. Aceite ou marque defeito de fonte.'],
  ['aspa_de_abertura_ausente', 'O bloco de alteração abre direto pelo cabeçalho do artigo-alvo com reticências ("Art. 4º ......"), sem aspa de abertura: o motor delimitou até o "(NR)" ou a aspa final (trecho em azul). Confira os limites; aceite ou marque defeito de fonte.'],
  ['alteracao_sem_aspas_nao_delimitada', 'Há uma introdução de alteração ("Fica alterado o art. X da Lei Y, conforme segue:") sem nenhum bloco lido: o texto da lei-alvo pode ter sido lido como dispositivo da própria alteradora (ex.: alteração de anexo em tabela). Veja o texto logo após a introdução e decida: defeito de fonte ou encaminhar ao motor.'],
  ['sem_fecho', 'Olhe as últimas linhas: o fecho está colado ao texto, com data quebrada, ou é uma FORMA NOVA de fecho (conhecidas: 4)? Forma nova com texto real vira encaminhamento ao motor.'],
  ['texto_fora_da_arvore', 'Sobrou texto do arquivo fora da árvore (amarelo à esquerda). Veja se é defeito do arquivo (aspas fechando cedo, artigo fora das aspas) ou forma legítima que o leitor não conhece.'],
  ['trecho_nao_localizado_na_origem', 'Um trecho da árvore não aparece no arquivo na ordem esperada: costuma ser palavra colada/partida pela extração ou "(NR)" mal posto. Decida entre defeito de fonte e encaminhar ao motor.'],
  ['rotulo_nao_confere_com_a_origem', 'O rótulo dado por posição não é o escrito no arquivo: a lei escreveu fora da ordem, ou um bloco engoliu/perdeu um artigo. Aceite, marque defeito de fonte, corrija o rótulo ou encaminhe ao motor.'],
];
const dicaDe = (motivos) => (DICAS.find(([m]) => motivos.includes(m)) || [null, 'Motivo ainda sem orientação própria: descreva o que viu em "encaminhar ao motor".'])[1];
const familias = new Map();
for (const n of fila) { const k = [...n.motivos].sort().join('+'); if (!familias.has(k)) familias.set(k, []); familias.get(k).push(n); }
const guia = [...familias.values()].map((v) => ({
  motivos: [...v[0].motivos].sort(), total: v.length, dica: dicaDe(v[0].motivos),
  ids: v.sort((a, b) => a.pontos - b.pontos || a.idSapl - b.idSapl).slice(0, 12).map((n) => n.idSapl),
})).sort((a, b) => b.total - a.total);
await writeFile(path.join(SAIDA, 'guia.json'), JSON.stringify({ familias: guia }) + '\n');
await writeFile(path.join(SAIDA, 'fila.json'), JSON.stringify({ geradoEm: agora(), versaoEstruturador: fila[0]?.versaoEstruturador ?? null, normas: fila }) + '\n');

const decisoes = './dados/revisao/decisoes.jsonl';
await writeFile(path.join(SAIDA, 'decisoes.jsonl'), existsSync(decisoes) ? await readFile(decisoes, 'utf8') : '');
await copyFile('./ingestao/revisao.mjs', './docs/js/ingestao/revisao.mjs');

// F3: históricos das leis que tiveram alteração aplicada (versões > 1), para a página de comparação
await rm(path.join(SAIDA, 'historico'), { recursive: true, force: true });
await mkdir(path.join(SAIDA, 'historico'), { recursive: true });
const lista = [];
if (existsSync('./dados/historico/sapl')) {
  for (const f of (await readdir('./dados/historico/sapl')).filter((f) => /^\d+\.json$/.test(f))) {
    const h = JSON.parse(await readFile(`./dados/historico/sapl/${f}`, 'utf8'));
    if (h.versoes.length < 2) continue;
    await copyFile(`./dados/historico/sapl/${f}`, path.join(SAIDA, 'historico', f));
    lista.push({ idSapl: h.idSapl, rotulo: h.rotulo, versoes: h.versoes.length, dispositivos: h.dispositivos.length });
  }
}
lista.sort((a, b) => b.versoes - a.versoes || a.rotulo.localeCompare(b.rotulo, 'pt-BR'));
await writeFile(path.join(SAIDA, 'historico-lista.json'), JSON.stringify(lista) + '\n');
// módulos que a página de comparação importa no navegador (todos puros)
for (const m of ['revisao-compilacao.mjs', 'historico.mjs', 'estrutura.mjs']) await copyFile(`./ingestao/${m}`, `./docs/js/ingestao/${m}`);
console.log(`${agora()} comparação: ${lista.length} lei(s) com histórico publicadas`);
console.log(`${agora()} revisão: ${fila.length} norma(s) recente(s) em revisão → ${SAIDA}`);
