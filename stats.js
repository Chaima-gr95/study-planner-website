const $=id=>document.getElementById(id);
function renderStats(){
 const tasks=DB.tasks(),done=tasks.filter(t=>t.done),sessions=DB.sessions(),total=sessions.reduce((a,s)=>a+s.minutes,0),today=new Date(),monday=new Date(today);monday.setDate(today.getDate()-(today.getDay()+6)%7);monday.setHours(0,0,0,0);
 const weekly=sessions.filter(s=>new Date(s.date)>=monday).reduce((a,s)=>a+s.minutes,0),rate=tasks.length?Math.round(done.length/tasks.length*100):0;
 $('total-minutes').textContent=total;$('completed-total').textContent=done.length;$('completion-rate').textContent=rate+'%';$('weekly-minutes').textContent=weekly;
 const subjects=DB.subjects(),values=subjects.map(s=>({s,minutes:sessions.filter(x=>DB.tasks().find(t=>t.id===x.taskId)?.subjectId===s.id).reduce((a,x)=>a+x.minutes,0),completed:done.filter(t=>t.subjectId===s.id).length,all:tasks.filter(t=>t.subjectId===s.id).length}));
 const max=Math.max(1,...values.map(v=>v.minutes));
 $('subject-chart').innerHTML=values.length?values.map(v=>`<div class="bar-col"><strong class="small">${v.minutes}</strong><div class="bar" style="height:${Math.max(3,v.minutes/max*135)}px;background:${v.s.color}"></div><small>${escapeHTML(v.s.name)}</small></div>`).join(''):'<div class="empty">Ajoute des matières pour voir le graphique.</div>';
 $('chart-legend').textContent='Les minutes sont calculées à partir des sessions Pomodoro terminées.';
 $('subject-stats').innerHTML=values.length?values.map(v=>`<div class="task-row"><div class="task-info"><strong>${escapeHTML(v.s.name)}</strong><small>${v.completed}/${v.all} tâche(s) terminée(s)</small></div><strong>${v.minutes} min</strong></div>`).join(''):'<div class="empty">Aucune matière disponible.</div>';
 const goal=Math.max(30,Number(localStorage.getItem('sp_goal')||300));$('weekly-goal').value=goal;$('goal-label').textContent=`${weekly} / ${goal} min`;$('goal-fill').style.width=Math.min(100,weekly/goal*100)+'%';$('goal-message').textContent=weekly>=goal?'Objectif atteint, bravo ! ✨':`Encore ${goal-weekly} minute(s) pour atteindre ton objectif.`;
}
$('weekly-goal').addEventListener('change',()=>{const v=Math.max(30,Math.min(10000,Number($('weekly-goal').value)||300));localStorage.setItem('sp_goal',v);renderStats();toast('Objectif mis à jour ♡')});
renderStats();
