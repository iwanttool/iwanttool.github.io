(function(){"use strict";var $=window.IWT.$;
var files=[],results=[];
var q=new URLSearchParams(location.search);
if(q.get("kb"))$("#targetKb").value=q.get("kb");
if(q.get("w")){$("#width").value=q.get("w");$("#height").value=q.get("h")}
function loadImg(file){return new Promise(function(res,rej){var img=new Image();var url=URL.createObjectURL(file);
 img.onload=function(){res({img:img,url:url})};img.onerror=rej;img.src=url})}
function draw(img,w,h){var c=document.createElement("canvas");c.width=w;c.height=h;var x=c.getContext("2d");
 x.fillStyle="#fff";x.fillRect(0,0,w,h);
 var s=Math.max(w/img.naturalWidth,h/img.naturalHeight),dw=img.naturalWidth*s,dh=img.naturalHeight*s;
 x.drawImage(img,(w-dw)/2,(h-dh)/2,dw,dh);return c}
function blob(c,type,quality){return new Promise(function(r){c.toBlob(r,type,quality)})}
async function compressOne(file){
 var o=await loadImg(file),img=o.img;
 var tw=parseInt($("#width").value)||0,th=parseInt($("#height").value)||0;
 var maxW=parseInt($("#maxWidth").value)||1600;
 var w,h;
 if(tw&&th){w=tw;h=th}else{w=Math.min(img.naturalWidth,maxW);h=Math.round(img.naturalHeight*w/img.naturalWidth)}
 var type=$("#format").value,target=(parseInt($("#targetKb").value)||0)*1024;
 var canvas=draw(img,w,h),out;
 if(target&&type!=="image/png"){var lo=.05,hi=.95,best=null;
  for(var i=0;i<9;i++){var mid=(lo+hi)/2,b=await blob(canvas,type,mid);
   if(b.size<=target){best=b;lo=mid}else hi=mid}
  out=best||await blob(canvas,type,.05);
  while(out.size>target&&canvas.width>80){canvas=draw(img,Math.round(canvas.width*.85),Math.round(canvas.height*.85));
   out=await blob(canvas,type,.6)}
 }else out=await blob(canvas,type,parseFloat($("#quality").value)||.82);
 var minKb=parseInt(($("#targetKb").dataset||{}).min)||0;
 if(minKb&&type==="image/jpeg"&&out.size<minKb*1024){var buf=new Uint8Array(await out.arrayBuffer());
  var need=minKb*1024-buf.length,pad=[];
  while(need>0){var seg=Math.min(need,65533);if(seg<4)seg=4;
   pad.push(0xFF,0xFE,(seg>>8)&255,seg&255);for(var j=0;j<seg-2;j++)pad.push(0x20);need-=seg+2}
  var merged=new Uint8Array(buf.length+pad.length);
  merged.set(buf.subarray(0,2),0);merged.set(pad,2);merged.set(buf.subarray(2),2+pad.length);
  out=new Blob([merged],{type:"image/jpeg"})}
 return {name:file.name.replace(/\.[^.]+$/,"")+"-iwanttool."+(type==="image/png"?"png":type==="image/webp"?"webp":"jpg"),
  before:file.size,after:out.size,blob:out,url:URL.createObjectURL(out),origUrl:o.url,w:canvas.width,h:canvas.height}}
async function run(){if(!files.length)return;$("#status").textContent="Compressing…";results=[];
 for(var i=0;i<files.length;i++)results.push(await compressOne(files[i]));
 var html="<table><tr><th>File</th><th>Before</th><th>After</th><th></th></tr>";
 results.forEach(function(r,i){html+="<tr><td>"+r.name+"<br><small>"+r.w+"×"+r.h+"</small></td><td>"+window.IWT.fmt(r.before)+"</td><td><strong>"+window.IWT.fmt(r.after)+"</strong></td><td><a class='btn' download='"+r.name+"' href='"+r.url+"'>Download</a></td></tr>"});
 html+="</table>";
 if(results.length===1){var r=results[0];
  html+="<div class='compare'><img src='"+r.origUrl+"' alt='Original image before compression'><div class='after' id='afterBox' style='width:50%'><img src='"+r.url+"' alt='Compressed image after compression'></div></div><input type='range' id='cmp' min='0' max='100' value='50' aria-label='Before after comparison'><p class='privacy'>Slide to compare before / after.</p>";
  html+="<p class='privacy'>Next step: JPG to PDF is coming soon, so this file cannot be carried there yet. Download it for now.</p>"}
 if(results.length>1)html+="<p><button class='btn secondary' id='dlAll'>Download all</button></p>";
 $("#result").innerHTML=html;$("#status").textContent="Done.";
 var cmp=$("#cmp");if(cmp)cmp.oninput=function(){$("#afterBox").style.width=cmp.value+"%"};
 var da=$("#dlAll");if(da)da.onclick=function(){results.forEach(function(r,i){setTimeout(function(){var a=document.createElement("a");a.href=r.url;a.download=r.name;a.click()},i*350)})};
 window.IWT.done()}
function setFiles(list){files=Array.prototype.slice.call(list).filter(function(f){return /^image\//.test(f.type)}).slice(0,10);
 $("#status").textContent=files.length?files.length+" image(s) selected (max 10).":"Please choose an image.";
 if(files.length)run()}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){setFiles(input.files)};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");if(ev==="drop")setFiles(e.dataTransfer.files)})});
$("#again").onclick=run;
// carried file from another tool (e.g. QR generator)
try{var carry=sessionStorage.getItem("iwt-carry");
 if(carry){sessionStorage.removeItem("iwt-carry");var parts=carry.split(",");
  var bin=atob(parts[1]),arr=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
  setFiles([new File([arr],"iwanttool-qr.png",{type:"image/png"})]);
  $("#status").textContent="File carried from the previous tool — no re-upload needed."}}catch(e){}
})();
