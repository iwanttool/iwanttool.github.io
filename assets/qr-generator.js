(function(){"use strict";var $=window.IWT.$;var dataUrl="";
function loadLib(){return new Promise(function(res,rej){if(window.qrcode)return res();
 var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
 s.onload=res;s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
async function run(){var text=$("#text").value.trim();if(!text){$("#status").textContent="Type a link or text first.";return}
 try{await loadLib();var qr=qrcode(0,"M");qr.addData(text);qr.make();
  var size=parseInt($("#size").value)||512,cell=Math.floor(size/qr.getModuleCount());
  var c=document.createElement("canvas");c.width=c.height=cell*qr.getModuleCount();
  var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.fillStyle="#111";
  for(var r=0;r<qr.getModuleCount();r++)for(var col=0;col<qr.getModuleCount();col++)
   if(qr.isDark(r,col))x.fillRect(col*cell,r*cell,cell,cell);
  dataUrl=c.toDataURL("image/png");
  $("#result").innerHTML="<p><img src='"+dataUrl+"' alt='QR code' style='max-width:280px;width:100%'></p>"+
   "<p><a class='btn' download='iwanttool-qr.png' href='"+dataUrl+"'>Download PNG</a> "+
   "<button class='btn secondary' id='chain'>Use in Image Compress</button></p>"+
   "<p class='privacy'>Static QR code — it never expires and needs no sign-up.</p>";
  $("#chain").onclick=function(){try{sessionStorage.setItem("iwt-carry",dataUrl)}catch(e){}
   location.href="../image-compress/"};
  $("#status").textContent="Done.";window.IWT.done();
 }catch(e){$("#status").textContent=e.message}}
$("#make").onclick=run;
})();
