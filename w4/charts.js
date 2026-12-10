/* 第 4 週｜迴歸與統計資料誤用 — 本週圖表（共用函式在 ../common.js） */

/* ================= 資料 ================= */
const demo={names:"ABCDEFGHIJKLMNO".split("").map(c=>"路口 "+c),
  x:[16.4,17.7,20.9,21.6,23.9,24.1,26.9,27.4,29.4,31.7,38.5,41.8,42.4,44.3,44.6],
  y:[66,51,76,66,75,75,79,90,92,96,122,129,130,144,127]};
const hw={yr:[],x:[12000000,12479167,12958333,13437500,13916667,14395833,14875000,15354167,15833333,16312500,16791667,17270833,17750000,18229167,18708333,19187500,19666667,20145833,20625000,21104167,21583333,22062500,22541667,23020833,23500000],
  y:[168609,198235,189285,208302,211897,214698,217808,242066,247888,245502,280029,277123,271425,292843,290014,301389,316311,308072,330857,345567,333078,343227,365973,353902,373734]};
for(let i=0;i<25;i++)hw.yr.push(2000+i);

/* ================= 表格 ================= */
on("demoTable",t=>{const r=linreg(demo.x,demo.y);let h="<tr><th>Excel 列</th><th>A 路口</th><th>B 日均車流量(千輛)</th><th>C 年度事故數(件)</th><th>直線預測值</th><th>差多少（實際−預測）</th></tr>";
  demo.x.forEach((v,i)=>{const p=r.a*v+r.b,d=demo.y[i]-p;h+=`<tr><td>${i+6}</td><td>${demo.names[i]}</td><td>${v}</td><td>${demo.y[i]}</td><td>${p.toFixed(1)}</td><td style="color:${d>0?C.warn:C.ok}">${d>0?"+":""}${d.toFixed(1)}</td></tr>`;});t.innerHTML=h;});
on("hwTable",u=>{let h="<tr><th>Excel 列</th><th>A 年份</th><th>B 機動車輛登記數(輛)</th><th>C 年度總事故件數(件)</th><th>D 每萬輛事故數（自己新增）</th></tr>";
  hw.x.forEach((v,i)=>h+=`<tr><td>${i+4}</td><td>${hw.yr[i]}</td><td>${fmt(v)}</td><td>${fmt(hw.y[i])}</td><td>${(hw.y[i]/v*1e4).toFixed(1)}</td></tr>`);u.innerHTML=h;});

/* ================= 散佈圖 ================= */
function scatter(svg,o){
  clear(svg);const W=+svg.viewBox.baseVal.width,H=+svg.viewBox.baseVal.height;
  const m={l:o.ml||80,r:30,t:o.title?50:20,b:60};
  const X=v=>m.l+(v-o.xmin)/(o.xmax-o.xmin)*(W-m.l-m.r), Y=v=>H-m.b-(v-o.ymin)/(o.ymax-o.ymin)*(H-m.t-m.b);
  if(o.title)el("text",{x:W/2,y:28,"text-anchor":"middle","font-size":18,"font-weight":700,fill:C.ink},svg,o.title);
  for(let v=o.ymin;v<=o.ymax+1e-9;v+=o.ystep){el("line",{x1:m.l,x2:W-m.r,y1:Y(v),y2:Y(v),stroke:C.grid},svg);el("text",{x:m.l-8,y:Y(v)+4,"text-anchor":"end","font-size":12,fill:C.mut},svg,o.yfmt?o.yfmt(v):v);}
  for(let v=o.xmin;v<=o.xmax+1e-9;v+=o.xstep){el("text",{x:X(v),y:H-m.b+18,"text-anchor":"middle","font-size":12,fill:C.mut},svg,o.xfmt?o.xfmt(v):v);}
  el("line",{x1:m.l,x2:W-m.r,y1:H-m.b,y2:H-m.b,stroke:"#9aa3ad"},svg);el("line",{x1:m.l,x2:m.l,y1:m.t,y2:H-m.b,stroke:"#9aa3ad"},svg);
  el("text",{x:(m.l+W-m.r)/2,y:H-14,"text-anchor":"middle","font-size":14,fill:C.ink},svg,o.xlabel);
  el("text",{x:18,y:(m.t+H-m.b)/2,"text-anchor":"middle","font-size":14,fill:C.ink,transform:`rotate(-90 18 ${(m.t+H-m.b)/2})`},svg,o.ylabel);
  const r=linreg(o.x,o.y);
  if(o.resid){o.x.forEach((v,i)=>{el("line",{x1:X(v),x2:X(v),y1:Y(o.y[i]),y2:Y(r.a*v+r.b),stroke:o.y[i]>r.a*v+r.b?C.warn:C.ok,"stroke-width":2},svg);});}
  if(o.trend){const x1=Math.min(...o.x)-(o.xmax-o.xmin)*.03,x2=Math.max(...o.x)+(o.xmax-o.xmin)*.03;
    el("line",{x1:X(x1),y1:Y(r.a*x1+r.b),x2:X(x2),y2:Y(r.a*x2+r.b),stroke:C.pri,"stroke-width":2,"stroke-dasharray":"3 4"},svg);
    if(o.eq){const g=el("g",{},svg);el("rect",{x:m.l+20,y:m.t+10,width:o.eqW||230,height:52,rx:6,fill:"#eef1f5"},g);
    el("text",{x:m.l+32,y:m.t+32,"font-size":16,"font-weight":700,fill:C.ink},g,o.eq);el("text",{x:m.l+32,y:m.t+54,"font-size":16,"font-weight":700,fill:C.ink},g,o.r2);}}
  o.x.forEach((v,i)=>{el("circle",{cx:X(v),cy:Y(o.y[i]),r:o.r||5,fill:o.color||C.pri,"fill-opacity":.85},svg);
    if(o.labels&&o.labels[i])el("text",{x:X(v)+7,y:Y(o.y[i])-6,"font-size":11,fill:C.mut},svg,o.labels[i]);});
  return {X,Y,r};
}
const demoOpt={x:demo.x,y:demo.y,xmin:10,xmax:50,xstep:5,ymin:40,ymax:160,ystep:20,xlabel:"日均車流量（千輛/日）",ylabel:"年度交通事故數（件）",labels:demo.names.map(s=>s.slice(-1))};
on("demoRaw",s=>scatter(s,Object.assign({},demoOpt,{title:"只有點：先用眼睛看趨勢"})));
on("demoChart",s=>scatter(s,Object.assign({},demoOpt,{title:"日均車流量與年度交通事故數",trend:1,eq:"y = 2.8531x + 8.6371",r2:"R² = 0.957"})));
on("demoResid",s=>scatter(s,Object.assign({},demoOpt,{title:"每個點離直線多遠？（紅＝比預測多，綠＝比預測少）",trend:1,resid:1})));
on("hwChart",s=>scatter(s,{x:hw.x.map(v=>v/1e6),y:hw.y,xmin:10,xmax:25,xstep:2.5,ymin:150000,ymax:400000,ystep:50000,ml:90,
  title:"機動車輛登記數與年度總事故件數（2000–2024）",xlabel:"機動車輛登記數（百萬輛）",ylabel:"年度總事故件數（件）",trend:1,eqW:250,
  eq:"y = 0.0169x − 22823",r2:"R² = 0.9803",yfmt:v=>fmt(v),color:C.xl}));
