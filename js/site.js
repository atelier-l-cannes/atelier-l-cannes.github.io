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
/* Bandes : la souris les ouvre ; au doigt, un premier toucher ouvre, le second mène à l’œuvre */
document.querySelectorAll('.strips').forEach(box=>{const all=[...box.children],open=s=>all.forEach(x=>x.classList.toggle('on',x===s));
 if(innerWidth>820)all.forEach(s=>{s.onpointerenter=e=>e.pointerType==='mouse'&&open(s);s.onfocus=()=>s.matches(':focus-visible')&&open(s);s.onclick=e=>{if(!s.classList.contains('on')){e.preventDefault();open(s)}}})});
/* Toile seule / au mur */
if($('works')){const m=v=>{$('works').classList.toggle('mur',v);$('mur').setAttribute('aria-pressed',v);$('solo').setAttribute('aria-pressed',!v)};$('mur').onclick=()=>m(true);$('solo').onclick=()=>m(false)}
/* Panier */
let cart=[];const load=()=>{try{const c=JSON.parse(localStorage.getItem('atelier-l-cart')||'[]');cart=Array.isArray(c)?[...new Set(c)].filter(by):[]}catch{}};
const save=()=>{try{localStorage.setItem('atelier-l-cart',JSON.stringify(cart))}catch{}};
const total=()=>cart.reduce((a,i)=>a+by(i).e,0);
const draw=()=>{const n=cart.length;$('n').textContent=n;$('n').classList.toggle('on',!!n);$('bag').setAttribute('aria-label',`Panier, ${n} œuvre${n>1?'s':''}`);
 document.querySelectorAll('[data-add]').forEach(b=>b.textContent=cart.includes(b.dataset.add)?'Voir le panier':'Ajouter au panier');
 if(!$('basket'))return;$('void').hidden=!!n;$('basket').hidden=!n;
 $('items').innerHTML=cart.map(by).map(w=>`<div class="it"><a href="${R}oeuvres/${w.id}/"><img src="${img(w.id,'-640')}" alt="${w.t}"></a><div><h3><a href="${R}oeuvres/${w.id}/">${w.t}</a></h3><p>Sur papier, 70 × 50 cm, sans cadre</p><button type="button" data-rm="${w.id}" aria-label="Retirer ${w.t}">Retirer</button></div><b>${eur(w.e)}</b></div>`).join('');
 $('tot').textContent=eur(total());$('ship').textContent=total()>=250?'Offerte':'Calculée ensuite'};
let tm;const toast=i=>{document.querySelector('.toast')?.remove();const d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.innerHTML=`<img src="${img(i,'-640')}" alt=""><div>${by(i).t} est dans votre panier<br><a href="${R}panier/">Voir le panier</a></div>`;document.body.append(d);clearTimeout(tm);tm=setTimeout(()=>d.remove(),5000)};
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
/* Essai au mur */
if($('stage')){
 const walls=[['Blanc','#f3f1f0'],['Rose','#e3b3a6'],['Ocre','#d9a441'],['Olive','#7d8560'],['Bleu gris','#9fb3c1'],['Bleu nuit','#1f2a4d']];
 let x=0,y=0,url,g;const st=$('stage'),h=$('hang'),move=()=>{h.style.setProperty('--x',x+'px');h.style.setProperty('--y',y+'px')};
 const press=(p,b)=>[...p.children].forEach(c=>c.setAttribute('aria-pressed',c===b));
 const hang=i=>{const w=by(i);$('hangimg').src=img(i);$('hangimg').alt=w.t;h.style.setProperty('--k',w.r);$('trysee').href=`${R}oeuvres/${i}/`;press($('pick'),$('pick').querySelector(`[data-id="${i}"]`))};
 $('pick').innerHTML=W.map(w=>`<button type="button" class="th" data-id="${w.id}" aria-label="${w.t}" style="background-image:url(${img(w.id,'-640')})"></button>`).join('');
 $('walls').innerHTML=walls.map(([n,c])=>`<button type="button" data-c="${c}" aria-label="${n}" title="${n}" style="background:${c}"></button>`).join('');
 $('pick').onclick=e=>{const b=e.target.closest('button');if(b)hang(b.dataset.id)};
 const paint=b=>{st.classList.remove('photo');st.style.backgroundImage='';st.style.setProperty('--w',b.dataset.c);h.style.setProperty('--z',1);$('z').value=100;x=y=0;move();press($('walls'),b)};
 $('walls').onclick=e=>{const b=e.target.closest('button');if(b)paint(b)};
 $('file').onchange=e=>{const p=e.target.files[0];if(!p)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(p);st.style.backgroundImage=`url(${url})`;st.classList.add('photo');press($('walls'),null);st.scrollIntoView({block:'center',behavior:calm?'instant':'smooth'});e.target.value=''};
 $('z').oninput=e=>h.style.setProperty('--z',e.target.value/100);
 const lim=()=>{const s=st.getBoundingClientRect(),m=s.width/2-h.offsetWidth/4;x=Math.max(-m,Math.min(m,x));y=Math.max(-h.offsetTop-h.offsetHeight/2,Math.min(s.height-h.offsetTop-h.offsetHeight/2,y));move()};
 h.onpointerdown=e=>{h.setPointerCapture(e.pointerId);g=[e.clientX-x,e.clientY-y]};h.onpointermove=e=>{if(g){x=e.clientX-g[0];y=e.clientY-g[1];lim()}};h.onpointerup=h.onpointercancel=()=>g=null;
 h.onkeydown=e=>{const d={ArrowLeft:[-10,0],ArrowRight:[10,0],ArrowUp:[0,-10],ArrowDown:[0,10]}[e.key];if(d){e.preventDefault();x+=d[0];y+=d[1];lim()}};
 const i=location.hash.slice(1);hang(by(i)?i:'moure-rouge');paint($('walls').children[4])}
/* Demande sur mesure */
if($('form')){
 $('cols').innerHTML=[['Outremer','#1a19b5'],['Orange','#fc5902'],['Jaune','#f8e27a'],['Fuchsia','#f81a5c'],['Menthe','#aad8c9'],['Rose','#f2a6a4'],['Végétal','#3a6b35'],['Noir et blanc','linear-gradient(90deg,#000 50%,#fff 50%)']].map(([n,c],i)=>`<label style="--c:${c}"><input type="checkbox" id="c${i}" name="color" value="${n}"><i></i>${n}</label>`).join('');
 const s=$('state');if(!CONTACT){s.textContent='Les demandes en ligne ne sont pas encore ouvertes. Vous pouvez déjà préparer la vôtre et la copier.';$('send').textContent='Préparer ma demande';s.style.order=-1}
 $('form').onsubmit=e=>{e.preventDefault();const d=new FormData($('form')),v=k=>d.get(k)||'-';if(d.get('website'))return;s.style.order='';
  const t=`Bonjour Lucie,\n\n${v('message')}\n\nType d’œuvre : ${v('artworkType')}\nFormat : ${v('format')}\nBudget : ${v('budget')}\nCouleurs : ${d.getAll('color').join(', ')||'-'}\n\n${v('name')}\n${v('email')}\n${d.get('phone')||''}`;
  if(CONTACT){mail('Demande d’œuvre sur mesure',t);s.textContent=`Votre messagerie s’ouvre avec la demande prête à envoyer. Sinon, écrivez à ${CONTACT}.`}else s.textContent='Votre demande est prête, mais elle n’a pas été envoyée.';
  copy(s,t,'Copier ma demande')}}
}
