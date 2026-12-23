(function(){"use strict";var $=window.IWT.$;var file=null,total=0;
function loadLib(){return new Promise(function(res,rej){if(window.PDFLib)return res();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js";
 s.onload=res;s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
function openError(e){if(e&&e.name==="EncryptedPDFError")return "This PDF is password-protected, so it cannot be opened here. Remove the password in your PDF app first, then try again.";
 return "This PDF could not be opened. It may be damaged or incomplete — please check the file and try again."}
async function load(f){file=f;$("#status").textContent="Reading PDF…";
 try{await loadLib();var doc=await PDFLib.PDFDocument.load(await f.arrayBuffer());
  total=doc.getPageCount();
  $("#status").textContent="Selected: "+f.name+" · "+total+" page(s) · "+window.IWT.fmt(f.size);
 }catch(e){file=null;total=0;$("#status").textContent=openError(e)}}
async function run(){if(!file){$("#status").textContent="Choose a PDF first.";return}
 var start=parseInt($("#start").value,10);if(isNaN(start))start=1;
 var size=parseFloat($("#size").value);if(isNaN(size)||size<6)size=11;if(size>72)size=72;
 var pos=$("#position").value,fmt=$("#format").value;
 $("#status").textContent="Adding page numbers in your browser…";
 try{await loadLib();var doc=await PDFLib.PDFDocument.load(await file.arrayBuffer());
  total=doc.getPageCount();
  var font=await doc.embedFont(PDFLib.StandardFonts.Helvetica);
  var last=start+total-1;
  doc.getPages().forEach(function(page,i){
   var n=start+i;
   var label=fmt==="page"?"Page "+n:fmt==="of"?n+" of "+last:String(n);
   var w=font.widthOfTextAtSize(label,size);
   var pw=page.getWidth(),ph=page.getHeight(),margin=36,x,y;
   if(pos==="bottom-left"){x=margin;y=margin}
   else if(pos==="bottom-right"){x=pw-margin-w;y=margin}
   else if(pos==="top-center"){x=(pw-w)/2;y=ph-margin}
   else{x=(pw-w)/2;y=margin}
   page.drawText(label,{x:x,y:y,size:size,font:font,color:PDFLib.rgb(0.25,0.25,0.25)});
  });
  var bytes=await doc.save({useObjectStreams:true});
  var blob=new Blob([bytes],{type:"application/pdf"}),url=URL.createObjectURL(blob);
  $("#result").innerHTML="<p>Numbered <strong>"+total+" page(s)</strong> ("+start+"–"+last+") · "+window.IWT.fmt(blob.size)+".</p>"+
   "<p><a class='btn' download='iwanttool-numbered.pdf' href='"+url+"'>Download PDF</a></p>";
  $("#status").textContent="Done.";window.IWT.done();
 }catch(e){$("#status").textContent=(e&&e.name==="EncryptedPDFError")?openError(e):(e.message&&/Library/.test(e.message)?e.message:openError(e))}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
})();
