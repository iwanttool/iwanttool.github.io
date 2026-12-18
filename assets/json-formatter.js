(function(){"use strict";var $=window.IWT.$;
function parse(){try{return{ok:true,val:JSON.parse($("#text").value)}}
 catch(e){return{ok:false,err:e.message}}}
function show(text,msg){$("#output").value=text;$("#status").textContent=msg}
$("#format").onclick=function(){var r=parse();
 if(!r.ok){show("","Invalid JSON: "+r.err);return}
 var ind=parseInt($("#indent").value,10);
 show(JSON.stringify(r.val,null,ind),"Valid JSON, formatted.");window.IWT.done()};
$("#minify").onclick=function(){var r=parse();
 if(!r.ok){show("","Invalid JSON: "+r.err);return}
 var out=JSON.stringify(r.val);
 show(out,"Valid JSON, minified to "+out.length+" characters.");window.IWT.done()};
$("#validate").onclick=function(){var r=parse();
 if(!r.ok){show("","Invalid JSON: "+r.err);return}
 var type=Array.isArray(r.val)?"array":typeof r.val;
 show($("#text").value,"Valid JSON ("+type+").");window.IWT.done()};
$("#copy").onclick=function(){var t=$("#output");t.select();
 if(navigator.clipboard)navigator.clipboard.writeText(t.value);
 else document.execCommand("copy");
 $("#status").textContent="Copied."};
})();
