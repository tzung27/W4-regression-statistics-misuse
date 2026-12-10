/* 第 5 週｜強制險問卷分析 — 本週圖表（共用函式在 ../common.js） */

/* ================= 資料（由「問卷資料.xlsx」300 筆逐筆計數） ================= */
const W5={
  km:{rowName:"每週行駛公里",colName:"過去3年事故次數",unit:"人",
    rows:["1–100","101–200","201–300","301 以上"],cols:["0 次","1 次","2 次","3 次以上"],
    v:[[129,26,10,8],[65,12,5,1],[14,12,3,6],[3,6,0,0]]},
  sex:{rowName:"性別",colName:"過去3年事故次數",unit:"人",
    rows:["女性","男性"],cols:["0 次","1 次","2 次","3 次以上"],
    v:[[107,27,4,4],[104,29,14,11]]},
  know:{rowName:"是否了解強制險範圍",colName:"是否有加保附加險",unit:"人",
    rows:["完全了解","部分了解","不了解"],cols:["有","無"],
    v:[[19,50],[50,112],[12,57]]},
  claim:{rowName:"過去3年事故次數",colName:"是否曾理賠",unit:"人",
    rows:["0 次","1 次","2 次","3 次以上"],cols:["否","是"],
    v:[[211,0],[13,43],[7,11],[5,10]]}
};
/* 每一筆：[年齡, 駕齡, 每週公里, 滿意度, 月薪] */
const PTS=[[46,30,42,5,155038],[37,20,75,3,99900],[46,30,81,3,79417],[38,21,322,5,51555],[61,41,64,2,34109],[52,33,75,4,61641],[49,29,138,3,47561],[23,4,93,3,48117],[39,18,1,3,30900],[47,26,113,4,39835],[50,34,54,3,26823],[38,22,79,1,65793],[63,44,80,4,35133],[45,28,188,3,150726],[32,12,201,3,29010],[31,15,150,2,44247],[46,29,20,3,115040],[49,29,245,2,23826],[46,28,33,4,81057],[37,17,81,5,22108],[53,35,41,4,42235],[22,6,192,3,38138],[32,11,243,5,36106],[41,20,38,3,98516],[50,32,84,3,89250],[45,27,113,3,61567],[27,10,102,5,38079],[53,37,149,3,14703],[58,41,5,4,60782],[61,42,87,4,39352],[44,24,238,4,25407],[65,44,136,3,46135],[47,27,248,4,45692],[44,27,326,5,36250],[40,21,130,4,52018],[31,14,209,4,163447],[36,16,33,3,32804],[40,21,89,4,78125],[35,14,65,5,160407],[40,19,242,4,53111],[18,0,39,2,47033],[52,36,73,5,76742],[19,1,22,3,42505],[42,21,116,3,51384],[41,22,46,3,18054],[38,17,356,2,38372],[32,12,129,5,94747],[50,31,41,3,42227],[46,26,35,3,132082],[49,33,67,3,42363],[32,15,75,4,65938],[52,35,71,3,25182],[27,8,71,4,36089],[43,24,51,4,32367],[26,7,196,4,42566],[48,31,81,2,60950],[28,12,59,4,29100],[52,35,291,3,20026],[18,0,66,2,41482],[24,3,62,2,61237],[37,17,28,4,101278],[41,24,75,2,19624],[56,40,170,5,13235],[41,20,262,3,29431],[47,26,5,3,89533],[27,9,18,4,19941],[35,17,32,4,28950],[29,10,247,4,104509],[37,20,52,5,33755],[40,24,60,4,39317],[31,12,74,3,45241],[45,26,7,4,63903],[47,30,285,4,36617],[18,0,58,5,13298],[24,7,17,3,37323],[29,12,28,2,49641],[32,13,100,2,10000],[39,20,53,3,85359],[40,21,258,4,35308],[26,8,159,2,14788],[35,16,187,1,30313],[30,14,54,3,113843],[52,35,186,2,64263],[36,19,55,3,44043],[30,10,62,2,37535],[47,28,88,4,10712],[32,15,219,2,38886],[18,0,81,4,72802],[34,16,21,4,23907],[30,10,257,3,56365],[24,3,74,3,25090],[42,24,63,4,57415],[41,25,74,2,18041],[41,21,68,3,50009],[66,50,60,3,17713],[33,17,175,2,15629],[18,0,292,3,30078],[32,14,25,4,33297],[33,15,81,3,42754],[44,28,421,2,22371],[50,33,106,2,30052],[41,24,127,3,38487],[18,0,181,3,79177],[34,15,80,4,78032],[36,16,518,3,42699],[23,5,8,3,96933],[48,29,125,3,38206],[34,18,90,4,150812],[28,9,227,5,93104],[37,18,99,4,30754],[27,11,71,2,27449],[40,20,1,2,34523],[48,32,232,4,76909],[36,20,41,3,24809],[26,6,108,3,57092],[23,7,136,3,47939],[42,24,278,4,88700],[29,9,120,5,22493],[35,14,1,3,32555],[30,13,50,2,24721],[34,15,92,3,79123],[52,35,1,5,140208],[30,10,74,5,60101],[39,21,105,4,68297],[26,10,110,4,26756],[33,13,171,3,85698],[34,13,178,5,23707],[34,17,134,3,40505],[37,19,121,3,26907],[26,8,226,4,33335],[36,18,45,2,55867],[56,35,67,3,91654],[29,12,226,4,20361],[49,32,54,3,25081],[65,44,216,2,45986],[37,20,84,3,38512],[56,37,257,3,48375],[24,4,50,2,26131],[54,34,60,2,28603],[42,24,51,2,21693],[54,33,44,3,52419],[29,8,281,3,28677],[41,23,87,5,59270],[26,5,167,2,61073],[36,19,56,5,45747],[19,2,175,5,83341],[39,21,126,4,62592],[29,8,82,5,89479],[31,14,249,2,25258],[49,33,197,5,72520],[18,0,54,3,48687],[28,9,116,3,37507],[28,11,67,4,116839],[44,23,30,3,25844],[53,36,103,4,40629],[36,15,39,4,44890],[33,17,183,3,35021],[53,34,138,4,65182],[45,24,265,2,105011],[39,20,18,4,76961],[53,34,112,3,20240],[41,25,344,2,24859],[32,12,162,3,71103],[55,38,54,4,22951],[44,25,51,4,37819],[32,11,125,4,21213],[27,7,33,1,11816],[38,19,21,4,13584],[43,27,44,4,26416],[36,16,156,3,59236],[33,16,67,3,43752],[40,24,61,2,47310],[60,44,104,2,51481],[44,23,134,2,38261],[46,25,41,3,78899],[38,19,4,4,43548],[45,24,163,3,44004],[40,24,97,2,107089],[48,31,75,4,33081],[37,18,239,3,46619],[47,29,86,4,46609],[41,23,49,4,90177],[49,33,60,3,80112],[24,8,131,3,20682],[35,17,1,2,23788],[62,45,198,2,42192],[60,43,328,3,43039],[71,54,82,3,125435],[45,25,88,5,59395],[36,19,82,4,39842],[50,32,107,3,59297],[33,16,96,4,17402],[52,33,15,3,50285],[27,9,71,4,57844],[49,33,71,3,11484],[20,2,1,3,23125],[40,24,191,4,36532],[61,44,60,4,22491],[18,0,191,3,38070],[44,24,59,5,39251],[34,13,78,5,17101],[59,38,8,5,39975],[18,2,85,2,54014],[23,6,260,5,97946],[68,51,17,3,16467],[34,13,172,3,21772],[38,20,57,2,54826],[35,17,162,3,129505],[47,31,28,1,29393],[35,17,197,3,43606],[37,20,170,5,29684],[28,9,31,5,11084],[42,25,109,3,22082],[45,25,70,3,64489],[53,33,114,4,35524],[46,30,1,2,31042],[44,27,46,4,36367],[39,19,182,3,29941],[56,37,58,4,15236],[24,3,40,2,18617],[33,13,212,3,33276],[34,13,92,4,31562],[30,9,49,4,15169],[42,22,177,3,58398],[36,19,68,4,65962],[47,28,50,5,69208],[26,5,299,5,42724],[41,20,133,3,76290],[56,38,140,3,31573],[29,11,128,5,18553],[33,17,138,4,22698],[43,22,81,4,153738],[31,11,89,2,30004],[31,12,55,2,20530],[33,17,36,4,39531],[36,19,84,4,75894],[29,13,62,1,53277],[74,53,164,2,40892],[28,9,111,3,67115],[36,16,41,4,41502],[61,41,100,3,20059],[40,21,4,4,24385],[40,22,61,3,61799],[18,0,97,4,17745],[49,30,192,4,30031],[45,29,215,3,60045],[39,23,94,4,28026],[28,7,59,5,80347],[33,16,305,4,26996],[38,18,92,3,25260],[51,31,133,4,89529],[43,25,256,2,17457],[18,0,137,3,10000],[20,1,117,3,24186],[32,16,80,3,38703],[52,35,5,5,41041],[19,0,121,5,68814],[38,20,24,3,39223],[35,15,90,4,20563],[36,16,387,3,31404],[51,34,30,3,22140],[53,33,296,3,26424],[41,22,191,4,62882],[18,2,198,5,38858],[51,31,87,4,42225],[53,35,53,2,108147],[29,8,188,3,45461],[29,8,55,5,19955],[56,37,63,2,25875],[29,13,77,5,41385],[52,34,107,3,16187],[44,26,115,1,77601],[49,31,93,5,25136],[40,21,31,3,19490],[48,30,114,2,43359],[18,0,27,3,111717],[28,12,208,1,52299],[28,11,107,3,80397],[32,14,118,3,43767],[38,20,66,3,31391],[45,24,51,4,37358],[47,29,55,4,48190],[22,5,91,4,59455],[41,22,52,4,22606],[32,11,31,5,27972],[28,7,31,4,74514],[56,35,111,4,110403],[35,17,39,4,114390],[41,25,50,3,180947],[29,13,61,3,90972],[46,29,104,2,11373],[33,16,27,4,81251],[31,15,24,2,23057],[31,11,71,4,57239],[49,29,267,2,21597],[58,41,151,2,48382],[47,28,115,3,55384],[19,1,82,4,60731],[35,15,117,3,17744],[69,50,208,3,59082]];
const sum=a=>a.reduce((x,y)=>x+y,0);
function totals(d){const rt=d.v.map(sum),ct=d.cols.map((_,j)=>sum(d.v.map(r=>r[j])));return{rt,ct,g:sum(rt)};}
const pct=(a,b)=>b?(a/b*100).toFixed(1)+"%":"—";

