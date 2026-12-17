/* ====== À RÉGLER ======
   CONTACT : l'adresse e-mail qui reçoit les commandes et les demandes sur mesure.
   Tant qu'elle est vide, le site indique que les commandes ne sont pas encore ouvertes. */
const CONTACT='';
const W=[{"id": "moure-rouge", "t": "Moure Rouge", "e": 320, "r": 0.75}, {"id": "envol-bleu", "t": "L’Envol bleu", "e": 290, "r": 0.6825}, {"id": "nature-morte-poires", "t": "Nature morte aux poires", "e": 320, "r": 0.8003}, {"id": "ete-graphique", "t": "Été graphique", "e": 320, "r": 0.75}, {"id": "jardin-interieur", "t": "Jardin intérieur", "e": 350, "r": 0.7296}, {"id": "composition-azur", "t": "Composition azur", "e": 320, "r": 0.7554}];
{
const $=i=>document.getElementById(i),R=document.body.dataset.root,by=i=>W.find(w=>w.id===i),eur=n=>n.toLocaleString('fr-FR')+' €',img=(i,s='')=>`${R}img/${i}${s}.webp`;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const mail=(sujet,texte)=>{location.href=`mailto:${CONTACT}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(texte)}`};
const copy=(box,texte,label)=>{const c=document.createElement('button');c.type='button';c.textContent=label;c.onclick=async()=>{try{await navigator.clipboard.writeText(texte);c.textContent='Copié'}catch{c.textContent='La copie a été refusée par le navigateur'}};box.append(c)};
/* Menu */
const nav=$('nav');$('burger').onclick=()=>{const o=nav.classList.toggle('on');$('burger').setAttribute('aria-expanded',o)};
/* Les livres de l’accueil : tranche, couverture, page de titre, œuvre et texte */
if($('etagere')){const L={"moure-rouge": {"m": "#f4df67", "k": "#040281", "c": "#f4e3bd", "p": ["#f93603", "#f50d51", "#040281", "#f4df67", "#f69308"], "d": "Une succession de bandes éclatantes accueille silhouettes, palmes et symboles dessinés à main levée. Une composition rythmée et solaire, inspirée par les couleurs du littoral."}, "envol-bleu": {"m": "#02058a", "k": "#faf6ee", "c": "#f5dccb", "p": ["#f61b60", "#02058a", "#648ae7", "#f2c865", "#ee5a87"], "d": "Un oiseau noir traverse une composition aux bleus profonds, bordée de formes végétales et solaires. Une œuvre vive et libre, pensée comme une fenêtre ouverte sur le mouvement."}, "nature-morte-poires": {"m": "#9d5137", "k": "#faf6ee", "c": "#cfdfe6", "p": ["#5b81d9", "#9d5137", "#ecd2ba", "#cdbd35", "#43221e"], "d": "Une table du Sud, des fruits, des verres et des feuillages dessinés avec spontanéité. Les lignes souples et les couleurs franches transforment une scène quotidienne en moment joyeux."}, "ete-graphique": {"m": "#6d70c0", "k": "#fffaf0", "c": "#e2e6d3", "p": ["#e8b863", "#6d70c0", "#b55a3a", "#d7c1ad", "#64703d"], "d": "Vases, fleurs et tranches de pastèque composent un équilibre graphique aux tons chauds. Une évocation fraîche et colorée des tables d’été sur la Côte d’Azur."}, "jardin-interieur": {"m": "#3b5e2e", "k": "#faf6ee", "c": "#f1ddb0", "p": ["#638ae9", "#b72a23", "#f8c966", "#3b5e2e", "#2d53a6"], "d": "Une silhouette se fond dans une végétation généreuse, entre motifs, feuillages et couleurs méditerranéennes. La peinture raconte un refuge intime, foisonnant et lumineux."}, "composition-azur": {"m": "#f1ece3", "k": "#181818", "c": "#f3cdb4", "p": ["#0a1090", "#dfba1a", "#c7b6a0", "#5571b4", "#181818"], "d": "Le noir, le blanc et le bleu cobalt se rencontrent dans une composition dense faite de signes, de fleurs et d’objets. Une œuvre contrastée, à observer comme un paysage intérieur."}};let d,n=0,bk,dos;
 const petit=()=>innerWidth<=820,fin=()=>petit()?3:2;
 const aller=k=>{n=Math.max(0,Math.min(fin(),k));bk.dataset.n=Math.min(n,2);bk.style.setProperty('--dx',petit()?(n===2?1:0):(n?.5:0));
  const vu=petit()?[['couv'],['titre'],['planche'],['texte']][n]:[['couv'],['garde','titre'],['planche','texte']][n];
  bk.querySelectorAll('.pg').forEach(p=>p.inert=!vu.some(v=>p.classList.contains(v)));
  d.querySelector('.av').textContent=n===0?'Ouvrir le livre':n===fin()?'Ranger le livre':petit()&&n===2?'Lire la page suivante':'Tourner la page';d.querySelector('.ar').hidden=!n};
 const suite=()=>n===fin()?d.close():aller(n+1);
 const ouvrir=a=>{const i=a.dataset.livre,w=by(i),l=L[i];dos=a;d?.remove();d=document.createElement('dialog');d.className='livre';d.setAttribute('aria-label',w.t);
  d.style.cssText=`--m:${l.m};--k:${l.k};--fond:${l.c};--raies:linear-gradient(90deg,${l.p.map((c,j)=>`${c} 0 ${(j+1)*20}%`).join(',')})`;
  d.innerHTML=`<button type="button" class="x" aria-label="Fermer"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M2 2l14 14M16 2L2 16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button>
<div class="table"><div class="vol"><div class="bk"><div class="fin"><div class="pg texte"><h2>${w.t}</h2><p>${l.d}</p><p class="px">Prix : ${eur(w.e)}</p><div class="acts"><button class="btn" type="button" data-add="${i}">Ajouter au panier</button><a class="btn l" href="${a.href}">Voir l’œuvre en détail</a></div></div></div>
<div class="f2"><div class="pg titre"><span class="sig" aria-hidden="true"></span><h2>${w.t}</h2><p>Lucie Leclercq, Cannes<br>Peinture originale sur papier<br>70 × 50 cm</p></div><div class="pg v planche"><img src="${img(i)}" alt="${w.t}, peinture de Lucie Leclercq"></div></div>
<div class="f1"><div class="pg couv"><h2>${w.t}</h2><img src="${img(i,'-detail1')}" alt=""><p>Lucie Leclercq</p></div><div class="pg v garde"></div></div></div></div></div>
<div class="cmd"><button type="button" class="btn l ar">Revenir</button><button type="button" class="btn av"></button></div>`;
  document.body.append(d);bk=d.querySelector('.bk');aller(0);draw();d.showModal();d.querySelector('.av').focus({preventScroll:true});
  d.querySelector('.av').onclick=suite;d.querySelector('.ar').onclick=()=>aller(n-1);d.querySelector('.x').onclick=()=>d.close();
  let x0,glisse;bk.onpointerdown=e=>{x0=e.clientX;glisse=0};bk.style.touchAction='pan-y';
  bk.onpointerup=e=>{const v=e.clientX-x0;if(Math.abs(v)>40){glisse=1;v<0?n<fin()&&aller(n+1):aller(n-1)}};
  bk.onclick=e=>{if(!glisse&&!e.target.closest('a,button')&&n<fin())aller(n+1)};
  d.onkeydown=e=>{if(e.key==='ArrowRight')n<fin()&&aller(n+1);if(e.key==='ArrowLeft')aller(n-1)};
  d.onclose=()=>{dos.style.visibility='';d.remove();dos.focus({preventScroll:true})};
  if(!calm){const o=a.getBoundingClientRect(),v=d.querySelector('.vol'),q=v.getBoundingClientRect();
   v.animate([{transform:`translate(${o.left+o.width/2-q.left-q.width/2}px,${o.top+o.height/2-q.top-q.height/2}px) scale(${o.height/q.height}) rotateY(82deg)`},{transform:'none'}],{duration:750,easing:'cubic-bezier(.2,.75,.2,1)'})}};
 $('etagere').onclick=e=>{const a=e.target.closest('.dos');if(a&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey){e.preventDefault();ouvrir(a)}};
 addEventListener('resize',()=>d?.open&&aller(n))}
/* Toile seule / au mur */
if($('works')){const m=v=>{$('works').classList.toggle('mur',v);$('mur').setAttribute('aria-pressed',v);$('solo').setAttribute('aria-pressed',!v)};$('mur').onclick=()=>m(true);$('solo').onclick=()=>m(false)}
/* Panier */
let cart=[];const load=()=>{try{const c=JSON.parse(localStorage.getItem('atelier-l-cart')||'[]');cart=Array.isArray(c)?[...new Set(c)].filter(by):[]}catch{}};
const save=()=>{try{localStorage.setItem('atelier-l-cart',JSON.stringify(cart))}catch{}};
const total=()=>cart.reduce((a,i)=>a+by(i).e,0);
const draw=()=>{const n=cart.length;$('n').textContent=n;$('n').classList.toggle('on',!!n);$('bag').setAttribute('aria-label',`Panier, ${n} œuvre${n>1?'s':''}`);
 document.querySelectorAll('[data-add]').forEach(b=>b.textContent=cart.includes(b.dataset.add)?'Voir le panier':'Ajouter au panier');
 if(!$('basket'))return;$('void').hidden=!!n;$('basket').hidden=!n;
 $('items').innerHTML=cart.map(by).map(w=>`<div class="it"><a href="${R}oeuvres/${w.id}/"><img src="${img(w.id,'-640')}" alt="${w.t}"></a><div><h3><a href="${R}oeuvres/${w.id}/">${w.t}</a></h3><p>Sur papier, 70 × 50 cm, sans cadre</p><button type="button" data-rm="${w.id}" aria-label="Retirer ${w.t}">Retirer</button></div><b>Prix : ${eur(w.e)}</b></div>`).join('');
 $('tot').textContent=eur(total());$('ship').textContent=total()>=250?'Offerte':'Calculée ensuite'};
let tm;const toast=i=>{document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML=`<img src="${img(i,'-640')}" alt=""><div>${by(i).t} est dans votre panier<br><a href="${R}panier/">Voir le panier</a></div>`;(document.querySelector('dialog[open]')||document.body).append(d);clearTimeout(tm);tm=setTimeout(()=>d.remove(),5000)};
document.addEventListener('click',e=>{const a=e.target.closest('[data-add]'),r=e.target.closest('[data-rm]');
 if(a){const i=a.dataset.add;if(cart.includes(i))location.href=R+'panier/';else{cart.push(i);save();draw();toast(i)}}
 if(r){cart=cart.filter(i=>i!==r.dataset.rm);save();draw()}});
load();draw();addEventListener('pageshow',()=>{load();draw()});addEventListener('storage',()=>{load();draw()});
if($('pay')){if(CONTACT){$('paynote').textContent='Votre commande part par e-mail. Lucie vous répond pour confirmer la livraison et le paiement.'}else{$('pay').disabled=true;$('pay').style.cursor='default';$('paynote').textContent='Les commandes en ligne ne sont pas encore ouvertes. Votre sélection reste enregistrée sur cet appareil.'}
 $('pay').onclick=()=>{const t=`Bonjour Lucie,\n\nJe souhaite commander :\n${cart.map(by).map(w=>`- ${w.t}, ${eur(w.e)}`).join('\n')}\n\nTotal : ${eur(total())}\n\nMon nom :\nMon adresse de livraison :\nMon téléphone :\n`;mail('Commande Atelier L',t);const s=$('pstate');s.textContent=`Votre messagerie s’ouvre avec la commande prête à envoyer. Sinon, écrivez à ${CONTACT}.`;copy(s,t,'Copier la commande')}}
/* Page d'une œuvre */
if($('zoom')){const z=$('zoom'),im=z.firstElementChild,pan=e=>{const b=z.getBoundingClientRect();im.style.transformOrigin=`${(e.clientX-b.left)/b.width*100}% ${(e.clientY-b.top)/b.height*100}%`};
 z.onclick=e=>{if(e.detail)pan(e);else im.style.transformOrigin='50% 40%';z.classList.toggle('big')};z.onpointermove=e=>e.pointerType==='mouse'&&z.classList.contains('big')&&pan(e);
 const barre=new IntersectionObserver(([e])=>$('buy').classList.toggle('on',!e.isIntersecting&&e.boundingClientRect.top<0));barre.observe($('acts'))}
/* Essai au mur, et comparaison de deux œuvres sur la même photo */
if($('duo')){
 const walls=[['Blanc','#f3f1f0'],['Rose','#e3b3a6'],['Ocre','#d9a441'],['Olive','#7d8560'],['Bleu gris','#9fb3c1'],['Bleu nuit','#1f2a4d']];
 const duo=$('duo'),vues=[...duo.children],st=vues.map(v=>v.querySelector('.stage')),hg=vues.map(v=>v.querySelector('.hang')),picks=[...document.querySelectorAll('[data-pick]')],[un,deux]=$('mode').children;
 let x=0,y=0,g,url,ratio,choix=[];/* x et y : part de la hauteur du mur, pour garder la même place dans les deux vues */
 const H=()=>st[0].clientHeight,move=()=>hg.forEach(h=>{h.style.setProperty('--x',x*H()+'px');h.style.setProperty('--y',y*H()+'px')});
 const press=(p,b)=>[...p.children].forEach(c=>c.setAttribute('aria-pressed',c===b));
 const taille=()=>{if(!ratio)duo.classList.remove('pile');if(ratio){const c=duo.classList.contains('deux'),p=innerWidth<=820,pile=c&&p&&ratio>1.15,dispo=pile?duo.clientWidth-16:c?(duo.clientWidth-(p?22:80))/2:Math.min(duo.clientWidth,1500),l=Math.min(dispo,Math.min(innerHeight*.78,p?520:700)*ratio);duo.classList.toggle('pile',pile);duo.style.setProperty('--lw',l+'px');duo.style.setProperty('--lh',l/ratio+'px')}move()};
 const hang=(n,i)=>{const w=by(i),m=hg[n].firstElementChild,[a,b]=vues[n].querySelector('figcaption').children;choix[n]=i;m.src=img(i);m.alt=w.t;hg[n].style.setProperty('--k',w.r);a.href=`${R}oeuvres/${i}/`;a.textContent=w.t;b.textContent='Prix : '+eur(w.e);press(picks[n],picks[n].querySelector(`[data-id="${i}"]`))};
 picks.forEach((p,n)=>{p.innerHTML=W.map(w=>`<button type="button" class="th" data-id="${w.id}" aria-label="${w.t}" style="background-image:url(${img(w.id,'-640')})"></button>`).join('');p.onclick=e=>{const b=e.target.closest('button');if(b)hang(n,b.dataset.id)}});
 $('walls').innerHTML=walls.map(([n,c])=>`<button type="button" data-c="${c}" aria-label="${n}" title="${n}" style="background:${c}"></button>`).join('');
 const zoom=v=>{$('z').value=v;hg.forEach(h=>h.style.setProperty('--z',v/100))};
 const paint=b=>{ratio=0;duo.classList.remove('photo');st.forEach(s=>{s.style.backgroundImage='';s.style.setProperty('--w',b.dataset.c)});$('zoomer').hidden=$('garder').hidden=true;zoom(100);x=y=0;taille();press($('walls'),b)};
 $('walls').onclick=e=>{const b=e.target.closest('button');if(b)paint(b)};
 const mode=c=>{duo.classList.toggle('deux',c);vues[1].hidden=$('second').hidden=!c;un.setAttribute('aria-pressed',!c);deux.setAttribute('aria-pressed',c);$('lg0').textContent=c?'2. Première œuvre':'2. L’œuvre';if(c&&(!choix[1]||choix[1]===choix[0]))hang(1,W[(W.findIndex(w=>w.id===choix[0])+1)%W.length].id);taille()};
 let cadre='';$('cadre').onclick=e=>{const b=e.target.closest('button');if(!b)return;cadre=b.dataset.c;hg.forEach(h=>{h.classList.toggle('cadre',!!cadre);h.style.setProperty('--cd',cadre)});press($('cadre'),b)};press($('cadre'),$('cadre').children[0]);
 $('enreg').onclick=async()=>{const c=duo.classList.contains('deux')?[0,1]:[0],ph=new Image;ph.src=url;await ph.decode();const h=Math.min(1200,ph.naturalHeight),w=Math.round(h*ratio),e=24,bas=84,cv=document.createElement('canvas'),q=cv.getContext('2d'),k=h/H();cv.width=w*c.length+e*(c.length+1);cv.height=h+e+bas;q.fillStyle='#faf6ee';q.fillRect(0,0,cv.width,cv.height);await document.fonts.load('40px Belleza');
  for(const n of c){const X=e+n*(w+e),a=st[n].getBoundingClientRect(),m=hg[n].firstElementChild,b=m.getBoundingClientRect(),f=parseFloat(getComputedStyle(m).borderTopWidth)*k||0,o=by(choix[n]);await m.decode();q.save();q.beginPath();q.rect(X,e,w,h);q.clip();q.drawImage(ph,X,e,w,h);const L=X+(b.left-a.left)*k,T=e+(b.top-a.top)*k,l=b.width*k,t=b.height*k;q.shadowColor='#0007';q.shadowBlur=h*.02;q.shadowOffsetY=h*.01;q.fillStyle=cadre||'#fff';q.fillRect(L,T,l,t);q.shadowColor='transparent';q.drawImage(m,L+f,T+f,l-2*f,t-2*f);q.restore();q.fillStyle='#262a4e';q.textAlign='center';q.font=`${Math.min(40,w/14)}px Belleza`;q.fillText(`${o.t}, ${eur(o.e)}`,X+w/2,h+e+54)}
  cv.toBlob(async b=>{const f=new File([b],'atelier-l-essai.jpg',{type:'image/jpeg'});if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]})}catch{}return}const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},'image/jpeg',.9)};
 un.onclick=()=>mode(false);deux.onclick=()=>mode(true);
 $('file').onchange=e=>{const p=e.target.files[0];if(!p)return;const u=URL.createObjectURL(p),t=new Image;e.target.value='';
  t.onerror=()=>{URL.revokeObjectURL(u);$('file').nextElementSibling.textContent='Photo illisible, en choisir une autre'};
  t.onload=()=>{if(url)URL.revokeObjectURL(url);url=u;ratio=t.naturalWidth/t.naturalHeight;duo.classList.add('photo');st.forEach(s=>s.style.backgroundImage=`url(${u})`);press($('walls'),null);$('zoomer').hidden=$('garder').hidden=false;$('file').nextElementSibling.textContent='Changer de photo';x=y=0;taille();duo.scrollIntoView({block:'center',behavior:calm?'instant':'smooth'})};t.src=u};
 $('z').oninput=e=>zoom(e.target.value);
 const lim=(h,s)=>{const k=H(),m=s.clientWidth/2-h.offsetWidth/4;x=Math.max(-m,Math.min(m,x*k))/k;y=Math.max(-h.offsetTop-h.offsetHeight/2,Math.min(k-h.offsetTop-h.offsetHeight/2,y*k))/k;move()};
 hg.forEach((h,n)=>{h.onpointerdown=e=>{h.setPointerCapture(e.pointerId);g=[e.clientX-x*H(),e.clientY-y*H()]};h.onpointermove=e=>{if(g){x=(e.clientX-g[0])/H();y=(e.clientY-g[1])/H();lim(h,st[n])}};h.onpointerup=h.onpointercancel=()=>g=null;
  h.onkeydown=e=>{const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(d){e.preventDefault();x+=d[0]*.016;y+=d[1]*.016;lim(h,st[n])}}});
 const i=location.hash.slice(1);hang(0,by(i)?i:'moure-rouge');paint($('walls').children[4]);mode(false);addEventListener('resize',taille)}
