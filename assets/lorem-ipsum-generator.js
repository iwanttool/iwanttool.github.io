(function(){"use strict";
var WORDS=("lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor "+
"incididunt ut labore et dolore magna aliqua enim ad minim veniam quis nostrud exercitation "+
"ullamco laboris nisi aliquip ex ea commodo consequat duis aute irure in reprehenderit "+
"voluptate velit esse cillum fugiat nulla pariatur excepteur sint occaecat cupidatat non "+
"proident sunt culpa qui officia deserunt mollit anim id est laborum perspiciatis unde omnis "+
"iste natus error voluptatem accusantium doloremque laudantium totam rem aperiam eaque ipsa "+
"quae ab illo inventore veritatis quasi architecto beatae vitae dicta explicabo nemo enim "+
"ipsam voluptatem quia voluptas aspernatur odit aut fugit consequuntur magni dolores eos "+
"ratione sequi nesciunt neque porro quisquam numquam eius modi tempora incidunt magnam "+
"quaerat voluptatem minima veniam exercitationem ullam corporis suscipit laboriosam nisi "+
"aliquid consequatur autem vel eum iure reprehenderit voluptate velit esse quam nihil "+
"molestiae illum fugiat quo voluptas nulla pariatur at vero eos accusamus iusto odio "+
"dignissimos ducimus blanditiis praesentium voluptatum deleniti atque corrupti quos dolores "+
"quas molestias excepturi occaecati cupiditate provident similique mollitia animi dolorum "+
"fuga harum quidem rerum facilis expedita distinctio nam libero tempore cum soluta nobis "+
"eligendi optio cumque impedit minus quod maxime placeat facere possimus omnis assumenda "+
"repellendus temporibus quibusdam officiis debitis necessitatibus saepe eveniet voluptates "+
"repudiandae sint molestiae non recusandae itaque earum hic tenetur sapiente delectus "+
"reiciendis voluptatibus maiores alias consequatur perferendis doloribus asperiores repellat")
 .split(" ");
var OPENING="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
function rnd(n){return Math.floor(Math.random()*n)}
function sentence(){
 var n=5+rnd(11),w=[];
 for(var i=0;i<n;i++)w.push(WORDS[rnd(WORDS.length)]);
 var s=w.join(" ");
 if(n>8&&Math.random()<0.6){
  var at=3+rnd(n-5);s=w.slice(0,at).join(" ")+", "+w.slice(at).join(" ");
 }
 return s.charAt(0).toUpperCase()+s.slice(1)+".";
}
function generate(type,count,startClassic,html){
 count=Math.max(1,Math.min(100,Math.floor(count)||1));
 var paras=[],i,j;
 if(type==="words"){
  var w=[];
  if(startClassic)w="Lorem ipsum dolor sit amet consectetur adipiscing elit".split(" ");
  while(w.length<count)w.push(WORDS[rnd(WORDS.length)]);
  w=w.slice(0,count);
  var line=w.join(" ");
  line=line.charAt(0).toUpperCase()+line.slice(1);
  paras=[line];
 }else if(type==="sentences"){
  var s=[];
  for(i=0;i<count;i++)s.push(sentence());
  if(startClassic)s[0]=OPENING;
  paras=[s.join(" ")];
 }else{
  for(i=0;i<count;i++){
   var n=3+rnd(5),ss=[];
   for(j=0;j<n;j++)ss.push(sentence());
   paras.push(ss.join(" "));
  }
  if(startClassic)
   paras[0]=OPENING+" "+paras[0].split(". ").slice(1).join(". ");
 }
 if(html)return paras.map(function(p){return "<p>"+p+"</p>"}).join("\n");
 return paras.join("\n\n");
}
if(typeof module!=="undefined"&&module.exports){
 module.exports={generate:generate,WORDS:WORDS};return}
var $=window.IWT.$;function t(k){return window.IWT.t(k)}
function run(){
 $("#output").value=generate($("#loremType").value,
  Number($("#loremCount").value),$("#loremStart").checked,$("#loremHtml").checked);
 $("#status").textContent=t("lorem_done");window.IWT.done();
}
$("#run").onclick=run;
$("#copy").onclick=function(){
 var o=$("#output");if(!o.value)run();
 function fallback(){o.focus();o.select();var ok=false;
  try{ok=document.execCommand("copy")}catch(e){}
  $("#status").textContent=ok?t("lorem_copied"):t("lorem_copy_fail")}
 if(navigator.clipboard&&navigator.clipboard.writeText){
  navigator.clipboard.writeText(o.value)
   .then(function(){$("#status").textContent=t("lorem_copied")},fallback);
 }else fallback();
};
run();
})();