/* ================= 交叉分析表（四種顯示方式） ================= */
function ctab(t,d,m){const T=totals(d);
  const val=(a,i,j)=>m==="count"?a:m==="total"?pct(a,T.g):m==="col"?pct(a,j<0?T.g:T.ct[j]):pct(a,i<0?T.g:T.rt[i]);
  const den=(i,j)=>m==="total"?(i<0&&j<0):m==="col"?(i<0):m==="row"?(j<0):false;
  const td=(a,i,j,b)=>`<td${den(i,j)?' class="den"':''}>${b?"<b>":""}${val(a,i,j)}${b?"</b>":""}</td>`;
  let h=`<tr><th>${d.rowName} ＼ ${d.colName}</th>`+d.cols.map(c=>`<th>${c}</th>`).join("")+"<th>總計</th></tr>";
  d.rows.forEach((r,i)=>{h+=`<tr><th>${r}</th>`+d.v[i].map((a,j)=>td(a,i,j)).join("")+td(T.rt[i],i,-1,1)+"</tr>";});
  h+="<tr><th>總計</th>"+T.ct.map((a,j)=>td(a,-1,j,1)).join("")+td(T.g,-1,-1,1)+"</tr>";
  t.innerHTML=h;
  const cap=document.querySelector(`[data-cap="${t.id}"]`);
  if(cap)cap.innerHTML={count:"每一格是「幾個人」。最右邊和最下面是加總。",
    total:`每一格 ÷ <b>全部 ${T.g} 人</b>（黃色格）。整張表加起來 = 100%。`,
    col:"每一格 ÷ <b>它那一欄的總計</b>（黃色那一列）。每一<b>欄</b>直直加起來 = 100%。",
    row:"每一格 ÷ <b>它那一列的總計</b>（黃色那一欄）。每一<b>列</b>橫橫加起來 = 100%。→ <b>比較不同"+d.rowName+"時最公平</b>，因為各組人數不一樣多。"}[m];}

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
    {byRow:`群組直條圖：依${d.rowName}分組（人數）`,byCol:`群組直條圖：依${d.colName}分組（人數）`,stack:"堆疊直條圖（人數）",pct:"百分比堆疊直條圖（每根 = 100%）"}[m]);
  for(let v=0;v<=ymax;v+=step){el("line",{x1:mg.l,x2:W-mg.r,y1:Y(v),y2:Y(v),stroke:C.grid},s);el("text",{x:mg.l-6,y:Y(v)+4,"text-anchor":"end","font-size":11,fill:C.mut},s,v+(m==="pct"?"%":""));}
  el("text",{x:14,y:(H-mg.b+mg.t)/2,"font-size":12,fill:C.mut,transform:`rotate(-90 14 ${(H-mg.b+mg.t)/2})`,"text-anchor":"middle"},s,m==="pct"?"百分比":"人數");
  cats.forEach((c,i)=>{el("text",{x:mg.l+bw*(i+.5),y:H-mg.b+18,"text-anchor":"middle","font-size":12.5,fill:C.ink},s,c);
    let acc=0;series.forEach((se,j)=>{const v=se.v[i];
      if(stack){const y0=Y(acc),y1=Y(acc+v),x=mg.l+bw*i+bw*.22,w=bw*.56;
        el("rect",{x,y:y1,width:w,height:y0-y1,fill:PAL[j],stroke:"#fff"},s);
        if(y0-y1>14)el("text",{x:x+w/2,y:(y0+y1)/2+4,"text-anchor":"middle","font-size":11,fill:"#fff","font-weight":700},s,m==="pct"?v.toFixed(0)+"%":v);acc+=v;}
      else{const w=bw*.8/series.length,x=mg.l+bw*i+bw*.1+j*w;
        el("rect",{x,y:Y(v),width:w-2,height:H-mg.b-Y(v),fill:PAL[j]},s);
        el("text",{x:x+w/2-1,y:Y(v)-4,"text-anchor":"middle","font-size":10.5,fill:C.ink},s,v);}});});
  el("line",{x1:mg.l,x2:W-mg.r,y1:H-mg.b,y2:H-mg.b,stroke:"#9aa3ad"},s);
  let lx=mg.l;series.forEach((se,j)=>{el("rect",{x:lx,y:H-30,width:11,height:11,fill:PAL[j]},s);el("text",{x:lx+15,y:H-20,"font-size":11.5,fill:C.ink},s,se.n);lx+=se.n.length*13+34;});}

