const $ = selector => document.querySelector(selector);
const image = id => '<img alt="" src="images/'+id+'.webp">';
const gear = [
 ['투구','위대한 조리츠의 엄니 투구',3033665540,'힘 · 최대 자원 · 재사용 대기시간 감소','방어도','재사용 대기시간 감소','바르툭에게서 획득'],
 ['가슴 방어구','천부의 힘의 위상',1207659736,'힘 · 최대 자원 · 분노 재생 · 화염 저항','방어도','최대 자원','호라드림 속성 · 광폭화 상태일 때 피해 감소'],
 ['장갑','고르의 파멸적인 손 보호구',3436104238,'취약 피해 · 극대화 피해 · 소용돌이 · 외침 재사용 대기시간 감소','극대화 피해','취약 피해','그리구아르에게서 획득'],
 ['바지','티볼트의 의지',3684888856,'힘 · 방어도 · 번개 저항 · 분노 재생','독 저항 또는 물리 저항','분노 재생','제작 권장'],
 ['장화','분노 관리의 위상',604495231,'힘 · 분노 재생 · 전장의 함성 · 이동 속도','이동 속도','이동 속도','호라드림 속성 · 광폭화 상태일 때 이동 속도'],
 ['목걸이','셀리그의 녹은 심장',2403703919,'극대화 피해 · 취약 피해 · 자원 생성량 · 재사용 대기시간 감소 또는 최대 자원','재사용 대기시간 감소','극대화 피해','장화와 목걸이에 분노 관리의 위상과 전투에 미친 위상을 하나씩 나눠 적용합니다. 목걸이는 아이템 변성으로 위상을 추가하세요.'],
 ['반지 1','검의 달인 위상',4156673044,'극대화 확률 · 극대화 피해 · 취약 피해 · 재사용 대기시간 감소','재사용 대기시간 감소','취약 피해 또는 재사용 대기시간 감소','호라드림 속성 · 광전사의 도가니 세트 개수 +1'],
 ['반지 2','강타자의 위상',3868016484,'극대화 확률 · 극대화 피해 · 취약 피해 · 재사용 대기시간 감소','재사용 대기시간 감소','취약 피해 또는 재사용 대기시간 감소','호라드림 속성 · 광전사의 도가니 세트 개수 +1'],
 ['양손 철퇴','정신 집중의 위상',2870518124,'무기 공격력 · 힘 · 극대화 피해 · 모든 피해','극대화 확률','극대화 피해','호라드림 속성 · 광폭화 상태일 때 공격 속도'],
 ['주 무기 · 도검','라말라드니의 역작',2397813492,'힘 · 최대 자원 · 극대화 피해 · 모든 능력치 또는 물리 피해','극대화 확률','최대 자원','도살자에게서 획득'],
 ['보조 무기 · 도검','으스러뜨리는 위상',799330633,'힘 · 극대화 피해 · 모든 피해','극대화 확률','극대화 피해','호라드림 속성 · 정예에게 주는 피해'],
 ['양손 도검','한아비',2952066822,'힘 · 극대화 확률 · 극대화 피해 · 모든 피해','극대화 확률','극대화 피해','대체 위상 · 출정로의 위상']
];
const effects = {
 "위대한 조리츠의 엄니 투구": "<li class=\"d4t-list-unique d4-color-unique\">이미 <span class=\"d4-color-important\"><span class=\"d4-style-u\">광폭화</span></span> 상태에서 또 다시 <span class=\"d4-color-important\"><span class=\"d4-style-u\">광폭화</span></span>를 획득하면 격노 상태가 되어 주는 피해가 <span class=\"d4-color-random\">[40 - 50]%<span class=\"d4-color-inactive\">[x]</span></span> 증가하고 초당 <span class=\"d4-color-number\">6</span>의 분노, <span class=\"d4-color-number\">10%</span>의 재사용 대기시간 감소 효과를 받습니다.</li>",
 "천부의 힘의 위상": "<li class=\"d4t-list-star d4-color-legendary\">양손 무기 사용 시 피해 감소를 <span class=\"d4-color-random\">[20 - 30]%</span> 획득합니다.</li>",
 "고르의 파멸적인 손 보호구": "<li class=\"d4t-list-unique d4-color-unique\"><span class=\"d4-color-important\">소용돌이</span>가 주는 피해가 <span class=\"d4-color-random\">[75 - 90]%</span> 증가하고 <span class=\"d4-color-number\">2</span>초마다 적들을 끌어당깁니다.</li>",
 "티볼트의 의지": "<li class=\"d4t-list-unique d4-color-unique\"><span class=\"d4-color-important\"><span class=\"d4-style-u\">저지 불가</span></span> 상태인 동안과 그 후 <span class=\"d4-color-number\">5</span>초 동안 주는 피해가 <span class=\"d4-color-random\">[15 - 20]%<span class=\"d4-color-inactive\">[x]</span></span> 증가하고 주 자원 재생을 <span class=\"d4-color-number\">25</span> 획득합니다.</li>",
 "분노 관리의 위상": "<li class=\"d4t-list-star d4-color-legendary\">주 자원이 <span class=\"d4-color-number\">50</span>보다 많을 경우 주는 피해가 <span class=\"d4-color-random\">[15.0 - 20.0]%<span class=\"d4-color-inactive\">[x]</span></span> 증가하고 <span class=\"d4-color-important\"><span class=\"d4-style-u\">광폭화</span></span>를 획득하지만, 주 자원 재생량을 <span class=\"d4-color-number\">3</span> 잃습니다.</li>",
 "검의 달인 위상": "<li class=\"d4t-list-star d4-color-legendary\">시전 시 사용할 수 있는 주 자원에 따라 기술이 주는 피해가 최대 <span class=\"d4-color-random\">[40 - 60]%<span class=\"d4-color-inactive\">[x]</span></span> 증가합니다. 이 효과는 주 자원이 가득 찼을 때 최대의 효과를 발휘합니다.</li>",
 "강타자의 위상": "<li class=\"d4t-list-star d4-color-legendary\"><span class=\"d4-color-important\">철 파편</span>, <span class=\"d4-color-important\">지진</span>, <span class=\"d4-color-important\">먼지 돌풍</span>을 생성하는 기술이 주는 피해가 <span class=\"d4-color-random\">[40.0 - 60.0]%<span class=\"d4-color-inactive\">[x]</span></span> 증가합니다. (야만용사 전용)</li>",
 "정신 집중의 위상": "<li class=\"d4t-list-star d4-color-legendary\">기술에 정신을 집중하는 동안, 모든 피해가 <span class=\"d4-color-random\">[50 - 70]%<span class=\"d4-color-inactive\">[x]</span></span> 증가합니다.</li>",
 "라말라드니의 역작": "<li class=\"d4t-list-unique d4-color-unique\">보유한 분노 1당 기술이 주는 피해가 <span class=\"d4-color-random\">[0.35 - 0.50]%<span class=\"d4-color-inactive\">[x]</span></span> 증가하지만, 전투 중 초당 <span class=\"d4-color-number\">7%</span>의 분노를 소진합니다.</li>",
 "으스러뜨리는 위상": "<li class=\"d4t-list-star d4-color-legendary\"><span class=\"d4-color-important\"><span class=\"d4-style-u\">보강</span></span> 상태에서 주는 피해가 <span class=\"d4-color-random\">[45 - 65]%<span class=\"d4-color-inactive\">[x]</span></span> 증가합니다.</li>",
 "한아비": "<li class=\"d4t-list-mythic d4-color-mythic\">극대화 피해가 <span class=\"d4-color-number\"><span class=\"d4t-value\">120%</span><span class=\"d4-color-inactive\">[x]</span></span> 증가합니다.</li>",
 "담대한 족장의 위상": "<li class=\"d4t-list-star d4-color-legendary\"><span class=\"d4-color-important\">외침</span> 기술 재사용 대기시간이 <span class=\"d4-color-random\">[8.0 - 10.0]</span>초 감소합니다.</li>",
 "셀리그의 녹은 심장": "<li class=\"d4t-list-mythic d4-color-mythic\">피해가 생명력보다 주 자원에 먼저 적용되고, 이렇게 받는 피해가 크게 감소합니다.<br><br>주 자원이 2배로 증가하지만 최대 생명력이 <span class=\"d4-color-number\">75%</span> 감소합니다.</li>"
};
const chief = ['반지 1','담대한 족장의 위상',3828328289,...gear[6].slice(3)];
const runes = [
 [3128664768,'시르','기술을 5번 시전하면 공물 300개를 얻고 3초 동안 기진맥진합니다.'],
 [2231096072,'가르','공물 25개를 소모해 5초 동안 극대화 확률이 2% 증가합니다. 최대 10%까지 중첩됩니다.'],
 [3128664807,'이그니','0.3초마다 공물 25개를 최대 500개까지 저장합니다. 기본 기술이 아닌 기술을 시전하면 저장한 공물을 얻습니다.'],
 [2231096070,'켈','공물 500개를 소모해 성기사의 집결을 발동하고 8초 동안 자원과 이동 속도를 얻습니다.']
];
// Maxroll icons.gems에서 장착 이미지(socketedImage)가 있으면 기본 이미지보다 우선한다.
const ruby=[21,'웅장한 루비','힘 +90'];
const skull=[161,'온전한 호라드림 해골','물리 피해 계수 ×32%'];
const sockets={
 0:[ruby,ruby],
 1:[[114,...runes[0].slice(1)],[58,...runes[1].slice(1)]],
 3:[[141,...runes[2].slice(1)],[132,...runes[3].slice(1)]],
 5:[[164,'심연 고뇌의 가시','화염 저항 +4,375 · 공격 속도와 극대화 확률이 각각 20% 증가하지만 주 자원 소모량이 30% 증가합니다.']],
 6:[[163,'심연 고통의 가시','독 저항 +4,375 · 피해 감소를 25% 얻지만 이동 속도가 30% 감소합니다.']],
 7:[[168,'심연 검은 영혼석의 가시','모든 능력치 +50 · 적을 처치하면 10초 동안 영혼을 흡수합니다. 영혼 하나당 공격력이 2.5%[x], 받는 피해가 1% 증가합니다. 최대 200회 중첩되며 지속시간은 갱신되지 않습니다.']],
 8:[skull,skull],
 9:[[151,'웅장한 해골','물리 피해 계수 ×24%']],
 10:[skull],
 11:[skull,skull]
};
function gemIcon(index){
 return '<span class="d4t-gems-icon" aria-hidden="true" style="background-position:-'+index%16+'em -'+Math.floor(index/16)+'em"></span>';
}
function socketDetails(list){
 if(!list.length)return '';
 return '<div class="socketDetails">'+[...new Set(list)].map(gem=>{
  const [index,name,effect]=gem;
  const count=list.filter(item=>item===gem).length;
  return '<div>'+gemIcon(index)+'<div><b>'+name+(count>1?' ×'+count:'')+'</b><br>'+(count>1?'개당 ':'')+effect+'</div></div>';
 }).join('')+'</div>';
}
const charms = [
 [2547402034,'금빛 현현의 문장','고유 부적을 최대 3개 장착할 수 있습니다.'],
 [3390737293,'도가니의 포바','광전사의 도가니 세트 부적입니다. 반지 두 곳에 세트 개수 +1을 적용합니다.'],
 [1332695357,'인내하는 신앙','두 문장 구성에 공통으로 쓰는 고유 부적입니다.'],
 [3390737294,'도가니의 페르','도가니의 포바와 함께 장착해 광전사의 도가니 세트 효과를 맞춥니다.'],
 [1332695357,'운명의 주먹','유목민의 그리운 마음으로 교체할 수 있습니다.'],
 [3921422163,'지옥불 횃불','모든 능력치와 모든 저항, 기술 등급을 높입니다.'],
 [1332695357,'용광로','금빛 현현의 문장으로 확보한 고유 부적 자리에 장착합니다.']
];
const popup = $('#popup');
let speed=false, stats=false, owner=null, pinned=false;
const paint=(node,id)=>node.style.backgroundImage='url("images/'+id+'.webp")';
const detail=(id,name,category,body)=>image(id)+'<span><small>'+category+'</small><b>'+name+'</b></span><div class="info">'+body+'</div>';
function closeTip(){
 if(owner)owner.removeAttribute('aria-describedby');
 owner=null;
 pinned=false;
 popup.hidden=true;
}
function show(el,pin=false){
 if(pinned&&!pin)return;
 if(pinned&&owner===el)return closeTip();
 closeTip();
 owner=el;
 pinned=pin;
 el.setAttribute('aria-describedby','popup');
 popup.classList.toggle('fixed',pin);
 popup.classList.toggle('gearTip',el.hasAttribute('data-gear'));
 popup.innerHTML=(pin?'<button aria-label="닫기">×</button>':'')+el.tip;
 popup.hidden=false;
 popup.scrollTop=0;
 const r=el.getBoundingClientRect(),w=popup.offsetWidth,h=popup.offsetHeight;
 const left=r.right+w+18<innerWidth?r.right+10:r.left-w-10;
 popup.style.left=Math.max(8,Math.min(innerWidth-w-8,left))+'px';
 popup.style.top=Math.max(8,Math.min(innerHeight-h-8,r.top+(r.height-h)/2))+'px';
}
function bind(el,label,html){
 el.tip=html;
 el.setAttribute('role','button');
 el.setAttribute('aria-label',label);
 el.tabIndex=0;
 el.onpointerenter=e=>{if(e.pointerType==='mouse')show(el)};
 el.onpointerleave=()=>{if(!pinned&&owner===el)closeTip()};
 el.onfocus=()=>{if(el.matches(':focus-visible'))show(el)};
 el.onblur=()=>{if(!pinned&&owner===el)closeTip()};
 el.onclick=()=>show(el,true);
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(el,true)}};
}
function render(){
 closeTip();
 $('#prev').disabled=!speed;
 $('#next').disabled=speed;
 $('#panel').hidden=stats;
 $('#slots').hidden=!stats;
 $('#equipment nav').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===+speed));
 $('.tabs').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===+stats));
 $('#advice').textContent=speed?'빠른 파밍에서는 검의 달인 위상 대신 담대한 족장의 위상을 씁니다. 외침 기술의 재사용 대기시간이 8~10초 줄어듭니다.':'장화에는 분노 관리의 위상을, 셀리그의 녹은 심장에는 아이템 변성으로 전투에 미친 위상을 적용합니다. 두 위상의 위치는 바꿀 수 있습니다.';
 $('#slots').replaceChildren();
 gear.forEach((row,i)=>{
  const [part,name,id,base,temper,master,note]=speed&&i===6?chief:row;
  const el=$('[data-gear="'+i+'"]');
  const color=[5,11].includes(i)?'mythic':[0,2,3,9].includes(i)?'unique':'legendary';
  const title=el.querySelector('.equipment_Slot__title__LbpTG');
  title.className='equipment_Slot__title__LbpTG d4-color-'+color;
  title.textContent=name;
  el.querySelector('.equipment_Slot__subtitle__z725L').textContent=part;
  const gems=sockets[i]||[];
  const body=socketDetails(gems)+'<em>기본 속성</em>'+base+'<em>담금질</em>'+temper+'<em>명품화</em>'+master+'<strong>'+note+'</strong>';
  const quality={unique:'고유',mythic:'신화 고유',legendary:'전설'}[color];
  const art=el.querySelector('.equipment_Slot__image__BBG4p').style.backgroundImage;
  const tip='<div class="d4t-GameTooltip d4t-tip-'+color+'">'+
   `<div class="d4t-top-right-icon" style='background-image:${art}'></div>`+
   '<div class="d4t-tip-header d4-color-'+color+'"><div class="d4t-title">'+name+'</div>'+
   '<div class="d4t-sub-title">'+quality+' '+part+'</div></div>'+
   '<div class="d4t-separator d4t-left"></div><ul>'+effects[name]+'</ul>'+
   '<div class="d4t-separator"></div><small>RIDER 추천 세팅</small><div class="info">'+body+'</div></div>';
  bind(el,[part,name,...gems.map(g=>g[1])].join(' · '),tip);
  const item=document.createElement('div');
  item.innerHTML=detail(id,name,part,body);
  $('#slots').append(item);
 });
}
function setupPanel(){
 document.querySelectorAll('[data-gear]').forEach(el=>{
  const item=el.querySelector('.equipment_Slot__item__g_CQa');
  for(const [index] of sockets[el.dataset.gear]||[]){
   item.insertAdjacentHTML('beforeend','<div class="equipment_Slot__socket__5mU1k">'+gemIcon(index)+'</div>');
  }
 });
 document.querySelectorAll('[data-rune]').forEach(el=>{
  const [id,name,text]=runes[el.dataset.rune];
  paint(el.firstElementChild,id);
  el.lastElementChild.textContent=name;
  bind(el,name,detail(id,name,'룬',text));
 });
 document.querySelectorAll('[data-charm]').forEach(el=>{
  const i=+el.dataset.charm,[id,name,text]=charms[i];
  paint(el.querySelector('.equipment_Slot__image__BBG4p'),id);
  const title=el.querySelector('.equipment_TalismanListItem__title__9WH6V');
  const set=i===1||i===3;
  if(title){
   title.textContent=name;
   title.className='equipment_TalismanListItem__title__9WH6V d4-color-'+(set?'set':i===0||i===5?'mythic':'unique');
  }
  bind(el,name,detail(id,name,set?'세트 부적':i?'고유 부적':'호라드림 문장',text));
 });
 document.querySelectorAll('[data-skill]').forEach(el=>{
  const [id,name,rank,bonus,text]=skills[el.dataset.skill];
  paint(el.firstElementChild,id);
  bind(el,name,detail(id,name,'기술 · '+rank+'등급 (장비 +'+bonus+')','<em>선택한 강화</em>'+text));
 });
 bind($('[data-expertise]'),'미늘창 전문성',detail(3365674513,'미늘창 전문성','무기 기예','미늘창 전문성을 무기 기예로 선택합니다. 무기 종류와 관계없이 전문성 효과를 받습니다.').replace('src="images/','src="../Whirlwind-Barbarian-Guide/images/'));
}
$('#equipment nav').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{speed=!!i;render()});
$('.tabs').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{stats=!!i;render()});
$('#prev').onclick=$('#next').onclick=()=>{speed=!speed;render()};
document.addEventListener('click',e=>{if((!owner?.contains(e.target)&&!popup.contains(e.target))||e.target.closest('#popup button'))closeTip()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTip()});
window.addEventListener('wheel',e=>{
 if(!owner||pinned||popup.scrollHeight<=popup.clientHeight)return;
 if(e.deltaY>0?popup.scrollTop+popup.clientHeight<popup.scrollHeight-1:popup.scrollTop>0){
  e.preventDefault();
  popup.scrollTop+=e.deltaY;
 }
},{passive:false});
window.addEventListener('resize',closeTip);
window.addEventListener('scroll',()=>{if(owner&&!pinned&&!owner.matches(':hover,:focus-visible'))closeTip()});

