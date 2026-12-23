(function(){"use strict";
function isHttpUrl(s){try{var u=new URL(s);return u.protocol==="http:"||u.protocol==="https:"}catch(e){return false}}
function buildRobots(d){
 var ua=(d.userAgent||"").trim();
 if(!ua)return{ok:false,error:"ua"};
 var rules=d.rules||[],clean=[];
 for(var i=0;i<rules.length;i++){
  var path=(rules[i].path||"").trim();
  if(!path)continue;
  if(path.charAt(0)!=="/")return{ok:false,error:"path",n:i+1};
  clean.push({type:rules[i].type==="Allow"?"Allow":"Disallow",path:path});
 }
 var delay=(d.crawlDelay===undefined||d.crawlDelay===null)?"":String(d.crawlDelay).trim();
 if(delay!==""&&(!/^\d+(\.\d+)?$/.test(delay)))return{ok:false,error:"delay"};
 var sitemap=(d.sitemap||"").trim();
 if(sitemap&&!isHttpUrl(sitemap))return{ok:false,error:"sitemap"};
 var lines=["User-agent: "+ua];
 clean.forEach(function(r){lines.push(r.type+": "+r.path)});
 if(delay!=="")lines.push("Crawl-delay: "+delay);
 if(sitemap){lines.push("");lines.push("Sitemap: "+sitemap)}
 return{ok:true,text:lines.join("\n")+"\n"};
}
if(typeof module!=="undefined"&&module.exports){module.exports={buildRobots:buildRobots};return}
var $=window.IWT.$,$$=window.IWT.$$;function t(k){return window.IWT.t(k)}
function addRow(type,path){
 var row=document.createElement("div");row.className="row r-row";
 row.innerHTML='<div class="field" style="flex:1 1 150px"><select class="r-type" aria-label="'+t("robots_rules")+'">'+
  '<option value="Disallow" data-i18n="robots_disallow">'+t("robots_disallow")+'</option>'+
  '<option value="Allow" data-i18n="robots_allow">'+t("robots_allow")+'</option></select></div>'+
  '<div class="field" style="flex:3 1 220px"><input class="r-path" type="text" data-i18n-ph="robots_path_ph" placeholder="'+t("robots_path_ph")+'" aria-label="'+t("robots_rules")+'"></div>'+
  '<button class="btn secondary r-remove" type="button" data-i18n="robots_remove" style="flex:0 0 92px">'+t("robots_remove")+"</button>";
 if(type)row.querySelector(".r-type").value=type;
 if(path)row.querySelector(".r-path").value=path;
 row.querySelector(".r-remove").onclick=function(){row.parentNode.removeChild(row)};
 $("#rows").appendChild(row);
}
addRow("Disallow","/admin/");addRow("Disallow","");
$("#addRow").onclick=function(){addRow("Disallow","")};
function copyOut(){
 var o=$("#output");if(!o.value){$("#status").textContent=t("robots_err_ua");return}
 function fallback(){o.focus();o.select();var ok=false;
  try{ok=document.execCommand("copy")}catch(e){}
  $("#status").textContent=ok?t("robots_copied"):t("robots_copy_fail")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(o.value).then(function(){$("#status").textContent=t("robots_copied")},fallback);
 }else fallback();
}
$("#run").onclick=function(){
 var rules=$$(".r-row").map(function(row){return{
  type:row.querySelector(".r-type").value,path:row.querySelector(".r-path").value}});
 var r=buildRobots({userAgent:$("#rUa").value,rules:rules,
  crawlDelay:$("#rDelay").value,sitemap:$("#rSitemap").value});
 if(!r.ok){$("#output").value="";
  $("#status").textContent=r.error==="path"?t("robots_err_path").replace("{n}",r.n)
   :t("robots_err_"+r.error);return}
 $("#output").value=r.text;$("#status").textContent=t("robots_done");window.IWT.done();
};
$("#copy").onclick=copyOut;
$("#download").onclick=function(){
 var o=$("#output");if(!o.value){$("#run").click();if(!o.value)return}
 var blob=new Blob([o.value],{type:"text/plain;charset=utf-8"});
 var a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download="robots.txt";document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},400);
};
})();
