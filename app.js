(function(){
"use strict";
var $=function(i){return document.getElementById(i)};
function ls(k,d){try{var r=localStorage.getItem(k);return r?JSON.parse(r):d}catch(e){return d}}
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function norm(s){return String(s).toLowerCase().replace(/[ً-ٰٟ]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/\s+/g," ").trim()}
function pad(n){return String(n).padStart(2,"0")}
function today(){var d=new Date();return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function byId(id){return D.filter(function(d){return d.id===id})[0]}
function li(a){return a.map(function(x){return"<li>"+esc(x)+"</li>"}).join("")}

var S={cat:"All",safe:false,q:""};

/* ---------- theme and text size ---------- */
function setTheme(t){document.documentElement.setAttribute("data-theme",t);sv("hk_theme",t)}
var t0=ls("hk_theme",null);
if(!t0){try{t0=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch(e){t0="light"}}
setTheme(t0);
$("th").onclick=function(){setTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark")};
function fz(step){var px=Math.max(14,Math.min(24,ls("hk_fz",17)+step));sv("hk_fz",px);document.documentElement.style.fontSize=px+"px"}
fz(0);$("fp").onclick=function(){fz(1)};$("fm").onclick=function(){fz(-1)};

/* ---------- favorites ---------- */
function favs(){return ls("hk_fav",[]).filter(function(id){return byId(id)})}
function isFav(id){return favs().indexOf(id)>=0}
function toggleFav(id){var f=favs(),p=f.indexOf(id);if(p>=0)f.splice(p,1);else f.push(id);sv("hk_fav",f);renderGrid();renderFavs();renderShop();syncDialog()}

/* ---------- badges and cards ---------- */
function kBadge(d){return'<span class="badge '+d.v+'" title="'+esc(KT[d.v])+'">'+KL[d.v]+'</span>'}
function nBadge(d){return'<span class="badge '+(d.s<=140?"low":"med")+'" title="Approximate sodium per serving. Food labels call 140 mg or less &quot;low sodium&quot;.">≈ '+d.s+' mg sodium</span>'}
function rcard(d){
  var f=isFav(d.id);
  return'<article class="rc"><button type="button" class="rc-main" data-open="'+d.id+'"><span class="rc-e" aria-hidden="true">'+d.e+'</span><span class="rc-n">'+esc(d.n)+'</span><span class="rc-ar" lang="ar" dir="rtl">'+esc(d.ar)+'</span><span class="badges">'+kBadge(d)+nBadge(d)+'</span></button>'+
  '<button type="button" class="fav'+(f?" on":"")+'" data-fav="'+d.id+'" aria-pressed="'+f+'" aria-label="'+(f?"Remove "+esc(d.n)+" from favorites":"Add "+esc(d.n)+" to favorites")+'">'+(f?"♥":"♡")+'</button></article>'}

function visible(){
  var q=norm(S.q);
  return D.filter(function(d){
    return(S.cat==="All"||d.g===S.cat)&&(!S.safe||d.v!=="high")&&(!q||norm(d.n+" "+d.ar+" "+d.k).indexOf(q)>=0)});
}
function renderCats(){
  $("cats").innerHTML=CATS.map(function(c){return'<button type="button" class="chip" data-cat="'+esc(c)+'" aria-pressed="'+(c===S.cat)+'">'+esc(c)+'</button>'}).join("")}
function renderGrid(){
  var v=visible();
  $("cnt").textContent="Showing "+v.length+" of "+D.length+" recipes";
  $("grid").innerHTML=v.length?v.map(rcard).join(""):'<div class="empty">No recipe matches'+(S.q?' “'+esc(S.q)+'”':"")+'. Try another spelling (Arabic names work too), pick another category, or switch off the vitamin K filter. As a rule of thumb: bake or boil instead of frying, use lean meat, season with lemon and herbs instead of salt, and keep leafy greens steady.</div>';
}
function renderFavs(){
  var f=favs();
  $("fav").innerHTML=f.length?f.map(function(id){return rcard(byId(id))}).join(""):'<div class="empty">Nothing saved yet. Tap the ♡ on any recipe to keep it here and add its ingredients to your shopping list.</div>';
}

/* ---------- recipe dialog ---------- */
var dlg=$("dlg"),curId=null;
function dialogHTML(d){
  var f=isFav(d.id);
  return'<div class="dh"><div aria-hidden="true" style="font-size:2.4rem">'+d.e+'</div><h2 id="dt">'+esc(d.n)+'</h2><div class="ar" lang="ar" dir="rtl">'+esc(d.ar)+'</div><div class="badges"><span class="badge">'+esc(d.g)+'</span>'+kBadge(d)+nBadge(d)+'</div></div>'+
  '<div class="dbody"><div class="dcols"><div><h3>Ingredients</h3><ul class="list">'+li(d.i)+'</ul></div><div><h3>Method</h3><ol class="list">'+li(d.t)+'</ol></div></div>'+
  '<div class="why"><h3>✅ Why this version is heart-friendly</h3><ul class="list">'+li(d.c)+'</ul></div>'+
  '<div class="knote '+d.v+'"><b>Vitamin K and blood thinners:</b> <span>'+esc(KNOTE[d.v])+'</span></div>'+
  '<p class="mu">Sodium is an approximate estimate per serving. Use your own judgment and your doctor’s limits.</p>'+
  '<div class="dact"><button type="button" data-fav="'+d.id+'" id="dfav" aria-pressed="'+f+'">'+(f?"♥ Saved to favorites":"♡ Save to favorites")+'</button>'+
  '<button type="button" class="ghost" data-log="'+d.s+'">+ Log this serving ('+d.s+' mg sodium)</button>'+
  '<button type="button" class="ghost" data-print="1">🖨 Print</button><button type="button" class="ghost" data-close="1">Close</button></div></div>'}
function openRecipe(id){
  var d=byId(id);if(!d)return;curId=id;
  $("dbody").innerHTML=dialogHTML(d);
  if(dlg.showModal){if(!dlg.open)dlg.showModal()}else dlg.setAttribute("open","");
  dlg.scrollTop=0;
}
function syncDialog(){if(dlg.open&&curId){var d=byId(curId);if(d)$("dbody").innerHTML=dialogHTML(d)}}
dlg.addEventListener("click",function(e){if(e.target===dlg)dlg.close()});
dlg.addEventListener("close",function(){document.body.classList.remove("printing")});

/* ---------- sodium counter ---------- */
function sodium(){var s=ls("hk_na",{});return s.d===today()?s:{d:today(),v:0}}
function addNa(m){var s=sodium();s.v+=m;sv("hk_na",s);renderNa()}
function renderNa(){
  var s=sodium(),l=+$("lim").value||1500,p=s.v/l*100;
  $("soTxt").textContent=s.v+" / "+l+" mg";
  $("soBar").style.width=Math.min(100,p)+"%";
  $("soBar").style.background=p>=100?"var(--rd)":p>=75?"var(--wn)":"var(--ok)";
  $("soBarWrap").setAttribute("aria-valuenow",Math.round(Math.min(100,p)));
  $("soMsg").textContent=p>=100?"Over today’s limit. Choose very low sodium foods for the rest of the day and mention it to your doctor if it keeps happening.":p>=75?"Getting close to today’s limit.":s.v===0?"Nothing logged yet today.":"You are on track.";
}
$("lim").value=ls("hk_lim",1500);
$("lim").onchange=function(){var v=Math.max(500,Math.min(5000,+this.value||1500));this.value=v;sv("hk_lim",v);renderNa()};
$("rs").onclick=function(){sv("hk_na",{d:today(),v:0});renderNa()};

/* ---------- day planner ---------- */
var SLOTS=[["🌅","Breakfast",["Breakfast"]],["☀️","Lunch",["Mains","Legumes"]],["🌙","Dinner",["Soups","Salads & Mezze","Vegetables & Stuffed"]],["🍎","Dessert",["Desserts"]]];
var plan=[];
function pickFor(cats,not){
  var a=D.filter(function(d){return cats.indexOf(d.g)>=0&&d.v!=="high"&&d.id!==not});
  return a[Math.floor(Math.random()*a.length)].id}
function newPlan(){plan=SLOTS.map(function(s,i){return pickFor(s[2],plan[i])});renderPlan()}
function renderPlan(){
  var t=0;
  $("planout").innerHTML=plan.map(function(id,i){var d=byId(id),s=SLOTS[i];t+=d.s;
    return'<div class="card"><div class="slot-h">'+s[0]+" "+s[1]+'</div><button type="button" class="slot-b" data-open="'+d.id+'">'+d.e+" "+esc(d.n)+'</button><span class="badges">'+kBadge(d)+nBadge(d)+'</span></div>'}).join("");
  $("plantot").textContent="Estimated sodium for this day’s menu: "+t+" mg";
  $("planlog").setAttribute("data-total",t);
}
$("plan").onclick=newPlan;
$("planlog").onclick=function(){var t=+this.getAttribute("data-total")||0;if(t){addNa(t);$("planlog").textContent="Added ✓";setTimeout(function(){$("planlog").textContent="Add this day to my sodium counter"},1800)}};

/* ---------- medicines ---------- */
function ticks(){var k=ls("hk_tk",{});return k.d===today()?k:{d:today(),x:[]}}
function renderMeds(){
  var m=ls("hk_meds",[]),k=ticks();
  $("ml").innerHTML=m.length?m.map(function(e){var on=k.x.indexOf(e.id)>=0;
    return'<div class="li"><label><input type="checkbox" data-tick="'+e.id+'"'+(on?" checked":"")+'> <span class="'+(on?"done":"")+'">'+esc(e.n)+(e.t?" · "+esc(e.t):"")+'</span></label><button type="button" class="ghost" data-delmed="'+e.id+'" aria-label="Delete '+esc(e.n)+'">Delete</button></div>'}).join(""):'<p class="mu">Add your medicines and their times to tick them off each day.</p>'}
$("mf").onsubmit=function(ev){ev.preventDefault();var n=$("mn").value.trim();if(!n)return;
  var m=ls("hk_meds",[]);m.push({id:Date.now(),n:n.slice(0,60),t:$("mt").value});
  m.sort(function(a,b){return(a.t||"99:99").localeCompare(b.t||"99:99")});sv("hk_meds",m);$("mn").value="";$("mt").value="";renderMeds()};

/* ---------- blood pressure ---------- */
function bpClass(s,d){
  if(s>=180||d>=120)return["high","Very high. Seek urgent medical advice"];
  if(s>=140||d>=90)return["high","High. Tell your doctor"];
  if(s<90||d<60)return["med","Low. Tell your doctor"];
  return["low","Within the usual range"]}
function renderBp(){
  var b=ls("hk_bp",[]).slice(-7).reverse();
  $("bl").innerHTML=b.length?b.map(function(e){var c=bpClass(e.s,e.d);
    return'<div class="li"><span>'+esc(new Date(e.ts).toLocaleString("en-GB",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}))+' · <b>'+e.s+'/'+e.d+'</b></span><span class="badge '+c[0]+'">'+c[1]+'</span></div>'}).join(""):'<p class="mu">No readings yet.</p>'}
$("bf").onsubmit=function(ev){ev.preventDefault();var s=+$("sy").value,d=+$("di").value;if(!s||!d)return;
  var b=ls("hk_bp",[]);b.push({s:s,d:d,ts:Date.now()});sv("hk_bp",b.slice(-30));$("sy").value="";$("di").value="";renderBp()};

/* ---------- shopping list ---------- */
var SL=[];
function renderShop(){
  var seen={};favs().forEach(function(id){byId(id).i.forEach(function(x){seen[x]=1})});
  SL=Object.keys(seen);
  $("sl").innerHTML=SL.length?'<ul class="list">'+li(SL)+'</ul>':'<p class="mu">Save recipes to your favorites and their ingredients will appear here.</p>'}
$("cp").onclick=function(){
  var txt="Heart Kitchen shopping list\n"+SL.map(function(x){return"• "+x}).join("\n"),b=this;
  function ok(){b.textContent="Copied ✓";setTimeout(function(){b.textContent="Copy list"},1800)}
  try{navigator.clipboard.writeText(txt).then(ok,function(){b.textContent="Select the list and copy it manually"})}catch(e){b.textContent="Select the list and copy it manually"}};

/* ---------- events ---------- */
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-open],[data-fav],[data-cat],[data-log],[data-print],[data-close],[data-delmed]");
  if(!t)return;
  if(t.dataset.open)openRecipe(t.dataset.open);
  else if(t.dataset.fav)toggleFav(t.dataset.fav);
  else if(t.dataset.cat){S.cat=t.dataset.cat;renderCats();renderGrid()}
  else if(t.dataset.log!==undefined){addNa(+t.dataset.log);t.textContent="Logged ✓"}
  else if(t.dataset.print){document.body.classList.add("printing");window.print()}
  else if(t.dataset.close)dlg.close();
  else if(t.dataset.delmed){var id=+t.dataset.delmed;sv("hk_meds",ls("hk_meds",[]).filter(function(m){return m.id!==id}));renderMeds()}
});
document.addEventListener("change",function(e){
  var t=e.target;
  if(t.dataset&&t.dataset.tick){var id=+t.dataset.tick,k=ticks(),p=k.x.indexOf(id);
    if(t.checked&&p<0)k.x.push(id);if(!t.checked&&p>=0)k.x.splice(p,1);sv("hk_tk",k);renderMeds()}
});
$("safe").onchange=function(){S.safe=this.checked;renderGrid()};
$("q").oninput=function(){S.q=this.value;renderGrid()};
$("sf").onsubmit=function(ev){ev.preventDefault();S.q=$("q").value;renderGrid();var v=visible();
  if(v.length===1)openRecipe(v[0].id);else $("recipes").scrollIntoView()};

/* ---------- init ---------- */
$("stats").innerHTML=["🍽 "+D.length+" heart-friendly recipes","🧂 Low-sodium cooking","🩸 Blood-thinner aware","📊 Sodium, medicine and pressure trackers"].map(function(x){return"<li>"+x+"</li>"}).join("");
renderCats();renderGrid();renderFavs();renderShop();renderNa();renderMeds();renderBp();newPlan();
})();
