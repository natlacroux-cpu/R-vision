/* Atelier de personnage illustré et défis supplémentaires — Cap Première */
(()=>{'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=()=>{try{return JSON.parse(localStorage.getItem('capPremiereData'))||{}}catch{return{}}};
const lang=()=>location.hash.includes('/es')?'es':'en';
const palettes={peau:['#f5d6bd','#e8b894','#c98e68','#986346','#70452f','#493027'],cheveux:['#211b1b','#59402f','#a87845','#d8b875','#a94e32','#d9d4ce','#241d35'],yeux:['#5b8fbd','#47724a','#8a603e','#4c4946','#719c91']};
const defaults={peau:1,cheveux:1,yeux:0,coiffure:'Mi-longs',haut:'Sweat',bas:'Jean',chaussures:'Baskets',style:'Naturel',accessoire:'Aucun',forme:'Sourire',visage:'Ovale',sourcils:'Naturels',nez:'Fin'};
const fields=[['peau','Teint',palettes.peau.map((v,i)=>[i,'Teint '+(i+1)])],['cheveux','Couleur des cheveux',palettes.cheveux.map((v,i)=>[i,['Noir','Brun','Châtain clair','Blond','Roux','Gris','Violet'][i]])],['yeux','Couleur des yeux',palettes.yeux.map((v,i)=>[i,['Bleus','Verts','Marron','Noisette','Gris-vert'][i]])],['coiffure','Coiffure',['Courts','Mi-longs','Longs','Bouclés','Attachés','Frange'].map(x=>[x,x])],['haut','Haut',['T-shirt','Sweat','Chemise','Veste','Pull','Débardeur'].map(x=>[x,x])],['bas','Bas',['Jean','Pantalon large','Short','Jupe','Pantalon cargo'].map(x=>[x,x])],['chaussures','Chaussures',['Baskets','Bottes','Chaussures de ville','Sandales'].map(x=>[x,x])],['style','Style',['Naturel','Urbain','Sportif','Chic','Créatif'].map(x=>[x,x])],['accessoire','Accessoire',['Aucun','Lunettes','Boucles d’oreilles','Casquette','Bonnet','Collier'].map(x=>[x,x])],['forme','Expression',['Sourire','Sérieux','Rêveur'].map(x=>[x,x])],['visage','Forme du visage',['Ovale','Rond','Anguleux'].map(x=>[x,x])],['sourcils','Sourcils',['Naturels','Fins','Épais'].map(x=>[x,x])],['nez','Nez',['Fin','Droit','Arrondi'].map(x=>[x,x])]];
const outfits={'T-shirt':'#e17c62','Sweat':'#6686ad','Chemise':'#e2bd76','Veste':'#4c5868','Pull':'#8c719c','Débardeur':'#6d9a83'};
const shoes={'Baskets':'#f3f1e9','Bottes':'#72513c','Chaussures de ville':'#34383f','Sandales':'#bd8b55'};
function avatar(c={},large=false){const v={...defaults,...c},skin=palettes.peau[Number(v.peau)||0],hair=palettes.cheveux[Number(v.cheveux)||0],eyes=palettes.yeux[Number(v.yeux)||0],shirt=outfits[v.haut]||outfits.Sweat,shoe=shoes[v.chaussures]||shoes.Baskets;
const hairShape=v.coiffure==='Courts'?'M64 65 Q60 22 100 24 Q143 21 137 67 Q122 48 101 48 Q80 47 64 65':v.coiffure==='Longs'?'M64 65 Q60 22 100 24 Q143 21 137 65 L143 154 L126 154 L125 65 Q100 43 76 65 L75 154 L58 154 Z':v.coiffure==='Bouclés'?'M63 69 Q49 17 78 28 Q85 7 105 27 Q132 7 140 43 Q153 54 136 77 Q122 51 101 49 Q80 52 63 69':'M64 65 Q60 22 100 24 Q143 21 137 67 Q122 48 101 48 Q80 47 64 65';
return '<svg class="avatar-art '+(large?'avatar-large':'')+'" viewBox="0 0 200 245" role="img" aria-label="Aperçu du personnage personnalisé"><ellipse cx="100" cy="231" rx="57" ry="8" fill="#172a3d" opacity=".12"/><path d="M75 177 L72 220 L94 220 L101 179 L108 220 L132 220 L124 175" fill="#34445a"/><path d="M71 214 L96 214 L96 231 L62 231 Q60 222 71 214 M108 214 L132 214 Q145 220 140 231 L106 231Z" fill="'+shoe+'"/><path d="M63 107 Q45 115 47 158 L57 190 Q100 204 143 190 L153 151 Q150 119 133 108 L121 99 L79 99Z" fill="'+shirt+'"/><path d="M82 97 Q100 115 118 97 L119 111 Q100 129 81 111Z" fill="'+skin+'"/><path d="'+hairShape+'" fill="'+hair+'"/><ellipse cx="100" cy="75" rx="'+(v.visage==='Rond'?37:v.visage==='Anguleux'?32:34)+'" ry="'+(v.visage==='Rond'?40:43)+'" fill="'+skin+'"/><path d="M67 65 Q72 32 101 32 Q129 32 134 65 Q119 48 100 49 Q81 48 67 65" fill="'+hair+'"/><path d="M80 76 Q86 72 91 76 M109 76 Q115 72 120 76" stroke="#48352e" stroke-width="'+(v.sourcils==='Épais'?4:v.sourcils==='Fins'?1.3:2.4)+'" fill="none" stroke-linecap="round"/><path d="'+(v.nez==='Fin'?'M100 84 L97 92':v.nez==='Droit'?'M100 83 L100 94':'M100 84 Q94 93 100 94')+'" stroke="#9b6c5a" stroke-width="1.7" fill="none" stroke-linecap="round"/><circle cx="86" cy="82" r="3.3" fill="'+eyes+'"/><circle cx="114" cy="82" r="3.3" fill="'+eyes+'"/><path d="'+(v.forme==='Sourire'?'M88 98 Q100 108 112 98':v.forme==='Rêveur'?'M89 101 Q100 96 111 101':'M90 102 L110 102')+'" stroke="#8c514b" stroke-width="2.5" fill="none" stroke-linecap="round"/>'+(v.accessoire==='Lunettes'?'<g stroke="#394a60" stroke-width="2.5" fill="none"><circle cx="86" cy="82" r="10"/><circle cx="114" cy="82" r="10"/><path d="M96 82h8"/></g>':v.accessoire==='Casquette'?'<path d="M65 57 Q100 13 137 57 L146 62 L63 62Z" fill="#b65c4a"/>':v.accessoire==='Bonnet'?'<path d="M66 58 Q67 21 101 22 Q135 22 136 58Z" fill="#7b668e"/>':'')+'</svg>'}
const questionBank={
en:[
['You arrive at a friend’s flat. What sounds natural?',['Thanks for having me!','Thanks to have me!','I am agree.'],0,'“Thanks for having me” is a natural way to thank someone for inviting you.'],
['A colleague asks whether you can help. You are busy.',['I can’t right now, but I can help later.','No. Go away.','I don’t can.'],0,'A short explanation plus an alternative keeps the tone friendly.'],
['Complete: “I’ve lived here ___ 2022.”',['for','since','during'],1,'Use “since” with the starting point; “for” with a duration.'],
['You did not hear someone. What do you say?',['What?','Sorry, could you say that again?','Speak more loud.'],1,'This is a polite everyday repair phrase.'],
['Choose the correct sentence.',['She suggested going by train.','She suggested to go by train.','She suggested go by train.'],0,'“Suggest” is commonly followed by an -ing form.'],
['What does “I’m tied up this afternoon” mean?',['I’m very busy.','I’m travelling.','I’m wearing a tie.'],0,'“Tied up” is an informal expression meaning busy.'],
['Choose a tactful way to disagree.',['I’m not sure I see it that way.','That’s stupid.','You know nothing.'],0,'Softening disagreement helps keep a conversation constructive.'],
['Complete: “If I had known, I ___ you.”',['would tell','would have told','will tell'],1,'This is the third conditional: a different past situation and result.'],
['“To keep someone posted” means…',['to keep them informed','to delay them','to introduce them'],0,'A useful expression in work and everyday communication.'],
['Choose the best collocation.',['make a decision','do a decision','take a decisioning'],0,'“Make a decision” is the standard collocation in most contexts.'],
['What does “It slipped my mind” mean?',['I forgot.','I changed my mind.','I was distracted by music.'],0,'A natural way to say that you forgot something.'],
['Choose the most nuanced sentence.',['The findings suggest a trend, although the sample is limited.','This proves everything.','The results are nice.'],0,'Precise language acknowledges both evidence and limitations.']
],
es:[
['Llegas a casa de una amiga. ¿Qué dices?',['¡Gracias por invitarme!','Gracias para invitarme!','Estoy acuerdo.'],0,'“Gracias por invitarme” est une formule naturelle pour remercier.'],
['Un compañero te pide ayuda, pero estás ocupado.',['Ahora no puedo, pero te ayudo luego.','No. Vete.','Yo no puedo de ayudar.'],0,'Proposer un autre moment rend le refus plus chaleureux.'],
['Completa: “Vivo aquí ___ 2022.”',['desde','durante','por'],0,'“Desde” indique le point de départ.'],
['No has entendido algo. ¿Qué dices?',['¿Cómo? ¡Habla!','Perdona, ¿puedes repetirlo?','No entiendo nada de tú.'],1,'Une formule polie pour demander de répéter.'],
['Elige la frase correcta.',['Me ha recomendado visitar el museo.','Me ha recomendado a visitar el museo.','Me recomendado visitar museo.'],0,'“Recomendar” peut être suivi de l’infinitif sans préposition dans cette construction.'],
['“Estar hasta arriba de trabajo” significa…',['Tener muchísimo trabajo.','Estar en un edificio alto.','No tener trabajo.'],0,'Expression familière : être débordé de travail.'],
['¿Cómo discrepas con tacto?',['No estoy del todo de acuerdo.','Eso es una tontería.','No sabes nada.'],0,'Une manière nuancée de ne pas être d’accord.'],
['Completa: “Si lo hubiera sabido, te ___ llamado.”',['habría','he','habré'],0,'Conditionnel composé dans une phrase conditionnelle irréelle du passé.'],
['“Mantener al tanto” significa…',['mantener informado','hacer esperar','presentar a alguien'],0,'Expression utile pour dire tenir quelqu’un au courant.'],
['Elige la colocación correcta.',['tomar una decisión','hacer una decisión','poner una decisión'],0,'“Tomar una decisión” est la collocation courante.'],
['“Se me ha pasado” puede significar…',['Lo he olvidado.','He llegado pronto.','Estoy de acuerdo.'],0,'Selon le contexte, cela peut signifier que l’on a oublié ou laissé passer quelque chose.'],
['Elige la frase más precisa.',['Los datos apuntan a una tendencia, aunque la muestra es limitada.','Esto demuestra absolutamente todo.','Los resultados son bonitos.'],0,'Une formulation nuancée présente les résultats et leurs limites.']
]};
let lastStage=null;
function savedCharacter(){const d=read(),l=lang(),p=d.languageAdventure?.[l];return p?.character||{}}
function saveCharacter(patch){const d=read(),l=lang();d.languageAdventure=d.languageAdventure||{};const p=d.languageAdventure[l]||{done:[],xp:0};p.character={...(p.character||{}),...patch};d.languageAdventure[l]=p;localStorage.setItem('capPremiereData',JSON.stringify(d))}

/* Avatar 3D WebGL : modèle procédural, personnalisable et manipulable à la souris ou au doigt. */
let threeLoader=null;
function loadThree(){if(window.THREE)return Promise.resolve(window.THREE);if(!threeLoader){threeLoader=new Promise((resolve,reject)=>{const script=document.createElement('script');script.src='https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js';script.async=true;script.onload=()=>window.THREE?resolve(window.THREE):reject(new Error('Three.js indisponible'));script.onerror=()=>reject(new Error('Chargement 3D impossible'));document.head.appendChild(script)})}return threeLoader}
function setup3DAvatar(host,character){
 if(!host)return;
 host.innerHTML='<div class="avatar-3d-wrap"><canvas class="avatar-3d-canvas" aria-label="Personnage en trois dimensions, fais glisser pour le faire tourner"></canvas><span class="avatar-3d-hint">↔ Fais glisser pour tourner le personnage</span></div>';
 loadThree().then(T=>{
  if(!host.isConnected)return;
  const canvas=host.querySelector('canvas');if(!canvas)return;
  const scene=new T.Scene();scene.background=new T.Color('#eeeae1');
  const camera=new T.PerspectiveCamera(32,1,.1,100);camera.position.set(0,1.35,6.6);camera.lookAt(0,1.35,0);
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false});renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.outputColorSpace=T.SRGBColorSpace;
  scene.add(new T.HemisphereLight(0xffffff,0x9a8b7b,2.1));
  const key=new T.DirectionalLight(0xffffff,2.5);key.position.set(-3,5,5);scene.add(key);
  const fill=new T.DirectionalLight(0xdce9ff,1.1);fill.position.set(4,2,-3);scene.add(fill);
  const group=new T.Group();scene.add(group);let model=new T.Group();group.add(model);
  const mat=color=>new T.MeshStandardMaterial({color,roughness:.72});
  const sphere=(x,y,z,sx,sy,sz,m)=>{const o=new T.Mesh(new T.SphereGeometry(1,32,24),m);o.position.set(x,y,z);o.scale.set(sx,sy,sz);model.add(o);return o};
  const cylinder=(x,y,z,rt,rb,height,m)=>{const o=new T.Mesh(new T.CylinderGeometry(rt,rb,height,32),m);o.position.set(x,y,z);model.add(o);return o};
  function build(c){
   while(model.children.length){const o=model.children.pop();o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose()}
   const skin=mat(palettes.peau[Number(c.peau)||0]),hair=mat(palettes.cheveux[Number(c.cheveux)||0]),eyes=mat(palettes.yeux[Number(c.yeux)||0]),white=mat('#fffaf0'),dark=mat('#302b2a'),shirt=mat(outfits[c.haut]||outfits.Sweat),pants=mat(c.bas==='Jupe'?'#6c596d':c.bas==='Short'?'#526f83':'#35475d'),shoe=mat(shoes[c.chaussures]||shoes.Baskets);
   // jambes, chaussures et buste
   cylinder(-.22,.72,0,.115,.14,.95,pants);cylinder(.22,.72,0,.115,.14,.95,pants);
   sphere(-.23,.16,.12,.22,.12,.38,shoe);sphere(.23,.16,.12,.22,.12,.38,shoe);
   if(c.bas==='Jupe')cylinder(0,1.02,0,.39,.27,.52,pants);
   cylinder(0,1.48,0,.53,.39,.9,shirt);
   // cou et tête
   cylinder(0,2.02,0,.14,.14,.28,skin);
   const face=sphere(0,2.55,0,c.visage==='Rond'?.48:c.visage==='Anguleux'?.43:.45,.57,.4,skin);
   // oreilles
   sphere(-.46,2.52,0,.1,.16,.11,skin);sphere(.46,2.52,0,.1,.16,.11,skin);
   // cheveux arrière et dessus
   sphere(0,2.78,-.13,.49,.48,.42,hair);
   sphere(0,3.01,.02,.47,.23,.42,hair);
   if(c.coiffure==='Longs'||c.coiffure==='Bouclés'||c.coiffure==='Mi-longs'){sphere(-.43,2.36,-.08,.12,.56,.15,hair);sphere(.43,2.36,-.08,.12,.56,.15,hair)}
   if(c.coiffure==='Courts'){sphere(0,2.86,.02,.46,.18,.4,hair)}
   if(c.coiffure==='Frange')sphere(0,2.82,.31,.38,.16,.12,hair);
   // yeux, sourcils, nez et bouche sur l'avant (axe Z)
   for(const x of [-.18,.18]){sphere(x,2.59,.374,.105,.075,.035,white);sphere(x,2.59,.409,.045,.052,.025,eyes);sphere(x,2.59,.43,.021,.027,.012,dark)}
   const browMat=mat('#49352e');for(const x of [-.18,.18]){const b=sphere(x,2.73,.38,.13,c.sourcils==='Épais'?.045:.022,.035,browMat);b.rotation.z=x<0?-.12:.12}
   sphere(0,2.45,.42,.065,.11,.08,skin);
   const mouthMat=mat('#914f50');const mouth=new T.Mesh(new T.TorusGeometry(.09,.014,8,24,Math.PI),mouthMat);mouth.position.set(0,2.34,.392);mouth.rotation.z=Math.PI;model.add(mouth);
   // bras
   for(const side of [-1,1]){const arm=cylinder(side*.62,1.48,0,.105,.12,.76,shirt);arm.rotation.z=side*-.12;sphere(side*.68,1.05,.02,.12,.14,.12,skin)}
   // accessoires distinctifs
   if(c.accessoire==='Lunettes'){const glass=mat('#35475d');for(const x of [-.18,.18]){const ring=new T.Mesh(new T.TorusGeometry(.13,.018,8,32),glass);ring.position.set(x,2.59,.43);model.add(ring)}const bridge=new T.Mesh(new T.BoxGeometry(.09,.018,.02),glass);bridge.position.set(0,2.59,.44);model.add(bridge)}
   if(c.accessoire==='Casquette'||c.accessoire==='Bonnet'){sphere(0,3.06,.02,.5,.13,.43,mat(c.accessoire==='Casquette'?'#b65c4a':'#7b668e'));if(c.accessoire==='Casquette')sphere(0,2.99,.38,.34,.035,.2,mat('#b65c4a'))}
   if(c.accessoire==='Collier'){const ring=new T.Mesh(new T.TorusGeometry(.2,.018,8,48),mat('#c9a65e'));ring.position.set(0,1.91,.28);ring.rotation.x=Math.PI/2;model.add(ring)}
   if(c.accessoire==='Boucles d’oreilles'){for(const x of [-.48,.48])sphere(x,2.39,.02,.045,.07,.035,mat('#c9a65e'))}
   // lumière et pose légèrement vivante
  }
  build(character||{});
  let width=0,height=0;function resize(){const rect=canvas.getBoundingClientRect();width=Math.max(1,rect.width);height=Math.max(1,rect.height);renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix()}const ro=new ResizeObserver(resize);ro.observe(canvas);resize();
  let dragging=false,lastX=0;canvas.addEventListener('pointerdown',e=>{dragging=true;lastX=e.clientX;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{if(!dragging)return;group.rotation.y+=(e.clientX-lastX)*.012;lastX=e.clientX});canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
  let frame;const animate=()=>{if(!canvas.isConnected){cancelAnimationFrame(frame);ro.disconnect();renderer.dispose();return}if(!dragging)group.rotation.y+=.0025;renderer.render(scene,camera);frame=requestAnimationFrame(animate)};animate();
  host._update3d=c=>build(c);
 }).catch(()=>{host.innerHTML=avatar(character||{},true)+'<p class="avatar-3d-fallback">L’aperçu 3D n’a pas pu se charger. Vérifie ta connexion puis actualise la page.</p>'});
}

function customizer(){const host=$('#char-editor');if(!host||host.dataset.humanized)return;host.dataset.humanized='1';const c={...defaults,...savedCharacter()};host.innerHTML+='<div class="avatar-workshop"><div class="avatar-preview" id="avatar-preview">'+avatar(c,true)+'<p class="avatar-name">'+esc(c.name||'Ton personnage')+'</p></div><div class="avatar-controls"><div class="avatar-heading"><span class="eyebrow">ATELIER DE PERSONNAGE</span><h3>À quoi ressemble ton personnage ?</h3><p>Change les détails comme tu veux. Tu peux revenir ici à tout moment.</p></div>'+fields.map(([key,label,opts])=>'<label class="avatar-field">'+label+'<select data-avatar="'+key+'">'+opts.map(([val,name])=>'<option value="'+esc(val)+'" '+(String(c[key])===String(val)?'selected':'')+'>'+esc(name)+'</option>').join('')+'</select></label>').join('')+'<p class="muted avatar-saved" id="avatar-saved">Les changements sont enregistrés sur cet appareil.</p></div></div>';
setup3DAvatar($('#avatar-preview'),c);host.querySelectorAll('[data-avatar]').forEach(el=>el.addEventListener('change',()=>{const patch={};host.querySelectorAll('[data-avatar]').forEach(x=>patch[x.dataset.avatar]=x.value);saveCharacter(patch);const current={...savedCharacter(),...patch};if($('#avatar-preview')._update3d)$('#avatar-preview')._update3d(current);else setup3DAvatar($('#avatar-preview'),current);$('#avatar-saved').textContent='Apparence enregistrée ✓'}));
const save=$('#char-save');if(save&&!save.dataset.avatarHook){save.dataset.avatarHook='1';save.addEventListener('click',()=>setTimeout(()=>{const patch={};host.querySelectorAll('[data-avatar]').forEach(x=>patch[x.dataset.avatar]=x.value);saveCharacter(patch);if($('#avatar-preview')._update3d)$('#avatar-preview')._update3d({...savedCharacter(),...patch});else setup3DAvatar($('#avatar-preview'),{...savedCharacter(),...patch});},0))}
}
function practice(){const stage=$('#story-stage');if(!stage||stage.querySelector('#extra-practice'))return;const d=read(),l=lang(),p=d.languageAdventure?.[l]||{},idx=(p.done||[]).length%6,key=l+':'+idx;const progress=p.questionProgress||{};const completed=progress[key]||[];const pool=questionBank[l];const order=pool.map((_,i)=>i).sort(()=>Math.random()-.5);const batch=order.slice(0,8);const box=document.createElement('section');box.className='extra-practice';box.id='extra-practice';box.innerHTML='<div class="extra-head"><span class="eyebrow">POUR ALLER PLUS LOIN</span><h3>Le petit entraînement du chapitre</h3><p>Huit nouvelles questions à chaque visite, pour pratiquer davantage que dans le dialogue.</p><div class="practice-progress"><span>'+completed.length+' / 8 réussies</span><div class="progressbar"><i style="width:'+Math.min(100,completed.length/8*100)+'%"></i></div></div></div><div class="practice-questions">'+batch.map((n,j)=>{const q=pool[n],done=completed.includes(n);return '<article class="practice-q" data-q="'+n+'"><div class="practice-qtop"><b>Question '+(j+1)+'</b><span>'+(done?'✓ Réussie':'')+'</span></div><p>'+esc(q[0])+'</p><div class="practice-options">'+q[1].map((o,i)=>'<button class="practice-option" data-answer="'+i+'" '+(done?'disabled':'')+'>'+esc(o)+'</button>').join('')+'</div><p class="practice-feedback">'+(done?'Bien joué, cette question est validée.':'')+'</p></article>'}).join('')+'</div>';
stage.appendChild(box);box.addEventListener('click',e=>{const btn=e.target.closest('[data-answer]');if(!btn)return;const card=btn.closest('[data-q]'),n=+card.dataset.q,q=pool[n],chosen=+btn.dataset.answer,feedback=card.querySelector('.practice-feedback');if(chosen===q[2]){const data=read(),ad=data.languageAdventure?.[l]||{};ad.questionProgress=ad.questionProgress||{};ad.questionProgress[key]=ad.questionProgress[key]||[];if(!ad.questionProgress[key].includes(n)){ad.questionProgress[key].push(n);ad.xp=(ad.xp||0)+5}data.languageAdventure[l]=ad;localStorage.setItem('capPremiereData',JSON.stringify(data));card.querySelectorAll('button').forEach(b=>b.disabled=true);card.querySelector('.practice-qtop span').textContent='✓ Réussie';feedback.textContent='Exact ! '+q[3]+' +5 XP';const count=box.querySelectorAll('.practice-qtop span');box.querySelector('.practice-progress span').textContent=[...count].filter(x=>x.textContent.includes('Réussie')).length+' / 8 réussies';box.querySelector('.progressbar i').style.width=([...count].filter(x=>x.textContent.includes('Réussie')).length/8*100)+'%'}else{btn.classList.add('wrong');feedback.textContent='Pas tout à fait. Réessaie : '+q[3]}})}
function polish(){const host=$('#char-editor');if(host)customizer();const stage=$('#story-stage');if(stage&&stage!==lastStage){lastStage=stage;practice()}}
const observer=new MutationObserver(()=>{polish()});observer.observe(document.documentElement,{childList:true,subtree:true});setTimeout(polish,250);
})();
