#!/usr/bin/env bash
# Prépare les deux sites fermés : difiorini.com à la racine de la sortie, et la revue (adornment.art) chiffrée dans revue/.
# Usage : VERROU_MOT_DE_PASSE=… fermer.sh <dépôt> <sortie>
set -euo pipefail
ici=$(cd "$(dirname "$0")" && pwd); depot=$(cd "$1" && pwd); sortie=$2
t=$(mktemp -d); trap 'rm -rf "$t"' EXIT
mkdir "$t/dif" "$t/rev"
git -C "$depot" archive HEAD | tar -x -C "$t/dif"
version=$(git -C "$depot" rev-parse HEAD:the-art-of-adornment)-$(git -C "$depot" rev-parse HEAD:verrou | cut -c1-12)
# la revue, telle que preparer.sh la préparait pour adornment.art
mv "$t/dif/the-art-of-adornment" "$t/rev/site"
sed -i 's#<base href="/the-art-of-adornment/">#<base href="/">#' "$t/rev/site/index.html"
grep -q '<base href="/">' "$t/rev/site/index.html"
echo adornment.art > "$t/rev/site/CNAME"
cat > "$t/rev/site/404.html" <<'H'
<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>The Art of Adornment</title>
<script>var p=location.pathname.replace(/\/+$/,'').replace(/^\/the-art-of-adornment/,'');location.replace('/'+(/^\/[a-z0-9-]{1,80}$/.test(p)?'?p='+encodeURIComponent(p):'')+location.hash);</script>
</head><body></body></html>
H
# difiorini.com : l'ancienne adresse de la revue renvoie vers adornment.art
rm -rf "$t/dif/verrou" "$t/dif/.github"
mkdir "$t/dif/the-art-of-adornment"
cat > "$t/dif/the-art-of-adornment/index.html" <<'H'
<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>The Art of Adornment</title>
<script>location.replace('https://adornment.art/'+location.search+location.hash)</script></head><body></body></html>
H
node "$ici/chiffrer.mjs" "$t/dif" "$sortie"
node "$ici/chiffrer.mjs" "$t/rev/site" "$sortie/revue"
(cd "$sortie/revue" && find . -type f ! -name liste.txt | sed 's#^\./##' | sort > liste.txt && echo "$version" > version.txt)
