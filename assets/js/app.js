/* 手机端：窗口是卡片流，开窗后滚动到该卡片，避免用户找不到
   （桌面端窗口是浮层，不需要滚动） */
var __mScroll = function (id) {
  try {
    if (!window.matchMedia('(max-width:680px)').matches) return;
    var el = document.getElementById('win-' + id);
    if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
  } catch (_) {}
};

/* ============ 开机启动动画 ============ */
const biosLines=[
  'CTBU-OS v2.0.0 (c) 2026 Y2K Systems',
  'Checking memory... 640K OK',
  'Loading pink.sys... OK',
  'Loading silver.drv... OK',
  'Mounting /dev/butterfly... OK',
  'Starting window-manager.exe...',
  'Welcome back,friend♥'];
const biosEl=document.getElementById('biosText');
let bi=0;
function typeBios(){
  if(bi<biosLines.length){
    const line=document.createElement('div');
    line.className='bios-line';
    line.style.animationDelay=(bi*0.05)+'s';
    line.textContent=biosLines[bi];
    biosEl.appendChild(line);
    bi++;
    setTimeout(typeBios,220);
  }
}
typeBios();

/* BIOS结束 → 显示进入世界界面（CRT显示器） */
const bootEl=document.getElementById('bootScreen');
const gateEl=document.getElementById('worldGate');
let __booted=false;
try{__booted=sessionStorage.getItem('ctbu-booted')==='1';}catch(_){}
function showGate(){
  bootEl.classList.add('fadeout');
  setTimeout(()=>{bootEl.style.display='none';gateEl.classList.add('show');},700);
}
if(__booted){
  /* 同一会话已开过机：刷新/返回不再重复罚站 4 秒 */
  bootEl.style.display='none';
  gateEl.classList.add('show');
}else{
  typeBios();
  var __bootTimer=setTimeout(showGate,4200);
  /* 可点击的跳过按钮 */
  var skipBtn=document.createElement('button');
  skipBtn.type='button';
  skipBtn.textContent='跳过动画 Skip →';
  skipBtn.setAttribute('style','position:absolute;right:18px;bottom:16px;z-index:50;background:rgba(255,255,255,.08);color:#cfc8ff;border:1px solid rgba(207,200,255,.4);border-radius:16px;padding:6px 14px;font-size:12px;cursor:pointer;font-family:inherit;');
  skipBtn.addEventListener('click',function(){clearTimeout(__bootTimer);showGate();});
  bootEl.appendChild(skipBtn);
}

/* 点击"进入" → 显示器放大过渡 → CRT扫描线 → 大显示器桌面 */
function enterWorld(afterReady){
  gateEl.classList.add('entering');
  try{sessionStorage.setItem('ctbu-booted','1');}catch(_){}
  setTimeout(()=>{
    gateEl.classList.add('hide');
    document.getElementById('monitorFrame').classList.add('show');
    const po=document.getElementById('crtPoweron');
    po.style.display='flex';
    setTimeout(()=>{
      document.getElementById('desktop').classList.add('ready');
      po.classList.add('fadeout');
      setTimeout(()=>{po.style.display='none';},600);
      if(afterReady)afterReady();
    },1000);
  },1000);
}
/* 进入桌面后保持安静：停在壁纸与图标上，不自动弹出任何窗口，谁有兴趣谁自己推门进去看 */
document.getElementById('gateEnter').addEventListener('click',()=>enterWorld());

/* 点击"再想想" → 显示器抖动 + 终端轻柔地回一句俏皮话 */
const leaveTexts=[
  '里面其实只有一只慢吞吞的猫和她的桌面',
  '猫说她不着急，可以再陪你等一会儿 ♡',
  '好吧，桌面会一直亮着，你随时回来 (｡•́︿•̀｡)'
];
let leaveIdx=0;
document.getElementById('gateLeave').addEventListener('click',()=>{
  const monitor=document.getElementById('crtMonitor');
  monitor.classList.remove('shake');
  void monitor.offsetWidth;
  monitor.classList.add('shake');
  const q=document.getElementById('gateQuestion');
  if(leaveIdx<leaveTexts.length){
    q.innerHTML='&gt; '+leaveTexts[leaveIdx]+'<span class="gate-cursor"></span>';
    leaveIdx++;
  }
});

/* ============ 闪粉星光效果 ============ */
(function(){
  const count=28;
  for(let i=0;i<count;i++){
    const s=document.createElement('div');
    s.className='sparkle'+(Math.random()>0.6?' star':'');
    s.style.left=Math.random()*100+'vw';
    s.style.top=Math.random()*100+'vh';
    s.style.setProperty('--dur',(1.5+Math.random()*2.5)+'s');
    s.style.setProperty('--delay',(Math.random()*3)+'s');
    const size=2+Math.random()*4;
    s.style.width=size+'px';s.style.height=size+'px';
    document.body.appendChild(s);
  }
})();

/* ============ 自定义光标 ============ */
const cursor=document.getElementById('cursorStar');
let trailTimer=0;
document.addEventListener('mousemove',e=>{
  cursor.style.left=e.clientX+'px';
  cursor.style.top=e.clientY+'px';
  trailTimer++;
  if(trailTimer%3===0){
    const t=document.createElement('div');
    t.className='cursor-trail';
    t.style.left=e.clientX+'px';
    t.style.top=e.clientY+'px';
    t.style.opacity='.6';
    document.body.appendChild(t);
    setTimeout(()=>{t.style.transition='opacity .5s';t.style.opacity='0';},50);
    setTimeout(()=>t.remove(),600);
  }
});
document.addEventListener('mousedown',()=>cursor.classList.add('clicking'));
document.addEventListener('mouseup',()=>cursor.classList.remove('clicking'));

