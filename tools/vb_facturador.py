#!/usr/bin/env python3
"""Agrega (o reemplaza) la facturador del Sistema VB al final de index.html. Uso: python3 tools/vb_facturador.py index.html"""
import sys,os,re
p=sys.argv[1];s=open(p,encoding='utf8').read()
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vb_facturador.js'),encoding='utf8').read()
s=re.sub(r'<script id="vb-fact">.*?</script>\n?','',s,flags=re.S)
i=s.rindex('</body>');s=s[:i]+'<script id="vb-fact">\n'+js+'</script>\n'+s[i:]
open(p,'w',encoding='utf8').write(s);print('facturador ok',p)
