'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const test=require('node:test');
const vm=require('node:vm');
const model=require('./model.js');
const trackFiles=['c-cpp.js','java-python.js','web.js','js-sql.js'];
const ctx={window:{STUDY_TRACKS:[]}};
for(const file of trackFiles)vm.runInNewContext(fs.readFileSync(path.join(__dirname,'tracks',file),'utf8'),ctx,{filename:file});
const tracks=ctx.window.STUDY_TRACKS;
const total=tracks.reduce((n,t)=>n+t.lessons.length,0);
test('eight tracks, unique lessons, complete lesson fields and projects',()=>{
  assert.equal(tracks.length,8);
  assert.equal(new Set(tracks.map(t=>t.id)).size,8);
  assert.ok(total>=101);
  for(const track of tracks){
    assert.ok(track.title && track.description && track.lessons.length>=12);
    assert.ok(new Set(track.lessons.map(l=>l.unit)).size>=3);
    assert.equal(new Set(track.lessons.map(l=>l.id)).size,track.lessons.length);
    for(const lesson of track.lessons){
      assert.ok(lesson.title&&lesson.explanation&&lesson.code&&lesson.output&&lesson.practice);
      assert.ok(['Beginner','Intermediate','Advanced'].includes(lesson.level));
      assert.ok(typeof lesson.unit==='string' && lesson.unit.trim(),track.title+': '+lesson.title);
      assert.ok(lesson.objectives.length>=2 && lesson.objectives.every(x=>typeof x==='string'&&x.trim().length>=8));
      assert.ok(lesson.steps.length>=3 && lesson.steps.every(x=>typeof x==='string'&&x.trim().length>=15));
      assert.ok(lesson.pitfall.trim().length>=25 && lesson.solution.trim().length>=20);
    }
    assert.ok(track.project.title&&track.project.brief&&track.project.stretch);
    assert.ok(track.project.checklist.length>=3);
  }
});
test('invalid saved data opens a usable empty plan',()=>{
  assert.deepEqual(model.restore('invalid'),{done:[],checkpoints:[],tasks:[],lastTrack:'',lastLesson:''});
  assert.deepEqual(model.restore('{"tasks":[null,{},{"id":"1","title":"   "}]}').tasks,[]);
});
test('progress and checklist survive serialization without double-counting',()=>{
  const first=tracks[0].id+':'+tracks[0].lessons[0].id;
  const done=model.toggle(model.toggle([],first,true),first,true);
  const state=model.restore(JSON.stringify({done:[...done,'missing'],checkpoints:['c:1']}));
  assert.deepEqual(model.progress(tracks,state.done),{total,completed:1});
  assert.deepEqual(state.checkpoints,['c:1']);
  assert.deepEqual(model.toggle(state.done,first,false),['missing']);
});
test('task add, duplicate protection, edit, complete and filter',()=>{
  const input={title:'  Revise interfaces  ',note:'Try two examples',source:'lesson:java:interfaces'};
  const result=model.addTask([],input,'1');assert.equal(result.outcome,'added');
  assert.equal(result.tasks[0].title,'Revise interfaces');
  assert.equal(model.addTask(result.tasks,input,'2').outcome,'duplicate');
  const edited=model.editTask(result.tasks,'1',{title:'Review Java',note:'Ten minutes'});
  assert.equal(edited[0].title,'Review Java');assert.equal(edited[0].note,'Ten minutes');
  const state=model.restore(JSON.stringify({tasks:edited.map(t=>({...t,done:true}))}));
  assert.equal(model.filterTasks(state.tasks,'done').length,1);
  assert.equal(model.filterTasks(state.tasks,'pending').length,0);
});
