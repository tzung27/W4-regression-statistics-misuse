/* 第 3 週｜肇事原因的雙變數討論 — 本週圖表（共用函式在 ../common.js） */

/* ================= 資料（由原始 Excel 逐筆計數） ================= */
const W3={
  demo:{title:"性別與肇事原因",rowName:"性別",colName:"肇事原因",
    rows:["女性","男性"],cols:["未依規定讓車","未保持安全距離","其他原因","轉彎不當"],
    v:[[11,5,19,7],[34,15,77,32]]},
  hw:{title:"年齡層與事故形態",rowName:"年齡層",colName:"事故形態",
    rows:["青年(18-24歲)","中壯年(25-64歲)","高齡者(65歲以上)"],cols:["交叉路口相對撞","追撞/同向擦撞","自撞/跌倒","行人穿越衝撞"],
    v:[[35,26,7,0],[36,47,9,2],[6,2,10,22]]}
};
const sum=a=>a.reduce((x,y)=>x+y,0);
function totals(d){const rt=d.v.map(sum),ct=d.cols.map((_,j)=>sum(d.v.map(r=>r[j])));return{rt,ct,g:sum(rt)};}
const pct=(a,b)=>b?(a/b*100).toFixed(1)+"%":"—";

/* ================= 交叉分析表（四種顯示方式） ================= */
const MODE={count:"項目個數（次數）",total:"總計百分比",col:"欄總和百分比",row:"列總和百分比"};
function ctab(t,d,m){const T=totals(d);
  const val=(a,i,j)=>m==="count"?a:m==="total"?pct(a,T.g):m==="col"?pct(a,j<0?T.g:T.ct[j]):pct(a,i<0?T.g:T.rt[i]);
  // 分母所在的格子：總計百分比 → 右下角；欄 → 最下面一列；列 → 最右邊一欄
  const den=(i,j)=>m==="total"?(i<0&&j<0):m==="col"?(i<0):m==="row"?(j<0):false;
  const td=(a,i,j,b)=>`<td${den(i,j)?' class="den"':''}>${b?"<b>":""}${val(a,i,j)}${b?"</b>":""}</td>`;
  let h=`<tr><th>${d.rowName} ＼ ${d.colName}</th>`+d.cols.map(c=>`<th>${c}</th>`).join("")+"<th>總計</th></tr>";
  d.rows.forEach((r,i)=>{h+=`<tr><th>${r}</th>`+d.v[i].map((a,j)=>td(a,i,j)).join("")+td(T.rt[i],i,-1,1)+"</tr>";});
  h+="<tr><th>總計</th>"+T.ct.map((a,j)=>td(a,-1,j,1)).join("")+td(T.g,-1,-1,1)+"</tr>";
  t.innerHTML=h;
  const cap=document.querySelector(`[data-cap="${t.id}"]`);
  if(cap)cap.innerHTML={count:"每一格是「幾件」。最右邊和最下面是加總。",
    total:`每一格 ÷ <b>全部 ${T.g} 件</b>（黃色格）。整張表加起來 = 100%。回答「這種情況占<b>全部</b>的幾 %？」`,
    col:"每一格 ÷ <b>它那一欄的總計</b>（黃色那一列）。每一<b>欄</b>直直加起來 = 100%。回答「這個"+d.colName+"裡，各"+d.rowName+"占幾 %？」",
    row:"每一格 ÷ <b>它那一列的總計</b>（黃色那一欄）。每一<b>列</b>橫橫加起來 = 100%。回答「這個"+d.rowName+"自己的"+d.colName+"分布是怎樣？」→ <b>比較不同"+d.rowName+"時最公平</b>"}[m];}

