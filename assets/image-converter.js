(function(){"use strict";var $=window.IWT.$;var file=null,img=null;
function load(f){file=f;var url=URL.createObjectURL(f);img=new Image();
 img.onload=function(){$("#status").textContent="Selected: "+f.name+" · "+img.naturalWidth+" × "+img.naturalHeight+" px · "+window.IWT.fmt(f.size)};
 img.onerror=function(){$("#status").textContent="This image could not be opened."};
 img.src=url}
function run(){if(!img){$("#status").textContent="Choose an image first.";return}
 var type=$("#fmt").value,ext=type==="image/png"?"png":type==="image/webp"?"webp":"jpg";
 var c=document.createElement("canvas");c.width=img.naturalWidth;c.height=img.naturalHeight;
 var x=c.getContext("2d");
 if(type==="image/jpeg"){x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height)}
 x.drawImage(img,0,0);
 c.toBlob(function(b){if(!b){$("#status").textContent="This browser could not create that format.";return}
  var url=URL.createObjectURL(b);
  $("#result").innerHTML="<p>Converted to <strong>"+ext.toUpperCase()+"</strong>, "+window.IWT.fmt(b.size)+" (before "+window.IWT.fmt(file.size)+").</p>"+
   "<p><img alt='Converted preview' src='"+url+"' style='max-width:100%;border-radius:12px'></p>"+
   "<p><a class='btn' download='iwanttool-converted."+ext+"' href='"+url+"'>Download "+ext.toUpperCase()+"</a></p>";
  $("#status").textContent="Done.";window.IWT.done()},type,0.92)}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
})();