on("hwWrong",s=>{const W=760,H=360,m={l:90,r:30,t:50,b:60};const n=25;const ymax=25000000;
  const X=i=>m.l+i/(n-1)*(W-m.l-m.r),Y=v=>H-m.b-v/ymax*(H-m.t-m.b);
  el("text",{x:W/2,y:28,"text-anchor":"middle","font-size":17,"font-weight":700,fill:C.warn},s,"✗ 錯誤示範：把 A 欄「年份」也選進去，或選了折線圖");
  for(let v=0;v<=ymax;v+=5000000){el("line",{x1:m.l,x2:W-m.r,y1:Y(v),y2:Y(v),stroke:C.grid},s);el("text",{x:m.l-8,y:Y(v)+4,"text-anchor":"end","font-size":12,fill:C.mut},s,fmt(v));}
  [[hw.x,PAL[0],"機動車輛登記數"],[hw.y,PAL[1],"年度總事故件數"],[hw.yr,PAL[2],"年份"]].forEach(([d,c,nm],k)=>{el("polyline",{points:d.map((v,i)=>X(i)+","+Y(v)).join(" "),fill:"none",stroke:c,"stroke-width":2.5},s);
    el("rect",{x:m.l+20+k*170,y:H-22,width:12,height:12,fill:c},s);el("text",{x:m.l+36+k*170,y:H-12,"font-size":13,fill:C.ink},s,nm);});
  for(let i=0;i<n;i+=4)el("text",{x:X(i),y:H-m.b+18,"text-anchor":"middle","font-size":12,fill:C.mut},s,i+1);
  el("text",{x:W/2,y:m.t+20,"text-anchor":"middle","font-size":13,fill:C.warn},s,"事故件數和年份都被壓在底部，看不出兩個變數的關係");});
