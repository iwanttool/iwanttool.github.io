(function(){"use strict";var $=window.IWT.$;
function t(k){return window.IWT.t(k)}
function num(id){var v=$(id).value.trim();return v===""?NaN:parseFloat(v)}
function money(n){return n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function run(){
 var monthly=num("#monthly"),rate=num("#rate"),years=num("#years"),
     stepup=$("#stepup").value.trim()===""?0:num("#stepup");
 if(isNaN(monthly)||isNaN(rate)||isNaN(years)||isNaN(stepup)||
    !isFinite(monthly)||!isFinite(rate)||!isFinite(stepup)||
    monthly<=0||rate<0||rate>100||years<1||years>50||Math.floor(years)!==years||
    stepup<0||stepup>100){
  $("#status").textContent=t("sip_err");$("#result").innerHTML="";return}
 /* Annuity-due: each instalment is paid at the start of the month,
    then grows for that month at monthly rate = annual return / 12. */
 var i=rate/100/12,balance=0,invested=0,amount=monthly,rows="";
 for(var y=1;y<=years;y++){
  for(var m=0;m<12;m++){balance=(balance+amount)*(1+i);invested+=amount}
  rows+="<tr><td>"+y+"</td><td>"+money(invested)+"</td><td>"+money(balance)+"</td></tr>";
  amount=amount*(1+stepup/100);
 }
 var gain=balance-invested;
 $("#result").innerHTML="<p style='font-size:22px'>"+t("sip_res_maturity")+": <strong id='sipOut'>"+money(balance)+"</strong></p>"+
 "<table><tr><td>"+t("sip_res_invested")+"</td><td><strong>"+money(invested)+"</strong></td></tr>"+
 "<tr><td>"+t("sip_res_gain")+"</td><td><strong>"+money(gain)+"</strong></td></tr></table>"+
 "<table><tr><th>"+t("sip_tbl_year")+"</th><th>"+t("sip_tbl_invested")+"</th><th>"+t("sip_tbl_value")+"</th></tr>"+rows+"</table>";
 $("#status").textContent=t("sip_done");window.IWT.done();
}
$("#run").onclick=run;
})();
