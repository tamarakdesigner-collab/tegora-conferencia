const fs=require('fs');const code=fs.readFileSync('/home/claude/tegora/out/engine.js','utf8');
const E=new Function(code+';return {setWallLen,wallLen};')();
const {setWallLen,wallLen}=E;
const mk=()=>({pts:[[0,0],[0,4643],[8793,4643],[8793,1529],[6644,1529],[6644,0]],wsrc:[null,null,null,null,null,null],items:[],lk:{},wd:[],wt:[0,0,0,0,0,0]});
const L=r=>r.pts.map((_,i)=>Math.round(wallLen(r,i)));
let r=mk();console.log('start',L(r));
console.log(setWallLen(r,0,4777,'laser').ok,L(r),JSON.stringify(r.wsrc));
console.log(setWallLen(r,4,1600,'laser').ok,L(r),JSON.stringify(r.wsrc));
console.log(JSON.stringify(setWallLen(r,2,5000,'manual')),L(r));
