<script>
const PALS=[
 ['','Tints'],
 ['edge','Solid edge'],
 ['outplac','Outlined + placards'],
 ['ledger','Ledger']];
function setPal(i){const R=document.documentElement;if(PALS[i][0])R.dataset.pal=PALS[i][0];else delete R.dataset.pal;
 document.querySelectorAll('#pal button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));const y=scrollY;build();scrollTo(0,y)}
document.getElementById('pal').innerHTML=PALS.map((p,i)=>`<button data-i="${i}">${p[1]}</button>`).join('');
document.querySelectorAll('#pal button').forEach(b=>b.onclick=()=>setPal(+b.dataset.i));
setPal(3);
</script>
