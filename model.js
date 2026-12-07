'use strict';
const studyModel = (() => {
  const key = 'study-desk-v1';
  const tidy = (value, limit) => typeof value === 'string' ? value.trim().slice(0,limit) : '';
  const strings = (input) => Array.isArray(input) ? [...new Set(input.filter(v => typeof v === 'string' && v.length <= 180))].slice(0,3000) : [];
  function restore(raw) {
    let data;
    try { data = JSON.parse(raw); } catch { data = null; }
    if (!data || typeof data !== 'object') data = {};
    const tasks = Array.isArray(data.tasks) ? data.tasks.slice(0,1000).map(item => ({
      id:tidy(item?.id,100), title:tidy(item?.title,120), note:tidy(item?.note,1000),
      source:tidy(item?.source,180), done:item?.done===true
    })).filter(item => item.id && item.title) : [];
    return {done:strings(data.done), checkpoints:strings(data.checkpoints), tasks,
      lastTrack:tidy(data.lastTrack,70), lastLesson:tidy(data.lastLesson,100)};
  }
  function toggle(items,id,on) {
    return on ? (items.includes(id) ? items : [...items,id]) : items.filter(item=>item!==id);
  }
  function addTask(tasks,input,id) {
    const title=tidy(input.title,120), source=tidy(input.source,180);
    if (!title || tasks.length>=1000) return {tasks, outcome:'invalid'};
    if (source && tasks.some(t=>t.source===source)) return {tasks,outcome:'duplicate'};
    return {tasks:[{id,title,note:tidy(input.note,1000),source,done:false},...tasks],outcome:'added'};
  }
  function editTask(tasks,id,input) {
    const title=tidy(input.title,120);
    if (!title) return tasks;
    return tasks.map(t=>t.id===id ? {...t,title,note:tidy(input.note,1000)} : t);
  }
  function filterTasks(tasks,scope) {
    return tasks.filter(t=>scope==='all'|| t.done===(scope==='done'));
  }
  function progress(tracks,done) {
    const ids=tracks.flatMap(track=>track.lessons.map(lesson=>track.id+':'+lesson.id));
    const finished = new Set(done);
    return {total:ids.length,completed:ids.filter(id=>finished.has(id)).length};
  }
  return {key,restore,toggle,addTask,editTask,filterTasks,progress};
})();
if(typeof module!=='undefined') module.exports=studyModel;
