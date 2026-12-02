const wob=(R,j)=>(R()-.5)*2*j;
function dens(pts,closed,step){const P=closed?pts.concat([pts[0]]):pts,o=[];for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[c,d]=P[i+1],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/step));for(let k=0;k<n;k++)o.push([a+(c-a)*k/n,b+(d-b)*k/n])}o.push(P[P.length-1]);return o}
function sk(x,pts,closed,col,lw,seed,passes=2,j=.3,step=2.2){const R=rng(seed);x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';const D=dens(pts,closed,step);for(let p=0;p<passes;p++){let ox=wob(R,j),oy=wob(R,j);x.beginPath();D.forEach(([a,b],i)=>{ox=ox*.55+wob(R,j)*.45;oy=oy*.55+wob(R,j)*.45;i?x.lineTo(a+ox,b+oy):x.moveTo(a+ox+wob(R,j),b+oy+wob(R,j))});if(closed)x.lineTo(D[1][0]+wob(R,j),D[1][1]+wob(R,j));x.stroke()}}
function circ(cx,cy,ry,n=18,rx=ry){const o=[];for(let i=0;i<n;i++){const t=i/n*6.283;o.push([cx+rx*Math.cos(t),cy+ry*Math.sin(t)])}return o}
function poly(x,pts){x.beginPath();pts.forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.closePath()}
function hatch(x,pts,col,lw,gap,ang,seed,cx=15,cy=15,r=16){const R=rng(seed);x.save();poly(x,pts);x.clip();x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';const c=Math.cos(ang),s=Math.sin(ang);for(let d=-r;d<r;d+=gap){x.beginPath();x.moveTo(cx-c*r-s*d+wob(R,.3),cy-s*r+c*d+wob(R,.3));x.lineTo(cx+c*r-s*d+wob(R,.3),cy+s*r+c*d+wob(R,.3));x.stroke()}x.restore()}
function blot(x,pts,col){x.fillStyle=col;poly(x,pts);x.fill()}
function rotP(pts,cx,cy,a){const c=Math.cos(a),s=Math.sin(a);return pts.map(([u,v])=>[cx+u*c-v*s,cy+u*s+v*c])}
const rectP=(a,b,w,h)=>[[a,b],[a+w,b],[a+w,b+h],[a,b+h]];
const DIA=[[15,1.6],[28.4,15],[15,28.4],[1.6,15]];
let DF='#fff';function hazard(col,draw,dash,fill,seed=3){const S=30;fill=fill||css('--bg');return mk(S,S,(x)=>{x.scale(S/30,S/30);DF=fill;blot(x,DIA,fill);if(dash)x.setLineDash([2.6,2]);sk(x,DIA,true,col,1.35,seed,2,.35,3);x.setLineDash([]);draw(x)})}
function flame(x,c){const O=[[15,6.8],[16.8,9.6],[19,12],[20,15],[19.8,18.4],[18,20.8],[15,21.8],[12,20.8],[10.3,18.4],[10.1,15.4],[11.3,12.9],[12.6,11.4],[13.2,13.4],[14.2,14.4],[14.1,11]],I=[[15,20.4],[13.4,19.6],[13,18],[13.9,16.4],[14.8,15],[15.5,16.6],[16.8,17.5],[17,19],[16.1,20.1]];hatch(x,O,c,.75,1.5,-.9,11);blot(x,I,DF);sk(x,O,true,c,1.05,12);sk(x,I,true,c,.85,13,1)}
function gasmask(x,c){const M=circ(15,13.4,5.8,20,5.4);hatch(x,M,c,.7,1.45,-.85,21);[[12.8,12.4],[17.2,12.4]].forEach(([a,b],i)=>{const E=circ(a,b,1.5,12,1.6);blot(x,E,DF);sk(x,E,true,c,.8,22+i,1)});sk(x,M,true,c,1.05,24);const F=circ(15,20.3,2.8,14);blot(x,F,c);sk(x,F,true,c,.9,25,1);sk(x,[[9.8,12.2],[7.6,10.2]],false,c,.9,26,1);sk(x,[[20.2,12.2],[22.4,10.2]],false,c,.9,27,1)}
function drum(x,c){const B=[[10.6,8.6],[19.4,8.6],[19.4,21.6],[10.6,21.6]];hatch(x,[[16,8.6],[19.4,8.6],[19.4,21.6],[16,21.6]],c,.7,1.2,-.9,31);sk(x,B,true,c,1.05,32);sk(x,circ(15,8.6,1.1,14,4.4),true,c,.85,33,1);sk(x,[[10.6,12.9],[19.4,12.9]],false,c,.85,34,1);sk(x,[[10.6,17.3],[19.4,17.3]],false,c,.85,35,1);sk(x,[[9,23.6],[12.5,23.2],[14,23.8],[17,23.3],[21,23.6]],false,c,.8,36,1)}
function gavelI(x,c,out){const parts=[rectP(-4.8,-5.6,9.6,4.4),rectP(-6.2,-6.5,2,6.2),rectP(4.2,-6.5,2,6.2),rectP(-1,-1.2,2,8.8)].map(p=>rotP(p,14.4,14,-.62));parts.forEach((p,i)=>{if(!out)hatch(x,p,c,.7,1.1,.6,41+i);sk(x,p,true,c,.95,45+i,out?2:1,.25,1.6)});sk(x,[[15,20.8],[21.2,20.8]],false,c,1.4,49,2,.25)}
function checkI(x,c){sk(x,[[9.6,15.6],[13.2,19.4],[20.6,10.8]],false,c,2.3,52,2,.28,1.4)}
function scissors(x,c){const k=.75,S=P=>P.map(([u,v])=>[15+(u-15)*k,15+(v-15)*k]);sk(x,S([[12.4,17.4],[18.2,7.8]]),false,c,1.5,65,2,.22,1.2);sk(x,S([[17.6,17.4],[11.8,7.8]]),false,c,1.5,66,2,.22,1.2);sk(x,S(circ(11.2,19.6,2.3,14)),true,c,1.1,67,2,.2,1);sk(x,S(circ(18.8,19.6,2.3,14)),true,c,1.1,68,2,.2,1)}
const BHEAD=circ(7,4.3,2.9,16),BODY=[[1.3,13.6],[1.5,11.1],[2.7,9.3],[4.9,8.3],[9.1,8.3],[11.3,9.3],[12.5,11.1],[12.7,13.6]];
function person(x,col,dead){if(dead){blot(x,BODY,col);blot(x,BHEAD,col);sk(x,BODY,true,col,.6,81,1,.18,1.4);sk(x,BHEAD,true,col,.6,82,1,.18,1.2)}else{sk(x,BODY,true,col,.95,83,1,.2,1.4);sk(x,BHEAD,true,col,.95,84,1,.2,1.2);hatch(x,BODY,col,.55,1.15,-.8,85,7,11,7);hatch(x,BHEAD,col,.55,1.15,-.8,86,7,4.3,4)}}
const PIMG={};function fig(dead,sm,col){const k=dead+'-'+sm+col,w=sm?9:14;if(!PIMG[k])PIMG[k]=mk(w,w,x=>{x.scale(w/14,w/14);person(x,col,dead)}).toDataURL();return `<img src="${PIMG[k]}" width="${w}" height="${w}" alt="">`}
function pplHTML(e){const n=e.dd+e.inj;if(!n)return'';const sm=n>12?1:0,col=e.role==='away'?css('--ink'):css(e.side==='r'?'--rpf':'--hpf');return `<div class="ppl${sm?' sm':''}">${fig(1,sm,col).repeat(e.dd)}${fig(0,sm,col).repeat(e.inj)}</div>`}
const css=v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim();
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
// image addresses (safety review 2026-12-01): only PHW uploads over https or images embedded by the build, always escaped
const imgSrc=s=>/^(https:\/\/publichealthwatch\.org\/|data:image\/(jpeg|png|webp);base64,)/i.test(String(s||''))?esc(s):'';
const dec=d=>{const p=d.split('-').map(Number);return p[0]+((p[1]||6)-1)/12+((p[2]||1)-1)/365};
const ROLE={l:['--harm','--harmT'],r:['--rew','--rewT'],away:['--muted','--muted']};
const MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
function dlab(a){const p=a.split('-').map(Number);return p.length===1?String(p[0]):p.length===2?MON[p[1]-1]+' '+p[0]:MON[p[1]-1]+' '+p[2]+', '+p[0]}
function when(s){const [a,b]=s.split(/\s+to\s+/);if(!b)return dlab(a);const pa=a.split('-'),pb=b.split('-');if(pa[0]===pb[0]&&pa.length===2&&pb.length===2)return MON[+pa[1]-1]+'–'+MON[+pb[1]-1]+' '+pa[0];return dlab(a)+' – '+dlab(b)}
const FILEIMG={'1990 Spill.jpeg':'hc1990','1993 Dumping Permit.png':'va1993'};
const num=v=>v===''||v==null?0:+v,list=v=>String(v||'').split(';').map(x=>x.trim());
// decade lines from the reporters (2026-11-30); a decade without one keeps an empty, hidden <p>
const DECSUB={'1980s':'Early struggles to contain vinyl chloride and EDC','1990s':'The Big Expansion: chaotic construction site, deaths, injuries and more EDC spills','2000s':'Large vinyl chloride releases, more fires and explosions, and disaster in Illinois','2010s':'A string of workplace accidents, catastrophic spill in Vietnam, landmark citizen lawsuit and another big expansion','2020s':'EDC injuries, Justice Department crackdown, more plastic pollution in Lavaca Bay and more growth'};
const CHAPTERS=DATA.chapters.map(c=>({at:c.decade.slice(0,4),label:c.decade,num:c.decade,sub:DECSUB[c.decade]||''}));
// red-flag categories (client 2026-11-19): purple fires, explosions and deaths; green chemical releases (purple when there is also a fire
// or explosion); black enforcement. The sheet's category column wins; until it arrives the category is derived from the flag columns.
const CATOF=(r,chem,vio)=>{const c=String(r.category||'').toLowerCase();if(/purple|fire|explo|death/.test(c))return'fire';if(/green|chem|release/.test(c))return'chem';if(/black|enforce/.test(c))return'enf';
  // with the sheet's flag columns, the color follows the same flag as the icon (2026-11-30): fire purple, chemical release green,
  // other accident purple, enforcement black; deaths and injuries alone stay purple
  if('chem_release' in r){if(num(r.fire_explosion))return'fire';if(num(r.chem_release))return'chem';if(num(r.other_accident))return'fire';if(num(r.enforcement))return'enf';if(num(r.death)||num(r.injuries))return'fire';return vio?'enf':''}
  if(num(r.fire_explosion)||num(r.death))return'fire';
  if(chem)return'chem';if(vio)return'enf';if(num(r.injuries))return'fire';return''};
const CATC={fire:'#8A0155',chem:'#898A0F',enf:'#262A2B','':'#B5B9BA',rew:'#E6AE54'},CATT={fire:'#8A0155',chem:'#6B6C0B',enf:'#262A2B','':'#626869',rew:'#8A5C10'};
const SORTED=DATA.rows.map((r,i)=>{const side=r.side==='reward'?'r':r.side==='milestone'?'m':'l',sp=String(r.spill||'').toLowerCase(),chem=sp==='edc'?'edc':sp==='vinyl chloride'?'vc':sp==='both'?'both':'',vio=num(r.violation),len=num(r.leniency);
  return {i,y:dec(r.date.split(/\s+to\s+/)[0]),when:when(r.date),side,pair:r.pair||'',where:r.location||'',here:true,role:(vio||len)?'pen':(side==='r'?'reward':'harm'),
    body:r.text||'',ad:r.ad||'',fire:num(r.fire_explosion),chem,spill:'chem_release' in r?num(r.chem_release):(chem?1:0),nrel:num(r.num_release),oacc:num(r.other_accident),enfF:'enforcement' in r?num(r.enforcement):vio,agency:String(r.fining_agency||'').trim(),len,units:'num_units' in r?num(r.num_units):num(r.permit),u0:String(r.num_units??'').trim()==='0',abate:num(r.abatement_amount),dd:num(r.death),inj:num(r.injuries),noPl:num(r.hide_people),enf:vio?'cite':len?'cut':'',permit:num(r.permit),amt:num(r.amount),amt0:String(r.amount??'').trim()!=='',bef:num(r.amount_before),cat:side==='r'?'rew':CATOF(r,chem,vio),
    clips:r.clips&&r.clips.length?r.clips:null}}).sort((a,b)=>a.y-b.y||a.i-b.i);
const LIST=[];{const used=new Set();SORTED.forEach(e=>{if(used.has(e))return;LIST.push(e);used.add(e);if(e.pair)SORTED.forEach(o=>{if(!used.has(o)&&o.pair===e.pair){o.anchor=e;LIST.push(o);used.add(o)}})})}
const money=n=>n>=1e6?'$'+(Math.round(n/1e5)/10).toString().replace(/\.0$/,'')+' million':'$'+n.toLocaleString('en-US');
// penalty cut title and bar labels (client 2026-11-23): OSHA "Initial / Cut to", TCEQ "Potential / Cut to"; the agency is the first
// OSHA or TCEQ named in the cut row's text, else in its paired fine's text
const AGL={OSHA:['OSHA penalty','Initial'],TCEQ:['TCEQ penalty','Potential fine'],EPA:['EPA penalty','Potential fine']};
function agencyOf(e){const a=(e.agency.match(/\b(OSHA|TCEQ|EPA)\b/)||[])[1];if(a)return a;const pr=e.pair?LIST.find(o=>o!==e&&o.pair===e.pair):null;for(const t of [e.body,pr&&pr.body]){const m=t&&String(t).match(/\b(OSHA|TCEQ|EPA)\b/);if(m)return m[1]}return''}
// a cut to $0 shows too when the sheet says 0 (Sab 2026-12-01, September 1987 EPA: considered a $224,000 fine, issued none)
function cutHTML(e){if(!e.len||!(e.amt||e.amt0)||!e.bef||e.bef<=e.amt)return'';const p=e.amt?Math.max(.6,Math.min(100,e.amt/e.bef*100)):0,ag=AGL[agencyOf(e)]||['Penalty','Potential fine'];
  return `<div class="cut" role="img" aria-label="${ag[0]}: ${ag[1].toLowerCase()} ${money(e.bef)}, cut to ${money(e.amt)}"><span class="ctt">${ag[0]}</span><span class="cl1">${ag[1]}</span><span class="cb f"><i style="width:100%"></i></span><span class="cv">${money(e.bef)}</span><span class="cl1">Cut to</span><span class="cb"><i style="width:${p.toFixed(2)}%"></i></span><span class="cv">${money(e.amt)}</span></div>`}
let ITEMS=[];
function star(x,c){const P=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?3.4:8.2;P.push([15+r*Math.cos(a),15.6+r*Math.sin(a)])}sk(x,P,true,c,1.5,91,1,.15,1.4)}
// one icon per card (client 2026-11-30): fire_explosion flame, chem_release gas mask, other_accident warning triangle, enforcement gavel,
// every reward the star; a red flag with none of these flags gets no icon
// construction permit (client 2026-12-01): permit rows with at least one unit; permits with 0 units keep the star
// construction permit (client 2026-12-01): permit 1, unless num_units says 0 (those four permits keep the star); picks the construction permit icon; the tracker sums num_units instead
const isCons=e=>e.side==='r'&&!!e.permit&&!e.u0;
function iconOf(e){return e.side==='r'?(isCons(e)?'permit':'rew'):e.fire?'fire':e.spill?'chem':e.oacc?'oacc':e.enfF?'enf':''}
const svgI=(k,px)=>`<svg viewBox="0 0 100 100" width="${px}" height="${px}" fill="#fff" aria-hidden="true" focusable="false">${ICONS[k]}</svg>`;
function glyphHTML(e){const k=iconOf(e);return k?svgI(k,26):''}
const CHEMN={edc:'EDC',vc:'vinyl chloride',both:'EDC and vinyl chloride'};
const ADV=+(window.FPL_ADV??1);   // ad layout: 1 full-width break (live since 2026-12-01), 2 with the nearest red flags (mockup), 0 the old gray box
function peopleLine(e){const p=[];if(e.noPl)return'';if(e.dd)p.push(e.dd+(e.dd>1?' deaths':' death'));if(e.inj)p.push(e.inj+(e.inj>1?' injuries':' injury'));return p.join(', ')}
function countLine(e){const p=[];
  if(e.fire)p.push(e.fire===1?'1 fire or explosion':e.fire+' fires or explosions');
  if(e.spill)p.push(CHEMN[e.chem]?`${CHEMN[e.chem]} release`:'chemical release');
  if(e.dd&&!e.noPl)p.push(e.dd+(e.dd>1?' deaths':' death'));
  if(e.inj&&!e.noPl)p.push(e.inj+(e.inj>1?' injuries':' injury'));
  if(e.enf==='cite')p.push('violations cited');
  if(e.enf==='cut')p.push('penalty cut or waived');
  const s=p.join(', ');return s?s[0].toUpperCase()+s.slice(1):''}
// <br> in the sheet text is a line break (2026-11-24); everything else is escaped
const brk=h=>h.replace(/&lt;br\s*\/?&gt;/gi,'<br>');
// no bold in card text (Sab 2026-11-30): the sheet's <b> tags are dropped and the first-six-words placeholder is gone
// no widows (Sab 2026-11-30): the last two words of a text are joined by a no-break space
const nowid=h=>h.replace(/ (\S+)$/,'&nbsp;$1');
const plain=s=>nowid(brk(esc(String(s).replace(/<\/?b>/gi,'').trim())));
const rich=s=>esc(s).replace(/&lt;(\/?)b&gt;/g,'<$1b>');
function clipHTML(k){const src=imgSrc(k.src);if(!src)return `<figure class="clip ph"><b>Clipping placeholder</b><span>${esc(k.file)}</span></figure>`;return `<figure class="clip"><img class="zm" src="${src}" alt="Newspaper clipping" role="button" tabindex="0" aria-label="Newspaper clipping, enlarge">${k.cap?`<figcaption class="cap">${esc(k.cap)}</figcaption>`:''}</figure>`}
function clipsHTML(c){if(!c)return'';if(c.length===1)return `<div class="clips">${clipHTML(c[0])}</div>`;return `<div class="clips car" role="group" aria-roledescription="carousel" aria-label="${c.length} clippings"><div class="track">${c.map(clipHTML).join('')}</div><div class="nav"><button class="pv" aria-label="Previous clipping">‹</button><span class="ct">1 of ${c.length}</span><button class="nx" aria-label="Next clipping">›</button></div></div>`}
// magnifier over the ad (Sab 2026-11-30, the ad says "Take a good look"): follows a mouse or pen; on touch, a tap puts it there and a tap
// outside the ad hides it
// 2001 ad (Sab 2026-12-01): clicking or tapping the ad, or View larger, opens it in a full-screen dialog (phones: full height, swipe sideways);
// the magnifier is off until the Magnifier button turns it on, then it works as before (follows mouse or pen; on touch, tap to show and drag to move)
// 2001 ad (Sab 2026-12-01): no buttons. With a mouse or pen the magnifier follows the pointer over the ad and a click opens the
// full-screen view; on touch a tap opens the full-screen view (full height, swipe sideways). Enter or Space on the focused ad opens it too.
/* ─────────────────────────────────────────────────────────
 * FULL-SCREEN VIEW STORYBOARD (Sab 2026-12-01; one view for the 2001 ad and every clipping)
 *  open     0ms  backdrop fades in (300 ms)
 *           0ms  the picture lifts from its place in the timeline and grows into the view (420 ms)
 *         160ms  close button fades in, scale .9 → 1
 *  close    0ms  close button and backdrop fade out
 *           0ms  the picture shrinks back to its place (340 ms), then the view closes
 *  reduced motion: no flight, the backdrop and button still fade
 * ───────────────────────────────────────────────────────── */
const AD_T={open:420,close:340},AD_EASE='cubic-bezier(0.32,0.72,0,1)';
function wireZoom(root){
  const dlg=document.createElement('dialog');dlg.className='adbox';dlg.tabIndex=-1;
  dlg.innerHTML='<button type="button" class="adx" aria-label="Close"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14"/></svg></button><div class="adsc"><img alt=""></div>';
  root.appendChild(dlg);
  const sc=dlg.querySelector('.adsc'),big=sc.querySelector('img'),still=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  let im=null,back=null,busy=false;
  const fromInline=()=>{const a=im.getBoundingClientRect(),z=big.getBoundingClientRect();return `translate(${a.left-z.left}px,${a.top-z.top}px) scale(${a.width/z.width})`};
  // pointer opens put focus on the view itself, so no theme focus ring lands on Close (Sab 2026-12-01); keyboard opens focus Close
  function open(src,label,from,ret,key,wide){if(!dlg.showModal){window.open(from.currentSrc||from.src,'_blank','noopener');return}if(dlg.open||busy)return;busy=true;
    im=from;back=ret;dlg.classList.toggle('wide',!!wide);big.src=from.currentSrc||from.src;big.alt=label;dlg.setAttribute('aria-label',label+', enlarged');
    (big.decode?big.decode():Promise.resolve()).catch(()=>{}).then(()=>{busy=false;
      dlg.showModal();(key?dlg.querySelector('.adx'):dlg).focus({preventScroll:true});sc.scrollTop=0;sc.scrollLeft=(sc.scrollWidth-sc.clientWidth)/2;
      if(!still()){big.style.transition='none';big.style.transform=fromInline();im.style.opacity='0';big.getBoundingClientRect();
        big.style.transition=`transform ${AD_T.open}ms ${AD_EASE}`;big.style.transform=''}
      dlg.classList.add('in')})}
  function shut(){if(!dlg.open||busy)return;busy=true;dlg.classList.remove('in');
    const done=()=>{im.style.opacity='';big.style.transition='none';big.style.transform='';dlg.close();busy=false};
    if(still()){setTimeout(done,200);return}
    big.style.transition=`transform ${AD_T.close}ms ${AD_EASE}`;big.style.transform=fromInline();setTimeout(done,AD_T.close)}
  dlg.querySelector('.adx').addEventListener('click',shut);dlg.addEventListener('click',ev=>{if(ev.target===dlg||ev.target===sc)shut()});
  dlg.addEventListener('cancel',ev=>{ev.preventDefault();shut()});dlg.addEventListener('close',()=>{if(back)back.focus({preventScroll:true})});
  // clippings: click, tap, Enter or Space opens the full-screen view; no magnifier (that is only for the ad)
  root.querySelectorAll('.clip img.zm').forEach(c=>{const go=key=>open(c.src,c.alt,c,c,key);
    c.addEventListener('click',()=>go(false));c.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go(true)}})});
  return open}
