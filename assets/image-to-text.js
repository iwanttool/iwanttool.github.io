(function(){"use strict";var $=window.IWT.$;var file=null,busy=false;
function loadLib(){return new Promise(function(res,rej){if(window.Tesseract)return res();
 var s=document.createElement("script");s.src="https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js";
 s.onload=function(){res()};
 s.onerror=function(){rej(new Error("OCR library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
function load(f){
 if(!/^image\//.test(f.type)){ $("#status").textContent="That is not an image file. Choose a JPG, PNG or WebP image.";return}
 file=f;$("#status").textContent="Selected: "+f.name+" · "+window.IWT.fmt(f.size);
 var img=$("#preview");img.src=URL.createObjectURL(f);img.style.display="block"}
async function run(){
 if(busy)return;
 if(!file){$("#status").textContent="Choose an image first.";return}
 busy=true;$("#run").disabled=true;$("#result").innerHTML="";
 var lang=$("#lang").value;
 $("#status").textContent="Loading OCR engine and language data (first time can take a while)…";
 try{await loadLib();
  var out=await Tesseract.recognize(file,lang,{logger:function(m){
   if(m&&typeof m.progress==="number"){
    $("#status").textContent="Reading text… "+Math.round(m.progress*100)+"%"+(m.status?" ("+m.status+")":"")}}});
  var text=((out&&out.data&&out.data.text)||"").trim();
  $("#output").value=text;
  if(text){$("#status").textContent="Done. Proofread the text before using it — OCR can make mistakes.";
   window.IWT.done()}
  else{$("#status").textContent="No text was found. Try a sharper, straighter, well-lit image of printed text. Handwriting usually cannot be read."}
 }catch(e){$("#status").textContent=(e&&e.message)||"OCR failed. Check your internet and try again."}
 busy=false;$("#run").disabled=false}
function download(name,blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download=name;document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
$("#copy").onclick=function(){var t=$("#output").value;
 if(!t){$("#status").textContent="Nothing to copy yet. Extract text first.";return}
 function done(){$("#status").textContent="Copied."}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(t).then(done,function(){$("#output").select();document.execCommand("copy");done()})}
 else{$("#output").select();document.execCommand("copy");done()}};
$("#download").onclick=function(){var t=$("#output").value;
 if(!t){$("#status").textContent="Nothing to download yet. Extract text first.";return}
 download("iwanttool-extracted-text.txt",new Blob([t],{type:"text/plain;charset=utf-8"}));
 $("#status").textContent="Downloaded .txt file."};
})();
