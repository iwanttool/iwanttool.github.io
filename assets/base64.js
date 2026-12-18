(function(){"use strict";var $=window.IWT.$;
function encodeText(s){var bytes=new TextEncoder().encode(s),bin="";
 bytes.forEach(function(b){bin+=String.fromCharCode(b)});return btoa(bin)}
function decodeText(s){var bin=atob(s.replace(/\s+/g,"")),bytes=new Uint8Array(bin.length);
 for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
 return new TextDecoder().decode(bytes)}
$("#encode").onclick=function(){try{$("#output").value=encodeText($("#text").value);
 $("#status").textContent="Encoded to Base64.";window.IWT.done()}
 catch(e){$("#status").textContent="Could not encode this text."}};
$("#decode").onclick=function(){try{$("#output").value=decodeText($("#text").value);
 $("#status").textContent="Decoded from Base64.";window.IWT.done()}
 catch(e){$("#status").textContent="Invalid Base64. Check the text and try again."}};
$("#copy").onclick=function(){var t=$("#output");t.select();
 if(navigator.clipboard)navigator.clipboard.writeText(t.value);
 else document.execCommand("copy");
 $("#status").textContent="Copied."};
})();