function wireLens(root,zoom){root.querySelectorAll('.ms.ad').forEach(fig=>{const box=fig.querySelector('.adimg');if(!box)return;const im=box.querySelector('img'),L=box.querySelector('.lens');
  const label=fig.querySelector('figcaption').textContent.trim();
  /* ─────────────────────────────────────────────────────────
   * MAGNIFIER MOTION (Sab 2026-12-01, smoother after Interface Craft)
   *  enter    lens snaps to the pointer, then scales .94 → 1 and fades in (CSS)
   *  move     lens glides after the pointer: critically damped follow, LENS_TAU ms time constant,
   *           one write per animation frame, moved with the GPU-only `translate` property
   *  leave    lens fades and shrinks out (CSS); reduced motion: follows exactly, no glide
   * zoom follows the scan's own detail (2.8x went past the 2029 px file and blurred): one file pixel per screen point, kept between 2x and 4x
   * ───────────────────────────────────────────────────────── */
  const LENS_TAU=55;
  let tx=0,ty=0,x=0,y=0,raf=0,last=0,shown=false,Z=2,r=null;
  const paint=()=>{const d=L.clientWidth/2;L.style.translate=`${x}px ${y}px`;L.style.backgroundPosition=`${d-x*Z}px ${d-y*Z}px`};
  const tick=now=>{const dt=Math.min(64,now-(last||now));last=now;const k=matchMedia('(prefers-reduced-motion:reduce)').matches?1:1-Math.exp(-dt/LENS_TAU);
    x+=(tx-x)*k;y+=(ty-y)*k;paint();if(Math.abs(tx-x)+Math.abs(ty-y)>.2){raf=requestAnimationFrame(tick)}else{x=tx;y=ty;paint();raf=0;last=0}};
  const hide=()=>{shown=false;L.classList.remove('on')};
  const at=(cx,cy)=>{if(!shown){r=im.getBoundingClientRect()}const px=cx-r.left,py=cy-r.top;
    if(px<0||py<0||px>r.width||py>r.height){hide();return}
    tx=px;ty=py;
    if(!shown){Z=Math.min(4,Math.max(2,(im.naturalWidth||r.width*2.4)/r.width));
      L.style.backgroundImage=`url("${im.currentSrc||im.src}")`;L.style.backgroundSize=r.width*Z+'px '+r.height*Z+'px';
      x=tx;y=ty;paint();shown=true;L.classList.add('on');return}
    if(!raf)raf=requestAnimationFrame(tick)};
  box.addEventListener('pointerenter',()=>{shown=false});
  addEventListener('scroll',()=>{if(shown)r=im.getBoundingClientRect()},{passive:true});
  addEventListener('resize',hide);
  box.addEventListener('pointermove',ev=>{if(ev.pointerType!=='touch')at(ev.clientX,ev.clientY)});
  box.addEventListener('pointerleave',hide);
  box.addEventListener('click',()=>{hide();zoom(im.src,label,im,box,false,true)});
  box.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();hide();zoom(im.src,label,im,box,true,true)}})})}
