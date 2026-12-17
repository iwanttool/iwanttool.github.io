(function(){"use strict";var $=window.IWT.$;var file=null;
var q=new URLSearchParams(location.search);if(q.get("kb"))$("#targetKb").value=q.get("kb");
function loadLib(){return new Promise(function(res,rej){if(window.PDFLib)return res();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
 s.onload=res;s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
async function run(){if(!file)return;$("#status").textContent="Compressing in your browser…";
 try{await loadLib();var bytes=await file.arrayBuffer();
  var doc=await PDFLib.PDFDocument.load(bytes,{ignoreEncryption:true});
  doc.setTitle("");doc.setAuthor("");doc.setSubject("");doc.setKeywords([]);doc.setProducer("IWantTool");doc.setCreator("IWantTool");
  var out=await doc.save({useObjectStreams:true});
  var blob=new Blob([out],{type:"application/pdf"}),url=URL.createObjectURL(blob);
  var target=(parseInt($("#targetKb").value)||0)*1024;
  var note=target&&blob.size>target?"<p><strong>Honest note:</strong> this PDF is still above your "+window.IWT.fmt(target)+" target. Scanned PDFs often cannot shrink much in a browser because the images inside cannot be re-encoded here. Try compressing the images first, then making the PDF again.</p>":"";
  $("#result").innerHTML="<p>Before: "+window.IWT.fmt(file.size)+" → After: <strong>"+window.IWT.fmt(blob.size)+"</strong></p>"+note+
   "<p><a class='btn' download='iwanttool-compressed.pdf' href='"+url+"'>Download PDF</a></p>";
  $("#status").textContent="Done.";window.IWT.done();
 }catch(e){$("#status").textContent=e.message||"This PDF could not be processed."}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){file=input.files[0];if(file)run()};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"){file=e.dataTransfer.files[0];if(file)run()}})});
})();
