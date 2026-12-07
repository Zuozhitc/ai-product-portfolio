(() => {
 'use strict';
 const projects=window.PORTFOLIO_PROJECTS;
 const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const tags=p=>p.tags.map(t=>`<span>${esc(t)}</span>`).join('');
 const button=(p,label='阅读案例')=>`<button class="case-button" data-project="${esc(p.id)}">${label}<span class="sr-only">：${esc(p.shortTitle)}</span></button>`;
 const autoArt=`<div class="card-art art-automation" aria-hidden="true"><span class="art-label">WORKFLOW AUTOMATION · 重绘示意</span><div class="mini-dashboard"><div class="dash-sidebar"><b>工作台</b><i></i><i></i><i></i></div><div class="dash-body"><div class="dash-head">采集任务控制台<span>运行中</span></div><div class="dash-chips"><i></i><i></i><i></i></div><div class="dash-row"><span>任务配置</span><b>已就绪</b></div><div class="dash-row"><span>结果归档</span><b>已完成</b></div><div class="dash-row"><span>异常任务</span><b>待补跑</b></div></div></div><span class="art-chip">✓ 从人工流程到可用工具</span></div>`;
 const tutorArt=`<div class="card-art art-tutor" aria-hidden="true"><span class="art-label">AI LEARNING · 流程示意</span><div class="tutor-window"><div class="tutor-top"><b>知序</b><span>AI 基础概念学习</span></div><p class="tutor-question">从一个实际问题，理解三类任务</p><div class="concepts"><span>分类</span><span>回归</span><span>聚类</span></div><div class="tutor-bottom"><span>学习主线</span><i></i><span>段末自查</span></div></div><span class="art-chip">◇ 主线学习 + 支线记录</span></div>`;
 document.getElementById('selected-grid').innerHTML=projects.filter(p=>p.selected).map(p=>`<article class="case-card ${p.art?'':'compact'}">${p.art==='automation'?autoArt:p.art==='tutor'?tutorArt:''}<div class="card-body">${!p.art?'<div class="compact-head">':''}<div class="card-meta"><span class="type-tag">${esc(p.type)}</span><span>${esc(p.status)}</span></div>${!p.art?`<span class="compact-icon" aria-hidden="true">${esc(p.icon)}</span></div>`:''}<h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p><div class="card-tags">${tags(p)}</div><div class="card-footer"><span>${esc(p.evidence)}</span>${button(p)}</div></div></article>`).join('');
 function renderLibrary(filter='all'){
  const visible=projects.filter(p=>filter==='all'||p.category===filter);
  document.getElementById('project-count').textContent=`${visible.length} 个项目 / 实践`;
  document.getElementById('project-list').innerHTML=visible.map(p=>`<article class="project-row"><span class="project-icon" aria-hidden="true">${esc(p.icon)}</span><div><h3>${esc(p.shortTitle)}</h3><p>${esc(p.summary)}</p></div><div class="row-meta">${esc(p.type)}<span>${esc(p.status)}</span></div>${button(p,'查看详情')}</article>`).join('')||'<p class="empty-state">这个分类还没有项目。</p>';
 }
 renderLibrary();
 document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b));});renderLibrary(b.dataset.filter);}));
 const dialog=document.getElementById('case-dialog');let returnFocus;
 function showProject(id,updateUrl=true){
  const p=projects.find(p=>p.id===id);if(!p)return;if(!dialog.open)returnFocus=document.activeElement;
  document.getElementById('case-content').innerHTML=`<article class="case-detail"><div class="card-meta"><span class="type-tag">${esc(p.type)}</span><span>${esc(p.status)}</span></div><h2 id="case-title">${esc(p.shortTitle)}</h2><p class="detail-summary">${esc(p.summary)}</p><div class="card-tags">${tags(p)}</div><div class="detail-facts"><div><small>我的角色</small><strong>${esc(p.role)}</strong></div><div><small>当前阶段</small><strong>${esc(p.status)}</strong></div></div>${p.blocks.map(b=>`<section class="detail-block"><h3>${esc(b.title)}</h3>${b.text?`<p>${esc(b.text)}</p>`:''}${b.items?`<ul>${b.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:''}</section>`).join('')}<div class="detail-note">${esc(p.note)}</div>${p.links.length?`<div class="detail-links">${p.links.map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join('')}</div>`:''}${p.related?.length?`<div class="detail-related"><h3>关联案例</h3>${p.related.map(id=>projects.find(x=>x.id===id)).filter(Boolean).map(x=>button(x,x.shortTitle)).join('')}</div>`:''}</article>`;
  if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden';}dialog.scrollTop=0;
  if(updateUrl)history.replaceState(null,'',`#case/${p.id}`);document.querySelector('.dialog-close').focus();
 }
 document.addEventListener('click',e=>{const b=e.target.closest('[data-project]');if(b)showProject(b.dataset.project);});
 document.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{document.body.style.overflow='';if(location.hash.startsWith('#case/'))history.replaceState(null,'',location.pathname+location.search);if(returnFocus?.isConnected)returnFocus.focus();});
 function route(){if(location.hash.startsWith('#case/'))showProject(location.hash.slice(6),false);else if(dialog.open)dialog.close();}
 window.addEventListener('hashchange',route);route();
})();
