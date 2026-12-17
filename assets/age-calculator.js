(function(){"use strict";var $=window.IWT.$;
function pad(n){return (n<10?"0":"")+n}
var today=new Date();$("#on").value=today.getFullYear()+"-"+pad(today.getMonth()+1)+"-"+pad(today.getDate());
function run(){var dobV=$("#dob").value,onV=$("#on").value;
 if(!dobV){$("#status").textContent="Enter your date of birth.";return}
 var dob=new Date(dobV+"T00:00:00"),on=new Date((onV||dobV)+"T00:00:00");
 if(on<dob){$("#status").textContent="Age date is before date of birth.";return}
 var y=on.getFullYear()-dob.getFullYear(),m=on.getMonth()-dob.getMonth(),d=on.getDate()-dob.getDate();
 if(d<0){m--;var prev=new Date(on.getFullYear(),on.getMonth(),0);d+=prev.getDate()}
 if(m<0){y--;m+=12}
 var totalDays=Math.round((on-dob)/86400000);
 var next=new Date(on.getFullYear(),dob.getMonth(),dob.getDate());
 if(next<=on)next=new Date(on.getFullYear()+1,dob.getMonth(),dob.getDate());
 var toNext=Math.round((next-on)/86400000);
 $("#result").innerHTML="<p style='font-size:22px'>Age: <strong id='ageOut'>"+y+" years, "+m+" months, "+d+" days</strong></p>"+
 "<table><tr><td>Total days lived</td><td><strong>"+totalDays.toLocaleString()+"</strong></td></tr>"+
 "<tr><td>Total months</td><td><strong>"+(y*12+m)+"</strong></td></tr>"+
 "<tr><td>Next birthday in</td><td><strong>"+toNext+" days</strong></td></tr></table>";
 $("#status").textContent="Calculated in your browser.";window.IWT.done()}
$("#run").onclick=run;
})();
