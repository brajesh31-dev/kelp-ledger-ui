import {spawn} from 'node:child_process';
import {createServer} from 'node:http';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,resolve,sep} from 'node:path';
import assert from 'node:assert/strict';

const root=resolve(process.env.SITE_ROOT||'.');
const browser=process.env.CHROME_PATH||process.env.CHROMIUM_BIN||'chromium';
const profile=await mkdtemp(join(tmpdir(),'kelp-browser-'));
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const server=createServer(async(req,res)=>{
  try{
    const pathname=new URL(req.url,'http://localhost').pathname;
    const file=resolve(root,'.'+pathname+(pathname.endsWith('/')?'index.html':''));
    if(!file.startsWith(root+sep))return res.writeHead(403).end();
    const types={html:'text/html',js:'text/javascript',css:'text/css',svg:'image/svg+xml'};
    const bytes=await readFile(file);
    res.writeHead(200,{'Content-Type':types[file.split('.').at(-1)]||'text/plain'}).end(bytes);
  }catch{if(!res.headersSent)res.writeHead(404);res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const chrome=spawn(browser,['--no-sandbox','--headless','--disable-gpu','--disable-dev-shm-usage','--no-first-run','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe']});
let stderr='',launchError,ws;
chrome.stderr.on('data',data=>{stderr=(stderr+data).slice(-4000);});
chrome.on('error',error=>{launchError=error;});
try{
  let port;
  for(let i=0;i<300 && !port;i++){
    if(launchError)throw launchError;
    if(chrome.exitCode!==null)throw Error('Chromium exited: '+stderr);
    await delay(100);
    port=(await readFile(join(profile,'DevToolsActivePort'),'utf8').catch(()=>'' )).split('\n')[0];
  }
  assert(port,'Chromium did not start: '+stderr);
  const [tab]=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
  ws=new WebSocket(tab.webSocketDebuggerUrl);
  await new Promise((ok,fail)=>{ws.addEventListener('open',ok,{once:true});ws.addEventListener('error',fail,{once:true});});
  let id=0;const queue=new Map(),exceptions=[];
  ws.addEventListener('message',event=>{
    const data=JSON.parse(event.data),slot=queue.get(data.id);
    if(data.method==='Runtime.exceptionThrown')exceptions.push(data.params.exceptionDetails.text);
    if(!slot)return;
    queue.delete(data.id);
    if(data.error)slot.reject(new Error(data.error.message));else slot.resolve(data.result);
  });
  const cdp=(method,params={})=>new Promise((resolve,reject)=>{
    queue.set(++id,{resolve,reject});ws.send(JSON.stringify({id,method,params}));
  });
  const run=async expression=>{
    const r=await cdp('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true});
    if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);
    return r.result.value;
  };
  let visit=0;
  const open=async path=>{
    const query="?qa="+(++visit);
    await cdp('Page.navigate',{url:'http://127.0.0.1:'+server.address().port+path+query});
    for(let i=0;i<100;i++){
      await delay(40);
      if(await run('location.pathname==='+JSON.stringify(path)+'&&location.search==='+JSON.stringify(query)+'&&document.readyState==="complete"'))return;
    }
    throw Error('Page never loaded: '+path);
  };
  await cdp('Runtime.enable');await cdp('Page.bringToFront');await cdp('Emulation.setFocusEmulationEnabled',{enabled:true});
  const tags=['stock-correction','reorder-threshold','dated-reconcile','lot-expiry','shelf-capacity','receipt-inspection','cycle-count','transfer-planner','shrinkage-trend','lead-time-spread'];
  await open('/');
  assert.equal(await run(JSON.stringify(tags)+".every(s=>document.querySelector('kelp-'+s)?.shadowRoot)"),true);
  let mobile=false;
  const isolate=async slug=>{
   await open('/'+slug+'/');assert.deepEqual(await run(JSON.stringify(tags)+".filter(s=>customElements.get('kelp-'+s))"),[slug]);
   await run(`window.widget=document.querySelector('kelp-${slug}');window.panel=widget.shadowRoot;window.el=s=>panel.querySelector(s);`);
   assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true);
   if(mobile)assert.deepEqual(await run('[innerWidth,visualViewport.scale]'),[390,1],slug);
  };
  const key=async(key,code,n)=>{
   for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key,code,windowsVirtualKeyCode:n});
  };
  const capture=async name=>{
   if(!process.env.SCREENSHOT_DIR)return;
   const {writeFile}=await import('node:fs/promises');
   await run('el("svg").scrollIntoView({block:"center"})');await delay(450);
   const shot=await cdp('Page.captureScreenshot',{format:'png'});
   await writeFile(join(process.env.SCREENSHOT_DIR,'kelp-'+name+'.png'),Buffer.from(shot.data,'base64'));
  };
  const bindRail=async()=>{
   await run(`window.railPoint=x=>{const matrix=el('svg').getScreenCTM(),p=new DOMPoint(x,362).matrixTransform(matrix);return {x:p.x,y:p.y};};el('svg').scrollIntoView({block:'center'});`);
   await delay(160);
  };
  const mouseRail=async(type,x)=>cdp('Input.dispatchMouseEvent',{type,...await run('railPoint('+x+')'),button:'left',buttons:type==='mouseReleased'?0:1,clickCount:1});
  await run("window.widget=document.querySelector('kelp-stock-correction');window.panel=widget.shadowRoot;window.el=s=>panel.querySelector(s);");
  await bindRail();await capture('refit-01-before');
  await mouseRail('mousePressed',360);await mouseRail('mouseMoved',442);await delay(80);
  assert.equal(await run('widget.preview.quantity'),34);assert.equal(await run('widget.selected.quantity'),28);
  await capture('refit-02-draft');
  await mouseRail('mouseReleased',442);assert.equal(await run('widget.selected.quantity'),28);
  await run("el('.record').focus()");await key(' ','Space',32);await delay(790);
  assert.equal(await run('widget.selected.quantity'),34);assert.equal(await run("panel.querySelectorAll('.retainedTraces .wetLine').length"),1);
  assert.equal(await run("el('svg').classList.contains('settled')"),false);
  assert.ok(await run("el('.retainedTraces .wetLine').getAttribute('transform').includes('-34.8')"));
  await capture('refit-03-settled');
  const wetPath=await run("el('.retainedTraces .wetLine').getAttribute('transform')");
  await bindRail();await mouseRail('mousePressed',360);await mouseRail('mouseMoved',318);await delay(80);
  await mouseRail('mouseReleased',318);assert.equal(await run('widget.preview.quantity'),31);
  await run("el('.record').focus()");await key(' ','Space',32);
  assert.equal(await run("panel.querySelectorAll('.retainedTraces .wetLine').length"),2);
  assert.equal(await run("el('.retainedTraces .wetLine').getAttribute('transform')"),wetPath);
  await run("widget.selectedId='dulse-08'");assert.equal(await run("panel.querySelectorAll('.retainedTraces .wetLine').length"),0);
  await run("widget.selectedId='sugar-03'");assert.equal(await run("panel.querySelectorAll('.retainedTraces .wetLine').length"),2);

  await isolate('stock-correction');
  await run("window.events=[];for(const type of ['kelp-preview','kelp-cancel','kelp-commit'])widget.addEventListener(type,e=>events.push([type,e.detail.id,e.composed]));el('select').focus();");
  await key('ArrowDown','ArrowDown',40);await key('Enter','Enter',13);assert.equal(await run('widget.selectedId'),'dulse-08');
  await run("el('input').focus()");await key('ArrowUp','ArrowUp',38);
  assert.equal(await run('widget.preview.delta'),1);assert.equal(await run('widget.selected.quantity'),16);
  assert.equal(await run("el('tbody').rows[1].cells[1].textContent"),'16');
  assert.equal(await run("getComputedStyle(el('.leaf')).transitionDelay"),'0.016s');
  assert.equal(await run("getComputedStyle(el('.scribe')).transitionDelay"),'0.12s');
  await capture('stock-correction');
  await run("el('input').focus()");await key('Escape','Escape',27);
  assert.equal(await run('widget.preview'),null);
  await key('ArrowDown','ArrowDown',40);assert.equal(await run('widget.preview.quantity'),15);
  await run("el('.record').focus()");await key(' ','Space',32);
  assert.equal(await run('widget.selected.quantity'),15);
  assert.deepEqual(await run('events'),[['kelp-preview','dulse-08',true],['kelp-cancel','dulse-08',true],['kelp-preview','dulse-08',true],['kelp-commit','dulse-08',true]]);
  await run("widget.records=[{id:'dulse-08',label:'Same name',quantity:3},{id:'separate',label:'Same name',quantity:4}]");
  assert.equal(await run('widget.selectedId'),'dulse-08');
  await isolate('reorder-threshold');
  assert.equal(await run('widget.result.threshold'),21);
  await run("el('.onHand').focus()");await key('ArrowUp','ArrowUp',38);
  assert.equal(await run('widget.result.gap'),-3);
  await run('widget.inputs={history:[0,2,2],leadDays:4,safety:2,onHand:8}');
  assert.equal(await run('widget.result.atOrBelow'),true);
  assert.equal(await run("getComputedStyle(el('.gate')).transitionDelay"),'0.1s');
  await capture('reorder-threshold');
  await isolate('dated-reconcile');
  assert.equal(await run('widget.result.delta'),-2);
  await run("el('[data-key=counted]').focus()");await key('ArrowUp','ArrowUp',38);
  assert.equal(await run('widget.result.delta'),-1);
  assert.equal(await run('widget.result.days'),14);
  assert.equal(await run("getComputedStyle(el('.counted')).transitionDelay"),'0.065s');
  await run("el('[data-key=later]').value='2026-05-03';el('[data-key=later]').dispatchEvent(new Event('input',{bubbles:true}))");
  assert.equal(await run('widget.result.later'),'2026-05-18');assert.match(await run("el('.status').textContent"),/count date later/);
  await capture('dated-reconcile');
  const cases=[
    ['lot-expiry','[data-name=watchDays]','widget.inputs.watchDays',5,6,'widget.result.eligible','DL-07'],
    ['shelf-capacity','[data-name=reserved]','widget.inputs.reserved',4,5,'widget.result.free',4],
    ['receipt-inspection','[data-name=held]','widget.inputs.held',8,9,'widget.result.accepted',65],
    ['cycle-count','[data-name=size]','widget.inputs.size',4,5,'widget.result.sample.length',5],
    ['transfer-planner','[data-name=capacity]','widget.inputs.capacity',53,54,'widget.result.approved',32],
    ['lead-time-spread','[data-name=target]','widget.inputs.target',9,10,'widget.result.over',2]
  ];
  for(const [slug,selector,input,start,after,read,expected] of cases){
    await isolate(slug);
    assert.equal(await run(input),start);
    await run(`window.acted=[];widget.addEventListener('input',e=>acted.push(e.isTrusted));el(${JSON.stringify(selector)}).focus();`);
    await key('ArrowUp','ArrowUp',38);
    assert.equal(await run(input),after,slug);
    assert.equal(await run(read),expected,slug);
    assert.equal(await run('acted.at(-1)'),true,slug);
    assert.notEqual(await run("getComputedStyle(el('.pulse,.veil')).animationName"),'none',slug);
    assert.ok(await run("el('tbody').rows.length"),slug);
    await capture(slug);
  }
  const editPeriods=async value=>{
   for(const type of ['rawKeyDown','keyUp'])await cdp('Input.dispatchKeyEvent',{type,key:'a',code:'KeyA',windowsVirtualKeyCode:65,modifiers:2});
   await cdp('Input.insertText',{text:value});
  };
  await isolate('shrinkage-trend');await run("el('textarea').focus()");
  await editPeriods('First | 20 | 19\nSecond | 80 | 76');
  assert.equal(await run('widget.result.rate'),5);assert.equal(await run("el('tbody').rows.length"),2);
  await editPeriods('First | 0 | 1');
  assert.match(await run("el('.error').textContent"),/last valid/);assert.equal(await run('widget.result.rate'),5);
  await capture('shrinkage-trend');
  await cdp('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:2,mobile:true});
  await cdp('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1});
  mobile=true;await open('/');assert.deepEqual(await run('[innerWidth,visualViewport.scale]'),[390,1],'mobile gallery');
  const targets=Object.freeze({
  "input": [
    "el('input').scrollIntoView({block:'center'})",
    "(()=>{const r=el('input').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  ".discard": [
    "el('.discard').scrollIntoView({block:'center'})",
    "(()=>{const r=el('.discard').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  ".record": [
    "el('.record').scrollIntoView({block:'center'})",
    "(()=>{const r=el('.record').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  ".safety": [
    "el('.safety').scrollIntoView({block:'center'})",
    "(()=>{const r=el('.safety').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  "[data-key=counted]": [
    "el('[data-key=counted]').scrollIntoView({block:'center'})",
    "(()=>{const r=el('[data-key=counted]').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
"[data-name=watchDays]": [
    "el(\"[data-name=watchDays]\").scrollIntoView({block:'center'})",
    "(()=>{const r=el(\"[data-name=watchDays]\").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  "[data-name=reserved]": [
    "el(\"[data-name=reserved]\").scrollIntoView({block:'center'})",
    "(()=>{const r=el(\"[data-name=reserved]\").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  "[data-name=held]": [
    "el(\"[data-name=held]\").scrollIntoView({block:'center'})",
    "(()=>{const r=el(\"[data-name=held]\").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  "[data-name=size]": [
    "el(\"[data-name=size]\").scrollIntoView({block:'center'})",
    "(()=>{const r=el(\"[data-name=size]\").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  "[data-name=capacity]": [
    "el(\"[data-name=capacity]\").scrollIntoView({block:'center'})",
    "(()=>{const r=el(\"[data-name=capacity]\").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  "[data-name=target]": [
    "el(\"[data-name=target]\").scrollIntoView({block:'center'})",
    "(()=>{const r=el(\"[data-name=target]\").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ],
  "textarea": [
    "el(\"textarea\").scrollIntoView({block:'center'})",
    "(()=>{const r=el(\"textarea\").getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2};})()"
  ]
});
  const tap=async selector=>{
   const [scroll,measure]=targets[selector];await run(scroll);await delay(110);
   const pos=await run(measure);
   await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{...pos,id:0}]});
   await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await delay(90);
  };
  await isolate('stock-correction');await bindRail();
  const touchRail=async(type,x)=>cdp('Input.dispatchTouchEvent',{type,touchPoints:x===undefined?[]:[{...await run('railPoint('+x+')'),id:0}]});
  await touchRail('touchStart',360);await touchRail('touchMove',441);await delay(70);
  assert.equal(await run('widget.selected.quantity'),28);assert.equal(await run('widget.preview.quantity'),34);
  await touchRail('touchCancel');assert.equal(await run('widget.preview'),null);
  await touchRail('touchStart',360);await touchRail('touchMove',441);await delay(70);await touchRail('touchEnd');
  assert.equal(await run('widget.preview.quantity'),34);await capture('refit-04-mobile');
  await tap('.record');assert.equal(await run('widget.selected.quantity'),34);
  assert.equal(await run("panel.querySelectorAll('.retainedTraces .wetLine').length"),1);
  assert.equal(await run("getComputedStyle(el('.wetLine')).animationName"),'none');
  await isolate('stock-correction');
  await tap('input');await key('ArrowDown','ArrowDown',40);assert.equal(await run('widget.preview.quantity'),27);
  await tap('.discard');assert.equal(await run('widget.preview'),null);assert.equal(await run('widget.selected.quantity'),28);
  await tap('input');await key('ArrowUp','ArrowUp',38);await tap('.record');
  assert.equal(await run('widget.selected.quantity'),29);
  assert.equal(await run("getComputedStyle(el('.trace')).transitionDuration"),'0s');
  await isolate('reorder-threshold');await tap('.safety');await key('ArrowDown','ArrowDown',40);
  assert.equal(await run('widget.result.threshold'),20);
  assert.equal(await run("getComputedStyle(el('.day')).animationName"),'none');
  await isolate('dated-reconcile');await tap('[data-key=counted]');await key('ArrowDown','ArrowDown',40);
  assert.equal(await run('widget.result.delta'),-3);
  assert.equal(await run("getComputedStyle(el('.seal')).transitionDuration"),'0s');
  for(const [slug,selector,input,start,after,read,expected] of cases){
    await isolate(slug);await tap(selector);
    assert.equal(await run(`panel.activeElement===el(${JSON.stringify(selector)})`),true,slug);
    await key('ArrowUp','ArrowUp',38);
    assert.equal(await run(input),after,slug);
    assert.equal(await run(read),expected,slug);
    assert.equal(await run("getComputedStyle(el('.pulse,.veil')).animationName"),'none',slug);
  }
  await isolate('shrinkage-trend');await tap('textarea');await editPeriods('A | 20 | 24\nB | 80 | 75');
  assert.equal(await run('widget.result.rate'),1);assert.equal(await run("getComputedStyle(el('.veil')).animationName"),'none');
  await open('/examples/stock-note/');
  const note=()=>run("document.querySelector('#summary').textContent");
  assert.match(await note(),/Recorded stock 17 · Review line 21/);
  await run("document.querySelector('kelp-stock-correction').shadowRoot.querySelector('input').focus()");
  await key('ArrowUp','ArrowUp',38);
  assert.match(await note(),/Recorded stock 17 · Review line 21/);
  await run("document.querySelector('kelp-stock-correction').shadowRoot.querySelector('.record').click()");
  assert.match(await note(),/Recorded stock 18 · Review line 21/);
  await run("document.querySelector('kelp-reorder-threshold').shadowRoot.querySelector('.onHand').focus()");
  await key('ArrowUp','ArrowUp',38);
  assert.match(await note(),/Recorded stock 18 · Review line 21/);
  await run("document.querySelector('#restore').click()");
  assert.match(await note(),/Recorded stock 17 · Review line 21/);
  assert.equal(await run('document.documentElement.scrollWidth<=innerWidth'),true);
  assert.deepEqual(exceptions,[]);
  console.log('Chromium gallery and isolated routes: native keyboard, staged art, retained draft/cancel/commit, 390px real touch and reduced motion passed.');
}finally{
  ws?.close();chrome.kill();await new Promise(r=>server.close(r));
  for(let i=0;i<4;i++){try{await rm(profile,{recursive:true,force:true});break;}catch{await delay(80);}}
}
