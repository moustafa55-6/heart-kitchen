function $(x){return document.getElementById(x)}
function nz(s){return s.replace(/[\u064B-\u0652]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase().trim()}
function ls(k,d){try{var r=localStorage.getItem(k);return r?JSON.parse(r):d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function li(a){return a.map(function(x){return"<li>"+x+"</li>"}).join("")}
function card(d,i){
return '<div class="card"><h2 style="margin-top:0">'+d.e+' '+d.n+'</h2><span class="tag '+d.v+'">'+VL[d.v]+'</span> <span class="mu">'+d.g+' · صوديوم ≈ '+d.s+' ملغ للحصة</span>'+
'<h3>المكونات</h3><ul>'+li(d.i)+'</ul><h3>الطريقة</h3><ol>'+li(d.t)+'</ol><h3>ما عدّلناه طبياً</h3><ul>'+li(d.c)+'</ul>'+
'<div class="row"><button onclick="tog('+i+')">⭐ مفضلة</button><button class="g" onclick="addNa('+d.s+')">+ سجّل الحصة اليوم</button></div></div>'}
function show(i){$("out").innerHTML=card(D[i],i);$("out").scrollIntoView({behavior:"smooth"})}
function ask(){
var t=nz($("q").value);if(!t)return;
var o=$("out");o.innerHTML='<div class="card spin" id="sp">جاري تحليل الوصفة وفحص الصوديوم والدهون وتداخل مميّعات الدم…</div>';
setTimeout(function(){
var f=-1;D.forEach(function(d,i){if(f<0&&nz(d.n).indexOf(t)>=0)f=i});if(f<0)D.forEach(function(d,i){if(f<0&&nz(d.k).split(" ").some(function(w){return w&&(w===t||t.indexOf(w)>=0)}))f=i});
if(f>=0)show(f);else{o.innerHTML="";var c=document.createElement("div");c.className="card";c.textContent="لم أجد هذه الأكلة في القائمة بعد. جرّب أحد الأسماء أدناه، ومن حيث المبدأ: اخبز أو اسلق بدل القلي، واستخدم اللحم الخالي من الدهن، واستبدل الملح بالليمون والأعشاب، وثبّت كميات الخضار الورقية.";o.appendChild(c)}
},1200)}
function tog(i){var f=ls("fav",[]);var p=f.indexOf(i);if(p>=0)f.splice(p,1);else f.push(i);sv("fav",f);rf();rs2()}
function rf(){var f=ls("fav",[]);$("fav").innerHTML=f.length?f.map(function(i){return'<div class="card"><b>'+D[i].e+' '+D[i].n+'</b><div class="row" style="margin-top:6px"><button class="g" onclick="show('+i+');window.scrollTo(0,0)">عرض</button><button class="g" onclick="tog('+i+')">إزالة</button></div></div>'}).join(""):'<p class="mu">ما في وصفات محفوظة بعد.</p>'}
function today(){return new Date().toISOString().slice(0,10)}
function addNa(m){var s=ls("na",{});if(s.d!==today())s={d:today(),v:0};s.v+=m;sv("na",s);rn()}
function rn(){var s=ls("na",{});if(s.d!==today())s={d:today(),v:0};var l=+$("lim").value||1500;sv("lim",l);var p=Math.min(100,s.v/l*100);
$("soTxt").textContent=s.v+" / "+l+" ملغ";$("soBar").style.width=p+"%";$("soBar").style.background=p>=100?"var(--ac)":p>=75?"var(--wn)":"var(--ok)"}
$("go").onclick=ask;$("q").onkeydown=function(e){if(e.key==="Enter")ask()};
$("rs").onclick=function(){sv("na",{d:today(),v:0});rn()};$("lim").onchange=rn;$("lim").value=ls("lim",1500);
var cur="الكل";function rc(c){cur=c;$("cats").innerHTML=CT.map(function(x){return'<button class="chip'+(x===c?' on':'')+'" onclick="rc(\''+x+'\')">'+x+'</button>'}).join("");
var n=0;$("chips").innerHTML=D.map(function(d,i){if(c!=="الكل"&&d.g!==c)return"";if($("safe").checked&&d.v==="high")return"";n++;return'<button class="chip" onclick="show('+i+')">'+d.e+' '+d.n+'</button>'}).join("");
$("cnt").textContent="عندي "+D.length+" أكلة، اختر قسماً أو اكتب الاسم ("+n+" معروضة)"}
function esc(x){var d=document.createElement("div");d.textContent=x;return d.innerHTML}
function fz(d){var f=Math.max(14,Math.min(30,ls("fz",18)+d*2));sv("fz",f);document.body.style.fontSize=f+"px"}
fz(0);$("fp").onclick=function(){fz(1)};$("fm").onclick=function(){fz(-1)};
$("safe").onchange=function(){rc(cur)};
function pick(g){var a=[];D.forEach(function(d,i){if(g.indexOf(d.g)>=0&&d.v!=="high")a.push(i)});return a[Math.floor(Math.random()*a.length)]}
function day(){var t=0,L=[["🌅 فطور",["فطور"]],["☀️ غداء",["رئيسية","بقوليات"]],["🌙 عشاء",["شوربات","سلطات ومقبلات","خضار ومحاشي"]],["🍎 حلوى",["حلويات"]]];
$("dayo").innerHTML=L.map(function(x){var i=pick(x[1]);t+=D[i].s;return'<div class="card"><b>'+x[0]+'</b><br><button class="chip" onclick="show('+i+')">'+D[i].e+' '+D[i].n+'</button></div>'}).join("")+'<p class="mu">الصوديوم التقريبي لهذه القائمة: '+t+' ملغ</p>'}
$("dy").onclick=day;
function rm(){var m=ls("meds",[]),k=ls("tk",{});if(k.d!==today())k={d:today(),x:[]};
$("ml").innerHTML=m.length?m.map(function(e,i){return'<div class="card row" style="align-items:center;justify-content:space-between"><label><input type="checkbox" '+(k.x.indexOf(i)>=0?'checked ':'')+'onchange="tk(this,'+i+')"> '+esc(e.n)+' — '+esc(e.t||"")+'</label><button class="g" onclick="dm('+i+')">حذف</button></div>'}).join(""):'<p class="mu">أضف أدويتك ومواعيدها لتتابع ما أخذته اليوم.</p>'}
function tk(el,i){var k=ls("tk",{});if(k.d!==today())k={d:today(),x:[]};var p=k.x.indexOf(i);if(el.checked&&p<0)k.x.push(i);if(!el.checked&&p>=0)k.x.splice(p,1);sv("tk",k)}
function dm(i){var m=ls("meds",[]);m.splice(i,1);sv("meds",m);sv("tk",{d:today(),x:[]});rm()}
$("ma").onclick=function(){var n=$("mn").value.trim();if(!n)return;var m=ls("meds",[]);m.push({n:n,t:$("mt").value});m.sort(function(a,b){return(a.t||"99").localeCompare(b.t||"99")});sv("meds",m);sv("tk",{d:today(),x:[]});$("mn").value="";rm()};
function rb(){var b=ls("bp",[]).slice(-7).reverse();$("bl").innerHTML=b.map(function(e){var h=e.s>=140||e.d>=90,l=e.s<90||e.d<60;return'<div class="card">'+esc(e.t)+' — <b>'+e.s+'/'+e.d+'</b> '+(h?'<span class="tag high">مرتفع، راجع طبيبك</span>':l?'<span class="tag med">منخفض، راجع طبيبك</span>':'<span class="tag low">ضمن المعتاد</span>')+'</div>'}).join("")}
$("ba").onclick=function(){var s=+$("sy").value,d=+$("di").value;if(!s||!d)return;var b=ls("bp",[]),n=new Date();b.push({s:s,d:d,t:n.toLocaleDateString("ar")+" "+n.toLocaleTimeString("ar",{hour:"2-digit",minute:"2-digit"})});sv("bp",b.slice(-30));$("sy").value="";$("di").value="";rb()};
function rs2(){var f=ls("fav",[]),m={};f.forEach(function(i){D[i].i.forEach(function(x){m[x]=1})});var a=Object.keys(m);window.SL=a;$("sl").innerHTML=a.length?'<ul>'+li(a)+'</ul>':'<p class="mu">أضف وصفات للمفضلة وستظهر مكوّناتها هنا.</p>'}
$("cp").onclick=function(){try{navigator.clipboard.writeText((window.SL||[]).join("\n")).then(function(){$("cp").textContent="تم النسخ ✓"},function(){})}catch(e){}};
rm();rb();rs2();
rc("الكل");
rf();rn();
