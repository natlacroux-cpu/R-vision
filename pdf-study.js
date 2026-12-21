/* Bibliothèque de cours PDF — stockage local et entraînement fondé sur les documents importés. */
(()=>{'use strict';
const DB='capPremierePDFs',STORE='documents',MAX_FILE=25*1024*1024,MAX_PAGES=100,MAX_TEXT=180000;
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let pdfLib=null,activeSubject='',activeTitle='',themes=[];
function db(){return new Promise((resolve,reject)=>{const q=indexedDB.open(DB,1);q.onupgradeneeded=()=>q.result.createObjectStore(STORE,{keyPath:'id'});q.onsuccess=()=>resolve(q.result);q.onerror=()=>reject(q.error)})}
async function dbAction(mode,fn){const d=await db();return new Promise((resolve,reject)=>{const tx=d.transaction(STORE,mode),s=tx.objectStore(STORE);let req;try{req=fn(s)}catch(e){reject(e);return}tx.oncomplete=()=>resolve(req?.result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)})}
const allDocs=()=>dbAction('readonly',s=>s.getAll());
const putDoc=x=>dbAction('readwrite',s=>s.put(x));
const delDoc=id=>dbAction('readwrite',s=>s.delete(id));
async function loadPdf(){if(window.pdfjsLib)return window.pdfjsLib;if(pdfLib)return pdfLib;pdfLib=(async()=>{const sources=[{script:'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',worker:'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js'},{script:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',worker:'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}];let last;for(const src of sources){try{if(!window.pdfjsLib)await new Promise((resolve,reject)=>{const sc=document.createElement('script');sc.src=src.script;sc.async=true;sc.onload=resolve;sc.onerror=()=>{sc.remove();reject(Error('CDN indisponible'))};document.head.appendChild(sc)});if(!window.pdfjsLib)throw Error('PDF.js ne s’est pas initialisé');window.pdfjsLib.GlobalWorkerOptions.workerSrc=src.worker;return window.pdfjsLib}catch(e){last=e}}throw Error('Le lecteur PDF ne peut pas être téléchargé. Vérifie la connexion internet puis réessaie. '+(last?.message||''))})();try{return await pdfLib}catch(e){pdfLib=null;throw e}}
function routeInfo(){const p=location.hash.replace(/^#/,'').split('/');if(p[0]!=='subject'||!p[1])return null;return{id:p[1],title:$('.pagehead h1')?.innerText?.replace(/^\S+\s/,'')||p[1]}}
function captureThemes(){themes=[...document.querySelectorAll('.chapterlist .chapter h3')].map(x=>x.innerText.replace(/^✓\s*/, '').replace(/^\d+\s*·\s*/,''));}
function injectTab(){const info=routeInfo(),tabs=$('.tabs');if(!info||!tabs)return;activeSubject=info.id;activeTitle=info.title;captureThemes();if($('#pdf-course-tab'))return;const b=document.createElement('button');b.id='pdf-course-tab';b.className='tab';b.type='button';b.textContent='📄 Mes cours PDF';tabs.appendChild(b)}
function panel(){return `<section class="pdf-library" id="pdf-library">
 <div class="pdf-intro"><div><span class="eyebrow">TA BIBLIOTHÈQUE PERSONNELLE</span><h2>Travaille à partir de tes propres cours</h2><p>Importe un PDF, associe-le à un chapitre, puis retrouve ses notions avec des questions et une recherche dans le document.</p></div><div class="pdf-mark">PDF</div></div>
 <div class="pdf-upload-grid"><label class="pdf-field">Thème / chapitre<select id="pdf-theme"><option value="__general" selected>Cours général</option>${themes.map(t=>'<option>'+esc(t)+'</option>').join('')}<option value="__custom">Autre thème…</option></select></label><label class="pdf-field">Nom du thème (si autre)<input id="pdf-custom-theme" placeholder="Ex. La mondialisation" disabled></label></div>
 <div class="pdf-drop" id="pdf-drop" role="group" aria-label="Importer des cours PDF"><input id="pdf-file" class="pdf-file-input" type="file" accept=".pdf,application/pdf" multiple><span class="pdf-drop-icon">＋</span><strong>Ajouter un ou plusieurs cours en PDF</strong><small>PDF jusqu’à 25 Mo chacun · extraction du texte dans ton navigateur</small><button class="pdf-select" id="pdf-choose" type="button">Choisir des fichiers</button><small>Tu peux aussi déposer les PDF dans cette zone.</small></div>
 <div id="pdf-status" class="pdf-status" aria-live="polite"></div>
 <div class="pdf-documents"><div class="pdf-section-head"><div><h3>Mes documents</h3><p>Ils restent enregistrés sur cet appareil.</p></div><span id="pdf-count" class="pill">0 document</span></div><div id="pdf-doc-list" class="pdf-doc-list"><p class="muted">Chargement…</p></div></div>
 <div id="pdf-workspace" class="pdf-workspace hidden"></div>
 <p class="pdf-privacy">🔒 Tes fichiers et le texte extrait sont conservés localement dans ce navigateur. Ils ne sont pas envoyés à un serveur. Les questions sont construites à partir du texte extractible du PDF ; un document scanné sans texte nécessitera une reconnaissance OCR externe.</p>
 </section>`}
async function renderLibrary(){const target=$('#tabcontent');if(!target)return;target.innerHTML=panel();document.querySelectorAll('.tabs .tab').forEach(t=>{t.classList.remove('active');t.removeAttribute('aria-current')});$('#pdf-course-tab')?.classList.add('active');$('#pdf-course-tab')?.setAttribute('aria-current','page');const sel=$('#pdf-theme'),custom=$('#pdf-custom-theme');sel.addEventListener('change',()=>{custom.disabled=sel.value!=='__custom';if(!custom.disabled)custom.focus()});const fileInput=$('#pdf-file'),drop=$('#pdf-drop');$('#pdf-choose').addEventListener('click',()=>fileInput.click());fileInput.addEventListener('change',async e=>{const files=[...e.target.files];e.target.value='';if(files.length)await importFiles(files)});drop.addEventListener('click',e=>{if(e.target.closest('button'))return;if(e.target===drop||e.target.closest('strong,small,.pdf-drop-icon'))fileInput.click()});['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.add('dragging')}));['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,e=>{e.preventDefault();drop.classList.remove('dragging')}));drop.addEventListener('drop',e=>{const files=[...(e.dataTransfer?.files||[])];if(files.length)importFiles(files)});await refreshDocs()}
function chosenTheme(){const v=$('#pdf-theme')?.value;if(v==='__custom')return $('#pdf-custom-theme')?.value.trim()||'';if(v==='__general'||!v)return 'Cours général';return v}
async function extract(file){
 const lib=await loadPdf(),bytes=await file.arrayBuffer(),pdf=await lib.getDocument({data:new Uint8Array(bytes)}).promise;
 if(pdf.numPages>MAX_PAGES)throw Error('Ce document dépasse la limite de '+MAX_PAGES+' pages.');
 const pages=[];let text='';
 for(let n=1;n<=pdf.numPages;n++){
  const page=await pdf.getPage(n),content=await page.getTextContent(),rows=[];
  for(const item of content.items){if(!item.str?.trim())continue;const y=Number(item.transform?.[5]||0),x=Number(item.transform?.[4]||0);let row=rows.find(r=>Math.abs(r.y-y)<3);if(!row){row={y,items:[]};rows.push(row)}row.items.push({x,str:item.str.trim()})}
  rows.sort((a,b)=>b.y-a.y);
  const lines=rows.map(row=>{row.items.sort((a,b)=>a.x-b.x);let line='',lastX=null;for(const it of row.items){if(lastX!==null)line+=(it.x-lastX>38?'  |  ':' ');line+=it.str;lastX=it.x+Math.max(4,it.str.length*4)}return line.replace(/\s+/g,' ').trim()}).filter(Boolean);
  const pageText=lines.join('\n');if(pageText)pages.push({page:n,text:pageText});text+='\n[Page '+n+']\n'+pageText;
 }
 text=text.slice(0,MAX_TEXT);if(text.replace(/\[Page \d+\]/g,'').trim().length<30)throw Error('Aucun texte exploitable trouvé. Ce PDF est peut-être un scan ou une image.');
 return{bytes,pages,text,numPages:pdf.numPages}
}
async function importFiles(files){const status=$('#pdf-status'),theme=chosenTheme();if(!status)return;if(!theme){status.textContent='Choisis d’abord un chapitre ou indique un thème.';return}const valid=files.filter(f=>f&&(f.type==='application/pdf'||f.name?.toLowerCase().endsWith('.pdf')));if(!valid.length){status.textContent='Aucun PDF reconnu. Choisis un fichier portant l’extension .pdf.';return}if(!('indexedDB'in window)){status.textContent='Le stockage de fichiers n’est pas disponible dans ce navigateur. Essaie Safari ou Chrome à jour.';return}let ok=0;for(const file of valid){try{if(file.size>MAX_FILE)throw Error('Fichier trop volumineux (maximum 25 Mo).');if(file.size<8)throw Error('Le fichier semble vide ou invalide.');status.textContent='Lecture de « '+file.name+' »…';const result=await extract(file);const doc={id:(window.crypto?.randomUUID?.()||String(Date.now())+'-'+Math.random().toString(36).slice(2)),subject:activeSubject,subjectName:activeTitle,theme,fileName:file.name,size:file.size,added:Date.now(),numPages:result.numPages,text:result.text,pages:result.pages,blob:new Blob([result.bytes],{type:'application/pdf'})};await putDoc(doc);ok++;status.textContent='✓ « '+file.name+' » importé ('+ok+'/'+valid.length+').'}catch(e){status.textContent='Échec pour « '+file.name+' » : '+(e?.message||'erreur inconnue')+' — Vérifie que le PDF n’est pas protégé par mot de passe et qu’il contient du texte sélectionnable.';console.error('Import PDF:',file.name,e)}}await refreshDocs();if(ok)status.textContent='✓ '+ok+' fichier(s) PDF ajouté(s) à « '+theme+' ».'}
function fmtSize(n){return n<1024*1024?Math.round(n/1024)+' Ko':(n/1024/1024).toFixed(1)+' Mo'}
async function refreshDocs(){const list=$('#pdf-doc-list');if(!list)return;try{const docs=(await allDocs()).filter(d=>d.subject===activeSubject).sort((a,b)=>b.added-a.added);$('#pdf-count').textContent=docs.length+' document'+(docs.length>1?'s':'');if(!docs.length){list.innerHTML='<div class="pdf-empty"><span>📂</span><p>Pas encore de cours importé pour cette matière.</p><small>Choisis un thème et ajoute ton premier PDF.</small></div>';return}list.innerHTML=docs.map(d=>'<article class="pdf-doc" data-doc="'+esc(d.id)+'"><div class="pdf-file-icon">PDF</div><div class="pdf-doc-main"><strong>'+esc(d.fileName)+'</strong><span>'+esc(d.theme)+' · '+d.numPages+' page(s) · '+fmtSize(d.size)+'</span></div><button class="pdf-open" data-open="'+esc(d.id)+'">Étudier</button><button class="pdf-delete" data-delete="'+esc(d.id)+'" aria-label="Supprimer '+esc(d.fileName)+'">×</button></article>').join('')}catch(e){list.textContent='Le stockage local est indisponible : '+e.message}}
function sentences(doc){return doc.pages.flatMap(p=>p.text.split(/(?<=[.!?])\s+/).map(s=>({text:s.trim(),page:p.page}))).filter(x=>x.text.length>65&&x.text.length<450&&!/^\[Page/.test(x.text))}
function keywords(s){return (s.toLowerCase().match(/[\p{L}][\p{L}'’-]{4,}/gu)||[]).filter(w=>!['alors','ainsi','entre','cette','celui','celles','comme','dans','depuis','leurs','notre','votre','elles','cependant','notamment','plusieurs','chaque','selon','peuvent','doivent','être','avoir','faire','which','there','their','these','those','about','because','would','could','should'].includes(w))}
function normalize(s){return String(s||'').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ').trim()}
function isLanguageSubject(doc){return ['anglais','espagnol','llcer'].includes(String(doc.subject||'').toLowerCase())}
function vocabularyPairs(doc){
 const found=[],seen=new Set();
 for(const p of doc.pages||[])for(const raw of String(p.text||'').split(/\n+/)){
  const line=raw.replace(/^\[Page \d+\]\s*/,'').trim();if(line.length<3||line.length>150)continue;
  const parts=line.split(/\s+\|\s+|\s+[–—-]\s+|\s*[:=→]\s*/).map(x=>x.trim()).filter(Boolean);
  if(parts.length<2)continue;const left=parts[0],right=parts.slice(1).join(' ; ');
  if(left.length>55||right.length>90||/[.!?]{1,}/.test(left)||/[.!?]{1,}/.test(right))continue;
  const a=normalize(left),b=normalize(right);if(a.length<2||b.length<2||a.split(' ').length>7||b.split(' ').length>12)continue;
  const key=a+'=>'+b;if(seen.has(key))continue;seen.add(key);found.push({left,right,page:p.page,source:line});
 }
 return found;
}
function isVocabularyFocused(doc,pairs=vocabularyPairs(doc)){
 if(!isLanguageSubject(doc)||pairs.length<3)return false;
 const lines=(doc.pages||[]).flatMap(p=>String(p.text||'').split(/\n+/)).map(s=>s.trim()).filter(s=>s.length>2);
 const ratio=pairs.length/Math.max(1,lines.length),prose=sentences(doc).filter(s=>s.text.length>95).length;
 return ratio>=.35||prose<3;
}
function makeVocabularyQuiz(doc){
 const pool=vocabularyPairs(doc).slice().sort(()=>Math.random()-.5),qs=[];
 for(let i=0;i<Math.min(12,pool.length);i++){
  const p=pool[i],reverse=i%2===1,correct=reverse?p.left:p.right;
  const distractors=pool.filter(x=>x!==p).map(x=>reverse?x.left:x.right).filter(x=>normalize(x)!==normalize(correct));
  const options=[correct];for(const d of distractors){if(!options.some(o=>normalize(o)===normalize(d)))options.push(d);if(options.length===4)break}
  while(options.length<4)options.push('Aucune de ces réponses');const shuffled=options.sort(()=>Math.random()-.5);
  qs.push({type:'qcm',vocabulary:true,prompt:reverse?'Quel mot ou quelle expression correspond à cette traduction ?':'Quelle est la traduction de ce mot ou de cette expression ?',body:reverse?p.right:p.left,answer:correct,options:shuffled,source:p.source,page:p.page,explanation:reverse?'Dans ton document, « '+p.left+' » correspond à « '+p.right+' ».':'Dans ton document, « '+p.left+' » signifie « '+p.right+' ». Les synonymes indiqués dans la fiche sont conservés.'});
 }
 return qs;
}
function classifySentence(text){
 const t=text.toLowerCase();
 if(/\b(est défini comme|se définit comme|désigne|signifie|correspond à|est un[e]?|est l[e']|consiste à)\b/.test(t))return 'definition';
 if(/\b(parce que|car|en raison de|du fait de|provoque|entraîne|conduit à|permet de|favorise|cause)\b/.test(t))return 'cause';
 if(/\b(d'abord|ensuite|enfin|puis|premièrement|deuxièmement|étape)\b/.test(t))return 'process';
 if(/\b(comme|contrairement à|alors que|tandis que|plus que|moins que)\b/.test(t))return 'comparison';
 return 'idea';
}
function explainSentence(text){
 const kind=classifySentence(text);
 const lead={definition:'Cet extrait donne une définition ou précise le sens d’une notion.',cause:'Cet extrait établit un lien explicatif : il indique une cause, une conséquence ou un effet.',process:'Cet extrait décrit un ordre ou une étape d’un mécanisme.',comparison:'Cet extrait met en relation plusieurs éléments pour faire ressortir une différence ou une comparaison.',idea:'Cet extrait énonce une idée du cours. Pour l’expliquer, il faut identifier le sujet, l’information apportée et le lien logique entre les deux.'};
 return lead[kind]+' La correction s’appuie sur le passage original, et non sur une connaissance extérieure au document.';
}
function makeQuiz(doc){
 const ss=sentences(doc).map((s,i)=>({...s,i,kind:classifySentence(s.text),words:keywords(s.text)}))
  .filter(s=>s.text.length>=75&&s.words.length>=2)
  .sort((a,b)=>(b.words.length+a.text.length/180)-(a.words.length+b.text.length/180));
 if(ss.length<3)return null;
 const qs=[],used=new Set();
 const defs=ss.filter(s=>s.kind==='definition'),causes=ss.filter(s=>s.kind==='cause'),processes=ss.filter(s=>s.kind==='process');
 const categories=[{items:defs,label:'définition'},{items:causes,label:'relation explicative'},{items:processes,label:'étape ou mécanisme'},{items:ss,label:'idée principale'}];
 for(const group of categories){
  for(const item of group.items){
   if(qs.filter(q=>q.type==='qcm').length>=4)break;
   if(used.has(item.i))continue;
   const distractors=group.items.filter(x=>x.i!==item.i&&!used.has(x.i)&&x.text!==item.text).slice(0,3);
   if(distractors.length<3)continue;
   used.add(item.i);
   const answer=item.text.length>230?item.text.slice(0,227)+'…':item.text;
   const options=[answer,...distractors.map(x=>x.text.length>230?x.text.slice(0,227)+'…':x.text)].sort(()=>Math.random()-.5);
   const prompt=group.label==='définition'?'Quelle proposition donne la définition retenue par le cours ?':group.label==='relation explicative'?'Quel passage explique un lien de cause ou de conséquence ?':group.label==='étape ou mécanisme'?'Quel passage décrit une étape ou un ordre du mécanisme ?':'Quelle proposition restitue une idée développée dans le document ?';
   qs.push({type:'qcm',prompt,body:'Appuie-toi sur le sens précis des phrases du document. Une seule proposition correspond au type d’information demandé.',answer,options,source:item.text,page:item.page,explanation:explainSentence(item.text)});
  }
 }
 // Questions rédigées ancrées dans la structure réelle de chaque passage.
 const openPool=[...ss].sort((a,b)=>({definition:0,cause:1,process:2,comparison:3,idea:4}[a.kind]-({definition:0,cause:1,process:2,comparison:3,idea:4}[b.kind])));
 for(const item of openPool){
  if(qs.filter(q=>q.type==='open').length>=3)break;
  if(used.has(item.i))continue;used.add(item.i);
  const prompts={definition:'Reformule cette notion avec tes propres mots, puis précise ce qu’elle permet de comprendre.',cause:'Explique le lien de cause et de conséquence présenté dans cet extrait. Distingue bien le facteur déclencheur et son effet.',process:'Présente les étapes du mécanisme dans le bon ordre et explique le rôle de chacune.',comparison:'Présente les éléments comparés et explique clairement leur différence ou leur point commun.',idea:'Résume l’idée essentielle de cet extrait en une ou deux phrases, puis explique son intérêt dans le chapitre.'};
  qs.push({type:'open',prompt:prompts[item.kind],body:'Travaille à partir de cet extrait du cours : « '+item.text+' »',answer:item.text,page:item.page,source:item.text,explanation:explainSentence(item.text),kind:item.kind});
 }
 // Calculs seulement quand une relation littérale simple est effectivement présente.
 const formulas=[];
 for(const p of doc.pages){const re=/\b([A-Za-z])\s*=\s*([A-Za-z])\s*([×*\/+＋-])\s*([A-Za-z])\b/g;let m;while((m=re.exec(p.text))!==null){if(new Set([m[1].toLowerCase(),m[2].toLowerCase(),m[4].toLowerCase()]).size===3)formulas.push({result:m[1],left:m[2],op:m[3],right:m[4],page:p.page,source:m[0]})}}
 for(const f of formulas.slice(0,2)){const y=2+Math.floor(Math.random()*8);let x=2+Math.floor(Math.random()*8);if(f.op==='/')x*=y;const symbol=f.op==='*'?'×':f.op==='＋'?'+':f.op;const value=f.op==='/'?x/y:f.op==='×'||f.op==='*'?x*y:f.op==='+'||f.op==='＋'?x+y:x-y;
  qs.push({type:'calc',prompt:'Application guidée de la formule',body:'Le document donne la relation '+f.source+'. Avec '+f.left+' = '+x+' et '+f.right+' = '+y+', calcule '+f.result+'. Présente la formule, le remplacement des valeurs et le résultat.',answer:String(value),explanation:'1. Formule de départ : '+f.result+' = '+f.left+' '+symbol+' '+f.right+'. 2. Remplacement : '+f.result+' = '+x+' '+symbol+' '+y+'. 3. Calcul : '+f.result+' = '+value+'.',page:f.page,source:f.source});
 }
 return qs.length?qs.sort(()=>Math.random()-.5):null;
}
function workspace(doc){const box=$('#pdf-workspace');if(!box)return;const quiz=makeQuiz(doc);box.classList.remove('hidden');box.dataset.doc=doc.id;box.innerHTML='<div class="pdf-work-head"><div><span class="eyebrow">'+esc(doc.theme)+'</span><h3>'+esc(doc.fileName)+'</h3><p>'+doc.numPages+' page(s) · '+esc(doc.subjectName)+'</p></div><button class="pdf-close" id="pdf-close">Fermer ×</button></div><div class="pdf-tools"><button class="pdf-mode active" data-mode="quiz">🎯 Questions variées</button><button class="pdf-mode" data-mode="ask">🔎 Poser une question</button><button class="pdf-mode" data-mode="cards">🗂️ Cartes mémoire</button><button class="pdf-mode" data-mode="mindmap">🧠 Carte mentale</button></div><div id="pdf-mode-content"></div>';box._doc=doc;box._quiz=quiz;showMode('quiz')}
function showMode(mode){const box=$('#pdf-workspace'),doc=box?._doc,content=$('#pdf-mode-content');if(!doc||!content)return;box.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===mode));if(mode==='mindmap'){renderMindmap(doc,content);return}if(mode==='ask'){content.innerHTML='<div class="pdf-ask"><label for="pdf-question">Que veux-tu comprendre dans ce cours ?</label><div class="pdf-ask-row"><input id="pdf-question" placeholder="Ex. Quelles sont les causes de… ?"><button class="primary" id="pdf-ask-btn">Rechercher</button></div><div id="pdf-answer" aria-live="polite"></div><small>La recherche consulte d’abord ton PDF. Si le cours ne contient pas la réponse, tu peux lancer une recherche web ciblée vers des sources institutionnelles et scientifiques.</small></div>';$('#pdf-ask-btn').addEventListener('click',()=>answerQuestion(doc,$('#pdf-question').value));$('#pdf-question').addEventListener('keydown',e=>{if(e.key==='Enter')answerQuestion(doc,e.target.value)});return}if(mode==='cards'){const ss=sentences(doc).sort(()=>Math.random()-.5).slice(0,12);content.innerHTML='<div class="pdf-cards-intro">Retourne chaque carte pour afficher une idée à retenir du document.</div><div class="pdf-flashcards">'+ss.map((s,i)=>'<button class="pdf-flashcard" data-flip="'+i+'"><span>CARTE '+(i+1)+'</span><strong>Quelle idée essentielle retenir ?</strong><em>Afficher la réponse ↻</em><p class="hidden">'+esc(s.text)+' <small>Page '+s.page+'</small></p></button>').join('')+'</div>';return}
 const vocab=isVocabularyFocused(doc),qs=vocab?(makeVocabularyQuiz(doc)||[]):(box._quiz||[]);if(!qs.length){content.innerHTML='<p class="pdf-warning">Aucune question fiable n’a pu être créée à partir du texte extrait. Vérifie que le PDF contient du texte sélectionnable.</p>';return}box._quiz=qs;
 content.innerHTML='<div class="pdf-quiz-top"><p>'+(vocab?'Révise simplement le vocabulaire : retrouve la traduction ou le mot correspondant.':'QCM de compréhension, réponses rédigées et problèmes de calcul lorsque le cours contient une formule exploitable. Chaque correction renvoie au document.')+'</p><span id="pdf-score">0 / '+qs.length+'</span></div><div class="pdf-questions">'+qs.map((q,i)=>'<article class="pdf-question" data-question="'+i+'"><span class="pdf-q-number">QUESTION '+(i+1)+' · '+(q.type==='qcm'?'QCM SIMPLE':q.type==='calc'?'PROBLÈME / CALCUL':'RÉPONSE À RÉDIGER')+'</span><h4>'+q.prompt+'</h4><p class="pdf-q-body">'+esc(q.body)+'</p>'+(q.type==='qcm'?'<div class="pdf-q-options">'+q.options.map(o=>'<button data-choice="'+esc(o)+'">'+esc(o)+'</button>').join('')+'</div>': '<label class="pdf-answer-label">Ta réponse<textarea rows="3" placeholder="'+(q.type==='calc'?'Écris ton calcul et le résultat…':'Rédige ta réponse avec tes propres mots…')+'"></textarea></label><button class="pdf-correct">'+(q.type==='calc'?'Afficher la correction détaillée':'Comparer avec les éléments du cours')+'</button>')+'<div class="pdf-feedback" aria-live="polite"></div></article>').join('')+'</div><button class="pdf-new-quiz" id="pdf-new-quiz">↻ Générer une nouvelle série</button>'}
function answerQuestion(doc,question){
 const out=$('#pdf-answer');if(!out)return;
 const q=normalize(question),raw=(question.toLowerCase().match(/[\p{L}][\p{L}'’-]{2,}/gu)||[]);
 const stop=new Set(['que','quoi','qui','quel','quelle','quels','quelles','dans','pour','avec','sans','sur','est','sont','une','des','les','aux','du','de','la','le','un','et','ou','comment','pourquoi','donne','moi','cours','document','expliquer','this','that','what','when','where','which','with','from','the','and','for','como','cuando','donde','para','una','unos','unas','los','las','del']);
 const terms=[...new Set(raw.map(normalize).filter(w=>w.length>=3&&!stop.has(w)))];
 if(!terms.length){out.innerHTML='<p>Écris une question avec au moins une notion précise du cours.</p>';return}
 const variants={cause:['causes','causal','origine','origines','facteur','facteurs','raison','raisons','because','causa','motivo'],consequence:['consequences','effet','effets','impact','impacts','resultat','therefore','consecuencia'],definition:['definir','signifie','designe','meaning','means','significado'],exemple:['exemples','illustration','example','ejemplo'],avantage:['avantages','benefice','benefit','ventaja'],limite:['limites','inconvenient','drawback','limitation']};
 const expanded=new Set(terms);terms.forEach(t=>{for(const [k,v] of Object.entries(variants))if(t.startsWith(k)||k.startsWith(t)||v.includes(t)){expanded.add(k);v.forEach(x=>expanded.add(x))}});
 const candidates=[];
 for(const p of doc.pages||[])for(const sentence of String(p.text||'').split(/(?<=[.!?])\s+|\n+/).map(s=>s.trim()).filter(s=>s.length>=18&&s.length<=700)){
  const n=normalize(sentence),words=n.split(' '),hits=[...expanded].filter(t=>t.length>=3&&(n.includes(t)||words.some(w=>w.length>=4&&(w.startsWith(t)||t.startsWith(w)))));
  const originalHits=terms.filter(t=>n.includes(t)||words.some(w=>w.startsWith(t)||t.startsWith(w)));if(!hits.length)continue;
  let score=originalHits.length*4+hits.length;if(q.length>7&&n.includes(q))score+=12;
  if(/\b(definition|means|signifie|designe|correspond|because|car|entraine|conduit|therefore|por eso)\b/.test(n))score+=1.5;
  candidates.push({page:p.page,text:sentence,score,hits:originalHits});
 }
 const seen=new Set(),best=[];candidates.sort((a,b)=>b.score-a.score).forEach(x=>{const key=normalize(x.text);if(!seen.has(key)){seen.add(key);best.push(x)}});
 const top=best.slice(0,5);if(!top.length){out.innerHTML='<div class="pdf-answer-summary"><h4>Je ne trouve pas la réponse dans ce PDF</h4><p>Je ne vais pas inventer une réponse. Lance une recherche complémentaire auprès de ressources institutionnelles et scientifiques, puis vérifie que la page consultée correspond bien au programme.</p>'+webResearchLinks(question,doc)+'</div>';return}
 out.innerHTML='<div class="pdf-answer-summary"><h4>Réponse retrouvée dans ton cours</h4><p>Voici les passages les plus pertinents du document, classés par pertinence. Si ces extraits ne suffisent pas, tu peux compléter avec une recherche externe fiable.</p><ol>'+top.slice(0,3).map(x=>'<li>'+esc(x.text)+' <small>(page '+x.page+')</small></li>').join('')+'</ol>'+webResearchLinks(question,doc)+'</div>'+top.slice(3).map(x=>'<article class="pdf-result"><p>'+esc(x.text)+'</p><small>Page '+x.page+' · notions repérées : '+esc(x.hits.join(', '))+'</small></article>').join('');
}

function webResearchLinks(question,doc){
 const q=String(question||'').trim();if(!q)return '';
 const subject=doc.subjectName||doc.subject||'Première';const query=q+' '+subject+' niveau Première';
 const targets=[
  ['Éduscol — ressources officielles','site:eduscol.education.fr '+query],
  ['Lumni — ressources pédagogiques','site:lumni.fr '+query],
  ['Vie-publique / institutions','site:vie-publique.fr '+query],
  ['Universités et publications scientifiques','site:*.edu OR site:*.fr université recherche '+query],
  ['Recherche web élargie',' '+query]
 ];
 return '<div class="pdf-web-fallback"><h5>Compléter avec des sources externes</h5><p>Ces recherches ouvrent des résultats web filtrés. Privilégie les sites publics, universitaires et les publications scientifiques ; vérifie l’auteur et la date.</p><div>'+targets.map(([label,term])=>'<a target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?q='+encodeURIComponent(term)+'">'+esc(label)+' ↗</a>').join('')+'</div><small>La recherche externe s’ouvre dans un nouvel onglet : le site ne prétend pas avoir lu ni vérifié automatiquement les pages obtenues.</small></div>';
}
function renderMindmap(doc,content){
 const lines=(doc.pages||[]).flatMap(p=>String(p.text||'').split(/\\n+/).map(s=>({text:s.trim(),page:p.page}))).filter(x=>x.text.length>3&&!/^\\[Page/.test(x.text));
 const headings=lines.filter(x=>x.text.length<85&&(/^[0-9IVX]+[.) -]/i.test(x.text)||/^(chapitre|partie|I\.|II\.|III\.|A\.|B\.)/i.test(x.text)));
 const pool=sentences(doc).filter(x=>x.text.length>65);
 const used=new Set();let branches=headings.slice(0,7).map(h=>({title:h.text.replace(/^[0-9IVX]+[.) -]*/i,''),page:h.page,items:[]}));
 if(!branches.length)branches=[{title:'Notions essentielles',page:1,items:[]}];
 const global=keywords(doc.text||'').reduce((m,w)=>(m[w]=(m[w]||0)+1,m),{});
 const ranked=pool.map(s=>({...s,score:keywords(s.text).reduce((n,w)=>n+(global[w]||0),0)})).sort((a,b)=>b.score-a.score);
 ranked.forEach(s=>{let idx=branches.length===1?0:Math.min(branches.length-1,Math.floor((s.page-1)/Math.max(1,doc.numPages)*branches.length));if(branches[idx].items.length<5&&!used.has(normalize(s.text))){branches[idx].items.push(s);used.add(normalize(s.text))}});
 if(branches.every(b=>!b.items.length)){ranked.slice(0,18).forEach((s,i)=>branches[Math.floor(i/4)%branches.length].items.push(s))}
 content.innerHTML='<div class="pdf-mindmap-intro"><h4>Carte mentale du document</h4><p>Les branches sont générées à partir des titres et des passages extraits du PDF. Vérifie les liens et complète les éléments si la mise en page du document est complexe.</p></div><div class="pdf-mindmap"><div class="pdf-mindmap-root">'+esc(doc.theme||doc.fileName)+'</div><div class="pdf-mindmap-branches">'+branches.map((b,i)=>'<section class="pdf-mindmap-branch"><button class="pdf-mindmap-title" aria-expanded="true">'+esc(b.title||('Partie '+(i+1)))+' <small>Page '+b.page+'</small></button><div class="pdf-mindmap-nodes">'+b.items.map(x=>'<details><summary>'+esc((keywords(x.text).slice(0,5).join(' · ')||'Idée importante'))+'</summary><p>'+esc(x.text)+'</p><small>Page '+x.page+'</small></details>').join('')+(b.items.length?'':'<p class="muted">Aucun passage clairement associé à cette partie.</p>')+'</div></section>').join('')}</div></div><button class="pdf-new-quiz" id="pdf-mindmap-print">Imprimer / enregistrer la carte mentale</button>';
}
\nfunction handleWorkspaceClick(e){const open=e.target.closest('[data-open]');if(open){allDocs().then(d=>{const doc=d.find(x=>x.id===open.dataset.open);if(doc)workspace(doc)});return}const del=e.target.closest('[data-delete]');if(del){if(confirm('Supprimer ce PDF et ses données enregistrées sur cet appareil ?'))delDoc(del.dataset.delete).then(refreshDocs);return}if(e.target.closest('#pdf-close')){$('#pdf-workspace').classList.add('hidden');return}const mode=e.target.closest('[data-mode]');if(mode){showMode(mode.dataset.mode);return}const mindPrint=e.target.closest('#pdf-mindmap-print');if(mindPrint){window.print();return}const mindTitle=e.target.closest('.pdf-mindmap-title');if(mindTitle){const nodes=mindTitle.nextElementSibling;nodes.classList.toggle('collapsed');mindTitle.setAttribute('aria-expanded',String(!nodes.classList.contains('collapsed')));return}const flip=e.target.closest('[data-flip]');if(flip){flip.classList.toggle('flipped');flip.querySelector('p').classList.toggle('hidden');flip.querySelector('em').textContent=flip.classList.contains('flipped')?'Masquer la réponse ↻':'Afficher la réponse ↻';return}const choice=e.target.closest('[data-choice]');if(choice){const card=choice.closest('[data-question]'),q=$('#pdf-workspace')._quiz[+card.dataset.question];if(card.dataset.done)return;card.dataset.done='1';const ok=choice.dataset.choice===q.answer;card.querySelectorAll('[data-choice]').forEach(b=>{b.disabled=true;if(b.dataset.choice===q.answer)b.classList.add('correct');else if(b===choice)b.classList.add('wrong')});const feedback=ok?(q.vocabulary?'Bonne réponse !':'Tu as retenu la bonne idée.'):(q.vocabulary?'Pas tout à fait. La bonne réponse est : '+q.answer+'.':'Cette proposition ne répond pas à la notion ciblée.');card.querySelector('.pdf-feedback').innerHTML='<strong>'+esc(feedback)+'</strong><p>'+esc(q.explanation||('Le cours formule cette idée ainsi : '+q.source))+'</p><small>Source : page '+q.page+'</small>';updateScore();return}if(e.target.closest('.pdf-correct')){const card=e.target.closest('[data-question]'),q=$('#pdf-workspace')._quiz[+card.dataset.question],answer=card.querySelector('textarea')?.value.trim()||'';if(card.dataset.done)return;card.dataset.done='1';let html;if(q.type==='calc'){html='<strong>Correction détaillée :</strong><p>'+esc(q.explanation)+'</p><p>Compare chaque étape à ton calcul : la formule doit être recopiée, les valeurs remplacées à la bonne place, puis l’opération effectuée.</p>'}else{html='<strong>Correction et éléments à retrouver :</strong><p>'+esc(q.answer)+'</p><p>'+esc(q.explanation||'Cet extrait contient l’idée de référence du cours.')+'</p><p><b>Pour t’autoévaluer :</b> vérifie que ta réponse reprend la notion centrale, restitue correctement le lien logique et explique l’idée avec tes propres mots. Cette comparaison est un guide de correction, pas une notation automatique de ta rédaction.</p>'}html+='<small>Référence : page '+q.page+'. Extrait du cours : '+esc(q.source)+'</small>';card.querySelector('.pdf-feedback').innerHTML=html;card.querySelector('.pdf-correct').disabled=true;updateScore();return}if(e.target.closest('#pdf-new-quiz')){const doc=$('#pdf-workspace')._doc;$('#pdf-workspace')._quiz=makeQuiz(doc);showMode('quiz')}}
function updateScore(){const box=$('#pdf-workspace'),done=box.querySelectorAll('[data-question][data-done]').length,total=box._quiz.length;$('#pdf-score').textContent=done+' / '+total+' traitées'}
document.addEventListener('click',e=>{if(e.target.closest('#pdf-course-tab')){e.preventDefault();renderLibrary();return}if(e.target.closest('#pdf-library'))handleWorkspaceClick(e)});
const observer=new MutationObserver(()=>{const info=routeInfo();if(info)injectTab()});observer.observe(document.documentElement,{childList:true,subtree:true});window.addEventListener('hashchange',()=>setTimeout(injectTab,80));setTimeout(injectTab,300);
})();