const skills=[
 [3371846932,'집결의 함성',15,4,'뇌성 · 보강 · 지속 효력'],
 [2497878058,'도전의 외침',1,4,'노도 · 피해 보너스 · 지속시간 보너스'],
 [122135420,'전장의 함성',15,8,'강력한 포효 · 포악함 · 취약'],
 [3502666833,'철갑 피부',4,4,'거한 · 이동 속도 · 결의'],
 [185366533,'광전사의 진노',15,4,'극한의 학살 · 광폭화'],
 [3374508764,'소용돌이',15,8,'회오리바람 · 정신 집중 피해 보너스 · 소모량 피해 보너스']
];
const tree=$('#tree');
tree.firstElementChild.innerHTML=skillLayout;
const graph=tree.querySelector('.d4t-TreeGraph');
const skillNodes=[...graph.querySelectorAll('[data-name]')];
for(const node of skillNodes){
 const {name,upgrade}=node.dataset;
 const skill=skills.find(s=>s[1]===name);
 const active=skill&&(!upgrade||skill[4].split(' · ').includes(upgrade));
 if(active){
  node.classList.add('d4t-active','chosen');
  if(!upgrade)node.insertAdjacentHTML('beforeend','<div class="d4t-rank">'+skill[2]+'/15 <span class="d4-color-blue">+'+skill[3]+'</span></div>');
 }
 const label=upgrade?name+' · '+upgrade:name;
 const root=node.classList.contains('d4t-node-root');
 const note=root?'기술 분류':active?upgrade?'강화 1 / 1':skill[2]+' / 15등급 · 장비 +'+skill[3]+'<em>선택한 강화</em>'+skill[4]:'미투자';
 bind(node,label,'<div><small>'+name+'</small><b>'+(upgrade||name)+'</b></div><div class="info">'+note+'</div>');
 node.tabIndex=-1;
}
// 두 지도 모두 콘텐츠 좌표를 화면 좌표로 바꾸는 동일한 변환을 사용한다.
function makeViewport(view, layer, fitSelection) {
 const box=view.closest('.box');
 const controls=box.querySelector('.controls');
 const search=controls.querySelector('input');
 let scale=1, x=0, y=0, drag=null, suppressClick=false;
 function draw(){
  layer.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
  layer.style.setProperty('--scale',scale);
  closeTip();
 }
 function fit(left,top,width,height){
  scale=Math.min(1,view.clientWidth/width,view.clientHeight/height);
  x=(view.clientWidth-width*scale)/2-left*scale;
  y=(view.clientHeight-height*scale)/2-top*scale;
  draw();
 }
 function zoom(factor,px=view.clientWidth/2,py=view.clientHeight/2){
  const next=Math.min(1.6,Math.max(.045,scale*factor));
  x=px+(x-px)*next/scale;
  y=py+(y-py)*next/scale;
  scale=next;
  draw();
 }
 view.addEventListener('wheel',e=>{
  if(!e.deltaY)return;
  e.preventDefault();
  e.stopPropagation();
  const r=view.getBoundingClientRect();
  zoom(e.deltaY>0?1/1.22:1.22,e.clientX-r.left,e.clientY-r.top);
 },{passive:false});
 view.onpointerdown=e=>{
  if(e.button!==0||!e.isPrimary)return;
  suppressClick=false;
  drag={id:e.pointerId,px:e.clientX,py:e.clientY,x,y};
 };
 view.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=e.clientX-drag.px,dy=e.clientY-drag.py;
  if(!suppressClick&&Math.hypot(dx,dy)<4)return;
  if(!suppressClick){
   view.setPointerCapture(e.pointerId);
   view.classList.add('moving');
   suppressClick=true;
  }
  x=drag.x+dx;
  y=drag.y+dy;
  draw();
 };
 function release(e){
  if(drag?.id!==e.pointerId)return;
  drag=null;
  view.classList.remove('moving');
 }
 view.onpointercancel=view.onpointerup=view.onlostpointercapture=release;
 view.onpointerleave=e=>{if(!view.hasPointerCapture(e.pointerId))release(e)};
 view.addEventListener('click',e=>{
  if(suppressClick){e.stopPropagation();suppressClick=false}
 },true);
 controls.querySelector('[data-minus]').onclick=()=>zoom(.8);
 controls.querySelector('[data-plus]').onclick=()=>zoom(1.25);
 controls.querySelector('[data-reset]').onclick=()=>fitSelection(true);
 const full=controls.querySelector('[data-full]');
 full.hidden=!document.fullscreenEnabled;
 full.onclick=()=>document.fullscreenElement?document.exitFullscreen():box.requestFullscreen();
 document.addEventListener('fullscreenchange',()=>{
  const open=document.fullscreenElement===box;
  full.textContent=open?'화면 복원':'화면 확대';
  if(open)box.append(popup);
  else if(box.contains(popup))document.body.append(popup);
 });
 search.oninput=()=>{
  const query=search.value.trim();
  let count=0;
  for(const node of layer.querySelectorAll('[aria-label]')){
   const match=!!query&&node.ariaLabel.includes(query);
   node.classList.toggle('found',match);
   if(match)count++;
  }
  controls.querySelector('output').textContent=query?count+'개':'';
 };
 new ResizeObserver(()=>fitSelection(false)).observe(view);
 return fit;
}
let selectedSkill='';
function fitTree(name=''){
 selectedSkill=name;
 if(!name){
  for(const item of $('#bar').children)item.setAttribute('aria-pressed','false');
  $('#upgrades').textContent='기술을 선택하면 해당 위치로 확대하고 강화 내용을 표시합니다.';
 }
 const group=skillNodes.filter(n=>!name||n.dataset.name===name);
 const x=group.map(n=>n.offsetLeft),y=group.map(n=>n.offsetTop);
 const l=Math.min(...x),r=Math.max(...x),t=Math.min(...y),b=Math.max(...y);
 positionTree(l-130,t-130,r-l+260,b-t+260);
}
const positionTree=makeViewport(tree,graph,reset=>fitTree(reset?'':selectedSkill));

