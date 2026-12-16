const offset=tips.length;
tips.push(...maps.tips.map(t=>t.replace(/>(Base|Gloves|Charm)(?= |<)/g,(_,s)=>'>'+({Base:'기본',Gloves:'장갑',Charm:'부적'})[s])));
const ref=(n,s)=>'<button class="ref" data-tip="'+n+'">'+s+'</button>';
$('#intro').innerHTML=`<div class="eyebrow">디아블로 IV　 /　 시즌 16</div><h2>소용돌이 야만용사 엔드게임 공략</h2><h1>소개<span></span></h1>
<p>돌면서 이긴다! 액션 RPG의 상징과도 같은 ${ref(33,'소용돌이')}를 두고 ‘Spin to Win’이라고 부르는 이유입니다. 이 기술 하나로 다양한 콘텐츠를 편하게 즐길 수 있습니다.</p>
<p>빠른 파밍에서는 지나온 자리에 적들이 쓰러지고, 나락에서는 최고 단계까지 도전할 수 있습니다. 어떤 콘텐츠를 즐기든 목적에 맞는 소용돌이 빌드를 선택하세요.</p>
<p>시즌 16에도 소용돌이는 먼지 돌풍을 일으켜 적을 휩쓰는 강력한 기술입니다. 인간 분쇄기가 되어 보고 싶다면 힘껏 ${ref(80,'집결의 함성')}을 외치고 적진 한복판으로 뛰어드세요.</p>
<div class="traits"><div><b>강점</b><br>돌면서 공격하는 간단한 조작<br>빠른 이동과 사냥 속도<br>넓은 범위의 적을 한꺼번에 처치</div><div><b>주의할 점</b><br>지속적인 분노 수급 필요<br>높은 재사용 대기시간 감소 요구<br>보호막에 대한 높은 생존 의존도</div></div><p>70레벨을 달성하고 고행 I을 해제한 캐릭터를 기준으로 합니다.</p>`;
$('#intro').insertAdjacentHTML('beforebegin','<div class="links"><a href="#intro">소개</a><a href="#equipment">장비</a><a href="#skills">기술</a><a href="#paragon">정복자</a></div>');
const desc=h=>{let d=document.createElement('div');d.innerHTML=h;return d.textContent};
function section(par){
let root=$(par?'#paragon':'#skills'),data=maps.result[step][+par],left=data.head.match(/Remaining:\s*(\d+)/)[1];
let order=data.path.split('Leveling Path\n')[1].split('Boards Used')[0].trim().split('\n').slice(2);
let path=par?order:Array.from({length:83},(_,i)=>order[i*3+1]+' · '+order[i*3+2].replace(/Skill Level (\d+)/,'$1등급'));
if(root.dataset.step===String(step))return;root.dataset.step=step;root.innerHTML=`<h1>${par?'정복자':'기술'}<span></span></h1><p class="lead">${par?'나락을 공략해 문양 레벨을 올리세요. 정복자 보드의 연결 순서와 회전 방향을 확인하세요.':'소용돌이 야만용사의 기술 트리와 전투 중 기술 사용 순서를 확인하세요.'}</p>
<div class="box"><header><b>빌드 <i>5</i></b><nav>${labels.map((s,i)=>'<button aria-pressed="'+(step===i)+'" title="'+en[i]+'">'+s+'</button>').join('')}</nav></header>
<div class="tools"><span>${par?'정복자 '+(342-left)+' / 342　·　남은 포인트 '+left:'70레벨　·　기술 포인트 83 / 83　·　남은 포인트 0'}</span><input type="search" placeholder="노드 검색" aria-label="노드 검색"><button>−</button><button>＋</button><button>전체 보기</button><button>화면 확대</button></div>
<div class="jump"></div><div class="viewport"><div class="${par?'d4t-ParagonScroll':'d4t-PlannerTreeScroll'}">${data.html.replaceAll('Str:','힘 ').replaceAll('Int:','지능 ').replaceAll('Dex:','민첩 ').replaceAll('Will:','의지력 ')}</div></div>
<p class="help">드래그로 이동 · 휠로 확대 및 축소 · 클릭으로 설명 고정 · Esc로 닫기</p>
<details><summary>성장 경로　·　${par?'주요 노드 순서':'기술 투자 순서'}</summary><ol class="path">${path.map(s=>'<li>'+s+'</li>').join('')}</ol></details></div><div class="notes"></div><p class="more">관련 공략 ↗　${par?'<a href="https://maxroll.gg/d4/resources/pit-guide">나락</a> · <a href="https://maxroll.gg/d4/resources/paragon-boards">정복자 보드</a> · <a href="https://maxroll.gg/d4/resources/season-journey#unlocking-paragon-points-header">정복자 포인트 해제</a>':'<a href="https://maxroll.gg/d4/getting-started/skill-trees">기술 트리</a>'}</p>`;
const q=s=>root.querySelector(s),v=q('.viewport'),graph=v.firstChild.firstChild,nodes=[...graph.querySelectorAll('.d4t-node')],boards=[...graph.querySelectorAll('.d4t-ParagonBoard')];
root.querySelectorAll('nav button').forEach((b,i)=>b.onclick=()=>{step=i;render();root.scrollIntoView()});
nodes.forEach((n,i)=>{let id=offset+data.map[i];if(tips[id])n.dataset.tip=id});
let x,y,z,drag,block=false;
function draw(){v.classList.toggle("overview",z<.30);graph.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';graph.style.setProperty('--scale',z);closeTip()}
function fit(l,t,w,h){z=Math.min((v.clientWidth-18)/w,(v.clientHeight-18)/h);x=v.clientWidth/2-(l+w/2)*z;y=v.clientHeight/2-(t+h/2)*z;draw()}
function reset(){if(par)fit(-1344,-2790,4032,4200);else{let a=nodes.map(n=>n.offsetLeft),b=nodes.map(n=>n.offsetTop);fit(Math.min(...a)-90,Math.min(...b)-90,Math.max(...a)-Math.min(...a)+180,Math.max(...b)-Math.min(...b)+180)}}
function zoom(f,a=v.clientWidth/2,b=v.clientHeight/2){let k=Math.min(1.6,Math.max(.045,z*f))/z;x=a+(x-a)*k;y=b+(y-b)*k;z*=k;draw()}
v.onwheel=e=>{e.preventDefault();let r=v.getBoundingClientRect();zoom(e.deltaY>0?.82:1.22,e.clientX-r.left,e.clientY-r.top)};v.onpointerdown=e=>{drag=[e.clientX-x,e.clientY-y];block=false};v.onpointermove=e=>{if(!drag)return;let a=e.clientX-drag[0],b=e.clientY-drag[1];if(block||Math.hypot(x-a,y-b)>4){block=true;v.setPointerCapture(e.pointerId);x=a;y=b;draw()}};v.onpointerup=v.onpointercancel=()=>drag=null;v.onpointerleave=()=>{if(!block)drag=null};v.onclick=e=>{if(block)e.stopPropagation()};
let controls=root.querySelectorAll('.tools button');controls[0].onclick=()=>zoom(.8);controls[1].onclick=()=>zoom(1.25);controls[2].onclick=reset;controls[3].onclick=()=>document.fullscreenElement?document.exitFullscreen():q('.box').requestFullscreen();
if(root.observer)root.observer.disconnect();root.observer=new ResizeObserver(reset);root.observer.observe(v);reset();
let input=q('input');input.oninput=()=>{let a=input.value.trim();nodes.forEach(n=>n.classList.toggle('match',!!a&&!!n.dataset.tip&&desc(tips[n.dataset.tip]).includes(a)))};input.onkeydown=e=>{if(e.key==='Enter')q('.match')?.dispatchEvent(new Event('locate'))};
nodes.forEach(n=>n.addEventListener('locate',()=>{let b=n.closest('.d4t-ParagonBoard');fit(n.offsetLeft+(b?.offsetLeft||0)-350,n.offsetTop+(b?.offsetTop||0)-350,700,700)}));
function jump(s,fn){let b=document.createElement('button');b.innerHTML=s;b.onclick=fn;q('.jump').append(b)}
let note=q('.notes');
if(par){boards.forEach((b,i)=>{let name=b.querySelector('.d4t-name').textContent,g=b.querySelector('.d4t-glyph-name').textContent;jump((i+1)+' · '+name+'<small>'+g+'</small>',()=>fit(b.offsetLeft,b.offsetTop-100,1344,1460))});
let glyphs=['돌개바람','착취','진노','도전자','작전사령관'];note.innerHTML='<h3>문양 레벨업 우선순위</h3>'+glyphs.map((s,i)=>{let b=boards.find(b=>b.querySelector('.d4t-glyph-name').textContent===s);return (i+1)+'. '+ref(b?.querySelector('.d4t-socket').dataset.tip||148,s)}).join('　→　')+(step===3?'<p>고단 공략에서는 착취 대신 '+ref(147,'분쇄자')+'를 사용하고 도전자와 위치를 바꿉니다.</p>':'');
}else{
nodes.filter(n=>n.classList.contains('d4t-node-root')).forEach((n,i)=>jump(['기본','핵심','방어','난투','무기 숙련','궁극기'][i],()=>n.dispatchEvent(new Event('locate'))));
let ids=pages[step].ids.slice(16,22),names=[step===0?'달려들기':step===4?'도약':'철갑 피부','소용돌이','집결의 함성','도전의 외침','전장의 함성',step?'광전사의 진노':'선조의 귀환'],a=names.map((s,i)=>ref(ids[i],s));
note.innerHTML='<div class="rotation">'+ids.map((n,i)=>ref(n,'<img alt="" src="'+tips[n].match(/images\/[\w.-]+webp/)[0]+'">'+names[i])).join('')+'</div><h3>전투 방식</h3><ul><li>'+a[1]+'를 끊지 말고 계속 이동하거나 원을 그리며 도세요.</li><li>'+a[4]+', '+a[3]+', '+a[5]+(step?'는 재사용 대기시간이 끝날 때마다 사용하세요.</li><li>'+a[0]+(step===4?'으로 빠르게 이동하고 지형의 틈을 건너세요.':'는 보호막이 부족하거나 기절했을 때 사용하세요.')+'</li><li>'+a[2]+'은 기존 효과가 끝나기 직전에 사용해 '+a[5]+'의 지속시간도 늘리세요.</li><li>'+ref(78,'라말라드니의 역작')+'으로 분노가 고갈되지 않도록 광전사의 진노와 집결의 함성을 유지하세요.':'으로 강한 적을 상대할 때 피해를 높이세요.</li><li>'+a[2]+'을 7초마다 사용해 효과를 유지하세요.</li><li>'+a[0]+'로 분노를 보충하고 빠르게 이동하세요.')+'</li></ul>'
}}
window.syncMaps=()=>{section(false);section(true)};syncMaps();
document.addEventListener('fullscreenchange',()=>{(document.fullscreenElement||document.body).append(tip);closeTip()})


