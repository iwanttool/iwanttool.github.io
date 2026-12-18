(function(){"use strict";var $=window.IWT.$;
var UNITS={
length:{mm:["Millimetre (mm)",0.001],cm:["Centimetre (cm)",0.01],m:["Metre (m)",1],km:["Kilometre (km)",1000],inch:["Inch (in)",0.0254],ft:["Foot (ft)",0.3048],yd:["Yard (yd)",0.9144],mile:["Mile (mi)",1609.344]},
weight:{g:["Gram (g)",0.001],kg:["Kilogram (kg)",1],tonne:["Tonne (t)",1000],lb:["Pound (lb)",0.45359237],oz:["Ounce (oz)",0.028349523125]},
temp:{c:["Celsius (°C)",1],f:["Fahrenheit (°F)",1],k:["Kelvin (K)",1]},
area:{sqm:["Square metre (m²)",1],sqft:["Square foot (ft²)",0.09290304],acre:["Acre",4046.8564224],hectare:["Hectare (ha)",10000],katha:["Katha (BD, ≈720 ft²)",66.8901888],shotangsho:["Shotangsho (BD, ≈435.6 ft²)",40.468564224]}};
function fill(sel,cat,keep){var old=keep?sel.value:null;sel.innerHTML="";
 Object.keys(UNITS[cat]).forEach(function(k){var o=document.createElement("option");
  o.value=k;o.textContent=UNITS[cat][k][0];sel.appendChild(o)});
 if(old&&UNITS[cat][old])sel.value=old}
function fmt(n){if(!isFinite(n))return"—";
 if(n!==0&&(Math.abs(n)<0.0001||Math.abs(n)>=1e12))return n.toExponential(6);
 return (Math.round(n*1e8)/1e8).toLocaleString(undefined,{maximumFractionDigits:8})}
function convert(){var cat=$("#category").value,from=$("#from").value,to=$("#to").value;
 var v=parseFloat($("#value").value);
 if(isNaN(v)){$("#status").textContent="Enter a value.";$("#result").innerHTML="";return}
 var out,formula;
 if(cat==="temp"){var c=from==="c"?v:from==="f"?(v-32)*5/9:v-273.15;
  out=to==="c"?c:to==="f"?c*9/5+32:c+273.15;
  formula="°C = (°F − 32) × 5/9 · K = °C + 273.15";
 }else{var base=v*UNITS[cat][from][1];out=base/UNITS[cat][to][1];
  formula="1 "+UNITS[cat][from][0]+" = "+fmt(UNITS[cat][from][1]/UNITS[cat][to][1])+" "+UNITS[cat][to][0]}
 $("#result").innerHTML="<p style='font-size:22px'>"+fmt(v)+" "+UNITS[cat][from][0]+" = <strong id='ucOut'>"+fmt(out)+" "+UNITS[cat][to][0]+"</strong></p><p>"+formula+"</p>";
 $("#status").textContent="Converted in your browser."}
function setup(){var cat=$("#category").value;
 fill($("#from"),cat);fill($("#to"),cat);
 var keys=Object.keys(UNITS[cat]);
 $("#from").value=cat==="length"?"cm":cat==="weight"?"kg":cat==="temp"?"c":"sqft";
 $("#to").value=cat==="length"?"inch":cat==="weight"?"lb":cat==="temp"?"f":"katha";
 convert()}
$("#category").addEventListener("change",setup);
["value","from","to"].forEach(function(id){$("#"+id).addEventListener("input",convert);$("#"+id).addEventListener("change",convert)});
$("#swap").onclick=function(){var f=$("#from").value;$("#from").value=$("#to").value;$("#to").value=f;convert()};
setup();
})();
