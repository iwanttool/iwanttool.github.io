(function(){"use strict";
var STOPWORDS={};
("the,be,to,of,and,a,in,that,it,i,you,he,she,we,they,was,for,on,are,with,as,at,by,this,from,or,an,will,my,one,all,would,there,their,what,so,up,out,if,about,who,get,which,go,me,when,make,can,like,time,no,just,him,know,take,into,your,good,some,could,them,see,other,than,then,now,look,only,come,its,also,back,after,use,two,how,our,work,first,well,way,even,new,want,because,any,these,give,day,most,us,is,am,were,been,has,have,had,do,does,did,but,not,very,too,over,under,more,most,much,many,own,same,so,than,that,this,those,through,while,before,between,each,few,both,here,there,once,again,further,should,now,an,the")
 .split(",").forEach(function(w){STOPWORDS[w]=1});
function tokenize(text){
 var m=String(text||"").toLowerCase().match(/[\p{L}\p{M}\p{N}]+(?:['’-][\p{L}\p{M}\p{N}]+)*/gu);
 return m||[];
}
function topList(counts,total,limit){
 return Object.keys(counts).map(function(k){return{term:k,count:counts[k],
  density:total?counts[k]/total*100:0}})
  .sort(function(a,b){return b.count-a.count||(a.term<b.term?-1:1)})
  .slice(0,limit);
}
function analyze(text,removeStop){
 var tokens=tokenize(text),total=tokens.length;
 if(!total)return{ok:false,error:"empty"};
 var stream=removeStop?tokens.filter(function(w){return !STOPWORDS[w]}):tokens;
 var counts={},phrases={},unique={};
 tokens.forEach(function(w){unique[w]=1});
 stream.forEach(function(w){counts[w]=(counts[w]||0)+1});
 // Phrases must be words that were actually adjacent in the same sentence;
 // never join across a removed stopword or a sentence boundary.
 String(text||"").split(/[.!?।\n]+/).forEach(function(sentence){
  var words=tokenize(sentence);
  for(var i=0;i+1<words.length;i++){
   if(removeStop&&(STOPWORDS[words[i]]||STOPWORDS[words[i+1]]))continue;
   var p=words[i]+" "+words[i+1];phrases[p]=(phrases[p]||0)+1;
  }
 });
 var phraseList=topList(phrases,total,10);
 var repeated=phraseList.filter(function(p){return p.count>1});
 return{ok:true,total:total,unique:Object.keys(unique).length,
  top:topList(counts,total,20),
  phrases:repeated.length?repeated:phraseList};
}
if(typeof module!=="undefined"&&module.exports){
 module.exports={analyze:analyze,tokenize:tokenize};return}
var $=window.IWT.$;function t(k){return window.IWT.t(k)}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function table(title,head,rows){
 if(!rows.length)return "";
 var h="<h3>"+esc(title)+"</h3><table><tr><th>"+esc(head)+"</th><th>"+esc(t("kwd_count"))+
  "</th><th>"+esc(t("kwd_density"))+"</th></tr>";
 rows.forEach(function(r){h+="<tr><td>"+esc(r.term)+"</td><td><strong>"+r.count+
  "</strong></td><td>"+r.density.toFixed(2)+"%</td></tr>"});
 return h+"</table>";
}
function copyOut(){
 var o=$("#output");if(!o.value){$("#status").textContent=t("kwd_err_empty");return}
 function fallback(){o.focus();o.select();var ok=false;
  try{ok=document.execCommand("copy")}catch(e){}
  $("#status").textContent=ok?t("kwd_copied"):t("kwd_copy_fail")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(o.value).then(function(){$("#status").textContent=t("kwd_copied")},fallback);
 }else fallback();
}
$("#run").onclick=function(){
 var r=analyze($("#text").value,$("#stop").checked);
 if(!r.ok){$("#result").innerHTML="";$("#output").value="";
  $("#status").textContent=t("kwd_err_empty");return}
 $("#result").innerHTML="<table><tr><td>"+esc(t("kwd_total"))+"</td><td><strong>"+r.total+
  "</strong></td></tr><tr><td>"+esc(t("kwd_unique"))+"</td><td><strong>"+r.unique+
  "</strong></td></tr></table>"+
  table(t("kwd_top"),t("kwd_word"),r.top)+
  table(t("kwd_top2"),t("kwd_phrase"),r.phrases);
 var lines=[t("kwd_total")+": "+r.total,t("kwd_unique")+": "+r.unique,"",t("kwd_top")+":"];
 r.top.forEach(function(x){lines.push(x.term+" — "+x.count+" ("+x.density.toFixed(2)+"%)")});
 if(r.phrases.length){lines.push("",t("kwd_top2")+":");
  r.phrases.forEach(function(x){lines.push(x.term+" — "+x.count+" ("+x.density.toFixed(2)+"%)")})}
 $("#output").value=lines.join("\n");
 $("#status").textContent=t("kwd_done");window.IWT.done();
};
$("#copy").onclick=copyOut;
})();
