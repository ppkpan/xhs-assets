window.__A=async function(o){const R=__R();const log=[];const base='https://raw.githubusercontent.com/ppkpan/xhs-assets/up/';
 const vin=[...R.querySelectorAll('input[type=file]')].find(i=>i.accept.includes('video'));
 log.push(await __fileTo(vin,[...Array(o.parts).keys()].map(i=>`${base}u/${o.n}.${String(i).padStart(2,'0')}`),o.name,'video/mp4'));
 await __sleep(3000);
 const ed=R.querySelector('.input-editor');ed.focus();document.execCommand('selectAll',false);document.execCommand('delete',false);document.execCommand('insertText',false,o.desc);log.push('desc');
 const st=[...R.querySelectorAll('input')].find(i=>(i.placeholder||'').includes('短标题'));__setInput(st,o.short);log.push('short');
 await __clickT('选择链接');await __clickT('商品',1200);await __clickT('选择需要添加的商品',2500);
 const rows=[...R.querySelectorAll('tr')].filter(e=>__vis(e)&&e.innerText.includes(o.prod)&&!(o.excl&&e.innerText.includes(o.excl)));if(!rows.length)throw 'noprod';
 rows[0].scrollIntoView();(rows[0].querySelector('[class*=radio]')||rows[0]).click();await __sleep(600);
 const add=[...R.querySelectorAll('button')].find(b=>__vis(b)&&/^添加/.test(b.innerText.trim()));add.click();await __sleep(1500);
 try{await __btn('确认',1200)}catch(e){}
 await __clickT('定时',1000);

 const lk=[...R.querySelectorAll('*')].filter(e=>__vis(e)&&e.children.length==0&&(e.innerText||'').includes('｜')).map(e=>e.innerText);log.push(lk.join('/'));
 return log};
window.__day=async(d)=>{const R=__R();const c=[...R.querySelectorAll('.weui-desktop-picker__date td, .weui-desktop-picker__date a, .weui-desktop-picker__date span')].filter(e=>__vis(e)&&e.innerText.trim()===d);c.forEach(x=>{});const pick=c.filter(x=>!/faded|disabled|gray/.test(x.className));pick[0].click();await __sleep(500);return [c.length,pick.map(x=>x.className)]};
'ok3'
