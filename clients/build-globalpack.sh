#!/bin/bash
# Copies the Global Pack demo (web/public/demo/global-pack) to
# clients/globalpack.in with the settings the live domain needs.
# Hostinger deploys that folder from main. Run from anywhere, then open a PR:
#   bash clients/build-globalpack.sh
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
src=$root/web/public/demo/global-pack
dom=globalpack.in
out=$root/clients/$dom
url=https://$dom/

rm -rf "$out"
cp -r "$src" "$out"
cd "$out"

sed -i "s#https://printsahaj.com/demo/global-pack/#$url#g" index.html app.js
sed -i 's#content="noindex, nofollow"#content="index, follow"#; /name="claude:search"/d' index.html
sed -i "s#property=\"og:image\" content=\"assets#property=\"og:image\" content=\"${url}assets#" index.html

printf 'User-agent: *\nAllow: /\n\nSitemap: %ssitemap.xml\n' "$url" > robots.txt
printf '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>%s</loc></url></urlset>\n' "$url" > sitemap.xml

# www goes to the bare domain, only over HTTPS so the first SSL check can pass.
cat > .htaccess <<H
DirectoryIndex index.html
Options -Indexes
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{HTTPS} on
  RewriteCond %{HTTP_HOST} ^www\\.${dom//./\\.}\$ [NC]
  RewriteCond %{REQUEST_URI} !^/\\.well-known/
  RewriteRule ^ https://$dom%{REQUEST_URI} [R=301,L]
</IfModule>
H

# Demo-only settings must never reach the live site.
if grep -nE 'noindex|/demo/|claude:' index.html app.js; then
  echo "Demo settings are still in the live build (lines above)." >&2
  exit 1
fi
grep -q "rel=\"canonical\" href=\"$url\"" index.html || { echo "Canonical is not $url" >&2; exit 1; }
echo "Built $out"
