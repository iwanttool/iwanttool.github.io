(function(){"use strict";
function chunkText(text){
 var parts=String(text||"").replace(/\s+/g," ").trim()
  .match(/[^.!?।…]+[.!?।…]+["'”)]*\s*|[^.!?।…]+$/g)||[];
 var chunks=[],cur="";
 parts.forEach(function(p){
  p=p.trim();if(!p)return;
  while(p.length>180){
   var cut=p.lastIndexOf(" ",180);if(cut<40)cut=180;
   if(cur){chunks.push(cur);cur=""}
   chunks.push(p.slice(0,cut).trim());p=p.slice(cut).trim();
  }
  if(cur&&cur.length+p.length+1>180){chunks.push(cur);cur=p}
  else cur=cur?cur+" "+p:p;
 });
 if(cur)chunks.push(cur);
 return chunks;
}
if(typeof module!=="undefined"&&module.exports){module.exports={chunkText:chunkText};return}
var $=window.IWT.$;function t(k){return window.IWT.t(k)}
var status=$("#status"),textEl=$("#ttsText"),voiceEl=$("#ttsVoice"),
 rateEl=$("#ttsRate"),pitchEl=$("#ttsPitch"),voices=[],speaking=false;
function setStatus(k){status.textContent=t(k)}
function updateCount(){
 var v=textEl.value;
 var words=v.trim()?v.trim().split(/\s+/).length:0;
 $("#ttsCount").textContent=t("tts_chars")
  .replace("{n}",v.length).replace("{w}",words);
}
function pickVoiceForLang(){
 if(!voices.length)return;
 var want=(window.IWT.lang?window.IWT.lang():"en")||"en";
 var i=voices.findIndex(function(v){
  return (v.lang||"").toLowerCase().indexOf(want)===0});
 if(i<0)i=voices.findIndex(function(v){return v.default});
 voiceEl.selectedIndex=i<0?0:i;
}
function loadVoices(){
 voices=window.speechSynthesis?speechSynthesis.getVoices():[];
 var prev=voiceEl.value;
 voiceEl.innerHTML="";
 voices.forEach(function(v,i){
  var o=document.createElement("option");
  o.value=i;o.textContent=v.name+" ("+v.lang+")"+(v.default?" ★":"");
  voiceEl.appendChild(o);
 });
 if(prev&&voices[prev])voiceEl.value=prev;else pickVoiceForLang();
}
if(!("speechSynthesis" in window)){
 setStatus("tts_st_unsupported");
}else{
 loadVoices();
 speechSynthesis.onvoiceschanged=loadVoices;
 if(!voices.length)setTimeout(loadVoices,500);
}
textEl.addEventListener("input",updateCount);updateCount();
rateEl.addEventListener("input",function(){
 $("#ttsRateVal").textContent=Number(rateEl.value).toFixed(1)+"×"});
pitchEl.addEventListener("input",function(){
 $("#ttsPitchVal").textContent=Number(pitchEl.value).toFixed(1)});
["langSel","countrySel"].forEach(function(id){
 var el=document.getElementById(id);
 if(el)el.addEventListener("change",function(){
  setTimeout(function(){pickVoiceForLang();updateCount()},50)});
});
$("#ttsSample").onclick=function(){
 textEl.value=t("tts_sample");updateCount();textEl.focus()};
$("#ttsPlay").onclick=function(){
 if(!("speechSynthesis" in window)){setStatus("tts_st_unsupported");return}
 var chunks=chunkText(textEl.value);
 if(!chunks.length){setStatus("tts_st_empty");return}
 if(!voices.length)loadVoices();
 if(!voices.length){setStatus("tts_st_novoice");return}
 speechSynthesis.cancel();
 speaking=true;setStatus("tts_st_playing");
 var voice=voices[Number(voiceEl.value)]||null,left=chunks.length;
 chunks.forEach(function(c){
  var u=new SpeechSynthesisUtterance(c);
  if(voice){u.voice=voice;u.lang=voice.lang}
  u.rate=Number(rateEl.value);u.pitch=Number(pitchEl.value);
  u.onend=u.onerror=function(){
   if(--left<=0&&speaking){speaking=false;setStatus("tts_st_done")}};
  speechSynthesis.speak(u);
 });
 window.IWT.done();
};
$("#ttsPause").onclick=function(){
 if("speechSynthesis" in window&&speechSynthesis.speaking&&!speechSynthesis.paused){
  speechSynthesis.pause();setStatus("tts_st_paused")}};
$("#ttsResume").onclick=function(){
 if("speechSynthesis" in window&&speechSynthesis.paused){
  speechSynthesis.resume();setStatus("tts_st_playing")}};
$("#ttsStop").onclick=function(){
 if("speechSynthesis" in window){
  speaking=false;speechSynthesis.cancel();setStatus("tts_st_stopped")}};
window.addEventListener("beforeunload",function(){
 if("speechSynthesis" in window)speechSynthesis.cancel()});
})();
