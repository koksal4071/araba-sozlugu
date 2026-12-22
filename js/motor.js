/* Ana sayfadaki motor animasyonu ve başlatma */
'use strict';
/* dört zamanlı motor */
const say=['Emme supabı açık, piston iniyor: temiz hava silindire doluyor.','İki supap da kapalı, piston çıkıyor: hava sıkışıp ısınıyor.','Enjektör püskürtüyor, yakıt tutuşuyor ve piston aşağı itiliyor. Güç burada üretilir.','Egzoz supabı açık, piston çıkıyor: yanmış gaz türbine gidiyor.'];
const col=['#8cc4ff','#4f9be8','#ff9a3d','#e9806f'];
const isik=[['hava-filtresi','intercooler','gaz-kelebegi','piston'],['piston','krank-mili'],['enjektor','yakit-pompasi','piston','krank-mili'],['turbo','katalizor','piston']];
let ang=7.2,run=!matchMedia('(prefers-reduced-motion:reduce)').matches,last=0,old=-1;
const draw=()=>{
 const k=Math.floor(ang/Math.PI)%4,x=200+22*Math.sin(ang),y=335-22*Math.cos(ang),py=y-Math.sqrt(1e4-(x-200)**2);
 $('pis').setAttribute('transform',`translate(0 ${py})`);$('rod').setAttribute('d',`M200 ${py+14}L${x} ${y}`);
 $('pin').setAttribute('cx',x);$('pin').setAttribute('cy',y);$('gas').setAttribute('height',Math.max(0,py-198));$('gas').setAttribute('fill',col[k]);
 const lift=9*Math.abs(Math.sin(ang));$('vi').setAttribute('transform',`translate(0 ${k==0?lift:0})`);$('ve').setAttribute('transform',`translate(0 ${k==3?lift:0})`);
 $('spray').style.display=k==2&&ang%Math.PI<1.3?'':'none';
 document.querySelectorAll('.fan').forEach((f,i)=>f.setAttribute('transform',`rotate(${ang*90} 345 ${i?210:124})`));
 if(k!=old){old=k;[...$('steps').children].forEach((b,i)=>b.classList.toggle('on',i==k));$('say').textContent=say[k];document.querySelectorAll('#map a').forEach(a=>a.classList.toggle('isik',isik[k].includes(a.getAttribute('href').slice(1))))}
};
const tick=t=>{if(!run)return;ang=(ang+Math.min(50,t-last)*.0013)%(4*Math.PI);last=t;if(page=='ana')draw();requestAnimationFrame(tick)};
const set=()=>{$('play').textContent=run?'Durdur':'Çalıştır';$('map').classList.toggle('off',!run);if(run){last=performance.now();requestAnimationFrame(tick)}};
$('play').onclick=()=>{run=!run;set()};
$('adim').onclick=()=>{run=false;ang=((Math.floor(ang/Math.PI)+1)%4)*Math.PI+1;set();draw()};
draw();set();
vakaCiz();go();bak();dilKoy(hafiza.get('dil','tr'));
