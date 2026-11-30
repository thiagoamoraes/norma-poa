// teste_rotulos_mal_lidos.mjs — rodada 62 (decisão 65): rótulo mal lido corrigido no PREPARO do texto lido, só quando o número
// corrigido é exatamente o SUCESSOR do anterior. Textos REAIS do SAPL da PGM (fixtures/textos/rotulo65_*). Sem rede.
import fs from 'node:fs';
import { estruturarNorma } from './ingestao/estrutura.mjs';
import { prepararTextoExtraido, corrigirRotulosMalLidos } from './ingestao/extracao-texto.mjs';
let passou = 0, falhou = 0;
const ok = (d, c) => { if (c) { passou++; console.log('✓ ' + d); } else { falhou++; console.log('✗ ' + d); } };
const regs = JSON.parse(fs.readFileSync('./fixtures/textos/rotulo65_registros.json', 'utf8'));
const bruto = (id) => fs.readFileSync(`./fixtures/textos/rotulo65_${id}.txt`, 'utf8');
const lido = (id) => prepararTextoExtraido(bruto(id));
const roda = (id) => estruturarNorma(lido(id), regs.find((r) => r.idSapl === id)).verificacao;

console.log('Texto lido (o arquivo guardado não muda)');
ok('id 48213 (real): "Art, 4º" vira "Art. 4º"', /^\s*Art, 4º/m.test(bruto(48213)) && /^\s*Art\. 4º A coleta/m.test(lido(48213)));
ok('id 37422 (real): "Art. 2 6." vira "Art. 26."', /^\s*Art\. 2 6\./m.test(bruto(37422)) && /^\s*Art\. 26\. A GIM/m.test(lido(37422)));
ok('id 37517 (real): "X V –" vira "XV –"', /^\s*X V – /m.test(bruto(37517)) && /^\s*XV – “restauração”/m.test(lido(37517)));
ok('id 42524 (real): "l -", "Vll -" e "VI --" viram "I –", "VII –" e "VI –"', /^\s*l - a a/m.test(bruto(42524)) && /^\s*I – a a/m.test(lido(42524)) && /^\s*VII – a permanência/m.test(lido(42524)) && /^\s*VI – a mul/m.test(lido(42524)));
ok('id 47934 (real): "§ 1°, da Constituição…" deixa de ser linha própria e emenda a linha anterior', /^\s*§ 1°, da Constituição/m.test(bruto(47934)) && !/^\s*§ 1°, da Constituição/m.test(lido(47934)) && /art\. 199, § 1°, da Constituição Federal de 1988;/.test(lido(47934)));

console.log('Veredito do estruturador');
for (const id of [48213, 47934, 37517, 37491, 42524]) { const v = roda(id); ok(`id ${id} (real): deixa de reprovar por rótulo (aceita)`, v.situacao === 'aceita' && !v.motivos.includes('rotulo_nao_confere_com_a_origem')); }
ok('id 37422 (real): sai rotulo_nao_confere_com_a_origem (segue tabela_no_corpo, outro motivo)', !roda(37422).motivos.includes('rotulo_nao_confere_com_a_origem'));

console.log('Trava do sucessor (sintético)');
ok('(sintético) "Art, 6º" depois de "Art. 4º" NÃO é corrigido (6 não é sucessor de 4: artigo faltando)', /Art, 6º/.test(corrigirRotulosMalLidos('Art. 4º Um.\nArt, 6º Dois.')));
ok('(sintético) "Art, 5º" depois de "Art. 4º" é corrigido', /^Art\. 5º Dois/m.test(corrigirRotulosMalLidos('Art. 4º Um.\nArt, 5º Dois.')));
ok('(sintético) "Vll –" depois de "V –" NÃO é corrigido (VII não é sucessor de V)', /Vll/.test(corrigirRotulosMalLidos('Art. 1º Texto:\nV – cinco;\nVll – sete.')));
ok('(sintético) "l -" logo após "Art." é inciso I', /^I – a/m.test(corrigirRotulosMalLidos('Art. 1º Texto:\nl - a;')));
ok('(sintético) citação "§ 1º, da Constituição" depois de frase terminada em ponto continua como está', /^§ 1º, da Constituição/m.test(corrigirRotulosMalLidos('Art. 1º Texto.\n§ 1º, da Constituição seguirá.')));
console.log(`\n${passou} ok, ${falhou} falha(s)`);
process.exit(falhou ? 1 : 0);
