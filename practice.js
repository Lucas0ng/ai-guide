// 练习页和各节共用同一组原始读数、指令及操作图。
const batches=[{name:'上次',values:[[1,3,5],[3,6,9]]},{name:'本次',values:[[2,4,6],[3,6,9]]}]
const groups=['甲组','乙组']
function downloadLink(name,type,content){
 return `<a download="${name}" href="data:${type};charset=utf-8,${encodeURIComponent(content)}">下载${name}</a>`
}
function readings(){
 return '<div class="resources">'+batches.map(({name,values})=>{
  const rows=values.flatMap((set,i)=>set.map(v=>groups[i]+','+v))
  return downloadLink(name+'读数.csv','text/csv',['\uFEFF组别,用时（秒）',...rows].join('\r\n'))
 }).join('')+'</div>'
}
function stats(arr){
 const mean=arr.reduce((a,b)=>a+b,0)/arr.length
 const sd=Math.sqrt(arr.reduce((a,b)=>a+(b-mean)**2,0)/(arr.length-1))
 return {mean,sd,n:arr.length}
}
function reportExample(){
 const rows=groups.map((name,i)=>{
  const [a,b]=batches.map(v=>stats(v.values[i]))
  return `<tr><th>${name}</th><td>${a.mean} ± ${a.sd}</td><td>${b.mean} ± ${b.sd}</td><td>${b.mean>a.mean?'+':''}${b.mean-a.mean}</td></tr>`
 }).join('')
 const plot=groups.map((name,i)=>batches.map(({name:period,values},j)=>{
  const x=103+i*246+j*99, y=v=>230-v*20, mean=stats(values[i]).mean
  return `<g fill="${j?'#2857b5':'#68768a'}"><rect x="${x-27}" y="${y(mean)}" width="54" height="${mean*20}" opacity=".16"/><path d="M${x-27} ${y(mean)}h54" stroke="currentColor" stroke-width="2"/>${values[i].map(v=>`<circle cx="${x}" cy="${y(v)}" r="5"/>`).join('')}<text x="${x}" y="256">${name}·${period}</text></g>`
 }).join('')).join('')
 const html=`<h3>两次测量的用时对比</h3><p>甲组平均用时增加 1 秒，乙组持平。每组每次 3 个有效读数，无缺失或排除项。</p>
 <table><thead><tr><th>组别</th><th>上次</th><th>本次</th><th>差值</th></tr></thead><tbody>${rows}</tbody></table>
 <p>单位为秒。表中为均值 ± 样本标准差，差值取本次均值减上次均值。</p>
 <svg viewBox="0 0 520 275" role="img" aria-label="柱高为平均用时，点为原始读数。甲组上次 1、3、5，本次 2、4、6，乙组两次均为 3、6、9 秒。" text-anchor="middle" font-size="16"><text x="48" y="17">用时（秒）</text>${[0,2,4,6,8,10].map(v=>`<text x="22" y="${235-v*20}">${v}</text><path d="M42 ${230-v*20}H505" stroke="#d8dce5"/>`).join('')}${plot}</svg>
 <p>柱高表示均值，圆点表示原始读数。两批样本的测量条件尚待核实。</p>
 <small>模拟数据来自 00_原始资料/读数/ 下的上次读数.csv 和本次读数.csv。</small>`
 const css='body{font:16px/1.7 system-ui,sans-serif;color:#17233b;max-width:660px;margin:3em auto;padding:0 16px}table,svg{width:100%}th,td{text-align:center;padding:6px;border-bottom:1px solid #ddd}h3{font-size:24px}small{color:#586275}'
 const file='<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>用时对比 · 模拟报告</title><style>'+css+'</style><body>'+html+'</body></html>'
 return `<details class="example-report"><summary>对照参考报告与配图<i></i></summary><div>${html}</div><div class="resources">${downloadLink('用时对比示例.html','text/html',file)}</div></details>`
}
const scripts={
 install:['请助手协助安装','请先检查系统版本和是否已安装 Obsidian。若已安装，打开它即可。若未安装，请列出官网对应版本、安装位置和需要的权限，等确认后再安装。安装完成后打开应用，停在选择仓库的界面。'],
 project:['核对项目位置','请只列出当前项目的主目录名、附加目录名和顶层文件。若能看到知识库纲要.md，请读出里面的目标。先不修改文件。'],
 build:['建立知识库','请在当前“AI 演示库”中建立一个适用于研究生科研工作的 Obsidian 知识库，主题是对比两批模拟用时。创建 00_原始资料/读数、00_原始资料/文献、01_知识提炼、02_方法论库、03_研究输出、04_复盘日记 和 99_工作区。\n在根目录新建知识库纲要.md，写明目标、当前进度和下一步。创建知识索引.md，按文件路径、用途、状态列出已有笔记，再创建 INBOX.md 暂存想法。保留已有文件，遇到同名文件先列出建议。完成后展示目录树，检查链接能否打开。'],
 rules:['请 Codex 建立规则文件','请在“AI 演示库”根目录新建 AGENTS.md。如果已有规则，先展示差异，等确认后再合并。写明以下做法。\n先读知识库纲要.md 和知识索引.md。保留 00_原始资料 中的原件，遇到缺失、重名或单位不明先报出文件、行和列，确认后再计算。笔记放在 01_知识提炼，可复用步骤放在 02_方法论库。报告按日期和版本另存到 03_研究输出，写明来源、有效读数个数、样本标准差和排除原因。更新索引和 04_复盘日记，修改纲要前先请使用者确认。最后读回文件，列出规则。'],
 inputs:['核对两张表','请读取 00_原始资料/读数/ 里的上次读数.csv 和本次读数.csv，分别列出文件名、表头、单位、每组的行数和空白位置。先不计算，不改动文件。'],
 analyze:['分析、绘图并写成报告','请读取 00_原始资料/读数/ 下的上次读数.csv 和本次读数.csv，先核对组名和单位，有缺失或歧义就暂停并列出位置。按组名匹配，计算每组每次的有效读数个数、均值、样本标准差（分母 n−1），用本次均值减上次均值。\n在 03_研究输出/ 里保存 20261225-用时对比-v1.md 和同名 PNG。图中横轴区分组别和批次，纵轴为用时（秒），在均值柱上叠加原始点。报告用相对路径嵌入图片，注明数据来源和排除项，只描述这两批数据。保留原件，已有同名成果时另存新版。\n重新打开报告和图片，对照原表复算甲组，检查图中点数、单位和链接。列出实际检查结果和未完成项，更新知识索引.md，给出纲要修改建议。'],
 resume:['在新对话里接手','请先读根目录的 AGENTS.md、知识库纲要.md 和知识索引.md，找到最新有效的用时报告。列出两张原表和配图的相对路径，独立复算每组差值，并指出下次测量还要核对什么。只读检查，找不到依据的项目请标明。'],
 handoff:['从 Codex 交接给 Antigravity','请在 04_复盘日记/ 下新建一份带日期的交接记录，写明目标、采用的版本、输入和输出的相对路径、已核实的数字、尚未核实的条件，以及下一步。打开每个链接验证，保留原件。完成后给出交接文件路径。'],
 return:['切回 Codex 复查','请读最新的交接记录，列出接手后变更的文件。用原始 CSV 独立复算差值，核对报告和图表，按文件路径列出差异和待确认项。先不修改。'],
 circle:['附上圈注截图后发送','请只修改截图圈出的目录区域。把左侧目录收窄并向左移，正文宽度保持不变。修改后分别用桌面和手机宽度打开页面，检查长标题有无截断、正文有无遮挡，并给出两张预览图。'],
 check:['让助手打开成品自查','请用可用的预览工具打开刚生成的文件，逐页查看实际排版。核对数字、单位和原表，检查分页、字体、图例遮挡及图片缺失。按页码列出问题，另存修订版，再打开验证。无法预览的页请标出来。'],
 makeSkill:['保存表格检查步骤','请用 $skill-creator 在当前项目中创建 check-readings 技能，保存在 .agents/skills/check-readings/。它用于核查 CSV 的组别、用时单位、空值和行数。只读原表，发现问题列出文件名、行列和待确认项。请用两张临时模拟表测试，分别提供有单位和无单位的表头，报告检查结果。'],
 tool:['用两份表创建本地工具','请先读当前文件夹里的需求说明、两张模拟表和手算结果。制作一个可离线打开的网页，支持选择上次和本次 CSV，核对表头和单位，按组名比较均值，显示原始点并导出结果。遇到空白或非数字先标明行列。完成后实际打开网页，分别验证正常表、组别换序和缺单位的表，列出测试结果。'],
 skill:['查找现成技能','$skill-installer 请列出可安装的表格或 CSV 处理技能，说明来源和用途。先展示候选项，等待选择。'],
 mcp:['在终端逐行运行','codex mcp add openaiDeveloperDocs --url https://developers.openai.com/mcp\ncodex mcp list'],
 query:['验证文档检索','请使用 openaiDeveloperDocs 查询 Codex 如何读取 AGENTS.md，返回文档标题、对应小节和原文链接。如果无法调用该服务，请说明失败在哪一步。'],
 timer:['在项目中创建定时任务','请创建一项本地定时任务，每周五北京时间 17:00 在“AI 演示库”运行。列出本周一以来修改过、尚未登记到知识索引.md 的 00_原始资料/ 文件，按相对路径去重。只写入 04_复盘日记/ 下以本周周一日期命名的“待整理草稿.md”，同一周重跑时更新同一份清单。没有新增时只返回检查结果，不移动原件，不对外发送。请显示计划和下次运行时间供确认。']
}
function instruction(key){
 const [label,text]=scripts[key]
 return `<section class="instruction"><div><strong>${label}</strong><button type="button" data-copy="${key}">复制${key==='mcp'?'命令':'指令'}</button></div><p>${escapeHtml(text)}</p><span role="status"></span></section>`
}
document.addEventListener('click',async e=>{
 const button=e.target.closest('[data-copy]')
 if(!button)return
 const box=button.closest('.instruction'), msg=box.querySelector('[role=status]')
 try{
  await navigator.clipboard.writeText(scripts[button.dataset.copy][1])
  msg.textContent='已复制'
 }catch{
  const range=document.createRange()
  range.selectNodeContents(box.querySelector('p'))
  const selection=window.getSelection()
  selection.removeAllRanges()
  selection.addRange(range)
  msg.textContent='已选中文字，请用系统复制快捷键或长按复制'
 }
})
function guideShot(permissions=false){
 const images=permissions?[['permissions','输入框下方的权限菜单，包含手动审批、自动审阅和完全访问']]:[['projects','左侧栏的 Projects 项目入口'],['codex-entry','展开左上角产品菜单，选择 Codex']]
 return `<figure class="guide-shot"><div>${images.map(([file,alt])=>`<a href="media/${file}.png" target="_blank" rel="noopener"><img src="media/${file}.png" alt="${alt}"></a>`).join('')}</div><figcaption>${permissions?'输入框下方的权限菜单':'左图为项目入口，右图为工具切换菜单'} · <a href="https://developers.openai.com/codex/${permissions?'permission-modes':'quickstart'}/" target="_blank" rel="noopener">OpenAI 官方示例截图</a>，点击图片放大</figcaption></figure>`
}
const lessons=[
 ['安装工具','安装 ChatGPT 桌面端并登录，打开左上角菜单选择 Codex。再安装 Obsidian，稍后用它查看笔记。已装好两款工具的读者可直接进入下一步。','能打开 Codex 对话和 Obsidian 仓库选择界面。','2.2',()=>'<div class="resources">'+references([['下载 ChatGPT','https://chatgpt.com/download/'],['下载 Obsidian','https://obsidian.md/download']])+'</div>'+instruction('install')],
 ['创建本地项目','在 Obsidian 创建名为“AI 演示库”的仓库。已有文件夹时直接打开。进入桌面端的 Projects，添加本地项目，选中同一文件夹，在项目下新建 Codex 对话。','主目录显示为“AI 演示库”。刚建好的仓库没有笔记也正常。','2.2',()=>guideShot()+instruction('project')],
 ['搭建知识库','在项目对话里依次发送两条指令。第一条建目录和笔记，第二条写下以后处理数据时要遵守的规则。','在 Obsidian 中能打开纲要、索引和 AGENTS.md。新开项目对话，请助手复述原件保护和缺失值规则。','3.5',()=>instruction('build')+instruction('rules')],
 ['核对模拟数据','下载两份 CSV，保持文件名不变。用系统文件管理器将它们放进 AI 演示库/00_原始资料/读数/，然后让助手检查。','两张表的列名都是“组别”和“用时（秒）”，各有 6 行数据，每组 3 行，无空白。','4.4',()=>readings()+instruction('inputs')],
 ['生成图表与报告','继续在同一个项目对话里发送指令。在 Obsidian 打开生成的笔记，检查配图和计算结果，再确认纲要更新。','甲组均值从 3 秒变为 4 秒，乙组保持 6 秒。图中有 12 个原始点。','4.4',()=>instruction('analyze')+reportExample()],
 ['新开对话接着做','在同一个本地项目下新建对话，不粘贴上一轮聊天。让助手根据保存的文件找回进度。','能找到两份原表、报告和配图，复算结果分别为 +1 秒和 0 秒。找错版本时先修正索引，再试一次。','4.7',()=>instruction('resume')]
]
function renderPractice(step){
 const [label,body,check,id,content]=lessons[step]
 document.title=label+' · 动手实践 · AI 使用指南'
 const url=i=>i?'#practice/'+(i+1):'#practice'
 main.innerHTML=`<div class="practice"><a href="#toc">← 全书目录</a><h1>动手实践</h1><p>用两张模拟表，在自己的电脑上完成一份带图的用时报告。</p>
 <div class="step-list" role="navigation" aria-label="练习步骤">${lessons.map(([name],i)=>`<a href="${url(i)}" ${i===step?'aria-current="step"':''}><small>0${i+1}</small>${name}</a>`).join('')}</div>
 <section class="task"><small>第 ${step+1} 步 / 共 6 步</small><h2>${label}</h2><p>${body}</p>${content()}<p class="verify"><strong>完成后核对</strong>${check}</p><a href="#${id}">参阅第 ${id} 节　${pageMap.get(id).title} ↗</a></section>
 <footer><a href="${step?url(step-1):'#'}">← ${step?'上一步':'首页'}</a><a class="start" href="${step===5?'#5.3':url(step+1)}">${step===5?'继续练习子 Agent 复算':'下一步'} →</a></footer></div>`
 scrollTo(0,0)
}
