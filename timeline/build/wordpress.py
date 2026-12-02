import os
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import re
s=open(os.path.join(ROOT,'dist','formosa-timeline-latest.html')).read()
s=s[s.index('</title>')+8:]
link=s[s.index('<link'):s.index('>',s.index('<link'))+1]
css=s[s.index('<style>')+7:s.index('</style>')]
html=s[s.index('</style>')+8:s.index('<script>')]
js=s[s.index('<script>')+8:s.index('</script>')]
def scope_sel(sel):
    sel=sel.strip()
    if sel in(':root','body'):return '#fpl'
    if sel=='*':return '#fpl,#fpl *'
    if sel in('html','body::before'):return None
    for a,b in ((':root[','#fpl['),('body[','#fpl[')):
        if sel.startswith(a):return b+sel[len(a):]
    if sel.startswith(':root:not'):return None
    return '#fpl '+sel
def scope_rules(block):
    out=[];i=0
    while i<len(block):
        j=block.find('{',i)
        if j<0:break
        head=block[i:j].strip()
        if head.startswith('@'):
            depth=1;k=j+1
            while depth:
                if block[k]=='{':depth+=1
                elif block[k]=='}':depth-=1
                k+=1
            inner=block[j+1:k-1]
            if 'prefers-color-scheme' in head:i=k;continue
            h=head.replace('@media (max-width:760px)','@container fpl (max-width:760px)')
            r=scope_rules(inner)
            if r.strip():out.append(h+'{'+r+'}')
            i=k
        else:
            k=block.index('}',j)
            body=block[j+1:k]
            sels=[x for x in (scope_sel(x) for x in head.split(',')) if x]
            if sels:
                if '#fpl' in sels and 'background:var(--bg)' in body:
                    body=re.sub(r'padding-left:[^;]+;padding-right:[^;}]+','padding:0 16px',body)+';container:fpl/inline-size;position:relative;text-align:left'
                out.append(','.join(sels)+'{'+body+'}')
            i=k+1
    return '\n'.join(out)
reset='''#fpl *{color:inherit;font-family:inherit;font-size:inherit;font-weight:inherit;font-style:inherit;line-height:inherit;text-transform:inherit;letter-spacing:inherit;text-shadow:none;box-shadow:none}
#fpl img{border:0}
#fpl p,#fpl h2,#fpl h3,#fpl h4,#fpl figure,#fpl blockquote{margin:0;padding:0;border:0;background:none;font-family:inherit;letter-spacing:normal;text-transform:none;quotes:none}
#fpl blockquote::before,#fpl blockquote::after{content:none}
#fpl button{box-shadow:none;text-shadow:none;min-height:0;line-height:normal}
#fpl img{height:auto;box-shadow:none}
#fpl svg{max-width:none}'''
css2=reset+'\n'+scope_rules(css)
css2=css2.replace('#fpl .tick{position:sticky;top:env(safe-area-inset-top,0px);','#fpl .tick{position:sticky;top:var(--fpl-top,0px);')
assert 'top:var(--fpl-top' in css2
css2=re.sub(r'\n\s*\n','\n',css2)
for i in ['tick','lede','key','cols','tl','dec']:
    html=html.replace(f'id="{i}"',f'id="fpl-{i}"')
for i in ['tick','lede','key','cols','tl','dec','kc','kp']:
    js=js.replace(f"getElementById('{i}')",f"getElementById('fpl-{i}')").replace(f'id="{i}"',f'id="fpl-{i}"')
js=js.replace("getElementById('c'+","getElementById('fpl-c'+").replace('id="c${c.at}"','id="fpl-c${c.at}"')
js=js.replace("'#dec button'","'#fpl-dec button'")
js=js.replace('document.querySelectorAll(','ROOT.querySelectorAll(')
js=js.replace('getComputedStyle(document.documentElement)','getComputedStyle(ROOT)')
js=js.replace('document.body.dataset.v=VIEW','ROOT.dataset.v=VIEW')
js=js.replace('innerWidth>760','ROOT.clientWidth>760').replace('innerWidth<=760','ROOT.clientWidth<=760')
js=js.replace("try{history.replaceState(null,'','#'+VIEW)}catch(e){}","")
js=js.replace("matchMedia('(prefers-color-scheme: dark)').addEventListener('change',build);\n","")
js=js.replace("new MutationObserver(build).observe(document.documentElement,","new MutationObserver(build).observe(ROOT,")
js=js.replace("const themeNow=()=>document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');","const themeNow=()=>ROOT.dataset.theme||'light';")
js=js.replace("b.onclick=()=>{document.documentElement.dataset.theme=b.dataset.t;syncTheme()}","b.onclick=()=>{ROOT.dataset.theme=b.dataset.t;syncTheme()}")
js=js.replace("syncTheme();matchMedia('(prefers-color-scheme: dark)').addEventListener('change',syncTheme);","syncTheme();")
for bad in ['document.documentElement','prefers-color-scheme','document.body','history.replaceState','innerWidth']:
    assert bad not in js,(bad,js[js.index(bad)-80:js.index(bad)+80])
