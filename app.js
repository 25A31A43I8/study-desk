'use strict';
(() => {
  const $=selector=>document.querySelector(selector);
  const sort=['java','python','c','cpp','html','css','javascript','sql'];
  const tracks=[...window.STUDY_TRACKS].sort((a,b)=>sort.indexOf(a.id)-sort.indexOf(b.id));
  let persisted=true;
  let state;
  try { state=studyModel.restore(localStorage.getItem(studyModel.key)); }
  catch { persisted=false; state=studyModel.restore(''); }
  let active=tracks.find(t=>t.id===state.lastTrack) || tracks[0];
  let lesson=active?.lessons.find(l=>l.id===state.lastLesson) || active?.lessons[0];
  let mode='lesson', editingTask=null, taskFilter='all', unitFilter='';
  const say=message=>{$('#toast').textContent=message;};
  const node=(tag,text,cls)=>{
    const el=document.createElement(tag);
    if(text!==undefined)el.textContent=text;
    if(cls)el.className=cls;
    return el;
  };
  const button=(text,cls,action)=>{
    const el=node('button',text,cls);el.type='button';el.addEventListener('click',action);return el;
  };
  const key=()=>active.id+':'+lesson.id;
  const id=()=>window.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2);
  function persist() {
    try { localStorage.setItem(studyModel.key,JSON.stringify(state)); }
    catch { persisted=false; }
    $('#storage-status').textContent=persisted?'Saved in this browser.':'Storage unavailable. Changes last only while this page is open.';
  }
  function progress() {
    const {completed,total}=studyModel.progress(tracks,state.done);
    $('#progress-figure').textContent=completed+' / '+total;
    $('#progress').max=total || 1;
    $('#progress').value=completed;
    $('#curriculum-count').textContent=tracks.length+' tracks · '+total+' lessons';
    $('#plan-count').textContent=state.tasks.filter(t=>!t.done).length;
    $('#storage-status').textContent=persisted?'Saved in this browser.':'Storage unavailable. Changes last only while this page is open.';
  }
  function setView(plan) {
    $('#learn-view').hidden=plan;
    $('#plan-view').hidden=!plan;
    $('#learn-tab').setAttribute('aria-pressed',String(!plan));
    $('#plan-tab').setAttribute('aria-pressed',String(plan));
    if(plan) renderTasks();
  }
  function selectTrack(track) {
    active=track;lesson=track.lessons[0];mode='lesson';unitFilter='';
    $('#lesson-search').value='';
    state.lastTrack=track.id;state.lastLesson=lesson.id;
    persist();renderLearn();updateAddress();
  }
  function selectLesson(value) {
    lesson=value;mode='lesson';
    state.lastTrack=active.id;state.lastLesson=value.id;
    persist();renderLearn();updateAddress();
    $('#reader').focus();
  }
  function updateButtons() {
    const list=$('#tracks');list.replaceChildren();
    for(const track of tracks) {
      const count=track.lessons.filter(l=>state.done.includes(track.id+':'+l.id)).length;
      const tile=button(undefined,'alt track-tile',()=>selectTrack(track));
      tile.setAttribute('aria-pressed',String(active.id===track.id));
      tile.append(node('strong',track.title),node('small',count+' / '+track.lessons.length+' complete'));
      list.append(tile);
    }
  }
  function updateAddress() {
    const target=mode==='project'?'final-project':lesson.id;
    try { window.history.replaceState(null,'','#learn/'+encodeURIComponent(active.id)+'/'+encodeURIComponent(target)); } catch {}
  }
  function openAddress() {
    const pieces=window.location.hash.match(/^#learn\/([^/]+)\/([^/]+)$/);
    if(!pieces) return;
    try {
      const track=tracks.find(t=>t.id===decodeURIComponent(pieces[1]));
      if(!track) return;
      const target=decodeURIComponent(pieces[2]);
      const selected=track.lessons.find(l=>l.id===target);
      if(!selected&&target!=='final-project') return;
      active=track;lesson=selected||track.lessons[0];mode=selected?'lesson':'project';unitFilter='';
      $('#lesson-search').value='';
      setView(false);
    } catch {}
  }
  function updateUnitOptions() {
    const select=$('#unit-filter');
    const units=[...new Set(active.lessons.map(lesson=>lesson.unit))];
    if(!units.includes(unitFilter))unitFilter='';
    const options=units.map(unit=>{
      const item=node('option',unit);
      item.value=unit;
      return item;
    });
    const all=node('option','All units'); all.value='';
    select.replaceChildren(all,...options);
    select.value=unitFilter;
  }
  function updateLessonList() {
    const query=$('#lesson-search').value.trim().toLowerCase();
    const list=$('#lesson-list');list.replaceChildren();
    const matches=active.lessons.filter(l=>(!unitFilter||l.unit===unitFilter)&&
      [l.title,l.level,l.unit,l.explanation].some(x=>typeof x==='string'&&x.toLowerCase().includes(query)));
    if(!matches.length) { list.append(node('p','No lessons match that search.','small'));return; }
    const groups=new Map();
    for(const l of matches){
      if(!groups.has(l.unit))groups.set(l.unit,[]);
      groups.get(l.unit).push(l);
    }
    for(const [unit,lessons] of groups){
      const section=node('section',undefined,'unit-group');
      section.append(node('h3',unit,'unit-heading'));
      for(const l of lessons){
        const el=button(undefined,'alt lesson-link',()=>selectLesson(l));
        const complete=state.done.includes(active.id+':'+l.id);
        el.setAttribute('aria-pressed',String(mode==='lesson'&&lesson.id===l.id));
        el.append(node('span',l.title),node('span',complete?'✓':''));
        if(complete)el.setAttribute('aria-label',l.title+', completed');
        section.append(el);
      }
      list.append(section);
    }
  }
  function block(title,child,cls) {
    const section=node('section',undefined,'lesson-block');
    const heading=node('h3',title);
    section.append(heading);
    if(cls)section.classList.add(cls);
    section.append(child);return section;
  }
  function codeBlock(text,cls) {
    const pre=node('pre',undefined,cls);pre.tabIndex=0;pre.append(node('code',text));return pre;
  }
  function add(input) {
    const result=studyModel.addTask(state.tasks,input,id());
    state.tasks=result.tasks;
    if(result.outcome==='duplicate')say('Already on your study plan.');
    else if(result.outcome==='added') {persist();progress();say('Added to your study plan.');}
    else say('Enter a task title. The plan allows up to 1,000 tasks.');
    return result.outcome;
  }
  function readerTitle(text,kicker) {
    const title=node('h2',text);title.id='reading-title';
    return [node('p',kicker,'eyebrow'),title];
  }
  function renderLesson(reader) {
    const lessonKey=key(),completed=state.done.includes(lessonKey);
    reader.append(...readerTitle(lesson.title,active.title+' lesson'));
    const tags=node('div',undefined,'lesson-tags');
    tags.append(node('span',lesson.unit,'pill'),node('span',lesson.level,'level'));
    reader.append(tags,node('p','Lesson '+(active.lessons.indexOf(lesson)+1)+' of '+active.lessons.length,'small lesson-index'));
    const actions=node('div',undefined,'actions');
    const done=button(completed?'Mark as not done':'Mark lesson done','',()=>{
      state.done=studyModel.toggle(state.done,lessonKey,!completed);persist();renderLearn();
      $('#reader').focus();
      say(completed?'Lesson set to not done.':'Lesson completed.');
    });
    const note=button('Add lesson to plan','alt',(e)=>{
      const outcome=add({title:active.title+': '+lesson.title,note:lesson.practice,source:'lesson:'+lessonKey});
      if(outcome!=='invalid'){e.currentTarget.textContent='In my plan';}
    });
    if(state.tasks.some(t=>t.source==='lesson:'+lessonKey))note.textContent='In my plan';
    actions.append(done,note);reader.append(actions);
    const objectives=node('ul',undefined,'lesson-points');
    for(const objective of lesson.objectives)objectives.append(node('li',objective));
    reader.append(block('What you will learn',objectives),block('Explanation',node('p',lesson.explanation,'lesson-prose')));
    const sample=codeBlock(lesson.code);
    const exampleBlock=block('Code example',sample);
    const copy=button('Copy code','alt',async e=>{
      const btn=e.currentTarget;
      try{await navigator.clipboard.writeText(lesson.code);btn.textContent='Copied';say('Code copied.');}
      catch{sample.focus();say('Select the code in the example box and copy it.');}
    });
    const group=node('div',undefined,'actions');group.append(copy);exampleBlock.append(group);
    const walkthrough=node('ol',undefined,'lesson-points');
    for(const step of lesson.steps)walkthrough.append(node('li',step));
    reader.append(exampleBlock,block('Walk through the code',walkthrough),
      block('Expected result',codeBlock(lesson.output,'output')),
      block('Common mistake',node('p',lesson.pitfall),'pitfall'),
      block('Your turn',node('p',lesson.practice),'practice'));
    const answer=node('details',undefined,'answer');
    answer.append(node('summary','Show practice answer'),node('p',lesson.solution,'lesson-prose'));
    reader.append(answer);
    const index=active.lessons.indexOf(lesson), buttons=node('nav',undefined,'lesson-pager actions');
    buttons.setAttribute('aria-label','Lesson navigation');
    if(index>0)buttons.append(button('Previous lesson','alt',()=>selectLesson(active.lessons[index-1])));
    if(index<active.lessons.length-1)buttons.append(button('Next lesson','',()=>selectLesson(active.lessons[index+1])));
    else buttons.append(button('View final project','',showProject));
    reader.append(buttons);
  }
  function showProject() {mode='project';renderLearn();updateAddress();$('#reader').focus();}
  function renderProject(reader) {
    const project=active.project;
    reader.append(...readerTitle(project.title,active.title+' final project'),node('p',project.brief));
    const checklist=node('ul',undefined,'checklist');
    project.checklist.forEach((step,i)=>{
      const id=active.id+':'+i;
      const input=node('input');input.type='checkbox';input.checked=state.checkpoints.includes(id);
      input.addEventListener('change',()=>{state.checkpoints=studyModel.toggle(state.checkpoints,id,input.checked);persist();say('Project checklist updated.');});
      const label=node('label');label.append(input,node('span',step));
      const item=node('li');item.append(label);checklist.append(item);
    });
    reader.append(block('Finish checklist',checklist),block('Stretch goal',node('p',project.stretch),'practice'));
    const row=node('div',undefined,'actions');
    row.append(button('Add final project to plan','alt',e=>{
      const outcome=add({title:active.title+' project: '+project.title,note:project.brief,source:'project:'+active.id});
      if(outcome!=='invalid')e.currentTarget.textContent='In my plan';
    }));
    reader.append(row);
  }
  function renderLearn() {
    if(!active||!lesson)return;
    progress();updateButtons();updateUnitOptions();updateLessonList();
    $('#track-title').textContent=active.title;
    $('#track-description').textContent=active.description;
    $('#project-nav').setAttribute('aria-pressed',String(mode==='project'));
    const reader=$('#reader');reader.replaceChildren();
    if(mode==='project')renderProject(reader);else renderLesson(reader);
  }
  function resetTaskForm() {
    editingTask=null;$('#task-form').reset();$('#task-submit').textContent='Add task';
  }
  function renderTasks() {
    progress();
    $('#task-progress').textContent=state.tasks.filter(t=>!t.done).length+' pending';
    const list=$('#task-list');list.replaceChildren();
    const matches=studyModel.filterTasks(state.tasks,taskFilter);
    if(!matches.length){list.append(node('li','Nothing to show here yet. Add a study task or a lesson to get started.','muted'));return;}
    for(const task of matches){
      const card=node('li',undefined,'task-card'+(task.done?' is-done':''));
      const left=node('div',undefined,'task-copy'),check=node('label',undefined,'task-check');
      const toggle=node('input');toggle.type='checkbox';toggle.checked=task.done;
      toggle.addEventListener('change',()=>{
        const changed=toggle.checked;
        state.tasks=state.tasks.map(t=>t.id===task.id ? {...t,done:changed} : t);
        persist();renderTasks();say(changed?'Task completed.':'Task set to pending.');
      });
      check.append(toggle,node('span',task.title));left.append(check);
      if(task.note)left.append(node('p',task.note,'task-note'));
      const actions=node('div',undefined,'actions');
      const edit=button('Edit','alt',()=>{
        editingTask=task.id;$('#task-title').value=task.title;$('#task-note').value=task.note;
        $('#task-submit').textContent='Save changes';$('#task-title').focus();
      });
      edit.setAttribute('aria-label','Edit '+task.title);
      const del=button('Remove','alt',()=>{
        if(!window.confirm('Remove this task from your plan?'))return;
        state.tasks=state.tasks.filter(t=>t.id!==task.id);if(editingTask===task.id)resetTaskForm();
        persist();renderTasks();say('Task removed.');
      });
      del.setAttribute('aria-label','Remove '+task.title);
      actions.append(edit,del);card.append(left,actions);list.append(card);
    }
  }
  $('#learn-tab').addEventListener('click',()=>{setView(false);renderLearn();});
  $('#plan-tab').addEventListener('click',()=>setView(true));
  $('#lesson-search').addEventListener('input',updateLessonList);
  $('#unit-filter').addEventListener('change',e=>{unitFilter=e.currentTarget.value;updateLessonList();});
  $('#project-nav').addEventListener('click',showProject);
  window.addEventListener('hashchange',()=>{openAddress();renderLearn();});
  $('#task-form').addEventListener('submit',e=>{
    e.preventDefault();
    const input={title:$('#task-title').value,note:$('#task-note').value};
    if(!input.title.trim())return;
    if(editingTask){state.tasks=studyModel.editTask(state.tasks,editingTask,input);persist();say('Task updated.');}
    else if(add(input)==='invalid')return;
    resetTaskForm();renderTasks();$('#task-title').focus();
  });
  $('#task-filters').querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    taskFilter=b.dataset.filter;$('#task-filters').querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',String(el===b)));
    renderTasks();
  }));
  if(active){openAddress();renderLearn();renderTasks();}
  else{ $('#reader').textContent='No study tracks loaded. Open the standalone version or keep all project files together.'; }
})();
