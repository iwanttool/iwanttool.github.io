(function(){"use strict";var $=window.IWT.$;
var SIZES=[16,32,48,180,192,512],mode="image",img=null,imgName="";
function t(k){return window.IWT.t?window.IWT.t(k):k}
function fileNameFor(s){if(s===180)return "apple-touch-icon.png";
 if(s===192)return "android-chrome-192x192.png";
 if(s===512)return "android-chrome-512x512.png";
 return "favicon-"+s+"x"+s+".png"}
function snippetFor(){return [
 '<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">',
 '<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">',
 '<link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png">',
 '<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">',
 '<link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png">',
 '<link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png">'].join("\n")}
function letters(){return $("#favText").value.trim().slice(0,2)}
function drawText(ctx,size){ctx.fillStyle=$("#bgColor").value;ctx.fillRect(0,0,size,size);
 var txt=letters();if(!txt)return;
 ctx.fillStyle=$("#fgColor").value;ctx.textAlign="center";ctx.textBaseline="middle";
 var fs=size*(txt.length>1?0.46:0.58);
 ctx.font="800 "+fs+"px 'Plus Jakarta Sans',Arial,sans-serif";
 ctx.fillText(txt,size/2,size/2+size*0.02)}
function drawImage(ctx,size){var w=img.naturalWidth,h=img.naturalHeight,side=Math.min(w,h);
 ctx.drawImage(img,(w-side)/2,(h-side)/2,side,side,0,0,size,size)}
function draw(ctx,size){if(mode==="text")drawText(ctx,size);else drawImage(ctx,size)}
function preview(){var c=$("#favPreview");if(!c)return;
 drawText(c.getContext("2d"),c.width)}
function setMode(m){mode=m;
 $("#modeImage").style.display=m==="image"?"":"none";
 $("#modeText").style.display=m==="text"?"":"none";
 $("#modeImageBtn").className="btn"+(m==="image"?"":" secondary");
 $("#modeTextBtn").className="btn"+(m==="text"?"":" secondary");
 $("#modeImageBtn").setAttribute("aria-pressed",m==="image"?"true":"false");
 $("#modeTextBtn").setAttribute("aria-pressed",m==="text"?"true":"false");
 if(m==="text")preview()}
function load(f){imgName=f.name;var url=URL.createObjectURL(f);img=new Image();
 img.onload=function(){$("#status").textContent=t("fav_selected")+": "+f.name+" · "+img.naturalWidth+" × "+img.naturalHeight+" px · "+window.IWT.fmt(f.size)};
 img.onerror=function(){img=null;$("#status").textContent=t("fav_noImage")};
 img.src=url}
function addResult(size,blob){var url=URL.createObjectURL(blob);
 var box=document.createElement("div");
 box.style.display="inline-block";box.style.textAlign="center";
 box.style.margin="0 14px 16px 0";box.style.verticalAlign="top";
 var disp=Math.min(size,128);
 var im=document.createElement("img");im.alt=fileNameFor(size);im.src=url;
 im.width=disp;im.height=disp;
 im.style.border="1px solid var(--border)";im.style.borderRadius="8px";
 im.style.imageRendering=size<=48?"pixelated":"auto";
 var p=document.createElement("p");p.style.margin="6px 0";
 var strong=document.createElement("strong");strong.textContent=size+"×"+size;
 p.appendChild(strong);
 p.appendChild(document.createElement("br"));
 p.appendChild(document.createTextNode(fileNameFor(size)+" · "+window.IWT.fmt(blob.size)));
 var pa=document.createElement("p");pa.style.margin="0";
 var a=document.createElement("a");a.className="btn";a.href=url;
 a.download=fileNameFor(size);a.textContent=t("fav_download");
 pa.appendChild(a);
 box.appendChild(im);box.appendChild(p);box.appendChild(pa);
 $("#result").appendChild(box)}
function run(){if(mode==="image"&&!img){$("#status").textContent=t("fav_noImage");return}
 if(mode==="text"&&!letters()){$("#status").textContent=t("fav_noText");return}
 var result=$("#result");result.innerHTML="";result.style.display="block";
 var done=0;
 SIZES.forEach(function(size){
  var c=document.createElement("canvas");c.width=size;c.height=size;
  draw(c.getContext("2d"),size);
  c.toBlob(function(b){if(b)addResult(size,b);
   done++;
   if(done===SIZES.length){
    $("#snippet").value=snippetFor();
    $("#snippetWrap").style.display="block";
    $("#status").textContent=t("fav_done");window.IWT.done()}
  },"image/png")})}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#modeImageBtn").onclick=function(){setMode("image")};
$("#modeTextBtn").onclick=function(){setMode("text")};
["favText","bgColor","fgColor"].forEach(function(id){
 $("#"+id).addEventListener("input",preview)});
$("#copySnippet").onclick=function(){var ta=$("#snippet");
 function ok(){$("#status").textContent=t("fav_copied")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(ta.value).then(ok,function(){ta.select();ok()});
 }else{ta.select();try{document.execCommand("copy")}catch(e){}ok()}};
$("#run").onclick=run;
preview();
window.IWT_FAVICON={SIZES:SIZES,fileNameFor:fileNameFor,snippetFor:snippetFor};
})();
