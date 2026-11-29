#!/usr/bin/env bash
# Compila la monografia i comprova que el registre final és net.
# Ús: des de monografia/, executeu  ./comprova.sh
set -euo pipefail
cd "$(dirname "$0")"
latexmk main.tex >/dev/null
log=main.log
fail=0
for patro in "undefined on input" "multiply defined" "Overfull" "There were undefined references" "Missing character" "Font shape .* undefined"; do
  n=$(grep -c "$patro" "$log" || true)
  if [ "$n" -gt 0 ]; then echo "AVÍS: $n × «$patro»"; fail=1; fi
done
# Altres avisos de LaTeX, llevat del nom del paquet comú (inofensiu).
n=$(grep "LaTeX Warning" "$log" | grep -vc "You have requested package" || true)
if [ "$n" -gt 0 ]; then echo "AVÍS: $n × altres «LaTeX Warning»"; fail=1; fi
echo "Underfull: $(grep -c 'Underfull' "$log" || true) (informatiu)"
echo "Pàgines: $(pdfinfo main.pdf | awk '/Pages/{print $2}')"
if [ "$fail" -eq 0 ]; then echo "Correcte: cap referència indefinida ni duplicada, cap caixa desbordada, cap caràcter absent ni cap altre avís de LaTeX."; fi
exit $fail
