const {chromium}=require('playwright');
(async()=>{
const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:420,height:860}});const p=await ctx.newPage();
const errs=[];p.on('pageerror',e=>errs.push('PAGEERR '+e.message));
await p.goto('file:///home/claude/tegora/out/index.html');await p.waitForTimeout(400);
await p.click('button[data-act=clientForm]');await p.fill('[data-f=nome]','T');await p.click('button[data-act=clientNew]');await p.waitForTimeout(150);
await p.fill('#roomNames','Sala');await p.click('button[data-act=roomsCreate]');await p.waitForTimeout(150);
await p.click('button[data-act=roomOpen][data-i="0"]');await p.waitForTimeout(250);
const bb=await p.locator('#stage').boundingBox();const X=f=>bb.x+bb.width*f,Y=f=>bb.y+bb.height*f;
// sala com chanfro 45 no canto sup direito
const d=90/bb.width,e=90/bb.height;const path=[[.2,.1],[.8,.1],[.8,.28],[.8-d,.28+e],[.2,.28+e],[.2,.1]];
await p.mouse.move(X(.2),Y(.1));await p.mouse.down();
for(let i=1;i<path.length;i++)for(let t=1;t<=8;t++){const a=path[i-1],c=path[i];await p.mouse.move(X(a[0]+(c[0]-a[0])*t/8),Y(a[1]+(c[1]-a[1])*t/8));}
await p.mouse.up();await p.waitForTimeout(300);if(await p.locator('button[data-act=traceDone]').count())await p.click('button[data-act=traceDone]');await p.waitForTimeout(400);
const ang=()=>p.evaluate(()=>R().pts.map((_,i)=>Math.round(vertexAngle(R(),i))));
console.log('pts',await p.evaluate(()=>JSON.stringify(R().pts)),'angles',await ang());
// incluir vertice na parede selecionada
await p.click('button[data-act=vertexAdd]');await p.waitForTimeout(300);
console.log('after add',await p.evaluate(()=>R().pts.length),'sel',await p.evaluate(()=>UI.selCorner));
// editar angulo do vertice selecionado
const inp=p.locator('input[data-act=vAngle]');console.log('angle field',await inp.inputValue());
await p.screenshot({path:'out/a1.png'});
// segurar bolinha 0 e mover so ela
const c0=await p.locator('[data-id="c:0"]').boundingBox();
console.log('hit',await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);const h=e&&e.closest('[data-id]');return h&&h.getAttribute('data-id')},[c0.x+c0.width/2,c0.y+c0.height/2]));const before=await p.evaluate(()=>JSON.stringify(R().pts));
await p.mouse.move(c0.x+c0.width/2,c0.y+c0.height/2);await p.mouse.down();await p.waitForTimeout(700);console.log('kind',await p.evaluate(()=>[drag&&drag.kind,document.querySelector('.toast,#toast')?.textContent]));await p.mouse.move(c0.x+c0.width/2+30,c0.y+c0.height/2+20,{steps:6});await p.mouse.up();await p.waitForTimeout(300);
const after=await p.evaluate(()=>JSON.stringify(R().pts));
const a=JSON.parse(before),b2=JSON.parse(after);console.log(before,after);console.log('changed vertices',a.map((q,i)=>q[0]!==b2[i][0]||q[1]!==b2[i][1]?i:-1).filter(i=>i>=0));
// segurar parede e mover
const wb=await p.locator('[data-id="w:2"]').boundingBox();
console.log('wb',JSON.stringify(wb),await p.evaluate(([x,y])=>{const e=document.elementFromPoint(x,y);const h=e&&e.closest('[data-id]');return h&&h.getAttribute('data-id')+'/'+e.tagName},[wb.x+wb.width/2,wb.y+wb.height/2]));const b3=await p.evaluate(()=>JSON.stringify(R().pts));
await p.mouse.move(wb.x+wb.width/2,wb.y+wb.height/2);await p.mouse.down();await p.waitForTimeout(700);await p.mouse.move(wb.x+wb.width/2-30,wb.y+wb.height/2,{steps:6});await p.mouse.up();await p.waitForTimeout(300);
const a3=await p.evaluate(()=>JSON.stringify(R().pts));console.log('wall moved',b3!==a3);
await p.screenshot({path:'out/a2.png'});
console.log(errs.length?errs:'no errors');await b.close();})();
