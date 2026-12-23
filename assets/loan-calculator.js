(function(){"use strict";
function calcLoan(P,annualRate,nMonths){
 P=Number(P);annualRate=Number(annualRate);nMonths=Math.round(Number(nMonths));
 if(!(P>0)||!(annualRate>=0)||!(nMonths>0)||nMonths>600)
  return{ok:false,error:"input"};
 var r=annualRate/1200,monthly;
 if(r===0){monthly=P/nMonths}
 else{var f=Math.pow(1+r,nMonths);monthly=P*r*f/(f-1)}
 var balance=P,years=[],yp=0,yi=0;
 for(var m=1;m<=nMonths;m++){
  var interest=balance*r;
  var principal=monthly-interest;
  if(m===nMonths){principal=balance}
  balance-=principal;if(balance<0&&balance>-0.01)balance=0;
  yp+=principal;yi+=interest;
  if(m%12===0||m===nMonths){
   years.push({year:years.length+1,principal:yp,interest:yi,
    balance:Math.max(0,balance)});
   yp=0;yi=0;
  }
 }
 var total=monthly*nMonths;
 return{ok:true,monthly:monthly,totalInterest:total-P,
  totalPayment:total,nMonths:nMonths,years:years};
}
if(typeof module!=="undefined"&&module.exports){
 module.exports={calcLoan:calcLoan};return}
var $=window.IWT.$;
function t(k,fb){var v=window.IWT.t(k);return v===k?fb:v}
function money(n){
 return n.toLocaleString(undefined,{maximumFractionDigits:0});
}
function run(){
 var amount=parseFloat($("#loanAmount").value);
 var rate=parseFloat($("#loanRate").value);
 var term=parseFloat($("#loanTerm").value);
 var months=$("#loanUnit").value==="months"?term:term*12;
 var r=calcLoan(amount,rate,months);
 if(!r.ok){$("#result").style.display="none";
  $("#status").textContent=t("loan_err",
   "Enter a loan amount above 0, a rate of 0 or more, and a term above 0 (maximum 50 years).");
  return}
 var rows=r.years.map(function(y){
  return "<tr><td>"+y.year+"</td><td>"+money(y.principal)+"</td><td>"+
   money(y.interest)+"</td><td><strong>"+money(y.balance)+"</strong></td></tr>";
 }).join("");
 var box=$("#result");box.style.display="block";
 box.innerHTML=
  "<p style='font-size:22px'>"+t("loan_monthly","Monthly payment")+
  ": <strong>"+money(r.monthly)+"</strong> <span class='privacy'>("+
  r.nMonths+" "+t("loan_payments","monthly payments")+")</span></p>"+
  "<table><tr><td>"+t("loan_total_int","Total interest")+"</td><td><strong>"+
  money(r.totalInterest)+"</strong></td></tr>"+
  "<tr><td>"+t("loan_total_pay","Total repayment")+"</td><td><strong>"+
  money(r.totalPayment)+"</strong></td></tr></table>"+
  "<div style='overflow-x:auto'><table><tr><th>"+
  t("loan_col_year","Year")+"</th><th>"+
  t("loan_col_principal","Principal paid")+"</th><th>"+
  t("loan_col_interest","Interest paid")+"</th><th>"+
  t("loan_col_balance","Balance at year end")+"</th></tr>"+rows+
  "</table></div>"+
  "<p class='privacy'>"+t("loan_note",
   "Estimate only: processing fees, insurance, late penalties and rate changes are not included. Your lender's schedule is the final word.")+"</p>";
 $("#status").textContent=t("loan_done",
  "Calculated in your browser. Compare total interest, not only the monthly payment.");
 window.IWT.done();
}
$("#run").onclick=run;
run();
})();