function gapLabel(y){const r=Math.round(y*2)/2;return (r%1?Math.floor(r)+'½':r)+(r>1?' years':' year')}
function build(){
  const tl=document.getElementById('tl');let h='<span class="colh l">Red flags</span><span class="colh r">Rewards</span><span class="rail"><i class="trk"></i></span>',prev=null,ci=0;const plan=[];
  LIST.forEach((e,i)=>{
    if(!e.anchor){
      while(ci<CHAPTERS.length&&e.y>=+CHAPTERS[ci].at){const c=CHAPTERS[ci];h+=`<section class="open" id="c${c.at}" data-k="${plan.length}"><div class="txt"><div class="num">${c.num}</div><p>${nowid(esc(c.sub))}</p></div></section>`;plan.push({t:'open',c:ci});ci++;prev=null}
      prev=e.y}
    // a milestone row with a clipping is a plain gray box with no icon in the rewards column (Sab 2026-11-30, first used for Formosa's 2001
    // Plastics News ad): date, text, the whole image with a magnifier over it, credit, zoom hint
    const adSrc=e.side==='m'?imgSrc(e.ad||(e.clips&&e.clips[0].src)):'';
    if(adSrc){const cr=e.clips&&e.clips[0].cap,t=e.body.replace(/<[^>]+>/g,'').trim();
      // ad mockups (Sab 2026-12-01, build/ad-mockups.js sets FPL_ADV): 1 full-width break, 2 full width with the nearest red flags beside it
      let near='';if(ADV===2){const i=LIST.indexOf(e),bef=LIST.slice(0,i).filter(o=>o.side==='l').slice(-2),aft=LIST.slice(i+1).filter(o=>o.side==='l').slice(0,1),ns=[...bef,...aft];
        near=`<div class="near"><span class="nl">Red flags, ${esc(ns[0].when)} to ${esc(ns[ns.length-1].when)}</span>${ns.map(o=>{const pl=peopleLine(o);return`<div class="mini" style="--c:${CATC[o.cat]};--t:${CATT[o.cat]}"><span class="chip">${glyphHTML(o)}</span><span class="mb"><span class="cd">${esc(o.when)}</span>${pl?`<span class="pp">${pl}</span>`:''}<span class="tx">${plain(o.body)}</span></span></div>`}).join('')}</div>`}
      h+=`<figure class="ms ad${ADV?' v'+ADV:''}" data-k="${plan.length}"><span class="cd">${esc(e.when)}</span><figcaption><p>${nowid(esc(t))}</p></figcaption><div class="adimg" role="button" tabindex="0" aria-label="${esc(t)} View it larger"><img src="${adSrc}" alt=""><i class="lens" aria-hidden="true"></i></div>${cr?`<span class="cap">${esc(cr)}</span>`:''}<span class="adhint" aria-hidden="true"><span class="tp">Tap the ad to enlarge</span></span>${near}</figure>`;plan.push({t:'ms',e});return}
    if(e.side==='m'){h+=`<div class="ms" data-k="${plan.length}"><span class="msd">${esc(e.when)}</span><span class="mst">${nowid(esc(e.body.replace(/<[^>]+>/g,'').trim()))}</span></div>`;plan.push({t:'ms',e});return}
    const [c,cT]=ROLE[e.role==='away'?'away':e.side],st=`--c:var(${c});--cT:var(${cT});--side:${CATC[e.cat]};--sideT:${CATT[e.cat]}${e.side==='r'&&e.role!=='away'?';--w:22%':''}`;
    const g=glyphHTML(e),cnt=countLine(e),pl=peopleLine(e),cl=clipsHTML(e.clips),cls=['card',e.body.length<120&&!cl?'sm':'',e.role==='away'?'away':'',g?'':'nog',cl?'hasclip':''].filter(Boolean).join(' ');
    const inner=`<article class="${cls}">${g?`<div class="glyph" aria-hidden="true">${g}</div>`:''}<div class="tx"><span class="cd">${esc(e.when)}</span>${pl?`<span class="ppl">${pl}</span>`:''}${cnt?`<span class="sr">${cnt}.</span>`:''}${e.body?`<p>${plain(e.body)}</p>`:''}${cutHTML(e)}</div>${cl?`<div class="cl">${cl}</div>`:''}</article>`;
    h+=`<div class="ev ${e.side}" data-k="${plan.length}" style="${st}">${inner}</div><span class="tie${e.role==='away'?' away':''}" data-k="${plan.length}" style="${st}"></span>${e.anchor?'':`<span class="dt" data-k="${plan.length}">${esc(e.when)}</span>`}`;plan.push({t:'ev',e});
  });
  tl.innerHTML=h;
  ITEMS=plan.map((p,k)=>({...p,el:tl.querySelector(`.open[data-k="${k}"],.ev[data-k="${k}"],.gapl[data-k="${k}"],.ms[data-k="${k}"]`),dt:tl.querySelector(`.dt[data-k="${k}"]`),tie:tl.querySelector(`.tie[data-k="${k}"]`),ring:tl.querySelector(`.ring[data-k="${k}"]`)}));
  wireCarousels(tl);
  wireLens(tl,wireZoom(tl));
  tl.querySelectorAll('img').forEach(im=>{if(!im.complete)im.addEventListener('load',later,{once:true})});
  intro();layout();
}
let lt;function later(){clearTimeout(lt);lt=setTimeout(layout,60)}
let GEO={W:0,H:0};
function layout(){
  const tl=document.getElementById('tl'),W=tl.clientWidth;if(!W)return;
  const mob=getComputedStyle(tl).getPropertyValue('--mob').trim()==='1';
  const GUT=mob?0:150,LW=mob?Math.round(W*.86):Math.round((W-GUT)*.5),RW=mob?LW:W-GUT-LW,SX=mob?W/2:LW+GUT/2;
  ITEMS.forEach(it=>{if(it.t==='ev'){const l=it.e.side==='l',w=l?LW:RW;it.el.style.width=w+'px';it.el.style.left=(l?0:W-w)+'px';const cd=it.el.querySelector('.card.hasclip');if(cd)cd.classList.remove('wide')}else if(it.t==='open'){it.el.style.width=W+'px';const t=it.el.firstChild;if(mob){t.style.left='0';t.style.right='0';t.style.width=''}else{t.style.left='';t.style.right=(W-SX+34)+'px';t.style.width=Math.min(LW-20,420)+'px'}}});
  ITEMS.forEach(it=>{it.h=it.t==='open'?it.el.firstChild.offsetHeight:it.el.offsetHeight});
  const ch=tl.querySelectorAll('.colh');ch[0].style.left='0';ch[0].style.width=(mob?W/2:LW)+'px';ch[1].style.left=(mob?W/2:LW+GUT)+'px';ch[1].style.width=(mob?W/2:RW)+'px';ch[1].style.textAlign=mob?'right':'left';
  let bL=24,bR=24,last=-1e9,first=true;
  ITEMS.forEach(it=>{
    if(it.t==='open'){const y=Math.max(bL,bR)+(first?24:72);first=false;it.el.style.top=y+'px';
      if(mob){it.mark=y+14;it.el.firstChild.style.top='34px';bL=bR=y+34+it.h+16}
      else{it.mark=y+28;it.el.firstChild.style.top='0';bL=bR=y+Math.max(56,it.h)+28}
      last=it.mark}
    else if(it.t==='ms'&&it.el.classList.contains('ad')){const y=Math.max(bL,bR)+56;it.el.style.left=(ADV?0:W-RW)+'px';it.el.style.width=(ADV?W:RW)+'px';it.el.style.paddingLeft=it.el.style.paddingRight='';if(ADV===1&&!mob){it.el.style.setProperty('--so',Math.round(SX-W/2)+'px');it.el.style.setProperty('--tw',Math.round(Math.min(620,2*(Math.min(SX,W-SX)-24)))+'px')}else{it.el.style.removeProperty('--so');it.el.style.removeProperty('--tw')}it.el.style.top=y+'px';it.h=it.el.offsetHeight;it.mark=y+8;bL=bR=y+it.h+16;last=y+it.h-40}
    else if(it.t==='ms'){const y=Math.max(bL,bR)+(last<0?24:40);it.el.style.left=SX+'px';it.el.style.top=y+'px';it.mark=y+8;bL=bR=y+it.h+4;last=y+it.h-40}
    else if(it.t==='gap'){const y=Math.max(bL,bR)+34;it.mark=y;it.el.style.left=SX+'px';it.el.style.top=y+'px';bL=bR=y+30;last=y}
    else{const l=it.e.side==='l';let d,top;
      if(it.e.anchor){const A=ITEMS.find(x=>x.e===it.e.anchor);
        if(mob){top=Math.max(bL,bR)+12;bL=bR=top+it.h}else{top=Math.max(A.top,(l?bL:bR)+16);if(l)bL=top+it.h;else bR=top+it.h}
        d=top+14;it.mark=A.mark;it.top=top;it.el.style.top=top+'px';
        if(mob)it.tie.style.display='none';else{it.tie.style.display='';it.tie.style.top=d+'px';it.tie.style.left=(l?LW:SX)+'px';it.tie.style.width=(l?SX-LW:LW+GUT-SX)+'px'}
        return}
      if(mob){d=Math.max(bL,bR)+44;top=d+20;bL=bR=top+it.h}
      else{d=Math.max(last+44,(l?bL:bR)+46);top=d-14;if(l)bL=top+it.h;else bR=top+it.h}
      it.mark=d;it.top=top;last=d;it.el.style.top=top+'px';it.dt.style.left=SX+'px';it.dt.style.top=d+'px';
      if(mob)it.tie.style.display='none';else{it.tie.style.display='';it.tie.style.top=d+'px';it.tie.style.left=(l?LW:SX)+'px';it.tie.style.width=(l?SX-LW:LW+GUT-SX)+'px'}}
  });
  const H=Math.max(bL,bR)+10;tl.style.height=H+'px';
  const rail=tl.querySelector('.rail');rail.style.left=SX+'px';rail.style.height=H+'px';
  // tracker (Sab 2026-11-30): its reward half (units built, tax incentives) starts where the Rewards cards start
  // tracker lines up with the timeline (Sab 2026-12-01): its text starts at the cards' outer edges (side padding = gap to the timeline),
  // and the right column (units built / expanded over Economic incentives) starts at the Rewards cards on desktop, at the spine on narrow screens
  {const tk=document.getElementById('tick'),a=tk.getBoundingClientRect(),b=tl.getBoundingClientRect(),pl=Math.max(0,Math.round(b.left-a.left)),pr=Math.max(0,Math.round(a.right-b.right));
   tk.style.paddingLeft=pl+'px';tk.style.paddingRight=pr+'px';
   // decade menu too (Sab 2026-12-01): the first decade's text starts at the cards' left edge (the pill reaches a button's padding past it)
   const dn=document.getElementById('dec'),bi=dn&&dn.parentElement;if(bi){const c=bi.getBoundingClientRect(),bp=parseFloat(getComputedStyle(dn.querySelector('button')).paddingLeft)||0;bi.style.paddingLeft=Math.max(0,Math.round(b.left-c.left))+'px';dn.style.marginLeft=-bp+'px';bi.style.paddingRight=Math.max(0,Math.round(c.right-b.right))+'px'}tk.style.setProperty('--rx',Math.max(0,Math.round(b.left+(mob?SX:LW+GUT)-a.left-pl))+'px')}
  GEO={W,H,SX,GUT,LW,mob};update();
}

