const DB = {
  get(key, fallback=[]) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { localStorage.setItem(key, JSON.stringify(value)); },
  subjects() { return this.get('sp_subjects', [
    {id:'s1',name:'Mathématiques',color:'#e99ab6',coefficient:3},
    {id:'s2',name:'Programmation',color:'#a8c9b5',coefficient:2},
    {id:'s3',name:'Réseaux',color:'#b7addd',coefficient:2}
  ]); },
  tasks() { return this.get('sp_tasks', [
    {id:'t1',subjectId:'s1',title:'Réviser les probabilités',description:'Revoir les lois et faire des exercices.',priority:'Haute',due:todayPlus(1),duration:90,done:false},
    {id:'t2',subjectId:'s2',title:'Terminer les exercices JavaScript',description:'DOM et événements.',priority:'Moyenne',due:todayPlus(2),duration:60,done:false},
    {id:'t3',subjectId:'s3',title:'Relire le chapitre 2',description:'Configuration IOS.',priority:'Basse',due:todayPlus(-1),duration:45,done:true}
  ]); },
  sessions() { return this.get('sp_sessions', []); },
  schedules() { return this.get('sp_schedules', []); }
};
function uid(){return 'id'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)}
function todayPlus(n){const d=new Date();d.setDate(d.getDate()+n);return localDate(d)}
function localDate(d){const y=d.getFullYear(),m=String(d.getMonth()+1).padStart(2,'0'),day=String(d.getDate()).padStart(2,'0');return `${y}-${m}-${day}`}
function subjectName(id){return DB.subjects().find(s=>s.id===id)?.name||'Matière supprimée'}
function escapeHTML(value=''){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(message){const el=document.getElementById('toast');if(!el)return;el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),2600)}
function initShell(active){
 document.querySelectorAll('.nav a').forEach(a=>{if(a.dataset.page===active)a.classList.add('active')});
 const date=document.getElementById('today-date');if(date)date.textContent=new Intl.DateTimeFormat('fr-FR',{weekday:'long',day:'numeric',month:'long'}).format(new Date());
}
function subjectOptions(selected=''){return DB.subjects().map(s=>`<option value="${s.id}" ${s.id===selected?'selected':''}>${escapeHTML(s.name)}</option>`).join('')}
