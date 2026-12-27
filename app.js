const $=s=>document.querySelector(s), main=$('main'), dialog=$('dialog'), input=$('input')
const pages=book.flatMap(([chapter,...sections],i)=>sections.map(([title,...text],j)=>({chapter,title,text,id:(i+1)+'.'+(j+1),i})))
const pageMap=new Map(pages.map(p=>[p.id,p]))
const badges={
 '1.1':'对照表','1.2':'互动','1.3':'图解','1.4':'对照表','1.5':'互动',
 '2.2':'示例图','2.5':'示例图','2.6':'互动',
 '3.1':'互动','3.2':'对照表','3.3':'图解','3.4':'互动','3.5':'互动','3.6':'模板','3.7':'互动',
 '4.4':'互动',
 '5.1':'对照表','5.2':'图解','5.3':'模板','5.7':'互动'
}
const chapterHints=[
 '从一张表看懂模型、工具和 Agent 怎样配合',
 '安装工具，打开本地项目，检查哪些文件可以改动',
 '用 Obsidian 把原始资料、分析方法和报告连起来',
 '用同一套模拟实验数据走通检索、分析、可视化、文档与工具开发',
 '让子 Agent 复算，安排定时任务，核对成本与隐私设置'
]
const link=p=>`<a href="#${p.id}"><small>${p.id}</small><span class="sec-title">${p.title}</span>${badges[p.id]?`<span class="badge">${badges[p.id]}</span>`:''}</a>`
const num=i=>'第'+'一二三四五'[i]+'章'
const escapeHtml=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')

function contents(current){
 return `<div class="contents" role="navigation" aria-label="章节目录">
 <button id="menu" aria-expanded="false" aria-controls="chapters">目录 <i></i></button>
 <div id="chapters"><a href="#toc">全书目录</a>
 ${book.map(([name],i)=>`<details ${i===current.i?'open':''}>
 <summary><small>0${i+1}</small>${name}<i></i></summary>
 ${pages.filter(p=>p.i===i).map(p=>`<a href="#${p.id}" ${p===current?'aria-current="page"':''}><small>${p.id}</small>${p.title}</a>`).join('')}
 </details>`).join('')}</div></div>`
}