// Timeline tally (client mockups 2026-11-19): a running count of the events this timeline shows, not an exhaustive record.
// Two rows (Sab 2026-11-20): counts as numbers, dollars as bars; earlier text, aggregated and detailed versions are in dist/archive/formosa-ledger.html.
const SEEN=new Set();
// tax incentives: reward rows that mention tax or the state's Jobs Energy Technology program; dollars from the amount column (reporters to fill)
const isTax=e=>e.side==='r'&&(e.abate>0||(!e.permit&&e.enf!=='cut'&&/\btax\b|Jobs Energy Technology/i.test(e.body)));
// penalty actually left standing: a fine's cut amount when its pair has one, otherwise the fine
const CUTOF=new Map();LIST.forEach(e=>{if(e.enf==='cut'&&e.amt&&e.pair){const f=LIST.find(o=>o!==e&&o.pair===e.pair);if(f)CUTOF.set(f,e)}});
// Point Comfort only (reporters 2026-11-24): rows with a location (other Formosa plants) show on the timeline but are not counted
function tallyOf(S){const t={acc:0,fire:0,chem:0,ppl:0,enf:0,pen:0,units:0,tax:0,taxAmt:0};
  [...S].filter(e=>!e.where&&e.side!=='m').forEach(e=>{if(e.side==='l'){if(e.fire||e.spill||e.oacc||e.dd||e.inj)t.acc+=Math.max(1,e.nrel);else if(e.nrel>0)t.acc+=e.nrel;/* enforcement rows that mention accidental releases: num_release counts even with chem_release 0 (Sab 2026-12-01, e.g. 2026-03, 2026-04) */if(e.cat==='fire'&&(e.fire||e.dd||e.inj))t.fire++;if(e.cat==='chem')t.chem++;t.ppl+=e.dd+e.inj;
      if(e.enf==='cite'){t.enf++;const c=CUTOF.get(e);t.pen+=c?c.amt:e.amt}}
    else{t.units+=e.units;/* units built or expanded = sum of num_units on reward rows (Sab 2026-12-01: the count of construction permits undercut the activity at the plant) */if(isTax(e)){t.tax++;t.taxAmt+=e.abate||e.amt||0}if(e.len&&e.amt&&![...CUTOF.values()].includes(e))t.pen+=e.amt}});return t}
