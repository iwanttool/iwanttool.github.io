(function(){"use strict";var $=window.IWT.$;
function run(){var h=parseFloat($("#height").value)||0,w=parseFloat($("#weight").value)||0;
 if(h<=0||w<=0){$("#status").textContent="Enter your height and weight.";return}
 var m=h/100,bmi=w/(m*m);
 var cat=bmi<18.5?"Underweight":bmi<25?"Healthy range":bmi<30?"Overweight":"Obese";
 var lo=(18.5*m*m).toFixed(1),hi=(24.9*m*m).toFixed(1);
 $("#result").innerHTML="<p style='font-size:22px'>Your BMI: <strong id='bmiOut'>"+bmi.toFixed(1)+"</strong> — "+cat+"</p>"+
 "<table><tr><td>Healthy weight for your height</td><td><strong>"+lo+" – "+hi+" kg</strong></td></tr></table>"+
 "<p class='privacy'>BMI is a screening guide, not a medical diagnosis.</p>";
 $("#status").textContent="Calculated in your browser.";window.IWT.done()}
$("#run").onclick=run;run();
})();
