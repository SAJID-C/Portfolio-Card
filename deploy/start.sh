#!/bin/bash
# Start (or restart) the portfolio Next.js app on 127.0.0.1:3001 (only the Apache proxy can reach it).
# Called by the cron watchdog and by manual deploys.
APP_DIR="/home/mdsajidc/portfolio"
NODE="/opt/alt/alt-nodejs20/root/usr/bin/node"
PORT=3001

cd "$APP_DIR" || exit 1

# Stop the previous process recorded in the pidfile.
if [ -f app.pid ]; then
  old_pid=$(cat app.pid 2>/dev/null)
  if [ -n "$old_pid" ]; then
    kill "$old_pid" 2>/dev/null
    sleep 1
    kill -9 "$old_pid" 2>/dev/null
  fi
fi

# Stop any other stray copy of this app.
pkill -f '[n]ode app.js' 2>/dev/null
sleep 1

# Never let two copies race for the port.
if [ -f app.pid ]; then
  rm -f app.pid
fi

HOSTNAME=127.0.0.1 PORT=$PORT nohup "$NODE" app.js >> "$APP_DIR/app.log" 2>&1 &
new_pid=$!
echo "$new_pid" > "$APP_DIR/app.pid"
echo "PID=$new_pid"
