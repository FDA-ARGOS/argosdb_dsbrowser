#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

prj="dsviewer"
srv="prd"
#srv="beta"
#srv="tst"

sudo systemctl stop docker-$prj-app-$srv.service
sudo python3 create_app_container.py -s $srv
sudo systemctl start docker-$prj-app-$srv.service