/* ================= 直條圖（群組／堆疊／百分比堆疊） ================= */
function colchart(s,d,m){clear(s);const W=640,H=320,mg={l:56,r:16,t:40,b:70};
  const T=totals(d);let cats,series;
  if(m==="byCol"){cats=d.cols;series=d.rows.map((r,i)=>({n:r,v:d.v[i]}));}
  else{cats=d.rows;series=d.cols.map((c,j)=>({n:c,v:d.v.map(r=>r[j])}));}
  const stack=m==="stack"||m==="pct";
  if(m==="pct")series=series.map(se=>({n:se.n,v:se.v.map((a,i)=>a/T.rt[i]*100)}));
  const maxv=m==="pct"?100:stack?Math.max(...T.rt):Math.max(...d.v.flat());
  const step=m==="pct"?20:maxv>120?40:maxv>60?20:10, ymax=Math.ceil(maxv/step)*step;
  const Y=v=>H-mg.b-v/ymax*(H-mg.t-mg.b), bw=(W-mg.l-mg.r)/cats.length;
  el("text",{x:W/2,y:22,"text-anchor":"middle","font-size":15,"font-weight":700,fill:C.ink},s,
    {byRow:`群組直條圖：依${d.rowName}分組`,byCol:`群組直條圖：依${d.colName}分組`,stack:"堆疊直條圖（件數）",pct:"百分比堆疊直條圖（每根 = 100%）"}[m]);
  for(let v=0;v<=ymax;v+=step){el("line",{x1:mg.l,x2:W-mg.r,y1:Y(v),y2:Y(v),stroke:C.grid},s);el("text",{x:mg.l-6,y:Y(v)+4,"text-anchor":"end","font-size":11,fill:C.mut},s,v+(m==="pct"?"%":""));}
  el("text",{x:14,y:(H-mg.b+mg.t)/2,"font-size":12,fill:C.mut,transform:`rotate(-90 14 ${(H-mg.b+mg.t)/2})`,"text-anchor":"middle"},s,m==="pct"?"百分比":"件數");
  cats.forEach((c,i)=>{el("text",{x:mg.l+bw*(i+.5),y:H-mg.b+18,"text-anchor":"middle","font-size":12.5,fill:C.ink},s,c);
    let acc=0;series.forEach((se,j)=>{const v=se.v[i];
      if(stack){const y0=Y(acc),y1=Y(acc+v),x=mg.l+bw*i+bw*.22,w=bw*.56;
        el("rect",{x,y:y1,width:w,height:y0-y1,fill:PAL[j],stroke:"#fff"},s);
        if(y0-y1>14)el("text",{x:x+w/2,y:(y0+y1)/2+4,"text-anchor":"middle","font-size":11,fill:"#fff","font-weight":700},s,m==="pct"?v.toFixed(0)+"%":v);acc+=v;}
      else{const w=bw*.8/series.length,x=mg.l+bw*i+bw*.1+j*w;
        el("rect",{x,y:Y(v),width:w-2,height:H-mg.b-Y(v),fill:PAL[j]},s);
        el("text",{x:x+w/2-1,y:Y(v)-4,"text-anchor":"middle","font-size":10.5,fill:C.ink},s,v);}});});
  el("line",{x1:mg.l,x2:W-mg.r,y1:H-mg.b,y2:H-mg.b,stroke:"#9aa3ad"},s);
  let lx=mg.l;series.forEach((se,j)=>{el("rect",{x:lx,y:H-30,width:11,height:11,fill:PAL[j]},s);const t=el("text",{x:lx+15,y:H-20,"font-size":11.5,fill:C.ink},s,se.n);lx+=t.getComputedTextLength?Math.max(t.getComputedTextLength()+30,70):110;});}

