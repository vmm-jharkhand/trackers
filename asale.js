/* Article-wise sale (31 Dec 2026). Same "Update Live Sale" bookmark, clicked on the signed-in BW tab
   (biwprd.vrpl.com:50300): lsync.js loads this file there. It runs the BW report "POS Sale Counter Detail Report-Value"
   (20 stores, today, Material instead of Counter No.) in a hidden frame, reads it, and hands the rows to the VMM Jharkhand
   Trackers tab, which must be signed in as AM. That tab uploads them the same way as the Sale file (see "ASALE" in index.html).
   Repeats every 30 minutes, 9 AM to 11 PM, while both tabs stay open. The first run of a day also reads yesterday's full day. */
(function(){
if(window.__asBusy)return;
var PORTAL='https://vmm-jharkhand.github.io',PURL=PORTAL+'/trackers/#asale';
var REPORT='/irj/servlet/prt/portal/prtroot/pcd!3aportal_content!2fcom.sap.pct!2fplatform_add_ons!2fcom.sap.ip.bi!2fiViews!2fcom.sap.ip.bi.bex?QUERY=POS_SALE_COUNTER_VAL_Q001&VARIABLE_SCREEN=X&DUMMY=2';
var STORES='HJ04 HJ05 HJ09 HJ10 HJ11 HJ13 HJ16 HJ17 HJ18 HJ19 HJ20 HJ21 HJ22 HJ23 HJ25 HJ26 HJ27 HJ28 HJ29 HJ30'.split(' ');
var EVERY=30*60000,RETRY=5*60000,FROM=9,TO=23,DAY=86400000,IST=19800000;
var A=window.__asAuto||(window.__asAuto={});A.on=true;A.next=0;if(A.title===undefined)A.title=document.title;
// a worker's clock keeps its pace when this tab is in the background
if(!A.tick){A.subs=[];A.tick=function(){A.subs.slice().forEach(function(f){f();});};
  try{A.wk=new Worker(URL.createObjectURL(new Blob(['setInterval(function(){postMessage(1)},250)'])));A.wk.onmessage=function(){A.tick();};}catch(e){setInterval(function(){A.tick();},250);}}
if(!A.msg){A.msg=function(e){if(e.origin!==PORTAL||!e.data||!e.data.vmmAsale)return;A.heard=e.data;if(A.onmsg)A.onmsg(e.data);};window.addEventListener('message',A.msg);}
// must run straight from the click, or Chrome blocks the new tab
function openPortal(){A.portal=window.open(PURL,'vmmTrackersSale');return A.portal;}
function until(test,ms,err){return new Promise(function(res,rej){var end=Date.now()+ms,f=function(){var v=null;try{v=test();}catch(e){if(e&&e.stop){off();rej(e);return;}}if(v){off();res(v);}else if(Date.now()>end){off();rej(new Error(err));}},off=function(){A.subs=A.subs.filter(function(x){return x!==f;});};A.subs.push(f);});}
function stopErr(m){var e=new Error(m);e.stop=true;return e;}
var box=document.getElementById('__asBox');if(!box){box=document.createElement('div');box.id='__asBox';document.body.appendChild(box);}
function say(t,c){box.style.cssText='position:fixed;z-index:2147483647;left:10px;right:10px;top:10px;color:#fff;font:600 15px/1.45 system-ui,Arial,sans-serif;padding:12px 16px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.35);background:'+(c||'#0068A9');box.innerHTML=t;
  var add=function(n,f){var b=document.createElement('button');b.textContent=n;b.style.cssText='margin:8px 8px 0 0;padding:5px 10px;border:1px solid #fff;border-radius:7px;background:transparent;color:#fff;font:600 12px system-ui,Arial,sans-serif;cursor:pointer';b.addEventListener('click',f);box.appendChild(b);};
  box.appendChild(document.createElement('br'));
  if(A.needOpen)add('Open the Trackers portal',function(){if(openPortal()){A.needOpen=false;A.next=0;if(!window.__asBusy)run();}});
  if(A.on)add('Stop auto update',function(){A.on=false;A.next=0;document.title=A.title;say('Article-wise sale auto update stopped. Click the Update Live Sale bookmark on this tab to start again.');});
  else add('Close',function(){box.remove();});}
function clock(ms){var d=new Date(ms+IST),h=d.getUTCHours();return ((h%12)||12)+':'+('0'+d.getUTCMinutes()).slice(-2)+(h<12?' AM':' PM');}
function slot(ms){var h=new Date(ms+IST).getUTCHours();if(h>=FROM&&h<TO)return ms;return Math.floor((ms+IST)/DAY)*DAY-IST+(h>=TO?DAY:0)+FROM*3600000;}
function iso(ms){return new Date(ms+IST).toISOString().slice(0,10);}
function dmy(s){return s.slice(8,10)+'.'+s.slice(5,7)+'.'+s.slice(0,4);}
function esc(s){return String(s).replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c];});}
function num(s){return parseFloat(String(s||0).replace(/,/g,''))||0;}

