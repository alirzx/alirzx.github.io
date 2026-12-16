// Run from the repository root: node _tests/typed-hero.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const js=fs.readFileSync('assets/js/main.js','utf8');
const block=js.slice(js.indexOf('  const selectTyped'),js.indexOf('\n\n  /**\n   * Initiate Pure Counter'));
const home=fs.readFileSync('index.html','utf8');
const titles=home.match(/data-typed-items="([^"]+)"/)[1].replaceAll('&amp;','&').split('|');
const vendor=fs.readFileSync('assets/vendor/typed.js/typed.umd.js','utf8');
function run({old=false,reduced=false,available=true}={}) {
 let elapsed=0, queue=[],seen=[],schedule=[];
 const el={tagName:'SPAN',dataset:{typedItems:titles.join('|'),typedSeparator:'|'},getAttribute(){return null},parentNode:{insertBefore(){}},nextSibling:null};
 let content=titles[0];
 for(const prop of ['textContent','innerHTML'])Object.defineProperty(el,prop,{get:()=>content,set:t=>{content=t;seen.push({t,when:elapsed});}});
 const makeNode=()=>({setAttribute(){},classList:{add(){},remove(){}},appendChild(){}});
 const doc={querySelector:s=>s==='.typed'?el:null,createElement:makeNode,head:makeNode(),body:makeNode(),createTextNode:()=>({})};
 const ctx=vm.createContext({document:doc,window:{matchMedia:()=>({matches:reduced})},setTimeout:(fn,d=0)=>{queue.push({fn,d});schedule.push(d);return queue.length},clearTimeout:()=>{}});
 if(available)vm.runInContext(vendor,ctx);
 if(old){
  ctx.el=el;ctx.titles=titles;
  el.textContent='';
  vm.runInContext('new Typed(el,{strings:titles,showCursor:false,autoInsertCss:false,loop:true,typeSpeed:55,backSpeed:32,backDelay:1200,smartBackspace:false});',ctx);
 }else vm.runInContext(block,ctx);
 for(let i=0;i<4000&&queue.length;i++){const {fn,d}=queue.shift();elapsed+=d;fn()}
 return {seen,schedule,content};
}
const broken=run({old:true});
const fixed=run();
for(const title of titles){
 const amp=title.indexOf('&');
 assert.ok(amp>=0);
 const brokenFull=broken.seen.findIndex(x=>x.t===title);
 assert.ok(brokenFull>=0);
 assert.ok(!broken.seen.slice(0,brokenFull).some(x=>x.t===title.slice(0,amp+2)),'old HTML parser should skip characters during typing');
 const steps=fixed.seen.map(x=>x.t);
 const start=steps.indexOf(title.slice(0,amp+2));
 assert.ok(start>=0,title);
 for(let j=amp+2;j<=title.length;j++) assert.equal(steps[start+j-(amp+2)],title.slice(0,j),title);
 assert.ok(fixed.seen.some(x=>x.t===title),title);
}
assert.ok(fixed.schedule.includes(1950),'hold duration');
const order = fixed.seen.map(x=>x.t).filter(x=>titles.includes(x)).filter((x,i,a)=>x!==a[i-1]);
assert.deepEqual(order.slice(0,5),[...titles,titles[0]],'loop cycles');
for(const opts of [{reduced:true},{available:false}]){
 const fallback=run(opts);
 assert.equal(fallback.content,titles[0]);assert.equal(fallback.schedule.length,0);
}
console.log('Reproduced skipped characters with the original Typed HTML parser. Verified all four titles through each ampersand, full-title hold, loop, and static fallbacks.');
