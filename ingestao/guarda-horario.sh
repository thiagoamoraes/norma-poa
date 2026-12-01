#!/usr/bin/env bash
# ingestao/guarda-horario.sh — decide se uma execução do workflow deve coletar.
#
# Preferência do mantenedor (17/11/2026): coletar só de madrugada em Brasília
# (UTC-3, sem horário de verão). O agendamento do GitHub chega a atrasar horas;
# uma execução AGENDADA que acorda tarde não pode coletar no expediente.
#
# Entradas (variáveis): EVENTO (schedule | workflow_dispatch) · EXECUCOES_HOJE
# (quantas outras execuções deste workflow já começaram hoje, em UTC) · RECENTES_90MIN (disparos nos últimos 90 min) ·
# AGORA_EPOCH (só para teste).
# Saída, uma linha: "pular <motivo>" ou "seguir <HH:MM UTC em que parar>".
#
# Regras (só para EVENTO=schedule; o disparo manual ou externo é livre):
#   - 01:00–03:00 UTC (22:00–00:00 em Brasília): é a agenda nativa da 1ª execução (reserva dos gatilhos da sessão):
#     coleta completa, parando 06:30 UTC; pula se já houve disparo nos últimos 90 min (RECENTES_90MIN > 0);
#   - 06:30–07:00 UTC (03:30–04:00 em Brasília): é a agenda nativa da 2ª execução: só textos, parando 09:20 UTC;
#     pula se já houve disparo nos últimos 90 min;
#   - fora de 03:00–10:00 UTC (00:00–07:00 em Brasília) e fora das duas janelas acima: pular;
#   - já houve outra execução hoje (o disparo externo chegou antes): pular;
#   - senão, seguir e parar às 09:20 UTC (06:20 em Brasília).
# Saída "seguir <parar> [etapas]": o 3º campo só existe na 2ª execução (etapas = textos).
agora="${AGORA_EPOCH:-$(date +%s)}"
hora=$((10#$(date -u -d "@$agora" +%H)))
minuto=$((10#$(date -u -d "@$agora" +%M)))
if [ "${EVENTO:-}" != "schedule" ]; then echo "seguir"; exit 0; fi
if [ "$hora" -ge 1 ] && [ "$hora" -lt 3 ]; then
  if [ "${RECENTES_90MIN:-0}" -gt 0 ]; then echo "pular já houve disparo nos últimos 90 minutos"; exit 0; fi
  echo "seguir 06:30"; exit 0
fi
if [ "$hora" -eq 6 ] && [ "$minuto" -ge 30 ]; then
  if [ "${RECENTES_90MIN:-0}" -gt 0 ]; then echo "pular já houve disparo nos últimos 90 minutos"; exit 0; fi
  echo "seguir 09:20 textos"; exit 0
fi
if [ "$hora" -lt 3 ] || [ "$hora" -ge 10 ]; then echo "pular fora da madrugada de Brasília (agora $(date -u -d "@$agora" +%H:%M) UTC)"; exit 0; fi
if [ "${EXECUCOES_HOJE:-0}" -gt 0 ]; then echo "pular já houve outra execução hoje"; exit 0; fi
echo "seguir 09:20"