/* ================= 圓餅圖（每個群組一個） ================= */
function pies(s,d){clear(s);const n=d.rows.length,W=640,cw=W/n,r=Math.min(cw/2-30,95),T=totals(d);
  d.rows.forEach((row,i)=>{const cx=cw*(i+.5),cy=140;
    el("text",{x:cx,y:22,"text-anchor":"middle","font-size":14,"font-weight":700,fill:C.ink},s,`${row}（${T.rt[i]} 人）`);
    const vals=d.v[i];let a0=-Math.PI/2;
    vals.forEach((a,k)=>{if(!a)return;const a1=a0+a/T.rt[i]*2*Math.PI,lg=a1-a0>Math.PI?1:0;
      el("path",{d:`M${cx},${cy}L${cx+r*Math.cos(a0)},${cy+r*Math.sin(a0)}A${r},${r} 0 ${lg} 1 ${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)}Z`,fill:PAL[k],stroke:"#fff","stroke-width":1.5},s);
      const am=(a0+a1)/2;if(a1-a0>.3)el("text",{x:cx+r*.64*Math.cos(am),y:cy+r*.64*Math.sin(am)+4,"text-anchor":"middle","font-size":12,fill:"#fff","font-weight":700},s,Math.round(a/T.rt[i]*100)+"%");a0=a1;});});
  let lx=20;d.cols.forEach((c,j)=>{el("rect",{x:lx,y:262,width:11,height:11,fill:PAL[j]},s);el("text",{x:lx+15,y:272,"font-size":12,fill:C.ink},s,c);lx+=c.length*13+34;});}

