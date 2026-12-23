(function(){"use strict";var $=window.IWT.$;
function t(k){return window.IWT.t(k)}
function num(id){var v=$(id).value.trim();return v===""?NaN:parseFloat(v)}
function money(sym,n){return sym+n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function run(){
 var dist=num("#dist"),mileage=num("#mileage"),price=num("#price"),
     other=$("#other").value.trim()===""?0:num("#other"),
     pass=$("#pass").value.trim()===""?1:num("#pass"),sym=$("#sym").value;
 if(isNaN(dist)||isNaN(mileage)||isNaN(price)||isNaN(other)||isNaN(pass)||
    !isFinite(dist)||!isFinite(mileage)||!isFinite(price)||!isFinite(other)||
    dist<=0||mileage<=0||price<=0||other<0||pass<1||Math.floor(pass)!==pass){
  $("#status").textContent=t("trip_err");$("#result").innerHTML="";return}
 var litres=dist/mileage,fuelCost=litres*price,total=fuelCost+other,per=total/pass;
 $("#result").innerHTML="<p style='font-size:22px'>"+t("trip_res_total")+": <strong id='tripOut'>"+money(sym,total)+"</strong></p>"+
 "<table><tr><td>"+t("trip_res_fuel")+"</td><td><strong>"+litres.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})+" "+t("trip_res_litres")+"</strong></td></tr>"+
 "<tr><td>"+t("trip_res_fuelcost")+"</td><td><strong>"+money(sym,fuelCost)+"</strong></td></tr>"+
 "<tr><td>"+t("trip_res_other")+"</td><td><strong>"+money(sym,other)+"</strong></td></tr>"+
 "<tr><td>"+t("trip_res_per")+" ("+pass+")</td><td><strong>"+money(sym,per)+"</strong></td></tr></table>";
 $("#status").textContent=t("trip_done");window.IWT.done();
}
$("#run").onclick=run;
})();
