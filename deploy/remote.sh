#!/bin/bash
# usage: remote.sh HOME_DIR TARBALL STAMP HEALTH_URL MARKER
H="$1"; TAR="$2"; TS="$3"; URL="$4"; MARKER="$5"
A="$H/portfolio"; N="$H/portfolio_new_$TS"; B="$H/portfolio_backup_$TS"
fail() { echo "DEPLOY_FAILED: $1"; exit 1; }
healthy() {
  for i in $(seq 1 30); do
    curl -s -m 5 "$URL" | grep -qF -- "$1" && return 0
    sleep 1
  done
  return 1
}
[ -f "$A/start.sh" ] && [ -f "$A/app.js" ] || fail "current app not found, nothing changed"
mkdir "$N" && tar -xzf "$TAR" -C "$N" || { rm -rf "$N"; fail "could not extract, nothing changed"; }
for f in server.js .next/BUILD_ID node_modules/next/package.json node_modules/nodemailer/package.json public/llms.txt; do
  [ -f "$N/$f" ] || { rm -rf "$N"; fail "bundle is missing $f, nothing changed"; }
done
for f in app.js start.sh watchdog.sh .env app.log watchdog.log app.pid; do
  if [ -f "$A/$f" ]; then cp -p "$A/$f" "$N/$f" || { rm -rf "$N"; fail "could not copy $f, nothing changed"; }; fi
done
# Listen on 127.0.0.1 only, so port 3001 cannot be reached from the internet (Apache proxies to 127.0.0.1).
printf "process.env.HOSTNAME = '127.0.0.1';\nrequire('./server.js');\n" > "$N/app.js" || { rm -rf "$N"; fail "could not write app.js, nothing changed"; }
# Keep script and style files from earlier versions, so old cached pages (browsers, Google) do not break.
for d in "$A" "$H"/portfolio_backup_*; do
  if [ -d "$d/.next/static" ]; then cp -rnp "$d/.next/static/." "$N/.next/static/" || true; fi
done
find "$N/.next/static" -type f -mtime +60 -delete || true
mv "$A" "$B" || { rm -rf "$N"; fail "could not make the backup, nothing changed"; }
mv "$N" "$A" || { mv "$B" "$A"; fail "could not swap, old version put back"; }
bash "$A/start.sh"
if healthy "$MARKER"; then
  # Keep only the 5 newest backups and remove failed attempts, so the disk does not fill up.
  ls -d "$H"/portfolio_backup_[0-9]* | sort -r | tail -n +6 | while read -r old; do rm -rf -- "$old"; done
  rm -rf -- "$H"/portfolio_failed_[0-9]*
  echo "BACKUP=$B"; echo "DEPLOY_OK"; exit 0
fi
echo "New version did not answer, rolling back"
[ -f "$A/app.pid" ] && cp -p "$A/app.pid" "$B/app.pid"
mv "$A" "$H/portfolio_failed_$TS" && mv "$B" "$A" || fail "ROLLBACK FAILED, old version is in $B"
bash "$A/start.sh"
healthy "Sajid" && fail "old version restored and running"
fail "old version restored but not answering yet"