/* ================= 按鈕切換 ================= */
document.querySelectorAll(".btns[data-w5]").forEach(box=>{
  const id=box.dataset.w5,tgt=$(id),d=W5[box.dataset.set],kind=box.dataset.kind;if(!tgt)return;
  const go=m=>{box.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));
    if(kind==="tab")ctab(tgt,d,m);else if(m==="pie")pies(tgt,d);else colchart(tgt,d,m);};
  box.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>go(b.dataset.m)));
  go(box.querySelector("button.on")?.dataset.m||box.querySelector("button").dataset.m);});
document.querySelectorAll("svg[data-fixed]").forEach(s=>{const [set,m]=s.dataset.fixed.split(":");if(m==="pie")pies(s,W5[set]);else colchart(s,W5[set],m);});
document.querySelectorAll("table[data-fixed]").forEach(t=>{const [set,m]=t.dataset.fixed.split(":");ctab(t,W5[set],m);});

/* ================= 單一數列長條圖（可設定 Y 軸起點，用來示範截斷） ================= */
/* o={title,cats,v,ymin,ymax,step,unit,ylab,colors,notes,hl} */
function hbar(s,o){clear(s);const W=640,H=300,mg={l:60,r:16,t:42,b:52};
  const Y=v=>H-mg.b-(Math.max(v,o.ymin)-o.ymin)/(o.ymax-o.ymin)*(H-mg.t-mg.b),bw=(W-mg.l-mg.r)/o.cats.length;
  el("text",{x:W/2,y:24,"text-anchor":"middle","font-size":15,"font-weight":700,fill:o.bad?C.warn:C.ink},s,o.title);
  for(let v=o.ymin;v<=o.ymax+1e-9;v+=o.step){el("line",{x1:mg.l,x2:W-mg.r,y1:Y(v),y2:Y(v),stroke:C.grid},s);el("text",{x:mg.l-6,y:Y(v)+4,"text-anchor":"end","font-size":11,fill:C.mut},s,+v.toFixed(2)+(o.unit||""));}
  if(o.ylab)el("text",{x:14,y:(H-mg.b+mg.t)/2,"font-size":12,fill:C.mut,transform:`rotate(-90 14 ${(H-mg.b+mg.t)/2})`,"text-anchor":"middle"},s,o.ylab);
  o.cats.forEach((c,i)=>{const v=o.v[i],w=Math.min(bw*.6,90),x=mg.l+bw*(i+.5)-w/2;
    el("rect",{x,y:Y(v),width:w,height:H-mg.b-Y(v),fill:(o.colors&&o.colors[i])||PAL[0]},s);
    el("text",{x:x+w/2,y:Y(v)-5,"text-anchor":"middle","font-size":12,"font-weight":700,fill:C.ink},s,(o.fmt?o.fmt(v):v)+(o.unit||""));
    el("text",{x:mg.l+bw*(i+.5),y:H-mg.b+18,"text-anchor":"middle","font-size":12.5,fill:C.ink},s,c);
    if(o.notes&&o.notes[i])el("text",{x:mg.l+bw*(i+.5),y:H-mg.b+35,"text-anchor":"middle","font-size":11,fill:C.mut},s,o.notes[i]);});
  el("line",{x1:mg.l,x2:W-mg.r,y1:H-mg.b,y2:H-mg.b,stroke:"#9aa3ad"},s);
  if(o.ymin>0){const y=H-mg.b;el("path",{d:`M${mg.l-8},${y-4}l6,-6l6,6`,stroke:C.warn,"stroke-width":2,fill:"none"},s);}}

