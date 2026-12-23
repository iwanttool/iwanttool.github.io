(function(){"use strict";var $=window.IWT.$;var file=null,ready=false;
function loadLib(){return new Promise(function(res,rej){if(window.mammoth)return res();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js";
 s.onload=function(){res()};
 s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
function load(f){
 if(/\.doc$/i.test(f.name)&&!/\.docx$/i.test(f.name)){
  file=null;$("#status").textContent="Old .doc files do not work here. Open it in Word or Google Docs, save as .docx, then upload that.";return}
 if(!/\.docx$/i.test(f.name)){
  file=null;$("#status").textContent="Choose a .docx Word file.";return}
 file=f;ready=false;$("#status").textContent="Selected: "+f.name+" · "+window.IWT.fmt(f.size)}
async function run(){if(!file){$("#status").textContent="Choose a .docx file first.";return}
 $("#status").textContent="Reading document in your browser…";$("#result").innerHTML="";
 try{await loadLib();var data=await file.arrayBuffer();
  var out=await mammoth.convertToHtml({arrayBuffer:data});
  $("#preview").innerHTML=out.value||"<p>(This document appears to be empty.)</p>";
  $("#previewWrap").style.display="block";ready=true;
  var warns=(out.messages||[]).filter(function(m){return m.type==="warning"}).length;
  $("#status").textContent="Preview ready. Now press Print / Save as PDF and choose Save as PDF in the print dialog."+
   (warns?" ("+warns+" formatting warning(s): some Word styling was simplified.)":"");
  window.IWT.done();
 }catch(e){ready=false;
  $("#status").textContent="This document could not be read. It may be password-protected, damaged, or not a real .docx file."}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
$("#print").onclick=function(){
 if(!ready){$("#status").textContent="Convert & preview your .docx first, then print.";return}
 $("#status").textContent="Choose Save as PDF as the destination in the print dialog.";
 window.print()};
})();
