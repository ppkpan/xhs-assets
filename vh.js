window.__R=()=>document.querySelector('wujie-app').shadowRoot;
window.__W=()=>{const f=document.querySelector('iframe');return (f&&f.contentWindow)||window};
window.__sleep=ms=>new Promise(r=>setTimeout(r,ms));
window.__vis=e=>!!(e&&e.offsetParent!==null);
window.__byText=(t,sel='*')=>{const all=[...__R().querySelectorAll(sel)].filter(e=>__vis(e)&&e.innerText&&e.innerText.trim()===t);all.sort((a,b)=>a.innerText.length-b.innerText.length||b.querySelectorAll('*').length-a.querySelectorAll('*').length);return all[all.length-1]||null};
window.__leaf=(t)=>{const all=[...__R().querySelectorAll('*')].filter(e=>__vis(e)&&e.innerText&&e.innerText.trim()===t&&![...e.children].some(c=>c.innerText&&c.innerText.trim()===t));return all[0]||null};
window.__clickT=async(t,ms=800)=>{const e=__leaf(t);if(!e)throw 'notfound '+t;e.click();await __sleep(ms);return t};
window.__setInput=(inp,v)=>{const W=__W();const s=Object.getOwnPropertyDescriptor(W.HTMLInputElement.prototype,'value').set;s.call(inp,v);inp.dispatchEvent(new W.Event('input',{bubbles:true}));inp.dispatchEvent(new W.Event('change',{bubbles:true}))};
window.__fileTo=async(inp,urls,name,type)=>{const bs=[];for(const u of urls){const r=await fetch(u);if(!r.ok)throw 'fetch '+u+' '+r.status;bs.push(await r.blob())}const W=__W();const f=new W.File(bs,name,{type});const dt=new W.DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new W.Event('change',{bubbles:true}));return f.size};
window.__pub=async function(o){const R=__R();const log=[];
 const base='https://raw.githubusercontent.com/ppkpan/xhs-assets/up/';
 const vin=[...R.querySelectorAll('input[type=file]')].find(i=>i.accept.includes('video'));
 log.push(await __fileTo(vin,[...Array(o.parts).keys()].map(i=>`${base}u/${o.n}.${String(i).padStart(2,'0')}`),o.name,'video/mp4'));
 await __sleep(2500);
 const ed=R.querySelector('.input-editor');ed.focus();document.execCommand('insertText',false,o.desc);log.push('desc');
 const st=[...R.querySelectorAll('input')].find(i=>(i.placeholder||'').includes('短标题'));__setInput(st,o.short);log.push('short');
 // location
 const loc=[...R.querySelectorAll('.position-display-wrap, .location-wrap, [class*=position]')].find(__vis);
 if(loc){loc.click();await __sleep(800);try{await __clickT('不显示位置')}catch(e){log.push('locfail')}}else log.push('noloc');
 // link product
 await __clickT('选择链接');await __clickT('商品',1200);await __clickT('选择需要添加的商品',2500);
 const rows=[...R.querySelectorAll('tr, .goods-item, [class*=row]')].filter(e=>__vis(e)&&e.innerText.includes(o.prod));
 const row=rows.sort((a,b)=>a.innerText.length-b.innerText.length)[0];if(!row)throw 'noprod';
 (row.querySelector('input[type=radio],.weui-desktop-form__radio,label,[class*=radio]')||row).click();await __sleep(600);
 await __clickT('添加',1500);try{await __clickT('确认',1200)}catch(e){log.push('noconfirm')}
 log.push('prod');
 return log};
'ok'