// tax incentives come from the sheet's abatement_amount (the $300 million placeholder was removed 2026-11-30)
const TALLYALL=tallyOf(LIST);
// two rows (Sab 2026-11-20): three counts as plain numbers, then penalties and tax incentives as bars on one shared dollar scale
function renderTally(lastE){const tk=document.getElementById('tick'),A=TALLYALL,t=tallyOf(SEEN),mm=Math.max(A.pen,A.taxAmt),thru=lastE?', through '+(lastE.anchor||lastE).when.split(' – ').pop():'';
  const n=(cls,v,l)=>`<div class="tn ${cls}"><b>${v}</b><span>${l}</span></div>`;
  // bars share one pixel scale (--bw on #tick, Sab 2026-12-01: the tax number ran off the edge and the two columns drew different scales): the longest bar fits the narrower column with room left for the final total
  const bar=(cls,l,v,txt)=>`<div class="tm ${cls}"><span class="tl1">${l}</span><span class="tb"><i style="width:calc(var(--bw,0px) * ${mm?Math.max(v?.012:0,v/mm):0})"></i><span class="tv">${txt}</span></span></div>`;
  // tracker dollars (Sab 2026-12-01, final): millions always to two decimals (e.g. $8.52 million, $100.00 million; Sab 2026-12-01); full dollars under $1 million.
  // 23 of the 25 fines move the total; only December 1998 ($6,000) and September 2013 ($7,000) don't. One decimal hid 8, three hid none but read as too much.
  const usd=v=>v>=1e6?'$'+(Math.round(v/1e4)/100).toFixed(2)+' million':'$'+Math.round(v).toLocaleString('en-US');
  const taxTxt=t.taxAmt?usd(t.taxAmt):t.tax?'amount to come':'$0';
  tk.innerHTML=`<div class="th"><span class="tt">Timeline Tracker</span><span class="y">counts only the events shown here</span></div><div class="tnum"><div class="tg">${n('p',t.acc,t.acc===1?'accident + release':'accidents + releases')}${n('p',t.ppl,t.ppl===1?'person harmed':'people harmed')}</div>${n('g',t.units,t.units===1?'unit built / expanded':'units built / expanded')}</div><div class="tmoney">${bar('k','Penalties',t.pen,usd(t.pen))}${bar('g','Economic incentives',t.taxAmt,taxTxt)}</div>`;
  {const tvs=[...tk.querySelectorAll('.tm .tv')];if(tvs.length){const now=tvs.map(v=>v.textContent),fin=[usd(A.pen),usd(A.taxAmt)];let fw=0;tvs.forEach(v=>{fin.forEach(f=>{v.textContent=f;fw=Math.max(fw,v.getBoundingClientRect().width)})});tvs.forEach((v,i)=>v.textContent=now[i]);tk.style.setProperty('--tbmin',Math.ceil(fw+10+80)+'px');tk.classList.remove('stk');if([...tk.querySelectorAll('.tm')].some(m=>m.querySelector('.tb').offsetTop>m.querySelector('.tl1').offsetTop+4))tk.classList.add('stk');const tbs=[...tk.querySelectorAll('.tm .tb')],under=getComputedStyle(tbs[0]).flexDirection==='column-reverse',av=Math.min(...tbs.map(b=>b.clientWidth))-(under?0:fw+8+2);tk.style.setProperty('--bw',Math.max(0,Math.floor(av))+'px')}}
  tk.setAttribute('aria-label',`Timeline Tracker, counting only the events shown in this timeline${thru}: ${t.acc} accidents and releases, ${t.ppl} people harmed, ${t.units} units built or expanded, ${usd(t.pen)} in penalties, economic incentives ${taxTxt}`)}
