// Builds dist/formosa-timeline-latest.html (standalone page) and dist/github-pages/index.html; older pages are in dist/archive
// Usage: node build/build.js   then   python3 build/wordpress.py
const fs=require('fs'),path=require('path'),R=path.join(__dirname,'..'),rd=f=>fs.readFileSync(path.join(R,f),'utf8');
// data: the reporters' Google Sheet, pulled by `node build/fetch-google.mjs` (see google.config.mjs) into data/sheet1.csv
function parseCSV(t){const out=[];let row=[],f='',q=false;for(let i=0;i<t.length;i++){const c=t[i];
  if(q){if(c==='"'){if(t[i+1]==='"'){f+='"';i++}else q=false}else f+=c}
  else if(c==='"')q=true;else if(c===','){row.push(f);f=''}else if(c==='\n'||c==='\r'){if(c==='\r'&&t[i+1]==='\n')i++;row.push(f);out.push(row);row=[];f=''}else f+=c}
  if(f!==''||row.length){row.push(f);out.push(row)}return out}
const CSV=parseCSV(rd('data/sheet1.csv')),HEAD=CSV[0].map(h=>h.trim());
const KEEP=['date','location','side','pair','text','enforcement','fire_explosion','chem_release','other_accident','num_release','spill','injuries','death','violation','leniency','fining_agency','amount','amount_before','permit','num_units','abatement_amount','clipping_files','clipping_credits'];
const warn=[];
// clipping images: put the files named in clipping_files in assets/clippings; each is resized to 800 px wide JPG
// (macOS sips, cached in assets/clippings/web) and embedded in the page
// clippings come only from the sheet's WordPress links (Sab 2026-12-01, safety review): https://publichealthwatch.org/ only, never local files
function clipSrc(f,line){if(/^https:\/\/publichealthwatch\.org\//i.test(f)&&!/["'<>\s]/.test(f))return f;
  warn.push(`line ${line}: clipping "${f}" is not an https publichealthwatch.org link, placeholder shown`);return''}
const rows=CSV.slice(1).map((r,k)=>({o:Object.fromEntries(HEAD.map((h,i)=>[h,(r[i]||'').trim()])),line:k+2}))
  .filter(({o,line})=>{if(/^\d{4}/.test(o.date))return true;if(o.text&&!/^YYYY|Key phrase/.test(o.date+o.text))warn.push(`line ${line}: no date, left out`);return false})
  .map(({o,line})=>{const r={};KEEP.forEach(k=>r[k]=o[k]||'');
    // kept gray (Sab 2026-11-25): a study, not a release; no category and not counted, whatever the flag columns say
    if(/^2008-09/.test(r.date)&&/Texas A&M/.test(r.text)){if(['enforcement','fire_explosion','chem_release','other_accident','num_release','injuries','death','violation'].some(k=>+r[k]))warn.push(`line ${line}: 2008-09 Texas A&M study has flags set in the sheet, kept gray and uncounted`);['enforcement','fire_explosion','chem_release','other_accident','num_release','spill','injuries','death','violation','leniency'].forEach(k=>r[k]='')}
    // people line hidden, count kept (reporters 2026-12-01): the 2021-09 Justice Department complaint covers 34 injured workers, 32 already on earlier cards, so injuries 2 adds only the rest to the tracker
    if(/^2021-09/.test(r.date)&&/Justice Department/.test(r.text))r.hide_people='1';
    r.side=/reward/i.test(r.side)?'reward':/milestone/i.test(r.side)?'milestone':'harm';
    ['amount','amount_before','abatement_amount'].forEach(k=>r[k]=r[k].replace(/[$,\s]/g,''));
    // links (reporters' WordPress uploads, 2026-11-25) are used as they are; file names are looked up in assets/clippings
    const urls=r.clipping_files.split(/[\s,;]+/).filter(u=>/^https?:\/\//i.test(u));
    const files=(urls.length?urls:r.clipping_files.match(/[^\s;\/]+?\.(?:png|jpe?g|webp|gif)/gi)||[]).map(f=>{if(/^https?:/i.test(f))return f;const m=f.match(/formosa-timeline-pictures(-\d+)?\.\w+$/i);
      if(m&&m[0]!==f){warn.push(`line ${line}: odd clipping file name "${f}", read as "${m[0]}"`);return m[0]}
      if(!m&&!/^\d{4} /.test(f))warn.push(`line ${line}: odd clipping file name "${f}"`);return f});
    // credits: one per file in order; a credit ending in (1,2) covers those files
    const cr=r.clipping_credits.split(';').map(c=>c.trim()).filter(Boolean),caps=[];
    cr.forEach(c=>{const m=c.match(/\s*\(([\d,\s]+)\)$/);if(m)m[1].split(',').forEach(n=>caps[+n-1]=c.slice(0,m.index));else{let k=0;while(caps[k]!=null)k++;caps[k]=c}});
    // a file in assets/clippings is embedded; one that isn't shows as a placeholder with its file name (reporters upload to WordPress later)
    r.clips=files.map((f,k)=>({file:f,src:clipSrc(f,line),cap:caps[k]||''}));
    delete r.clipping_files;delete r.clipping_credits;return r});
// Formosa's November 5, 2001 Plastics News ad (Sab 2026-11-30: in the latest page and the WordPress file for now, placement still open):
// added as a milestone row loading the uploaded image, until the reporters upload it and add their own 2001-11 milestone row to the sheet
const AD=!rows.some(r=>r.side==='milestone'&&/^2001-11/.test(r.date)&&r.clips&&r.clips.length);
// Sab 2026-12-01: uploaded to the PHW media library, loaded from there (no longer embedded; local copy stays in assets/mockups)
const ADSRC=()=>'https://publichealthwatch.org/wp-content/uploads/2026/12/Formosa-Platics-plant-view-ad.jpeg';
if(AD){const r={};KEEP.forEach(k=>r[k]='');Object.assign(r,{date:'2001-11',side:'milestone',text:'Formosa Plastics advertisement in Plastics News.',clips:[{file:'',src:ADSRC(),cap:'Plastics News, Nov. 5, 2001'}]});delete r.clipping_files;delete r.clipping_credits;rows.push(r)}
const J={rows,chapters:[...new Set(rows.map(r=>r.date.slice(0,3)+'0s'))].sort().map(d=>({decade:d,headline:''}))};
warn.forEach(w=>console.warn('sheet: '+w));
// card icons (client 2026-11-30): SVGs in assets/symbols/final, 100 x 100, black fills; inlined and filled white on the card panel
// client's white icons (2026-12-01); the older black set with the old file names stays in the same folder, unused
const ICONF={fire:'fire-explosion-icon.svg',chem:'chem-release-icon.svg',oacc:'serious-accident-icon.svg',enf:'enforcement-icon.svg',rew:'other-reward-icon.svg',permit:'construction-permit-icon.svg'};
const ICONS={};for(const [k,f] of Object.entries(ICONF)){const t=rd('assets/symbols/final/'+f);ICONS[k]=t.slice(t.indexOf('>',t.indexOf('<svg'))+1,t.lastIndexOf('</svg>')).replace(/<defs>[\s\S]*?<\/defs>/,'').replace(/ class="[^"]*"/g,'').replace(/\s+/g,' ').trim()}
const page=rd('src/head.html')+'<style>\n'+rd('src/style.css')+'</style>\n'+rd('src/body.html')+'<script>\n'+rd('src/assets.js')+'const DATA='+JSON.stringify(J)+';\nconst ICONS='+JSON.stringify(ICONS)+';\n'+rd('src/code.js')+'</script>\n';
fs.mkdirSync(path.join(R,'dist/github-pages'),{recursive:true});
fs.writeFileSync(path.join(R,'dist/formosa-timeline-latest.html'),page);
fs.writeFileSync(path.join(R,'dist/github-pages/index.html'),rd('src/github-pages-head.html')+page.slice(page.indexOf('</title>')+9)+'</body>\n</html>\n');
console.log('built',page.length,'bytes');
