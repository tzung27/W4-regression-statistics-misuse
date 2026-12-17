/* 115 年交通數據分析課程 — 共用函式、頁面導覽、基本圖表 */
const NS="http://www.w3.org/2000/svg";
const C={pri:"#2f6fb3",warn:"#c0392b",ok:"#2e8b57",acc:"#d68910",grid:"#e6e9ef",ink:"#1f2933",mut:"#5b6672",xl:"#217346",pur:"#7d3c98"};
const PAL=["#2f6fb3","#d68910","#2e8b57","#8e44ad","#c0392b","#16a085"];
function el(tag,attrs,parent,text){const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(text!=null)e.textContent=text;if(parent)parent.appendChild(e);return e;}
function clear(s){while(s.firstChild)s.removeChild(s.firstChild);}
function $(id){return document.getElementById(id);}
function on(id,fn){const s=$(id);if(s)fn(s);}
function linreg(x,y){const n=x.length,mx=x.reduce((a,b)=>a+b)/n,my=y.reduce((a,b)=>a+b)/n;let sxy=0,sxx=0,syy=0;for(let i=0;i<n;i++){sxy+=(x[i]-mx)*(y[i]-my);sxx+=(x[i]-mx)**2;syy+=(y[i]-my)**2;}const a=sxy/sxx;return{a,b:my-a*mx,r2:sxy*sxy/(sxx*syy)};}
function fmt(n){return n.toLocaleString("zh-TW");}

/* ================= 課程結構（各週分頁） ================= */
const WEEKS={
  3:{name:"第 3 週｜肇事原因的雙變數討論",dir:"w3",pages:[
    {f:"index.html",n:"首頁",t:"學習地圖：先做哪一個？"},
    {f:"1-concepts.html",n:"① 觀念",t:"雙變數與交叉分析表（白話版）"},
    {f:"2-demo.html",n:"② 課堂示範",t:"跟著老師做一次：性別與肇事原因"},
    {f:"3-homework.html",n:"③ Excel 作業",t:"自己做一次：年齡層與事故形態"},
    {f:"4-checklist.html",n:"④ 繳交檢查",t:"交出去之前最後確認"}]},
  4:{name:"第 4 週｜迴歸與統計資料誤用",dir:"w4",pages:[
    {f:"index.html",n:"首頁",t:"學習地圖：先做哪一個？"},
    {f:"1-concepts.html",n:"① 觀念",t:"迴歸是什麼？（白話版）"},
    {f:"2-demo.html",n:"② 課堂示範",t:"跟著老師做一次：車流量與事故"},
    {f:"3-homework.html",n:"③ Excel 作業",t:"自己做一次：車輛數與事故"},
    {f:"4-misuse.html",n:"④ 統計謬誤",t:"數字和圖表怎麼騙人"},
    {f:"5-worksheet.html",n:"⑤ 學習單",t:"圖表分析學習單怎麼寫"},
    {f:"6-checklist.html",n:"⑥ 繳交檢查",t:"交出去之前最後確認"}]},
  5:{name:"第 5 週｜強制險問卷分析",dir:"w5",pages:[
    {f:"index.html",n:"首頁",t:"學習地圖：先做哪一個？"},
    {f:"1-insurance.html",n:"① 強制險重點",t:"報告的「交通安全介紹」素材"},
    {f:"2-data.html",n:"② 認識問卷",t:"14 個欄位，哪些是類別、哪些是數值"},
    {f:"3-analysis.html",n:"③ 分析示範",t:"用樞紐分析找出 5 個發現"},
    {f:"4-misuse.html",n:"④ 圖表誤用",t:"報告要放的「誤用圖表案例」"},
    {f:"5-report.html",n:"⑤ 報告怎麼做",t:"7 頁簡報一頁一頁寫"},
    {f:"6-checklist.html",n:"⑥ 繳交檢查",t:"上台與繳交前最後確認"}]},
  6:{name:"第 6 週｜小組報告",dir:"w6",pages:[
    {f:"index.html",n:"首頁",t:"學習地圖：交簡報、講 4 分鐘、互評"},
    {f:"1-submit.html",n:"① 繳交簡報",t:"檢查、檔名、上傳到雲端"},
    {f:"2-talk.html",n:"② 4 分鐘報告",t:"時間分配、講稿範例、計時器"},
    {f:"3-peer.html",n:"③ 互評",t:"看什麼、怎麼打分數、評語怎麼寫"},
    {f:"4-checklist.html",n:"④ 當天檢查",t:"繳交、上台、互評最後確認"}]}
};
(function(){
  const wk=document.body.dataset.week|0, cur=document.body.dataset.page|0;
  const root=wk?"../":"";
  const nav=document.querySelector("nav.top");
  if(nav){
    let h='<div class="wrap weeks"><a href="'+root+'index.html"'+(wk?'':' class="cur"')+'>課程首頁</a>';
    for(const k in WEEKS)h+=`<a href="${root}${WEEKS[k].dir}/index.html"${+k===wk?' class="cur"':''}>${WEEKS[k].name}</a>`;
    h+='</div>';
    if(wk)h+='<div class="wrap pages">'+WEEKS[wk].pages.map((p,i)=>`<a href="${p.f}"${i===cur?' class="cur"':''}>${p.n}</a>`).join("")+"</div>";
    nav.innerHTML=h;}
  if(!wk)return;
  const PAGES=WEEKS[wk].pages, N=PAGES.length-1;
  const pr=document.querySelector(".progress");
  if(pr&&cur>0){pr.innerHTML="<span>學習進度：</span>"+PAGES.slice(1).map((p,i)=>{const k=i+1;return (i?'<span class="ln"></span>':'')+`<a class="dot ${k===cur?'on':k<cur?'past':''}" href="${p.f}" title="${p.t}" style="text-decoration:none">${k}</a>`;}).join("")+`<span style="margin-left:6px">第 ${cur} 站，共 ${N} 站</span>`;}
  const pg=document.querySelector(".pager");
  if(pg){let h="";if(cur>0){const p=PAGES[cur-1];h+=`<a href="${p.f}"><small>← 上一站</small><b>${p.n}</b>　${p.t}</a>`;}else h+="<span></span>";
    if(cur<N){const p=PAGES[cur+1];h+=`<a class="next" href="${p.f}"><small>下一站 →</small><b>${p.n}</b>　${p.t}</a>`;}
    pg.innerHTML=h;}
  // 勾選清單記憶（存在自己的瀏覽器）
  document.querySelectorAll(".check input[type=checkbox]").forEach((c,i)=>{const k="w"+wk+"chk:"+location.pathname.split("/").pop()+":"+i;
    try{c.checked=localStorage.getItem(k)==="1";}catch(e){}
    c.addEventListener("change",()=>{try{localStorage.setItem(k,c.checked?"1":"0");}catch(e){}});});
})();


