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
  let inBook=false;
  const themes={
    java:['Jv','Objects & interfaces','#7a352d','#fcdfbd'],
    python:['Py','Code in notebooks','#234b40','#edcf7a'],
    c:['C','Memory & systems','#243c63','#cadcfa'],
    cpp:['C++','Types & algorithms','#343368','#d7d3ff'],
    html:['<>','The structure of the web','#913c2b','#f9d5b6'],
    css:['{ }','Layouts & visual design','#663658','#f6cfea'],
    javascript:['JS','An interactive web','#533e15','#ffde76'],
    sql:['SQL','Think in tables','#1e5060','#bce8ef']
  };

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
    $('.hero').hidden=plan||inBook;
    if(plan) renderTasks();
  }
  function address(hash) { if(window.location.hash!==hash)window.history.pushState(null,'',hash); }
  function goTo(el,smooth=false) { if(!el)return;if(!el.hasAttribute('tabindex'))el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView?.({behavior:smooth&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches?'smooth':'auto',block:'start'}); }
  function showLibrary() { inBook=false;setView(false);address('#library');renderLearn();goTo($('#intro-title')); }
  function selectTrack(track,resume=false) {
    active=track;lesson=(resume&&track.lessons.find(l=>l.id===state.lastLesson))||track.lessons[0];mode='lesson';unitFilter='';inBook=true;
    $('#lesson-search').value='';
    if(resume) selectLesson(lesson,true);
    else { address('#book/'+track.id);renderLearn();goTo($('#book-title')); }
  }
  function selectLesson(value,rebuild=false) {
    lesson=value;mode='lesson';state.lastTrack=active.id;state.lastLesson=value.id;
    persist();address('#learn/'+active.id+'/'+value.id);
    if(rebuild)renderLearn();else updateLessonList();
    goTo(document.getElementById('lesson-'+value.id),!rebuild);
  }
  function updateButtons() {
    const list=$('#tracks');list.replaceChildren();
    for(const [i,track] of tracks.entries()) {
      const count=track.lessons.filter(l=>state.done.includes(track.id+':'+l.id)).length;
      const [symbol,subtitle,ink,accent]=themes[track.id];
      const tile=button(undefined,'book-cover',()=>selectTrack(track));
      tile.style.setProperty('--ink',ink);tile.style.setProperty('--accent',accent);
      tile.append(node('span','VOL. '+String(i+1).padStart(2,'0'),'book-vol'),node('span',symbol,'book-symbol'),node('strong',track.title),node('span',subtitle,'book-subtitle'),node('small',count+' / '+track.lessons.length+' read'));
      list.append(tile);
    }
    const saved=tracks.find(t=>t.id===state.lastTrack);
    if(saved)list.after(mastResume(saved));else $('#resume')?.remove();
  }
  function mastResume(saved) {
    const previous=$('#resume');previous?.remove();
    const row=node('div',undefined,'resume-row');row.id='resume';
    row.append(button('Continue reading '+saved.title,'alt',()=>selectTrack(saved,true)));return row;
  }
  function openAddress() {
    const hash=window.location.hash;
    const pieces=hash.match(/^#(?:book|learn)\/([^/]+)(?:\/([^/]+))?$/);
    inBook=false;
    if(!pieces)return null;
    const track=tracks.find(t=>t.id===pieces[1]);
    if(!track)return null;
    const target=pieces[2], selected=track.lessons.find(l=>l.id===target);
    active=track;lesson=selected||track.lessons[0];mode=target==='final-project'?'project':'lesson';unitFilter='';inBook=true;
    $('#lesson-search').value='';setView(false);
    return target==='final-project'?'final-project':selected?'lesson-'+selected.id:'book-title';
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
  function resultBlock(content) {
    const rows=content.trim().split('\n').map(row=>row.split('|'));
    if(active.id!=='sql'||rows[0].length<2||!rows.every(row=>row.length===rows[0].length))return codeBlock(content,'output');
    const scroller=node('div',undefined,'table-scroll'),table=node('table',undefined,'result-table'),head=node('thead'),labels=node('tr'),body=node('tbody');
    rows[0].forEach((_,i)=>{const column=node('th','Column '+(i+1));column.scope='col';labels.append(column);});
    head.append(labels);
    rows.forEach(row=>{const tr=node('tr');row.forEach(value=>tr.append(node('td',value)));body.append(tr);});
    table.append(head,body);scroller.append(table);return scroller;
  }
  function renderLesson(reader,lesson) {
    const lessonKey=active.id+':'+lesson.id;
    reader.append(node('p',active.title+' lesson','eyebrow'),node('h3',lesson.title,'lesson-title'));
    const tags=node('div',undefined,'lesson-tags');
    tags.append(node('span',lesson.unit,'pill'),node('span',lesson.level,'level'));
    reader.append(tags,node('p','Lesson '+(active.lessons.indexOf(lesson)+1)+' of '+active.lessons.length,'small lesson-index'));
    const actions=node('div',undefined,'actions');
    const done=button(state.done.includes(lessonKey)?'Mark as not done':'Mark lesson done','',e=>{
      const completed=state.done.includes(lessonKey);
      state.done=studyModel.toggle(state.done,lessonKey,!completed);
      state.lastTrack=active.id;state.lastLesson=lesson.id;persist();progress();updateLessonList();
      e.currentTarget.textContent=completed?'Mark lesson done':'Mark as not done';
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
    if(active.id==='java'&&lesson.id==='interfaces') {
      const diagram=node('div',undefined,'object-diagram');
      diagram.append(node('strong','Interface'),node('span','← implemented by'),node('strong','Class'));
      reader.append(block('How the pieces fit',diagram));
    }
    const sample=codeBlock(lesson.code,active.id==='python'?'notebook-cell':undefined);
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
      block('Expected result',resultBlock(lesson.output)),
      block('Common mistake',node('p',lesson.pitfall),'pitfall'),
      block('Your turn',node('p',lesson.practice),'practice'));
    const answer=node('details',undefined,'answer');
    answer.append(node('summary','Show practice answer'),node('p',lesson.solution,'lesson-prose'));
    reader.append(answer);
  }
  function showProject() { mode='project'; address('#learn/'+active.id+'/final-project'); goTo($('#final-project'),true); }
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
    progress();
    $('.hero').hidden=inBook;
    $('.section-head').hidden=inBook;
    $('#tracks').hidden=inBook;
    $('.workspace').hidden=!inBook;
    if(!inBook){updateButtons();return;}
    $('#resume')?.remove();
    updateUnitOptions();updateLessonList();
    $('#track-title').textContent=active.title;
    $('#track-description').textContent='';
    const reader=$('#reader');reader.replaceChildren();
    const mast=$('#book-mast'),[symbol,subtitle,ink,accent]=themes[active.id];
    mast.style.setProperty('--ink',ink);mast.style.setProperty('--accent',accent);document.documentElement.style.setProperty('--reader-ink',ink);
    const title=node('h1',active.title);title.id='book-title';title.tabIndex=-1;
    const info=node('div');info.append(node('p','STUDY DESK TEXTBOOKS / '+subtitle,'eyebrow'),title,node('p',active.description));
    mast.replaceChildren(button('← All books','back-book',showLibrary),info,node('span',symbol,'mast-glyph'));
    const units=new Map();
    for(const l of active.lessons){if(!units.has(l.unit))units.set(l.unit,[]);units.get(l.unit).push(l);}
    let chapter=0;
    for(const [title,lessons] of units) {
      const unit=node('section',undefined,'chapter');
      const header=node('header',undefined,'chapter-head');
      header.append(node('p','CHAPTER '+String(++chapter).padStart(2,'0'),'eyebrow'),node('h2',title));
      unit.append(header);
      for(const l of lessons){const entry=node('article',undefined,'textbook-lesson');entry.id='lesson-'+l.id;entry.tabIndex=-1;renderLesson(entry,l);unit.append(entry);}
      reader.append(unit);
    }
    const project=node('section',undefined,'chapter book-project');project.id='final-project';project.tabIndex=-1;renderProject(project);reader.append(project);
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
  $('#learn-tab').addEventListener('click',showLibrary);
  $('#plan-tab').addEventListener('click',()=>setView(true));
  $('#lesson-search').addEventListener('input',updateLessonList);
  $('#unit-filter').addEventListener('change',e=>{unitFilter=e.currentTarget.value;updateLessonList();});
  $('#project-nav').addEventListener('click',showProject);
  function navigate(){const target=openAddress();setView(false);renderLearn();if(target)goTo(document.getElementById(target));}
  window.addEventListener('hashchange',navigate);
  let bookmarkTimer;
  window.addEventListener('scroll',()=>{
    if(!inBook||$('#learn-view').hidden)return;
    clearTimeout(bookmarkTimer);
    const trackAtScroll=active.id;
    bookmarkTimer=setTimeout(()=>{
      if(!inBook||$('#learn-view').hidden||active.id!==trackAtScroll)return;
      const entries=[...document.querySelectorAll('.textbook-lesson')];
      const visible=entries.find(el=>{const rect=el.getBoundingClientRect();return rect.top<=150&&rect.bottom>150;});
      if(visible&&(state.lastTrack!==active.id||state.lastLesson!==visible.id.slice(7))){
        state.lastTrack=active.id;state.lastLesson=visible.id.slice(7);persist();
      }
    },200);
  },{passive:true});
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
  if(active){navigate();renderTasks();}
  else{ $('#reader').textContent='No study tracks loaded. Open the standalone version or keep all project files together.'; }
})();
