(function(){"use strict";var $=window.IWT.$;var files=[];
function loadLib(){return new Promise(function(res,rej){if(window.PDFLib)return res();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
 s.onload=res;s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
function show(){$("#status").textContent=files.length?files.length+" image(s) selected: "+files.map(function(f){return f.name}).join(", "):""}
function toJpeg(file){return new Promise(function(res,rej){var img=new Image();var url=URL.createObjectURL(file);
 img.onload=function(){var c=document.createElement("canvas");c.width=img.naturalWidth;c.height=img.naturalHeight;
  var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(img,0,0);
  URL.revokeObjectURL(url);c.toBlob(function(b){b.arrayBuffer().then(res)}, "image/jpeg",0.92)};
 img.onerror=rej;img.src=url})}
async function run(){if(!files.length){$("#status").textContent="Choose at least 1 image.";return}
 $("#status").textContent="Creating PDF in your browser…";
 try{await loadLib();var doc=await PDFLib.PDFDocument.create();var fit=$("#pageSize").value==="fit";
  for(var i=0;i<files.length;i++){var f=files[i],emb;
   if(f.type==="image/png"){emb=await doc.embedPng(await f.arrayBuffer())}
   else if(f.type==="image/jpeg"){emb=await doc.embedJpg(await f.arrayBuffer())}
   else{emb=await doc.embedJpg(await toJpeg(f))}
   var pw=595.28,ph=841.89;
   if(fit){pw=emb.width;ph=emb.height}
   var page=doc.addPage([pw,ph]);
   var scale=Math.min(pw/emb.width,ph/emb.height);
   var w=emb.width*scale,h=emb.height*scale;
   page.drawImage(emb,{x:(pw-w)/2,y:(ph-h)/2,width:w,height:h})}
  var bytes=await doc.save({useObjectStreams:true});
  var blob=new Blob([bytes],{type:"application/pdf"}),url=URL.createObjectURL(blob);
  $("#result").innerHTML="<p>Created PDF with <strong>"+files.length+" page(s)</strong>, "+window.IWT.fmt(blob.size)+".</p>"+
   "<p><a class='btn' download='iwanttool-images.pdf' href='"+url+"'>Download PDF</a></p>";
  $("#status").textContent="Done.";window.IWT.done();
 }catch(e){$("#status").textContent=e.message||"This PDF could not be created."}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){files=Array.prototype.slice.call(input.files);show()};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"){files=Array.prototype.slice.call(e.dataTransfer.files);show()}})});
$("#run").onclick=run;
})();
