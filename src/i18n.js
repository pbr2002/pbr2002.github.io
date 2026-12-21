// Translate text nodes in place so the globe, icons and animation targets survive switching.
const translations = new Map(Object.entries({
"年度供需看板":"Annual supply and demand",
"基于若依开发数据管理和查询功能，并与队友用 FineBI 分析玉米供需。":"Built data management and search tools on RuoYi, plus a FineBI dashboard with a teammate.",
"2026 年在 Codex 协助下修复并发布，展示 1961–2024 年的 64 条年度记录，以及 20 个国家的无年份快照。":"Updated with Codex in 2026. Browse 64 annual records (1961–2024) and undated snapshots for 20 countries.",
"查看开发细节":"Development details",
"2.0 维护":"v2.0 maintenance",

"供需分析看板 · 公开版 2.0":"Supply and demand dashboard · v2.0",
"本科项目 / 05":"UNDERGRADUATE PROJECT / 05",
"全球玉米数据管理系统":"Global Maize Data Management System",
"2024 年 7 月":"July 2024",
"原版开发":"Original development",
"基于若依为玉米数据做了两种入口：管理员维护 MySQL 业务数据和用户权限，普通用户可以查询、下载数据并查看预测结果。我负责登录界面、业务菜单和用户角色配置，修复了新用户注册后未分配角色、管理菜单加载失败等问题。":"Built two workflows on RuoYi: administrators managed maize records in MySQL and controlled user permissions, while standard users could look up or download records and view forecasts. I worked on the login screen, data menus and role assignment, fixing missing roles for new users and broken admin menus.",
"FineBI 分析":"FineBI dashboards",
"与队友共同用 FineBI 分析玉米供需、收获面积变化和各国生产与消费，并将玉米消费及进出口看板接入系统导航。":"Worked with a teammate to visualise maize supply and demand, changes in harvested area, and production and consumption by country. Linked the consumption and trade dashboards from the application menu.",
"公开版 2.0":"Public release v2.0",
"修复旧版运行问题，整理本地启动脚本和回归检查，并用 ECharts 分开展示全球年度趋势与各国快照。":"Fixed runtime issues, updated local setup scripts and regression checks, and used ECharts to keep annual global trends separate from country snapshots.",
"查看玉米数据平台源码":"View the maize platform source",

'代码库导航':'Codebase navigation',
'项目架构':'Project architecture',
'学习路线 → 源码':'Guided learning → Source code',
'个人荣誉':'Honors',
"院级优秀本科毕业论文（设计）":"Outstanding Undergraduate Thesis (School Award)",
"西北农林科技大学信息工程学院":"School of Information Engineering, Northwest A&F University",
"西北地区赛三等奖":"Third Prize, Northwest Regional Round",
"中国大学生计算机设计大赛":"Chinese Collegiate Computing Competition",
"产教融合训练营优秀学员":"Outstanding Participant, Industry–Education Training Camp",
"纽扣软件 · 西北农林科技大学信息工程学院":"Niukou Software · School of Information Engineering, Northwest A&F University",
'独立开发并开源的 macOS 代码库阅读工具，帮助开发者上手陌生项目。':'Independently built an open-source macOS codebase explorer to help developers get oriented in unfamiliar projects.',
'生成整个项目的架构导图与分步学习路线；点击节点或步骤即可跳转到相关源码。':'Generates whole-project architecture maps and guided learning paths, with direct navigation from any mapped node or step to the relevant source code.',
'验证结果':'Test results',
'本地离线模拟：对比 0.5.1，在含 16 个 Python 文件的合成测试项目中，首次生成导图的模拟模型调用由 34 次降至 17 次，模拟超时由 8 次降至 0 次，架构图与学习路线均覆盖全部 16 个文件。另通过 49 项 Python 测试和 7 个 JavaScript 测试脚本。':'Offline simulation versus 0.5.1: on a synthetic 16-file Python project, initial map generation used 17 simulated model calls instead of 34, with simulated timeouts falling from 8 to 0. The architecture map and learning path each covered all 16 files. Separately, 49 Python tests and 7 JavaScript test scripts passed.',
'查看 Learn Code 源码':'View Learn Code source',
'个人项目 / 04':'PERSONAL PROJECT / 04',
"AI 点餐推荐合作项目":"Joint AI Ordering Project",
"V1/V2 输入理解从 AWS Bedrock 迁至 OpenRouter 并提交评审；本地迁移商品匹配及其余推荐调用，迁移阶段 93 项本地测试通过。":"Migrated V1/V2 input understanding from AWS Bedrock to OpenRouter and submitted it for review. Extended the migration locally to product matching and the remaining recommendation calls. During the migration, 93 tests passed locally.",
"本地优化 V1：AI 先识别意图，支持的问候、精确查价和简单推荐直接用模板回复或查库。":"Optimized V1 locally: AI classifies intent first, then supported greetings, exact price queries and simple recommendations are handled with templates or database lookups.",
"验证 4 个端到端场景":"4 end-to-end scenarios tested",
"3 个场景：模型调用从 2 次降至 1 次":"3 scenarios: one model call instead of two",
"使用本地 PostgreSQL 和真实 OpenRouter 调用验证。":"Tested with local PostgreSQL and live OpenRouter calls.",
"内容审核流程自动化项目":"Content Review Automation Project",
"开发 Excel 审核辅助工具，支持结果回写、自动保存与断点续跑，供 5 名同事使用。工具自动计算并显示各批次的审核通过率，便于对照项目目标筛选需复核的批次。":"Built an Excel review tool with result write-back, auto-save and checkpoint recovery, used by five team members. The tool automatically calculates and displays batch pass rates, making it easier to identify batches for re-review against project targets.",
"支撑 108 万条审核任务":"1.08 million review tasks supported",
"平均效率提升 25%":"25% higher average throughput",
"每人每天约节省 30 分钟。":"Saved approximately 30 minutes per person per day.",

"悉尼大学与领科集团有限公司":"The University of Sydney and Link Group Pty Ltd (LinkPOS)",
"人工智能项目实习生 · 澳大利亚悉尼 · 2026.11 至今":"AI Project Intern · Sydney, Australia · Nov 2026 – Present",
"西安初星信息技术有限公司":"Xi’an Chuxing Information Technology Co., Ltd.",
"Python 自动化开发实习生 · 中国西安 · 2025.12–2026.08":"Python Automation Development Intern · Xi’an, China · Dec 2025 – Aug 2026",
"实习经历":"Internship Experience",
"项目成果":"Project Outcomes",

'跳到正文':'Skip to content',
'网站访问统计':'Website visit statistics', '累计浏览':'Page views', '访客数':'Visitors', '不蒜子':'Busuanzi',
'项目目标':'Goal', '实现方式':'Implementation', '验证方式':'Verification',
'关于我':'About', '项目作品':'Projects', '联系我':'Contact',
'UNSW SYDNEY · 信息技术硕士在读':'UNSW SYDNEY · MASTER OF INFORMATION TECHNOLOGY',
'用代码，':'Code.', '探索':'Explore.', '智能的无限可能':'The possibilities of AI', '。':'.',
'你好，我是':'Hi, I’m ', '庞博仁':'Boren Pang',
'一名对软件开发与 AI 充满好奇的 UNSW IT 研一学生。':'A first-year IT master’s student at UNSW, curious about software and AI.',
'探索我的项目':'Explore my projects', '向下探索':'Scroll to explore',
'始于好奇，行于实践':'CURIOSITY INTO PRACTICE',
'保持好奇，':'Stay curious. ', '持续探索。':'Keep exploring.',
'从数据科学，到信息技术。':'From data science to information technology.',
'在学习与实践中，拓展技术的边界。':'Learning by doing. Exploring what comes next.',
'我的学习坐标':'WHERE I STUDY', '拖动或使用方向键 · 探索视角':'Drag or use arrow keys to explore',
'从杨凌，':'From Yangling,', '到悉尼。':'to Sydney.',
'本科阶段':'Undergraduate', '硕士阶段':'Master’s',
'本科和硕士学习地点':'Undergraduate and postgraduate study locations',
'西北农林科技大学 → UNSW Sydney':'Northwest A&F University → UNSW Sydney',
'你好，我是庞博仁':'HELLO, I’M BOREN PANG',
'让好奇心，':'Let curiosity', '成为':' inspire ', '下一行代码。':'the next line of code.',
'我目前在澳大利亚新南威尔士大学（UNSW Sydney）攻读信息技术硕士学位，本科毕业于西北农林科技大学数据科学与大数据技术专业。':'I’m pursuing a Master of Information Technology at UNSW Sydney, Australia. I completed my undergraduate studies in Data Science and Big Data Technology at Northwest A&F University.',
'我对软件开发、人工智能和计算机技术充满兴趣，希望通过实际项目积累经验，未来寻找软件开发或 AI 相关的实习及工作机会。':'I’m interested in software development, artificial intelligence and computing. I’m building experience through practical projects and seeking internships and graduate opportunities in software or AI.',
'软件开发':'Software development', '人工智能':'Artificial intelligence', '计算机技术':'Computing',
'从想法到实现':'FROM IDEAS TO IMPLEMENTATION', '我的技术语言':'My language of choice',
'用 Python，把探索落到实处。':'Turning curiosity into practice with Python.',
'当前的研究兴趣':'RESEARCH INTERESTS', '生成式 AI':'Generative AI', '计算机视觉':'Computer vision',
'探索扩散模型与 GAN 在行人重识别数据增强中的应用。':'Exploring diffusion models and GANs for data augmentation in person re-identification.',
'把想法，':'Bringing ideas ', '带进真实场景。':'into the real world.',
'我的 GitHub':'My GitHub', '输入图像':'Input image', '扩散模型 / GAN':'Diffusion / GAN', '增强样本':'Augmented sample',
'个人项目 / 03':'PERSONAL PROJECT / 03', '中英双语交互式':'Bilingual, interactive',
'个人作品集网站':'personal portfolio website', '个人作品集':'PERSONAL PORTFOLIO',
'构建中英双语响应式作品集，使用 Three.js 实现交互式点阵地球，并以 GSAP 制作页面动效；支持减少动态效果偏好，并为不支持 WebGL 的环境提供回退体验。':'Built a responsive bilingual portfolio with an interactive Three.js point-cloud globe and GSAP motion; respects reduced-motion preferences and provides a fallback where WebGL is unavailable.',
'使用 esbuild 构建静态站点，并配置 GitHub Actions，在浏览器与无障碍检查通过后自动部署至 GitHub Pages。':'Built the static site with esbuild and configured GitHub Actions to deploy to GitHub Pages after browser and accessibility checks pass.',
'编写 9 项 Playwright 端到端测试，覆盖语言切换、页面导航、外链安全、减少动态效果、WebGL 回退、JavaScript 异常及 360/375px 移动布局；并对中英文页面执行 axe WCAG 2.1 A/AA 检查。':'Wrote nine Playwright end-to-end tests covering language switching, navigation, external-link safety, reduced motion, WebGL fallback, JavaScript errors and 360/375px mobile layouts; also ran axe WCAG 2.1 A/AA checks in both languages.',
'交互体验 · 双语界面':'INTERACTION · BILINGUAL UI',
'查看个人作品集网站源码':'View portfolio source on GitHub',
'生成 · 增强 · 识别':'GENERATE · AUGMENT · IDENTIFY', '研究项目 / 01':'RESEARCH / 01',
'基于扩散模型的':'Diffusion models for', '行人重识别研究':'person re-identification',
'基于 Python 和深度学习技术，研究扩散模型与生成对抗网络（GAN）在行人重识别任务中的数据增强方法。':'Using Python and deep learning to investigate data augmentation with diffusion models and generative adversarial networks (GANs) for person re-identification.',
'结合 DCAC、Cluster Contrast 等模型，在 Market-1501、DukeMTMC-reID 和 MSMT17 数据集上开展实验，并使用 mAP 和 Rank-1 指标评估模型性能。':'Experiments combine models including DCAC and Cluster Contrast across Market-1501, DukeMTMC-reID and MSMT17, with performance evaluated using mAP and Rank-1.',
'深度学习':'Deep learning', '扩散模型':'Diffusion models', '在 GitHub 探索项目':'Explore on GitHub',
'视频链接自动打开':'Open video links', '审核结果记录':'Record review results',
'拒绝原因分类':'Classify rejections', '审核进度恢复':'Resume progress',
'Excel 数据读取':'Read Excel data', '视频审核':'Video review', '自动保存':'Auto-save',
'功能流程示意':'WORKFLOW ILLUSTRATION', '实习实践 / 02':'INTERNSHIP PROJECT / 02',
'自动化助手':'automation assistant',
'在 Python 自动化实习期间，使用 Python、Tkinter 和 openpyxl 开发视频审核桌面工具，优化实际业务中的视频审核流程。':'During a Python automation internship, I developed a desktop video review tool using Python, Tkinter and openpyxl to improve a real business review workflow.',
'实现 Excel 数据读取、视频链接自动打开、审核结果记录与拒绝原因分类，并支持数据自动保存及审核进度恢复。':'The tool reads Excel data, opens video links, records review results and categorizes rejection reasons. It also saves data automatically and restores review progress.',
'流程自动化':'Workflow automation', '下一次探索，':'The next discovery', '或许':' might ',
'从一次交流开始。':'start with a conversation.',
'正在寻找软件开发或 AI 相关的实习及工作机会。':'Seeking internship and job opportunities in software development or AI.',
'也欢迎聊聊技术、项目与新的想法。':'Let’s talk about technology, projects and new ideas.',
'给我发邮件':'Email me', '复制邮箱':'Copy email', '小红书':'Xiaohongshu',
'回到顶部':'Back to top',
'庞博仁 首页':'Boren Pang — Home', '主导航':'Main navigation',
'访问 GitHub（新窗口）':'Visit GitHub (opens in a new tab)',
'可拖动旋转的三维点阵地球，标记杨凌与悉尼':'Interactive rotating dot globe marking Yangling and Sydney',
'视频审核工具功能流程示意':'Illustration of the video review workflow',

'返回顶部':'Back to top', '点阵地球':'Dot globe',
'EDUCATION / 学习经历':'EDUCATION / ACADEMIC BACKGROUND', '教育背景':'Education', '新南威尔士大学':'UNSW Sydney',
'本科':'Bachelor’s degree', '硕士':'Master’s degree',
'西北农林科技大学':'Northwest A&F University', '数据科学与大数据技术':'Data Science and Big Data Technology',
'信息技术硕士':'Master of Information Technology',
'世界大学排名 · 全球第 19':'World University Rankings · #19 globally',
'硕士在读':'Currently studying'
}));
const metadata={zh:{title:'庞博仁 · 个人主页',description:'庞博仁的个人主页。UNSW Sydney 信息技术硕士在读，关注软件开发、人工智能、行人重识别研究与 Python 自动化实践。',ogTitle:'庞博仁 · 探索代码与智能的可能',ogDescription:'UNSW 信息技术硕士在读 · 数据科学与大数据技术 · Python · 软件开发与人工智能'},en:{title:'Boren Pang · Portfolio',description:'Boren Pang’s portfolio. Master of Information Technology student at UNSW Sydney, exploring software development, AI, person re-identification and Python automation.',ogTitle:'Boren Pang · Exploring code and AI',ogDescription:'UNSW IT master’s student · Data Science and Big Data Technology · Python · Software development & AI'}};
const nodes=[];const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;
while((node=walker.nextNode())){const key=node.textContent.trim();if(translations.has(key)){const raw=node.textContent;nodes.push({node,zh:raw,en:raw.replace(key,translations.get(key))})}}
const attributes=[];document.querySelectorAll('[aria-label]').forEach(el=>{const zh=el.getAttribute('aria-label');if(translations.has(zh))attributes.push({el,zh,en:translations.get(zh)})});
let language='zh';
export function currentLanguage(){return language}
export function localized(zh,en){return language==='en'?en:zh}
export function setLanguage(next,{persist=true}={}){
 language=next==='en'?'en':'zh';document.documentElement.lang=language==='en'?'en':'zh-CN';
 nodes.forEach(item=>item.node.textContent=item[language]);attributes.forEach(item=>item.el.setAttribute('aria-label',item[language]));
 document.querySelectorAll('[data-language]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.language===language)));
 const m=metadata[language];document.title=m.title;document.querySelector('meta[name="description"]').content=m.description;document.querySelector('meta[property="og:title"]').content=m.ogTitle;document.querySelector('meta[property="og:description"]').content=m.ogDescription;
 document.querySelector('#language-status').textContent=language==='en'?'Language: English':'当前语言：中文';
 document.querySelector('#toast').classList.remove('show');document.querySelector('#toast').textContent='';
 if(persist){try{localStorage.setItem('boren-language',language)}catch{}}
 document.dispatchEvent(new CustomEvent('languagechange',{detail:{language}}));
}
let initial='zh';try{initial=localStorage.getItem('boren-language')==='en'?'en':'zh'}catch{}
const requested=new URLSearchParams(location.search).get('lang');if(requested==='en'||requested==='zh')initial=requested;
setLanguage(initial,{persist:false});
document.querySelectorAll('[data-language]').forEach(button=>button.addEventListener('click',()=>setLanguage(button.dataset.language)));
