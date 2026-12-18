(function(){"use strict";var $=window.IWT.$;
function randInt(min,max){var range=max-min+1;
 var limit=Math.floor(4294967296/range)*range,buf=new Uint32Array(1),x;
 do{crypto.getRandomValues(buf);x=buf[0]}while(x>=limit);
 return min+(x%range)}
function run(){var min=parseInt($("#min").value,10),max=parseInt($("#max").value,10),
 count=parseInt($("#count").value,10),unique=$("#unique").checked;
 if(isNaN(min)||isNaN(max)||isNaN(count)||count<1){$("#status").textContent="Enter valid minimum, maximum and count.";return}
 if(min>max){var t=min;min=max;max=t}
 count=Math.min(count,1000);
 if(unique&&count>max-min+1){$("#status").textContent="No repeats needs count no larger than the range ("+(max-min+1)+").";return}
 var out=[],seen={};
 while(out.length<count){var n=randInt(min,max);
  if(unique){if(seen[n])continue;seen[n]=1}
  out.push(n)}
 $("#result").innerHTML="<p style='font-size:26px'><strong id='rnOut'>"+out.join(", ")+"</strong></p>"+
  "<p>"+count+" number(s) between "+min+" and "+max+(unique?", no repeats":"")+".</p>";
 $("#status").textContent="Generated in your browser.";window.IWT.done()}
$("#run").onclick=run;
})();
