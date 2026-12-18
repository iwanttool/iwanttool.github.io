(function(){"use strict";var $=window.IWT.$;
function fmt(n){return (Math.round(n*100)/100).toLocaleString(undefined,{minimumFractionDigits:2,maximumFractionDigits:2})}
function run(){var price=parseFloat($("#price").value),pct=parseFloat($("#percent").value),tax=parseFloat($("#tax").value)||0;
 if(isNaN(price)||isNaN(pct)||price<0||pct<0||pct>100){$("#status").textContent="Enter a valid price and discount between 0 and 100.";return}
 var saved=price*pct/100,sale=price-saved,taxAmt=sale*tax/100,final=sale+taxAmt;
 $("#result").innerHTML="<p style='font-size:22px'>Sale price: <strong id='dcOut'>"+fmt(sale)+"</strong></p>"+
  "<p>You save: <strong>"+fmt(saved)+"</strong> ("+pct+"% of "+fmt(price)+")</p>"+
  (tax?"<p>Tax/VAT "+tax+"%: "+fmt(taxAmt)+"</p><p>Final price with tax: <strong>"+fmt(final)+"</strong></p>":"")+
  "<p>Formula: "+fmt(price)+" − "+pct+"% = "+fmt(sale)+"</p>";
 $("#status").textContent="Calculated in your browser.";window.IWT.done()}
$("#run").onclick=run;run();
})();
