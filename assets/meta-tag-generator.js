(function(){"use strict";
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function isHttpUrl(s){try{var u=new URL(s);return u.protocol==="http:"||u.protocol==="https:"}catch(e){return false}}
function buildMeta(d){
 var title=(d.title||"").trim(),desc=(d.description||"").trim();
 if(!title&&!desc)return{ok:false,error:"empty"};
 var urlFields=[["canonical",d.canonical],["ogImage",d.ogImage],["ogUrl",d.ogUrl]];
 for(var i=0;i<urlFields.length;i++){var v=(urlFields[i][1]||"").trim();
  if(v&&!isHttpUrl(v))return{ok:false,error:"url",field:urlFields[i][0]}}
 var lines=[];
 if(title)lines.push("<title>"+esc(title)+"</title>");
 if(desc)lines.push('<meta name="description" content="'+esc(desc)+'">');
 if((d.keywords||"").trim())lines.push('<meta name="keywords" content="'+esc(d.keywords.trim())+'">');
 if((d.author||"").trim())lines.push('<meta name="author" content="'+esc(d.author.trim())+'">');
 if(d.robots)lines.push('<meta name="robots" content="'+esc(d.robots)+'">');
 if((d.canonical||"").trim())lines.push('<link rel="canonical" href="'+esc(d.canonical.trim())+'">');
 var ogTitle=(d.ogTitle||"").trim()||title,ogDesc=(d.ogDescription||"").trim()||desc,
     ogUrl=(d.ogUrl||"").trim()||(d.canonical||"").trim();
 if(ogTitle)lines.push('<meta property="og:title" content="'+esc(ogTitle)+'">');
 if(ogDesc)lines.push('<meta property="og:description" content="'+esc(ogDesc)+'">');
 if((d.ogImage||"").trim())lines.push('<meta property="og:image" content="'+esc(d.ogImage.trim())+'">');
 if(ogUrl)lines.push('<meta property="og:url" content="'+esc(ogUrl)+'">');
 if(d.ogType)lines.push('<meta property="og:type" content="'+esc(d.ogType)+'">');
 if(d.twitterCard)lines.push('<meta name="twitter:card" content="'+esc(d.twitterCard)+'">');
 if(ogTitle)lines.push('<meta name="twitter:title" content="'+esc(ogTitle)+'">');
 if(ogDesc)lines.push('<meta name="twitter:description" content="'+esc(ogDesc)+'">');
 if((d.ogImage||"").trim())lines.push('<meta name="twitter:image" content="'+esc(d.ogImage.trim())+'">');
 return{ok:true,code:lines.join("\n")};
}
if(typeof module!=="undefined"&&module.exports){module.exports={buildMeta:buildMeta,esc:esc,isHttpUrl:isHttpUrl};return}
var $=window.IWT.$;function t(k){return window.IWT.t(k)}
function copyOut(){
 var o=$("#output");if(!o.value){$("#status").textContent=t("meta_err_empty");return}
 function fallback(){o.focus();o.select();var ok=false;
  try{ok=document.execCommand("copy")}catch(e){}
  $("#status").textContent=ok?t("meta_copied"):t("meta_copy_fail")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(o.value).then(function(){$("#status").textContent=t("meta_copied")},fallback);
 }else fallback();
}
function count(input,el,max){
 function upd(){var n=input.value.length;
  el.textContent=t("meta_count").replace("{n}",n).replace("{max}",max);
  el.style.color=n>max?"#dc2626":(n>max*0.85?"#d97706":"#16a34a");
  el.style.fontWeight="700"}
 input.addEventListener("input",upd);upd();
}
count($("#mTitle"),$("#mTitleCount"),60);
count($("#mDesc"),$("#mDescCount"),160);
var FIELD_LABEL={canonical:"meta_canonical",ogImage:"meta_ogimage",ogUrl:"meta_ogurl"};
$("#run").onclick=function(){
 var r=buildMeta({title:$("#mTitle").value,description:$("#mDesc").value,
  keywords:$("#mKeywords").value,author:$("#mAuthor").value,robots:$("#mRobots").value,
  canonical:$("#mCanonical").value,ogTitle:$("#mOgTitle").value,ogDescription:$("#mOgDesc").value,
  ogImage:$("#mOgImage").value,ogUrl:$("#mOgUrl").value,ogType:$("#mOgType").value,
  twitterCard:$("#mTwCard").value});
 if(!r.ok){$("#output").value="";
  $("#status").textContent=r.error==="url"
   ?t("meta_err_url").replace("{field}",t(FIELD_LABEL[r.field]))
   :t("meta_err_empty");return}
 $("#output").value=r.code;$("#status").textContent=t("meta_done");window.IWT.done();
};
$("#copy").onclick=copyOut;
})();
