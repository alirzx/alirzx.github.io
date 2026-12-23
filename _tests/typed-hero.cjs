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

// Exercise the actual bundled Typed.js lifecycle, including rapid presses.
function runPauseControl() {
 const timers=new Map();let id=0,content=titles[0];
 const listeners=new Map(), attrs=new Map(), iconPause={},iconPlay={};
 const btn={
  hidden:true,
  querySelector:s=>s.includes('pause')?iconPause:iconPlay,
  addEventListener:(type,fn)=>listeners.set(type,fn),
  setAttribute:(name,value)=>attrs.set(name,value),
 };
 const motion={matches:false,addEventListener:(type,fn)=>listeners.set('motion:'+type,fn)};
 const el={tagName:'SPAN',dataset:{typedItems:titles.join('|'),typedSeparator:'|'},getAttribute(){return null},parentNode:{insertBefore(){}},nextSibling:null};
 for(const prop of ['textContent','innerHTML'])Object.defineProperty(el,prop,{get:()=>content,set:t=>{content=t}});
 const makeNode=()=>({setAttribute(){},classList:{add(){},remove(){}},appendChild(){}});
 const doc={querySelector:s=>s==='.typed'?el:s==='[data-hero-typing-toggle]'?btn:null,createElement:makeNode,head:makeNode(),body:makeNode(),createTextNode:()=>({})};
 const clear=t=>timers.delete(t);
 const ctx=vm.createContext({document:doc,window:{matchMedia:()=>motion},setTimeout:(fn,d=0)=>{timers.set(++id,{fn,d});return id},clearTimeout:clear,clearInterval:clear});
 vm.runInContext(vendor,ctx);vm.runInContext(block,ctx);
 const step=()=>{assert.equal(timers.size,1,'one active Typed.js timer');const [key,{fn}]=timers.entries().next().value;timers.delete(key);fn()};
 const click=()=>listeners.get('click')();
 assert.equal(btn.hidden,false);
 assert.equal(attrs.get('aria-label'),'Pause typing animation');
 click(); // Pause before the initial character arrives.
 assert.equal(timers.size,0);
 assert.equal(content,titles[0]);
 assert.equal(attrs.get('aria-label'),'Resume typing animation');
 assert.equal(iconPause.hidden,true);
 assert.equal(iconPlay.hidden,false);
 click();step();step();
 click();assert.equal(timers.size,0);assert.ok(titles.includes(content),'full title while paused');
 click();step();click();assert.equal(timers.size,0,'rapid toggle leaves no stale timer');
 click();
 motion.matches=true;listeners.get('motion:change')();
 assert.equal(timers.size,0);
 assert.equal(btn.hidden,true);
 assert.ok(titles.includes(content));
 motion.matches=false;listeners.get('motion:change')();
 assert.equal(timers.size,1);
 assert.equal(btn.hidden,false);
 assert.equal(attrs.get('aria-label'),'Pause typing animation');
}
runPauseControl();
assert.match(home, /data-hero-typing-toggle[\s\S]*?aria-label="Pause typing animation"[^>]+hidden/);
assert.match(fs.readFileSync('assets/css/home.css','utf8'), /\.hero-typing-toggle:focus-visible/);
console.log('Verified pause/resume, quick toggles, cursor cleanup, and reduced-motion changes.');
