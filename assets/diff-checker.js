(function(){"use strict";var $=window.IWT.$;
function t(k){return window.IWT.t(k)}
var MAX=2000;
function lines(v){if(v==="")return[];var a=v.split(/\r\n|\r|\n/);if(a.length&&a[a.length-1]===""&&/\n$|\r$/.test(v))a.pop();return a}
function norm(s,ws,cs){var x=s;if(ws)x=x.trim().replace(/[ \t]+/g," ");if(cs)x=x.toLowerCase();return x}
function run(){
 var a=lines($("#original").value),b=lines($("#changed").value);
 var status=$("#status"),result=$("#result");
 if(!a.length&&!b.length){status.textContent=t("diff_err_empty");result.innerHTML="";return}
 if(a.length>MAX||b.length>MAX){status.textContent=t("diff_too_large");result.innerHTML="";return}
 var ws=$("#ignoreWs").checked,cs=$("#ignoreCase").checked;
 var ka=a.map(function(s){return norm(s,ws,cs)}),kb=b.map(function(s){return norm(s,ws,cs)});
 var n=a.length,m=b.length,i,j;
 // LCS lengths table (line-level)
 var dp=[];for(i=0;i<=n;i++){dp.push(new Array(m+1).fill(0))}
 for(i=n-1;i>=0;i--)for(j=m-1;j>=0;j--)
  dp[i][j]=ka[i]===kb[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 var ops=[];i=0;j=0;
 while(i<n&&j<m){
  if(ka[i]===kb[j]){ops.push({type:"same",text:a[i]});i++;j++}
  else if(dp[i+1][j]>=dp[i][j+1]){ops.push({type:"del",text:a[i]});i++}
  else{ops.push({type:"add",text:b[j]});j++}
 }
 while(i<n){ops.push({type:"del",text:a[i]});i++}
 while(j<m){ops.push({type:"add",text:b[j]});j++}
 var added=0,removed=0,same=0;
 ops.forEach(function(o){if(o.type==="add")added++;else if(o.type==="del")removed++;else same++});
 result.innerHTML="";
 var head=document.createElement("p");
 head.style.fontSize="18px";
 head.textContent=t("diff_added")+": "+added+" · "+t("diff_removed")+": "+removed+" · "+t("diff_unchanged")+": "+same;
 result.appendChild(head);
 if(!added&&!removed){
  var p=document.createElement("p");p.textContent=t("diff_no_diff");result.appendChild(p);
 }else{
  var box=document.createElement("div");
  box.style.cssText="font-family:ui-monospace,Menlo,Consolas,monospace;font-size:14px;line-height:1.55;overflow-x:auto;white-space:pre-wrap;word-break:break-word";
  ops.forEach(function(o){
   var d=document.createElement("div");
   var sign=o.type==="add"?"+ ":o.type==="del"?"- ":"  ";
   d.textContent=sign+o.text; // textContent: user text is never parsed as HTML
   if(o.type==="add")d.style.cssText="background:rgba(22,163,74,.16);padding:1px 8px;border-radius:4px";
   else if(o.type==="del")d.style.cssText="background:rgba(220,38,38,.16);padding:1px 8px;border-radius:4px";
   else d.style.cssText="padding:1px 8px;opacity:.85";
   box.appendChild(d);
  });
  result.appendChild(box);
 }
 status.textContent=t("diff_done");window.IWT.done();
}
$("#run").onclick=run;
$("#clear").onclick=function(){$("#original").value="";$("#changed").value="";$("#status").textContent="";$("#result").innerHTML=""};
})();
