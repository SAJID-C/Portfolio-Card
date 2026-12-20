#!/bin/bash
# Cron watchdog: restart the portfolio app if its process is dead or not answering.
APP_DIR="/home/mdsajidc/portfolio"
PIDFILE="$APP_DIR/app.pid"
LOG="$APP_DIR/watchdog.log"
NODE="/opt/alt/alt-nodejs20/root/usr/bin/node"
PORT=3001

need_restart=0

pid=""
if [ -f "$PIDFILE" ]; then
  pid=$(cat "$PIDFILE" 2>/dev/null)
fi

if [ -z "$pid" ] || ! kill -0 "$pid" 2>/dev/null; then
  need_restart=1
else
  # Process exists; also make sure it answers HTTP.
  PORT="$PORT" "$NODE" -e '
    const http = require("http");
    const req = http.get({ host: "127.0.0.1", port: Number(process.env.PORT), path: "/", timeout: 5000 }, (res) => {
      res.resume();
      process.exit(res.statusCode < 500 ? 0 : 1);
    });
    req.on("error", () => process.exit(1));
    req.on("timeout", () => { req.destroy(); process.exit(1); });
  ' >/dev/null 2>&1 || need_restart=1
fi

if [ "$need_restart" = "1" ]; then
  echo "[$(date -u +%Y-%m-%dT%H:%M:%SZ)] app down (pid=${pid:-none}) - restarting" >> "$LOG"
  /bin/bash "$APP_DIR/start.sh" >> "$LOG" 2>&1
else
  exit 0
fi
