(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,82129,9752,e=>{"use strict";var t=e.i(43476),n=e.i(71645);async function a(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.style.position="fixed",t.style.top="-9999px",t.style.opacity="0",document.body.appendChild(t),t.select(),t.setSelectionRange(0,t.value.length);let n=document.execCommand("copy");return document.body.removeChild(t),n}catch{return!1}}async function i(t,n){let{default:a}=await e.A(48503),i=getComputedStyle(document.documentElement),l=i.getPropertyValue("--bg-0").trim()||"#ffffff",r=i.getPropertyValue("--tx-0").trim()||"#111111",s=await a(t,{backgroundColor:l,scale:2,useCORS:!0,logging:!1,windowWidth:Math.max(t.scrollWidth,Math.min(document.documentElement.clientWidth,1400)),onclone:e=>{e.querySelectorAll(".export-actions, .no-export, .modnav, form").forEach(e=>{e.style.display="none"});let t=e.createElement("style");t.textContent=`html,body{background:${l} !important;color:${r} !important}`,e.head.appendChild(t)}}),o=await new Promise(e=>s.toBlob(t=>e(t),"image/png"));if(!o)throw Error("canvas 转 PNG 失败");let d=URL.createObjectURL(o),p=document.createElement("a");p.href=d,p.download=`${n}.png`,document.body.appendChild(p),p.click(),p.remove(),setTimeout(()=>URL.revokeObjectURL(d),4e3)}function l(){window.print()}e.s(["f",0,a],9752),e.s(["d",0,function({compact:e=!0,share:r=!1}){let[s,o]=(0,n.useState)(""),[d,p]=(0,n.useState)(""),c=async()=>{let e=(()=>{let e=document.querySelector('form[method="get" i]');if(e)try{let t=new URLSearchParams;if(new FormData(e).forEach((e,n)=>{"string"==typeof e&&e.trim()&&t.append(n,e)}),[...t.keys()].length)return`${location.origin}${location.pathname}?${t.toString()}`}catch{}try{let e=new URL(location.href);return e.searchParams.delete("v"),e.hash="",e.toString()}catch{return location.href}})();await a(e)?(p("已复制"),setTimeout(()=>p(""),2e3)):window.prompt("复制这个链接发给对方：",e)},h=async()=>{if(s)return;let e=document.querySelector("main.page-main")??document.querySelector("main");if(e){o("png");try{await i(e,function(e="dazang"){let t,n,a=location.pathname.replace(/\/+$/,"").replace(/^\//,"").replace(/[^\w-]/g,"-")||"home";return`${e}-${a}-${t=new Date(Date.now()+288e5),n=e=>String(e).padStart(2,"0"),`${t.getUTCFullYear()}${n(t.getUTCMonth()+1)}${n(t.getUTCDate())}`}`}())}catch{window.alert("存图没成功（页面过大或含跨域图片），已改用打印方式，可在打印对话框里选「另存为 PDF」。"),window.print()}finally{o("")}}},g={fontSize:e?11:12,padding:e?"3px 8px":"5px 11px",border:"1px solid var(--bdr-med)",borderRadius:999,background:"transparent",color:"var(--tx-2)",cursor:"pointer",whiteSpace:"nowrap"};return(0,t.jsxs)("span",{className:"export-actions",style:{display:"inline-flex",gap:6,alignItems:"center"},children:[r&&(0,t.jsx)("button",{type:"button",onClick:c,style:{...g,color:d?"var(--ac)":g.color},title:"把这一盘连同时间、地点等参数复制成链接，对方打开看到同一盘",children:d||"发链接"}),(0,t.jsx)("button",{type:"button",onClick:h,disabled:"png"===s,style:g,title:"把本页结果存成一张长图，直接发微信",children:"png"===s?"生成中…":"存图"}),(0,t.jsx)("button",{type:"button",onClick:l,style:g,title:"用浏览器打印，可在对话框选「另存为 PDF」",children:"存 PDF"})]})},"x",0,i],82129)},6433,e=>{"use strict";var t=e.i(43476),n=e.i(71645),a=e.i(82129);let i=[{href:"/bazi",key:"bazi",label:"八字"},{href:"/liuzhu",key:"liuzhu",label:"六柱"},{href:"/taiyi",key:"taiyi",label:"太乙"},{href:"/qizheng",key:"qizheng",label:"七政"},{href:"/tieban",key:"tieban",label:"铁板"},{href:"/qimen",key:"qimen",label:"奇门"},{href:"/liuren",key:"liuren",label:"六壬"},{href:"/meihua",key:"meihua",label:"梅花"},{href:"/jinkou",key:"jinkou",label:"金口诀"},{href:"/gua",key:"gua",label:"周易"},{href:"/dayan",key:"dayan",label:"大衍"},{href:"/bazhai",key:"bazhai",label:"八宅"},{href:"/fengshui",key:"fengshui",label:"风水"},{href:"/huangli",key:"huangli",label:"黄历"},{href:"/zibai",key:"zibai",label:"紫白"},{href:"/xiaoliuren",key:"xiaoliuren",label:"小六壬"},{href:"/chouqian",key:"chouqian",label:"抽签"},{href:"/xingming",key:"xingming",label:"姓名"},{href:"/xiang",key:"xiang",label:"相术"},{href:"/sheets",key:"sheets",label:"单据"},{href:"/shushu",key:"shushu",label:"总览"}];e.s(["ModuleNav",0,function({active:e,children:l,share:r=!1}){let s=(0,n.useRef)(null);return(0,n.useEffect)(()=>{let e=s.current;if(!e)return;let t=e.querySelector("a.on");if(!t)return;let n=e.clientWidth;t.offsetLeft+t.offsetWidth>n-24&&(e.scrollLeft=Math.max(0,t.offsetLeft-16))},[e]),(0,t.jsxs)("nav",{className:"modnav",children:[(0,t.jsx)("a",{href:"/",className:"modnav-home",children:"紫微"}),(0,t.jsx)("span",{className:"modnav-sep","aria-hidden":!0}),(0,t.jsx)("div",{className:"modnav-tabs",ref:s,children:i.map(n=>(0,t.jsx)("a",{href:n.href,className:e===n.key?"on":void 0,children:n.label},n.key))}),(0,t.jsxs)("div",{className:"modnav-extra",children:[(0,t.jsx)(a.d,{share:r}),l]})]})}])},27008,56076,e=>{"use strict";var t=e.i(7349),n=e.i(49101),a=e.i(79051);let i=e=>e?e.slice(5).replace("-","/"):"";function l(e,n,a=""){let i=(0,t.c)(e,n,a),r=e.filter(e=>1===e.itemVerdict&&!e.hit),s=r.filter(e=>"吉"===e.shen.luck),o=[...s.length?s:r].sort((e,t)=>t.siteYes.length-e.siteYes.length||(e.ymd<t.ymd?-1:1)),d=o[0]?.ymd??i.best,p=e.find(e=>e.ymd===d),c=o.find(e=>e.ymd!==d),h=e.find(e=>e.ymd===i.best);return{best:d,bestYes:p?p.siteYes:i.bestYes,second:c?.ymd??"",text:i.text,shen:p?`${p.shen.name}\xb7${p.shen.luck}`:"",godLuck:p?.shen.luck??"",fullest:i.best,fullestYes:h?h.siteYes.length:0,fullestShen:h?`${h.shen.name}\xb7${h.shen.luck}`:""}}function r(e){return e.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e])}e.s(["g",0,function(e,t){let n=t?.owner?.trim()||"____________",l=e.plan.find(t=>t.ymd===e.pick.best),s=l?`${l.ymd}（${l.weekday}）农历${l.lunar} ${l.dayGZ}日 \xb7 ${l.shen.name}\xb7${l.shen.luck} \xb7 ${l.zhiXing}`:"这一段里没有明写宜"+e.item+"又不冲的日子",o=l?l.siteYes:[],d=l?l.siteNo:[],p=l?(0,a.r)(l.ymd):"",c=e.nodes.map(e=>{let t=[0,1,2].map(t=>{let n=e.days[t];return n?`<td><b>${r(i(n.ymd))}</b> ${r(n.weekday)}<span class="g">${r(n.dayGZ)} \xb7 ${r(n.tianShen)}${r(n.luck)}</span><span class="s">冲${r(n.chongZodiac)}</span></td>`:'<td class="none">—</td>'}).join("");return`<tr><th>${r(e.key)}<span class="n">${r(e.note)}</span></th>${t}</tr>`}).join(""),h=e.plan.filter(t=>1===t.itemVerdict&&!t.hit&&t.ymd!==e.pick.best).sort((e,t)=>Number("吉"===t.shen.luck)-Number("吉"===e.shen.luck)||t.siteYes.length-e.siteYes.length).slice(0,3).map(e=>`${i(e.ymd)}（宜 ${e.siteYes.length} 项${"凶"===e.shen.luck?` \xb7 ${e.shen.name}凶`:""}）`).join("、"),g="";return"凶"===e.pick.godLuck?g=`本段没有值神吉的黄道日，只能退用上面这天（值神${e.pick.shen}），纸上如实标出，不算黄道吉日。`:e.pick.fullest&&e.pick.fullest!==e.pick.best&&(g=`段里工序最齐的是 ${i(e.pick.fullest)}（宜 ${e.pick.fullestYes} 项），但当天值神${e.pick.fullestShen}，按「值神吉优先」没选它；不在意值神的可改用那天。`),`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>客户开工单 ${r(e.base)}</title>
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
<span>业主：<b>${r(n)}</b></span>
<span>业主生肖：${r(e.zodiac||"未填（未做避冲）")}</span>
<span>起算日：${r(e.base)}</span>
<span>事项：${r(e.itemLabel)}</span>
<span>六节点往后 ${e.nodeSpan} 天取候选</span>
</div>

<div class="best">
<div class="h">建 议 开 工</div>
<div class="d">${r(s)}</div>
<div class="l">${o.length?`宜 <b>${r(o.join("、"))}</b>（${o.length} 项）`:"通书当天未写这件工序，只作「不忌即可动」用"}${d.length?`；当天忌 <span class="y">${r(d.join("、"))}</span>，这几道工序另挑日子`:"；当天没有写忌开工的工序"}${e.zodiac?`；不冲${r(e.zodiac)}`:""}</div>
${p?`<div class="l t">吉时：${r(p)}</div>`:""}
${h?`<div class="l">同日段替补：${r(h)}</div>`:""}
${g?`<div class="l y">${r(g)}</div>`:""}
</div>

<table>
<thead><tr><th>节点</th><th>首选</th><th>次选</th><th>备选</th></tr></thead>
<tbody>${c}</tbody>
</table>

<div class="win">段内窗口：<b>${r(i(e.plan[0]?.ymd??e.base))}–${r(i(e.plan[e.plan.length-1]?.ymd??e.base))}</b> 共 ${e.audit.total} 天，其中通书明写宜${r(e.item)} <b>${e.audit.yiDays}</b> 天、写忌 <b>${e.audit.jiDays}</b> 天、冲${r(e.zodiac||"生肖")} <b>${e.audit.chongDays}</b> 天；不忌不冲能连着动 <b>${e.audit.movable}</b> 天${e.audit.run.len?`，最长一段 ${r(i(e.audit.run.from))}–${r(i(e.audit.run.to))} 连 ${e.audit.run.len} 天`:"，这一段里没有能连着动的"}。</div>

<div class="notes">
<b>避冲：</b>日支与业主动物生肖相隔六位即「冲」，通书虽写「宜」也不用。家中常住的老人生肖最好一并避开，本单只按一位生肖排。<br>
<b>替补：</b>首选日与厂家送货、物业报备冲突就顺次用次选、备选，不必回头重排；三格都空说明这 90 天里没合适的日子，放宽生肖或整体后挪。<br>
<b>吉时：</b>「吉时」取通书标吉的时辰，并优先取时白一白／六白／八白（三白）入中的那两个，动工当天照此进场即可。<br>
<b>免责：</b>择日只管日子，不管安全；承重结构、燃气电路的拆改以规范与鉴定为准。
</div>

<div class="sign"><span>排单日：${r(e.base)}</span><span>业主签字：____________</span><span>工长签字：____________</span></div>
</body></html>`},"Z",0,function(e){let{base:a,item:i,itemLabel:r}=e,s=e.zodiac??"",o=e.span??7,d=e.nodeSpan??90,p=(0,t.b)(a,o,i,s),c=(0,t.g)(p,i,s);return{base:a,item:i,itemLabel:r,zodiac:s,plan:p,audit:c,pick:l(p,i,s),nodes:(0,n.m)(a,s||void 0,e.per??3,d),nodeSpan:d,avoided:!!s}},"P",0,l],27008);let s="ziwei.site.v1";function o(){try{return(function(e){if(!e)return[];try{let t=JSON.parse(e);if(!Array.isArray(t))return[];return t.filter(e=>!!e&&"object"==typeof e&&"string"==typeof e.id&&"string"==typeof e.name&&"string"==typeof e.zodiac&&"string"==typeof e.item&&"string"==typeof e.start&&"number"==typeof e.at)}catch{return[]}})(window.localStorage.getItem(s)).sort((e,t)=>t.at-e.at)}catch{return[]}}function d(e){try{window.localStorage.setItem(s,JSON.stringify(e.slice(0,20)))}catch{}}e.s(["a",0,20,"K",0,function(){try{window.localStorage.removeItem(s)}catch{}},"$",0,o,"y",0,function(e){d(o().filter(t=>t.id!==e))},"v",0,function(e){let t=e.name.replace(/\s+/g," ").trim().slice(0,24);if(!t)return;let n=o(),a=n.find(e=>e.name===t);d([{...e,name:t,id:a?.id??`s${Date.now().toString(36)}${Math.random().toString(36).slice(2,6)}`,at:Date.now()},...n.filter(e=>e.name!==t)])}],56076)},7349,e=>{"use strict";var t=e.i(67202);let n=["修造","动土","拆卸","安门","安床","入宅"];function a(e,t){return e.yi.includes(t)?1:e.ji.includes(t)?-1:0}function i(e,t,n){let i=[],l=a(e,t);1===l?i.push({t:`宜${t}`,v:2}):-1===l?i.push({t:`忌${t}`,v:-3}):i.push({t:`未提${t}`,v:0}),n&&(e.chong.includes(n)?i.push({t:`冲${n}`,v:-3}):i.push({t:`不冲${n}`,v:1})),i.push({t:`值神${e.tianShen.name}（${e.tianShen.luck}）`,v:"吉"===e.tianShen.luck?1:-1}),"吉"===e.xiu.luck?i.push({t:`宿${e.xiu.name}吉`,v:.5}):"凶"===e.xiu.luck&&i.push({t:`宿${e.xiu.name}凶`,v:-.5});let r=e.times.filter(e=>"吉"===e.luck).length;return i.push({t:`吉时${r}个`,v:.5*(r>0)}),{total:Math.round(10*i.reduce((e,t)=>e+t.v,0))/10,reasons:i}}function l(e,n){let a=(0,t.k)(e);if(!a)return e;let i=new Date(`${a.y}-${String(a.m).padStart(2,"0")}-${String(a.d).padStart(2,"0")}T00:00:00+08:00`);return i.setDate(i.getDate()+n),(0,t.A)(i.getFullYear(),i.getMonth()+1,i.getDate())}function r(e,r,s,o){let d=Math.max(1,Math.min(14,r)),p=[];for(let r=0;r<d;r+=1){let d=l(e,r),c=(0,t.k)(d);if(!c)continue;let h=(0,t.u)(c.y,c.m,c.d),g=i(h,s,o),u=n.filter(e=>1===a(h,e)),m=n.filter(e=>-1===a(h,e));p.push({ymd:d,weekday:h.weekday,lunar:`${h.lunarMonth}${h.lunarDay}`,dayGZ:h.dayGZ,shengxiao:h.shengxiao,zhiXing:`${h.zhiXing}日`,shen:{name:h.tianShen.name,luck:h.tianShen.luck},xiu:{name:h.xiu.name,luck:h.xiu.luck},chong:h.chong,sha:h.sha,itemVerdict:a(h,s),siteYes:u,siteNo:m,goodHours:h.times.filter(e=>"吉"===e.luck).length,score:g.total,reasons:g.reasons,hit:!!o&&h.chong.includes(o)})}return p}let s=e=>e.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]);e.s(["X",0,n,"g",0,function(e,t,n){let a=e.length,i=e.filter(e=>1===e.itemVerdict).length,l=e.filter(e=>-1===e.itemVerdict).length,r=e.filter(e=>e.hit).length,s=e.filter(e=>0===e.itemVerdict).length,o=e=>-1!==e.itemVerdict&&!e.hit,d=e.filter(o).length,p={from:"",to:"",len:0},c="",h="",g=0,u=()=>{g>p.len&&(p={from:c,to:h,len:g}),c="",h="",g=0};for(let t of e)o(t)?(g||(c=t.ymd),h=t.ymd,g+=1):u();u();let m=[];m.push(`这 ${a} 天里，通书明写宜${t}的 ${i} 天`),l?m.push(`明写忌${t}的 ${l} 天不用`):m.push(`没有一天写忌${t}`),n&&m.push(r?`冲${n}的 ${r} 天也不动`:`都不冲${n}`),m.push(`两项都没提的 ${s} 天，属「不忌即可动」，动土仍以当日宜忌为准`);let b=e=>e.slice(5).replace("-","/");return m.push(`真正能连着动的是 ${d} 天${p.len?`，最长一段 ${b(p.from)}–${b(p.to)} 连 ${p.len} 天`:""}`),{total:a,yiDays:i,jiDays:l,chongDays:r,plainDays:s,movable:d,run:p,text:m.join("；")+"。"}},"b",0,r,"N",0,function(e){let{base:t,span:n,itemLabel:a,zodiac:i,rows:l,summary:r,best:o,second:d}=e,p=l.map(e=>{let t=e.ymd===o?"主选":e.ymd===d?"次选":-1===e.itemVerdict?"忌":e.hit?"冲":"",n=1===e.itemVerdict?"宜":-1===e.itemVerdict?"忌":"—";return`<tr class="${"主选"===t?"best":""}">
<td><b>${s(e.ymd.slice(5))}</b> ${s(e.weekday)}<br><span class="n">${s(e.lunar)} \xb7 ${s(e.dayGZ)}日</span></td>
<td>${s(e.zhiXing)}<br><span class="g">${s(e.shen.name)}\xb7${s(e.shen.luck)}</span></td>
<td>${s(e.xiu.name)}\xb7${s(e.xiu.luck)}<br><span class="g">吉时 ${e.goodHours}</span></td>
<td><span class="${e.hit?"bad":""}">${s(e.chong)}</span><br><span class="g">煞${s(e.sha)}</span></td>
<td class="${"宜"===n?"yi":"忌"===n?"bad":"g"}"><b>${n}</b></td>
<td><span class="g">宜</span> ${s(e.siteYes.length?e.siteYes.join("、"):"无")}<br><span class="bad">${s(e.siteNo.length?"忌 "+e.siteNo.join("、"):"")}</span></td>
<td><b>${e.score}</b></td>
<td>${s(t)}</td>
</tr>`}).join("");return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>装修排期 ${s(t)} 起 ${n} 天</title>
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
<div class="sub">起 ${s(t)} \xb7 连续 ${n} 天 \xb7 事项「${s(a)}」${i?` \xb7 业主生肖 ${s(i)}`:""}</div>
<div class="meta"><span>本单按通书宜忌抄录，不由本站推演</span><span>生成于 ${s(new Date().toLocaleDateString("zh-CN"))}</span></div>
<table>
<thead><tr><th style="width:74px">日期</th><th style="width:74px">建除／值神</th><th style="width:70px">星宿／吉时</th><th style="width:76px">冲煞</th><th style="width:50px">${s(a)}</th><th>当日宜／忌工序</th><th style="width:38px">分</th><th style="width:40px">标</th></tr></thead>
<tbody>${p}</tbody>
</table>
<div class="sum">${s(r)}</div>
<div class="foot">分数只为排序：宜本事项 +2、忌 −3；不冲业户 +1、冲 −3；值神吉 +1、凶 −1；宿吉 +0.5、凶 −0.5；有吉时 +0.5。宜忌「—」表示通书两项都没提，不等于不吉。择日仍以现场条件、材料到场与工长排期为先。</div>
</body></html>`},"U",0,function(e,t,n){let a=[...e.filter(e=>-1!==e.itemVerdict&&!e.hit)].sort((e,t)=>t.score-e.score||t.itemVerdict-e.itemVerdict||(e.ymd<t.ymd?-1:1)),i=a[0],l=a[1],r=e.filter(e=>-1===e.itemVerdict),s=e.filter(e=>e.hit),o=[];if(o.push(`${e.length} 天里，通书宜${t}的有 ${e.filter(e=>1===e.itemVerdict).length} 天`),n&&o.push(`${s.length?`冲${n}的 ${s.length} 天先剔掉`:`都不冲${n}`}`),r.length&&o.push(`忌${t}的 ${r.length} 天不用`),i){let e=i.reasons.filter(e=>e.v>0).map(e=>e.t).join("、");o.push(`最优先 ${i.ymd}（分 ${i.score}${e?`，${e}`:""}）`),l&&o.push(`次选 ${l.ymd}（分 ${l.score}）`)}else o.push("这几天没有同时满足「宜本事项、不冲业户」的日子，建议放宽生肖或把起点往后挪");return{text:o.join("；")+"。",best:i?.ymd??"",second:l?.ymd??""}},"F",0,i,"l",0,l,"i",0,a,"c",0,function(e,t,n){let a=e=>e.slice(5).replace("-","/"),i=e.filter(e=>1===e.itemVerdict&&!e.hit);if(!i.length)return{best:"",bestYes:[],text:`这一段里没有明写宜${t}又不冲的日子，别硬用，把窗口往后挪一段。`};let l=[...i].sort((e,t)=>t.siteYes.length-e.siteYes.length||(e.ymd<t.ymd?-1:1)),r=l[0],s=l[1],o=i.filter(e=>e.ymd!==r.ymd&&e.ymd!==s?.ymd&&e.siteNo.length),d=[];if(d.push(`这一段最齐的是 ${a(r.ymd)}（${r.weekday}）：宜${r.siteYes.join("、")}，${r.siteYes.length} 项，且不冲${n||"业主生肖"}`),s&&d.push(`次之 ${a(s.ymd)}（宜 ${s.siteYes.length} 项${s.siteNo.length?`，但忌${s.siteNo.join("、")}`:""}）`),o.length){let e=o[0];d.push(`${a(e.ymd)} 也宜${t}，但当天忌${e.siteNo.join("、")}，那几项另挑日子`)}return d.push("开工按这个顺序挑，其余正日当替补；备选那几天只作「不忌」用"),{best:r.ymd,bestYes:r.siteYes,text:d.join("；")+"。"}},"x",0,function(e,t,n,a){return r(e,t,n,a)}])},63916,9056,e=>{"use strict";var t=e.i(67202),n=e.i(79051);let a={jiaju:{title:"家装工期择日表",subtitle:"开工 → 拆改 → 水电 → 泥瓦 → 木作 → 安门 → 安床 → 入宅 · 一条日期链交工长",nodes:[{key:"开工",item:"修造",gap:0,days:1,note:"交底、放线、成品保护"},{key:"拆改",item:"动土",gap:2,days:3,note:"砸墙、开槽、破地面"},{key:"水电",item:"修造",gap:5,days:8,note:"水电开槽布管、打压"},{key:"泥瓦",item:"修造",gap:11,days:12,note:"砌筑、防水、贴砖"},{key:"木作",item:"修造",gap:17,days:10,note:"吊顶、柜体、门套基层"},{key:"安门",item:"安门",gap:15,days:2,note:"入户门、房门、门套"},{key:"安床",item:"安床",gap:10,days:1,note:"主卧床位落定"},{key:"入宅",item:"入宅",gap:10,days:1,note:"搬家进宅、开火"}],gapNote:"间隔是「距上一道工序的最少天数」，取家装常规节奏：拆改在开工后 2 天，水电在拆改后 5 天，泥瓦在水电后 11 天，木作在泥瓦后 17 天，安门在木作后 15 天，安床在安门后 10 天，入宅在安床后 10 天。这是施工组织，不是命理；赶工可压缩，但不能把顺序颠倒。",tips:[]},shilao:{title:"适老化改造工期择日表",subtitle:"开工 → 拆除 → 水电 → 防水地面 → 卫浴 → 扶手坡道 → 门洞 → 交接入住 · 一页交工长与家属",nodes:[{key:"开工",item:"修造",gap:0,days:1,note:"交底、量尺寸、做保护",tip:"先定扶手位置与高度，再定插座与夜灯点位"},{key:"拆除",item:"动土",gap:2,days:3,note:"拆旧洁具、门槛、浴缸",tip:"拆前关水关电，旧管拍照留档"},{key:"水电",item:"修造",gap:5,days:6,note:"改管、加夜灯与开关",tip:"开关降到 900–1000mm，双控加床头与门口"},{key:"防水地面",item:"修造",gap:6,days:6,note:"防水、找平、防滑砖",tip:"地面找坡向地漏，防滑等级 R10 以上"},{key:"卫浴安装",item:"修造",gap:7,days:4,note:"坐便、淋浴椅、地漏",tip:"坐便器加高或加增高器，旁留 700mm 上翻扶手"},{key:"扶手坡道",item:"修造",gap:4,days:2,note:"过道扶手、坡道、门槛",tip:"扶手高 850–900mm，坡道坡度按 1:12 控，门槛高差 ≤15mm"},{key:"门洞改造",item:"安门",gap:6,days:2,note:"换门、扩门洞、去门槛",tip:"门洞净宽按 800mm 以上留，推拉门优于平开门"},{key:"交接入住",item:"入宅",gap:5,days:1,note:"试住、验收、交接",tip:"夜间走一遍全程，确认无绊脚、无眩光"}],gapNote:"间隔是「距上一道工序的最少天数」，取适老改造的实际节奏：拆除在开工后 2 天，水电在拆除后 5 天，防水地面在水电后 6 天（等打压验收），卫浴安装在地面后 7 天（等防水闭水与砖缝干透），扶手坡道在卫浴后 4 天，门洞在扶手后 6 天，交接入住在门洞后 5 天。赶工可压缩，但防水闭水、砖缝干透这两段不能省。",tips:["扶手：过道与卫生间常用高度 850–900mm，坐便器旁另加 700mm 上翻扶手；安装前必须确认墙体是承重墙或已做基层加固，空心砖墙要加穿墙螺栓或衬板。","地面：卫生间、过道做防滑砖（R10 以上），找坡向地漏；门槛高差压到 15mm 以内并做斜面，不设门槛石。","门洞：净宽一般按 800mm 以上留，用轮椅的按 900mm 留并去门槛做全平；推拉门优于平开门，门把手换压把式，不用球形锁。","照明：夜间路线（床—过道—卫生间）加人体感应夜灯，色温 3000K 左右，避免直射眩光。","以上为常用做法，具体尺寸与材料以 GB 50763《无障碍设计规范》和厂家说明为准；本表只管日子与工序顺序。"]}};function i(e){return new Date(`${e}T00:00:00+08:00`)}function l(e,t){return Math.round((i(t).getTime()-i(e).getTime())/864e5)}let r=["破","危","闭"];function s(e){return String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}e.s(["l",0,function(e){let{startYmd:s,zodiac:o="",span:d=200,preset:p="jiaju"}=e,c=a[p].nodes,h=[],g=[],u=s;for(let e of c){let a,p=0===h.length?s:function(e,t){var n;return n=new Date(i(e).getTime()+864e5*t),`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`}(u,Math.max(1,e.gap)),c=p>s?p:s,m=(0,t.x)(c,e.item,d,14,o||void 0,!0).filter(e=>e.ymd>=c),b=m.filter(e=>{var t;return t=e.zhiXing,!r.includes(t)}),f=[];if(b.length>0){let e=m.length>0?l(m[0].ymd,b[0].ymd):0;(0===m.length||e<=5)&&(a=b[0],f=b.slice(1,3))}if(!a&&m.length>0&&(a=m[0],f=m.slice(1,3)),!a){g.push(e.key);continue}let y=(0,n.M)(a.ymd);h.push({node:e,main:a,alts:f,relDays:l(s,a.ymd),hours:y.hours,avoid:y.avoid}),u=a.ymd}let m=h.length?l(s,h[h.length-1].main.ymd):0;for(let e=0;e<h.length-1;e++){let t=h[e+1].main.ymd;h[e].alts=h[e].alts.filter(e=>e.ymd<t)}return{startYmd:s,zodiac:o,preset:p,picks:h,missing:g,totalDays:m}},"T",0,function(e){let t=e.picks.map((t,n)=>{let a;return`<tr>
    <td class="c idx">${n+1}</td>
    <th>${s(t.node.key)}<span class="n">${s(t.node.note)}</span>${t.node.tip?`<span class="tip">${s(t.node.tip)}</span>`:""}</th>
    <td class="c d"><b>${s(t.main.ymd)}</b><br><span class="s">${s(t.main.weekday)} \xb7 ${s(t.main.dayGZ)}日 \xb7 ${(a=t.main.zhiXing)?`<em class="zx${["破","危","闭"].includes(a)?" bad":""}">${s(a)}</em>`:""}</span><br><span class="s">开工后第 ${s(t.relDays)||"0"} 天</span>${n>0&&l(e.picks[n-1].main.ymd,t.main.ymd)>t.node.gap+10?`<span class="warn">吉日稀疏，间隔 ${s(l(e.picks[n-1].main.ymd,t.main.ymd))} 天（常规 ${s(t.node.gap)} 天）</span>`:""}</td>
    <td class="c">${t.alts.length?t.alts.map(e=>`${s(e.ymd.slice(5))}<span class="s">${s(e.weekday)}</span>`).join("<br>"):'<span class="s">—</span>'}</td>
    <td class="c h">${s(t.hours)}</td>
    <td class="c a">${s(t.avoid)}</td>
    <td class="c">${s(t.node.days)} 天</td>
  </tr>`}).join("");return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>${s(a[e.preset].title)} ${s(e.startYmd)}</title>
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
.tip{display:block;font-size:8.8px;color:#3f5a72;font-weight:400;letter-spacing:0;margin-top:3px;line-height:1.45}
.sum{margin-top:6px;font-size:10px;line-height:1.6}
.tips{margin-top:5px;font-size:8.9px;color:#444;line-height:1.5}
.tips b{color:#1a1a1a;font-size:9.6px}
.tips ul{margin:2px 0 0;padding-left:14px}
.tips li{margin:1px 0}
.notes{margin-top:6px;font-size:8.9px;color:#555;line-height:1.52}
.notes b{color:#1a1a1a}
.sign{margin-top:6px;display:flex;justify-content:space-between;font-size:10.5px;color:#333}
</style></head><body>
<h1>${s(a[e.preset].title)}</h1>
<div class="sub">${s(a[e.preset].subtitle)}</div>
<div class="meta">
  <span>起算（开工）日：${s(e.startYmd)}</span>
  <span>业主生肖：${s(e.zodiac||"未填（未做避冲）")}</span>
  <span>总工期：${s(e.totalDays||"—")} 天（至入宅）</span>
  <span>日历工期：${s(e.picks.reduce((e,t)=>e+t.node.days,0))} 天（不含等料）</span>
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
<tbody>${t}</tbody>
</table>
<div class="sum">
<b>排工口径：</b>第一行日期就是开工日；后面每一道都是「不早于上一道、且不早于常规间隔」的第一个黄道吉日，所以日期只会往后推，不会倒序。厂家排产、物业报备、天气动不了的时候，用同行的「顺延备选」往后挪，不必回头重排整条链。
</div>
${a[e.preset].tips.length?`<div class="tips"><b>本类项目的工艺要点（非命理，属规范与做法）：</b><ul>${a[e.preset].tips.map(e=>`<li>${s(e)}</li>`).join("")}</ul></div>`:""}
<div class="notes">
<b>日子：</b>宜忌取通书表，事项分别按「修造／动土／安门／安床／入宅」查；只收值神为吉的黄道日，值神凶的日子通书虽写「宜」也不进表。<br>
<b>建除：</b>日期后面那个单字是建除十二神（建满平定执成开为吉，除平收居中，破危闭为凶）。排日子时遇到破／危／闭会往后让，<b>但最多让 5 天</b>——再往后整条链会被拖两三周，工长按这个日期没法排料；让不过 5 天就按原黄道日走，把那个字标成<span style="color:#a32222;font-weight:700">红字</span>，等于这张表在替师傅说「这一天建除不美，可挪就挪，不能挪按施工节奏走」。<br>
<b>日序：</b>四道筛依次是「通书宜此事 → 值神为黄道吉 → 不冲业主生肖 → 建除不落破危闭（限 5 天内让）」，取筛后最早的一天，所以日期只会往后推，不会倒序。<br>
<b>避冲：</b>日支与业主生肖相隔六位即「冲」，通书虽写「宜」亦不用。家里常住的长辈、夫妻最好一并避开，本表只按一位生肖排。<br>
<b>间隔：</b>${s(a[e.preset].gapNote)}<br>
<b>吉时与方位：</b>吉时取「通书吉 \xd7 时白三白」；忌动方按当日日白，五黄所到不动土打孔，二黑所到不安床。木作、油漆类工序不受五黄限制，按当日的「只做安装」处理。<br>
<b>免责：</b>结构拆改、燃气电路以规范与鉴定为准；本表只管日子与顺序，不管施工安全与材料周期。
</div>
<div class="sign"><span>设计师：____________</span><span>工长确认：____________</span><span>业主：____________</span></div>
</body></html>`}],63916);var o=e.i(7349);let d=e=>e.replace(/[&<>]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;"})[e]),p=e=>e.slice(5).replace("-","/");e.s(["f",0,function(e){let{base:t,item:n,itemLabel:a,zodiac:i,rows:l}=e,r=l[l.length-1]?.ymd??t,s=l.filter(e=>1===e.itemVerdict&&!e.hit),c=l.filter(e=>0===e.itemVerdict&&!e.hit),h=l.filter(e=>!(-1!==e.itemVerdict&&!e.hit)),g=(e,t,n,l)=>n.length?`<h2>${d(e)}<span class="h">${d(t)}</span></h2>
<table><thead><tr><th style="width:78px">日期</th><th style="width:96px">干支／建除\xb7值神</th><th style="width:46px">${d(a)}</th><th>当日宜／忌工序</th><th style="width:48px">冲煞</th></tr></thead>
<tbody>${n.map(e=>{let t;return t="正"===l?"宜":"备"===l?"未提":e.hit&&1===e.itemVerdict?"宜·冲":"忌",`<tr class="${"正"===l?"r":"备"===l?"a":"b"}">
<td><b>${d(p(e.ymd))}</b> ${d(e.weekday)}<br><span class="n">农历${d(e.lunar)}</span></td>
<td>${d(e.dayGZ)}日<br><span class="n">${d(e.zhiXing)} \xb7 ${d(e.shen.name)}${d(e.shen.luck)}</span></td>
<td class="c">${t}</td>
<td><span class="g">${d(e.siteYes.length?e.siteYes.join("、"):"无")}</span>${e.siteNo.length?`<br><span class="bad">忌 ${d(e.siteNo.join("、"))}</span>`:""}</td>
<td class="c${e.hit?" bad":""}">${e.hit?`冲${d(i)}`:"—"}</td>
</tr>`}).join("")}</tbody></table>`:`<h2>${d(e)}<span class="h">${d(t)}</span></h2><p class="none">这一段里没有。</p>`,u=`窗口 ${p(t)}–${p(r)}，共 ${l.length} 天：明写宜${n}且不冲${i||"生肖"}的 ${s.length} 天，可作正日；没写忌、也没写宜的 ${c.length} 天，作备选；明写忌或冲${i||"生肖"}的 ${h.length} 天，不动。`,m=(0,o.c)(l,n,i);return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>开工窗口单 ${d(t)} 起 ${l.length} 天</title>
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
<div class="sub">${d(t)} 起 \xb7 连续 ${l.length} 天 \xb7 事项「${d(a)}」${i?` \xb7 业主生肖 ${d(i)}`:""}</div>
<div class="meta"><span>宜忌照抄通书，不由本站推演；档位只为排序</span><span>生成于 ${d(new Date().toLocaleDateString("zh-CN"))}</span></div>
<div class="pick"><b>先看这一句</b>${d(m.text)}</div>
${g("正 日","通书明写宜本事项，且不冲业主生肖——这一天动土最站得住",s,"正")}
${g("备 选","没写宜也没写忌：按「不忌即可动」用，动土那天仍看当日宜忌",c,"备")}
${g("不 动","明写忌本事项，或冲业主生肖",h,"止")}
<div class="sum">${d(u)}</div>
<div class="foot">档位说明：正日＝明写宜${d(n)}且不冲${d(i||"生肖")}；备选＝两项都没提；不动＝明写忌或冲。窗口本身是「不忌${d(n)}且不冲${d(i||"生肖")}」的日历日连排，能连着动不等于成套吉日。宜忌取自通书表，本站不另推演；现场以材料到场、工人排期、天气为先，吉日只是把不合适的先剔掉。</div>
<div class="sign"><span>业主确认：＿＿＿＿＿＿</span><span>日期：＿＿＿＿＿＿</span><span>讲解：＿＿＿＿＿＿</span></div>
</body></html>`}],9056)},67202,e=>{"use strict";var t=e.i(49536);let n=["周日","周一","周二","周三","周四","周五","周六"];function a(e){return String(e).padStart(2,"0")}function i(e,t,n){return`${e}-${a(t)}-${a(n)}`}function l(e){if(!e)return null;let t=/^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(e.trim());if(!t)return null;let n=Number(t[1]),a=Number(t[2]),i=Number(t[3]);if(n<1900||n>2100||a<1||a>12||i<1||i>31)return null;let l=new Date(Date.UTC(n,a-1,i));return l.getUTCFullYear()!==n||l.getUTCMonth()!==a-1||l.getUTCDate()!==i?null:{y:n,m:a,d:i}}let r=["23:00–00:59","01:00–02:59","03:00–04:59","05:00–06:59","07:00–08:59","09:00–10:59","11:00–12:59","13:00–14:59","15:00–16:59","17:00–18:59","19:00–20:59","21:00–22:59"],s=["鼠","牛","虎","兔","龙","蛇","马","羊","猴","鸡","狗","猪"],o=["子","丑","寅","卯","辰","巳","午","未","申","酉","戌","亥"];function d(e){let t=o.indexOf(e);return t<0?"":s[(t+6)%12]??""}function p(e){let t=/冲([鼠牛虎兔龙蛇马羊猴鸡狗猪])/.exec(e);return t?t[1]:""}let c=[{key:"开工",label:"装修开工",terms:["修造","起基","竖柱","上梁","架马","开柱眼"]},{key:"拆改",label:"拆改破土",terms:["拆卸","破土","动土","开渠","穿井","平治道涂"]},{key:"安门",label:"安门装门",terms:["安门","修门","塞穴"]},{key:"安床",label:"安床",terms:["安床"]},{key:"搬家",label:"入宅搬家",terms:["入宅","移徙","分居","安香","出火","谢土"]},{key:"开市",label:"开市开业",terms:["开市","立券","交易","纳财","挂匾"]}],h=Array.from(new Set(c.flatMap(e=>e.terms))),g={DONG_ZHI:"冬至",XIAO_HAN:"小寒",DA_HAN:"大寒",LI_CHUN:"立春",YU_SHUI:"雨水",JING_ZHE:"惊蛰",CHUN_FEN:"春分",QING_MING:"清明",GU_YU:"谷雨",LI_XIA:"立夏",XIAO_MAN:"小满",MANG_ZHONG:"芒种",XIA_ZHI:"夏至",XIAO_SHU:"小暑",DA_SHU:"大暑",LI_QIU:"立秋",CHU_SHU:"处暑",BAI_LU:"白露",QIU_FEN:"秋分",HAN_LU:"寒露",SHUANG_JIANG:"霜降",LI_DONG:"立冬",XIAO_XUE:"小雪",DA_XUE:"大雪"},u=["小寒","大寒","立春","雨水","惊蛰","春分","清明","谷雨","立夏","小满","芒种","夏至","小暑","大暑","立秋","处暑","白露","秋分","寒露","霜降","立冬","小雪","大雪","冬至"];function m(e){let n=t.Solar.fromYmd(e,6,15).getLunar(),a=n.getJieQiTable?.()??{},i=new Map;for(let[t,n]of Object.entries(a)){let a=g[t]??t;if(!u.includes(a))continue;let l=n.toYmd();l.startsWith(String(e))&&(i.has(a)||i.set(a,l))}return u.filter(e=>i.has(e)).map(e=>({name:e,ymd:i.get(e)}))}e.s(["V",0,[{key:"修造",label:"装修 / 开工",hint:"通书作「修造」，动土另算"},{key:"动土",label:"动土 / 破土",hint:"挖土、拆改"},{key:"拆卸",label:"拆卸 / 拆旧",hint:"通书作「拆卸」"},{key:"安门",label:"安门 / 装门",hint:"通书作「安门」，含入户门、房门"},{key:"安床",label:"安床",hint:"通书作「安床」"},{key:"入宅",label:"入宅 / 搬家",hint:"通书作「入宅」"},{key:"嫁娶",label:"嫁娶",hint:"通书作「嫁娶」"},{key:"开市",label:"开市 / 开业",hint:"通书作「开市」"},{key:"出行",label:"出行",hint:"远行、出差"},{key:"安葬",label:"安葬",hint:"通书作「安葬」"},{key:"祭祀",label:"祭祀 / 祈福",hint:"通书作「祭祀」"},{key:"纳财",label:"纳财 / 收款",hint:"通书作「纳财」"},{key:"立券",label:"立券 / 签约",hint:"通书作「立券」"}],"C",0,s,"Y",0,d,"y",0,p,"x",0,function(e,a,r=60,s=8,o,c=!1){let h=l(e);if(!h)return[];let g=new Date(`${i(h.y,h.m,h.d)}T00:00:00+08:00`),u=[];for(let e=0;e<r&&u.length<s;e++){let i=new Date(g.getTime()+864e5*e),l=t.Solar.fromYmd(i.getFullYear(),i.getMonth()+1,i.getDate()),r=l.getLunar(),s=r.getDayYi();if(!s.includes(a))continue;let h=String(r.getDayChongDesc?.()??""),m=p(h)||d(String(r.getDayZhi?.()??""));if(o&&m===o)continue;let b=r.getDayTianShenLuck();c&&"吉"!==b||u.push({ymd:l.toYmd(),weekday:n[l.getWeek()]??"",lunar:`${r.getMonthInChinese()}月${r.getDayInChinese()}`,dayGZ:r.getDayInGanZhi(),tianShen:r.getDayTianShen(),luck:r.getDayTianShenLuck(),zhiXing:r.getZhiXing(),yi:s,chong:h,sha:String(r.getDaySha?.()??""),chongZodiac:m})}return u},"u",0,function(e,a,l){let s=t.Solar.fromYmd(e,a,l),o=s.getLunar(),d=o.getPrevJie(),p=o.getNextJie(),c=o.getTimes().slice(0,12).map((e,t)=>({gz:String(e.getGanZhi?.()??""),name:["子时","丑时","寅时","卯时","辰时","巳时","午时","未时","申时","酉时","戌时","亥时"][t]??"",range:r[t]??"",shen:String(e.getTianShen?.()??""),luck:String(e.getTianShenLuck?.()??""),yi:e.getYi?.()??[]}));return{ymd:i(e,a,l),weekday:n[s.getWeek()]??"",lunarMonth:`${o.getMonthInChinese()}月`,lunarDay:o.getDayInChinese(),yearGZ:o.getYearInGanZhi(),monthGZ:o.getMonthInGanZhi(),dayGZ:o.getDayInGanZhi(),shengxiao:o.getYearShengXiao(),jieqi:o.getJieQi()||"",prevJie:d?`${d.getName()}（${d.getSolar().toYmd()}）`:"",nextJie:p?`${p.getName()}（${p.getSolar().toYmd()}）`:"",tianShen:{name:o.getDayTianShen(),type:o.getDayTianShenType(),luck:o.getDayTianShenLuck()},zhiXing:o.getZhiXing(),xiu:{name:o.getXiu(),luck:o.getXiuLuck(),song:o.getXiuSong()},chong:o.getDayChongDesc(),sha:o.getDaySha(),pengzu:[o.getPengZuGan(),o.getPengZuZhi()],positions:{xi:o.getDayPositionXiDesc(),cai:o.getDayPositionCaiDesc(),fu:o.getDayPositionFuDesc()},yi:o.getDayYi(),ji:o.getDayJi(),times:c}},"W",0,function(e){return c.map(t=>{let n=t.terms,a=n.filter(t=>e.yi.includes(t)),i=n.filter(t=>e.ji.includes(t)),l=a.length&&i.length?"两见":a.length?"宜":i.length?"忌":"未提";return{key:t.key,label:t.label,yi:a,ji:i,verdict:l}})},"H",0,function(e){return h.includes(e)},"I",0,m,"g",0,function(e){let t=l(e);if(!t)return null;let n=[t.y-1,t.y,t.y+1].flatMap(e=>m(e)).sort((e,t)=>e.ymd<t.ymd?-1:1),a=new Date(`${e}T00:00:00+08:00`).getTime(),i=null,r=null;for(let e of n)new Date(`${e.ymd}T00:00:00+08:00`).getTime()<=a?i=e:r||(r=e);if(!i||!r)return null;let s=(e,t)=>Math.round((new Date(`${t}T00:00:00+08:00`).getTime()-new Date(`${e}T00:00:00+08:00`).getTime())/864e5);return{today:i.ymd===e?i.name:"",prev:i,next:r,elapsed:s(i.ymd,e),remain:s(e,r.ymd),monthJie:i.name}},"k",0,l,"A",0,i,"P",0,function(){let e=new Date(Date.now()+288e5);return`${e.getUTCFullYear()}-${a(e.getUTCMonth()+1)}-${a(e.getUTCDate())}`}])},49101,e=>{"use strict";var t=e.i(67202),n=e.i(79051);let a=[{key:"开工",item:"修造",note:"正式进场、开始施工"},{key:"拆改",item:"动土",note:"砸墙、开槽、破地面"},{key:"安门",item:"安门",note:"入户门与房门安装"},{key:"安床",item:"安床",note:"主卧床位落定"},{key:"入宅",item:"入宅",note:"搬家进宅"},{key:"开市",item:"开市",note:"门店、办公室开业"}];function i(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}e.s(["$",0,function(e){let{startYmd:t,zodiac:a,rows:l}=e,r=e.span??90,s=l.map(e=>{let t=e.days.map(e=>{let t=(0,n.M)(e.ymd);return`<td><b>${i(e.ymd)}</b> ${i(e.weekday)}<br><span class="g">${i(e.dayGZ)}日 \xb7 ${i(e.tianShen)}${i(e.luck)} \xb7 ${i(e.zhiXing)}日</span><br><span class="s">冲${i(e.chongZodiac)} \xb7 煞${i(e.sha)}</span><br><span class="t">吉时 ${i(t.hours)}</span><br><span class="t">${i(t.avoid)}</span></td>`}).join(""),a=0===e.days.length?`<td colspan="3" class="none">此 ${r} 天内无可用日，建议放宽生肖或延后起算</td>`:"";return`<tr><th>${i(e.key)}<br><span class="n">${i(e.note)}</span></th>${t}${a}</tr>`}).join("");return`<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>装修择日单 ${i(t)}</title>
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
.notes{margin-top:12px;font-size:10px;color:#555;line-height:1.7}
.notes b{color:#1a1a1a}
.sign{margin-top:18px;display:flex;justify-content:space-between;font-size:11px;color:#333}
</style></head><body>
<h1>装修择日单</h1>
<div class="sub">宜忌取通书表 \xb7 只取值神为吉的黄道日 \xb7 已按业主生肖剔除冲日</div>
<div class="meta"><span>起算日：${i(t)}</span><span>业主生肖：${i(a||"未填（未做避冲）")}</span><span>择日范围：往后 ${r} 天</span><span>每节点取前 3 个</span></div>
<table>
<thead><tr><th>节点</th><th>首选</th><th>次选</th><th>备选</th></tr></thead>
<tbody>${s}</tbody>
</table>
<div class="notes">
<b>用法：</b>首选日若与厂家送货、物业报备冲突，顺次用次选、备选，不必回头重排。<br>
<b>吉日：</b>本单只收值神为「吉」的黄道日；值神凶的日子，通书虽写「宜」也不进单。<br>
<b>避冲：</b>日支与业主动物生肖相隔六位即「冲」，通书虽写「宜」亦不用；家中主要居住人（夫妻、老人）生肖最好一并避开，本单只按一位生肖排。<br>
<b>吉时：</b>「吉时」取通书标吉的时辰，并优先取时白一白／六白／八白入中（三白）的那两个；只写时辰名与该时辰钟点，动工当天照此进场即可。<br>
<b>方位：</b>「五黄到X」是当日日白推出来的方位，动土、打孔、拆改避开该方；二黑所到之方不宜安床久坐。<br>
<b>配合：</b>动土方位若当年五黄、二黑所到，宜避开该方位施工，参见本站「住宅风水」流年九宫与「紫白飞星」页。<br>
<b>免责：</b>结构拆改、燃气电路以规范与鉴定为准，择日只管日子，不管安全。
</div>
<div class="sign"><span>排单日期：${i(t)}</span><span>业主确认：____________</span><span>施工方：____________</span></div>
</body></html>`},"m",0,function(e,n,i=3,l=90,r=!0){return a.map(a=>({...a,days:(0,t.x)(e,a.item,l,i,n||void 0,r)}))}])},1067,e=>{"use strict";var t=e.i(71645);e.s(["f",0,function(){let[e,n]=(0,t.useState)(null);return(0,t.useEffect)(()=>{let e=()=>{let e={};new URLSearchParams(window.location.search).forEach((t,n)=>{e[n]=t}),n(e)};return e(),window.addEventListener("popstate",e),()=>window.removeEventListener("popstate",e)},[]),{sp:e??{},ready:null!==e}}])},79051,e=>{"use strict";var t=e.i(55554),n=e.i(67202);let a={坎:"北",艮:"东北",震:"东",巽:"东南",离:"南",坤:"西南",兑:"西",乾:"西北",中:"中宫"},i=[.5,2,4,6,8,10,12,14,16,18,20,22];function l(e){return t.w[e]?.name??`${e}`}function r(e){let a=(0,n.k)(e);if(!a)return null;let r=(0,n.u)(a.y,a.m,a.d),s=(0,t.R)(a.y,a.m,a.d,12,0).day.star,o=(0,t.Q)(s),d=e=>Object.keys(o).find(t=>o[t]===e)??"中",p=r.times.slice(0,12).map((e,n)=>{let r=i[n]??12,s=Math.floor(r),o=Math.round((r-s)*60),d=(0,t.R)(a.y,a.m,a.d,s,o).hour.star,p=1===d||6===d||8===d;return{name:e.name,range:e.range,luck:e.luck,shen:e.shen,star:d,starName:l(d),bai:p,best:"吉"===e.luck&&p}}),c=p.filter(e=>e.best).slice(0,2),h=p.filter(e=>!e.best&&"吉"===e.luck).slice(0,3),g=p.filter(e=>!e.best&&"吉"!==e.luck&&e.bai).slice(0,2);return{ymd:e,dayGZ:r.dayGZ,dayStar:s,dayStarName:l(s),wu:d(5),er:d(2),bai:Object.keys(o).filter(e=>"中"!==e&&[1,6,8].includes(o[e])).map(e=>e),hours:p,bestHours:c,goodHours:h,baiHours:g}}e.s(["x",0,a,"r",0,function(e){let t=r(e);if(!t)return"";let n=t.bestHours.length?t.bestHours:t.goodHours.slice(0,2),i=n.length?n.map(e=>`${e.name} ${e.range}（时白${e.star}${e.bai?"·三白":""}）`).join("、"):t.baiHours.length?`${t.baiHours[0].name} ${t.baiHours[0].range}（时白三白，但通书标凶，慎用）`:"通书十二时辰没有吉时，建议换个日子",l="中"===t.wu?"五黄入中（八方无五黄，中宫动土仍忌）":`动土避 ${t.wu}（${a[t.wu]}）`,s="中"===t.er?"二黑入中（床位不必特别挪）":t.er===t.wu?"":`二黑到 ${t.er}（${a[t.er]}），床不压此方`,o=t.bai.length?`三白到 ${t.bai.map(e=>`${e}（${a[e]}）`).join("、")}`:"";return[i,[l,s].filter(Boolean).join("，"),o].filter(Boolean).join("；")},"M",0,function(e){let t=r(e);if(!t)return{hours:"",avoid:""};let n=t.bestHours.length?t.bestHours:t.goodHours.slice(0,2);return{hours:n.length?n.map(e=>`${e.name}${(e=>{let t=/^(\d{1,2}):\d{2}–(\d{1,2}):\d{2}$/.exec(e);if(!t)return e;let n=Number(t[2])+1;return`${Number(t[1])}–${n}点`})(e.range)}${e.bai?"·三白":""}`).join("、"):"通书无吉时",avoid:"中"===t.wu?"五黄入中，八方无五黄":`五黄${t.wu}（${a[t.wu]}）忌动土${"中"!==t.er&&t.er!==t.wu?`，二黑${t.er}忌床`:""}`}},"o",0,r,"i",0,function(e){let a=(0,n.k)(e);return a?(0,t.R)(a.y,a.m,a.d,12,0).month.index:0}])},55554,e=>{"use strict";var t=e.i(49536);let n={1:{name:"一白贪狼",gua:"坎",wuxing:"水",luck:"吉",note:"主官贵、人缘、远行，水到则通。又名文昌之外的一白，宜催丁贵。"},2:{name:"二黑巨门",gua:"坤",wuxing:"土",luck:"凶",note:"病符星，主疾厄、拖延。到门、到床宜静，不宜久坐。"},3:{name:"三碧禄存",gua:"震",wuxing:"木",luck:"凶",note:"蚩尤星，主口舌、官非、争执。宜化不宜激。"},4:{name:"四绿文曲",gua:"巽",wuxing:"木",luck:"吉",note:"文昌星，主读书、考试、文书。案头、书房喜之。"},5:{name:"五黄廉贞",gua:"中",wuxing:"土",luck:"凶",note:"大煞，主灾病、破财。所到之方忌动土、忌久留，宜静守。"},6:{name:"六白武曲",gua:"乾",wuxing:"金",luck:"吉",note:"主权威、武职、决断，亦主偏财。三白之一。"},7:{name:"七赤破军",gua:"兑",wuxing:"金",luck:"凶",note:"主口舌、损丁、盗失。金气过锐，宜泄不宜助。"},8:{name:"八白左辅",gua:"艮",wuxing:"土",luck:"吉",note:"当运财星，主田宅、积蓄、置业。三白之一。"},9:{name:"九紫右弼",gua:"离",wuxing:"火",luck:"平",note:"主喜庆、婚嫁、名声，火性燥，过则生是非。"}},a=["中","乾","兑","艮","离","坎","坤","震","巽"];function i(e){let t={};return a.forEach((n,a)=>{t[n]=(e-1+a)%9+1}),t}let l="子丑寅卯辰巳午未申酉戌亥";function r(e){return((1-((e-1864)%9+9)%9-1)%9+9)%9+1}function s(e,t){return(((["子","午","卯","酉"].includes(e)?8:["辰","戌","丑","未"].includes(e)?5:2)-t-1)%9+9)%9+1}let o=[{qi:"冬至",base:1,forward:!0},{qi:"雨水",base:7,forward:!0},{qi:"谷雨",base:4,forward:!0},{qi:"夏至",base:9,forward:!1},{qi:"处暑",base:3,forward:!1},{qi:"霜降",base:6,forward:!1}];function d(e,n){let a=e;for(let e=0;e<30;e+=1){let e=a.getPrevJieQi(!0);if(!e)break;let i=e.getName();if(n.includes(i))return{name:i,solar:e.getSolar()};let l=e.getSolar();a=t.Solar.fromYmd(l.getYear(),l.getMonth(),l.getDay()-1).getLunar()}return null}e.s(["y",0,a,"x",0,[{dir:"东南",palace:"巽"},{dir:"南",palace:"离"},{dir:"西南",palace:"坤"},{dir:"东",palace:"震"},{dir:"中宫",palace:"中"},{dir:"西",palace:"兑"},{dir:"东北",palace:"艮"},{dir:"北",palace:"坎"},{dir:"西北",palace:"乾"}],"w",0,n,"R",0,function(e,a,p,c,h){let g,u=t.Solar.fromYmdHms(e,a,p,c,h,0).getLunar(),m=u.getEightChar(),b=`${m.getYearGan()}${m.getYearZhi()}`,f=m.getMonthZhi(),y=m.getDayGan(),x=m.getDayZhi(),$=m.getTimeZhi(),k=(l.indexOf(f)-2+12)%12,w=["正月","二月","三月","四月","五月","六月","七月","八月","九月","十月","冬月","腊月"][k],v=r(u.getYear()),S=s(m.getYearZhi(),k),z=d(u,["冬至","雨水","谷雨","夏至","处暑","霜降"]),_=o.find(e=>e.qi===(z?.name??"冬至"))??o[0],D=function(e,t,n,a){let i="甲乙丙丁戊己庚辛壬癸".indexOf(e),r=l.indexOf(t),s=i;for(;s%12!==r;)s+=10;let o=s%60;return(((a?n+o:n-o)-1)%9+9)%9+1}(y,x,_.base,_.forward),j=d(u,["冬至","夏至"]),N=(j?.name??"冬至")==="冬至",Y=l.indexOf($),T=(g=["子","午","卯","酉"].includes(x)?N?1:9:["辰","戌","丑","未"].includes(x)?N?7:3:N?4:6,(((N?g+Y:g-Y)-1)%9+9)%9+1),C=[],Z=(e,t)=>{let a=n[t],l=i(t),r=Object.entries(l).filter(([,e])=>[1,6,8].includes(e)).map(([e])=>e),s=Object.entries(l).filter(([,e])=>5===e).map(([e])=>e);C.push(`${e}${a.name}入中（${a.wuxing}，${a.luck}）：${a.note}`+(r.length?`三白到${r.join("、")}，这几个方宜起造、安床、开门。`:"")+(s.length?`五黄落${s.join("、")}，此方忌动土、忌久坐。`:""))};return Z("年白",v),Z("月白",S),Z("日白",D),Z("时白",T),{solarText:`${e}年${a}月${p}日 ${String(c).padStart(2,"0")}:${String(h).padStart(2,"0")}`,lunarText:`${u.getYearInGanZhi()}年 ${u.getMonthInChinese()}月${u.getDayInChinese()}`,yearGZ:b,monthGZ:`${m.getMonthGan()}${f}`,dayGZ:`${y}${x}`,hourGZ:`${m.getTimeGan()}${$}`,year:{star:v,grid:i(v)},month:{star:S,grid:i(S),index:k,label:w},day:{star:D,grid:i(D),qi:_.qi,forward:_.forward},hour:{star:T,grid:i(T),yang:N},summary:C}},"Q",0,i,"q",0,s,"D",0,r])}]);