function pie(s,cx,cy,r,vals,labels,ry){const sum=vals.reduce((a,b)=>a+b);let a0=-Math.PI/2;ry=ry||r;
  if(ry<r){let b0=-Math.PI/2;vals.forEach((v,i)=>{const b1=b0+v/sum*2*Math.PI;const pts=[];for(let t=b0;t<=b1+1e-6;t+=0.05){const tt=Math.min(t,b1);if(Math.sin(tt)>0)pts.push([cx+r*Math.cos(tt),cy+ry*Math.sin(tt)]);}
      if(pts.length>1){const d="M"+pts.map(p=>p.join(",")).join("L")+"L"+pts.slice().reverse().map(p=>p[0]+","+(p[1]+28)).join("L")+"Z";el("path",{d,fill:PAL[i],"fill-opacity":.65},s);}b0=b1;});}
  vals.forEach((v,i)=>{const a1=a0+v/sum*2*Math.PI;const large=a1-a0>Math.PI?1:0;
    el("path",{d:`M${cx},${cy}L${cx+r*Math.cos(a0)},${cy+ry*Math.sin(a0)}A${r},${ry} 0 ${large} 1 ${cx+r*Math.cos(a1)},${cy+ry*Math.sin(a1)}Z`,fill:PAL[i],stroke:"#fff","stroke-width":1.5},s);
    const am=(a0+a1)/2;el("text",{x:cx+r*.65*Math.cos(am),y:cy+ry*.65*Math.sin(am)+4,"text-anchor":"middle","font-size":12,fill:"#fff","font-weight":700},s,labels[i]);a0=a1;});}
function bars(s,o){const W=420,H=260,m={l:50,r:15,t:o.title?30:15,b:40};const n=o.cats.length,ns=o.series.length;
  const Y=v=>H-m.b-(v-o.ymin)/(o.ymax-o.ymin)*(H-m.t-m.b);const bw=(W-m.l-m.r)/n;
  if(o.title)el("text",{x:W/2,y:20,"text-anchor":"middle","font-size":14,"font-weight":700,fill:C.ink},s,o.title);
  for(let v=o.ymin;v<=o.ymax+1e-9;v+=o.ystep){el("line",{x1:m.l,x2:W-m.r,y1:Y(v),y2:Y(v),stroke:C.grid},s);el("text",{x:m.l-6,y:Y(v)+4,"text-anchor":"end","font-size":11,fill:C.mut},s,+v.toFixed(2));}
  o.cats.forEach((c,i)=>{el("text",{x:m.l+bw*(i+.5),y:H-m.b+18,"text-anchor":"middle","font-size":12,fill:C.ink},s,c);
    o.series.forEach((se,j)=>{const w=bw*.7/ns,x=m.l+bw*i+bw*.15+j*w,v=se.v[i];el("rect",{x,y:Y(v),width:w-2,height:H-m.b-Y(v),fill:se.c||PAL[j]},s);el("text",{x:x+w/2-1,y:Y(v)-4,"text-anchor":"middle","font-size":11,fill:C.ink},s,v+(o.unit||""));});});
  el("line",{x1:m.l,x2:W-m.r,y1:H-m.b,y2:H-m.b,stroke:"#9aa3ad"},s);
  if(ns>1)o.series.forEach((se,j)=>{el("rect",{x:m.l+j*110,y:H-14,width:10,height:10,fill:se.c||PAL[j]},s);el("text",{x:m.l+14+j*110,y:H-5,"font-size":11,fill:C.ink},s,se.n);});
  if(o.warnAxis){el("text",{x:W-m.r,y:m.t-2,"text-anchor":"end","font-size":11,fill:C.warn,"font-weight":700},s,"⚠ Y 軸從 "+o.ymin+" 開始");}}