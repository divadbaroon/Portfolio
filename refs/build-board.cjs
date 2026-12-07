const fs=require('fs');
const candidates=JSON.parse(fs.readFileSync('refs/candidates.json'));
const notes=JSON.parse(fs.readFileSync('refs/notes.json'));
const data=candidates.map(r=>{const evidence=JSON.parse(fs.readFileSync('refs/evidence/'+r.id+'.json'));const capture={...evidence.capture};delete capture.text;return {...evidence,capture,...notes[r.id]}});
fs.writeFileSync('refs/data.json',JSON.stringify(data,null,2));
fs.writeFileSync('refs/index.html',fs.readFileSync('refs/board-template.html','utf8').replace('__REFERENCE_DATA__',JSON.stringify(data).replace(/</g,'\\u003c')));
console.log(data.length+' references; '+data.filter(r=>r.sourceRepository).length+' official-source replays.');
