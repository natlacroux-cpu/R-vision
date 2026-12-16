const subjects=[
{id:'maths',name:'Mathématiques',icon:'📐',kind:'Spécialité',desc:'Algèbre, analyse, géométrie, probabilités',chapters:['Vocabulaire, logique et algorithmique','Suites numériques','Polynômes du second degré','Dérivation et variations','Fonction exponentielle','Trigonométrie','Vecteurs et produit scalaire','Géométrie repérée','Probabilités conditionnelles et indépendance','Variables aléatoires']},
{id:'francais',name:'Français',icon:'📚',kind:'Commun',desc:'Œuvres, grammaire et méthode',chapters:['La poésie du XIXe au XXIe siècle','La littérature d’idées du XVIe au XVIIIe siècle','Le roman et le récit du Moyen Âge au XXIe siècle','Le théâtre du XVIIe au XXIe siècle','Contraction de texte et essai','Commentaire et dissertation']},
{id:'anglais',name:'Anglais général',icon:'🇬🇧',kind:'Langue vivante',desc:'Compréhension, expression et cultures anglophones',chapters:['Identités et échanges','Diversité et inclusion','Art et pouvoir','Innovations scientifiques et responsabilité','L’être humain et la nature','Axe propre à l’aire anglophone']},
{id:'llcer',name:'Anglais de spécialité',icon:'🌍',kind:'LLCER / AMC',desc:'Littérature, culture et monde contemporain',chapters:['Imaginaires','Rencontres','Savoirs, création et innovation','Représentations','Faire société','Environnements en mutation']},
{id:'histoire',name:'Histoire',icon:'🏛️',kind:'Commun',desc:'Nations, empires et révolutions',chapters:['L’Europe face aux révolutions (1789-1848)','La France dans l’Europe des nationalités (1848-1871)','La IIIe République avant 1914','La Première Guerre mondiale','La fin des empires européens','L’industrialisation et ses transformations']},
{id:'geo',name:'Géographie',icon:'🗺️',kind:'Commun',desc:'Dynamiques territoriales et mobilités',chapters:['La métropolisation : un processus mondial différencié','Une diversification des espaces et des acteurs de la production','Les espaces ruraux : multifonctionnalité ou fragmentation ?','La Chine : des recompositions spatiales multiples']},
{id:'espagnol',name:'Espagnol',icon:'🇪🇸',kind:'Langue vivante',desc:'Compréhension, expression et cultures hispanophones',chapters:['Identités et échanges','Diversité et inclusion','Art et pouvoir','Innovations scientifiques et responsabilité','L’être humain et la nature','Axe propre à l’aire hispanophone']},
{id:'sciences',name:'Sciences',icon:'🔬',kind:'Enseignement commun',desc:'Repères de physique et chimie',chapters:['Mouvement et interactions','L’énergie : conversions et transferts','Ondes et signaux','Constitution et transformations de la matière']},
{id:'ses',name:'Sciences économiques et sociales',icon:'📊',kind:'Spécialité',desc:'Économie, sociologie, science politique',chapters:['Comment un marché concurrentiel fonctionne-t-il ?','Comment les marchés imparfaitement concurrentiels fonctionnent-ils ?','Quelles sont les principales défaillances du marché ?','Comment les agents économiques se financent-ils ?','Qu’est-ce que la monnaie et comment est-elle créée ?','Comment la socialisation contribue-t-elle à expliquer les différences de comportement ?','Comment se construisent et évoluent les liens sociaux ?','Quels sont les processus sociaux qui contribuent à la déviance ?','Comment se forme et s’exprime l’opinion publique ?','Voter : une affaire individuelle ou collective ?','Comment l’assurance et la protection sociale contribuent-elles à la gestion des risques ?','Comment lutter contre le chômage ?']},
{id:'hggsp',name:'HGGSP',icon:'🧭',kind:'Spécialité',desc:'Histoire, géographie, géopolitique, sciences politiques',chapters:['Comprendre un régime politique : la démocratie','Analyser les dynamiques des puissances internationales','Étudier les divisions politiques du monde : les frontières','S’informer : un regard critique sur les sources et modes de communication','Analyser les relations entre États et religions']},
{id:'ens-scient',name:'Enseignement scientifique',icon:'🧪',kind:'Commun',desc:'Sciences, climat, vivant et numérique',chapters:['Une longue histoire de la matière','Le Soleil, notre source d’énergie','La Terre, un astre singulier','Son et musique, porteurs d’information','Projet expérimental et numérique','Mathématiques intégrées : données, fonctions et modèles']}
];
const lessons={
maths:{'Second degré':{summary:'Une fonction polynôme du second degré s’écrit f(x)=ax²+bx+c, avec a≠0. Sa courbe est une parabole.',defs:['Discriminant : Δ=b²−4ac.','Racines : solutions de ax²+bx+c=0.','Sommet : α=−b/(2a), β=f(α).'],method:'Calculer Δ, déterminer les racines, puis utiliser le signe de a pour dresser le tableau de signes. La parabole est tournée vers le haut si a>0.',example:'Pour x²−5x+6, Δ=1 et les racines sont 2 et 3 ; le trinôme est positif à l’extérieur de [2;3].'},
Dérivation:{summary:'Le nombre dérivé f′(a) est le coefficient directeur de la tangente à la courbe au point d’abscisse a.',defs:['f′(x) : fonction dérivée.','Tangente en a : y=f′(a)(x−a)+f(a).','Si f′>0, f est croissante ; si f′<0, décroissante.'],method:'Dériver avec les règles usuelles, étudier le signe de f′, puis conclure sur les variations. Les points où f′=0 sont des candidats aux extremums.',example:'Pour f(x)=x²−4x, f′(x)=2x−4 : f décroît jusqu’à 2 puis croît.'},
'Suites numériques':{summary:'Une suite associe un nombre uₙ à chaque entier n. Elle peut être définie par récurrence ou par une formule explicite.',defs:['Arithmétique : uₙ₊₁=uₙ+r.','Géométrique : uₙ₊₁=q·uₙ.','Suite croissante si uₙ₊₁−uₙ≥0.'],method:'Identifier la relation de récurrence. Pour une suite arithmétique, uₙ=u₀+nr ; pour une géométrique, uₙ=u₀qⁿ.',example:'Si u₀=3 et r=2, alors u₅=3+5×2=13.'}},
ses:{'Comment un marché concurrentiel fonctionne-t-il ?':{summary:'Le marché met en relation offre et demande. Dans le modèle concurrentiel, leur confrontation détermine un prix et une quantité d’équilibre.',defs:['Demande : quantité que les acheteurs souhaitent acquérir selon le prix.','Offre : quantité que les vendeurs souhaitent vendre selon le prix.','Équilibre : quantité offerte égale à la quantité demandée.'],method:'Sur un graphique, repérer l’intersection des courbes d’offre et de demande ; interpréter les axes, l’équilibre et les déplacements de courbe.',example:'Une hausse des coûts de production peut déplacer l’offre vers la gauche et augmenter le prix d’équilibre, toutes choses égales par ailleurs.'}},
hggsp:{'Comprendre un régime politique : la démocratie':{summary:'La démocratie repose sur la souveraineté populaire, la participation politique, des élections libres et des libertés publiques. Ses formes et son fonctionnement varient.',defs:['Démocratie directe : les citoyens prennent directement certaines décisions.','Démocratie représentative : les citoyens élisent des représentants.','État de droit : pouvoirs encadrés par le droit et droits garantis.'],method:'Pour étudier un régime, identifier qui décide, comment les gouvernants sont désignés et contrôlés, quels droits sont garantis et quelles limites existent.',example:'La séparation des pouvoirs vise à empêcher la concentration du pouvoir ; son fonctionnement dépend des institutions et des pratiques politiques.'}},
francais:{'Commentaire et dissertation':{summary:'Le commentaire explique comment un texte produit du sens et des effets. La dissertation défend une réponse organisée à une question littéraire en s’appuyant sur les œuvres.',defs:['Problématique : question directrice qui met au jour un enjeu du texte ou du sujet.','Procédé : choix d’écriture observable (figure, rythme, syntaxe, registre).','Interprétation : effet ou sens que l’analyse du procédé permet d’établir.'],method:'Partir d’une observation précise, nommer le procédé, citer brièvement, puis expliquer son effet et le relier à l’axe. En dissertation, annoncer une thèse et l’étayer par des exemples exacts.',example:'Une accumulation peut donner une impression d’abondance ou de désordre ; l’interprétation doit être justifiée par le contexte.'}}
};
const qbank={maths:[
{q:'Pour f(x)=x²−5x+6, quelles sont les racines ?',a:'2 et 3',hint:'Cherche deux nombres dont le produit vaut 6 et la somme 5.',ex:'On factorise x²−5x+6=(x−2)(x−3). Les racines sont donc 2 et 3.',tip:'Vérifie la somme et le produit des racines.'},
{q:'La suite définie par uₙ₊₁=uₙ+4 est de quel type ?',choices:['Arithmétique','Géométrique','Ni l’une ni l’autre'],a:'Arithmétique',ex:'La différence uₙ₊₁−uₙ vaut toujours 4 : la suite est arithmétique de raison 4.'},
{q:'Si f′(x)>0 sur un intervalle, que peut-on conclure ?',choices:['f est croissante','f est décroissante','f est constante'],a:'f est croissante',ex:'Le signe positif de la dérivée indique que la fonction est strictement croissante sur cet intervalle.'}],
ses:[{q:'À l’équilibre concurrentiel, quelle égalité est vérifiée ?',choices:['Offre = demande','Prix = coût fixe','Profit = salaire'],a:'Offre = demande',ex:'L’équilibre est le point où la quantité offerte égale la quantité demandée.'},{q:'Une hausse du coût des intrants déplace généralement l’offre vers…',choices:['La gauche','La droite','Aucun déplacement'],a:'La gauche',ex:'À prix donné, produire devient moins rentable : les producteurs offrent moins.'}],
hggsp:[{q:'Quel principe vise à empêcher la concentration du pouvoir ?',choices:['Séparation des pouvoirs','Suffrage censitaire','Centralisation'],a:'Séparation des pouvoirs',ex:'La séparation des pouvoirs organise des contre-pouvoirs et limite la concentration du pouvoir.'},{q:'Dans une démocratie représentative, les citoyens…',choices:['Élisent des représentants','Décident de chaque loi directement','Ne participent pas aux décisions'],a:'Élisent des représentants',ex:'Les citoyens délèguent l’exercice du pouvoir à des élus, selon des règles électorales.'}],
anglais:[{q:'Choose the correct form: “She ___ to school every day.”',choices:['go','goes','going'],a:'goes',ex:'With he/she/it in the present simple, add -s to the verb.'},{q:'Translate “although” into French.',a:'bien que',ex:'“Although” introduces a concession: “bien que” or “même si”, depending on the sentence.'}],
espagnol:[{q:'Complète : “Nosotros ___ estudiantes.”',choices:['somos','estamos','son'],a:'somos',ex:'“Ser” exprime notamment l’identité ou la caractéristique : nosotros somos.'},{q:'Traduis “sin embargo”.',a:'cependant',ex:'“Sin embargo” signifie “cependant” ou “néanmoins”.'}]
};
const $=s=>document.querySelector(s);let storeKey='capPremiereData';let data=load(),activeTab='cours',currentQuiz=null;function load(){try{return JSON.parse(localStorage.getItem(storeKey))||{done:[],scores:[],prefs:{}}}catch{return{done:[],scores:[],prefs:{}}}}function save(){localStorage.setItem(storeKey,JSON.stringify(data))}function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}function subj(id){return subjects.find(s=>s.id===id)}function doneFor(id){return data.done.filter(x=>x.subject===id).length}function pct(id){const n=subj(id)?.chapters.length||1;return Math.min(100,Math.round(doneFor(id)/n*100))}function route(){const hash=location.hash||'#home',clean=hash.slice(1).split('?')[0],parts=clean.split('/');if(parts[0]==='subject'&&subj(parts[1]))renderSubject(parts[1],parts[2]?decodeURIComponent(parts[2]):'');else if(parts[0]==='progress')renderProgress();else if(parts[0]==='evaluations')renderEvaluations();else renderHome()}
function renderHome(){const completed=data.done.length,avg=data.scores.length?Math.round(data.scores.reduce((a,x)=>a+x.score,0)/data.scores.length):0;$('#app').innerHTML=`<section class="hero"><div><div class="eyebrow">TON ESPACE DE TRAVAIL</div><h1>Chaque révision te rapproche de ton objectif.</h1><p>Choisis une matière, revois les notions clés et entraîne-toi à ton rythme. Tes résultats restent enregistrés sur cet appareil.</p><button class="primary" onclick="document.querySelector('#subjects').scrollIntoView({behavior:'smooth'})">Choisir une matière ↓</button></div><div class="stats"><div class="stat"><strong>${completed}</strong><span>chapitres travaillés</span></div><div class="stat"><strong>${avg}%</strong><span>moyenne des séries</span></div></div></section><div class="sectionhead" id="subjects"><div><h2>Toutes les matières</h2><p>Première générale · choisis ton espace de travail</p></div><input id="search" class="search" placeholder="⌕  Rechercher une matière…" aria-label="Rechercher une matière"></div><div class="grid" id="subjectGrid">${subjects.map(card).join('')}</div><p class="muted">Les intitulés suivent les repères des programmes nationaux ; l’organisation exacte en chapitres peut varier selon le professeur et le manuel.</p>`;$('#search').addEventListener('input',e=>{const q=e.target.value.toLowerCase();$('#subjectGrid').innerHTML=subjects.filter(s=>(s.name+s.desc).toLowerCase().includes(q)).map(card).join('')})}
function card(s){return `<button class="subject" onclick="location.hash='subject/${s.id}'"><span class="subtop"><span class="emoji">${s.icon}</span><span class="pill">${esc(s.kind)}</span></span><h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p><span class="progressbar"><i style="width:${pct(s.id)}%"></i></span></button>`}
function renderSubject(id,chapter=''){const s=subj(id);if(chapter){renderLesson(s,chapter);return}const tab=new URLSearchParams(location.hash.split('?')[1]||'').get('tab')||activeTab;activeTab=tab;$('#app').innerHTML=`<div class="crumb"><a href="#home">Accueil</a>　›　${esc(s.name)}</div><section class="pagehead"><div><span class="eyebrow">${esc(s.kind)}</span><h1>${s.icon} ${esc(s.name)}</h1><p>${esc(s.desc)} · ${doneFor(id)} chapitre(s) travaillé(s)</p></div><span class="pill">${pct(id)}% parcouru</span></section><div class="tabs"><button class="tab ${tab==='cours'?'active':''}" onclick="setTab('${id}','cours')">📖 Cours</button><button class="tab ${tab==='exercices'?'active':''}" onclick="setTab('${id}','exercices')">✍️ Exercices</button><button class="tab ${tab==='evaluations'?'active':''}" onclick="setTab('${id}','evaluations')">📝 Évaluation</button></div><div id="tabcontent">${tab==='cours'?chapterList(s,id):quizStart(s,id,tab==='evaluations')}</div>`}
function setTab(id,tab){activeTab=tab;renderSubject(id)}function chapterList(s,id){return `<div class="chapterlist">${s.chapters.map((c,i)=>`<article class="chapter" onclick="location.hash='subject/${id}/${encodeURIComponent(c)}'"><div><h3>${data.done.some(d=>d.subject===id&&d.chapter===c)?'✓ ':''}${String(i+1).padStart(2,'0')} · ${esc(c)}</h3><p>${lessons[id]?.[c]?'Fiche de cours · notions, méthode et exemple':'Repères de chapitre · notions et entraînement à compléter'}</p></div><span class="arrow">›</span></article>`).join('')}</div>`}
function renderLesson(s,c){const lesson=lessons[s.id]?.[c],known=!!lesson;$('#app').innerHTML=`<div class="crumb"><a href="#home">Accueil</a>　›　<a href="#subject/${s.id}">${esc(s.name)}</a>　›　${esc(c)}</div><section class="pagehead"><div><span class="eyebrow">FICHE DE RÉVISION · ${esc(s.name)}</span><h1>${esc(c)}</h1><p>Repères utiles pour organiser ton apprentissage.</p></div></section>${known?`<article class="lesson"><h2>À retenir</h2><p>${esc(lesson.summary)}</p><h3>Définitions et notions essentielles</h3><ul>${lesson.defs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Méthode</h3><p>${esc(lesson.method)}</p><h3>Exemple</h3><blockquote>${esc(lesson.example)}</blockquote></article>`:`<article class="lesson"><div class="notice">Cette fiche est un repère de démarrage. Son contenu détaillé est à compléter et à vérifier avec le cours de ton professeur et le programme applicable à ta rentrée.</div><h2>Pour réviser ce chapitre</h2><p>Repère les notions et le vocabulaire du cours, formule une question à laquelle le chapitre répond, puis entraîne-toi à justifier tes réponses par des exemples précis.</p><h3>Résumé personnel</h3><textarea class="answer" rows="4" placeholder="Note ici les notions que tu veux retenir. Cette note reste sur cet appareil." onchange="saveNote('${s.id}','${esc(c)}',this.value)">${esc(data.notes?.[s.id+'|'+c]||'')}</textarea></article>`}<div class="actions"><button class="primary" onclick="markDone('${s.id}','${esc(c)}')">${data.done.some(d=>d.subject===s.id&&d.chapter===c)?'Chapitre travaillé ✓':'Marquer comme travaillé'}</button><button class="secondary" onclick="location.hash='subject/${s.id}?tab=exercices'">Faire des exercices</button></div>`}
function saveNote(id,c,v){data.notes=data.notes||{};data.notes[id+'|'+c]=v;save()}function markDone(id,c){if(!data.done.some(d=>d.subject===id&&d.chapter===c))data.done.push({subject:id,chapter:c,date:new Date().toISOString()});save();renderSubject(id,decodeURIComponent(c))}
function quizStart(s,id,evaluation=false){const bank=qbank[id]||genericQuestions(s);return `<div class="evalcard"><h2>${evaluation?'Évaluation de chapitre':'Série d’entraînement'}</h2><p class="muted">${evaluation?'Série de 5 questions, difficulté progressive.':'Questions tirées au hasard et renouvelées à chaque série.'} La correction et les réponses sont enregistrées ici.</p><label class="field">Difficulté<select id="quizDifficulty"><option>Découverte</option><option selected>Intermédiaire</option><option>Avancé</option></select></label><div class="actions"><button class="primary" onclick="startQuiz('${id}',${evaluation})">${evaluation?'Commencer l’évaluation':'Commencer une série'}</button></div></div>`}
function genericQuestions(s){return [{q:`Quel réflexe aide le plus à travailler le chapitre « ${s.chapters[0]} » ?`,choices:['Définir les notions et justifier avec un exemple','Mémoriser sans comprendre','Ignorer les consignes'],a:'Définir les notions et justifier avec un exemple',ex:'Une réponse scolaire solide mobilise le vocabulaire du chapitre et justifie les affirmations avec un exemple précis.',tip:'Reformule la question avant de répondre.'},{q:'Que faut-il faire après une erreur ?',choices:['Identifier la notion mal comprise et refaire un exercice','Effacer le résultat','Passer à la suite sans regarder'],a:'Identifier la notion mal comprise et refaire un exercice',ex:'L’analyse de l’erreur permet de cibler la notion à retravailler, puis de vérifier les acquis avec un nouvel exercice.'}]} 
function startQuiz(id,evaluation){const s=subj(id),bank=[...(qbank[id]||genericQuestions(s))].sort(()=>Math.random()-.5),count=evaluation?Math.min(5,bank.length):Math.min(5,Math.max(3,bank.length));currentQuiz={id,bank:bank.slice(0,count),i:0,correct:0,answers:[],evaluation,difficulty:$('#quizDifficulty')?.value||'Intermédiaire',selected:null};showQuestion()}
function showQuestion(){const q=currentQuiz.bank[currentQuiz.i],prefs=data.prefs||{};($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=`<section class="quiz"><div class="quiztop"><span>${currentQuiz.evaluation?'Évaluation':'Entraînement'} · ${esc(currentQuiz.difficulty)}</span><span>Question ${currentQuiz.i+1} / ${currentQuiz.bank.length}</span></div><div class="progressbar"><i style="width:${100*currentQuiz.i/currentQuiz.bank.length}%"></i></div><h2>${esc(q.q)}</h2>${q.choices?`<div class="choices">${q.choices.map(ch=>`<button class="choice ${currentQuiz.selected===ch?'selected':''}" onclick="choose('${esc(ch).replaceAll("'",'&#39;')}')">${esc(ch)}</button>`).join('')}</div>`:`<input id="answerInput" class="answer" lang="fr" spellcheck="true" autocapitalize="sentences" autocomplete="off" placeholder="Écris ta réponse…">`}<div class="actions">${prefs.hints&&q.hint?`<button class="secondary" onclick="hint()">💡 Indice</button>`:''}${prefs.tips&&q.tip?`<button class="secondary" onclick="tip()">✨ Astuce</button>`:''}<button class="primary" onclick="checkAnswer()">${currentQuiz.i===currentQuiz.bank.length-1?'Terminer':'Valider'}</button></div><div id="feedback"></div></section>`;if(prefs.immediate&&q.choices)document.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{choose(b.textContent);checkAnswer()})}
function choose(ch){currentQuiz.selected=ch;document.querySelectorAll('.choice').forEach(b=>b.classList.toggle('selected',b.textContent===ch))}function hint(){alert(currentQuiz.bank[currentQuiz.i].hint||'Repère le mot-clé de la question et rappelle la définition associée.')}function tip(){alert(currentQuiz.bank[currentQuiz.i].tip||'Relis attentivement la consigne et vérifie que ta réponse y répond directement.')}
function checkAnswer(){const q=currentQuiz.bank[currentQuiz.i],typed=$('#answerInput')?.value||'',user=currentQuiz.selected||typed.trim(),norm=x=>x.toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!?]/g,'').trim(),correct=norm(user)===norm(q.a);if(correct)currentQuiz.correct++;currentQuiz.answers.push({q:q.q,user,correct});const prefs=data.prefs||{};if(prefs.immediate||currentQuiz.i===currentQuiz.bank.length-1){$('#feedback').innerHTML=`<div class="feedback ${correct?'ok':'no'}">${correct?'Bonne réponse !':'À revoir.'}${prefs.explain?` ${esc(q.ex)}`:''}</div>`;if(currentQuiz.i<currentQuiz.bank.length-1){const b=document.querySelector('.quiz .primary');b.textContent='Question suivante';b.onclick=nextQuestion;return}}nextQuestion()}
function nextQuestion(){if(currentQuiz.i<currentQuiz.bank.length-1){currentQuiz.i++;currentQuiz.selected=null;showQuestion()}else finishQuiz()}function finishQuiz(){const score=Math.round(currentQuiz.correct/currentQuiz.bank.length*100),record={subject:currentQuiz.id,score,date:new Date().toISOString(),evaluation:currentQuiz.evaluation,difficulty:currentQuiz.difficulty,answers:currentQuiz.answers};data.scores.push(record);save();($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=`<section class="quiz"><span class="eyebrow">${currentQuiz.evaluation?'ÉVALUATION TERMINÉE':'SÉRIE TERMINÉE'}</span><h2>${score}% de réussite</h2><p>${currentQuiz.correct} réponse(s) juste(s) sur ${currentQuiz.bank.length}.</p>${currentQuiz.answers.map(a=>`<div class="feedback ${a.correct?'ok':'no'}"><strong>${a.correct?'✓':'×'} ${esc(a.q)}</strong><br>Ta réponse : ${esc(a.user||'aucune réponse')}<br>${esc(currentQuiz.bank.find(q=>q.q===a.q)?.ex||'Revois le cours et justifie ta réponse.')}</div>`).join('')}<div class="actions"><button class="primary" onclick="startQuiz('${currentQuiz.id}',${currentQuiz.evaluation})">Nouvelle série</button><button class="secondary" onclick="renderSubject('${currentQuiz.id}')">Retour à la matière</button></div></section>`}
function renderProgress(){const scores=[...data.scores].reverse();$('#app').innerHTML=`<section class="pagehead"><div><span class="eyebrow">TON PARCOURS</span><h1>Progrès & résultats</h1><p>Repère tes acquis et les chapitres à retravailler.</p></div></section><div class="grid">${subjects.map(s=>`<article class="evalcard"><h3>${s.icon} ${esc(s.name)}</h3><p>${doneFor(s.id)} chapitre(s) travaillé(s) · ${pct(s.id)}%</p><div class="progressbar"><i style="width:${pct(s.id)}%"></i></div><p class="muted">${data.scores.filter(x=>x.subject===s.id).length} série(s) · ${data.scores.filter(x=>x.subject===s.id).length?Math.round(data.scores.filter(x=>x.subject===s.id).reduce((a,x)=>a+x.score,0)/data.scores.filter(x=>x.subject===s.id).length)+'% de moyenne':'Pas encore de note'}</p></article>`).join('')}</div><div class="sectionhead"><div><h2>Historique des évaluations</h2></div></div>${scores.length?scores.map(x=>`<article class="chapter"><div><h3>${esc(subj(x.subject)?.name||x.subject)} · ${x.evaluation?'Évaluation':'Entraînement'}</h3><p>${new Date(x.date).toLocaleString('fr-FR')} · ${esc(x.difficulty)}</p></div><strong>${x.score}%</strong></article>`).join(''):'<p class="muted">Tes séries et évaluations apparaîtront ici.</p>'}<div class="actions"><button class="danger" onclick="clearHistory()">Effacer mes résultats</button></div>`}
function clearHistory(){if(confirm('Effacer les résultats, chapitres travaillés et notes conservés sur cet appareil ?')){data.done=[];data.scores=[];data.notes={};save();renderProgress()}}
function renderEvaluations(){const eligible=subjects.filter(s=>qbank[s.id]);$('#app').innerHTML=`<section class="pagehead"><div><span class="eyebrow">S’ENTRAÎNER EN CONDITIONS</span><h1>Évaluations</h1><p>Évaluations courtes avec note et correction détaillée.</p></div></section><div class="notice">Les séries sont construites à partir des questions disponibles dans l’application. Les contenus de toutes les matières ne sont pas encore exhaustifs : vérifie toujours avec ton cours.</div><div class="grid">${eligible.map(s=>`<article class="evalcard"><span class="emoji">${s.icon}</span><h3>${esc(s.name)}</h3><p class="muted">Jusqu’à 5 questions · barème égal par question</p><button class="primary" onclick="location.hash='subject/${s.id}?tab=evaluations'">Préparer l’évaluation</button></article>`).join('')}</div><p class="muted">Les sujets disponibles seront étendus au fur et à mesure des fiches de cours vérifiées.</p>`}
const prefsDialog=$('#prefs');$('#settings').onclick=()=>{const p=data.prefs||{};$('#prefHints').checked=!!p.hints;$('#prefTips').checked=!!p.tips;$('#prefExplain').checked=p.explain!==false;$('#prefImmediate').checked=!!p.immediate;$('#prefDifficulty').value=p.difficulty||'Intermédiaire';prefsDialog.showModal()};prefsDialog.querySelector('form').addEventListener('submit',()=>{data.prefs={hints:$('#prefHints').checked,tips:$('#prefTips').checked,explain:$('#prefExplain').checked,immediate:$('#prefImmediate').checked,difficulty:$('#prefDifficulty').value};save()});window.addEventListener('hashchange',route);route();
let deferredPrompt;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#install').classList.remove('hidden')});$('#install').onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$('#install').classList.add('hidden')}};if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(console.error));

// Fiches personnelles : import local de texte/Markdown et quiz générés hors ligne.
function courseKey(id,chapter){return id+'|'+chapter}
function setCourseText(id,chapter,value){data.courses=data.courses||{};data.courses[courseKey(id,chapter)]=value;save()}
function importCourseFile(input,id,chapter){const file=input.files?.[0];if(!file)return;if(!/\.(txt|md|markdown)$/i.test(file.name)){alert('Pour le moment, importe un fichier .txt ou .md. Tu peux aussi copier-coller le texte de ton cours.');input.value='';return}const reader=new FileReader();reader.onload=()=>{const box=$('#personalCourse');box.value=String(reader.result||'');setCourseText(id,chapter,box.value);$('#courseStatus').textContent='Cours importé et enregistré sur cet appareil.'};reader.onerror=()=>alert('Impossible de lire ce fichier.');reader.readAsText(file,'UTF-8')}
function buildCourseQuestions(text,chapter){const lines=text.split(/[\n.!?;]+/).map(x=>x.replace(/^\s*[-•*\d.)]+\s*/, '').trim()).filter(x=>x.length>=25&&x.length<=350);const generated=[];for(const line of lines){const def=line.match(/^(.{2,65}?)(?:\s*:\s+|\s+est\s+|\s+désigne\s+)/i);if(def){const term=def[1].trim();const explanation=line.slice(def[0].length).trim();if(term.length>1&&explanation.length>8){generated.push({q:`Dans ton cours « ${chapter} », quelle notion correspond à cette définition : « ${explanation} » ?`,a:term,ex:`D’après ton cours : ${line}`,hint:'Cherche la définition correspondante dans ton texte.'})}}
const words=line.split(/\s+/).filter(w=>w.replace(/[^\p{L}\p{N}]/gu,'').length>=5&&!/^(Cette|Celui|Celle|Lorsque|Cependant|Ainsi|Première|Chapitre)$/i.test(w));if(words.length>5){const chosen=words[Math.floor(Math.random()*Math.min(words.length,8))];const answer=chosen.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'');if(answer.length>=5){const blank=line.replace(chosen,'________');generated.push({q:`Complète cette phrase tirée de ton cours : « ${blank} »`,a:answer,ex:`Phrase complète de ton cours : ${line}`,hint:'Retrouve le mot clé qui manque dans la phrase.'})}generated.push({q:`Selon ton cours, quelle affirmation est juste ? « ${line} »`,choices:[line,`Le cours affirme le contraire de : ${line}`,'Le cours ne traite pas de cette notion.'],a:line,ex:`Cette affirmation reprend une phrase de ton cours : ${line}`,tip:'Appuie-toi uniquement sur le cours que tu as saisi.'})}}
return [...new Map(generated.map(q=>[q.q,q])).values()]}
function startPersonalQuiz(id,chapter){const text=data.courses?.[courseKey(id,chapter)]||'';const base=buildCourseQuestions(text,chapter);if(!base.length){alert('Ajoute un cours assez détaillé (plusieurs phrases) pour créer des questions.');return}const bank=base.sort(()=>Math.random()-.5);currentQuiz={id,chapter,bank:bank.slice(0,Math.min(5,bank.length)),i:0,correct:0,answers:[],evaluation:false,difficulty:data.prefs?.difficulty||'Intermédiaire',selected:null};showQuestion()}
function renderLesson(s,c){const lesson=lessons[s.id]?.[c],known=!!lesson,key=courseKey(s.id,c),saved=data.courses?.[key]||'';$('#app').innerHTML=`<div class="crumb"><a href="#home">Accueil</a>　›　<a href="#subject/${s.id}">${esc(s.name)}</a>　›　${esc(c)}</div><section class="pagehead"><div><span class="eyebrow">FICHE DE RÉVISION · ${esc(s.name)}</span><h1>${esc(c)}</h1><p>Ajoute ton cours personnel pour créer des questions adaptées.</p></div></section>${known?`<article class="lesson"><h2>À retenir</h2><p>${esc(lesson.summary)}</p><h3>Définitions et notions essentielles</h3><ul>${lesson.defs.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h3>Méthode</h3><p>${esc(lesson.method)}</p><h3>Exemple</h3><blockquote>${esc(lesson.example)}</blockquote></article>`:`<article class="lesson"><div class="notice">Cette fiche personnelle complète les repères de l’application. Vérifie les notions avec le cours de ton professeur.</div><h2>Résumé personnel</h2><textarea class="answer" rows="4" placeholder="Note ici les notions que tu veux retenir." onchange="saveNote('${s.id}','${esc(c)}',this.value)">${esc(data.notes?.[key]||'')}</textarea></article>`}<article class="lesson" style="margin-top:14px"><h2>Mon cours</h2><p>Colle ton cours ci-dessous ou importe un fichier texte .txt ou Markdown .md. Il est enregistré uniquement sur cet appareil.</p><label class="field">Importer un fichier (.txt, .md)<input type="file" accept=".txt,.md,.markdown,text/plain,text/markdown" onchange="importCourseFile(this,'${s.id}','${esc(c)}')"></label><textarea id="personalCourse" class="answer" rows="9" placeholder="Colle ici le texte de ton cours…">${esc(saved)}</textarea><div class="actions"><button class="secondary" onclick="setCourseText('${s.id}','${esc(c)}',$('#personalCourse').value);$('#courseStatus').textContent='Cours enregistré sur cet appareil.'">Enregistrer mon cours</button><button class="primary" onclick="setCourseText('${s.id}','${esc(c)}',$('#personalCourse').value);startPersonalQuiz('${s.id}','${esc(c)}')">Créer une série de questions</button></div><p id="courseStatus" class="muted"></p><p class="muted">Les questions sont produites localement en variant les phrases à compléter, les questions de définition et les affirmations. Aucun service externe n’est utilisé. La variété dépend du texte importé.</p></article><div class="actions"><button class="primary" onclick="markDone('${s.id}','${esc(c)}')">${data.done.some(d=>d.subject===s.id&&d.chapter===c)?'Chapitre travaillé ✓':'Marquer comme travaillé'}</button><button class="secondary" onclick="location.hash='subject/${s.id}?tab=exercices'">Faire les exercices de la matière</button></div>`}
qbank.maths.unshift({q:'Pour f(x)=2x²−8x+6, quelles sont les racines ?',choices:['1 et 3','−1 et −3','2 et 6'],a:'1 et 3',hint:'Calcule Δ=b²−4ac.',ex:'Δ=(−8)²−4×2×6=16. Les racines sont (8−4)/4=1 et (8+4)/4=3.',tip:'Vérifie en factorisant : 2(x−1)(x−3).'}, {q:'Pour f(x)=x²+6x+5, quelle est la forme factorisée ?',choices:['(x+1)(x+5)','(x−1)(x−5)','(x+2)(x+3)'],a:'(x+1)(x+5)',hint:'Trouve deux nombres dont la somme vaut 6 et le produit 5.',ex:'x²+6x+5=(x+1)(x+5), car 1+5=6 et 1×5=5.'}, {q:'Quel est le sommet de la parabole de f(x)=x²−4x+1 ?',a:'(2 ; -3)',hint:'L’abscisse du sommet est −b/(2a).',ex:'α=−(−4)/(2×1)=2 et f(2)=4−8+1=−3. Le sommet est (2 ; −3).'}, {q:'Résous x²−9=0.',a:'-3 et 3',hint:'C’est une différence de deux carrés.',ex:'x²−9=(x−3)(x+3), donc x=−3 ou x=3.'}, {q:'Si le discriminant d’un trinôme est négatif, combien a-t-il de racines réelles ?',choices:['Aucune','Une','Deux'],a:'Aucune',hint:'Le signe du discriminant indique le nombre de racines réelles.',ex:'Pour Δ<0, le trinôme n’a pas de racine réelle et garde le signe de son coefficient dominant.'});

if(window.CURRICULUM_CARDS){for(const [id,cards] of Object.entries(window.CURRICULUM_CARDS)){lessons[id]=lessons[id]||{};Object.assign(lessons[id],cards)}}
lessons.maths['Second degré']=lessons.maths['Polynômes du second degré'];

const officialRefs={maths:['Mathématiques — voie générale','https://eduscol.education.gouv.fr/5817/programmes-et-ressources-en-mathematiques-voie-gt'],francais:['Français — voie générale et technologique','https://eduscol.education.gouv.fr/5793/programmes-et-ressources-en-francais-voie-gt'],anglais:['Langues vivantes — programmes lycée','https://eduscol.education.gouv.fr/5811/programmes-et-ressources-en-langues-vivantes-voie-gt'],espagnol:['Langues vivantes — programmes lycée','https://eduscol.education.gouv.fr/5811/programmes-et-ressources-en-langues-vivantes-voie-gt'],llcer:['LLCER — programmes et ressources','https://eduscol.education.gouv.fr/5814/programmes-et-ressources-en-langues-litteratures-et-cultures-etrangeres-et-regionales-voie-g'],histoire:['Histoire-géographie — programmes','https://eduscol.education.gouv.fr/5799/programmes-et-ressources-en-histoire-geographie-voie-gt'],geo:['Histoire-géographie — programmes','https://eduscol.education.gouv.fr/5799/programmes-et-ressources-en-histoire-geographie-voie-gt'],ses:['SES — programmes et ressources','https://eduscol.education.gouv.fr/5838/programmes-et-ressources-en-sciences-economiques-et-sociales-voie-gt'],hggsp:['HGGSP — programmes et ressources','https://eduscol.education.gouv.fr/5802/programmes-et-ressources-en-histoire-geographie-geopolitique-et-sciences-politiques-voie-g'],sciences:['Physique-chimie — programmes','https://eduscol.education.gouv.fr/5829/programmes-et-ressources-en-physique-chimie-voie-gt'],'ens-scient':['Enseignement scientifique — programmes','https://eduscol.education.gouv.fr/5790/programmes-et-ressources-en-enseignement-scientifique-voie-g']};
const refObserver=new MutationObserver(()=>{const header=$('#app .pagehead');if(!header||header.querySelector('.program-ref'))return;const id=location.hash.match(/^#subject\/([^/?]+)/)?.[1];const ref=officialRefs[id];if(!ref)return;const p=document.createElement('p');p.className='muted program-ref';p.innerHTML=`Repères de programme · <a href="${ref[1]}" target="_blank" rel="noopener">${esc(ref[0])}</a> · Consulte aussi ton cours de classe.`;header.appendChild(p)});refObserver.observe($('#app'),{childList:true,subtree:true});
function startPersonalQuiz(id,chapter){const docs=docsFor(id,chapter);const integrated=lessons[id]?.[chapter];const text=[...docs.map(d=>d.text),integrated?[integrated.summary,...integrated.defs,integrated.method,integrated.example].join('\n'):'' ].filter(Boolean).join('\n\n');let base=buildCourseQuestions(text,chapter);if(id==='maths'&&(chapter==='Second degré'||chapter==='Polynômes du second degré'))base=[...(qbank.maths||[]),...base];if(!base.length){alert('Les questions de ce thème ne sont pas encore disponibles : ajoute un document de cours pour créer un questionnaire.');return}const bank=base.sort(()=>Math.random()-.5);currentQuiz={id,chapter,bank:bank.slice(0,Math.min(8,bank.length)),i:0,correct:0,answers:[],evaluation:false,difficulty:data.prefs?.difficulty||'Intermédiaire',selected:null};showQuestion()}

function makeChoices(question,correct,distractors){const opts=[...new Set([correct,...distractors.filter(x=>x&&x!==correct)])].slice(0,4).sort(()=>Math.random()-.5);return{...question,choices:opts,a:correct}}
function questionsForChapterBase(id,chapter){const l=lessons[id]?.[chapter],docs=docsFor(id,chapter);if(!l&&!docs.length)return[];const out=[];if(l){const defs=l.defs||[];const terms=defs.map(d=>d.split(/:\s*/,1)[0].trim()).filter(Boolean);for(let i=0;i<defs.length;i++){const parts=defs[i].split(/:\s*/);if(parts.length<2)continue;const term=parts[0].trim(),definition=parts.slice(1).join(': ').trim(),wrong=terms.filter(t=>t!==term);const variants=[`Quelle notion correspond à cette définition : « ${definition} » ?`,`Dans le chapitre « ${chapter} », comment nomme-t-on : « ${definition} » ?`];for(const q of variants)out.push(makeChoices({q,ex:`Dans la fiche : ${defs[i]}`,hint:'Rappelle le vocabulaire précis du chapitre.'},term,wrong))}const otherSummaries=Object.values(lessons[id]||{}).map(x=>x.summary).filter(x=>x&&x!==l.summary);out.push(makeChoices({q:`Quelle proposition résume le mieux le chapitre « ${chapter} » ?`,ex:`Idée centrale : ${l.summary}`,hint:'Choisis l’idée générale, pas un exemple isolé.'},l.summary,[...otherSummaries.slice(0,3),'Aucune proposition ne décrit le thème.']));if(l.method)out.push(makeChoices({q:`Quelle démarche de travail convient au chapitre « ${chapter} » ?`,ex:`Méthode : ${l.method}`,hint:'Choisis la démarche qui suit les étapes de la méthode.'},l.method,['Répondre sans relever les données ni justifier.','Donner un résultat sans expliquer le raisonnement.','Mémoriser un exemple sans savoir l’appliquer.']));if(l.example)out.push(makeChoices({q:`Quel exemple est associé à la fiche « ${chapter} » ?`,ex:`Exemple de la fiche : ${l.example}`,hint:'Repère l’exemple concret dans la fiche.'},l.example,Object.values(lessons[id]||{}).map(x=>x.example).filter(x=>x&&x!==l.example)))}for(const d of docs){out.push(...buildCourseQuestions(d.text,chapter).map(q=>({...q,source:d.name})))}return out}
function questionsForSubject(id){const s=subj(id);return s.chapters.flatMap(ch=>questionsForChapter(id,ch).map(q=>({...q,chapter:ch})))}
function questionCount(difficulty){return difficulty==='Découverte'?5:difficulty==='Avancé'?10:8}
function makeFreshBank(id,chapter,evaluation,difficulty){let pool=chapter?questionsForChapter(id,chapter):questionsForSubject(id);const previous=data.scores.filter(x=>x.subject===id&&(!chapter||x.chapter===chapter)).slice(-1)[0];if(previous?.answers?.length){const old=new Set(previous.answers.map(a=>a.q));pool.sort((a,b)=>Number(old.has(a.q))-Number(old.has(b.q)))}pool=pool.sort(()=>Math.random()-.5);const bank=pool.slice(0,Math.min(questionCount(difficulty),pool.length)),unit=Math.round(200/Math.max(1,bank.length))/10;return bank.map((q,i)=>({...q,points:i===bank.length-1?Math.round((20-unit*(bank.length-1))*10)/10:unit}))}
function beginQuiz(id,chapter,evaluation,difficulty,bank=null){const questions=bank||makeFreshBank(id,chapter,evaluation,difficulty);if(!questions.length){alert('Aucune question disponible pour cette matière.');return}currentQuiz={id,chapter,bank:questions,i:0,correct:0,answers:[],evaluation,difficulty,selected:null};showQuestion()}
function startPersonalQuiz(id,chapter){beginQuiz(id,chapter,false,data.prefs?.difficulty||'Intermédiaire')}
function startSubjectQuiz(id,evaluation){beginQuiz(id,null,evaluation,$('#quizDifficulty')?.value||data.prefs?.difficulty||'Intermédiaire')}
function saveSubjectQuiz(id,evaluation){const difficulty=$('#quizDifficulty')?.value||data.prefs?.difficulty||'Intermédiaire',bank=makeFreshBank(id,null,evaluation,difficulty);if(!bank.length){alert('Aucune question n’a pu être préparée.');return}data.savedQuizzes=data.savedQuizzes||[];const s=subj(id);data.savedQuizzes.push({id:Date.now(),subject:id,title:`${s.name} · ${evaluation?'Évaluation':'Entraînement'}`,evaluation,difficulty,bank,date:new Date().toISOString()});save();alert('Questionnaire enregistré sur cet appareil. Tu peux le retrouver ci-dessous.');renderSubject(id,undefined)}
function startSavedQuiz(savedId){const saved=(data.savedQuizzes||[]).find(q=>q.id===savedId);if(saved)beginQuiz(saved.subject,null,saved.evaluation,saved.difficulty,saved.bank)}
function quizStart(s,id,evaluation=false){const saved=(data.savedQuizzes||[]).filter(q=>q.subject===id);return `<div class="evalcard"><h2>${evaluation?'Évaluation de la matière':'Questionnaire sur les cours'}</h2><p class="muted">Questions tirées des fiches intégrées et de tes documents. Les formulations et l’ordre changent d’une série à l’autre. Note calculée sur 20 avec barème affiché à chaque question.</p><label class="field">Difficulté<select id="quizDifficulty"><option>Découverte</option><option selected>Intermédiaire</option><option>Avancé</option></select></label><div class="actions"><button class="primary" onclick="startSubjectQuiz('${id}',${evaluation})">${evaluation?'Commencer l’évaluation':'Nouvelle série'}</button><button class="secondary" onclick="saveSubjectQuiz('${id}',${evaluation})">Enregistrer un questionnaire</button></div></div>${saved.length?`<section class="updates"><h3>Questionnaires enregistrés sur cet appareil</h3>${saved.slice().reverse().map(q=>`<div class="reminderrow"><span>${esc(q.title)} · ${new Date(q.date).toLocaleDateString('fr-FR')}</span><button class="secondary" onclick="startSavedQuiz(${q.id})">Refaire</button></div>`).join('')}</section>`:''}`}
function finishQuiz(){const correctPoints=currentQuiz.answers.reduce((n,a)=>n+(a.correct?(currentQuiz.bank.find(q=>q.q===a.q)?.points||0):0),0),maxPoints=currentQuiz.bank.reduce((n,q)=>n+(q.points||1),0)||1,grade20=Math.round((correctPoints/maxPoints)*20*100)/100,score=Math.round(grade20*5);const record={subject:currentQuiz.id,chapter:currentQuiz.chapter||null,score,grade20,date:new Date().toISOString(),evaluation:currentQuiz.evaluation,difficulty:currentQuiz.difficulty,answers:currentQuiz.answers,maxPoints};data.scores.push(record);save();($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=`<section class="quiz"><span class="eyebrow">${currentQuiz.evaluation?'ÉVALUATION TERMINÉE':'SÉRIE TERMINÉE'}</span><h2>${grade20}/20</h2><p>Barème de cette série : ${correctPoints} point(s) sur ${maxPoints}. Les questionnaires de l’application sont des entraînements ; ce barème ne remplace pas celui de ton professeur.</p>${currentQuiz.answers.map(a=>{const q=currentQuiz.bank.find(x=>x.q===a.q);return `<div class="feedback ${a.correct?'ok':'no'}"><strong>${a.correct?'✓':'×'} ${esc(a.q)} <span class="pill">${a.correct?(q?.points||0):0}/${q?.points||0} pt</span></strong><br>Ta réponse : ${esc(a.user||'aucune réponse')}<br>${esc(q?.ex||'Revois le cours associé à ce thème.')}</div>`}).join('')}<div class="actions"><button class="primary" onclick="startSubjectQuiz('${currentQuiz.id}',${currentQuiz.evaluation})">Nouvelle série (questions renouvelées)</button><button class="secondary" onclick="renderSubject('${currentQuiz.id}')">Retour à la matière</button></div></section>`}
function showQuestion(){const q=currentQuiz.bank[currentQuiz.i],prefs=data.prefs||{};($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=`<section class="quiz"><div class="quiztop"><span>${currentQuiz.evaluation?'Évaluation':'Entraînement'} · ${esc(currentQuiz.difficulty)}</span><span>Question ${currentQuiz.i+1} / ${currentQuiz.bank.length} · ${q.points||0} pt</span></div><div class="progressbar"><i style="width:${100*currentQuiz.i/currentQuiz.bank.length}%"></i></div>${q.scenario?`<div class="notice" style="white-space:pre-wrap"><strong>Situation concrète</strong><br>${esc(q.scenario)}</div>`:'' }<h2>${esc(q.q)}</h2>${q.choices?`<div class="choices">${q.choices.map(ch=>`<button class="choice ${currentQuiz.selected===ch?'selected':''}" onclick="choose('${esc(ch).replaceAll("'",'&#39;')}')">${esc(ch)}</button>`).join('')}</div>`:`<input id="answerInput" class="answer" lang="fr" spellcheck="true" autocapitalize="sentences" autocomplete="off" placeholder="Écris ta réponse…">`}<div class="actions">${prefs.hints&&q.hint?`<button class="secondary" onclick="hint()">💡 Indice</button>`:''}${prefs.tips&&q.tip?`<button class="secondary" onclick="tip()">✨ Astuce</button>`:''}<button class="primary" onclick="checkAnswer()">${currentQuiz.i===currentQuiz.bank.length-1?'Terminer':'Valider'}</button></div><div id="feedback"></div></section>`;if(prefs.immediate&&q.choices)document.querySelectorAll('.choice').forEach(b=>b.onclick=()=>{choose(b.textContent);checkAnswer()})}
function saveQuizBank(subject,chapter,evaluation,difficulty,bank,title){data.savedQuizzes=data.savedQuizzes||[];data.savedQuizzes.push({id:Date.now(),subject,chapter:chapter||null,title,evaluation,difficulty,bank,date:new Date().toISOString()});save()}
function saveChapterQuiz(id,chapter){const difficulty=data.prefs?.difficulty||'Intermédiaire',bank=makeFreshBank(id,chapter,false,difficulty);if(!bank.length){alert('Aucune question disponible pour ce thème.');return}saveQuizBank(id,chapter,false,difficulty,bank,`${subj(id).name} · ${chapter}`);renderLesson(subj(id),chapter)}
function startSavedQuiz(savedId){const saved=(data.savedQuizzes||[]).find(q=>q.id===savedId);if(saved)beginQuiz(saved.subject,saved.chapter||null,saved.evaluation,saved.difficulty,saved.bank)}

function saveFinishedQuiz(){const q=currentQuiz;saveQuizBank(q.id,q.chapter,q.evaluation,q.difficulty,q.bank,`${subj(q.id).name}${q.chapter?' · '+q.chapter:''} · ${q.evaluation?'Évaluation':'Questionnaire'}`);alert('Questionnaire enregistré sur cet appareil.');route()}
function finishQuiz(){const correctPoints=currentQuiz.answers.reduce((n,a)=>n+(a.correct?(currentQuiz.bank.find(q=>q.q===a.q)?.points||0):0),0),maxPoints=currentQuiz.bank.reduce((n,q)=>n+(q.points||1),0)||1,grade20=Math.round((correctPoints/maxPoints)*20*100)/100,score=Math.round(grade20*5);data.scores.push({subject:currentQuiz.id,chapter:currentQuiz.chapter||null,score,grade20,date:new Date().toISOString(),evaluation:currentQuiz.evaluation,difficulty:currentQuiz.difficulty,answers:currentQuiz.answers,maxPoints});save();const again=currentQuiz.chapter?`startPersonalQuiz('${currentQuiz.id}','${esc(currentQuiz.chapter)}')`:`startSubjectQuiz('${currentQuiz.id}',${currentQuiz.evaluation})`;($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=`<section class="quiz"><span class="eyebrow">${currentQuiz.evaluation?'ÉVALUATION TERMINÉE':'QUESTIONNAIRE TERMINÉ'}</span><h2>${grade20}/20</h2><p>Barème : ${correctPoints} point(s) sur ${maxPoints}. Note d’entraînement sur 20, à distinguer du barème de ton professeur.</p>${currentQuiz.answers.map(a=>{const q=currentQuiz.bank.find(x=>x.q===a.q);return `<div class="feedback ${a.correct?'ok':'no'}"><strong>${a.correct?'✓':'×'} ${esc(a.q)} <span class="pill">${a.correct?(q?.points||0):0}/${q?.points||0} pt</span></strong><br>Ta réponse : ${esc(a.user||'aucune réponse')}<br>${esc(q?.ex||'Revois le cours associé à ce thème.')}</div>`}).join('')}<div class="actions"><button class="primary" onclick="${again}">Nouvelles questions</button><button class="secondary" onclick="saveFinishedQuiz()">Enregistrer cette série</button><button class="secondary" onclick="renderSubject('${currentQuiz.id}')">Retour à la matière</button></div></section>`}
function checkAnswer(){const q=currentQuiz.bank[currentQuiz.i],typed=$('#answerInput')?.value||'',user=currentQuiz.selected||typed.trim(),norm=x=>String(x??'').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!?]/g,'').replace(/\s+/g,' ').trim(),correct=norm(user)===norm(q.a);if(correct)currentQuiz.correct++;currentQuiz.answers.push({q:q.q,user,correct,expected:q.a,explanation:q.ex||''});const prefs=data.prefs||{};if(prefs.immediate||currentQuiz.i===currentQuiz.bank.length-1){$('#feedback').innerHTML=`<div class="feedback ${correct?'ok':'no'}"><strong>${correct?'Bonne réponse !':'Ta réponse est à corriger.'}</strong>${!correct?`<br>Réponse attendue : <b>${esc(q.a)}</b>`:''}${prefs.explain?`<br>${esc(q.ex||'Relis la notion correspondante dans la fiche.')}`:''}</div>`;if(currentQuiz.i<currentQuiz.bank.length-1){const b=document.querySelector('.quiz .primary');b.textContent='Question suivante';b.onclick=nextQuestion;return}}nextQuestion()}
function finishQuiz(){const correctPoints=currentQuiz.answers.reduce((n,a)=>n+(a.correct?(currentQuiz.bank.find(q=>q.q===a.q)?.points||0):0),0),maxPoints=currentQuiz.bank.reduce((n,q)=>n+(q.points||1),0)||1,grade20=Math.round((correctPoints/maxPoints)*20*100)/100,score=Math.round(grade20*5),record={id:Date.now(),subject:currentQuiz.id,chapter:currentQuiz.chapter||null,score,grade20,date:new Date().toISOString(),evaluation:currentQuiz.evaluation,difficulty:currentQuiz.difficulty,answers:currentQuiz.answers,errors:currentQuiz.answers.filter(a=>!a.correct),questions:currentQuiz.bank,maxPoints};data.scores.push(record);save();const again=currentQuiz.chapter?`startPersonalQuiz('${currentQuiz.id}','${esc(currentQuiz.chapter)}')`:`startSubjectQuiz('${currentQuiz.id}',${currentQuiz.evaluation})`;($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=`<section class="quiz"><span class="eyebrow">${currentQuiz.evaluation?'ÉVALUATION TERMINÉE':'QUESTIONNAIRE TERMINÉ'}</span><h2>${grade20}/20</h2><p>Barème : ${correctPoints} point(s) sur ${maxPoints}. La note et tes erreurs sont enregistrées sur cet appareil.</p>${currentQuiz.answers.map(a=>{const q=currentQuiz.bank.find(x=>x.q===a.q);return `<div class="feedback ${a.correct?'ok':'no'}"><strong>${a.correct?'✓':'×'} ${esc(a.q)} <span class="pill">${a.correct?(q?.points||0):0}/${q?.points||0} pt</span></strong><br>Ta réponse : ${esc(a.user||'aucune réponse')}${!a.correct?`<br>Réponse attendue : <b>${esc(q?.a)}</b>`:''}<br>${esc(q?.ex||'Revois le cours associé à ce thème.')}</div>`}).join('')}<div class="actions"><button class="primary" onclick="${again}">Nouvelles questions</button><button class="secondary" onclick="saveFinishedQuiz()">Enregistrer cette série</button><button class="secondary" onclick="renderSubject('${currentQuiz.id}')">Retour à la matière</button></div></section>`}
function renderProgress(){const scores=[...data.scores].reverse();$('#app').innerHTML=`<section class="pagehead"><div><span class="eyebrow">TON PARCOURS</span><h1>Progrès & résultats</h1><p>Tes notes et tes erreurs restent consultables sur cet appareil.</p></div></section><div class="grid">${subjects.map(s=>{const attempts=data.scores.filter(x=>x.subject===s.id);return `<article class="evalcard"><h3>${s.icon} ${esc(s.name)}</h3><p>${doneFor(s.id)} chapitre(s) travaillé(s) · ${pct(s.id)}%</p><div class="progressbar"><i style="width:${pct(s.id)}%"></i></div><p class="muted">${attempts.length} questionnaire(s) · ${attempts.length?Math.round(attempts.reduce((a,x)=>a+(x.grade20??x.score/5),0)/attempts.length*10)/10+'/20 de moyenne':'Pas encore de note'}</p></article>`}).join('')}</div><div class="sectionhead"><div><h2>Historique des questionnaires</h2></div></div>${scores.length?scores.map((x,i)=>`<details class="chapter"><summary><span><b>${esc(subj(x.subject)?.name||x.subject)}${x.chapter?' · '+esc(x.chapter):''}</b><br><span class="muted">${new Date(x.date).toLocaleString('fr-FR')} · ${esc(x.difficulty||'')}</span></span><strong>${x.grade20??Math.round(x.score/5)}/20</strong></summary><div style="padding-top:14px">${(x.answers||[]).map(a=>`<div class="feedback ${a.correct?'ok':'no'}"><b>${a.correct?'✓':'×'} ${esc(a.q)}</b><br>Ta réponse : ${esc(a.user||'aucune réponse')}${!a.correct?`<br>Réponse attendue : <b>${esc(a.expected||x.questions?.find(q=>q.q===a.q)?.a||'voir la correction')}</b>`:''}<br>${esc(a.explanation||x.questions?.find(q=>q.q===a.q)?.ex||'')}</div>`).join('')||'<p class="muted">Aucune réponse enregistrée pour cette ancienne série.</p>'}</div></details>`).join(''):'<p class="muted">Tes questionnaires et leurs corrections apparaîtront ici.</p>'}<div class="actions"><button class="danger" onclick="clearHistory()">Effacer mes résultats</button></div>`}

// Gestion de plusieurs supports de cours et formats de fiches proposés par chapitre.
let activeDocIndex=0,activeCourseVersion=0;
function docsFor(id,chapter){const key=courseKey(id,chapter);data.courses=data.courses||{};const current=data.courses[key];if(Array.isArray(current))return current;if(typeof current==='string'&&current.trim()){data.courses[key]=[{name:'Mon cours (ancien)',text:current}];save();return data.courses[key]}return []}
function saveDoc(id,chapter,index,text,name){const docs=docsFor(id,chapter);if(!text.trim())return;const doc={name:(name||docs[index]?.name||`Cours ${index+1}`).slice(0,100),text};if(index>=docs.length)docs.push(doc);else docs[index]=doc;data.courses[courseKey(id,chapter)]=docs;save()}
function addEmptyDoc(id,chapter){const docs=docsFor(id,chapter);activeDocIndex=docs.length;docs.push({name:`Cours ${activeDocIndex+1}`,text:''});data.courses[courseKey(id,chapter)]=docs;save();renderLesson(subj(id),chapter)}
function selectDoc(index,id,chapter){const box=$('#personalCourse');const prev=Number($('#docIndex')?.value??activeDocIndex);if(box&&box.value.trim())saveDoc(id,chapter,prev,box.value,$('#docName')?.value);activeDocIndex=index;renderLesson(subj(id),chapter)}
function saveActiveDoc(id,chapter){const i=Number($('#docIndex').value);saveDoc(id,chapter,i,$('#personalCourse').value,$('#docName').value);$('#courseStatus').textContent='Document enregistré sur cet appareil.';renderLesson(subj(id),chapter)}
function importMultipleFiles(input,id,chapter){const files=[...input.files||[]];if(!files.length)return;const unsupported=files.filter(f=>! /\.(txt|md|markdown)$/i.test(f.name));if(unsupported.length){alert('Les imports multiples acceptent les fichiers .txt et .md. Les autres fichiers ont été ignorés.');}const docs=docsFor(id,chapter);let remaining=files.filter(f=>/\.(txt|md|markdown)$/i.test(f.name));const readNext=()=>{const file=remaining.shift();if(!file){data.courses[courseKey(id,chapter)]=docs;save();renderLesson(subj(id),chapter);return}const reader=new FileReader();reader.onload=()=>{docs.push({name:file.name,text:String(reader.result||'')});readNext()};reader.onerror=()=>{alert(`Impossible de lire ${file.name}`);readNext()};reader.readAsText(file,'UTF-8')};readNext()}
function courseVersionsBase(s,c,lesson,docs){const material=lesson?`${lesson.summary}\n\nNotions essentielles :\n${lesson.defs.join('\n')}\n\nMéthode :\n${lesson.method}\n\nExemple :\n${lesson.example}`:docs.map(d=>d.text).join('\n\n');if(material.trim()){const sentences=material.split(/(?<=[.!?])\s+|\n+/).map(x=>x.trim()).filter(x=>x.length>12);return [
{title:'Cours structuré',body:`# ${c}\n\n${material}`},
{title:'Fiche synthèse',body:`# ${c} — l’essentiel\n\n${sentences.slice(0,Math.min(5,sentences.length)).map(x=>'• '+x).join('\n')}`},
{title:'Révision active',body:`# ${c} — questions de révision\n\n${sentences.slice(0,Math.min(8,sentences.length)).map((x,i)=>`${i+1}. Reformule et explique : « ${x} »`).join('\n\n')}`}
]}return [
{title:'Cours à compléter',body:`# ${c}\n\n## Question centrale\nQuelle question principale ce chapitre permet-il de résoudre ?\n\n## Notions et définitions\nAjoute ici les termes importants et leurs définitions tirées de ton cours.\n\n## Repères et idées principales\nOrganise les idées du chapitre dans un ordre logique.\n\n## Exemple précis\nAjoute un exemple vu en classe et explique ce qu’il démontre.\n\n## À retenir\nRésume en quelques phrases la réponse à la question centrale.`},
{title:'Fiche express',body:`# ${c} — fiche express\n\n• Question centrale : …\n• 3 notions clés : …\n• 2 idées essentielles : …\n• Exemple à retenir : …\n• Une question que je dois encore éclaircir : …`},
{title:'Plan de révision',body:`# ${c} — plan de révision\n\n1. Définir les mots clés du chapitre.\n2. Résumer les idées dans leur ordre logique.\n3. Ajouter un exemple étudié en classe.\n4. Expliquer le lien entre l’exemple et la notion.\n5. Vérifier le tout avec ton cours ou ton manuel.`}
]}
function chooseCourseVersion(index,id,chapter){activeCourseVersion=index;renderLesson(subj(id),chapter)}
function renderLesson(s,c){const lesson=lessons[s.id]?.[c],key=courseKey(s.id,c),docs=docsFor(s.id,c);activeDocIndex=Math.min(activeDocIndex,Math.max(0,docs.length-1));const current=docs[activeDocIndex]||{name:'Mon cours',text:''};const versions=courseVersions(s,c,lesson,docs),vi=Math.min(activeCourseVersion,versions.length-1),version=versions[vi];$('#app').innerHTML=`<div class="crumb"><a href="#home">Accueil</a>　›　<a href="#subject/${s.id}">${esc(s.name)}</a>　›　${esc(c)}</div><section class="pagehead"><div><span class="eyebrow">COURS & RÉVISIONS · ${esc(s.name)}</span><h1>${esc(c)}</h1><p>${docs.length} document(s) ajouté(s) · les documents restent sur cet appareil</p></div></section><div class="tabs">${versions.map((v,i)=>`<button class="tab ${i===vi?'active':''}" onclick="chooseCourseVersion(${i},'${s.id}','${esc(c)}')">${esc(v.title)}</button>`).join('')}</div><article class="lesson"><h2>${esc(version.title)}</h2><pre style="white-space:pre-wrap;font:inherit;line-height:1.75">${esc(version.body)}</pre>${!lesson&&!docs.length?'<p class="notice">Cette trame est une aide à la prise de notes, pas un cours officiel. Ajoute les documents vus en classe pour obtenir des fiches et questionnaires fondés sur leur contenu.</p>':''}</article><article class="lesson" style="margin-top:14px"><h2>Mes documents de cours</h2><p>Tu peux en ajouter autant que tu veux. L’import lit les fichiers texte .txt et Markdown .md ; pour PDF ou Word, copie-colle le texte.</p><label class="field">Importer un ou plusieurs documents<input type="file" multiple accept=".txt,.md,.markdown,text/plain,text/markdown" onchange="importMultipleFiles(this,'${s.id}','${esc(c)}')"></label><div class="actions">${docs.map((d,i)=>`<button class="tab ${i===activeDocIndex?'active':''}" onclick="selectDoc(${i},'${s.id}','${esc(c)}')">📄 ${esc(d.name)}</button>`).join('')}<button class="secondary" onclick="addEmptyDoc('${s.id}','${esc(c)}')">＋ Nouveau document</button></div><input id="docIndex" type="hidden" value="${activeDocIndex}"><label class="field">Nom du document<input id="docName" class="answer" value="${esc(current.name)}" maxlength="100"></label><textarea id="personalCourse" class="answer" rows="10" placeholder="Colle ici le texte de ce cours…">${esc(current.text)}</textarea><div class="actions"><button class="primary" onclick="saveActiveDoc('${s.id}','${esc(c)}')">Enregistrer</button><button class="primary" onclick="saveDoc('${s.id}','${esc(c)}',Number($('#docIndex').value),$('#personalCourse').value,$('#docName').value);startPersonalQuiz('${s.id}','${esc(c)}')">Questionnaire sur les cours du chapitre</button></div><p class="muted">Le questionnaire utilise le contenu de tous les documents de ce chapitre, avec un ordre et des formulations renouvelés. Aucun service externe n’est appelé.</p></article><div class="actions"><button class="secondary" onclick="markDone('${s.id}','${esc(c)}')">${data.done.some(d=>d.subject===s.id&&d.chapter===c)?'Chapitre travaillé ✓':'Marquer comme travaillé'}</button><button class="secondary" onclick="location.hash='subject/${s.id}?tab=exercices'">Exercices de la matière</button></div>`}
function startPersonalQuiz(id,chapter){const text=docsFor(id,chapter).map(d=>d.text).join('\n\n');let base=buildCourseQuestions(text,chapter);if(id==='maths'&&chapter==='Second degré')base=[...(qbank.maths||[]),...base];if(!base.length){alert('Ajoute un ou plusieurs cours détaillés pour créer un questionnaire pertinent sur ce chapitre.');return}const bank=base.sort(()=>Math.random()-.5);currentQuiz={id,chapter,bank:bank.slice(0,Math.min(8,bank.length)),i:0,correct:0,answers:[],evaluation:false,difficulty:data.prefs?.difficulty||'Intermédiaire',selected:null};showQuestion()}
function renderSubject(id,chapter=''){if(chapter){renderLesson(subj(id),chapter);return}const s=subj(id);const tab=new URLSearchParams(location.hash.split('?')[1]||'').get('tab')||activeTab;activeTab=tab;$('#app').innerHTML=`<div class="crumb"><a href="#home">Accueil</a>　›　${esc(s.name)}</div><section class="pagehead"><div><span class="eyebrow">${esc(s.kind)}</span><h1>${s.icon} ${esc(s.name)}</h1><p>${esc(s.desc)} · ${doneFor(id)} chapitre(s) travaillé(s)</p></div><span class="pill">${pct(id)}% parcouru</span></section><div class="tabs"><button class="tab ${tab==='cours'?'active':''}" onclick="setTab('${id}','cours')">📖 Cours</button><button class="tab ${tab==='exercices'?'active':''}" onclick="setTab('${id}','exercices')">✍️ Exercices</button><button class="tab ${tab==='evaluations'?'active':''}" onclick="setTab('${id}','evaluations')">📝 Évaluation</button></div><div id="tabcontent">${tab==='cours'?chapterList(s,id):quizStart(s,id,tab==='evaluations')}</div>`}

// Rappels récurrents locaux : alertes déclenchées quand le site est ouvert.
function reminderNext(reminder,from=new Date()){const d=new Date(from);if(reminder.repeat==='daily'){while(d<=new Date())d.setDate(d.getDate()+1)}else if(reminder.repeat==='weekly'){while(d<=new Date())d.setDate(d.getDate()+7)}return d.toISOString()}
function addReminder(id,chapter){const date=$('#reminderDate')?.value;if(!date){alert('Choisis la date et l’heure du premier rappel.');return}const when=new Date(date);if(Number.isNaN(when.getTime()))return;const reminders=getReminders();reminders.push({id:Date.now(),subject:id,chapter,when:when.toISOString(),repeat:$('#reminderRepeat')?.value||'once',done:false,lastAlert:''});saveReminders(reminders);if('Notification'in window&&Notification.permission==='default')Notification.requestPermission();renderLesson(subj(id),chapter);checkDueReminders()}
function completeReminder(rid){const list=getReminders().map(r=>{if(r.id!==rid)return r;if(r.repeat&&r.repeat!=='once'){const next=new Date(r.when);if(r.repeat==='daily')next.setDate(next.getDate()+1);if(r.repeat==='weekly')next.setDate(next.getDate()+7);return{...r,when:next.toISOString(),lastAlert:''}}return{...r,done:true}});saveReminders(list);route()}
function checkDueReminders(){const now=new Date(),list=getReminders();let changed=false;for(const r of list){if(r.done||new Date(r.when)>now)continue;const day=now.toISOString().slice(0,10);if(r.lastAlert===day)continue;r.lastAlert=day;changed=true;const label=`${subj(r.subject)?.name||''} · ${r.chapter}`;const banner=document.createElement('div');banner.className='due-banner';banner.innerHTML=`🔔 C’est l’heure de réviser : <b>${esc(label)}</b> <a href="#subject/${r.subject}/${encodeURIComponent(r.chapter)}">Ouvrir le chapitre</a>`;$('#app')?.prepend(banner);if('Notification'in window&&Notification.permission==='granted')new Notification('Rappel de révision',{body:label,tag:`revision-${r.id}`})}if(changed)saveReminders(list)}
const reminderObserver=new MutationObserver(()=>{const input=$('#reminderDate');if(input&&!$('#reminderRepeat')){const select=document.createElement('select');select.id='reminderRepeat';select.className='answer';select.setAttribute('aria-label','Répétition du rappel');select.innerHTML='<option value="once">Une seule fois</option><option value="daily">Tous les jours</option><option value="weekly">Chaque semaine</option>';input.parentElement?.insertBefore(select,input);if(!input.value){const d=new Date(Date.now()+60000);input.value=new Date(d-d.getTimezoneOffset()*60000).toISOString().slice(0,16)}}checkDueReminders()});reminderObserver.observe($('#app'),{childList:true,subtree:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkDueReminders()});setInterval(checkDueReminders,60000);

const reminderKey='capPremiereReminders';function getReminders(){try{return JSON.parse(localStorage.getItem(reminderKey))||[]}catch{return[]}}function saveReminders(r){localStorage.setItem(reminderKey,JSON.stringify(r))}
function addReminder(id,chapter){const date=$('#reminderDate').value;if(!date){alert('Choisis une date et une heure pour ton rappel.');return}const reminders=getReminders();reminders.push({id:Date.now(),subject:id,chapter,when:new Date(date).toISOString(),done:false});saveReminders(reminders);renderLesson(subj(id),chapter)}
function completeReminder(rid){saveReminders(getReminders().map(r=>r.id===rid?{...r,done:true}:r));renderHome()}
function courseMapTerms(id,chapter,lesson,docs){const material=[lesson?.summary||'',...(lesson?.defs||[]),...docs.map(d=>d.text)].join('\n');const pieces=material.split(/[\n.!?;:]+/).map(x=>x.trim()).filter(x=>x.length>7);const unique=[...new Set(pieces)];return unique.slice(0,6)}
function mindMapHTML(id,chapter,lesson,docs){const terms=courseMapTerms(id,chapter,lesson,docs);const branches=terms.length?terms:['Question centrale du chapitre','Notions clés à relever dans le cours','Exemples travaillés en classe','Méthodes et savoir-faire','À mémoriser'];return `<div class="mindmap"><div class="mindcenter">${esc(chapter)}</div><div class="mindbranches">${branches.map((t,i)=>`<article class="mindbranch"><b>${['Notions','Idée clé','Exemple','Méthode','Repère','À retenir'][i%6]}</b><span>${esc(t.slice(0,180))}</span></article>`).join('')}</div></div>${docs.length?'<p class="muted">Carte construite à partir de tes cours enregistrés et des repères intégrés.</p>':'<p class="muted">Ajoute tes notes pour personnaliser cette carte. Les branches proposées sont des repères de travail.</p>'}`}
function renderHome(){const completed=data.done.length,avg=data.scores.length?Math.round(data.scores.reduce((a,x)=>a+x.score,0)/data.scores.length):0;const reminders=getReminders().filter(r=>!r.done).sort((a,b)=>a.when.localeCompare(b.when));$('#app').innerHTML=`<section class="hero"><div><div class="eyebrow">TON ESPACE DE TRAVAIL</div><h1>On avance, un chapitre à la fois.</h1><p>Choisis un cours, ajoute tes notes et crée des révisions à ton rythme. Tes documents et tes résultats restent sur cet appareil.</p><button class="primary" onclick="document.querySelector('#subjects').scrollIntoView({behavior:'smooth'})">Choisir une matière ↓</button><div class="install-callout"><span>📲</span><div><b>À portée de main</b><small>Installe Cap Première sur ton écran d’accueil pour y revenir facilement.</small></div><button class="secondary" onclick="installOrHelp()">Installer / aide</button></div></div><div class="stats"><div class="stat"><strong>${completed}</strong><span>chapitres travaillés</span></div><div class="stat"><strong>${avg}%</strong><span>moyenne des séries</span></div></div></section><div class="sectionhead" id="subjects"><div><h2>Toutes les matières</h2><p>Première générale · choisis ton espace</p></div><input id="search" class="search" placeholder="⌕  Rechercher une matière…" aria-label="Rechercher une matière"></div><div class="grid" id="subjectGrid">${subjects.map(card).join('')}</div><section class="updates"><span class="eyebrow">NOUVEAUTÉS</span><h2>Les dernières améliorations</h2><ul><li>Ajoute plusieurs documents de cours dans chaque chapitre.</li><li>Choisis entre cours structuré, fiche synthèse et révision active.</li><li>Crée des questionnaires à partir de tes propres notes.</li><li>Visualise une carte mentale et programme tes rappels.</li><li>Installe le site sur l’écran d’accueil et retrouve-le facilement.</li></ul></section>${reminders.length?`<section class="updates"><h2>À revoir bientôt</h2>${reminders.slice(0,5).map(r=>`<div class="reminderrow"><span>🔔 ${esc(subj(r.subject)?.name||'')} · ${esc(r.chapter)} — ${new Date(r.when).toLocaleString('fr-FR')}</span><button class="secondary" onclick="completeReminder(${r.id})">Fait</button></div>`).join('')}</section>`:''}<p class="muted">Les supports préconçus sont des aides de révision à confronter à ton cours de classe.</p>`;$('#search').addEventListener('input',e=>{const q=e.target.value.toLowerCase();$('#subjectGrid').innerHTML=subjects.filter(s=>(s.name+s.desc).toLowerCase().includes(q)).map(card).join('')})}
function installOrHelp(){if(deferredPrompt){$('#install').click();return}if(/iphone|ipad|ipod/i.test(navigator.userAgent)){alert('Sur iPhone ou iPad : ouvre ce site dans Safari, touche Partager, puis « Sur l’écran d’accueil ».');return}if(/android/i.test(navigator.userAgent)){alert('Sur Android : ouvre ce site dans Chrome, touche ⋮ puis « Installer l’application » ou « Ajouter à l’écran d’accueil ». Après installation, ouvre l’application une fois en ligne pour préparer le mode hors connexion.');return}alert('Sur ordinateur, utilise l’icône Installer dans la barre d’adresse si elle apparaît.')}
function renderLesson(s,c){const lesson=lessons[s.id]?.[c],key=courseKey(s.id,c),docs=docsFor(s.id,c);activeDocIndex=Math.min(activeDocIndex,Math.max(0,docs.length-1));const current=docs[activeDocIndex]||{name:'Mon cours',text:''},versions=courseVersions(s,c,lesson,docs),vi=Math.min(activeCourseVersion,versions.length-1),version=versions[vi],reminders=getReminders().filter(r=>r.subject===s.id&&r.chapter===c&&!r.done);$('#app').innerHTML=`<div class="crumb"><a href="#home">Accueil</a>　›　<a href="#subject/${s.id}">${esc(s.name)}</a>　›　${esc(c)}</div><section class="pagehead"><div><span class="eyebrow">COURS & RÉVISIONS · ${esc(s.name)}</span><h1>${esc(c)}</h1><p>${docs.length} document(s) · cours, questionnaire, carte mentale et rappel</p></div></section><div class="tabs">${versions.map((v,i)=>`<button class="tab ${i===vi?'active':''}" onclick="chooseCourseVersion(${i},'${s.id}','${esc(c)}')">${esc(v.title)}</button>`).join('')}<button class="tab" onclick="document.querySelector('#mindmapPanel').scrollIntoView({behavior:'smooth'})">🧠 Carte mentale</button></div><article class="lesson"><h2>${esc(version.title)}</h2><pre style="white-space:pre-wrap;font:inherit;line-height:1.75">${esc(version.body)}</pre>${!lesson&&!docs.length?'<p class="notice">Cette trame est une aide à la révision, pas un cours officiel complet. Vérifie les notions avec le cours de ton professeur.</p>':''}</article><article class="lesson" style="margin-top:14px"><h2>Mes documents</h2><p>Ajoute autant de .txt ou .md que l’espace de stockage de ton appareil le permet. Pour Word ou PDF, copie-colle le texte.</p><label class="field">Importer un ou plusieurs documents<input type="file" multiple accept=".txt,.md,.markdown,text/plain,text/markdown" onchange="importMultipleFiles(this,'${s.id}','${esc(c)}')"></label><div class="actions">${docs.map((d,i)=>`<button class="tab ${i===activeDocIndex?'active':''}" onclick="selectDoc(${i},'${s.id}','${esc(c)}')">📄 ${esc(d.name)}</button>`).join('')}<button class="secondary" onclick="addEmptyDoc('${s.id}','${esc(c)}')">＋ Nouveau document</button></div><input id="docIndex" type="hidden" value="${activeDocIndex}"><label class="field">Nom du document<input id="docName" class="answer" value="${esc(current.name)}" maxlength="100"></label><textarea id="personalCourse" class="answer" rows="9" placeholder="Colle ici le texte de ce cours…">${esc(current.text)}</textarea><div class="actions"><button class="primary" onclick="saveActiveDoc('${s.id}','${esc(c)}')">Enregistrer</button><button class="primary" onclick="saveDoc('${s.id}','${esc(c)}',Number($('#docIndex').value),$('#personalCourse').value,$('#docName').value);startPersonalQuiz('${s.id}','${esc(c)}')">Questionnaire sur ce chapitre</button></div><p class="muted">Le questionnaire puise dans tous les documents de ce chapitre. Les questions et leur ordre varient selon le texte fourni.</p></article><article class="lesson" id="mindmapPanel" style="margin-top:14px"><h2>Carte mentale · ${esc(c)}</h2>${mindMapHTML(s.id,c,lesson,docs)}</article><article class="lesson" style="margin-top:14px"><h2>Rappel de révision</h2><p>Programme un rappel pour revenir à ce thème. Il apparaîtra sur l’accueil à la date choisie.</p><div class="actions"><input id="reminderDate" class="answer" type="datetime-local"><button class="secondary" onclick="addReminder('${s.id}','${esc(c)}')">＋ Programmer un rappel</button></div>${reminders.map(r=>`<p class="muted">🔔 ${new Date(r.when).toLocaleString('fr-FR')}　<button class="secondary" onclick="completeReminder(${r.id})">Marquer comme fait</button></p>`).join('')}<p class="muted">Le rappel s’affiche à l’ouverture du site ; il ne déclenche pas de notification si le navigateur est fermé.</p></article><div class="actions"><button class="secondary" onclick="markDone('${s.id}','${esc(c)}')">${data.done.some(d=>d.subject===s.id&&d.chapter===c)?'Chapitre travaillé ✓':'Marquer comme travaillé'}</button></div>`}
function renderSubject(id,chapter=''){if(chapter){renderLesson(subj(id),chapter);return}const s=subj(id);const tab=new URLSearchParams(location.hash.split('?')[1]||'').get('tab')||activeTab;activeTab=tab;$('#app').innerHTML=`<div class="crumb"><a href="#home">Accueil</a>　›　${esc(s.name)}</div><section class="pagehead"><div><span class="eyebrow">${esc(s.kind)}</span><h1>${s.icon} ${esc(s.name)}</h1><p>${esc(s.desc)} · ${doneFor(id)} chapitre(s) travaillé(s)</p></div><span class="pill">${pct(id)}% parcouru</span></section><div class="tabs"><button class="tab ${tab==='cours'?'active':''}" onclick="setTab('${id}','cours')">📖 Cours</button><button class="tab ${tab==='exercices'?'active':''}" onclick="setTab('${id}','exercices')">✍️ Exercices</button><button class="tab ${tab==='evaluations'?'active':''}" onclick="setTab('${id}','evaluations')">📝 Évaluation</button></div><div id="tabcontent">${tab==='cours'?chapterList(s,id):quizStart(s,id,tab==='evaluations')}</div>`}



/* Questionnaires par thème : variantes, bouton de démarrage et barème 18 + 2. */
function questionsForChapter(id,chapter){
  const base=questionsForChapterBase(id,chapter),out=[];
  for(const item of base){
    const original=item.q||'',variants=[];
    let m=original.match(/(?:définition\s*:\s*|nomme-t-on\s*:\s*)[«"](.+?)[»"]\s*\??$/i);
    if(m){const d=m[1];variants.push("Quel terme désigne « "+d+" » ?","Retrouve la notion décrite ici : « "+d+" »","Comment appelle-t-on ce qui est défini ainsi : « "+d+" » ?")}
    else if(/résume le mieux/i.test(original)){variants.push("Quelle est l’idée essentielle à retenir sur « "+chapter+" » ?","Choisis le résumé le plus juste du thème « "+chapter+" ».")}
    else if(/démarche|méthode/i.test(original)){variants.push("Quelle méthode appliquer pour travailler « "+chapter+" » ?","Pour réussir un exercice sur « "+chapter+" », quelle démarche choisir ?")}
    else if(/exemple/i.test(original)){variants.push("Quel exemple concret permet d’illustrer « "+chapter+" » ?","Quelle situation correspond à l’exemple étudié dans « "+chapter+" » ?")}
    if(!variants.length)variants.push("Dans le thème « "+chapter+" », "+original.charAt(0).toLocaleLowerCase('fr')+original.slice(1),"À propos de « "+chapter+" » : "+original);
    variants.forEach((q,i)=>out.push({...item,q,variantIndex:i}));
  }
  return out.length?out:base;
}
function makeFreshBank(id,chapter,evaluation,difficulty){
  let pool=chapter?questionsForChapter(id,chapter):questionsForSubject(id);
  const oldAttempt=data.scores.filter(x=>x.subject===id&&(!chapter||x.chapter===chapter)).slice(-1)[0];
  if(oldAttempt?.answers?.length){const old=new Set(oldAttempt.answers.map(a=>a.q));pool.sort((a,b)=>Number(old.has(a.q))-Number(old.has(b.q)))}
  pool.sort(()=>Math.random()-.5);
  const bank=pool.slice(0,Math.min(questionCount(difficulty),pool.length));
  if(!bank.length)return[];
  const written=bank.findIndex(q=>q.a&&String(q.a).length<240);
  if(written>=0){const q=bank[written];bank[written]={...q,choices:null,shortAnswer:true,q:"Réponds en une phrase : "+q.q}}
  const knowledge=18/Math.max(1,bank.length);
  return bank.map(q=>({...q,points:Math.round(knowledge*100)/100}));
}
function scoreWriting(answer){
  const text=String(answer||'').trim();
  if(!text)return{spelling:0,presentation:0,total:0,notes:['Aucune réponse rédigée : 0/2 en expression écrite.']};
  let spelling=1,presentation=1;const notes=[];
  if(/\b(\p{L}{2,})\s+\1\b/iu.test(text)||/\s{2,}/.test(text)){spelling-=.35;notes.push('mot répété ou espaces en trop')}
  if(/\b(sa va|comme meme|j'ai était|ils était|ces pour|a la place de)\b/i.test(text)){spelling-=.5;notes.push('une faute fréquente repérée')}
  if(!/^[A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸÆŒ]/u.test(text)){presentation-=.4;notes.push('commence ta phrase par une majuscule')}
  if(!/[.!?…]$/.test(text)){presentation-=.4;notes.push('termine ta phrase par une ponctuation')}
  if(text.length<18){presentation-=.2;notes.push('développe un peu ta réponse')}
  spelling=Math.max(0,Math.round(spelling*100)/100);presentation=Math.max(0,Math.round(presentation*100)/100);
  return{spelling,presentation,total:spelling+presentation,notes};
}
function beginQuiz(id,chapter,evaluation,difficulty,bank=null){
  const questions=bank||makeFreshBank(id,chapter,evaluation,difficulty);
  if(!questions.length){alert('Aucune question disponible pour ce thème.');return}
  currentQuiz={id,chapter,bank:questions,i:0,correct:0,answers:[],evaluation,difficulty,selected:null};showQuestion();
}
function startPersonalQuiz(id,chapter){beginQuiz(id,chapter,false,data.prefs?.difficulty||'Intermédiaire')}
function checkAnswer(){
  const q=currentQuiz.bank[currentQuiz.i],typed=$('#answerInput')?.value||'',user=currentQuiz.selected||typed.trim();
  const norm=x=>String(x??'').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!?;:]/g,'').replace(/\s+/g,' ').trim();
  const expected=norm(q.a),given=norm(user),correct=q.shortAnswer?(given===expected||given.includes(expected)):given===expected;
  if(correct)currentQuiz.correct++;
  currentQuiz.answers.push({q:q.q,user,correct,expected:q.a,explanation:q.ex||'',shortAnswer:!!q.shortAnswer});
  const prefs=data.prefs||{};
  if(prefs.immediate||currentQuiz.i===currentQuiz.bank.length-1){
    $('#feedback').innerHTML='<div class="feedback '+(correct?'ok':'no')+'"><strong>'+(correct?'Bonne réponse !':'Ta réponse est à corriger.')+'</strong>'+(!correct?'<br>Réponse attendue : <b>'+esc(q.a)+'</b>':'')+(prefs.explain?'<br>'+esc(q.ex||'Relis la notion correspondante dans la fiche.'):'')+'</div>';
    if(currentQuiz.i<currentQuiz.bank.length-1){const b=document.querySelector('.quiz .primary');b.textContent='Question suivante';b.onclick=nextQuestion;return}
  }
  nextQuestion();
}
function finishQuiz(){
  const written=currentQuiz.answers.find(a=>a.shortAnswer),writing=scoreWriting(written?.user||'');
  const knowledgePoints=currentQuiz.answers.reduce((n,a)=>n+(a.correct?(currentQuiz.bank.find(q=>q.q===a.q)?.points||0):0),0);
  const grade20=Math.round(Math.min(20,knowledgePoints+writing.total)*100)/100,score=Math.round(grade20*5);
  const record={id:Date.now(),subject:currentQuiz.id,chapter:currentQuiz.chapter||null,score,grade20,date:new Date().toISOString(),evaluation:currentQuiz.evaluation,difficulty:currentQuiz.difficulty,answers:currentQuiz.answers,errors:currentQuiz.answers.filter(a=>!a.correct),questions:currentQuiz.bank,maxPoints:20,knowledgePoints,writing};
  data.scores.push(record);save();
  const again=currentQuiz.chapter?"startPersonalQuiz('"+currentQuiz.id+"','"+esc(currentQuiz.chapter)+"')":"startSubjectQuiz('"+currentQuiz.id+"',"+currentQuiz.evaluation+")";
  let html='<section class="quiz"><span class="eyebrow">'+(currentQuiz.evaluation?'ÉVALUATION TERMINÉE':'QUESTIONNAIRE TERMINÉ')+'</span><h2>'+grade20+'/20</h2><p>Connaissances : '+Math.round(knowledgePoints*100)/100+'/18 · Orthographe : '+writing.spelling+'/1 · Présentation : '+writing.presentation+'/1.</p><p class="muted">L’évaluation de l’orthographe est indicative et automatique ; relis aussi les mots soulignés par le correcteur de ton appareil.</p>';
  if(writing.notes.length)html+='<p class="notice">'+writing.notes.map(esc).join(' · ')+'</p>';
  html+=currentQuiz.answers.map(a=>{const q=currentQuiz.bank.find(x=>x.q===a.q);return '<div class="feedback '+(a.correct?'ok':'no')+'"><strong>'+(a.correct?'✓':'×')+' '+esc(a.q)+'</strong><br>Ta réponse : '+esc(a.user||'aucune réponse')+'<br>'+(!a.correct?'Réponse attendue : <b>'+esc(a.expected||q?.a||'')+'</b><br>':'')+esc(a.explanation||q?.ex||'Revois la notion dans le cours.')+'</div>'}).join('');
  html+='<div class="actions"><button class="primary" onclick="'+again+'">Nouvelles questions</button><button class="secondary" onclick="saveFinishedQuiz()">Enregistrer cette série</button><button class="secondary" onclick="renderSubject(\''+currentQuiz.id+'\')">Retour à la matière</button></div></section>';
  ($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=html;
}
function saveChapterQuiz(id,chapter){
  const difficulty=data.prefs?.difficulty||'Intermédiaire',bank=makeFreshBank(id,chapter,false,difficulty);
  if(!bank.length){alert('Aucune question n’est disponible pour ce thème pour le moment.');return}
  saveQuizBank(id,chapter,false,difficulty,bank,subj(id).name+' · '+chapter);
  alert('Questionnaire de « '+chapter+' » enregistré. Tu peux aussi le démarrer directement.');
  renderLesson(subj(id),chapter);
}



/* Questionnaires par thème : variantes, bouton de démarrage et barème 18 + 2. */
function questionsForChapterPrior(id,chapter){
  const base=questionsForChapterBase(id,chapter),out=[];
  for(const item of base){
    const original=item.q||'',variants=[];
    let m=original.match(/(?:définition\s*:\s*|nomme-t-on\s*:\s*)[«"](.+?)[»"]\s*\??$/i);
    if(m){const d=m[1];variants.push("Quel terme désigne « "+d+" » ?","Retrouve la notion décrite ici : « "+d+" »","Comment appelle-t-on ce qui est défini ainsi : « "+d+" » ?")}
    else if(/résume le mieux/i.test(original)){variants.push("Quelle est l’idée essentielle à retenir sur « "+chapter+" » ?","Choisis le résumé le plus juste du thème « "+chapter+" ».")}
    else if(/démarche|méthode/i.test(original)){variants.push("Quelle méthode appliquer pour travailler « "+chapter+" » ?","Pour réussir un exercice sur « "+chapter+" », quelle démarche choisir ?")}
    else if(/exemple/i.test(original)){variants.push("Quel exemple concret permet d’illustrer « "+chapter+" » ?","Quelle situation correspond à l’exemple étudié dans « "+chapter+" » ?")}
    if(!variants.length)variants.push("Dans le thème « "+chapter+" », "+original.charAt(0).toLocaleLowerCase('fr')+original.slice(1),"À propos de « "+chapter+" » : "+original);
    variants.forEach((q,i)=>out.push({...item,q,variantIndex:i}));
  }
  return out.length?out:base;
}
function makeFreshBank(id,chapter,evaluation,difficulty){
  let pool=chapter?questionsForChapter(id,chapter):questionsForSubject(id);
  const oldAttempt=data.scores.filter(x=>x.subject===id&&(!chapter||x.chapter===chapter)).slice(-1)[0];
  if(oldAttempt?.answers?.length){const old=new Set(oldAttempt.answers.map(a=>a.q));pool.sort((a,b)=>Number(old.has(a.q))-Number(old.has(b.q)))}
  pool.sort(()=>Math.random()-.5);
  const bank=pool.slice(0,Math.min(questionCount(difficulty),pool.length));
  if(!bank.length)return[];
  const written=bank.findIndex(q=>q.a&&String(q.a).length<240);
  if(written>=0){const q=bank[written];bank[written]={...q,choices:null,shortAnswer:true,q:"Réponds en une phrase : "+q.q}}
  const knowledge=18/Math.max(1,bank.length);
  return bank.map(q=>({...q,points:Math.round(knowledge*100)/100}));
}
function scoreWriting(answer){
  const text=String(answer||'').trim();
  if(!text)return{spelling:0,presentation:0,total:0,notes:['Aucune réponse rédigée : 0/2 en expression écrite.']};
  let spelling=1,presentation=1;const notes=[];
  if(/\b(\p{L}{2,})\s+\1\b/iu.test(text)||/\s{2,}/.test(text)){spelling-=.35;notes.push('mot répété ou espaces en trop')}
  if(/\b(sa va|comme meme|j'ai était|ils était|ces pour|a la place de)\b/i.test(text)){spelling-=.5;notes.push('une faute fréquente repérée')}
  if(!/^[A-ZÀÂÄÇÉÈÊËÎÏÔÖÙÛÜŸÆŒ]/u.test(text)){presentation-=.4;notes.push('commence ta phrase par une majuscule')}
  if(!/[.!?…]$/.test(text)){presentation-=.4;notes.push('termine ta phrase par une ponctuation')}
  if(text.length<18){presentation-=.2;notes.push('développe un peu ta réponse')}
  spelling=Math.max(0,Math.round(spelling*100)/100);presentation=Math.max(0,Math.round(presentation*100)/100);
  return{spelling,presentation,total:spelling+presentation,notes};
}
function beginQuiz(id,chapter,evaluation,difficulty,bank=null){
  const questions=bank||makeFreshBank(id,chapter,evaluation,difficulty);
  if(!questions.length){alert('Aucune question disponible pour ce thème.');return}
  currentQuiz={id,chapter,bank:questions,i:0,correct:0,answers:[],evaluation,difficulty,selected:null};showQuestion();
}
function startPersonalQuiz(id,chapter){beginQuiz(id,chapter,false,data.prefs?.difficulty||'Intermédiaire')}
function checkAnswer(){
  const q=currentQuiz.bank[currentQuiz.i],typed=$('#answerInput')?.value||'',user=currentQuiz.selected||typed.trim();
  const norm=x=>String(x??'').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!?;:]/g,'').replace(/\s+/g,' ').trim();
  const expected=norm(q.a),given=norm(user),correct=q.shortAnswer?(given===expected||given.includes(expected)):given===expected;
  if(correct)currentQuiz.correct++;
  currentQuiz.answers.push({q:q.q,user,correct,expected:q.a,explanation:q.ex||'',shortAnswer:!!q.shortAnswer});
  const prefs=data.prefs||{};
  if(prefs.immediate||currentQuiz.i===currentQuiz.bank.length-1){
    $('#feedback').innerHTML='<div class="feedback '+(correct?'ok':'no')+'"><strong>'+(correct?'Bonne réponse !':'Ta réponse est à corriger.')+'</strong>'+(!correct?'<br>Réponse attendue : <b>'+esc(q.a)+'</b>':'')+(prefs.explain?'<br>'+esc(q.ex||'Relis la notion correspondante dans la fiche.'):'')+'</div>';
    if(currentQuiz.i<currentQuiz.bank.length-1){const b=document.querySelector('.quiz .primary');b.textContent='Question suivante';b.onclick=nextQuestion;return}
  }
  nextQuestion();
}
function finishQuiz(){
  const written=currentQuiz.answers.find(a=>a.shortAnswer),writing=scoreWriting(written?.user||'');
  const knowledgePoints=currentQuiz.answers.reduce((n,a)=>n+(a.correct?(currentQuiz.bank.find(q=>q.q===a.q)?.points||0):0),0);
  const grade20=Math.round(Math.min(20,knowledgePoints+writing.total)*100)/100,score=Math.round(grade20*5);
  const record={id:Date.now(),subject:currentQuiz.id,chapter:currentQuiz.chapter||null,score,grade20,date:new Date().toISOString(),evaluation:currentQuiz.evaluation,difficulty:currentQuiz.difficulty,answers:currentQuiz.answers,errors:currentQuiz.answers.filter(a=>!a.correct),questions:currentQuiz.bank,maxPoints:20,knowledgePoints,writing};
  data.scores.push(record);save();
  const again=currentQuiz.chapter?"startPersonalQuiz('"+currentQuiz.id+"','"+esc(currentQuiz.chapter)+"')":"startSubjectQuiz('"+currentQuiz.id+"',"+currentQuiz.evaluation+")";
  let html='<section class="quiz"><span class="eyebrow">'+(currentQuiz.evaluation?'ÉVALUATION TERMINÉE':'QUESTIONNAIRE TERMINÉ')+'</span><h2>'+grade20+'/20</h2><p>Connaissances : '+Math.round(knowledgePoints*100)/100+'/18 · Orthographe : '+writing.spelling+'/1 · Présentation : '+writing.presentation+'/1.</p><p class="muted">L’évaluation de l’orthographe est indicative et automatique ; relis aussi les mots soulignés par le correcteur de ton appareil.</p>';
  if(writing.notes.length)html+='<p class="notice">'+writing.notes.map(esc).join(' · ')+'</p>';
  html+=currentQuiz.answers.map(a=>{const q=currentQuiz.bank.find(x=>x.q===a.q);return '<div class="feedback '+(a.correct?'ok':'no')+'"><strong>'+(a.correct?'✓':'×')+' '+esc(a.q)+'</strong><br>Ta réponse : '+esc(a.user||'aucune réponse')+'<br>'+(!a.correct?'Réponse attendue : <b>'+esc(a.expected||q?.a||'')+'</b><br>':'')+esc(a.explanation||q?.ex||'Revois la notion dans le cours.')+'</div>'}).join('');
  html+='<div class="actions"><button class="primary" onclick="'+again+'">Nouvelles questions</button><button class="secondary" onclick="saveFinishedQuiz()">Enregistrer cette série</button><button class="secondary" onclick="renderSubject(\''+currentQuiz.id+'\')">Retour à la matière</button></div></section>';
  ($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=html;
}
function saveChapterQuiz(id,chapter){
  const difficulty=data.prefs?.difficulty||'Intermédiaire',bank=makeFreshBank(id,chapter,false,difficulty);
  if(!bank.length){alert('Aucune question n’est disponible pour ce thème pour le moment.');return}
  saveQuizBank(id,chapter,false,difficulty,bank,subj(id).name+' · '+chapter);
  alert('Questionnaire de « '+chapter+' » enregistré. Tu peux aussi le démarrer directement.');
  renderLesson(subj(id),chapter);
}
const topicQuizObserver=new MutationObserver(()=>{
  const header=$('#app .pagehead'),id=location.hash.match(/^#subject\/([^/?]+)/)?.[1],chapter=location.hash.match(/^#subject\/[^/]+\/(.+)$/)?.[1];
  if(!header||!id||!chapter||$('#topicQuestionnaires'))return;
  let title;try{title=decodeURIComponent(chapter)}catch{title=chapter}
  const saved=(data.savedQuizzes||[]).filter(q=>q.subject===id&&q.chapter===title);
  const panel=document.createElement('section');panel.id='topicQuestionnaires';panel.className='evalcard';panel.style.margin='0 0 14px';
  panel.innerHTML='<h2>Questionnaires · '+esc(title)+'</h2><p class="muted">Questions variées sur ce thème. La note est sur 20 : 18 points pour les connaissances et 2 pour l’expression écrite.</p><div class="actions"><button class="primary" onclick="startPersonalQuiz(\''+id+'\',\''+esc(title)+'\')">Commencer le questionnaire</button><button class="secondary" onclick="saveChapterQuiz(\''+id+'\',\''+esc(title)+'\')">Enregistrer une série</button></div>'+saved.map(q=>'<div class="reminderrow"><span>'+esc(q.title)+' · '+new Date(q.date).toLocaleDateString('fr-FR')+'</span><button class="secondary" onclick="startSavedQuiz('+q.id+')">Refaire</button></div>').join('');
  header.after(panel);
});
topicQuizObserver.observe($('#app'),{childList:true,subtree:true});


/* Séries réellement diversifiées et exercices calculés à données variables. */
function qrand(min,max){return Math.floor(Math.random()*(max-min+1))+min}
function polyText(a,b,c){
  const part=(n,v)=>{if(!n)return'';const sign=n<0?' − ':' + ',abs=Math.abs(n),value=v?(abs===1?'':String(abs))+v:String(abs);return sign+value};
  let out=(a===1?'':a===-1?'−':String(a))+'x²';
  out+=part(b,'x');out+=part(c,'');return out;
}
function questionsForChapterPriorV2(id,chapter){
  let base=questionsForChapterPrior(id,chapter)||[];
  const more=[];
  if(id==='maths'&&/second degré|polynôme/i.test(chapter)){
    const r1=qrand(-5,4),r2=qrand(r1+1,7),a=qrand(1,3),b=-a*(r1+r2),c=a*r1*r2;
    const eq=polyText(a,b,c);
    const calcDelta=b*b-4*a*c;
    more.push({q:'Calcule le discriminant Δ de '+eq+' = 0. Réponds par un nombre.',a:String(calcDelta),accepted:['Δ='+calcDelta,'Delta='+calcDelta],shortAnswer:true,ex:'Δ=b²−4ac, avec a='+a+', b='+b+' et c='+c+'.',hint:'Identifie a, b et c avant d’appliquer la formule.'});
    more.push({q:'Résous '+eq+' = 0. Écris les deux racines séparées par « et ».',a:r1+' et '+r2,accepted:[r1+'; '+r2,r1+', '+r2,'x='+r1+' et x='+r2],shortAnswer:true,ex:'Le trinôme se factorise en '+a+'(x−('+r1+'))(x−('+r2+')).',hint:'Cherche les deux racines ou calcule Δ.'});
    const h=qrand(-4,5),k=qrand(-6,6),aa=qrand(1,3);
    more.push({q:'La fonction est écrite sous forme canonique f(x)='+aa+'(x−('+h+'))²+('+k+'). Donne les coordonnées du sommet sous la forme « (x ; y) ».',a:'('+h+' ; '+k+')',accepted:[h+'; '+k,'('+h+','+k+')',h+' ; '+k],shortAnswer:true,ex:'Dans a(x−h)²+k, le sommet est S(h ; k).',hint:'Lis directement h et k dans la forme canonique.'});
    const t=qrand(-3,6),val=a*(t-r1)*(t-r2);
    more.push({q:'On considère f(x)='+a+'(x−('+r1+'))(x−('+r2+')). Calcule f('+t+'). Réponds par un nombre.',a:String(val),accepted:['f('+t+')='+val],shortAnswer:true,ex:'Remplace x par '+t+' : '+a+'×('+t+'−('+r1+'))×('+t+'−('+r2+'))='+val+'.',hint:'Remplace x par '+t+' dans chaque facteur.'});
    more.push({q:'Un ballon suit approximativement la hauteur h(t)=−5(t−2)²+20. Quelle est sa hauteur maximale ?',a:'20',accepted:['20 m','20 mètres'],shortAnswer:true,ex:'La forme canonique montre un sommet de hauteur 20.',hint:'La parabole est tournée vers le bas : sa hauteur maximale est l’ordonnée du sommet.'});
    const r3=qrand(1,6),r4=r3+qrand(1,5),aa2=qrand(1,3);
    more.push({q:'Factorise '+aa2+'x²−'+aa2*(r3+r4)+'x+'+aa2*r3*r4+'. Écris le produit de deux facteurs du premier degré.',a:aa2+'(x−'+r3+')(x−'+r4+')',accepted:[aa2+'(x - '+r3+')(x - '+r4+')'],shortAnswer:true,ex:'Les racines sont '+r3+' et '+r4+'.',hint:'Les deux facteurs s’annulent aux racines.'});
    base=base.concat(more);
  }
  const expanded=[];
  for(const item of base){
    expanded.push({...item});
    const def=String(item.ex||'').match(/(?:Dans la fiche\s*:\s*|D’après ton cours\s*:\s*)([^:]{2,70})\s*:\s*(.+)$/i);
    if(def)expanded.push({...item,q:'Explique avec tes mots ce que signifie « '+def[1].trim()+' ».',a:def[2].trim(),choices:null,shortAnswer:true,accepted:[def[2].trim()]});
    if(item.choices&&item.a)expanded.push({...item,q:'Réponds sans propositions : '+item.q,choices:null,shortAnswer:true});
    const l=lessons[id]?.[chapter];
    if(l?.summary&&expanded.filter(x=>x.type==='summary-recall').length===0){
      expanded.push({q:'En une phrase, résume l’idée centrale de « '+chapter+' ».',a:l.summary,shortAnswer:true,type:'summary-recall',accepted:[l.summary],ex:'Idée essentielle : '+l.summary,hint:'Reprends la notion principale et son rôle.'});
    }
  }
  return expanded;
}
function makeFreshBankPriorV2(id,chapter,evaluation,difficulty){
  let pool=chapter?questionsForChapter(id,chapter):questionsForSubject(id);
  if(!chapter&&(qbank[id]||[]).length)pool=pool.concat(qbank[id]);
  const prior=data.scores.filter(x=>x.subject===id&&(!chapter||x.chapter===chapter)).slice(-1)[0];
  if(prior?.answers?.length){const asked=new Set(prior.answers.map(a=>a.q));pool.sort((a,b)=>Number(asked.has(a.q))-Number(asked.has(b.q)))}
  pool.sort(()=>Math.random()-.5);
  const bank=pool.slice(0,Math.min(questionCount(difficulty),pool.length));
  if(!bank.length)return[];
  /* La majorité des exercices demandent une réponse rédigée ou un calcul saisi. */
  const target=Math.max(1,Math.ceil(bank.length*.75));
  let typed=bank.filter(q=>q.shortAnswer||!q.choices).length;
  for(let i=0;i<bank.length&&typed<target;i++){
    const q=bank[i];
    if(q.choices&&q.a){bank[i]={...q,choices:null,shortAnswer:true,q:q.q+' Écris ta réponse.'};typed++}
  }
  const unit=Math.round((18/bank.length)*100)/100;
  return bank.map((q,i)=>({...q,points:i===bank.length-1?Math.round((18-unit*(bank.length-1))*100)/100:unit}));
}
function checkAnswer(){
  const q=currentQuiz.bank[currentQuiz.i],typed=$('#answerInput')?.value||'',user=currentQuiz.selected||typed.trim();
  const norm=x=>String(x??'').toLocaleLowerCase('fr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[.,!?;:()]/g,'').replace(/\s+/g,' ').trim();
  const accepted=[q.a,...(q.accepted||[])].map(norm),given=norm(user),correct=accepted.includes(given)||(q.numericAnswer!==undefined&&Number(given.replace(',','.'))===Number(q.numericAnswer));
  if(correct)currentQuiz.correct++;
  currentQuiz.answers.push({q:q.q,user,correct,expected:q.a,explanation:q.ex||'',shortAnswer:!!q.shortAnswer});
  const prefs=data.prefs||{};
  if(prefs.immediate||currentQuiz.i===currentQuiz.bank.length-1){
    $('#feedback').innerHTML='<div class="feedback '+(correct?'ok':'no')+'"><strong>'+(correct?'Bonne réponse !':'Ta réponse est à corriger.')+'</strong>'+(!correct?'<br>Réponse attendue : <b>'+esc(q.a)+'</b>':'')+(prefs.explain?'<br>'+esc(q.ex||'Relis la notion correspondante dans la fiche.'):'')+'</div>';
    if(currentQuiz.i<currentQuiz.bank.length-1){const b=document.querySelector('.quiz .primary');b.textContent='Question suivante';b.onclick=nextQuestion;return}
  }
  nextQuestion();
}
function finishQuiz(){
  const written=currentQuiz.answers.filter(a=>a.shortAnswer);
  const writingRows=written.map(a=>scoreWriting(a.user)),avgKey=k=>writingRows.length?writingRows.reduce((n,x)=>n+x[k],0)/writingRows.length:0;
  const spelling=Math.round(avgKey('spelling')*100)/100,presentation=Math.round(avgKey('presentation')*100)/100,expression=spelling+presentation;
  const knowledge=currentQuiz.answers.reduce((n,a)=>n+(a.correct?(currentQuiz.bank.find(q=>q.q===a.q)?.points||0):0),0);
  const grade=Math.round(Math.min(20,knowledge+expression)*100)/100;
  const notes=[...new Set(writingRows.flatMap(x=>x.notes))];
  const record={id:Date.now(),subject:currentQuiz.id,chapter:currentQuiz.chapter||null,score:Math.round(grade*5),grade20:grade,date:new Date().toISOString(),evaluation:currentQuiz.evaluation,difficulty:currentQuiz.difficulty,answers:currentQuiz.answers,errors:currentQuiz.answers.filter(a=>!a.correct),questions:currentQuiz.bank,maxPoints:20,knowledgePoints:knowledge,writing:{spelling,presentation,total:expression,notes}};
  data.scores.push(record);save();
  const again=currentQuiz.chapter?'startPersonalQuiz("'+currentQuiz.id+'","'+esc(currentQuiz.chapter)+'")':'startSubjectQuiz("'+currentQuiz.id+'",'+currentQuiz.evaluation+')';
  let html='<section class="quiz"><span class="eyebrow">'+(currentQuiz.evaluation?'ÉVALUATION TERMINÉE':'QUESTIONNAIRE TERMINÉ')+'</span><h2>'+grade+'/20</h2><p>Connaissances : '+Math.round(knowledge*100)/100+'/18 · Orthographe : '+spelling+'/1 · Présentation : '+presentation+'/1.</p><p class="muted">L’orthographe automatique est indicative. Le correcteur français de ton appareil peut aussi signaler des erreurs.</p>';
  if(notes.length)html+='<p class="notice">'+notes.map(esc).join(' · ')+'</p>';
  html+=currentQuiz.answers.map(a=>{const q=currentQuiz.bank.find(x=>x.q===a.q);return '<div class="feedback '+(a.correct?'ok':'no')+'"><strong>'+(a.correct?'✓':'×')+' '+esc(a.q)+'</strong><br>Ta réponse : '+esc(a.user||'aucune réponse')+'<br>'+(!a.correct?'Réponse attendue : <b>'+esc(a.expected||q?.a||'')+'</b><br>':'')+esc(a.explanation||q?.ex||'Revois la notion dans le cours.')+'</div>'}).join('');
  html+='<div class="actions"><button class="primary" onclick="'+again+'">Nouvelles questions</button><button class="secondary" onclick="saveFinishedQuiz()">Enregistrer cette série</button><button class="secondary" onclick="renderSubject(\''+currentQuiz.id+'\')">Retour à la matière</button></div></section>';
  ($('#tabcontent')||$('#topicQuestionnaires')||$('#app')).innerHTML=html;
}
/* Profil local : le site adapte les mises en situation aux activités choisies. */
const favoriteActivities=['Sport','Musique','Lecture','Jeux vidéo','Dessin / arts','Cuisine','Danse','Nature / jardinage','Voyages','Animaux','Cinéma / séries','Bricolage','Photographie'];
window.profileEditing=window.profileEditing??true;
function renderProfilePanel(){
  const anchor=$('#subjects');if(!anchor)return;
  let panel=$('#profilePanel');const p=data.profile||{nickname:'',activities:[]},editing=window.profileEditing||!p.nickname;
  const opts=favoriteActivities.map(a=>'<label class="toggle"><input class="favoriteActivity" type="checkbox" value="'+esc(a)+'" '+(p.activities.includes(a)?'checked':'')+'> '+esc(a)+'</label>').join('');
  const extras=p.activities.filter(a=>!favoriteActivities.includes(a)).join(', ');
  const content=editing
    ?'<form onsubmit="saveProfile(event)"><label class="field">Ton surnom<input id="profileNickname" class="answer" maxlength="30" required value="'+esc(p.nickname)+'" placeholder="Comment le site t’appelle ?"></label><p class="muted">Quelles activités aimes-tu ? Coche autant de propositions que tu veux, puis ajoute les tiennes.</p><div class="grid">'+opts+'</div><label class="field">Mes autres activités<textarea id="profileOther" class="answer" rows="3" placeholder="Tu peux en écrire autant que tu veux, séparées par des virgules ou des retours à la ligne.">'+esc(extras)+'</textarea></label><button class="primary">Enregistrer mon profil</button></form>'
    :'<p>Salut <strong>'+esc(p.nickname)+'</strong> ! Les exemples des cours pourront s’inspirer de : '+esc(p.activities.join(', ')||'tes activités')+'.</p><button class="secondary" onclick="window.profileEditing=true;renderProfilePanel()">Modifier mon profil</button>';
  if(!panel){panel=document.createElement('section');panel.id='profilePanel';panel.className='evalcard';anchor.before(panel)}
  panel.innerHTML='<span class="eyebrow">TON PROFIL</span><h2>'+(editing?'Faisons connaissance':'Bonjour, '+esc(p.nickname))+'</h2>'+content;
}
function saveProfile(event){
  event.preventDefault();
  const nickname=$('#profileNickname')?.value.trim();if(!nickname)return;
  const selected=[...document.querySelectorAll('.favoriteActivity:checked')].map(e=>e.value);
  const extra=($('#profileOther')?.value||'').split(/[,\n;]+/).map(x=>x.trim()).filter(Boolean);
  data.profile={nickname,activities:[...new Set([...selected,...extra])]};
  save();window.profileEditing=false;renderProfilePanel();
}
function personalExample(subjectId,chapter){
  const p=data.profile;if(!p?.nickname||!p.activities?.length)return'';
  const activity=p.activities[Math.floor(Math.random()*p.activities.length)],n=p.nickname;
  let line;
  if(subjectId==='maths')line='Pendant '+activity+', imagine mesurer un score, une durée, une distance ou une trajectoire : les outils du thème « '+chapter+' » aident à mettre cette situation en nombres et à la raisonner.';
  else if(['anglais','espagnol','llcer'].includes(subjectId))line='Pendant '+activity+', repère une consigne, une expression ou une référence culturelle dans une autre langue. Relie-la au vocabulaire et aux idées du thème « '+chapter+' ».';
  else if(['physique','svt','enseignement-scientifique'].includes(subjectId))line='Pendant '+activity+', observe un phénomène, un mouvement, un son, un organisme ou une mesure. Demande-toi comment les notions de « '+chapter+' » permettent de l’expliquer.';
  else if(['ses','hggsp','histoire','geographie'].includes(subjectId))line='Pendant '+activity+', repère un choix, une règle, une dépense, un lieu ou une information. Analyse cette situation avec les notions de « '+chapter+' ».';
  else if(subjectId==='francais')line='Pendant '+activity+', observe une histoire, un texte, une chanson ou un dialogue. Cherche comment les procédés du thème « '+chapter+' » changent le sens ou l’effet produit.';
  else line='Pendant '+activity+', trouve une situation concrète qui pourrait illustrer « '+chapter+' », puis explique ce que le cours t’aide à comprendre.';
  return'<article id="personalExample" class="lesson" style="margin-top:14px"><h2>Un exemple lié à tes goûts</h2><p><strong>'+esc(n)+' · '+esc(activity)+'</strong></p><p>'+esc(line)+'</p><p class="muted">Essaie de nommer la notion précise du cours qui permet de faire le lien.</p></article>';
}
const profileObserver=new MutationObserver(()=>{
  if($('#subjects')&&!$('#profilePanel')){window.profileEditing=!(data.profile?.nickname);renderProfilePanel()}if($('#subjects')&&!$('#accountPanel'))renderAccountPanel()
  const first=$('#app .pagehead~.lesson'),mind=$('#mindmapPanel'),id=location.hash.match(/^#subject\/([^/?]+)/)?.[1],raw=location.hash.match(/^#subject\/[^/]+\/(.+)$/)?.[1];
  if(first&&mind&&!$('#personalExample')&&id&&raw){let chapter;try{chapter=decodeURIComponent(raw)}catch{chapter=raw}const html=personalExample(id,chapter);if(html)first.after(document.createRange().createContextualFragment(html))}
});
profileObserver.observe($('#app'),{childList:true,subtree:true});


/* Connexion Google via Appwrite : la configuration publique du projet est ajoutée séparément. */
let googleAccount=null,googleClient=null,googleUser=null;
function googleConfig(){return window.CAP_APPWRITE_CONFIG||{}}
function renderAccountPanel(){
  const anchor=$('#profilePanel')||$('#subjects');if(!anchor)return;
  let panel=$('#accountPanel');if(!panel){panel=document.createElement('section');panel.id='accountPanel';panel.className='evalcard';anchor.before(panel)}
  if(googleUser){
    panel.innerHTML='<span class="eyebrow">COMPTE GOOGLE</span><h2>Connecté</h2><p>'+esc(googleUser.email||googleUser.name||'Compte Google')+'</p><p class="muted">Ton surnom et tes préférences de révision sont associés à ce compte sur cet appareil.</p><button class="secondary" onclick="signOutGoogle()">Se déconnecter</button>';
  }else if(!googleConfig().projectId){
    panel.innerHTML='<span class="eyebrow">COMPTE GOOGLE</span><h2>Connexion avec Google</h2><p>Le bouton est prêt. Il reste à relier le site à un projet Appwrite et à activer Google dans ses réglages.</p><button class="primary" disabled>Continuer avec Google</button><p class="muted">Aucun mot de passe Google n’est demandé au site.</p>';
  }else{
    panel.innerHTML='<span class="eyebrow">COMPTE GOOGLE</span><h2>Enregistrer ton espace</h2><p>Connecte-toi avec ton compte Google pour retrouver ton profil sur cet appareil.</p><button class="primary" onclick="signInGoogle()">Continuer avec Google</button>';
  }
}
function signInGoogle(){
  if(!googleAccount){alert('La connexion Google n’est pas encore configurée.');return}
  const home=location.origin+location.pathname;
  googleAccount.createOAuth2Session({provider:Appwrite.OAuthProvider.Google,success:home+'#home',failure:home+'#home'});
}
async function initializeGoogleAccount(){
  const cfg=googleConfig();
  if(!window.Appwrite||!cfg.endpoint||!cfg.projectId){renderAccountPanel();return}
  try{
    googleClient=new Appwrite.Client().setEndpoint(cfg.endpoint).setProject(cfg.projectId);
    googleAccount=new Appwrite.Account(googleClient);
    googleUser=await googleAccount.get();
    storeKey='capPremiereData:'+googleUser.$id;data=load();
    const prefs=await googleAccount.getPrefs().catch(()=>({}));
    if(prefs.capPremiereProfile)data.profile=prefs.capPremiereProfile;
    else if(data.profile?.nickname)await googleAccount.updatePrefs({capPremiereProfile:data.profile}).catch(()=>{});
    save();route();
  }catch{
    googleUser=null;storeKey='capPremiereData';data=load();
  }
  renderAccountPanel();
  if($('#subjects')&&!$('#profilePanel')){window.profileEditing=!(data.profile?.nickname);renderProfilePanel()}
}
async function signOutGoogle(){
  try{if(googleAccount)await googleAccount.deleteSession({sessionId:'current'})}catch{}
  googleUser=null;storeKey='capPremiereData';data=load();route();renderAccountPanel();
  if($('#subjects')&&!$('#profilePanel')){window.profileEditing=!(data.profile?.nickname);renderProfilePanel()}
}
function saveProfile(event){
  event.preventDefault();
  const nickname=$('#profileNickname')?.value.trim();if(!nickname)return;
  const selected=[...document.querySelectorAll('.favoriteActivity:checked')].map(e=>e.value);
  const extra=($('#profileOther')?.value||'').split(/[,\n;]+/).map(x=>x.trim()).filter(Boolean);
  data.profile={nickname,activities:[...new Set([...selected,...extra])]};
  save();
  if(googleUser&&googleAccount)googleAccount.updatePrefs({capPremiereProfile:data.profile}).catch(()=>{});
  window.profileEditing=false;renderProfilePanel();renderAccountPanel();
}
renderProfilePanel();
renderAccountPanel();
initializeGoogleAccount();


/* Calculs et problèmes concrets renouvelés pour chaque thème de mathématiques. */
function mathExercise(prompt,answer,accepted,explanation,hint){
  return{q:prompt,a:String(answer),accepted:(accepted||[]).map(String),ex:explanation,hint,shortAnswer:true,isCalculation:true};
}
function questionsForChapterMathV3(id,chapter){
  const base=questionsForChapterPriorV2(id,chapter)||[];
  if(id!=='maths')return base;
  let more=[];
  if(/suite/i.test(chapter)){
    const first=qrand(5,18),step=qrand(2,7),n=qrand(6,12),term=first+(n-1)*step;
    more.push(mathExercise('Tu verses '+first+' € dans une cagnotte la première semaine, puis '+step+' € de plus chaque semaine. Combien verses-tu la semaine '+n+' ?',term,[term+' €'], 'La somme versée chaque semaine forme une suite arithmétique.','Utilise uₙ=u₁+(n−1)r.'));
    const total=n*(2*first+(n-1)*step)/2;
    more.push(mathExercise('Pour ce même défi d’épargne, combien as-tu versé au total après '+n+' semaines ?',total,[total+' €'],'La somme des n premiers termes vaut n(u₁+uₙ)/2.','Calcule d’abord uₙ, puis la somme de la suite arithmétique.'));
    const start=qrand(2,8),ratio=qrand(2,3),period=qrand(3,5),growth=start*Math.pow(ratio,period);
    more.push(mathExercise('Une vidéo reçoit '+start+' vues le premier jour et le nombre de vues est multiplié par '+ratio+' chaque jour. Selon ce modèle, combien en reçoit-elle le jour '+(period+1)+' ?',growth,[growth+' vues'],'C’est une suite géométrique : uₙ=u₁×qⁿ⁻¹.','Multiplie la valeur initiale par le facteur '+ratio+' autant de fois que nécessaire.'));
    more.push(mathExercise('Une plante mesure '+first+' cm et grandit de '+step+' cm par semaine. Quelle taille atteint-elle après '+(n-1)+' semaines ?',first+step*(n-1),[(first+step*(n-1))+' cm'],'La taille augmente de la même quantité chaque semaine.','C’est une évolution arithmétique.'));
  }else if(/vocabulaire|logique|algorithmique/i.test(chapter)){
    const price=qrand(3,9),qty=qrand(4,12),discount=qrand(2,5),total=price*qty-discount;
    more.push(mathExercise('Un club achète '+qty+' entrées à '+price+' € chacune et reçoit une réduction de '+discount+' €. Quel est le montant payé ?',total,[total+' €'],'Multiplie le prix unitaire par la quantité, puis retire la réduction.','Traduis la situation par '+qty+'×'+price+'−'+discount+'.'));
    const n=qrand(4,9),sum=n*(n+1)/2;
    more.push(mathExercise('Un algorithme met total à 0, puis ajoute successivement 1, 2, …, '+n+'. Quelle valeur affiche-t-il à la fin ?',sum,['total = '+sum],'Il additionne les entiers de 1 à '+n+'.','Additionne les nombres de 1 à '+n+' ou utilise n(n+1)/2.'));
    const a=qrand(2,8),b=qrand(2,8),c=qrand(1,8),result=a*b+c;
    more.push(mathExercise('Un programme calcule d’abord '+a+'×'+b+', puis ajoute '+c+'. Quelle valeur obtient-on ?',result,[String(a*b)+'+'+c],'On respecte l’ordre des opérations : multiplication avant addition.','Commence par le produit.'));
    const first=qrand(10,30),difference=qrand(3,12);
    more.push(mathExercise('Un budget est de '+first+' €. Le programme retire '+difference+' € trois fois. Quel solde reste-t-il ?',first-3*difference,[(first-3*difference)+' €'],'La boucle effectue trois soustractions de '+difference+'.','Calcule '+first+'−3×'+difference+'.'));
  }else if(/polynôme|second degré/i.test(chapter)){
    const roots=[[1,4],[2,5],[-2,3],[-3,1],[0,4]][qrand(0,4)],r1=roots[0],r2=roots[1],a=qrand(1,3),b=-a*(r1+r2),c=a*r1*r2;
    const eq=polyText(a,b,c),delta=b*b-4*a*c;
    more.push(mathExercise('Calcule Δ pour l’équation '+eq+' = 0.',delta,['Δ='+delta,'Delta='+delta],'Δ=b²−4ac='+b+'²−4×'+a+'×'+c+'='+delta+'.','Repère a, b et c en faisant attention aux signes.'));
    more.push(mathExercise('Résous '+eq+' = 0. Donne les racines séparées par « et ».',r1+' et '+r2,[r1+'; '+r2,r1+', '+r2,'x='+r1+' et x='+r2],'Le trinôme se factorise à partir de ses racines '+r1+' et '+r2+'.','Tu peux chercher deux nombres dont le produit et la somme conviennent.'));
    const h=qrand(-4,5),k=qrand(-6,6),aa=qrand(1,3),t=qrand(-3,6),val=aa*(t-h)*(t-h)+k;
    more.push(mathExercise('Une rampe a une hauteur modélisée par h(t)='+aa+'(t−('+h+'))²+('+k+'). Quelle hauteur donne le modèle pour t='+t+' ?',val,[val+' m'],'Remplace t par '+t+' dans l’expression.','Calcule d’abord '+t+'−('+h+'), puis élève au carré.'));
    more.push(mathExercise('Un ballon suit h(t)=−5(t−2)²+20. Quelle hauteur maximale prédit le modèle ?',20,['20 m','20 mètres'],'La forme canonique indique le sommet de la parabole, de hauteur 20.','Le coefficient devant le carré est négatif : le sommet est un maximum.'));
  }else if(/dérivation|variations/i.test(chapter)){
    const a=qrand(1,4),b=qrand(-8,8),c=qrand(-6,9),x=qrand(-3,5),derivative=2*a*x+b;
    more.push(mathExercise('Pour f(x)='+polyText(a,b,c)+', calcule f′('+x+').',derivative,['f\\u2032('+x+')='+derivative],'f′(x)='+2*a+'x'+(b<0?'−'+Math.abs(b):'+'+b)+', donc f′('+x+')='+derivative+'.','Dérive ax²+bx+c : f′(x)=2ax+b.'));
    const perimeter=qrand(4,9)*4,half=perimeter/4,area=half*half;
    more.push(mathExercise('Tu as '+perimeter+' m de bordure pour entourer un carré de jardin. Quelle est son aire maximale ?',area,[area+' m²'],'Un carré maximise l’aire parmi les rectangles de même périmètre : côté '+half+' m.','Calcule le côté : périmètre ÷ 4, puis élève-le au carré.'));
    const aa=qrand(1,3),bb=qrand(-4,4),xx=qrand(-2,4),fx=aa*xx*xx+bb*xx;
    more.push(mathExercise('La position d’un objet est modélisée par f(t)='+aa+'t²'+(bb<0?'−'+Math.abs(bb):'+'+bb+'t')+'. Quelle vitesse instantanée donne f′('+xx+') ?',2*aa*xx+bb,['v='+ (2*aa*xx+bb)],'La vitesse instantanée est donnée par la dérivée évaluée en t='+xx+'.','Dérive d’abord la fonction, puis remplace t par '+xx+'.'));
  }else if(/exponentielle/i.test(chapter)){
    const start=qrand(2,9)*100,period=qrand(3,6),value=start*Math.pow(2,period);
    more.push(mathExercise('Une vidéo passe de '+start+' vues à un nombre qui double chaque jour. Selon ce modèle, combien de vues aura-t-elle après '+period+' jours ?',value,[value+' vues'],'Après n doublements, le nombre est multiplié par 2ⁿ.','Calcule '+start+'×2^'+period+'.'));
    const n=qrand(2,6),pct=10,initial=qrand(2,8)*100,power=initial*Math.pow(1.1,n);
    const rounded=Math.round(power*100)/100;
    more.push(mathExercise('Le prix d’un abonnement de '+initial+' € augmente de 10 % par an. Quel prix obtient-on après '+n+' ans, arrondi au centime ?',rounded,[rounded.toFixed(2)+' €',String(rounded).replace('.',',')+' €'],'Une hausse de 10 % multiplie le prix par 1,1 chaque année.','Calcule '+initial+'×1,1^'+n+'.'));
    const m=qrand(2,8),exp=qrand(2,5),res=m*Math.pow(2,exp);
    more.push(mathExercise('Calcule f('+exp+') si f(x)='+m+'×2ˣ.',res,['f('+exp+')='+res],'Remplace x par '+exp+' : '+m+'×2^'+exp+'='+res+'.','Commence par calculer 2^'+exp+'.'));
  }else if(/trigonom/i.test(chapter)){
    const hyp=[8,10,12,14,16,20][qrand(0,5)],height=hyp/2;
    more.push(mathExercise('Une rampe de '+hyp+' m forme un angle de 30° avec le sol. Quelle hauteur verticale atteint-elle ?',height,[height+' m'],'sin(30°)=0,5, donc hauteur=0,5×'+hyp+'.','Dans le triangle rectangle, sin(angle)=hauteur/hypoténuse.'));
    const base=[6,8,10,12,14][qrand(0,4)],diagonal=base*2;
    more.push(mathExercise('Une échelle de '+diagonal+' m fait un angle de 60° avec le sol. À quelle hauteur touche-t-elle le mur ?',Math.round(diagonal*Math.sin(Math.PI/3)*100)/100,[], 'La hauteur vaut la longueur de l’échelle multipliée par sin(60°).','Utilise sin(60°)=√3/2 ; donne une valeur arrondie au centième.'));
    const angle=[30,45,60][qrand(0,2)],sin=angle===30?'0,5':angle===60?'0,866':'0,707';
    more.push({q:'Sur une carte, un chemin mesure 10 m et forme un angle de '+angle+'° avec l’horizontale. Quelle est sa composante verticale, arrondie au centième ?',a:String(Math.round(10*Math.sin(angle*Math.PI/180)*100)/100),accepted:[String(Math.round(10*Math.sin(angle*Math.PI/180)*100)/100).replace('.',',')],ex:'Composante verticale = 10×sin('+angle+'°)≈'+Math.round(10*Math.sin(angle*Math.PI/180)*100)/100+' m.',hint:'La composante verticale est le côté opposé à l’angle.' ,shortAnswer:true,isCalculation:true});
  }else if(/vecteur|produit scalaire/i.test(chapter)){
    const ax=qrand(-5,5),ay=qrand(-5,5),bx=qrand(-5,5),by=qrand(-5,5),dot=ax*bx+ay*by;
    more.push(mathExercise('Calcule le produit scalaire des vecteurs u('+ax+' ; '+ay+') et v('+bx+' ; '+by+').',dot,['u·v='+dot,'u.v='+dot],'u·v='+ax+'×'+bx+'+'+ay+'×'+by+'='+dot+'.','Multiplie les abscisses entre elles et les ordonnées entre elles, puis additionne.'));
    const triples=[[3,4,5],[5,12,13],[8,15,17]][qrand(0,2)],scale=qrand(1,3);
    more.push(mathExercise('Pendant une randonnée, tu avances de '+triples[0]*scale+' km vers l’est puis de '+triples[1]*scale+' km vers le nord. Quelle distance à vol d’oiseau te sépare du départ ?',triples[2]*scale,[triples[2]*scale+' km'],'Le déplacement forme un triangle rectangle : distance=√(x²+y²).','Applique le théorème de Pythagore.'));
    const x=qrand(-4,4),y=qrand(-4,4),xx=qrand(-4,4),yy=qrand(-4,4),norm=(xx-x)*(xx-x)+(yy-y)*(yy-y);
    more.push(mathExercise('Deux positions sur une carte ont pour coordonnées A('+x+' ; '+y+') et B('+xx+' ; '+yy+'). Calcule AB².',norm,['AB²='+norm],'AB²=(xB−xA)²+(yB−yA)²='+norm+'.','Pour AB², additionne les carrés des différences de coordonnées.'));
  }else if(/géométrie repérée|repérée/i.test(chapter)){
    const x=qrand(-6,6),y=qrand(-6,6),xx=qrand(-6,6),yy=qrand(-6,6),mx=(x+xx)/2,my=(y+yy)/2;
    more.push(mathExercise('Sur une carte, le départ est A('+x+' ; '+y+') et l’arrivée B('+xx+' ; '+yy+'). Quelles sont les coordonnées du milieu du trajet ?',mx+' ; '+my,['('+mx+' ; '+my+')',mx+';'+my,'('+mx+','+my+')'],'Le milieu a pour coordonnées ((xA+xB)/2 ; (yA+yB)/2).','Fais la moyenne des abscisses, puis la moyenne des ordonnées.'));
    const triple=[[3,4,5],[5,12,13],[8,15,17]][qrand(0,2)],sc=qrand(1,3);
    more.push(mathExercise('Deux lieux sur un plan sont séparés horizontalement de '+triple[0]*sc+' unités et verticalement de '+triple[1]*sc+'. Quelle est la distance entre eux ?',triple[2]*sc,[triple[2]*sc+' unités'],'La distance vaut √(('+triple[0]*sc+')²+('+triple[1]*sc+')²).','Utilise la formule de distance ou le théorème de Pythagore.'));
    const px=qrand(-5,5),py=qrand(-5,5),qx=px+qrand(2,8),qy=py+qrand(2,8);
    more.push(mathExercise('Sur un repère de parc, A('+px+' ; '+py+') et B('+qx+' ; '+qy+'). Donne l’abscisse du milieu de [AB].',(px+qx)/2,['x='+((px+qx)/2)],'L’abscisse du milieu est la moyenne des abscisses des extrémités.','Calcule ('+px+'+'+qx+')÷2.'));
  }else if(/probabilités conditionnelles|indépendance/i.test(chapter)){
    const total=qrand(40,100),subset=qrand(10,Math.floor(total*.5)),event=qrand(2,subset-1),p=Math.round(100*event/subset),accepted=[String(p)+' %',String(p)+'%'];
    more.push(mathExercise('Dans un groupe de '+total+' élèves, '+subset+' prennent le bus et '+event+' d’entre eux arrivent en retard. Quelle est la probabilité qu’un élève soit en retard sachant qu’il prend le bus ? Donne un pourcentage arrondi à l’unité.',p+'%',accepted,'P(retard|bus)='+event+'/'+subset+'≈'+p+'%.','Dans une probabilité conditionnelle, divise par le nombre de personnes qui prennent le bus.'));
    const pa=[20,25,30,40][qrand(0,3)],pb=[10,20,25,50][qrand(0,3)],joint=pa*pb/100;
    more.push(mathExercise('Deux événements indépendants ont pour probabilités '+pa+' % et '+pb+' %. Quelle est la probabilité qu’ils se produisent tous les deux ?',joint+'%', [joint+' %'], 'Pour des événements indépendants, P(A∩B)=P(A)×P(B).','Multiplie les probabilités en écriture décimale, puis convertis en pourcentage.'));
    const a=qrand(10,30),b=qrand(10,40),both=Math.min(a,b,qrand(2,9)),cond=Math.round(both/a*100);
    more.push(mathExercise('Sur '+(a*10)+' commandes, '+(a*10)+' concernent la livraison rapide et '+(both*10)+' de celles-ci arrivent à l’heure. Quelle part des livraisons rapides arrive à l’heure ?',Math.round(both/a*100)+'%',[Math.round(both/a*100)+' %'],'Part cherchée = commandes rapides arrivées à l’heure ÷ commandes rapides.','Le dénominateur est le nombre de livraisons rapides.'));
  }else if(/variables aléatoires|variable aléatoire/i.test(chapter)){
    const fee=qrand(2,6),prize=fee*qrand(5,12),p=qrand(1,4)*10,ev=prize*p/100;
    more.push(mathExercise('Un jeu coûte '+fee+' €. Il rapporte '+prize+' € avec une probabilité de '+p+' %, sinon 0 €. Quel est le gain moyen avant le prix du jeu ?',ev+' €',[ev+'€'], 'E(X)='+p/100+'×'+prize+'+'+(1-p/100)+'×0='+ev+'.','Multiplie chaque gain par sa probabilité puis additionne.'));
    more.push(mathExercise('Pour ce jeu, combien vaut le gain moyen net après avoir payé '+fee+' € ?', (ev-fee)+' €',[(ev-fee)+'€'], 'Gain moyen net = espérance du gain − coût de la partie.','Soustrais le prix du jeu à l’espérance calculée.'));
    const n=qrand(3,8),cost=qrand(2,5),average=n*(n+1)/2;
    more.push(mathExercise('Tu notes le nombre de messages reçus pendant '+n+' jours : 1, 2, 3, …, '+n+'. Quelle est la moyenne journalière ?',((n+1)/2),[String((n+1)/2)],'La moyenne de 1 à n est (n+1)/2.','Additionne les valeurs puis divise par '+n+'.'));
  }
  const tagged=more.map(q=>({...q,chapter}));
  const calcBase=base.map(q=>({...q,isCalculation:q.isCalculation||/calcule|résous|factorise|détermine|donne les racines|quelle valeur/i.test(q.q||'')}));
  return calcBase.concat(tagged);
}
function makeFreshBank(id,chapter,evaluation,difficulty){
  let pool=chapter?questionsForChapter(id,chapter):questionsForSubject(id);
  if(!chapter&&(qbank[id]||[]).length)pool=pool.concat(qbank[id]);
  const prior=data.scores.filter(x=>x.subject===id&&(!chapter||x.chapter===chapter)).slice(-1)[0];
  if(prior?.answers?.length){const asked=new Set(prior.answers.map(a=>a.q));pool.sort((a,b)=>Number(asked.has(a.q))-Number(asked.has(b.q)))}
  pool.sort(()=>Math.random()-.5);
  const count=Math.min(questionCount(difficulty),pool.length);
  if(!count)return[];
  let bank=[];
  if(id==='maths'){
    const calculations=pool.filter(q=>q.isCalculation),others=pool.filter(q=>!q.isCalculation);
    const target=Math.min(calculations.length,Math.ceil(count*.65));
    bank=calculations.slice(0,target).concat(others.slice(0,count-target));
    if(bank.length<count)bank=bank.concat(calculations.slice(target,target+(count-bank.length)));
    bank.sort(()=>Math.random()-.5);
  }else bank=pool.slice(0,count);
  const textTarget=Math.max(1,Math.ceil(bank.length*.8));
  let typed=bank.filter(q=>q.shortAnswer||!q.choices).length;
  for(let i=0;i<bank.length&&typed<textTarget;i++){const q=bank[i];if(q.choices&&q.a){bank[i]={...q,choices:null,shortAnswer:true,q:q.q+' Écris ta réponse.'};typed++}}
  const unit=Math.round((18/bank.length)*100)/100;
  return bank.map((q,i)=>({...q,points:i===bank.length-1?Math.round((18-unit*(bank.length-1))*100)/100:unit}));
}


/* Présentation des exercices de maths en situations détaillées, plus cours expliqué. */
function mathExercise(prompt,answer,accepted,explanation,hint){
  const startsQuestion=/\b(combien|quelle|quelles|quel|quels|calcule|résous|factorise|détermine|donne|estime|évalue)\b/i;
  const match=startsQuestion.exec(prompt);
  let scenario='',question=prompt;
  if(match&&match.index>0){scenario=prompt.slice(0,match.index).trim().replace(/[,.:\s]+$/,'');question=prompt.slice(match.index).trim()}
  return{q:question,a:String(answer),accepted:(accepted||[]).map(String),ex:explanation,hint,shortAnswer:true,isCalculation:true,scenario:scenario||undefined};
}
function questionsForChapter(id,chapter){
  const base=questionsForChapterMathV3(id,chapter)||[];
  if(id!=='maths'||!/probabilités conditionnelles|indépendance/i.test(chapter))return base;
  const men=qrand(430,570),women=1000-men;
  const menGlasses=qrand(80,Math.min(260,men-40)),womenGlasses=qrand(80,Math.min(260,women-40));
  const glasses=menGlasses+womenGlasses,g=gcdMath(menGlasses,glasses);
  const fraction=(menGlasses/g)+'/'+(glasses/g),percent=Math.round(menGlasses/glasses*10000)/100;
  const scenario='Exercice · Lunettes dans un village\n\nDans un village de 1 000 habitants, on relève le sexe déclaré et le port de lunettes. H désigne « la personne est un homme », F « la personne est une femme » et L « la personne porte des lunettes ».\n\nÉvénement | Porte des lunettes | N’en porte pas | Total\nHommes H | '+menGlasses+' | '+(men-menGlasses)+' | '+men+'\nFemmes F | '+womenGlasses+' | '+(women-womenGlasses)+' | '+women+'\nTotal | '+glasses+' | '+(1000-glasses)+' | 1 000\n\nOn choisit une personne au hasard. La notation P_L(H) signifie : probabilité d’être un homme parmi les personnes qui portent des lunettes.';
  base.push({q:'Calcule P_L(H). Donne une fraction simplifiée puis un pourcentage arrondi au centième.',a:fraction,accepted:[menGlasses+'/'+glasses,percent+'%',String(percent).replace('.',',')+'%',percent.toFixed(2)+' %',String(percent.toFixed(2)).replace('.',',')+' %'],ex:'Parmi les personnes portant des lunettes, il y a '+glasses+' habitants. '+menGlasses+' sont des hommes. Donc P_L(H)='+menGlasses+'/'+glasses+'='+fraction+'≈'+String(percent).replace('.',',')+'%.',hint:'Le sous-indice L indique le groupe de référence : compte uniquement les personnes qui portent des lunettes.',scenario,isCalculation:true,shortAnswer:true});
  return base;
}
function gcdMath(a,b){a=Math.abs(a);b=Math.abs(b);while(b){const t=b;b=a%b;a=t}return a||1}
function simpleMathExplanation(text){
  const t=text.toLowerCase();
  if(/implication/.test(t))return'P⇒Q va dans un seul sens : si P est vraie, alors Q doit être vraie. Cela ne permet pas de conclure automatiquement que P est vraie quand Q l’est.';
  if(/équivalence/.test(t))return'P⇔Q veut dire que P et Q s’impliquent l’une l’autre. On peut passer de P à Q et de Q à P.';
  if(/suite arithmétique/.test(t))return'On ajoute toujours le même nombre r. La formule sert à trouver directement un terme sans écrire toute la suite.';
  if(/suite géométrique/.test(t))return'On multiplie toujours par le même nombre q. L’exposant correspond au nombre de multiplications.';
  if(/discriminant/.test(t))return'Δ=b²−4ac se calcule avec les trois coefficients du trinôme. Son signe indique s’il y a deux, une ou aucune racine réelle.';
  if(/forme canonique/.test(t))return'La forme a(x−α)²+β montre directement le sommet de la parabole : S(α ; β). Elle aide aussi à trouver le maximum ou le minimum.';
  if(/forme factorisée/.test(t))return'Chaque facteur s’annule à une racine. Cette forme sert donc à résoudre l’équation et à étudier le signe.';
  if(/f′\(a\)|dérivée/.test(t))return'La dérivée décrit la pente de la courbe au voisinage d’un point. On l’utilise pour trouver une tangente ou les variations d’une fonction.';
  if(/tangente/.test(t))return'La tangente est la droite qui suit la courbe au plus près autour du point choisi. f′(a) donne sa pente.';
  if(/exp\(|exponentielle/.test(t))return'L’exponentielle transforme une addition d’exposants en multiplication : eᵃ⁺ᵇ=eᵃ×eᵇ. Elle sert à modéliser des évolutions multiplicatives continues.';
  if(/cercle unité|cercle trigonométrique/.test(t))return'On repère un angle sur un cercle de rayon 1 : son abscisse est le cosinus et son ordonnée le sinus.';
  if(/produit scalaire/.test(t))return'En coordonnées, on multiplie les abscisses entre elles et les ordonnées entre elles, puis on additionne. Si le résultat est 0, les vecteurs sont perpendiculaires.';
  if(/probabilité conditionnelle/.test(t))return'On ne regarde plus toute la population : on se limite au groupe indiqué en indice, puis on calcule la proportion recherchée dans ce groupe.';
  if(/espérance/.test(t))return'L’espérance est le gain moyen théorique sur un très grand nombre de répétitions : on multiplie chaque valeur par sa probabilité puis on additionne.';
  if(/variance/.test(t))return'La variance mesure à quel point les valeurs s’écartent de la moyenne. L’écart-type est sa racine carrée et s’exprime dans la même unité que la variable.';
  if(/narrateur/.test(t))return'Le narrateur est la voix qui raconte. Il peut être un personnage de l’histoire, mais ce n’est pas automatiquement l’auteur réel.';
  if(/focalisation/.test(t))return'La focalisation indique quelles informations le lecteur reçoit : celles d’un personnage, seulement ce qu’on peut observer, ou davantage que tout personnage.';
  if(/didascalie/.test(t))return'C’est une indication écrite par l’auteur pour guider le jeu, les gestes, le décor ou la mise en scène ; elle n’est généralement pas prononcée.';
  if(/double énonciation/.test(t))return'Au théâtre, une réplique s’adresse au personnage présent sur scène, mais aussi au public qui l’entend.';
  if(/ironie/.test(t))return'L’auteur fait comprendre autre chose que le sens littéral, souvent en montrant un décalage ou une contradiction.';
  if(/métaphore/.test(t))return'La métaphore rapproche deux réalités sans outil de comparaison comme « comme » : elle crée une image pour faire comprendre ou ressentir une idée.';
  if(/comparaison/.test(t))return'La comparaison rapproche deux réalités avec un outil comme « comme », « tel » ou « semblable à ».';
  if(/personnification/.test(t))return'On attribue à un objet, un animal ou une idée un comportement ou une caractéristique humaine.';
  if(/hyperbole/.test(t))return'L’hyperbole exagère volontairement pour donner plus de force à une émotion ou à une idée.';
  if(/allégorie/.test(t))return'Une idée abstraite est représentée par une image ou un personnage concret, par exemple la Justice représentée avec une balance.';
  if(/enjambement/.test(t))return'La phrase continue au vers suivant : cette continuité peut accélérer le rythme ou mettre en valeur un mot.';
  if(/thèse/.test(t))return'La thèse est la réponse ou l’opinion que le texte cherche à faire accepter.';
  if(/argument/.test(t))return'Un argument est une raison qui soutient la thèse. Un exemple précis sert à le rendre plus concret.';
  if(/écosystème/.test(t))return'Un écosystème réunit les êtres vivants d’un lieu et leur milieu (eau, sol, climat), ainsi que les relations entre eux.';
  if(/énergie cinétique/.test(t))return'C’est l’énergie liée au mouvement : plus un objet est rapide ou massif, plus elle est grande.';
  if(/énergie potentielle/.test(t))return'C’est une énergie stockée grâce à la position ou à la configuration d’un système, par exemple un objet placé en hauteur.';
  if(/identité/.test(t))return'C’est la façon dont une personne ou un groupe se définit et est reconnu ; elle peut évoluer au contact d’autres cultures et expériences.';
  if(/migration/.test(t))return'C’est un déplacement durable d’un lieu vers un autre. Pour l’analyser, on cherche les raisons du départ, le trajet et les effets sur les personnes.';
  if(/offre/.test(t)&&/demande/.test(t))return'Le marché met en relation les quantités que les vendeurs veulent proposer et celles que les acheteurs veulent acheter.';
  if(/prix d’équilibre|équilibre/.test(t))return'C’est le prix pour lequel la quantité proposée par les vendeurs correspond à la quantité demandée par les acheteurs.';
  return'En mots simples : '+text.replace(/^[^:]+:\s*/,'').trim();
}
function plainLanguageNotion(subject,chapter,raw,lesson){
  const idx=raw.indexOf(':'),term=idx>0?raw.slice(0,idx).trim():raw.trim(),definition=idx>0?raw.slice(idx+1).trim():raw.trim();
  let explain=subject.id==='maths'?simpleMathExplanation(raw):simpleMathExplanation(term+'. '+definition);
  let use;
  if(subject.id==='maths')use='Repère les données dans l’énoncé, choisis la formule adaptée, remplace les lettres par les valeurs et vérifie que le résultat répond bien à la question.';
  else if(subject.id==='francais')use='Dans un texte, repère un passage précis qui montre cette notion, puis explique l’effet qu’elle produit et son lien avec l’idée du chapitre.';
  else if(['anglais','espagnol','llcer'].includes(subject.id))use='Repère cette notion dans le document, observe les mots ou la construction grammaticale, puis réutilise-la dans une phrase personnelle.';
  else if(subject.id==='histoire')use='Situe le fait dans le temps et l’espace, nomme les acteurs, puis explique une cause et une conséquence.';
  else if(subject.id==='geo')use='Indique l’échelle et le lieu concernés, les acteurs impliqués et les flux ou transformations observés.';
  else if(subject.id==='ses')use='Nomme les acteurs économiques ou sociaux, la ressource ou la règle en jeu, puis explique le mécanisme et son effet.';
  else if(subject.id==='hggsp')use='Identifie les acteurs et leurs objectifs, précise l’échelle du phénomène, puis appuie ton explication sur un exemple ou une source.';
  else use='Observe le phénomène, nomme les grandeurs qui changent, précise leurs unités et relie l’observation à la notion du cours.';
  return'### '+term+'\nDéfinition du cours : '+definition+'\nEn clair : '+explain+'\nComment l’utiliser : '+use;
}
function extraCourseNotions(subject,chapter){
  if(subject.id==='francais'&&/poésie/i.test(chapter))return[
    ['Allitération','Répétition de consonnes ; elle peut créer un effet de sonorité ou de rythme.'],
    ['Assonance','Répétition de sons voyelles ; elle contribue à la musicalité du vers.'],
    ['Personnification','Attribuer des caractéristiques humaines à un objet, un animal ou une idée.'],
    ['Hyperbole','Exagération volontaire qui amplifie une émotion ou une idée.'],
    ['Anaphore','Répéter un mot ou groupe de mots au début de plusieurs phrases ou vers pour insister.']
  ];
  if(subject.id==='francais'&&/littérature d’idées/i.test(chapter))return[
    ['Argumentation directe','L’auteur défend son idée ouvertement avec des arguments et des exemples.'],
    ['Argumentation indirecte','Une histoire, une fable ou un personnage permet de faire passer une idée.'],
    ['Registre polémique','Écriture qui attaque vivement une idée ou un adversaire.'],
    ['Concession','Reconnaître une part de vérité à l’objection avant de défendre sa thèse.']
  ];
  if(subject.id==='anglais')return[
    ['Present simple','Habitude ou fait général : “She plays”; avec he/she/it, le verbe prend généralement -s.'],
    ['Past simple','Action terminée située dans le passé : “We visited London last year.”'],
    ['Present perfect','Have/has + participe passé ; fait passé relié au présent, expérience ou résultat : “I have lost my keys.”'],
    ['Voix passive','Be conjugué au temps voulu + participe passé ; on met en avant ce qui subit l’action.'],
    ['Modaux','Can, must, should, might expriment capacité, obligation, conseil ou possibilité et sont suivis d’une base verbale.']
  ];
  if(subject.id==='espagnol')return[
    ['Ser','Verbe utilisé notamment pour identifier, caractériser ou indiquer l’origine : “Soy francesa”.'],
    ['Estar','Verbe utilisé notamment pour un état ou une localisation : “Estoy cansada”, “Madrid está en España”.'],
    ['Pretérito indefinido','Action passée présentée comme achevée : “Ayer visité el museo”.'],
    ['Pretérito imperfecto','Description, habitude ou situation en cours dans le passé : “Cuando era niña, leía mucho”.'],
    ['Gustar','On dit “Me gusta el libro” (le livre me plaît) ; le verbe s’accorde avec la chose appréciée.']
  ];
  return[];
}
function historyRepères(chapter){
  const c=chapter.toLowerCase();
  if(/europe face aux révolutions/.test(c))return'1789 : début de la Révolution française ; 1792 : proclamation de la République ; 1799 : coup d’État de Bonaparte ; 1804 : Napoléon devient empereur ; 1815 : congrès de Vienne ; 1830 et 1848 : nouvelles révolutions.';
  if(/nationalités/.test(c))return'1848 : révolution et naissance de la IIe République ; 1852 : début du Second Empire ; 1870 : chute du Second Empire et proclamation de la IIIe République ; 1871 : proclamation de l’Empire allemand.';
  if(/iii.? république/.test(c))return'1870-1940 : période de la IIIe République ; 1881-1882 : lois scolaires de Jules Ferry ; 1894-1906 : affaire Dreyfus ; 1905 : loi de séparation des Églises et de l’État.';
  if(/première guerre mondiale/.test(c))return'1914-1918 : Première Guerre mondiale ; 1916 : bataille de Verdun ; 11 novembre 1918 : armistice.';
  if(/fin des empires européens/.test(c))return'La guerre de 1914-1918 contribue à l’effondrement des empires russe, allemand, austro-hongrois et ottoman. 1917 : révolutions en Russie ; 1919 : traité de Versailles.';
  if(/industrialisation/.test(c))return'Au XIXe siècle, la machine à vapeur, le charbon, les chemins de fer et les usines transforment progressivement la production et le travail. Le rythme et les effets varient selon les régions et les secteurs.';
  return'';
}
function courseVersions(s,chapter,lesson,docs){
  if(!lesson&&!docs.length)return courseVersionsBase(s,chapter,lesson,docs);
  const pieces=[];
  pieces.push('# '+chapter,'','## Question centrale','Ce chapitre aide à comprendre : '+(lesson?.summary||'les notions présentes dans tes documents.'),'');
  if(lesson){
    pieces.push('## Notions expliquées une par une');
    const all=[...(lesson.defs||[]).map(d=>plainLanguageNotion(s,chapter,d,lesson))];
    for(const n of extraCourseNotions(s,chapter))all.push(plainLanguageNotion(s,chapter,n[0]+': '+n[1],lesson));
    pieces.push(all.join('\n\n'),'');
    const timeline=s.id==='histoire'?historyRepères(chapter):'';
    if(timeline)pieces.push('## Repères historiques et dates',timeline,'Source officielle : Programme national d’histoire de Première — Ministère de l’Éducation nationale. https://www.education.gouv.fr/bo/20/Hebdo48/MENE2030436N.htm','');
    if(s.id==='anglais')pieces.push('## Grammaire utile pour s’exprimer',extraCourseNotions(s,chapter).map(x=>'• '+x[0]+' : '+x[1]).join('\n'),'');
    if(s.id==='espagnol')pieces.push('## Grammaire utile pour s’exprimer',extraCourseNotions(s,chapter).map(x=>'• '+x[0]+' : '+x[1]).join('\n'),'');
    pieces.push('## Idée générale en mots simples',lesson.summary,'');
    pieces.push('## Méthode pas à pas');
    const steps=String(lesson.method||'Relis chaque notion et vérifie-la dans un exercice.').split(/(?<=[.!?])\s+|;\s*/).map(x=>x.trim()).filter(Boolean);
    pieces.push(steps.map((x,i)=>(i+1)+'. '+x).join('\n'),'');
    pieces.push('## Exemple expliqué',lesson.example||'Reprends un exemple de ton cours et explique chaque étape.','');
    if(s.id==='histoire')pieces.push('## Contexte historique','Relie les dates aux acteurs, aux lieux, aux causes et aux conséquences. Les repères ci-dessus donnent la chronologie de départ ; vérifie les événements étudiés avec le document et les consignes de ton professeur.','');
  }
  if(docs.length){
    pieces.push('## Tes documents de cours');
    docs.forEach(d=>pieces.push('### '+d.name,d.text,''));
  }
  pieces.push('## Comment vérifier que tu as compris','Tu dois pouvoir expliquer chaque mot important avec tes propres mots, refaire l’exemple sans regarder et donner une situation où la notion s’applique.');
  const detailed=pieces.join('\n');
  const notionList=lesson?(lesson.defs||[]).concat(extraCourseNotions(s,chapter).map(n=>n[0]+': '+n[1])):[];
  const summary=['# '+chapter+' — les notions essentielles','',lesson?.summary||'','',...notionList.map(x=>'• '+x),'',lesson?'Exemple : '+lesson.example:''];
  const active=['# '+chapter+' — révision active','',...(lesson?.defs||[]).map((x,i)=>(i+1)+'. Explique avec tes mots : '+x.split(':')[0]),'',...(lesson?.defs||[]).map((x,i)=>(i+1)+'. Donne un exemple concret qui illustre : '+x.split(':')[0])];
  const out=[{title:'Cours expliqué pas à pas',body:detailed},{title:'Fiche de notions',body:summary.join('\n')},{title:'Révision active',body:active.join('\n')}];
  if(docs.length)out.push({title:'Documents importés',body:docs.map(d=>'# '+d.name+'\n\n'+d.text).join('\n\n')});
  return out;
}

/* Choisir un thème précis avant de lancer les exercices ou une évaluation. */
function quizStart(s,id,evaluation=false){
  const saved=(data.savedQuizzes||[]).filter(q=>q.subject===id);
  const options=['<option value="">Tous les thèmes</option>',...s.chapters.map(c=>'<option value="'+esc(c)+'">'+esc(c)+'</option>')].join('');
  return `<div class="evalcard"><h2>${evaluation?'Évaluation de la matière':'Exercices par thème'}</h2><p class="muted">Choisis un thème pour t’entraîner dessus, ou garde « Tous les thèmes » pour mélanger les chapitres. Les questions changent d’une série à l’autre.</p><label class="field">Thème du cours<select id="quizChapter">${options}</select></label><label class="field">Difficulté<select id="quizDifficulty"><option>Découverte</option><option selected>Intermédiaire</option><option>Avancé</option></select></label><div class="actions"><button class="primary" onclick="startSubjectQuiz('${id}',${evaluation})">${evaluation?'Commencer l’évaluation':'Commencer les exercices'}</button><button class="secondary" onclick="saveSubjectQuiz('${id}',${evaluation})">Enregistrer le questionnaire</button></div></div>${saved.length?`<section class="updates"><h3>Questionnaires enregistrés sur cet appareil</h3>${saved.slice().reverse().map(q=>`<div class="reminderrow"><span>${esc(q.title)} · ${new Date(q.date).toLocaleDateString('fr-FR')}</span><button class="secondary" onclick="startSavedQuiz(${q.id})">Refaire</button></div>`).join('')}</section>`:''}`;
}
function selectedQuizChapter(id){const value=$('#quizChapter')?.value||'';return subj(id)?.chapters.includes(value)?value:null}
function startSubjectQuiz(id,evaluation){const chapter=selectedQuizChapter(id);beginQuiz(id,chapter,evaluation,$('#quizDifficulty')?.value||data.prefs?.difficulty||'Intermédiaire')}
function saveSubjectQuiz(id,evaluation){
  const chapter=selectedQuizChapter(id),difficulty=$('#quizDifficulty')?.value||data.prefs?.difficulty||'Intermédiaire',bank=makeFreshBank(id,chapter,evaluation,difficulty);
  if(!bank.length){alert('Aucune question disponible pour ce thème.');return}
  data.savedQuizzes=data.savedQuizzes||[];const s=subj(id),theme=chapter||'Tous les thèmes';
  data.savedQuizzes.push({id:Date.now(),subject:id,chapter,title:`${s.name} · ${theme} · ${evaluation?'Évaluation':'Exercices'}`,evaluation,difficulty,bank,date:new Date().toISOString()});
  save();alert('Questionnaire enregistré sur cet appareil.');renderSubject(id,undefined)
}
function startSavedQuiz(savedId){const saved=(data.savedQuizzes||[]).find(q=>q.id===savedId);if(saved)beginQuiz(saved.subject,saved.chapter||null,saved.evaluation,saved.difficulty,saved.bank)}


/* Compléments pédagogiques : discriminant et tableaux du second degré. */
const courseVersionsBeforeQuadraticTables=courseVersions;
courseVersions=function(s,chapter,lesson,docs){
  const versions=courseVersionsBeforeQuadraticTables(s,chapter,lesson,docs);
  if(s.id!=='maths'||!/polyn[oô]mes? du second degr[eé]|second degr[eé]/i.test(chapter))return versions;
  const explanation=`
## Comprendre le discriminant Δ
Un trinôme s’écrit f(x)=ax²+bx+c, avec a différent de 0. Les lettres a, b et c sont les nombres qui accompagnent x², x et le terme seul. Attention aux signes : dans 2x²−3x−2, a=2, b=−3 et c=−2.
Le discriminant est le nombre Δ=b²−4ac. Il compare les termes du trinôme pour savoir combien l’équation ax²+bx+c=0 a de solutions réelles. Ce n’est pas une nouvelle inconnue : c’est un calcul fait à partir de a, b et c.
• Si Δ>0, il y a deux racines : x₁=(−b−√Δ)/(2a) et x₂=(−b+√Δ)/(2a).
• Si Δ=0, les deux racines se confondent : x₀=−b/(2a). On dit racine double.
• Si Δ<0, il n’y a aucune racine réelle.
Exemple : pour 2x²−3x−2=0, a=2, b=−3 et c=−2. Δ=(−3)²−4×2×(−2)=9+16=25. Comme Δ>0, il y a deux racines : (3−5)/4=−1/2 et (3+5)/4=2. Vérification : le trinôme vaut 0 pour x=−1/2 et x=2.
Méthode anti-erreur : écris d’abord Δ=(−3)²−4×2×(−2), puis calcule. Les parenthèses empêchent de perdre le signe négatif.

## Tableau de signes du trinôme
Quand Δ>0 et que les racines sont x₁<x₂, le trinôme a le signe de a à l’extérieur des racines et le signe contraire entre elles. Aux racines, il vaut 0. Si a>0, la parabole est tournée vers le haut : +, 0, −, 0, +. Si a<0, les signes sont inversés : −, 0, +, 0, −.
Exemple : f(x)=2x²−3x−2=2(x+1/2)(x−2). Les racines sont −1/2 et 2, et a=2>0. Tableau, de gauche à droite :
x : (−∞ ; −1/2) | −1/2 | (−1/2 ; 2) | 2 | (2 ; +∞)
f(x) : + | 0 | − | 0 | +
Pour résoudre f(x)≥0, on lit les zones avec + et les zéros : x≤−1/2 ou x≥2. Pour f(x)<0, on garde seulement l’intervalle ouvert (−1/2 ; 2).

## Tableau de variations du trinôme
Le sommet de la parabole a pour abscisse α=−b/(2a), et son ordonnée β=f(α). Si a>0, la parabole descend jusqu’au sommet puis remonte : f décroît puis croît, et β est le minimum. Si a<0, elle monte puis descend : f croît puis décroît, et β est le maximum.
Exemple : f(x)=2x²−3x−2. α=−(−3)/(2×2)=3/4 et β=f(3/4)=−25/8. Le tableau indique une décroissance jusqu’à x=3/4, puis une croissance ; la valeur minimale est −25/8.
Exemple concret : la hauteur d’une arche ou la trajectoire idéale d’un ballon peut être modélisée par une parabole. Le sommet donne alors la hauteur maximale si a<0. Le tableau de variations indique où la hauteur augmente puis diminue.

## À ne pas confondre
Le tableau de signes répond à « où le trinôme est-il positif, nul ou négatif ? ». Le tableau de variations répond à « où la fonction monte ou descend, et quelle valeur atteint-elle au sommet ? ». Le premier utilise les racines ; le second utilise le sommet.`;
  return versions.map(v=>({...v,body:v.title==='Cours expliqué pas à pas'?v.body+'\n\n'+explanation:v.title==='Fiche de notions'?v.body+'\n\nΔ=b²−4ac : le signe de Δ donne le nombre de racines réelles.\nTableau de signes : signe de a à l’extérieur des deux racines, signe opposé entre elles.\nTableau de variations : le sommet est en α=−b/(2a) ; la fonction descend puis monte si a>0, monte puis descend si a<0.':v.body}));
};
const questionsForChapterBeforeQuadraticTables=questionsForChapter;
questionsForChapter=function(id,chapter){
  const pool=questionsForChapterBeforeQuadraticTables(id,chapter)||[];
  if(id!=='maths'||!/polyn[oô]mes? du second degr[eé]|second degr[eé]/i.test(chapter))return pool;
  const roots=[[-2,3],[-1,4],[1,5]][qrand(0,2)],r1=roots[0],r2=roots[1],a=qrand(1,3),b=-a*(r1+r2),c=a*r1*r2;
  const signAnswer=a>0?'+,0,-,0,+':'-,0,+,0,-';
  pool.push({q:'On étudie f(x)='+polyText(a,b,c)+'. Complète son tableau de signes, de gauche à droite, sur les intervalles séparés par ses deux racines. Écris cinq signes séparés par des virgules.',a:signAnswer,accepted:[signAnswer.replaceAll(',',' '),signAnswer.replaceAll(',',';')],shortAnswer:true,isCalculation:true,hint:'Trouve d’abord les deux racines. À l’extérieur, le trinôme a le signe de a ; entre les racines, le signe opposé.',ex:'Les racines sont '+r1+' et '+r2+'. Comme a='+a+(a>0+''?'':'')+', le signe à l’extérieur est '+(a>0?'positif':'négatif')+' et il s’inverse entre les racines. Aux racines, le trinôme vaut 0.'});
  const alpha=qrand(-2,3),aa=[1,2,3][qrand(0,2)],beta=qrand(-5,5),low=alpha-2,high=alpha+2,minmax=aa>0?'minimum':'maximum';
  const extremum=aa>0?beta:beta,edge=aa*4+beta;
  pool.push({q:'Une rampe a pour hauteur f(x)='+aa+'(x−('+alpha+'))²+('+beta+'), pour x entre '+low+' et '+high+'. Complète le tableau de variations en indiquant les trois valeurs de f aux bornes puis au sommet, dans l’ordre '+low+', '+alpha+', '+high+'. Sépare-les par des virgules.',a:edge+', '+extremum+', '+edge,accepted:[edge+'; '+extremum+'; '+edge,edge+' '+extremum+' '+edge],shortAnswer:true,isCalculation:true,hint:'La forme canonique donne directement le sommet ('+alpha+' ; '+beta+'). Remplace x par chaque valeur demandée pour calculer les trois hauteurs.',ex:'Le sommet est ('+alpha+' ; '+beta+'), donc f('+alpha+')='+beta+'. Aux deux bornes, (x−('+alpha+'))²=4, donc f='+aa+'×4+('+beta+')='+edge+'. Comme a='+aa+'>0, la fonction décroît puis croît et son minimum est '+beta+'.'});
  pool.push({q:'Pour g(x)=−2(x−3)²+7, complète le sens de variation : de x<3 à x=3, puis de x=3 vers x>3. Réponds par « croissante » ou « décroissante » dans cet ordre.',a:'croissante, décroissante',accepted:['croissante puis décroissante','croissante; décroissante'],shortAnswer:true,isCalculation:true,hint:'Le coefficient devant le carré est négatif : la parabole est tournée vers le bas.',ex:'Le sommet est en x=3 et le coefficient −2 est négatif. La fonction monte jusqu’au sommet, puis descend : elle est croissante puis décroissante.'});
  return pool;
};
