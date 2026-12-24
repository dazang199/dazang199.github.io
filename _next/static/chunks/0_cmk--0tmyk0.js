(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,82129,9752,e=>{"use strict";var t=e.i(43476),n=e.i(71645);async function a(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-9999px",t.style.opacity="0",document.body.appendChild(t),t.select(),t.setSelectionRange(0,t.value.length);let n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}async function i(t,n){let{default:a}=await e.A(48503),i=getComputedStyle(document.documentElement),r=i.getPropertyValue("--bg-0").trim()||"#ffffff",l=i.getPropertyValue("--tx-0").trim()||"#111111",s=await a(t,{backgroundColor:r,scale:2,useCORS:!0,logging:!1,windowWidth:Math.max(t.scrollWidth,Math.min(document.documentElement.clientWidth,1400)),onclone:e=>{e.querySelectorAll(".export-actions, .no-export, .modnav, form").forEach(e=>{e.style.display="none"});let t=e.createElement("style");t.textContent=`html,body{background:${r} !important;color:${l} !important}`,e.head.appendChild(t)}}),o=await new Promise(e=>s.toBlob(t=>e(t),"image/png"));if(!o)throw Error("canvas 转 PNG 失败");let d=URL.createObjectURL(o),p=document.createElement("a");p.href=d,p.download=`${n}.png`,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>URL.revokeObjectURL(d),4e3)}function r(){window.print()}e.s(["f",0,a],9752),e.s(["d",0,function({compact:e=!0,share:l=!1}){let[s,o]=(0,n.useState)(""),[d,p]=(0,n.useState)(""),h=async()=>{let e=(()=>{let e=document.querySelector('form[method="get" i]');if(e)try{let t=new URLSearchParams;if(new FormData(e).forEach((e,n)=>{"string"==typeof e&&e.trim()&&t.append(n,e)}),[...t.keys()].length)return`${location.origin}${location.pathname}?${t.toString()}`}catch{}try{let e=new URL(location.href);return e.searchParams.delete("v"),e.hash="",e.toString()}catch{return location.href}})();await a(e)?(p("已复制"),setTimeout(()=>p(""),2e3)):window.prompt("复制这个链接发给对方：",e)},c=async()=>{if(s)return;let e=document.querySelector("main.page-main")??document.querySelector("main");if(e){o("png");try{await i(e,function(e="dazang"){let t,n,a=location.pathname.replace(/\/+$/,"").replace(/^\//,"").replace(/[^\w-]/g,"-")||"home";return`${e}-${a}-${t=new Date(Date.now()+288e5),n=e=>String(e).padStart(2,"0"),`${t.getUTCFullYear()}${n(t.getUTCMonth()+1)}${n(t.getUTCDate())}`}`}())}catch{window.alert("存图没成功（页面过大或含跨域图片），已改用打印方式，可在打印对话框里选「另存为 PDF」。"),window.print()}finally{o("")}}},g={fontSize:e?11:12,padding:e?"3px 8px":"5px 11px",border:"1px solid var(--bdr-med)",borderRadius:999,background:"transparent",color:"var(--tx-2)",cursor:"pointer",whiteSpace:"nowrap"};return(0,t.jsxs)("span",{className:"export-actions",style:{display:"inline-flex",gap:6,alignItems:"center"},children:[l&&(0,t.jsx)("button",{type:"button",onClick:h,style:{...g,color:d?"var(--ac)":g.color},title:"把这一盘连同时间、地点等参数复制成链接，对方打开看到同一盘",children:d||"发链接"}),(0,t.jsx)("button",{type:"button",onClick:c,disabled:"png"===s,style:g,title:"把本页结果存成一张长图，直接发微信",children:"png"===s?"生成中…":"存图"}),(0,t.jsx)("button",{type:"button",onClick:r,style:g,title:"用浏览器打印，可在对话框选「另存为 PDF」",children:"存 PDF"})]})},"x",0,i],82129)},6433,e=>{"use strict";var t=e.i(43476),n=e.i(71645),a=e.i(82129);let i=[{href:"/shushu",key:"shushu",label:"术数"},{href:"/tcm",key:"tcm",label:"医馆"}],r=[{href:"/shushu/search",key:"search",label:"全馆搜索"},{href:"/shushu/records",key:"records",label:"我的记录"},{href:"/bazi",key:"bazi",label:"八字"},{href:"/liuzhu",key:"liuzhu",label:"六柱"},{href:"/taiyi",key:"taiyi",label:"太乙"},{href:"/qizheng",key:"qizheng",label:"七政"},{href:"/tieban",key:"tieban",label:"铁板"},{href:"/qimen",key:"qimen",label:"奇门"},{href:"/liuren",key:"liuren",label:"六壬"},{href:"/meihua",key:"meihua",label:"梅花"},{href:"/jinkou",key:"jinkou",label:"金口诀"},{href:"/gua",key:"gua",label:"周易"},{href:"/dayan",key:"dayan",label:"大衍"},{href:"/bazhai",key:"bazhai",label:"八宅"},{href:"/fengshui",key:"fengshui",label:"风水"},{href:"/huangli",key:"huangli",label:"黄历"},{href:"/zibai",key:"zibai",label:"紫白"},{href:"/xiaoliuren",key:"xiaoliuren",label:"小六壬"},{href:"/shennan",key:"shennan",label:"生男生女"},{href:"/chouqian",key:"chouqian",label:"抽签"},{href:"/tarot",key:"tarot",label:"塔罗"},{href:"/xingming",key:"xingming",label:"姓名"},{href:"/xiang",key:"xiang",label:"相术"},{href:"/sheets",key:"sheets",label:"单据"}];e.s(["ModuleNav",0,function({active:e,children:l,share:s=!1}){let o=(0,n.useRef)(null),d="tcm"===e?[i.find(e=>"tcm"===e.key)]:[i.find(e=>"shushu"===e.key),...r];return(0,n.useEffect)(()=>{let e=o.current;if(!e)return;let t=e.querySelector("a.on");if(!t)return;let n=e.clientWidth;t.offsetLeft+t.offsetWidth>n-24&&(e.scrollLeft=Math.max(0,t.offsetLeft-16))},[e]),(0,t.jsxs)("nav",{className:"modnav",children:[(0,t.jsx)("a",{href:"/",className:"modnav-home",children:"首页"}),(0,t.jsx)("span",{className:"modnav-sep","aria-hidden":!0}),(0,t.jsx)("div",{className:"modnav-tabs",ref:o,children:d.map(n=>(0,t.jsx)("a",{href:n.href,className:e===n.key?"on":void 0,children:n.label},n.key))}),(0,t.jsxs)("div",{className:"modnav-extra",children:[(0,t.jsx)(a.d,{share:s}),l]})]})}])},4293,7349,e=>{"use strict";var t=e.i(55744);let n={寅:"立春—惊蛰（正月）",卯:"惊蛰—清明（二月）",辰:"清明—立夏（三月）",巳:"立夏—芒种（四月）",午:"芒种—小暑（五月）",未:"小暑—立秋（六月）",申:"立秋—白露（七月）",酉:"白露—寒露（八月）",戌:"寒露—立冬（九月）",亥:"立冬—大雪（十月）",子:"大雪—小寒（十一月）",丑:"小寒—立春（十二月）"},a={寅:"木",卯:"木",辰:"土",巳:"火",午:"火",未:"土",申:"金",酉:"金",戌:"土",亥:"水",子:"水",丑:"土"},i={甲:"木",乙:"木",丙:"火",丁:"火",戊:"土",己:"土",庚:"金",辛:"金",壬:"水",癸:"水"},r={甲:"寅",乙:"卯",丙:"巳",丁:"午",戊:"巳",己:"午",庚:"申",辛:"酉",壬:"亥",癸:"子"},l={甲:"卯",丙:"午",戊:"午",庚:"酉",壬:"子"},s={偏强:["食神","伤官","正财","偏财","正官","七杀"],偏弱:["正印","偏印","比肩","劫财"],中和:[]},o={水:"木",木:"火",火:"土",土:"金",金:"水"},d={木:"水",火:"木",土:"火",金:"土",水:"金"},p={木:"土",火:"金",土:"水",金:"木",水:"火"},h={土:"木",金:"火",水:"土",木:"金",火:"水"};e.s(["C",0,'格局为粗取（只看月支与透干，不涉成格破格、不涉从化）；大运顺逆按扶抑喜忌推，属本站推演，古法各派在此分歧最大。命盘只是把"起点条件"写清楚：同一副盘，落在不同的家世、行业、选择上，结果差得很远。',"u",0,s,"y",0,function(e,t){return"偏弱"===e?{yong:[t,d[t]].filter(Boolean),ji:[p[t],h[t],o[t]].filter(Boolean)}:"偏强"===e?{yong:[p[t],h[t],o[t]].filter(Boolean),ji:[t,d[t]].filter(Boolean)}:{yong:[],ji:[]}},"T",0,function(e){let n=e.pillars[1],a=n.zhi;if(r[e.dayMaster]===a)return{name:"建禄格",based:`日主${e.dayMaster}之禄在${a}，月支即禄`,rough:!0,text:"月支正是日主的禄位，古法不按十神取格，叫建禄格：不靠祖荫、自己立门户的类型。看建禄格先看财官有没有力——禄旺而无财官，多是能扛事却少台阶。"};if(l[e.dayMaster]===a)return{name:"阳刃格",based:`日主${e.dayMaster}之刃在${a}`,rough:!0,text:"月支是日主的刃位，古法叫阳刃格：气最刚，宜有官杀制、或食伤泄。无制则刚而易折，落在人事上就是硬碰硬。"};let i=n.hideGan;if(0===i.length)return{name:"月令未取",based:"月支无藏干",rough:!0,text:"月支藏干为空，不取格。"};let s=[e.pillars[0].gan,e.pillars[2].gan,e.pillars[3].gan],o=i[0],d=i[1];if(s.includes(o)){let n=(0,t.U)(e.dayMaster,o);return{name:`${n}格`,based:`月支${a}本气${o}透出天干`,rough:!0,text:`月支${a}本气为${o}，在年、日、时干上透出，故取${n}格。${t.t[n]?.text??""}取格只说明"这一盘的主题力量是哪一路"，成不成格还要看有没有破（冲、合、被克）。`}}if(d&&s.includes(d)){let n=(0,t.U)(e.dayMaster,d);return{name:`${n}格（中气）`,based:`月支${a}本气未透，中气${d}透出`,rough:!0,text:`月支本气${o}未透，中气${d}透出，按"本气不透取中气"取${n}格。这类格多为"副线当令"：主题不在最显处，实际用力处往往在别处。${t.t[n]?.text??""}`}}let p=(0,t.U)(e.dayMaster,o);return{name:`月令${p}（未透）`,based:`月支${a}本气${o}，天干未透`,rough:!0,text:`月支本气${o}藏着没透，古法叫"月令有气而不用"：力气在，但不显。此时更看大运流年把它引出——引出之运，往往就是事情起来的十年。（${t.t[p]?.text??""}）`}},"z",0,function(e,t){if(!t.liuNian)return null;let{year:n,ganZhi:a,god:i}=t.liuNian,r=s[t.level],l="中和"===t.level?'日主中和，流年只是"加一分"，不作为断事依据。':r.includes(i)?`流年天干为${i}，与你${t.level}的扶抑相顺：这一年可推事、可谈、可动。`:`流年天干为${i}，与你${t.level}的扶抑相逆：这一年宜守、宜缓，重决定先放一放。`;return{year:n,ganZhi:a,god:i,text:`${n} 年流年 ${a}，天干${a.slice(0,1)}对日主${e.dayMaster}为${i}。${l}古法讲"先看运、再看年"：大运定十年基调，流年只是其中的一年，两者相冲时以运为主。`}},"V",0,function(e){let t=e.pillars[1].zhi,r=n[t]??`${t}月`,l=a[t]??"",s=i[e.dayMaster]??"",o=l===s?"同我之气，月令帮身":({木:"火",火:"土",土:"金",金:"水",水:"木"})[l]===s?"月令生我，得印之气":({木:"土",土:"水",水:"火",火:"金",金:"木"})[l]===s?"我克月令，财气当令":({木:"金",火:"水",土:"木",金:"火",水:"土"})[l]===s?"月令克我，官杀当令":"我生月令，食伤当令";return{zhi:t,jie:r,wx:l,text:`月支${t}，对应节气${r}，五行属${l}；日主是${e.dayMaster}（${s}），${o}。子平讲"月令为重"，一年里这股气最旺，所以旺衰先从此处定，再谈其余三柱。`}},"D",0,function(e,n){let a=s[n.level];return e.daYun.map(e=>{let i,r=e.ganShiShen??"",l=t.t[r]?.text??"";return i="中和"===n.level?"日主中和，扶抑不好用：看这一步是把盘的偏处拉平还是推偏——寒者喜暖、燥者喜润，先看调候再看十神。":a.includes(r)?`与你${n.level}的扶抑相顺：这一步使力有回报，宜主动、宜推进。`:`与你${n.level}的扶抑相逆：这一步多耗，宜守成、宜借力，不宜独扛加码。`,{ganZhi:e.ganZhi,ages:`${e.startAge}–${e.endAge} 岁`,years:`${e.startYear}–${e.endYear}`,god:r,theme:l,judge:i}})}],4293);var c=e.i(67202);let g=["修造","动土","拆卸","安门","安床","入宅"];function u(e,t){return e.yi.includes(t)?1:e.ji.includes(t)?-1:0}function m(e,t,n){let a=[],i=u(e,t);1===i?a.push({t:`宜${t}`,v:2}):-1===i?a.push({t:`忌${t}`,v:-3}):a.push({t:`未提${t}`,v:0}),n&&(e.chong.includes(n)?a.push({t:`冲${n}`,v:-3}):a.push({t:`不冲${n}`,v:1})),a.push({t:`值神${e.tianShen.name}（${e.tianShen.luck}）`,v:"吉"===e.tianShen.luck?1:-1}),"吉"===e.xiu.luck?a.push({t:`宿${e.xiu.name}吉`,v:.5}):"凶"===e.xiu.luck&&a.push({t:`宿${e.xiu.name}凶`,v:-.5});let r=e.times.filter(e=>"吉"===e.luck).length;return a.push({t:`吉时${r}个`,v:.5*(r>0)}),{total:Math.round(10*a.reduce((e,t)=>e+t.v,0))/10,reasons:a}}function b(e,t){let n=(0,c.k)(e);if(!n)return e;let a=new Date(`${n.y}-${String(n.m).padStart(2,"0")}-${String(n.d).padStart(2,"0")}T00:00:00+08:00`);return a.setDate(a.getDate()+t),(0,c.A)(a.getFullYear(),a.getMonth()+1,a.getDate())}function f(e,t,n,a){let i=Math.max(1,Math.min(14,t)),r=[];for(let t=0;t<i;t+=1){let i=b(e,t),l=(0,c.k)(i);if(!l)continue;let s=(0,c.u)(l.y,l.m,l.d),o=m(s,n,a),d=g.filter(e=>1===u(s,e)),p=g.filter(e=>-1===u(s,e));r.push({ymd:i,weekday:s.weekday,lunar:`${s.lunarMonth}${s.lunarDay}`,dayGZ:s.dayGZ,shengxiao:s.shengxiao,zhiXing:`${s.zhiXing}日`,shen:{name:s.tianShen.name,luck:s.tianShen.luck},xiu:{name:s.xiu.name,luck:s.xiu.luck},chong:s.chong,sha:s.sha,itemVerdict:u(s,n),siteYes:d,siteNo:p,goodHours:s.times.filter(e=>"吉"===e.luck).length,score:o.total,reasons:o.reasons,hit:!!a&&s.chong.includes(a)})}return r}let y=e=>e.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]);e.s(["X",0,g,"g",0,function(e,t,n){let a=e.length,i=e.filter(e=>1===e.itemVerdict).length,r=e.filter(e=>-1===e.itemVerdict).length,l=e.filter(e=>e.hit).length,s=e.filter(e=>0===e.itemVerdict).length,o=e=>-1!==e.itemVerdict&&!e.hit,d=e.filter(o).length,p={from:"",to:"",len:0},h="",c="",g=0,u=()=>{g>p.len&&(p={from:h,to:c,len:g}),h="",c="",g=0};for(let t of e)o(t)?(g||(h=t.ymd),c=t.ymd,g+=1):u();u();let m=[];m.push(`这 ${a} 天里，通书明写宜${t}的 ${i} 天`),r?m.push(`明写忌${t}的 ${r} 天不用`):m.push(`没有一天写忌${t}`),n&&m.push(l?`冲${n}的 ${l} 天也不动`:`都不冲${n}`),m.push(`两项都没提的 ${s} 天，属「不忌即可动」，动土仍以当日宜忌为准`);let b=e=>e.slice(5).replace("-","/");return m.push(`真正能连着动的是 ${d} 天${p.len?`，最长一段 ${b(p.from)}–${b(p.to)} 连 ${p.len} 天`:""}`),{total:a,yiDays:i,jiDays:r,chongDays:l,plainDays:s,movable:d,run:p,text:m.join("；")+"。"}},"b",0,f,"N",0,function(e){let{base:t,span:n,itemLabel:a,zodiac:i,rows:r,summary:l,best:s,second:o}=e,d=r.map(e=>{let t=e.ymd===s?"主选":e.ymd===o?"次选":-1===e.itemVerdict?"忌":e.hit?"冲":"",n=1===e.itemVerdict?"宜":-1===e.itemVerdict?"忌":"—";return`<tr class="${"主选"===t?"best":""}">
<td><b>${y(e.ymd.slice(5))}</b> ${y(e.weekday)}<br><span class="n">${y(e.lunar)} \xb7 ${y(e.dayGZ)}日</span></td>
<td>${y(e.zhiXing)}<br><span class="g">${y(e.shen.name)}\xb7${y(e.shen.luck)}</span></td>
<td>${y(e.xiu.name)}\xb7${y(e.xiu.luck)}<br><span class="g">吉时 ${e.goodHours}</span></td>
<td><span class="${e.hit?"bad":""}">${y(e.chong)}</span><br><span class="g">煞${y(e.sha)}</span></td>
<td class="${"宜"===n?"yi":"忌"===n?"bad":"g"}"><b>${n}</b></td>
<td><span class="g">宜</span> ${y(e.siteYes.length?e.siteYes.join("、"):"无")}<br><span class="bad">${y(e.siteNo.length?"忌 "+e.siteNo.join("、"):"")}</span></td>
<td><b>${e.score}</b></td>
<td>${y(t)}</td>
</tr>`}).join("");return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>装修排期 ${y(t)} 起 ${n} 天</title>
<style>
@page{size:A4;margin:12mm 10mm}
*{box-sizing:border-box}
body{margin:0 auto;max-width:703px;font-family:"Songti SC","STSong","SimSun",serif;color:#1a1a1a;font-size:12px;line-height:1.65}
h1{margin:0 0 3px;font-size:21px;letter-spacing:3px;text-align:center}
.sub{text-align:center;font-size:10px;color:#666;letter-spacing:1px;margin-bottom:8px}
.meta{display:flex;justify-content:space-between;font-size:10.5px;color:#444;border-top:1px solid #333;border-bottom:1px solid #333;padding:5px 0;margin-bottom:9px}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th,td{border:1px solid #999;padding:6px;vertical-align:top;font-weight:400;word-break:break-word}
thead th{background:#f2efe7;font-size:10.5px;text-align:center;letter-spacing:1px}
tbody td{font-size:10.5px}
tbody tr.best td{background:#fbf6e8}
.g{color:#555}
.n{display:block;font-size:9px;color:#777}
.yi{color:#2f6b38}
.bad{color:#8a2b2b}
.sum{border:1px solid #333;padding:7px 9px;font-size:11px;margin-top:9px;background:#faf8f3}
.foot{margin-top:8px;font-size:9.5px;color:#666;line-height:1.7}
</style></head><body>
<h1>装 修 排 期</h1>
<div class="sub">起 ${y(t)} \xb7 连续 ${n} 天 \xb7 事项「${y(a)}」${i?` \xb7 业主生肖 ${y(i)}`:""}</div>
<div class="meta"><span>本单按通书宜忌抄录，不由本站推演</span><span>生成于 ${y(new Date().toLocaleDateString("zh-CN"))}</span></div>
<table>
<thead><tr><th style="width:74px">日期</th><th style="width:74px">建除／值神</th><th style="width:70px">星宿／吉时</th><th style="width:76px">冲煞</th><th style="width:50px">${y(a)}</th><th>当日宜／忌工序</th><th style="width:38px">分</th><th style="width:40px">标</th></tr></thead>
<tbody>${d}</tbody>
</table>
<div class="sum">${y(l)}</div>
<div class="foot">分数只为排序：宜本事项 +2、忌 −3；不冲业户 +1、冲 −3；值神吉 +1、凶 −1；宿吉 +0.5、凶 −0.5；有吉时 +0.5。宜忌「—」表示通书两项都没提，不等于不吉。择日仍以现场条件、材料到场与工长排期为先。</div>
</body></html>`},"U",0,function(e,t,n){let a=[...e.filter(e=>-1!==e.itemVerdict&&!e.hit)].sort((e,t)=>t.score-e.score||t.itemVerdict-e.itemVerdict||(e.ymd<t.ymd?-1:1)),i=a[0],r=a[1],l=e.filter(e=>-1===e.itemVerdict),s=e.filter(e=>e.hit),o=[];if(o.push(`${e.length} 天里，通书宜${t}的有 ${e.filter(e=>1===e.itemVerdict).length} 天`),n&&o.push(`${s.length?`冲${n}的 ${s.length} 天先剔掉`:`都不冲${n}`}`),l.length&&o.push(`忌${t}的 ${l.length} 天不用`),i){let e=i.reasons.filter(e=>e.v>0).map(e=>e.t).join("、");o.push(`最优先 ${i.ymd}（分 ${i.score}${e?`，${e}`:""}）`),r&&o.push(`次选 ${r.ymd}（分 ${r.score}）`)}else o.push("这几天没有同时满足「宜本事项、不冲业户」的日子，建议放宽生肖或把起点往后挪");return{text:o.join("；")+"。",best:i?.ymd??"",second:r?.ymd??""}},"F",0,m,"l",0,b,"i",0,u,"c",0,function(e,t,n){let a=e=>e.slice(5).replace("-","/"),i=e.filter(e=>1===e.itemVerdict&&!e.hit);if(!i.length)return{best:"",bestYes:[],text:`这一段里没有明写宜${t}又不冲的日子，别硬用，把窗口往后挪一段。`};let r=[...i].sort((e,t)=>t.siteYes.length-e.siteYes.length||(e.ymd<t.ymd?-1:1)),l=r[0],s=r[1],o=i.filter(e=>e.ymd!==l.ymd&&e.ymd!==s?.ymd&&e.siteNo.length),d=[];if(d.push(`这一段最齐的是 ${a(l.ymd)}（${l.weekday}）：宜${l.siteYes.join("、")}，${l.siteYes.length} 项，且不冲${n||"业主生肖"}`),s&&d.push(`次之 ${a(s.ymd)}（宜 ${s.siteYes.length} 项${s.siteNo.length?`，但忌${s.siteNo.join("、")}`:""}）`),o.length){let e=o[0];d.push(`${a(e.ymd)} 也宜${t}，但当天忌${e.siteNo.join("、")}，那几项另挑日子`)}return d.push("开工按这个顺序挑，其余正日当替补；备选那几天只作「不忌」用"),{best:l.ymd,bestYes:l.siteYes,text:d.join("；")+"。"}},"x",0,function(e,t,n,a){return f(e,t,n,a)}],7349)},55744,e=>{"use strict";var t=e.i(49536);let n={甲:"木",乙:"木",丙:"火",丁:"火",戊:"土",己:"土",庚:"金",辛:"金",壬:"水",癸:"水"},a={子:"水",丑:"土",寅:"木",卯:"木",辰:"土",巳:"火",午:"火",未:"土",申:"金",酉:"金",戌:"土",亥:"水"},i={甲:!0,丙:!0,戊:!0,庚:!0,壬:!0,乙:!1,丁:!1,己:!1,辛:!1,癸:!1},r={木:"火",火:"土",土:"金",金:"水",水:"木"},l={木:"土",土:"水",水:"火",火:"金",金:"木"};function s(e,t){let a=n[e],s=n[t];if(!a||!s)return"";let o=i[e]===i[t];return a===s?o?"比肩":"劫财":r[a]===s?o?"食神":"伤官":l[a]===s?o?"偏财":"正财":l[s]===a?o?"七杀":"正官":r[s]===a?o?"偏印":"正印":""}let o={比肩:{group:"同类",text:"同我同阴阳。主自立、同辈、竞争中的并肩者；多则固执、分财。"},劫财:{group:"同类",text:"同我异阴阳。主争夺、合伙、破财；得力时是魄力，太过则耗财。"},食神:{group:"异类",text:"我生同阴阳。主才艺、口福、温和的产出；是「泄」的正路。"},伤官:{group:"异类",text:"我生异阴阳。主表达、锋芒、不服管；才气外露，也易伤人。"},偏财:{group:"异类",text:"我克同阴阳。主流动之财、父辈、意外得利；来得快也去得快。"},正财:{group:"异类",text:"我克异阴阳。主稳定收入、妻室、务实经营；宜守成。"},七杀:{group:"异类",text:"克我同阴阳。主压力、竞争、魄力；有制则成器，无制则伤身。"},正官:{group:"异类",text:"克我异阴阳。主名分、责任、规矩；宜体制内、宜守序。"},偏印:{group:"同类",text:"生我同阴阳。主偏门学问、思虑、宗教玄学；多则孤。"},正印:{group:"同类",text:"生我异阴阳。主学识、庇护、母系；得之为靠山。"}};e.s(["t",0,o,"$",0,function(e,i,r,l,o,d){let p=t.Solar.fromYmdHms(e,i,r,l,o,0),h=p.getLunar(),c=h.getEightChar(),g=[c.getYearGan(),c.getMonthGan(),c.getDayGan(),c.getTimeGan()],u=[c.getYearZhi(),c.getMonthZhi(),c.getDayZhi(),c.getTimeZhi()],m=[c.getYearShiShenGan(),c.getMonthShiShenGan(),c.getDayShiShenGan(),c.getTimeShiShenGan()],b=[c.getYearShiShenZhi(),c.getMonthShiShenZhi(),c.getDayShiShenZhi(),c.getTimeShiShenZhi()],f=[c.getYearHideGan(),c.getMonthHideGan(),c.getDayHideGan(),c.getTimeHideGan()],y=[c.getYearNaYin(),c.getMonthNaYin(),c.getDayNaYin(),c.getTimeNaYin()],x=[c.getYearDiShi(),c.getMonthDiShi(),c.getDayDiShi(),c.getTimeDiShi()],$=["年柱","月柱","日柱","时柱"].map((e,t)=>({label:e,gan:g[t],zhi:u[t],ganShiShen:m[t],zhiShiShen:b[t]||[],hideGan:f[t]||[],naYin:y[t],diShi:x[t]})),k={木:0,火:0,土:0,金:0,水:0};g.forEach(e=>{n[e]&&(k[n[e]]+=1)}),u.forEach(e=>{a[e]&&(k[a[e]]+=1)});let w=c.getYun(d),S=w.getStartSolar().toYmd(),v=`出生后 ${w.getStartYear()} 年 ${w.getStartMonth()} 个月 ${w.getStartDay()} 天起运，${S} 交运`,z=w.getDaYun().slice(1,10).map(e=>({ganZhi:e.getGanZhi(),startAge:e.getStartAge(),endAge:e.getEndAge(),startYear:e.getStartYear(),endYear:e.getEndYear(),ganShiShen:s(c.getDayGan(),e.getGanZhi()[0])}));return{solarText:p.toYmdHms(),lunarText:`${h.getYearInChinese()}年${h.getMonthInChinese()}月${h.getDayInChinese()} ${c.getTime()}时`,pillars:$,dayMaster:c.getDayGan(),dayElement:n[c.getDayGan()],wuxing:k,mingGong:c.getMingGong(),shenGong:c.getShenGong(),taiYuan:c.getTaiYuan(),forward:w.isForward(),startSolar:S,startText:v,daYun:z}},"L",0,function(e,t=new Date){let i,r={木:0,火:0,土:0,金:0,水:0};e.pillars.forEach(e=>{let t=n[e.gan],i=a[e.zhi];t&&(r[t]+=1),i&&(r[i]+=1)});let l=Object.keys(r).filter(e=>0===r[e]),d=0,p=0;e.pillars.forEach((e,t)=>{let n="日柱"===e.label?"":e.ganShiShen,a=[];n&&a.push(n),e.zhiShiShen.forEach(e=>a.push(e));let i=1===t?2:1;a.forEach(e=>{let t=o[e];if(!t)return;let a=n&&e===n?i:1;"同类"===t.group?d+=a:p+=a})});let h=d+p||1,c=d/h,g=c>=.55?"偏强":c<=.42?"偏弱":"中和",u=`按八字的同类（比肩、劫财、正印、偏印）与异类（食神、伤官、正财、偏财、正官、七杀）计分，同类 ${d}、异类 ${p}，日主${g}。这是扶抑法的粗算：月令、通根、透干、合化都会改动结论，真正定旺衰要落到月支与全盘。`,m=e.pillars.map(e=>({pillar:e.label,gan:e.gan,god:"日柱"===e.label?"日主":e.ganShiShen,meaning:"日柱"===e.label?"日干即我，全盘以它为轴。":o[e.ganShiShen]?.text??""})),b=t.getFullYear(),f=b-(Number(e.solarText.slice(0,4))+1)+1,y=e.daYun.find(e=>f>=e.startAge&&f<=e.endAge),x="甲乙丙丁戊己庚辛壬癸"[(i=((b-4)%60+60)%60)%10]+"子丑寅卯辰巳午未申酉戌亥"[i%12];return{counts:r,missing:l,sameScore:d,otherScore:p,level:g,levelText:u,yongText:"偏强"===g?"日主偏强，扶抑取「泄、耗、制」：以食伤泄其气、以财耗其力、以官杀制其身。喜见财官食伤有力，忌比劫印星再叠。":"偏弱"===g?"日主偏弱，扶抑取「生、扶」：以印星生身、以比劫帮身。喜见印比得地，忌财官食伤太过。":"日主强弱居中，扶抑之说不够用，要看月令格局与调候（寒暖燥湿）：该暖的取火、该润的取水，比单纯补缺更要紧。",tenGodRows:m,currentYun:y?{...y,age:f}:void 0,liuNian:x?{year:b,ganZhi:x,god:s(e.dayMaster,x[0])}:void 0}},"U",0,s])},27008,e=>{"use strict";var t=e.i(7349),n=e.i(49101),a=e.i(79051),i=e.i(20180);let r=e=>e?e.slice(5).replace("-","/"):"";function l(e){return e.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e])}e.s(["g",0,function(e,t){let n=t?.owner?.trim()||"____________",s=e.plan.find(t=>t.ymd===e.pick.best),o=s?`${s.ymd}（${s.weekday}）农历${s.lunar} ${s.dayGZ}日 \xb7 ${s.shen.name}\xb7${s.shen.luck} \xb7 ${s.zhiXing}`:"这一段里没有明写宜"+e.item+"又不冲的日子",d=s?s.siteYes:[],p=s?s.siteNo:[],h=s?(0,a.r)(s.ymd):"",c=e.nodes.map(e=>{let t=[0,1,2].map(t=>{let n=e.days[t];return n?`<td><b>${l(r(n.ymd))}</b> ${l(n.weekday)}<span class="g">${l(n.dayGZ)} \xb7 ${l(n.tianShen)}${l(n.luck)}</span><span class="s">冲${l(n.chongZodiac)}</span></td>`:'<td class="none">—</td>'}).join("");return`<tr><th>${l(e.key)}<span class="n">${l(e.note)}</span></th>${t}</tr>`}).join(""),g=e.plan.filter(t=>1===t.itemVerdict&&!t.hit&&t.ymd!==e.pick.best).sort((e,t)=>Number("吉"===t.shen.luck)-Number("吉"===e.shen.luck)||t.siteYes.length-e.siteYes.length).slice(0,3).map(e=>`${r(e.ymd)}（宜 ${e.siteYes.length} 项${"凶"===e.shen.luck?` \xb7 ${e.shen.name}凶`:""}）`).join("、"),u="";"凶"===e.pick.godLuck?u=`本段没有值神吉的黄道日，只能退用上面这天（值神${e.pick.shen}），纸上如实标出，不算黄道吉日。`:e.pick.fullest&&e.pick.fullest!==e.pick.best&&(u=`段里工序最齐的是 ${r(e.pick.fullest)}（宜 ${e.pick.fullestYes} 项），但当天值神${e.pick.fullestShen}，按「值神吉优先」没选它；不在意值神的可改用那天。`);let m=(0,i.K)(e.yong),b=(0,i.M)(e.yong);return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>客户开工单 ${l(e.base)}</title>
<style>
@page{size:A4;margin:11mm 10mm}
*{box-sizing:border-box}
body{margin:0 auto;max-width:703px;font-family:"Songti SC","STSong","SimSun",serif;color:#1a1a1a;font-size:12.6px;line-height:1.74}
h1{margin:0;font-size:22px;letter-spacing:4px;text-align:center}
.sub{text-align:center;font-size:10.2px;color:#666;letter-spacing:1px;margin:3px 0 9px}
.meta{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:3px 16px;font-size:10.8px;color:#333;border-top:1px solid #333;border-bottom:1px solid #333;padding:4px 0;margin-bottom:8px}
.owner b{border-bottom:1px solid #999;display:inline-block;min-width:78px;text-align:center;font-weight:400}
.best{border:1.4px solid #b8922a;background:#fbf7ea;padding:10px 11px;margin-bottom:8px}
.best .h{font-size:10px;letter-spacing:2px;color:#8a6a1f}
.best .d{font-size:17.5px;font-weight:700;letter-spacing:.5px;margin:2px 0 3px}
.best .l{font-size:11.4px;color:#333;line-height:1.7}
.best .y{color:#8a2b2b}
.best .t{color:#3f5a72}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th,td{border:1px solid #999;padding:6.6px 6px;vertical-align:top;font-weight:400;word-break:break-word}
thead th{background:#f2efe7;font-size:10.8px;text-align:center;letter-spacing:1px}
thead th:first-child{width:88px}
tbody th{background:#faf8f3;font-size:12.8px;font-weight:600;letter-spacing:2px;text-align:center;padding:4px 3px}
tbody td{font-size:10.9px;line-height:1.62}
.g{display:block;font-size:9.8px;color:#555}
.s{display:block;font-size:9.4px;color:#8a6a1f}
.n{display:block;font-size:9.2px;color:#777;font-weight:400;letter-spacing:0;margin-top:1px}
.none{color:#999;text-align:center}
.win{margin-top:9px;font-size:10.9px;color:#333;line-height:1.7;border-left:2.5px solid #b8922a;padding:1px 0 1px 7px}
.win b{color:#1a1a1a}
.notes{margin-top:9px;font-size:10.2px;color:#555;line-height:1.78}
.notes b{color:#1a1a1a}
.sign{margin-top:26px;display:flex;justify-content:space-between;font-size:10.8px;color:#333;border-top:1px solid #bbb;padding-top:6px}
</style></head><body>
<h1>客户开工单</h1>
<div class="sub">宜忌照抄通书表 \xb7 冲业主生肖一律剔除 \xb7 建议开工与六节点都按值神吉优先</div>
<div class="meta owner">
<span>业主：<b>${l(n)}</b></span>
<span>业主生肖：${l(e.zodiac||"未填（未做避冲）")}</span>
<span>起算日：${l(e.base)}</span>
<span>事项：${l(e.itemLabel)}</span>
<span>六节点往后 ${e.nodeSpan} 天取候选</span>
${m?`<span>${m}</span>`:""}
</div>

<div class="best">
<div class="h">建 议 开 工</div>
<div class="d">${l(o)}</div>
<div class="l">${d.length?`宜 <b>${l(d.join("、"))}</b>（${d.length} 项）`:"通书当天未写这件工序，只作「不忌即可动」用"}${p.length?`；当天忌 <span class="y">${l(p.join("、"))}</span>，这几道工序另挑日子`:"；当天没有写忌开工的工序"}${e.zodiac?`；不冲${l(e.zodiac)}`:""}</div>
${h?`<div class="l t">吉时：${l(h)}</div>`:""}
${g?`<div class="l">同日段替补：${l(g)}</div>`:""}
${u?`<div class="l y">${l(u)}</div>`:""}
</div>

<table>
<thead><tr><th>节点</th><th>首选</th><th>次选</th><th>备选</th></tr></thead>
<tbody>${c}</tbody>
</table>

<div class="win">段内窗口：<b>${l(r(e.plan[0]?.ymd??e.base))}–${l(r(e.plan[e.plan.length-1]?.ymd??e.base))}</b> 共 ${e.audit.total} 天，其中通书明写宜${l(e.item)} <b>${e.audit.yiDays}</b> 天、写忌 <b>${e.audit.jiDays}</b> 天、冲${l(e.zodiac||"生肖")} <b>${e.audit.chongDays}</b> 天；不忌不冲能连着动 <b>${e.audit.movable}</b> 天${e.audit.run.len?`，最长一段 ${l(r(e.audit.run.from))}–${l(r(e.audit.run.to))} 连 ${e.audit.run.len} 天`:"，这一段里没有能连着动的"}。</div>

<div class="notes">
${b}<b>避冲：</b>日支与业主动物生肖相隔六位即「冲」，通书虽写「宜」也不用。家中常住的老人生肖最好一并避开，本单只按一位生肖排。<br>
<b>替补：</b>首选日与厂家送货、物业报备冲突就顺次用次选、备选，不必回头重排；三格都空说明这 90 天里没合适的日子，放宽生肖或整体后挪。<br>
<b>吉时：</b>「吉时」取通书标吉的时辰，并优先取时白一白／六白／八白（三白）入中的那两个，动工当天照此进场即可。<br>
<b>免责：</b>择日只管日子，不管安全；承重结构、燃气电路的拆改以规范与鉴定为准。
</div>

<div class="sign"><span>排单日：${l(e.base)}</span><span>业主签字：____________</span><span>工长签字：____________</span></div>
</body></html>`},"Z",0,function(e){let{base:a,item:r,itemLabel:l}=e,s=e.zodiac??"",o=e.span??7,d=e.nodeSpan??90,p=(0,t.b)(a,o,r,s),h=(0,t.g)(p,r,s),c=(0,i.d)(e.birth);return{base:a,item:r,itemLabel:l,zodiac:s,plan:p,audit:h,pick:function(e,n,a=""){let i=(0,t.c)(e,n,a),r=e.filter(e=>1===e.itemVerdict&&!e.hit),l=r.filter(e=>"吉"===e.shen.luck),s=[...l.length?l:r].sort((e,t)=>t.siteYes.length-e.siteYes.length||(e.ymd<t.ymd?-1:1)),o=s[0]?.ymd??i.best,d=e.find(e=>e.ymd===o),p=s.find(e=>e.ymd!==o),h=e.find(e=>e.ymd===i.best);return{best:o,bestYes:d?d.siteYes:i.bestYes,second:p?.ymd??"",text:i.text,shen:d?`${d.shen.name}\xb7${d.shen.luck}`:"",godLuck:d?.shen.luck??"",fullest:i.best,fullestYes:h?h.siteYes.length:0,fullestShen:h?`${h.shen.name}\xb7${h.shen.luck}`:""}}(p,r,s),nodes:(0,n.m)(a,s||void 0,e.per??3,d),nodeSpan:d,avoided:!!s,yong:c}}])},63916,9056,e=>{"use strict";var t=e.i(67202),n=e.i(79051),a=e.i(20180);let i={jiaju:{title:"家装工期择日表",subtitle:"开工 → 拆改 → 水电 → 泥瓦 → 木作 → 安门 → 安床 → 入宅 · 一条日期链交工长",nodes:[{key:"开工",item:"修造",gap:0,days:1,note:"交底、放线、成品保护"},{key:"拆改",item:"动土",gap:2,days:3,note:"砸墙、开槽、破地面"},{key:"水电",item:"修造",gap:5,days:8,note:"水电开槽布管、打压"},{key:"泥瓦",item:"修造",gap:11,days:12,note:"砌筑、防水、贴砖"},{key:"木作",item:"修造",gap:17,days:10,note:"吊顶、柜体、门套基层"},{key:"安门",item:"安门",gap:15,days:2,note:"入户门、房门、门套"},{key:"安床",item:"安床",gap:10,days:1,note:"主卧床位落定"},{key:"入宅",item:"入宅",gap:10,days:1,note:"搬家进宅、开火"}],gapNote:"间隔是「距上一道工序的最少天数」，取家装常规节奏：拆改在开工后 2 天，水电在拆改后 5 天，泥瓦在水电后 11 天，木作在泥瓦后 17 天，安门在木作后 15 天，安床在安门后 10 天，入宅在安床后 10 天。这是施工组织，不是命理；赶工可压缩，但不能把顺序颠倒。",tips:[]},shilao:{title:"适老化改造工期择日表",subtitle:"开工 → 拆除 → 水电 → 防水地面 → 卫浴 → 扶手坡道 → 门洞 → 交接入住 · 一页交工长与家属",nodes:[{key:"开工",item:"修造",gap:0,days:1,note:"交底、量尺寸、做保护",tip:"先定扶手位置与高度，再定插座与夜灯点位"},{key:"拆除",item:"动土",gap:2,days:3,note:"拆旧洁具、门槛、浴缸",tip:"拆前关水关电，旧管拍照留档"},{key:"水电",item:"修造",gap:5,days:6,note:"改管、加夜灯与开关",tip:"开关降到 900–1000mm，双控加床头与门口"},{key:"防水地面",item:"修造",gap:6,days:6,note:"防水、找平、防滑砖",tip:"地面找坡向地漏，防滑等级 R10 以上"},{key:"卫浴安装",item:"修造",gap:7,days:4,note:"坐便、淋浴椅、地漏",tip:"坐便器加高或加增高器，旁留 700mm 上翻扶手"},{key:"扶手坡道",item:"修造",gap:4,days:2,note:"过道扶手、坡道、门槛",tip:"扶手高 850–900mm，坡道坡度按 1:12 控，门槛高差 ≤15mm"},{key:"门洞改造",item:"安门",gap:6,days:2,note:"换门、扩门洞、去门槛",tip:"门洞净宽按 800mm 以上留，推拉门优于平开门"},{key:"交接入住",item:"入宅",gap:5,days:1,note:"试住、验收、交接",tip:"夜间走一遍全程，确认无绊脚、无眩光"}],gapNote:"间隔是「距上一道工序的最少天数」，取适老改造的实际节奏：拆除在开工后 2 天，水电在拆除后 5 天，防水地面在水电后 6 天（等打压验收），卫浴安装在地面后 7 天（等防水闭水与砖缝干透），扶手坡道在卫浴后 4 天，门洞在扶手后 6 天，交接入住在门洞后 5 天。赶工可压缩，但防水闭水、砖缝干透这两段不能省。",tips:["扶手：过道与卫生间常用高度 850–900mm，坐便器旁另加 700mm 上翻扶手；安装前必须确认墙体是承重墙或已做基层加固，空心砖墙要加穿墙螺栓或衬板。","地面：卫生间、过道做防滑砖（R10 以上），找坡向地漏；门槛高差压到 15mm 以内并做斜面，不设门槛石。","门洞：净宽一般按 800mm 以上留，用轮椅的按 900mm 留并去门槛做全平；推拉门优于平开门，门把手换压把式，不用球形锁。","照明：夜间路线（床—过道—卫生间）加人体感应夜灯，色温 3000K 左右，避免直射眩光。","以上为常用做法，具体尺寸与材料以 GB 50763《无障碍设计规范》和厂家说明为准；本表只管日子与工序顺序。"]}};function r(e){return new Date(`${e}T00:00:00+08:00`)}function l(e,t){return Math.round((r(t).getTime()-r(e).getTime())/864e5)}let s=["破","危","闭"];function o(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}e.s(["l",0,function(e){let{startYmd:a,zodiac:o="",span:d=200,preset:p="jiaju"}=e,h=i[p].nodes,c=[],g=[],u=a;for(let e of h){let i,p=0===c.length?a:function(e,t){var n;return n=new Date(r(e).getTime()+864e5*t),`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}(u,Math.max(1,e.gap)),h=p>a?p:a,m=(0,t.x)(h,e.item,d,14,o||void 0,!0).filter(e=>e.ymd>=h),b=m.filter(e=>{var t;return t=e.zhiXing,!s.includes(t)}),f=[];if(b.length>0){let e=m.length>0?l(m[0].ymd,b[0].ymd):0;(0===m.length||e<=5)&&(i=b[0],f=b.slice(1,3))}if(!i&&m.length>0&&(i=m[0],f=m.slice(1,3)),!i){g.push(e.key);continue}let y=(0,n.M)(i.ymd);c.push({node:e,main:i,alts:f,relDays:l(a,i.ymd),hours:y.hours,avoid:y.avoid}),u=i.ymd}let m=c.length?l(a,c[c.length-1].main.ymd):0;for(let e=0;e<c.length-1;e++){let t=c[e+1].main.ymd;c[e].alts=c[e].alts.filter(e=>e.ymd<t)}return{startYmd:a,zodiac:o,preset:p,picks:c,missing:g,totalDays:m}},"T",0,function(e,t){let n=e.picks.map((t,n)=>{let a;return`<tr>
    <td class="c idx">${n+1}</td>
    <th>${o(t.node.key)}<span class="n">${o(t.node.note)}</span>${t.node.tip?`<span class="tip">${o(t.node.tip)}</span>`:""}</th>
    <td class="c d"><b>${o(t.main.ymd)}</b><br><span class="s">${o(t.main.weekday)} \xb7 ${o(t.main.dayGZ)}日 \xb7 ${(a=t.main.zhiXing)?`<em class="zx${["破","危","闭"].includes(a)?" bad":""}">${o(a)}</em>`:""}</span><br><span class="s">开工后第 ${o(t.relDays)||"0"} 天</span>${n>0&&l(e.picks[n-1].main.ymd,t.main.ymd)>t.node.gap+10?`<span class="warn">吉日稀疏，间隔 ${o(l(e.picks[n-1].main.ymd,t.main.ymd))} 天（常规 ${o(t.node.gap)} 天）</span>`:""}</td>
    <td class="c">${t.alts.length?t.alts.map(e=>`${o(e.ymd.slice(5))}<span class="s">${o(e.weekday)}</span>`).join("<br>"):'<span class="s">—</span>'}</td>
    <td class="c h">${o(t.hours)}</td>
    <td class="c a">${o(t.avoid)}</td>
    <td class="c">${o(t.node.days)} 天</td>
  </tr>`}).join("");return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${o(i[e.preset].title)} ${o(e.startYmd)}</title>
<style>
@page{size:A4;margin:12mm 10mm}
*{box-sizing:border-box}
body{margin:0 auto;max-width:703px;font-family:"Songti SC","STSong","SimSun",serif;color:#1a1a1a;font-size:10.8px;line-height:1.45}
h1{margin:0 0 3px;font-size:21px;letter-spacing:3px;text-align:center}
.sub{text-align:center;font-size:10px;color:#666;letter-spacing:1px;margin-bottom:8px}
.meta{display:flex;flex-wrap:wrap;gap:3px 14px;font-size:10px;color:#444;border-top:1px solid #333;border-bottom:1px solid #333;padding:5px 0;margin-bottom:9px}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th,td{border:1px solid #999;padding:3.7px 5px;font-weight:400;vertical-align:top;word-break:break-word}
thead th{background:#f2efe7;font-size:10px;text-align:center;line-height:1.35;letter-spacing:0.5px}
tbody th{background:#faf8f3;font-size:12.5px;font-weight:600;letter-spacing:2px;text-align:center}
td.c{text-align:center;font-size:10.5px}
td.idx{font-size:10px;color:#777}
td.d b{font-size:12px}
td.h{color:#3f5a72}
td.a{color:#8a2b2b;font-size:9.8px}
.s{display:block;font-size:9px;color:#777}
.warn{display:block;font-size:8.6px;color:#8a2b2b;line-height:1.4;margin-top:1px}
.zx{font-style:normal}
.zx.bad{color:#a32222;font-weight:700}
.n{display:block;font-size:9px;color:#777;font-weight:400;letter-spacing:0;margin-top:2px}
.tip{display:block;font-size:8.8px;color:#3f5a72;font-weight:400;letter-spacing:0;margin-top:2px;line-height:1.45}
.sum{margin-top:6px;font-size:10px;line-height:1.6}
.tips{margin-top:5px;font-size:8.9px;color:#444;line-height:1.5}
.tips b{color:#1a1a1a;font-size:9.6px}
.tips ul{margin:2px 0 0;padding-left:14px}
.tips li{margin:1px 0}
.notes{margin-top:6px;font-size:8.9px;color:#555;line-height:1.52}
.notes b{color:#1a1a1a}
.sign{margin-top:6px;display:flex;justify-content:space-between;font-size:10.5px;color:#333}
</style></head><body>
<h1>${o(i[e.preset].title)}</h1>
<div class="sub">${o(i[e.preset].subtitle)}</div>
<div class="meta">
  <span>起算（开工）日：${o(e.startYmd)}</span>
  <span>业主生肖：${o(e.zodiac||"未填（未做避冲）")}</span>
  <span>总工期：${o(e.totalDays||"—")} 天（至入宅）</span>
  <span>日历工期：${o(e.picks.reduce((e,t)=>e+t.node.days,0))} 天（不含等料）</span>
  ${(0,a.K)(t)}
</div>
<table>
<thead><tr>
  <th style="width:3.5%">#</th>
  <th style="width:17%">工序</th>
  <th style="width:19%">落地日</th>
  <th style="width:13%">顺延备选</th>
  <th style="width:21%">吉时</th>
  <th style="width:15.5%">当日忌动方</th>
  <th style="width:11%">占工期</th>
</tr></thead>
<tbody>${n}</tbody>
</table>
<div class="sum">
<b>排工口径：</b>第一行日期就是开工日；后面每一道都是「不早于上一道、且不早于常规间隔」的第一个黄道吉日，所以日期只会往后推，不会倒序。厂家排产、物业报备、天气动不了的时候，用同行的「顺延备选」往后挪，不必回头重排整条链。
</div>
${i[e.preset].tips.length?`<div class="tips"><b>本类项目的工艺要点（非命理，属规范与做法）：</b><ul>${i[e.preset].tips.map(e=>`<li>${o(e)}</li>`).join("")}</ul></div>`:""}
<div class="notes">
${(0,a.M)(t)}<b>日子：</b>宜忌取通书表，事项分别按「修造／动土／安门／安床／入宅」查；只收值神为吉的黄道日，值神凶的日子通书虽写「宜」也不进表。<br>
<b>建除：</b>日期后面那个单字是建除十二神（建满平定执成开为吉，除平收居中，破危闭为凶）。排日子时遇到破／危／闭会往后让，<b>但最多让 5 天</b>——再往后整条链会被拖两三周，工长按这个日期没法排料；让不过 5 天就按原黄道日走，把那个字标成<span style="color:#a32222;font-weight:700">红字</span>，等于这张表在替师傅说「这一天建除不美，可挪就挪，不能挪按施工节奏走」。<br>
<b>日序：</b>四道筛依次是「通书宜此事 → 值神为黄道吉 → 不冲业主生肖 → 建除不落破危闭（限 5 天内让）」，取筛后最早的一天，所以日期只会往后推，不会倒序。<br>
<b>避冲：</b>日支与业主生肖相隔六位即「冲」，通书虽写「宜」亦不用。家里常住的长辈、夫妻最好一并避开，本表只按一位生肖排。<br>
<b>间隔：</b>${o(i[e.preset].gapNote)}<br>
<b>吉时与方位：</b>吉时取「通书吉 \xd7 时白三白」；忌动方按当日日白，五黄所到不动土打孔，二黑所到不安床。木作、油漆类工序不受五黄限制，按当日的「只做安装」处理。<br>
<b>免责：</b>结构拆改、燃气电路以规范与鉴定为准；本表只管日子与顺序，不管施工安全与材料周期。
</div>
<div class="sign"><span>设计师：____________</span><span>工长确认：____________</span><span>业主：____________</span></div>
</body></html>`}],63916);var d=e.i(7349);let p=e=>e.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]),h=e=>e.slice(5).replace("-","/");e.s(["f",0,function(e){let{base:t,item:n,itemLabel:i,zodiac:r,rows:l,yong:s}=e,o=l[l.length-1]?.ymd??t,c=l.filter(e=>1===e.itemVerdict&&!e.hit),g=l.filter(e=>0===e.itemVerdict&&!e.hit),u=l.filter(e=>!(-1!==e.itemVerdict&&!e.hit)),m=(e,t,n,a)=>n.length?`<h2>${p(e)}<span class="h">${p(t)}</span></h2>
<table><thead><tr><th style="width:78px">日期</th><th style="width:96px">干支／建除\xb7值神</th><th style="width:46px">${p(i)}</th><th>当日宜／忌工序</th><th style="width:48px">冲煞</th></tr></thead>
<tbody>${n.map(e=>{let t;return t="正"===a?"宜":"备"===a?"未提":e.hit&&1===e.itemVerdict?"宜·冲":"忌",`<tr class="${"正"===a?"r":"备"===a?"a":"b"}">
<td><b>${p(h(e.ymd))}</b> ${p(e.weekday)}<br><span class="n">农历${p(e.lunar)}</span></td>
<td>${p(e.dayGZ)}日<br><span class="n">${p(e.zhiXing)} \xb7 ${p(e.shen.name)}${p(e.shen.luck)}</span></td>
<td class="c">${t}</td>
<td><span class="g">${p(e.siteYes.length?e.siteYes.join("、"):"无")}</span>${e.siteNo.length?`<br><span class="bad">忌 ${p(e.siteNo.join("、"))}</span>`:""}</td>
<td class="c${e.hit?" bad":""}">${e.hit?`冲${p(r)}`:"—"}</td>
</tr>`}).join("")}</tbody></table>`:`<h2>${p(e)}<span class="h">${p(t)}</span></h2><p class="none">这一段里没有。</p>`,b=`窗口 ${h(t)}–${h(o)}，共 ${l.length} 天：明写宜${n}且不冲${r||"生肖"}的 ${c.length} 天，可作正日；没写忌、也没写宜的 ${g.length} 天，作备选；明写忌或冲${r||"生肖"}的 ${u.length} 天，不动。`,f=(0,d.c)(l,n,r);return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>开工窗口单 ${p(t)} 起 ${l.length} 天</title>
<style>
@page{size:A4;margin:12mm 11mm}
*{box-sizing:border-box}
body{margin:0 auto;max-width:703px;font-family:"Songti SC","STSong","SimSun",serif;color:#1a1a1a;font-size:12px;line-height:1.62}
h1{margin:0 0 2px;font-size:20px;letter-spacing:4px;text-align:center}
.sub{text-align:center;font-size:10px;color:#666;letter-spacing:1px;margin-bottom:7px}
.meta{display:flex;justify-content:space-between;font-size:10px;color:#444;border-top:1px solid #333;border-bottom:1px solid #333;padding:4px 0;margin-bottom:8px}
h2{margin:10px 0 4px;font-size:12.5px;letter-spacing:2px;font-weight:600}
h2 .h{margin-left:8px;font-size:9.5px;color:#777;letter-spacing:0;font-weight:400}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th,td{border:1px solid #999;padding:4px 5px;vertical-align:top;font-weight:400;word-break:break-word;font-size:10px}
thead th{background:#f2efe7;font-size:9.5px;text-align:center;letter-spacing:.5px}
td.c{text-align:center}
tr.r td{background:#fbf6e8}
tr.r td:nth-child(3){color:#7a5c12;font-weight:600}
tr.a td:nth-child(3){color:#555}
tr.b td{background:#faf0ee;color:#7d4a42}
.g{color:#444}
.n{display:block;font-size:8.6px;color:#777}
.bad{color:#8a2b2b}
.none{font-size:10px;color:#777;margin:2px 0 8px}
.pick{border:1px solid #b8922a;background:#fdf9ee;padding:6px 9px;font-size:10.5px;line-height:1.7;margin-bottom:4px}
.pick b{color:#7a5c12;margin-right:8px;letter-spacing:1px}
.sum{border:1px solid #333;padding:6px 9px;font-size:10.5px;margin-top:10px;background:#faf8f3}
.foot{margin-top:7px;font-size:9px;color:#666;line-height:1.65}
.sign{margin-top:14px;font-size:10px;color:#444;display:flex;justify-content:space-between}
</style></head><body>
<h1>开 工 窗 口 单</h1>
<div class="sub">${p(t)} 起 \xb7 连续 ${l.length} 天 \xb7 事项「${p(i)}」${r?` \xb7 业主生肖 ${p(r)}`:""}</div>
<div class="meta"><span>宜忌照抄通书，不由本站推演；档位只为排序</span><span>生成于 ${p(new Date().toLocaleDateString("zh-CN"))}</span>${(0,a.K)(s)}</div>
<div class="pick"><b>先看这一句</b>${p(f.text)}</div>
${m("正 日","通书明写宜本事项，且不冲业主生肖——这一天动土最站得住",c,"正")}
${m("备 选","没写宜也没写忌：按「不忌即可动」用，动土那天仍看当日宜忌",g,"备")}
${m("不 动","明写忌本事项，或冲业主生肖",u,"止")}
<div class="sum">${p(b)}</div>
<div class="foot">${(0,a.M)(s)}档位说明：正日＝明写宜${p(n)}且不冲${p(r||"生肖")}；备选＝两项都没提；不动＝明写忌或冲。窗口本身是「不忌${p(n)}且不冲${p(r||"生肖")}」的日历日连排，能连着动不等于成套吉日。宜忌取自通书表，本站不另推演；现场以材料到场、工人排期、天气为先，吉日只是把不合适的先剔掉。</div>
<div class="sign"><span>业主确认：＿＿＿＿＿＿</span><span>日期：＿＿＿＿＿＿</span><span>讲解：＿＿＿＿＿＿</span></div>
</body></html>`}],9056)},67202,e=>{"use strict";var t=e.i(49536);let n=["周日","周一","周二","周三","周四","周五","周六"];function a(e){return String(e).padStart(2,"0")}function i(e,t,n){return`${e}-${a(t)}-${a(n)}`}function r(e){if(!e)return null;let t=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(e.trim());if(!t)return null;let n=Number(t[1]),a=Number(t[2]),i=Number(t[3]);if(n<1900||n>2100||a<1||a>12||i<1||i>31)return null;let r=new Date(Date.UTC(n,a-1,i));return r.getUTCFullYear()!==n||r.getUTCMonth()!==a-1||r.getUTCDate()!==i?null:{y:n,m:a,d:i}}let l=["23:00–00:59","01:00–02:59","03:00–04:59","05:00–06:59","07:00–08:59","09:00–10:59","11:00–12:59","13:00–14:59","15:00–16:59","17:00–18:59","19:00–20:59","21:00–22:59"],s=["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"],o=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];function d(e){let t=o.indexOf(e);return t<0?"":s[(t+6)%12]??""}function p(e){let t=/冲([鼠牛虎兔龙蛇马羊猴鸡狗猪])/.exec(e);return t?t[1]:""}let h=[{key:"开工",label:"装修开工",terms:["修造","起基","竖柱","上梁","架马","开柱眼"]},{key:"拆改",label:"拆改破土",terms:["拆卸","破土","动土","开渠","穿井","平治道涂"]},{key:"安门",label:"安门装门",terms:["安门","修门","塞穴"]},{key:"安床",label:"安床",terms:["安床"]},{key:"搬家",label:"入宅搬家",terms:["入宅","移徙","分居","安香","出火","谢土"]},{key:"开市",label:"开市开业",terms:["开市","立券","交易","纳财","挂匾"]}],c=Array.from(new Set(h.flatMap(e=>e.terms))),g={DONG_ZHI:"冬至",XIAO_HAN:"小寒",DA_HAN:"大寒",LI_CHUN:"立春",YU_SHUI:"雨水",JING_ZHE:"惊蛰",CHUN_FEN:"春分",QING_MING:"清明",GU_YU:"谷雨",LI_XIA:"立夏",XIAO_MAN:"小满",MANG_ZHONG:"芒种",XIA_ZHI:"夏至",XIAO_SHU:"小暑",DA_SHU:"大暑",LI_QIU:"立秋",CHU_SHU:"处暑",BAI_LU:"白露",QIU_FEN:"秋分",HAN_LU:"寒露",SHUANG_JIANG:"霜降",LI_DONG:"立冬",XIAO_XUE:"小雪",DA_XUE:"大雪"},u=["小寒","大寒","立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至"];function m(e){let n=t.Solar.fromYmd(e,6,15).getLunar(),a=n.getJieQiTable?.()??{},i=new Map;for(let[t,n]of Object.entries(a)){let a=g[t]??t;if(!u.includes(a))continue;let r=n.toYmd();r.startsWith(String(e))&&(i.has(a)||i.set(a,r))}return u.filter(e=>i.has(e)).map(e=>({name:e,ymd:i.get(e)}))}e.s(["V",0,[{key:"修造",label:"装修 / 开工",hint:"通书作「修造」，动土另算"},{key:"动土",label:"动土 / 破土",hint:"挖土、拆改"},{key:"拆卸",label:"拆卸 / 拆旧",hint:"通书作「拆卸」"},{key:"安门",label:"安门 / 装门",hint:"通书作「安门」，含入户门、房门"},{key:"安床",label:"安床",hint:"通书作「安床」"},{key:"入宅",label:"入宅 / 搬家",hint:"通书作「入宅」"},{key:"嫁娶",label:"嫁娶",hint:"通书作「嫁娶」"},{key:"开市",label:"开市 / 开业",hint:"通书作「开市」"},{key:"出行",label:"出行",hint:"远行、出差"},{key:"安葬",label:"安葬",hint:"通书作「安葬」"},{key:"祭祀",label:"祭祀 / 祈福",hint:"通书作「祭祀」"},{key:"纳财",label:"纳财 / 收款",hint:"通书作「纳财」"},{key:"立券",label:"立券 / 签约",hint:"通书作「立券」"}],"C",0,s,"Y",0,d,"y",0,p,"x",0,function(e,a,l=60,s=8,o,h=!1){let c=r(e);if(!c)return[];let g=new Date(`${i(c.y,c.m,c.d)}T00:00:00+08:00`),u=[];for(let e=0;e<l&&u.length<s;e++){let i=new Date(g.getTime()+864e5*e),r=t.Solar.fromYmd(i.getFullYear(),i.getMonth()+1,i.getDate()),l=r.getLunar(),s=l.getDayYi();if(!s.includes(a))continue;let c=String(l.getDayChongDesc?.()??""),m=p(c)||d(String(l.getDayZhi?.()??""));if(o&&m===o)continue;let b=l.getDayTianShenLuck();h&&"吉"!==b||u.push({ymd:r.toYmd(),weekday:n[r.getWeek()]??"",lunar:`${l.getMonthInChinese()}月${l.getDayInChinese()}`,dayGZ:l.getDayInGanZhi(),tianShen:l.getDayTianShen(),luck:l.getDayTianShenLuck(),zhiXing:l.getZhiXing(),yi:s,chong:c,sha:String(l.getDaySha?.()??""),chongZodiac:m})}return u},"u",0,function(e,a,r){let s=t.Solar.fromYmd(e,a,r),o=s.getLunar(),d=o.getPrevJie(),p=o.getNextJie(),h=o.getTimes().slice(0,12).map((e,t)=>({gz:String(e.getGanZhi?.()??""),name:["子时","丑时","寅时","卯时","辰时","巳时","午时","未时","申时","酉时","戌时","亥时"][t]??"",range:l[t]??"",shen:String(e.getTianShen?.()??""),luck:String(e.getTianShenLuck?.()??""),yi:e.getYi?.()??[]}));return{ymd:i(e,a,r),weekday:n[s.getWeek()]??"",lunarMonth:`${o.getMonthInChinese()}月`,lunarDay:o.getDayInChinese(),yearGZ:o.getYearInGanZhi(),monthGZ:o.getMonthInGanZhi(),dayGZ:o.getDayInGanZhi(),shengxiao:o.getYearShengXiao(),jieqi:o.getJieQi()||"",prevJie:d?`${d.getName()}（${d.getSolar().toYmd()}）`:"",nextJie:p?`${p.getName()}（${p.getSolar().toYmd()}）`:"",tianShen:{name:o.getDayTianShen(),type:o.getDayTianShenType(),luck:o.getDayTianShenLuck()},zhiXing:o.getZhiXing(),xiu:{name:o.getXiu(),luck:o.getXiuLuck(),song:o.getXiuSong()},chong:o.getDayChongDesc(),sha:o.getDaySha(),pengzu:[o.getPengZuGan(),o.getPengZuZhi()],positions:{xi:o.getDayPositionXiDesc(),cai:o.getDayPositionCaiDesc(),fu:o.getDayPositionFuDesc()},yi:o.getDayYi(),ji:o.getDayJi(),times:h}},"W",0,function(e){return h.map(t=>{let n=t.terms,a=n.filter(t=>e.yi.includes(t)),i=n.filter(t=>e.ji.includes(t)),r=a.length&&i.length?"两见":a.length?"宜":i.length?"忌":"未提";return{key:t.key,label:t.label,yi:a,ji:i,verdict:r}})},"H",0,function(e){return c.includes(e)},"I",0,m,"g",0,function(e){let t=r(e);if(!t)return null;let n=[t.y-1,t.y,t.y+1].flatMap(e=>m(e)).sort((e,t)=>e.ymd<t.ymd?-1:1),a=new Date(`${e}T00:00:00+08:00`).getTime(),i=null,l=null;for(let e of n)new Date(`${e.ymd}T00:00:00+08:00`).getTime()<=a?i=e:l||(l=e);if(!i||!l)return null;let s=(e,t)=>Math.round((new Date(`${t}T00:00:00+08:00`).getTime()-new Date(`${e}T00:00:00+08:00`).getTime())/864e5);return{today:i.ymd===e?i.name:"",prev:i,next:l,elapsed:s(i.ymd,e),remain:s(e,l.ymd),monthJie:i.name}},"k",0,r,"A",0,i,"P",0,function(){let e=new Date(Date.now()+288e5);return`${e.getUTCFullYear()}-${a(e.getUTCMonth()+1)}-${a(e.getUTCDate())}`}])},49101,20180,e=>{"use strict";var t=e.i(67202),n=e.i(79051),a=e.i(55744),i=e.i(4293);function r(e){return e.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e])}function l(e){return e?e.yong.length?`<span>八字：日主 ${r(e.dayMaster)}（${r(e.dayElement)}）\xb7 ${r(e.level)}；喜 ${r(e.yong.join("、"))}，忌 ${r(e.ji.join("、"))}</span>`:`<span>八字：日主 ${r(e.dayMaster)}（${r(e.dayElement)}）\xb7 中和，喜用看月令调候，不按五行硬取</span>`:""}function s(e){return e?"<b>喜用：</b>喜忌五行只作取日方向（同类五行的日子优先），日子仍要过通书宜忌与生肖冲煞，喜用不另算吉日。<br>":""}e.s(["d",0,function(e){if(e)try{let t=(0,a.$)(e.year,e.month,e.day,e.hour,e.minute,e.gender),n=(0,a.L)(t,new Date),r=(0,i.y)(n.level,t.dayElement);return{level:n.level,dayMaster:t.dayMaster,dayElement:t.dayElement,yong:r.yong,ji:r.ji}}catch{return}},"K",0,l,"M",0,s],20180);let o=[{key:"开工",item:"修造",note:"正式进场、开始施工"},{key:"拆改",item:"动土",note:"砸墙、开槽、破地面"},{key:"安门",item:"安门",note:"入户门与房门安装"},{key:"安床",item:"安床",note:"主卧床位落定"},{key:"入宅",item:"入宅",note:"搬家进宅"},{key:"开市",item:"开市",note:"门店、办公室开业"}];function d(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}e.s(["$",0,function(e){let{startYmd:t,zodiac:a,rows:i,yong:r}=e,o=e.span??90,p=i.map(e=>{let t=e.days.map(e=>{let t=(0,n.M)(e.ymd);return`<td><b>${d(e.ymd)}</b> ${d(e.weekday)}<br><span class="g">${d(e.dayGZ)}日 \xb7 ${d(e.tianShen)}${d(e.luck)} \xb7 ${d(e.zhiXing)}日</span><br><span class="s">冲${d(e.chongZodiac)} \xb7 煞${d(e.sha)}</span><br><span class="t">吉时 ${d(t.hours)}</span><br><span class="t">${d(t.avoid)}</span></td>`}).join(""),a=0===e.days.length?`<td colspan="3" class="none">此 ${o} 天内无可用日，建议放宽生肖或延后起算</td>`:"";return`<tr><th>${d(e.key)}<br><span class="n">${d(e.note)}</span></th>${t}${a}</tr>`}).join("");return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>装修择日单 ${d(t)}</title>
<style>
@page{size:A4;margin:12mm 10mm}
*{box-sizing:border-box}
body{margin:0 auto;max-width:703px;font-family:"Songti SC","STSong","SimSun",serif;color:#1a1a1a;font-size:12px;line-height:1.65}
h1{margin:0 0 3px;font-size:21px;letter-spacing:3px;text-align:center}
.sub{text-align:center;font-size:10px;color:#666;letter-spacing:1px;margin-bottom:8px}
.meta{display:flex;justify-content:space-between;font-size:10.5px;color:#444;border-top:1px solid #333;border-bottom:1px solid #333;padding:5px 0;margin-bottom:10px}
table{width:100%;border-collapse:collapse;table-layout:fixed}
th,td{border:1px solid #999;padding:6px 7px;vertical-align:top;font-weight:400;word-break:break-word}
thead th{background:#f2efe7;font-size:11px;text-align:center;letter-spacing:1px}
thead th:first-child{width:100px}
tbody th{background:#faf8f3;font-size:13px;font-weight:600;letter-spacing:2px;text-align:center}
tbody td{font-size:10.8px;width:auto}
.g{color:#555}
.s{color:#8a6a1f}
.t{color:#3f5a72}
.n{display:block;font-size:9.5px;color:#777;font-weight:400;margin-top:2px;letter-spacing:0}
.none{color:#8a2b2b}
.notes{margin-top:10px;font-size:10px;color:#555;line-height:1.7}
.notes b{color:#1a1a1a}
.sign{margin-top:14px;display:flex;justify-content:space-between;font-size:11px;color:#333}
</style></head><body>
<h1>装修择日单</h1>
<div class="sub">宜忌取通书表 \xb7 只取值神为吉的黄道日 \xb7 已按业主生肖剔除冲日</div>
<div class="meta"><span>起算日：${d(t)}</span><span>业主生肖：${d(a||"未填（未做避冲）")}</span><span>择日范围：往后 ${o} 天</span><span>每节点取前 3 个</span>${l(r)}</div>
<table>
<thead><tr><th>节点</th><th>首选</th><th>次选</th><th>备选</th></tr></thead>
<tbody>${p}</tbody>
</table>
<div class="notes">
${s(r)}<b>用法：</b>首选日若与厂家送货、物业报备冲突，顺次用次选、备选，不必回头重排。<br>
<b>吉日：</b>本单只收值神为「吉」的黄道日；值神凶的日子，通书虽写「宜」也不进单。<br>
<b>避冲：</b>日支与业主动物生肖相隔六位即「冲」，通书虽写「宜」亦不用；家中主要居住人（夫妻、老人）生肖最好一并避开，本单只按一位生肖排。<br>
<b>吉时：</b>「吉时」取通书标吉的时辰，并优先取时白一白／六白／八白入中（三白）的那两个；只写时辰名与该时辰钟点，动工当天照此进场即可。<br>
<b>方位：</b>「五黄到X」是当日日白推出来的方位，动土、打孔、拆改避开该方；二黑所到之方不宜安床久坐。<br>
<b>配合：</b>动土方位若当年五黄、二黑所到，宜避开该方位施工，参见本站「住宅风水」流年九宫与「紫白飞星」页。<br>
<b>免责：</b>结构拆改、燃气电路以规范与鉴定为准，择日只管日子，不管安全。
</div>
<div class="sign"><span>排单日期：${d(t)}</span><span>业主确认：____________</span><span>施工方：____________</span></div>
</body></html>`},"m",0,function(e,n,a=3,i=90,r=!0){return o.map(l=>({...l,days:(0,t.x)(e,l.item,i,a,n||void 0,r)}))}],49101)},56076,e=>{"use strict";let t="ziwei.site.v1";function n(){try{return(function(e){if(!e)return[];try{let t=JSON.parse(e);if(!Array.isArray(t))return[];return t.filter(e=>!!e&&"object"==typeof e&&"string"==typeof e.id&&"string"==typeof e.name&&"string"==typeof e.zodiac&&"string"==typeof e.item&&"string"==typeof e.start&&"number"==typeof e.at)}catch{return[]}})(window.localStorage.getItem(t)).sort((e,t)=>t.at-e.at)}catch{return[]}}function a(e){try{window.localStorage.setItem(t,JSON.stringify(e.slice(0,20)))}catch{}}e.s(["a",0,20,"K",0,function(){try{window.localStorage.removeItem(t)}catch{}},"$",0,n,"y",0,function(e){a(n().filter(t=>t.id!==e))},"v",0,function(e){let t=e.name.replace(/\s+/g," ").trim().slice(0,24);if(!t)return;let i=n(),r=i.find(e=>e.name===t);a([{...e,name:t,id:r?.id??`s${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,at:Date.now()},...i.filter(e=>e.name!==t)])}])},1067,e=>{"use strict";var t=e.i(71645);e.s(["f",0,function(){let[e,n]=(0,t.useState)(null);return(0,t.useEffect)(()=>{let e=()=>{let e={};new URLSearchParams(window.location.search).forEach((t,n)=>{e[n]=t}),n(e)};return e(),window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)},[]),{sp:e??{},ready:null!==e}}])},79051,e=>{"use strict";var t=e.i(55554),n=e.i(67202);let a={坎:"北",艮:"东北",震:"东",巽:"东南",离:"南",坤:"西南",兑:"西",乾:"西北",中:"中宫"},i=[.5,2,4,6,8,10,12,14,16,18,20,22];function r(e){return t.w[e]?.name??`${e}`}function l(e){let a=(0,n.k)(e);if(!a)return null;let l=(0,n.u)(a.y,a.m,a.d),s=(0,t.R)(a.y,a.m,a.d,12,0).day.star,o=(0,t.Q)(s),d=e=>Object.keys(o).find(t=>o[t]===e)??"中",p=l.times.slice(0,12).map((e,n)=>{let l=i[n]??12,s=Math.floor(l),o=Math.round((l-s)*60),d=(0,t.R)(a.y,a.m,a.d,s,o).hour.star,p=1===d||6===d||8===d;return{name:e.name,range:e.range,luck:e.luck,shen:e.shen,star:d,starName:r(d),bai:p,best:"吉"===e.luck&&p}}),h=p.filter(e=>e.best).slice(0,2),c=p.filter(e=>!e.best&&"吉"===e.luck).slice(0,3),g=p.filter(e=>!e.best&&"吉"!==e.luck&&e.bai).slice(0,2);return{ymd:e,dayGZ:l.dayGZ,dayStar:s,dayStarName:r(s),wu:d(5),er:d(2),bai:Object.keys(o).filter(e=>"中"!==e&&[1,6,8].includes(o[e])).map(e=>e),hours:p,bestHours:h,goodHours:c,baiHours:g}}e.s(["x",0,a,"r",0,function(e){let t=l(e);if(!t)return"";let n=t.bestHours.length?t.bestHours:t.goodHours.slice(0,2),i=n.length?n.map(e=>`${e.name} ${e.range}（时白${e.star}${e.bai?"·三白":""}）`).join("、"):t.baiHours.length?`${t.baiHours[0].name} ${t.baiHours[0].range}（时白三白，但通书标凶，慎用）`:"通书十二时辰没有吉时，建议换个日子",r="中"===t.wu?"五黄入中（八方无五黄，中宫动土仍忌）":`动土避 ${t.wu}（${a[t.wu]}）`,s="中"===t.er?"二黑入中（床位不必特别挪）":t.er===t.wu?"":`二黑到 ${t.er}（${a[t.er]}），床不压此方`,o=t.bai.length?`三白到 ${t.bai.map(e=>`${e}（${a[e]}）`).join("、")}`:"";return[i,[r,s].filter(Boolean).join("，"),o].filter(Boolean).join("；")},"M",0,function(e){let t=l(e);if(!t)return{hours:"",avoid:""};let n=t.bestHours.length?t.bestHours:t.goodHours.slice(0,2);return{hours:n.length?n.map(e=>`${e.name}${(e=>{let t=/^(\d{1,2}):\d{2}–(\d{1,2}):\d{2}$/.exec(e);if(!t)return e;let n=Number(t[2])+1;return`${Number(t[1])}–${n}点`})(e.range)}${e.bai?"·三白":""}`).join("、"):"通书无吉时",avoid:"中"===t.wu?"五黄入中，八方无五黄":`五黄${t.wu}（${a[t.wu]}）忌动土${"中"!==t.er&&t.er!==t.wu?`，二黑${t.er}忌床`:""}`}},"o",0,l,"i",0,function(e){let a=(0,n.k)(e);return a?(0,t.R)(a.y,a.m,a.d,12,0).month.index:0}])},55554,e=>{"use strict";var t=e.i(49536);let n={1:{name:"一白贪狼",gua:"坎",wuxing:"水",luck:"吉",note:"主官贵、人缘、远行，水到则通。又名文昌之外的一白，宜催丁贵。"},2:{name:"二黑巨门",gua:"坤",wuxing:"土",luck:"凶",note:"病符星，主疾厄、拖延。到门、到床宜静，不宜久坐。"},3:{name:"三碧禄存",gua:"震",wuxing:"木",luck:"凶",note:"蚩尤星，主口舌、官非、争执。宜化不宜激。"},4:{name:"四绿文曲",gua:"巽",wuxing:"木",luck:"吉",note:"文昌星，主读书、考试、文书。案头、书房喜之。"},5:{name:"五黄廉贞",gua:"中",wuxing:"土",luck:"凶",note:"大煞，主灾病、破财。所到之方忌动土、忌久留，宜静守。"},6:{name:"六白武曲",gua:"乾",wuxing:"金",luck:"吉",note:"主权威、武职、决断，亦主偏财。三白之一。"},7:{name:"七赤破军",gua:"兑",wuxing:"金",luck:"凶",note:"主口舌、损丁、盗失。金气过锐，宜泄不宜助。"},8:{name:"八白左辅",gua:"艮",wuxing:"土",luck:"吉",note:"当运财星，主田宅、积蓄、置业。三白之一。"},9:{name:"九紫右弼",gua:"离",wuxing:"火",luck:"平",note:"主喜庆、婚嫁、名声，火性燥，过则生是非。"}},a=["中","乾","兑","艮","离","坎","坤","震","巽"];function i(e){let t={};return a.forEach((n,a)=>{t[n]=(e-1+a)%9+1}),t}let r="子丑寅卯辰巳午未申酉戌亥";function l(e){return((1-((e-1864)%9+9)%9-1)%9+9)%9+1}function s(e,t){return(((["子","午","卯","酉"].includes(e)?8:["辰","戌","丑","未"].includes(e)?5:2)-t-1)%9+9)%9+1}let o=[{qi:"冬至",base:1,forward:!0},{qi:"雨水",base:7,forward:!0},{qi:"谷雨",base:4,forward:!0},{qi:"夏至",base:9,forward:!1},{qi:"处暑",base:3,forward:!1},{qi:"霜降",base:6,forward:!1}];function d(e,n){let a=e;for(let e=0;e<30;e+=1){let e=a.getPrevJieQi(!0);if(!e)break;let i=e.getName();if(n.includes(i))return{name:i,solar:e.getSolar()};let r=e.getSolar();a=t.Solar.fromYmd(r.getYear(),r.getMonth(),r.getDay()-1).getLunar()}return null}e.s(["y",0,a,"x",0,[{dir:"东南",palace:"巽"},{dir:"南",palace:"离"},{dir:"西南",palace:"坤"},{dir:"东",palace:"震"},{dir:"中宫",palace:"中"},{dir:"西",palace:"兑"},{dir:"东北",palace:"艮"},{dir:"北",palace:"坎"},{dir:"西北",palace:"乾"}],"w",0,n,"R",0,function(e,a,p,h,c){let g,u=t.Solar.fromYmdHms(e,a,p,h,c,0).getLunar(),m=u.getEightChar(),b=`${m.getYearGan()}${m.getYearZhi()}`,f=m.getMonthZhi(),y=m.getDayGan(),x=m.getDayZhi(),$=m.getTimeZhi(),k=(r.indexOf(f)-2+12)%12,w=["正月","二月","三月","四月","五月","六月","七月","八月","九月","十月","冬月","腊月"][k],S=l(u.getYear()),v=s(m.getYearZhi(),k),z=d(u,["冬至","雨水","谷雨","夏至","处暑","霜降"]),_=o.find(e=>e.qi===(z?.name??"冬至"))??o[0],D=function(e,t,n,a){let i="甲乙丙丁戊己庚辛壬癸".indexOf(e),l=r.indexOf(t),s=i;for(;s%12!==l;)s+=10;let o=s%60;return(((a?n+o:n-o)-1)%9+9)%9+1}(y,x,_.base,_.forward),Y=d(u,["冬至","夏至"]),j=(Y?.name??"冬至")==="冬至",N=r.indexOf($),T=(g=["子","午","卯","酉"].includes(x)?j?1:9:["辰","戌","丑","未"].includes(x)?j?7:3:j?4:6,(((j?g+N:g-N)-1)%9+9)%9+1),M=[],G=(e,t)=>{let a=n[t],r=i(t),l=Object.entries(r).filter(([,e])=>[1,6,8].includes(e)).map(([e])=>e),s=Object.entries(r).filter(([,e])=>5===e).map(([e])=>e);M.push(`${e}${a.name}入中（${a.wuxing}，${a.luck}）：${a.note}`+(l.length?`三白到${l.join("、")}，这几个方宜起造、安床、开门。`:"")+(s.length?`五黄落${s.join("、")}，此方忌动土、忌久坐。`:""))};return G("年白",S),G("月白",v),G("日白",D),G("时白",T),{solarText:`${e}年${a}月${p}日 ${String(h).padStart(2,"0")}:${String(c).padStart(2,"0")}`,lunarText:`${u.getYearInGanZhi()}年 ${u.getMonthInChinese()}月${u.getDayInChinese()}`,yearGZ:b,monthGZ:`${m.getMonthGan()}${f}`,dayGZ:`${y}${x}`,hourGZ:`${m.getTimeGan()}${$}`,year:{star:S,grid:i(S)},month:{star:v,grid:i(v),index:k,label:w},day:{star:D,grid:i(D),qi:_.qi,forward:_.forward},hour:{star:T,grid:i(T),yang:j},summary:M}},"Q",0,i,"q",0,s,"D",0,l])}]);