const fs=require('node:fs'),assert=require('node:assert/strict')
const html=fs.readFileSync(__dirname+'/tension.html','utf8')
const [,dsp,ui]=html.split(/<script[^>]*>/).map(s=>s.split('</script>')[0])
let Processor,engine,rate
function setup(sampleRate){
 rate=sampleRate
 new Function('sampleRate','AudioWorkletProcessor','registerProcessor',dsp)(rate,class{constructor(){this.port={postMessage(){}}}},(_,c)=>Processor=c)
 engine=new Processor()
}
function message(data){engine.port.onmessage({data})}
const L=new Float32Array(128),R=new Float32Array(128)
function block(){engine.process([],[[L,R]])}
const params=[.06,.85,.66,0,.89,.28,.35,.55],freq=Array.from({length:8},(_,i)=>110*2**(i/12))
for(let sr of [44100,48000,96000]){
 setup(sr);message({params,patch:[],freq});block();assert(!L.some(Boolean))
 message({key:0,value:1,hit:true});message({key:0,value:0})
 let peak=0,sep=0
 for(let i=0;i<sr/128*.12;i++){
  block()
  for(let j=0;j<128;j++){peak=Math.max(peak,Math.abs(L[j]));sep+=Math.abs(L[j]-R[j])}
 }
 assert(peak>.02&&peak<.85&&sep>1)
 assert(engine.s.slice(1).every(a=>a.buf.some(Boolean)))
 message({fx:[1,1,0,0]})
 for(let i=0;i<8;i++)message({key:i,value:1,hit:true})
 message({params:Array(8).fill(1),freq,patch:[[0,0,-.4],[3,3,.5],[2,6,.2]]})
 const start=performance.now()
 for(let i=0;i<sr*6/128;i++){
  block()
  for(let j=0;j<128;j++)assert(Math.abs(L[j])<=.841&&Math.abs(R[j])<=.841)
 }
 console.log(sr,'6s stress ms',Math.round(performance.now()-start),'strike peak',peak.toFixed(4))
 message({fx:[0,0,1,0]})
 let trace=[]
 // Freeze controls for periodicity check
 message({params,freq,patch:[]})
 for(let i=0;i<sr/128;i++){block();trace.push(...L)}
 let n=engine.n
 assert(trace.slice(-n).some(x=>Math.abs(x)>.001))
 for(let i=trace.length-n;i<trace.length;i++)assert(Math.abs(trace[i]-trace[i-n])<1e-6)
 message({kill:true});block();assert(!L.some(Boolean)&&!R.some(Boolean))
}
// Interface contract tests with a small DOM and worklet host double.
class Element {
 constructor(){this.children=[];this.value='55';this.classList={toggle(){}};this.nextElementSibling={}}
 set selectedIndex(i){this.value=String(i)}
 add(o){this.children.push(o)}
 append(o){this.children.push(o)}
 set innerHTML(s){this.children=Array.from(s.matchAll(/<(span|input|select)\b/g),()=>new Element())}
 querySelector(){return this.children[0]}
 querySelectorAll(){return this.children}
 setPointerCapture(){}
 getBoundingClientRect(){return {left:0,top:0,width:800,height:300}}
 getContext(){return new Proxy({},{get:()=>()=>{}})}
}
let el={},events={},window={},document={getElementById:id=>el[id]??=new Element(),querySelector:()=>new Element(),querySelectorAll:()=>[],createElement:()=>new Element(),addEventListener:(k,f)=>events[k]=f}
setup(48000)
class Context{sampleRate=rate;audioWorklet={addModule(){}};resume(){}}
class Worklet{port={postMessage:message};connect(){engine.port.postMessage=data=>this.port.onmessage({data:structuredClone(data)})}}
const api=new Function('window','document','Option','AudioContext','AudioWorkletNode','ResizeObserver',ui+';return {arm,held,effects}')(
 window,document,class{},Context,Worklet,class{observe(){}})
async function check(){
 const down=code=>window.onkeydown({code,preventDefault(){}})
 down('Digit1');window.onkeyup({code:'Digit1'});await api.arm()
 assert(engine.s[0].burst>0&&engine.s[0].touch===0)
 for(let i=0;i<4;i++){
  el.body.value=i;document.oninput({target:el.body});assert(engine.cfg.params.every(Number.isFinite))
  for(let k=1;k<=8;k++)down('Digit'+k)
  down('KeyJ');down('KeyK');assert.equal(api.held.size,8);assert(engine.fx[0]&&engine.fx[1])
  for(let j=0;j<200;j++)block()
  assert(L.some(x=>Math.abs(x)>.001))
  window.onblur();assert.equal(api.held.size+api.effects.size,0)
 }
 down('Escape');await el.rec.onclick()
 el.bed.onpointerdown({pointerId:7,clientX:10,clientY:30})
 el.bed.onpointermove({pointerId:7,clientX:790,clientY:30})
 assert(engine.s.every(a=>a.burst>0));events.pointerup({pointerId:7})
 assert(engine.s.every(a=>!a.touch))
 for(let i=0;i<400;i++)block()
 await el.rec.onclick()
 const wav=Buffer.from(await (await fetch(el.take.href)).arrayBuffer())
 assert.equal(wav.length,44+400*128*4);assert.equal(wav.readUInt32LE(24),48000)
 assert(wav.subarray(44).some(Boolean));console.log('Interaction + WAV OK',wav.length)
}
check().catch(e=>{console.error(e);process.exitCode=1})
