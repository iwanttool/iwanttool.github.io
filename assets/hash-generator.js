(function(){"use strict";
/* MD5 (RFC 1321) — compact own implementation, works on bytes. */
function md5hex(bytes){
 var S=[7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,
        5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,
        4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,
        6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
 var K=[];for(var i=0;i<64;i++)K[i]=Math.floor(Math.abs(Math.sin(i+1))*4294967296);
 var origLen=bytes.length;
 var total=((origLen+9+63)>>6)<<6;
 var msg=new Uint8Array(total);msg.set(bytes);msg[origLen]=0x80;
 var dv=new DataView(msg.buffer);
 dv.setUint32(total-8,(origLen<<3)>>>0,true);
 dv.setUint32(total-4,Math.floor(origLen/536870912),true);
 var a0=0x67452301,b0=0xefcdab89,c0=0x98badcfe,d0=0x10325476;
 function rot(x,c){return (x<<c)|(x>>>(32-c))}
 for(var off=0;off<total;off+=64){
  var M=[];for(i=0;i<16;i++)M[i]=dv.getUint32(off+i*4,true);
  var A=a0,B=b0,C=c0,D=d0;
  for(i=0;i<64;i++){
   var F,g;
   if(i<16){F=(B&C)|(~B&D);g=i}
   else if(i<32){F=(D&B)|(~D&C);g=(5*i+1)%16}
   else if(i<48){F=B^C^D;g=(3*i+5)%16}
   else{F=C^(B|~D);g=(7*i)%16}
   F=(F+A+K[i]+M[g])|0;
   A=D;D=C;C=B;
   B=(B+rot(F,S[i]))|0;
  }
  a0=(a0+A)|0;b0=(b0+B)|0;c0=(c0+C)|0;d0=(d0+D)|0;
 }
 return [a0,b0,c0,d0].map(function(n){
  var s="";for(var j=0;j<4;j++)
   s+=("0"+((n>>>(j*8))&255).toString(16)).slice(-2);
  return s}).join("");
}
function bufToHex(buf){
 return Array.prototype.map.call(new Uint8Array(buf),function(b){
  return ("0"+b.toString(16)).slice(-2)}).join("");
}
function shaHex(algo,bytes){
 return crypto.subtle.digest(algo,bytes).then(bufToHex);
}
function hashAll(bytes){
 return Promise.all([
  Promise.resolve(md5hex(bytes)),
  shaHex("SHA-1",bytes),shaHex("SHA-256",bytes),
  shaHex("SHA-384",bytes),shaHex("SHA-512",bytes)
 ]).then(function(r){
  return {md5:r[0],sha1:r[1],sha256:r[2],sha384:r[3],sha512:r[4]}});
}
if(typeof module!=="undefined"&&module.exports){
 module.exports={md5hex:md5hex,hashAll:hashAll};return}
var $=window.IWT.$;function t(k){return window.IWT.t(k)}
var NAMES={md5:"MD5",sha1:"SHA-1",sha256:"SHA-256",sha384:"SHA-384",sha512:"SHA-512"};
var seq=0;
function show(h){
 Object.keys(NAMES).forEach(function(k){
  document.getElementById("hash-"+k).textContent=h[k]});
}
function hashText(){
 var my=++seq;
 var bytes=new TextEncoder().encode($("#hashText").value);
 hashAll(bytes).then(function(h){if(my===seq)show(h)});
}
var timer=null;
$("#hashText").addEventListener("input",function(){
 clearTimeout(timer);timer=setTimeout(hashText,120)});
$("#hashFile").addEventListener("change",function(){
 var f=this.files&&this.files[0];if(!f)return;
 var my=++seq;
 $("#status").textContent=t("hash_hashing");
 f.arrayBuffer().then(function(buf){
  return hashAll(new Uint8Array(buf));
 }).then(function(h){
  if(my!==seq)return;
  show(h);
  $("#status").textContent=t("hash_file_done")
   .replace("{name}",f.name).replace("{size}",window.IWT.fmt(f.size));
  window.IWT.done();
 }).catch(function(){
  if(my===seq)$("#status").textContent=t("hash_copy_fail")});
});
Array.prototype.forEach.call(
 document.querySelectorAll("[data-copy-hash]"),function(btn){
 btn.onclick=function(){
  var algo=btn.getAttribute("data-copy-hash");
  var val=document.getElementById("hash-"+algo).textContent;
  function ok(){$("#status").textContent=
   t("hash_copied").replace("{algo}",NAMES[algo])}
  function fallback(){
   var ta=document.createElement("textarea");
   ta.value=val;document.body.appendChild(ta);
   ta.select();var done=false;
   try{done=document.execCommand("copy")}catch(e){}
   document.body.removeChild(ta);
   if(done)ok();else $("#status").textContent=t("hash_copy_fail");
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
   navigator.clipboard.writeText(val).then(ok,fallback);
  }else fallback();
 };
});
hashText();
})();