on("hwRate",s=>{const W=760,H=300,m={l:70,r:30,t:20,b:50};
  const rate=hw.y.map((v,i)=>v/hw.x[i]*1e4);const ymin=130,ymax=170;
  const X=i=>m.l+i/24*(W-m.l-m.r),Y=v=>H-m.b-(v-ymin)/(ymax-ymin)*(H-m.t-m.b);
  for(let v=ymin;v<=ymax;v+=10){el("line",{x1:m.l,x2:W-m.r,y1:Y(v),y2:Y(v),stroke:C.grid},s);el("text",{x:m.l-8,y:Y(v)+4,"text-anchor":"end","font-size":12,fill:C.mut},s,v);}
  for(let i=0;i<25;i+=4)el("text",{x:X(i),y:H-m.b+18,"text-anchor":"middle","font-size":12,fill:C.mut},s,2000+i);
  el("text",{x:W/2,y:H-10,"text-anchor":"middle","font-size":14,fill:C.ink},s,"年份");
  el("text",{x:18,y:H/2-10,"text-anchor":"middle","font-size":14,fill:C.ink,transform:`rotate(-90 18 ${H/2-10})`},s,"每萬輛事故數（件）");
  el("polyline",{points:rate.map((v,i)=>X(i)+","+Y(v)).join(" "),fill:"none",stroke:C.acc,"stroke-width":2.5},s);
  rate.forEach((v,i)=>el("circle",{cx:X(i),cy:Y(v),r:3.5,fill:C.acc},s));
  el("text",{x:X(0)+6,y:Y(rate[0])+20,"font-size":13,fill:C.ink},s,"2000：140.5");
  el("text",{x:X(24)-6,y:Y(rate[24])-12,"font-size":13,fill:C.ink,"text-anchor":"end"},s,"2024：159.0");
  el("text",{x:W-m.r,y:m.t+6,"font-size":12,fill:C.mut,"text-anchor":"end"},s,"註：此圖 Y 軸從 130 開始，只為看清趨勢；報告中請註明");});

/* ================= 觀念頁：三種相關 ================= */
on("corrTypes",s=>{let seed=7;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  const sets=[{t:"正相關：一起變大",f:x=>x,c:PAL[0]},{t:"負相關：一個變大、一個變小",f:x=>1-x,c:PAL[1]},{t:"沒有相關：亂成一團",f:()=>null,c:PAL[3]}];
  sets.forEach((st,k)=>{const ox=20+k*300,oy=20,w=260,h=170;
    el("rect",{x:ox,y:oy,width:w,height:h,fill:"#fafbfc",stroke:C.grid},s);
    for(let i=0;i<28;i++){const x=rnd();const y=st.f(x)==null?rnd():Math.min(1,Math.max(0,st.f(x)+(rnd()-.5)*.25));
      el("circle",{cx:ox+12+x*(w-24),cy:oy+h-12-y*(h-24),r:4,fill:st.c,"fill-opacity":.8},s);}
    if(k<2){const y0=k==0?0:1,y1=k==0?1:0;el("line",{x1:ox+12,y1:oy+h-12-y0*(h-24),x2:ox+w-12,y2:oy+h-12-y1*(h-24),stroke:C.ink,"stroke-dasharray":"4 4"},s);}
    el("text",{x:ox+w/2,y:oy+h+28,"text-anchor":"middle","font-size":15,fill:C.ink,"font-weight":600},s,st.t);});});
/* R² 鬆緊對照 */
on("r2Compare",s=>{let seed=11;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
  [[0.04,"R² ≈ 0.96：點很貼近直線","預測很準"],[0.22,"R² ≈ 0.6：點比較散","預測只能參考"]].forEach(([noise,t,sub],k)=>{const ox=20+k*440,oy=20,w=400,h=170;
    el("rect",{x:ox,y:oy,width:w,height:h,fill:"#fafbfc",stroke:C.grid},s);
    el("line",{x1:ox+12,y1:oy+h-12,x2:ox+w-12,y2:oy+12,stroke:C.ink,"stroke-dasharray":"4 4"},s);
    for(let i=0;i<30;i++){const x=rnd();const y=Math.min(1,Math.max(0,x+(rnd()-.5)*noise*2.2));el("circle",{cx:ox+12+x*(w-24),cy:oy+h-12-y*(h-24),r:4,fill:k?C.acc:C.pri,"fill-opacity":.8},s);}
    el("text",{x:ox+w/2,y:oy+h+26,"text-anchor":"middle","font-size":15,"font-weight":700,fill:C.ink},s,t);
    el("text",{x:ox+w/2,y:oy+h+46,"text-anchor":"middle","font-size":13,fill:C.mut},s,sub);});});
/* 斜率拉桿 */
on("slopeSvg",s=>{const inp=$("slopeIn"),out=$("slopeOut"),out2=$("slopeOut2");
  const r=linreg(demo.x,demo.y);
  const render=()=>{const xv=+inp.value;const o=scatter(s,Object.assign({},demoOpt,{trend:1,title:""}));const yv=r.a*xv+r.b;
    el("line",{x1:o.X(xv),x2:o.X(xv),y1:o.Y(40),y2:o.Y(yv),stroke:C.acc,"stroke-width":2,"stroke-dasharray":"5 4"},s);
    el("line",{x1:o.X(10),x2:o.X(xv),y1:o.Y(yv),y2:o.Y(yv),stroke:C.acc,"stroke-width":2,"stroke-dasharray":"5 4"},s);
    el("circle",{cx:o.X(xv),cy:o.Y(yv),r:8,fill:C.acc,stroke:"#fff","stroke-width":2},s);
    out.textContent=xv.toFixed(0);out2.textContent=yv.toFixed(1);};
  inp.addEventListener("input",render);render();});

