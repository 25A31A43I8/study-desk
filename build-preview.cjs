'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=__dirname,file=name=>fs.readFileSync(path.join(root,name),'utf8');
const ctx={window:{STUDY_TRACKS:[]}};
for(const name of ['c-cpp','java-python','web','js-sql'])vm.runInNewContext(file('tracks/'+name+'.js'),ctx);
let html=file('index.html')
  .replace('<link rel="stylesheet" href="styles.css">','<style>\n'+file('styles.css')+'\n</style>')
  .replace(/\s*<script>window\.STUDY_TRACKS = \[\];<\/script>/,'')
  .replace(/\s*<script src="[^"]+" defer><\/script>/g,'');
const data=JSON.stringify(ctx.window.STUDY_TRACKS).replace(/</g,'\\u003c');
const scripts=[('window.STUDY_TRACKS='+data+';'),file('model.js'),file('app.js')].map(s=>'<script>\n'+s.replace(/<\/script/gi,'<\\/script')+'\n</script>').join('\n');
html=html.replace('</body>',()=>scripts+'\n</body>');
fs.writeFileSync(process.argv[2] || 'Study Desk.html',html);
