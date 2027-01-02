/* Live Sale phone update (19 Dec 2026). Run from the "Update Live Sale" bookmark while signed in to the sales portal
   (sales.vishalmegamart.com:8027). The bookmark sets window.__LSK (update key) and evals this file. Same pull as the laptop update.
   On a laptop (27 Dec 2026) one click also starts the auto update: it repeats every 30 minutes, 9 AM to 11 PM, for as long as
   this page stays open and signed in. On a phone each tap is one update, because phones stop pages that are not on screen. */
(function(){
// 31 Dec 2026: on the BW tab the same bookmark updates the article-wise sale instead (asale.js)
if(/^biwprd\.vrpl\.com/.test(location.host)){fetch('https://vmm-jharkhand.github.io/trackers/asale.js?'+Date.now()).then(function(r){return r.text();}).then(function(t){(0,eval)(t);}).catch(function(e){alert('Could not load: '+e);});return;}
if(!/sales\.vishalmegamart\.com/.test(location.host)){alert('This tab is not the sales portal. Opening it now: when its Home page shows, tap the Update Live Sale bookmark again from that same tab.');location.href='https://sales.vishalmegamart.com:8027/Home';return;}
if(window.__lsBusy){return;}
var PHONE=/iPhone|iPad|Android|Mobile/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
var EVERY=30*60000,RETRY=5*60000,LIMIT=10*60000,FROM=9,TO=23;   // auto update: gap, gap after a failure, longest single pull, hours (IST)
// a second click on the same page replaces the running auto update (and keeps its lock)
var A=window.__lsAuto||(window.__lsAuto={});clearInterval(A.timer);A.on=false;A.next=0;
if(A.title===undefined)A.title=document.title;
var box=document.getElementById('__lsBox');if(!box){box=document.createElement('div');box.id='__lsBox';document.body.appendChild(box);}
var BASE='position:fixed;z-index:2147483647;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.35);cursor:pointer;',
  BIG='left:10px;right:10px;top:10px;font:600 16px/1.4 system-ui,Arial,sans-serif;padding:14px 16px;border-radius:12px;',
  SMALL='right:12px;bottom:12px;max-width:340px;font:600 13px/1.4 system-ui,Arial,sans-serif;padding:9px 12px;border-radius:10px;';
var small=false,busyAt=0;
function say(t,c,foot){box.style.cssText=BASE+(small?SMALL:BIG)+'background:'+(c||'#0068A9');box.innerHTML=t+(foot===''?'':'<div style="font-weight:400;font-size:13px;margin-top:6px;opacity:.9">'+(foot||'Tap here to close')+'</div>');
  if(A.on){var b=document.createElement('button');b.textContent='Stop auto update';b.style.cssText='display:block;margin-top:8px;padding:5px 10px;border:1px solid #fff;border-radius:7px;background:transparent;color:#fff;font:600 12px system-ui,Arial,sans-serif;cursor:pointer';b.addEventListener('click',function(e){e.stopPropagation();stop();});box.appendChild(b);}}
box.onclick=function(e){if(window.__lsBusy||e.target.tagName==='A')return;if(A.on){small=true;pill();}else box.remove();};
function clock(ms){var d=new Date(ms+19800000),h=d.getUTCHours();return ((h%12)||12)+':'+('0'+d.getUTCMinutes()).slice(-2)+(h<12?' AM':' PM');}
function istHour(ms){return new Date(ms+19800000).getUTCHours();}
// next pull time, moved to 9 AM when it falls outside 9 AM - 11 PM
function slot(ms){var h=istHour(ms);if(h>=FROM&&h<TO)return ms;var day=86400000,mid=Math.floor((ms+19800000)/day)*day-19800000;return mid+(h>=TO?day:0)+FROM*3600000;}
function nextTxt(){return 'next at '+clock(A.next)+(A.next-Date.now()>6*3600000?' (morning)':'');}
function pill(){if(!A.on)return;if(A.bad){say(A.bad+'<br>Trying again at '+clock(A.next)+'.','#d93025','');document.title='⚠ '+(A.out?'Sign in: ':'')+'Live Sale not updated';}
  else{say('Live Sale auto update is ON<br>'+(A.last?'Updated '+clock(A.last)+' · ':'')+nextTxt(),'#1b7f3b','');document.title='● Live Sale '+(A.last?clock(A.last):'auto');}}
function stop(){A.on=false;clearInterval(A.timer);if(A.release){A.release();A.release=null;}document.title=A.title;small=false;
  if(window.__lsBusy)return;say('Auto update stopped. Click the Update Live Sale bookmark to start it again.');}
// One auto update per browser. Holding this lock also stops Chrome from freezing the page when it is in the background.
function lock(){if(A.release||!navigator.locks)return Promise.resolve(true);
  return new Promise(function(res){navigator.locks.request('liveSaleAuto',{ifAvailable:true},function(l){if(!l){res(false);return;}return new Promise(function(rel){A.release=rel;res(true);});}).catch(function(){res(true);});});}
async function pullAll(auto,signal){
const fetch=(u,o)=>window.fetch(u,Object.assign({signal},o));
const API='https://script.google.com/macros/s/AKfycbwSPywNdYSR_1iM2Y0tnzWtnN9qD2upx8nHpg1pif3qvTwBxiY3qkeIF8QOf9zQamGU/exec',KEY=window.__LSK;
if(!KEY)throw new Error('NO_KEY');
const P=new DOMParser(),get=async h=>{const r=await fetch(h);if(/Login/i.test(r.url))throw new Error('NOT_SIGNED_IN');return P.parseFromString(await r.text(),'text/html');};
const post=async b=>{const r=await fetch('/Home',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:b});if(/Login/i.test(r.url))throw new Error('NOT_SIGNED_IN');return P.parseFromString(await r.text(),'text/html');};
const hd=d=>[...d.querySelectorAll('.clsheading h4')].map(x=>x.textContent.trim());
const ulink=d=>[...d.querySelectorAll('a')].map(a=>a.getAttribute('href')).find(h=>h&&/^\/User\?q=/.test(h));
const slist=d=>[...d.querySelectorAll('a')].filter(a=>/^\/User/.test(a.getAttribute('href')||'')&&/HJ\d+/.test(a.textContent)).map(a=>({c:a.textContent.match(/HJ\d+/)[0],n:a.textContent.trim().replace(/\s+/g,' ').replace(/^.*?HJ\d+\s*/,''),h:a.getAttribute('href')}));
const DIVS=["Mens Upper","Mens Lower","Mens Ethnic","Ladies Western","Ladies Ethnic","Kids Boy","Kids Girl","Kids Infant","Kids Boy Sr","Kids Girl Sr","Household","Home Furnishing","Sports & Toys","Lifestyle","Cdit","Travel Accessories","Stationery","Footwear","Food","Non Food","Staple"];
const SEGOF=[0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,2,2,2];
const MI={Jan:'01',Feb:'02',Mar:'03',Apr:'04',May:'05',Jun:'06',Jul:'07',Aug:'08',Sep:'09',Oct:'10',Nov:'11',Dec:'12'};
const divRead=d=>{const o={};[...d.querySelectorAll('a')].filter(a=>/^\/DivMC/.test(a.getAttribute('href')||'')).forEach(a=>{const b=[...a.querySelectorAll('b')].map(x=>x.textContent.trim());o[b[3]]=[Math.round(+b[1]*1e5),Math.round(+b[2]*1e5),parseFloat(b[0])];});return DIVS.map(n=>o[n]||[0,0,0]);};
const unz=async buf=>{const u=new Uint8Array(buf),dv=new DataView(buf),out={};let p=0;while(p<u.length-4&&dv.getUint32(p,true)===0x04034b50){const m=dv.getUint16(p+8,true),cs=dv.getUint32(p+18,true),nl=dv.getUint16(p+26,true),xl=dv.getUint16(p+28,true);const name=new TextDecoder().decode(u.slice(p+30,p+30+nl));const s=p+30+nl+xl,d=u.slice(s,s+cs);out[name]=m===0?new TextDecoder().decode(d):await new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();p=s+cs;}return out;};
const xl=async url=>{const r=await fetch(url);if(/Login/i.test(r.url))throw new Error('NOT_SIGNED_IN');const f=await unz(await r.arrayBuffer());const T=(d,n)=>[...d.getElementsByTagNameNS('*',n)];const ss=T(P.parseFromString(f['xl/sharedStrings.xml']||'<a/>','text/xml'),'si').map(x=>x.textContent);const sh=P.parseFromString(f['xl/worksheets/sheet.xml']||'<a/>','text/xml');return T(sh,'row').map(r=>T(r,'c').map(c=>{const v=T(c,'v')[0];let x=v?v.textContent:'';if(c.getAttribute('t')==='s')x=ss[+x];return x;}));};
const MN=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const appsSsr=async(sdoc,date)=>{const want=date.slice(8,10)+'-'+MN[+date.slice(5,7)-1]+'-'+date.slice(0,4);const sk={},mk={},rows=[];const links=[...sdoc.querySelectorAll('a')].filter(a=>/^\/DivMC/.test(a.getAttribute('href')||'')).map(a=>({n:[...a.querySelectorAll('b')].map(x=>x.textContent.trim())[3],h:a.getAttribute('href')})).filter(d=>DIVS.indexOf(d.n)>=0);
  for(const d of links){const pg=await get(d.h);const ex=[...pg.querySelectorAll('a')].map(a=>a.getAttribute('href')).find(h=>h&&/ExportExcel/.test(h));if(!ex)continue;const t=await xl(ex);
    t.slice(1).forEach(r=>{if(r[0]!==want)throw new Error('SSR_DATE_MISMATCH');const q=Math.round(+r[8]||0),v=Math.round(+r[9]||0),lq=Math.round(+r[10]||0),lv=Math.round(+r[11]||0);if(!q&&!v&&!lq&&!lv)return;if(!(r[2] in sk))sk[r[2]]=[r[2],r[3]];if(!(r[6] in mk))mk[r[6]]=[r[6],DIVS.indexOf(d.n),r[7]];rows.push([r[2],r[6],q,v,lq,lv]);});}
  const sl=Object.keys(sk).sort(),ml=Object.keys(mk).sort();return {stores:sl.map(k=>sk[k]),mcs:ml.map(k=>mk[k]),rows:rows.map(r=>[sl.indexOf(r[0]),ml.indexOf(r[1]),r[2],r[3],r[4],r[5]])};};
const NEWST=['HJ29','HJ30'],AGMC='113070001 113010025 121080001 122060005 131010028 131020023 133010039 133020033 135010034 113010002 113070002 121020001 122060004 121020003 121020004 263010028 222000007 222000004 342020301 116020001 114010001 114010002 113010026'.split(' '),
  AGDIV=DIVS.slice(0,10).concat(['Home Furnishing','Cdit','Food','Staple']);
// one store's sale of the agenda MCs: {m:{MC:[qty,value]},dt:bill date}; given up (whole) after the time limit or any unreadable page
const newMcs=async(d,c,end)=>{const sd=[...d.querySelectorAll('a')].map(a=>a.getAttribute('href')).find(x=>x&&/SegDiv/.test(x));if(!sd)throw new Error('NO_DIV');
  const m={};let dt='';const links=[...(await get(sd)).querySelectorAll('a')].filter(a=>/^\/DivMC/.test(a.getAttribute('href')||'')).map(a=>({n:[...a.querySelectorAll('b')].map(x=>x.textContent.trim())[3],h:a.getAttribute('href')})).filter(x=>AGDIV.indexOf(x.n)>=0);
  if(!links.length)throw new Error('NO_DIV');
  for(const l of links){if(Date.now()>end)throw new Error('SLOW');const ex=[...(await get(l.h)).querySelectorAll('a')].map(a=>a.getAttribute('href')).find(h=>h&&/ExportExcel/.test(h));if(!ex)continue;
    (await xl(ex)).slice(1).forEach(r=>{if(r[2]!==c||AGMC.indexOf(String(r[6]))<0)return;dt=dt||r[0];if(r[0]!==dt)throw new Error('DATE');const o=m[r[6]]||(m[r[6]]=[0,0]);o[0]+=Math.round(+r[8]||0);o[1]+=Math.round(+r[9]||0);});}
  return {m,dt};};
const pull=async dt=>{
  await post('DateType='+dt);
  const tga={},tnames={},nw={};
  try{const ah=await post('Storestype=ALL');const ar=await get(ulink(ah)||'/User');
    await Promise.all(slist(ar).map(async s=>{const h=hd(await get(s.h));tga[s.c]=[Math.round((parseFloat(h[3])||0)*1e5),Math.round((parseFloat(h[4])||0)*1e5),parseFloat(h[0])];tnames[s.c]=s.n;
      // new stores (29 Dec): ABV and the Today's Agenda MCs, as they are not in the LFL pull below
      if(NEWST.indexOf(s.c)>=0)nw[s.c]={a:parseFloat(h[6])||0,d:s.h};}));
    const end=Date.now()+90000;
    await Promise.all(Object.keys(nw).map(async c=>{try{const x=await newMcs(await get(nw[c].d),c,end);nw[c].m=x.m;nw[c].dt=x.dt;}catch(e){if(/NOT_SIGNED_IN/.test(e.message)||e.name==='AbortError')throw e;}}));
  }finally{await post('Storestype=LFL');}
  const homeD=await get('/Home');
  if(homeD.getElementById('selectStoresType')&&homeD.getElementById('selectStoresType').value!=='LFL')throw new Error('NOT_LFL_MODE');
  const rd=await get(ulink(homeD)||'/User'),stores=slist(rd);
  if(!stores.length)throw new Error('NO_STORES');
  const lu=(rd.body.innerText.match(/Last Updated\s*:\s*(\d{2})-([A-Za-z]{3})-(\d{4})\s+(\d{2}):(\d{2})/)||[]);
  const ist=new Date(Date.now()+19800000).toISOString(),lud=lu[3]?lu[3]+'-'+MI[lu[2]]+'-'+lu[1]:null,bd=(homeD.getElementById('selectdateVal')||{}).value||'';
  const date=/^\d{4}-\d{2}-\d{2}$/.test(bd)?bd:(lud||ist.slice(0,10));
  const time=(lud&&lud===date&&lu[4])?lu[4]+':'+lu[5]:((lud||ist.slice(0,10))>date?'23:59':ist.slice(11,16));
  const want=date.slice(8,10)+'-'+MN[+date.slice(5,7)-1]+'-'+date.slice(0,4);
  Object.keys(nw).forEach(c=>{const x=nw[c],o={};if(x.a>0)o.a=Math.round(x.a*10)/10;if(x.m&&(!x.dt||x.dt===want)){o.m=x.m;o.v=2;}if(tga[c]&&(o.a||o.m))tga[c][3]=o;});
  const rsd=[...rd.querySelectorAll('a')].map(a=>a.getAttribute('href')).find(h=>h&&/^\/SegDiv/.test(h));
  const sdoc=rsd?await get(rsd):null;
  const region=sdoc?divRead(sdoc):null;
  const st={},names={};
  await Promise.all(stores.map(async s=>{
    const d=await get(s.h),h=hd(d);
    const sd=[...d.querySelectorAll('a')].map(a=>a.getAttribute('href')).find(x=>x&&/SegDiv/.test(x));
    const [seg,dv]=await Promise.all([fetch('/User/SegDevWiseSaleValuechart?dashboard_type=LFL&billdate='+date+'&rpt_type=S&rpt_filter='+s.c+'&link_type=UD').then(r=>r.json()),sd?get(sd).then(divRead):Promise.resolve(null)]);
    const ty=seg[1].map(v=>Math.round(v*1e5)),ly=seg[2].map(v=>Math.round(v*1e5)),at=parseFloat(h[6])||0,al=parseFloat(h[7])||0;
    st[s.c]={ty,ly,nob:[at?Math.round((ty[0]+ty[1]+ty[2])/at):0,al?Math.round((ly[0]+ly[1]+ly[2])/al):0],dv:dv||DIVS.map(()=>[0,0,0])};names[s.c]=s.n;
  }));
  let ssr=null;try{ssr=sdoc?await appsSsr(sdoc,date):null;}catch(e){if(/NOT_SIGNED_IN/.test(e.message))throw e;ssr=null;}
  // the portal keeps one date and one ALL/LFL choice per login: if either was changed in another tab during the pull, do not save a mix
  const endD=await get('/Home'),val=(d,i)=>(d.getElementById(i)||{}).value;
  if(val(endD,'selectStoresType')!==val(homeD,'selectStoresType')||val(endD,'selectdateVal')!==val(homeD,'selectdateVal'))throw new Error('PORTAL_CHANGED');
  const snap={date,time,at:ist.slice(0,16).replace('T',' '),by:PHONE?'Sales portal (phone)':auto?'Sales portal (auto)':'Sales portal (laptop)',st,names,divs:DIVS,segOf:SEGOF,region,tga,tnames,ssr};
  const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'liveIngest',key:KEY,snap})}).then(r=>r.json());
  return {ok:r.ok,err:r.error,date,time,stores:Object.keys(st).length,targetStores:Object.keys(tga).length,ssrRows:r.data&&r.data.ssrRows};
};
// yesterday's final sale: with the first update of the day at any hour (it starts the day's SSR - MTD), and with every update before 11 AM
const out=[],now=new Date(Date.now()+19800000).toISOString(),hr=+now.slice(11,13),YK='__lsYday';let yd='';try{yd=localStorage.getItem(YK)||'';}catch(e){}
try{ if(hr<11||yd!==now.slice(0,10)){ const y=await pull('Yesterday'); out.push(y); if(y.ok&&y.ssrRows)try{localStorage.setItem(YK,now.slice(0,10));}catch(e){} } out.push(await pull('Today')); }
finally{ try{await post('DateType=Today');}catch(e){} }
return out;
}
function run(auto){
if(window.__lsBusy)return Promise.resolve();window.__lsBusy=1;busyAt=Date.now();small=auto;
var foot=auto?'Keep this tab open':'Please wait';
say('Updating Live Sale… (about 1–2 minutes, keep this page open)','',foot);
var ctl=new AbortController(),tick=setInterval(function(){if(Date.now()-busyAt>LIMIT)ctl.abort();say('Updating Live Sale… '+Math.round((Date.now()-busyAt)/1000)+'s (keep this page open)','',foot);},5000);
var msg='',bad='',out=false;
return pullAll(auto,ctl.signal).then(function(res){
  var last=res[res.length-1],ok=res.every(function(x){return x.ok;}),tm=String(last.time||''),h=+tm.slice(0,2),t12=tm?((h%12)||12)+':'+tm.slice(3,5)+(h<12?' AM':' PM'):'';
  if(!ok){bad='Live Sale NOT updated: '+(res.map(function(x){return x.err;}).filter(Boolean).join('; ')||'tracker refused the data');return;}
  msg='✅ Live Sale updated<br>Data as of '+(last.time==='23:59'?'full day':t12)+' · '+last.stores+' stores · targets '+last.targetStores+' · SSR '+(last.ssrRows?Number(last.ssrRows).toLocaleString('en-IN')+' rows':'not updated')+(res.length>1?'<br>Yesterday\'s full-day sale saved too.':'');
}).catch(function(e){var m=String(e&&e.message||e);out=/NOT_SIGNED_IN/.test(m);
  bad=out?(A.on?'Your sales portal session has ended. <a href="/Home" target="_blank" style="color:#fff">Sign in here</a> (new tab) and keep this tab open: auto update then continues by itself.':'Your sales portal session has ended. Sign in again, then tap the bookmark.'):/NO_KEY/.test(m)?'Bookmark is missing the update key. Ask Claude for the bookmark again.':/PORTAL_CHANGED/.test(m)?'Live Sale NOT updated: the date or ALL/LFL was changed on the portal during the update.':/abort/i.test(m)?'Live Sale NOT updated: the portal took too long.':'Live Sale NOT updated: '+m;
}).then(function(){clearInterval(tick);window.__lsBusy=0;
  var now=Date.now();A.bad=bad;A.out=out;if(!bad)A.last=now;A.next=slot(bad?now+RETRY:Math.max(now+60000,busyAt+EVERY));
  if(A.on&&(auto||bad)){small=true;pill();return;}
  if(A.on){pill();small=false;say(msg+'<br>Auto update is ON: '+nextTxt()+', then every 30 minutes till 11 PM. Keep this tab open and use another tab to see the portal.<br>Article-wise sale: <a href="http://biwprd.vrpl.com:50300/irj/servlet/prt/portal/prtroot/pcd!3aportal_content!2fcom.sap.pct!2fplatform_add_ons!2fcom.sap.ip.bi!2fiViews!2fcom.sap.ip.bi.bex?QUERY=POS_SALE_COUNTER_VAL_Q001&amp;VARIABLE_SCREEN=X&amp;DUMMY=2" target="_blank" style="color:#fff">open the BW report</a> and click this same bookmark there.','#1b7f3b','Tap here to make this small');return;}
  document.title=A.title;
  if(bad)say(bad,'#d93025');else say(msg+(A.other?'<br>Auto update is already ON in another tab.':''),'#1b7f3b');
});}
if(PHONE){run(false);return;}
A.other=false;
lock().then(function(got){
  A.other=!got;A.on=got;
  // the due time is a clock time, so a laptop that slept catches up within a minute of waking
  if(got)A.timer=setInterval(function(){if(A.on&&!window.__lsBusy&&A.next&&Date.now()>=A.next){var s=slot(Date.now());if(s>Date.now()){A.next=s;pill();}else run(true);}},20000);
  run(false);
});
})();