/* Demande sur mesure */
if($('form')){
 $('cols').innerHTML=[['Outremer','#1a19b5'],['Orange','#fc5902'],['Jaune','#f8e27a'],['Fuchsia','#f81a5c'],['Menthe','#aad8c9'],['Rose','#f2a6a4'],['Végétal','#3a6b35'],['Noir et blanc','linear-gradient(90deg,#000 50%,#fff 50%)']].map(([n,c],i)=>`<label style="--c:${c}"><input type="checkbox" id="c${i}" name="color" value="${n}"><i></i>${n}</label>`).join('');
 const s=$('state');if(!CONTACT){s.textContent='Les demandes en ligne ne sont pas encore ouvertes. Vous pouvez déjà préparer la vôtre et la copier.';$('send').textContent='Préparer ma demande';s.style.order=-1}
 $('form').onsubmit=e=>{e.preventDefault();const d=new FormData($('form')),v=k=>d.get(k)||'-';if(d.get('website'))return;s.style.order='';
  const t=`Bonjour Lucie,\n\n${v('message')}\n\nType d’œuvre : ${v('artworkType')}\nFormat : ${v('format')}\nBudget : ${v('budget')}\nCouleurs : ${d.getAll('color').join(', ')||'-'}\n\n${v('name')}\n${v('email')}\n${d.get('phone')||''}`;
  if(CONTACT){mail('Demande d’œuvre sur mesure',t);s.textContent=`Votre messagerie s’ouvre avec la demande prête à envoyer. Sinon, écrivez à ${CONTACT}.`}else s.textContent='Votre demande est prête, mais elle n’a pas été envoyée.';
  copy(s,t,'Copier ma demande')}}
}
