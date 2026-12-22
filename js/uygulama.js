/* Sayfa geçişi, arama, test, hesaplayıcılar ve kart düğmeleri */
'use strict';
const chapters=[[1,'Motor ve hava-yakıt hattı'],[2,'Aktarma ve çekiş organları'],[3,'Soğutma ve yağlama'],[4,'Yürüyen aksam, gövde ve kurtarma'],[5,'Elektrik ve ilk çalıştırma'],[6,'Hibrit ve elektrikli araç']];
groups.forEach(g=>g[4]??=1);
const syms=[['siyah','Siyah duman'],['mavi','Mavi duman'],['beyaz','Beyaz duman'],['cekis','Çekiş düşüklüğü'],['zor','Zor çalışma'],['titreme','Titreme, tekleme'],['hararet','Hararet'],['ses','Anormal ses'],['koku','Yanık kokusu'],['sizinti','Yağ veya su kaçağı'],['yalpa','Yalpalama, yana çekme']];
const shift={'yakit-filtresi':-28,piston:-48,triger:-29,buji:9};
const norm=t=>t.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
const sec=c=>groups.filter(g=>g[4]==c).map(g=>`<section class="grp" id="grup-${g[0]}" style="--c:${g[3]}"><div class="w"><h3>${g[1]}</h3><p>${g[2]}</p><div class="cards">${d.filter(x=>x[1]==g[0]).map(x=>`<article id="${x[0]}"><div class="pic"><svg viewBox="0 0 300 180" role="img" aria-label="${x[2]} çizimi"><g transform="translate(${shift[x[0]]||0} 0)">${x[10]}</g></svg></div><h4>${x[2]}</h4><p class="en" lang="en">${x[3]}</p><p>${x[4]}</p><details class="ayr"><summary>Nasıl çalışır, arızası ne?</summary><dl><div><dt>Nasıl çalışır</dt><dd>${x[5]}</dd></div><div><dt>Parçaları</dt><dd>${x[6]}</dd></div><div><dt>Arızalanınca</dt><dd>${x[7]}</dd></div>${x[8]?`<div><dt>Sık görülen kod</dt><dd>${x[8]}</dd></div>`:''}</dl>${kay(x[0])?`<p class="src">Kaynak: ${kay(x[0])}</p>`:''}</details></article>`).join('')}</div></div></section>`).join('');
$('list').innerHTML=chapters.map(c=>`<div class="chap" id="bolum-${c[0]}"><div class="bar"><div class="w"><h2>${c[0]}. ${c[1]} <small></small></h2></div></div>${sec(c[0])}</div>`).join('');
$('yok').innerHTML='<b>Henüz kaynağa bağlanmayan kartlar:</b> '+d.filter(x=>!kay(x[0])).map(x=>`<a href="#${x[0]}">${x[2]}</a>`).join(', ')+'.';
const idx=d.map(x=>norm(x.slice(2,9).join(' ')+' '+usta.filter(u=>u[2]==x[0]).map(u=>u[0]).join(' ')));
let st={q:'',c:'',g:'',b:''};
const btn=(k,v,t)=>`<button type="button" data-k="${k}" data-v="${v}">${t}</button>`;
let page='ana',ilk=1,dil='tr';
const gc=Object.fromEntries(groups.map(g=>[g[0],''+g[4]]));
$('bs').innerHTML+=syms.map(y=>btn('b',y[0],y[1])).join('');
const sayfalar=chapters.flatMap(c=>groups.filter(g=>g[4]==c[0]));
const show=()=>{
 const A=page=='ara',w=norm(st.q).split(/\s+/).filter(Boolean),dolu=w.length||st.b;let n=0;
 d.forEach((x,i)=>{const ok=A?dolu&&(!st.b||st.b.split(' ').every(k=>x[9].split(' ').includes(k)))&&w.every(k=>idx[i].includes(k)):x[1]==st.g;$(x[0]).hidden=!ok;if(ok)n++});
 groups.forEach(g=>$('grup-'+g[0]).hidden=!d.some(x=>x[1]==g[0]&&!$(x[0]).hidden));
 chapters.forEach(c=>{const e=$('bolum-'+c[0]);e.querySelector('small').textContent=d.filter(x=>gc[x[1]]==c[0]&&!$(x[0]).hidden).length+' parça';e.hidden=!groups.some(g=>g[4]==c[0]&&!$('grup-'+g[0]).hidden)});
 $('sil').hidden=!dolu;
 document.querySelectorAll('.row button').forEach(b=>b.setAttribute('aria-pressed',st.b.split(' ').includes(b.dataset.v)));
 sigdir();$('n').textContent=!dolu?'Bir kelime yaz veya belirti seç; 119 parçanın hepsinde aranır.'.replace('119',d.length):n?n+' terim bulundu':'Eşleşen terim yok. Daha kısa bir kelime dene veya seçili belirtiyi kaldır.';
};
$('sil').onclick=()=>{st.q=st.b='';$('q').value='';show();$('q').focus()};
$('q').oninput=e=>{st.q=e.target.value;show()};
document.querySelectorAll('.row').forEach(r=>r.onclick=e=>{const b=e.target.closest('button');if(!b)return;const{k,v}=b.dataset;{const l=st.b.split(' ').filter(Boolean);st.b=(l.includes(v)?l.filter(i=>i!=v):[...l,v]).join(' ')}show()});
/* Sayfalar: adresteki #ad hangi sayfanın açılacağını söyler */
const araclar=['vaka','test','rehber','lambalar','hesap','usta','kaynaklar','ara'],konum={};let tikla=0,simdi='';
$('icin').innerHTML=chapters.map(c=>`<div><h3><a href="#bolum-${c[0]}">${c[0]}. ${c[1]}</a></h3><p>${groups.filter(g=>g[4]==c[0]).map(g=>`<a href="#grup-${g[0]}">${g[1]}</a>`).join(' ')}</p></div>`).join('');
const ortala=(k,e)=>{if(e)k.scrollLeft=e.offsetLeft-k.offsetLeft-(k.clientWidth-e.offsetWidth)/2};
const go=()=>{const h=location.hash.slice(1),x=d.find(z=>z[0]==h),el=h?$(h):null,ait=el?.closest('#vaka,#test,#rehber,#lambalar,#hesap,#usta,#kaynaklar,#ara');let hedef=null;
 let g=x?x[1]:h.startsWith('grup-')?h.slice(5):h.startsWith('bolum-')?groups.find(z=>'bolum-'+z[4]==h)?.[0]:'';
 if(g&&!gc[g])g='';
 if(g){page='bolum';st.g=g;if(x)hedef=el}else if(ait){page=ait.id;if(ait!=el)hedef=el}else page='ana';
 document.body.dataset.p=page;
 ['ana','ozet'].forEach(i=>$(i).hidden=page!='ana');araclar.forEach(i=>$(i).hidden=page!=i);
 $('bas').hidden=$('gec').hidden=page!='bolum';$('list').hidden=page!='bolum'&&page!='ara';
 if(page=='bolum'){const c=chapters.find(c=>c[0]==gc[g]),i=sayfalar.findIndex(z=>z[0]==g),o=sayfalar[i-1],s=sayfalar[i+1];
  $('bad').innerHTML=`${c[0]}. ${c[1]} <small>Sayfa ${i+1} / ${sayfalar.length}</small>`;
  $('btab').innerHTML=chapters.map(z=>`<a href="#bolum-${z[0]}" ${z==c?'aria-current="true"':''}>${z[0]}. ${z[1]}</a>`).join('');
  $('gtab').innerHTML=sayfalar.filter(z=>z[4]==c[0]).map(z=>`<a href="#grup-${z[0]}" ${z[0]==g?'aria-current="page"':''}>${z[1]} (${d.filter(k=>k[1]==z[0]).length})</a>`).join('');
  $('gec').innerHTML=(o?`<a href="#grup-${o[0]}"><small>Önceki sayfa</small>${o[1]}</a>`:'<span></span>')+`<span>${i+1} / ${sayfalar.length}</span>`+(s?`<a href="#grup-${s[0]}"><small>Sonraki sayfa</small>${s[1]}</a>`:'<span></span>');
  ortala($('btab'),$('btab').querySelector('[aria-current]'))}
 show();const m=page=='bolum'?'bolum-1':page;$('menu').querySelectorAll('a').forEach(a=>{const v=a.getAttribute('href')=='#'+m;v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');if(v)ortala(a.parentNode,a)});
 if(x)el.querySelector('.ayr').open=true;
 if(!tikla&&!ilk&&konum[h]!=null)scrollTo(0,konum[h]);else if(hedef)hedef.scrollIntoView();else scrollTo(0,0);
 if(tikla&&!hedef){const b=(page=='ana'?$('ana'):page=='bolum'?$('bas'):$(page)).querySelector('h1,h2');b.tabIndex=-1;b.focus({preventScroll:true})}
 simdi=h;tikla=ilk=0};
addEventListener('hashchange',go);
addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;konum[simdi]=scrollY;tikla=1;if(a.getAttribute('href')==location.hash){e.preventDefault();go()}});
$('hizli').onsubmit=e=>{e.preventDefault();st.q=$('hq').value;st.b='';$('q').value=st.q;tikla=1;konum[simdi]=scrollY;location.hash='ara'};

