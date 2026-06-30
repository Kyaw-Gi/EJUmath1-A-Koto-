/**
* EJU 数学Ⅰ 最优学习航线 - 核心业务逻辑
*/
// 1. 核心大纲数据结构定义 (7大阶段, 37个黄金考点)
const ejuData = [
{
id: "phase1",
phaseTitle: "阶段一：数与式、不等式",
subTitle: "奠定全盘代数基石",
emoji: " ",
note: "计算是一切高分的基础，展开、因式分解公式必须练到肌肉记忆。注意二次不等
式中字母系数的讨论，这是真题第一大题的最爱。",
colorClass: "blue",
parts: [
{
partTitle: "Part A: 展开与因式分解精通",
focus: "核心考察：三次方公式、对称式与轮换式、双十字相乘法、分组分解法。",
steps: [
{ id: "s1", label: "精通三次方展开公式与因式分解公式 $(a \pm b)^3$ 及 $a^3
\pm b^3$" },
{ id: "s2", label: "掌握核心对称式 $a^2+b^2+c^2$ 与基本变形规律" },
{ id: "s3", label: "攻克高频考点 $a^3+b^3+c^3-3abc$ 的因式分解及其变形" },
{ id: "s4", label: "熟练运用双十字相乘法分解复杂二次齐次式" },
{ id: "s5", label: "掌握轮换对称式的拆分技巧与主元法最低次数降幂策略" }
]
},
{
partTitle: "Part B: 实数、绝对值与一元二次不等式",
focus: "核心考察：根式化简、双重根号、绝对值分区间讨论、含参一元二次不等式
分类讨论。",
steps: [
{ id: "s6", label: "熟练化简双重根号 $\sqrt{a+b \pm 2\sqrt{ab}}$" },
{ id: "s7", label: "掌握整数部分与小数部分代数关系的化简与求值" },
{ id: "s8", label: "攻克多个绝对值符号的分区间零点讨论法" },
{ id: "s9", label: "熟练求解一元二次不等式并理解判别式 $\Delta$ 的几何意义" },
{ id: "s10", label: "掌握含参数一元二次不等式关于二次项系数及轴的分类讨论" }
]
}
]
},
{
id: "phase2",
phaseTitle: "阶段二：命题与集合逻辑",
subTitle: "留考大题第一题必考",
emoji: " ",
note: "这部分属于『送分题』但极易由于粗心丢分。必须彻底搞懂充要条件的判定方向，
以及逆否命题的等价转化。",
colorClass: "indigo",
parts: [
{
partTitle: "Part A: 集合运算与 Venn 图运用",
focus: "核心考察：交集、并集、补集、子集包含关系及德·摩根定律。",
steps: [
{ id: "s11", label: "熟练掌握集合的交、并、补基本运算" },
{ id: "s12", label: "运用德·摩根定律（反演律）化简复杂集合关系" },
{ id: "s13", label: "学会利用韦恩图（Venn）高效解决计数与元素范围问题" }
]
},
{
partTitle: "Part B: 命题逻辑与充要条件判定",
focus: "核心考察：充分条件、必要条件判定，逆、否、逆否命题转换，反证法。",
steps: [
{ id: "s14", label: "精通必要条件、充分条件、充要条件的双向箭头判定法" },
{ id: "s15", label: "准确书写原命题的逆命题、否命题及逆否命题，理解等价性" },
{ id: "s16", label: "掌握真题中常见的反证法推导逻辑与否定关键词转化" }
]
}
]
},
{
id: "phase3",
phaseTitle: "阶段三：二次函数核心全景",
subTitle: "文科数学的灵魂与绝对重难点",
emoji: " ",
note: "留考二次函数的核心在于『动』。定轴动区间、动轴定区间、最大最小值的分类
讨论，以及区间内根的分布（判别式、轴、端点值），请务必刷透！",
colorClass: "purple",
parts: [
{
partTitle: "Part A: 图像变换与含参最值分类讨论",
focus: "核心考察：配方法、平移、对称变换、含参二次函数最值（定轴动区间/动轴定
区间）。",
steps: [
{ id: "s17", label: "熟练利用配方法求顶点坐标、对称轴，搞定图像平移与关于点/
线对称" },
{ id: "s18", label: "攻克核心难点：定轴动区间下，最大值与最小值的分类讨论" },
{ id: "s19", label: "攻克核心难点：动轴定区间下，最大值与最小值的分类讨论" }
]
},
{
partTitle: "Part B: 二次方程根的分布与确定",
focus: "核心考察：区间根的分布、判别式/轴/端点值三要素理论、二次函数线段截
距问题。",
steps: [
{ id: "s20", label: "掌握二次方程在指定区间内根的分布问题（三大法宝：判别式、
轴位置、端点正负）" },
{ id: "s21", label: "熟练掌握两个不相交二次图像之间距离的最值求解" }
]
}
]
},
{
id: "phase4",
phaseTitle: "阶段四：三角比与几何测算",
subTitle: "真题大题第二题的核心骨架",
emoji: " ",
note: "公式极其密集的一章。正弦、余弦定理必须倒背如流。大题往往会结合内切圆、外
接圆半径，或者立体几何（如正四面体）的体积与高进行综合考察。",
colorClass: "pink",
parts: [
{
partTitle: "Part A: 三角比基本公式与单位圆转化",
focus: "核心考察：特殊角三角比、平方关系、商数关系、诱导公式
$\sin(90^\circ-\theta)$ 等。",
steps: [
{ id: "s22", label: "熟练记忆特殊角三角比，并掌握 $\sin^2\theta + \cos^2\theta =
1$ 的各种变形" },
{ id: "s23", label: "精通补角公式 $\sin(180^\circ-\theta)=\sin\theta$ 及
$\cos(180^\circ-\theta)=-\cos\theta$ 的快速转化" }
]
},
{
partTitle: "Part B: 正弦余弦定理与多边形几何测算",
focus: "核心考察：正弦定理、余弦定理、三角形面积公式、内切圆/外接圆半径 $R,
r$。",
steps: [
{ id: "s24", label: "熟练运用正弦定理、余弦定理边角互化，求解未知边与未知角"
},
{ id: "s25", label: "精通三角形面积公式 $S = \frac{1}{2}ab\sin C$ 以及利用面积
法求内切圆半径 $r$" },
{ id: "s26", label: "搞定高频考点：圆内接四边形对角互补性质及分割求面积/对角
线法" }
]
},
{
partTitle: "Part C: 立体几何投影与体积测算",
focus: "核心考察：正四面体、多面体的高、体积、内切球与外接球半径、二面角余弦
值。",
steps: [
{ id: "s27", label: "掌握利用三角比求解立体几何（如正四面体）的高与体积" },
{ id: "s28", label: "学会利用三垂线定理或射影几何找二面角并计算其余弦值" }
]
}
]
},
{
id: "phase5",
phaseTitle: "阶段五：排列组合",
subTitle: "真题第三大题概率的前置科技树",
emoji: " ",
note: "排列组合错一步，后面的概率全盘皆输！注意分清到底是排列 $P$ 还是组合 $C$
。特殊位置优先安排，相同元素分组分配问题是经典难点。",
colorClass: "amber",
parts: [
{
partTitle: "Part A: 排列与组合计数基本功",
focus: "核心考察：加法与乘法原理、排列数 $P$ 与组合数 $C$ 的区分、特殊元素优
先原则。",
steps: [
{ id: "s29", label: "清晰辨析加法原理与乘法原理的应用场景" },
{ id: "s30", label: "熟练计算排列数 $P_n^m$ 与组合数 $C_n^m$，分清『顺序』的
有无" },
{ id: "s31", label: "熟练掌握特殊条件优先排法、相邻元素捆绑法、不相邻元素插
空法" }
]
},
{
partTitle: "Part B: 复杂排列模型进阶",
focus: "核心考察：重复排列、圆周排列、相同元素分配（隔板法）。",
steps: [
{ id: "s32", label: "掌握相同元素分配问题的核心大杀器——『隔板法（仕切り）』" },
{ id: "s33", label: "掌握圆周排列（环状排列）的消序公式 $(n-1)!$ 及其限制条件变
形" }
]
}
]
},
{
id: "phase6",
phaseTitle: "阶段六：概率与条件概率",
subTitle: "留考大题第三大题的重磅主航道",
emoji: " ",
note: "概率大题由于是填空式，前面算出错误答案会直接导致后续小题连环崩盘。独立
重复试验公式、条件概率的本质公式必须做到百分百准确归纳。",
colorClass: "emerald",
parts: [
{
partTitle: "Part A: 古典概型与余事件思想",
focus: "核心考察：基本古典概率、正难则反（余事件概率运算）。",
steps: [{ id: "s34", label: "掌握古典概型的公式计算，熟练运用『至少...』题型下的余事件
（正难则反）法则" }
]
},
{
partTitle: "Part B: 独立重复试验与条件概率",
focus: "核心考察：独立重复试验公式 $C_n^k p^k (1-p)^{n-k}$、条件概率 $P(A|B)$
的空间缩小本质。",
steps: [
{ id: "s35", label: "熟练运用独立重复试验（反復试行）概率公式解决摸球、掷骰子
等经典模型" },
{ id: "s36", label: "核心攻克难点：条件概率（条件付き確率）的基本公式与全概率
背景下的空间缩减法" }
]
}
]
},
{
id: "phase7",
phaseTitle: "阶段七：初等几何性质",
subTitle: "选考/必考边缘的图形几何几何定理",
emoji: " ",
note: "虽然很多同学觉得平面几何玄学，但留考考察的定理非常固定：梅涅劳斯定理、塞
瓦定理以及圆幂定理。公式千万别记反！",
colorClass: "cyan",
parts: [
{
partTitle: "Part A: 三角形五心与核心比例定理",
focus: "核心考察：重心/外心/内心性质、角平分线定理、梅涅劳斯定理、塞瓦定理。
",
steps: [
{ id: "s37", label: "掌握三角形内心、重心、外心的核心性质，熟练运用角平分线定
理求边长比例" },
{ id: "s38", label: "精通梅涅劳斯（Menelaus）定理与塞瓦（Ceva）定理的『顶点-分
点-顶点』绕圈公式" }
]
},
{
partTitle: "Part B: 圆的核心几何性质",
focus: "核心考察：圆周角定理、弦切角定理、圆幂定理、四点共圆判定。",
steps: [
{ id: "s39", label: "熟练运用弦切角定理与圆周角定理进行角度等价转化" },
{ id: "s40", label: "彻底掌握圆幂定理（相交弦、割线、切割线定理）的比例乘积公
式" }
]
}
]
}
];
// 计算全表总步数 (动态获取)
let TOTAL_STEPS = 0;
ejuData.forEach(p => p.parts.forEach(pt => TOTAL_STEPS += pt.steps.length));
// 2. 本地全局状态池变量
let userProgress = {};
let phaseNotes = {};
let phaseConfidences = {};
// 3. 核心状态加载与存储引擎
function saveToLocalStorage() {
localStorage.setItem('eju_userProgress', JSON.stringify(userProgress));
localStorage.setItem('eju_phaseNotes', JSON.stringify(phaseNotes));
localStorage.setItem('eju_phaseConfidences', JSON.stringify(phaseConfidences));
}
function loadFromLocalStorage() {
try {
userProgress = JSON.parse(localStorage.getItem('eju_userProgress')) || {};
phaseNotes = JSON.parse(localStorage.getItem('eju_phaseNotes')) || {};
phaseConfidences = JSON.parse(localStorage.getItem('eju_phaseConfidences')) || {};
} catch (e) {
console.error("加载存档失败，已初始化为空白进度", e);
userProgress = {}; phaseNotes = {}; phaseConfidences = {};
}
}
// 4. 打卡点击触发核心交互
function toggleStep(stepId) {
userProgress[stepId] = !userProgress[stepId];
// 获取对应的DOM节点
const box = document.getElementById(`box-${stepId}`);
const chk = document.getElementById(`chk-${stepId}`);
if (userProgress[stepId]) {
// 渲染成选中状态
box.classList.remove("border-slate-100", "bg-white");
box.classList.add("bg-brand-50/50", "border-brand-200");
chk.classList.remove("border-slate-300", "bg-white", "group-hover:border-brand-300");
chk.classList.add("bg-brand-500", "border-brand-500", "flex", "items-center",
"justify-center", "shadow-sm");
chk.innerHTML = `<i class="fa-solid fa-check text-[11px] text-white"></i>`;
} else {
// 渲染成未选状态
box.classList.remove("bg-brand-50/50", "border-brand-200");
box.classList.add("border-slate-100", "bg-white");
chk.classList.remove("bg-brand-500", "border-brand-500", "flex", "items-center",
"justify-center", "shadow-sm");
chk.classList.add("border-slate-300", "bg-white", "group-hover:border-brand-300");
chk.innerHTML = "";
}
saveToLocalStorage();
updateAllProgressUI();
}
// 5. 评分星级交互系统
function setConfidence(phaseId, rating) {
phaseConfidences[phaseId] = rating;
saveToLocalStorage();
renderStars(phaseId, rating);
}
function renderStars(phaseId, rating) {
const starContainer = document.getElementById(`stars-${phaseId}`);
if (!starContainer) return;
const stars = starContainer.querySelectorAll('i');
stars.forEach((star, idx) => {
if (idx < rating) {
star.className = "fa-solid fa-star cursor-pointer text-amber-400 text-sm";
} else {
star.className = "fa-regular fa-star cursor-pointer text-slate-300
hover:text-amber-400 text-sm";
}
});
}
// 6. 实时薄弱点/备考笔记存储
function saveNote(phaseId, text) {
phaseNotes[phaseId] = text;
saveToLocalStorage();
}
// 7. 多级进度计算面板计算引擎
function updateAllProgressUI() {
let globalCompletedCount = 0;
ejuData.forEach((phase) => {
let phaseTotal = 0;
let phaseCompleted = 0;
phase.parts.forEach((part) => {
part.steps.forEach((step) => {
phaseTotal++;
if (userProgress[step.id]) {
phaseCompleted++;
globalCompletedCount++;
}
});
});
// 计算当前阶段打卡百分比
const phasePct = phaseTotal > 0 ? Math.round((phaseCompleted / phaseTotal) * 100) :
0;
// 更新卡片局部的打卡进度条与数字显示
const pBar = document.getElementById(`pbar-${phase.id}`);
const pPct = document.getElementById(`ppct-${phase.id}`);
const indicator = document.getElementById(`indicator-${phase.id}`);
if (pBar) pBar.style.width = `${phasePct}%`;
if (pPct) pPct.innerText = `${phasePct}%`;
// 动效升级：若该章节全部打卡完，左上角标号块亮起主色调绿/蓝色
if (indicator) {
if (phasePct === 100) {
indicator.className = "w-8 h-8 rounded-xl bg-emerald-500 border
border-emerald-500 flex items-center justify-center flex-shrink-0 text-white shadow-sm
transition-all duration-300";
indicator.innerHTML = `<i class="fa-solid fa-circle-check text-xs"></i>`;
} else {
const phaseIdx = ejuData.findIndex(p => p.id === phase.id) + 1;
indicator.className = "w-8 h-8 rounded-xl bg-slate-50 border border-slate-200
flex items-center justify-center flex-shrink-0 transition-all duration-300";
indicator.innerHTML = `<span class="text-xs font-bold
text-slate-400">${phaseIdx}</span>`;
}
}
});
// 计算宏观大盘进度
const globalPct = TOTAL_STEPS > 0 ? Math.round((globalCompletedCount /
TOTAL_STEPS) * 100) : 0;
document.getElementById('global-percentage').innerText = `${globalPct}%`;
document.getElementById('global-progress-bar').style.width = `${globalPct}%`;
document.getElementById('stat-completed').innerText = globalCompletedCount;
document.getElementById('stat-total').innerText = TOTAL_STEPS;
// 彩蛋：100%全盘通关时，燃放五彩纸屑庆祝烟花
if (globalPct === 100) {triggerConfetti();
}
}
// 8. 全盘重置数据控制器
function resetAllProgress() {
if (confirm(" 警告：确定要重置当前所有的打卡进度、星级掌握度以及避坑笔记吗？此操
作无法撤销。")) {
userProgress = {};
phaseNotes = {};
phaseConfidences = {};
saveToLocalStorage();
renderRoadmap();
updateAllProgressUI();
}
}
// 9. 动态拼装、渲染整个可视化路线图卡片
function renderRoadmap() {
const container = document.getElementById('roadmap-container');
const quickLinksContainer = document.getElementById('quick-links');
container.innerHTML = '';
quickLinksContainer.innerHTML = '';
ejuData.forEach((phase, index) => {
const savedNote = phaseNotes[phase.id] || "";
const savedRating = phaseConfidences[phase.id] || 0;
// 1. 构建左侧快速定位按钮
const quickLinkBtn = document.createElement('button');
quickLinkBtn.onclick = () => {
document.getElementById(`card-${phase.id}`).scrollIntoView({ behavior: 'smooth',
block: 'center' });
};
quickLinkBtn.className = "flex items-center space-x-1 p-2 bg-brand-50/30
text-slate-700 rounded-xl hover:bg-brand-100/50 hover:text-brand-700 border
border-brand-100 transition-all text-left truncate cursor-pointer";
quickLinkBtn.innerHTML = `
<span class="mr-1 text-xs">${phase.emoji}</span>
<span class="truncate text-[11px] font-semibold">${phase.phaseTitle.split('：
')[1]}</span>
`;
quickLinksContainer.appendChild(quickLinkBtn);
// 2. 构建右侧主卡片容器
const card = document.createElement('article');
card.id = `card-${phase.id}`;
card.className = "card-transition bg-white rounded-2xl p-6 sm:p-8 shadow-sm border
border-brand-100 relative";
// 循环拼装各个小Part部分的HTML
let partsHTML = '';
phase.parts.forEach((part) => {
partsHTML += `
<div class="mt-6">
<h5 class="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 flex
items-center">
<span class="w-1.5 h-1.5 rounded-full mr-2
style-accent-${phase.id}"></span>
${part.partTitle}
</h5>
<div class="text-[11px] text-slate-400 mb-2 italic">${part.focus}</div>
<!-- 考点打卡节点微路径 -->
<div class="space-y-3 pl-3.5 border-l border-brand-100/80">
${part.steps.map((step) => {
const stepChecked = userProgress[step.id] || false;
const boxClass = stepChecked
? "bg-brand-50/50 border-brand-200"
: "border-slate-100 bg-white";
const chkClass = stepChecked
? "bg-brand-500 border-brand-500 flex items-center justify-center
shadow-sm"
: "border-slate-300 bg-white group-hover:border-brand-300";
const innerIcon = stepChecked
? `<i class="fa-solid fa-check text-[11px] text-white"></i>`
: "";
return `
<div id="box-${step.id}" onclick="toggleStep('${step.id}')"
class="step-container group flex items-center justify-between p-3 border rounded-xl
cursor-pointer transition-all duration-200 hover:border-brand-200 hover:shadow-sm
${boxClass}">
<div class="flex items-center space-x-3">
<div id="chk-${step.id}" class="checkbox-item w-5 h-5 rounded-md
border transition-all duration-200 flex items-center justify-center ${chkClass}">
${innerIcon}
</div>
<span class="text-xs font-medium text-slate-700
group-hover:text-brand-700 transition-colors">${step.label}</span>
</div>
</div>
`;
}).join('')}
</div>
</div>
`;
});
// 整合头部、掌握度五星系统、打卡区、笔记区至卡片主体
card.innerHTML = `
<div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4
border-b border-slate-100">
<div class="flex items-start space-x-3">
<div id="indicator-${phase.id}" class="w-8 h-8 rounded-xl bg-slate-50 border
border-slate-200 flex items-center justify-center flex-shrink-0">
<span class="text-xs font-bold text-slate-400">${index + 1}</span>
</div>
<div>
<h4 class="text-sm font-bold text-slate-800 flex items-center gap-1.5">
<span>${phase.phaseTitle}</span>
<span class="text-xs font-normal
text-slate-400">(${phase.subTitle})</span>
</h4>
<p class="text-[11px] text-slate-500 mt-0.5
leading-relaxed">${phase.note}</p>
</div>
</div>
<!-- 掌握度五星评价区 -->
<div class="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-xl border
border-slate-100 self-start sm:self-center">
<span class="text-[10px] font-bold text-slate-500">掌握度:</span>
<div class="star-rating flex items-center space-x-0.5" id="stars-${phase.id}">
<i onclick="setConfidence('${phase.id}', 1)" class="fa-regular fa-star
cursor-pointer text-slate-300 hover:text-amber-400 text-sm"></i>
<i onclick="setConfidence('${phase.id}', 2)" class="fa-regular fa-star
cursor-pointer text-slate-300 hover:text-amber-400 text-sm"></i>
<i onclick="setConfidence('${phase.id}', 3)" class="fa-regular fa-star
cursor-pointer text-slate-300 hover:text-amber-400 text-sm"></i>
<i onclick="setConfidence('${phase.id}', 4)" class="fa-regular fa-star
cursor-pointer text-slate-300 hover:text-amber-400 text-sm"></i>
<i onclick="setConfidence('${phase.id}', 5)" class="fa-regular fa-star
cursor-pointer text-slate-300 hover:text-amber-400 text-sm"></i>
</div>
</div>
</div>
<!-- 渲染的各章节核心考点 -->
${partsHTML}
<!-- 局部单个卡片的打卡进度条 -->
<div class="mt-6 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-12 gap-4
items-center">
<div class="md:col-span-4 flex items-center justify-between text-xs font-semibold
text-slate-600">
<span>本章打卡进度</span>
<span id="ppct-${phase.id}">0%</span>
</div>
<div class="md:col-span-8 w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
<div id="pbar-${phase.id}" class="h-1.5 rounded-full transition-all duration-300"
style="width: 0%;"></div>
</div>
</div>
<!-- 个性化留考错题避坑错题笔记区 -->
<div class="mt-4 bg-slate-50/60 rounded-xl p-3 border border-dashed
border-slate-200">
<label class="block text-[10px] font-bold text-slate-500 uppercase tracking-wider
mb-1 flex items-center">
<i class="fa-solid fa-pen-to-square mr-1 text-slate-400"></i> 我的复习薄弱点 /
避坑笔记：
</label>
<textarea
oninput="saveNote('${phase.id}', this.value)"
class="note-textarea w-full bg-transparent border-0 p-0 text-xs text-slate-600
placeholder-slate-400 focus:ring-0 resize-none h-12 focus:outline-none"
placeholder="在此输入你在真题中总结出来的陷阱（例如：注意二次项系数为字
母时要分 a=0 和 a≠0 讨论...）"
>${savedNote}</textarea>
</div>
`;
container.appendChild(card);
// 分配并挂载大纲定义中各阶层专属的斑斓色彩
const dotElement = card.querySelector(`.style-accent-${phase.id}`);
const barElement = document.getElementById(`pbar-${phase.id}`);
if (dotElement) dotElement.style.backgroundColor =
`var(--color-${phase.colorClass}-500, #0ea5e9)`;
if (barElement) barElement.style.backgroundColor =
`var(--color-${phase.colorClass}-500, #0ea5e9)`;
// 重新着色绘制当前保存的星星亮灭状态
renderStars(phase.id, savedRating);
});
}
// 10. 轻量全盘通关 Canvas 烟花微内核系统
function triggerConfetti() {
const canvas = document.getElementById('confetti-canvas');
if(!canvas) return;
canvas.classList.remove('hidden');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let particles = [];
const colors = ['#38bdf8', '#0ea5e9', '#10b981', '#f59e0b', '#ec4899'];
for (let i = 0; i < 100; i++) {
particles.push({
x: Math.random() * canvas.width,
y: Math.random() * canvas.height - canvas.height,
r: Math.random() * 4 + 2,
d: Math.random() * canvas.height,
color: colors[Math.floor(Math.random() * colors.length)],
tilt: Math.random() * 10 - 5
});
}
let animationFrame;
function draw() {
ctx.clearRect(0, 0, canvas.width, canvas.height);
let alive = false;
particles.forEach((p) => {
ctx.beginPath();
ctx.lineWidth = p.r;
ctx.strokeStyle = p.color;
ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
ctx.stroke();
p.y += Math.cos(p.d) + 1 + p.r / 2;
p.x += Math.sin(p.d);
if (p.y < canvas.height) alive = true;
});
if (alive) {
animationFrame = requestAnimationFrame(draw);
} else {
canvas.classList.add('hidden');
cancelAnimationFrame(animationFrame);
}
}
draw();
}
// 11. 浏览器 DOM 挂载监听全盘触发
window.addEventListener('DOMContentLoaded', () => {
loadFromLocalStorage();
renderRoadmap();
updateAllProgressUI();
});