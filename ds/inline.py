# Copia ds/ds.css e ds/ds.js para dentro do index.html (o app continua um arquivo só)
import re
p='index.html';s=open(p,encoding='utf-8').read()
css=open('ds/ds.css',encoding='utf-8').read();js=open('ds/ds.js',encoding='utf-8').read()
s=re.sub(r'(<style id="ds-css">\n).*?(</style>)',lambda m:m.group(1)+css+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="ds-js">\n).*?(</script>)',lambda m:m.group(1)+js+m.group(2),s,flags=re.S)
# bloco mv (interações): estilo depois do ds-css, script por último
mc=open('ds/mv.css',encoding='utf-8').read();mj=open('ds/mv.js',encoding='utf-8').read()
if '<style id="mv-css">' not in s:
    i=s.index('</style>',s.index('<style id="ds-css">'))+len('</style>');s=s[:i]+'<style id="mv-css">\n</style>'+s[i:]
if '<script id="mv-js">' not in s:
    i=s.rindex('</body>');s=s[:i]+'<script id="mv-js">\n</script>\n'+s[i:]
s=re.sub(r'(<style id="mv-css">\n).*?(</style>)',lambda m:m.group(1)+mc+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="mv-js">\n).*?(</script>)',lambda m:m.group(1)+mj+m.group(2),s,flags=re.S)
open(p,'w',encoding='utf-8').write(s);print('inline ok')