/* Gösterge lambaları ve usta dili */
const ic=(l,b=48)=>`<svg viewBox="0 0 ${b} 48" aria-hidden="true">${l[6]}</svg>`,LR={k:['Kırmızı: dur','Güvenli yerde dur ve nedenine bak. Yağ, hararet ve fren lambasında sorun çözülmeden araç sürülmez.'],s:['Sarı: ilgilen','Araç gider ama ertelenmez. Motor lambası yanıp sönüyorsa durum ciddidir.'],y:['Yeşil ve mavi: bilgi','Bir sistemin açık olduğunu gösterir.']};
$('lambalar').querySelector('.w').innerHTML+=Object.entries(LR).map(([k,v])=>`<h3 class="lh ${k}">${v[0]}</h3><p>${v[1]}</p><ul class="lamps">${lamps.filter(l=>l[1]==k||k=='y'&&l[1]=='m').map(l=>`<li id="${l[0]}"><span class="ic ${l[1]}">${ic(l)}</span><div><b>${l[2]}</b><p>${l[3]}</p><p>${l[4]}${l[5]?` <a href="#${l[5]}">İlgili kart</a>`:''}</p></div></li>`).join('')}</ul>`).join('');
$('usta').querySelector('dl').innerHTML=[...usta].sort((a,b)=>a[0].localeCompare(b[0],'tr')).map(u=>`<div><dt data-tr><a href="#${u[2]}">${u[0]}</a></dt><dd>${u[1]}</dd></div>`).join('');

