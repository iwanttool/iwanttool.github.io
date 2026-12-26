(function(){"use strict";var $=window.IWT.$;
var MAX_TEXT=100000,MAX_SHOW=500,RISKY_TEXT=5000;
function t(k){return window.IWT.t(k)}
function fmtMsg(k,args){var s=t(k);args.forEach(function(a){s=s.replace("%s",a)});return s}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function flags(){var f="";["g","i","m","s","u"].forEach(function(x){if($("#flag-"+x).checked)f+=x});return f}
function looksRisky(pattern){
 /* Nested quantifier heuristic, e.g. (a+)+ or (.*)* or (\w+\s?)*$ */
 return /\([^()]*[+*][^()]*\)\s*(?:[+*]|\{\d)/.test(pattern)}
function collect(re,text,global){
 var matches=[],m,guard=0;
 if(!global){m=re.exec(text);if(m)matches.push(m);return matches}
 while((m=re.exec(text))!==null){
  matches.push(m);
  if(m[0]===""){
   var step=1;
   if(re.unicode&&re.lastIndex<text.length){
    var cp=text.codePointAt(re.lastIndex);if(cp>0xFFFF)step=2}
   re.lastIndex+=step}
  if(++guard>200000)break}
 return matches}
function groupText(m){
 var parts=[];
 for(var i=1;i<m.length;i++){
  parts.push("$"+i+": "+(m[i]===undefined?t("regex_msg_undefined"):m[i]))}
 if(m.groups){Object.keys(m.groups).forEach(function(name){
  parts.push(name+": "+(m.groups[name]===undefined?t("regex_msg_undefined"):m.groups[name]))})}
 return parts.length?parts.join(" · "):"—"}
function run(){
 var pattern=$("#pattern").value,text=$("#test").value,repl=$("#repl").value;
 $("#result").innerHTML="";
 if(!pattern||!text){$("#status").textContent=t("regex_msg_enter");return}
 if(text.length>MAX_TEXT){
  $("#status").textContent=fmtMsg("regex_msg_long",[text.length,MAX_TEXT]);return}
 if(looksRisky(pattern)&&text.length>RISKY_TEXT){
  $("#status").textContent=t("regex_msg_risky");return}
 var f=flags(),re;
 try{re=new RegExp(pattern,f)}
 catch(e){$("#status").textContent=fmtMsg("regex_msg_invalid",[e.message]);return}
 var matches=collect(re,text,f.indexOf("g")>=0);
 if(!matches.length){$("#status").textContent=t("regex_msg_none")}
 else{$("#status").textContent=fmtMsg("regex_msg_count",[matches.length])}
 var html="";
 if(matches.length){
  html+="<table><thead><tr><th>#</th><th>"+esc(t("regex_msg_index"))+"</th><th>"+
   esc(t("regex_msg_match"))+"</th><th>"+esc(t("regex_msg_groups"))+"</th></tr></thead><tbody>";
  matches.slice(0,MAX_SHOW).forEach(function(m,i){
   html+="<tr><td>"+(i+1)+"</td><td>"+m.index+"</td><td>"+
    esc(m[0]===""?t("regex_msg_empty"):m[0])+"</td><td>"+esc(groupText(m))+"</td></tr>"});
  html+="</tbody></table>";
  if(matches.length>MAX_SHOW){
   html+="<p class='privacy'>"+esc(fmtMsg("regex_msg_showing",[MAX_SHOW,matches.length]))+"</p>"}}
 if(repl!==""){
  var replaced;
  try{replaced=text.replace(new RegExp(pattern,f),repl)}
  catch(e){replaced=""}
  html+="<p><strong>"+esc(t("regex_msg_replace"))+"</strong></p>"+
   "<textarea rows='6' style='width:100%' readonly>"+esc(replaced)+"</textarea>"}
 $("#result").innerHTML=html;
 if(matches.length)window.IWT.done()}
$("#run").onclick=run;
})();
