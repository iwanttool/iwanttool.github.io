(function(){"use strict";
function checkDigit(digits,weights){
 var sum=0;
 for(var i=0;i<digits.length;i++)sum+=Number(digits[i])*weights[i%weights.length];
 return String((10-(sum%10))%10);
}
function validateBarcode(format,value){
 var v=String(value||"").trim();
 if(!v)return{ok:false,error:"empty"};
 if(format==="EAN13"){
  if(!/^\d{12,13}$/.test(v))return{ok:false,error:"ean"};
  var eanCheck=checkDigit(v.slice(0,12),[1,3]);
  if(v.length===13&&v[12]!==eanCheck)return{ok:false,error:"ean"};
  return{ok:true,value:v.length===12?v+eanCheck:v};
 }
 if(format==="UPC"){
  if(!/^\d{11,12}$/.test(v))return{ok:false,error:"upc"};
  var upcCheck=checkDigit(v.slice(0,11),[3,1]);
  if(v.length===12&&v[11]!==upcCheck)return{ok:false,error:"upc"};
  return{ok:true,value:v.length===11?v+upcCheck:v};
 }
 if(format==="CODE39"){
  var up=v.toUpperCase();
  if(!/^[A-Z0-9 .$\/+%-]+$/.test(up))return{ok:false,error:"code39"};
  return{ok:true,value:up};
 }
 /* CODE128 */
 if(!/^[\x20-\x7E]+$/.test(v))return{ok:false,error:"code128"};
 return{ok:true,value:v};
}
if(typeof module!=="undefined"&&module.exports){
 module.exports={validateBarcode:validateBarcode};return}
var $=window.IWT.$;
function t(k,fb){var v=window.IWT.t(k);return v===k?fb:v}
var ERR={
 empty:["bc_err_empty","Type the barcode text or number first."],
 ean:["bc_err_ean","EAN13 needs exactly 12 digits, or 13 digits with the correct check digit. Letters are not allowed."],
 upc:["bc_err_upc","UPC needs exactly 11 digits, or 12 digits with the correct check digit. Letters are not allowed."],
 code39:["bc_err_39","CODE39 allows only A–Z, 0–9, space and - . $ / + %. Lowercase letters are converted to uppercase."],
 code128:["bc_err_128","CODE128 here accepts printable ASCII characters only. Remove emoji or non-English letters."]
};
var current=null;
function loadLib(){return new Promise(function(res,rej){
 if(window.JsBarcode)return res();
 var s=document.createElement("script");
 s.src="https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js";
 s.onload=res;s.onerror=function(){rej(new Error("lib"))};
 document.head.appendChild(s)})}
function options(){
 var h=parseInt($("#bcHeight").value,10),w=parseFloat($("#bcWidth").value);
 return{format:$("#bcFormat").value,
  height:isNaN(h)?100:Math.min(400,Math.max(20,h)),
  width:isNaN(w)?2:Math.min(6,Math.max(1,w)),
  displayValue:$("#bcShow").checked,
  background:"#ffffff",lineColor:"#111111",margin:12};
}
async function make(){
 var r=validateBarcode($("#bcFormat").value,$("#bcText").value);
 if(!r.ok){current=null;$("#result").style.display="none";
  var e=ERR[r.error];$("#status").textContent=t(e[0],e[1]);return null}
 try{await loadLib()}catch(err){
  $("#status").textContent=t("bc_err_lib","Barcode library could not load. Check your internet and try again.");
  return null}
 var o=options();
 try{
  JsBarcode("#barcode",r.value,o);
 }catch(err){
  current=null;$("#result").style.display="none";
  var e2=ERR[$("#bcFormat").value==="EAN13"?"ean":
   $("#bcFormat").value==="UPC"?"upc":
   $("#bcFormat").value==="CODE39"?"code39":"code128"];
  $("#status").textContent=t(e2[0],e2[1]);return null;
 }
 current={value:r.value,options:o};
 $("#result").style.display="block";
 $("#status").textContent=t("bc_done","Barcode created. Download PNG or SVG, then test-scan the printed copy.");
 window.IWT.done();return current;
}
function download(href,name){
 var a=document.createElement("a");a.href=href;a.download=name;
 document.body.appendChild(a);a.click();a.remove();
}
async function dlPng(){
 if(!current&&!(await make()))return;
 var c=document.createElement("canvas");
 try{JsBarcode(c,current.value,current.options)}catch(e){return}
 download(c.toDataURL("image/png"),"iwanttool-barcode.png");
}
async function dlSvg(){
 if(!current&&!(await make()))return;
 var svg=$("#barcode").cloneNode(true);
 svg.setAttribute("xmlns","http://www.w3.org/2000/svg");
 var blob=new Blob([new XMLSerializer().serializeToString(svg)],
  {type:"image/svg+xml"});
 var url=URL.createObjectURL(blob);
 download(url,"iwanttool-barcode.svg");
 setTimeout(function(){URL.revokeObjectURL(url)},2000);
}
$("#run").onclick=make;
$("#dlPng").onclick=dlPng;
$("#dlSvg").onclick=dlSvg;
})();
