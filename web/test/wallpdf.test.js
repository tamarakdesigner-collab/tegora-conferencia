const fs=require('fs');const code=fs.readFileSync('/home/claude/tegora/out/engine.js','utf8');
const E=new Function(code+';return {newRoom,makeItem,projOf,newClient,buildPdf};')();
const r=E.newRoom('Living',5000,3000,2550);
const it=E.makeItem('tomada',0,r);it.u=830;it.z=665;it.src='laser';r.items.push(it);
const c=E.newClient({nome:'Teste'});c.rooms=[r];
const b=E.buildPdf(E.projOf(c,'mm',[r]),{},{wall:0});fs.writeFileSync('/home/claude/tegora/out/p5.pdf',b);console.log(b.length);
