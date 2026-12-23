(function(){"use strict";
function cleanNumber(v){
 var d=String(v||"").replace(/\D/g,"");
 if(d.indexOf("00")===0)d=d.slice(2);
 return d;
}
function buildWa(number,message){
 var d=cleanNumber(number);
 if(!/^[1-9]\d{6,14}$/.test(d))return{ok:false,error:"number"};
 var url="https://wa.me/"+d;
 var m=String(message||"").trim();
 if(m)url+="?text="+encodeURIComponent(m);
 return{ok:true,url:url,number:d};
}
if(typeof module!=="undefined"&&module.exports){module.exports={buildWa:buildWa,cleanNumber:cleanNumber};return}
var $=window.IWT.$;
function t(k,fb){var v=window.IWT.t(k);return v===k?fb:v}
function make(){
 var r=buildWa($("#waNumber").value,$("#waMessage").value);
 if(!r.ok){$("#output").value="";$("#openLink").href="#";
  $("#status").textContent=t("wa_err_num","Enter a valid number with country code, digits only, for example 8801XXXXXXXXX. Do not start with 0.");
  return null}
 $("#output").value=r.url;$("#openLink").href=r.url;
 $("#status").textContent=t("wa_done","Link created. Copy it, or open it once to test.");
 window.IWT.done();return r;
}
function copyOut(){
 var o=$("#output");
 if(!o.value&&!make())return;
 function fallback(){o.focus();o.select();var ok=false;
  try{ok=document.execCommand("copy")}catch(e){}
  $("#status").textContent=ok?t("wa_copied","Link copied.")
   :t("wa_copy_fail","Copy failed. Select the link and copy it manually.")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(o.value).then(function(){
   $("#status").textContent=t("wa_copied","Link copied.")},fallback);
 }else fallback();
}
function loadLib(){return new Promise(function(res,rej){
 if(window.qrcode)return res();
 var s=document.createElement("script");
 s.src="https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js";
 s.onload=res;s.onerror=function(){rej(new Error("qr"))};
 document.head.appendChild(s)})}
async function showQr(){
 var r=make();if(!r)return;
 try{await loadLib();
  var qr=qrcode(0,"M");qr.addData(r.url);qr.make();
  var cell=Math.max(4,Math.floor(512/qr.getModuleCount()));
  var c=document.createElement("canvas");
  c.width=c.height=cell*qr.getModuleCount();
  var x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);
  x.fillStyle="#111";
  for(var row=0;row<qr.getModuleCount();row++)
   for(var col=0;col<qr.getModuleCount();col++)
    if(qr.isDark(row,col))x.fillRect(col*cell,row*cell,cell,cell);
  var dataUrl=c.toDataURL("image/png");
  var box=$("#result");box.style.display="block";
  box.innerHTML="<p style='text-align:center'><img src='"+dataUrl+"' alt='WhatsApp QR code' style='max-width:280px;width:100%'></p>"+
   "<p style='text-align:center'><a class='btn secondary' download='iwanttool-whatsapp-qr.png' href='"+dataUrl+"'>"+
   t("wa_download_qr","Download QR PNG")+"</a></p>";
  $("#status").textContent=t("wa_qr_done","QR code ready. Anyone scanning it opens the same chat.");
 }catch(e){
  $("#status").textContent=t("wa_qr_fail","QR library could not load. Check your internet and try again.");
 }
}
$("#run").onclick=make;
$("#copy").onclick=copyOut;
$("#qrBtn").onclick=showQr;
$("#openLink").onclick=function(e){if(!$("#output").value&&!make())e.preventDefault()};
})();
