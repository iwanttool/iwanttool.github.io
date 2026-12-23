(function(){"use strict";
function computeCgpa(rows){
 var credits=0,points=0,used=0;
 for(var i=0;i<rows.length;i++){
  var g=rows[i].gpa,c=rows[i].credit;
  if(g===null||g===undefined||g===""||c===null||c===undefined||c==="")continue;
  g=parseFloat(g);c=parseFloat(c);
  if(isNaN(g)||g<0||g>10)return{ok:false,error:"gpa",row:i+1};
  if(isNaN(c)||c<=0)return{ok:false,error:"credit",row:i+1};
  credits+=c;points+=g*c;used++;
 }
 if(!used||credits<=0)return{ok:false,error:"empty"};
 var cgpa=points/credits;
 return{ok:true,cgpa:cgpa,credits:credits,points:points,used:used,
  pct:cgpa<=4?cgpa/4*100:null};
}
if(typeof module!=="undefined"&&module.exports){module.exports={computeCgpa:computeCgpa};return}
var $=window.IWT.$,$$=window.IWT.$$;
function t(k){return window.IWT.t(k)}
function addRow(){
 var row=document.createElement("div");row.className="row cgpa-row";
 row.innerHTML='<div class="field" style="flex:2 1 150px"><input class="c-sem" type="text" data-i18n-ph="cgpa_sem_ph" placeholder="'+t("cgpa_sem_ph")+'" aria-label="'+t("cgpa_sem")+'"></div>'+
 '<div class="field" style="flex:1 1 120px"><input class="c-gpa" type="number" min="0" max="10" step="0.01" placeholder="3.50" aria-label="'+t("cgpa_gpa")+'"></div>'+
 '<div class="field" style="flex:1 1 100px"><input class="c-credit" type="number" min="0" step="0.5" placeholder="18" aria-label="'+t("cgpa_credit")+'"></div>'+
 '<button class="btn secondary c-remove" type="button" data-i18n="cgpa_remove" style="flex:0 0 92px">'+t("cgpa_remove")+"</button>";
 row.querySelector(".c-remove").onclick=function(){row.parentNode.removeChild(row)};
 $("#rows").appendChild(row);
}
for(var i=0;i<4;i++)addRow();
$("#addRow").onclick=addRow;
function fmt(n){return (Math.round(n*100)/100).toString()}
function run(){
 var els=$$(".cgpa-row"),rows=[];
 for(var i=0;i<els.length;i++){
  var g=els[i].querySelector(".c-gpa").value.trim(),
      c=els[i].querySelector(".c-credit").value.trim();
  if(!g&&!c){rows.push({gpa:"",credit:""});continue}
  if(!g){$("#status").textContent=t("cgpa_err_gpa").replace("{n}",i+1);$("#result").innerHTML="";return}
  if(!c){$("#status").textContent=t("cgpa_err_credit").replace("{n}",i+1);$("#result").innerHTML="";return}
  rows.push({gpa:g,credit:c});
 }
 var r=computeCgpa(rows);
 if(!r.ok){
  var key=r.error==="gpa"?"cgpa_err_gpa":r.error==="credit"?"cgpa_err_credit":"cgpa_err_empty";
  $("#status").textContent=t(key).replace("{n}",r.row||"");$("#result").innerHTML="";return;
 }
 var scale=r.cgpa<=4?" / 4.00":"";
 var html="<p style='font-size:22px'>"+t("cgpa_res_cgpa")+": <strong id='cgpaOut'>"+r.cgpa.toFixed(2)+"</strong>"+scale+"</p>"+
 "<table><tr><td>"+t("cgpa_res_credits")+"</td><td><strong>"+fmt(r.credits)+"</strong></td></tr>"+
 "<tr><td>"+t("cgpa_res_points")+"</td><td><strong>"+fmt(r.points)+"</strong></td></tr>";
 if(r.pct!==null)html+="<tr><td>"+t("cgpa_res_pct")+"</td><td><strong>"+r.pct.toFixed(1)+"%</strong></td></tr>";
 html+="</table>";
 if(r.pct!==null)html+="<p class='privacy'>"+t("cgpa_pct_note")+"</p>";
 $("#result").innerHTML=html;
 $("#status").textContent=t("cgpa_done");window.IWT.done();
}
$("#run").onclick=run;
})();
