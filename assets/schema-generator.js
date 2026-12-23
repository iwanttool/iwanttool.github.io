(function(){"use strict";
function isHttpUrl(s){try{var u=new URL(s);return u.protocol==="http:"||u.protocol==="https:"}catch(e){return false}}
function buildFaq(pairs){
 var clean=(pairs||[]).filter(function(p){return (p.q||"").trim()&&(p.a||"").trim()});
 if(!clean.length)return{ok:false,error:"faq"};
 return{ok:true,obj:{"@context":"https://schema.org","@type":"FAQPage",
  mainEntity:clean.map(function(p){return{"@type":"Question",name:p.q.trim(),
   acceptedAnswer:{"@type":"Answer",text:p.a.trim()}}})}};
}
function buildArticle(d){
 if(!(d.headline||"").trim())return{ok:false,error:"headline"};
 if(!(d.author||"").trim())return{ok:false,error:"author"};
 var date=(d.date||"").trim();
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||isNaN(Date.parse(date)))return{ok:false,error:"date"};
 var image=(d.image||"").trim();
 if(image&&!isHttpUrl(image))return{ok:false,error:"url"};
 var obj={"@context":"https://schema.org","@type":"Article",headline:d.headline.trim(),
  author:{"@type":"Person",name:d.author.trim()},datePublished:date};
 if(image)obj.image=image;
 return{ok:true,obj:obj};
}
function buildLocal(d){
 if(!(d.name||"").trim())return{ok:false,error:"name"};
 var obj={"@context":"https://schema.org","@type":"LocalBusiness",name:d.name.trim()};
 if((d.phone||"").trim())obj.telephone=d.phone.trim();
 if((d.address||"").trim())obj.address={"@type":"PostalAddress",streetAddress:d.address.trim()};
 var hours=(d.hours||"").split(/\r?\n/).map(function(s){return s.trim()}).filter(Boolean);
 if(hours.length)obj.openingHours=hours.length===1?hours[0]:hours;
 return{ok:true,obj:obj};
}
function toScriptBlock(obj){
 var json=JSON.stringify(obj,null,2).replace(/</g,"\\u003c");
 JSON.parse(json);
 return '<script type="application/ld+json">\n'+json+"\n<\/script>";
}
if(typeof module!=="undefined"&&module.exports){
 module.exports={buildFaq:buildFaq,buildArticle:buildArticle,buildLocal:buildLocal,toScriptBlock:toScriptBlock};return}
var $=window.IWT.$,$$=window.IWT.$$;function t(k){return window.IWT.t(k)}
function addFaqRow(q,a){
 var row=document.createElement("div");row.className="row f-row";
 row.innerHTML='<div class="field" style="flex:1 1 220px"><label data-i18n="schema_q">'+t("schema_q")+'</label>'+
  '<input class="f-q" type="text" data-i18n-ph="schema_q_ph" placeholder="'+t("schema_q_ph")+'"></div>'+
  '<div class="field" style="flex:2 1 260px"><label data-i18n="schema_a">'+t("schema_a")+'</label>'+
  '<input class="f-a" type="text" data-i18n-ph="schema_a_ph" placeholder="'+t("schema_a_ph")+'"></div>'+
  '<button class="btn secondary f-remove" type="button" data-i18n="schema_remove" style="flex:0 0 92px">'+t("schema_remove")+"</button>";
 if(q)row.querySelector(".f-q").value=q;
 if(a)row.querySelector(".f-a").value=a;
 row.querySelector(".f-remove").onclick=function(){row.parentNode.removeChild(row)};
 $("#faqRows").appendChild(row);
}
addFaqRow("","");addFaqRow("","");
$("#addFaq").onclick=function(){addFaqRow("","")};
function syncType(){
 var v=$("#sType").value;
 $("#faqFields").style.display=v==="faq"?"":"none";
 $("#articleFields").style.display=v==="article"?"":"none";
 $("#localFields").style.display=v==="local"?"":"none";
}
$("#sType").addEventListener("change",syncType);syncType();
function copyOut(){
 var o=$("#output");if(!o.value){$("#status").textContent=t("schema_err_faq");return}
 function fallback(){o.focus();o.select();var ok=false;
  try{ok=document.execCommand("copy")}catch(e){}
  $("#status").textContent=ok?t("schema_copied"):t("schema_copy_fail")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(o.value).then(function(){$("#status").textContent=t("schema_copied")},fallback);
 }else fallback();
}
$("#run").onclick=function(){
 var v=$("#sType").value,r;
 if(v==="faq")r=buildFaq($$(".f-row").map(function(row){return{
  q:row.querySelector(".f-q").value,a:row.querySelector(".f-a").value}}));
 else if(v==="article")r=buildArticle({headline:$("#aHeadline").value,author:$("#aAuthor").value,
  date:$("#aDate").value,image:$("#aImage").value});
 else r=buildLocal({name:$("#lName").value,phone:$("#lPhone").value,
  address:$("#lAddress").value,hours:$("#lHours").value});
 if(!r.ok){$("#output").value="";$("#status").textContent=t("schema_err_"+r.error);return}
 try{$("#output").value=toScriptBlock(r.obj)}
 catch(e){$("#output").value="";$("#status").textContent=t("schema_err_json");return}
 $("#status").textContent=t("schema_done");window.IWT.done();
};
$("#copy").onclick=copyOut;
})();