function intro(){
  const dec=document.getElementById('dec');
  dec.innerHTML=CHAPTERS.map((c,i)=>`<button data-c="${i}">${c.label}</button>`).join('')+`<span class="hl" aria-hidden="true">${CHAPTERS.map(c=>`<span>${c.label}</span>`).join('')}</span>`;
  // a click sends the tab straight to its decade and holds it there while the page scrolls, instead of stepping through every decade on the way
  const free=()=>{decLock=-1;update()};
  dec.querySelectorAll('button').forEach(b=>b.onclick=()=>{const i=+b.dataset.c,rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
    decLock=i;setDec(i);clearTimeout(decT);decT=setTimeout(free,1500);
    addEventListener('scrollend',()=>{clearTimeout(decT);decT=setTimeout(free,80)},{once:true});
    document.getElementById('c'+CHAPTERS[i].at).scrollIntoView({behavior:rm?'auto':'smooth'})});
  ['wheel','touchstart','keydown'].forEach(t=>addEventListener(t,()=>{if(decLock>=0){clearTimeout(decT);free()}},{passive:true}));
}
let decLock=-1,decT=0,decAt=-1,decW=0;
function setDec(i){
  const dec=document.getElementById('dec'),hl=dec.querySelector('.hl'),bs=dec.querySelectorAll('button'),b=bs[i];if(!b||!hl)return;
  const W=hl.offsetWidth;if(i===decAt&&W===decW)return;
  const first=decAt<0;decAt=i;decW=W;
  hl.style.clipPath=`inset(0 ${W-b.offsetLeft-b.offsetWidth}px 0 ${b.offsetLeft}px round 999px)`;
  if(first)requestAnimationFrame(()=>requestAnimationFrame(()=>hl.classList.add('go')));
  bs.forEach((x,k)=>x.setAttribute('aria-current',k===i));
  // phones: keep the current decade in view inside the menu strip
  if(dec.scrollWidth>dec.clientWidth){const l=b.offsetLeft,r=l+b.offsetWidth;if(l<dec.scrollLeft||r>dec.scrollLeft+dec.clientWidth)dec.scrollTo({left:l-(dec.clientWidth-b.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
}
function wireCarousels(root){root.querySelectorAll('.car').forEach(c=>{const t=c.querySelector('.track'),n=t.children.length,ct=c.querySelector('.ct'),pv=c.querySelector('.pv'),nx=c.querySelector('.nx');const idx=()=>Math.round(t.scrollLeft/t.clientWidth),sync=()=>{const i=idx();ct.textContent=(i+1)+' of '+n;pv.disabled=i===0;nx.disabled=i===n-1};pv.onclick=()=>t.scrollTo({left:(idx()-1)*t.clientWidth,behavior:'smooth'});nx.onclick=()=>t.scrollTo({left:(idx()+1)*t.clientWidth,behavior:'smooth'});t.addEventListener('scroll',()=>requestAnimationFrame(sync),{passive:true});sync()})}
function update(){
  const tl=document.getElementById('tl');if(!ITEMS.length)return;const Y=innerHeight*.55-tl.getBoundingClientRect().top;
  let lastE=null,cur=0,ci=0;SEEN.clear();
  ITEMS.forEach(it=>{const on=it.mark<=Y;it.el.classList.toggle('on',on);if(it.dt)it.dt.classList.toggle('on',on);if(it.tie)it.tie.classList.toggle('on',on);
    if(it.t==='open'){if(on)cur=ci;ci++}
    if(on&&it.t==='ev'){lastE=it.e;SEEN.add(it.e)}});
  setDec(decLock>=0?decLock:cur);
  renderTally(lastE);
}
let raf=0;addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;update()})},{passive:true});
let lastW=0;new ResizeObserver(()=>{const w=document.getElementById('tl').clientWidth;if(w!==lastW){lastW=w;later()}}).observe(document.getElementById('tl'));
build();
if(document.fonts)document.fonts.ready.then(layout);
