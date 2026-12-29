(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var store={get:function(k,d){try{var v=localStorage.getItem("iwt-"+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem("iwt-"+k,JSON.stringify(v))}catch(e){}}};
var fbSession={done:false,
 get:function(){if(fbSession.done)return true;try{return sessionStorage.getItem("iwt-feedback-done")==="1"}catch(e){return false}},
 set:function(){fbSession.done=true;try{sessionStorage.setItem("iwt-feedback-done","1")}catch(e){}}};
window.IWT={store:store,$:$,$$:$$,fmt:function(n){return n<1024?n+" B":n<1048576?(n/1024).toFixed(1)+" KB":(n/1048576).toFixed(2)+" MB"},
done:function(){setTimeout(function(){if(fbSession.get())return;var f=$("#feedback");if(f)f.classList.add("open")},600)}};
var COUNTRIES={BD:{name:"Bangladesh",lang:"bn"},IN:{name:"India",lang:"hi"},ID:{name:"Indonesia",lang:"id"},BR:{name:"Brazil",lang:"pt"},MX:{name:"Mexico",lang:"es"},VN:{name:"Vietnam",lang:"vi"},GLOBAL:{name:"United States / Global",lang:"en"}};
window.IWT.COUNTRIES=COUNTRIES;
var PRESETS={
BD:[{id:"bd-photo",badge:"100 KB",icon:"idcard",label:"Teletalk / Govt job photo",size:"300×300 px · max 100 KB",tool:"image-compress",kb:100,w:300,h:300},{id:"bd-sign",badge:"60 KB",icon:"sign",label:"Teletalk signature",size:"300×80 px · max 60 KB",tool:"image-compress",kb:60,w:300,h:80},{id:"bd-nid",badge:"45×55 mm",icon:"image",label:"NID / Passport photo",size:"45×55 mm · 531×650 px at 300 dpi",detailKey:"prd_bd_nid",tool:"image-compress",kb:100,w:531,h:650},{id:"bd-pdf",badge:"100 KB",icon:"doc",label:"Form PDF",size:"Certificates & documents · 100 KB",detailKey:"prd_bd_pdf",tool:"pdf-compress",kb:100}],
IN:[{id:"in-pass",badge:"35×45 mm",icon:"image",label:"Passport photo",size:"35×45 mm · 413×531 px",tool:"image-compress",kb:50,w:413,h:531},{id:"in-ibps",badge:"50 KB",icon:"idcard",label:"IBPS / Bank exam photo",size:"200×230 px · 20–50 KB",tool:"image-compress",kb:50,w:200,h:230},{id:"in-sign",badge:"20 KB",icon:"sign",label:"Signature",size:"140×60 px · 10–20 KB",tool:"image-compress",kb:20,w:140,h:60},{id:"in-pan",badge:"20 KB",icon:"idcard",label:"PAN photo",size:"max 20 KB",tool:"image-compress",kb:20}],
ID:[{id:"id-34",badge:"200 KB",icon:"image",label:"Pas foto 3×4 cm",size:"354×472 px · max 200 KB · red/blue background",tool:"image-compress",kb:200,w:354,h:472},{id:"id-46",badge:"200 KB",icon:"image",label:"Pas foto 4×6 cm",size:"472×709 px · max 200 KB",tool:"image-compress",kb:200,w:472,h:709},{id:"id-cpns",badge:"800 KB",icon:"doc",label:"CPNS document PDF",size:"max 800 KB",tool:"pdf-compress",kb:800}],
BR:[{id:"g20",badge:"20 KB",icon:"image",label:"Photo",size:"max 20 KB",tool:"image-compress",kb:20,generic:1},{id:"g50",badge:"50 KB",icon:"image",label:"Photo",size:"max 50 KB",tool:"image-compress",kb:50,generic:1},{id:"gpdf",badge:"100 KB",icon:"doc",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100,generic:1}],
MX:[{id:"g20",badge:"20 KB",icon:"image",label:"Photo",size:"max 20 KB",tool:"image-compress",kb:20,generic:1},{id:"g50",badge:"50 KB",icon:"image",label:"Photo",size:"max 50 KB",tool:"image-compress",kb:50,generic:1},{id:"gpdf",badge:"100 KB",icon:"doc",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100,generic:1}],
VN:[{id:"g20",badge:"20 KB",icon:"image",label:"Photo",size:"max 20 KB",tool:"image-compress",kb:20,generic:1},{id:"g50",badge:"50 KB",icon:"image",label:"Photo",size:"max 50 KB",tool:"image-compress",kb:50,generic:1},{id:"gpdf",badge:"100 KB",icon:"doc",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100,generic:1}],
GLOBAL:[{id:"us-pass",badge:"2×2 in",icon:"image",label:"US passport photo",size:"2×2 in · 600×600 px",tool:"image-compress",kb:240,w:600,h:600},{id:"g20",badge:"20 KB",icon:"image",label:"Photo",size:"max 20 KB",tool:"image-compress",kb:20,generic:1},{id:"gpdf",badge:"100 KB",icon:"doc",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100,generic:1}]};
window.IWT.PRESETS=PRESETS;
function detect(){var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
 if(tz==="Asia/Dhaka")return"BD";if(tz==="Asia/Kolkata"||tz==="Asia/Calcutta")return"IN";
 if(/Jakarta|Makassar|Jayapura/.test(tz))return"ID";if(/Sao_Paulo|Fortaleza|Manaus|Belem/.test(tz))return"BR";
 if(/Mexico_City|Monterrey|Tijuana/.test(tz))return"MX";if(/Ho_Chi_Minh|Saigon/.test(tz))return"VN";
 var l=(navigator.language||"en").slice(0,2);var map={bn:"BD",hi:"IN",id:"ID",pt:"BR",es:"MX",vi:"VN"};return map[l]||"GLOBAL"}
var country=store.get("country",null),auto=false;
if(!country||!COUNTRIES[country]){country=detect();auto=true}
var storedLang=store.get("lang",null);
var lang=storedLang||COUNTRIES[country].lang;
var langManual=store.get("langManual",null);
if(langManual===null)langManual=!!(storedLang&&storedLang!==COUNTRIES[country].lang);
if(["en","bn","hi","id","pt","es","vi"].indexOf(lang)<0)lang="en";
var theme=store.get("theme",null)||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
document.documentElement.setAttribute("data-theme",theme);
window.IWT.country=function(){return country};window.IWT.lang=function(){return lang};
window.IWT.t=function(k){return (window.IWT_I18N[lang]&&window.IWT_I18N[lang][k])||window.IWT_I18N.en[k]||k};
var loadingLang={};
function ensureLang(l,cb){if(l==="en"||window.IWT_I18N[l]){if(cb)cb();return}
 if(loadingLang[l]){loadingLang[l].push(cb);return}loadingLang[l]=[cb];
 var sc=document.createElement("script");var base=document.body?document.body.getAttribute("data-base")||"":"";
 sc.src=base+"assets/i18n-"+l+".js?v=22";sc.onload=sc.onerror=function(){var q=loadingLang[l]||[];delete loadingLang[l];q.forEach(function(f){if(f)f()})};
 document.head.appendChild(sc)}
window.IWT.ensureLang=ensureLang;
function applyLang(){document.documentElement.lang=lang;
 if(lang!=="en"&&!window.IWT_I18N[lang])ensureLang(lang,function(){if(window.IWT_I18N[lang])applyLang()});
 $$("[data-i18n]").forEach(function(el){var k=el.getAttribute("data-i18n"),v=window.IWT.t(k);if(v&&v!==k)el.innerHTML=v});
 $$("[data-i18n-ph]").forEach(function(el){el.placeholder=window.IWT.t(el.getAttribute("data-i18n-ph"))});
 $$("[data-i18n-aria]").forEach(function(el){el.setAttribute("aria-label",window.IWT.t(el.getAttribute("data-i18n-aria")))});
 var ls=$("#langSel");if(ls)ls.value=lang;var cs=$("#countrySel");if(cs)cs.value=country;
 var rn=$("#readyCountry");if(rn){var cn=window.IWT.t("country"+country);rn.textContent=cn.indexOf("country")===0?COUNTRIES[country].name:cn}
 var an=$("#autoNote");if(an)an.textContent=(auto?window.IWT.t("auto")+" · ":"")+window.IWT.t("changeCountry");
 renderPresets();renderYourTools();}
var PRESET_ICONS={
idcard:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 17c.6-1.6 1.7-2.4 3-2.4s2.4.8 3 2.4M15 9h4M15 13h4"/></svg>',
sign:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 11h10M4 16h13"/></svg>',
image:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="m5 18 5-5 3 3 3-3 3 3"/></svg>',
doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/></svg>'};
function renderPresets(){var box=$("#presets");if(!box)return;box.innerHTML="";
 (PRESETS[country]||PRESETS.GLOBAL).forEach(function(p){var b=document.createElement("button");b.className="preset-row";
  var label=window.IWT.t("pr_"+p.id.replace(/-/g,"_"));if(label.indexOf("pr_")===0)label=p.label;
  var detail=p.detailKey?window.IWT.t(p.detailKey):p.size.replace(/\bmax\b/g,window.IWT.t("pr_max"));
  b.innerHTML="<span class='preset-ic'>"+(PRESET_ICONS[p.icon]||PRESET_ICONS.image)+"</span><span class='preset-main'><span class='preset-name'></span><span class='preset-detail'></span></span>"+
   (p.generic?"<span class='tag'>"+window.IWT.t("generic")+"</span>":"")+
   "<span class='preset-badge'></span><span class='preset-arrow' aria-hidden='true'>→</span>";
  b.querySelector(".preset-name").textContent=label;
  b.querySelector(".preset-detail").textContent=detail;
  b.querySelector(".preset-badge").textContent=p.badge||(p.kb+" KB");
  b.onclick=function(){var base=document.body.getAttribute("data-base")||"";
   location.href=base+p.tool+"/?preset="+encodeURIComponent(p.id)+"&kb="+p.kb+(p.w?"&w="+p.w+"&h="+p.h:"")};
  box.appendChild(b)})}
function toolCards(){return $$("[data-tool]")}
function renderYourTools(){var box=$("#yourTools");if(!box)return;
 var pins=store.get("pins",[]),recent=store.get("recent",[]);
 function row(title,ids){if(!ids.length)return"";var h="<h3>"+title+"</h3><div class='tool-grid'>";
  ids.forEach(function(id){var c=$('[data-tool="'+id+'"]');if(c)h+="<a class='card' href='"+c.getAttribute("href")+"'><h3>"+c.getAttribute("data-name")+"</h3></a>"});
  return h+"</div>"}
 var html=row(window.IWT.t("pinned"),pins)+row(window.IWT.t("recent"),recent);
 box.innerHTML=html?"<h2>"+window.IWT.t("yourTools")+"</h2>"+html:"";box.style.display=html?"":"none"}
document.addEventListener("DOMContentLoaded",function(){
 var cs=$("#countrySel"),ls=$("#langSel"),tb=$("#themeBtn");
 if(cs)cs.onchange=function(){country=cs.value;auto=false;store.set("country",country);
  if(!langManual){lang=COUNTRIES[country].lang;store.set("lang",lang)}applyLang()};
 if(ls)ls.onchange=function(){lang=ls.value;langManual=true;store.set("lang",lang);store.set("langManual",true);applyLang()};
 if(tb)tb.onclick=function(){theme=theme==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",theme);store.set("theme",theme)};
 // pins + recent
 var pins=store.get("pins",[]);
 toolCards().forEach(function(card){var id=card.getAttribute("data-tool");
  var pin=document.createElement("button");pin.className="pin"+(pins.indexOf(id)>-1?" on":"");pin.textContent="★";pin.setAttribute("aria-label","Pin tool");pin.setAttribute("data-i18n-aria","ariaPin");
  pin.onclick=function(e){e.preventDefault();e.stopPropagation();pins=store.get("pins",[]);
   var i=pins.indexOf(id);if(i>-1)pins.splice(i,1);else pins.unshift(id);store.set("pins",pins);
   pin.classList.toggle("on",pins.indexOf(id)>-1);renderYourTools()};
  card.appendChild(pin);
  card.addEventListener("click",function(){if(card.classList.contains("soon"))return;
   var r=store.get("recent",[]).filter(function(x){return x!==id});r.unshift(id);store.set("recent",r.slice(0,6))})});
 // search + categories (homepage)
 var input=$("#searchInput"),grid=$("#toolGrid");
 function filter(){if(!grid)return;var q=(input?input.value:"").toLowerCase().trim();
  var cat=($(".pill.active")||{}).getAttribute?$(".pill.active").getAttribute("data-cat"):"all";
  toolCards().forEach(function(c){var ok=(cat==="all"||c.getAttribute("data-cat")===cat)&&
   (!q||(c.getAttribute("data-name")+" "+c.getAttribute("data-kw")).toLowerCase().indexOf(q)>-1);
   c.style.display=ok?"":"none"})}
 if(input){input.addEventListener("input",filter);
  var sb=$("#searchBtn");if(sb)sb.onclick=function(){filter();grid.scrollIntoView({behavior:"smooth"})};
  input.addEventListener("keydown",function(e){if(e.key==="Enter"){filter();grid.scrollIntoView({behavior:"smooth"})}})}
 $$(".pill").forEach(function(p){p.onclick=function(){$$(".pill").forEach(function(x){x.classList.remove("active")});p.classList.add("active");filter()}});
 var ex=$("#exploreBtn");if(ex)ex.onclick=function(){$$(".extra").forEach(function(c){c.style.display=""});ex.style.display="none"};
 document.addEventListener("keydown",function(e){if(e.key==="/"&&input&&document.activeElement!==input&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)){e.preventDefault();input.focus()}});
 // feedback
 var fb=$("#feedback");
 if(fb){var stars=$$(".stars button",fb),rating=0;
  stars.forEach(function(s,i){s.onclick=function(){rating=i+1;fbSession.set();stars.forEach(function(x,j){x.classList.toggle("on",j<rating)})}});
  $("#fbClose").onclick=function(){fbSession.set();fb.classList.remove("open")};
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&fb.classList.contains("open")){fbSession.set();fb.classList.remove("open")}});
  var typeSel=document.createElement("select");typeSel.id="fbType";typeSel.setAttribute("aria-label","Feedback type");
  [["Feedback","fbTypeFeedback"],["Problem / complaint","fbTypeProblem"],["Tool not working","fbTypeBroken"],["Wrong result","fbTypeWrong"],["Suggestion","fbTypeSuggest"]].forEach(function(v){var o=document.createElement("option");o.value=v[0];o.textContent=v[0];o.setAttribute("data-i18n",v[1]);typeSel.appendChild(o)});
  var fbText=$("#fbText");fbText.parentNode.insertBefore(typeSel,fbText);
  $("#fbSend").onclick=function(){var btn=this;btn.disabled=true;btn.textContent=window.IWT.t("fbSending");
   var payload={rating:rating?rating+" / 5":"not rated",type:typeSel.value,comment:fbText.value,tool:document.title,page:location.href,_subject:"IWantTool feedback: "+typeSel.value+" ("+(rating?rating+"/5":"no rating")+")"};
   var list=store.get("feedback",[]);list.push({rating:rating,type:typeSel.value,text:fbText.value,page:location.pathname,at:new Date().toISOString()});store.set("feedback",list);
   fetch("https://formsubmit.co/ajax/sakibhossenfv@gmail.com",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(payload)})
   .then(function(r){return r.json()}).then(function(d){
     if(d&&(d.success===true||d.success==="true")){fbSession.set();$("#fbBody").innerHTML="<p><strong>"+window.IWT.t("thanks")+"</strong></p><p class='privacy'>"+window.IWT.t("fbSent")+"</p>"}
     else{btn.disabled=false;btn.textContent=window.IWT.t("send");var p=document.createElement("p");p.className="privacy";p.textContent=window.IWT.t("fbFailed");$("#fbBody").appendChild(p)}})
   .catch(function(){btn.disabled=false;btn.textContent=window.IWT.t("send");var p=document.createElement("p");p.className="privacy";p.textContent=window.IWT.t("fbFailed");$("#fbBody").appendChild(p)})};
  var rep=$("#reportBtn");if(rep)rep.onclick=function(){typeSel.value="Problem / complaint";fb.classList.add("open");$("#fbText").focus()}}
 applyLang();
});
})();
