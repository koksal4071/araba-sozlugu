/* Türkçe / İngilizce geçişi */
'use strict';
/* Dil: sayfa Türkçe çizilir; EN seçilince yazılar sözlükten çevrilir, TR seçilince asıl yazı geri gelir */
const enAd={'hibrit-turleri':'Hybrid types','arac-ici-sarj':'Onboard charger','sarj-soketi':'Charging inlet: Type 2 and CCS'};
const SZ=new Map(),ek=(a,b)=>{if(a&&b&&!SZ.has(a))SZ.set(a,b)};
const enK={};enKart.split(/^#/m).slice(1).forEach(b=>{const l=b.trim().split('\n');enK[l[0]]=l.slice(1)});
enSoz.split(/[|\n]/).forEach(s=>{const i=s.indexOf('=',s[0]=='='?1:0);ek(s.slice(0,i),s.slice(i+1))});
enLamba.split('\n').forEach((s,i)=>s.split('|').forEach((e,j)=>ek(lamps[i][j+2],e)));
enUsta.split('\n').forEach((s,i)=>ek(usta[i][1],s));
enRehber.split('\n').forEach((s,i)=>{const[a,...r]=s.split('|');ek(rehber[i][0],a);rehber[i][2].forEach((z,j)=>{ek(z[0],r[2*j]);ek(z[1],r[2*j+1])})});
enHesap.split('\n').forEach((s,i)=>{const[a,b,...r]=s.split('|'),h=hesap[i];ek(h[1],a);ek(h[2],b);h[3].forEach((f,j)=>ek(f[1],r[j]));ek(h[5],r[h[3].length])});
enGrup.split('\n').forEach((s,i)=>{const[a,b]=s.split('|');ek(groups[i][1],a);ek(groups[i][2],b)});
chapters.forEach((c,i)=>ek(c[1],enBolum[i]));syms.forEach((y,i)=>ek(y[1],enBelirti[i]));
const adEn=x=>enAd[x[0]]||x[3];
d.forEach(x=>{const e=enK[x[0]];[4,5,6,7,8].forEach((k,i)=>ek(x[k],e[i]));SZ.set('ad:'+x[2],adEn(x))});
/* aynı Türkçe sözün çizime göre değişen karşılığı */
const enOzel={'krank-kam-sensoru:Sinyal':'Signal','el-freni:Kol':'Lever','egzoz-manifoldu:Kol':'Runner','darbe-sensoru:Bilye':'Ball','karter:Çubuk':'Dipstick','porya-bilyasi:Bilya':'Ball','emme-manifoldu:Hazne':'Plenum','volt-amper-ohm:Amper':'Ampere','yag-pompasi:Dişli':'Gear','biyel:Gövde':'Rod','kar-zinciri:Gergi':'Tensioner'};
const kural=[
 [/^(\d)\. (.+)$/,(m,a,b)=>a+'. '+cev(b)],[/^(.+) \((\d+)\)$/,(m,a,b)=>cev(a)+` (${b})`],[/^Sayfa (.+)$/,'Page $1'],[/^(\d+) parça$/,(m,a)=>a+(a==1?' part':' parts')],[/^(\d+) terim bulundu$/,(m,a)=>a+(a==1?' term found':' terms found')],
 [/^Bir kelime yaz veya belirti seç; (\d+) parçanın hepsinde aranır\.$/,'Type a word or choose a symptom; all $1 parts are searched.'],
 [/^İlgili kart: (.+)$/,(m,a)=>'Related card: '+cev(a)],[/^Kaynak: ?(.*)$/s,(m,a)=>'Source: '+kayEn(a)],[/^(MEB|Bosch) .*s\. /s,m=>kayEn(m)],
 [/^Soru (.+)$/,'Question $1'],[/^Doğru: (\d+)$/,'Correct: $1'],[/^Usta "(.+)" derse ne demek ister\?$/,'What does a Turkish mechanic mean by "$1"?'],[/^(\d+) soruda (\d+) doğru$/,'$2 out of $1 correct'],[/^Yanlışlarım$/,'My mistakes'],[/^(\d+) gündür aralıksız çözüyorsun\.$/,'You have done it $1 days in a row.'],
 [/^Yanlış\. Doğrusu: (.+)$/,(m,a)=>'Wrong. Correct answer: '+((SZ.has('ad:'+a.slice(0,-1))&&SZ.get('ad:'+a.slice(0,-1))+'.')||SZ.get(a)||(SZ.get(a.slice(0,-1))||a.slice(0,-1))+'.')],[/^([✓✗]) (.+)$/,(m,a,b)=>a+' '+cev(b)],[/^(.+) çizimi$/,(m,a)=>cev(a)+' drawing'],[/^(\d\.) $/,'$1 ']];
const kayEn=t=>t.replace(/ s\. /g,' p. ').replace('panik fren desteği','brake assist').replace('sigorta seçimi','choosing a fuse').replace('gerilim düşümü','voltage drop').replace(/Bosch dizel/,'Bosch diesel').replace(/Bosch benzin/,'Bosch petrol').replace(/şarjlı hibrit/,'plug-in hybrid').replace(/hibrit/,'hybrid');
const cev=(t,id,basEtiket)=>{const k=t.trim();if(!k)return t;let r=enOzel[id+':'+k]||(!basEtiket&&SZ.get('ad:'+k))||SZ.get(k)||SZ.get('ad:'+k);
 if(!r)for(const[a,b]of kural)if(a.test(k)){r=k.replace(a,b);break}
 return r?t.replace(k,()=>r):t};
const cikti=t=>{const r=cev(t);return r!=t?r:t.replace(/km\/sa/,'km/h').replace(/ mm \(%([\d.]+) büyük\)/,' mm ($1% larger)').replace(/ mm \(%([\d.]+) küçük\)/,' mm ($1% smaller)').replace(/\(%([\d.]+)\)/,'($1%)').replace(/ inç$/,' in').replace(/ d\/d$/,' rpm').replace(/ gün$/,' days').replace(/ saat$/,' hours').replace(/ sa (\d+) dk/,' h $1 min').replace(/ dk$/,' min').replace('sınırı araç koyuyor','limited by the car').replace('sınırı istasyon koyuyor','limited by the station').replace('ikisi eşit','both equal').replace(/ TL$/,' TRY').replace(/ BG$/,' PS')};
const asil=new WeakMap(),NIT=['placeholder','aria-label'];
const yaziCev=n=>{const p=n.parentElement;if(!p||p.closest('script,style,[data-tr],.en,#ktr,#ken'))return;const o=asil.get(n);if(o&&o[1]===n.data)return;
 const svg=p.closest('svg'),id=svg?p.closest('article')?.id:'';const r=p.closest('output')?cikti(n.data):cev(n.data,id,!!svg);if(r!==n.data){asil.set(n,[n.data,r]);n.data=r}};
const nitCev=e=>NIT.forEach(a=>{const v=e.getAttribute(a);if(!v)return;const r=cev(v);if(r!==v){e.dataset['o'+a.replace('-','')]=v;e.setAttribute(a,r)}});
const agac=k=>{if(k.nodeType==3)return yaziCev(k);if(k.nodeType!=1)return;const w=document.createTreeWalker(k,5);let n=k;do{n.nodeType==3?yaziCev(n):nitCev(n)}while(n=w.nextNode())};
const goz=new MutationObserver(l=>{l.forEach(m=>m.type=='characterData'?yaziCev(m.target):m.addedNodes.forEach(agac));goz.takeRecords()});
const gozle=()=>goz.observe(document.body,{childList:true,subtree:true,characterData:true});
/* uzun İngilizce etiket çizimin dışına taşarsa içeri kaydırılır */
const sigdir=()=>requestAnimationFrame(()=>document.querySelectorAll('.pic svg').forEach(v=>{const r=v.getBoundingClientRect();if(!r.width)return;v.querySelectorAll('text').forEach(t=>{t.removeAttribute('dx');if(dil!='en')return;const q=t.getBoundingClientRect(),k=300/r.width,s=q.left<r.left+4?r.left+4-q.left:q.right>r.right-4?r.right-4-q.right:0;if(q.width&&s)t.setAttribute('dx',s*k)})}));
/* her parçanın kendi sayfası: parca/ad.html ve en/parts/name.html */
const sayfaBag=()=>document.querySelectorAll('[data-syf]').forEach(a=>{const i=a.dataset.syf,en=dil=='en';a.href=en?`en/parts/${i?sayfaEn[i]:'index'}.html`:`parca/${i||'index'}.html`;a.textContent=en?(i?'Page for this part':'All parts, A to Z'):i?'Parçanın sayfası':'Bütün parçalar, A-Z';const p=a.parentNode.querySelector('[data-syfp]');if(p)p.textContent=en?'One page per part, easy to share.':'Her parça ayrı sayfada, paylaşması kolay.'});
const dilKoy=v=>{if(v==dil)return;goz.disconnect();dil=v;const en=v=='en';document.documentElement.lang=v;document.title=en?'Car dictionary':'Araba sözlüğü';
 $('dil').textContent=en?'TR':'EN';$('dil').setAttribute('aria-label',en?'Türkçeye geç':'Switch to English');$('dil').lang=en?'tr':'en';
 $('ktr').hidden=en;$('ken').hidden=!en;
 d.forEach(x=>{const e=$(x[0]).querySelector('.en');e.textContent=en?x[2]:x[3];e.lang=en?'tr':'en'});
 hesap.forEach(hesapla);vakaCiz();
 if(en){agac(document.body);gozle()}else{const w=document.createTreeWalker(document.body,5);let n;while(n=w.nextNode()){if(n.nodeType==3){const o=asil.get(n);if(o&&o[1]===n.data)n.data=o[0];asil.delete(n)}else NIT.forEach(a=>{const k='o'+a.replace('-','');if(n.dataset[k]){n.setAttribute(a,n.dataset[k]);delete n.dataset[k]}})}}
 hafiza.set('dil',v);sayfaBag();sigdir()};
sayfaBag();
$('dil').onclick=()=>dilKoy(dil=='tr'?'en':'tr');
d.forEach((x,i)=>idx[i]+=' '+norm(enK[x[0]].join(' ')+' '+adEn(x)));
$('kyok').textContent='Cards without a source yet: '+d.filter(x=>!kay(x[0])).map(adEn).join(', ')+'.';
