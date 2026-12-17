(function(){"use strict";var $=window.IWT.$,$$=window.IWT.$$;
var small={a:1,an:1,the:1,and:1,or:1,but:1,of:1,in:1,on:1,at:1,to:1,for:1,with:1,by:1};
function convert(kind){var t=$("#text").value,out=t;
 if(kind==="upper")out=t.toUpperCase();
 else if(kind==="lower")out=t.toLowerCase();
 else if(kind==="capital")out=t.toLowerCase().replace(/(^|\s)(\S)/g,function(m,s,c){return s+c.toUpperCase()});
 else if(kind==="title"){var words=t.toLowerCase().split(/(\s+)/);
  out=words.map(function(w,i){if(!w.trim())return w;
   if(i>0&&i<words.length-1&&small[w])return w;
   return w.charAt(0).toUpperCase()+w.slice(1)}).join("")}
 else if(kind==="sentence")out=t.toLowerCase().replace(/(^\s*\S|[.!?]\s+\S)/g,function(m){return m.toUpperCase()});
 $("#text").value=out;
 $("#result").innerHTML="<p>Converted. <strong>"+out.length+"</strong> characters.</p>";
 $("#status").textContent="Converted in your browser.";window.IWT.done()}
$$("[data-case]").forEach(function(b){b.onclick=function(){convert(b.getAttribute("data-case"))}});
$("#copy").onclick=function(){var t=$("#text");t.select();
 if(navigator.clipboard)navigator.clipboard.writeText(t.value);
 $("#status").textContent="Copied."};
})();
