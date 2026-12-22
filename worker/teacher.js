const json=(data,status=200,origin='')=>new Response(JSON.stringify(data),{status,headers:{'content-type':'application/json; charset=utf-8','cache-control':'no-store','access-control-allow-origin':origin,'access-control-allow-methods':'POST, GET, OPTIONS','access-control-allow-headers':'Content-Type','vary':'Origin','x-content-type-options':'nosniff'}});
const recent=new Map();
function limited(key){const now=Date.now(),entry=recent.get(key);if(!entry||now-entry.start>60000){recent.set(key,{start:now,count:1});return false;}entry.count++;return entry.count>8;}
function outputText(p){if(typeof p.output_text==='string')return p.output_text;return (p.output||[]).flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text||'').join('\n').trim();}
export default {async fetch(request,env){
 const origin=request.headers.get('Origin')||'',allowed=env.ALLOWED_ORIGIN||'https://natlacroux-cpu.github.io';
 const cors=origin===allowed?origin:'';
 if(request.method==='OPTIONS'){if(!cors)return new Response(null,{status:403});return new Response(null,{status:204,headers:{'access-control-allow-origin':cors,'access-control-allow-methods':'POST, GET, OPTIONS','access-control-allow-headers':'Content-Type','access-control-max-age':'86400','vary':'Origin'}});}
 const url=new URL(request.url);
 if(origin&&origin!==allowed)return json({error:'Origin not allowed.'},403,allowed);
 if(request.method==='GET'&&url.pathname.endsWith('/health'))return json({ok:true,service:'Cap Première — professeur IA',configured:Boolean(env.OPENAI_API_KEY)},200,allowed);
 if(request.method!=='POST'||!url.pathname.endsWith('/ask'))return json({error:'Not found.'},404,allowed);
 if(!env.OPENAI_API_KEY)return json({error:'Le service IA n’est pas encore configuré.'},503,allowed);
 const ip=request.headers.get('CF-Connecting-IP')||'unknown';if(limited(ip))return json({error:'Limite temporaire atteinte. Réessaie dans une minute.'},429,allowed);
 let b;try{b=await request.json()}catch{return json({error:'Corps JSON invalide.'},400,allowed);}
 const question=String(b.question||'').trim();if(!question||question.length>2000)return json({error:'La question doit contenir entre 1 et 2 000 caractères.'},400,allowed);
 const level=String(b.level||'').slice(0,60),subject=String(b.subject||'').slice(0,100),chapter=String(b.chapter||'').slice(0,180),context=String(b.courseContext||'').slice(0,9000);
 const history=Array.isArray(b.history)?b.history.slice(-6).map(m=>({role:m.role==='assistant'?'assistant':'user',content:String(m.content||'').slice(0,1200)})):[];
 const instructions='Tu es le professeur particulier de Cap Première. Réponds en français, avec un niveau adapté à la classe. Réponds directement, explique le raisonnement par étapes et donne un exemple ou une question de vérification si utile. Appuie-toi d’abord sur le contexte de cours fourni. Si le contexte est insuffisant, dis-le et distingue les connaissances générales des éléments du cours. Ne prétends jamais qu’un contenu est officiellement validé. N’invente pas de source ni de programme officiel. Aide l’élève à comprendre au lieu de donner seulement le résultat. Si la question est ambiguë, pose une seule question. Sois bienveillant, précis et concis. Ne demande pas de données personnelles sensibles.';
 const input=[{role:'user',content:'Niveau : '+level+'\nMatière : '+subject+'\nChapitre : '+chapter+'\n\nExtrait du cours :\n'+(context||'Aucun extrait fourni.')},...history,{role:'user',content:question}];
 try{
  const res=await fetch('https://api.openai.com/v1/responses',{method:'POST',headers:{authorization:'Bearer '+env.OPENAI_API_KEY,'content-type':'application/json'},body:JSON.stringify({model:env.OPENAI_MODEL||'gpt-6.3-astra',store:false,instructions,input,max_output_tokens:1000})});
  const payload=await res.json();if(!res.ok)return json({error:'Erreur du fournisseur IA ('+res.status+'). Vérifie le modèle et le compte API.'},502,allowed);
  const answer=outputText(payload);if(!answer)return json({error:'Aucune réponse exploitable reçue du service IA.'},502,allowed);
  return json({answer},200,allowed);
 }catch{return json({error:'Le service IA est momentanément inaccessible.'},502,allowed);}
}};
