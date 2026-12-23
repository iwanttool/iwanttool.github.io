(function(){"use strict";
function formatUuid(u,upper,braces){
 var v=String(u);
 if(upper)v=v.toUpperCase();
 if(braces)v="{"+v+"}";
 return v;
}
function generateUuids(n,upper,braces,gen){
 gen=gen||function(){return crypto.randomUUID()};
 var out=[];
 for(var i=0;i<n;i++)out.push(formatUuid(gen(),upper,braces));
 return out;
}
if(typeof module!=="undefined"&&module.exports){module.exports={formatUuid:formatUuid,generateUuids:generateUuids};return}
var $=window.IWT.$;function t(k){return window.IWT.t(k)}
function run(){
 var n=parseInt($("#count").value,10);
 if(isNaN(n)||n<1||n>100||String(n)!==String($("#count").value).trim()){
  $("#status").textContent=t("uuid_err_count");return;
 }
 var list=generateUuids(n,$("#upper").checked,$("#braces").checked);
 $("#output").value=list.join("\n");
 $("#status").textContent=t("uuid_done").replace("{n}",n);
 window.IWT.done();
}
$("#run").onclick=run;
$("#copy").onclick=function(){
 var o=$("#output");
 if(!o.value){$("#status").textContent=t("uuid_err_none");return}
 function fallback(){o.focus();o.select();var ok=false;
  try{ok=document.execCommand("copy")}catch(e){}
  $("#status").textContent=ok?t("uuid_copied"):t("uuid_copy_fail")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(o.value).then(function(){$("#status").textContent=t("uuid_copied")},fallback);
 }else fallback();
};
$("#download").onclick=function(){
 var o=$("#output");
 if(!o.value){$("#status").textContent=t("uuid_err_none");return}
 var blob=new Blob([o.value+"\n"],{type:"text/plain;charset=utf-8"});
 var a=document.createElement("a");
 a.href=URL.createObjectURL(blob);a.download="uuids.txt";
 document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.parentNode.removeChild(a)},0);
};
run();
})();
