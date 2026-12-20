(()=>{
if(typeof MAIN==="undefined"||typeof D!=="function"||typeof showErr!=="function"){document.write('<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><body style="font:16px/1.8 sans-serif;padding:28px"><h3>ไฟล์นี้เป็นบล็อกเสริม ไม่ใช่หน้าเว็บเต็ม</h3><p>เปิดไฟล์เว็บร้านเดิมของคุณ เลื่อนไปล่างสุด หาบรรทัด &lt;/body&gt; แล้ววางโค้ดทั้งหมดของไฟล์นี้ไว้ก่อนบรรทัดนั้น (ต่อจาก ADDON 19) จากนั้นอัปโหลดไฟล์ร้านเดิมขึ้น github แทนไฟล์เดิม</p></body>');return}
try{
const V=new URLSearchParams(location.search).get("v");
const LK=id=>location.origin+location.pathname+"?"+(MAIN?"":"shop="+SHOP+"&")+"v="+id;
const ov=o=>{if(o){if(!$("#ld")){const d=document.createElement("div");d.id="ld";d.innerHTML='<div class="spn"></div>';document.body.appendChild(d)}}else $("#ld")?.remove()};
const g=async q=>(await q.get()).docs.map(x=>({id:x.id,...x.data()}));
const FONTS=["Mali","Sriracha","Prompt","Kanit","Sarabun"];
const COLS=()=>{const L=(site.ltCols||"#df6fae,#4a90d9,#3aa675,#8b5cf6,#f08a24").split(",").map(s=>s.trim()).filter(c=>/^#[0-9a-f]{6}$/i.test(c)).slice(0,8);return L.length?L:["#df6fae"]};
const E=(k,c)=>(c||site)[k]!==false;
const PA="M268 218C340 214 480 220 575 222L608 245C606 330 592 400 588 470C584 540 596 600 590 650C589 700 592 745 586 757C580 766 552 764 520 766C440 768 360 768 300 772C290 774 288 780 284 788M268 218C270 300 258 360 270 450C276 520 270 560 278 620C282 670 282 690 268 710C262 730 262 760 266 782";
const LN=["M308 283C320 266 345 268 358 276C372 286 385 285 405 279C440 274 500 277 546 279","M320 463C350 462 375 468 392 474C410 460 430 462 460 461C490 460 520 463 541 462","M318 592C335 596 350 584 372 580C400 578 430 581 450 574C470 576 480 586 500 583"];

/* ---------- ฉากดอกไม้บาน (ตอนเปิดลิงก์) ---------- */
function bloom(host){
const cv=host.querySelector("canvas"),cx=cv.getContext("2d"),Rn=(a,b)=>a+Math.random()*(b-a),Dp=Math.min(devicePixelRatio||1,2),W=innerWidth,H=innerHeight;
const P=[["#fbd0da","#e98aa6","#b83e66"],["#fcf6e4","#f1dfbd","#d4b176"],["#e2566a","#aa1c38","#721025"],["#fbdcd5","#efa3a3","#d3768a"],["#fbc0d2","#e66794","#ad2a58"]];
cv.width=W*Dp;cv.height=H*Dp;
const petal=(c,len,w,cols)=>{const j=()=>1+Rn(-.14,.14),gr=c.createRadialGradient(0,0,len*.05,0,-len*.55,len*.7);gr.addColorStop(0,cols[2]);gr.addColorStop(.55,cols[1]);gr.addColorStop(1,cols[0]);c.fillStyle=gr;c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-w*1.1*j(),-len*.2,-w*1.1*j(),-len*1.05*j(),Rn(-4,4),-len);c.bezierCurveTo(w*1.1*j(),-len*1.05,w*1.1*j(),-len*.2,0,0);c.fill();c.save();c.shadowBlur=0;c.strokeStyle="rgba(120,30,60,.28)";c.lineWidth=len*.018;c.stroke();c.restore()};
const sprite=(rose,cols)=>{const N=300,r=138,k=document.createElement("canvas");k.width=k.height=N;const c=k.getContext("2d");c.translate(N/2,N/2);c.shadowColor="rgba(80,20,35,.3)";c.shadowBlur=7;const rings=rose?5:7,n=rose?6:8;for(let i=0;i<rings;i++){const len=r*(1-i*(rose?.17:.12)),off=Rn(0,6.28);for(let j=0;j<n;j++){c.save();c.rotate(off+j*6.283/n+Rn(-.08,.08));petal(c,len*Rn(.94,1.04),len*(rose?.55:.42),cols);c.restore()}}return k};
const S=[];for(let i=0;i<10;i++)S.push(sprite(i%3>0,P[i%5]));
const maxR=Math.hypot(W,H)/2*1.1,base=Math.max(110,Math.min(Math.min(W,H)*.3,230)),n=Math.min(280,Math.round(Math.PI*maxR*maxR/(base*base*.33))),F=[];
for(let i=0;i<n;i++){const d=i<12?Rn(0,base*.45):Math.sqrt(Math.random())*maxR,a=Rn(0,6.28);F.push({x:Math.cos(a)*d,y:Math.sin(a)*d,s:base*Rn(.7,1.4),r:Rn(0,6.28),sp:Rn(-.8,.8),k:S[(Math.random()*S.length)|0],t0:.1+Math.pow(d/maxR,.9)*3.2+Rn(0,.35)})}
F.sort((a,b)=>a.t0-b.t0);
const back=k=>1+2.5*Math.pow(k-1,3)+1.5*Math.pow(k-1,2);
let T0=performance.now()+350,raf=0,done=0;
const fin=()=>{if(done)return;done=1;host.classList.add("out");setTimeout(()=>{cancelAnimationFrame(raf);host.remove()},1700)};
const fr=now=>{const t=(now-T0)/1000;if(t>0){cx.setTransform(Dp,0,0,Dp,0,0);cx.clearRect(0,0,W,H);cx.translate(W/2,H/2);const z=1+Math.min(t,4.4)*.06;cx.scale(z,z);cx.rotate(t*.03);for(const f of F){const k=(t-f.t0)/1.1;if(k<=0)continue;const kk=Math.min(k,1),s=f.s*(k>=1?1:back(k));cx.save();cx.translate(f.x,f.y);cx.rotate(f.r+(1-kk)*f.sp*2.5);cx.globalAlpha=Math.min(1,k*3);cx.drawImage(f.k,-s/2,-s/2,s,s);cx.restore()}if(t>4.2)fin()}if(!done)raf=requestAnimationFrame(fr)};
raf=requestAnimationFrame(fr);host.onclick=fin;
}

/* ---------- ตัวแสดงซองจดหมาย (ใช้ทั้งลิงก์จริงและตัวอย่าง) ---------- */
function showLetter(d,pv,c){
c=c||site;$("#lv")?.remove();
if(!$("#lvf")){const l=document.createElement("link");l.id="lvf";l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Mali:wght@400;500&family=Sriracha&family=Prompt&family=Kanit&family=Sarabun&display=swap";document.head.appendChild(l)}
const v=document.createElement("div");v.id="lv";
v.style.cssText=`--pink:${hx(d.th,"#df6fae")};--hl:color-mix(in srgb,var(--pink) 38%,#fff);--lbg:${hx(c.ltBg,"#ffffff")};--lf:'${FONTS.includes(c.ltFont)?c.ltFont:"Mali"}'`;
v.innerHTML=`<svg width="0" height="0" style="position:absolute"><defs><filter id="lrough" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="5"/><feGaussianBlur stdDeviation=".7"/></filter><filter id="lsoft"><feGaussianBlur stdDeviation=".6"/></filter></defs></svg>${pv?'<button class="b s sm lx">✕ ปิดตัวอย่าง</button>':""}
<div class="sn"><div class="env">
<div class="slot"><div class="lt"><svg viewBox="250 205 370 595"><g filter="url(#lrough)" fill="#fff" stroke="#151515" stroke-linecap="round" stroke-linejoin="round" stroke-width="9"><path d="${PA}"/><g fill="none" stroke-width="7">${LN.map(x=>`<path d="${x}"/>`).join("")}</g></g></svg></div></div>
<svg class="ly fr" viewBox="215 835 440 305"><path class="ef" filter="url(#lrough)" stroke="#151515" stroke-width="13" stroke-linejoin="round" d="M238 856C238 846 245 844 256 846C330 856 440 852 540 856C570 856 595 853 608 856C622 880 640 915 645 950C648 1010 642 1060 640 1112C640 1126 628 1130 600 1130C500 1134 340 1130 250 1124C238 1124 236 1116 236 1100C232 1020 228 940 238 856Z"/><g class="pk" filter="url(#lsoft)" fill="none" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity=".92"><path d="M330 1060L350 1000L380 1070L398 1030L425 1075L430 1045"/><path d="M470 1085L505 1050L535 1025L545 1065L520 1090"/></g></svg>
<svg class="ly fl" viewBox="215 835 440 305"><path class="ef" d="M241 858L430 998L606 861Z"/><g filter="url(#lrough)" fill="none" stroke="#151515" stroke-width="12" stroke-linecap="round"><path d="M246 855C262 880 330 940 395 975"/><path d="M598 862C575 900 520 935 490 968C480 975 472 976 468 982"/></g></svg>
<svg class="ly sl" viewBox="215 835 440 305"><g><ellipse class="pk sf" cx="430" cy="988" rx="50" ry="38" stroke-width="7" filter="url(#lsoft)"/><path d="M396 968L410 1008L420 962L433 1012L446 958L453 1004L464 976" fill="none" stroke="#e24a2c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" filter="url(#lsoft)"/></g></svg>
<div class="hn">${esc(c.ltHint||"แตะเปิดเลย")}</div></div></div>
<div class="rd"><div class="sh"><svg viewBox="250 205 370 595" preserveAspectRatio="none"><g filter="url(#lrough)" fill="#fff" stroke="#151515" stroke-linecap="round" stroke-linejoin="round" stroke-width="6"><path vector-effect="non-scaling-stroke" d="${PA}"/><g class="ln" fill="none">${LN.map(x=>`<path vector-effect="non-scaling-stroke" d="${x}"/>`).join("")}</g></g></svg>
<div class="lc"><div class="ldt lr" style="--i:0">${E("ltDate",c)?esc(d.d||""):""}</div>${d.t?`<h1 class="lr" style="--i:1">${esc(d.t)}</h1>`:""}${d.b||d.h?`<p class="lr" style="--i:2">${esc(d.b||"")}${d.h?`${d.b?"<br>":""}<mark>${esc(d.h)}</mark>`:""}</p>`:""}${d.img?`<div class="po lr" style="--i:3"><img src="${esc(d.img)}" alt=""></div>`:""}${d.s?`<div class="sg lr" style="--i:4">${esc(d.s)}</div>`:""}<button class="ag lr" style="--i:5">อ่านอีกรอบ</button></div></div></div>
<div class="pl"></div>${c.ltFoot?`<a class="ft" href="${esc(location.origin+location.pathname+(MAIN?"":"?shop="+SHOP))}">${esc(c.ltFoot)}</a>`:""}`;
document.body.appendChild(v);document.body.style.overflow="hidden";
const pl=v.querySelector(".pl");
if(E("ltPetals",c))for(let i=0;i<11;i++){const s=document.createElement("span");s.style.cssText=`left:${Math.random()*100}%;width:${11+Math.random()*7}px;animation-duration:${7+Math.random()*5}s;animation-delay:${Math.random()*9}s;--dx:${Math.random()*280-140}px`;pl.appendChild(s)}
const env=v.querySelector(".env"),lt=v.querySelector(".lt"),rd=v.querySelector(".rd"),sh=v.querySelector(".sh");let op=0;
env.onclick=()=>{if(op)return;op=1;env.classList.add("open");setTimeout(()=>{const a=lt.getBoundingClientRect();rd.classList.add("on");const b=sh.getBoundingClientRect();sh.animate([{transform:`translate(${a.left+a.width/2-b.left-b.width/2}px,${a.top+a.height/2-b.top-b.height/2}px) scale(${a.width/b.width},${a.height/b.height})`},{transform:"none"}],{duration:1200,easing:"cubic-bezier(.2,.8,.2,1)"});lt.style.visibility="hidden";env.classList.add("away");rd.classList.add("show");pl.classList.add("go")},1700)};
v.querySelector(".ag").onclick=()=>{rd.classList.remove("on","show");pl.classList.remove("go");env.classList.remove("open","away");lt.style.visibility="";op=0};
const x=v.querySelector(".lx");if(x)x.onclick=()=>{v.remove();document.body.style.overflow=""};
if(!pv&&E("ltBloom",c)){const b=document.createElement("div");b.className="bm";b.innerHTML="<canvas></canvas>";v.appendChild(b);bloom(b)}
}
window.showLetter=showLetter;

/* ---------- ลิงก์ของผู้รับ: เห็นเฉพาะจดหมาย ไม่เห็นเว็บร้าน ---------- */
if(V){
const cv=document.createElement("div");cv.style.cssText="position:fixed;inset:0;z-index:99999;background:#fff;display:flex;align-items:center;justify-content:center;font:14px sans-serif;color:#999";cv.textContent="กำลังเปิดจดหมาย...";document.body.appendChild(cv);document.body.style.overflow="hidden";
(async()=>{
try{
const [s,c]=await Promise.all([D("letters/"+V).get(),D("settings/site").get().catch(()=>null)]);
if(!s.exists){cv.textContent="ไม่พบจดหมายนี้ (อาจถูกลบแล้ว)";return}
const d=s.data();showLetter(d,0,c&&c.exists?c.data():{});cv.remove();
const tt=()=>document.title=d.t||"จดหมายถึงคุณ";tt();setTimeout(tt,1500);setTimeout(tt,4000);
}catch(e){cv.textContent="เปิดไม่สำเร็จ: "+ERR(e)}
})();
}
if(MAIN)return;

/* ---------- ฝั่งลูกค้า: ซื้อสินค้าจดหมาย ---------- */
let LD={},ML=[],AL=[];const LOAD={};
const _detail=detail;
detail=function(id){
const p=products.find(x=>x.id==id);
if(!p||!p.letter||!E("ltOn"))return _detail(id);
if(!me){authUI(0);return say("เข้าสู่ระบบก่อนสั่งซื้อ")}
if(isAdm())return say("ผู้ดูแลสั่งซื้อไม่ได้ ใช้บัญชีลูกค้าแทน");
LD={pid:id,th:COLS()[0]};lform(p);
};
function lform(p){
const F=k=>E(k),cols=COLS();
modal(`${p.img?`<img class="big" src="${esc(p.img)}">`:""}<h3 style="margin:0">💌 ${esc(p.name)}</h3><p class="mu" style="white-space:pre-wrap;margin:4px 0">${esc(p.desc||"")}</p>${F("ltT")?`<input id="lt_t" placeholder="หัวจดหมาย เช่น To my bestie">`:""}${F("ltB")?`<textarea id="lt_b" placeholder="ข้อความในจดหมาย" style="min-height:110px"></textarea>`:""}${F("ltH")?`<input id="lt_h" placeholder="ประโยคไฮไลต์ (ไม่ใส่ก็ได้)">`:""}${F("ltS")?`<input id="lt_s" placeholder="ลายเซ็น เช่น xoxo ปอ">`:""}${F("ltI")?`<label class="mu">รูปภาพ (ไม่ใส่ก็ได้)</label><input id="lt_i" type="file" accept="image/*">`:""}${cols.length>1?`<label class="mu">สีธีม</label><div style="display:flex;gap:10px;margin:6px 0">${cols.map(c=>`<i data-c="${c}" onclick="ltCol(this)" style="width:30px;height:30px;border-radius:50%;background:${c};cursor:pointer;box-shadow:0 0 0 ${LD.th==c?3:1}px ${LD.th==c?"var(--tx)":"var(--bd)"}"></i>`).join("")}</div>`:""}<div class="r"><span class="pr" style="font-size:24px">${priceH(p)}</span></div><button class="b s f" onclick="ltPrev()">ดูตัวอย่าง</button>${oos(p)?'<button class="b f" disabled>สินค้าหมด</button>':'<button class="b f" onclick="ltBuy()">ซื้อและสร้างจดหมาย</button>'}`);
}
window.ltCol=el=>{LD.th=el.dataset.c;el.parentNode.querySelectorAll("i").forEach(i=>i.style.boxShadow="0 0 0 "+(i==el?3:1)+"px "+(i==el?"var(--tx)":"var(--bd)"))};
async function rdF(){
const v=k=>($("#lt_"+k)?.value||"").trim(),f=$("#lt_i")?.files[0];
if(f)LD.img=await pic(f,700);
Object.assign(LD,{t:v("t"),b:v("b").slice(0,+site.ltMax||1500),h:v("h"),s:v("s"),d:new Date().toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"})});
return{...LD};
}
window.ltPrev=async()=>{ov(1);try{showLetter(await rdF(),1)}catch(e){say(ERR(e))}finally{ov(0)}};
window.ltBuy=async()=>{
if(busy)return;
const p=products.find(x=>x.id==LD.pid);if(!p)return;
let d;try{d=await rdF()}catch(e){return say(ERR(e))}
if(!d.t&&!d.b)return say("กรอกหัวจดหมายหรือข้อความ");
const doc={};for(const k of["t","b","h","s","th","img","d"])if(d[k])doc[k]=d[k];
busy=true;ov(1);
try{
const lid=rs()+rs();
await R.runTransaction(async t=>{
const pr=D("products/"+p.id),wr=D("wallets/"+me.u),[ps,ws]=await Promise.all([t.get(pr),t.get(wr)]);
if(!ps.exists)throw Error("ไม่พบสินค้า");
const q=ps.data(),w=ws.exists?ws.data():{credits:0,orders:[]},price=pp(q);
if(q.stock!=null&&q.stock!==""&&+q.stock<=0)throw Error("สินค้าหมด");
if((w.credits||0)<price)throw Error("ยอดเงินไม่พอ กรุณาเติมเงิน");
t.set(wr,{...w,credits:w.credits-price,orders:[...(w.orders||[]),{name:q.name,price,at:Date.now(),letter:lid}]});
if(q.stock!=null&&q.stock!=="")t.update(pr,{stock:+q.stock-1});
t.set(D("letters/"+lid),{...doc,u:me.u,pid:p.id,pn:q.name,at:Date.now()});
});
LOAD.my=0;await load();render();
modal(`<h3 style="margin:0">สร้างจดหมายสำเร็จ 🎉</h3><div class="mu">ส่งลิงก์นี้ให้คนที่ต้องการ (ดูย้อนหลังได้ที่เมนู จดหมายของฉัน)</div><div class="msg" style="user-select:all">${esc(LK(lid))}</div><button class="b f" data-id="${lid}" onclick="ltCopy(this.dataset.id)">คัดลอกลิงก์</button><a class="b s f" style="display:block;text-align:center;text-decoration:none" href="${esc(LK(lid))}" target="_blank" rel="noopener">เปิดดูจดหมาย</a><button class="b s f" onclick="closeM()">ปิด</button>`);confetti();
}catch(e){say(ERR(e))}finally{busy=false;ov(0)}
};
window.ltCopy=id=>{(navigator.clipboard?navigator.clipboard.writeText(LK(id)):Promise.reject()).then(()=>say("คัดลอกแล้ว",1),()=>say("กดค้างที่ลิงก์เพื่อคัดลอก"))};
window.ltDel=async id=>{
if(!confirm("ลบจดหมายนี้? ลิงก์จะเปิดไม่ได้อีก"))return;
ov(1);try{await D("letters/"+id).delete();ML=ML.filter(x=>x.id!=id);AL=AL.filter(x=>x.id!=id);render();say("ลบแล้ว",1)}catch(e){say(ERR(e))}finally{ov(0)}
};
const _card=card;card=function(p){const h=_card(p);return p.letter&&E("ltOn")?h.replace('<div class="t"><b>','<div class="t"><b>💌 '):h};

/* ---------- เมนู + หน้าต่างๆ ---------- */
const _N=NAV;
NAV=function(){
const G=_N();
if(site.ltOn===false&&!isAdm())return G;
if(isAdm()){const x=G.find(y=>y[0]=="สินค้า");if(x&&!x[1].some(i=>i[0]=="a_lt"))x[1].push(["a_lt","ตั้งค่าจดหมาย","wand",""],["a_lets","จดหมายที่ลูกค้าสร้าง","doc",""])}
else if(me){const x=G.find(y=>y[0]=="บัญชีของฉัน");if(x&&!x[1].some(i=>i[0]=="my_lt"))x[1].push(["my_lt","จดหมายของฉัน","doc"])}
return G;
};
const _g=goT;
goT=function(k){if(k=="my_lt"&&!me){closeM();authUI(0);return say("เข้าสู่ระบบก่อน")}LOAD.my=LOAD.al=0;_g(k)};
const ck=(k,l)=>`<label class="cl">${l}<input type="checkbox" ${E(k)?"checked":""} onchange="cuSet('${k}',this.checked)"></label>`;
const myLt=()=>`<h3 class="ph">จดหมายของฉัน</h3>`+(ML.map(l=>`<div class="c"><b>${esc(l.t||l.pn||"จดหมาย")}</b><div class="mu">${fd(l.at)}</div><div class="msg" style="user-select:all;font-size:13px">${esc(LK(l.id))}</div><div class="ac"><button class="b sm" data-id="${l.id}" onclick="ltCopy(this.dataset.id)">คัดลอกลิงก์</button><a class="b s sm" style="text-decoration:none" href="${esc(LK(l.id))}" target="_blank" rel="noopener">เปิดดู</a><button class="b d sm" data-id="${l.id}" onclick="ltDel(this.dataset.id)">ลบ</button></div></div>`).join("")||'<div class="c mu">ยังไม่มีจดหมาย ไปเลือกซื้อสินค้าจดหมาย 💌 ที่หน้าร้าน</div>');
const aLets=()=>`<h3 class="ph">จดหมายที่ลูกค้าสร้าง (${AL.length})</h3><div class="c">${AL.slice(0,100).map(l=>`<div class="rw"><div style="min-width:0"><b>${esc(l.t||l.pn||"-")}</b> · ${esc(l.u||"")}<div class="mu">${fd(l.at)}</div></div><span class="ac"><a class="b s sm" style="text-decoration:none" href="${esc(LK(l.id))}" target="_blank" rel="noopener">ดู</a><button class="b s sm" data-id="${l.id}" onclick="ltCopy(this.dataset.id)">คัดลอก</button><button class="b d sm" data-id="${l.id}" onclick="ltDel(this.dataset.id)">ลบ</button></span></div>`).join("")||'<span class="mu">ยังไม่มี</span>'}</div>`;
window.ltSample=()=>showLetter({t:"To my bestie",b:"ตัวอย่างข้อความในจดหมาย\nลูกค้าพิมพ์เองได้ทุกฉบับ",h:"ไฮไลต์ตรงนี้",s:"xoxo",th:COLS()[0],d:new Date().toLocaleDateString("th-TH",{day:"numeric",month:"short",year:"numeric"})},1);
const aLt=()=>`<h3 class="ph">ตั้งค่าจดหมาย</h3>
<div class="c"><h3>ระบบสินค้าจดหมาย</h3><div class="mu" style="margin-bottom:6px">ลูกค้าซื้อสินค้าที่ติดป้าย 💌 → กรอกข้อความ → ได้ลิงก์ซองของตัวเอง คนรับเห็นเฉพาะจดหมาย ไม่เห็นเว็บร้าน</div>${ck("ltOn","เปิดใช้งาน")}</div>
<div class="c"><h3>ช่องที่ลูกค้ากรอกได้</h3>${ck("ltT","หัวจดหมาย")}${ck("ltB","ข้อความ")}${ck("ltH","ประโยคไฮไลต์")}${ck("ltS","ลายเซ็น")}${ck("ltI","รูปภาพ")}${ck("ltDate","แสดงวันที่ในจดหมาย")}<label class="mu">ข้อความยาวสุด (ตัวอักษร)</label><input type="number" min="50" max="5000" value="${+site.ltMax||1500}" onchange="cuSet('ltMax',+this.value||1500)"></div>
<div class="c"><h3>หน้าตาจดหมาย</h3><label class="mu">สีธีมให้ลูกค้าเลือก (รหัสสี # คั่นด้วยจุลภาค สูงสุด 8)</label><input value="${esc(site.ltCols||"#df6fae,#4a90d9,#3aa675,#8b5cf6,#f08a24")}" onchange="cuSet('ltCols',this.value.trim())"><label class="mu">สีพื้นหลังหน้าจดหมาย</label><input type="color" value="${hx(site.ltBg,"#ffffff")}" onchange="cuSet('ltBg',this.value)"><label class="mu">ฟอนต์ข้อความ</label><select onchange="cuSet('ltFont',this.value)">${FONTS.map(f=>`<option ${site.ltFont==f?"selected":""}>${f}</option>`).join("")}</select><label class="mu">ข้อความใต้ซอง</label><input value="${esc(site.ltHint||"")}" placeholder="แตะเปิดเลย" onchange="cuSet('ltHint',this.value.trim())"><label class="mu">ข้อความท้ายหน้าจดหมาย (ลิงก์กลับร้านคุณ ว่าง = ไม่แสดง)</label><input value="${esc(site.ltFoot||"")}" placeholder="สร้างจดหมายแบบนี้ได้ที่ร้านเรา" onchange="cuSet('ltFoot',this.value.trim())">${ck("ltBloom","ฉากดอกไม้บานตอนเปิดลิงก์")}${ck("ltPetals","กลีบดอกไม้ร่วงตอนอ่าน")}<button class="b s f" onclick="ltSample()">ดูตัวอย่างจดหมาย</button></div>
<div class="c"><h3>เลือกสินค้าที่เป็นจดหมาย 💌</h3><div class="mu" style="margin-bottom:6px">เพิ่มสินค้าที่เมนู สินค้า ก่อน แล้วมากดติดป้ายตรงนี้</div>${products.map(p=>`<div class="rw"><span>${esc(p.name)} ${p.letter?'<span class="chip ok">จดหมาย</span>':""}</span><button class="b ${p.letter?"s":""} sm" onclick="togP('${p.id}','letter',${!p.letter})">${p.letter?"เลิกเป็นจดหมาย":"ตั้งเป็นจดหมาย"}</button></div>`).join("")||'<span class="mu">ยังไม่มีสินค้า</span>'}</div>`;
async function need(k){
if(LOAD[k])return;LOAD[k]=1;
try{if(k=="my")ML=(await g(C("letters").where("u","==",me.u))).sort((a,b)=>b.at-a.at);else AL=(await g(C("letters"))).sort((a,b)=>b.at-a.at);render()}catch(e){LOAD[k]=0;say(ERR(e))}
}
const ours=t=>(t=="my_lt"&&me&&!isAdm())||((t=="a_lt"||t=="a_lets")&&isAdm());
const _r=render;
render=function(){
const t=tab,m=ours(t);
if(m)tab="acct";
try{_r()}finally{if(m)tab=t}
if(!m)return;
[...$("#app").children].forEach(e=>{if(e.tagName!="HEADER"&&!e.classList.contains("nb")&&e.id!="nbv"&&e.id!="xbar")e.remove()});
$("#app").insertAdjacentHTML("beforeend",t=="my_lt"?myLt():t=="a_lt"?aLt():aLets());
$("#bn")?.querySelectorAll("button").forEach(b=>b.classList.remove("on"));
if(t=="my_lt")need("my");if(t=="a_lets")need("al");
};
}catch(e){showErr('จดหมาย: '+(e&&e.message||e))}
})();