const resources={
 '5.3':[['Codex 子 Agent 使用说明','https://learn.chatgpt.com/docs/agent-configuration/subagents']],
 '1.1':[['GPT-6.3 Astra','https://developers.openai.com/api/docs/models/gpt-6.3-astra'],['Claude Opus 5.6','https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6'],['Gemini 4 Neon','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/'],['豆包','https://www.doubao.com/'],['Seedance','https://seed.bytedance.com/zh/blog/official-launch-of-seedance-2-0'],['可灵 AI','https://app.klingai.com/']],
 '1.2':[['大模型主线讲义','https://tttt0831.github.io/llm-interview-notes/'],['Token 说明','https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them']],
 '2.2':[['OpenAI 官网','https://openai.com/'],['ChatGPT 网页版','https://chatgpt.com/'],['下载 ChatGPT','https://chatgpt.com/download/'],['Codex 入门','https://developers.openai.com/codex/quickstart/'],['添加项目文件夹','https://developers.openai.com/codex/projects/']],
 '2.3':[['Anthropic 官网','https://www.anthropic.com/'],['Claude 网页版','https://claude.ai/'],['下载 Claude','https://claude.com/download'],['安装 Claude Code','https://code.claude.com/docs/en/overview'],['订阅方案','https://claude.com/pricing']],
 '2.4':[['Google 官网','https://www.google.com/'],['Gemini 网页版','https://gemini.google.com/'],['Antigravity 官网','https://antigravity.google/'],['下载 Antigravity','https://antigravity.google/download/']],
 '2.5':[['WorkBuddy 官网','https://www.workbuddy.cn/'],['产品说明','https://www.workbuddy.cn/docs/workbuddy/From-Beginner-to-Expert-Guide/Product-Guide'],['DeepSeek Harness 官网','https://www.deepseek.com/harness/'],['DeepSeek API 计费','https://api-docs.deepseek.com/quick_start/pricing/']],
 '3.2':[['ChatGPT 项目与记忆','https://help.openai.com/en/articles/10169521-projects-in-chatgpt']],
 '3.6':[['Codex 项目规则','https://learn.chatgpt.com/docs/agent-configuration/agents-md']],
 '5.1':[['查找和安装技能','https://learn.chatgpt.com/docs/build-skills']],
 '5.2':[['文档 MCP 配置说明','https://developers.openai.com/learn/docs-mcp']],
 '5.4':[['定时任务使用说明','https://developers.openai.com/codex/automations/']],
 '2.6':[['Codex 权限菜单','https://developers.openai.com/codex/permission-modes/'],['Codex 自动审阅说明','https://openai.com/safety-alignment/auto-review/']],
 '3.4':[['下载 Obsidian','https://obsidian.md/download'],['创建仓库','https://help.obsidian.md/vault'],['Codex 项目入口','https://developers.openai.com/codex/app/']]
}
function references(items){
 return items.map(([label,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`).join('')
}
const signup=`<div class="resources">${references([['注册 Google 账号','https://accounts.google.com/signup'],['注册步骤','https://support.google.com/accounts/answer/27441?hl=zh-Hans'],['小红书图文经验','https://www.xiaohongshu.com/search_result?keyword=Google账号注册']])}</div>`

const products=[
 ['OpenAI','GPT-6.3 Astra','ChatGPT','Codex','openai'],
 ['Anthropic','Claude Opus 5.6','Claude','Claude Code','claude'],
 ['Google','Gemini 4 Neon','Gemini','Antigravity','gemini']
]
const logo=name=>`<img class="logo" src="media/${name}.svg" alt="">`
const models=`<div class="model-list"><table><thead><tr><th>公司</th><th>模型示例</th><th>对话产品</th><th>Agent 工具</th></tr></thead><tbody>${products.map(([company,model,app,agent,icon])=>`<tr><td>${logo(icon)}${company}</td><td>${model}</td><td>${app}</td><td>${agent}</td></tr>`).join('')}</tbody></table></div>`
const shots=[['WorkBuddy','workbuddy.webp','https://www.workbuddy.cn/'],['DeepSeek Harness','dsdemo.jpg','https://www.deepseek.com/harness/']].map(([name,file,url])=>`<figure class="product"><a href="media/${file}" target="_blank" rel="noopener"><img src="media/${file}" alt="${name} 工作界面，点击查看大图"></a><figcaption><a href="${url}" target="_blank" rel="noopener noreferrer">${name} 官网界面示例 ↗</a></figcaption></figure>`)

// 1.2 Interactive token prediction with context toggle & sampling
const completion=`<section class="widget predict" aria-label="概率续写演示">
 <div class="w-head"><strong>互动实验 · 下一段文字的概率分布</strong><div class="seg" role="group" aria-label="切换上文条件"><button type="button" data-ctx="0" aria-pressed="true">基础句</button><button type="button" data-ctx="1" aria-pressed="false">加上“一把”</button></div></div>
 <div class="sentence"></div>
 <div class="prob-list" aria-live="polite"></div>
 <div class="sample-out" aria-live="polite"></div>
 <div class="controls"><span class="hint"></span><div class="btn-group"><button type="button" class="ghost sample-btn">按概率采样一次</button><button type="button" class="play-btn">播放演示</button></div></div>
</section>`

function playExample(root){
 const scenarios=[
  {
   prefix:'出门前，看到外面下着大雨，便顺手带上了',
   frames:[
    ['出门前，看到外面下着大雨，便顺手带上了',[['伞',42],['一把',31],['雨衣',24],['枕头',1]]],
    ['一把',[['伞',82],['雨衣',4],['折叠伞',11],['钥匙',1]]],
    ['伞',[['。',78],['，',16],['出门',5]]],
    ['。',[]]
   ],
   tip:'未限定量词时，“伞”和“雨衣”都合理，概率接近。'
  },
  {
   prefix:'出门前，看到外面下着大雨，便顺手带上了一把',
   frames:[
    ['出门前，看到外面下着大雨，便顺手带上了一把',[['伞',82],['折叠伞',11],['雨衣',4],['枕头',0.2]]],
    ['伞',[['。',79],['，',15],['出门',5]]],
    ['。',[]]
   ],
   tip:'加入量词“一把”后，“伞”的概率大幅拉升，“雨衣”骤降。'
  }
 ]
 let ctx=0, step=0, timer=null
 const playBtn=root.querySelector('.play-btn')
 const sampleBtn=root.querySelector('.sample-btn')
 const out=root.querySelector('.sample-out')
 const ctxBtns=[...root.querySelectorAll('[data-ctx]')]
 function show(){
  const sc=scenarios[ctx], last=sc.frames.length-1
  const current=sc.frames[step]
  root.querySelector('.sentence').innerHTML=sc.frames.slice(0,step+1).map(([w],i)=>`<span class="${i?'new':''}">${w}</span>`).join('')
  const cands=current[1]
  root.querySelector('.prob-list').innerHTML=cands.length
   ? cands.map(([w,p],i)=>`<div class="prob-row${i===0?' top':''}"><span class="tok">${w}</span><span class="bar-track"><i style="width:${Math.max(p,2)}%"></i></span><span class="pct">${p}%</span></div>`).join('')
   : '<div class="done-note">句子补全结束。注意：模型靠的是搭配概率，而非核对事实。</div>'
  root.querySelector('.hint').textContent=step===last?'生成结束':`第 ${step+1} 步 · ${sc.tip}`
  playBtn.textContent=step===last?'再看一次':timer?'暂停':'播放演示'
 }
 ctxBtns.forEach(b=>b.onclick=()=>{
  clearInterval(timer);timer=null
  ctx=Number(b.dataset.ctx);step=0;out.textContent=''
  ctxBtns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  show()
 })
 playBtn.onclick=()=>{
  const last=scenarios[ctx].frames.length-1
  if(timer){clearInterval(timer);timer=null;show();return}
  if(step===last)step=0
  timer=setInterval(()=>{
   if(!root.isConnected||++step===last){clearInterval(timer);timer=null}
   show()
  },1350)
  show()
 }
 sampleBtn.onclick=()=>{
  const cands=scenarios[ctx].frames[0][1]
  const total=cands.reduce((a,[,p])=>a+p,0)
  let r=Math.random()*total, pick=cands[0][0]
  for(const [w,p] of cands){r-=p;if(r<=0){pick=w;break}}
  out.textContent=`本次采样结果：「${scenarios[ctx].prefix}${pick}……」——同一提示词按概率抽样，回答会略有不同。`
 }
 show()
}

// 1.3 Interactive Agent / Harness / Model execution loop diagram
const agentLoop=`<section class="widget agent-loop" aria-label="模型、harness 与 Agent 协作图解">
 <div class="w-head"><strong>交互图解 · 模型、harness 与 Agent 如何协作</strong><span class="step-badge"></span></div>
 <svg class="diagram" viewBox="0 0 680 170" role="img" aria-label="模型、harness 与本地文件交互流程">
  <defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M1 1l8 4-8 4z" fill="currentColor"/></marker></defs>
  <rect class="node" data-n="model" x="18" y="34" width="166" height="96" rx="12"/>
  <text x="101" y="70" text-anchor="middle" class="n-title">模型（大脑）</text>
  <text x="101" y="96" text-anchor="middle" class="n-sub">理解目标 · 判断下一步</text>
  <rect class="node" data-n="harness" x="256" y="34" width="168" height="96" rx="12"/>
  <text x="340" y="70" text-anchor="middle" class="n-title">harness（底座）</text>
  <text x="340" y="96" text-anchor="middle" class="n-sub">提供工具 · 权限与回传</text>
  <rect class="node" data-n="file" x="496" y="34" width="166" height="96" rx="12"/>
  <text x="579" y="70" text-anchor="middle" class="n-title">本地文件 / 脚本</text>
  <text x="579" y="96" text-anchor="middle" class="n-sub">读数表与计算输出</text>
  <line class="edge" data-e="m2h" x1="184" y1="68" x2="252" y2="68" marker-end="url(#arr)"/>
  <line class="edge" data-e="h2m" x1="256" y1="100" x2="188" y2="100" marker-end="url(#arr)"/>
  <line class="edge" data-e="h2f" x1="424" y1="68" x2="492" y2="68" marker-end="url(#arr)"/>
  <line class="edge" data-e="f2h" x1="496" y1="100" x2="428" y2="100" marker-end="url(#arr)"/>
  <rect class="loop-frame" x="6" y="10" width="430" height="148" rx="16"/>
  <text x="220" y="150" text-anchor="middle" class="n-cap">Agent（智能体）= 模型在 harness 中围绕目标持续循环</text>
 </svg>
 <div class="loop-desc" aria-live="polite"></div>
 <div class="controls"><button type="button" class="ghost prev">上一步</button><button type="button" class="next">下一步</button></div>
</section>`

function initAgentLoop(root){
 const steps=[
  {nodes:['model','harness','file'],edges:['m2h','h2f'],tag:'1 / 5 · 读取表头',text:'模型提出“先看读数表表头”；harness 调用读文件工具读取本地 CSV，确认“用时（秒）”所在列。'},
  {nodes:['harness','file','model'],edges:['h2f','f2h','h2m'],tag:'2 / 5 · 工具报错回传',text:'模型要求计算均值；harness 运行脚本失败，把“用时列混入非数字文本”的报错原样交回给模型。'},
  {nodes:['model','harness','file'],edges:['m2h','h2f','f2h'],tag:'3 / 5 · 定位异常格',text:'模型根据报错决定回查原表，经 harness 读取具体行，发现第四条记录写着“漏测”。'},
  {nodes:['model','harness'],edges:['h2m'],tag:'4 / 5 · 暂停请人确认',text:'排除记录会改变结果，Agent 停下来列出异常行位置请使用者确认。'},
  {nodes:['model','harness','file'],edges:['m2h','h2f'],tag:'5 / 5 · 重算并归档',text:'获得确认后，Agent 重新计算均值、样本量与离散度，经 harness 写入输出汇总并注明排除原因。'}
 ]
 let idx=0
 const prev=root.querySelector('.prev'), next=root.querySelector('.next')
 function renderStep(){
  const s=steps[idx]
  root.querySelector('.step-badge').textContent=s.tag
  root.querySelector('.loop-desc').textContent=s.text
  root.querySelectorAll('.node').forEach(el=>el.classList.toggle('active',s.nodes.includes(el.dataset.n)))
  root.querySelectorAll('.edge').forEach(el=>el.classList.toggle('active',s.edges.includes(el.dataset.e)))
  prev.disabled=idx===0
  next.textContent=idx===steps.length-1?'重新开始':'下一步'
 }
 prev.onclick=()=>{if(idx>0){idx--;renderStep()}}
 next.onclick=()=>{idx=(idx+1)%steps.length;renderStep()}
 renderStep()
}

// 1.4 Comparison table
const entryTable=`<div class="model-list"><table><thead><tr><th>入口类型</th><th>提供资料方式</th><th>本地写回能力</th><th>适用场景</th></tr></thead><tbody>
<tr><td><strong>网页端</strong></td><td>手动上传或授权云盘</td><td>需手动下载保存</td><td>单次讨论、快速润色、轻度问答</td></tr>
<tr><td><strong>桌面端</strong></td><td>直接打开本地项目目录</td><td>授权后直接写回输出目录</td><td>可视化浏览文件、核对改动预览、日常项目跟练</td></tr>
<tr><td><strong>命令行（CLI）</strong></td><td>终端进入目录启动</td><td>授权后读写并执行命令</td><td>批量处理、脚本排错、查看完整终端日志与自动化</td></tr>
</tbody></table></div>`

// 1.5 Interactive conversation (unified 甲组/乙组 data + strict rule check)
const chatFiles=['项目说明.md','本次读数.csv','上次汇总.md']
const chatData=['按组计算平均用时（单位：秒），比较两次变化，保留原件。','甲组 2、4、6 秒；乙组 3、6、9 秒。','甲组均值 3 秒（1、3、5），乙组均值 6 秒（3、6、9）。']
const conversation=`<section class="widget conversation">
 <div class="w-head"><strong>互动实验 · 上下文文件对回答边界的影响</strong></div>
 <div class="attachments">${chatFiles.map((file,i)=>`<label><input type="checkbox" checked>${file}<small>${chatData[i]}</small></label>`).join('')}</div>
 <div class="thread" aria-live="polite"></div>
 <form><input aria-label="模拟任务" value="按项目说明，哪组变化更大？" required><button>发送</button></form>
</section>`

function chat(root){
 const form=root.querySelector('form'), thread=root.querySelector('.thread')
 form.onsubmit=e=>{
  e.preventDefault()
  const q=form.querySelector('input').value.trim()
  if(!q)return
  const [rule,now,last]=[...root.querySelectorAll('input[type=checkbox]')].map(x=>x.checked)
  const result=[]
  if(!rule&&!now&&!last)result.push('请至少勾选一份文件再发送。')
  else if(/说明|目标|规则|任务/.test(q)&&q.length<10&&!/比|均|变化/.test(q))result.push(rule?chatData[0]:'未提供项目说明，无法确定计算与归档规则。')
  else if(!/变|用时|读数|均|结果|差|组|比|分析|算|汇总|结论|整理|数据|最快|任务|说明|规则/.test(q))result.push('这个练习支持计算均值、比较两组变化和核对规则。试试“哪组变化更大？”或“本次平均用时是多少？”')
  else if(/上次/.test(q)&&!/比|变|差|本次/.test(q))result.push(last?chatData[2]:'请先勾选“上次汇总.md”。')
  else if(!now)result.push((last?'已有上次记录：'+chatData[2]+' ':'')+'缺少“本次读数.csv”，无法计算本次均值。')
  else{
   result.push('本次甲组均值 4 秒（离散范围 2–6 秒，n=3），乙组均值 6 秒（3–9 秒，n=3）。')
   if(/比|变|差|说明|上次|分析|结论|任务|规则/.test(q)){
    if(!rule)result.push(' 未提供项目说明，以下按相同组名比较算术均值。')
    result.push(last?' 与上次相比，甲组均值从 3 秒升至 4 秒（高 1 秒），乙组维持 6 秒不变；当前样本中甲组均值变化更大（每组 n=3，区间高度重叠，仅作描述统计）。':' 缺少“上次汇总.md”，暂时只能算出本次均值，无法与上次对比。')
   }
  }
  const msg=document.createElement('div'),answer=document.createElement('div')
  msg.textContent=q
  answer.textContent=result.join('')
  thread.replaceChildren(msg,answer)
 }
}

// 2.6 Permission & cloud boundary sandbox
const permSandbox=`<section class="widget perm-sandbox" aria-label="权限模式与云端边界沙盘">
 <div class="w-head"><strong>模拟操作 · 哪些文件可以直接改动</strong></div>
 <div class="seg" role="group" aria-label="选择权限模式">
  <button type="button" data-mode="default" aria-pressed="true">手动审批</button>
  <button type="button" data-mode="auto" aria-pressed="false">自动审阅</button>
  <button type="button" data-mode="full" aria-pressed="false">完全访问</button>
  <button type="button" data-mode="readonly" aria-pressed="false">只读（命令行）</button>
 </div>
 <div class="op-grid">
  <button type="button" data-op="list" aria-pressed="true">查看目录文件清单</button>
  <button type="button" data-op="out" aria-pressed="false">写入输出目录汇总</button>
  <button type="button" data-op="raw" aria-pressed="false">改写原始读数原件</button>
  <button type="button" data-op="parent" aria-pressed="false">批量重命名上级目录</button>
 </div>
 <div class="perm-result" aria-live="polite"></div>
</section>`

function initPermSandbox(root){
 const matrix={
  default:{
   list:['ok','允许读取','可以列出工作区文件。','使用云端模型时，文件名可能发往云端。'],
   out:['ok','可直接写入','工作区内的输出目录可写，通常无需额外申请。','生成文件后检查保存位置和内容。'],
   raw:['warn','可能直接改写','原表在可写目录内，手动审批不保证逐次弹窗。','用副本练习，另行保护原件。'],
   parent:['ask','需额外权限','本例的父目录超出可写范围，操作可能被拒绝或请求人工审批。','先核对命令涉及的全部路径。']
  },
  auto:{
   list:['ok','允许读取','工作区内的普通读取无需单独审阅。','使用云端模型时，文件名可能发往云端。'],
   out:['ok','可直接写入','普通工作区可写，不要求每次写入都经过审阅。','生成文件后检查保存位置和内容。'],
   raw:['warn','可能直接改写','工作区内可写的原表仍可能被覆盖。自动审阅只处理符合条件的请求。','保留独立备份。'],
   parent:['ask','需额外权限','符合条件的权限请求交给审阅模型判断，结果取决于具体操作和配置。','范围过大时可改为只处理选定的副本。']
  },
  full:{
   list:['ok','直接放行','无需确认即可读取当前系统账号有权访问的目录。','检查是否包含无关文件，云端模型可能收到所读内容。'],
   out:['ok','直接放行','无需确认直接写入结果。','若路径拼错，可能把文件写到错误位置。'],
   raw:['warn','可能覆盖原件','原件可能被直接覆盖且无逐项确认，未备份的原始表难以恢复。','处理模拟表只需普通工作区权限。'],
   parent:['warn','可能影响其他项目','若选错上级目录，其他无关项目的文件会瞬间被批量改名。','先核对目标路径和权限。']
  },
  readonly:{
   list:['ok','允许读取','最适合先盘点目录、查重和制定操作计划。','读取的内容仍可能发往云端模型。'],
   out:['ask','拒绝写入','只读模式下无法在本地创建或修改文件，只能输出建议文本。','确认方案无误后，再按需放开输出目录写权限。'],
   raw:['ok','禁止写入','无法改动原件，写入前需要更改权限或单独授权。','注意：这不等于数据留在本地，涉密文件仍不可直接读取。'],
   parent:['ok','禁止写入','只读模式无法执行任何重命名或删除命令。','适合前期探索与复核阶段默认开启。']
  }
 }
 let mode='default', op='list'
 const modes=[...root.querySelectorAll('[data-mode]')], ops=[...root.querySelectorAll('[data-op]')]
 const res=root.querySelector('.perm-result')
 function show(){
  const [tone,label,desc,cloud]=matrix[mode][op]
  res.innerHTML=`<div class="res-head"><span class="pill ${tone}">${label}</span><span class="pill cloud">云端边界</span></div><p>${desc}</p><p class="cloud-note">${cloud}</p>`
 }
 modes.forEach(b=>b.onclick=()=>{mode=b.dataset.mode;modes.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));show()})
 ops.forEach(b=>b.onclick=()=>{op=b.dataset.op;ops.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));show()})
 show()
}

// 3.2 Memory layers comparison table
const memoryTable=`<div class="model-list"><table><thead><tr><th>信息载体</th><th>保留范围</th><th>能否核对出处</th><th>跨工具复用</th></tr></thead><tbody>
<tr><td><strong>单次对话上下文</strong></td><td>当前对话可参考的内容有限</td><td>可回看当前消息</td><td>不可带走</td></tr>
<tr><td><strong>产品自带记忆</strong></td><td>可能参考偏好和过往对话</td><td>难以定位原文件</td><td>绑定单一平台</td></tr>
<tr><td><strong>本地知识库文件</strong></td><td>持久保存，带日期与状态</td><td>可精确追溯原文与页码</td><td>可授权其他工具查阅</td></tr>
</tbody></table></div>`

// 3.3 Self-growing A->B->C->D flywheel interactive SVG
const flywheel=`<section class="widget flywheel" aria-label="知识库中四类文件的关系">
 <div class="w-head"><strong>点击查看 · 从原始资料到研究报告</strong></div>
 <svg class="diagram" viewBox="0 0 680 230" role="img" aria-label="原始资料、知识提炼、方法论库与研究输出闭环">
  <defs><marker id="farr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1l8 4-8 4z" fill="currentColor"/></marker></defs>
  <rect class="node active" data-layer="A" x="20" y="24" width="144" height="84" rx="12"/>
  <text x="92" y="56" text-anchor="middle" class="n-title">A · 00_原始资料</text>
  <text x="92" y="80" text-anchor="middle" class="n-sub">收集层（只读原件）</text>
  <rect class="node" data-layer="B" x="188" y="24" width="144" height="84" rx="12"/>
  <text x="260" y="56" text-anchor="middle" class="n-title">B · 01_知识提炼</text>
  <text x="260" y="80" text-anchor="middle" class="n-sub">理解层（精读与概念）</text>
  <rect class="node" data-layer="C" x="356" y="24" width="144" height="84" rx="12"/>
  <text x="428" y="56" text-anchor="middle" class="n-title">C · 02_方法论库</text>
  <text x="428" y="80" text-anchor="middle" class="n-sub">能力层（SOP与模板）</text>
  <rect class="node" data-layer="D" x="524" y="24" width="136" height="84" rx="12"/>
  <text x="592" y="56" text-anchor="middle" class="n-title">D · 03_研究输出</text>
  <text x="592" y="80" text-anchor="middle" class="n-sub">输出层（带版本成品）</text>
  <line class="edge active" x1="164" y1="66" x2="184" y2="66" marker-end="url(#farr)"/>
  <line class="edge active" x1="332" y1="66" x2="352" y2="66" marker-end="url(#farr)"/>
  <line class="edge active" x1="500" y1="66" x2="520" y2="66" marker-end="url(#farr)"/>
  <path class="edge return-arc" d="M592 108 V176 H92 V114" fill="none" marker-end="url(#farr)"/>
  <rect class="pill-bg" x="225" y="156" width="230" height="36" rx="18"/>
  <text x="340" y="179" text-anchor="middle" class="n-cap">04_复盘日记 · 记录变更并更新索引</text>
 </svg>
 <div class="fly-detail" aria-live="polite"></div>
</section>`

function initFlywheel(root){
 const info={
  A:'<strong>A 收集层（00_原始资料）</strong>：只放外部输入与一手原件（论文 PDF、原始 CSV 读数、会议记录）。规则是“只读不动原件”，按类别和批次归档，便于复查。',
  B:'<strong>B 理解层（01_知识提炼）</strong>：从原件整理出文献精读卡、异常记录和判断依据。每篇笔记在卡头补齐“一句话”和“用于”，关键数字旁注明原件页码。',
  C:'<strong>C 能力层（02_方法论库）</strong>：把反复验证有效的计算规程（SOP）、绘图规范和检查清单沉淀下来。修订时“现行口径置顶，旧做法移至页末”，这一层越丰富，后续任务越省心。',
  D:'<strong>D 输出层（03_研究输出）</strong>：存放正式汇总、图表、Word 报告和 PPT，统一按“日期-主题-版本号”命名。每次交付后将最新进度写回纲要、过程记入 04_复盘日记。'
 }
 const nodes=[...root.querySelectorAll('[data-layer]')], box=root.querySelector('.fly-detail')
 function pick(k){
  nodes.forEach(n=>n.classList.toggle('active',n.dataset.layer===k))
  box.innerHTML=info[k]
 }
 nodes.forEach(n=>{
  n.style.cursor='pointer'
  n.onclick=()=>pick(n.dataset.layer)
 })
 pick('A')
}

// 3.4 Live Markdown + YAML Frontmatter + Wikilink Lab (replaces mismatched example.png)
const mdLab=`<section class="widget md-lab" aria-label="Markdown 与双链实时预览">
 <div class="w-head"><strong>互动实验 · 笔记卡头、Markdown 与双链实时预览</strong><div class="seg"><button type="button" data-preset="0" aria-pressed="true">纲要示例</button><button type="button" data-preset="1" aria-pressed="false">文献卡示例</button></div></div>
 <div class="md-split">
  <textarea aria-label="Markdown 源码编辑区" spellcheck="false"></textarea>
  <div class="md-preview"></div>
 </div>
 <div class="link-pop" aria-live="polite"></div>
</section>`

function initMdLab(root){
 const presets=[
`---
一句话: "比较两批测量的组内用时，当前以本次读数对比为准（每组 n=3）"
用于: "新开对话确认主线目标与现行输出位置时"
---
# 知识库纲要
- 当前进度：已完成第二批读数核对
- 现行输出：见 [[20261225-用时对比-v1]]
- 异常记录：见 [[漏测处理决定]]`,
`---
一句话: "本例额外的空白已确认为漏测，若按零计算，均值会从 4 秒降至 3 秒"
用于: "处理表格空值或核查异常统计偏差时"
---
# 缺失值处理笔记卡
- 来源：00_原始资料/文献/重复测量方法.pdf（p.12）
- 适用边界：仅适用于完全随机漏测，不直接替代设备故障剔除
- 关联规程：见 [[用时计算SOP]]`
 ]
 const targets={
  '20261225-用时对比-v1':'目标笔记（03_研究输出/）：甲组本次均值 4 秒（1–5 → 2–6 秒），乙组维持 6 秒不变，附散点对比图。',
  '漏测处理决定':'目标笔记（01_知识提炼/）：2026-12-24 确认原表“漏测”格不按 0 计算，排除后有效读数 n=3。',
  '用时计算SOP':'目标笔记（02_方法论库/）：现行口径置顶——先核对单位与空值，再输出 n、均值与标准差。'
 }
 const ta=root.querySelector('textarea'), view=root.querySelector('.md-preview'), pop=root.querySelector('.link-pop')
 const btns=[...root.querySelectorAll('[data-preset]')]
 function renderMd(){
  const raw=ta.value
  let body=raw, meta=[]
  const fm=raw.match(/^---\n([\s\S]*?)\n---\n?/)
  if(fm){
   body=raw.slice(fm[0].length)
   meta=fm[1].split('\n').filter(Boolean).map(l=>{
    const idx=l.indexOf(':')
    return idx>0?[l.slice(0,idx).trim(),l.slice(idx+1).trim().replace(/^"|"$/g,'')]:null
   }).filter(Boolean)
  }
  const metaHtml=meta.length?`<div class="fm-card">${meta.map(([k,v])=>`<div><span>${escapeHtml(k)}</span>${escapeHtml(v)}</div>`).join('')}</div>`:''
  const lines=body.split('\n').map(l=>{
   const esc=escapeHtml(l).replace(/\[\[([^\]]+)\]\]/g,'<button type="button" class="wikilink" data-target="$1">$1</button>')
   if(l.startsWith('# '))return `<h4>${esc.slice(2)}</h4>`
   if(l.startsWith('- '))return `<div class="md-li">${esc.slice(2)}</div>`
   return l.trim()?`<p>${esc}</p>`:''
  }).join('')
  view.innerHTML=metaHtml+lines
  view.querySelectorAll('.wikilink').forEach(b=>b.onclick=()=>{
   const t=b.dataset.target
   pop.textContent=targets[t]||`双链「${t}」：在 Obsidian 中点击会跳转到同名笔记；若目标文件不在当前仓库，链接本身不会带入正文。`
  })
 }
 btns.forEach(b=>b.onclick=()=>{
  ta.value=presets[Number(b.dataset.preset)]
  btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  pop.textContent='点击右侧蓝色双链，体验笔记间跳转。'
  renderMd()
 })
 ta.oninput=renderMd
 ta.value=presets[0]
 pop.textContent='点击右侧蓝色双链，体验笔记间跳转；也可直接修改左侧源码。'
 renderMd()
}

// 3.5 Core files aside (kept compatible with test.py) + Interactive file sorter
const files=['知识库纲要.md','00_原始资料 / 读数 / 本次读数.csv','03_研究输出 / 20261225-用时对比-v1.md']
const previews=[
 '目标：按组比较两次测量的平均用时（单位：秒），保留原件。现行输出见 03_研究输出/20261225-用时对比-v1.md。',
 '甲组　2、4、6 秒（n=3）<br>乙组　3、6、9 秒（n=3）',
 '本次甲组均值 4 秒（标准差 2 秒，n=3），乙组均值 6 秒（标准差 3 秒，n=3）。来源：00_原始资料/读数/本次读数.csv。'
]
const sorterMarkup=`<section class="widget sorter" aria-label="新文件归类分拣台">
 <div class="w-head"><strong>互动练习 · 手上拿到新文件，应该放进哪一层？</strong></div>
 <div class="op-grid">
  <button type="button" data-f="pdf" aria-pressed="true">下载的文献 PDF</button>
  <button type="button" data-f="csv" aria-pressed="false">本次实验读数 CSV</button>
  <button type="button" data-f="card" aria-pressed="false">AI 提炼的文献卡</button>
  <button type="button" data-f="sop" aria-pressed="false">可复用清洗规程 SOP</button>
  <button type="button" data-f="report" aria-pressed="false">定稿对比报告 v1</button>
  <button type="button" data-f="old" aria-pressed="false">被替代的旧版汇总</button>
 </div>
 <div class="sort-out" aria-live="polite"></div>
</section>`

function initSorter(root){
 const map={
  pdf:['00_原始资料 / 文献 /','A 收集层（只读）','外部一手输入，归档后不改名、不覆盖，并补一条简短索引信息方便检索。'],
  csv:['00_原始资料 / 读数 /','A 收集层（按批次）','保留上次读数.csv 和本次读数.csv，按文件名区分批次。'],
  card:['01_知识提炼 / 文献卡片 /','B 理解层（带卡头）','由 AI 从原文提炼，页首写“一句话”和“用于”，关键数字旁注明原文页码。'],
  sop:['02_方法论库 / 操作规程 /','C 能力层（现行置顶）','沉淀反复使用的计算与核对步骤，修订时现行做法置顶，旧口径移至页末。'],
  report:['03_研究输出 / 20261225-用时对比-v1.md','D 输出层（带版本号）','正式交付物按“日期-主题-版本号”命名，同步更新纲要与 04_复盘日记。'],
  old:['03_研究输出 / 历史版本 /','历史版本','原件不删，在页首标“状态：历史”与“改看：新版链接”，移到同目录历史版本文件夹。']
 }
 const btns=[...root.querySelectorAll('[data-f]')], out=root.querySelector('.sort-out')
 function pick(k){
  const [path,layer,why]=map[k]
  out.innerHTML=`<div class="res-head"><span class="pill ok">${layer}</span><code>${path}</code></div><p>${why}</p>`
 }
 btns.forEach(b=>b.onclick=()=>{btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));pick(b.dataset.f)})
 pick('pdf')
}

// 3.6 Copy template bar
const copyAgentsBar=`<div class="copy-bar"><button type="button" class="copy-agents">复制完整 AGENTS.md 示例</button><span aria-live="polite"></span></div>`
function promptBar(label){
 return `<div class="copy-bar prompt-bar"><button type="button" class="copy-agents">复制${label}指令</button><span aria-live="polite"></span></div>`
}
function initCopyAgents(root){
 const btn=root.querySelector('.copy-agents'), tip=root.querySelector('.copy-bar span')
 if(!btn)return
 btn.onclick=async()=>{
  const scope=root.closest('.copy')||document
  const prompt=root.classList.contains('prompt-bar')
  const text=prompt?root.previousElementSibling.textContent.slice(1,-1):[...scope.querySelectorAll('p.sample')].map(el=>el.textContent).join('\n\n')
  try{
   await navigator.clipboard.writeText(text)
   tip.textContent=prompt?'已复制，可粘贴到当前对话':'已复制到剪贴板，可直接粘贴为 AI 演示库根目录的 AGENTS.md'
  }catch{
   tip.textContent='请直接选中上方文字复制'
  }
 }
}

// 3.7 Old knowledge status simulator
const statusDemo=`<section class="widget status-demo" aria-label="旧知识状态标记模拟器">
 <div class="w-head"><strong>互动模拟 · 四种状态标记如何影响 AI 检索</strong></div>
 <div class="seg" role="group" aria-label="选择状态">
  <button type="button" data-st="active" aria-pressed="true">现行（不标）</button>
  <button type="button" data-st="history" aria-pressed="false">历史</button>
  <button type="button" data-st="void" aria-pressed="false">作废</button>
  <button type="button" data-st="copy" aria-pressed="false">副本</button>
 </div>
 <div class="st-out" aria-live="polite"></div>
</section>`

function initStatusDemo(root){
 const data={
  active:{
   pill:'ok',label:'优先引用',
   front:'一句话: "本次甲组均值 4 秒，已排除 1 条漏测记录（n=3）"\n用于: "汇报或对比最新用时结果时"',
   move:'留在现行目录（如 03_研究输出/），并在知识库纲要中指向它。',
   ai:'核对文件状态、日期和来源后，再引用当前结果。'
  },
  history:{
   pill:'cloud',label:'排后并转看新版',
   front:'状态: "历史（2026-12-25 已被 v2 取代）"\n改看: "[[20261225-用时对比-v2]]"',
   move:'输出与方案类移入同目录 历史版本/，原始资料原件不动、仅标状态。',
   ai:'把标有【历史】的条目排在现行结果之后，沿“改看”链接查找新版。'
  },
  void:{
   pill:'warn',label:'禁止当作现行依据',
   front:'状态: "作废（空白漏测曾误按 0 计算，均值偏低）"\n改看: "[[20261225-用时对比-v2]]"',
   move:'保留记录以便追溯错误来由，移到 历史版本/。',
   ai:'检索标注【作废】，仅作排错审计参考，禁止引用其中数字写进报告。'
  },
  copy:{
   pill:'cloud',label:'避免重复引用',
   front:'状态: "副本（与规范文件相同，仅作备份快照）"\n改看: "[[规范文件路径]]"',
   move:'保留或清理前先确认规范原件完好，不在正文双链里指向副本。',
   ai:'检索时降权去重，确保所有助手都围绕同一份规范文件工作。'
  }
 }
 const btns=[...root.querySelectorAll('[data-st]')], out=root.querySelector('.st-out')
 function pick(k){
  const d=data[k]
  out.innerHTML=`<div class="res-head"><span class="pill ${d.pill}">${d.label}</span></div><pre class="mini-code">${escapeHtml(d.front)}</pre><p><strong>文件处理：</strong>${d.move}</p><p><strong>检索规则示例：</strong>${d.ai}</p>`
 }
 btns.forEach(b=>b.onclick=()=>{btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));pick(b.dataset.st)})
 pick('active')
}

// 4.4 Upgraded chart with raw scatter points + missing-as-zero interactive lab
const dataLab=`<details><summary>查看核对答案与可视化实验台</summary>
<div class="data-lab">
 <div class="lab-controls">
  <label><input type="checkbox" class="show-pts" checked> 叠加原始数据点（看清分布重叠）</label>
  <label><input type="checkbox" class="zero-bug"> 模拟错误：把 1 条漏测当 0 计算</label>
 </div>
 <p class="lab-summary" aria-live="polite"></p>
 <figure class="compare"><figcaption>两次测量的平均用时与个体读数（秒）</figcaption>
  <div class="bars"></div>
  <div class="groups"><span>甲组</span><span>乙组</span></div>
 </figure>
 <p class="lab-note">每组每次有 3 个有效读数。漏测是额外模拟的一行，下载的 CSV 保持不变。</p>
</div></details>`

function initDataLab(root){
 const ptsBox=root.querySelector('.show-pts'), zeroBox=root.querySelector('.zero-bug')
 const bars=root.querySelector('.bars'), summary=root.querySelector('.lab-summary')
 function draw(){
  const bug=zeroBox.checked, showPts=ptsBox.checked
  const series=groups.flatMap((_,i)=>batches.map(({name,values},j)=>({
   label:name,vals:bug&&i===0&&j===1?[0,...values[i]]:values[i]
  })))
  const maxY=10
  bars.innerHTML=series.map(s=>{
   const {mean,sd,n}=stats(s.vals)
   const h=mean/maxY*100
   const dots=showPts?s.vals.map((v,idx)=>`<span class="dot${v===0?' bad':''}" style="bottom:${v/maxY*100}%;left:${32+idx*12}%" title="读数 ${v} 秒"></span>`).join(''):''
   return `<div class="col"><div class="bar-fill" style="height:${h}%"><strong>${mean.toFixed(1).replace(/\.0$/,'')}</strong></div>${dots}<span class="x-lbl">${s.label} (n=${n})</span></div>`
  }).join('')
  const a1=stats(series[0].vals), a2=stats(series[1].vals)
  summary.innerHTML=bug
   ? `<strong>偏差警告：</strong>把 1 条漏测当 0 计入后，本次甲组样本量被虚增为 n=${a2.n}，总和仍为 12，均值从 4 秒变为 <strong>${a2.mean.toFixed(1)} 秒</strong>（标准差 ${a2.sd.toFixed(2)} 秒），与上次的差值由 +1 秒变为 0 秒。`
   : `甲组均值从 ${a1.mean} 秒（标准差 ${a1.sd.toFixed(1)} 秒，n=3）变为 ${a2.mean} 秒（标准差 ${a2.sd.toFixed(1)} 秒，n=3），乙组两次均为 6 秒（标准差 3.0 秒，n=3）。${showPts?'甲组上次为 1–5 秒，本次为 2–6 秒。':'关闭散点只看柱高时，容易误以为两组分布界限分明。'}`
 }
 ptsBox.onchange=draw
 zeroBox.onchange=draw
 draw()
}

// 5.1 AGENTS.md vs Skill vs MCP table
const compareToolsTable=`<div class="model-list"><table><thead><tr><th>机制</th><th>负责什么</th><th>触发方式</th><th>复用范围</th></tr></thead><tbody>
<tr><td><strong>AGENTS.md</strong></td><td>通用规则、目录和命名</td><td>启动时按目录读取</td><td>用户级或项目级</td></tr>
<tr><td><strong>Skill（SKILL.md）</strong></td><td>反复使用的专项工作流与正反例</td><td>遇到同类任务时按需加载</td><td>项目内或用户级共享</td></tr>
<tr><td><strong>MCP 服务</strong></td><td>连接外部检索、数据库或受限目录</td><td>助手按需调用暴露的工具</td><td>跨客户端共享</td></tr>
</tbody></table></div>`

// 5.2 MCP isolation + cloud boundary interactive diagram
const mcpDiagram=`<section class="widget mcp-diagram" aria-label="MCP 只读目录隔离与云端流向图">
 <div class="w-head"><strong>交互图解 · 只读 MCP 的目录隔离与云端边界</strong><div class="seg"><button type="button" data-probe="in" aria-pressed="true">测试库内文件</button><button type="button" data-probe="out" aria-pressed="false">测试库外文件</button></div></div>
 <svg class="diagram" viewBox="0 0 680 180" role="img" aria-label="多客户端通过只读 MCP 访问演示库与库外拦截示意">
  <defs><marker id="marr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1l8 4-8 4z" fill="currentColor"/></marker></defs>
  <rect class="node" x="16" y="24" width="140" height="54" rx="10"/><text x="86" y="56" text-anchor="middle" class="n-title">AI 客户端 A / B</text>
  <rect class="node warn-node" x="16" y="106" width="140" height="54" rx="10"/><text x="86" y="131" text-anchor="middle" class="n-title">云端模型上下文</text><text x="86" y="149" text-anchor="middle" class="n-sub">读出文本仍会进入</text>
  <rect class="node active" x="234" y="58" width="154" height="68" rx="12"/><text x="311" y="88" text-anchor="middle" class="n-title">只读 MCP 服务</text><text x="311" y="109" text-anchor="middle" class="n-sub">仅限搜索与读取</text>
  <rect class="node" data-box="in" x="476" y="20" width="186" height="60" rx="10"/><text x="569" y="47" text-anchor="middle" class="n-title">AI 演示库（已授权）</text><text x="569" y="66" text-anchor="middle" class="n-sub">返回内容 + 状态标签</text>
  <rect class="node" data-box="out" x="476" y="104" width="186" height="60" rx="10"/><text x="569" y="131" text-anchor="middle" class="n-title">库外虚构测试文件</text><text x="569" y="150" text-anchor="middle" class="n-sub">应被路径规则拦截</text>
  <line class="edge active" x1="156" y1="54" x2="230" y2="80" marker-end="url(#marr)"/>
  <line class="edge warn-edge" x1="234" y1="108" x2="160" y2="130" marker-end="url(#marr)"/>
  <line class="edge" data-me="in" x1="388" y1="80" x2="472" y2="52" marker-end="url(#marr)"/>
  <line class="edge" data-me="out" x1="388" y1="104" x2="472" y2="132" marker-end="url(#marr)"/>
 </svg>
 <div class="mcp-msg" aria-live="polite"></div>
</section>`

function initMcpDiagram(root){
 const btns=[...root.querySelectorAll('[data-probe]')], msg=root.querySelector('.mcp-msg')
 function pick(k){
  btns.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.probe===k)))
  root.querySelector('[data-box="in"]').classList.toggle('active',k==='in')
  root.querySelector('[data-box="out"]').classList.toggle('warn-node',k==='out')
  root.querySelector('[data-me="in"]').classList.toggle('active',k==='in')
  root.querySelector('[data-me="out"]').classList.toggle('warn-edge',k==='out')
  msg.innerHTML=k==='in'
   ? '<span class="pill ok">库内放行</span> 检索“用时对比”命中 <code>03_研究输出/20261225-用时对比-v1.md</code> 并返回现行状态。注意左侧虚线：使用云端模型时，检索结果可能发往云端。'
   : '<span class="pill warn">越界拦截</span> 尝试读取库外占位测试文件时，合规的只读 MCP 服务应直接拒绝访问。若能读到内容，检查服务端允许的目录。'
 }
 btns.forEach(b=>b.onclick=()=>pick(b.dataset.probe))
 pick('in')
}

// 5.3 Multi-agent blind audit diagram
const multiAgentDiagram=`<figure class="diagram-card">
 <svg class="diagram" viewBox="0 0 680 156" role="img" aria-label="主 Agent 汇总和子 Agent 复算流程">
  <defs><marker id="maarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M1 1l8 4-8 4z" fill="currentColor"/></marker></defs>
  <rect class="node active" x="18" y="42" width="132" height="72" rx="12"/><text x="84" y="74" text-anchor="middle" class="n-title">原表 + 规则</text><text x="84" y="96" text-anchor="middle" class="n-sub">两份 CSV 和计算规则</text>
  <rect class="node" x="218" y="16" width="166" height="52" rx="10"/><text x="301" y="40" text-anchor="middle" class="n-title">主 Agent · 汇总</text><text x="301" y="57" text-anchor="middle" class="n-sub">按组计算均值和差值</text>
  <rect class="node" x="218" y="88" width="166" height="52" rx="10"/><text x="301" y="112" text-anchor="middle" class="n-title">子 Agent · 复算</text><text x="301" y="129" text-anchor="middle" class="n-sub">不看初稿，独立计算</text>
  <rect class="node active" x="458" y="42" width="204" height="72" rx="12"/><text x="560" y="74" text-anchor="middle" class="n-title">主 Agent 比对结果</text><text x="560" y="96" text-anchor="middle" class="n-sub">列出差异，回到原表核查</text>
  <line class="edge active" x1="150" y1="68" x2="214" y2="44" marker-end="url(#maarr)"/>
  <line class="edge active" x1="150" y1="88" x2="214" y2="112" marker-end="url(#maarr)"/>
  <line class="edge active" x1="384" y1="44" x2="454" y2="68" marker-end="url(#maarr)"/>
  <line class="edge active" x1="384" y1="112" x2="454" y2="88" marker-end="url(#maarr)"/>
 </svg>
 <figcaption>两边先独立计算，再由主 Agent 收回结果，逐组核对。</figcaption>
</figure>`

// 5.7 Reverse trace verification interactive chain
const traceLab=`<section class="widget trace-lab" aria-label="结论逆向溯源核验实验">
 <div class="w-head"><strong>互动核验 · 把一句结论倒着查回原件</strong><div class="seg"><button type="button" data-claim="good" aria-pressed="true">有依据的描述</button><button type="button" data-claim="bad" aria-pressed="false">越界的因果推断</button></div></div>
 <div class="trace-steps"></div>
 <div class="trace-detail" aria-live="polite"></div>
</section>`

function initTraceLab(root){
 const claims={
  good:[
   ['① 汇报句','ok','“本次样本中甲组平均用时高 1 秒（每组 n=3）。”——表述限定在当前样本内，先向下核查图表。'],
   ['② 对比图','ok','核对柱状图与叠加散点：上次甲组中心 3 秒（1–5），本次中心 4 秒（2–6），纵轴单位为秒，离散范围清晰可见。'],
   ['③ 汇总表','ok','核查 03_研究输出/20261225-用时对比-v1.md：公式为均值与样本标准差，有效样本量 n=3，未把漏测误算成 0。'],
   ['④ 原始 CSV','ok','回到 00_原始资料/读数/：上次甲组 1、3、5，本次甲组 2、4、6。复算得到 +1 秒，与报告一致。']
  ],
  bad:[
   ['① 汇报句','warn','“更换设备导致甲组用时显著增加。”——包含因果判断与“显著”表述，必须核查对照设计与统计检验。'],
   ['② 对比图','warn','打开散点图后发现：甲组两次数值区间为 1–5 秒与 2–6 秒，高度重叠，尚未进行统计检验，无法判断差异是否显著。'],
   ['③ 实验条件','warn','查记录发现第二批既换了设备又改在下午测，存在变量混杂，无法把差异单独归因给设备。'],
   ['④ 核验结论','warn','报告可以写“本次甲组平均用时比上次多 1 秒”。设备的影响记入 04_复盘日记/，留待验证。']
  ]
 }
 let mode='good', active=0
 const btns=[...root.querySelectorAll('[data-claim]')], stepsEl=root.querySelector('.trace-steps'), detail=root.querySelector('.trace-detail')
 function render(){
  const list=claims[mode]
  stepsEl.innerHTML=list.map(([t,tone],i)=>`<button type="button" class="trace-btn ${tone}${i===active?' on':''}" data-i="${i}">${t}</button>`).join('<span class="arrow">→</span>')
  stepsEl.querySelectorAll('button').forEach(b=>b.onclick=()=>{active=Number(b.dataset.i);render()})
  const [,tone,text]=list[active]
  detail.innerHTML=`<span class="pill ${tone}">${tone==='ok'?'可溯源':'需拦截'}</span> ${text}`
 }
 btns.forEach(b=>b.onclick=()=>{mode=b.dataset.claim;active=0;btns.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));render()})
 render()
}

// 3.1 Upgraded 5-step self-growing library evolution
const librarySteps=[
 ['1 · 新建独立演示库','在本地建一个干净的“AI 演示库”文件夹，把学习练习与私人工作资料完全隔离。','放入原始资料',[]],
 ['2 · 收集原始输入（A 层）','论文 PDF 和两批读数原件放进 00_原始资料，按类型和批次分开，原件只读不覆盖。','整理笔记与方法',[['00_原始资料','文献 / 重复测量方法.pdf','读数 / 上次读数.csv','读数 / 本次读数.csv']]],
 ['3 · 记录判断依据（B/C 层）','做任务时把方法卡片存入 01_知识提炼，把反复使用的清洗核对规程存入 02_方法论库。','交付成果与复盘',[['00_原始资料','文献 / 重复测量方法.pdf','读数 / 上次读数.csv','读数 / 本次读数.csv'],['01_知识提炼','缺失值处理笔记卡.md'],['02_方法论库','用时计算SOP.md']]],
 ['4 · 保存报告和索引（D 层）','正式汇总带版本号存入 03_研究输出，根目录用 知识库纲要.md 与 知识索引.md 指引新对话。','查看更新记录',[['知识库纲要.md'],['知识索引.md'],['AGENTS.md'],['00_原始资料','文献 / 重复测量方法.pdf','读数 / 上次读数.csv','读数 / 本次读数.csv'],['01_知识提炼','缺失值处理笔记卡.md'],['02_方法论库','用时计算SOP.md'],['03_研究输出','20261225-用时对比-v1.md']]],
 ['5 · 修正报告，保留旧版','发现旧口径有误时，将旧汇总标为“作废”并移到历史版本目录，过程写入 04_复盘日记，知识库越用越准。','重新演示',[['知识库纲要.md'],['知识索引.md'],['AGENTS.md'],['00_原始资料','文献 / 重复测量方法.pdf','读数 / 上次读数.csv','读数 / 本次读数.csv'],['01_知识提炼','缺失值处理笔记卡.md'],['02_方法论库','用时计算SOP.md'],['03_研究输出','20261225-用时对比-v2.md','历史版本 / v1（已作废）.md'],['04_复盘日记','进展时间线与变更日志.md']]]
]
function libraryDemo(root){
 let step=0
 const tree=root.querySelector('.tree'), next=root.querySelector('.advance'), prev=root.querySelector('.back')
 function show(){
  const [title,caption,label,entries]=librarySteps[step]
  root.querySelector('.stage strong').textContent=title
  root.querySelector('.counter').textContent=(step+1)+' / '+librarySteps.length
  root.querySelector('.explain').textContent=caption
  tree.innerHTML=entries.map(([name,...items])=>`<li class="${items.length?'folder':'file'}">${name}${items.length?`<ul>${items.map(item=>`<li class="file">${item}</li>`).join('')}</ul>`:''}</li>`).join('')||'<li>空文件夹</li>'
  next.textContent=label
  prev.disabled=step===0
 }
 prev.onclick=()=>{step--;show()}
 next.onclick=()=>{step=(step+1)%librarySteps.length;show()}
 show()
}
const libraryMarkup=`<section class="widget library" aria-label="知识库建立过程">
 <div class="stage" aria-live="polite"><div class="counter"></div><strong></strong></div>
 <div class="fileview"><div class="folder">AI 演示库</div><ul class="tree"></ul></div>
 <div class="explain"></div>
 <div class="controls"><button class="back ghost">上一步</button><button class="advance"></button></div></section>`

// Emphasis map (section-scoped: each term highlights once per section)
const emphasis={
 '1.1':['ChatGPT、Claude 和 Gemini','产品是使用 AI 的入口|模型负责处理输入并生成回答|Agent（智能体）','按学号合并两张表'],
 '1.2':['回答通顺并不代表内容准确','提示词（prompt）|一个 token|按概率逐段续写','一把|雨衣'],
 '1.3':["等确认后再算", "模型负责判断下一步|harness|Agent（智能体）", "漏测"],
 '1.4':['传给模型的上下文内容都会离开本机','网页端|桌面端|CLI 是命令行界面'],
 '1.5':['观察回答的依据和边界有什么变化','网页对话|本地 Agent 工具|三个文件'],
 '2.1':['应用名称和所需权限','Google 账号|创建账号|组织账号','ChatGPT 等产品也可使用其他邮箱方式登录。'],
 '2.2':["主目录", "Codex|本地项目|添加文件夹", "AI 演示库"],
 '2.3':['同一账号','Anthropic|免费方案|Claude Code','列出每一处变化及其文件位置'],
 '2.4':['不直接覆盖原件','Google 账号|Antigravity|下载页','找出两份记录中单位不一致的列'],
 '2.5':['先核对清单','腾讯推出的桌面 AI 办公助手|开源的 Agent 运行框架|token 用量|订阅','生成一页周报并附上来源表名'],
 '2.6':["工作区内的文件可能直接改写|只读限制本地写入", "Ask for approval|Approve for me|Full access|/permissions"],
 '3.1':["个人知识库", "注明哪一页论文|索引|纲要", "现行基准"],
 '3.2':["先读纲要和索引，再按需查原件", "上下文窗口|本地项目笔记", "和上次比一下"],
 '3.3':["目标由使用者确定", "知识库纲要.md|检查清单"],
 '3.4':["同一个文件夹", "安装 Obsidian|新建笔记|Markdown 文件|添加属性|YAML", "一句话|用于"],
 '3.5':['根目录只放入口，内容按角色分层','00_原始资料|01_知识提炼|02_方法论库|03_研究输出|04_复盘日记|99_工作区'],
 '3.6':["文件权限仍需单独设置", "AGENTS.md|新开对话", "未注明单位"],
 '3.7':["标状态，不删除", "总和仍是 12|历史版本/|本地 Git", "目前采用哪一份结果"],
 '3.8':["只读限制本地写入", "只读 MCP 服务|状态标记|文件版本交接一致"],
 '4.1':['而非凭模型记忆凭空编造题名、DOI 或链接','精确页码|联网搜索或学术数据库工具|逐条核实链接可达'],
 '4.2':['不能只看文件名就删掉一个','查重|笔记卡|结论适用边界|版本管理工具 Git'],
 '4.3':['不能仅凭均值差断定存在真实效应','变量混杂|单轮尽量只改变一个关键因素|样本量和组内离散程度|观察到的样本差异|有待验证的可能解释'],
 '4.4':["确认前暂停比较", "样本标准差|3 个原始点|均值为 4 秒"],
 '4.5':['保留样本','标题层级、图注格式和表格列名|统计限制是否如实保留'],
 '4.6':['不把未经统计检验的数值差夸大为确定趋势','叠加了原始数据点的对比图|单位、样本量和离散范围','本次样本中甲组平均用时高 1 秒，乙组不变（每组 n=3）'],
 '4.7':['纲要只写现在，历史过程进时间线','简短交接记录|知识库纲要.md|04_复盘日记/','下一步核对两次测量条件并补充重复样本。'],
 '4.8':['边界测试与回归核查','需求说明|两张模拟表|报错暂停','把乙组调到甲组前面'],
 '5.1':["按项目或用户配置", "Skill|AGENTS.md|$skill-installer|SKILL.md"],
 '5.2':["只开放“AI 演示库”", "文档 MCP|openaiDeveloperDocs|工具调用记录|服务端"],
 '5.3':['不用另开一个聊天窗口|相减的顺序','启动一个子 Agent|主 Agent|子 Agent（子智能体）|任务记录|开始计算前','再检查一遍'],
 '5.4':["保持电脑开机、应用运行", "Scheduled|手动运行|工作目录"],
 '5.5':['先读目录、纲要和索引卡','轻量模型|推理能力更强的模型|本地部署模型|输入、输出等 token 用量'],
 '5.6':['云端模型仍可能收到摘录、文件名或工具输出|原件必须另行备份','第一步|第二步|第三步|账号信息、侧边栏、系统通知、本地绝对路径、文档批注和修订记录'],
 '5.7':['任何准备交付的结论都必须经过逆向核验','概率续写|原始数据点|描述统计|通读前后语境','更换设备导致用时增加']
}

function makeTerms(id){
 const tags=['strong class="key"','strong','em']
 const terms=new Map()
 emphasis[id]?.forEach((line,i)=>line.split('|').forEach(term=>terms.set(term,tags[i])))
 return terms
}

function linkSections(html){
 return html.replace(/第 ([1-5]\.[1-9]) 节/g,(m,sec)=>pageMap.has(sec)?`<a class="xref" href="#${sec}">${m}</a>`:m)
}

function typeset(id,text,terms=makeTerms(id)){
 const parts=[]
 let start=0
 while(start<text.length){
  let pos=text.length,match=''
  for(const term of terms.keys()){
   const at=text.indexOf(term,start)
   if(at>=0 && (at<pos || (at===pos && term.length>match.length))){pos=at;match=term}
  }
  parts.push(linkSections(escapeHtml(text.slice(start,pos))))
  if(!match)break
  const tag=terms.get(match)
  parts.push(`<${tag}>${linkSections(escapeHtml(match))}</${tag.split(' ')[0]}>`)
  terms.delete(match)
  start=pos+match.length
 }
 return parts.join('')
}

const afterMap={
 '1.1:1':models,
 '1.2:2':completion,
 '1.3:1':promptBar('读表'),
 '1.3:3':agentLoop,
 '2.2:1':guideShot(),
 '2.2:3':instruction('project'),
 '2.6:0':guideShot(true),
 '3.4:0':instruction('install'),
 '3.5:0':instruction('build'),
 '3.6:1':instruction('rules'),
 '3.8:3':instruction('resume'),
 '4.1:1':promptBar('核查材料'),
 '4.4:0':readings()+instruction('analyze'),
 '4.5:1':promptBar('撰写报告'),
 '4.6:2':instruction('check'),
 '4.7:3':instruction('handoff'),
 '4.7:4':instruction('return'),
 '4.8:1':instruction('tool'),
 '4.8:3':instruction('circle'),
 '5.1:4':instruction('skill'),
 '5.1:6':instruction('makeSkill'),
 '5.2:0':instruction('mcp'),
 '5.2:1':instruction('query'),
 '5.4:1':promptBar('手动检查'),
 '5.4:4':instruction('timer'),
 '1.4:3':entryTable,
 '1.5:1':conversation,
 '2.5:2':shots[0],
 '2.5:5':shots[1],
 '2.6:7':permSandbox,
 '3.2:2':memoryTable,
 '3.3:3':flywheel,
 '3.4:8':mdLab,
 '3.6:6':copyAgentsBar,
 '5.1:1':compareToolsTable,
 '5.2:4':mcpDiagram,
 '5.3:1':promptBar('初稿检查'),
 '5.3:7':promptBar('独立复算')+multiAgentDiagram,
 '5.7:2':traceLab
}

function paragraph(id,t,i,terms){
 const heading=['创建本地项目','添加第二个文件夹','手动审批','笔记之间的链接','给笔记加上用途','先试用现成的技能','把常用步骤保存下来','接入本地知识库','创建定时任务','怎样确认检查已经开始','跟练：一边做汇总，一边独立复算','OpenAI 与 ChatGPT','Codex','WorkBuddy','DeepSeek Harness','计费方式说明','自动审阅','完全访问'].includes(t)
 const icon=t==='WorkBuddy'?logo('buddy'):t==='DeepSeek Harness'?logo('deepseek'):''
 const tag=heading?'h3':t.startsWith('“')&&t.endsWith('”')?'blockquote':'p'
 const kind=(id==='3.4'||id==='3.6')&&/^(#{1,3} |- )/.test(t)?' sample':t==='完全访问'?' caution':''
 const html=heading?escapeHtml(t):kind===' sample'?escapeHtml(t):typeset(id,t,terms)
 return `<${tag} class="prose${kind}" data-index="${i}">${icon}${html}</${tag}>`+(afterMap[id+':'+i]||'')
}

function renderCopy(id,lines){
 const terms=makeTerms(id)
 return lines.map((t,i)=>paragraph(id,t,i,terms)).join('')
}

function mountWidgets(root=document){
 root.querySelectorAll('.predict').forEach(playExample)
 root.querySelectorAll('.agent-loop').forEach(initAgentLoop)
 root.querySelectorAll('.conversation').forEach(chat)
 root.querySelectorAll('.perm-sandbox').forEach(initPermSandbox)
 root.querySelectorAll('.library').forEach(libraryDemo)
 root.querySelectorAll('.flywheel').forEach(initFlywheel)
 root.querySelectorAll('.md-lab').forEach(initMdLab)
 root.querySelectorAll('.sorter').forEach(initSorter)
 root.querySelectorAll('.copy-bar').forEach(initCopyAgents)
 root.querySelectorAll('.status-demo').forEach(initStatusDemo)
 root.querySelectorAll('.data-lab').forEach(initDataLab)
 root.querySelectorAll('.mcp-diagram').forEach(initMcpDiagram)
 root.querySelectorAll('.trace-lab').forEach(initTraceLab)
}

function extras(id){
 if(id==='2.1')return signup
 const links=references(resources[id]||[])
 const exercise={'2.2':2,'3.5':3,'3.6':3,'4.4':5,'4.7':6}[id]
 const next=exercise?`<a href="#practice/${exercise}">动手实践 · 第 ${exercise} 步 →</a>`:''
 return links||next?`<div class="resources">${links+next}</div>`:''

}

function updateProgress(idx){
 let bar=$('#progress')
 if(!bar){bar=document.createElement('div');bar.id='progress';$('header').append(bar)}
 bar.style.width=idx>=0?((idx+1)/pages.length*100).toFixed(1)+'%':'0%'
}

function render(){
 const idx=pages.findIndex(p=>p.id===location.hash.slice(1)), p=pages[idx]
 document.title=(p?p.title+' · ':'')+'AI 使用指南'
 main.classList.toggle('reading',!!p)
 updateProgress(idx)
 const practice=location.hash.match(/^#practice(?:\/([1-6]))?$/)
 if(practice)return renderPractice(Number(practice[1]||1)-1)
 if(!p){
  const interactiveCount=Object.values(badges).filter(v=>v==='互动'||v==='图解').length
  main.innerHTML=`<div class="hero"><div><h1>AI 使用指南</h1><p>在学习、科研与日常工作中<br>使用 AI 的方法与实践</p><div class="hero-actions"><a class="start" href="#1.1">开始阅读　→</a><a class="try-link" href="#practice">动手实践</a><span class="meta-pills">5 章 · ${pages.length} 节 · ${interactiveCount} 处互动与图解</span></div></div><img src="book.svg" alt=""></div>
  <div class="bar"><h2>目录</h2><button id="toggle">全部展开</button></div>`+book.map(([name,...sub],i)=>`<details><summary><b>${num(i)}</b><span class="ch-wrap"><span class="ch-name">${name}</span><span class="ch-hint">${chapterHints[i]||''}</span></span><span class="ch-count">${sub.length} 节</span><i></i></summary>${pages.filter(p=>p.i===i).map(link).join('')}</details>`).join('')
  const rows=[...document.querySelectorAll('details')], all=()=>rows.every(r=>r.open)
  $('#toggle').onclick=()=>{const open=!all(); rows.forEach(r=>r.open=open)}
  rows.forEach(r=>r.ontoggle=()=>$('#toggle').textContent=all()?'全部收起':'全部展开')
 }else{
  const prev=pages[idx-1], next=pages[idx+1]
  main.innerHTML=`${contents(p)}<article><div class="chapter">${num(p.i)}　${p.chapter} <span class="sec-pos">${idx+1} / ${pages.length}</span></div><h2>${p.id}　${p.title}</h2><div class="copy">${renderCopy(p.id,p.text)}</div>
  ${p.id==='3.1'?libraryMarkup:''}
  ${p.id==='3.5'?`<aside><strong>AI 演示库 · 核心文件预览</strong><div>${files.map(f=>'<button>'+f+'</button>').join('')}</div><p aria-live="polite"></p></aside>${sorterMarkup}`:''}
  ${p.id==='3.7'?statusDemo:''}
  ${p.id==='4.4'?dataLab+reportExample():''}
  ${extras(p.id)}
  <footer class="pager"><a class="nav-card" href="#${prev?.id||'toc'}"><small>← ${prev?'上一节':'返回目录'}</small><span>${prev?prev.id+' '+prev.title:'查看全书目录'}</span></a><a class="nav-card next" href="#${next?.id||'toc'}"><small>${next?'下一节':'返回目录'} →</small><span>${next?next.id+' '+next.title:'查看全书目录'}</span></a></footer></article>`
  mountWidgets(main)
  const menu=$('#menu')
  const setMenu=open=>menu.setAttribute('aria-expanded',String(open))
  menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true')
  $('.contents').onkeydown=e=>{if(e.key==='Escape'){setMenu(false);menu.focus()}}
  $('#chapters').onclick=e=>{if(e.target.closest('a'))setMenu(false)}
  const buttons=document.querySelectorAll('aside button')
  buttons.forEach((b,i)=>b.onclick=()=>{buttons.forEach(x=>x.setAttribute('aria-pressed',x===b));$('aside p').innerHTML=previews[i]})
  buttons[0]?.click()
 }
 scrollTo(0,0)
 if(p){
  const list=$('#chapters'), active=$('[aria-current]')
  if(active && active.offsetTop+active.offsetHeight>list.clientHeight)
   list.scrollTop=active.offsetTop-list.clientHeight/2
 }
 if(location.hash==='#toc')$('.bar').scrollIntoView()
}
onhashchange=render
render()

// 将各节的复制卡片纳入全文检索，保持目录的 34 个小节不变。
const searchable=pages.map(p=>{
 const text=[...p.text]
 p.text.forEach((_,i)=>{
  const extra=afterMap[p.id+':'+i]||''
  for(const [,key] of extra.matchAll(/data-copy="(\w+)"/g))text.push(...scripts[key])
 })
 return {...p,text}
})
function snippet(p,q){
 if(!q)return ''
 const full=p.text.join(' ')
 const pos=full.toLowerCase().indexOf(q.toLowerCase())
 if(pos<0)return ''
 const start=Math.max(0,pos-22), end=Math.min(full.length,pos+q.length+42)
 const raw=(start?'…':'')+full.slice(start,end)+(end<full.length?'…':'')
 const esc=escapeHtml(raw), escQ=escapeHtml(q).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
 return `<span class="hit-snip">${esc.replace(new RegExp(escQ,'ig'),'<mark>$&</mark>')}</span>`
}
input.oninput=()=>{
 const q=input.value.trim()
 const hits=searchable.filter(p=>[p.id,p.title,p.chapter,...p.text].join(' ').toLowerCase().includes(q.toLowerCase()))
 $('#hits').innerHTML=hits.map(p=>`<a href="#${p.id}"><div class="hit-top"><small>${p.id}</small><span>${p.title}</span></div>${snippet(p,q)}</a>`).join('')||'<div class="no-hit">没有找到相关小节</div>'
}
$('#search').onclick=()=>{input.value='';input.oninput();dialog.showModal();input.focus();$('#hits').scrollTop=0}
$('#hits').onclick=e=>{if(e.target.closest('a'))dialog.close()}
onkeydown=e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').click()}}
function theme(dark){
 document.body.classList.toggle('dark',dark)
 $('#theme').innerHTML='<svg viewBox="0 0 24 24">'+(dark?'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>')+'</svg>'
}
theme(localStorage.mode?localStorage.mode==='dark':matchMedia('(prefers-color-scheme: dark)').matches)
$('#theme').onclick=()=>{theme(!document.body.classList.contains('dark'));localStorage.mode=document.body.className||'light'}
