(function(){
"use strict";
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var store={get:function(k,d){try{var v=localStorage.getItem("iwt-"+k);return v?JSON.parse(v):d}catch(e){return d}},set:function(k,v){try{localStorage.setItem("iwt-"+k,JSON.stringify(v))}catch(e){}}};
window.IWT={store:store,$:$,$$:$$,fmt:function(n){return n<1024?n+" B":n<1048576?(n/1024).toFixed(1)+" KB":(n/1048576).toFixed(2)+" MB"},
done:function(){setTimeout(function(){var f=$("#feedback");if(f)f.classList.add("open")},600)}};
var COUNTRIES={BD:{name:"Bangladesh",lang:"bn"},IN:{name:"India",lang:"hi"},ID:{name:"Indonesia",lang:"id"},BR:{name:"Brazil",lang:"pt"},MX:{name:"Mexico",lang:"es"},VN:{name:"Vietnam",lang:"vi"},GLOBAL:{name:"United States / Global",lang:"en"}};
window.IWT.COUNTRIES=COUNTRIES;
var PRESETS={
BD:[{id:"bd-photo",label:"Teletalk / Govt job photo",size:"300×300 px · max 100 KB",tool:"image-compress",kb:100,w:300,h:300},{id:"bd-sign",label:"Teletalk signature",size:"300×80 px · max 60 KB",tool:"image-compress",kb:60,w:300,h:80},{id:"bd-nid",label:"NID / Passport photo",size:"45×55 mm",tool:"image-compress",kb:100,w:531,h:650},{id:"bd-pdf",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100}],
IN:[{id:"in-pass",label:"Passport photo",size:"35×45 mm · 413×531 px",tool:"image-compress",kb:50,w:413,h:531},{id:"in-ibps",label:"IBPS / Bank exam photo",size:"200×230 px · 20–50 KB",tool:"image-compress",kb:50,w:200,h:230},{id:"in-sign",label:"Signature",size:"140×60 px · 10–20 KB",tool:"image-compress",kb:20,w:140,h:60},{id:"in-pan",label:"PAN photo",size:"max 20 KB",tool:"image-compress",kb:20}],
ID:[{id:"id-34",label:"Pas foto 3×4 cm",size:"354×472 px · max 200 KB · red/blue background",tool:"image-compress",kb:200,w:354,h:472},{id:"id-46",label:"Pas foto 4×6 cm",size:"472×709 px · max 200 KB",tool:"image-compress",kb:200,w:472,h:709},{id:"id-cpns",label:"CPNS document PDF",size:"max 800 KB",tool:"pdf-compress",kb:800}],
BR:[{id:"g20",label:"Photo",size:"max 20 KB",tool:"image-compress",kb:20,generic:1},{id:"g50",label:"Photo",size:"max 50 KB",tool:"image-compress",kb:50,generic:1},{id:"gpdf",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100,generic:1}],
MX:[{id:"g20",label:"Photo",size:"max 20 KB",tool:"image-compress",kb:20,generic:1},{id:"g50",label:"Photo",size:"max 50 KB",tool:"image-compress",kb:50,generic:1},{id:"gpdf",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100,generic:1}],
VN:[{id:"g20",label:"Photo",size:"max 20 KB",tool:"image-compress",kb:20,generic:1},{id:"g50",label:"Photo",size:"max 50 KB",tool:"image-compress",kb:50,generic:1},{id:"gpdf",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100,generic:1}],
GLOBAL:[{id:"us-pass",label:"US passport photo",size:"2×2 in · 600×600 px",tool:"image-compress",kb:240,w:600,h:600},{id:"g20",label:"Photo",size:"max 20 KB",tool:"image-compress",kb:20,generic:1},{id:"gpdf",label:"Form PDF",size:"max 100 KB",tool:"pdf-compress",kb:100,generic:1}]};
window.IWT.PRESETS=PRESETS;
function detect(){var tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
 if(tz==="Asia/Dhaka")return"BD";if(tz==="Asia/Kolkata"||tz==="Asia/Calcutta")return"IN";
 if(/Jakarta|Makassar|Jayapura/.test(tz))return"ID";if(/Sao_Paulo|Fortaleza|Manaus|Belem/.test(tz))return"BR";
 if(/Mexico_City|Monterrey|Tijuana/.test(tz))return"MX";if(/Ho_Chi_Minh|Saigon/.test(tz))return"VN";
 var l=(navigator.language||"en").slice(0,2);var map={bn:"BD",hi:"IN",id:"ID",pt:"BR",es:"MX",vi:"VN"};return map[l]||"GLOBAL"}
var country=store.get("country",null),auto=false;
if(!country||!COUNTRIES[country]){country=detect();auto=true}
var lang=store.get("lang",null)||COUNTRIES[country].lang;
if(["en","bn","hi","id","pt","es","vi"].indexOf(lang)<0)lang="en";
var theme=store.get("theme",null)||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
document.documentElement.setAttribute("data-theme",theme);
window.IWT.country=function(){return country};window.IWT.lang=function(){return lang};
window.IWT.t=function(k){return (window.IWT_I18N[lang]&&window.IWT_I18N[lang][k])||window.IWT_I18N.en[k]||k};
var loadingLang={};
function ensureLang(l,cb){if(l==="en"||window.IWT_I18N[l]){if(cb)cb();return}
 if(loadingLang[l]){loadingLang[l].push(cb);return}loadingLang[l]=[cb];
 var sc=document.createElement("script");var base=document.body?document.body.getAttribute("data-base")||"":"";
 sc.src=base+"assets/i18n-"+l+".js?v=10";sc.onload=sc.onerror=function(){var q=loadingLang[l]||[];delete loadingLang[l];q.forEach(function(f){if(f)f()})};
 document.head.appendChild(sc)}
window.IWT.ensureLang=ensureLang;
function applyLang(){document.documentElement.lang=lang;
 if(lang!=="en"&&!window.IWT_I18N[lang])ensureLang(lang,function(){if(window.IWT_I18N[lang])applyLang()});
 $$("[data-i18n]").forEach(function(el){var k=el.getAttribute("data-i18n"),v=window.IWT.t(k);if(v&&v!==k)el.innerHTML=v});
 $$("[data-i18n-ph]").forEach(function(el){el.placeholder=window.IWT.t(el.getAttribute("data-i18n-ph"))});
 var ls=$("#langSel");if(ls)ls.value=lang;var cs=$("#countrySel");if(cs)cs.value=country;
 var rn=$("#readyCountry");if(rn)rn.textContent=COUNTRIES[country].name;
 var an=$("#autoNote");if(an)an.textContent=(auto?window.IWT.t("auto")+" · ":"")+window.IWT.t("changeCountry");
 renderPresets();renderYourTools();}
function renderPresets(){var box=$("#presets");if(!box)return;box.innerHTML="";
 (PRESETS[country]||PRESETS.GLOBAL).forEach(function(p){var b=document.createElement("button");b.className="card preset";
  b.innerHTML="<h3></h3><p class='size'></p>"+(p.generic?"<span class='tag'>"+window.IWT.t("generic")+"</span>":"");
  b.querySelector("h3").textContent=p.label;b.querySelector(".size").textContent=p.size;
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
  lang=COUNTRIES[country].lang;store.set("lang",lang);applyLang()};
 if(ls)ls.onchange=function(){lang=ls.value;store.set("lang",lang);applyLang()};
 if(tb)tb.onclick=function(){theme=theme==="dark"?"light":"dark";document.documentElement.setAttribute("data-theme",theme);store.set("theme",theme)};
 // pins + recent
 var pins=store.get("pins",[]);
 toolCards().forEach(function(card){var id=card.getAttribute("data-tool");
  var pin=document.createElement("button");pin.className="pin"+(pins.indexOf(id)>-1?" on":"");pin.textContent="★";pin.setAttribute("aria-label","Pin tool");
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
  stars.forEach(function(s,i){s.onclick=function(){rating=i+1;stars.forEach(function(x,j){x.classList.toggle("on",j<rating)})}});
  $("#fbClose").onclick=function(){fb.classList.remove("open")};
  document.addEventListener("keydown",function(e){if(e.key==="Escape")fb.classList.remove("open")});
  var typeSel=document.createElement("select");typeSel.id="fbType";typeSel.setAttribute("aria-label","Feedback type");
  ["Feedback","Problem / complaint","Tool not working","Wrong result","Suggestion"].forEach(function(v){var o=document.createElement("option");o.value=v;o.textContent=v;typeSel.appendChild(o)});
  var fbText=$("#fbText");fbText.parentNode.insertBefore(typeSel,fbText);
  $("#fbSend").onclick=function(){var btn=this;btn.disabled=true;btn.textContent=window.IWT.t("fbSending");
   var payload={rating:rating?rating+" / 5":"not rated",type:typeSel.value,comment:fbText.value,tool:document.title,page:location.href,_subject:"IWantTool feedback: "+typeSel.value+" ("+(rating?rating+"/5":"no rating")+")"};
   var list=store.get("feedback",[]);list.push({rating:rating,type:typeSel.value,text:fbText.value,page:location.pathname,at:new Date().toISOString()});store.set("feedback",list);
   fetch("https://formsubmit.co/ajax/sakibhossenfv@gmail.com",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(payload)})
   .then(function(r){return r.json()}).then(function(d){
     if(d&&(d.success===true||d.success==="true")){$("#fbBody").innerHTML="<p><strong>"+window.IWT.t("thanks")+"</strong></p><p class='privacy'>"+window.IWT.t("fbSent")+"</p>"}
     else{btn.disabled=false;btn.textContent=window.IWT.t("send");var p=document.createElement("p");p.className="privacy";p.textContent=window.IWT.t("fbFailed");$("#fbBody").appendChild(p)}})
   .catch(function(){btn.disabled=false;btn.textContent=window.IWT.t("send");var p=document.createElement("p");p.className="privacy";p.textContent=window.IWT.t("fbFailed");$("#fbBody").appendChild(p)})};
  var rep=$("#reportBtn");if(rep)rep.onclick=function(){typeSel.value="Problem / complaint";fb.classList.add("open");$("#fbText").focus()}}
 applyLang();
});
})();
