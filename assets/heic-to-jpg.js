(function(){"use strict";var $=window.IWT.$;
var files=[],libPromise=null;
function t(k){return window.IWT.t?window.IWT.t(k):k}
function setFiles(list){files=Array.prototype.slice.call(list||[]);
 if(files.length)$("#status").textContent=files.length+" "+t("heic_selected")+": "+files.map(function(f){return f.name+" ("+window.IWT.fmt(f.size)+")"}).join(", ")}
function loadLib(){if(window.heic2any)return Promise.resolve();
 if(libPromise)return libPromise;
 $("#status").textContent=t("heic_loading");
 libPromise=new Promise(function(resolve,reject){
  var sc=document.createElement("script");
  sc.src="https://cdn.jsdelivr.net/npm/heic2any@0.0.4/dist/heic2any.min.js";
  sc.onload=function(){if(window.heic2any)resolve();else{libPromise=null;reject(new Error("heic2any missing"))}};
  sc.onerror=function(){libPromise=null;reject(new Error("heic2any load failed"))};
  document.head.appendChild(sc)});
 return libPromise}
function outName(name){return name.replace(/\.(heic|heif)$/i,"")+".jpg"}
function addResult(file,blob){var url=URL.createObjectURL(blob);
 var box=document.createElement("div");box.style.marginBottom="18px";
 var p=document.createElement("p");
 var strong=document.createElement("strong");strong.textContent=outName(file.name);
 p.appendChild(strong);
 p.appendChild(document.createTextNode(" · "+window.IWT.fmt(file.size)+" → "+window.IWT.fmt(blob.size)));
 var img=document.createElement("img");img.alt=outName(file.name);img.src=url;
 img.style.maxWidth="100%";img.style.borderRadius="12px";
 var pp=document.createElement("p");pp.appendChild(img);
 var pa=document.createElement("p");
 var a=document.createElement("a");a.className="btn";a.href=url;
 a.download=outName(file.name);a.textContent=t("heic_download");
 pa.appendChild(a);
 box.appendChild(p);box.appendChild(pp);box.appendChild(pa);
 $("#result").appendChild(box)}
function addError(file){var p=document.createElement("p");
 var strong=document.createElement("strong");strong.textContent=file.name;
 p.appendChild(strong);
 p.appendChild(document.createTextNode(" — "+t("heic_failed")));
 $("#result").appendChild(p)}
function run(){if(!files.length){$("#status").textContent=t("heic_noFile");return}
 var btn=$("#run");btn.disabled=true;
 var quality=Math.max(0.4,Math.min(1,(parseInt($("#quality").value,10)||90)/100));
 loadLib().then(function(){
  $("#status").textContent=t("heic_converting");
  var result=$("#result");result.innerHTML="";result.style.display="block";
  var ok=0,i=0;
  function next(){if(i>=files.length){
    btn.disabled=false;
    if(ok>0){$("#status").textContent=t("heic_done");window.IWT.done()}
    else $("#status").textContent=t("heic_failed");
    return}
   var file=files[i++];
   window.heic2any({blob:file,toType:"image/jpeg",quality:quality}).then(function(out){
    var blob=Array.isArray(out)?out[0]:out;
    if(blob&&blob.size){ok++;addResult(file,blob)}else addError(file);
    next();
   }).catch(function(){addError(file);next()})}
  next();
 }).catch(function(){btn.disabled=false;$("#status").textContent=t("heic_libFail")})}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){setFiles(input.files)};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop")setFiles(e.dataTransfer.files)})});
$("#quality").addEventListener("input",function(){$("#qVal").textContent=$("#quality").value+"%"});
$("#run").onclick=run;
})();
