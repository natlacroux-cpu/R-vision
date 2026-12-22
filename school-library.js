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
const $=s=>document.querySelector(s), escLib=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const getProfile=()=>data.schoolProfile||(data.schoolProfile={level:'1re',country:'France'});
const available=(level)=>['1re'].includes(level);
const category=level=>['CP','CE1','CE2','CM1','CM2'].includes(level)?'primary':['6e','5e','4e','3e'].includes(level)?'middle':['2nde','1re','Terminale'].includes(level)?'high':level.includes('professionnelle')||level==='CAP'?'vocational':'higher';
function levelSubjects(level){if(level==='1re')return subjects;return (SUBJECTS[category(level)]||[]).map((name,i)=>({id:'catalog-'+i,name,icon:'📘',kind:'Bibliothèque en construction',desc:'Matière prévue dans le catalogue '+level,chapters:[]}));}
function state(){data.library=data.library||{favorites:[],learned:[],last:{}};return data.library}
function slug(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')}
function chapterContent(s,c){
 const l=lessons[s.id]?.[c]||window.CURRICULUM_CARDS?.[s.id]?.[c];
 if(!l)return null;
 const docs=window.PDFStudy?.getDocuments?window.PDFStudy.getDocuments(s.id,c):[];
 let versions=typeof courseVersions==='function'?courseVersions(s,c,l,docs):[];
 let complete=versions.find(v=>/Cours expliqué|cours complet/i.test(v.title))?.body||('# '+c+'\n\n'+(l.summary||'')+'\n\n## Définitions\n'+(l.defs||[]).join('\n')+'\n\n## Méthode\n'+(l.method||'')+'\n\n## Exemple\n'+(l.example||''));
 let revision=versions.find(v=>/Fiche de notions|Fiche de révision/i.test(v.title))?.body||('# '+c+' — fiche de révision\n\n'+(l.summary||'')+'\n\n'+(l.defs||[]).map(x=>'• '+x).join('\n'));
 let express='# '+c+' — fiche express\n\n'+(l.summary||'')+'\n\n'+(l.defs||[]).slice(0,5).map(x=>'• '+x).join('\n')+'\n\n**Méthode à retenir :** '+(l.method||'Relis les définitions et entraîne-toi.')+'\n\n**Exemple repère :** '+(l.example||'Reprends un exemple du cours.');
 return {lesson:l,complete,revision,express,versions};
}
function renderLibrary(){
 const p=getProfile(),lib=state(),level=p.level||'1re',list=levelSubjects(level);
 const chosen=data.librarySelection||{subject:level==='1re'?'maths':'',chapter:''};
 const s=list.find(x=>x.id===chosen.subject),c=chosen.chapter,content=s&&c?chapterContent(s,c):null;
 const options=LEVELS.map(g=>'<optgroup label="'+g.group+'">'+g.items.map(v=>'<option '+(v===level?'selected':'')+'>'+v+'</option>').join('')+'</optgroup>').join('');
 const subjectsHtml=list.map(x=>'<button class="library-subject '+(x.id===chosen.subject?'selected':'')+'" data-lib-subject="'+escLib(x.id)+'"><span>'+escLib(x.icon||'📘')+'</span><strong>'+escLib(x.name)+'</strong><small>'+(x.chapters.length?x.chapters.length+' chapitres':'Catalogue prévu')+'</small></button>').join('');
 const chaptersHtml=s?.chapters?.length?s.chapters.map((x,i)=>'<button class="library-chapter '+(x===c?'selected':'')+'" data-lib-chapter="'+escLib(x)+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+escLib(x)+(lib.learned.includes(s.id+'|'+x)?' ✓':'')+'</button>').join(''):'';
 const key=s&&c?s.id+'|'+c:'',fav=lib.favorites.includes(key),learned=lib.learned.includes(key);
 const tab=data.libraryTab||'complete';
 const body=content?renderContent(content,tab,s,c):s&&c?'<div class="library-empty"><h3>Ce chapitre est référencé, mais son cours détaillé n’est pas encore rédigé.</h3><p>La bibliothèque distingue volontairement les chapitres documentés des contenus à construire : aucun cours fictif n’est présenté comme complet.</p></div>':s?'<div class="library-empty"><h3>Choisis un chapitre</h3><p>Les chapitres disponibles pour cette matière apparaîtront ici.</p></div>':'<div class="library-empty"><h3>Choisis une matière puis un chapitre</h3><p>Les cours déjà rédigés sont disponibles pour la Première générale. Les autres niveaux sont structurés dans le catalogue et seront complétés progressivement.</p></div>';
 $('#app').innerHTML='<div class="crumb"><a href="#home">Accueil</a>　›　Bibliothèque scolaire</div><section class="pagehead"><div><span class="eyebrow">APPRENDRE SANS IMPORTER DE DOCUMENT</span><h1>📚 Bibliothèque de cours</h1><p>Choisis ton niveau, ta matière et ton chapitre. Les cours, fiches et exercices sont accessibles indépendamment de tes PDF.</p></div></section><section class="library-profile"><label class="field">Mon niveau scolaire<select id="libraryLevel">'+options+'</select></label><div><strong>Programme français</strong><p>Source officielle : ministère de l’Éducation nationale. Vérification du programme propre à chaque chapitre : à effectuer avant validation pédagogique.</p><a href="'+OFFICIAL+'" target="_blank" rel="noopener">Consulter les programmes officiels ↗</a></div></section><div class="library-layout"><aside class="library-sidebar"><h2>Matières</h2><div class="library-subjects">'+subjectsHtml+'</div></aside><aside class="library-chapters"><h2>Chapitres</h2>'+(chaptersHtml||'<p class="muted">Sélectionne une matière disponible.</p>')+'</aside><section class="library-main">'+(content?'<div class="library-course-head"><div><span class="eyebrow">'+escLib(s.name)+' · '+escLib(level)+'</span><h2>'+escLib(c)+'</h2><p>Source du programme : ministère de l’Éducation nationale · dernière vérification du programme de ce chapitre : non effectuée.</p></div><div class="actions"><button class="secondary" id="libFavorite">'+(fav?'★ Favori':'☆ Ajouter aux favoris')+'</button><button class="secondary" id="libLearned">'+(learned?'✓ Appris':'Marquer comme appris')+'</button></div></div><div class="library-tabs"><button data-lib-tab="complete" class="'+(tab==='complete'?'active':'')+'">Cours complet</button><button data-lib-tab="revision" class="'+(tab==='revision'?'active':'')+'">Fiche de révision</button><button data-lib-tab="express" class="'+(tab==='express'?'active':'')+'">Fiche express</button><button data-lib-tab="practice" class="'+(tab==='practice'?'active':'')+'">S’entraîner</button><button data-lib-tab="ask" class="'+(tab==='ask'?'active':'')+'">Questionner le cours</button></div>'+body:'<div class="library-course-placeholder">'+body+'</div>')+'</section></div><p class="library-disclaimer">Les cours sont des supports pédagogiques de révision et ne sont pas officiellement validés par l’Éducation nationale. Les contenus affichés proviennent de la bibliothèque intégrée et peuvent nécessiter une vérification par rapport aux dernières évolutions du programme.</p>';
 $('#libraryLevel').addEventListener('change',e=>{p.level=e.target.value;data.librarySelection={subject:'',chapter:''};save();renderLibrary()});
 document.querySelectorAll('[data-lib-subject]').forEach(b=>b.addEventListener('click',()=>{data.librarySelection={subject:b.dataset.libSubject,chapter:''};save();renderLibrary()}));
 document.querySelectorAll('[data-lib-chapter]').forEach(b=>b.addEventListener('click',()=>{data.librarySelection={subject:chosen.subject,chapter:b.dataset.libChapter};data.library.last[key]=tab;save();renderLibrary()}));
 document.querySelectorAll('[data-lib-tab]').forEach(b=>b.addEventListener('click',()=>{data.libraryTab=b.dataset.libTab;data.library.last[key]=b.dataset.libTab;save();renderLibrary()}));
 $('#libFavorite')?.addEventListener('click',()=>toggle(lib.favorites,key));
 $('#libLearned')?.addEventListener('click',()=>toggle(lib.learned,key));
 $('#libExport')?.addEventListener('click',()=>exportText(content[tab]||content.complete,c));
 if(content&&tab==='ask')wireAsk(content);
 if(content&&tab==='practice')wirePractice(s,c);
}
function toggle(arr,key){const i=arr.indexOf(key);if(i>=0)arr.splice(i,1);else arr.push(key);save();renderLibrary()}
function renderContent(content,tab,s,c){
 if(tab==='practice')return '<section class="library-practice"><h3>Entraînement du chapitre</h3><p>Questions issues des notions disponibles dans le cours. La correction est indicative et s’appuie sur les réponses de la banque intégrée.</p><div id="libraryPractice"></div><button class="primary" id="libStartPractice">Générer une série</button></section>';
 if(tab==='ask')return '<section class="library-ask"><h3>Une question sur ce cours ?</h3><p>Recherche les passages pertinents dans le cours sélectionné et explique les notions à partir de ces éléments.</p><textarea id="libraryQuestion" rows="3" placeholder="Ex. Explique-moi cette formule avec un exemple…"></textarea><button class="primary" id="libraryAskButton">Rechercher dans le cours</button><div id="libraryAnswer"></div></section>';
 const text=tab==='revision'?content.revision:tab==='express'?content.express:content.complete;
 return '<article class="library-reading">'+formatText(text)+'</article><div class="library-export"><button class="secondary" id="libExport">Exporter cette fiche en .txt</button></div>';
}
function formatText(text){return String(text).split(/\n/).map(line=>{const t=escLib(line);if(/^### /.test(line))return '<h4>'+t.slice(4)+'</h4>';if(/^## /.test(line))return '<h3>'+t.slice(3)+'</h3>';if(/^# /.test(line))return '<h2>'+t.slice(2)+'</h2>';if(/^• /.test(line)||/^- /.test(line))return '<p class="library-bullet">'+t+'</p>';if(/^\d+\. /.test(line))return '<p class="library-step">'+t+'</p>';if(/^\*\*/.test(line))return '<p><strong>'+t.replace(/^\*\*|\*\*$/g,'')+'</strong></p>';return t?'<p>'+t+'</p>':''}).join('')}
function exportText(text,name){const blob=new Blob([text],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=slug(name)+'.txt';a.click();URL.revokeObjectURL(url)}
function wireAsk(content){$('#libraryAskButton').addEventListener('click',()=>{const q=$('#libraryQuestion').value.trim(),out=$('#libraryAnswer');if(!q){out.innerHTML='<p>Écris une question pour commencer.</p>';return}const plain=content.complete.replace(/^#+ /gm,'').split(/(?<=[.!?])\s+|\n+/).filter(x=>x.length>35),terms=q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/\W+/).filter(x=>x.length>3),rank=plain.map(t=>({t,score:terms.filter(w=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').includes(w)).length})).filter(x=>x.score).sort((a,b)=>b.score-a.score).slice(0,4);out.innerHTML=rank.length?'<h4>Éléments retrouvés dans le cours</h4>'+rank.map(x=>'<blockquote>'+escLib(x.t)+'</blockquote>').join('')+'<p class="muted">Cette fonction effectue une recherche locale dans le cours ; elle ne constitue pas encore un assistant IA génératif.</p>':'<p>Aucun passage suffisamment proche n’a été retrouvé. Essaie avec les mots-clés du chapitre ou consulte la fiche complète.</p>'})}
function wirePractice(s,c){$('#libStartPractice').addEventListener('click',()=>{let qs=typeof questionsForChapter==='function'?questionsForChapter(s.id,c):[];const defs=(chapterContent(s,c)?.lesson.defs||[]).map(x=>({q:'Explique cette notion avec tes mots : '+x.split(':')[0],a:x,ex:'Référence du cours : '+x}));qs=[...qs,...defs].slice(0,12);$('#libraryPractice').innerHTML=qs.length?qs.map((q,i)=>'<article class="library-question"><strong>'+String(i+1)+'. '+escLib(q.q)+'</strong>'+(q.choices?'<div>'+q.choices.map(ch=>'<label><input type="radio" name="libq'+i+'" value="'+escLib(ch)+'"> '+escLib(ch)+'</label>').join('')+'</div>':'<textarea rows="2" id="liba'+i+'" placeholder="Rédige ta réponse…"></textarea>')+'<details><summary>Voir la correction</summary><p>'+escLib(q.ex||q.a||'Reprends la notion dans le cours.')+'</p></details></article>').join(''):'<p>Les exercices de ce chapitre sont en cours de rédaction. Utilise les définitions et les questions de restitution du cours.</p>'})}
const originalRoute=route;
route=function(){const hash=location.hash||'#home';if(hash.split('?')[0]==='#library'){renderLibrary();return}originalRoute()};
const originalHome=renderHome;
renderHome=function(){originalHome();const p=getProfile();const node=document.createElement('section');node.className='library-home';node.innerHTML='<div><span class="eyebrow">NOUVEAU · BIBLIOTHÈQUE SCOLAIRE</span><h2>Apprends sans importer de PDF</h2><p>Choisis ta classe, ouvre un chapitre et retrouve le cours, les fiches et les exercices intégrés.</p></div><div><label class="field">Ma classe<select id="homeSchoolLevel">'+LEVELS.map(g=>'<optgroup label="'+g.group+'">'+g.items.map(v=>'<option '+(v===p.level?'selected':'')+'>'+v+'</option>').join('')+'</optgroup>').join('')+'</select></label><button class="primary" id="openSchoolLibrary">Ouvrir la bibliothèque →</button></div>';$('#app').prepend(node);$('#homeSchoolLevel').addEventListener('change',e=>{p.level=e.target.value;save()});$('#openSchoolLibrary').addEventListener('click',()=>{p.level=$('#homeSchoolLevel').value;save();location.hash='#library'})};
const oldRenderLesson=renderLesson;
renderLesson=function(s,c){oldRenderLesson(s,c);const content=chapterContent(s,c);if(!content)return;const app=$('#app');if(!app||app.querySelector('.library-lesson-link'))return;const el=document.createElement('div');el.className='library-lesson-link';el.innerHTML='<p>Retrouve aussi ce chapitre dans la bibliothèque scolaire avec ses trois formats.</p><button class="secondary">Ouvrir dans la bibliothèque</button>';el.querySelector('button').addEventListener('click',()=>{data.librarySelection={subject:s.id,chapter:c};data.libraryTab='complete';save();location.hash='#library'});app.append(el)};
window.CapSchoolLibrary={levels:LEVELS,subjects:SUBJECTS,render:renderLibrary};
window.addEventListener('hashchange',()=>{if((location.hash||'').split('?')[0]==='#library')renderLibrary()});
if((location.hash||'#home').split('?')[0]==='#library')renderLibrary();else if((location.hash||'#home').split('?')[0]==='#home')renderHome();
})();