/* ================= 散佈圖＋趨勢線 ================= */
function scatter(s,xi,yi,o){clear(s);const W=640,H=330,mg={l:62,r:20,t:40,b:50};
  const X=PTS.map(p=>p[xi]),Yv=PTS.map(p=>p[yi]);const R=linreg(X,Yv);
  const sx=v=>mg.l+(v-o.x0)/(o.x1-o.x0)*(W-mg.l-mg.r),sy=v=>H-mg.b-(v-o.y0)/(o.y1-o.y0)*(H-mg.t-mg.b);
  el("text",{x:W/2,y:22,"text-anchor":"middle","font-size":15,"font-weight":700,fill:C.ink},s,o.title);
  for(let v=o.y0;v<=o.y1;v+=o.ys){el("line",{x1:mg.l,x2:W-mg.r,y1:sy(v),y2:sy(v),stroke:C.grid},s);el("text",{x:mg.l-6,y:sy(v)+4,"text-anchor":"end","font-size":11,fill:C.mut},s,v);}
  for(let v=o.x0;v<=o.x1;v+=o.xs)el("text",{x:sx(v),y:H-mg.b+16,"text-anchor":"middle","font-size":11,fill:C.mut},s,v);
  el("text",{x:(mg.l+W-mg.r)/2,y:H-10,"text-anchor":"middle","font-size":12.5,fill:C.ink},s,o.xl);
  el("text",{x:14,y:(H-mg.b+mg.t)/2,"font-size":12.5,fill:C.ink,transform:`rotate(-90 14 ${(H-mg.b+mg.t)/2})`,"text-anchor":"middle"},s,o.yl);
  X.forEach((x,i)=>{const j=o.jit?(((i*37)%11)-5)/5*o.jit:0;el("circle",{cx:sx(x),cy:sy(Yv[i]+j),r:3,fill:PAL[0],"fill-opacity":.45},s);});
  const a=o.x0,b=o.x1;el("line",{x1:sx(a),y1:sy(R.a*a+R.b),x2:sx(b),y2:sy(R.a*b+R.b),stroke:C.warn,"stroke-width":2.5,"stroke-dasharray":"7 4"},s);
  const sg=R.b<0?" − ":" + ";
  el("rect",{x:W-mg.r-232,y:mg.t+2,width:228,height:46,rx:6,fill:"#fff",stroke:"#e0c3c0"},s);
  el("text",{x:W-mg.r-222,y:mg.t+20,"font-size":12.5,fill:C.warn,"font-weight":700},s,`y = ${R.a.toFixed(o.ad||3)}x${sg}${Math.abs(R.b).toFixed(2)}`);
  el("text",{x:W-mg.r-222,y:mg.t+39,"font-size":12.5,fill:C.warn,"font-weight":700},s,`R² = ${R.r2.toFixed(4)}`);}
