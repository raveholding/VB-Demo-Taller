#!/usr/bin/env python3
"""V27.45 · inyecta la capa de estética Vincular Business (tools/vb_nuevo.js) al final del index.html. Uso: python3 vb_nuevo.py index.html"""
import sys,os
p=sys.argv[1];s=open(p,encoding='utf8').read()
js=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'vb_nuevo.js'),encoding='utf8').read()
a='<script id="vb-nuevo">';
if a in s:
    i=s.find(a);j=s.find('</script>',i)+9;s=s[:i]+s[j:]
i=s.rfind('</body>');assert i>0
s=s[:i]+a+js+'</script>\n'+s[i:]
open(p,'w',encoding='utf8').write(s);print('vb_nuevo ok',len(s))
