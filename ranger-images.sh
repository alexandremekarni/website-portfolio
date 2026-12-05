#!/bin/bash
# ============================================================
# Range les images du site dans l'arborescence du nouveau portfolio.
#
# NE SUPPRIME RIEN : les fichiers sont COPIÉS, les originaux restent.
#
# Usage (depuis le dossier du site, celui qui contient images/) :
#     ./ranger-images.sh            -> simulation, rien n'est modifié
#     ./ranger-images.sh --apply    -> copie réellement
# ============================================================

set -u
cd "$(dirname "$0")" || exit 1

if [ ! -d images ]; then
  echo "ERREUR : pas de dossier images/ ici."
  echo "Place ce script à la racine du site (à côté de index.html)."
  exit 1
fi

APPLY=0
[ "${1:-}" = "--apply" ] && APPLY=1

# Cherche <base><n>.<ext> quel que soit le suffixe de l'extension
find_src() {
  base="$1"; n="$2"
  for ext in jpg jpeg JPG JPEG png PNG; do
    if [ -f "images/$base$n.$ext" ]; then echo "images/$base$n.$ext"; return 0; fi
  done
  return 1
}

# Copie <base><debut..fin> vers <dossier>/01.jpg, 02.jpg ...
envoyer() {
  base="$1"; debut="$2"; fin="$3"; dossier="$4"
  i="$debut"; num=1
  while [ "$i" -le "$fin" ]; do
    src="$(find_src "$base" "$i")"
    dst="images/$dossier/$(printf '%02d' "$num").jpg"
    if [ -n "$src" ]; then
      printf '%-32s ->  %s\n' "$src" "$dst"
      if [ "$APPLY" -eq 1 ]; then
        mkdir -p "images/$dossier"
        cp -p "$src" "$dst"
      fi
    else
      printf '%-32s ->  %s\n' "images/$base$i.*" "ABSENT"
    fi
    i=$((i + 1)); num=$((num + 1))
  done
}

echo "Mode : $([ "$APPLY" -eq 1 ] && echo 'COPIE' || echo 'SIMULATION')"
echo
echo "--- Accueil (hero) ---"
envoyer hero 1 4 hero
echo
echo "--- Portfolio / Snapshots ---"
envoyer current 1 4 portfolio/snapshots
echo
echo "--- Recherches / Memory-Lodz ---"
envoyer fine-arts 1 6 portfolio/recherches/memory-lodz
echo
if [ "$APPLY" -eq 1 ]; then
  echo "Copie terminée. Ouvre index.html pour vérifier."
else
  echo "Rien n'a été modifié. Relance avec --apply pour copier."
fi
