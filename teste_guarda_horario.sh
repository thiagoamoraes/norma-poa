#!/usr/bin/env bash
# teste_guarda_horario.sh — a guarda de horário (ingestao/guarda-horario.sh).
falhou=0
conf() { # descrição, esperado, EVENTO, EXECUCOES_HOJE, data/hora UTC
  local r; r=$(EVENTO="$3" EXECUCOES_HOJE="$4" RECENTES_90MIN="${6:-0}" AGORA_EPOCH=$(date -u -d "$5" +%s) bash ingestao/guarda-horario.sh | cut -d' ' -f1-${7:-2})
  if [ "$r" = "$2" ]; then echo "✓ $1"; else echo "✗ $1 (esperado '$2', veio '$r')"; falhou=1; fi
}
conf "agendada no horário normal (04:17 UTC): segue, parando 09:20"   "seguir 09:20" schedule 0 "2026-11-18 04:17:00"
conf "agendada com atraso de 5 h (09:20 UTC): ainda é madrugada, segue" "seguir 09:20" schedule 0 "2026-11-18 09:20:00"
conf "agendada às 10:00 UTC (07:00 em Brasília): pula"               "pular fora"   schedule 0 "2026-11-18 10:00:00"
conf "agendada às 13:23 UTC (o caso real de 17/11): pula"            "pular fora"   schedule 0 "2026-11-17 13:23:00"
conf "agendada às 02:59 UTC (23:59 em Brasília): é a 1ª execução atrasada, ainda na janela, segue" "seguir 06:30" schedule 0 "2026-11-18 02:59:00"
conf "agendada às 02:59 UTC mas com disparo recente da sessão: pula"      "pular já"     schedule 0 "2026-11-18 02:59:00" 1
conf "agendada, mas o disparo externo já rodou hoje: pula"           "pular já"     schedule 1 "2026-11-18 04:17:00"
conf "disparo manual/externo às 13:23 UTC: livre"                    "seguir"       workflow_dispatch 0 "2026-11-17 13:23:00"
conf "disparo manual com outra execução hoje: livre"                 "seguir"       workflow_dispatch 2 "2026-11-17 13:23:00"
conf "agenda nativa da 1ª execução (01:05 UTC = 22:05), sem disparo recente: segue até 06:30" "seguir 06:30" schedule 0 "2026-11-18 01:05:00"
conf "agenda nativa da 1ª execução, com disparo da sessão há 2 min: pula"   "pular já"     schedule 0 "2026-11-18 01:05:00" 1
conf "agenda nativa da 1ª execução às 00:59 UTC (antes da janela): pula"    "pular fora"   schedule 0 "2026-11-18 00:59:00"
conf "agenda nativa da 2ª execução (06:40 UTC = 03:40): só textos até 09:20" "seguir 09:20 textos" schedule 0 "2026-11-18 06:40:00" 0 3
conf "agenda nativa da 2ª execução, com disparo da sessão há 4 min: pula"   "pular já"     schedule 0 "2026-11-18 06:40:00" 1
conf "agenda de reserva 04:17 UTC continua como antes (segue 09:20, sem etapas)" "seguir 09:20" schedule 0 "2026-11-18 04:17:00"
echo "======================================================================"
[ "$falhou" = 0 ] && echo "RESULTADO: guarda de horário ok" || echo "RESULTADO: guarda de horário com falha"
exit $falhou