on("scAge",s=>scatter(s,0,1,{title:"年齡 × 駕齡（300 人）",xl:"年齡（歲）",yl:"駕齡（年）",x0:10,x1:80,xs:10,y0:0,y1:70,ys:10}));
on("scKm",s=>scatter(s,2,3,{title:"每週行駛公里 × 對強制險滿意度（300 人）",xl:"每週平均行駛公里",yl:"滿意度（1–5）",x0:0,x1:550,xs:50,y0:0,y1:6,ys:1,jit:.18,ad:4}));

/* ================= 肇事主因（排除「無」） ================= */
const CAUSE={cats:["其他原因","未保持行車安全距離","未依規定讓車","酒後駕駛失控","轉彎不當","違反號誌/標誌管制"],v:[30,24,11,9,9,6]};
on("chCause",s=>hbar(s,{title:"有事故的 89 人：肇事主因（人數）",cats:["其他","未保持距離","未依規定讓車","酒後駕駛","轉彎不當","違反號誌"],v:CAUSE.v,ymin:0,ymax:35,step:5,ylab:"人數",colors:[ "#9aa3ad",PAL[0],PAL[0],C.warn,PAL[0],PAL[0]]}));

/* ================= 平均值（樞紐：摘要值方式 → 平均值） ================= */
const SAT={claim:{cats:["沒有理賠過（236 人）","曾經理賠（64 人）"],v:[3.42,3.09]}};
on("chSat",s=>hbar(s,{title:"是否曾理賠 × 對強制險的平均滿意度",cats:SAT.claim.cats,v:SAT.claim.v,ymin:0,ymax:5,step:1,ylab:"平均滿意度（1–5）",fmt:v=>v.toFixed(2),colors:[PAL[0],PAL[1]]}));

