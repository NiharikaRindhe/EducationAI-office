#!/bin/sh
# Nginx cannot start without a certificate. If none has been installed, make a
# self-signed one so the server comes up. Browsers will warn about it: replace
# both files with real ones before anyone uses the site.
set -eu
cd /certs
if [ -s fullchain.pem ] && [ -s privkey.pem ]; then
  echo "[certs] using the installed certificate"
  exit 0
fi
openssl req -x509 -newkey rsa:2048 -nodes -days 365 -subj "/CN=eduai-self-signed" \
  -keyout privkey.pem -out fullchain.pem 2>/dev/null
chmod 600 privkey.pem
echo "[certs] WARNING: created a temporary self-signed certificate"