/* Test modu */
const hafiza={get(k,v){try{return JSON.parse(localStorage.getItem('oto-'+k))??v}catch{return v}},set(k,v){try{localStorage.setItem('oto-'+k,JSON.stringify(v))}catch{}}};
const gunNo=t=>{const g=new Date(t);return Math.floor(Date.UTC(g.getFullYear(),g.getMonth(),g.getDate())/864e5)};
const cizimsiz='volt-amper-ohm seri-paralel kisa-devre gerilim-dusumu fren-hidroligi motor-freni hibrit-turleri rejeneratif-fren antifriz'.split(' ');
const kd=Object.fromEntries(d.map(x=>[x[0],x]));
const modlar=[['gun','Günün testi'],['parca','Parçayı tanı'],['gorev','Görevden bul'],['lamba','Gösterge lambası'],['usta','Usta dili'],['yanlis','Yanlışlarım']];
let yanlis=hafiza.get('yanlis',[]);if(!Array.isArray(yanlis))yanlis=[];
let mod='gun',tur=null;
const adVar=x=>{const g=norm(x[4]);return norm(x[2]).split(/[^a-z0-9]+/).some(w=>w.length>3&&g.includes(w.slice(0,5)))};
const havuz={parca:()=>d.filter(x=>!cizimsiz.includes(x[0])).map(x=>'parca:'+x[0]),gorev:()=>d.filter(x=>!adVar(x)).map(x=>'gorev:'+x[0]),lamba:()=>lamps.map(l=>'lamba:'+l[0]),usta:()=>usta.map(u=>'usta:'+u[0])};
const hepsi=new Set(Object.values(havuz).flatMap(f=>f()));yanlis=yanlis.filter(k=>hepsi.has(k));
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const kar=(a,r)=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const soru=(k,r)=>{const i=k.indexOf(':'),t=k.slice(0,i),id=k.slice(i+1);
 if(t=='lamba'){const l=lamps.find(l=>l[0]==id);return{k,b:'Bu lamba neyi anlatır?',g:`<span class="ic ${l[1]}">${ic(l)}</span>`,a:l[2],y:kar(lamps.filter(o=>o!=l),r).slice(0,3).map(o=>o[2]),n:`<span>${l[3]}</span> <span>${l[4]}</span>`,h:l[0]}}
 if(t=='usta'){const u=usta.find(u=>u[0]==id);return{k,b:`Usta "${u[0]}" derse ne demek ister?`,g:'',a:u[1],y:kar(usta.filter(o=>o!=u&&o[2]!=u[2]),r).slice(0,3).map(o=>o[1]),n:`<span>${kd[u[2]][2]}</span>: <span>${kd[u[2]][4]}</span>`,h:u[2]}}
 const x=kd[id],o=d.filter(z=>z!=x),ay=kar(o.filter(z=>z[1]==x[1]),r),bo=kar(o.filter(z=>z[1]!=x[1]&&gc[z[1]]==gc[x[1]]),r);
 return{k,b:t=='parca'?'Bu parça hangisi?':'Bu hangi parçanın işi?',g:t=='parca'?`<div class="pic gizli" style="--c:${groups.find(g=>g[0]==x[1])[3]}"><svg viewBox="0 0 300 180" role="img" aria-label="Adı sorulan parçanın çizimi"><g transform="translate(${shift[x[0]]||0} 0)">${x[10]}</g></svg></div>`:`<blockquote>${x[4]}</blockquote>`,a:x[2],y:[...ay.slice(0,2),...bo,...ay.slice(2)].slice(0,3).map(z=>z[2]),n:t=='parca'?x[4]:x[5],h:x[0]}};
