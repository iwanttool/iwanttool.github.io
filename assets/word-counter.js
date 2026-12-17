(function(){"use strict";var $=window.IWT.$;
function count(){var t=$("#text").value;
 var words=(t.trim().match(/\S+/g)||[]).length;
 var chars=t.length,charsNo=t.replace(/\s/g,"").length;
 var sentences=(t.match(/[^.!?।]+[.!?।]+/g)||[]).length;
 var paras=t.trim()?t.trim().split(/\n\s*\n/).length:0;
 var mins=words/200,read=mins<1?Math.ceil(mins*60)+" sec":mins.toFixed(1)+" min";
 $("#result").innerHTML="<table><tr><td>Words</td><td><strong id='wcWords'>"+words+"</strong></td></tr>"+
 "<tr><td>Characters (with spaces)</td><td><strong>"+chars+"</strong></td></tr>"+
 "<tr><td>Characters (without spaces)</td><td><strong>"+charsNo+"</strong></td></tr>"+
 "<tr><td>Sentences</td><td><strong>"+sentences+"</strong></td></tr>"+
 "<tr><td>Paragraphs</td><td><strong>"+paras+"</strong></td></tr>"+
 "<tr><td>Reading time</td><td><strong>"+read+"</strong></td></tr></table>"}
$("#text").addEventListener("input",count);
$("#clear").onclick=function(){$("#text").value="";count();$("#text").focus()};
count();
})();