/* ================= Excel 示意圖 ================= */
function xlGrid(s,ox,oy,cols,rows,cw,rh,sel){
  cols.forEach((c,j)=>{el("rect",{x:ox+40+j*cw,y:oy,width:cw,height:22,fill:"#f3f3f3",stroke:"#d0d0d0"},s);el("text",{x:ox+40+j*cw+cw/2,y:oy+15,"text-anchor":"middle","font-size":12,fill:"#444"},s,c);});
  rows.forEach((r,i)=>{const y=oy+22+i*rh;el("rect",{x:ox,y,width:40,height:rh,fill:"#f3f3f3",stroke:"#d0d0d0"},s);el("text",{x:ox+20,y:y+rh/2+4,"text-anchor":"middle","font-size":12,fill:"#444"},s,r[0]);
    r.slice(1).forEach((v,j)=>{el("rect",{x:ox+40+j*cw,y,width:cw,height:rh,fill:"#fff",stroke:"#e0e0e0"},s);el("text",{x:ox+46+j*cw,y:y+rh/2+4,"font-size":12,fill:"#222"},s,v);});});
  if(sel){const [c0,c1,r0,r1]=sel;el("rect",{x:ox+40+c0*cw,y:oy+22+r0*rh,width:(c1-c0+1)*cw,height:(r1-r0+1)*rh,fill:"rgba(33,115,70,.12)",stroke:C.xl,"stroke-width":2.5},s);}
}
on("xlSelect",s=>{
  const rows=[["4","編號","身高","體重"],["5","觀察路口/路段","日均車流量(千輛)","年度交通事故數(件)"],["6","路口 A","16.4","66"],["7","路口 B","17.7","51"],["8","路口 C","20.9","76"],["⋮","⋮","⋮","⋮"],["20","路口 O","44.6","127"]];
  xlGrid(s,10,10,["A","B","C"],rows,170,28,[1,2,1,6]);
  el("text",{x:420,y:24,"font-size":13,fill:C.warn},s,"✗ 第 4 列是範本舊標題，不要選");
  el("text",{x:60,y:240,"font-size":14,fill:C.xl,"font-weight":700},s,"綠框＝選取範圍 B5:C20 → 左邊 B 欄自動變 X 軸，右邊 C 欄變 Y 軸");});
on("xlSelectHw",s=>{
  const rows=[["3","年份","機動車輛登記數(輛)","年度總事故件數(件)"],["4","2000","12000000","168609"],["5","2001","12479167","198235"],["6","2002","12958333","189285"],["⋮","⋮","⋮","⋮"],["28","2024","23500000","373734"]];
  xlGrid(s,10,10,["A","B","C"],rows,170,30,[1,2,0,5]);
  el("rect",{x:50,y:32,width:170,height:180,fill:"rgba(192,57,43,.08)",stroke:C.warn,"stroke-dasharray":"5 4","stroke-width":2},s);
  el("text",{x:135,y:225,"text-anchor":"middle","font-size":13,fill:C.warn,"font-weight":700},s,"✗ A 欄年份不要選");
  el("text",{x:390,y:225,"text-anchor":"middle","font-size":13,fill:C.xl,"font-weight":700},s,"✓ 只選 B3:C28");});
on("xlRibbon",s=>{
  el("rect",{x:0,y:0,width:640,height:30,fill:C.xl},s);
  ["檔案","常用","插入","頁面配置","公式","資料"].forEach((t,i)=>{const x=20+i*70;if(t==="插入"){el("rect",{x:x-8,y:4,width:56,height:26,fill:"#fff",rx:3},s);el("text",{x:x+20,y:22,"text-anchor":"middle","font-size":14,fill:C.xl,"font-weight":700},s,t);}else el("text",{x:x+20,y:21,"text-anchor":"middle","font-size":14,fill:"#fff"},s,t);});
  el("rect",{x:0,y:30,width:640,height:62,fill:"#f8f8f8",stroke:"#ddd"},s);
  ["建議圖表","直條圖","折線圖","圓形圖","XY 散佈圖"].forEach((t,i)=>{const x=20+i*92;const o=i===4;
    el("rect",{x,y:38,width:80,height:46,rx:4,fill:o?"#d7ebdf":"#fff",stroke:o?C.xl:"#ccc","stroke-width":o?2:1},s);el("text",{x:x+40,y:66,"text-anchor":"middle","font-size":12,fill:"#333"},s,t);});
  el("text",{x:510,y:66,"font-size":12,fill:"#888"},s,"「圖表」群組");
  el("rect",{x:388,y:96,width:240,height:96,fill:"#fff",stroke:"#bbb"},s);el("text",{x:398,y:114,"font-size":12,fill:"#666"},s,"散佈圖");
  [0,1,2].forEach(i=>{const x=398+i*72;el("rect",{x,y:122,width:62,height:60,fill:i===0?"#d7ebdf":"#fafafa",stroke:i===0?C.xl:"#ddd","stroke-width":i===0?2:1},s);
    [[12,44],[24,34],[34,30],[46,18],[52,14]].forEach(p=>el("circle",{cx:x+p[0],cy:122+p[1],r:3,fill:C.pri},s));
    if(i>0)el("polyline",{points:[[12,44],[24,34],[34,30],[46,18],[52,14]].map(p=>(x+p[0])+","+(122+p[1])).join(" "),fill:"none",stroke:C.pri},s);});
  el("text",{x:20,y:130,"font-size":14,fill:C.xl,"font-weight":700},s,"① 點上方「插入」");el("text",{x:20,y:152,"font-size":14,fill:C.xl,"font-weight":700},s,"② 點「XY 散佈圖」圖示");el("text",{x:20,y:174,"font-size":14,fill:C.xl,"font-weight":700},s,"③ 選第一個（只有點、沒有線）");});