# sticky fix (2026-11-25, tracker and decade menu did not stick on the site): a theme wrapper with overflow hidden or auto
# becomes a scroll box and breaks position:sticky; overflow clip still clips but does not, so swap it on every wrapper above #fpl
UNCLIP="for(let p=ROOT.parentElement;p&&p.tagName!=='HTML';p=p.parentElement){const cs=getComputedStyle(p);if(/hidden|auto/.test(cs.overflowX))p.style.overflowX='clip';if(/hidden|auto/.test(cs.overflowY))p.style.overflowY='clip'}\n"
js="(function(){\nconst ROOT=document.getElementById('fpl');if(!ROOT)return;\n"+UNCLIP+js.strip()+"\n})();"
js=re.sub(r'\n\s*\n','\n',js)
body=re.sub(r'\n\s*\n','\n',html.strip())
out=f'''<!-- Formosa Plastics timeline. Paste into a Custom HTML block. -->
{link}
<style>
{css2}
</style>
<div id="fpl">
{body}
</div>
<script>
{js}
</script>
'''
assert '\n\n' not in out
# ASCII only (2026-11-23): WordPress showed the en dash as "â€“" (UTF-8 read as Windows-1252), so every non-ASCII character becomes an escape
import re
def _esc(m):
  b=m.group().encode('utf-16-le')
  return ''.join('\\u%02x%02x'%(b[k+1],b[k]) for k in range(0,len(b),2))
_a,_b=out.index('<script>'),out.rindex('</script>')
assert all(ord(c)<128 for c in out[:_a]+out[_b:]), 'non-ASCII outside the script'
out=out[:_a]+re.sub(r'[^\x00-\x7f]',_esc,out[_a:_b])+out[_b:]
assert all(ord(c)<128 for c in out)
os.makedirs(os.path.join(ROOT,'dist','wordpress'),exist_ok=True)
open(os.path.join(ROOT,'dist','wordpress','formosa-ledger-wordpress.html'),'w').write(out)
print(len(out)//1024,'KB')
# embed.js (2026-12-01, Sab: partners get the WordPress experience from one paste that updates itself):
#   <div id="formosa-timeline"></div><script src="https://publichealthwatch.github.io/formosa-plastics-timeline/embed.js"></script>
# Same CSS, markup and script as the WordPress file; the markup goes into that div (or right before the script tag if the div is missing).
# publish.sh copies it next to index.html. Partners whose site strips scripts use the iframe instead.
import json
_js=re.sub(r'[^\x00-\x7f]',_esc,js)
_href=re.search(r'href="([^"]+)"',link).group(1)
embed=f'''/* Formosa Plastics timeline, Public Health Watch. Paste: <div id="formosa-timeline"></div><script src="https://publichealthwatch.github.io/formosa-plastics-timeline/embed.js"></script> */
(function(){{
var me=document.currentScript,host=document.getElementById('formosa-timeline');
if(!host){{if(!me||!me.parentNode)return;host=document.createElement('div');me.parentNode.insertBefore(host,me)}}
if(document.getElementById('fpl'))return;
var d=document.head||document.documentElement,l=document.createElement('link');l.rel='stylesheet';l.href={json.dumps(_href)};d.appendChild(l);
var s=document.createElement('style');s.textContent={json.dumps(css2)};d.appendChild(s);
host.innerHTML={json.dumps('<div id="fpl">'+body+'</div>')};
}})();
{_js}
'''
assert all(ord(c)<128 for c in embed)
open(os.path.join(ROOT,'dist','github-pages','embed.js'),'w').write(embed)
print('embed.js',len(embed)//1024,'KB')
