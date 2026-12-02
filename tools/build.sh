#!/bin/sh
# Arma la demo a partir del sistema de SebaChavez Car Service.
# Uso: sh tools/build.sh /ruta/a/Sebachavezcarervice/tools/base.html
set -e
D=$(dirname "$0")
python3 "$D/mk_demo.py" "$1" index.html
python3 "$D/demo_patch.py" index.html
python3 "$D/vb_movil.py" index.html
python3 "$D/vb_crud.py" index.html
python3 "$D/vb_agenda.py" index.html
python3 "$D/vb_nuevo.py" index.html
python3 "$D/vb_comercio.py" index.html
python3 "$D/pwa.py" . "Tu Taller Car Center · Sistema VB" "Car Center" "$D/logo_demo.svg"
python3 "$D/vb_guia.py" taller index.html
python3 "$D/vb_facturador.py" index.html