on("xlPlus",s=>{
  el("rect",{x:10,y:10,width:300,height:210,fill:"#fff",stroke:"#999"},s);
  [[50,180],[80,160],[110,150],[140,120],[170,110],[200,90],[230,70],[260,50]].forEach(p=>el("circle",{cx:p[0],cy:p[1],r:4,fill:C.pri},s));
  el("rect",{x:316,y:12,width:26,height:26,fill:"#fff",stroke:C.xl,"stroke-width":2},s);el("text",{x:329,y:31,"text-anchor":"middle","font-size":20,fill:C.xl,"font-weight":700},s,"+");
  el("rect",{x:350,y:12,width:280,height:200,fill:"#fafafa",stroke:"#bbb"},s);el("text",{x:362,y:34,"font-size":14,"font-weight":700,fill:"#333"},s,"圖表項目");
  [["座標軸",1],["座標軸標題",2],["圖表標題",2],["資料標籤",0],["格線",1],["圖例",0],["趨勢線",0]].forEach(([t,c],i)=>{const y=52+i*22;
    el("rect",{x:362,y:y-9,width:13,height:13,fill:c?C.xl:"#fff",stroke:"#666"},s);if(c)el("text",{x:364,y:y+2,"font-size":11,fill:"#fff"},s,"✓");
    el("text",{x:384,y:y+3,"font-size":13,fill:c===2?C.xl:"#333","font-weight":c===2?700:400},s,t);});
  el("text",{x:510,y:80,"font-size":13,fill:C.xl,"font-weight":700},s,"← 勾這兩個");
  el("text",{x:160,y:240,"text-anchor":"middle","font-size":13,fill:C.xl,"font-weight":700},s,"① 先點一下圖表，右上角才會出現 ＋");});
on("xlTrend",s=>{
  el("rect",{x:10,y:10,width:270,height:240,fill:"#fff",stroke:"#ccc"},s);
  [[40,200],[70,180],[100,170],[130,140],[160,130],[190,100],[220,80],[250,60]].forEach((p,i)=>el("circle",{cx:p[0],cy:p[1],r:5,fill:C.pri,stroke:i===5?C.ink:"none","stroke-width":2},s));
  el("rect",{x:195,y:100,width:150,height:120,fill:"#fff",stroke:"#999"},s);
  ["刪除","重設以符合樣式","變更數列圖表類型…","選取資料…","加入資料標籤","加入趨勢線…"].forEach((t,i)=>{const y=100+i*20;const o=i===5;if(o)el("rect",{x:196,y,width:148,height:20,fill:"#d7ebdf"},s);el("text",{x:205,y:y+15,"font-size":12,fill:o?C.xl:"#333","font-weight":o?700:400},s,t);});
  el("text",{x:20,y:32,"font-size":13,fill:C.xl,"font-weight":700},s,"① 在任一個藍點上按右鍵");
  el("rect",{x:370,y:10,width:260,height:240,fill:"#fafafa",stroke:"#ccc"},s);el("text",{x:382,y:32,"font-size":14,"font-weight":700,fill:"#333"},s,"趨勢線格式");
  ["指數","線性","對數","多項式","乘冪","移動平均"].forEach((t,i)=>{const y=52+i*22;const o=i===1;el("circle",{cx:390,cy:y,r:6,fill:"#fff",stroke:"#666"},s);if(o)el("circle",{cx:390,cy:y,r:3.5,fill:C.xl},s);el("text",{x:402,y:y+4,"font-size":12,fill:o?C.xl:"#444","font-weight":o?700:400},s,t);});
  ["在圖表上顯示方程式","在圖表上顯示 R 平方值"].forEach((t,i)=>{const y=196+i*24;el("rect",{x:383,y:y-8,width:12,height:12,fill:C.xl},s);el("text",{x:385,y:y+2,"font-size":11,fill:"#fff"},s,"✓");el("text",{x:402,y:y+3,"font-size":12,fill:C.xl,"font-weight":700},s,t);});
  el("text",{x:510,y:76,"font-size":13,fill:C.xl,"font-weight":700},s,"② 選「線性」");el("text",{x:490,y:176,"font-size":13,fill:C.xl,"font-weight":700},s,"③ 往下捲，勾兩項");});
