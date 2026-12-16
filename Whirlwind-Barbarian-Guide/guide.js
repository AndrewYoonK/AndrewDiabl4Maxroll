const $=s=>document.querySelector(s), labels=['시작','중반','최종','고단 공략','빠른 파밍'],en=['Starter','Midgame','Endgame','Push','Speedfarm'],panel=$('#panel'),tip=$('#tip');
let step=0,stat=0,small=false,owner,pinned=false;
function closeTip(){tip.hidden=true;tip.className='';pinned=false;owner=null}
function show(el,pin=false){
 if(!el||pinned)return;
 if(el!==owner){owner=el;tip.innerHTML=tips[el.dataset.tip];tip.hidden=false;tip.scrollTop=0}
 if(pin)tip.insertAdjacentHTML('afterbegin','<button class=iconClose aria-label=닫기>×</button>');pinned=pin;tip.classList.toggle('pin',pin);
 const r=el.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;
 tip.style.left=Math.max(5,Math.min(innerWidth-w-5,r.right+12+w<innerWidth?r.right+12:r.left-w-12))+'px';
 tip.style.top=Math.max(5,Math.min(innerHeight-h-5,r.top+(r.height-h)/2))+'px'
}
function render(){
 closeTip();window.syncMaps?.();let d=pages[step];
 $('#prev').disabled=!step;$('#next').disabled=step===4;
 for(let [s,v] of [['nav',step],['.tabs',stat]])$(s).querySelectorAll('button').forEach((x,i)=>x.setAttribute('aria-pressed',i===v));
 panel.innerHTML=stat?(small?d.compact:d.stats):d.gear;
 if(stat){
 panel.querySelector('button').onclick=()=>{small=!small;render()};
 panel.querySelectorAll('.d4t-item').forEach((x,i)=>{let j=[0,1,2,3,4,7,8,9,5,10,6,11,22,23,24,25,26,27,28][i];if(j!=null)x.dataset.tip=d.ids[j]})
 }else panel.querySelectorAll('.equipment_TalismanListItem__kkzXm').forEach(x=>{let a=x.querySelector('[data-tip]');if(a){x.dataset.tip=a.dataset.tip;delete a.dataset.tip}});
 $('#caption').textContent='소용돌이 야만용사 · '+labels[step]+' 장비';$('article').innerHTML=d.html;
 document.querySelectorAll('main [data-tip]').forEach(x=>{x.tabIndex=0;let t=document.createElement('div');t.innerHTML=tips[x.dataset.tip];x.setAttribute('aria-label',t.textContent.slice(0,65))})
}
labels.forEach((s,i)=>{let x=document.createElement('button');x.textContent=s;x.title=en[i];x.onclick=()=>{step=i;render()};$('#variants').append(x)});
$('.tabs').querySelectorAll('button').forEach((x,i)=>x.onclick=()=>{stat=i;render()});
$('#prev').onclick=()=>{step--;render()};$('#next').onclick=()=>{step++;render()};
$('#fold').onclick=()=>{let c=$('#content');c.hidden=!c.hidden;$('#fold').setAttribute('aria-expanded',!c.hidden)};
document.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')show(e.target.closest('[data-tip]'))});
document.addEventListener('pointerout',e=>{if(!pinned&&owner&&!owner.contains(e.relatedTarget))closeTip()});
document.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))show(e.target.closest('[data-tip]'))});
document.addEventListener('focusout',()=>{if(!pinned)closeTip()});
document.addEventListener('click',e=>{if(e.target.closest('.iconClose')){closeTip();return}if(tip.contains(e.target))return;let x=e.target.closest('[data-tip]'),was=pinned&&owner===x;closeTip();if(!was)show(x,true)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTip();if(e.key==='Enter'&&e.target.matches('[data-tip]:not(button)'))e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))});
window.addEventListener('wheel',e=>{if(e.target.closest('.viewport')||!owner||pinned||tip.scrollHeight<=tip.clientHeight)return;if(e.deltaY>0?tip.scrollTop+tip.clientHeight<tip.scrollHeight-1:tip.scrollTop>0){e.preventDefault();tip.scrollTop+=e.deltaY}},{passive:false});
window.addEventListener('resize',closeTip);window.addEventListener('scroll',()=>{if(!pinned)closeTip()});render()