/* ================= 誤用 vs 正確：切換按鈕 ================= */
const MIS={
  axis:{bad:{bad:1,title:"✗ Y 軸從 3.0 開始：看起來差了 4 倍",cats:SAT.claim.cats,v:SAT.claim.v,ymin:3,ymax:3.5,step:.1,ylab:"平均滿意度",fmt:v=>v.toFixed(2),colors:[PAL[0],PAL[1]]},
        good:{title:"✓ Y 軸從 0 開始（滿分 5）：其實只差 0.33 分",cats:SAT.claim.cats,v:SAT.claim.v,ymin:0,ymax:5,step:1,ylab:"平均滿意度",fmt:v=>v.toFixed(2),colors:[PAL[0],PAL[1]]}},
  abs:{bad:{bad:1,title:"✗ 只看人數：機車出事的人最多",cats:["機車","汽車","小貨車/商用車"],v:[47,34,7],ymin:0,ymax:50,step:10,ylab:"有事故的人數",colors:[PAL[1],PAL[1],PAL[1]],notes:["","",""]},
       good:{title:"✓ 看比例：每 100 位騎士／駕駛有幾位出事",cats:["機車","汽車","小貨車/商用車"],v:[26.7,32.1,41.2],ymin:0,ymax:50,step:10,unit:"%",ylab:"有事故的比例",colors:[PAL[2],PAL[2],PAL[2]],notes:["47 ÷ 176 人","34 ÷ 106 人","7 ÷ 17 人"]}},
  small:{bad:{bad:1,title:"✗ 大客車事故率 100%？最危險？",cats:["大客車/大車","小貨車/商用車","汽車","機車"],v:[100,41.2,32.1,26.7],ymin:0,ymax:100,step:20,unit:"%",ylab:"有事故的比例",colors:[C.warn,PAL[0],PAL[0],PAL[0]]},
         good:{title:"✓ 標出人數，樣本太少的不下結論",cats:["大客車/大車","小貨車/商用車","汽車","機車"],v:[100,41.2,32.1,26.7],ymin:0,ymax:100,step:20,unit:"%",ylab:"有事故的比例",colors:["#d5dae1","#b9cde6",PAL[0],PAL[0]],notes:["只有 1 人！","17 人（偏少）","106 人","176 人"]}}
};
function piePlain(s,vals,labs,title,cols){clear(s);const cx=230,cy=160,r=115,T=sum(vals);let a0=-Math.PI/2;
  el("text",{x:320,y:22,"text-anchor":"middle","font-size":15,"font-weight":700,fill:C.warn},s,title);
  vals.forEach((a,k)=>{const a1=a0+a/T*2*Math.PI,lg=a1-a0>Math.PI?1:0;
    el("path",{d:`M${cx},${cy}L${cx+r*Math.cos(a0)},${cy+r*Math.sin(a0)}A${r},${r} 0 ${lg} 1 ${cx+r*Math.cos(a1)},${cy+r*Math.sin(a1)}Z`,fill:cols[k],stroke:"#fff","stroke-width":1.5},s);
    const am=(a0+a1)/2;if(a1-a0>.35)el("text",{x:cx+r*.6*Math.cos(am),y:cy+r*.6*Math.sin(am)+4,"text-anchor":"middle","font-size":12,fill:"#fff","font-weight":700},s,Math.round(a/T*100)+"%");a0=a1;});
  labs.forEach((l,k)=>{el("rect",{x:390,y:60+k*26,width:12,height:12,fill:cols[k]},s);el("text",{x:408,y:71+k*26,"font-size":12.5,fill:C.ink},s,`${l}（${vals[k]}）`);});}
