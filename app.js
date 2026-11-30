(function(){
'use strict';
const $=s=>document.querySelector(s);
const E=window.Engine;
const LS={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};

const CATS=[
 {e:'🌐',n:'مواقع وتطبيقات ويب',i:['متجر إلكتروني بسلة مشتريات ودفع تجريبي','موقع شخصي لمصور بمعرض صور','تطبيق ملاحظات بمزامنة محلية وبحث','لوحة تحكم مبيعات برسوم بيانية']},
 {e:'🎮',n:'ألعاب',i:['لعبة ذاكرة بالكروت بمستويات صعوبة','لعبة ثعبان بالنقاط وأفضل نتيجة','لعبة منصات 2D بسيطة','لعبة اكس او ضد الكمبيوتر']},
 {e:'📱',n:'تطبيقات موبايل',i:['تطبيق Flutter لتتبع العادات اليومية','تطبيق Kotlin للأندرويد لقائمة مهام','تطبيق SwiftUI لحاسبة بقشيش','تطبيق React Native لمتابعة المصاريف']},
 {e:'🖥️',n:'سطح المكتب',i:['برنامج Electron لتدوين الملاحظات','أداة Python بواجهة Tkinter لتغيير أسماء الملفات','تطبيق C# WinForms لإدارة المخزون','تطبيق Tauri لعرض استهلاك الجهاز']},
 {e:'🔌',n:'APIs وخلفيات',i:['REST API لمكتبة كتب مع تسجيل دخول JWT','خادم Spring Boot لإدارة موظفين','API بلغة Rust باستخدام Axum','خلفية Laravel لمدونة بلوحة تحكم']},
 {e:'🤖',n:'بوتات',i:['بوت تليجرام لتذكير المواعيد','بوت ديسكورد للإشراف وردود تلقائية','بوت واتساب لخدمة عملاء برد جاهز','بوت يراقب سعر منتج ويبعت تنبيه']},
 {e:'🧠',n:'ذكاء اصطناعي',i:['شات بوت بواجهة جميلة يتصل بـ API','أداة تلخيص نصوص وملفات PDF','تطبيق تصنيف صور بـ Python','مساعد برمجة صغير بسجل محادثات']},
 {e:'📊',n:'بيانات وتحليل',i:['سكربت Python يحلل ملف CSV ويطلع تقرير','لوحة بيانات تفاعلية بـ HTML','أداة تنضيف بيانات Excel','Web scraper يجمع أسعار منتجات']},
 {e:'⚙️',n:'أتمتة وأدوات',i:['سكربت تنظيم ملفات التحميلات','أداة ضغط وتحويل صور من سطر الأوامر','سكربت نسخ احتياطي تلقائي','أداة تحويل Markdown إلى PDF']},
 {e:'🧩',n:'إضافات ومتصفح',i:['إضافة Chrome لحفظ الروابط والتصنيف','إضافة تحجب مواقع وقت المذاكرة','سكربت Tampermonkey لتحسين موقع','إضافة VS Code لتنسيق الكود']},
 {e:'💬',n:'اجتماعي واتصال',i:['شات لحظي بـ Node و WebSocket','منصة أسئلة وأجوبة بتصويت','تطبيق حجز مواعيد لعيادة','موقع مدونة بتعليقات']},
 {e:'🔧',n:'IoT وأجهزة',i:['كود Arduino لمستشعر حرارة وشاشة','سكربت Raspberry Pi لكاميرا مراقبة','ESP32 يتحكم في إضاءة من الموبايل','محاكي لوحة تحكم منزل ذكي']}
];
let cat=0;
const LANGS=[
 {id:'auto',name:'تلقائي (الأنسب)'},{id:'html',name:'HTML + CSS + JS',ai:'HTML, CSS and vanilla JavaScript in a single index.html'},
 {id:'react',name:'React',ai:'React (Vite project)'},{id:'python',name:'Python',ai:'Python'},{id:'node',name:'Node.js',ai:'Node.js'},
 {id:'ts',name:'TypeScript',ai:'TypeScript'},{id:'go',name:'Go',ai:'Go'},{id:'java',name:'Java',ai:'Java'},{id:'kotlin',name:'Kotlin',ai:'Kotlin'},
 {id:'swift',name:'Swift',ai:'Swift'},{id:'csharp',name:'C#',ai:'C# (.NET)'},{id:'php',name:'PHP',ai:'PHP'},{id:'rust',name:'Rust',ai:'Rust'},
 {id:'cpp',name:'C++',ai:'C++'},{id:'dart',name:'Flutter / Dart',ai:'Flutter (Dart)'},{id:'bash',name:'Bash',ai:'Bash'},{id:'other',name:'لغة تانية…'}
];
let lang='auto', cur=null, busy=false;

function setStatus(el,t,cls){el.textContent=t||'';el.className='note'+(cls?' '+cls:'')}
function show(id){['home','result','hist'].forEach(x=>$('#'+x).hidden=x!==id);scrollTo(0,0)}

// --- home UI
function renderCats(){
  const box=$('#cats');box.innerHTML='';
  CATS.forEach((c,i)=>{const b=document.createElement('button');b.className='cat'+(i===cat?' on':'');b.innerHTML='<span>'+c.e+'</span>'+esc(c.n);b.onclick=()=>{cat=i;renderCats()};box.appendChild(b)});
  const ib=$('#ideas');ib.innerHTML='';
  CATS[cat].i.forEach(t=>{const b=document.createElement('button');b.className='chip';b.textContent=t;b.onclick=()=>{$('#idea').value=t;$('#idea').focus()};ib.appendChild(b)});
}
function renderLangs(){const box=$('#langs');box.innerHTML='';LANGS.forEach(l=>{const b=document.createElement('button');b.className='chip'+(l.id===lang?' on':'');b.innerHTML='<bdi>'+esc(l.name)+'</bdi>';b.onclick=()=>{lang=l.id;renderLangs();$('#langOther').hidden=lang!=='other';if(lang==='other')$('#langOther').focus()};box.appendChild(b)})}
renderCats();renderLangs();
function langLabel(){if(lang==='other')return $('#langOther').value.trim()||'any suitable language';const l=LANGS.find(x=>x.id===lang);return lang==='auto'?'':(l.ai||l.name)}

// --- AI call
async function ai(messages,langName,tries){tries=tries||0;try{let r=await ai1(messages,langName);
    for(let k=0;k<2&&looksCut(r);k++){const more=await ai1([...messages,{role:'assistant',content:r},{role:'user',content:'Your reply was cut off. Continue EXACTLY from the last character, without repeating anything and without any new header or code fence, then finish the remaining files in the same format.'}],langName);r=r+more}if(r.indexOf('=== ')<0&&tries<2)return ai(messages,langName,tries+1);return r}catch(e){if(tries<1&&!/حد|وصلت/.test(e.message))return ai(messages,langName,tries+1);throw e}}
function looksCut(r){
  const i=r.lastIndexOf('=== FILE:');if(i<0)return false;const t=r.slice(i);
  const nl=t.indexOf('\n');const name=t.slice(9,nl).replace(/=+\s*$/,'').trim().split(/\s+/)[0]||'';let b=t.slice(nl+1).replace(/\n===\s*(END)?\s*$/,'');
  if((b.match(/```/g)||[]).length%2===1)return true;
  if(/\.html?$/i.test(name))return /<html/i.test(b)&&!/<\/html>/i.test(b);
  if(/\.(js|ts|jsx|tsx|java|kt|go|rs|c|cpp|cs|swift|dart|php|css)$/i.test(name)){let d=0;for(const c of b.replace(/(["'`])(?:\\.|(?!\1)[^\\])*\1/g,'""'))if(c==='{')d++;else if(c==='}')d--;return d>0}
  return false}
