/*!
 * Cross-Browser Split 1.1.1
 * Copyright 2007-2012 Steven Levithan <stevenlevithan.com>
 * Available under the MIT License
 * ECMAScript compliant, uniform cross-browser split method
 */
;var split;split=split||function(b){var d=String.prototype.split,c=/()??/.exec("")[1]===b,a;a=function(m,j,i){if(Object.prototype.toString.call(j)!=="[object RegExp]"){return d.call(m,j,i)}var g=[],h=(j.ignoreCase?"i":"")+(j.multiline?"m":"")+(j.extended?"x":"")+(j.sticky?"y":""),e=0,j=new RegExp(j.source,h+"g"),f,k,l,n;m+="";if(!c){f=new RegExp("^"+j.source+"$(?!\\s)",h)}i=i===b?-1>>>0:i>>>0;while(k=j.exec(m)){l=k.index+k[0].length;if(l>e){g.push(m.slice(e,k.index));if(!c&&k.length>1){k[0].replace(f,function(){for(var o=1;o<arguments.length-2;o++){if(arguments[o]===b){k[o]=b}}})}if(k.length>1&&k.index<m.length){Array.prototype.push.apply(g,k.slice(1))}n=k[0].length;e=l;if(g.length>=i){break}}if(j.lastIndex===k.index){j.lastIndex++}}if(e===m.length){if(n||!j.test("")){g.push("")}}else{g.push(m.slice(e))}return g.length>i?g.slice(0,i):g};String.prototype.split=function(f,e){return a(this,f,e)};return a}();