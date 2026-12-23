(function(){"use strict";var $=window.IWT.$;
function t(k){return window.IWT.t(k)}
function pad(n){return (n<10?"0":"")+n}
function iso(d){return d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())}
function parse(v){return v?new Date(v+"T00:00:00"):null}
var LOCALES={en:"en-GB",bn:"bn-BD",hi:"hi-IN",id:"id-ID",pt:"pt-BR",es:"es-ES",vi:"vi-VN"};
function fmtDate(d){try{return d.toLocaleDateString(LOCALES[window.IWT.lang()]||"en-GB",{day:"numeric",month:"long",year:"numeric"})}catch(e){return iso(d)}}
function fmtWeekday(d){try{return d.toLocaleDateString(LOCALES[window.IWT.lang()]||"en-GB",{weekday:"long"})}catch(e){return ""}}
function addMonths(d,n){var day=d.getDate();var r=new Date(d.getFullYear(),d.getMonth()+n,1);
 var last=new Date(r.getFullYear(),r.getMonth()+1,0).getDate();r.setDate(Math.min(day,last));return r}
var today=new Date();
$("#start").value=iso(today);$("#base").value=iso(today);
function syncMode(){var add=$("#mode").value==="add";
 $("#diffFields").style.display=add?"none":"";$("#addFields").style.display=add?"":"none"}
$("#mode").onchange=syncMode;syncMode();
function breakdown(a,b){ // a<=b, greedy whole years then months (clamped), then days
 var y=0;while(addMonths(a,(y+1)*12)<=b)y++;
 var m=0;while(m<11&&addMonths(a,y*12+m+1)<=b)m++;
 var anchor=addMonths(a,y*12+m);
 var d=Math.round((b-anchor)/86400000);
 return{y:y,m:m,d:d};
}
function workdays(a,b){ // Mon-Fri after a, up to and including b (a<=b)
 var n=0,cur=new Date(a);
 while(cur<b){cur.setDate(cur.getDate()+1);var w=cur.getDay();if(w>=1&&w<=5)n++}
 return n;
}
function run(){
 if($("#mode").value==="diff"){
  var s=parse($("#start").value),e=parse($("#end").value);
  if(!s||!e){$("#status").textContent=t("datec_err_dates");$("#result").innerHTML="";return}
  var swapped=e<s,a=swapped?e:s,b=swapped?s:e;
  var total=Math.round((b-a)/86400000);
  var bd=breakdown(a,b);
  $("#result").innerHTML="<p style='font-size:22px'>"+t("datec_res_total")+": <strong id='dateOut'>"+total.toLocaleString()+"</strong></p>"+
  "<table><tr><td>"+t("datec_res_weeks")+"</td><td><strong>"+t("datec_weeks_fmt").replace("{w}",Math.floor(total/7)).replace("{d}",total%7)+"</strong></td></tr>"+
  "<tr><td>"+t("datec_res_break")+"</td><td><strong>"+t("datec_break_fmt").replace("{y}",bd.y).replace("{m}",bd.m).replace("{d}",bd.d)+"</strong></td></tr>"+
  "<tr><td>"+t("datec_res_work")+"</td><td><strong>"+workdays(a,b).toLocaleString()+"</strong></td></tr></table>"+
  (swapped?"<p class='privacy'>"+t("datec_note_order")+"</p>":"");
 }else{
  var base=parse($("#base").value),amount=parseFloat($("#amount").value);
  if(!base||isNaN(amount)||amount<0){$("#status").textContent=t("datec_err_amount");$("#result").innerHTML="";return}
  amount=Math.floor(amount);
  var sign=$("#dir").value==="sub"?-1:1,unit=$("#unit").value,r;
  if(unit==="days"){r=new Date(base);r.setDate(r.getDate()+sign*amount)}
  else if(unit==="weeks"){r=new Date(base);r.setDate(r.getDate()+sign*amount*7)}
  else if(unit==="months"){r=addMonths(base,sign*amount)}
  else{r=addMonths(base,sign*amount*12)}
  $("#result").innerHTML="<p style='font-size:22px'>"+t("datec_res_result")+": <strong id='dateOut'>"+fmtDate(r)+"</strong></p>"+
  "<table><tr><td>"+t("datec_res_weekday")+"</td><td><strong>"+fmtWeekday(r)+"</strong></td></tr></table>";
 }
 $("#status").textContent=t("datec_done");window.IWT.done();
}
$("#run").onclick=run;
})();
