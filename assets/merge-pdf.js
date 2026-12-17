(function(){"use strict";var $=window.IWT.$;var files=[];
function loadLib(){return new Promise(function(res,rej){if(window.PDFLib)return res();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
 s.onload=res;s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
function show(){$("#status").textContent=files.length?files.length+" file(s) selected: "+files.map(function(f){return f.name}).join(", "):""}
async function run(){if(files.length<2){$("#status").textContent="Choose at least 2 PDF files to merge.";return}
 $("#status").textContent="Merging in your browser…";
 try{await loadLib();var out=await PDFLib.PDFDocument.create();var pages=0;
  for(var i=0;i<files.length;i++){var src=await PDFLib.PDFDocument.load(await files[i].arrayBuffer(),{ignoreEncryption:true});
   var copied=await out.copyPages(src,src.getPageIndices());copied.forEach(function(p){out.addPage(p);pages++})}
  var bytes=await out.save({useObjectStreams:true});
  var blob=new Blob([bytes],{type:"application/pdf"}),url=URL.createObjectURL(blob);
  $("#result").innerHTML="<p>Merged <strong>"+files.length+" files</strong>, "+pages+" pages, "+window.IWT.fmt(blob.size)+".</p>"+
   "<p><a class='btn' download='iwanttool-merged.pdf' href='"+url+"'>Download merged PDF</a></p>";
  $("#status").textContent="Done.";window.IWT.done();
 }catch(e){$("#status").textContent=e.message||"These PDFs could not be merged."}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){files=Array.prototype.slice.call(input.files);show()};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"){files=Array.prototype.slice.call(e.dataTransfer.files);show()}})});
$("#run").onclick=run;
})();