setupPanel();
render();
skills.forEach(([id,name,rank,bonus,upgrades])=>{
 const button=document.createElement('button');
 button.innerHTML=image(id)+name+'<strong>'+rank+' <span>+'+bonus+'</span></strong>';
 button.onclick=()=>{
  for(const item of $('#bar').children)item.setAttribute('aria-pressed',item===button);
  fitTree(name);
  $('#upgrades').innerHTML='<b>'+name+' 강화</b>　'+upgrades;
 };
 $('#bar').append(button);
});
fitTree();
$('#chapters').innerHTML=['빌드 소개','아이템 세팅','고행 12 메피스토','나락 120단','나락 130단','실제 착용 장비'].map((n,i)=>{
 const t=[0,55,135,173,381,581][i];
 return '<a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=Aj4p-Ncwne8&amp;t='+t+'s"><b>'+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+'</b>'+n+' ↗</a>';
}).join('');

// 각 행의 시작 열과 투자 위치. n 일반, m 마법, r 희귀, l 전설, X 관문, G 문양 홈.
const pathRows = `14 mm
14 mr
14 mm...........m
14 n..........mrm
4 rmmnnnn...n..........m.....................mmmn
4 mm.n..mm..n..........nnn.....n............nmr.nnn
4 m..n..rm..n............nnnn..m............n.....n...r
7 n.mmn..n..nnn.......n..l.mrmn.........nn.....n..mmm
6 ln...nGnnnnn.nXXnnn..n...nmmn..nnnnXXnnn.....nnnnn
9 mmn..n.........n..n.....n..nn.......nn...nn...n
10 rm..n.........nnnnnmr..Gnnn.........n...l....nn
10 mm..n.........mm....mnnn..n.........n.........m
14 n........mrm....nn....n......mm.n
14 n.........m.........nnn......mrnnGnnn....mm
14 mm................nnn.n.m.....mm.n..n..nnn
14 mr...............nn...mmr.......mn..nnnn
14 mm...............n..............mrm...n
31 n...............mm...n
31 X....................X
31 X....................X
31 n....................nn
31 n.....................n
30 nn...................m.m
30 n....................r.r
29 nn..................nmm.mmnn
29 n....n............nnn..Gnnn
28 mnnnnnmm.............nnnn.n
27 mr.nG..rm.............n.n..n
28 mm...mm...............nn.nn
29 nn...n................n..m
33 nn...................rm
34 nmmm................m
36 rmm.............nnn
30 nlnnn...n.............n
27 nnnn...nnnnn
26 mm.......m
26 rm.......m
26 mm.......m`;
const names=['시작','전쟁 인도자','피의 분노','깔끔한 기술','도륙'];
const glyphs=['도전자','힘','돌개바람','착취','작전사령관'];
const points=[];
pathRows.split('\n').forEach((row,j)=>{
 const [start,data]=row.split(' ');
 [...data].forEach((kind,i)=>{
  if(kind==='.')return;
  const x=Number(start)+i,y=j+2;
  const board=y>=21?(x>=42?0:3):(x>=42?1:x>=21?2:4);
  points.push({x,y,board,kind});
 });
});
const active = new Set(points.map(p=>p.x+','+p.y));
const glyphIcons=[2522164659,1004766017,1004766017,814259241,1004766017];
const origins=[[42,21],[42,0],[21,0],[21,21],[0,0]];
const atlas=$('#atlas');
const boards=origins.map(([x,y],i)=>{
 const area=document.createElement('div');
 area.className='d4t-ParagonBoard';
 area.style.left=x*64+'px';
 area.style.top=y*64+'px';
 area.innerHTML='<div class="d4t-grid"></div><div class="boardLabel">'+(i+1)+' · '+names[i]+'<span>'+glyphs[i]+'</span></div>';
 atlas.append(area);
 return area.firstElementChild;
});
for(const [x,y,index] of boardLayout){
 const [name,type,icon]=boardTypes[index];
 const b=origins.findIndex(([left,top])=>x>=left&&x<left+21&&y>=top&&y<top+21);
 const selected=active.has(x+','+y);
 const node=document.createElement('div');
 const rarity={l:4,r:3,m:2}[type]||1;
 const extra={X:'d4t-gate',G:'d4t-socket',S:'d4t-start'}[type]||'';
 node.className='d4t-node d4t-r'+rarity+' '+extra+(selected?' d4t-active':'');
 node.style.left=x%21+'em';
 node.style.top=y%21+'em';
 node.innerHTML='<div class="d4t-frame"></div>';
 const src='../Whirlwind-Barbarian-Guide/images/'+glyphIcons[b]+'.webp';
 if(type==='G')node.innerHTML+='<div class="d4t-glyph" style="background-image:url('+src+')"></div>';
 else if(icon!==null)node.innerHTML+='<div class="d4t-icon" style="background-position-x:-'+icon+'em"></div>';
 else node.innerHTML+='<span class="fallback">'+name[0]+'</span>';
 for(const [dx,dy,d] of [[0,1,'s'],[1,0,'e']]){
  if(selected&&active.has((x+dx)+','+(y+dy)))node.innerHTML+='<div class="d4t-edge d4t-'+d+'"></div>';
 }
 const label=type==='G'?name+' · '+glyphs[b]:name;
 const category={n:'일반',m:'마법',r:'희귀',l:'전설',G:'문양',X:'관문',S:'시작'}[type];
 bind(node,names[b]+' · '+label,'<span><small>'+names[b]+'　/　'+category+'</small><b>'+label+'</b></span><div class="info">'+(selected?'선택한 경로':'미투자')+'</div>');
 node.tabIndex=-1;
 boards[b].append(node);
}
let focusBoard=-1;
const positionBoard=makeViewport($('#board'),atlas,reset=>draw(reset?-1:focusBoard));
function draw(selected){
 focusBoard=selected;
 const [x,y]=origins[selected]||[0,0];
 const width=selected===-1?4032:1344;
 const height=selected===-1?2688:1344;
 positionBoard(x*64-36,y*64-36,width+72,height+72);
 atlas.classList.toggle('compact',selected===-1&&$('#board').clientWidth<680);
 $('#glyphs').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
}
names.forEach((name,i)=>{
 const b=document.createElement('button');
 b.innerHTML='<img src="../Whirlwind-Barbarian-Guide/images/'+glyphIcons[i]+'.webp" alt="">'+(i+1)+'　'+name+'<b>'+glyphs[i]+'</b>';
 b.onclick=()=>draw(focusBoard===i?-1:i);
 $('#glyphs').append(b);
});
draw(-1);