async function ai1(messages,langName){
  if(!window.AI_URL)throw new Error('السيرفر مش متوصل');
  const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),120000);
  try{
    const r=await fetch(window.AI_URL,{method:'POST',headers:{'content-type':'application/json'},signal:ctl.signal,body:JSON.stringify({mode:'app',lang:langName,messages})});
    let j={};try{j=await r.json()}catch(e){}
    if(!r.ok)throw new Error(j.error||('خطأ '+r.status));
    if(!j.reply)throw new Error('رد فاضي');
    return j.reply;
  }catch(e){if(e.name==='AbortError')throw new Error('الطلب أخد وقت طويل');throw e}
  finally{clearTimeout(to)}
}
function parseReply(txt){
  const out={files:[],summary:'',run:[],title:''};
  const lines=txt.replace(/\r/g,'').split('\n');let mode=null,buf=[],fname='';
  const flush=()=>{
    const body=buf.join('\n');
    if(mode==='file'){let code=body;const fm=code.match(/^\s*```[\w+#.-]*\n([\s\S]*?)\n```/);if(fm)code=fm[1];else code=code.replace(/^\s*```[\w+#.-]*\n/,'').replace(/\n```\s*$/,'');
      if(!/\.(md|txt|markdown)$/i.test(fname.split(/\s+/)[0])){const tm=code.search(/\n(#{2,4} |\*\*[^*\n]+\*\*\s*\n)[^\n]*[\u0600-\u06FF]/);if(tm>0&&!/\n\s*(<\/|<!--|\/\/|#!|\/\*)/.test(code.slice(tm,tm+6)))code=code.slice(0,tm)}
      code=code.replace(/\s+$/,'');const name=fname.split(/\s+/)[0].replace(/^\.?\//,'').replace(/[^\w.\/-]/g,'_');if(name&&code.trim())out.files.push({name,code})}
    else if(mode==='title')out.title=body.trim();
    else if(mode==='summary')out.summary=body.trim();
    else if(mode==='run')out.run=body.split('\n').map(x=>x.replace(/^\s*\d+[.)-]\s*/,'').trim()).filter(Boolean);
    buf=[];
  };
  for(const line of lines){
    let m=line.match(/^===\s*(FILE|TITLE|SUMMARY|RUN|END)\b:?\s*(.*?)\s*(?:===)?\s*$/);
    if(!m){const m2=line.match(/^===\s*([\w.\/-]+\.\w{1,8})\s*===\s*$/);if(m2)m=[line,'FILE',m2[1]]}
    if(m){flush();const k=m[1].toLowerCase();mode=k==='end'?null:k;fname=k==='file'?m[2].replace(/=+$/,'').trim():'';continue}
    if(mode)buf.push(line);
  }
  flush();return out;
}

// --- template fallback
function templateFallback(idea){
  const p=E.parseIdea(idea);if(!p.matched)return null;
  const want=lang==='auto'||lang==='other'?(p.lang||null):lang;
  const ok=E.langsFor(p.bp.kind);
  let use=want&&ok.includes(want)?want:null;
  if(!use){if(lang!=='auto'&&lang!=='other')return null;use=ok[0]}
  const g=E.generate(p.bp,use);
  return {title:p.bp.ar,summary:'نسخة جاهزة من القوالب: '+g.headline,run:g.run,files:g.files,lang:use};
}

// --- generate
async function start(){
  if(busy)return;const idea=$('#idea').value.trim();
  if(idea.length<4){setStatus($('#status'),'اكتب فكرة التطبيق الأول.','err');return}
  busy=true;$('#go').disabled=true;setStatus($('#status'),'الذكاء الاصطناعي بيكتب الكود… الخطوة 1 من 2: كتابة الكود (لحد دقيقة).');
  const ln=langLabel();
  const first='App idea: '+idea+'\nTarget language/stack: '+(ln||'choose the best fit for this idea')+'\nWrite the full working project.';
  const messages=[{role:'user',content:first}];
  try{
    const reply=await ai(messages,ln);const r=parseReply(reply);
    if(!r.files.length)throw new Error('الرد مجاش بملفات');
    let fin=r,finReply=reply;
    try{
      setStatus($('#status'),'الخطوة 2 من 2: بيراجع الكود ويصلّح الأخطاء…');
      const m2=[...messages,{role:'assistant',content:reply},{role:'user',content:'Act as a strict code reviewer. Mentally run the project: check syntax errors, missing imports or dependencies, wrong API usage, broken UI logic, and that every requirement in the request is met. Fix every problem you find. Return the COMPLETE corrected project in the same format (all files in full). If it is already correct, return it unchanged.'}];
      const reply2=await ai(m2,ln);const r2=parseReply(reply2);
      if(r2.files.length>=r.files.length){fin={files:r2.files,run:r2.run.length?r2.run:r.run,summary:r.summary||r2.summary,title:r.title||r2.title};finReply=reply2}
    }catch(e2){}
    cur={id:Date.now(),title:fin.title||idea.slice(0,40),idea,lang:ln||'auto',files:fin.files,run:fin.run,summary:fin.summary,messages:[...messages,{role:'assistant',content:finReply}],chat:[],source:'ai'};
  }catch(e){
    const t=templateFallback(idea);
    if(!t){setStatus($('#status'),'السيرفر مش متاح دلوقتي ('+e.message+') ومفيش قالب جاهز يناسب الطلب ده. جرّب تاني بعد شوية.','err');busy=false;$('#go').disabled=false;return}
    cur={id:Date.now(),title:t.title,idea,lang:t.lang,files:t.files,run:t.run,summary:t.summary,messages:[],chat:[],source:'template',notice:'الذكاء الاصطناعي مش متاح دلوقتي ('+e.message+')، فاستخدمت قالب جاهز.'};
  }
  busy=false;$('#go').disabled=false;setStatus($('#status'),'');save();render();
}

// --- render result
let sel=0,tab='code';
function render(){
  show('result');$('#rtitle').textContent=cur.title;
  $('#rmeta').textContent=(cur.source==='ai'?'مولّد بالذكاء الاصطناعي':'من القوالب الجاهزة')+' · '+cur.files.length+' ملف'+(cur.notice?' · '+cur.notice:'');
  $('#rmeta').className='note'+(cur.notice?' err':'');
  sel=0;tab='code';drawTabs();drawPane();drawChat();setStatus($('#status2'),'');
}
function previewFile(){return cur.files.find(f=>/(^|\/)index\.html$/i.test(f.name))||cur.files.find(f=>/\.html?$/i.test(f.name))}
function drawTabs(){
  const box=$('#tabs');box.innerHTML='';
  const tabs=[['code','الكود']];if(previewFile())tabs.push(['preview','معاينة']);tabs.push(['how','إزاي تشغّله']);
  tabs.forEach(([id,n])=>{const b=document.createElement('button');b.className='tab'+(tab===id?' on':'');b.textContent=n;b.onclick=()=>{tab=id;drawTabs();drawPane()};box.appendChild(b)});
}
const SHIM='<script>(function(){var m={};var s={getItem:function(k){return k in m?m[k]:null},setItem:function(k,v){m[k]=String(v)},removeItem:function(k){delete m[k]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null},get length(){return Object.keys(m).length}};function P(t,x){try{parent.postMessage({appstudio:1,t:t,x:x},"*")}catch(e){}}window.addEventListener("error",function(e){P("err",(e.message||"error")+(e.lineno?" (line "+e.lineno+")":""))});window.addEventListener("unhandledrejection",function(e){P("err","Promise: "+(e.reason&&e.reason.message||e.reason))});["log","warn","error"].forEach(function(k){var o=console[k];console[k]=function(){try{P(k=="error"?"err":"log",Array.prototype.map.call(arguments,function(a){return typeof a=="object"?JSON.stringify(a):String(a)}).join(" "))}catch(e){}o.apply(console,arguments)}});try{Object.defineProperty(window,"localStorage",{value:s});Object.defineProperty(window,"sessionStorage",{value:s})}catch(e){}})();<\/script>';
function drawPane(){
  $('#pane-code').hidden=tab!=='code';$('#pane-preview').hidden=tab!=='preview';$('#pane-how').hidden=tab!=='how';
  if(tab==='code'){
    const fb=$('#pane-code .filebar');let sw=$('#fswitch');
    if(!sw){sw=document.createElement('select');sw.id='fswitch';sw.className='btn small';sw.dir='ltr';sw.onchange=()=>{sel=+sw.value;drawPane()};fb.insertBefore(sw,fb.firstChild)}
    sw.innerHTML=cur.files.map((f,i)=>'<option value="'+i+'"'+(i===sel?' selected':'')+'>'+esc(f.name)+'</option>').join('');
    sw.hidden=cur.files.length<2;
    $('#fname').textContent=cur.files[sel].name;$('#codeView').textContent=cur.files[sel].code;
  }else if(tab==='preview'){
    const f=previewFile();let h=inlineAssets(f.code);
    h=/<head[^>]*>/i.test(h)?h.replace(/<head[^>]*>/i,m=>m+SHIM):SHIM+h;
    clearCon();$('#frame').srcdoc=h;
  }else{
    $('#howBody').innerHTML=(cur.summary?'<p>'+esc(cur.summary)+'</p>':'')+(cur.run.length?'<ol>'+cur.run.map(s=>'<li>'+esc(s)+'</li>').join('')+'</ol>':'<p>افتح الملفات في أي محرر وشغّلها حسب اللغة.</p>');
  }
}
function inlineAssets(h){
  const find=n=>{n=n.replace(/^\.?\//,'');return cur.files.find(x=>x.name===n||x.name.split('/').pop()===n.split('/').pop())};
  h=h.replace(/<link\b[^>]*href=["']([^"']+\.css)["'][^>]*>/gi,(m,u)=>{const f=find(u);return f?'<style>'+f.code+'</style>':m});
  h=h.replace(/<script\b([^>]*?)src=["']([^"']+\.js)["']([^>]*)>\s*<\/script>/gi,(m,a,u,b)=>{const f=find(u);return f&&!/type=["']module/i.test(a+b)?'<script>'+f.code.replace(/<\/script/gi,'<\\/script')+'<\/script>':m});
  return h}
let conErr=[];
function clearCon(){conErr=[];const c=$('#con');if(c)c.innerHTML='';const b=$('#fixBtn');if(b)b.hidden=true}
window.addEventListener('message',e=>{const d=e.data;if(!d||!d.appstudio)return;const c=$('#con');if(!c)return;const l=document.createElement('div');l.className='cl '+d.t;l.textContent=(d.t==='err'?'⚠ ':'')+d.x;c.appendChild(l);c.scrollTop=c.scrollHeight;if(d.t==='err'){conErr.push(d.x);$('#fixBtn').hidden=false}});
function fixErrors(){$('#edit').value='The preview shows these runtime errors. Fix them and keep everything else working:\n'+conErr.slice(0,8).join('\n');edit()}
function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))}
function drawChat(){const box=$('#chat');box.innerHTML='';(cur.chat||[]).forEach(m=>{const d=document.createElement('div');d.className='msg '+(m.r==='me'?'me':'ai');d.textContent=m.t;box.appendChild(d)})}

// --- edit by chat
async function edit(){
  if(busy)return;const t=$('#edit').value.trim();if(!t)return;
  if(cur.source!=='ai'){
    // start an AI conversation from the template files
    const dump=cur.files.map(f=>'=== FILE: '+f.name+' ===\n'+f.code).join('\n');
    cur.messages=[{role:'user',content:'App idea: '+cur.idea+'\nTarget language/stack: '+cur.lang},{role:'assistant',content:dump}];
  }
  busy=true;$('#send').disabled=true;setStatus($('#status2'),'بعدّل الكود…');
  const msgs=[...cur.messages,{role:'user',content:'Edit request: '+t+'\nReturn the COMPLETE updated project in the same format (all files in full).'}];
  try{
    const reply=await ai(msgs,cur.lang);const r=parseReply(reply);
    if(!r.files.length)throw new Error('الرد مجاش بملفات');
    cur.files=r.files;if(r.run.length)cur.run=r.run;if(r.summary)cur.summary=r.summary;
    cur.messages=[...msgs,{role:'assistant',content:reply}].slice(-6);cur.source='ai';cur.notice='';
    (cur.chat=cur.chat||[]).push({r:'me',t},{r:'ai',t:r.summary||'تم التعديل.'});
    $('#edit').value='';save();sel=0;drawTabs();drawPane();drawChat();$('#rmeta').textContent='مولّد بالذكاء الاصطناعي · '+cur.files.length+' ملف';setStatus($('#status2'),'تم التعديل.','ok');
  }catch(e){setStatus($('#status2'),'التعديل فشل: '+e.message,'err')}
  busy=false;$('#send').disabled=false;
}

// --- export
function crc32(b){let c,crc=-1;if(!crc32.t){crc32.t=[];for(let n=0;n<256;n++){c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;crc32.t[n]=c}}for(let i=0;i<b.length;i++)crc=(crc>>>8)^crc32.t[(crc^b[i])&255];return(crc^-1)>>>0}
function zip(files){
  const te=new TextEncoder(),parts=[],cd=[];let off=0;
  const u16=n=>[n&255,(n>>>8)&255],u32=n=>[n&255,(n>>>8)&255,(n>>>16)&255,(n>>>24)&255];
  files.forEach(f=>{const nm=te.encode(f.name),d=te.encode(f.code),crc=crc32(d);
    const lh=new Uint8Array([0x50,0x4b,3,4,20,0,0,8,0,0,0,0,0x21,0,...u32(crc),...u32(d.length),...u32(d.length),...u16(nm.length),0,0]);
    parts.push(lh,nm,d);
    cd.push(new Uint8Array([0x50,0x4b,1,2,20,0,20,0,0,8,0,0,0,0,0x21,0,...u32(crc),...u32(d.length),...u32(d.length),...u16(nm.length),0,0,0,0,0,0,0,0,0,0,0,0,...u32(off)]),nm);
    off+=lh.length+nm.length+d.length});
  let cs=0;cd.forEach(x=>cs+=x.length);
  const end=new Uint8Array([0x50,0x4b,5,6,0,0,0,0,...u16(files.length),...u16(files.length),...u32(cs),...u32(off),0,0]);
  return new Blob([...parts,...cd,end],{type:'application/zip'});
}
function dl(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
$('#dlZip').onclick=()=>{const n=(cur.title||'app').replace(/[^\w\u0600-\u06FF-]+/g,'_');dl(zip(cur.files),'app-'+cur.id+'.zip')};
$('#dlFile').onclick=()=>{const f=cur.files[sel];dl(new Blob([f.code],{type:'text/plain'}),f.name.split('/').pop())};
$('#copy').onclick=async()=>{const b=$('#copy');try{await navigator.clipboard.writeText(cur.files[sel].code);b.textContent='اتنسخ ✓'}catch(e){const r=document.createRange();r.selectNodeContents($('#codeView'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='حدد الكود وانسخه'}setTimeout(()=>b.textContent='نسخ',1800)};

// --- history
function save(){const l=LS.get('as_hist',[]).filter(x=>x.id!==cur.id);l.unshift({id:cur.id,title:cur.title,idea:cur.idea,lang:cur.lang,files:cur.files,run:cur.run,summary:cur.summary,source:cur.source,chat:cur.chat||[],messages:(cur.messages||[]).slice(-4)});while(l.length&&!LS.set('as_hist',l))l.pop()}
function hist(){
  show('hist');const l=LS.get('as_hist',[]),box=$('#histList');box.innerHTML='';
  if(!l.length){box.innerHTML='<p class="note">لسه مفيش مشاريع.</p>';return}
  l.forEach(p=>{const d=document.createElement('div');d.className='hitem';d.innerHTML='<div><b>'+esc(p.title)+'</b><span class="note">'+esc(p.idea.slice(0,70))+'</span></div>';const b=document.createElement('button');b.className='btn small';b.textContent='فتح';b.onclick=()=>{cur=p;render()};d.appendChild(b);box.appendChild(d)})
}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(function(){});
$('#fixBtn').onclick=fixErrors;$('#go').onclick=start;$('#send').onclick=edit;
$('#navNew').onclick=e=>{e.preventDefault();show('home')};$('#navHist').onclick=e=>{e.preventDefault();hist()};
})();
