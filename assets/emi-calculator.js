(function(){"use strict";var $=window.IWT.$;
function money(n){return n.toLocaleString(undefined,{maximumFractionDigits:0})}
function run(){var P=parseFloat($("#amount").value)||0,annual=parseFloat($("#rate").value)||0,years=parseFloat($("#years").value)||0;
 if(P<=0||years<=0){$("#status").textContent="Enter a loan amount and term.";return}
 var n=Math.round(years*12),r=annual/1200,emi;
 if(r===0){emi=P/n}else{var f=Math.pow(1+r,n);emi=P*r*f/(f-1)}
 var total=emi*n,interest=total-P;
 $("#result").innerHTML="<p style='font-size:22px'>Monthly EMI: <strong id='emiOut'>"+money(emi)+"</strong></p>"+
 "<table><tr><td>Loan amount</td><td><strong>"+money(P)+"</strong></td></tr>"+
 "<tr><td>Total interest</td><td><strong>"+money(interest)+"</strong></td></tr>"+
 "<tr><td>Total payment ("+n+" months)</td><td><strong>"+money(total)+"</strong></td></tr></table>"+
 "<p class='privacy'>Estimate only. Bank fees and insurance are extra.</p>";
 $("#status").textContent="Calculated in your browser.";window.IWT.done()}
$("#run").onclick=run;run();
})();