/* ============ 点击闪粉粒子 ============ */
const particleColors=['#f5c8d6','#e8c5cf','#9be8ff','#ffc6e6','#e8e6e2','#d99fb0','#f0dde4'];
document.addEventListener('click',e=>{
  if(e.target.closest('.theme-toggle'))return;
  for(let i=0;i<12;i++){
    const p=document.createElement('div');
    p.className='particle';
    const size=3+Math.random()*6;
    p.style.width=size+'px';p.style.height=size+'px';
    p.style.left=e.clientX+'px';p.style.top=e.clientY+'px';
    p.style.background=particleColors[Math.floor(Math.random()*particleColors.length)];
    p.style.setProperty('--dx',(Math.random()-0.5)*140+'px');
    p.style.setProperty('--dy',(Math.random()-0.5)*140+'px');
    p.style.animationDelay=(Math.random()*0.1)+'s';
    document.body.appendChild(p);
    setTimeout(()=>p.remove(),900);
  }
});

/* ============ 双击桌面便签彩蛋 ============ */
const stickyQuotes=[
  '今天也要温柔地对待自己呀 ♡',
  '慢一点没关系，你已经很棒了',
  '窗台的光，是免费的浪漫',
  '记录，就是反抗遗忘',
  '同路人，不独行',
  '把复杂讲清楚，是种温柔',
  '你值得被好好对待 ✦',
  '今天的你，也在发光呀',
  '深呼吸，一切都来得及',
  '你比想象中更勇敢'
];
document.getElementById('desktop').addEventListener('dblclick',e=>{
  if(e.target.closest('.desk-icon')||e.target.closest('.win')||e.target.closest('.taskbar')||e.target.closest('.start-menu'))return;
  const sr=screenEl.getBoundingClientRect();
  const note=document.createElement('div');
  note.className='sticky-note';
  note.style.left=Math.max(10,Math.min(e.clientX-sr.left-95,sr.width-210))+'px';
  note.style.top=Math.max(10,Math.min(e.clientY-sr.top-70,sr.height-220))+'px';
  note.style.setProperty('--sr',(Math.random()*10-5)+'deg');
  note.textContent=stickyQuotes[Math.floor(Math.random()*stickyQuotes.length)];
  screenEl.appendChild(note);
  setTimeout(()=>{note.classList.add('fadeout');setTimeout(()=>note.remove(),600);},4500);
});

/* ============ 窗口数据 ============ */
const WINDOWS=[
  {id:'exp',title:'projects.folder',cn:'项目作品',icon:'projects',x:200,y:100},
  {id:'about',title:'resume.txt',cn:'经历简历',icon:'work',x:140,y:140},
  {id:'today',title:'about.me',cn:'关于我',icon:'about',x:70,y:80},
  {id:'contact',title:'contact_msg.exe',cn:'找到我',icon:'contact',x:260,y:180},
  {id:'note',title:'writings.txt',cn:'文字作品',icon:'study',x:100,y:220},
];

/* ============ 项目详情数据（图片/视频后续自己填） ============ */
const PROJECTS={
  hangyan:{tag:'竞赛',title:'潮流盲盒玩具行研报告',meta:'角色：团队队长｜时间：大一下｜赛事：2026第四届全国大学生预见未来行研大赛（复赛）',
    desc:'大一那年和另外三位同学组成四人小队，第一次从零开始看一个真实的消费行业。没有经验，就干脆一边跑去线下门店蹲点看陈列、看买单的人，一边通宵研究数据处理，用AI辅助Python把问卷和交叉表理顺。过程中确立了一条原则：AI做执行，人做判断——所有分析结论必须回到原始数据校验。',
    images:[],video:'',
    result:'最后从产品体验与情绪价值切入写完报告，晋级了全国大学生预见未来行研大赛复赛；零基础掌握AI智能体搭建与Python数据清洗。'},
  skill:{tag:'工作流',title:'求职面试工作流设计',meta:'起点：校园账号经营中的真实痛点｜方法：一岗一策五步工作流｜边界：AI做分析，人拍板',
    desc:'在校园账号经营中，发现通用模板难贴合岗位真实要求，缺一套可跨场景复用的方法。所以针对一岗一策搭建五步工作流：岗位拆解、经历匹配矩阵、简历定制、面试准备、面试官视角复盘。AI负责拆岗位、对关键词、列清单，留哪段经历、怎么坦诚面对缺口，全由人来拍板，中间加上防注水校验。',
    images:[],video:'',
    result:'方案在真实的互联网产品岗位上跑通后，入围了校简历设计大赛决赛；后来还顺手把这套思路搬进了基于Dify的文献整理工作流，承担文献梳理、写作校对与格式统一。',
    links:[{href:'resume-defense.html',label:'🏆 简历大赛决赛答辩'}],qr:1},
  wujie:{tag:'教育',title:'无界云枢与小学科学虚拟实验',meta:'起点：六年级科学课备课卡住的那支笔｜形态：5MB以内单文件离线课件｜伙伴：快二十个不同专业的同学',
    desc:'起初只是给六年级科学课备课，写着写着就停了笔：科学课光靠嘴讲很难听明白，可屏幕那头既没有实验器材，网也常掉线。所以我用网页画了一盏小灯泡电路，画完又想，六年级的孩子其实已经可以看清灯泡里面究竟是怎么亮的，于是又把偏卡通的第一版推翻，重画了内部构造。',
    images:[],video:'',
    result:'这是一件很小的事情，也许可以做得更好一些，就索性拉了快二十个不同专业的同学一起往下做。我们特意把东西做得很轻，不搭庞大复杂的平台，每份资源都压在5MB以内，不用登录也不用联网，老师下载好就能直接放进自己的课堂。教研和研发也常为了细节吵成一团，一起磨出了近三十项经过测试的资源，也和公益机构达成了合作共识，大家一起商量着把这些代码送进更多乡村教室。',
    links:[{href:'circuit-lab.html',label:'💡 点亮小灯泡的实验'},{href:'kepu-lesson06.html',label:'🌱 在线体验《生物的启示》'}]},
  navsite:{tag:'网站',title:'CTBU 校园一站式导航站',meta:'角色：独立开发者｜状态：已上线｜对象：CTBU新生和家长',
    desc:'自己做校园账号、带新生群的时候才发现，刚进大学的同学和家长最耗神的事，是在真假难辨的消息里找官方入口。对比过几个同类网站后，我用AI帮着搭了一个一站式导航页，把八大类二十三个常用入口和三维云校园收在一处，右下角放了个悬浮答疑小助手，希望新来的同学打开这一个页面，就能自己把大多事情办顺。',
    images:[],video:'',
    result:'网站已上线，覆盖八大类二十三个常用官方入口，悬浮答疑小助手随问随答。',website:'https://belyn13301-ops.github.io/ctbu-guide/'},
  teachsite:{tag:'网站',title:'小余老师的花园手札',meta:'角色：独立开发者｜状态：已上线｜对象：小学数学老师小余',
    desc:'小余老师是教小学数学的，每天上课很费嗓子，平时又爱在阳台上侍弄花草。我便给她搭了一座不对外打扰的小花园：旧纸卷和水彩的底色，润嗓茶方和护嗓法子收进锦囊，能直接存照片的花田手记，十二个月的花事月历，页尾还藏了几朵点一下会发出音阶的小花，和随手算两道的算术小游戏。',
    images:[],video:'',
    result:'跟着小余老师的真实使用习惯改了好几轮，细节都很合手。网站不对外打扰，只希望她忙完一天点进来时，能刚好歇一口气。',website:'xiaoyulaoshi.html'}
};

