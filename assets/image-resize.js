(function(){"use strict";var $=window.IWT.$;var file=null,img=null;
function load(f){file=f;var url=URL.createObjectURL(f);img=new Image();
 img.onload=function(){$("#status").textContent="Current size: "+img.naturalWidth+" × "+img.naturalHeight+" px · "+window.IWT.fmt(f.size);
  if($("#lock").checked){$("#h").value=Math.round($("#w").value*img.naturalHeight/img.naturalWidth)}};
 img.onerror=function(){$("#status").textContent="This image could not be opened."};
 img.src=url}
$("#w").addEventListener("input",function(){if(img&&$("#lock").checked&&$("#w").value)
 $("#h").value=Math.max(1,Math.round($("#w").value*img.naturalHeight/img.naturalWidth))});
$("#h").addEventListener("input",function(){if(img&&$("#lock").checked&&$("#h").value)
 $("#w").value=Math.max(1,Math.round($("#h").value*img.naturalWidth/img.naturalHeight))});
function run(){if(!img){$("#status").textContent="Choose an image first.";return}
 var w=Math.max(1,parseInt($("#w").value)||0),h=Math.max(1,parseInt($("#h").value)||0);
 var c=document.createElement("canvas");c.width=w;c.height=h;
 var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,w,h);x.drawImage(img,0,0,w,h);
 var type=file.type==="image/png"?"image/png":"image/jpeg";
 c.toBlob(function(b){var url=URL.createObjectURL(b);
  $("#result").innerHTML="<p>Resized to <strong>"+w+" × "+h+" px</strong>, "+window.IWT.fmt(b.size)+".</p>"+
   "<p><img alt='Resized preview' src='"+url+"' style='max-width:100%;border-radius:12px'></p>"+
   "<p><a class='btn' download='iwanttool-resized."+(type==="image/png"?"png":"jpg")+"' href='"+url+"'>Download image</a></p>";
  $("#status").textContent="Done.";window.IWT.done()},type,0.92)}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
})();
