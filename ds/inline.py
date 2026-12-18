# Copia ds/ds.css e ds/ds.js para dentro do index.html (o app continua um arquivo só)
import re
p='index.html';s=open(p,encoding='utf-8').read()
css=open('ds/ds.css',encoding='utf-8').read();js=open('ds/ds.js',encoding='utf-8').read()
s=re.sub(r'(<style id="ds-css">\n).*?(</style>)',lambda m:m.group(1)+css+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="ds-js">\n).*?(</script>)',lambda m:m.group(1)+js+m.group(2),s,flags=re.S)
open(p,'w',encoding='utf-8').write(s);print('inline ok')
