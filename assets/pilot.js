(function(){"use strict";
var btns=document.querySelectorAll(".preset-switch");
function setPreset(b){
  btns.forEach(function(x){x.classList.toggle("active",x===b);x.setAttribute("aria-pressed",x===b?"true":"false")});
  var kb=document.getElementById("targetKb"),w=document.getElementById("width"),h=document.getElementById("height");
  if(kb&&b.getAttribute("data-kb")){kb.value=b.getAttribute("data-kb");kb.dataset.min=b.getAttribute("data-min")||""}
  if(w)w.value=b.getAttribute("data-w")||"";
  if(h)h.value=b.getAttribute("data-h")||"";
  var st=document.getElementById("status");
  if(st)st.textContent=b.getAttribute("data-note")||"";
}
btns.forEach(function(b){b.addEventListener("click",function(){setPreset(b)})});
})();
