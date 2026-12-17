/* 第 6 週｜小組報告 — 4 分鐘時間表、計時器、互評計分表（共用函式在 ../common.js） */
const SEG=[
 {t:"開場",s:10,p:"第 1 張",w:"題目和組別",k:"大家好，我們是第○組。我們想知道：<b>開車越多，真的越危險嗎？</b>"},
 {t:"主題",s:15,p:"第 2 張",w:"用了哪些資料",k:"我們分析了 <b>300 人的問卷</b>，用了里程、事故次數、性別、理賠等 <b>6 個欄位</b>，再和強制險的知識一起看。"},
 {t:"強制險介紹",s:30,p:"第 4 張",w:"賠什麼、不賠什麼",k:"強制險是每台車都一定要保的。重點只有一句：<b>只賠「人」，不賠「車」</b>。受傷的醫療費最多賠 20 萬，死亡賠 200 萬，車子撞壞就要靠任意險。另外請大家記住兩個詞：「<b>風險降低</b>」是不要讓車禍發生；「<b>風險移轉</b>」是買保險，請別人幫忙分擔。"},
 {t:"分析過程",s:20,p:"第 5 張",w:"用了什麼工具",k:"我們用 Excel 的<b>樞紐分析表</b>，把公里數<b>每 100 公里分成一組</b>。因為每組人數不一樣，所以全部換成<b>百分比</b>來比較，才公平。"},
 {t:"發現 1（最重要）",s:50,p:"第 6 張",w:"慢慢講，先教大家看圖",k:"這是最重要的發現。每一根柱子是一組人，<b>越右邊開得越多</b>，灰色是沒有出過事的人。可以看到，右邊的灰色明顯變少。每週開 200 公里以下的人，有 <b>24%</b> 出過事，大約 4 個人裡有 1 個；超過 200 公里的人，有 <b>61%</b> 出過事。我們推測，在路上的時間越長，遇到危險的機會就越多。不過這是「<b>相關</b>」，不是「因果」，也可能和職業有關，所以不能說開得多就一定會出事。"},
 {t:"發現 2",s:25,p:"第 7 張",w:"各講一句",k:"第二，<b>男性</b>出過事的比例是 <b>34%</b>，比女性的 25% 高。第三，出事的原因裡，說得出來的第一名是<b>沒有保持安全距離</b>，占了 27%。這是自己小心就可以避免的。"},
 {t:"發現 3",s:25,p:"第 8 張",w:"和大家想的不一樣",k:"另外，用過強制險理賠的人，滿意度<b>反而比較低</b>，只有 3.09 分，沒理賠過的是 3.42 分。我們推測，是真的出事之後，才發現它<b>不賠車子</b>，保障沒有想像中多。"},
 {t:"圖表誤用",s:20,p:"第 10 張",w:"指著兩張圖講",k:"同一份資料，左邊的圖看起來差了 4 倍，因為 <b>Y 軸從 3 開始</b>。改成<b>從 0 開始</b>，就知道其實只差 0.32 分。"},
 {t:"結論",s:30,p:"第 11 張",w:"一定要講到",k:"所以，在這份問卷裡，開得越多，出過事的比例確實越高，而強制險只是<b>第一層保障</b>。我們有三個建議：第一，<b>保持安全距離</b>，把風險降低；第二，常開車的人，可以考慮<b>加保任意險</b>；第三，出事要<b>先報警</b>，兩年內申請理賠。謝謝大家。"}];
const TOT=SEG.reduce((a,x)=>a+x.s,0), LIM=240;
const mmss=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
on("planTab",t=>{let a=0;t.innerHTML='<tr><th>時間</th><th class="l">段落</th><th>長度</th><th>範例簡報</th><th class="l">重點</th></tr>'+SEG.map(x=>{const r=`<tr><td>${mmss(a)}–${mmss(a+x.s)}</td><td class="l"><b>${x.t}</b></td><td>${x.s} 秒</td><td>${x.p}</td><td class="l">${x.w}</td></tr>`;a+=x.s;return r;}).join("")+`<tr><td>${mmss(a)}–4:00</td><td class="l">緩衝</td><td>${LIM-a} 秒</td><td></td><td class="l">留給停頓、翻頁、換人</td></tr>`;});
on("script",d=>{let a=0,n=0;d.innerHTML=SEG.map(x=>{n+=x.k.replace(/<[^>]+>/g,"").length;const h=`<div class="card"><span class="tag">${mmss(a)}｜${x.s} 秒</span><span class="tag xl">${x.p}</span> <b>${x.t}</b><p style="margin:8px 0 0">${x.k}</p></div>`;a+=x.s;return h;}).join("");$("scLen").textContent=Math.round(n/10)*10;});

