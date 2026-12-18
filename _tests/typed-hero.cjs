// Run from the repository root: node _tests/typed-hero.cjs
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const js=fs.readFileSync('assets/js/main.js','utf8');
const block=js.slice(js.indexOf('  const selectTyped'),js.indexOf('\n\n  /**\n   * Initiate Pure Counter'));
const home=fs.readFileSync('index.html','utf8');
const titles=home.match(/data-typed-items="([^"]+)"/)[1].replaceAll('&amp;','&').split('|');
const vendor=fs.readFileSync('assets/vendor/typed.js/typed.umd.js','utf8');
function run({reduced=false,available=true}={}) {
 let elapsed=0, queue=[],seen=[],schedule=[];
 const el={tagName:'SPAN',dataset:{typedItems:titles.join('|'),typedSeparator:'|'},getAttribute(){return null},parentNode:{insertBefore(){}},nextSibling:null};
 let content=titles[0];
 for(const prop of ['textContent','innerHTML'])Object.defineProperty(el,prop,{get:()=>content,set:t=>{content=t;seen.push({t,when:elapsed});}});
 const makeNode=()=>({setAttribute(){},classList:{add(){},remove(){}},appendChild(){}});
 const doc={querySelector:s=>s==='.typed'?el:null,createElement:makeNode,head:makeNode(),body:makeNode(),createTextNode:()=>({})};
 const ctx=vm.createContext({document:doc,window:{matchMedia:()=>({matches:reduced})},setTimeout:(fn,d=0)=>{queue.push({fn,d});schedule.push(d);return queue.length},clearTimeout:()=>{}});
 if(available)vm.runInContext(vendor,ctx);
 vm.runInContext(block,ctx);
 for(let i=0;i<4000&&queue.length;i++){const {fn,d}=queue.shift();elapsed+=d;fn()}
 return {seen,schedule,content};
}
const fixed=run();
const steps=fixed.seen.map(x=>x.t);
for(const title of titles){
 const start=steps.indexOf(title.slice(0,1));
 let complete=false;
 for(let i=start;i>=0&&i<steps.length;i++){
  if(steps[i]===title && Array.from({length:title.length},(_,j)=>title.slice(0,j+1))
    .every((prefix,j)=>steps[i-title.length+1+j]===prefix)){complete=true;break;}
 }
 assert.ok(complete,'Types every character in '+title);
}
assert.ok(fixed.schedule.includes(950),'title hold');
assert.match(block,/typeSpeed: 40,\s*backSpeed: 19,\s*backDelay: 950,/);
const order = steps.filter(x=>titles.includes(x)).filter((x,i,a)=>x!==a[i-1]);
assert.deepEqual(order.slice(0,titles.length+1),[...titles,titles[0]],'loop cycles');
for(const opts of [{reduced:true},{available:false}]){
 const fallback=run(opts);
 assert.equal(fallback.content,titles[0]);assert.equal(fallback.schedule.length,0);
}
console.log('Verified all rotating titles, 40/19 ms typing and erasing settings, the 950 ms hold, and static fallbacks.');
