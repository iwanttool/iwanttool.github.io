(function(){"use strict";var $=window.IWT.$;var file=null,total=0;
function loadLib(){return new Promise(function(res,rej){if(window.PDFLib)return res();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
 s.onload=res;s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
async function load(f){file=f;$("#status").textContent="Reading PDF…";
 try{await loadLib();var doc=await PDFLib.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true});
  total=doc.getPageCount();
  $("#status").textContent="Selected: "+f.name+" · "+total+" page(s) · "+window.IWT.fmt(f.size);
 }catch(e){$("#status").textContent=e.message||"This PDF could not be opened."}}
function parsePages(str,total){if(!str.trim()){var all=[];for(var i=1;i<=total;i++)all.push(i);return all}
 var pages=[];str.split(",").forEach(function(part){part=part.trim();if(!part)return;
  var m=part.match(/^(\d+)\s*-\s*(\d+)$/);
  if(m){var a=+m[1],b=+m[2];if(a>b){var t=a;a=b;b=t}
   for(var i=a;i<=b;i++)if(i>=1&&i<=total)pages.push(i)}
  else if(/^\d+$/.test(part)){var n=+part;if(n>=1&&n<=total)pages.push(n)}});
 return pages}
async function run(){if(!file){$("#status").textContent="Choose a PDF first.";return}
 $("#status").textContent="Rotating in your browser…";
 try{await loadLib();var doc=await PDFLib.PDFDocument.load(await file.arrayBuffer(),{ignoreEncryption:true});
  total=doc.getPageCount();var angle=parseInt($("#angle").value,10)||90;
  var pages=parsePages($("#pages").value,total);
  if(!pages.length){$("#status").textContent="No valid pages. This PDF has "+total+" page(s).";return}
  pages.forEach(function(p){var page=doc.getPage(p-1);
   var cur=page.getRotation().angle||0;
   page.setRotation(PDFLib.degrees((cur+angle)%360))});
  var bytes=await doc.save({useObjectStreams:true});
  var blob=new Blob([bytes],{type:"application/pdf"}),url=URL.createObjectURL(blob);
  $("#result").innerHTML="<p>Rotated <strong id='rpOut'>"+pages.length+" page(s)</strong> by "+angle+"° · "+window.IWT.fmt(blob.size)+".</p>"+
   "<p><a class='btn' download='iwanttool-rotated.pdf' href='"+url+"'>Download PDF</a></p>";
  $("#status").textContent="Done.";window.IWT.done();
 }catch(e){$("#status").textContent=e.message||"This PDF could not be rotated."}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
})();