/* ================= 圓餅圖（每個群組一個） ================= */
function pies(s,d){clear(s);const n=d.rows.length,W=640,cw=W/n,r=Math.min(cw/2-30,95),T=totals(d);
  d.rows.forEach((row,i)=>{const cx=cw*(i+.5),cy=140;
    el("text",{x:cx,y:22,"text-anchor":"middle","font-size":14,"font-weight":700,fill:C.ink},s,`${row}（${T.rt[i]} 件）`);
    const vals=d.v[i],labs=vals.map(a=>a?Math.round(a/T.rt[i]*100)+"%":"");
    const nz=vals.map((a,k)=>[a,k]).filter(x=>x[0]>0);let a0=-Math.PI/2;
    nz.forEach(([a,k])=>{const a1=a0+a/T.rt[i]*2*Math.PI,lg=a1-a0>Math.PI?1:0;
      el("path",{d:`M${cx},${cy}L${cx+r*Math.cos(a0)},${cy+r*Math.sin(a0)}A${r},${r} 0 ${lg} 1 ${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)}Z`,fill:PAL[k],stroke:"#fff","stroke-width":1.5},s);
      const am=(a0+a1)/2;if(a1-a0>.3)el("text",{x:cx+r*.64*Math.cos(am),y:cy+r*.64*Math.sin(am)+4,"text-anchor":"middle","font-size":12,fill:"#fff","font-weight":700},s,labs[k]);a0=a1;});});
  let lx=20;d.cols.forEach((c,j)=>{el("rect",{x:lx,y:262,width:11,height:11,fill:PAL[j]},s);el("text",{x:lx+15,y:272,"font-size":12,fill:C.ink},s,c);lx+=c.length*13+34;});}

/* ================= 按鈕切換 ================= */
document.querySelectorAll(".btns[data-w3]").forEach(box=>{
  const id=box.dataset.w3,tgt=$(id),d=W3[box.dataset.set],kind=box.dataset.kind;if(!tgt)return;
  const go=m=>{box.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));
    if(kind==="tab")ctab(tgt,d,m);else if(m==="pie")pies(tgt,d);else colchart(tgt,d,m);};
  box.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>go(b.dataset.m)));
  go(box.querySelector("button.on")?.dataset.m||box.querySelector("button").dataset.m);});
document.querySelectorAll("svg[data-fixed]").forEach(s=>{const [set,m]=s.dataset.fixed.split(":");if(m==="pie")pies(s,W3[set]);else colchart(s,W3[set],m);});
document.querySelectorAll("table[data-fixed]").forEach(t=>{const [set,m]=t.dataset.fixed.split(":");ctab(t,W3[set],m);});