const basla=l=>{let r=Math.random,s;
 if(l)s=kar(l,r);
 else if(mod=='gun'){r=rng(gunNo(Date.now()));s=[['parca',4],['gorev',2],['lamba',2],['usta',2]].flatMap(([t,n])=>kar(havuz[t](),r).slice(0,n));s=kar(s,r)}
 else if(mod=='yanlis')s=kar(yanlis,r).slice(0,10);
 else{const b=$('tb').value;s=kar(havuz[mod]().filter(k=>!b||mod=='lamba'||mod=='usta'||gc[kd[k.slice(k.indexOf(':')+1)][1]]==b),r).slice(0,10)}
 tur={s:s.map(k=>soru(k,r)).map(q=>({...q,o:kar([q.a,...q.y],r)})),i:0,p:0,y:[],gun:!l&&mod=='gun'};sor(1)};
const sor=f=>{const q=tur.s[tur.i];$('oyun').innerHTML=`<div class="ust"><span>Soru ${tur.i+1} / ${tur.s.length}</span><span>Doğru: ${tur.p}</span></div><div class="cub"><i style="width:${tur.i/tur.s.length*100}%"></i></div><h3 tabindex="-1">${q.b}</h3><div class="iki"><div class="gor">${q.g}</div><div class="sec">${q.o.map(o=>`<button type="button">${o}</button>`).join('')}</div></div><div id="cvp" aria-live="polite"></div>`;
 $('oyun').hidden=false;$('kur').hidden=true;
 $('oyun').querySelectorAll('.sec button').forEach((b,j)=>b.onclick=()=>cevap(q,j));
 if(f)$('oyun').querySelector('h3').focus()};
const cevap=(q,j)=>{const ok=q.o[j]==q.a;if(ok)tur.p++;else tur.y.push(q);
 yanlis=yanlis.filter(k=>k!=q.k);if(!ok)yanlis.push(q.k);hafiza.set('yanlis',yanlis);
 $('oyun').querySelectorAll('.sec button').forEach((b,i)=>{b.disabled=true;if(q.o[i]==q.a){b.className='dogru';b.textContent='✓ '+q.o[i]}else if(i==j){b.className='hata';b.textContent='✗ '+q.o[i]}});
 $('oyun').querySelector('.gizli')?.classList.remove('gizli');sigdir();
 $('cvp').innerHTML=`<p><b>${ok?'Doğru.':'Yanlış. Doğrusu: '+q.a+(/[.!]$/.test(q.a)?'':'.')}</b> ${q.n}</p><button type="button" class="ana">${tur.i+1<tur.s.length?'Sonraki soru':'Sonucu gör'}</button>`;
 const n=$('cvp').querySelector('button');n.onclick=()=>{tur.i++;tur.i<tur.s.length?sor(1):son()};n.focus({preventScroll:true});n.scrollIntoView({block:'nearest'})};
