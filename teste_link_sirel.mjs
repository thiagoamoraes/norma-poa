// teste_link_sirel.mjs — rodada 63 (decisões 69 e 70): registro cujo arquivo é só ANEXO (ppt/jpg/doc/odt/sem extensão) e traz no campo
// `observacao` o link do HTML do SIREL tem esse HTML como texto da lei; o anexo gráfico não é baixado nem ligado nas páginas.
// Registros REAIS do catálogo do SAPL da PGM (fixtures/sapl/link_sirel_registros.json). Sem rede.
import fs from 'node:fs';
import { urlDoTextoDaLei, idsResolvidos, filaDeDownload } from './ingestao/sapl-comum.mjs';
let passou = 0, falhou = 0;
const ok = (d, c) => { if (c) { passou++; console.log('✓ ' + d); } else { falhou++; console.log('✗ ' + d); } };
const regs = JSON.parse(fs.readFileSync('./fixtures/sapl/link_sirel_registros.json', 'utf8'));
const r = (id) => regs.find((x) => x.idSapl === id);

console.log('Qual arquivo é o texto da lei');
for (const [id, desc] of [[37618, 'ppt de croqui, Lei 11.133/2011'], [35948, 'ppt de anexo, LC 609/2009'], [17478, '.doc, LC 7/1973'], [27605, 'sem extensão, LC 324/1994'], [28046, 'jpg, LC 345/1994']]) {
  const d = urlDoTextoDaLei(r(id));
  ok(`id ${id} (real, ${desc}): o texto da lei é o HTML do SIREL citado na observação`, d.origem === 'link_sirel' && /\/sirel\/Norma_\d+_\d{8}_1\.html$/.test(d.url));
}
ok('id 36753 (real): arquivo já é HTML, fica como está', urlDoTextoDaLei(r(36753)).origem === 'arquivo');
for (const id of [43887, 49229]) ok(`id ${id} (real, decisão 70): lei em .doc/.odt sem link do SIREL fica como está (só aviso)`, urlDoTextoDaLei(r(id)).origem === 'arquivo' && !/sirel\/Norma_/.test(r(id).observacao || ''));
ok('(sintético) registro sem arquivo', urlDoTextoDaLei({ idSapl: 1 }).origem === 'sem_arquivo');
ok('(sintético) PDF com link do SIREL na observação continua sendo o PDF', urlDoTextoDaLei({ texto: { url: 'https://x.br/a/lei.pdf' }, observacao: '<a href="https://x.br/sirel/Norma_1_20200101_1.html">x</a>' }).origem === 'arquivo');

console.log('Fila de download');
const cat = [r(37618), r(36753), r(43887)];
const idx = (id, url, situacao = 'baixado') => ({ idSapl: id, url, situacao });
const baixouAnexo = [idx(37618, r(37618).texto.url), idx(36753, r(36753).texto.url), idx(43887, r(43887).texto.url)];
const res1 = idsResolvidos(baixouAnexo, cat);
ok('o anexo baixado antes NÃO resolve a 37618 (a lei é refeita pelo HTML)', !res1.has(37618));
ok('arquivo normal (36753) e doc sem link (43887) seguem resolvidos', res1.has(36753) && res1.has(43887));
ok('na fila entra só a 37618', filaDeDownload(cat, res1).map((x) => x.idSapl).join() === '37618');
const res2 = idsResolvidos([...baixouAnexo, idx(37618, urlDoTextoDaLei(r(37618)).url)], cat);
ok('depois de baixar o HTML a 37618 está resolvida e a fila esvazia', res2.has(37618) && filaDeDownload(cat, res2).length === 0);
console.log(`\n${passou} ok, ${falhou} falha(s)`);
process.exit(falhou ? 1 : 0);
