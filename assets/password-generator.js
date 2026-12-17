(function(){"use strict";var $=window.IWT.$;
function pick(set){var a=new Uint32Array(1);crypto.getRandomValues(a);return set[a[0]%set.length]}
function run(){var len=Math.min(64,Math.max(8,parseInt($("#len").value)||16));
 var sets=[];if($("#upper").checked)sets.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
 if($("#lower").checked)sets.push("abcdefghijkmnpqrstuvwxyz");
 if($("#nums").checked)sets.push("23456789");
 if($("#syms").checked)sets.push("!@#$%^&*()-_=+[]{}?");
 if(!sets.length){$("#status").textContent="Choose at least one character type.";return}
 var all=sets.join(""),chars=sets.map(pick);
 while(chars.length<len)chars.push(pick(all));
 for(var i=chars.length-1;i>0;i--){var a=new Uint32Array(1);crypto.getRandomValues(a);
  var j=a[0]%(i+1),t=chars[i];chars[i]=chars[j];chars[j]=t}
 var pw=chars.join("");
 var strength=len>=20&&sets.length>=3?"Strong":len>=14?"Good":"Okay — longer is safer";
 $("#result").innerHTML="<p style='font-size:20px;word-break:break-all'><strong id='pw'></strong></p>"+
  "<p>Strength: <strong>"+strength+"</strong> · "+len+" characters</p>"+
  "<p><button class='btn' id='copy'>Copy password</button></p>";
 $("#pw").textContent=pw;
 $("#copy").onclick=function(){navigator.clipboard&&navigator.clipboard.writeText(pw);
  $("#status").textContent="Copied."};
 $("#status").textContent="Generated in your browser. It is never sent anywhere.";
 window.IWT.done()}
$("#make").onclick=run;run();
})();
