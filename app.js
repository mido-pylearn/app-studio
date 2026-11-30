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
async function ai1(stage,messages,langName){
  if(!window.AI_URL)throw new Error('السيرفر مش متوصل');
  const ctl=new AbortController();const to=setTimeout(()=>ctl.abort(),240000);
  try{
    const r=await fetch(window.AI_URL,{method:'POST',headers:{'content-type':'application/json'},signal:ctl.signal,body:JSON.stringify({mode:'app',stage,lang:langName,messages})});
    let j={};try{j=await r.json()}catch(e){}
    if(!r.ok)throw new Error(j.error||('خطأ '+r.status));
    if(!j.reply)throw new Error('رد فاضي');
    return j;
  }catch(e){if(e.name==='AbortError')throw new Error('الطلب أخد وقت طويل');throw e}
  finally{clearTimeout(to)}
}
// returns {reply,finish,model}; retries on failure, continues when output hit the token cap
async function aiS(stage,messages,langName,tries){
  tries=tries||0;let j;
  try{j=await ai1(stage,messages,langName)}catch(e){if(tries<2&&!/وصلت للحد/.test(e.message)){await new Promise(r=>setTimeout(r,1500*(tries+1)));return aiS(stage,messages,langName,tries+1)}throw e}
  let r=j.reply;
  for(let k=0;k<3&&(j.finish==='MAX_TOKENS'||j.finish==='length');k++){
    j=await ai1(stage,[...messages,{role:'assistant',content:r},{role:'user',content:'Your reply was cut off. Continue EXACTLY from the last character, without repeating anything, without a new header or code fence.'}],langName);r+=j.reply;
  }
  return {reply:r,finish:j.finish,model:j.model};
}
async function ai(messages,langName){return (await aiS('gen',messages,langName)).reply}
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

