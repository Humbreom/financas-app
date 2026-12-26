# Copia ds/ds.css e ds/ds.js para dentro do index.html (o app continua um arquivo só)
import re
p='index.html';s=open(p,encoding='utf-8').read()
css=open('ds/ds.css',encoding='utf-8').read();js=open('ds/ds.js',encoding='utf-8').read()
s=re.sub(r'(<style id="ds-css">\n).*?(</style>)',lambda m:m.group(1)+css+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="ds-js">\n).*?(</script>)',lambda m:m.group(1)+js+m.group(2),s,flags=re.S)
# bloco mv (interações): estilo depois do ds-css, script por último
mc=open('ds/mv.css',encoding='utf-8').read();mj=open('ds/mv.js',encoding='utf-8').read()
import base64
for k,a in (('@@PECA_REI@@','rei'),('@@PECA_CAVALO@@','cavalo')):mj=mj.replace(k,base64.b64encode(open('ds/peca-'+a+'.webp','rb').read()).decode())
if '<style id="mv-css">' not in s:
    i=s.index('</style>',s.index('<style id="ds-css">'))+len('</style>');s=s[:i]+'<style id="mv-css">\n</style>'+s[i:]
if '<script id="mv-js">' not in s:
    i=s.rindex('</body>');s=s[:i]+'<script id="mv-js">\n</script>\n'+s[i:]
s=re.sub(r'(<style id="mv-css">\n).*?(</style>)',lambda m:m.group(1)+mc+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="mv-js">\n).*?(</script>)',lambda m:m.group(1)+mj+m.group(2),s,flags=re.S)
# bloco f8 (bancos/cartões, foto, sons): estilo depois do mv-css, script por último
fc=open('ds/f8.css',encoding='utf-8').read();fj=open('ds/f8.js',encoding='utf-8').read()
import base64;fj=fj.replace('@@SOM_ENTRADA@@',base64.b64encode(open('ds/som-entrada.mp3','rb').read()).decode())
if '<style id="f8-css">' not in s:
    i=s.index('</style>',s.index('<style id="mv-css">'))+len('</style>');s=s[:i]+'<style id="f8-css">\n</style>'+s[i:]
if '<script id="f8-js">' not in s:
    i=s.rindex('</body>');s=s[:i]+'<script id="f8-js">\n</script>\n'+s[i:]
s=re.sub(r'(<style id="f8-css">\n).*?(</style>)',lambda m:m.group(1)+fc+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="f8-js">\n).*?(</script>)',lambda m:m.group(1)+fj+m.group(2),s,flags=re.S)
# bloco f9 (contas, Painel clicável, painéis adaptáveis): por último
gc=open('ds/f9.css',encoding='utf-8').read();gj=open('ds/f9.js',encoding='utf-8').read()
if '<style id="f9-css">' not in s:
    i=s.index('</style>',s.index('<style id="f8-css">'))+len('</style>');s=s[:i]+'<style id="f9-css">\n</style>'+s[i:]
if '<script id="f9-js">' not in s:
    i=s.rindex('</body>');s=s[:i]+'<script id="f9-js">\n</script>\n'+s[i:]
s=re.sub(r'(<style id="f9-css">\n).*?(</style>)',lambda m:m.group(1)+gc+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="f9-js">\n).*?(</script>)',lambda m:m.group(1)+gj+m.group(2),s,flags=re.S)
# bloco f10 (importação do banco): por último
xc=open('ds/f10.css',encoding='utf-8').read();xj=open('ds/f10.js',encoding='utf-8').read()
if '<style id="f10-css">' not in s:
    i=s.index('</style>',s.index('<style id="f9-css">'))+len('</style>');s=s[:i]+'<style id="f10-css">\n</style>'+s[i:]
if '<script id="f10-js">' not in s:
    i=s.rindex('</body>');s=s[:i]+'<script id="f10-js">\n</script>\n'+s[i:]
s=re.sub(r'(<style id="f10-css">\n).*?(</style>)',lambda m:m.group(1)+xc+m.group(2),s,flags=re.S)
s=re.sub(r'(<script id="f10-js">\n).*?(</script>)',lambda m:m.group(1)+xj+m.group(2),s,flags=re.S)
# bloco f11 (compra no dia do fechamento): por último
xj=open('ds/f11.js',encoding='utf-8').read()
if '<script id="f11-js">' not in s:
    i=s.rindex('</body>');s=s[:i]+'<script id="f11-js">\n</script>\n'+s[i:]
s=re.sub(r'(<script id="f11-js">\n).*?(</script>)',lambda m:m.group(1)+xj+m.group(2),s,flags=re.S)
# bloco v9 (visual único): só estilo, sempre por último
import base64
vc=open('ds/v9.css',encoding='utf-8').read().replace('@@JAKARTA@@',base64.b64encode(open('ds/jakarta-latin.woff2','rb').read()).decode())
if '<style id="v9-css">' not in s:
    i=s.index('</style>',s.index('<style id="f10-css">'))+len('</style>');s=s[:i]+'<style id="v9-css">\n</style>'+s[i:]
s=re.sub(r'(<style id="v9-css">\n).*?(</style>)',lambda m:m.group(1)+vc+m.group(2),s,flags=re.S)
# Painel-modelo
for k,tag,ext in (('pn','style','css'),('pn','script','js'),('pn2','script','js'),('aud','script','js'),('dia','script','js'),('csv','style','css'),('csv','script','js'),('bk','script','js'),('av','script','js'),('pd','style','css'),('bi','style','css'),('cf','script','js'),('pd','script','js'),('bi','script','js')):
    body=open('ds/'+k+'.'+ext,encoding='utf-8').read();o='<%s id="%s-%s">'%(tag,k,ext);f='</%s>'%tag
    if o not in s:
        if ext=='css': i=s.index('</style>',s.index('<style id="v9-css">'))+8
        else: i=s.rindex('</body>')
        s=s[:i]+o+'\n'+f+s[i:]
    a=s.index(o)+len(o);b=s.index(f,a);s=s[:a]+'\n'+body+s[b:]
open(p,'w',encoding='utf-8').write(s);print('inline ok')
