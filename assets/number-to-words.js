(function(){"use strict";var $=window.IWT.$;
function t(k){return window.IWT.t(k)}
var ONES=["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten",
 "Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen"];
var TENS=["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
function under100(n){
 if(n<20)return ONES[n];
 return TENS[Math.floor(n/10)]+(n%10?"-"+ONES[n%10]:"");
}
function under1000(n){
 var h=Math.floor(n/100),r=n%100;
 return (h?ONES[h]+" Hundred"+(r?" ":""):"")+(r?under100(r):"");
}
function intlWords(digits){ // groups of 3: thousand, million, billion, trillion
 var scales=["","Thousand","Million","Billion","Trillion"],parts=[],g=0;
 while(digits.length>0){
  var chunk=digits.slice(-3);digits=digits.slice(0,-3);
  var v=parseInt(chunk,10);
  if(v)parts.unshift(under1000(v)+(scales[g]?" "+scales[g]:""));
  g++;
 }
 return parts.join(" ");
}
function indianWords(digits){ // first group 3, then pairs: thousand, lakh, crore, arab, kharab, nil
 var scales=["Thousand","Lakh","Crore","Arab","Kharab","Nil"],parts=[];
 var last=digits.slice(-3);digits=digits.slice(0,-3);
 var v=parseInt(last,10);
 if(v)parts.unshift(under1000(v));
 var g=0;
 while(digits.length>0){
  var chunk=digits.slice(-2);digits=digits.slice(0,-2);
  v=parseInt(chunk,10);
  if(v)parts.unshift(under100(v)+" "+scales[g]);
  g++;
 }
 return parts.join(" ");
}
function convert(raw,system){
 var s=String(raw).trim().replace(/[,\s]/g,"");
 if(!/^-?(\d+(\.\d*)?|\.\d+)$/.test(s))return{err:"ntw_err"};
 var neg=s.charAt(0)==="-";if(neg)s=s.slice(1);
 var dot=s.indexOf("."),intPart=dot<0?s:s.slice(0,dot),decPart=dot<0?"":s.slice(dot+1);
 if(intPart==="")intPart="0";
 intPart=intPart.replace(/^0+(?=\d)/,"");
 if(intPart.length>15||decPart.length>15)return{err:"ntw_too_big"};
 var words=intPart==="0"?"Zero":(system==="indian"?indianWords(intPart):intlWords(intPart));
 if(decPart.length){
  var d=[];for(var i=0;i<decPart.length;i++)d.push(ONES[+decPart.charAt(i)]);
  words+=" point "+d.join(" ");
 }
 if(neg&&!(intPart==="0"&&!/[^0]/.test(decPart)))words="Minus "+words;
 return{words:words};
}
var lastWords="";
function run(){
 var r=convert($("#number").value,$("#system").value);
 if(r.err){$("#status").textContent=t(r.err);$("#result").innerHTML="";lastWords="";return}
 lastWords=r.words;
 $("#result").innerHTML="";
 var p=document.createElement("p");
 p.style.cssText="font-size:22px;line-height:1.45;margin:0";
 var strong=document.createElement("strong");strong.textContent=r.words;
 p.appendChild(strong);$("#result").appendChild(p);
 $("#status").textContent=t("ntw_done");window.IWT.done();
}
$("#run").onclick=run;
$("#number").addEventListener("keydown",function(e){if(e.key==="Enter")run()});
$("#copy").onclick=function(){
 if(!lastWords){$("#status").textContent=t("ntw_copy_first");return}
 function ok(){$("#status").textContent=t("ntw_copied")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(lastWords).then(ok,function(){fallback()});
 }else fallback();
 function fallback(){
  var ta=document.createElement("textarea");ta.value=lastWords;
  document.body.appendChild(ta);ta.select();
  try{document.execCommand("copy");ok()}catch(e){$("#status").textContent=lastWords}
  document.body.removeChild(ta);
 }
};
})();