// --- generate: plan -> per-file -> review -> runtime test and fix
const dumpFiles=(fs,cap)=>{let n=0;return fs.map(f=>{let c=f.code;if(cap&&n+c.length>cap)c=c.slice(0,Math.max(800,cap-n))+'\n/* ...truncated for context... */';n+=c.length;return '=== FILE: '+f.name+' ===\n'+c}).join('\n')};
function stripFence(t){t=t.replace(/\r/g,'');const m=t.match(/^\s*```[\w+#.-]*\n([\s\S]*?)\n```\s*$/);if(m)return m[1];return t.replace(/^\s*```[\w+#.-]*\n/,'').replace(/\n```\s*$/,'').replace(/\s+$/,'')}
function parsePlan(t){t=stripFence(t.trim());const a=t.indexOf('{'),b=t.lastIndexOf('}');if(a<0||b<a)return null;try{const p=JSON.parse(t.slice(a,b+1));if(!Array.isArray(p.files)||!p.files.length)return null;p.files=p.files.filter(f=>f&&f.path).map(f=>({path:String(f.path).replace(/^\.?\//,'').replace(/[^\w.\/-]/g,'_'),purpose:String(f.purpose||'')})).slice(0,16);return p.files.length?p:null}catch(e){return null}}
function mergeFiles(base,changed){const out=base.slice();changed.forEach(c=>{const i=out.findIndex(f=>f.name===c.name);if(i>=0){if(c.code.length>=out[i].code.length*0.4)out[i]=c}else out.push(c)});return out}
function staticErrors(files){
  const errs=[];
  files.forEach(f=>{
    if(/\.json$/i.test(f.name)){try{JSON.parse(f.code)}catch(e){errs.push(f.name+': invalid JSON: '+e.message)}}
    else if(/\.m?js$/i.test(f.name)&&!/^\s*(import|export)\s/m.test(f.code)){try{new Function(f.code)}catch(e){errs.push(f.name+': syntax error: '+e.message)}}
  });
  // DOM id cross-check: JS must only reference ids that exist in the HTML
  const htmls=files.filter(f=>/\.html?$/i.test(f.name));
  if(htmls.length){
    const have=new Set();htmls.forEach(f=>{for(const m of f.code.matchAll(/\sid\s*=\s*["']([^"']+)["']/g))have.add(m[1])});
    files.filter(f=>/\.(m?js|html?)$/i.test(f.name)).forEach(f=>{
      const code=f.code,miss=new Set();
      for(const m of code.matchAll(/getElementById\(\s*["']([\w-]+)["']\s*\)/g))if(!have.has(m[1]))miss.add(m[1]);
      for(const m of code.matchAll(/querySelector\(\s*["']#([\w-]+)["']\s*\)/g))if(!have.has(m[1]))miss.add(m[1]);
      // ids created dynamically are allowed
      const dyn=[...miss].filter(id=>!new RegExp('id\\s*=\\s*["\'`]'+id+'|\\.id\\s*=\\s*["\'`]'+id+'|setAttribute\\(\\s*["\']id["\']\\s*,\\s*["\'`]'+id).test(files.map(x=>x.code).join('\n')));
      if(dyn.length)errs.push(f.name+': code references element ids that do not exist in the HTML: '+dyn.slice(0,8).join(', ')+'. Add these elements to the HTML or fix the ids.');
    });
  }
  return errs;
}
function runtimeCheck(files){
  return new Promise(res=>{
    const pf=files.find(f=>/(^|\/)index\.html$/i.test(f.name));if(!pf)return res([]);
    const saved=cur;cur={files};let h;try{h=inlineAssets(pf.code)}finally{cur=saved}
    h=/<head[^>]*>/i.test(h)?h.replace(/<head[^>]*>/i,m=>m+SHIM):SHIM+h;
    const errs=[];const fr=document.createElement('iframe');fr.setAttribute('sandbox','allow-scripts allow-forms allow-modals');
    fr.style.cssText='position:fixed;left:-9999px;top:0;width:900px;height:700px;border:0';
    const on=e=>{const d=e.data;if(d&&d.appstudio&&d.t==='err'&&e.source===fr.contentWindow)errs.push(String(d.x).slice(0,300))};
    window.addEventListener('message',on);fr.srcdoc=h;document.body.appendChild(fr);
    setTimeout(()=>{window.removeEventListener('message',on);fr.remove();res(errs.slice(0,8))},3500);
  });
}
function prog(t,pct){setStatus($('#status'),t);const b=$('#bar');if(b){b.parentNode.hidden=false;b.style.width=(pct||0)+'%'}}
async function buildPipeline(idea,ln){
  const stack=ln||'choose the best fit for this idea';
  prog('1/5 بيحلل الفكرة ويكتب خطة المشروع والمعمارية…',4);
  const pr=await aiS('plan',[{role:'user',content:'App idea: '+idea+'\nTarget language/stack: '+stack+'\nProduce the build plan JSON.'}],ln);
  const plan=parsePlan(pr.reply);
  if(!plan)throw new Error('الخطة مطلعتش صح');
  const planTxt=JSON.stringify({requirements:plan.requirements,architecture:plan.architecture,contracts:plan.contracts,files:plan.files},null,1).slice(0,14000);
  const files=[];const n=plan.files.length;
  for(let i=0;i<n;i++){
    const pf=plan.files[i];
    prog('2/5 بيكتب الملف '+(i+1)+' من '+n+': '+pf.path,8+Math.round(i/n*55));
    const done=files.length?'Files already written (keep consistent with them):\n'+dumpFiles(files,26000)+'\n\n':'';
    const msg='App idea: '+idea+'\nTarget language/stack: '+stack+'\n\nBUILD PLAN:\n'+planTxt+'\n\n'+done+'Now write the complete file: '+pf.path+'\nPurpose: '+pf.purpose+'\nOutput only the raw file content.';
    const fr=await aiS('file',[{role:'user',content:msg}],ln);
    const code=stripFence(fr.reply);
    if(code.trim())files.push({name:pf.path,code});
  }
  if(!files.length)throw new Error('مفيش ملفات اتكتبت');
  let cur2=files,notes=[];
  // review
  try{
    prog('3/5 مراجعة شاملة: بيدوّر على أخطاء وتعارضات بين الملفات…',68);
    const rv=await aiS('review',[{role:'user',content:'Requirements:\n'+JSON.stringify(plan.requirements||[])+'\n\nContracts:\n'+(typeof plan.contracts==='string'?plan.contracts:JSON.stringify(plan.contracts||''))+'\n\nProject:\n'+dumpFiles(cur2,52000)}],ln);
    if(!/^\s*NO_CHANGES\s*$/.test(rv.reply)){const r=parseReply(rv.reply);if(r.files.length){cur2=mergeFiles(cur2,r.files);notes.push('مراجعة: '+r.files.length+' ملف اتصلّح')}}
  }catch(e){}
  // test and fix loop
  let clean=false;
  for(let k=0;k<3;k++){
    prog('4/5 اختبار: بيشغّل الكود ويفحص الأخطاء ('+(k+1)+')…',76+k*6);
    const errs=[...staticErrors(cur2),...await runtimeCheck(cur2)];
    if(!errs.length){notes.push('الاختبار: مفيش أخطاء');clean=true;break}
    try{
      prog('4/5 لقى '+errs.length+' خطأ وبيصلّحها…',80+k*6);
      const fx=await aiS('fix',[{role:'user',content:'Runtime/static errors found:\n'+errs.join('\n')+'\n\nProject:\n'+dumpFiles(cur2,52000)}],ln);
      const r=parseReply(fx.reply);if(r.files.length){cur2=mergeFiles(cur2,r.files);notes.push('اتصلّح '+errs.length+' خطأ')}else break;
      if(k===2){const fe=[...staticErrors(cur2),...await runtimeCheck(cur2)];if(!fe.length){notes.push('الاختبار النهائي: مفيش أخطاء');clean=true}else notes.push('تنبيه: لسه '+fe.length+' خطأ، استخدم زر إصلاح الأخطاء')}
    }catch(e){break}
  }
  prog('5/5 تجهيز النتيجة…',97);
  return {files:cur2,run:(plan.run||[]).map(String),summary:plan.summary||'',title:plan.title||'',notes,model:pr.model,plan:plan};
}
async function start(){
  if(busy)return;const idea=$('#idea').value.trim();
  if(idea.length<4){setStatus($('#status'),'اكتب فكرة التطبيق الأول.','err');return}
  busy=true;$('#go').disabled=true;
  const ln=langLabel();
  try{
    let fin;
    try{fin=await buildPipeline(idea,ln)}
    catch(e1){
      // fallback: single-shot generation
      prog('بيجرّب طريقة تانية للتوليد…',30);
      const messages=[{role:'user',content:'App idea: '+idea+'\nTarget language/stack: '+(ln||'choose the best fit for this idea')+'\nWrite the full working project.'}];
      const reply=await ai(messages,ln);const r=parseReply(reply);
      if(!r.files.length)throw e1;fin={files:r.files,run:r.run,summary:r.summary,title:r.title,notes:[]};
    }
    cur={id:Date.now(),title:fin.title||idea.slice(0,40),idea,lang:ln||'auto',files:fin.files,run:fin.run,summary:fin.summary,chat:[],source:'ai',notes:fin.notes||[],model:fin.model||''};
  }catch(e){
    const t=templateFallback(idea);
    if(!t){setStatus($('#status'),'السيرفر مش متاح دلوقتي ('+e.message+') ومفيش قالب جاهز يناسب الطلب ده. جرّب تاني بعد شوية.','err');busy=false;$('#go').disabled=false;const b=$('#bar');if(b)b.parentNode.hidden=true;return}
    cur={id:Date.now(),title:t.title,idea,lang:t.lang,files:t.files,run:t.run,summary:t.summary,messages:[],chat:[],source:'template',notice:'الذكاء الاصطناعي مش متاح دلوقتي ('+e.message+')، فاستخدمت قالب جاهز.'};
  }
  busy=false;$('#go').disabled=false;setStatus($('#status'),'');const b=$('#bar');if(b)b.parentNode.hidden=true;save();render();
}

// --- render result
let sel=0,tab='code';
function render(){
  show('result');$('#rtitle').textContent=cur.title;
  $('#rmeta').textContent=(cur.source==='ai'?'مولّد بالذكاء الاصطناعي':'من القوالب الجاهزة')+' · '+cur.files.length+' ملف'+(cur.notice?' · '+cur.notice:'');
  $('#rmeta').className='note'+(cur.notice?' err':'');
  const pl=$('#pills');if(pl){pl.innerHTML='';(cur.notes||[]).forEach(n=>{const x=document.createElement('span');x.className='pill';x.textContent=n;pl.appendChild(x)});if(cur.model){const x=document.createElement('span');x.className='pill dim';x.textContent=cur.model;pl.appendChild(x)}}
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

// --- edit by chat (sends the whole project, gets back only changed files)
async function edit(){
  if(busy)return;const t=$('#edit').value.trim();if(!t)return;
  busy=true;$('#send').disabled=true;setStatus($('#status2'),'بيعدّل الكود…');
  try{
    const msg='Project idea: '+cur.idea+'\nTarget language/stack: '+cur.lang+'\n\nProject files:\n'+dumpFiles(cur.files,56000)+'\n\nRequest: '+t+'\nOutput ONLY the files you changed or added, each in full.';
    const rep=await aiS('fix',[{role:'user',content:msg}],cur.lang);const r=parseReply(rep.reply);
    if(!r.files.length)throw new Error('الرد مجاش بملفات');
    cur.files=mergeFiles(cur.files,r.files);if(r.run.length)cur.run=r.run;cur.source='ai';cur.notice='';
    (cur.chat=cur.chat||[]).push({r:'me',t},{r:'ai',t:'تم التعديل: '+r.files.map(f=>f.name).join('، ')});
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
