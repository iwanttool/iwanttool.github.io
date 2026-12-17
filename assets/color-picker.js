(function(){"use strict";var $=window.IWT.$;
function hexToRgb(h){h=h.replace("#","");if(h.length===3)h=h.split("").map(function(c){return c+c}).join("");
 var n=parseInt(h,16);return{r:(n>>16)&255,g:(n>>8)&255,b:n&255}}
function rgbToHex(r,g,b){return "#"+[r,g,b].map(function(v){return ("0"+Math.round(Math.max(0,Math.min(255,v))).toString(16)).slice(-2)}).join("")}
function hsl(r,g,b){r/=255;g/=255;b/=255;var mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,h=0,s=0;
 if(mx!==mn){var d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);
  if(mx===r)h=(g-b)/d+(g<b?6:0);else if(mx===g)h=(b-r)/d+2;else h=(r-g)/d+4;h*=60}
 return{h:Math.round(h),s:Math.round(s*100),l:Math.round(l*100)}}
function shade(rgb,f){return rgbToHex(rgb.r*f,rgb.g*f,rgb.b*f)}
function tint(rgb,f){return rgbToHex(rgb.r+(255-rgb.r)*f,rgb.g+(255-rgb.g)*f,rgb.b+(255-rgb.b)*f)}
function show(hex){var rgb=hexToRgb(hex),hs=hsl(rgb.r,rgb.g,rgb.b);
 $("#color").value=hex;$("#hex").value=hex;
 $("#result").innerHTML="<p style='font-size:20px'><span style='display:inline-block;width:34px;height:34px;border-radius:9px;vertical-align:middle;background:"+hex+";border:1px solid var(--border)'></span> <strong id='cpOut'>"+hex.toUpperCase()+"</strong></p>"+
 "<table><tr><td>HEX</td><td><strong>"+hex.toUpperCase()+"</strong></td></tr>"+
 "<tr><td>RGB</td><td><strong>rgb("+rgb.r+", "+rgb.g+", "+rgb.b+")</strong></td></tr>"+
 "<tr><td>HSL</td><td><strong>hsl("+hs.h+", "+hs.s+"%, "+hs.l+"%)</strong></td></tr></table>";
 var shades=[tint(rgb,0.8),tint(rgb,0.6),tint(rgb,0.4),tint(rgb,0.2),hex,shade(rgb,0.8),shade(rgb,0.6),shade(rgb,0.4)];
 $("#swatches").innerHTML=shades.map(function(s){
  return "<button class='swatch' data-hex='"+s+"' title='"+s+"' style='width:52px;height:52px;border-radius:12px;border:1px solid var(--border);cursor:pointer;background:"+s+"'></button>"}).join("");
 Array.prototype.forEach.call(document.querySelectorAll(".swatch"),function(b){
  b.onclick=function(){show(b.getAttribute("data-hex"))}})}
$("#color").addEventListener("input",function(){show($("#color").value)});
$("#hex").addEventListener("change",function(){var v=$("#hex").value.trim();
 if(v[0]!=="#")v="#"+v;
 if(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v))show(v.toLowerCase());
 else $("#status").textContent="Enter a HEX code like #16a34a."});
$("#copy").onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText($("#hex").value.toUpperCase());
 $("#status").textContent="Copied "+$("#hex").value.toUpperCase()+".";window.IWT.done()};
show("#16a34a");
})();
