window.__settime=async(h,m)=>{const R=__R();const hs=[...R.querySelectorAll('.weui-desktop-picker__time__hour *')].filter(e=>e.children.length==0&&e.innerText.trim()===h);hs[0].click();await __sleep(400);const ms=[...R.querySelectorAll('.weui-desktop-picker__time__minute *')].filter(e=>e.children.length==0&&e.innerText.trim()===m);ms[0].click();await __sleep(400);return [hs.length,ms.length]};
window.__cov=async(n)=>{const R=__R();const W=__W();const ins=[...R.querySelectorAll('input[type=file]')].filter(i=>i.accept.includes('image'));const inp=ins[ins.length-1];const b=await (await fetch('https://raw.githubusercontent.com/ppkpan/xhs-assets/up/c/'+n+'.jpg')).blob();const f=new W.File([b],n+'.jpg',{type:'image/jpeg'});const dt=new W.DataTransfer();dt.items.add(f);inp.files=dt.files;inp.dispatchEvent(new W.Event('change',{bubbles:true}));await __sleep(2500);return [ins.length,b.size]};
window.__btn=async(t,ms=800)=>{const R=__R();const b=[...R.querySelectorAll('button')].filter(b=>__vis(b)&&b.innerText.trim()===t);if(!b.length)throw 'nobtn '+t;b[b.length-1].click();await __sleep(ms);return t};
window.__all=async function(o){const R=__R();const log=[];const base='https://raw.githubusercontent.com/ppkpan/xhs-assets/up/';
 const vin=[...R.querySelectorAll('input[type=file]')].find(i=>i.accept.includes('video'));
 log.push(await __fileTo(vin,[...Array(o.parts).keys()].map(i=>`${base}u/${o.n}.${String(i).padStart(2,'0')}`),o.name,'video/mp4'));
 await __sleep(3000);
 const ed=R.querySelector('.input-editor');ed.focus();document.execCommand('selectAll',false);document.execCommand('delete',false);document.execCommand('insertText',false,o.desc);log.push('desc');
 const st=[...R.querySelectorAll('input')].find(i=>(i.placeholder||'').includes('短标题'));__setInput(st,o.short);log.push('short');
 const loc=[...R.querySelectorAll('[class*=position]')].find(__vis);if(loc){loc.click();await __sleep(1000);const e=__leaf('不显示位置');if(e){e.click();await __sleep(600);log.push('loc')}else log.push('locfail')}
 await __clickT('选择链接');await __clickT('商品',1200);await __clickT('选择需要添加的商品',2500);
 const rows=[...R.querySelectorAll('tr')].filter(e=>__vis(e)&&e.innerText.includes(o.prod));if(!rows.length)throw 'noprod';
 rows[0].scrollIntoView();(rows[0].querySelector('[class*=radio]')||rows[0]).click();await __sleep(600);
 const add=[...R.querySelectorAll('button')].find(b=>__vis(b)&&/^添加/.test(b.innerText.trim()));add.click();await __sleep(1500);
 try{await __btn('确认',1200)}catch(e){}
 log.push('prod');
 await __clickT('定时',1000);const ti=[...R.querySelectorAll('input')].find(i=>i.placeholder==='请选择发表时间');ti.click();await __sleep(800);
 const day=[...R.querySelectorAll('.weui-desktop-picker__date *')].filter(e=>__vis(e)&&e.children.length==0&&e.innerText.trim()===o.day&&!/disabled|faded/.test(e.className+(e.parentElement.className||'')));
 if(day.length){day[day.length>1?day.length-1:0].click();await __sleep(600)}
 // reopen time list
 const tin=[...R.querySelectorAll('.weui-desktop-picker__time input, [class*=picker__time] input')].find(__vis);if(tin){tin.click();await __sleep(600)}
 log.push(await __settime(o.h,o.m));document.body.click();await __sleep(500);log.push(ti.value);
 const oc=[...R.querySelectorAll('*')].filter(e=>__vis(e)&&e.children.length==0&&(e.innerText||'').startsWith('声明后'))[0];
 const lab=oc.closest('label')||oc.parentElement;(lab.querySelector('input,[class*=checkbox]')||lab).click();await __sleep(1500);
 const ag=[...R.querySelectorAll('*')].filter(e=>__vis(e)&&e.children.length==0&&(e.innerText||'').startsWith('我已阅读并同意'))[0];
 if(ag){const l2=ag.closest('label')||ag.parentElement;(l2.querySelector('input,[class*=checkbox]')||l2).click();await __sleep(500);await __btn('声明原创',1500);log.push('orig')}else log.push('noorigdlg');
 const tag=[...R.querySelectorAll('input')].find(i=>i.placeholder==='选择视频标注');tag.click();await __sleep(800);await __clickT('含AI生成内容',800);log.push('ai');
 await __clickT('编辑',2000);log.push(await __cov(o.cov));await __btn('确认',2000);log.push('cov');
 return log};
'ok2'
