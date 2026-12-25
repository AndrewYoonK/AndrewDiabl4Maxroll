// 슈퍼노바TV 07:35 요약 화면의 번호 순서. 이름으로 기존 트리와 연결한다.
const plans = [
[56,'지옥물결|활동 열쇠 보상|보석 보상',
'초반에는 지옥물결에 먼저 3점을 쓰고 활동 열쇠와 보석에 각각 3점을 배분합니다. 열쇠를 따로 모으는 시간을 줄이면서 보석도 확보하는 구성입니다.',
'고행 진입 후에는 위쪽 활동을 자주 도는 곳으로 바꾸세요. 아래쪽은 지금 부족한 보상에 맞춰 조정합니다.'],
[112,'풍요의 나무|속삭임의 지혜|혼돈의 은총|반짝이는 은총|악랄한 응보|거대한 적|악의적인 침략',
'다른 활동 중에도 속삭임이 자연스럽게 쌓입니다. 보관함 선택지를 먼저 늘린 뒤 경험치 구슬을 더 얻는 경로로 이어갑니다.',
'중앙 아래까지 투자해 반짝이는 바닥을 노리세요. 완료 시 나타나는 적까지 처치해 추가 혼돈도 챙깁니다.'],
[141,'되살아난 공포|반복되는 악몽|갈라지는 길|생시의 전리품|연전|겁 없는 소신|숙적',
'특정 재료를 노린다면 중앙의 갈라지는 길부터 확보합니다. 심화 던전에서 추가 경로를 열어 원하는 보상을 찾기 쉬워집니다.',
'왼쪽에서는 보석과 완료 보상을 챙깁니다. 영상에서는 심화 던전을 반복할 때 전쟁 계획에 일반 악몽 던전을 연달아 배치하는 방법도 권합니다.'],
[191,'지옥어귀|꿈틀거림과 부패|뒤틀린 유해 동물|타락한 자의 추락|죽지 않는 불씨|지옥의 포상|더럽혀진 신단',
'먼저 중앙에서 지옥벌레가 구더기를 생성하도록 만듭니다. 위협을 높이며 사냥할 때 추가 전리품을 기대할 수 있습니다.',
'사망으로 잃는 불씨가 부담되면 오른쪽 경로를 이어가세요. 지옥의 포상은 잉걸불 666개를 모아 더 좋은 보상을 노리는 선택입니다.'],
[243,'비취의 깨달음|끝없는 무리|불운한 영혼들|오물 적출|마지막 호흡|주도권|도둑의 술수',
'조율 등급을 올릴 때마다 경험치 구슬을 얻도록 비취의 깨달음을 먼저 선택합니다. 레벨을 올리는 초반부터 정복자 성장까지 활용할 수 있습니다.',
'왼쪽은 고블린 처치 후 보상 상자를 늘리는 경로입니다. 오른쪽은 시간이 넉넉할 때 남은 시간을 추가 보상으로 바꾸는 데 유리합니다.'],
[282,'룬의 소굴|풍요의 소굴|둘씩 둘씩|상급 숙적|그리구아르의 술수|두리엘의 침략|숙적의 물결',
'열쇠가 더 들더라도 비축고 궤짝을 추가로 열 수 있는 풍요의 소굴을 우선합니다. 중앙의 상급 숙적까지 이어 차원문을 통한 추가 보상도 노립니다.',
'영상 후반의 세 선택은 지옥물결과 연계됩니다. 필요한 고유 아이템이 정해져 있다면 해당 우두머리에 맞춰 조정하세요.'],
[315,'기법과 광기|고귀한 의회|의회의 돈궤|지옥 지배|에테르의 파동|검은 맹약|절멸의 이교',
'영상에서는 군세의 시간 대비 파밍 효율을 낮게 평가합니다. 전쟁 계획에 포함됐을 때 영물을 챙길 수 있도록 의회의 돈궤를 먼저 확보합니다.',
'이후에는 혼돈의 공세보다 지옥 지배 쪽에 투자합니다. 각 파상에서 지옥살이 관련 제안을 집중해서 고르는 방식입니다.'],
[341,'코론의 축복|코론의 가속|돌의 심장|저주받은 운명의 도둑들|저주받은 상인|저주받은 공물|코론의 내기',
'문양을 키우는 동안 반복해서 도는 곳입니다. 초반에는 완료 한 번에 문양을 더 많이 강화할 수 있도록 업그레이드 기회부터 늘립니다.',
'이후 오른쪽에서 저주받은 상인과 공물을 확보하세요. 상인이 등장하면 문양 강화에 쓸 재료도 살펴봅니다.'],
[373,'금화 냄새|승리의 교훈|물질적인 욕망|흙 속의 다이아몬드|전설적인 행운|수수께끼의 상인|권능의 주문|왕관 보석|축복받은 골동품',
'시즌 평판으로 얻은 포인트는 오른쪽 아래에 먼저 투자합니다. 승리의 교훈으로 처치 경험치를 늘리고 전설적인 행운으로 전설 아이템을 얻을 확률을 높입니다.',
'보석이 필요하면 왼쪽 아래 왕관 보석까지 이어갑니다. 테미스의 대가 머서에게 잊힌 영혼을 쓰기 전에 보관함 재고와 갱신 시간을 확인하세요.']
];
const $ = s => document.querySelector(s);
const base='../Whirlwind-Barbarian-Guide/';
const local = html => html.replaceAll('images/',base+'images/');
const tree=$('#warBody'), tip=$('#tip');
const ranks=['','25/25','3/3','3/3','','','1/3','3/3',''];
function rank(i,k){return i===0?'3/3':i===8?ranks[k]:''}
function closeTip(){tip.hidden=true}
function showTip(el,node,i,k){
  const r=rank(i,k);
  let html=local(node[6]);
  if(i===0 && k>=0) html=html.replace('200%','600%');
  tip.innerHTML='<button class="iconClose" aria-label="닫기">×</button>'+html;
  tip.querySelector('.d4t-header')?.remove();
  const title=tip.querySelector('.d4t-title');
  title.after(document.createTextNode(k<0?'미선택 · 참고 효과':(k+1)+'번째 추천 '+r));
  if(i===8 && r && r!==node[3]){
    tip.querySelector('.d4t-description').textContent=[
      '호라드림의 함 재료를 더 많이 발견합니다.','보석 조각을 더 많이 발견합니다.',
      '대가 머서의 상품에 룬 보관함이 추가됩니다.'
    ][[2,3,6].indexOf(k)];
  }
  tip.hidden=false;
  tip.scrollTop=0;
  const box=el.getBoundingClientRect();
  tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,box.right+10))+'px';
  tip.style.top=Math.max(6,Math.min(innerHeight-tip.offsetHeight-6,box.top-50))+'px';
}
function select(i){
  closeTip();
  const [name,nodes,,html]=warPlans[i], [time,path,reason,advice]=plans[i];
  const order=path.split('|');
  $('#name').textContent=name;
  $('#reason').textContent=reason;
  $('#advice').textContent=advice;
  $('#watch').href='https://www.youtube.com/watch?v=HQmPceDmANE&t='+time+'s';
  $('#watch').textContent=new Date(time*1000).toISOString().slice(14,19)+' 영상에서 보기 ↗';
  [...$('#activities').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  tree.innerHTML='<div class="warCanvas">'+local(html)+'</div>';
  const buttons=[];
  tree.querySelectorAll('[data-node-id]').forEach((el,j)=>{
    const node=nodes[j], k=order.indexOf(node[2]);
    el.classList.toggle('d4t-active',k>=0);
    el.querySelector('.d4t-rank')?.remove();
    el.tabIndex=0;
    el.setAttribute('role','button');
    el.setAttribute('aria-label',node[2]+(k<0?' 미선택':' 추천 '+(k+1)+' '+rank(i,k)));
    el.onclick=()=>showTip(el,node,i,k);
    el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}};
    if(k<0)return;
    const r=rank(i,k);
    if(r)el.insertAdjacentHTML('beforeend','<div class="d4t-rank">'+r+'</div>');
    el.dataset.step=k+1;
    const b=document.createElement('button');
    b.textContent=(k+1)+'. '+node[2]+' '+r;
    b.onclick=()=>showTip(b,node,i,k);
    buttons[k]=b;
  });
  $('#choices').replaceChildren(...buttons);
  // 연결선의 양 끝이 모두 선택된 경우에만 강조한다.
  const points=[...tree.querySelectorAll('.d4t-node.d4t-active')].map(e=>[parseFloat(e.style.left),parseFloat(e.style.top)]);
  const active=(x,y)=>points.some(([a,b])=>Math.hypot(a-x,b-y)<1);
  for(const line of tree.querySelectorAll('.d4t-line')){
    const s=line.style,x=parseFloat(s.left),y=parseFloat(s.top),w=parseFloat(s.width),a=parseFloat(s.transform.slice(7));
    line.classList.toggle('d4t-active',active(x,y)&&active(x+w*Math.cos(a),y+w*Math.sin(a)));
  }
}
warPlans.forEach(([name,,icon],i)=>{
  const tab=document.createElement('button');
  tab.title=name;
  tab.innerHTML='<img src="'+base+icon+'" alt="'+name+'">';
  tab.onclick=()=>select(i);
  $('#activities').append(tab);
  const row=document.createElement('a');
  row.href='#plan';
  row.innerHTML='<b>'+name+'</b><span>'+plans[i][1].split('|').map((n,k)=>n+' '+rank(i,k)).join(' → ')+'</span>';
  row.onclick=()=>select(i);
  $('#list').append(row);
});
new ResizeObserver(([e])=>tree.style.setProperty('--warScale',e.contentRect.width/440)).observe(tree);
document.addEventListener('click',e=>{
  if(e.target.closest('.iconClose')||!e.target.closest('#tip,[data-node-id],#choices button'))closeTip();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTip()});
select(0);
