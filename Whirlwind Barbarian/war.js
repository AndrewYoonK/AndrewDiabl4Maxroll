(()=>{
 const tabs=$('#activities'),body=$('#warBody'),nav=$('#warVariants');
 new ResizeObserver(([entry])=>body.style.setProperty('--warScale',entry.contentRect.width/440)).observe(body);
 const ids=warPlans.map(([,nodes])=>nodes.map(n=>tips.push(n[6])-1));
 function select(i){
  closeTip();
  [...tabs.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  const [name,nodes,,html]=warPlans[i];
  body.innerHTML='<div class="warCanvas">'+html+'</div>';
  body.setAttribute('aria-label',name);
  body.querySelectorAll('[data-node-id]').forEach((el,j)=>{
   const n=nodes[j];
   el.dataset.tip=ids[i][j];
   el.tabIndex=0;
   el.setAttribute('role','button');
   el.setAttribute('aria-label',n[2]+' '+n[3]+(n[4]?' 추천':''));
  });
 }
 warPlans.forEach(([name,,icon],i)=>{
  const b=document.createElement('button');
  b.title=name;b.setAttribute('aria-label',name);
  b.innerHTML='<img src="'+icon+'" alt="">';
  b.onclick=()=>select(i);tabs.append(b);
 });
 let stage=0;
 function variant(i){
  stage=i;
  [...nav.children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  $('#warPrev').disabled=!i;$('#warNext').disabled=i===4;
  // 원문의 다섯 빌드 모두 동일한 전쟁 계획을 사용한다.
  select(0);
 }
 labels.forEach((name,i)=>{
  const b=document.createElement('button');b.textContent=name;b.onclick=()=>variant(i);nav.append(b);
 });
 $('#warPrev').onclick=()=>variant(stage-1);
 $('#warNext').onclick=()=>variant(stage+1);
 $('#warFold').onclick=e=>{
  const c=$('#warContent');c.hidden=!c.hidden;
  e.target.setAttribute('aria-expanded',!c.hidden);
  e.target.setAttribute('aria-label',c.hidden?'전쟁 계획 펼치기':'전쟁 계획 접기');
 };
 variant(0);
})();
