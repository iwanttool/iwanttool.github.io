(function(){"use strict";
function norm(v){return String(v||"").trim().replace(/\s+/g,"_")}
function buildUtm(d){
 var base=(d.base||"").trim(),u;
 try{u=new URL(base)}catch(e){return{ok:false,error:"url"}}
 if(u.protocol!=="http:"&&u.protocol!=="https:")return{ok:false,error:"url"};
 var vals={utm_source:norm(d.source),utm_medium:norm(d.medium),
  utm_campaign:norm(d.campaign),utm_term:norm(d.term),utm_content:norm(d.content)};
 var missing=["utm_source","utm_medium","utm_campaign"].filter(function(k){return !vals[k]});
 if(missing.length)return{ok:false,error:"req",missing:missing};
 Object.keys(vals).forEach(function(k){
  if(vals[k])u.searchParams.set(k,vals[k]);else u.searchParams.delete(k);
 });
 return{ok:true,url:u.toString()};
}
if(typeof module!=="undefined"&&module.exports){module.exports={buildUtm:buildUtm};return}
var $=window.IWT.$;function t(k){return window.IWT.t(k)}
function copyOut(){
 var o=$("#output");if(!o.value){$("#status").textContent=t("utm_err_url");return}
 function fallback(){o.focus();o.select();var ok=false;
  try{ok=document.execCommand("copy")}catch(e){}
  $("#status").textContent=ok?t("utm_copied"):t("utm_copy_fail")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(o.value).then(function(){$("#status").textContent=t("utm_copied")},fallback);
 }else fallback();
}
$("#run").onclick=function(){
 var r=buildUtm({base:$("#uBase").value,source:$("#uSource").value,
  medium:$("#uMedium").value,campaign:$("#uCampaign").value,
  term:$("#uTerm").value,content:$("#uContent").value});
 if(!r.ok){$("#output").value="";
  $("#status").textContent=r.error==="req"
   ?t("utm_err_req").replace("{fields}",r.missing.join(", "))
   :t("utm_err_url");return}
 $("#output").value=r.url;$("#status").textContent=t("utm_done");window.IWT.done();
};
$("#copy").onclick=copyOut;
})();
