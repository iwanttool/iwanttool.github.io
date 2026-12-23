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
 var text=$("#text").value.trim();
 if(!text){$("#status").textContent="Type the watermark text first, for example DRAFT.";return}
 if(/[^\x20-\x7E]/.test(text)){$("#status").textContent="Watermark text must use English letters, numbers and basic punctuation only. Bangla, Hindi and other Unicode text cannot be drawn by the standard PDF font, so it would come out broken. Please rewrite it in English letters.";return}
 var size=parseFloat($("#size").value);if(isNaN(size)||size<10)size=48;if(size>200)size=200;
 var opacity=parseFloat($("#opacity").value);if(isNaN(opacity))opacity=0.2;
 if(opacity<0.05)opacity=0.05;if(opacity>0.6)opacity=0.6;
 var angle=parseFloat($("#angle").value)||0;
 var colors={gray:[0.5,0.5,0.5],red:[0.85,0.1,0.1],black:[0,0,0],blue:[0.1,0.25,0.85]};
 var c=colors[$("#color").value]||colors.gray;
 $("#status").textContent="Adding watermark in your browser…";
 try{await loadLib();var doc=await PDFLib.PDFDocument.load(await file.arrayBuffer());
  total=doc.getPageCount();
  var font=await doc.embedFont(PDFLib.StandardFonts.HelveticaBold);
  var w=font.widthOfTextAtSize(text,size),rad=angle*Math.PI/180;
  var dx=-w/2,dy=-size*0.35;
  var ox=dx*Math.cos(rad)-dy*Math.sin(rad),oy=dx*Math.sin(rad)+dy*Math.cos(rad);
  doc.getPages().forEach(function(page){
   page.drawText(text,{x:page.getWidth()/2+ox,y:page.getHeight()/2+oy,size:size,font:font,
    color:PDFLib.rgb(c[0],c[1],c[2]),opacity:opacity,rotate:PDFLib.degrees(angle)});
  });
  var bytes=await doc.save({useObjectStreams:true});
  var blob=new Blob([bytes],{type:"application/pdf"}),url=URL.createObjectURL(blob);
  $("#result").innerHTML="<p>Watermarked <strong>"+total+" page(s)</strong> with \u201c"+text.replace(/</g,"&lt;")+"\u201d · "+window.IWT.fmt(blob.size)+".</p>"+
   "<p><a class='btn' download='iwanttool-watermarked.pdf' href='"+url+"'>Download PDF</a></p>";
  $("#status").textContent="Done.";window.IWT.done();
 }catch(e){$("#status").textContent=(e&&e.name==="EncryptedPDFError")?openError(e):(e.message&&/Library/.test(e.message)?e.message:openError(e))}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
var op=$("#opacity");
op.oninput=function(){$("#opacityVal").textContent=parseFloat(op.value).toFixed(2)};
$("#run").onclick=run;
})();