/* 打开项目详情 */
function openProjectDetail(pid){
  const p=PROJECTS[pid];if(!p)return;
  const isHangyan=(pid==='hangyan');
  const isInsight=(pid==='insight');
  document.getElementById('pd-pdf-preview').style.display=isHangyan?'block':'none';
  document.getElementById('pd-pdf-preview-insight').style.display=isInsight?'block':'none';
  if(isHangyan||isInsight){
    // hangyan项目只显示PDF预览，隐藏其他内容
    document.getElementById('pd-tag').style.display='none';
    document.getElementById('pd-title').style.display='none';
    document.getElementById('pd-meta').style.display='none';
    document.getElementById('pd-desc').style.display='none';
    document.getElementById('pd-gallery').style.display='none';
    document.getElementById('pd-video').style.display='none';
    document.getElementById('pd-result').style.display='none';
  }else{
    // 其他项目正常显示
    document.getElementById('pd-tag').style.display='inline-block';
    document.getElementById('pd-title').style.display='block';
    document.getElementById('pd-meta').style.display='block';
    document.getElementById('pd-desc').style.display='block';
    document.getElementById('pd-gallery').style.display='grid';
    document.getElementById('pd-video').style.display='block';
    document.getElementById('pd-result').style.display='block';
    document.getElementById('pd-tag').textContent=p.tag;
    document.getElementById('pd-title').textContent=p.title;
    document.getElementById('pd-meta').innerHTML=p.meta;
    document.getElementById('pd-desc').innerHTML=p.desc;
    const gallery=document.getElementById('pd-gallery');gallery.innerHTML='';
    if(p.images&&p.images.length){
      p.images.forEach(src=>{
        const div=document.createElement('div');
        div.style.cssText='aspect-ratio:4/3;background:#ddd;border-radius:8px;overflow:hidden;';
        div.innerHTML=`<img src="${src}" style="width:100%;height:100%;object-fit:cover;">`;
        gallery.appendChild(div);
      });
    }
    if(p.shots&&p.shots.length){
      p.shots.forEach(s=>{
        const fig=document.createElement('figure');
        fig.style.cssText='grid-column:1/-1;margin:0 0 16px;';
        fig.innerHTML='<img src="'+s.src+'" alt="'+((s.cap||'').replace(/"/g,''))+'" style="width:100%;height:auto;display:block;border-radius:10px;border:1px solid rgba(0,0,0,.07);box-shadow:0 6px 20px rgba(0,0,0,.08);">'+
          (s.cap?'<figcaption style="font-size:12px;line-height:1.7;color:#8a8a8a;margin-top:7px;">'+s.cap+'</figcaption>':'');
        gallery.appendChild(fig);
      });
    }
    const videoDiv=document.getElementById('pd-video');
    if(p.video){
      videoDiv.innerHTML=`<a href="${p.video}" target="_blank" style="display:inline-flex;align-items:center;gap:8px;padding:10px 18px;background:var(--pink-soft);border-radius:24px;text-decoration:none;color:var(--accent-deep);font-size:14px;font-weight:bold;">▶ 观看相关视频</a>`;
    }else{videoDiv.innerHTML='';}
    document.getElementById('pd-result').innerHTML=p.result?`<strong>成果与收获：</strong>${p.result}`:'';
    if(p.doc){
      var docLabel = p.docLabel || '📖 查看完整文档';
      var docBtn = '<br><br><a href="' + p.doc + '" target="_blank" style="display:inline-block;padding:12px 28px;background:var(--accent);color:#fff;border-radius:24px;text-decoration:none;font-size:14px;font-weight:bold;box-shadow:0 4px 12px rgba(212,138,160,.3);">' + docLabel + '</a>';
      document.getElementById('pd-result').innerHTML += docBtn;
    }
    if(p.links&&p.links.length){
      p.links.forEach(function(l){
        var lb = '<a href="' + l.href + '" target="_blank" style="display:inline-block;padding:12px 28px;background:var(--accent);color:#fff;border-radius:24px;text-decoration:none;font-size:14px;font-weight:bold;box-shadow:0 4px 12px rgba(212,138,160,.3);margin-left:10px;">' + l.label + '</a>';
        document.getElementById('pd-result').innerHTML += lb;
      });
    }
    if(p.website){
      var btn = '<br><br><a href="' + p.website + '" target="_blank" style="display:inline-block;padding:12px 28px;background:var(--accent);color:#fff;border-radius:24px;text-decoration:none;font-size:14px;font-weight:bold;box-shadow:0 4px 12px rgba(212,138,160,.3);">🌐 访问这个网站</a>';
      document.getElementById('pd-result').innerHTML += btn;
    }
    if(p.qr){
      var qrTpl=document.getElementById('tpl-skill-qr');
      if(qrTpl)document.getElementById('pd-result').innerHTML += qrTpl.innerHTML;
    }
  }
  const win=document.getElementById('win-project-detail');
  win.classList.remove('closed','min');win.classList.add('show');
  focusWin(win.dataset.win);
  placeWin(win);                       /* 项目详情是最常点的窗口，也要居中弹出 */
  const titleEl=win.querySelector('.win-title');titleEl.textContent='';
  const full=isHangyan?'潮流盲盒玩具行研报告.pdf':(isInsight?'校园招募洞察报告.pdf':p.title);let i=0;
  const iv=setInterval(()=>{titleEl.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(iv);},55);
}function closeProjectDetail(){
  const win=document.getElementById('win-project-detail');
  win.classList.add('closed');win.classList.remove('show','active','max');
}
/* 项目卡片点击事件 */
document.querySelectorAll('.project-card').forEach(card=>{
  card.addEventListener('click',()=>openProjectDetail(card.dataset.pid));
});
const isMobile=()=>window.matchMedia('(max-width:680px)').matches;

const deskSvg={
  projects:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="2" y="4" width="5" height="2" fill="#9b8f82"/><rect x="2" y="5" width="12" height="9" fill="#d3a9b6"/><rect x="2" y="5" width="12" height="1" fill="#f3e7da"/><rect x="3" y="8" width="10" height="1" fill="#fbf6ee"/><rect x="3" y="10" width="7" height="1" fill="#fbf6ee"/><rect x="3" y="12" width="9" height="1" fill="#fbf6ee"/></svg>`,
  study:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="4" y="3" width="8" height="10" fill="#fbf6ee"/><rect x="7" y="3" width="2" height="10" fill="#d3a9b6"/><rect x="5" y="5" width="1" height="6" fill="#c98aa0"/><rect x="9" y="5" width="2" height="1" fill="#9be8ff"/><rect x="9" y="8" width="2" height="1" fill="#9be8ff"/><rect x="9" y="11" width="1" height="1" fill="#f0c2cf"/></svg>`,
  about:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="6" y="3" width="4" height="4" fill="#f0dbe0"/><rect x="4" y="8" width="8" height="5" fill="#f0dbe0"/><rect x="5" y="9" width="6" height="3" fill="#e7a9b8"/><rect x="7" y="4" width="2" height="1" fill="#c98aa0"/></svg>`,
  work:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="7" y="2" width="2" height="12" fill="#e7a9b8"/><rect x="2" y="7" width="12" height="2" fill="#e7a9b8"/><rect x="5" y="5" width="6" height="6" fill="#f3e7da"/><rect x="6" y="6" width="4" height="4" fill="#e7a9b8"/></svg>`,
  contact:`<svg viewBox="0 0 16 16" shape-rendering="crispEdges"><rect x="3" y="4" width="10" height="8" fill="#fbf6ee"/><rect x="3" y="4" width="10" height="1" fill="#d3a9b6"/><rect x="3" y="5" width="5" height="3" fill="#e7a9b8"/><rect x="8" y="5" width="5" height="3" fill="#e7a9b8"/><rect x="3" y="11" width="10" height="1" fill="#d3a9b6"/></svg>`,
};

let zTop=9600;
const taskBtns=document.getElementById('taskBtns');
const screenEl=document.querySelector('.monitor-screen');
/* 坐标系说明：.monitor-screen 有 transform:translateZ(0)，创建了包含块，
   所以窗口的 left/top 是相对「屏幕」的，不能用 window.innerWidth/innerHeight 算居中。
   之前就是这里算错，导致窗口被推到屏幕下方看不见。 */
function screenW(){return screenEl?screenEl.offsetWidth:window.innerWidth;}
function screenH(){return screenEl?screenEl.offsetHeight:window.innerHeight;}
/* 窗口居中弹出 + 轻微级联：后开的错开 24px，既显眼又不完全盖住 */
var openCount=0;
function placeWin(win){
  if(!win||isMobile())return;                 // 手机端是卡片流，不做定位
  var w=win.offsetWidth||520, h=win.offsetHeight||420;
  var step=(openCount++%6)*24;
  var x=(screenW()-w)/2+step, y=(screenH()-h)/2-18+step;
  win.style.left=Math.max(8,Math.min(x,Math.max(8,screenW()-w-8)))+'px';
  win.style.top =Math.max(8,Math.min(y,Math.max(8,screenH()-90)))+'px';
}
function clampX(x){return Math.max(8,Math.min(x,screenW()-348));}
function clampY(y){return Math.max(8,Math.min(y,screenH()-134));}
function openWin(id){__mScroll(id);
  const win=document.getElementById('win-'+id);if(!win)return;
  win.classList.remove('closed','min');win.classList.add('show');
  if(isMobile())win.classList.add('max');          /* 手机端：窗口直接最大化铺满屏幕 */
  if(!win.dataset.placed){placeWin(win);win.dataset.placed='1';typeTitle(win);}
  focusWin(id);addTaskBtn(id);
}
function focusWin(id){
  const win=document.getElementById('win-'+id);if(!win)return;
  /* 层级用尽时按当前顺序压缩重排（不能直接回绕到 9600，
     否则新聚焦的窗口会掉到最底层，反而被别的窗口盖住） */
  if(zTop>=9890){
    const all=[...document.querySelectorAll('.win')]
      .map(function(w){return {w:w,z:parseInt(w.style.zIndex)||9600};})
      .sort(function(a,b){return a.z-b.z;});
    all.forEach(function(o,i){o.w.style.zIndex=String(9600+i);});
    zTop=9600+all.length;
  }
  win.style.zIndex=String(++zTop);
  document.querySelectorAll('.win').forEach(w=>w.classList.toggle('active',w.dataset.win===id));
  document.querySelectorAll('.task-btn').forEach(b=>b.classList.toggle('active',b.dataset.win===id));
  closeStart();
}
function minimizeWin(id){document.getElementById('win-'+id).classList.add('min');}
function toggleMax(id){const win=document.getElementById('win-'+id);if(win&&!isMobile())win.classList.toggle('max');}
function closeWin(id){const win=document.getElementById('win-'+id);win.classList.add('closed');win.classList.remove('show','active','max');const b=document.querySelector('.task-btn[data-win="'+id+'"]');if(b)b.remove();}
function typeTitle(win){const t=win.querySelector('.win-title');const full=t.dataset.title;t.textContent='';let i=0;const iv=setInterval(()=>{t.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(iv);},55);}
function addTaskBtn(id){
  if(document.querySelector('.task-btn[data-win="'+id+'"]'))return;
  const meta=WINDOWS.find(w=>w.id===id);
  const b=document.createElement('div');b.className='task-btn';b.dataset.win=id;
  b.innerHTML=deskSvg[meta.icon]+`<span>${meta.title}</span>`;
  b.addEventListener('click',()=>{const win=document.getElementById('win-'+id);if(win.classList.contains('min')){win.classList.remove('min');focusWin(id);}else if(win.classList.contains('active')){minimizeWin(id);}else{focusWin(id);}});
  taskBtns.appendChild(b);
}

const ringNav=document.getElementById('ringNav');
WINDOWS.forEach((w,i)=>{
  const d=document.createElement('div');d.className='ring-item';d.dataset.win=w.id;
  d.innerHTML=`${deskSvg[w.icon]}<span class="ring-label">${w.cn}</span>`;
  d.addEventListener('click',()=>openWin(w.id));
  ringNav.appendChild(d);
});

const startRow=document.getElementById('startRow');
WINDOWS.forEach(w=>{
  const it=document.createElement('div');it.className='start-item';it.dataset.win=w.id;
  it.innerHTML=deskSvg[w.icon]+`<div class="sl">${w.cn}</div>`;
  it.addEventListener('click',()=>{openWin(w.id);closeStart();});
  startRow.appendChild(it);
});
function toggleStart(){document.getElementById('startMenu').classList.toggle('hidden');}
function closeStart(){document.getElementById('startMenu').classList.add('hidden');}
document.getElementById('startBtn').addEventListener('click',e=>{e.stopPropagation();toggleStart();});
document.addEventListener('click',e=>{if(!e.target.closest('.start-menu')&&!e.target.closest('#startBtn'))closeStart();});

let dragWin=null,offX=0,offY=0,rafP=false,lx=0,ly=0;
function onBarDown(e){
  if(e.button!==0)return;if(isMobile())return;if(e.target.closest('.win-btns'))return;
  const bar=e.currentTarget,win=bar.closest('.win');focusWin(win.dataset.win);
  if(win.classList.contains('max'))return;
  const r=win.getBoundingClientRect();offX=e.clientX-r.left;offY=e.clientY-r.top;
  dragWin=win;win.classList.add('dragging');
  try{bar.setPointerCapture(e.pointerId);}catch(_){}
}
function onMove(e){
  if(!dragWin)return;
  const sr=screenEl.getBoundingClientRect();
  lx=Math.max(0,Math.min(e.clientX-offX-sr.left,sr.width-60));
  ly=Math.max(0,Math.min(e.clientY-offY-sr.top,sr.height-54));
  if(!rafP){rafP=true;requestAnimationFrame(()=>{dragWin.style.left=lx+'px';dragWin.style.top=ly+'px';rafP=false;});}
}
function onUp(){if(dragWin){dragWin.classList.remove('dragging');dragWin=null;}}
document.querySelectorAll('.win-bar').forEach(bar=>bar.addEventListener('pointerdown',onBarDown));
document.addEventListener('pointermove',onMove);
document.addEventListener('pointerup',onUp);
document.querySelectorAll('.win').forEach(w=>w.addEventListener('pointerdown',()=>focusWin(w.dataset.win)));

const windowsEl=document.getElementById('windows');
/* 窗口控制按钮：直接绑到每个按钮上，不用事件委托。
   原因：委托绑在 #windows 上，靠冒泡传递。深层详情窗口（实习 / 北辰 / 支教 / 行研）
   的点击到不了 #windows，导致缩小 / 放大 / 关闭三个按钮全部失灵。
   直接绑定不依赖冒泡，任何一个窗口都保证可用。 */
function bindWinButtons(){
  document.querySelectorAll('.win-btns button').forEach(function(b){
    if(b.dataset.wbBound)return;            // 防止重复绑定
    b.dataset.wbBound='1';
    b.setAttribute('type','button');        // 避免被当作提交按钮
    b.addEventListener('click',function(e){
      e.preventDefault(); e.stopPropagation();
      const win=b.closest('.win'); if(!win)return;
      const id=win.dataset.win;
      if(b.classList.contains('wb-close'))closeWin(id);
      else if(b.classList.contains('wb-min'))minimizeWin(id);
      else if(b.classList.contains('wb-max'))toggleMax(id);
    });
  });
}
bindWinButtons();

function tick(){const n=new Date();const hh=String(n.getHours()).padStart(2,'0');const mm=String(n.getMinutes()).padStart(2,'0');const el=document.getElementById('taskClock');if(el)el.textContent=hh+':'+mm;}
tick();setInterval(tick,15000);

const KEY='ctbu-theme';
if(localStorage.getItem(KEY)==='night')document.body.classList.add('night');
document.getElementById('themeToggle').addEventListener('click',e=>{e.stopPropagation();document.body.classList.toggle('night');localStorage.setItem(KEY,document.body.classList.contains('night')?'night':'day');});

let gTimer=null;
document.addEventListener('click',e=>{
  if(e.target.closest('.theme-toggle'))return;if(isMobile())return;
  document.body.classList.add('glitching');clearTimeout(gTimer);
  gTimer=setTimeout(()=>document.body.classList.remove('glitching'),250);
});

const setSVG=(id,html)=>{const el=document.getElementById(id);if(el)el.innerHTML=html;};
setSVG('ph-cobig',`<svg width="180" height="200" viewBox="0 0 180 200" xmlns="http://www.w3.org/2000/svg"><ellipse cx="90" cy="188" rx="72" ry="10" fill="rgba(120,100,85,.16)"/><rect x="14" y="20" width="152" height="158" rx="22" fill="url(#pinkPlastic)" stroke="#d3a9b6" stroke-width="2"/><rect x="22" y="28" width="136" height="104" rx="16" fill="#f6efe6" stroke="#e0d4c2" stroke-width="1.5"/><circle cx="90" cy="80" r="42" fill="#eef3f6" stroke="#cdbfb2" stroke-width="1.5"/><circle cx="90" cy="80" r="42" fill="none" stroke="#9be8ff" stroke-width="1.4" opacity=".55"/><circle cx="90" cy="80" r="30" fill="none" stroke="#d9cfc0" stroke-width="1"/><circle cx="90" cy="80" r="15" fill="#e7c3cb" stroke="#d3a9b6" stroke-width="1.5"/><circle cx="90" cy="80" r="4.5" fill="#fff"/><path d="M132,40 l3,7 l7,0 l-5,5 l2,7 l-7,-4 l-7,4 l2,-7 l-5,-5 l7,0 Z" fill="#e7a9b8" stroke="#d99fb0" stroke-width="1"/><rect x="22" y="140" width="136" height="30" rx="9" fill="#2a2430"/><rect x="22" y="140" width="136" height="30" rx="9" fill="none" stroke="#9be8ff" stroke-width="1" opacity=".55"/><text x="36" y="161" font-family="VT323,'Courier New',monospace" font-size="15" fill="#ffc6e6">♪ 03</text><text x="90" y="160" font-family="Courier New, monospace" font-size="9" fill="#9be8ff">* 2003</text><g fill="#f3ece2" stroke="#d3a9b6" stroke-width="1"><circle cx="120" cy="155" r="5"/><circle cx="138" cy="155" r="5"/></g></svg>`);
setSVG('ph-jaybig',`<svg width="170" height="188" viewBox="0 0 172 190" xmlns="http://www.w3.org/2000/svg"><ellipse cx="86" cy="178" rx="64" ry="9" fill="rgba(120,100,85,.16)"/><rect x="18" y="14" width="136" height="152" rx="14" fill="rgba(246,239,230,.42)" stroke="#d9cfc0" stroke-width="2"/><circle cx="86" cy="80" r="46" fill="#2b2b33"/><circle cx="86" cy="80" r="46" fill="none" stroke="#9be8ff" stroke-width="1.5" opacity=".6"/><circle cx="86" cy="80" r="13" fill="#15151b"/><text x="86" y="85" text-anchor="middle" font-family="Courier New, monospace" font-size="15" fill="#ffc6e6">JAY</text><rect x="96" y="120" width="42" height="22" rx="4" fill="#f0dbe0" stroke="#d3a9b6" stroke-width="1.2"/><text x="117" y="136" text-anchor="middle" font-family="VT323,'Courier New',monospace" font-size="14" fill="#c98aa0">YE</text><path d="M40,128 q-7,-9 -14,0 q-7,9 14,19 q21,-10 14,-19 q-7,-9 -14,0 Z" fill="none" stroke="#e7a9b8" stroke-width="2"/></svg>`);

const floaties=document.getElementById('floaties');
function mk(html,cls){const d=document.createElement('div');d.className='floaty '+cls;d.innerHTML=html;floaties.appendChild(d);}
const cobigSVG=document.getElementById('ph-cobig').innerHTML;
const jaybigSVG=document.getElementById('ph-jaybig').innerHTML;
const radioSVG=`<svg width="92" height="82" viewBox="0 0 96 84" xmlns="http://www.w3.org/2000/svg"><line x1="22" y1="22" x2="8" y2="2" stroke="#b6ada3" stroke-width="2"/><circle cx="8" cy="2" r="2.6" fill="#d99fb0"/><rect x="10" y="20" width="78" height="58" rx="11" fill="url(#pinkPlastic)" stroke="#d3a9b6" stroke-width="1.5"/><rect x="18" y="28" width="42" height="17" rx="3" fill="#2a2430"/><rect x="18" y="28" width="42" height="17" rx="3" fill="none" stroke="#9be8ff" stroke-width="1" opacity=".6"/><text x="39" y="40" text-anchor="middle" font-family="VT323,'Courier New',monospace" font-size="12" fill="#ffc6e6">FM 89</text><g fill="#e7c3cb" opacity=".85"><circle cx="68" cy="40" r="3"/><circle cx="76" cy="40" r="3"/><circle cx="68" cy="48" r="3"/><circle cx="76" cy="48" r="3"/><circle cx="68" cy="56" r="3"/><circle cx="76" cy="56" r="3"/></g><circle cx="30" cy="60" r="6" fill="#f3ece2" stroke="#d3a9b6" stroke-width="1.5"/><circle cx="30" cy="60" r="2" fill="#d99fb0"/></svg>`;
const cdSVG=`<svg width="86" height="86" viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="72" height="68" rx="13" fill="url(#pinkPlastic)" stroke="#d3a9b6" stroke-width="1.5"/><circle cx="44" cy="40" r="20" fill="#f6efe6" stroke="#cdbfb2" stroke-width="1"/><circle cx="44" cy="40" r="6" fill="#e7c3cb" stroke="#d3a9b6"/><circle cx="44" cy="40" r="2" fill="#fff"/><rect x="14" y="16" width="24" height="11" rx="2" fill="#2a2430"/><text x="26" y="24" text-anchor="middle" font-family="VT323,'Courier New',monospace" font-size="10" fill="#9be8ff">&gt;03</text><text x="44" y="76" text-anchor="middle" font-family="Courier New, monospace" font-size="9" fill="#d99fb0">* 2003</text></svg>`;
const jaycdSVG=`<svg width="78" height="82" viewBox="0 0 80 84" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="8" width="60" height="68" rx="6" fill="rgba(246,239,230,.45)" stroke="#d9cfc0" stroke-width="1.5"/><circle cx="40" cy="38" r="19" fill="#2b2b33"/><circle cx="40" cy="38" r="19" fill="none" stroke="#9be8ff" stroke-width="1" style="opacity:.5"/><circle cx="40" cy="38" r="5" fill="#15151b"/><text x="40" y="42" text-anchor="middle" font-family="Courier New, monospace" font-size="9" fill="#ffc6e6">JAY</text><rect x="44" y="60" width="22" height="11" rx="2" fill="#f0dbe0" stroke="#d3a9b6"/><text x="55" y="68" text-anchor="middle" font-family="VT323,'Courier New',monospace" font-size="10" fill="#c98aa0">YE</text></svg>`;
mk(cobigSVG,'f-cd1');mk(jaybigSVG,'f-cd2');mk(radioSVG,'f-radio');mk(cdSVG,'f-cd');mk(jaycdSVG,'f-jaycd');

/* 蝴蝶 + 偶尔停在窗口上 */
const bflyLayer=document.getElementById('butterflies');
let bId=0;
const bflyDefs=[
  {anim:'flyA',dur:30,delay:0,w:64},
  {anim:'flyB',dur:38,delay:-10,w:52},
  {anim:'flyC',dur:34,delay:-18,w:70},
  {anim:'flyA',dur:42,delay:-26,w:46},
];
const bflyEls=[];
bflyDefs.forEach(b=>{
  const id='bf'+(bId++);
  const el=document.createElement('div');
  el.className='bfly';el.style.width=b.w+'px';
  el.style.animationName=b.anim;el.style.animationDuration=b.dur+'s';el.style.animationDelay=b.delay+'s';
  el.innerHTML=`<svg class="bfly-svg" viewBox="0 0 64 56" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0c2cf"/><stop offset=".5" stop-color="#f6e6e0"/><stop offset="1" stop-color="#e7a9b8"/></linearGradient></defs><g class="bfly-wings"><g class="wing wing-l"><path d="M30,28 C18,10 4,12 6,26 C8,34 22,32 30,28 Z" fill="url(#${id})" stroke="#d99fb0" stroke-width="1" opacity=".9"/><path d="M30,30 C20,34 10,46 18,48 C26,49 30,38 30,30 Z" fill="url(#${id})" stroke="#d99fb0" stroke-width="1" opacity=".82"/></g><g class="wing wing-r"><path d="M34,28 C46,10 60,12 58,26 C56,34 42,32 34,28 Z" fill="url(#${id})" stroke="#d99fb0" stroke-width="1" opacity=".9"/><path d="M34,30 C44,34 54,46 46,48 C38,49 34,38 34,30 Z" fill="url(#${id})" stroke="#d99fb0" stroke-width="1" opacity=".82"/></g></g><ellipse cx="32" cy="29" rx="2.1" ry="11" fill="#8a7d72"/><path d="M32,19 C30,12 26,9 22,9 M32,19 C34,12 38,9 42,9" stroke="#d99fb0" stroke-width="1" fill="none"/></svg>`;
  bflyLayer.appendChild(el);
  bflyEls.push(el);
});

function butterflyRest(){
  const openWins=document.querySelectorAll('.win.show:not(.closed):not(.min)');
  if(openWins.length===0||isMobile())return;
  const win=openWins[Math.floor(Math.random()*openWins.length)];
  const bar=win.querySelector('.win-bar');
  if(!bar)return;
  const bfly=bflyEls[Math.floor(Math.random()*bflyEls.length)];
  const r=bar.getBoundingClientRect();
  bfly.classList.add('resting');
  bfly.style.left=(r.left+r.width/2-24)+'px';
  bfly.style.top=(r.top-34)+'px';
  bfly.style.transform='rotate(0)';
  setTimeout(()=>{bfly.classList.remove('resting');bfly.style.left='';bfly.style.top='';},4000);
}
setInterval(butterflyRest,10000);

var resumeBtn=document.getElementById('resumeBtn');
if(resumeBtn){                       /* 按钮可能已被移除，判空避免整块脚本报错 */
resumeBtn.addEventListener('click',()=>{
  const txt='CTBU一只喵 · 个人简历（占位）\n\n—— 本文件为网站自动生成的占位简历，请替换为真实内容后使用。\n\n昵称：秋玲 / CTBU一只喵\n学校：重庆工商大学 · 市场营销\n定位：值得信赖的学姐 · 校园干货 / 成长思考 / AI 工具赋能\n平台：小红书 / 抖音 / 公众号 / 知乎\n';
  const blob=new Blob([txt],{type:'text/plain;charset=utf-8'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='CTBU一只喵_简历.txt';a.click();URL.revokeObjectURL(a.href);
});
}

/* 手机端不再自动展开全部窗口：与电脑端一致，等用户自己点图标开窗口 */

/* ============ 浮动提示系统 ============ */
(function(){
  var _hints=[
    {text:'双击桌面空白处，会有小惊喜出现 ✨',pos:'br'},
    {text:'点击桌面图标，打开我的故事',pos:'br'},
    {text:'试试拖动窗口标题栏，像用真电脑一样',pos:'br'},
    {text:'任务栏最右边✦可以切换日/夜模式 🌙',pos:'tr'}
  ];
  var _hintIdx=0,_hintEl=null,_hintTimer=null;
  function _showHint(){
    if(_hintIdx>=_hints.length){_hideHint();return;}
    var h=_hints[_hintIdx];
    if(_hintEl)_hintEl.remove();
    _hintEl=document.createElement('div');
    _hintEl.className='hint-bubble';
    _hintEl.innerHTML='<button class="hint-close" onclick="this.parentElement.remove()">✕</button>'+
      '<span class="hint-dot"></span>'+h.text+
      '<div class="hint-step">'+(_hintIdx+1)+' / '+_hints.length+' · 点桌面继续</div>';
    if(h.pos==='br'){_hintEl.style.bottom='82px';_hintEl.style.right='28px';}
    else{_hintEl.style.top='28px';_hintEl.style.right='28px';}
    document.body.appendChild(_hintEl);
    _hintIdx++;
    clearTimeout(_hintTimer);
    _hintTimer=setTimeout(_showHint,6500);
  }
  function _hideHint(){
    if(_hintEl){_hintEl.classList.add('out');var el=_hintEl;setTimeout(function(){el.remove();},400);_hintEl=null;}
    clearTimeout(_hintTimer);
  }
  var _enterBtn=document.getElementById('gateEnter');
  if(_enterBtn){_enterBtn.addEventListener('click',function(){setTimeout(_showHint,2600);});}
  else{setTimeout(_showHint,2600);}
  document.addEventListener('click',function(e){
    if(e.target.closest&&e.target.closest('.hint-bubble'))return;
    if(_hintEl&&_hintIdx<_hints.length)_showHint();
  });
  window._showHint=_showHint;
})();

/* 教育局实习详情 */
function openInternshipDetail(){
  var win=document.getElementById('win-internship');
  if(!win)return;
  win.classList.remove('closed','min');win.classList.add('show');
  focusWin(win.dataset.win);
  win.style.maxWidth=Math.min(680,screenW()*0.9)+'px';
  placeWin(win);
  var titleEl=win.querySelector('.win-title');titleEl.textContent='';
  var full='internship.record';var i=0;
  var iv=setInterval(function(){titleEl.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(iv);},55);}
function closeInternshipDetail(){
  var win=document.getElementById('win-internship');
  if(win){win.classList.add('closed');win.classList.remove('show','active','max');}
}

/* 北辰青年实习详情 */
function openBeichenDetail(){
  var win=document.getElementById('win-beichen-detail');
  if(!win)return;
  win.classList.remove('closed','min');win.classList.add('show');
  focusWin(win.dataset.win);
  win.style.maxWidth=Math.min(620,screenW()*0.92)+'px';
  placeWin(win);
  var titleEl=win.querySelector('.win-title');titleEl.textContent='';
  var full='beichen.internship';var i=0;
  var iv=setInterval(function(){titleEl.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(iv);},55);
}
function closeBeichenDetail(){
  var win=document.getElementById('win-beichen-detail');
  if(win){win.classList.add('closed');win.classList.remove('show','active','max');}
}
/* 童年一课支教详情 */
function openZhijiao(){
  var win=document.getElementById('win-zhijiao');
  if(!win)return;
  win.classList.remove('closed','min');win.classList.add('show');
  focusWin(win.dataset.win);
  win.style.maxWidth=Math.min(620,screenW()*0.92)+'px';
  placeWin(win);
  var titleEl=win.querySelector('.win-title');titleEl.textContent='';
  var full='zhijiao.detail';var i=0;
  var iv=setInterval(function(){titleEl.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(iv);},55);
}

function openHangyanDetail(){
  var win=document.getElementById('win-hangyan-detail');
  if(win){win.classList.remove('closed','min');win.classList.add('show');focusWin(win.dataset.win);placeWin(win);}
}
function closeHangyanDetail(){
  var win=document.getElementById('win-hangyan-detail');
  if(win){win.classList.add('closed');win.classList.remove('show','active','max');}
}
function closeZhijiao(){
  var win=document.getElementById('win-zhijiao');
  if(win){win.classList.add('closed');win.classList.remove('show','active','max');}
}

/* ============ 联系方式一键复制 + Toast 反馈 ============ */
(function(){
  function toast(msg){
    var t=document.createElement('div');
    t.className='ctbu-toast';
    t.innerHTML='<span class="t-ico">✓</span>'+msg;
    document.body.appendChild(t);
    requestAnimationFrame(function(){t.classList.add('show');});
    setTimeout(function(){t.classList.remove('show');setTimeout(function(){t.remove();},300);},1800);
  }
  function fallbackCopy(txt,done){
    var ta=document.createElement('textarea');
    ta.value=txt;ta.setAttribute('readonly','');
    ta.style.cssText='position:fixed;left:-9999px;top:0;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try{ if(document.execCommand('copy'))done(); }catch(_){}
    ta.remove();
  }
  function copyText(txt,done){
    if(navigator.clipboard&&navigator.clipboard.writeText){
      navigator.clipboard.writeText(txt).then(done,function(){fallbackCopy(txt,done);});
    }else{ fallbackCopy(txt,done); }
  }
  var platData={'邮箱':'long_qiuling001@163.com','小红书':'CTBU一只喵','抖音':'CTBU一只喵'};
  document.querySelectorAll('#win-contact .plat').forEach(function(el){
    el.style.cursor='pointer';
    el.setAttribute('title','点击复制');
    el.addEventListener('click',function(e){
      e.stopPropagation();
      var key=el.textContent.trim();
      var val=platData[key]||key;
      copyText(val,function(){toast('已复制：'+val);});
    });
  });
  /* 话题胶囊：点选即替对方拼好一句不尴尬的开场白，并复制邮箱 */
  var emailVal='long_qiuling001@163.com';
  document.querySelectorAll('#win-contact .cap').forEach(function(btn){
    btn.addEventListener('click',function(e){
      e.stopPropagation();
      copyText(emailVal,function(){
        toast('已复制邮箱 ♥ 开场白帮你备好了：'+btn.dataset.line);
      });
    });
  });
})();

/* ============ 《关于高考》文末的安静小互动：读到这里了，抱抱你 ============ */
(function(){
  var btn=document.getElementById('hugBtn');
  if(!btn)return;
  var replies=[
    '抱抱。你已经走了很远的路了 ♡',
    '辛苦啦，接下来的路，我们慢慢走',
    '月亮的背面很难看到，但它一直亮着',
    '允许自己停下来，也是一种往前走'
  ];
  var i=0;
  var out=document.getElementById('hugReply');
  btn.addEventListener('click',function(){
    if(out)out.textContent=replies[i%replies.length];
    i++;
  });
})();
