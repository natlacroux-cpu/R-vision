(()=>{'use strict';
const cfg=()=>window.CAP_TEACHER_CONFIG||{};
const trim=x=>String(x||'').trim();
function wire(){
 const root=document.querySelector('.teacher-ai');if(!root||root.dataset.wired)return;root.dataset.wired='1';
 const endpoint=trim(cfg().endpoint),form=root.querySelector('#teacherAIForm'),question=root.querySelector('#teacherAIQuestion'),status=root.querySelector('#teacherAIStatus'),answer=root.querySelector('#teacherAIAnswer'),send=form.querySelector('button[type="submit"]'),history=[];
 if(!endpoint){status.textContent='Assistant IA préparé, mais non connecté. Le serveur sécurisé doit être déployé et son adresse ajoutée dans teacher-ai-config.js.';send.disabled=true;return;}
 form.addEventListener('submit',async e=>{e.preventDefault();const q=trim(question.value);if(!q)return;send.disabled=true;status.textContent='Le professeur prépare une explication…';answer.textContent='';
 try{const res=await fetch(endpoint.replace(/\/$/,'')+'/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({question:q,level:root.dataset.level,subject:root.dataset.subject,chapter:root.dataset.chapter,courseContext:root.dataset.context||'',history})});const data=await res.json();if(!res.ok)throw new Error(data.error||'Erreur du service IA.');answer.textContent=data.answer;history.push({role:'user',content:q},{role:'assistant',content:data.answer});question.value='';status.textContent='Réponse générée. Tu peux demander une précision.';}
 catch(err){status.textContent=err.message||'Impossible de contacter le professeur IA.';}finally{send.disabled=false;}});
}
window.CapTeacherAI={wire,isConfigured:()=>Boolean(trim(cfg().endpoint))};
})();
