(function(){"use strict";var $=window.IWT.$;
function t(k){return window.IWT.t(k)}
function num(id){var v=$(id).value.trim();return v===""?NaN:parseFloat(v)}
function money(n){return n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function run(){
 var principal=num("#principal"),rate=num("#rate"),years=num("#years"),
     monthly=$("#monthly").value.trim()===""?0:num("#monthly"),
     n=parseInt($("#freq").value,10);
 if(isNaN(principal)||isNaN(rate)||isNaN(years)||isNaN(monthly)||
    !isFinite(principal)||!isFinite(rate)||!isFinite(monthly)||
    principal<0||monthly<0||(principal<=0&&monthly<=0)||
    rate<0||rate>100||years<1||years>50||Math.floor(years)!==years||[1,4,12].indexOf(n)<0){
  $("#status").textContent=t("ci_err");$("#result").innerHTML="";return}
 var perPeriod=monthly*12/n,periodRate=rate/100/n;
 var balance=principal,deposited=principal,rows="";
 for(var y=1;y<=years;y++){
  for(var k=0;k<n;k++){balance=balance*(1+periodRate)+perPeriod;deposited+=perPeriod}
  rows+="<tr><td>"+y+"</td><td>"+money(deposited)+"</td><td>"+money(balance)+"</td></tr>";
 }
 var interest=balance-deposited;
 $("#result").innerHTML="<p style='font-size:22px'>"+t("ci_res_maturity")+": <strong id='ciOut'>"+money(balance)+"</strong></p>"+
 "<table><tr><td>"+t("ci_res_deposit")+"</td><td><strong>"+money(deposited)+"</strong></td></tr>"+
 "<tr><td>"+t("ci_res_interest")+"</td><td><strong>"+money(interest)+"</strong></td></tr></table>"+
 "<table><tr><th>"+t("ci_tbl_year")+"</th><th>"+t("ci_tbl_deposit")+"</th><th>"+t("ci_tbl_balance")+"</th></tr>"+rows+"</table>";
 $("#status").textContent=t("ci_done");window.IWT.done();
}
$("#run").onclick=run;
})();
