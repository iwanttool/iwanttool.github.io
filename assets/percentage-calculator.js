(function(){"use strict";var $=window.IWT.$;
function fmt(n){return (Math.round(n*100)/100).toLocaleString()}
function run(){var mode=$("#mode").value,a=parseFloat($("#a").value),b=parseFloat($("#b").value);
 if(isNaN(a)||isNaN(b)){ $("#status").textContent="Enter both X and Y.";return}
 var out,formula;
 if(mode==="of"){out=a/100*b;formula=a+"% of "+b+" = "+a+" ÷ 100 × "+b+" = "+fmt(out)}
 else if(mode==="what"){if(b===0){$("#status").textContent="Y cannot be zero.";return}
  out=a/b*100;formula=a+" ÷ "+b+" × 100 = "+fmt(out)+"%"}
 else{if(a===0){$("#status").textContent="X cannot be zero for percentage change.";return}
  out=(b-a)/a*100;formula="("+b+" − "+a+") ÷ "+a+" × 100 = "+(out>0?"+":"")+fmt(out)+"%"}
 $("#result").innerHTML="<p style='font-size:22px'>Answer: <strong id='pcOut'>"+(mode==="of"?fmt(out):(out>0&&mode==="change"?"+":"")+fmt(out)+"%")+"</strong></p><p>"+formula+"</p>";
 $("#status").textContent="Calculated in your browser.";window.IWT.done()}
$("#run").onclick=run;run();
})();
