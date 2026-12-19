/* Live Sale phone update (19 Dec 2026). Run from the "Update Live Sale" bookmark while signed in to the sales portal
   (sales.vishalmegamart.com:8027). The bookmark sets window.__LSK (update key) and evals this file. Same pull as the laptop update. */
(function(){
if(!/sales\.vishalmegamart\.com/.test(location.host)){alert('This tab is not the sales portal. Opening it now: when its Home page shows, tap the Update Live Sale bookmark again from that same tab.');location.href='https://sales.vishalmegamart.com:8027/Home';return;}
if(window.__lsBusy){return;}window.__lsBusy=1;
var box=document.getElementById('__lsBox');if(!box){box=document.createElement('div');box.id='__lsBox';document.body.appendChild(box);}
box.style.cssText='position:fixed;left:10px;right:10px;top:10px;z-index:2147483647;background:#0068A9;color:#fff;font:600 16px/1.4 system-ui,Arial,sans-serif;padding:14px 16px;border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.35)';
function say(t,c){box.style.background=c||'#0068A9';box.innerHTML=t+'<div style="font-weight:400;font-size:13px;margin-top:6px;opacity:.9">Tap here to close</div>';}
box.onclick=function(){if(!window.__lsBusy)box.remove();};
say('Updating Live Sale… (about 1–2 minutes, keep this page open)');
var t0=Date.now(),tick=setInterval(function(){if(window.__lsBusy)say('Updating Live Sale… '+Math.round((Date.now()-t0)/1000)+'s (keep this page open)');},5000);
(async()=>{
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
const pull=async dt=>{
  await post('DateType='+dt);
  const tga={},tnames={};
  try{const ah=await post('Storestype=ALL');const ar=await get(ulink(ah)||'/User');
    await Promise.all(slist(ar).map(async s=>{const h=hd(await get(s.h));tga[s.c]=[Math.round((parseFloat(h[3])||0)*1e5),Math.round((parseFloat(h[4])||0)*1e5),parseFloat(h[0])];tnames[s.c]=s.n;}));
  }finally{await post('Storestype=LFL');}
  const homeD=await get('/Home');
  if(homeD.getElementById('selectStoresType')&&homeD.getElementById('selectStoresType').value!=='LFL')throw new Error('NOT_LFL_MODE');
  const rd=await get(ulink(homeD)||'/User'),stores=slist(rd);
  if(!stores.length)throw new Error('NO_STORES');
  const lu=(rd.body.innerText.match(/Last Updated\s*:\s*(\d{2})-([A-Za-z]{3})-(\d{4})\s+(\d{2}):(\d{2})/)||[]);
  const ist=new Date(Date.now()+19800000).toISOString(),lud=lu[3]?lu[3]+'-'+MI[lu[2]]+'-'+lu[1]:null,bd=(homeD.getElementById('selectdateVal')||{}).value||'';
  const date=/^\d{4}-\d{2}-\d{2}$/.test(bd)?bd:(lud||ist.slice(0,10));
  const time=(lud&&lud===date&&lu[4])?lu[4]+':'+lu[5]:((lud||ist.slice(0,10))>date?'23:59':ist.slice(11,16));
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
  const snap={date,time,at:ist.slice(0,16).replace('T',' '),by:'Sales portal (phone)',st,names,divs:DIVS,segOf:SEGOF,region,tga,tnames,ssr};
  const r=await fetch(API,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({action:'liveIngest',key:KEY,snap})}).then(r=>r.json());
  return {ok:r.ok,err:r.error,date,time,stores:Object.keys(st).length,targetStores:Object.keys(tga).length,ssrRows:r.data&&r.data.ssrRows};
};
const out=[],hr=+new Date(Date.now()+19800000).toISOString().slice(11,13);
try{ if(hr<11) out.push(await pull('Yesterday')); out.push(await pull('Today')); }
finally{ try{await post('DateType=Today');}catch(e){} }
return out;
})().then(function(out){
  var last=out[out.length-1],ok=out.every(function(x){return x.ok;}),tm=String(last.time||''),h=+tm.slice(0,2),t12=tm?((h%12)||12)+':'+tm.slice(3,5)+(h<12?' AM':' PM'):'';
  if(!ok){say('Live Sale NOT updated: '+(out.map(function(x){return x.err;}).filter(Boolean).join('; ')||'tracker refused the data'),'#d93025');return;}
  say('✅ Live Sale updated<br>Data as of '+(last.time==='23:59'?'full day':t12)+' · '+last.stores+' stores · targets '+last.targetStores+' · SSR '+(last.ssrRows?Number(last.ssrRows).toLocaleString('en-IN')+' rows':'not updated')+(out.length>1?'<br>Yesterday\'s full-day sale saved too.':''),'#1b7f3b');
}).catch(function(e){var m=String(e&&e.message||e);
  say(/NOT_SIGNED_IN/.test(m)?'Your sales portal session has ended. Sign in again, then tap the bookmark.':/NO_KEY/.test(m)?'Bookmark is missing the update key. Ask Claude for the bookmark again.':'Live Sale NOT updated: '+m,'#d93025');
}).then(function(){clearInterval(tick);window.__lsBusy=0;});
})();
