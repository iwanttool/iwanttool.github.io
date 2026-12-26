(function(){"use strict";var $=window.IWT.$;var file=null,total=0;
function t(k){return window.IWT.t(k)}
function fmtMsg(k,args){var s=t(k);args.forEach(function(a){s=s.replace("%s",a)});return s}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function loadLib(){return new Promise(function(res,rej){if(window.PDFLib)return res();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
 s.onload=res;s.onerror=function(){rej(new Error(t("delpdf_msg_lib")))};
 document.head.appendChild(s)})}
async function load(f){file=f;total=0;$("#result").innerHTML="";$("#status").textContent=t("delpdf_msg_reading");
 try{await loadLib();var doc=await PDFLib.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});
  total=doc.getPageCount();
  $("#status").textContent=fmtMsg("delpdf_msg_selected",[f.name,total,window.IWT.fmt(f.size)]);
 }catch(e){file=null;$("#status").textContent=(e&&e.message===t("delpdf_msg_lib"))?e.message:t("delpdf_msg_open")}}
function parseDelete(str,total){
 var del={},invalid=[],outside=[];
 str.split(",").forEach(function(part){part=part.trim();if(!part)return;
  var m=part.match(/^(\d+)\s*-\s*(\d+)$/);
  if(m){var a=+m[1],b=+m[2];if(a>b){var tmp=a;a=b;b=tmp}
   for(var i=a;i<=b;i++){if(i>=1&&i<=total)del[i]=true;else outside.push(i)}}
  else if(/^\d+$/.test(part)){var n=+part;if(n>=1&&n<=total)del[n]=true;else outside.push(n)}
  else invalid.push(part)});
 var pages=Object.keys(del).map(Number).sort(function(a,b){return a-b});
 return{pages:pages,invalid:invalid,outside:outside}}
async function run(){if(!file){$("#status").textContent=t("delpdf_msg_choose");return}
 var expr=$("#pages").value;
 if(!expr.trim()){$("#status").textContent=t("delpdf_msg_enter");return}
 $("#status").textContent=t("delpdf_msg_deleting");
 try{await loadLib();var src=await PDFLib.PDFDocument.load(await file.arrayBuffer(),{ignoreEncryption:true});
  total=src.getPageCount();
  var parsed=parseDelete(expr,total);
  if(parsed.invalid.length){$("#status").textContent=fmtMsg("delpdf_msg_invalid",[parsed.invalid.join(", ")]);return}
  if(parsed.outside.length){$("#status").textContent=fmtMsg("delpdf_msg_range",[parsed.outside.join(", "),total]);return}
  if(!parsed.pages.length){$("#status").textContent=t("delpdf_msg_enter");return}
  if(parsed.pages.length>=total){$("#status").textContent=t("delpdf_msg_all");return}
  var delSet={};parsed.pages.forEach(function(p){delSet[p]=true});
  var keep=[];for(var i=1;i<=total;i++){if(!delSet[i])keep.push(i)}
  var out=await PDFLib.PDFDocument.create();
  var copied=await out.copyPages(src,keep.map(function(p){return p-1}));
  copied.forEach(function(p){out.addPage(p)});
  var bytes=await out.save({useObjectStreams:true});
  var blob=new Blob([bytes],{type:"application/pdf"}),url=URL.createObjectURL(blob);
  $("#result").innerHTML="<p>"+fmtMsg("delpdf_msg_result",[parsed.pages.length,parsed.pages.join(", "),keep.length,window.IWT.fmt(blob.size)])+"</p>"+
   "<p><a class='btn' download='iwanttool-pages-removed.pdf' href='"+url+"'>"+esc(t("delpdf_msg_download"))+"</a></p>";
  $("#status").textContent=t("delpdf_msg_done");window.IWT.done();
 }catch(e){$("#status").textContent=(e&&e.message===t("delpdf_msg_lib"))?e.message:t("delpdf_msg_fail")}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
})();
