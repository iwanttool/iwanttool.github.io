(function(){"use strict";var $=window.IWT.$;var file=null;
function loadLib(){return new Promise(function(res,rej){if(window.pdfjsLib)return res();
 var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
 s.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";res()};
 s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
function load(f){file=f;$("#status").textContent="Selected: "+f.name+" · "+window.IWT.fmt(f.size)}
async function run(){if(!file){$("#status").textContent="Choose a PDF first.";return}
 $("#status").textContent="Converting pages in your browser…";$("#result").innerHTML="";
 try{await loadLib();var data=await file.arrayBuffer();
  var pdf=await pdfjsLib.getDocument({data:data}).promise;
  var scale=parseFloat($("#scale").value)||2;
  var html="<p><strong id='pjOut'>"+pdf.numPages+" page(s)</strong> converted to JPG.</p><div style='display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px'>";
  for(var i=1;i<=pdf.numPages;i++){var page=await pdf.getPage(i);
   var vp=page.getViewport({scale:scale});
   var canvas=document.createElement("canvas");canvas.width=vp.width;canvas.height=vp.height;
   var ctx=canvas.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
   await page.render({canvasContext:ctx,viewport:vp}).promise;
   var blob=await new Promise(function(r){canvas.toBlob(r,"image/jpeg",0.92)});
   var url=URL.createObjectURL(blob);
   html+="<div><img src='"+url+"' alt='Page "+i+"' style='width:100%;border-radius:8px;border:1px solid var(--border)'>"+
    "<p>Page "+i+" · "+canvas.width+"×"+canvas.height+" · "+window.IWT.fmt(blob.size)+"</p>"+
    "<a class='btn secondary' download='iwanttool-page-"+i+".jpg' href='"+url+"'>Download JPG</a></div>"}
  $("#result").innerHTML=html+"</div>";
  $("#status").textContent="Done.";window.IWT.done();
 }catch(e){$("#status").textContent=e.message||"This PDF could not be converted."}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
})();
