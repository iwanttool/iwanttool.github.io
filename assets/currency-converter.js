(function(){"use strict";var $=window.IWT.$;
function t(k){return window.IWT.t(k)}
var cache=null,loading=false;
function fmtAmt(n){return n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}
function fmtRate(r){if(r>=100)return r.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
 if(r>=1)return r.toFixed(4);if(r>=0.01)return r.toFixed(6);return r.toPrecision(4)}
function fail(){$("#status").textContent=t("curr_err_api");$("#result").innerHTML=""}
function show(data,amount,from,to){
 var rf=data.rates[from],rt=data.rates[to];
 if(!rf||!rt||!(rf>0)||!(rt>0)){fail();return}
 var rate=rt/rf,rev=rf/rt,result=amount*rate;
 $("#result").innerHTML="<p style='font-size:22px'>"+fmtAmt(amount)+" "+from+" = <strong id='currOut'>"+fmtAmt(result)+" "+to+"</strong></p>"+
 "<table><tr><td>"+t("curr_res_rate").replace("{from}",from).replace("{to}",to).replace("{rate}",fmtRate(rate))+"</td></tr>"+
 "<tr><td>"+t("curr_res_rev").replace("{from}",from).replace("{to}",to).replace("{rate}",fmtRate(rev))+"</td></tr></table>"+
 "<p class='privacy'>"+t("curr_res_updated").replace("{date}",data.time_last_update_utc||"")+"</p>";
 $("#status").textContent=t("curr_done");window.IWT.done();
}
function run(){
 var amount=parseFloat($("#amt").value),from=$("#from").value,to=$("#to").value;
 if(isNaN(amount)||!isFinite(amount)||amount<=0){$("#status").textContent=t("curr_err_amount");$("#result").innerHTML="";return}
 if(cache){show(cache,amount,from,to);return}
 if(loading)return;loading=true;
 var btn=$("#run");btn.disabled=true;$("#status").textContent=t("curr_loading");
 fetch("https://open.er-api.com/v6/latest/USD").then(function(r){
  if(!r.ok)throw new Error("http "+r.status);return r.json();
 }).then(function(data){
  loading=false;btn.disabled=false;
  if(!data||data.result!=="success"||!data.rates){fail();return}
  cache=data;show(data,amount,from,to);
 }).catch(function(){loading=false;btn.disabled=false;fail()});
}
$("#run").onclick=run;
$("#swap").onclick=function(){
 var f=$("#from"),to=$("#to"),v=f.value;f.value=to.value;to.value=v;
 if($("#result").innerHTML)run();
};
})();
