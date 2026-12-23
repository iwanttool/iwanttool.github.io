(function(){"use strict";var $=window.IWT.$;
var files=[],libPromise=null,MAX=150*1024*1024;
function t(k){return window.IWT.t?window.IWT.t(k):k}
function setFiles(list){files=Array.prototype.slice.call(list||[]);
 if(files.length)$("#status").textContent=files.length+" "+t("aud_selected")+": "+files.map(function(f){return f.name+" ("+window.IWT.fmt(f.size)+")"}).join(", ")}
function loadLib(){if(window.lamejs)return Promise.resolve();
 if(libPromise)return libPromise;
 libPromise=new Promise(function(resolve,reject){
  var sc=document.createElement("script");
  sc.src="https://cdn.jsdelivr.net/npm/lamejs@1.2.1/lame.min.js";
  sc.onload=function(){if(window.lamejs)resolve();else{libPromise=null;reject(new Error("lamejs missing"))}};
  sc.onerror=function(){libPromise=null;reject(new Error("lamejs load failed"))};
  document.head.appendChild(sc)});
 return libPromise}
function outName(name,ext){return name.replace(/\.[^.]+$/,"")+"."+ext}
function decode(file){return file.arrayBuffer().then(function(buf){
 var AC=window.AudioContext||window.webkitAudioContext;
 var ctx=new AC();
 return ctx.decodeAudioData(buf).then(function(audio){
  if(ctx.close)ctx.close();return audio},
  function(e){if(ctx.close)ctx.close();throw e})})}
function toInt16(data){var out=new Int16Array(data.length);
 for(var i=0;i<data.length;i++){var s=Math.max(-1,Math.min(1,data[i]));
  out[i]=s<0?s*0x8000:s*0x7FFF}
 return out}
function encodeMp3(audio,kbps,onProgress){return new Promise(function(resolve){
 var channels=Math.min(2,audio.numberOfChannels);
 var left=toInt16(audio.getChannelData(0));
 var right=channels>1?toInt16(audio.getChannelData(1)):null;
 var enc=new window.lamejs.Mp3Encoder(channels,audio.sampleRate,kbps);
 var parts=[],block=1152,i=0,total=left.length;
 function step(){var end=Math.min(total,i+block*200);
  for(;i<end;i+=block){
   var l=left.subarray(i,i+block);
   var buf=right?enc.encodeBuffer(l,right.subarray(i,i+block)):enc.encodeBuffer(l);
   if(buf.length)parts.push(new Uint8Array(buf))}
  if(onProgress)onProgress(total?Math.round(i/total*100):100);
  if(i<total){setTimeout(step,0);return}
  var tail=enc.flush();if(tail.length)parts.push(new Uint8Array(tail));
  resolve(new Blob(parts,{type:"audio/mpeg"}))}
 step()})}
function encodeWav(audio){var channels=Math.min(2,audio.numberOfChannels);
 var len=audio.length,rate=audio.sampleRate;
 var buf=new ArrayBuffer(44+len*channels*2),v=new DataView(buf);
 function str(o,s){for(var i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))}
 str(0,"RIFF");v.setUint32(4,36+len*channels*2,true);str(8,"WAVE");str(12,"fmt ");
 v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,channels,true);
 v.setUint32(24,rate,true);v.setUint32(28,rate*channels*2,true);
 v.setUint16(32,channels*2,true);v.setUint16(34,16,true);str(36,"data");
 v.setUint32(40,len*channels*2,true);
 var chans=[];for(var c=0;c<channels;c++)chans.push(audio.getChannelData(c));
 var o=44;
 for(var i=0;i<len;i++)for(var ch=0;ch<channels;ch++){
  var s=Math.max(-1,Math.min(1,chans[ch][i]));
  v.setInt16(o,s<0?s*0x8000:s*0x7FFF,true);o+=2}
 return new Blob([buf],{type:"audio/wav"})}