on("xlAxis",s=>{
  el("rect",{x:10,y:10,width:250,height:200,fill:"#fff",stroke:"#ccc"},s);
  [[0,3.6],[1,4.4]].forEach(([i,v])=>{const h=v/5*150;el("rect",{x:70+i*100,y:180-h,width:60,height:h,fill:C.pri},s);el("text",{x:100+i*100,y:175-h,"text-anchor":"middle","font-size":12},s,v+"%");});
  el("line",{x1:40,x2:240,y1:180,y2:180,stroke:"#999"},s);el("line",{x1:40,x2:40,y1:25,y2:180,stroke:C.xl,"stroke-width":4},s);
  el("text",{x:30,y:184,"text-anchor":"end","font-size":11,fill:"#666"},s,"0");
  el("text",{x:150,y:202,"text-anchor":"middle","font-size":12,fill:C.xl,"font-weight":700},s,"① 對 Y 軸數字快按兩下");
  el("rect",{x:290,y:10,width:340,height:200,fill:"#fafafa",stroke:"#ccc"},s);
  el("text",{x:302,y:34,"font-size":14,"font-weight":700,fill:"#333"},s,"座標軸格式　▸ 座標軸選項");
  [["最小值","0","重設"],["最大值","5.0","重設"],["主要","1.0","自動"]].forEach((r,i)=>{const y=52+i*38;
    el("text",{x:302,y:y+18,"font-size":13,fill:"#333"},s,r[0]);
    el("rect",{x:370,y,width:120,height:26,fill:"#fff",stroke:i<2?C.xl:"#bbb","stroke-width":i<2?2:1},s);
    el("text",{x:380,y:y+18,"font-size":13,fill:"#222"},s,r[1]);
    el("text",{x:505,y:y+18,"font-size":12,fill:i<2?C.xl:"#888"},s,r[2]);});
  el("text",{x:302,y:180,"font-size":12,fill:C.xl,"font-weight":700},s,"② 最小值輸入 0，按 Enter");
  el("text",{x:302,y:198,"font-size":12,fill:C.xl,"font-weight":700},s,"③ 兩張圖要比較時，最大值設一樣");});
on("xlFunc",s=>{
  const rows=[["5","","斜率 a","=SLOPE(C6:C20,B6:B20)","2.853"],["6","","截距 b","=INTERCEPT(C6:C20,B6:B20)","8.637"],["7","","R²","=RSQ(C6:C20,B6:B20)","0.957"],["8","","預測 50 千輛","=FORECAST.LINEAR(50,C6:C20,B6:B20)","151.3"]];
  ["E","F","G"].forEach((c,j)=>{const w=[110,280,80][j],x=50+[0,110,390][j];el("rect",{x,y:10,width:w,height:22,fill:"#f3f3f3",stroke:"#d0d0d0"},s);el("text",{x:x+w/2,y:25,"text-anchor":"middle","font-size":12,fill:"#444"},s,c);});
  rows.forEach((r,i)=>{const y=32+i*30;el("rect",{x:10,y,width:40,height:30,fill:"#f3f3f3",stroke:"#d0d0d0"},s);el("text",{x:30,y:y+19,"text-anchor":"middle","font-size":12},s,r[0]);
    [[50,110,r[2],"#222"],[160,280,r[3],"#8a2d55"],[440,80,r[4],C.xl]].forEach(([x,w,t,c])=>{el("rect",{x,y,width:w,height:30,fill:"#fff",stroke:"#e0e0e0"},s);el("text",{x:x+6,y:y+19,"font-size":12,fill:c,"font-family":"Consolas,monospace","font-weight":c===C.xl?700:400},s,t);});});
  el("text",{x:260,y:172,"text-anchor":"middle","font-size":13,fill:C.mut},s,"F 欄是你輸入的公式；按 Enter 後格子裡會顯示 G 欄這樣的數字");});

/* ================= 謬誤頁 ================= */
on("salary",s=>{const v=[30000,27000,29700],lab=["原本","減薪 10%","再加薪 10%"],cols=[C.pri,C.warn,C.acc];
  const Y=x=>170-x/30000*130;v.forEach((x,i)=>{const X=40+i*130;el("rect",{x:X,y:Y(x),width:80,height:170-Y(x),fill:cols[i],rx:3},s);el("text",{x:X+40,y:Y(x)-6,"text-anchor":"middle","font-size":14,"font-weight":700,fill:C.ink},s,fmt(x));el("text",{x:X+40,y:186,"text-anchor":"middle","font-size":13,fill:C.mut},s,lab[i]);});
  el("line",{x1:30,x2:410,y1:Y(30000),y2:Y(30000),stroke:C.pri,"stroke-dasharray":"4 4"},s);
  el("text",{x:125,y:Y(28500),"font-size":12,fill:C.warn},s,"−3,000");el("text",{x:255,y:Y(28500),"font-size":12,fill:C.acc},s,"+2,700");});
