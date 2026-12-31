const g=document.getElementById('geser'),b=document.getElementById('balok'),n=document.getElementById('nilai'),s=document.getElementById('status');
function upd(){const d=+g.value;n.textContent=d;b.textContent=d+' kg/m³';
b.style.top=(d>1000?58:d===1000?30:26-(1-d/1000)*40)+'%';
s.textContent='Balok '+(d<1000?'Terapung':d===1000?'Melayang':'Tenggelam');}
g.addEventListener('input',upd);upd();
