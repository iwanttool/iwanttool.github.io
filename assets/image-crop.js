(function(){"use strict";var $=window.IWT.$;var img=null,fileName="image";
function ratio(){var v=$("#ratio").value;if(v==="1")return 1;if(v==="16:9")return 16/9;if(v==="4:5")return 4/5;return 0}
function cropRect(){if(!img)return null;
 var size=parseFloat($("#size").value)/100,left=parseFloat($("#left").value)/100,top=parseFloat($("#top").value)/100;
 var r=ratio(),w,h;
 if(r){w=img.naturalWidth*size;h=w/r;
  if(h>img.naturalHeight){h=img.naturalHeight;w=h*r}
 }else{w=img.naturalWidth*size;h=img.naturalHeight*size}
 var x=Math.min(left*img.naturalWidth,img.naturalWidth-w);
 var y=Math.min(top*img.naturalHeight,img.naturalHeight-h);
 return{x:Math.max(0,x),y:Math.max(0,y),w:w,h:h}}
function draw(){if(!img)return;var c=$("#preview"),ctx=c.getContext("2d");
 var maxW=720,scale=Math.min(1,maxW/img.naturalWidth);
 c.width=Math.round(img.naturalWidth*scale);c.height=Math.round(img.naturalHeight*scale);
 c.style.width="100%";c.style.maxWidth=maxW+"px";c.style.borderRadius="12px";c.style.touchAction="none";c.style.cursor="move";
 ctx.drawImage(img,0,0,c.width,c.height);
 var r=cropRect();
 ctx.fillStyle="rgba(0,0,0,.45)";
 ctx.fillRect(0,0,c.width,r.y*scale);
 ctx.fillRect(0,(r.y+r.h)*scale,c.width,c.height-(r.y+r.h)*scale);
 ctx.fillRect(0,r.y*scale,r.x*scale,r.h*scale);
 ctx.fillRect((r.x+r.w)*scale,r.y*scale,c.width-(r.x+r.w)*scale,r.h*scale);
 ctx.strokeStyle="#16a34a";ctx.lineWidth=3;
 ctx.strokeRect(r.x*scale,r.y*scale,r.w*scale,r.h*scale);
 $("#status").textContent="Crop: "+Math.round(r.w)+"×"+Math.round(r.h)+" px from "+img.naturalWidth+"×"+img.naturalHeight+" px. Drag the box to move it."}
function load(f){fileName=f.name.replace(/\.[^.]+$/,"")||"image";
 var url=URL.createObjectURL(f);img=new Image();
 img.onload=function(){$("#previewWrap").style.display="";draw()};
 img.onerror=function(){$("#status").textContent="This image could not be opened."};
 img.src=url}
function run(){if(!img){$("#status").textContent="Choose an image first.";return}
 var r=cropRect(),c=document.createElement("canvas");
 c.width=Math.round(r.w);c.height=Math.round(r.h);
 c.getContext("2d").drawImage(img,r.x,r.y,r.w,r.h,0,0,c.width,c.height);
 c.toBlob(function(blob){var url=URL.createObjectURL(blob);
  $("#result").innerHTML="<p>Cropped to <strong id='crOut'>"+c.width+"×"+c.height+" px</strong> · "+window.IWT.fmt(blob.size)+".</p>"+
   "<p><img src='"+url+"' alt='Cropped image' style='max-width:320px;width:100%;border-radius:10px'></p>"+
   "<p><a class='btn' download='iwanttool-"+fileName+"-cropped.jpg' href='"+url+"'>Download JPG</a></p>";
  window.IWT.done()},"image/jpeg",0.92)}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
["ratio","left","top","size"].forEach(function(id){$("#"+id).addEventListener("input",draw);$("#"+id).addEventListener("change",draw)});
var dragging=false;
$("#preview").addEventListener("pointerdown",function(e){dragging=true;this.setPointerCapture(e.pointerId);move(e)});
$("#preview").addEventListener("pointermove",function(e){if(dragging)move(e)});
$("#preview").addEventListener("pointerup",function(){dragging=false});
function move(e){if(!img)return;var c=$("#preview"),rect=c.getBoundingClientRect(),r=cropRect();
 var px=(e.clientX-rect.left)/rect.width*img.naturalWidth;
 var py=(e.clientY-rect.top)/rect.height*img.naturalHeight;
 $("#left").value=Math.max(0,Math.min(100,(px-r.w/2)/img.naturalWidth*100));
 $("#top").value=Math.max(0,Math.min(100,(py-r.h/2)/img.naturalHeight*100));
 draw()}
$("#run").onclick=run;
})();