function encodeOgg(audio){return new Promise(function(resolve,reject){
 var mime="audio/ogg;codecs=opus";
 if(!window.MediaRecorder||!MediaRecorder.isTypeSupported(mime)){
  reject(new Error("ogg unsupported"));return}
 var AC=window.AudioContext||window.webkitAudioContext;
 var ctx=new AC(),dest=ctx.createMediaStreamDestination();
 var src=ctx.createBufferSource();src.buffer=audio;src.connect(dest);
 var rec=new MediaRecorder(dest.stream,{mimeType:mime}),chunks=[];
 rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
 rec.onstop=function(){if(ctx.close)ctx.close();
  resolve(new Blob(chunks,{type:"audio/ogg"}))};
 rec.onerror=function(e){if(ctx.close)ctx.close();reject(e)};
 rec.start();src.onended=function(){setTimeout(function(){rec.stop()},150)};
 src.start()})}
function addResult(file,blob,ext){var url=URL.createObjectURL(blob);
 var box=document.createElement("div");box.style.marginBottom="18px";
 var p=document.createElement("p");
 var strong=document.createElement("strong");strong.textContent=outName(file.name,ext);
 p.appendChild(strong);
 p.appendChild(document.createTextNode(" · "+window.IWT.fmt(file.size)+" → "+window.IWT.fmt(blob.size)));
 var pa=document.createElement("p");
 var audio=document.createElement("audio");audio.controls=true;audio.src=url;
 audio.style.maxWidth="100%";pa.appendChild(audio);
 var pd=document.createElement("p");
 var a=document.createElement("a");a.className="btn";a.href=url;
 a.download=outName(file.name,ext);a.textContent=t("aud_download");
 pd.appendChild(a);
 box.appendChild(p);box.appendChild(pa);box.appendChild(pd);
 $("#result").appendChild(box)}
function addError(file,msg){var p=document.createElement("p");
 var strong=document.createElement("strong");strong.textContent=file.name;
 p.appendChild(strong);
 p.appendChild(document.createTextNode(" — "+msg));
 $("#result").appendChild(p)}
function convertOne(file,format,kbps){
 if(file.size>MAX)return Promise.reject(new Error("tooBig"));
 return decode(file).then(function(audio){
  if(format==="wav")return encodeWav(audio);
  if(format==="ogg")return encodeOgg(audio);
  return encodeMp3(audio,kbps,function(pct){
   $("#status").textContent=t("aud_converting")+" "+file.name+" — "+pct+"%"})})}
function run(){if(!files.length){$("#status").textContent=t("aud_noFile");return}
 var btn=$("#run");btn.disabled=true;
 var format=$("#format").value,kbps=parseInt($("#bitrate").value,10)||192;
 var ext=format;
 var start=function(){
  $("#status").textContent=t("aud_converting");
  var result=$("#result");result.innerHTML="";result.style.display="block";
  var ok=0,i=0;
  function next(){if(i>=files.length){
    btn.disabled=false;
    if(ok>0){$("#status").textContent=t("aud_done");window.IWT.done()}
    else if(!$("#status").textContent||$("#status").textContent===t("aud_converting"))
     $("#status").textContent=t("aud_failed");
    return}
   var file=files[i++];
   convertOne(file,format,kbps).then(function(blob){
    if(blob&&blob.size){ok++;addResult(file,blob,ext)}
    else addError(file,t("aud_failed"));
    next();
   }).catch(function(e){
    if(e&&e.message==="tooBig")addError(file,t("aud_tooBig"));
    else if(e&&e.message==="ogg unsupported"){
     addError(file,t("aud_oggFail"));$("#status").textContent=t("aud_oggFail")}
    else addError(file,t("aud_failed"));
    next()})}
  next()};
 if(format==="mp3")loadLib().then(start).catch(function(){
  btn.disabled=false;$("#status").textContent=t("aud_libFail")});
 else start()}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){setFiles(input.files)};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop")setFiles(e.dataTransfer.files)})});
$("#run").onclick=run;
})();