/* ================= 示意圖 ================= */
function arrowDefs(s,id){const d=el("defs",{},s);const mk=el("marker",{id,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto"},d);el("path",{d:"M0,0L10,5L0,10Z",fill:"#9aa3ad"},mk);}
function box(s,x,y,w,h,t,sub,col,fill){el("rect",{x,y,width:w,height:h,rx:10,fill:fill||"#fff",stroke:col,"stroke-width":2},s);
  el("text",{x:x+w/2,y:y+(sub?24:h/2+5),"text-anchor":"middle","font-size":14.5,"font-weight":700,fill:col},s,t);
  if(sub)sub.split("|").forEach((l,i)=>el("text",{x:x+w/2,y:y+45+i*18,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,l));}
function arr(s,x1,y1,x2,y2,id){el("line",{x1,y1,x2,y2,stroke:"#9aa3ad","stroke-width":2,"marker-end":`url(#${id})`},s);}

/* 雙變數的三種組合（簡報 p.2） */
on("typeTree",s=>{arrowDefs(s,"tt");
  box(s,250,10,180,50,"雙變數（兩個變數）",null,C.ink,"#f2f5f9");
  const xs=[20,250,480],cols=[C.pri,C.acc,C.ok];
  const T=[["雙類別變數","例：性別 × 肇事原因|（本週！）"],["一類別＋一數值","例：性別 × 薪資|數值先分組，再當類別"],["雙數值變數","例：車流量 × 事故數|（第 4 週的迴歸）"]];
  const tools=[["交叉分析表（列聯表）","Excel：樞紐分析|圖：群組／堆疊／圓餅"],["先分組 → 交叉分析表","例：薪資分成 3 萬以下、|3–5 萬、5 萬以上"],["散佈圖＋相關係數","第 4 週再學|"]];
  xs.forEach((x,i)=>{arr(s,340,60,x+90,98,"tt");box(s,x,100,180,80,T[i][0],T[i][1],cols[i],i===0?"#eef4fb":"#fff");arr(s,x+90,180,x+90,208,"tt");box(s,x,210,180,80,tools[i][0],tools[i][1],cols[i]);});
  el("rect",{x:14,y:94,width:192,height:202,rx:14,fill:"none",stroke:C.pri,"stroke-width":2,"stroke-dasharray":"6 4"},s);});

/* 原始資料 → 交叉分析表 */
on("rawToTab",s=>{arrowDefs(s,"rt");
  el("text",{x:20,y:22,"font-size":14,"font-weight":700,fill:C.mut},s,"原始資料：一列 = 一件事故");
  const raw=[["性別","肇事原因"],["男性","轉彎不當"],["男性","未依規定讓車"],["男性","其他原因"],["女性","轉彎不當"],["女性","其他原因"],["⋮","⋮"]];
  raw.forEach((r,i)=>{const y=32+i*28;el("rect",{x:20,y,width:70,height:28,fill:i?"#fff":"#e6f2ea",stroke:"#c9ced6"},s);el("rect",{x:90,y,width:130,height:28,fill:i?"#fff":"#e6f2ea",stroke:"#c9ced6"},s);
    el("text",{x:55,y:y+19,"text-anchor":"middle","font-size":13,fill:C.ink,"font-weight":i?400:700},s,r[0]);el("text",{x:155,y:y+19,"text-anchor":"middle","font-size":13,fill:C.ink,"font-weight":i?400:700},s,r[1]);});
  el("text",{x:120,y:240,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,"共 200 列，眼睛數不出規律");
  arr(s,235,130,300,130,"rt");el("text",{x:268,y:118,"text-anchor":"middle","font-size":12,fill:C.xl,"font-weight":700},s,"樞紐分析");el("text",{x:268,y:152,"text-anchor":"middle","font-size":11.5,fill:C.mut},s,"自動數數");
  el("text",{x:310,y:22,"font-size":14,"font-weight":700,fill:C.mut},s,"交叉分析表：兩個變數交叉數數");
  const tab=[["","讓車","距離","其他","轉彎","總計"],["女性","11","5","19","7","42"],["男性","34","15","77","32","158"],["總計","45","20","96","39","200"]];
  tab.forEach((r,i)=>r.forEach((c,j)=>{const x=310+j*52,y=40+i*34;el("rect",{x,y,width:52,height:34,fill:i===0||j===0?"#e8f0fa":(i===3||j===5)?"#f7f7f7":"#fff",stroke:"#c9ced6"},s);el("text",{x:x+26,y:y+22,"text-anchor":"middle","font-size":13,fill:C.ink,"font-weight":i===0||j===0||i===3||j===5?700:400},s,c);}));
  el("text",{x:466,y:200,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,"例：「女性」那列 ×「讓車」那欄 = 11 件");
  el("text",{x:466,y:222,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,"→ 女性因為「未依規定讓車」肇事的有 11 件");});

/* 樞紐分析表欄位窗格示意 */
on("pivotPane",s=>{
  el("rect",{x:330,y:6,width:300,height:300,rx:6,fill:"#fff",stroke:"#c9ced6"},s);
  el("text",{x:344,y:30,"font-size":14,"font-weight":700,fill:C.ink},s,"樞紐分析表欄位");
  el("text",{x:344,y:54,"font-size":12,fill:C.mut},s,"選擇要新增到報表的欄位：");
  ["性別","肇事原因"].forEach((f,i)=>{el("rect",{x:344,y:64+i*26,width:14,height:14,fill:"#fff",stroke:"#888"},s);el("path",{d:`M347,${71+i*26}l3,4l6,-8`,stroke:C.xl,"stroke-width":2,fill:"none"},s);el("text",{x:364,y:76+i*26,"font-size":13,fill:C.ink},s,f);});
  el("text",{x:344,y:134,"font-size":12,fill:C.mut},s,"在下列區域之間拖曳欄位：");
  const Z=[[344,142,"篩選",""],[490,142,"欄","肇事原因"],[344,222,"列","性別"],[490,222,"Σ 值","計數 - 肇事原因"]];
  Z.forEach(([x,y,t,f])=>{el("rect",{x,y,width:128,height:70,fill:"#f8f9fb",stroke:"#d5dae1"},s);el("text",{x:x+8,y:y+18,"font-size":12,fill:C.mut},s,t);
    if(f){el("rect",{x:x+8,y:y+30,width:112,height:26,rx:3,fill:"#e6f2ea",stroke:C.xl},s);el("text",{x:x+64,y:y+48,"text-anchor":"middle","font-size":12,fill:C.ink,"font-weight":700},s,f);}});
  // 左側結果
  el("text",{x:10,y:30,"font-size":13,"font-weight":700,fill:C.mut},s,"拖好之後，左邊自動長出：");
  const tab=[["計數 - 肇事原因",["欄標籤 ▾"]],["列標籤 ▾",["讓車","距離","其他","轉彎","總計"]],["女性",[11,5,19,7,42]],["男性",[34,15,77,32,158]],["總計",[45,20,96,39,200]]];
  tab.forEach((r,i)=>{const y=44+i*30;el("rect",{x:10,y,width:110,height:30,fill:i<2?"#e8f0fa":"#fff",stroke:"#c9ced6"},s);el("rect",{x:120,y,width:190,height:30,fill:i<2?"#e8f0fa":"#fff",stroke:"#c9ced6"},s);
    el("text",{x:16,y:y+20,"font-size":12,fill:C.ink,"font-weight":i<2||i===4?700:400},s,r[0]);
    r[1].forEach((v,k)=>el("text",{x:r[1].length>1?140+k*37:126,y:y+20,"text-anchor":r[1].length>1?"middle":"start","font-size":12,fill:C.ink,"font-weight":i===1||k===4?700:400},s,v));});
  [["列 → 每一列是一個性別",210],["欄 → 每一欄是一種原因",236],["值 → 數有幾件",262]].forEach(([t,y])=>el("text",{x:14,y,"font-size":12.5,fill:C.xl,"font-weight":700},s,"● "+t));});

/* 值的顯示方式選單示意 */
on("showAs",s=>{
  el("rect",{x:20,y:10,width:220,height:200,rx:4,fill:"#fff",stroke:"#c9ced6"},s);
  ["複製","儲存格格式...","重新整理","排序","移除「計數 - 肇事原因」","摘要值方式","值的顯示方式 ▸","值欄位設定..."].forEach((t,i)=>{const y=14+i*24;
    if(i===6)el("rect",{x:22,y,width:216,height:24,fill:"#dbe8f6"},s);el("text",{x:34,y:y+17,"font-size":12.5,fill:C.ink,"font-weight":i===6?700:400},s,t);});
  el("rect",{x:240,y:150,width:230,height:150,rx:4,fill:"#fff",stroke:"#c9ced6"},s);
  [["無計算","= 項目個數",0],["總計百分比","÷ 全部",1],["欄總和百分比","÷ 那一欄的總計",1],["列總和百分比","÷ 那一列的總計",1],["父項列總和百分比...","（用不到）",0]].forEach(([t,d,h],i)=>{const y=154+i*28;
    if(h)el("rect",{x:242,y,width:226,height:28,fill:"#eef6f0"},s);el("text",{x:252,y:y+19,"font-size":12.5,fill:C.ink,"font-weight":h?700:400},s,t);el("text",{x:462,y:y+19,"text-anchor":"end","font-size":11.5,fill:C.xl},s,d);});
  el("text",{x:20,y:236,"font-size":12.5,fill:C.mut},s,"在表格的「數字」上");
  el("text",{x:20,y:256,"font-size":12.5,fill:C.mut},s,"按右鍵就會出現這個選單");});

/* 解讀三段式 */
on("readFlow",s=>{arrowDefs(s,"rf");
  box(s,10,20,190,110,"① 先看整體","看「總計」那一列|哪種最多？各占幾 %？",C.pri);
  box(s,225,20,190,110,"② 再比較群組","看列總和百分比|各組的排名一樣嗎？",C.acc);
  box(s,440,20,190,110,"③ 說出意義","為什麼會這樣？|可以怎麼改善？",C.ok);
  arr(s,200,75,223,75,"rf");arr(s,415,75,438,75,"rf");});