const draw={
  multi(s,v){if(v==0){pie(s,210,135,105,[28,22,22,14,10,4],["不需要","髒亂","吵雜","吸菸","老舊","其他"]);el("text",{x:210,y:254,"text-anchor":"middle","font-size":12,fill:C.warn,"font-weight":700},s,"80 人勾了 100 次 → 合計 125%，不是 100%！");}
    else bars(s,{cats:["不需要","環境髒亂","吵雜","有人吸菸","設備老舊","其他"],series:[{v:[35,28,28,18,13,5],c:C.pri}],ymin:0,ymax:40,ystep:10,unit:"%",title:"不喜歡網咖的原因（可複選，n=80）"});},
  pie3d(s,v){const vals=[22,27,40,11],lab=["A 22%","B 27%","O 40%","AB 11%"];if(v==0)pie(s,210,115,170,vals,lab,62);else pie(s,210,130,110,vals,lab);},
  store(s,v){if(v==0){pie(s,105,130,90,[40,20,30],["漫畫44%","小說22%","雜誌33%"]);pie(s,315,130,90,[50,70,70],["漫畫26%","小說37%","雜誌37%"]);el("text",{x:105,y:245,"text-anchor":"middle","font-size":13,fill:C.ink},s,"忠孝門市（90 萬）");el("text",{x:315,y:245,"text-anchor":"middle","font-size":13,fill:C.ink},s,"信義門市（190 萬）");}
    else bars(s,{cats:["漫畫","小說","雜誌"],series:[{n:"忠孝門市",v:[40,20,30]},{n:"信義門市",v:[50,70,70]}],ymin:0,ymax:80,ystep:20,title:"各類書籍銷售金額（萬元）"});},
  rate(s,v){const d=[2.97,3.08,2.65,2.82,2.8,2.82,2.79,2.67,2.7];const ymin=v==0?2.5:0,ymax=v==0?3.1:3.5;const W=420,H=260,m={l:50,r:15,t:30,b:40};
    const X=i=>m.l+(i+.5)*(W-m.l-m.r)/9,Y=x=>H-m.b-(x-ymin)/(ymax-ymin)*(H-m.t-m.b);
    el("text",{x:W/2,y:20,"text-anchor":"middle","font-size":14,"font-weight":700,fill:C.ink},s,"貸款利率（%）");
    const st=v==0?0.1:0.5;for(let y=ymin;y<=ymax+1e-9;y+=st){el("line",{x1:m.l,x2:W-m.r,y1:Y(y),y2:Y(y),stroke:C.grid},s);el("text",{x:m.l-6,y:Y(y)+4,"text-anchor":"end","font-size":11,fill:C.mut},s,y.toFixed(1));}
    el("polyline",{points:d.map((x,i)=>X(i)+","+Y(x)).join(" "),fill:"none",stroke:v==0?C.warn:C.pri,"stroke-width":2.5},s);
    d.forEach((x,i)=>{el("circle",{cx:X(i),cy:Y(x),r:3.5,fill:v==0?C.warn:C.pri},s);el("text",{x:X(i),y:H-m.b+18,"text-anchor":"middle","font-size":11,fill:C.mut},s,(i+1)+"月");});
    if(v==0)el("text",{x:W-m.r,y:m.t-2,"text-anchor":"end","font-size":11,fill:C.warn,"font-weight":700},s,"⚠ Y 軸從 2.5 開始");},
  defect(s,v){bars(s,{cats:["本公司產品","其他公司產品"],series:[{v:[3.6,4.4],c:v==0?C.warn:C.pri}],ymin:v==0?3.5:0,ymax:v==0?4.5:5,ystep:v==0?.2:1,unit:"%",title:"產品不良率",warnAxis:v==0});},
  scale(s,v){const a=[60,20,50],b=[300,400,700];clear(s);
    const mk=(ox,vals,name,ymax,col)=>{const g=el("g",{transform:`translate(${ox},0)`},s);const H=260,m={l:40,b:40,t:30},w=170;const Y=x=>H-m.b-x/ymax*(H-m.t-m.b);
      el("text",{x:w/2+20,y:20,"text-anchor":"middle","font-size":14,"font-weight":700,fill:C.ink},g,name);
      for(let y=0;y<=ymax;y+=ymax/4){el("line",{x1:m.l,x2:m.l+w-20,y1:Y(y),y2:Y(y),stroke:C.grid},g);el("text",{x:m.l-5,y:Y(y)+4,"text-anchor":"end","font-size":10,fill:C.mut},g,y);}
      ["面膜","保養品","化妝品"].forEach((c,i)=>{const x=m.l+8+i*48;el("rect",{x,y:Y(vals[i]),width:34,height:H-m.b-Y(vals[i]),fill:col},g);el("text",{x:x+17,y:Y(vals[i])-4,"text-anchor":"middle","font-size":11,fill:C.ink},g,vals[i]);el("text",{x:x+17,y:H-m.b+16,"text-anchor":"middle","font-size":11,fill:C.ink},g,c);});};
    if(v==0){mk(0,a,"A 公司",80,PAL[0]);mk(210,b,"B 公司",800,PAL[1]);el("text",{x:210,y:254,"text-anchor":"middle","font-size":12,fill:C.warn,"font-weight":700},s,"⚠ 左圖最大 80、右圖最大 800");}
    else{mk(0,a,"A 公司",800,PAL[0]);mk(210,b,"B 公司",800,PAL[1]);el("text",{x:210,y:254,"text-anchor":"middle","font-size":12,fill:C.ok,"font-weight":700},s,"✓ 兩張圖刻度相同（0–800）");}}
};
document.querySelectorAll(".btns[data-for]").forEach(box=>{const id=box.dataset.for,s=$(id);if(!s)return;
  const go=v=>{clear(s);draw[box.dataset.draw||id](s,+v);box.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.v==v));};
  box.addEventListener("click",e=>{if(e.target.dataset.v!=null)go(e.target.dataset.v);});go(0);});