/* 計時器 */
on("tClock",clock=>{const bar=$("tBar"),now=$("tNow"),sub=$("tSub"),go=$("tGo");let base=0,st=0,id=null,last=null;
  bar.innerHTML=SEG.map(x=>`<i style="flex:${x.s}" title="${x.t}"></i>`).join("")+`<i style="flex:${LIM-TOT}" title="緩衝"></i>`;
  const cells=[...bar.children], say=(e,t)=>{if(e.textContent!==t)e.textContent=t;};
  const el2=()=>base+(st?(Date.now()-st)/1000:0);
  function draw(){const e=el2();clock.textContent=mmss(e);clock.style.color=e>=LIM?C.warn:e>=TOT?C.acc:"";
    let a=0,k=-1;SEG.forEach((x,i)=>{if(e>=a&&e<a+x.s)k=i;a+=x.s;});
    cells.forEach((c,i)=>c.className=k>=0?(i<k?"past":i===k?"cur":""):(e>=TOT&&i<SEG.length?"past":i===SEG.length&&e>=TOT?"cur":""));
    if(!st&&!base){say(now,"準備好了就按開始");say(sub,"目標 3:45 講完，4:00 一定要結束");return;}
    if(k>=0){const end=SEG.slice(0,k+1).reduce((s,x)=>s+x.s,0);say(now,`${SEG[k].t}（${SEG[k].p}）`);say(sub,`這一段還剩 ${Math.ceil(end-e)} 秒　下一段：${SEG[k+1]?SEG[k+1].t:"結束"}`);}
    else if(e<LIM){say(now,"應該講完了");say(sub,`還剩 ${Math.ceil(LIM-e)} 秒緩衝`);}
    else{say(now,"時間到！");say(sub,`超過 ${Math.floor(e-LIM)} 秒，想想哪一段可以縮短`);}}
  go.addEventListener("click",()=>{if(st){base=el2();st=0;clearInterval(id);go.textContent="繼續";}else{st=Date.now();id=setInterval(draw,200);go.textContent="暫停";}draw();});
  $("tReset").addEventListener("click",()=>{clearInterval(id);base=0;st=0;go.textContent="開始";draw();});draw();});

/* 互評計分表（只存在自己的瀏覽器） */
on("pTab",t=>{const IT=[["PPT 畫面呈現",15],["主題有詳細介紹",15],["正確使用 Excel 工具",15],["使用合適的圖表",10],["對數據做出合理的解釋",15],["提出合適的結論",20],["台風與時間掌握",10]];
  const KEY="w6peer";let D={};try{D=JSON.parse(localStorage.getItem(KEY))||{};}catch(e){}
  const sel=$("pGroup"),note=$("pNote"),N="一二三四五六七八九十";
  sel.innerHTML=[...N].map((c,i)=>`<option value="${i+1}">第${c}組</option>`).join("");
  t.innerHTML='<tr><th class="l">項目</th><th>滿分</th><th>分數</th></tr>'+IT.map(([n,m],i)=>`<tr><td class="l"><label for="p${i}">${n}</label></td><td>${m}</td><td><input type="number" id="p${i}" min="0" max="${m}" step="1" inputmode="numeric"></td></tr>`).join("")+'<tr><th class="l">總分</th><th>100</th><th id="pT">—</th></tr>';
  const inp=IT.map((_,i)=>$("p"+i));
  const tot=r=>r&&r.s&&r.s.some(v=>v!=="")?r.s.reduce((a,v)=>a+(+v||0),0):null, full=r=>r.s.every(v=>v!=="");
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D));}catch(e){}};
  function list(){const g=Object.keys(D).filter(k=>tot(D[k])!==null);$("pSum").textContent=g.length?g.map(k=>`第${N[k-1]}組：${tot(D[k])} 分${full(D[k])?"":"（還沒填完）"}`).join("　"):"還沒有";const r=D[sel.value],x=tot(r);$("pT").textContent=x===null?"—":x+(full(r)?"":"（未填完）");}
  function load(){const r=D[sel.value]||{s:[],n:""};inp.forEach((e,i)=>e.value=r.s[i]??"");note.value=r.n||"";list();}
  function upd(){D[sel.value]={s:inp.map(e=>e.value),n:note.value};save();list();}
  inp.forEach((e,i)=>e.addEventListener("input",()=>{if(e.value!==""){const v=Math.min(IT[i][1],Math.max(0,Math.round(+e.value)));if(String(v)!==e.value)e.value=v;}upd();}));
  note.addEventListener("input",upd);sel.addEventListener("change",load);
  $("pClear").addEventListener("click",()=>{delete D[sel.value];save();load();});load();});