/* ---- BW report ---- */
// the report's own window: the hidden frame itself, or a frame inside it
function find(w,test,n){try{if(test(w))return w;for(var i=0;i<w.frames.length&&n<4;i++){var r=find(w.frames[i],test,n+1);if(r)return r;}}catch(e){}return null;}
var VAR='DLG_VARIABLE_vsc_cvl_VAR_';
async function report(from,to){
  var fr=document.createElement('iframe');fr.style.cssText='position:fixed;left:-3000px;top:0;width:1200px;height:700px';fr.src=REPORT;document.body.appendChild(fr);
  try{
    var isVar=function(w){return w.document.getElementById(VAR+'2_INPUT_inp');},ready=function(w){return w.sapbi_page&&w.document.readyState==='complete';};
    var top=function(){return fr.contentWindow;};
    var login=function(){var bad=false;try{bad=!!find(top(),function(w){return w.document.querySelector('input[type=password]');},0);}catch(e){}if(bad)throw stopErr('BW_LOGIN');};
    var w=await until(function(){login();return find(top(),function(x){return ready(x)&&isVar(x);},0);},90000,'BW_OPEN');
    w.document.getElementById(VAR+'1_INPUT_inp').value=STORES.join(';');
    w.document.getElementById(VAR+'2_INPUT_inp').value=from===to?dmy(to):dmy(from)+' - '+dmy(to);
    var ok=[].filter.call(w.document.querySelectorAll('a'),function(e){return e.textContent.trim()==='OK';})[0];if(!ok)throw new Error('BW_CHANGED');ok.click();
    var cells=function(x,re){return [].some.call(x.document.querySelectorAll('td'),function(e){return re.test(e.textContent.trim());});};
    var none=function(x){return /No applicable data|no data (was |is )?(found|available)/i.test(x.document.body.innerText);};
    w=await until(function(){return find(top(),function(x){return ready(x)&&!isVar(x)&&(cells(x,/^HJ\d\d$/)||none(x));},0);},120000,'BW_SLOW');
    if(none(w)&&!cells(w,/^HJ\d\d$/))return {empty:true};
    w.sapbi_page.sendCommandArrayWoEvent([['TARGET_DATA_PROVIDER_REF_LIST','',0,[['TARGET_DATA_PROVIDER_REF','DP_1',0]]],['FIRST_CHARACTERISTIC','4POS_COUNTER-COUNTER_NO',0],['SECOND_CHARACTERISTIC','0MATERIAL',0],['BI_COMMAND_TYPE','EXCHANGE',0]]);
    w=await until(function(){return find(top(),function(x){return ready(x)&&cells(x,/^\d{9,18}$/);},0);},120000,'BW_SLOW');
    return read(await csv(w));
  }finally{fr.remove();}
}
// "Export to CSV": the report's own export command, with the form it would submit sent by fetch instead, so nothing is downloaded
async function csv(w){
  var P=w.HTMLFormElement.prototype,old=P.submit,cap=null;
  P.submit=function(){cap={a:this.action,n:Array.from(new w.FormData(this))};};
  try{var q=new w.sapbi_CommandSequence();q.addCommand(w.sapbi_createParameterList([['DATA_PROVIDER_REF','DP_1',0],['EXPORT_FORMAT','CSV',0],['BI_COMMAND_TYPE','EXPORT',0]]));
    w.sapbi_page.formSendParameterList2TargetFrame(q,'__none',false,false);}finally{P.submit=old;w.sapbi_page.m_hasSendLock=false;}
  if(!cap)throw new Error('BW_CHANGED');
  var h=await (await w.fetch(cap.a,{method:'POST',body:new URLSearchParams(cap.n)})).text(),i=h.indexOf('GET_MIME');if(i<0)throw new Error('BW_EXPORT');
  var s=i;while(s>0&&h[s]!=='"'&&h[s]!=="'")s--;var u=h.slice(s+1,h.indexOf(h[s],i));
  u=u.replace(/\\x([0-9a-fA-F]{2})|\\u([0-9a-fA-F]{4})/g,function(m,a,b){return String.fromCharCode(parseInt(a||b,16));}).replace(/\\(.)/g,'$1').replace(/&amp;/g,'&');
  var r=await w.fetch(u);if(!r.ok)throw new Error('BW_EXPORT');return r.text();
}
function read(t){
  var L=t.split(/\r?\n/).filter(Boolean).map(function(x){return x.replace(/^\uFEFF?"/,'').replace(/"$/,'').split('";"');});
  var h=-1;L.some(function(r,i){if(r[0]==='Bill Date'){h=i;return true;}});if(h<0)throw new Error('BW_CHANGED');
  var H=L[h],mi=H.indexOf('Material'),qi=H.indexOf('Total Bill Qty'),vi=H.indexOf('Total Bill Value');if(H[1]!=='Store'||mi<0||qi<0||vi<0)throw new Error('BW_CHANGED');
  var rows=[],q=0,v=0,st={},ds={},tot=null;
  L.slice(h+1).forEach(function(r){if(r[0]==='Overall Result'){tot=r;return;}if(!/^\d\d\.\d\d\.\d{4}$/.test(r[0]))return;
    var a=num(r[qi]),b=num(r[vi]);q+=a;v+=b;st[r[1]]=1;ds[r[0]]=1;rows.push([r[0],r[1],r[2],r[mi],r[mi+1],a,b]);});
  if(!rows.length)return {empty:true};
  // BW shows rounded lines, so a small gap to its own total is normal; anything more means the file is not complete
  if(!tot||Math.abs(num(tot[qi])-q)>Math.max(20,q*0.01)||Math.abs(num(tot[vi])-v)>Math.max(100,v*0.002))throw new Error('BW_TOTAL');
  return {rows:rows,qty:num(tot[qi]),val:num(tot[vi]),stores:Object.keys(st).length,dates:Object.keys(ds)};
}