const son=()=>{const n=tur.s.length,p=tur.p;let ek='';
 if(tur.gun){const b=gunNo(Date.now()),e=hafiza.get('seri',{g:0,n:0}),y=e.g==b?e:{g:b,n:e.g==b-1?e.n+1:1};hafiza.set('seri',y);if(y.n>1)ek=` ${y.n} gündür aralıksız çözüyorsun.`}
 $('oyun').innerHTML=`<h3 tabindex="-1">${n} soruda ${p} doğru</h3><p>${p==n?'Hepsi doğru.':p>=n*.7?'İyi gidiyorsun, aşağıdakilere bir daha bak.':'Aşağıdaki kartları okuyup yeniden dene.'} <span>${ek}</span></p>${tur.y.length?`<ul class="tekrar">${tur.y.map(q=>`<li><a href="#${q.h}">${q.k.startsWith('usta')?q.k.slice(5):q.a}</a></li>`).join('')}</ul>`:''}<div class="alt">${tur.y.length?'<button type="button" class="ana" id="tk">Yanlışları tekrar sor</button>':''}<button type="button" id="yn">Yeni test seç</button></div>`;
 const y=tur.y.map(q=>q.k);if($('tk'))$('tk').onclick=()=>basla(y);$('yn').onclick=()=>{$('oyun').hidden=true;kurCiz();$('kur').hidden=false;$('git').focus()};$('oyun').querySelector('h3').focus()};
const ack={gun:'Her gün yeni 10 soru: parça, görev, lamba ve usta sözü karışık.',parca:'Yazıları silinmiş çizimi gör, parçanın adını bul. Cevaptan sonra etiketler görünür.',gorev:'Parçanın ne iş yaptığını oku, adını bul.',lamba:'Göstergedeki simgenin anlamını bul.',usta:'Sanayide duyduğun sözün anlamını bul.',yanlis:'Yanlış bildiklerin burada birikir, doğru bilince listeden çıkar.'};
const kurCiz=()=>{if(mod=='yanlis'&&!yanlis.length)mod='gun';$('modlar').innerHTML=modlar.map(m=>`<button type="button" data-m="${m[0]}" aria-pressed="${m[0]==mod}" ${m[0]=='yanlis'&&!yanlis.length?'disabled':''}>${m[1]}${m[0]=='yanlis'?` (${yanlis.length})`:''}</button>`).join('');$('acik').textContent=ack[mod];$('tbk').hidden=mod!='parca'&&mod!='gorev'};
$('tb').innerHTML='<option value="">Bütün bölümler</option>'+chapters.map(c=>`<option value="${c[0]}">${c[0]}. ${c[1]}</option>`).join('');
$('modlar').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){mod=b.dataset.m;kurCiz();$('modlar').querySelector(`[data-m=${mod}]`).focus()}};
$('git').onclick=()=>basla();kurCiz();

