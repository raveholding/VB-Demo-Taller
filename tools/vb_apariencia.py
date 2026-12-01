#!/usr/bin/env python3
"""Agrega (o reemplaza) la Apariencia nueva al final de index.html. Uso: python3 tools/vb_apariencia.py index.html"""
import sys,os,re
p=sys.argv[1];s=open(p,encoding='utf8').read()
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vb_apariencia.js'),encoding='utf8').read()
s=re.sub(r'<script id="vb-apar">.*?</script>\n?','',s,flags=re.S)
i=s.rindex('</body>');s=s[:i]+'<script id="vb-apar">\n'+js+'</script>\n'+s[i:]
open(p,'w',encoding='utf8').write(s);print('apariencia ok',p)
