
function rng(s){return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function knock(x,w,h,amt,seed){const R=rng(seed);x.save();x.globalCompositeOperation='destination-out';for(let i=0;i<w*h*amt;i++){x.globalAlpha=.25+.75*R();const s=R()<.85?.8:1.6;x.fillRect(R()*w,R()*h,s,s)}x.restore()}
function mk(w,h,draw){const d=2,c=document.createElement('canvas');c.width=w*d;c.height=h*d;const x=c.getContext('2d');x.scale(d,d);draw(x,w,h);c._w=w;c._h=h;return c}
const img=(c)=>`<img src="${c.toDataURL()}" width="${c._w}" height="${c._h}" alt="">`;