/* Arıza rehberi, hesaplayıcılar, kart araçları */
$('rehber').querySelector('.liste').innerHTML=rehber.map(a=>`<details><summary>${a[0]}${a[1]?`<span>${a[1]}</span>`:''}</summary><ol>${a[2].map(s=>`<li><b><a href="#${s[2]}">${s[0]}</a></b><p>${s[1]}</p></li>`).join('')}</ol></details>`).join('');
const eskiH=hafiza.get('hesap',{});
$('hesap').querySelector('.kutular').innerHTML=hesap.map(h=>`<form id="h-${h[0]}"><h3>${h[1]}</h3><p>${h[2]}</p><div class="alanlar">${h[3].map(f=>{const i=`h-${h[0]}-${f[0]}`;return`<label for="${i}"><span>${f[1]}</span>${Array.isArray(f[3])?`<select id="${i}">${f[3].map(o=>`<option value="${o[0]}">${o[1]}</option>`).join('')}</select>`:`<span class="gir"><input id="${i}" type="text" autocomplete="off" ${/^[\d,]+$/.test(f[3])?'inputmode="decimal"':''} value="${f[3]}">${f[2]?`<i>${f[2]}</i>`:''}</span>`}</label>`}).join('')}</div><output id="o-${h[0]}"></output>${h[5]?`<p class="for">${h[5]}</p>`:''}<p class="for"><a href="#${h[6]}">İlgili kart: ${kd[h[6]][2]}</a></p></form>`).join('');
const sayi=t=>{t=String(t).trim().replace(/\s/g,'').replace(',','.');return t===''?NaN:Number(t)};
const hesapla=h=>{const v={};h[3].forEach(f=>{const e=$(`h-${h[0]}-${f[0]}`).value;v[f[0]]=Array.isArray(f[3])||!/^[\d,]+$/.test(f[3])?e:sayi(e)});
 const o=$('o-'+h[0]);try{const s=h[4](v).filter(Boolean);o.className='';o.innerHTML=s.map((r,i)=>`<div class="${i?'':'bas'}"><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}catch(m){o.className='yan';o.textContent=typeof m=='string'?m:'Değerleri kontrol et.'}};
const girdiler=()=>Object.fromEntries([...$('hesap').querySelectorAll('input,select')].map(e=>[e.id,e.value]));
const girdiKoy=o=>{if(o&&typeof o=='object')Object.entries(o).forEach(([i,v])=>{const e=$(i);if(e&&e.closest('#hesap')&&typeof v=='string'){const k=e.value;e.value=v;if(e.tagName=='SELECT'&&e.value!==v)e.value=k}});hesap.forEach(hesapla)};
$('hesap').oninput=e=>{const f=e.target.closest('form');if(f){hesapla(hesap.find(h=>'h-'+h[0]==f.id));hafiza.set('hesap',girdiler())}};
$('hesap').addEventListener('submit',e=>e.preventDefault());girdiKoy(eskiH);

const bag={};iliski.split('\n').forEach(s=>{const[a,...r]=s.trim().split(' ');r.forEach(b=>{(bag[a]??=new Set).add(b);(bag[b]??=new Set).add(a)})});
const liste=k=>{const l=hafiza.get(k,[]);return Array.isArray(l)?l.filter(i=>kd[i]):[]};
let kayit=liste('kayit'),bakilan=liste('bakilan');
const cip=i=>`<a href="#${i}">${kd[i][2]}</a>`;
const rafCiz=()=>{$('raf').innerHTML=[['Kaydettiklerin',kayit],['Son baktıkların',bakilan]].filter(r=>r[1].length).map(r=>`<p><b>${r[0]}:</b> ${r[1].map(cip).join(', ')}</p>`).join('');document.querySelectorAll('.kyt').forEach(b=>{const v=kayit.includes(b.dataset.i);b.setAttribute('aria-pressed',v);b.textContent=v?'Kaydedildi':'Kaydet'})};
d.forEach(x=>{const a=$(x[0]),h=a.querySelector('h4');h.innerHTML=`<a href="#${x[0]}">${x[2]}</a>`;
 a.querySelector('.ayr').insertAdjacentHTML('beforeend',`${bag[x[0]]?`<p class="ilg"><b>İlgili:</b> ${[...bag[x[0]]].map(cip).join(', ')}</p>`:''}<div class="arac"><button type="button" class="kyt" data-i="${x[0]}">Kaydet</button><button type="button" class="kpy" data-i="${x[0]}">Özeti kopyala</button><a data-tr data-syf="${x[0]}"></a></div>`)});
const duz=t=>{const e=document.createElement('p');e.innerHTML=t;return e.textContent};
$('list').addEventListener('click',async e=>{const b=e.target.closest('.arac button');if(!b)return;const x=kd[b.dataset.i];
 if(b.className=='kyt'){kayit=kayit.includes(x[0])?kayit.filter(i=>i!=x[0]):[x[0],...kayit];hafiza.set('kayit',kayit);rafCiz();return}
 const E=dil=='en',y=enK[x[0]],m=(E?[`${adEn(x)} (${x[2]})`,`Job: ${y[0]}`,`When it fails: ${y[3]}`,x[8]&&`Common code: ${y[4]||x[8]}`,kay(x[0])&&`Source: ${kayEn(duz(kay(x[0])))}`,"Note: general information; follow the vehicle's service manual for repairs."]:[`${x[2]} (${x[3]})`,`Görevi: ${x[4]}`,`Arızalanınca: ${x[7]}`,x[8]&&`Sık görülen kod: ${x[8]}`,kay(x[0])&&`Kaynak: ${duz(kay(x[0]))}`,'Not: Genel bilgidir, onarımda aracın servis kitabı esas alınır.']).filter(Boolean).join('\n');
 try{await navigator.clipboard.writeText(m);b.textContent='Kopyalandı'}catch{b.textContent='Kopyalanamadı, metni elle seç'}setTimeout(()=>b.textContent='Özeti kopyala',2500)});
const bak=()=>{const i=location.hash.slice(1);if(kd[i]){bakilan=[i,...bakilan.filter(k=>k!=i)].slice(0,4);hafiza.set('bakilan',bakilan);rafCiz()}};
addEventListener('hashchange',bak);rafCiz();