/* ---- Trackers tab ---- */
function post(m){m.vmmAsale=1;try{A.portal.postMessage(m,PORTAL);}catch(e){}}
async function portalReady(){
  if(!A.portal||A.portal.closed){A.needOpen=true;throw new Error('PORTAL_CLOSED');}
  A.heard=null;var n=0,t0=Date.now(),re=false;
  await until(function(){if(A.portal.closed){A.needOpen=true;throw stopErr('PORTAL_CLOSED');}
    if(n++%8===0)post({t:'ping'});
    var s=A.heard&&A.heard.t==='state'?A.heard.s:'';if(s==='ready')return true;
    if(s==='notam')throw stopErr('PORTAL_NOTAM');
    if(s==='login')say('Article-wise sale is read. <u>Sign in to the Trackers portal tab</u> as AM and it continues by itself.','#b45309');
    else if(!A.heard&&!re&&Date.now()-t0>30000){re=true;A.portal.location.href='https://vmm-jharkhand.github.io/trackers/?r='+Date.now()+'#asale';}
    return false;},10*60000,'PORTAL_SILENT').catch(function(e){throw A.heard&&A.heard.s==='login'?new Error('PORTAL_LOGIN'):e;});
}
function hand(d){return new Promise(function(res,rej){var id=Date.now()+'',end=Date.now()+120000,f=function(){if(Date.now()>end)fin(rej,new Error('PORTAL_SILENT'));},fin=function(g,x){A.onmsg=null;A.subs=A.subs.filter(function(y){return y!==f;});g(x);};
  A.onmsg=function(m){if(m.t==='done'&&m.id===id)fin(m.ok?res:rej,m.ok?m:new Error('Portal: '+m.err));};A.subs.push(f);post({t:'sale',id:id,rows:d.rows});});}

