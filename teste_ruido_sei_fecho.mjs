// teste_ruido_sei_fecho.mjs — rodada 62 (decisão 62): R-D4 ruído de impressão do SEI fora do texto lido; R-D6 carimbo de assinatura em
// qualquer ponto da linha; R-D7 "Anexo N" em caixa mista no fecho, com trava. Textos REAIS do SAPL da PGM (fixtures/textos/ruido62_*).
// Sem rede. Cada caso falha no código anterior (medido: v32).
import fs from 'node:fs';
import { estruturarNorma, dividirFechoEAnexos } from './ingestao/estrutura.mjs';
import { prepararTextoExtraido } from './ingestao/extracao-texto.mjs';
let passou = 0, falhou = 0;
const ok = (d, c) => { if (c) { passou++; console.log('✓ ' + d); } else { falhou++; console.log('✗ ' + d); } };
const regs = JSON.parse(fs.readFileSync('./fixtures/textos/ruido62_registros.json', 'utf8'));
const bruto = (id) => fs.readFileSync(`./fixtures/textos/ruido62_${id}.txt`, 'utf8');
const roda = (id) => estruturarNorma(prepararTextoExtraido(bruto(id)), regs.find((r) => r.idSapl === id)).verificacao;
const RUIDO = /sei\.camarapoa\.rs\.gov\.br\/sei\/controlador|SEI\/CMPA - \d+|\(CMPA\)\s+\d{6,8}\s+SEI\s+[\d./-]+\s*\/\s*pg\./;

console.log('R-D4 — ruído de impressão do SEI');
for (const id of [42887, 51452, 42757, 49760]) {
  ok(`id ${id} (real): o arquivo guardado tem o ruído; o texto LIDO não`, RUIDO.test(bruto(id)) && !RUIDO.test(prepararTextoExtraido(bruto(id))));
}
for (const id of [42887, 51452]) {
  const v = roda(id);
  ok(`id ${id} (real): sem trecho_nao_localizado_na_origem nem texto_fora_da_arvore`, !v.motivos.includes('trecho_nao_localizado_na_origem') && !v.motivos.includes('texto_fora_da_arvore'));
}
for (const id of [42757, 49760]) ok(`id ${id} (real): continua aceita`, roda(id).situacao === 'aceita');
ok('(sintético) linha com outro texto junto da URL do SEI não é apagada', /acesse https:\/\/sei\.camarapoa\.rs\.gov\.br\/sei\/controlador\.php\?acao=documento_imprimir_web 1\/2/.test(prepararTextoExtraido('Art. 1º Texto: acesse https://sei.camarapoa.rs.gov.br/sei/controlador.php?acao=documento_imprimir_web 1/2')));

console.log('R-D6 — carimbo de assinatura em qualquer ponto da linha');
for (const id of [50124, 50213]) { const v = roda(id); ok(`id ${id} (real): sem fecho_com_texto_demais; aceita`, !v.motivos.includes('fecho_com_texto_demais') && v.situacao === 'aceita'); }
for (const id of [50178, 50186]) ok(`id ${id} (real): sem fecho_com_texto_demais (segue parcial, decisão 61)`, !roda(id).motivos.includes('fecho_com_texto_demais'));

console.log('R-D7 — "Anexo N" em caixa mista');
for (const id of [36255, 40148]) { const v = roda(id); ok(`id ${id} (real): aceita com anexo_preservado_nao_interpretado`, v.situacao === 'aceita' && (v.avisos || []).includes('anexo_preservado_nao_interpretado')); }
const art = 'Art. 1º Fica aprovado o Anexo 2 desta Lei.';
ok('(sintético) trava: articulado cita "Anexo 2" e o fecho é curto → anexo reconhecido', dividirFechoEAnexos('PREFEITURA MUNICIPAL DE PORTO ALEGRE, 1 DE JULHO DE 2020.\nAnexo 2\nlinha do anexo', art).anexos.length === 1);
ok('(sintético) trava: articulado NÃO cita "Anexo 2" → nada vira anexo', dividirFechoEAnexos('PREFEITURA MUNICIPAL DE PORTO ALEGRE, 1 DE JULHO DE 2020.\nAnexo 2\nlinha', 'Art. 1º Texto sem anexo.').anexos.length === 0);
ok('(sintético) trava: fecho com mais de 600 caracteres antes do cabeçalho → nada vira anexo', dividirFechoEAnexos('x'.repeat(700) + '\nAnexo 2\nlinha', art).anexos.length === 0);
console.log(`\n${passou} ok, ${falhou} falha(s)`);
process.exit(falhou ? 1 : 0);
