/* Cours enrichis et questions de restitution : tout est conservé localement sur l'appareil. */
(()=>{
'use strict';
const expansions=window.CURRICULUM_EXPANSIONS||{};
if(lessons.enscient&&!lessons['ens-scient'])lessons['ens-scient']=lessons.enscient;
const originalExtra=extraCourseNotions;
extraCourseNotions=function(subject,chapter){
 const base=originalExtra(subject,chapter)||[];
 const more=expansions[subject.id]?.[chapter]||[];
 const seen=new Set();return [...base,...more].filter(x=>{const k=String(x[0]).toLocaleLowerCase('fr');if(seen.has(k))return false;seen.add(k);return true});
};
const stop=new Set('avec dans pour cette cela comme alors donc mais ou est sont une des les aux du de la le un et ou par sur sous entre leur leurs qui que quoi dont peut peuvent doit doivent dans chaque selon aussi plus moins très tout toute tous toutes être avoir faire cela ceux celles cette son sa ses notre votre leurs on nous vous ils elles se ce cet ces si ne pas au aux from with that this they them their there about because which what when where how into from have has had will would should could the and for are was were been being can cannot not pero para como cuando donde porque aunque esta este estos estas los las una unos unas del con por que quien quienes ser estar hay han tiene también más menos'.split(/\s+/));
const aliases={difference:['ecart','ajoute','soustrait','variation'],constante:['meme','identique','fixe','invariable'],termes:['valeurs','nombres','elements'],consecutifs:['successifs','chaque'],suite:['succession','ensemble ordonne'],
 acheteurs:['consommateurs','clients','acheteur'],acquerir:['acheter','achat'],souhaitent:['veulent','désirent'],quantite:['volume','nombre'],hausse:['augmentation','augmente','croissance'],baisse:['diminution','diminue','recul'],diminue:['baisse','réduction'],augmente:['hausse','croît','croissance'],force:['action','interaction'],energie:['travail','chaleur','rayonnement'],vitesse:['rapidité','celerite'],cause:['origine','facteur','raison'],consequence:['effet','impact','résultat'],pouvoir:['autorité','influence'],frontiere:['limite','territoire'],identite:['appartenance','origine'],societe:['population','groupe','collectivité'],regle:['norme','loi'],droit:['liberté','égalité'],argument:['raison','preuve'],idee:['thèse','opinion'],recit:['histoire','narration'],image:['représentation','illustration'],echange:['contact','circulation'],risque:['danger','incertitude'],milieu:['environnement','espace'],produit:['bien','marchandise'],prix:['coût','tarif'],monnaie:['argent','paiement'],travail:['emploi','activité'],demande:['besoin','consommation'],offre:['production','vendeur'],evolution:['transformation','changement']
};
const norm=s=>String(s||'').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ').replace(/[^a-z0-9+\-√π=]+/g,' ').replace(/\s+/g,' ').trim();
const tokens=s=>norm(s).split(' ').filter(w=>w.length>=4&&!stop.has(w)&&!/^\d+$/.test(w));
function splitNotion(raw){const i=String(raw).indexOf(':');return i>0?{term:raw.slice(0,i).trim(),definition:raw.slice(i+1).trim()}:{term:raw.trim(),definition:raw.trim()}}
function notionsFor(id,chapter){
 const lesson=lessons[id]?.[chapter];if(!lesson)return[];
 const rows=[...(lesson.defs||[]),...(extraCourseNotions(subj(id),chapter)||[]).map(x=>x[0]+': '+x[1])];
 const seen=new Set();return rows.map(splitNotion).filter(x=>{const k=norm(x.term);if(!k||seen.has(k))return false;seen.add(k);return true});
}
function aliasesFor(token){return [token,...(aliases[token]||[])].map(norm)}
function gradeExplanation(answer,notion){
 const words=norm(answer).split(' ').filter(Boolean),unique=[...new Set(words)];
 if(words.length<8)return{ok:false,reason:'Ta réponse est trop courte. Rédige une phrase complète d’au moins huit mots, avec une définition et une explication.'};
 const termTokens=tokens(notion.term),definitionTokens=[...new Set(tokens(notion.definition).filter(t=>!termTokens.includes(t)))].slice(0,12);
 const required=definitionTokens.length?definitionTokens:tokens(notion.definition).slice(0,8);
 let hits=0;const missing=[];
 for(const t of required){const variants=aliasesFor(t);const found=unique.some(w=>variants.some(v=>w===v||(w.length>=5&&v.length>=5&&(w.startsWith(v)||v.startsWith(w)))));if(found)hits++;else missing.push(t)}
 const ratio=required.length?hits/required.length:0;
 if(hits<Math.min(2,required.length)||ratio<0.34)return{ok:false,reason:'Il manque encore des éléments importants. Reprends la définition du cours et explique le mécanisme avec tes propres mots.',missing:missing.slice(0,4)};
 return{ok:true,hits,total:required.length};
}
function keyFor(id,chapter){return courseKey(id,chapter)}
const originalVersions=courseVersions;
courseVersions=function(s,chapter,lesson,docs){
 const versions=originalVersions(s,chapter,lesson,docs);
 const mastered=data.masteredNotions?.[keyFor(s.id,chapter)]||[];
 if(mastered.length){
  const block='\n\n## Notions que tu as su expliquer\n'+mastered.map(x=>'### '+x.term+'\nDéfinition de référence : '+x.definition+'\nTa formulation : '+x.answer).join('\n\n');
  if(versions[0])versions[0].body+=block;
  if(versions[1])versions[1].body+=block;
 }
 return versions;
};
const originalRenderLesson=renderLesson;
renderLesson=function(s,chapter){
 originalRenderLesson(s,chapter);
 const app=$('#app');if(!app)return;
 const rows=notionsFor(s.id,chapter);if(!rows.length)return;
 const key=keyFor(s.id,chapter),mastered=data.masteredNotions?.[key]||[],done=new Set(mastered.map(x=>norm(x.term)));
 const pending=rows.map((n,i)=>({n,i,done:done.has(norm(n.term))}));
 const targetLanguage=s.id==='anglais'||s.id==='llcer'?'In English, explain':s.id==='espagnol'?'En español, explica':'Explique';
 const cards=pending.map(({n,i,done:isDone})=>{
  const saved=mastered.find(x=>norm(x.term)===norm(n.term));
  return '<article class="mastery-card '+(isDone?'mastered':'')+'"><div class="mastery-card-head"><span class="mastery-number">'+String(i+1).padStart(2,'0')+'</span><div><h4>'+esc(n.term)+'</h4><p>'+(isDone?'Notion validée et ajoutée au cours ✓':'Question de restitution')+'</p></div></div><p class="mastery-prompt">'+esc(targetLanguage+' cette notion avec tes mots. Donne sa définition, explique son rôle ou son mécanisme et ajoute un exemple si possible.')+'</p>'+(isDone?'<div class="mastery-saved"><strong>Ta réponse intégrée au cours</strong><p>'+esc(saved.answer)+'</p></div>':'<label class="field"><span class="sr-only">Ta réponse sur '+esc(n.term)+'</span><textarea class="answer mastery-answer" id="mastery-answer-'+i+'" rows="4" placeholder="Rédige une réponse complète…"></textarea></label><div class="actions"><button class="primary" onclick="validateCourseNotion(\''+esc(s.id)+'\',\''+esc(chapter).replaceAll("'","\\'")+'\','+i+')">Vérifier ma réponse et intégrer la notion</button></div><div class="mastery-feedback" id="mastery-feedback-'+i+'" aria-live="polite"></div>')+'</article>';
 }).join('');
 const panel='<section class="lesson mastery-panel" id="courseQuestionPanel"><div class="mastery-heading"><div><span class="eyebrow">APPRENTISSAGE ACTIF</span><h2>Questions de cours</h2><p>Explique chaque notion comme dans une réponse rédigée. Quand ta réponse contient les idées essentielles, la notion est automatiquement ajoutée à ton cours.</p></div><div class="mastery-count">'+mastered.length+' / '+rows.length+'<small>notions intégrées</small></div></div><div class="mastery-notice">Le contrôle est automatique et local : il vérifie la présence des idées-clés et une longueur minimale. Il ne remplace pas une correction humaine et ne juge pas parfaitement la grammaire ou toutes les nuances.</div><div class="mastery-list">'+cards+'</div></section>';
 app.insertAdjacentHTML('beforeend',panel);
};
window.validateCourseNotion=function(id,chapter,index){
 const rows=notionsFor(id,chapter),notion=rows[index],field=$('#mastery-answer-'+index),feedback=$('#mastery-feedback-'+index);if(!notion||!field||!feedback)return;
 const answer=field.value.trim(),result=gradeExplanation(answer,notion);
 if(!result.ok){feedback.innerHTML='<div class="feedback no"><strong>À compléter</strong><p>'+esc(result.reason)+'</p>'+(result.missing?.length?'<small>Idées à vérifier : '+esc(result.missing.join(' · '))+'</small>':'')+'<p><strong>Repère du cours :</strong> '+esc(notion.definition)+'</p></div>';return}
 data.masteredNotions=data.masteredNotions||{};const key=keyFor(id,chapter),list=data.masteredNotions[key]||[];
 if(!list.some(x=>norm(x.term)===norm(notion.term)))list.push({term:notion.term,definition:notion.definition,answer,date:new Date().toISOString()});
 data.masteredNotions[key]=list;save();
 renderLesson(subj(id),chapter);
 $('#courseQuestionPanel')?.scrollIntoView({behavior:'smooth',block:'start'});
};
})();