# B1 da auditoria: traz todo font-size em px para 8 tamanhos. Uso único, idempotente: python3 ds/escala.py
import re
E=[11,12,14,16,18,22,28,46]
def m(x):
    x=float(x)
    for lim,v in ((11.6,11),(12.6,12),(14.6,14),(16.4,16),(19.6,18),(24.5,22),(36,28)):
        if x<=lim:return v
    return 46
def f(s):
    s=re.sub(r'(font-size:\s*)([\d.]+)px',lambda a:a.group(1)+str(m(a.group(2)))+'px' if float(a.group(2))>=1 else a.group(0),s)
    return re.sub(r'(font:(?:\d+ )?)([\d.]+)px',lambda a:a.group(1)+str(m(a.group(2)))+'px',s)
for p in ['ds.css','mv.css','f8.css','f9.css','f10.css','v9.css','pn.css','ds.js','mv.js','f8.js','f9.js','f10.js','f11.js','pn.js','pn2.js','aud.js']:
    s=open('ds/'+p,encoding='utf-8').read();open('ds/'+p,'w',encoding='utf-8').write(f(s))
s=open('index.html',encoding='utf-8').read();P=re.split(r'(<(?:script|style) id="[a-z0-9]+-(?:js|css)">.*?</(?:script|style)>)',s,flags=re.S)
open('index.html','w',encoding='utf-8').write(''.join(x if i%2 else f(x) for i,x in enumerate(P)))
