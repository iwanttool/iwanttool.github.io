(function(){"use strict";var $=window.IWT.$;
function slugify(s){return s.normalize("NFD").replace(/[\u0300-\u036f]/g,"")
 .toLowerCase().replace(/&/g," and ").replace(/['’]/g,"")
 .replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").replace(/-{2,}/g,"-")}
function run(){var slug=slugify($("#text").value);
 if(!slug){$("#status").textContent="Type a title in English or Roman letters to make a slug.";
  $("#result").innerHTML="";return}
 $("#output").value=slug;
 $("#result").innerHTML="<p style='font-size:20px'><strong id='slOut'>"+slug+"</strong></p><p>"+slug.length+" characters.</p>";
 $("#status").textContent="Slug created in your browser.";window.IWT.done()}
$("#run").onclick=run;
$("#text").addEventListener("input",function(){var slug=slugify(this.value);
 $("#output").value=slug});
$("#copy").onclick=function(){var t=$("#output");t.select();
 if(navigator.clipboard)navigator.clipboard.writeText(t.value);
 else document.execCommand("copy");
 $("#status").textContent="Copied."};
run();
})();