var TXT={BW_LOGIN:'Your BW session has ended. <a href="'+REPORT.replace(/&/g,'&amp;')+'" target="_blank" style="color:#fff">Sign in here</a> (new tab) and keep this tab open.',BW_OPEN:'the BW report did not open.',BW_SLOW:'BW took too long.',BW_CHANGED:'the BW report layout has changed. Please tell Claude.',BW_EXPORT:'BW did not give the export.',BW_TOTAL:'the BW lines did not match the report total, so nothing was saved.',
  PORTAL_CLOSED:'the Trackers portal tab is closed. Open it with the button below.',PORTAL_NOTAM:'the Trackers portal is not signed in as AM.',PORTAL_LOGIN:'the Trackers portal is not signed in.',PORTAL_SILENT:'the Trackers portal tab did not answer. Open it again with the button below.'};
function run(){
  if(window.__asBusy)return;window.__asBusy=1;var t0=Date.now(),today=iso(t0),full=A.day!==today,from=full?iso(t0-DAY):today,bad='',msg='';
  A.needOpen=false;document.title='… Article-wise sale';say('Reading the article-wise sale from BW… (up to a minute, keep this tab open)');
  report(from,today).then(async function(d){
    if(d.empty){msg='No sale in BW yet for '+dmy(today)+'.';return;}
    say('Article-wise sale read. Updating the trackers…');await portalReady();say('Article-wise sale read. Updating the trackers…');
    await hand(d);A.day=today;
    msg='✅ Article-wise sale updated<br>'+d.dates.join(', ')+' · '+d.stores+' stores · '+d.rows.length.toLocaleString('en-IN')+' lines · Qty '+d.qty.toLocaleString('en-IN')+' · Value ₹'+d.val.toLocaleString('en-IN')+(d.stores<STORES.length&&d.dates.length===1?'<br>Stores with no sale in BW yet: '+STORES.filter(function(s){return !d.rows.some(function(r){return r[1]===s;});}).join(', '):'');
  }).catch(function(e){var m=String(e&&e.message||e);if(m==='PORTAL_SILENT')A.needOpen=true;bad='Article-wise sale NOT updated: '+(TXT[m]||esc(m));})
  .then(function(){window.__asBusy=0;var now=Date.now();if(!A.on){document.title=A.title;return;}
    A.next=slot(bad?now+RETRY:Math.max(now+60000,t0+EVERY));
    if(bad){say(bad+'<br>Trying again at '+clock(A.next)+'.','#d93025');document.title='⚠ Article-wise sale';}
    else{say(msg+'<br>Auto update is ON: next at '+clock(A.next)+', then every 30 minutes till 11 PM. Keep this tab and the Trackers tab open.','#1b7f3b');document.title='● Article-wise sale '+clock(now);}
  });
}
if(!A.sub){A.sub=function(){if(A.on&&!window.__asBusy&&A.next&&Date.now()>=A.next&&A.run){var s=slot(Date.now());if(s>Date.now())A.next=s;else A.run();}};}
if(A.subs.indexOf(A.sub)<0)A.subs.push(A.sub);A.run=run;
openPortal();run();
})();