document.querySelectorAll("svg.wsfig").forEach(s=>draw[s.dataset.draw](s,+s.dataset.v));

on("flowSheet",s=>{
  const box=(x,y,w,h,t,sub,col)=>{el("rect",{x,y,width:w,height:h,rx:10,fill:"#fff",stroke:col,"stroke-width":2},s);el("text",{x:x+w/2,y:y+(sub?24:h/2+5),"text-anchor":"middle","font-size":15,"font-weight":700,fill:col},s,t);if(sub)sub.split("|").forEach((l,i)=>el("text",{x:x+w/2,y:y+46+i*18,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,l));};
  const arr=(x1,y1,x2,y2)=>{el("line",{x1,y1,x2,y2,stroke:"#9aa3ad","stroke-width":2,"marker-end":"url(#ah)"},s);};
  const d=el("defs",{},s);const mk=el("marker",{id:"ah",viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto"},d);el("path",{d:"M0,0L10,5L0,10Z",fill:"#9aa3ad"},mk);
  box(20,20,200,110,"① 看資料類型","類別 or 數值？|單選 or 複選？",C.pri);
  box(250,20,200,110,"② 看圖表類型","圓餅、長條、折線、|立體？合適嗎？",C.pri);
  box(480,20,200,110,"③ 看座標軸","原點是 0 嗎？|兩張圖刻度一樣嗎？",C.pri);
  box(710,20,170,110,"④ 看數字","絕對 or 相對？|基值相同嗎？",C.pri);
  arr(220,75,248,75);arr(450,75,478,75);arr(680,75,708,75);
  box(20,170,200,110,"複選題用圓餅","→ 改長條圖",C.warn);box(250,170,200,110,"立體圖誤差","→ 改平面圖",C.warn);
  box(480,170,200,110,"原點/刻度誤導","→ 從 0 開始、|統一刻度",C.warn);box(710,170,170,110,"基值不同","→ 換算成比率|（每萬人、%）",C.warn);
  [120,350,580,795].forEach(x=>arr(x,130,x,168));});

/* 首頁：作業之間的關係圖 */
on("mapSvg",s=>{
  const d=el("defs",{},s);const mk=el("marker",{id:"am",viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto"},d);el("path",{d:"M0,0L10,5L0,10Z",fill:"#7b8794"},mk);
  const B=(x,y,w,h,fill,stroke,t1,t2,t3)=>{el("rect",{x,y,width:w,height:h,rx:12,fill,stroke,"stroke-width":2},s);el("text",{x:x+w/2,y:y+26,"text-anchor":"middle","font-size":15,"font-weight":700,fill:stroke},s,t1);if(t2)el("text",{x:x+w/2,y:y+48,"text-anchor":"middle","font-size":12.5,fill:C.ink},s,t2);if(t3)el("text",{x:x+w/2,y:y+66,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,t3);};
  const A=(x1,y1,x2,y2,t)=>{el("line",{x1,y1,x2,y2,stroke:"#7b8794","stroke-width":2,"marker-end":"url(#am)"},s);if(t)el("text",{x:(x1+x2)/2,y:(y1+y2)/2-6,"text-anchor":"middle","font-size":12,fill:C.mut},s,t);};
  el("text",{x:20,y:22,"font-size":14,"font-weight":700,fill:C.mut},s,"老師的講義（來源）");
  el("text",{x:20,y:172,"font-size":14,"font-weight":700,fill:C.mut},s,"要交的作業");
  B(20,32,250,80,"#eef4fb",C.pri,"簡報〈迴歸〉","四步驟＋散佈圖＋趨勢線","p.2–9 用的就是課堂示範資料");
  B(450,32,250,80,"#fdf3e3",C.acc,"簡報〈統計的謬誤〉","數字的錯覺 I–IV","圖表的誤導 I–V");
  B(20,182,190,84,"#e6f2ea",C.xl,"① 課堂示範（迴歸）","15 個路口","有完成檔可對答案");
  B(240,182,190,84,"#e6f2ea",C.xl,"② Excel 4 作業","25 年資料","同樣步驟，自己做");
  B(470,182,230,84,"#fdf3e3",C.acc,"③ 圖表分析學習單","找出圖表哪裡騙人","需上傳");
  A(110,112,110,180,"");A(150,112,320,180,"");A(575,112,585,180,"");
  A(210,224,238,224,"");
  el("line",{x1:575,y1:112,x2:360,y2:180,stroke:"#b6bec8","stroke-width":1.5,"stroke-dasharray":"5 4","marker-end":"url(#am)"},s);
  el("text",{x:395,y:128,"font-size":12,fill:C.mut},s,"作業討論也會用到");});
