(function(){"use strict";var $=window.IWT.$,$$=window.IWT.$$;
var GRADES=[["A+",4.0],["A",4.0],["A-",3.7],["B+",3.3],["B",3.0],["B-",2.7],["C+",2.3],["C",2.0],["C-",1.7],["D+",1.3],["D",1.0],["F",0]];
function pctPoint(p){if(p>=93)return 4.0;if(p>=90)return 3.7;if(p>=87)return 3.3;if(p>=83)return 3.0;if(p>=80)return 2.7;if(p>=77)return 2.3;if(p>=73)return 2.0;if(p>=70)return 1.7;if(p>=67)return 1.3;if(p>=63)return 1.0;return 0}
function t(k){return window.IWT.t(k)}
function addRow(){
 var row=document.createElement("div");row.className="row gpa-row";
 var opts='<option value="">—</option>'+GRADES.map(function(g){return '<option value="'+g[1]+'">'+g[0]+" ("+g[1].toFixed(1)+")</option>"}).join("");
 row.innerHTML='<div class="field" style="flex:2 1 150px"><input class="g-subj" type="text" data-i18n-ph="gpa_subj_ph" placeholder="'+t("gpa_subj_ph")+'" aria-label="'+t("gpa_subj")+'"></div>'+
 '<div class="field" style="flex:1 1 80px"><input class="g-credit" type="number" min="0" step="0.5" placeholder="3" aria-label="'+t("gpa_credit")+'"></div>'+
 '<div class="field" style="flex:1 1 120px"><select class="g-grade" aria-label="'+t("gpa_grade")+'">'+opts+"</select></div>"+
 '<div class="field" style="flex:1 1 110px"><input class="g-pct" type="number" min="0" max="100" step="0.01" placeholder="85" aria-label="'+t("gpa_pct")+'"></div>'+
 '<button class="btn secondary g-remove" type="button" data-i18n="gpa_remove" style="flex:0 0 92px">'+t("gpa_remove")+"</button>";
 row.querySelector(".g-remove").onclick=function(){row.parentNode.removeChild(row)};
 $("#rows").appendChild(row);
}
for(var i=0;i<4;i++)addRow();
$("#addRow").onclick=addRow;
function fmt(n){return (Math.round(n*100)/100).toString()}
function run(){
 var rows=$$(".gpa-row"),credits=0,points=0,used=0;
 for(var i=0;i<rows.length;i++){
  var cV=rows[i].querySelector(".g-credit").value.trim(),
      gV=rows[i].querySelector(".g-grade").value,
      pV=rows[i].querySelector(".g-pct").value.trim();
  if(!cV&&!gV&&!pV)continue;
  var credit=parseFloat(cV);
  if(isNaN(credit)||credit<=0){$("#status").textContent=t("gpa_err_credit").replace("{n}",i+1);$("#result").innerHTML="";return}
  var point;
  if(gV!==""){point=parseFloat(gV)}
  else if(pV!==""){var p=parseFloat(pV);
   if(isNaN(p)||p<0||p>100){$("#status").textContent=t("gpa_err_pct").replace("{n}",i+1);$("#result").innerHTML="";return}
   point=pctPoint(p)}
  else{continue}
  credits+=credit;points+=credit*point;used++;
 }
 if(!used||credits<=0){$("#status").textContent=t("gpa_err_empty");$("#result").innerHTML="";return}
 var gpa=points/credits;
 $("#result").innerHTML="<p style='font-size:22px'>"+t("gpa_res_gpa")+": <strong id='gpaOut'>"+gpa.toFixed(2)+"</strong> / 4.00</p>"+
 "<table><tr><td>"+t("gpa_res_credits")+"</td><td><strong>"+fmt(credits)+"</strong></td></tr>"+
 "<tr><td>"+t("gpa_res_points")+"</td><td><strong>"+fmt(points)+"</strong></td></tr></table>";
 $("#status").textContent=t("gpa_done");window.IWT.done();
}
$("#run").onclick=run;
})();
