const $=id=>document.getElementById(id);
let mode='work',remaining=25*60,interval=null,running=false;
function populateTasks(){$('pomodoro-task').innerHTML='<option value="">Session libre</option>'+DB.tasks().map(t=>`<option value="${t.id}">${escapeHTML(t.title)} — ${escapeHTML(subjectName(t.subjectId))}</option>`).join('')}
function durations(){return {work:Math.max(1,Math.min(120,Number($('work-minutes').value)||25))*60,break:Math.max(1,Math.min(60,Number($('break-minutes').value)||5))*60}}
function display(){$('timer-display').textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0');$('timer-mode').textContent=mode==='work'?'FOCUS TIME':'BREAK TIME';$('timer-caption').textContent=mode==='work'?'Concentre-toi sur une seule chose ♡':'Prends une petite pause 🌷'}
function stop(){clearInterval(interval);interval=null;running=false}
function switchMode(){if(mode==='work'){const sessions=DB.sessions();sessions.unshift({id:uid(),taskId:$('pomodoro-task').value,minutes:Number($('work-minutes').value)||25,date:new Date().toISOString()});DB.set('sp_sessions',sessions);toast('Bravo ! Session de travail terminée 🎀');$('timer-feedback').textContent='Session enregistrée dans ton historique.';mode='break';remaining=durations().break}else{mode='work';remaining=durations().work;$('timer-feedback').textContent='Pause terminée. Prête pour une nouvelle session ?'}display();renderHistory()}
function tick(){remaining--;display();if(remaining<=0){const finished=mode;stop();switchMode();alert(finished==='work'?'Temps de travail terminé !':'Pause terminée !')}}
function renderHistory(){const ss=DB.sessions();$('session-count').textContent=ss.length;$('session-history').innerHTML=ss.length?ss.slice(0,12).map(s=>`<div class="history-item"><span>${escapeHTML(s.taskId?DB.tasks().find(t=>t.id===s.taskId)?.title||'Tâche supprimée':'Session libre')}</span><strong>${s.minutes} min</strong></div>`).join(''):'<div class="empty">Tes sessions terminées apparaîtront ici.</div>'}
$('start-timer').addEventListener('click',()=>{if(running)return;running=true;interval=setInterval(tick,1000);$('timer-feedback').textContent='Tu es en session. Tu peux le faire !';});
$('pause-timer').addEventListener('click',()=>{stop();$('timer-feedback').textContent='Minuteur en pause.'});
$('reset-timer').addEventListener('click',()=>{stop();mode='work';remaining=durations().work;display();$('timer-feedback').textContent='Minuteur réinitialisé.'});
['work-minutes','break-minutes'].forEach(id=>$(id).addEventListener('change',()=>{if(!running&&mode==='work'){remaining=durations().work;display()}}));
populateTasks();display();renderHistory();
