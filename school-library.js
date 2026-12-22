/* Bibliothèque scolaire multi-niveaux — contenus intégrés, suivi local et outils de révision. */
(()=>{'use strict';
const LEVELS=[
{group:'École primaire',items:['CP','CE1','CE2','CM1','CM2']},
{group:'Collège',items:['6e','5e','4e','3e']},
{group:'Lycée général et technologique',items:['2nde','1re','Terminale']},
{group:'Lycée professionnel',items:['CAP','2nde professionnelle','1re professionnelle','Terminale professionnelle']},
{group:'Enseignement supérieur',items:['BTS 1','BTS 2','BUT 1','Licence 1','Licence 2','Licence 3']}
];
const SUBJECTS={
primary:['Français','Mathématiques','Questionner le monde','Sciences et technologie','Histoire-géographie','Anglais','Arts','EMC'],
middle:['Français','Mathématiques','Histoire','Géographie','Anglais','Espagnol','SVT','Physique-chimie','Technologie','EMC'],
high:['Mathématiques','Physique-chimie','SVT','Français','Histoire','Géographie','Anglais','Espagnol','Philosophie','SES','Enseignement scientifique','SNT','HGGSP','LLCER','NSI'],
vocational:['Français','Mathématiques','Histoire-géographie-EMC','Anglais','Économie-gestion','Prévention-santé-environnement','Enseignement professionnel'],
higher:['Mathématiques','Informatique','Économie','Droit','Comptabilité','Physique','Chimie','Biologie','Méthodologie']
};
const OFFICIAL='https://www.education.gouv.fr/programmes-scolaires-41483';
const PROGRAMME_REFERENCES={
primary:{label:'Programmes de l’école élémentaire',date:'17 novembre 2026',url:'https://www.education.gouv.fr/programmes-et-horaires-l-ecole-elementaire-9011',note:'Certains programmes révisés entrent en vigueur en 2026-2027. Vérifier la date d’application selon la classe et la matière.'},
middle:{label:'Programmes du collège',date:'17 novembre 2026',url:'https://www.education.gouv.fr/les-programmes-du-college-470408',note:'Les programmes sont organisés par cycles ; plusieurs enseignements de 5e évoluent à la rentrée 2026.'},
high:{label:'Enseigner au lycée général et technologique',date:'janvier 2026',url:'https://eduscol.education.gouv.fr/4368/enseigner-au-lycee-generaltechnologique',note:'Les attendus dépendent de la classe, de l’enseignement commun ou de spécialité et du programme de la session.'},
vocational:{label:'Programmes du lycée professionnel',date:'12 janvier 2026',url:'https://www.education.gouv.fr/programmes-du-lycee-professionnel-9869',note:'Les enseignements professionnels dépendent du référentiel propre à chaque spécialité de diplôme.'},
higher:{label:'Référentiels de l’enseignement supérieur',date:'consultation du 22 décembre 2026',url:'https://www.enseignementsup-recherche.gouv.fr/fr/la-licence-46163',note:'Les contenus dépendent de la spécialité de BTS, du parcours national de BUT ou de la mention et de l’établissement en licence.',extra:[{label:'BTS — référentiels et diplômes',url:'https://eduscol.education.gouv.fr/5583/le-brevet-de-technicien-superieur'},{label:'Licence — cadre national',url:'https://www.enseignementsup-recherche.gouv.fr/fr/la-licence-46163'},{label:'BUT — programme national',url:'https://www.enseignementsup-recherche.gouv.fr/fr/DUT-46582'}]}
};
function programmeInfo(level){const group=category(level),ref=PROGRAMME_REFERENCES[group]||PROGRAMME_REFERENCES.high;return ref;}
function programmeLinks(info){return '<a href="'+info.url+'" target="_blank" rel="noopener">'+escLib(info.label)+' ↗</a>'+(info.extra||[]).map(x=>' · <a href="'+x.url+'" target="_blank" rel="noopener">'+escLib(x.label)+' ↗</a>').join('');}

const $=s=>document.querySelector(s), escLib=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const getProfile=()=>data.schoolProfile||(data.schoolProfile={level:'1re',country:'France'});
let readingScrollHandler=null;
const available=(level)=>['1re',...Object.keys(window.CAP_SCHOOL_PACKS||{})].includes(level);
const category=level=>['CP','CE1','CE2','CM1','CM2'].includes(level)?'primary':['6e','5e','4e','3e'].includes(level)?'middle':['2nde','1re','Terminale'].includes(level)?'high':level.includes('professionnelle')||level==='CAP'?'vocational':'higher';
function levelSubjects(level){
 if(level==='1re')return subjects;
 const pack=window.CAP_SCHOOL_PACKS?.[level];
 if(pack){const existing=Object.entries(pack).map(([name,items])=>({id:'catalog-'+slug(name),name,icon:({Mathématiques:'📐',Français:'📚',Histoire:'🏛️',Géographie:'🗺️',Anglais:'🇬🇧',Espagnol:'🇪🇸',SVT:'🌱','Physique-chimie':'⚗️',SES:'📊',SNT:'💻',Philosophie:'💭'}[name]||'📘'),kind:'Cours intégrés',desc:'Cours et entraînements de '+level,chapters:items.map(x=>x[0])}));const names=new Set(existing.map(x=>x.name));const planned=(SUBJECTS[category(level)]||[]).filter(n=>!names.has(n)).map(name=>({id:'catalog-'+slug(name),name,icon:'📘',kind:'À compléter',desc:'Chapitres en cours de rédaction pour '+level,chapters:[]}));return [...existing,...planned];}
 return (SUBJECTS[category(level)]||[]).map((name,i)=>({id:'catalog-'+slug(name),name,icon:'📘',kind:'Catalogue à compléter',desc:'Contenus à rédiger pour '+level,chapters:[]}));
}
function state(){data.library=data.library||{favorites:[],learned:[],last:{}};return data.library}
function courseKey(s,chapter,level=getProfile().level||'1re'){return level+'::'+s.id+'|'+chapter}
function slug(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')}
function chapterContent(s,c){
 const level=getProfile().level||'1re';
 const packLesson=window.CAP_SCHOOL_PACKS?.[level]?.[s.name]?.find(x=>x[0]===c)?.[1];
 const l=packLesson||lessons[s.id]?.[c]||window.CURRICULUM_CARDS?.[s.id]?.[c];
 if(!l)return null;
 const libKey=courseKey(s,c,level);const docs=[...(typeof docsFor==='function'?docsFor(s.id,c):[]),...(data.libraryPdfDocs?.[libKey]||[])];
 let versions=typeof courseVersions==='function'?courseVersions(s,c,l,docs):[];
 const objectives=l.objectives||['Comprendre les notions et le vocabulaire du chapitre.','Savoir expliquer les mécanismes avec ses propres mots.','Appliquer la méthode à un exercice nouveau.'];
 const parts=l.parts||['Situer la notion dans le chapitre et identifier la question à laquelle elle répond.','Repérer les éléments essentiels et expliquer leurs relations.','Utiliser le vocabulaire précis et relier la notion à une situation concrète.'];
 const detailed=packLesson?[
 '# '+c,'## Introduction',l.summary,'## Objectifs d’apprentissage',...objectives.map(x=>'• '+x),
 '## I. Comprendre les notions fondamentales',...parts.slice(0,2).map((x,i)=>'### '+(i+1)+'. '+(i===0?'Repères et principes':'Explications et mécanismes')+'\n'+x),
 '## II. Approfondir et relier les idées',...parts.slice(2).map((x,i)=>'### '+(i+3)+'. '+(i===0?'Mise en relation':'Application')+'\n'+x),
 '## Définitions importantes',...(l.defs||[]).map(x=>'• '+x),
 '## Méthode à appliquer',l.method,'## Exemple expliqué',l.example,'## Exercices corrigés',
 ...(l.exercises||[]).flatMap((x,i)=>['### Exercice '+(i+1)+' — '+x.q,'**Correction :** '+x.a,'**Explication :** '+x.ex]),
 '## Erreurs fréquentes','• Confondre une définition avec un exemple particulier.','• Oublier de justifier une réponse ou de préciser les unités et le contexte.','• Appliquer une formule sans vérifier ses conditions d’utilisation.',
 '## Bilan du chapitre',l.summary+' La maîtrise du chapitre consiste à savoir définir les notions, expliquer leurs liens et les mobiliser dans une situation nouvelle.',
 '## À mémoriser',...(l.defs||[]).slice(0,6).map(x=>'• '+x),'• La démarche : '+l.method
 ].join('\n\n'):null;
 let complete=detailed||versions.find(v=>/Cours expliqué|cours complet|cours structuré/i.test(v.title))?.body||('# '+c+'\n\n## Introduction\n'+(l.summary||'')+'\n\n## Définitions\n'+(l.defs||[]).join('\n')+'\n\n## Méthode\n'+(l.method||'')+'\n\n## Exemple\n'+(l.example||''));
 let revision='# '+c+' — fiche de révision\n\n## Idée centrale\n'+(l.summary||'')+'\n\n## Définitions\n'+(l.defs||[]).map(x=>'• '+x).join('\n')+'\n\n## Méthode\n'+(l.method||'')+'\n\n## Exemple repère\n'+(l.example||'');
 let express='# '+c+' — fiche express\n\n'+(l.summary||'')+'\n\n**À savoir :**\n'+(l.defs||[]).slice(0,4).map(x=>'• '+x).join('\n')+'\n\n**Méthode :** '+(l.method||'')+'\n\n**Exemple :** '+(l.example||'');
 return {lesson:l,complete,revision,express,versions,exercises:l.exercises||[],documents:docs};
}
function renderLibrary(){
 const p=getProfile(),lib=state(),level=p.level||'1re',list=levelSubjects(level);
 const chosen=data.librarySelection||{subject:level==='1re'?'maths':'',chapter:''};
 const s=list.find(x=>x.id===chosen.subject),c=chosen.chapter,content=s&&c?chapterContent(s,c):null;
 const options=LEVELS.map(g=>'<optgroup label="'+g.group+'">'+g.items.map(v=>'<option '+(v===level?'selected':'')+'>'+v+'</option>').join('')+'</optgroup>').join('');
 const subjectsHtml=list.map(x=>'<button class="library-subject '+(x.id===chosen.subject?'selected':'')+'" data-lib-subject="'+escLib(x.id)+'"><span>'+escLib(x.icon||'📘')+'</span><strong>'+escLib(x.name)+'</strong><small>'+(x.chapters.length?x.chapters.length+' chapitres':'Catalogue prévu')+'</small></button>').join('');
 const chaptersHtml=s?.chapters?.length?s.chapters.map((x,i)=>'<button class="library-chapter '+(x===c?'selected':'')+'" data-lib-chapter="'+escLib(x)+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+escLib(x)+(lib.learned.includes(courseKey(s,x,level))?' ✓':'')+'</button>').join(''):'';
 const key=s&&c?courseKey(s,c,level):'',fav=lib.favorites.includes(key),learned=lib.learned.includes(key);
 const tab=data.libraryTab||'complete';
 const favoritesHtml=lib.favorites.length?'<div class="library-quicklinks"><strong>Mes favoris</strong>'+lib.favorites.map(k=>{const [grade,rest]=k.includes('::')?k.split('::'):[p.level,k], [sid,ch]=rest.split('|');return '<button class="library-fav-link" data-open-fav="'+escLib(k)+'">★ '+escLib(ch)+' <small>('+escLib(grade)+' · '+escLib(sid)+')</small></button>'}).join('')+'</div>':'';
 const body=content?renderContent(content,tab,s,c):s&&c?'<div class="library-empty"><h3>Ce chapitre est référencé, mais son cours détaillé n’est pas encore rédigé.</h3><p>Ce contenu sera ajouté après rédaction et vérification pédagogique.</p></div>':s?'<div class="library-empty"><h3>Choisis un chapitre</h3><p>Les chapitres documentés pour cette matière apparaîtront ici.</p></div>':'<div class="library-empty"><h3>Choisis une matière puis un chapitre</h3><p>La bibliothèque propose des cours intégrés pour la Première, la Seconde, la Terminale et plusieurs niveaux du collège. Les autres parcours sont en cours de rédaction.</p></div>';
 $('#app').innerHTML='<div class="crumb"><a href="#home">Accueil</a>　›　Bibliothèque scolaire</div><section class="pagehead"><div><span class="eyebrow">APPRENDRE SANS IMPORTER DE DOCUMENT</span><h1>📚 Bibliothèque de cours</h1><p>Choisis ton niveau, ta matière et ton chapitre. Les cours, fiches et exercices sont accessibles indépendamment de tes PDF.</p></div></section><section class="library-profile"><label class="field">Mon niveau scolaire<select id="libraryLevel">'+options+'</select></label><div><strong>Référentiel officiel de la filière</strong><p>'+escLib(programmeInfo(level).date)+' · '+escLib(programmeInfo(level).note)+'</p>'+programmeLinks(programmeInfo(level))+'<p class="muted">Le cadre officiel est référencé, mais chaque cours et chaque chapitre ne sont pas encore audités individuellement. Les contenus restent des supports de révision non homologués.</p></div></section>'+favoritesHtml+'<div class="library-layout"><aside class="library-sidebar"><h2>Matières</h2><div class="library-subjects">'+subjectsHtml+'</div></aside><aside class="library-chapters"><h2>Chapitres</h2>'+(chaptersHtml||'<p class="muted">Sélectionne une matière disponible.</p>')+'</aside><section class="library-main">'+(content?'<div class="library-course-head"><div><span class="eyebrow">'+escLib(s.name)+' · '+escLib(level)+'</span><h2>'+escLib(c)+'</h2><p>Référentiel consulté : '+escLib(programmeInfo(level).label)+' ('+escLib(programmeInfo(level).date)+'). Vérification détaillée de ce chapitre : non effectuée.</p></div><div class="actions"><button class="secondary" id="libFavorite">'+(fav?'★ Favori':'☆ Ajouter aux favoris')+'</button><button class="secondary" id="libLearned">'+(learned?'✓ Appris':'Marquer comme appris')+'</button>'+(subjects.some(x=>x.id===s.id)?'<button class="secondary" id="libImportPdf">Associer un PDF</button>':'')+'</div></div><div class="library-tabs"><button data-lib-tab="complete" class="'+(tab==='complete'?'active':'')+'">Cours complet</button><button data-lib-tab="revision" class="'+(tab==='revision'?'active':'')+'">Fiche de révision</button><button data-lib-tab="express" class="'+(tab==='express'?'active':'')+'">Fiche express</button><button data-lib-tab="practice" class="'+(tab==='practice'?'active':'')+'">S’entraîner</button><button data-lib-tab="ask" class="'+(tab==='ask'?'active':'')+'">Questionner le cours</button></div>'+body:'<div class="library-course-placeholder">'+body+'</div>')+'</section></div><p class="library-disclaimer">Les cours sont des supports pédagogiques de révision et ne sont pas officiellement validés par l’Éducation nationale. Les contenus affichés proviennent de la bibliothèque intégrée et peuvent nécessiter une vérification par rapport aux dernières évolutions du programme.</p>';
 $('#libraryLevel').addEventListener('change',e=>{p.level=e.target.value;data.librarySelection={subject:'',chapter:''};save();renderLibrary()});
 document.querySelectorAll('[data-lib-subject]').forEach(b=>b.addEventListener('click',()=>{data.librarySelection={subject:b.dataset.libSubject,chapter:''};save();renderLibrary()}));
 document.querySelectorAll('[data-lib-chapter]').forEach(b=>b.addEventListener('click',()=>{data.librarySelection={subject:chosen.subject,chapter:b.dataset.libChapter};data.library.last[key]=tab;save();renderLibrary()}));
 document.querySelectorAll('[data-lib-tab]').forEach(b=>b.addEventListener('click',()=>{data.libraryTab=b.dataset.libTab;data.library.last[key]=b.dataset.libTab;save();renderLibrary()}));
 $('#libFavorite')?.addEventListener('click',()=>toggle(lib.favorites,key));
 $('#libLearned')?.addEventListener('click',()=>toggle(lib.learned,key));
 $('#libImportPdf')?.addEventListener('click',()=>{location.hash='#subject/'+s.id+'/'+encodeURIComponent(c)});
 $('#libExport')?.addEventListener('click',()=>exportText(content[tab]||content.complete,c));
 if(content&&tab==='ask')wireAsk(content,s,c);
 if(content&&tab==='practice')wirePractice(content,s,c);
 if(content&&window.PDFStudy?.getDocuments){data.libraryPdfLoaded=data.libraryPdfLoaded||{};if(!data.libraryPdfLoaded[key]){data.libraryPdfLoaded[key]=true;window.PDFStudy.getDocuments(s.id,c).then(docs=>{data.libraryPdfDocs=data.libraryPdfDocs||{};data.libraryPdfDocs[key]=docs||[];save();if(getProfile().level===level&&data.librarySelection?.subject===s.id&&data.librarySelection?.chapter===c)renderLibrary()}).catch(()=>{})}}
 document.querySelectorAll('[data-open-fav]').forEach(b=>b.addEventListener('click',()=>{const [grade,rest]=b.dataset.openFav.includes('::')?b.dataset.openFav.split('::'):[p.level,b.dataset.openFav], [sid,ch]=rest.split('|');p.level=grade;const target=levelSubjects(grade).find(x=>x.id===sid);if(target){data.librarySelection={subject:sid,chapter:ch};data.libraryTab='complete';save();renderLibrary()}}));
 if(readingScrollHandler)window.removeEventListener('scroll',readingScrollHandler);
 if(content&&['complete','revision','express'].includes(tab)){lib.positions=lib.positions||{};const rk=key,restore=lib.positions[rk]||0;requestAnimationFrame(()=>window.scrollTo(0,restore));readingScrollHandler=()=>{lib.positions[rk]=window.scrollY;save()};window.addEventListener('scroll',readingScrollHandler,{passive:true})}else readingScrollHandler=null;
}
function toggle(arr,key){const i=arr.indexOf(key);if(i>=0)arr.splice(i,1);else arr.push(key);save();renderLibrary()}
function renderContent(content,tab,s,c){
 if(tab==='practice')return '<section class="library-practice"><h3>Entraînement du chapitre</h3><p>Choisis un format : QCM, texte à trous, questions ouvertes ou contrôle blanc.</p><div class="library-practice-modes"><button data-practice-mode="qcm">QCM</button><button data-practice-mode="blanks">Textes à trous</button><button data-practice-mode="open">Questions ouvertes</button><button data-practice-mode="exam">Contrôle blanc</button></div><div id="libraryPractice"></div></section>';
 if(tab==='compare'&&content.documents?.length)return '<section class="library-compare"><article><h3>Cours de la bibliothèque</h3>'+formatText(content.complete)+'</article><article><h3>Mon cours importé : '+escLib(content.documents[0].name)+'</h3>'+formatText(content.documents[0].text||"Aucun texte extrait.")+'</article></section>';
 if(tab==='ask')return '<section class="library-ask"><h3>Une question sur ce cours ?</h3><p>Recherche dans le contenu du chapitre ou utilise le professeur IA lorsqu’un serveur sécurisé est connecté.</p><textarea id="libraryQuestion" rows="3" placeholder="Ex. Explique-moi cette formule avec un exemple…"></textarea><button class="primary" id="libraryAskButton">Rechercher dans le cours</button><div id="libraryAnswer"></div></section><section class="teacher-ai" data-level="'+escLib(getProfile().level||'1re')+'" data-subject="'+escLib(s.name)+'" data-chapter="'+escLib(c)+'" data-context="'+escLib(content.complete.slice(0,8000))+'"><h3>🤖 Professeur IA</h3><p>Pose une question, demande une autre explication ou un exercice adapté à ton niveau. Le professeur s’appuie sur le cours affiché.</p><form id="teacherAIForm"><textarea id="teacherAIQuestion" rows="3" maxlength="2000" placeholder="Ex. Peux-tu m’expliquer cette notion étape par étape ?"></textarea><button class="primary" type="submit">Envoyer au professeur IA</button></form><p id="teacherAIStatus" class="muted" aria-live="polite"></p><div id="teacherAIAnswer" class="teacher-ai-answer" aria-live="polite"></div></section>';
 const text=tab==='revision'?content.revision:tab==='express'?content.express:content.complete;
 const key=s.id+'|'+c;
 return '<article class="library-reading" data-reading-key="'+escLib(key)+'">'+formatText(text)+'</article>'+(content.documents?.length?'<aside class="library-linked-docs"><strong>Documents de cours associés</strong><p>'+content.documents.map(d=>escLib(d.name)).join(' · ')+'</p><small>Ces documents importés restent enregistrés localement. Utilise l’onglet « Comparer avec mon cours » pour les confronter au cours de la bibliothèque.</small></aside>':'')+'<div class="library-export"><button class="secondary" id="libExport">Exporter cette fiche en .txt</button></div>';
}
function formatText(text){return String(text).split(/\n/).map(line=>{const t=escLib(line);if(/^### /.test(line))return '<h4>'+t.slice(4)+'</h4>';if(/^## /.test(line))return '<h3>'+t.slice(3)+'</h3>';if(/^# /.test(line))return '<h2>'+t.slice(2)+'</h2>';if(/^• /.test(line)||/^- /.test(line))return '<p class="library-bullet">'+t+'</p>';if(/^\d+\. /.test(line))return '<p class="library-step">'+t+'</p>';if(/^\*\*/.test(line))return '<p><strong>'+t.replace(/^\*\*|\*\*$/g,'')+'</strong></p>';return t?'<p>'+t+'</p>':''}).join('')}
function exportText(text,name){const blob=new Blob([text],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=slug(name)+'.txt';a.click();URL.revokeObjectURL(url)}
function wireAsk(content,s,c){
 $('#libraryAskButton').addEventListener('click',()=>{const q=$('#libraryQuestion').value.trim(),out=$('#libraryAnswer');if(!q){out.innerHTML='<p>Écris une question pour commencer.</p>';return}const plain=content.complete.replace(/^#+ /gm,'').split(/(?<=[.!?])\s+|\n+/).filter(x=>x.length>35),terms=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/\W+/).filter(x=>x.length>3),rank=plain.map(t=>({t,score:terms.filter(w=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(w)).length})).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,4);out.innerHTML=rank.length?'<h4>Éléments retrouvés dans le cours</h4>'+rank.map(x=>'<blockquote>'+escLib(x.t)+'</blockquote>').join('')+'<p class="muted">Recherche locale dans le cours sélectionné.</p>':'<p>Aucun passage suffisamment proche n’a été retrouvé. Essaie avec les mots-clés du chapitre ou consulte la fiche complète.</p>'});
 window.CapTeacherAI?.wire();
}
function wirePractice(content,s,c){
 const defs=content.lesson.defs||[],base=[...(content.exercises||[])];
 const qcm=defs.map(d=>({q:'Quelle définition correspond à la notion « '+d.split(':')[0]+' » ?',a:d,choices:[d,...defs.filter(x=>x!==d).slice(0,3)],ex:'La définition attendue figure dans le cours.'}));
 const blanks=defs.map(d=>({q:'Complète : ______ : '+(d.split(':').slice(1).join(':').trim()||d),a:d.split(':')[0].trim(),ex:'Le mot attendu est le terme défini dans le cours.'}));
 const open=base.concat(defs.map(d=>({q:'Explique avec tes mots : '+d.split(':')[0],a:d,ex:'Référence du cours : '+d})));
 const modes={qcm,blanks,open,exam:[...qcm.slice(0,2),...blanks.slice(0,2),...open.slice(0,4)]};
 document.querySelectorAll('[data-practice-mode]').forEach(btn=>btn.addEventListener('click',()=>{
  const mode=btn.dataset.practiceMode,qs=modes[mode]||open;
  $('#libraryPractice').innerHTML=qs.length?qs.map((q,i)=>'<article class="library-question"><strong>'+String(i+1)+'. '+escLib(q.q)+'</strong>'+(q.choices?'<div class="library-qcm">'+q.choices.map(ch=>'<label><input type="radio" name="libq'+i+'" value="'+escLib(ch)+'"> '+escLib(ch)+'</label>').join('')+'</div><button class="secondary" data-check-qcm="'+i+'">Vérifier ma réponse</button><p id="libq-feedback'+i+'"></p>':'<textarea rows="2" id="liba'+i+'" placeholder="Rédige ta réponse…"></textarea>')+'<details><summary>Voir la correction détaillée</summary><p><strong>Réponse attendue :</strong> '+escLib(q.a||'')+'</p><p>'+escLib(q.ex||'Reprends la notion dans le cours.')+'</p></details></article>').join(''):'<p>Les exercices de ce chapitre sont en cours de rédaction. Revois les définitions et les questions de restitution.</p>';
  document.querySelectorAll('[data-check-qcm]').forEach(check=>check.addEventListener('click',()=>{const i=check.dataset.checkQcm,chosen=document.querySelector('input[name="libq'+i+'"]:checked'),fb=$('#libq-feedback'+i),correct=qs[+i]?.a;fb.textContent=!chosen?'Choisis une réponse.':chosen.value===correct?'Bonne réponse !':'Pas encore : consulte la correction et réessaie.';fb.className=chosen&&chosen.value===correct?'library-feedback-good':'library-feedback-note'}));
 }));
}
const originalRoute=route;
route=function(){const hash=location.hash||'#home';if(hash.split('?')[0]==='#library'){renderLibrary();return}originalRoute()};
const originalHome=renderHome;
renderHome=function(){originalHome();const p=getProfile();const node=document.createElement('section');node.className='library-home';node.innerHTML='<div><span class="eyebrow">NOUVEAU · BIBLIOTHÈQUE SCOLAIRE</span><h2>Apprends sans importer de PDF</h2><p>Choisis ta classe, ouvre un chapitre et retrouve le cours, les fiches et les exercices intégrés.</p></div><div><label class="field">Ma classe<select id="homeSchoolLevel">'+LEVELS.map(g=>'<optgroup label="'+g.group+'">'+g.items.map(v=>'<option '+(v===p.level?'selected':'')+'>'+v+'</option>').join('')+'</optgroup>').join('')+'</select></label><button class="primary" id="openSchoolLibrary">Ouvrir la bibliothèque →</button></div>';$('#app').prepend(node);$('#homeSchoolLevel').addEventListener('change',e=>{p.level=e.target.value;save()});$('#openSchoolLibrary').addEventListener('click',()=>{p.level=$('#homeSchoolLevel').value;save();location.hash='#library'})};
const oldRenderLesson=renderLesson;
renderLesson=function(s,c){oldRenderLesson(s,c);const content=chapterContent(s,c);if(!content)return;const app=$('#app');if(!app||app.querySelector('.library-lesson-link'))return;const el=document.createElement('div');el.className='library-lesson-link';el.innerHTML='<p>Retrouve aussi ce chapitre dans la bibliothèque scolaire avec ses trois formats.</p><button class="secondary">Ouvrir dans la bibliothèque</button>';el.querySelector('button').addEventListener('click',()=>{data.librarySelection={subject:s.id,chapter:c};data.libraryTab='complete';save();location.hash='#library'});app.append(el)};
window.CapSchoolLibrary={levels:LEVELS,subjects:SUBJECTS,render:renderLibrary,available};
window.addEventListener('hashchange',()=>{if((location.hash||'').split('?')[0]==='#library')renderLibrary()});
if((location.hash||'#home').split('?')[0]==='#library')renderLibrary();else if((location.hash||'#home').split('?')[0]==='#home')renderHome();
})();
