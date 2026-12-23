(function(){"use strict";var $=window.IWT.$;var file=null,pages=null;
function loadLib(){return new Promise(function(res,rej){if(window.pdfjsLib)return res();
 var s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
 s.onload=function(){pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";res()};
 s.onerror=function(){rej(new Error("Library could not load. Check your internet and try again."))};
 document.head.appendChild(s)})}
function load(f){file=f;pages=null;$("#status").textContent="Selected: "+f.name+" · "+window.IWT.fmt(f.size)}
/* Group pdf.js text items into lines by rounded y, sort each line by x. */
function itemsToLines(items){
 var pts=items.filter(function(it){return it.str&&it.str.trim()})
  .map(function(it){return{x:it.transform[4],y:it.transform[5],s:it.str}})
  .sort(function(a,b){return b.y-a.y});
 var rows=[];
 pts.forEach(function(p){
  var row=rows[rows.length-1];
  if(!row||Math.abs(row.y-p.y)>2){row={y:p.y,items:[]};rows.push(row)} /* 2pt tolerance */
  row.items.push(p)});
 return rows.map(function(row){
  return row.items.sort(function(a,b){return a.x-b.x}).map(function(p){return p.s}).join(" ")
   .replace(/\s+/g," ").trim()}).filter(Boolean)}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
function currentPages(){
 /* Downloads use the (possibly edited) preview text, split on the page markers. */
 var t=$("#output").value;
 if(!t.trim())return pages||[];
 return t.split(/\n*----- Page \d+ -----\n*/).map(function(p){return p.trim()}).filter(function(p,i,a){return p||a.length===1})}
function download(name,blob){var a=document.createElement("a");a.href=URL.createObjectURL(blob);
 a.download=name;document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(a.href)},4000)}
async function run(){if(!file){$("#status").textContent="Choose a PDF first.";return}
 $("#status").textContent="Reading pages in your browser…";$("#result").innerHTML="";
 try{await loadLib();var data=await file.arrayBuffer();
  var pdf=await pdfjsLib.getDocument({data:data}).promise;
  pages=[];
  for(var i=1;i<=pdf.numPages;i++){
   $("#status").textContent="Reading page "+i+" of "+pdf.numPages+"…";
   var page=await pdf.getPage(i);
   var tc=await page.getTextContent();
   pages.push(itemsToLines(tc.items).join("\n"))}
  var total=pages.join("").replace(/\s/g,"").length;
  $("#output").value=pages.map(function(p,i){return "----- Page "+(i+1)+" -----\n"+p}).join("\n\n");
  if(!total){
   $("#result").innerHTML="<p><strong>No text found in this PDF.</strong> It is probably scanned (page images, not text), so there is nothing to extract. "+
    "Convert the pages with <a href='../pdf-to-jpg/'>PDF to JPG</a>, then read them with our <a href='../image-to-text/'>Image to Text OCR tool</a>.</p>";
   $("#status").textContent="No extractable text — this looks like a scanned PDF."}
  else{
   $("#result").innerHTML="<p><strong>"+pdf.numPages+" page(s)</strong> read. Text only — layout, images and tables are not preserved. Check the preview, then download.</p>";
   $("#status").textContent="Done.";window.IWT.done()}
 }catch(e){$("#status").textContent=(e&&e.message)||"This PDF could not be read. It may be password-protected or damaged."}}
var drop=$("#drop"),input=$("#file");
drop.onclick=function(){input.click()};
input.onchange=function(){if(input.files[0])load(input.files[0])};
["dragover","dragleave","drop"].forEach(function(ev){drop.addEventListener(ev,function(e){e.preventDefault();
 drop.classList.toggle("drag",ev==="dragover");
 if(ev==="drop"&&e.dataTransfer.files[0])load(e.dataTransfer.files[0])})});
$("#run").onclick=run;
$("#dlDoc").onclick=function(){var ps=currentPages();
 if(!ps.length||!ps.join("").trim()){$("#status").textContent="Convert a PDF with text first.";return}
 var body=ps.map(function(p,i){
  var paras=p.split(/\n+/).filter(Boolean).map(function(l){return "<p>"+esc(l)+"</p>"}).join("");
  return "<div"+(i<ps.length-1?" style='page-break-after:always'":"")+">"+(paras||"<p></p>")+"</div>"}).join("");
 var doc="<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' "+
  "xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Converted with IWantTool</title>"+
  "<style>body{font-family:Calibri,Arial,sans-serif;font-size:12pt;line-height:1.5}p{margin:0 0 8pt}</style></head><body>"+
  body+"</body></html>";
 download("iwanttool-pdf-to-word.doc",new Blob(["\ufeff"+doc],{type:"application/msword"}));
 $("#status").textContent="Downloaded .doc file."};
$("#dlTxt").onclick=function(){var ps=currentPages();
 if(!ps.length||!ps.join("").trim()){$("#status").textContent="Convert a PDF with text first.";return}
 download("iwanttool-pdf-to-word.txt",new Blob([ps.join("\n\f\n")],{type:"text/plain;charset=utf-8"}));
 $("#status").textContent="Downloaded .txt file."};
})();
