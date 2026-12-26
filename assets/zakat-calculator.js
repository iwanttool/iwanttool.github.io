(function(){"use strict";var $=window.IWT.$;
function t(k){return window.IWT.t(k)}
function num(id){var v=$(id).value.trim();return v===""?0:parseFloat(v)}
function money(n){return n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function run(){
 var cash=num("#cash"),gold=num("#gold"),silver=num("#silver"),
     business=num("#business"),receivables=num("#receivables"),
     debts=num("#debts"),nisab=num("#nisab");
 var vals=[cash,gold,silver,business,receivables,debts,nisab];
 for(var i=0;i<vals.length;i++){
  if(isNaN(vals[i])||!isFinite(vals[i])||vals[i]<0){
   $("#status").textContent=t("zakat_err");$("#result").innerHTML="";return}
 }
 if(nisab<=0){$("#status").textContent=t("zakat_err");$("#result").innerHTML="";return}
 var total=cash+gold+silver+business+receivables;
 var net=total-debts;
 var zakat=net>=nisab?net*0.025:0;
 var note=net>=nisab?t("zakat_above"):t("zakat_below");
 $("#result").innerHTML="<p style='font-size:22px'>"+t("zakat_res_zakat")+": <strong id='zakatOut'>"+money(zakat)+"</strong></p>"+
 "<table><tr><td>"+t("zakat_res_total")+"</td><td><strong>"+money(total)+"</strong></td></tr>"+
 "<tr><td>"+t("zakat_res_debts")+"</td><td><strong>"+money(debts)+"</strong></td></tr>"+
 "<tr><td>"+t("zakat_res_net")+"</td><td><strong>"+money(net)+"</strong></td></tr>"+
 "<tr><td>"+t("zakat_res_nisab")+"</td><td><strong>"+money(nisab)+"</strong></td></tr></table>"+
 "<p class='privacy'>"+note+"</p>";
 $("#status").textContent=t("zakat_done");window.IWT.done();
}
$("#run").onclick=run;
})();