MIS.pie={bad:s=>piePlain(s,[211,30,24,11,9,9,6],["無（沒出事）","其他原因","未保持距離","未依規定讓車","酒後駕駛","轉彎不當","違反號誌"],"✗ 把「無」也畫進去：七成是「沒出事」",["#d5dae1",PAL[0],PAL[1],PAL[2],C.warn,PAL[3],PAL[5]]),
  good:s=>hbar(s,{title:"✓ 篩選掉「無」，只看有事故的 89 人，由多到少排",cats:["其他","未保持距離","未依規定讓車","酒後駕駛","轉彎不當","違反號誌"],v:CAUSE.v,ymin:0,ymax:35,step:5,ylab:"人數",colors:["#9aa3ad",PAL[0],PAL[0],C.warn,PAL[0],PAL[0]]})};
document.querySelectorAll(".btns[data-mis]").forEach(box=>{const s=$(box.dataset.mis),k=box.dataset.case;
  const go=m=>{box.querySelectorAll("button").forEach(b=>b.classList.toggle("on",b.dataset.m===m));const c=MIS[k][m];typeof c==="function"?c(s):hbar(s,c);
    const cap=document.querySelector(`[data-mcap="${box.dataset.mis}"]`);if(cap)cap.querySelectorAll("[data-m]").forEach(p=>p.style.display=p.dataset.m===m?"":"none");};
  box.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>go(b.dataset.m)));go("bad");});

/* ================= 示意圖 ================= */
function arrowDefs(s,id){const d=el("defs",{},s);const mk=el("marker",{id,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto"},d);el("path",{d:"M0,0L10,5L0,10Z",fill:"#9aa3ad"},mk);}
function box(s,x,y,w,h,t,sub,col,fill){el("rect",{x,y,width:w,height:h,rx:10,fill:fill||"#fff",stroke:col,"stroke-width":2},s);
  el("text",{x:x+w/2,y:y+(sub?24:h/2+5),"text-anchor":"middle","font-size":14.5,"font-weight":700,fill:col},s,t);
  if(sub)sub.split("|").forEach((l,i)=>el("text",{x:x+w/2,y:y+45+i*18,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,l));}
function arr(s,x1,y1,x2,y2,id){el("line",{x1,y1,x2,y2,stroke:"#9aa3ad","stroke-width":2,"marker-end":`url(#${id})`},s);}

/* 報告的骨架：介紹 + 數據 → 結論 */
on("storyFlow",s=>{arrowDefs(s,"sf");
  box(s,10,20,190,100,"交通安全介紹","強制險簡報裡的|一個主題（第 3 頁）",C.pri,"#eef4fb");
  box(s,10,150,190,100,"數據分析","問卷 300 人，至少|4 個欄位（第 4 頁）",C.xl,"#eef6f0");
  box(s,250,85,170,100,"把兩者接起來","數據證明了什麼？|跟強制險有什麼關係？",C.acc);
  box(s,470,85,160,100,"結論與建議","第 5 頁|一段完整的話",C.ok,"#eef6f0");
  arr(s,200,70,248,118,"sf");arr(s,200,200,248,152,"sf");arr(s,420,135,468,135,"sf");});

/* 車險的架構（簡報 p.15、p.19） */
on("insTree",s=>{arrowDefs(s,"it");
  box(s,230,6,180,46,"汽機車保險",null,C.ink,"#f2f5f9");
  box(s,40,90,220,92,"強制險（一定要保）","法律規定，沒保會被罰|只賠「人」：醫療、失能、死亡|不賠車子、財物",C.pri,"#eef4fb");
  box(s,380,90,220,92,"任意險（自己選）","第三人責任險、超額責任險|車體損失險（甲乙丙式）|竊盜損失險、駕駛人傷害險",C.acc);
  arr(s,300,52,150,88,"it");arr(s,340,52,490,88,"it");
  el("text",{x:150,y:208,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,"第一層保障（基本保障）");
  el("text",{x:490,y:208,"text-anchor":"middle","font-size":12.5,fill:C.mut},s,"第二、三層保障（補不足）");
  el("text",{x:320,y:236,"text-anchor":"middle","font-size":13,fill:C.ink,"font-weight":700},s,"問卷裡的「是否有加保附加險」，指的就是右邊這一類");});
