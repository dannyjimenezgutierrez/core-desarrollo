Mobile = true;


if (!modularjs.loaded["lib.jquery"]) {
/*! jQuery v2.0.3 | (c) 2005, 2013 jQuery Foundation, Inc. | jquery.org/license
//@ sourceMappingURL=jquery-2.0.3.min.map
*/
(function(e,undefined){var t,n,r=typeof undefined,i=e.location,o=e.document,s=o.documentElement,a=e.jQuery,u=e.$,l={},c=[],p="2.0.3",f=c.concat,h=c.push,d=c.slice,g=c.indexOf,m=l.toString,y=l.hasOwnProperty,v=p.trim,x=function(e,n){return new x.fn.init(e,n,t)},b=/[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source,w=/\S+/g,T=/^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]*))$/,C=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,k=/^-ms-/,N=/-([\da-z])/gi,E=function(e,t){return t.toUpperCase()},S=function(){o.removeEventListener("DOMContentLoaded",S,!1),e.removeEventListener("load",S,!1),x.ready()};x.fn=x.prototype={jquery:p,constructor:x,init:function(e,t,n){var r,i;if(!e)return this;if("string"==typeof e){if(r="<"===e.charAt(0)&&">"===e.charAt(e.length-1)&&e.length>=3?[null,e,null]:T.exec(e),!r||!r[1]&&t)return!t||t.jquery?(t||n).find(e):this.constructor(t).find(e);if(r[1]){if(t=t instanceof x?t[0]:t,x.merge(this,x.parseHTML(r[1],t&&t.nodeType?t.ownerDocument||t:o,!0)),C.test(r[1])&&x.isPlainObject(t))for(r in t)x.isFunction(this[r])?this[r](t[r]):this.attr(r,t[r]);return this}return i=o.getElementById(r[2]),i&&i.parentNode&&(this.length=1,this[0]=i),this.context=o,this.selector=e,this}return e.nodeType?(this.context=this[0]=e,this.length=1,this):x.isFunction(e)?n.ready(e):(e.selector!==undefined&&(this.selector=e.selector,this.context=e.context),x.makeArray(e,this))},selector:"",length:0,toArray:function(){return d.call(this)},get:function(e){return null==e?this.toArray():0>e?this[this.length+e]:this[e]},pushStack:function(e){var t=x.merge(this.constructor(),e);return t.prevObject=this,t.context=this.context,t},each:function(e,t){return x.each(this,e,t)},ready:function(e){return x.ready.promise().done(e),this},slice:function(){return this.pushStack(d.apply(this,arguments))},first:function(){return this.eq(0)},last:function(){return this.eq(-1)},eq:function(e){var t=this.length,n=+e+(0>e?t:0);return this.pushStack(n>=0&&t>n?[this[n]]:[])},map:function(e){return this.pushStack(x.map(this,function(t,n){return e.call(t,n,t)}))},end:function(){return this.prevObject||this.constructor(null)},push:h,sort:[].sort,splice:[].splice},x.fn.init.prototype=x.fn,x.extend=x.fn.extend=function(){var e,t,n,r,i,o,s=arguments[0]||{},a=1,u=arguments.length,l=!1;for("boolean"==typeof s&&(l=s,s=arguments[1]||{},a=2),"object"==typeof s||x.isFunction(s)||(s={}),u===a&&(s=this,--a);u>a;a++)if(null!=(e=arguments[a]))for(t in e)n=s[t],r=e[t],s!==r&&(l&&r&&(x.isPlainObject(r)||(i=x.isArray(r)))?(i?(i=!1,o=n&&x.isArray(n)?n:[]):o=n&&x.isPlainObject(n)?n:{},s[t]=x.extend(l,o,r)):r!==undefined&&(s[t]=r));return s},x.extend({expando:"jQuery"+(p+Math.random()).replace(/\D/g,""),noConflict:function(t){return e.$===x&&(e.$=u),t&&e.jQuery===x&&(e.jQuery=a),x},isReady:!1,readyWait:1,holdReady:function(e){e?x.readyWait++:x.ready(!0)},ready:function(e){(e===!0?--x.readyWait:x.isReady)||(x.isReady=!0,e!==!0&&--x.readyWait>0||(n.resolveWith(o,[x]),x.fn.trigger&&x(o).trigger("ready").off("ready")))},isFunction:function(e){return"function"===x.type(e)},isArray:Array.isArray,isWindow:function(e){return null!=e&&e===e.window},isNumeric:function(e){return!isNaN(parseFloat(e))&&isFinite(e)},type:function(e){return null==e?e+"":"object"==typeof e||"function"==typeof e?l[m.call(e)]||"object":typeof e},isPlainObject:function(e){if("object"!==x.type(e)||e.nodeType||x.isWindow(e))return!1;try{if(e.constructor&&!y.call(e.constructor.prototype,"isPrototypeOf"))return!1}catch(t){return!1}return!0},isEmptyObject:function(e){var t;for(t in e)return!1;return!0},error:function(e){throw Error(e)},parseHTML:function(e,t,n){if(!e||"string"!=typeof e)return null;"boolean"==typeof t&&(n=t,t=!1),t=t||o;var r=C.exec(e),i=!n&&[];return r?[t.createElement(r[1])]:(r=x.buildFragment([e],t,i),i&&x(i).remove(),x.merge([],r.childNodes))},parseJSON:JSON.parse,parseXML:function(e){var t,n;if(!e||"string"!=typeof e)return null;try{n=new DOMParser,t=n.parseFromString(e,"text/xml")}catch(r){t=undefined}return(!t||t.getElementsByTagName("parsererror").length)&&x.error("Invalid XML: "+e),t},noop:function(){},globalEval:function(e){var t,n=eval;e=x.trim(e),e&&(1===e.indexOf("use strict")?(t=o.createElement("script"),t.text=e,o.head.appendChild(t).parentNode.removeChild(t)):n(e))},camelCase:function(e){return e.replace(k,"ms-").replace(N,E)},nodeName:function(e,t){return e.nodeName&&e.nodeName.toLowerCase()===t.toLowerCase()},each:function(e,t,n){var r,i=0,o=e.length,s=j(e);if(n){if(s){for(;o>i;i++)if(r=t.apply(e[i],n),r===!1)break}else for(i in e)if(r=t.apply(e[i],n),r===!1)break}else if(s){for(;o>i;i++)if(r=t.call(e[i],i,e[i]),r===!1)break}else for(i in e)if(r=t.call(e[i],i,e[i]),r===!1)break;return e},trim:function(e){return null==e?"":v.call(e)},makeArray:function(e,t){var n=t||[];return null!=e&&(j(Object(e))?x.merge(n,"string"==typeof e?[e]:e):h.call(n,e)),n},inArray:function(e,t,n){return null==t?-1:g.call(t,e,n)},merge:function(e,t){var n=t.length,r=e.length,i=0;if("number"==typeof n)for(;n>i;i++)e[r++]=t[i];else while(t[i]!==undefined)e[r++]=t[i++];return e.length=r,e},grep:function(e,t,n){var r,i=[],o=0,s=e.length;for(n=!!n;s>o;o++)r=!!t(e[o],o),n!==r&&i.push(e[o]);return i},map:function(e,t,n){var r,i=0,o=e.length,s=j(e),a=[];if(s)for(;o>i;i++)r=t(e[i],i,n),null!=r&&(a[a.length]=r);else for(i in e)r=t(e[i],i,n),null!=r&&(a[a.length]=r);return f.apply([],a)},guid:1,proxy:function(e,t){var n,r,i;return"string"==typeof t&&(n=e[t],t=e,e=n),x.isFunction(e)?(r=d.call(arguments,2),i=function(){return e.apply(t||this,r.concat(d.call(arguments)))},i.guid=e.guid=e.guid||x.guid++,i):undefined},access:function(e,t,n,r,i,o,s){var a=0,u=e.length,l=null==n;if("object"===x.type(n)){i=!0;for(a in n)x.access(e,t,a,n[a],!0,o,s)}else if(r!==undefined&&(i=!0,x.isFunction(r)||(s=!0),l&&(s?(t.call(e,r),t=null):(l=t,t=function(e,t,n){return l.call(x(e),n)})),t))for(;u>a;a++)t(e[a],n,s?r:r.call(e[a],a,t(e[a],n)));return i?e:l?t.call(e):u?t(e[0],n):o},now:Date.now,swap:function(e,t,n,r){var i,o,s={};for(o in t)s[o]=e.style[o],e.style[o]=t[o];i=n.apply(e,r||[]);for(o in t)e.style[o]=s[o];return i}}),x.ready.promise=function(t){return n||(n=x.Deferred(),"complete"===o.readyState?setTimeout(x.ready):(o.addEventListener("DOMContentLoaded",S,!1),e.addEventListener("load",S,!1))),n.promise(t)},x.each("Boolean Number String Function Array Date RegExp Object Error".split(" "),function(e,t){l["[object "+t+"]"]=t.toLowerCase()});function j(e){var t=e.length,n=x.type(e);return x.isWindow(e)?!1:1===e.nodeType&&t?!0:"array"===n||"function"!==n&&(0===t||"number"==typeof t&&t>0&&t-1 in e)}t=x(o),function(e,undefined){var t,n,r,i,o,s,a,u,l,c,p,f,h,d,g,m,y,v="sizzle"+-new Date,b=e.document,w=0,T=0,C=st(),k=st(),N=st(),E=!1,S=function(e,t){return e===t?(E=!0,0):0},j=typeof undefined,D=1<<31,A={}.hasOwnProperty,L=[],q=L.pop,H=L.push,O=L.push,F=L.slice,P=L.indexOf||function(e){var t=0,n=this.length;for(;n>t;t++)if(this[t]===e)return t;return-1},R="checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped",M="[\\x20\\t\\r\\n\\f]",W="(?:\\\\.|[\\w-]|[^\\x00-\\xa0])+",$=W.replace("w","w#"),B="\\["+M+"*("+W+")"+M+"*(?:([*^$|!~]?=)"+M+"*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+$+")|)|)"+M+"*\\]",I=":("+W+")(?:\\(((['\"])((?:\\\\.|[^\\\\])*?)\\3|((?:\\\\.|[^\\\\()[\\]]|"+B.replace(3,8)+")*)|.*)\\)|)",z=RegExp("^"+M+"+|((?:^|[^\\\\])(?:\\\\.)*)"+M+"+$","g"),_=RegExp("^"+M+"*,"+M+"*"),X=RegExp("^"+M+"*([>+~]|"+M+")"+M+"*"),U=RegExp(M+"*[+~]"),Y=RegExp("="+M+"*([^\\]'\"]*)"+M+"*\\]","g"),V=RegExp(I),G=RegExp("^"+$+"$"),J={ID:RegExp("^#("+W+")"),CLASS:RegExp("^\\.("+W+")"),TAG:RegExp("^("+W.replace("w","w*")+")"),ATTR:RegExp("^"+B),PSEUDO:RegExp("^"+I),CHILD:RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\("+M+"*(even|odd|(([+-]|)(\\d*)n|)"+M+"*(?:([+-]|)"+M+"*(\\d+)|))"+M+"*\\)|)","i"),bool:RegExp("^(?:"+R+")$","i"),needsContext:RegExp("^"+M+"*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\("+M+"*((?:-\\d)?\\d*)"+M+"*\\)|)(?=[^-]|$)","i")},Q=/^[^{]+\{\s*\[native \w/,K=/^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/,Z=/^(?:input|select|textarea|button)$/i,et=/^h\d$/i,tt=/'|\\/g,nt=RegExp("\\\\([\\da-f]{1,6}"+M+"?|("+M+")|.)","ig"),rt=function(e,t,n){var r="0x"+t-65536;return r!==r||n?t:0>r?String.fromCharCode(r+65536):String.fromCharCode(55296|r>>10,56320|1023&r)};try{O.apply(L=F.call(b.childNodes),b.childNodes),L[b.childNodes.length].nodeType}catch(it){O={apply:L.length?function(e,t){H.apply(e,F.call(t))}:function(e,t){var n=e.length,r=0;while(e[n++]=t[r++]);e.length=n-1}}}function ot(e,t,r,i){var o,s,a,u,l,f,g,m,x,w;if((t?t.ownerDocument||t:b)!==p&&c(t),t=t||p,r=r||[],!e||"string"!=typeof e)return r;if(1!==(u=t.nodeType)&&9!==u)return[];if(h&&!i){if(o=K.exec(e))if(a=o[1]){if(9===u){if(s=t.getElementById(a),!s||!s.parentNode)return r;if(s.id===a)return r.push(s),r}else if(t.ownerDocument&&(s=t.ownerDocument.getElementById(a))&&y(t,s)&&s.id===a)return r.push(s),r}else{if(o[2])return O.apply(r,t.getElementsByTagName(e)),r;if((a=o[3])&&n.getElementsByClassName&&t.getElementsByClassName)return O.apply(r,t.getElementsByClassName(a)),r}if(n.qsa&&(!d||!d.test(e))){if(m=g=v,x=t,w=9===u&&e,1===u&&"object"!==t.nodeName.toLowerCase()){f=gt(e),(g=t.getAttribute("id"))?m=g.replace(tt,"\\$&"):t.setAttribute("id",m),m="[id='"+m+"'] ",l=f.length;while(l--)f[l]=m+mt(f[l]);x=U.test(e)&&t.parentNode||t,w=f.join(",")}if(w)try{return O.apply(r,x.querySelectorAll(w)),r}catch(T){}finally{g||t.removeAttribute("id")}}}return kt(e.replace(z,"$1"),t,r,i)}function st(){var e=[];function t(n,r){return e.push(n+=" ")>i.cacheLength&&delete t[e.shift()],t[n]=r}return t}function at(e){return e[v]=!0,e}function ut(e){var t=p.createElement("div");try{return!!e(t)}catch(n){return!1}finally{t.parentNode&&t.parentNode.removeChild(t),t=null}}function lt(e,t){var n=e.split("|"),r=e.length;while(r--)i.attrHandle[n[r]]=t}function ct(e,t){var n=t&&e,r=n&&1===e.nodeType&&1===t.nodeType&&(~t.sourceIndex||D)-(~e.sourceIndex||D);if(r)return r;if(n)while(n=n.nextSibling)if(n===t)return-1;return e?1:-1}function pt(e){return function(t){var n=t.nodeName.toLowerCase();return"input"===n&&t.type===e}}function ft(e){return function(t){var n=t.nodeName.toLowerCase();return("input"===n||"button"===n)&&t.type===e}}function ht(e){return at(function(t){return t=+t,at(function(n,r){var i,o=e([],n.length,t),s=o.length;while(s--)n[i=o[s]]&&(n[i]=!(r[i]=n[i]))})})}s=ot.isXML=function(e){var t=e&&(e.ownerDocument||e).documentElement;return t?"HTML"!==t.nodeName:!1},n=ot.support={},c=ot.setDocument=function(e){var t=e?e.ownerDocument||e:b,r=t.defaultView;return t!==p&&9===t.nodeType&&t.documentElement?(p=t,f=t.documentElement,h=!s(t),r&&r.attachEvent&&r!==r.top&&r.attachEvent("onbeforeunload",function(){c()}),n.attributes=ut(function(e){return e.className="i",!e.getAttribute("className")}),n.getElementsByTagName=ut(function(e){return e.appendChild(t.createComment("")),!e.getElementsByTagName("*").length}),n.getElementsByClassName=ut(function(e){return e.innerHTML="<div class='a'></div><div class='a i'></div>",e.firstChild.className="i",2===e.getElementsByClassName("i").length}),n.getById=ut(function(e){return f.appendChild(e).id=v,!t.getElementsByName||!t.getElementsByName(v).length}),n.getById?(i.find.ID=function(e,t){if(typeof t.getElementById!==j&&h){var n=t.getElementById(e);return n&&n.parentNode?[n]:[]}},i.filter.ID=function(e){var t=e.replace(nt,rt);return function(e){return e.getAttribute("id")===t}}):(delete i.find.ID,i.filter.ID=function(e){var t=e.replace(nt,rt);return function(e){var n=typeof e.getAttributeNode!==j&&e.getAttributeNode("id");return n&&n.value===t}}),i.find.TAG=n.getElementsByTagName?function(e,t){return typeof t.getElementsByTagName!==j?t.getElementsByTagName(e):undefined}:function(e,t){var n,r=[],i=0,o=t.getElementsByTagName(e);if("*"===e){while(n=o[i++])1===n.nodeType&&r.push(n);return r}return o},i.find.CLASS=n.getElementsByClassName&&function(e,t){return typeof t.getElementsByClassName!==j&&h?t.getElementsByClassName(e):undefined},g=[],d=[],(n.qsa=Q.test(t.querySelectorAll))&&(ut(function(e){e.innerHTML="<select><option selected=''></option></select>",e.querySelectorAll("[selected]").length||d.push("\\["+M+"*(?:value|"+R+")"),e.querySelectorAll(":checked").length||d.push(":checked")}),ut(function(e){var n=t.createElement("input");n.setAttribute("type","hidden"),e.appendChild(n).setAttribute("t",""),e.querySelectorAll("[t^='']").length&&d.push("[*^$]="+M+"*(?:''|\"\")"),e.querySelectorAll(":enabled").length||d.push(":enabled",":disabled"),e.querySelectorAll("*,:x"),d.push(",.*:")})),(n.matchesSelector=Q.test(m=f.webkitMatchesSelector||f.mozMatchesSelector||f.oMatchesSelector||f.msMatchesSelector))&&ut(function(e){n.disconnectedMatch=m.call(e,"div"),m.call(e,"[s!='']:x"),g.push("!=",I)}),d=d.length&&RegExp(d.join("|")),g=g.length&&RegExp(g.join("|")),y=Q.test(f.contains)||f.compareDocumentPosition?function(e,t){var n=9===e.nodeType?e.documentElement:e,r=t&&t.parentNode;return e===r||!(!r||1!==r.nodeType||!(n.contains?n.contains(r):e.compareDocumentPosition&&16&e.compareDocumentPosition(r)))}:function(e,t){if(t)while(t=t.parentNode)if(t===e)return!0;return!1},S=f.compareDocumentPosition?function(e,r){if(e===r)return E=!0,0;var i=r.compareDocumentPosition&&e.compareDocumentPosition&&e.compareDocumentPosition(r);return i?1&i||!n.sortDetached&&r.compareDocumentPosition(e)===i?e===t||y(b,e)?-1:r===t||y(b,r)?1:l?P.call(l,e)-P.call(l,r):0:4&i?-1:1:e.compareDocumentPosition?-1:1}:function(e,n){var r,i=0,o=e.parentNode,s=n.parentNode,a=[e],u=[n];if(e===n)return E=!0,0;if(!o||!s)return e===t?-1:n===t?1:o?-1:s?1:l?P.call(l,e)-P.call(l,n):0;if(o===s)return ct(e,n);r=e;while(r=r.parentNode)a.unshift(r);r=n;while(r=r.parentNode)u.unshift(r);while(a[i]===u[i])i++;return i?ct(a[i],u[i]):a[i]===b?-1:u[i]===b?1:0},t):p},ot.matches=function(e,t){return ot(e,null,null,t)},ot.matchesSelector=function(e,t){if((e.ownerDocument||e)!==p&&c(e),t=t.replace(Y,"='$1']"),!(!n.matchesSelector||!h||g&&g.test(t)||d&&d.test(t)))try{var r=m.call(e,t);if(r||n.disconnectedMatch||e.document&&11!==e.document.nodeType)return r}catch(i){}return ot(t,p,null,[e]).length>0},ot.contains=function(e,t){return(e.ownerDocument||e)!==p&&c(e),y(e,t)},ot.attr=function(e,t){(e.ownerDocument||e)!==p&&c(e);var r=i.attrHandle[t.toLowerCase()],o=r&&A.call(i.attrHandle,t.toLowerCase())?r(e,t,!h):undefined;return o===undefined?n.attributes||!h?e.getAttribute(t):(o=e.getAttributeNode(t))&&o.specified?o.value:null:o},ot.error=function(e){throw Error("Syntax error, unrecognized expression: "+e)},ot.uniqueSort=function(e){var t,r=[],i=0,o=0;if(E=!n.detectDuplicates,l=!n.sortStable&&e.slice(0),e.sort(S),E){while(t=e[o++])t===e[o]&&(i=r.push(o));while(i--)e.splice(r[i],1)}return e},o=ot.getText=function(e){var t,n="",r=0,i=e.nodeType;if(i){if(1===i||9===i||11===i){if("string"==typeof e.textContent)return e.textContent;for(e=e.firstChild;e;e=e.nextSibling)n+=o(e)}else if(3===i||4===i)return e.nodeValue}else for(;t=e[r];r++)n+=o(t);return n},i=ot.selectors={cacheLength:50,createPseudo:at,match:J,attrHandle:{},find:{},relative:{">":{dir:"parentNode",first:!0}," ":{dir:"parentNode"},"+":{dir:"previousSibling",first:!0},"~":{dir:"previousSibling"}},preFilter:{ATTR:function(e){return e[1]=e[1].replace(nt,rt),e[3]=(e[4]||e[5]||"").replace(nt,rt),"~="===e[2]&&(e[3]=" "+e[3]+" "),e.slice(0,4)},CHILD:function(e){return e[1]=e[1].toLowerCase(),"nth"===e[1].slice(0,3)?(e[3]||ot.error(e[0]),e[4]=+(e[4]?e[5]+(e[6]||1):2*("even"===e[3]||"odd"===e[3])),e[5]=+(e[7]+e[8]||"odd"===e[3])):e[3]&&ot.error(e[0]),e},PSEUDO:function(e){var t,n=!e[5]&&e[2];return J.CHILD.test(e[0])?null:(e[3]&&e[4]!==undefined?e[2]=e[4]:n&&V.test(n)&&(t=gt(n,!0))&&(t=n.indexOf(")",n.length-t)-n.length)&&(e[0]=e[0].slice(0,t),e[2]=n.slice(0,t)),e.slice(0,3))}},filter:{TAG:function(e){var t=e.replace(nt,rt).toLowerCase();return"*"===e?function(){return!0}:function(e){return e.nodeName&&e.nodeName.toLowerCase()===t}},CLASS:function(e){var t=C[e+" "];return t||(t=RegExp("(^|"+M+")"+e+"("+M+"|$)"))&&C(e,function(e){return t.test("string"==typeof e.className&&e.className||typeof e.getAttribute!==j&&e.getAttribute("class")||"")})},ATTR:function(e,t,n){return function(r){var i=ot.attr(r,e);return null==i?"!="===t:t?(i+="","="===t?i===n:"!="===t?i!==n:"^="===t?n&&0===i.indexOf(n):"*="===t?n&&i.indexOf(n)>-1:"$="===t?n&&i.slice(-n.length)===n:"~="===t?(" "+i+" ").indexOf(n)>-1:"|="===t?i===n||i.slice(0,n.length+1)===n+"-":!1):!0}},CHILD:function(e,t,n,r,i){var o="nth"!==e.slice(0,3),s="last"!==e.slice(-4),a="of-type"===t;return 1===r&&0===i?function(e){return!!e.parentNode}:function(t,n,u){var l,c,p,f,h,d,g=o!==s?"nextSibling":"previousSibling",m=t.parentNode,y=a&&t.nodeName.toLowerCase(),x=!u&&!a;if(m){if(o){while(g){p=t;while(p=p[g])if(a?p.nodeName.toLowerCase()===y:1===p.nodeType)return!1;d=g="only"===e&&!d&&"nextSibling"}return!0}if(d=[s?m.firstChild:m.lastChild],s&&x){c=m[v]||(m[v]={}),l=c[e]||[],h=l[0]===w&&l[1],f=l[0]===w&&l[2],p=h&&m.childNodes[h];while(p=++h&&p&&p[g]||(f=h=0)||d.pop())if(1===p.nodeType&&++f&&p===t){c[e]=[w,h,f];break}}else if(x&&(l=(t[v]||(t[v]={}))[e])&&l[0]===w)f=l[1];else while(p=++h&&p&&p[g]||(f=h=0)||d.pop())if((a?p.nodeName.toLowerCase()===y:1===p.nodeType)&&++f&&(x&&((p[v]||(p[v]={}))[e]=[w,f]),p===t))break;return f-=i,f===r||0===f%r&&f/r>=0}}},PSEUDO:function(e,t){var n,r=i.pseudos[e]||i.setFilters[e.toLowerCase()]||ot.error("unsupported pseudo: "+e);return r[v]?r(t):r.length>1?(n=[e,e,"",t],i.setFilters.hasOwnProperty(e.toLowerCase())?at(function(e,n){var i,o=r(e,t),s=o.length;while(s--)i=P.call(e,o[s]),e[i]=!(n[i]=o[s])}):function(e){return r(e,0,n)}):r}},pseudos:{not:at(function(e){var t=[],n=[],r=a(e.replace(z,"$1"));return r[v]?at(function(e,t,n,i){var o,s=r(e,null,i,[]),a=e.length;while(a--)(o=s[a])&&(e[a]=!(t[a]=o))}):function(e,i,o){return t[0]=e,r(t,null,o,n),!n.pop()}}),has:at(function(e){return function(t){return ot(e,t).length>0}}),contains:at(function(e){return function(t){return(t.textContent||t.innerText||o(t)).indexOf(e)>-1}}),lang:at(function(e){return G.test(e||"")||ot.error("unsupported lang: "+e),e=e.replace(nt,rt).toLowerCase(),function(t){var n;do if(n=h?t.lang:t.getAttribute("xml:lang")||t.getAttribute("lang"))return n=n.toLowerCase(),n===e||0===n.indexOf(e+"-");while((t=t.parentNode)&&1===t.nodeType);return!1}}),target:function(t){var n=e.location&&e.location.hash;return n&&n.slice(1)===t.id},root:function(e){return e===f},focus:function(e){return e===p.activeElement&&(!p.hasFocus||p.hasFocus())&&!!(e.type||e.href||~e.tabIndex)},enabled:function(e){return e.disabled===!1},disabled:function(e){return e.disabled===!0},checked:function(e){var t=e.nodeName.toLowerCase();return"input"===t&&!!e.checked||"option"===t&&!!e.selected},selected:function(e){return e.parentNode&&e.parentNode.selectedIndex,e.selected===!0},empty:function(e){for(e=e.firstChild;e;e=e.nextSibling)if(e.nodeName>"@"||3===e.nodeType||4===e.nodeType)return!1;return!0},parent:function(e){return!i.pseudos.empty(e)},header:function(e){return et.test(e.nodeName)},input:function(e){return Z.test(e.nodeName)},button:function(e){var t=e.nodeName.toLowerCase();return"input"===t&&"button"===e.type||"button"===t},text:function(e){var t;return"input"===e.nodeName.toLowerCase()&&"text"===e.type&&(null==(t=e.getAttribute("type"))||t.toLowerCase()===e.type)},first:ht(function(){return[0]}),last:ht(function(e,t){return[t-1]}),eq:ht(function(e,t,n){return[0>n?n+t:n]}),even:ht(function(e,t){var n=0;for(;t>n;n+=2)e.push(n);return e}),odd:ht(function(e,t){var n=1;for(;t>n;n+=2)e.push(n);return e}),lt:ht(function(e,t,n){var r=0>n?n+t:n;for(;--r>=0;)e.push(r);return e}),gt:ht(function(e,t,n){var r=0>n?n+t:n;for(;t>++r;)e.push(r);return e})}},i.pseudos.nth=i.pseudos.eq;for(t in{radio:!0,checkbox:!0,file:!0,password:!0,image:!0})i.pseudos[t]=pt(t);for(t in{submit:!0,reset:!0})i.pseudos[t]=ft(t);function dt(){}dt.prototype=i.filters=i.pseudos,i.setFilters=new dt;function gt(e,t){var n,r,o,s,a,u,l,c=k[e+" "];if(c)return t?0:c.slice(0);a=e,u=[],l=i.preFilter;while(a){(!n||(r=_.exec(a)))&&(r&&(a=a.slice(r[0].length)||a),u.push(o=[])),n=!1,(r=X.exec(a))&&(n=r.shift(),o.push({value:n,type:r[0].replace(z," ")}),a=a.slice(n.length));for(s in i.filter)!(r=J[s].exec(a))||l[s]&&!(r=l[s](r))||(n=r.shift(),o.push({value:n,type:s,matches:r}),a=a.slice(n.length));if(!n)break}return t?a.length:a?ot.error(e):k(e,u).slice(0)}function mt(e){var t=0,n=e.length,r="";for(;n>t;t++)r+=e[t].value;return r}function yt(e,t,n){var i=t.dir,o=n&&"parentNode"===i,s=T++;return t.first?function(t,n,r){while(t=t[i])if(1===t.nodeType||o)return e(t,n,r)}:function(t,n,a){var u,l,c,p=w+" "+s;if(a){while(t=t[i])if((1===t.nodeType||o)&&e(t,n,a))return!0}else while(t=t[i])if(1===t.nodeType||o)if(c=t[v]||(t[v]={}),(l=c[i])&&l[0]===p){if((u=l[1])===!0||u===r)return u===!0}else if(l=c[i]=[p],l[1]=e(t,n,a)||r,l[1]===!0)return!0}}function vt(e){return e.length>1?function(t,n,r){var i=e.length;while(i--)if(!e[i](t,n,r))return!1;return!0}:e[0]}function xt(e,t,n,r,i){var o,s=[],a=0,u=e.length,l=null!=t;for(;u>a;a++)(o=e[a])&&(!n||n(o,r,i))&&(s.push(o),l&&t.push(a));return s}function bt(e,t,n,r,i,o){return r&&!r[v]&&(r=bt(r)),i&&!i[v]&&(i=bt(i,o)),at(function(o,s,a,u){var l,c,p,f=[],h=[],d=s.length,g=o||Ct(t||"*",a.nodeType?[a]:a,[]),m=!e||!o&&t?g:xt(g,f,e,a,u),y=n?i||(o?e:d||r)?[]:s:m;if(n&&n(m,y,a,u),r){l=xt(y,h),r(l,[],a,u),c=l.length;while(c--)(p=l[c])&&(y[h[c]]=!(m[h[c]]=p))}if(o){if(i||e){if(i){l=[],c=y.length;while(c--)(p=y[c])&&l.push(m[c]=p);i(null,y=[],l,u)}c=y.length;while(c--)(p=y[c])&&(l=i?P.call(o,p):f[c])>-1&&(o[l]=!(s[l]=p))}}else y=xt(y===s?y.splice(d,y.length):y),i?i(null,s,y,u):O.apply(s,y)})}function wt(e){var t,n,r,o=e.length,s=i.relative[e[0].type],a=s||i.relative[" "],l=s?1:0,c=yt(function(e){return e===t},a,!0),p=yt(function(e){return P.call(t,e)>-1},a,!0),f=[function(e,n,r){return!s&&(r||n!==u)||((t=n).nodeType?c(e,n,r):p(e,n,r))}];for(;o>l;l++)if(n=i.relative[e[l].type])f=[yt(vt(f),n)];else{if(n=i.filter[e[l].type].apply(null,e[l].matches),n[v]){for(r=++l;o>r;r++)if(i.relative[e[r].type])break;return bt(l>1&&vt(f),l>1&&mt(e.slice(0,l-1).concat({value:" "===e[l-2].type?"*":""})).replace(z,"$1"),n,r>l&&wt(e.slice(l,r)),o>r&&wt(e=e.slice(r)),o>r&&mt(e))}f.push(n)}return vt(f)}function Tt(e,t){var n=0,o=t.length>0,s=e.length>0,a=function(a,l,c,f,h){var d,g,m,y=[],v=0,x="0",b=a&&[],T=null!=h,C=u,k=a||s&&i.find.TAG("*",h&&l.parentNode||l),N=w+=null==C?1:Math.random()||.1;for(T&&(u=l!==p&&l,r=n);null!=(d=k[x]);x++){if(s&&d){g=0;while(m=e[g++])if(m(d,l,c)){f.push(d);break}T&&(w=N,r=++n)}o&&((d=!m&&d)&&v--,a&&b.push(d))}if(v+=x,o&&x!==v){g=0;while(m=t[g++])m(b,y,l,c);if(a){if(v>0)while(x--)b[x]||y[x]||(y[x]=q.call(f));y=xt(y)}O.apply(f,y),T&&!a&&y.length>0&&v+t.length>1&&ot.uniqueSort(f)}return T&&(w=N,u=C),b};return o?at(a):a}a=ot.compile=function(e,t){var n,r=[],i=[],o=N[e+" "];if(!o){t||(t=gt(e)),n=t.length;while(n--)o=wt(t[n]),o[v]?r.push(o):i.push(o);o=N(e,Tt(i,r))}return o};function Ct(e,t,n){var r=0,i=t.length;for(;i>r;r++)ot(e,t[r],n);return n}function kt(e,t,r,o){var s,u,l,c,p,f=gt(e);if(!o&&1===f.length){if(u=f[0]=f[0].slice(0),u.length>2&&"ID"===(l=u[0]).type&&n.getById&&9===t.nodeType&&h&&i.relative[u[1].type]){if(t=(i.find.ID(l.matches[0].replace(nt,rt),t)||[])[0],!t)return r;e=e.slice(u.shift().value.length)}s=J.needsContext.test(e)?0:u.length;while(s--){if(l=u[s],i.relative[c=l.type])break;if((p=i.find[c])&&(o=p(l.matches[0].replace(nt,rt),U.test(u[0].type)&&t.parentNode||t))){if(u.splice(s,1),e=o.length&&mt(u),!e)return O.apply(r,o),r;break}}}return a(e,f)(o,t,!h,r,U.test(e)),r}n.sortStable=v.split("").sort(S).join("")===v,n.detectDuplicates=E,c(),n.sortDetached=ut(function(e){return 1&e.compareDocumentPosition(p.createElement("div"))}),ut(function(e){return e.innerHTML="<a href='#'></a>","#"===e.firstChild.getAttribute("href")})||lt("type|href|height|width",function(e,t,n){return n?undefined:e.getAttribute(t,"type"===t.toLowerCase()?1:2)}),n.attributes&&ut(function(e){return e.innerHTML="<input/>",e.firstChild.setAttribute("value",""),""===e.firstChild.getAttribute("value")})||lt("value",function(e,t,n){return n||"input"!==e.nodeName.toLowerCase()?undefined:e.defaultValue}),ut(function(e){return null==e.getAttribute("disabled")})||lt(R,function(e,t,n){var r;return n?undefined:(r=e.getAttributeNode(t))&&r.specified?r.value:e[t]===!0?t.toLowerCase():null}),x.find=ot,x.expr=ot.selectors,x.expr[":"]=x.expr.pseudos,x.unique=ot.uniqueSort,x.text=ot.getText,x.isXMLDoc=ot.isXML,x.contains=ot.contains}(e);var D={};function A(e){var t=D[e]={};return x.each(e.match(w)||[],function(e,n){t[n]=!0}),t}x.Callbacks=function(e){e="string"==typeof e?D[e]||A(e):x.extend({},e);var t,n,r,i,o,s,a=[],u=!e.once&&[],l=function(p){for(t=e.memory&&p,n=!0,s=i||0,i=0,o=a.length,r=!0;a&&o>s;s++)if(a[s].apply(p[0],p[1])===!1&&e.stopOnFalse){t=!1;break}r=!1,a&&(u?u.length&&l(u.shift()):t?a=[]:c.disable())},c={add:function(){if(a){var n=a.length;(function s(t){x.each(t,function(t,n){var r=x.type(n);"function"===r?e.unique&&c.has(n)||a.push(n):n&&n.length&&"string"!==r&&s(n)})})(arguments),r?o=a.length:t&&(i=n,l(t))}return this},remove:function(){return a&&x.each(arguments,function(e,t){var n;while((n=x.inArray(t,a,n))>-1)a.splice(n,1),r&&(o>=n&&o--,s>=n&&s--)}),this},has:function(e){return e?x.inArray(e,a)>-1:!(!a||!a.length)},empty:function(){return a=[],o=0,this},disable:function(){return a=u=t=undefined,this},disabled:function(){return!a},lock:function(){return u=undefined,t||c.disable(),this},locked:function(){return!u},fireWith:function(e,t){return!a||n&&!u||(t=t||[],t=[e,t.slice?t.slice():t],r?u.push(t):l(t)),this},fire:function(){return c.fireWith(this,arguments),this},fired:function(){return!!n}};return c},x.extend({Deferred:function(e){var t=[["resolve","done",x.Callbacks("once memory"),"resolved"],["reject","fail",x.Callbacks("once memory"),"rejected"],["notify","progress",x.Callbacks("memory")]],n="pending",r={state:function(){return n},always:function(){return i.done(arguments).fail(arguments),this},then:function(){var e=arguments;return x.Deferred(function(n){x.each(t,function(t,o){var s=o[0],a=x.isFunction(e[t])&&e[t];i[o[1]](function(){var e=a&&a.apply(this,arguments);e&&x.isFunction(e.promise)?e.promise().done(n.resolve).fail(n.reject).progress(n.notify):n[s+"With"](this===r?n.promise():this,a?[e]:arguments)})}),e=null}).promise()},promise:function(e){return null!=e?x.extend(e,r):r}},i={};return r.pipe=r.then,x.each(t,function(e,o){var s=o[2],a=o[3];r[o[1]]=s.add,a&&s.add(function(){n=a},t[1^e][2].disable,t[2][2].lock),i[o[0]]=function(){return i[o[0]+"With"](this===i?r:this,arguments),this},i[o[0]+"With"]=s.fireWith}),r.promise(i),e&&e.call(i,i),i},when:function(e){var t=0,n=d.call(arguments),r=n.length,i=1!==r||e&&x.isFunction(e.promise)?r:0,o=1===i?e:x.Deferred(),s=function(e,t,n){return function(r){t[e]=this,n[e]=arguments.length>1?d.call(arguments):r,n===a?o.notifyWith(t,n):--i||o.resolveWith(t,n)}},a,u,l;if(r>1)for(a=Array(r),u=Array(r),l=Array(r);r>t;t++)n[t]&&x.isFunction(n[t].promise)?n[t].promise().done(s(t,l,n)).fail(o.reject).progress(s(t,u,a)):--i;return i||o.resolveWith(l,n),o.promise()}}),x.support=function(t){var n=o.createElement("input"),r=o.createDocumentFragment(),i=o.createElement("div"),s=o.createElement("select"),a=s.appendChild(o.createElement("option"));return n.type?(n.type="checkbox",t.checkOn=""!==n.value,t.optSelected=a.selected,t.reliableMarginRight=!0,t.boxSizingReliable=!0,t.pixelPosition=!1,n.checked=!0,t.noCloneChecked=n.cloneNode(!0).checked,s.disabled=!0,t.optDisabled=!a.disabled,n=o.createElement("input"),n.value="t",n.type="radio",t.radioValue="t"===n.value,n.setAttribute("checked","t"),n.setAttribute("name","t"),r.appendChild(n),t.checkClone=r.cloneNode(!0).cloneNode(!0).lastChild.checked,t.focusinBubbles="onfocusin"in e,i.style.backgroundClip="content-box",i.cloneNode(!0).style.backgroundClip="",t.clearCloneStyle="content-box"===i.style.backgroundClip,x(function(){var n,r,s="padding:0;margin:0;border:0;display:block;-webkit-box-sizing:content-box;-moz-box-sizing:content-box;box-sizing:content-box",a=o.getElementsByTagName("body")[0];a&&(n=o.createElement("div"),n.style.cssText="border:0;width:0;height:0;position:absolute;top:0;left:-9999px;margin-top:1px",a.appendChild(n).appendChild(i),i.innerHTML="",i.style.cssText="-webkit-box-sizing:border-box;-moz-box-sizing:border-box;box-sizing:border-box;padding:1px;border:1px;display:block;width:4px;margin-top:1%;position:absolute;top:1%",x.swap(a,null!=a.style.zoom?{zoom:1}:{},function(){t.boxSizing=4===i.offsetWidth}),e.getComputedStyle&&(t.pixelPosition="1%"!==(e.getComputedStyle(i,null)||{}).top,t.boxSizingReliable="4px"===(e.getComputedStyle(i,null)||{width:"4px"}).width,r=i.appendChild(o.createElement("div")),r.style.cssText=i.style.cssText=s,r.style.marginRight=r.style.width="0",i.style.width="1px",t.reliableMarginRight=!parseFloat((e.getComputedStyle(r,null)||{}).marginRight)),a.removeChild(n))}),t):t}({});var L,q,H=/(?:\{[\s\S]*\}|\[[\s\S]*\])$/,O=/([A-Z])/g;function F(){Object.defineProperty(this.cache={},0,{get:function(){return{}}}),this.expando=x.expando+Math.random()}F.uid=1,F.accepts=function(e){return e.nodeType?1===e.nodeType||9===e.nodeType:!0},F.prototype={key:function(e){if(!F.accepts(e))return 0;var t={},n=e[this.expando];if(!n){n=F.uid++;try{t[this.expando]={value:n},Object.defineProperties(e,t)}catch(r){t[this.expando]=n,x.extend(e,t)}}return this.cache[n]||(this.cache[n]={}),n},set:function(e,t,n){var r,i=this.key(e),o=this.cache[i];if("string"==typeof t)o[t]=n;else if(x.isEmptyObject(o))x.extend(this.cache[i],t);else for(r in t)o[r]=t[r];return o},get:function(e,t){var n=this.cache[this.key(e)];return t===undefined?n:n[t]},access:function(e,t,n){var r;return t===undefined||t&&"string"==typeof t&&n===undefined?(r=this.get(e,t),r!==undefined?r:this.get(e,x.camelCase(t))):(this.set(e,t,n),n!==undefined?n:t)},remove:function(e,t){var n,r,i,o=this.key(e),s=this.cache[o];if(t===undefined)this.cache[o]={};else{x.isArray(t)?r=t.concat(t.map(x.camelCase)):(i=x.camelCase(t),t in s?r=[t,i]:(r=i,r=r in s?[r]:r.match(w)||[])),n=r.length;while(n--)delete s[r[n]]}},hasData:function(e){return!x.isEmptyObject(this.cache[e[this.expando]]||{})},discard:function(e){e[this.expando]&&delete this.cache[e[this.expando]]}},L=new F,q=new F,x.extend({acceptData:F.accepts,hasData:function(e){return L.hasData(e)||q.hasData(e)},data:function(e,t,n){return L.access(e,t,n)},removeData:function(e,t){L.remove(e,t)},_data:function(e,t,n){return q.access(e,t,n)},_removeData:function(e,t){q.remove(e,t)}}),x.fn.extend({data:function(e,t){var n,r,i=this[0],o=0,s=null;if(e===undefined){if(this.length&&(s=L.get(i),1===i.nodeType&&!q.get(i,"hasDataAttrs"))){for(n=i.attributes;n.length>o;o++)r=n[o].name,0===r.indexOf("data-")&&(r=x.camelCase(r.slice(5)),P(i,r,s[r]));q.set(i,"hasDataAttrs",!0)}return s}return"object"==typeof e?this.each(function(){L.set(this,e)}):x.access(this,function(t){var n,r=x.camelCase(e);if(i&&t===undefined){if(n=L.get(i,e),n!==undefined)return n;if(n=L.get(i,r),n!==undefined)return n;if(n=P(i,r,undefined),n!==undefined)return n}else this.each(function(){var n=L.get(this,r);L.set(this,r,t),-1!==e.indexOf("-")&&n!==undefined&&L.set(this,e,t)})},null,t,arguments.length>1,null,!0)},removeData:function(e){return this.each(function(){L.remove(this,e)})}});function P(e,t,n){var r;if(n===undefined&&1===e.nodeType)if(r="data-"+t.replace(O,"-$1").toLowerCase(),n=e.getAttribute(r),"string"==typeof n){try{n="true"===n?!0:"false"===n?!1:"null"===n?null:+n+""===n?+n:H.test(n)?JSON.parse(n):n}catch(i){}L.set(e,t,n)}else n=undefined;return n}x.extend({queue:function(e,t,n){var r;return e?(t=(t||"fx")+"queue",r=q.get(e,t),n&&(!r||x.isArray(n)?r=q.access(e,t,x.makeArray(n)):r.push(n)),r||[]):undefined},dequeue:function(e,t){t=t||"fx";var n=x.queue(e,t),r=n.length,i=n.shift(),o=x._queueHooks(e,t),s=function(){x.dequeue(e,t)
};"inprogress"===i&&(i=n.shift(),r--),i&&("fx"===t&&n.unshift("inprogress"),delete o.stop,i.call(e,s,o)),!r&&o&&o.empty.fire()},_queueHooks:function(e,t){var n=t+"queueHooks";return q.get(e,n)||q.access(e,n,{empty:x.Callbacks("once memory").add(function(){q.remove(e,[t+"queue",n])})})}}),x.fn.extend({queue:function(e,t){var n=2;return"string"!=typeof e&&(t=e,e="fx",n--),n>arguments.length?x.queue(this[0],e):t===undefined?this:this.each(function(){var n=x.queue(this,e,t);x._queueHooks(this,e),"fx"===e&&"inprogress"!==n[0]&&x.dequeue(this,e)})},dequeue:function(e){return this.each(function(){x.dequeue(this,e)})},delay:function(e,t){return e=x.fx?x.fx.speeds[e]||e:e,t=t||"fx",this.queue(t,function(t,n){var r=setTimeout(t,e);n.stop=function(){clearTimeout(r)}})},clearQueue:function(e){return this.queue(e||"fx",[])},promise:function(e,t){var n,r=1,i=x.Deferred(),o=this,s=this.length,a=function(){--r||i.resolveWith(o,[o])};"string"!=typeof e&&(t=e,e=undefined),e=e||"fx";while(s--)n=q.get(o[s],e+"queueHooks"),n&&n.empty&&(r++,n.empty.add(a));return a(),i.promise(t)}});var R,M,W=/[\t\r\n\f]/g,$=/\r/g,B=/^(?:input|select|textarea|button)$/i;x.fn.extend({attr:function(e,t){return x.access(this,x.attr,e,t,arguments.length>1)},removeAttr:function(e){return this.each(function(){x.removeAttr(this,e)})},prop:function(e,t){return x.access(this,x.prop,e,t,arguments.length>1)},removeProp:function(e){return this.each(function(){delete this[x.propFix[e]||e]})},addClass:function(e){var t,n,r,i,o,s=0,a=this.length,u="string"==typeof e&&e;if(x.isFunction(e))return this.each(function(t){x(this).addClass(e.call(this,t,this.className))});if(u)for(t=(e||"").match(w)||[];a>s;s++)if(n=this[s],r=1===n.nodeType&&(n.className?(" "+n.className+" ").replace(W," "):" ")){o=0;while(i=t[o++])0>r.indexOf(" "+i+" ")&&(r+=i+" ");n.className=x.trim(r)}return this},removeClass:function(e){var t,n,r,i,o,s=0,a=this.length,u=0===arguments.length||"string"==typeof e&&e;if(x.isFunction(e))return this.each(function(t){x(this).removeClass(e.call(this,t,this.className))});if(u)for(t=(e||"").match(w)||[];a>s;s++)if(n=this[s],r=1===n.nodeType&&(n.className?(" "+n.className+" ").replace(W," "):"")){o=0;while(i=t[o++])while(r.indexOf(" "+i+" ")>=0)r=r.replace(" "+i+" "," ");n.className=e?x.trim(r):""}return this},toggleClass:function(e,t){var n=typeof e;return"boolean"==typeof t&&"string"===n?t?this.addClass(e):this.removeClass(e):x.isFunction(e)?this.each(function(n){x(this).toggleClass(e.call(this,n,this.className,t),t)}):this.each(function(){if("string"===n){var t,i=0,o=x(this),s=e.match(w)||[];while(t=s[i++])o.hasClass(t)?o.removeClass(t):o.addClass(t)}else(n===r||"boolean"===n)&&(this.className&&q.set(this,"__className__",this.className),this.className=this.className||e===!1?"":q.get(this,"__className__")||"")})},hasClass:function(e){var t=" "+e+" ",n=0,r=this.length;for(;r>n;n++)if(1===this[n].nodeType&&(" "+this[n].className+" ").replace(W," ").indexOf(t)>=0)return!0;return!1},val:function(e){var t,n,r,i=this[0];{if(arguments.length)return r=x.isFunction(e),this.each(function(n){var i;1===this.nodeType&&(i=r?e.call(this,n,x(this).val()):e,null==i?i="":"number"==typeof i?i+="":x.isArray(i)&&(i=x.map(i,function(e){return null==e?"":e+""})),t=x.valHooks[this.type]||x.valHooks[this.nodeName.toLowerCase()],t&&"set"in t&&t.set(this,i,"value")!==undefined||(this.value=i))});if(i)return t=x.valHooks[i.type]||x.valHooks[i.nodeName.toLowerCase()],t&&"get"in t&&(n=t.get(i,"value"))!==undefined?n:(n=i.value,"string"==typeof n?n.replace($,""):null==n?"":n)}}}),x.extend({valHooks:{option:{get:function(e){var t=e.attributes.value;return!t||t.specified?e.value:e.text}},select:{get:function(e){var t,n,r=e.options,i=e.selectedIndex,o="select-one"===e.type||0>i,s=o?null:[],a=o?i+1:r.length,u=0>i?a:o?i:0;for(;a>u;u++)if(n=r[u],!(!n.selected&&u!==i||(x.support.optDisabled?n.disabled:null!==n.getAttribute("disabled"))||n.parentNode.disabled&&x.nodeName(n.parentNode,"optgroup"))){if(t=x(n).val(),o)return t;s.push(t)}return s},set:function(e,t){var n,r,i=e.options,o=x.makeArray(t),s=i.length;while(s--)r=i[s],(r.selected=x.inArray(x(r).val(),o)>=0)&&(n=!0);return n||(e.selectedIndex=-1),o}}},attr:function(e,t,n){var i,o,s=e.nodeType;if(e&&3!==s&&8!==s&&2!==s)return typeof e.getAttribute===r?x.prop(e,t,n):(1===s&&x.isXMLDoc(e)||(t=t.toLowerCase(),i=x.attrHooks[t]||(x.expr.match.bool.test(t)?M:R)),n===undefined?i&&"get"in i&&null!==(o=i.get(e,t))?o:(o=x.find.attr(e,t),null==o?undefined:o):null!==n?i&&"set"in i&&(o=i.set(e,n,t))!==undefined?o:(e.setAttribute(t,n+""),n):(x.removeAttr(e,t),undefined))},removeAttr:function(e,t){var n,r,i=0,o=t&&t.match(w);if(o&&1===e.nodeType)while(n=o[i++])r=x.propFix[n]||n,x.expr.match.bool.test(n)&&(e[r]=!1),e.removeAttribute(n)},attrHooks:{type:{set:function(e,t){if(!x.support.radioValue&&"radio"===t&&x.nodeName(e,"input")){var n=e.value;return e.setAttribute("type",t),n&&(e.value=n),t}}}},propFix:{"for":"htmlFor","class":"className"},prop:function(e,t,n){var r,i,o,s=e.nodeType;if(e&&3!==s&&8!==s&&2!==s)return o=1!==s||!x.isXMLDoc(e),o&&(t=x.propFix[t]||t,i=x.propHooks[t]),n!==undefined?i&&"set"in i&&(r=i.set(e,n,t))!==undefined?r:e[t]=n:i&&"get"in i&&null!==(r=i.get(e,t))?r:e[t]},propHooks:{tabIndex:{get:function(e){return e.hasAttribute("tabindex")||B.test(e.nodeName)||e.href?e.tabIndex:-1}}}}),M={set:function(e,t,n){return t===!1?x.removeAttr(e,n):e.setAttribute(n,n),n}},x.each(x.expr.match.bool.source.match(/\w+/g),function(e,t){var n=x.expr.attrHandle[t]||x.find.attr;x.expr.attrHandle[t]=function(e,t,r){var i=x.expr.attrHandle[t],o=r?undefined:(x.expr.attrHandle[t]=undefined)!=n(e,t,r)?t.toLowerCase():null;return x.expr.attrHandle[t]=i,o}}),x.support.optSelected||(x.propHooks.selected={get:function(e){var t=e.parentNode;return t&&t.parentNode&&t.parentNode.selectedIndex,null}}),x.each(["tabIndex","readOnly","maxLength","cellSpacing","cellPadding","rowSpan","colSpan","useMap","frameBorder","contentEditable"],function(){x.propFix[this.toLowerCase()]=this}),x.each(["radio","checkbox"],function(){x.valHooks[this]={set:function(e,t){return x.isArray(t)?e.checked=x.inArray(x(e).val(),t)>=0:undefined}},x.support.checkOn||(x.valHooks[this].get=function(e){return null===e.getAttribute("value")?"on":e.value})});var I=/^key/,z=/^(?:mouse|contextmenu)|click/,_=/^(?:focusinfocus|focusoutblur)$/,X=/^([^.]*)(?:\.(.+)|)$/;function U(){return!0}function Y(){return!1}function V(){try{return o.activeElement}catch(e){}}x.event={global:{},add:function(e,t,n,i,o){var s,a,u,l,c,p,f,h,d,g,m,y=q.get(e);if(y){n.handler&&(s=n,n=s.handler,o=s.selector),n.guid||(n.guid=x.guid++),(l=y.events)||(l=y.events={}),(a=y.handle)||(a=y.handle=function(e){return typeof x===r||e&&x.event.triggered===e.type?undefined:x.event.dispatch.apply(a.elem,arguments)},a.elem=e),t=(t||"").match(w)||[""],c=t.length;while(c--)u=X.exec(t[c])||[],d=m=u[1],g=(u[2]||"").split(".").sort(),d&&(f=x.event.special[d]||{},d=(o?f.delegateType:f.bindType)||d,f=x.event.special[d]||{},p=x.extend({type:d,origType:m,data:i,handler:n,guid:n.guid,selector:o,needsContext:o&&x.expr.match.needsContext.test(o),namespace:g.join(".")},s),(h=l[d])||(h=l[d]=[],h.delegateCount=0,f.setup&&f.setup.call(e,i,g,a)!==!1||e.addEventListener&&e.addEventListener(d,a,!1)),f.add&&(f.add.call(e,p),p.handler.guid||(p.handler.guid=n.guid)),o?h.splice(h.delegateCount++,0,p):h.push(p),x.event.global[d]=!0);e=null}},remove:function(e,t,n,r,i){var o,s,a,u,l,c,p,f,h,d,g,m=q.hasData(e)&&q.get(e);if(m&&(u=m.events)){t=(t||"").match(w)||[""],l=t.length;while(l--)if(a=X.exec(t[l])||[],h=g=a[1],d=(a[2]||"").split(".").sort(),h){p=x.event.special[h]||{},h=(r?p.delegateType:p.bindType)||h,f=u[h]||[],a=a[2]&&RegExp("(^|\\.)"+d.join("\\.(?:.*\\.|)")+"(\\.|$)"),s=o=f.length;while(o--)c=f[o],!i&&g!==c.origType||n&&n.guid!==c.guid||a&&!a.test(c.namespace)||r&&r!==c.selector&&("**"!==r||!c.selector)||(f.splice(o,1),c.selector&&f.delegateCount--,p.remove&&p.remove.call(e,c));s&&!f.length&&(p.teardown&&p.teardown.call(e,d,m.handle)!==!1||x.removeEvent(e,h,m.handle),delete u[h])}else for(h in u)x.event.remove(e,h+t[l],n,r,!0);x.isEmptyObject(u)&&(delete m.handle,q.remove(e,"events"))}},trigger:function(t,n,r,i){var s,a,u,l,c,p,f,h=[r||o],d=y.call(t,"type")?t.type:t,g=y.call(t,"namespace")?t.namespace.split("."):[];if(a=u=r=r||o,3!==r.nodeType&&8!==r.nodeType&&!_.test(d+x.event.triggered)&&(d.indexOf(".")>=0&&(g=d.split("."),d=g.shift(),g.sort()),c=0>d.indexOf(":")&&"on"+d,t=t[x.expando]?t:new x.Event(d,"object"==typeof t&&t),t.isTrigger=i?2:3,t.namespace=g.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,t.result=undefined,t.target||(t.target=r),n=null==n?[t]:x.makeArray(n,[t]),f=x.event.special[d]||{},i||!f.trigger||f.trigger.apply(r,n)!==!1)){if(!i&&!f.noBubble&&!x.isWindow(r)){for(l=f.delegateType||d,_.test(l+d)||(a=a.parentNode);a;a=a.parentNode)h.push(a),u=a;u===(r.ownerDocument||o)&&h.push(u.defaultView||u.parentWindow||e)}s=0;while((a=h[s++])&&!t.isPropagationStopped())t.type=s>1?l:f.bindType||d,p=(q.get(a,"events")||{})[t.type]&&q.get(a,"handle"),p&&p.apply(a,n),p=c&&a[c],p&&x.acceptData(a)&&p.apply&&p.apply(a,n)===!1&&t.preventDefault();return t.type=d,i||t.isDefaultPrevented()||f._default&&f._default.apply(h.pop(),n)!==!1||!x.acceptData(r)||c&&x.isFunction(r[d])&&!x.isWindow(r)&&(u=r[c],u&&(r[c]=null),x.event.triggered=d,r[d](),x.event.triggered=undefined,u&&(r[c]=u)),t.result}},dispatch:function(e){e=x.event.fix(e);var t,n,r,i,o,s=[],a=d.call(arguments),u=(q.get(this,"events")||{})[e.type]||[],l=x.event.special[e.type]||{};if(a[0]=e,e.delegateTarget=this,!l.preDispatch||l.preDispatch.call(this,e)!==!1){s=x.event.handlers.call(this,e,u),t=0;while((i=s[t++])&&!e.isPropagationStopped()){e.currentTarget=i.elem,n=0;while((o=i.handlers[n++])&&!e.isImmediatePropagationStopped())(!e.namespace_re||e.namespace_re.test(o.namespace))&&(e.handleObj=o,e.data=o.data,r=((x.event.special[o.origType]||{}).handle||o.handler).apply(i.elem,a),r!==undefined&&(e.result=r)===!1&&(e.preventDefault(),e.stopPropagation()))}return l.postDispatch&&l.postDispatch.call(this,e),e.result}},handlers:function(e,t){var n,r,i,o,s=[],a=t.delegateCount,u=e.target;if(a&&u.nodeType&&(!e.button||"click"!==e.type))for(;u!==this;u=u.parentNode||this)if(u.disabled!==!0||"click"!==e.type){for(r=[],n=0;a>n;n++)o=t[n],i=o.selector+" ",r[i]===undefined&&(r[i]=o.needsContext?x(i,this).index(u)>=0:x.find(i,this,null,[u]).length),r[i]&&r.push(o);r.length&&s.push({elem:u,handlers:r})}return t.length>a&&s.push({elem:this,handlers:t.slice(a)}),s},props:"altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{},keyHooks:{props:"char charCode key keyCode".split(" "),filter:function(e,t){return null==e.which&&(e.which=null!=t.charCode?t.charCode:t.keyCode),e}},mouseHooks:{props:"button buttons clientX clientY offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(e,t){var n,r,i,s=t.button;return null==e.pageX&&null!=t.clientX&&(n=e.target.ownerDocument||o,r=n.documentElement,i=n.body,e.pageX=t.clientX+(r&&r.scrollLeft||i&&i.scrollLeft||0)-(r&&r.clientLeft||i&&i.clientLeft||0),e.pageY=t.clientY+(r&&r.scrollTop||i&&i.scrollTop||0)-(r&&r.clientTop||i&&i.clientTop||0)),e.which||s===undefined||(e.which=1&s?1:2&s?3:4&s?2:0),e}},fix:function(e){if(e[x.expando])return e;var t,n,r,i=e.type,s=e,a=this.fixHooks[i];a||(this.fixHooks[i]=a=z.test(i)?this.mouseHooks:I.test(i)?this.keyHooks:{}),r=a.props?this.props.concat(a.props):this.props,e=new x.Event(s),t=r.length;while(t--)n=r[t],e[n]=s[n];return e.target||(e.target=o),3===e.target.nodeType&&(e.target=e.target.parentNode),a.filter?a.filter(e,s):e},special:{load:{noBubble:!0},focus:{trigger:function(){return this!==V()&&this.focus?(this.focus(),!1):undefined},delegateType:"focusin"},blur:{trigger:function(){return this===V()&&this.blur?(this.blur(),!1):undefined},delegateType:"focusout"},click:{trigger:function(){return"checkbox"===this.type&&this.click&&x.nodeName(this,"input")?(this.click(),!1):undefined},_default:function(e){return x.nodeName(e.target,"a")}},beforeunload:{postDispatch:function(e){e.result!==undefined&&(e.originalEvent.returnValue=e.result)}}},simulate:function(e,t,n,r){var i=x.extend(new x.Event,n,{type:e,isSimulated:!0,originalEvent:{}});r?x.event.trigger(i,null,t):x.event.dispatch.call(t,i),i.isDefaultPrevented()&&n.preventDefault()}},x.removeEvent=function(e,t,n){e.removeEventListener&&e.removeEventListener(t,n,!1)},x.Event=function(e,t){return this instanceof x.Event?(e&&e.type?(this.originalEvent=e,this.type=e.type,this.isDefaultPrevented=e.defaultPrevented||e.getPreventDefault&&e.getPreventDefault()?U:Y):this.type=e,t&&x.extend(this,t),this.timeStamp=e&&e.timeStamp||x.now(),this[x.expando]=!0,undefined):new x.Event(e,t)},x.Event.prototype={isDefaultPrevented:Y,isPropagationStopped:Y,isImmediatePropagationStopped:Y,preventDefault:function(){var e=this.originalEvent;this.isDefaultPrevented=U,e&&e.preventDefault&&e.preventDefault()},stopPropagation:function(){var e=this.originalEvent;this.isPropagationStopped=U,e&&e.stopPropagation&&e.stopPropagation()},stopImmediatePropagation:function(){this.isImmediatePropagationStopped=U,this.stopPropagation()}},x.each({mouseenter:"mouseover",mouseleave:"mouseout"},function(e,t){x.event.special[e]={delegateType:t,bindType:t,handle:function(e){var n,r=this,i=e.relatedTarget,o=e.handleObj;return(!i||i!==r&&!x.contains(r,i))&&(e.type=o.origType,n=o.handler.apply(this,arguments),e.type=t),n}}}),x.support.focusinBubbles||x.each({focus:"focusin",blur:"focusout"},function(e,t){var n=0,r=function(e){x.event.simulate(t,e.target,x.event.fix(e),!0)};x.event.special[t]={setup:function(){0===n++&&o.addEventListener(e,r,!0)},teardown:function(){0===--n&&o.removeEventListener(e,r,!0)}}}),x.fn.extend({on:function(e,t,n,r,i){var o,s;if("object"==typeof e){"string"!=typeof t&&(n=n||t,t=undefined);for(s in e)this.on(s,t,n,e[s],i);return this}if(null==n&&null==r?(r=t,n=t=undefined):null==r&&("string"==typeof t?(r=n,n=undefined):(r=n,n=t,t=undefined)),r===!1)r=Y;else if(!r)return this;return 1===i&&(o=r,r=function(e){return x().off(e),o.apply(this,arguments)},r.guid=o.guid||(o.guid=x.guid++)),this.each(function(){x.event.add(this,e,r,n,t)})},one:function(e,t,n,r){return this.on(e,t,n,r,1)},off:function(e,t,n){var r,i;if(e&&e.preventDefault&&e.handleObj)return r=e.handleObj,x(e.delegateTarget).off(r.namespace?r.origType+"."+r.namespace:r.origType,r.selector,r.handler),this;if("object"==typeof e){for(i in e)this.off(i,t,e[i]);return this}return(t===!1||"function"==typeof t)&&(n=t,t=undefined),n===!1&&(n=Y),this.each(function(){x.event.remove(this,e,n,t)})},trigger:function(e,t){return this.each(function(){x.event.trigger(e,t,this)})},triggerHandler:function(e,t){var n=this[0];return n?x.event.trigger(e,t,n,!0):undefined}});var G=/^.[^:#\[\.,]*$/,J=/^(?:parents|prev(?:Until|All))/,Q=x.expr.match.needsContext,K={children:!0,contents:!0,next:!0,prev:!0};x.fn.extend({find:function(e){var t,n=[],r=this,i=r.length;if("string"!=typeof e)return this.pushStack(x(e).filter(function(){for(t=0;i>t;t++)if(x.contains(r[t],this))return!0}));for(t=0;i>t;t++)x.find(e,r[t],n);return n=this.pushStack(i>1?x.unique(n):n),n.selector=this.selector?this.selector+" "+e:e,n},has:function(e){var t=x(e,this),n=t.length;return this.filter(function(){var e=0;for(;n>e;e++)if(x.contains(this,t[e]))return!0})},not:function(e){return this.pushStack(et(this,e||[],!0))},filter:function(e){return this.pushStack(et(this,e||[],!1))},is:function(e){return!!et(this,"string"==typeof e&&Q.test(e)?x(e):e||[],!1).length},closest:function(e,t){var n,r=0,i=this.length,o=[],s=Q.test(e)||"string"!=typeof e?x(e,t||this.context):0;for(;i>r;r++)for(n=this[r];n&&n!==t;n=n.parentNode)if(11>n.nodeType&&(s?s.index(n)>-1:1===n.nodeType&&x.find.matchesSelector(n,e))){n=o.push(n);break}return this.pushStack(o.length>1?x.unique(o):o)},index:function(e){return e?"string"==typeof e?g.call(x(e),this[0]):g.call(this,e.jquery?e[0]:e):this[0]&&this[0].parentNode?this.first().prevAll().length:-1},add:function(e,t){var n="string"==typeof e?x(e,t):x.makeArray(e&&e.nodeType?[e]:e),r=x.merge(this.get(),n);return this.pushStack(x.unique(r))},addBack:function(e){return this.add(null==e?this.prevObject:this.prevObject.filter(e))}});function Z(e,t){while((e=e[t])&&1!==e.nodeType);return e}x.each({parent:function(e){var t=e.parentNode;return t&&11!==t.nodeType?t:null},parents:function(e){return x.dir(e,"parentNode")},parentsUntil:function(e,t,n){return x.dir(e,"parentNode",n)},next:function(e){return Z(e,"nextSibling")},prev:function(e){return Z(e,"previousSibling")},nextAll:function(e){return x.dir(e,"nextSibling")},prevAll:function(e){return x.dir(e,"previousSibling")},nextUntil:function(e,t,n){return x.dir(e,"nextSibling",n)},prevUntil:function(e,t,n){return x.dir(e,"previousSibling",n)},siblings:function(e){return x.sibling((e.parentNode||{}).firstChild,e)},children:function(e){return x.sibling(e.firstChild)},contents:function(e){return e.contentDocument||x.merge([],e.childNodes)}},function(e,t){x.fn[e]=function(n,r){var i=x.map(this,t,n);return"Until"!==e.slice(-5)&&(r=n),r&&"string"==typeof r&&(i=x.filter(r,i)),this.length>1&&(K[e]||x.unique(i),J.test(e)&&i.reverse()),this.pushStack(i)}}),x.extend({filter:function(e,t,n){var r=t[0];return n&&(e=":not("+e+")"),1===t.length&&1===r.nodeType?x.find.matchesSelector(r,e)?[r]:[]:x.find.matches(e,x.grep(t,function(e){return 1===e.nodeType}))},dir:function(e,t,n){var r=[],i=n!==undefined;while((e=e[t])&&9!==e.nodeType)if(1===e.nodeType){if(i&&x(e).is(n))break;r.push(e)}return r},sibling:function(e,t){var n=[];for(;e;e=e.nextSibling)1===e.nodeType&&e!==t&&n.push(e);return n}});function et(e,t,n){if(x.isFunction(t))return x.grep(e,function(e,r){return!!t.call(e,r,e)!==n});if(t.nodeType)return x.grep(e,function(e){return e===t!==n});if("string"==typeof t){if(G.test(t))return x.filter(t,e,n);t=x.filter(t,e)}return x.grep(e,function(e){return g.call(t,e)>=0!==n})}var tt=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,nt=/<([\w:]+)/,rt=/<|&#?\w+;/,it=/<(?:script|style|link)/i,ot=/^(?:checkbox|radio)$/i,st=/checked\s*(?:[^=]|=\s*.checked.)/i,at=/^$|\/(?:java|ecma)script/i,ut=/^true\/(.*)/,lt=/^\s*<!(?:\[CDATA\[|--)|(?:\]\]|--)>\s*$/g,ct={option:[1,"<select multiple='multiple'>","</select>"],thead:[1,"<table>","</table>"],col:[2,"<table><colgroup>","</colgroup></table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],_default:[0,"",""]};ct.optgroup=ct.option,ct.tbody=ct.tfoot=ct.colgroup=ct.caption=ct.thead,ct.th=ct.td,x.fn.extend({text:function(e){return x.access(this,function(e){return e===undefined?x.text(this):this.empty().append((this[0]&&this[0].ownerDocument||o).createTextNode(e))},null,e,arguments.length)},append:function(){return this.domManip(arguments,function(e){if(1===this.nodeType||11===this.nodeType||9===this.nodeType){var t=pt(this,e);t.appendChild(e)}})},prepend:function(){return this.domManip(arguments,function(e){if(1===this.nodeType||11===this.nodeType||9===this.nodeType){var t=pt(this,e);t.insertBefore(e,t.firstChild)}})},before:function(){return this.domManip(arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this)})},after:function(){return this.domManip(arguments,function(e){this.parentNode&&this.parentNode.insertBefore(e,this.nextSibling)})},remove:function(e,t){var n,r=e?x.filter(e,this):this,i=0;for(;null!=(n=r[i]);i++)t||1!==n.nodeType||x.cleanData(mt(n)),n.parentNode&&(t&&x.contains(n.ownerDocument,n)&&dt(mt(n,"script")),n.parentNode.removeChild(n));return this},empty:function(){var e,t=0;for(;null!=(e=this[t]);t++)1===e.nodeType&&(x.cleanData(mt(e,!1)),e.textContent="");return this},clone:function(e,t){return e=null==e?!1:e,t=null==t?e:t,this.map(function(){return x.clone(this,e,t)})},html:function(e){return x.access(this,function(e){var t=this[0]||{},n=0,r=this.length;if(e===undefined&&1===t.nodeType)return t.innerHTML;if("string"==typeof e&&!it.test(e)&&!ct[(nt.exec(e)||["",""])[1].toLowerCase()]){e=e.replace(tt,"<$1></$2>");try{for(;r>n;n++)t=this[n]||{},1===t.nodeType&&(x.cleanData(mt(t,!1)),t.innerHTML=e);t=0}catch(i){}}t&&this.empty().append(e)},null,e,arguments.length)},replaceWith:function(){var e=x.map(this,function(e){return[e.nextSibling,e.parentNode]}),t=0;return this.domManip(arguments,function(n){var r=e[t++],i=e[t++];i&&(r&&r.parentNode!==i&&(r=this.nextSibling),x(this).remove(),i.insertBefore(n,r))},!0),t?this:this.remove()},detach:function(e){return this.remove(e,!0)},domManip:function(e,t,n){e=f.apply([],e);var r,i,o,s,a,u,l=0,c=this.length,p=this,h=c-1,d=e[0],g=x.isFunction(d);if(g||!(1>=c||"string"!=typeof d||x.support.checkClone)&&st.test(d))return this.each(function(r){var i=p.eq(r);g&&(e[0]=d.call(this,r,i.html())),i.domManip(e,t,n)});if(c&&(r=x.buildFragment(e,this[0].ownerDocument,!1,!n&&this),i=r.firstChild,1===r.childNodes.length&&(r=i),i)){for(o=x.map(mt(r,"script"),ft),s=o.length;c>l;l++)a=r,l!==h&&(a=x.clone(a,!0,!0),s&&x.merge(o,mt(a,"script"))),t.call(this[l],a,l);if(s)for(u=o[o.length-1].ownerDocument,x.map(o,ht),l=0;s>l;l++)a=o[l],at.test(a.type||"")&&!q.access(a,"globalEval")&&x.contains(u,a)&&(a.src?x._evalUrl(a.src):x.globalEval(a.textContent.replace(lt,"")))}return this}}),x.each({appendTo:"append",prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"},function(e,t){x.fn[e]=function(e){var n,r=[],i=x(e),o=i.length-1,s=0;for(;o>=s;s++)n=s===o?this:this.clone(!0),x(i[s])[t](n),h.apply(r,n.get());return this.pushStack(r)}}),x.extend({clone:function(e,t,n){var r,i,o,s,a=e.cloneNode(!0),u=x.contains(e.ownerDocument,e);if(!(x.support.noCloneChecked||1!==e.nodeType&&11!==e.nodeType||x.isXMLDoc(e)))for(s=mt(a),o=mt(e),r=0,i=o.length;i>r;r++)yt(o[r],s[r]);if(t)if(n)for(o=o||mt(e),s=s||mt(a),r=0,i=o.length;i>r;r++)gt(o[r],s[r]);else gt(e,a);return s=mt(a,"script"),s.length>0&&dt(s,!u&&mt(e,"script")),a},buildFragment:function(e,t,n,r){var i,o,s,a,u,l,c=0,p=e.length,f=t.createDocumentFragment(),h=[];for(;p>c;c++)if(i=e[c],i||0===i)if("object"===x.type(i))x.merge(h,i.nodeType?[i]:i);else if(rt.test(i)){o=o||f.appendChild(t.createElement("div")),s=(nt.exec(i)||["",""])[1].toLowerCase(),a=ct[s]||ct._default,o.innerHTML=a[1]+i.replace(tt,"<$1></$2>")+a[2],l=a[0];while(l--)o=o.lastChild;x.merge(h,o.childNodes),o=f.firstChild,o.textContent=""}else h.push(t.createTextNode(i));f.textContent="",c=0;while(i=h[c++])if((!r||-1===x.inArray(i,r))&&(u=x.contains(i.ownerDocument,i),o=mt(f.appendChild(i),"script"),u&&dt(o),n)){l=0;while(i=o[l++])at.test(i.type||"")&&n.push(i)}return f},cleanData:function(e){var t,n,r,i,o,s,a=x.event.special,u=0;for(;(n=e[u])!==undefined;u++){if(F.accepts(n)&&(o=n[q.expando],o&&(t=q.cache[o]))){if(r=Object.keys(t.events||{}),r.length)for(s=0;(i=r[s])!==undefined;s++)a[i]?x.event.remove(n,i):x.removeEvent(n,i,t.handle);q.cache[o]&&delete q.cache[o]}delete L.cache[n[L.expando]]}},_evalUrl:function(e){return x.ajax({url:e,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0})}});function pt(e,t){return x.nodeName(e,"table")&&x.nodeName(1===t.nodeType?t:t.firstChild,"tr")?e.getElementsByTagName("tbody")[0]||e.appendChild(e.ownerDocument.createElement("tbody")):e}function ft(e){return e.type=(null!==e.getAttribute("type"))+"/"+e.type,e}function ht(e){var t=ut.exec(e.type);return t?e.type=t[1]:e.removeAttribute("type"),e}function dt(e,t){var n=e.length,r=0;for(;n>r;r++)q.set(e[r],"globalEval",!t||q.get(t[r],"globalEval"))}function gt(e,t){var n,r,i,o,s,a,u,l;if(1===t.nodeType){if(q.hasData(e)&&(o=q.access(e),s=q.set(t,o),l=o.events)){delete s.handle,s.events={};for(i in l)for(n=0,r=l[i].length;r>n;n++)x.event.add(t,i,l[i][n])}L.hasData(e)&&(a=L.access(e),u=x.extend({},a),L.set(t,u))}}function mt(e,t){var n=e.getElementsByTagName?e.getElementsByTagName(t||"*"):e.querySelectorAll?e.querySelectorAll(t||"*"):[];return t===undefined||t&&x.nodeName(e,t)?x.merge([e],n):n}function yt(e,t){var n=t.nodeName.toLowerCase();"input"===n&&ot.test(e.type)?t.checked=e.checked:("input"===n||"textarea"===n)&&(t.defaultValue=e.defaultValue)}x.fn.extend({wrapAll:function(e){var t;return x.isFunction(e)?this.each(function(t){x(this).wrapAll(e.call(this,t))}):(this[0]&&(t=x(e,this[0].ownerDocument).eq(0).clone(!0),this[0].parentNode&&t.insertBefore(this[0]),t.map(function(){var e=this;while(e.firstElementChild)e=e.firstElementChild;return e}).append(this)),this)},wrapInner:function(e){return x.isFunction(e)?this.each(function(t){x(this).wrapInner(e.call(this,t))}):this.each(function(){var t=x(this),n=t.contents();n.length?n.wrapAll(e):t.append(e)})},wrap:function(e){var t=x.isFunction(e);return this.each(function(n){x(this).wrapAll(t?e.call(this,n):e)})},unwrap:function(){return this.parent().each(function(){x.nodeName(this,"body")||x(this).replaceWith(this.childNodes)}).end()}});var vt,xt,bt=/^(none|table(?!-c[ea]).+)/,wt=/^margin/,Tt=RegExp("^("+b+")(.*)$","i"),Ct=RegExp("^("+b+")(?!px)[a-z%]+$","i"),kt=RegExp("^([+-])=("+b+")","i"),Nt={BODY:"block"},Et={position:"absolute",visibility:"hidden",display:"block"},St={letterSpacing:0,fontWeight:400},jt=["Top","Right","Bottom","Left"],Dt=["Webkit","O","Moz","ms"];function At(e,t){if(t in e)return t;var n=t.charAt(0).toUpperCase()+t.slice(1),r=t,i=Dt.length;while(i--)if(t=Dt[i]+n,t in e)return t;return r}function Lt(e,t){return e=t||e,"none"===x.css(e,"display")||!x.contains(e.ownerDocument,e)}function qt(t){return e.getComputedStyle(t,null)}function Ht(e,t){var n,r,i,o=[],s=0,a=e.length;for(;a>s;s++)r=e[s],r.style&&(o[s]=q.get(r,"olddisplay"),n=r.style.display,t?(o[s]||"none"!==n||(r.style.display=""),""===r.style.display&&Lt(r)&&(o[s]=q.access(r,"olddisplay",Rt(r.nodeName)))):o[s]||(i=Lt(r),(n&&"none"!==n||!i)&&q.set(r,"olddisplay",i?n:x.css(r,"display"))));for(s=0;a>s;s++)r=e[s],r.style&&(t&&"none"!==r.style.display&&""!==r.style.display||(r.style.display=t?o[s]||"":"none"));return e}x.fn.extend({css:function(e,t){return x.access(this,function(e,t,n){var r,i,o={},s=0;if(x.isArray(t)){for(r=qt(e),i=t.length;i>s;s++)o[t[s]]=x.css(e,t[s],!1,r);return o}return n!==undefined?x.style(e,t,n):x.css(e,t)},e,t,arguments.length>1)},show:function(){return Ht(this,!0)},hide:function(){return Ht(this)},toggle:function(e){return"boolean"==typeof e?e?this.show():this.hide():this.each(function(){Lt(this)?x(this).show():x(this).hide()})}}),x.extend({cssHooks:{opacity:{get:function(e,t){if(t){var n=vt(e,"opacity");return""===n?"1":n}}}},cssNumber:{columnCount:!0,fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0},cssProps:{"float":"cssFloat"},style:function(e,t,n,r){if(e&&3!==e.nodeType&&8!==e.nodeType&&e.style){var i,o,s,a=x.camelCase(t),u=e.style;return t=x.cssProps[a]||(x.cssProps[a]=At(u,a)),s=x.cssHooks[t]||x.cssHooks[a],n===undefined?s&&"get"in s&&(i=s.get(e,!1,r))!==undefined?i:u[t]:(o=typeof n,"string"===o&&(i=kt.exec(n))&&(n=(i[1]+1)*i[2]+parseFloat(x.css(e,t)),o="number"),null==n||"number"===o&&isNaN(n)||("number"!==o||x.cssNumber[a]||(n+="px"),x.support.clearCloneStyle||""!==n||0!==t.indexOf("background")||(u[t]="inherit"),s&&"set"in s&&(n=s.set(e,n,r))===undefined||(u[t]=n)),undefined)}},css:function(e,t,n,r){var i,o,s,a=x.camelCase(t);return t=x.cssProps[a]||(x.cssProps[a]=At(e.style,a)),s=x.cssHooks[t]||x.cssHooks[a],s&&"get"in s&&(i=s.get(e,!0,n)),i===undefined&&(i=vt(e,t,r)),"normal"===i&&t in St&&(i=St[t]),""===n||n?(o=parseFloat(i),n===!0||x.isNumeric(o)?o||0:i):i}}),vt=function(e,t,n){var r,i,o,s=n||qt(e),a=s?s.getPropertyValue(t)||s[t]:undefined,u=e.style;return s&&(""!==a||x.contains(e.ownerDocument,e)||(a=x.style(e,t)),Ct.test(a)&&wt.test(t)&&(r=u.width,i=u.minWidth,o=u.maxWidth,u.minWidth=u.maxWidth=u.width=a,a=s.width,u.width=r,u.minWidth=i,u.maxWidth=o)),a};function Ot(e,t,n){var r=Tt.exec(t);return r?Math.max(0,r[1]-(n||0))+(r[2]||"px"):t}function Ft(e,t,n,r,i){var o=n===(r?"border":"content")?4:"width"===t?1:0,s=0;for(;4>o;o+=2)"margin"===n&&(s+=x.css(e,n+jt[o],!0,i)),r?("content"===n&&(s-=x.css(e,"padding"+jt[o],!0,i)),"margin"!==n&&(s-=x.css(e,"border"+jt[o]+"Width",!0,i))):(s+=x.css(e,"padding"+jt[o],!0,i),"padding"!==n&&(s+=x.css(e,"border"+jt[o]+"Width",!0,i)));return s}function Pt(e,t,n){var r=!0,i="width"===t?e.offsetWidth:e.offsetHeight,o=qt(e),s=x.support.boxSizing&&"border-box"===x.css(e,"boxSizing",!1,o);if(0>=i||null==i){if(i=vt(e,t,o),(0>i||null==i)&&(i=e.style[t]),Ct.test(i))return i;r=s&&(x.support.boxSizingReliable||i===e.style[t]),i=parseFloat(i)||0}return i+Ft(e,t,n||(s?"border":"content"),r,o)+"px"}function Rt(e){var t=o,n=Nt[e];return n||(n=Mt(e,t),"none"!==n&&n||(xt=(xt||x("<iframe frameborder='0' width='0' height='0'/>").css("cssText","display:block !important")).appendTo(t.documentElement),t=(xt[0].contentWindow||xt[0].contentDocument).document,t.write("<!doctype html><html><body>"),t.close(),n=Mt(e,t),xt.detach()),Nt[e]=n),n}function Mt(e,t){var n=x(t.createElement(e)).appendTo(t.body),r=x.css(n[0],"display");return n.remove(),r}x.each(["height","width"],function(e,t){x.cssHooks[t]={get:function(e,n,r){return n?0===e.offsetWidth&&bt.test(x.css(e,"display"))?x.swap(e,Et,function(){return Pt(e,t,r)}):Pt(e,t,r):undefined},set:function(e,n,r){var i=r&&qt(e);return Ot(e,n,r?Ft(e,t,r,x.support.boxSizing&&"border-box"===x.css(e,"boxSizing",!1,i),i):0)}}}),x(function(){x.support.reliableMarginRight||(x.cssHooks.marginRight={get:function(e,t){return t?x.swap(e,{display:"inline-block"},vt,[e,"marginRight"]):undefined}}),!x.support.pixelPosition&&x.fn.position&&x.each(["top","left"],function(e,t){x.cssHooks[t]={get:function(e,n){return n?(n=vt(e,t),Ct.test(n)?x(e).position()[t]+"px":n):undefined}}})}),x.expr&&x.expr.filters&&(x.expr.filters.hidden=function(e){return 0>=e.offsetWidth&&0>=e.offsetHeight},x.expr.filters.visible=function(e){return!x.expr.filters.hidden(e)}),x.each({margin:"",padding:"",border:"Width"},function(e,t){x.cssHooks[e+t]={expand:function(n){var r=0,i={},o="string"==typeof n?n.split(" "):[n];for(;4>r;r++)i[e+jt[r]+t]=o[r]||o[r-2]||o[0];return i}},wt.test(e)||(x.cssHooks[e+t].set=Ot)});var Wt=/%20/g,$t=/\[\]$/,Bt=/\r?\n/g,It=/^(?:submit|button|image|reset|file)$/i,zt=/^(?:input|select|textarea|keygen)/i;x.fn.extend({serialize:function(){return x.param(this.serializeArray())},serializeArray:function(){return this.map(function(){var e=x.prop(this,"elements");return e?x.makeArray(e):this}).filter(function(){var e=this.type;return this.name&&!x(this).is(":disabled")&&zt.test(this.nodeName)&&!It.test(e)&&(this.checked||!ot.test(e))}).map(function(e,t){var n=x(this).val();return null==n?null:x.isArray(n)?x.map(n,function(e){return{name:t.name,value:e.replace(Bt,"\r\n")}}):{name:t.name,value:n.replace(Bt,"\r\n")}}).get()}}),x.param=function(e,t){var n,r=[],i=function(e,t){t=x.isFunction(t)?t():null==t?"":t,r[r.length]=encodeURIComponent(e)+"="+encodeURIComponent(t)};if(t===undefined&&(t=x.ajaxSettings&&x.ajaxSettings.traditional),x.isArray(e)||e.jquery&&!x.isPlainObject(e))x.each(e,function(){i(this.name,this.value)});else for(n in e)_t(n,e[n],t,i);return r.join("&").replace(Wt,"+")};function _t(e,t,n,r){var i;if(x.isArray(t))x.each(t,function(t,i){n||$t.test(e)?r(e,i):_t(e+"["+("object"==typeof i?t:"")+"]",i,n,r)});else if(n||"object"!==x.type(t))r(e,t);else for(i in t)_t(e+"["+i+"]",t[i],n,r)}x.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),function(e,t){x.fn[t]=function(e,n){return arguments.length>0?this.on(t,null,e,n):this.trigger(t)}}),x.fn.extend({hover:function(e,t){return this.mouseenter(e).mouseleave(t||e)},bind:function(e,t,n){return this.on(e,null,t,n)},unbind:function(e,t){return this.off(e,null,t)
},delegate:function(e,t,n,r){return this.on(t,e,n,r)},undelegate:function(e,t,n){return 1===arguments.length?this.off(e,"**"):this.off(t,e||"**",n)}});var Xt,Ut,Yt=x.now(),Vt=/\?/,Gt=/#.*$/,Jt=/([?&])_=[^&]*/,Qt=/^(.*?):[ \t]*([^\r\n]*)$/gm,Kt=/^(?:about|app|app-storage|.+-extension|file|res|widget):$/,Zt=/^(?:GET|HEAD)$/,en=/^\/\//,tn=/^([\w.+-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nn=x.fn.load,rn={},on={},sn="*/".concat("*");try{Ut=i.href}catch(an){Ut=o.createElement("a"),Ut.href="",Ut=Ut.href}Xt=tn.exec(Ut.toLowerCase())||[];function un(e){return function(t,n){"string"!=typeof t&&(n=t,t="*");var r,i=0,o=t.toLowerCase().match(w)||[];if(x.isFunction(n))while(r=o[i++])"+"===r[0]?(r=r.slice(1)||"*",(e[r]=e[r]||[]).unshift(n)):(e[r]=e[r]||[]).push(n)}}function ln(e,t,n,r){var i={},o=e===on;function s(a){var u;return i[a]=!0,x.each(e[a]||[],function(e,a){var l=a(t,n,r);return"string"!=typeof l||o||i[l]?o?!(u=l):undefined:(t.dataTypes.unshift(l),s(l),!1)}),u}return s(t.dataTypes[0])||!i["*"]&&s("*")}function cn(e,t){var n,r,i=x.ajaxSettings.flatOptions||{};for(n in t)t[n]!==undefined&&((i[n]?e:r||(r={}))[n]=t[n]);return r&&x.extend(!0,e,r),e}x.fn.load=function(e,t,n){if("string"!=typeof e&&nn)return nn.apply(this,arguments);var r,i,o,s=this,a=e.indexOf(" ");return a>=0&&(r=e.slice(a),e=e.slice(0,a)),x.isFunction(t)?(n=t,t=undefined):t&&"object"==typeof t&&(i="POST"),s.length>0&&x.ajax({url:e,type:i,dataType:"html",data:t}).done(function(e){o=arguments,s.html(r?x("<div>").append(x.parseHTML(e)).find(r):e)}).complete(n&&function(e,t){s.each(n,o||[e.responseText,t,e])}),this},x.each(["ajaxStart","ajaxStop","ajaxComplete","ajaxError","ajaxSuccess","ajaxSend"],function(e,t){x.fn[t]=function(e){return this.on(t,e)}}),x.extend({active:0,lastModified:{},etag:{},ajaxSettings:{url:Ut,type:"GET",isLocal:Kt.test(Xt[1]),global:!0,processData:!0,async:!0,contentType:"application/x-www-form-urlencoded; charset=UTF-8",accepts:{"*":sn,text:"text/plain",html:"text/html",xml:"application/xml, text/xml",json:"application/json, text/javascript"},contents:{xml:/xml/,html:/html/,json:/json/},responseFields:{xml:"responseXML",text:"responseText",json:"responseJSON"},converters:{"* text":String,"text html":!0,"text json":x.parseJSON,"text xml":x.parseXML},flatOptions:{url:!0,context:!0}},ajaxSetup:function(e,t){return t?cn(cn(e,x.ajaxSettings),t):cn(x.ajaxSettings,e)},ajaxPrefilter:un(rn),ajaxTransport:un(on),ajax:function(e,t){"object"==typeof e&&(t=e,e=undefined),t=t||{};var n,r,i,o,s,a,u,l,c=x.ajaxSetup({},t),p=c.context||c,f=c.context&&(p.nodeType||p.jquery)?x(p):x.event,h=x.Deferred(),d=x.Callbacks("once memory"),g=c.statusCode||{},m={},y={},v=0,b="canceled",T={readyState:0,getResponseHeader:function(e){var t;if(2===v){if(!o){o={};while(t=Qt.exec(i))o[t[1].toLowerCase()]=t[2]}t=o[e.toLowerCase()]}return null==t?null:t},getAllResponseHeaders:function(){return 2===v?i:null},setRequestHeader:function(e,t){var n=e.toLowerCase();return v||(e=y[n]=y[n]||e,m[e]=t),this},overrideMimeType:function(e){return v||(c.mimeType=e),this},statusCode:function(e){var t;if(e)if(2>v)for(t in e)g[t]=[g[t],e[t]];else T.always(e[T.status]);return this},abort:function(e){var t=e||b;return n&&n.abort(t),k(0,t),this}};if(h.promise(T).complete=d.add,T.success=T.done,T.error=T.fail,c.url=((e||c.url||Ut)+"").replace(Gt,"").replace(en,Xt[1]+"//"),c.type=t.method||t.type||c.method||c.type,c.dataTypes=x.trim(c.dataType||"*").toLowerCase().match(w)||[""],null==c.crossDomain&&(a=tn.exec(c.url.toLowerCase()),c.crossDomain=!(!a||a[1]===Xt[1]&&a[2]===Xt[2]&&(a[3]||("http:"===a[1]?"80":"443"))===(Xt[3]||("http:"===Xt[1]?"80":"443")))),c.data&&c.processData&&"string"!=typeof c.data&&(c.data=x.param(c.data,c.traditional)),ln(rn,c,t,T),2===v)return T;u=c.global,u&&0===x.active++&&x.event.trigger("ajaxStart"),c.type=c.type.toUpperCase(),c.hasContent=!Zt.test(c.type),r=c.url,c.hasContent||(c.data&&(r=c.url+=(Vt.test(r)?"&":"?")+c.data,delete c.data),c.cache===!1&&(c.url=Jt.test(r)?r.replace(Jt,"$1_="+Yt++):r+(Vt.test(r)?"&":"?")+"_="+Yt++)),c.ifModified&&(x.lastModified[r]&&T.setRequestHeader("If-Modified-Since",x.lastModified[r]),x.etag[r]&&T.setRequestHeader("If-None-Match",x.etag[r])),(c.data&&c.hasContent&&c.contentType!==!1||t.contentType)&&T.setRequestHeader("Content-Type",c.contentType),T.setRequestHeader("Accept",c.dataTypes[0]&&c.accepts[c.dataTypes[0]]?c.accepts[c.dataTypes[0]]+("*"!==c.dataTypes[0]?", "+sn+"; q=0.01":""):c.accepts["*"]);for(l in c.headers)T.setRequestHeader(l,c.headers[l]);if(c.beforeSend&&(c.beforeSend.call(p,T,c)===!1||2===v))return T.abort();b="abort";for(l in{success:1,error:1,complete:1})T[l](c[l]);if(n=ln(on,c,t,T)){T.readyState=1,u&&f.trigger("ajaxSend",[T,c]),c.async&&c.timeout>0&&(s=setTimeout(function(){T.abort("timeout")},c.timeout));try{v=1,n.send(m,k)}catch(C){if(!(2>v))throw C;k(-1,C)}}else k(-1,"No Transport");function k(e,t,o,a){var l,m,y,b,w,C=t;2!==v&&(v=2,s&&clearTimeout(s),n=undefined,i=a||"",T.readyState=e>0?4:0,l=e>=200&&300>e||304===e,o&&(b=pn(c,T,o)),b=fn(c,b,T,l),l?(c.ifModified&&(w=T.getResponseHeader("Last-Modified"),w&&(x.lastModified[r]=w),w=T.getResponseHeader("etag"),w&&(x.etag[r]=w)),204===e||"HEAD"===c.type?C="nocontent":304===e?C="notmodified":(C=b.state,m=b.data,y=b.error,l=!y)):(y=C,(e||!C)&&(C="error",0>e&&(e=0))),T.status=e,T.statusText=(t||C)+"",l?h.resolveWith(p,[m,C,T]):h.rejectWith(p,[T,C,y]),T.statusCode(g),g=undefined,u&&f.trigger(l?"ajaxSuccess":"ajaxError",[T,c,l?m:y]),d.fireWith(p,[T,C]),u&&(f.trigger("ajaxComplete",[T,c]),--x.active||x.event.trigger("ajaxStop")))}return T},getJSON:function(e,t,n){return x.get(e,t,n,"json")},getScript:function(e,t){return x.get(e,undefined,t,"script")}}),x.each(["get","post"],function(e,t){x[t]=function(e,n,r,i){return x.isFunction(n)&&(i=i||r,r=n,n=undefined),x.ajax({url:e,type:t,dataType:i,data:n,success:r})}});function pn(e,t,n){var r,i,o,s,a=e.contents,u=e.dataTypes;while("*"===u[0])u.shift(),r===undefined&&(r=e.mimeType||t.getResponseHeader("Content-Type"));if(r)for(i in a)if(a[i]&&a[i].test(r)){u.unshift(i);break}if(u[0]in n)o=u[0];else{for(i in n){if(!u[0]||e.converters[i+" "+u[0]]){o=i;break}s||(s=i)}o=o||s}return o?(o!==u[0]&&u.unshift(o),n[o]):undefined}function fn(e,t,n,r){var i,o,s,a,u,l={},c=e.dataTypes.slice();if(c[1])for(s in e.converters)l[s.toLowerCase()]=e.converters[s];o=c.shift();while(o)if(e.responseFields[o]&&(n[e.responseFields[o]]=t),!u&&r&&e.dataFilter&&(t=e.dataFilter(t,e.dataType)),u=o,o=c.shift())if("*"===o)o=u;else if("*"!==u&&u!==o){if(s=l[u+" "+o]||l["* "+o],!s)for(i in l)if(a=i.split(" "),a[1]===o&&(s=l[u+" "+a[0]]||l["* "+a[0]])){s===!0?s=l[i]:l[i]!==!0&&(o=a[0],c.unshift(a[1]));break}if(s!==!0)if(s&&e["throws"])t=s(t);else try{t=s(t)}catch(p){return{state:"parsererror",error:s?p:"No conversion from "+u+" to "+o}}}return{state:"success",data:t}}x.ajaxSetup({accepts:{script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"},contents:{script:/(?:java|ecma)script/},converters:{"text script":function(e){return x.globalEval(e),e}}}),x.ajaxPrefilter("script",function(e){e.cache===undefined&&(e.cache=!1),e.crossDomain&&(e.type="GET")}),x.ajaxTransport("script",function(e){if(e.crossDomain){var t,n;return{send:function(r,i){t=x("<script>").prop({async:!0,charset:e.scriptCharset,src:e.url}).on("load error",n=function(e){t.remove(),n=null,e&&i("error"===e.type?404:200,e.type)}),o.head.appendChild(t[0])},abort:function(){n&&n()}}}});var hn=[],dn=/(=)\?(?=&|$)|\?\?/;x.ajaxSetup({jsonp:"callback",jsonpCallback:function(){var e=hn.pop()||x.expando+"_"+Yt++;return this[e]=!0,e}}),x.ajaxPrefilter("json jsonp",function(t,n,r){var i,o,s,a=t.jsonp!==!1&&(dn.test(t.url)?"url":"string"==typeof t.data&&!(t.contentType||"").indexOf("application/x-www-form-urlencoded")&&dn.test(t.data)&&"data");return a||"jsonp"===t.dataTypes[0]?(i=t.jsonpCallback=x.isFunction(t.jsonpCallback)?t.jsonpCallback():t.jsonpCallback,a?t[a]=t[a].replace(dn,"$1"+i):t.jsonp!==!1&&(t.url+=(Vt.test(t.url)?"&":"?")+t.jsonp+"="+i),t.converters["script json"]=function(){return s||x.error(i+" was not called"),s[0]},t.dataTypes[0]="json",o=e[i],e[i]=function(){s=arguments},r.always(function(){e[i]=o,t[i]&&(t.jsonpCallback=n.jsonpCallback,hn.push(i)),s&&x.isFunction(o)&&o(s[0]),s=o=undefined}),"script"):undefined}),x.ajaxSettings.xhr=function(){try{return new XMLHttpRequest}catch(e){}};var gn=x.ajaxSettings.xhr(),mn={0:200,1223:204},yn=0,vn={};e.ActiveXObject&&x(e).on("unload",function(){for(var e in vn)vn[e]();vn=undefined}),x.support.cors=!!gn&&"withCredentials"in gn,x.support.ajax=gn=!!gn,x.ajaxTransport(function(e){var t;return x.support.cors||gn&&!e.crossDomain?{send:function(n,r){var i,o,s=e.xhr();if(s.open(e.type,e.url,e.async,e.username,e.password),e.xhrFields)for(i in e.xhrFields)s[i]=e.xhrFields[i];e.mimeType&&s.overrideMimeType&&s.overrideMimeType(e.mimeType),e.crossDomain||n["X-Requested-With"]||(n["X-Requested-With"]="XMLHttpRequest");for(i in n)s.setRequestHeader(i,n[i]);t=function(e){return function(){t&&(delete vn[o],t=s.onload=s.onerror=null,"abort"===e?s.abort():"error"===e?r(s.status||404,s.statusText):r(mn[s.status]||s.status,s.statusText,"string"==typeof s.responseText?{text:s.responseText}:undefined,s.getAllResponseHeaders()))}},s.onload=t(),s.onerror=t("error"),t=vn[o=yn++]=t("abort"),s.send(e.hasContent&&e.data||null)},abort:function(){t&&t()}}:undefined});var xn,bn,wn=/^(?:toggle|show|hide)$/,Tn=RegExp("^(?:([+-])=|)("+b+")([a-z%]*)$","i"),Cn=/queueHooks$/,kn=[An],Nn={"*":[function(e,t){var n=this.createTween(e,t),r=n.cur(),i=Tn.exec(t),o=i&&i[3]||(x.cssNumber[e]?"":"px"),s=(x.cssNumber[e]||"px"!==o&&+r)&&Tn.exec(x.css(n.elem,e)),a=1,u=20;if(s&&s[3]!==o){o=o||s[3],i=i||[],s=+r||1;do a=a||".5",s/=a,x.style(n.elem,e,s+o);while(a!==(a=n.cur()/r)&&1!==a&&--u)}return i&&(s=n.start=+s||+r||0,n.unit=o,n.end=i[1]?s+(i[1]+1)*i[2]:+i[2]),n}]};function En(){return setTimeout(function(){xn=undefined}),xn=x.now()}function Sn(e,t,n){var r,i=(Nn[t]||[]).concat(Nn["*"]),o=0,s=i.length;for(;s>o;o++)if(r=i[o].call(n,t,e))return r}function jn(e,t,n){var r,i,o=0,s=kn.length,a=x.Deferred().always(function(){delete u.elem}),u=function(){if(i)return!1;var t=xn||En(),n=Math.max(0,l.startTime+l.duration-t),r=n/l.duration||0,o=1-r,s=0,u=l.tweens.length;for(;u>s;s++)l.tweens[s].run(o);return a.notifyWith(e,[l,o,n]),1>o&&u?n:(a.resolveWith(e,[l]),!1)},l=a.promise({elem:e,props:x.extend({},t),opts:x.extend(!0,{specialEasing:{}},n),originalProperties:t,originalOptions:n,startTime:xn||En(),duration:n.duration,tweens:[],createTween:function(t,n){var r=x.Tween(e,l.opts,t,n,l.opts.specialEasing[t]||l.opts.easing);return l.tweens.push(r),r},stop:function(t){var n=0,r=t?l.tweens.length:0;if(i)return this;for(i=!0;r>n;n++)l.tweens[n].run(1);return t?a.resolveWith(e,[l,t]):a.rejectWith(e,[l,t]),this}}),c=l.props;for(Dn(c,l.opts.specialEasing);s>o;o++)if(r=kn[o].call(l,e,c,l.opts))return r;return x.map(c,Sn,l),x.isFunction(l.opts.start)&&l.opts.start.call(e,l),x.fx.timer(x.extend(u,{elem:e,anim:l,queue:l.opts.queue})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)}function Dn(e,t){var n,r,i,o,s;for(n in e)if(r=x.camelCase(n),i=t[r],o=e[n],x.isArray(o)&&(i=o[1],o=e[n]=o[0]),n!==r&&(e[r]=o,delete e[n]),s=x.cssHooks[r],s&&"expand"in s){o=s.expand(o),delete e[r];for(n in o)n in e||(e[n]=o[n],t[n]=i)}else t[r]=i}x.Animation=x.extend(jn,{tweener:function(e,t){x.isFunction(e)?(t=e,e=["*"]):e=e.split(" ");var n,r=0,i=e.length;for(;i>r;r++)n=e[r],Nn[n]=Nn[n]||[],Nn[n].unshift(t)},prefilter:function(e,t){t?kn.unshift(e):kn.push(e)}});function An(e,t,n){var r,i,o,s,a,u,l=this,c={},p=e.style,f=e.nodeType&&Lt(e),h=q.get(e,"fxshow");n.queue||(a=x._queueHooks(e,"fx"),null==a.unqueued&&(a.unqueued=0,u=a.empty.fire,a.empty.fire=function(){a.unqueued||u()}),a.unqueued++,l.always(function(){l.always(function(){a.unqueued--,x.queue(e,"fx").length||a.empty.fire()})})),1===e.nodeType&&("height"in t||"width"in t)&&(n.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===x.css(e,"display")&&"none"===x.css(e,"float")&&(p.display="inline-block")),n.overflow&&(p.overflow="hidden",l.always(function(){p.overflow=n.overflow[0],p.overflowX=n.overflow[1],p.overflowY=n.overflow[2]}));for(r in t)if(i=t[r],wn.exec(i)){if(delete t[r],o=o||"toggle"===i,i===(f?"hide":"show")){if("show"!==i||!h||h[r]===undefined)continue;f=!0}c[r]=h&&h[r]||x.style(e,r)}if(!x.isEmptyObject(c)){h?"hidden"in h&&(f=h.hidden):h=q.access(e,"fxshow",{}),o&&(h.hidden=!f),f?x(e).show():l.done(function(){x(e).hide()}),l.done(function(){var t;q.remove(e,"fxshow");for(t in c)x.style(e,t,c[t])});for(r in c)s=Sn(f?h[r]:0,r,l),r in h||(h[r]=s.start,f&&(s.end=s.start,s.start="width"===r||"height"===r?1:0))}}function Ln(e,t,n,r,i){return new Ln.prototype.init(e,t,n,r,i)}x.Tween=Ln,Ln.prototype={constructor:Ln,init:function(e,t,n,r,i,o){this.elem=e,this.prop=n,this.easing=i||"swing",this.options=t,this.start=this.now=this.cur(),this.end=r,this.unit=o||(x.cssNumber[n]?"":"px")},cur:function(){var e=Ln.propHooks[this.prop];return e&&e.get?e.get(this):Ln.propHooks._default.get(this)},run:function(e){var t,n=Ln.propHooks[this.prop];return this.pos=t=this.options.duration?x.easing[this.easing](e,this.options.duration*e,0,1,this.options.duration):e,this.now=(this.end-this.start)*t+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),n&&n.set?n.set(this):Ln.propHooks._default.set(this),this}},Ln.prototype.init.prototype=Ln.prototype,Ln.propHooks={_default:{get:function(e){var t;return null==e.elem[e.prop]||e.elem.style&&null!=e.elem.style[e.prop]?(t=x.css(e.elem,e.prop,""),t&&"auto"!==t?t:0):e.elem[e.prop]},set:function(e){x.fx.step[e.prop]?x.fx.step[e.prop](e):e.elem.style&&(null!=e.elem.style[x.cssProps[e.prop]]||x.cssHooks[e.prop])?x.style(e.elem,e.prop,e.now+e.unit):e.elem[e.prop]=e.now}}},Ln.propHooks.scrollTop=Ln.propHooks.scrollLeft={set:function(e){e.elem.nodeType&&e.elem.parentNode&&(e.elem[e.prop]=e.now)}},x.each(["toggle","show","hide"],function(e,t){var n=x.fn[t];x.fn[t]=function(e,r,i){return null==e||"boolean"==typeof e?n.apply(this,arguments):this.animate(qn(t,!0),e,r,i)}}),x.fn.extend({fadeTo:function(e,t,n,r){return this.filter(Lt).css("opacity",0).show().end().animate({opacity:t},e,n,r)},animate:function(e,t,n,r){var i=x.isEmptyObject(e),o=x.speed(t,n,r),s=function(){var t=jn(this,x.extend({},e),o);(i||q.get(this,"finish"))&&t.stop(!0)};return s.finish=s,i||o.queue===!1?this.each(s):this.queue(o.queue,s)},stop:function(e,t,n){var r=function(e){var t=e.stop;delete e.stop,t(n)};return"string"!=typeof e&&(n=t,t=e,e=undefined),t&&e!==!1&&this.queue(e||"fx",[]),this.each(function(){var t=!0,i=null!=e&&e+"queueHooks",o=x.timers,s=q.get(this);if(i)s[i]&&s[i].stop&&r(s[i]);else for(i in s)s[i]&&s[i].stop&&Cn.test(i)&&r(s[i]);for(i=o.length;i--;)o[i].elem!==this||null!=e&&o[i].queue!==e||(o[i].anim.stop(n),t=!1,o.splice(i,1));(t||!n)&&x.dequeue(this,e)})},finish:function(e){return e!==!1&&(e=e||"fx"),this.each(function(){var t,n=q.get(this),r=n[e+"queue"],i=n[e+"queueHooks"],o=x.timers,s=r?r.length:0;for(n.finish=!0,x.queue(this,e,[]),i&&i.stop&&i.stop.call(this,!0),t=o.length;t--;)o[t].elem===this&&o[t].queue===e&&(o[t].anim.stop(!0),o.splice(t,1));for(t=0;s>t;t++)r[t]&&r[t].finish&&r[t].finish.call(this);delete n.finish})}});function qn(e,t){var n,r={height:e},i=0;for(t=t?1:0;4>i;i+=2-t)n=jt[i],r["margin"+n]=r["padding"+n]=e;return t&&(r.opacity=r.width=e),r}x.each({slideDown:qn("show"),slideUp:qn("hide"),slideToggle:qn("toggle"),fadeIn:{opacity:"show"},fadeOut:{opacity:"hide"},fadeToggle:{opacity:"toggle"}},function(e,t){x.fn[e]=function(e,n,r){return this.animate(t,e,n,r)}}),x.speed=function(e,t,n){var r=e&&"object"==typeof e?x.extend({},e):{complete:n||!n&&t||x.isFunction(e)&&e,duration:e,easing:n&&t||t&&!x.isFunction(t)&&t};return r.duration=x.fx.off?0:"number"==typeof r.duration?r.duration:r.duration in x.fx.speeds?x.fx.speeds[r.duration]:x.fx.speeds._default,(null==r.queue||r.queue===!0)&&(r.queue="fx"),r.old=r.complete,r.complete=function(){x.isFunction(r.old)&&r.old.call(this),r.queue&&x.dequeue(this,r.queue)},r},x.easing={linear:function(e){return e},swing:function(e){return.5-Math.cos(e*Math.PI)/2}},x.timers=[],x.fx=Ln.prototype.init,x.fx.tick=function(){var e,t=x.timers,n=0;for(xn=x.now();t.length>n;n++)e=t[n],e()||t[n]!==e||t.splice(n--,1);t.length||x.fx.stop(),xn=undefined},x.fx.timer=function(e){e()&&x.timers.push(e)&&x.fx.start()},x.fx.interval=13,x.fx.start=function(){bn||(bn=setInterval(x.fx.tick,x.fx.interval))},x.fx.stop=function(){clearInterval(bn),bn=null},x.fx.speeds={slow:600,fast:200,_default:400},x.fx.step={},x.expr&&x.expr.filters&&(x.expr.filters.animated=function(e){return x.grep(x.timers,function(t){return e===t.elem}).length}),x.fn.offset=function(e){if(arguments.length)return e===undefined?this:this.each(function(t){x.offset.setOffset(this,e,t)});var t,n,i=this[0],o={top:0,left:0},s=i&&i.ownerDocument;if(s)return t=s.documentElement,x.contains(t,i)?(typeof i.getBoundingClientRect!==r&&(o=i.getBoundingClientRect()),n=Hn(s),{top:o.top+n.pageYOffset-t.clientTop,left:o.left+n.pageXOffset-t.clientLeft}):o},x.offset={setOffset:function(e,t,n){var r,i,o,s,a,u,l,c=x.css(e,"position"),p=x(e),f={};"static"===c&&(e.style.position="relative"),a=p.offset(),o=x.css(e,"top"),u=x.css(e,"left"),l=("absolute"===c||"fixed"===c)&&(o+u).indexOf("auto")>-1,l?(r=p.position(),s=r.top,i=r.left):(s=parseFloat(o)||0,i=parseFloat(u)||0),x.isFunction(t)&&(t=t.call(e,n,a)),null!=t.top&&(f.top=t.top-a.top+s),null!=t.left&&(f.left=t.left-a.left+i),"using"in t?t.using.call(e,f):p.css(f)}},x.fn.extend({position:function(){if(this[0]){var e,t,n=this[0],r={top:0,left:0};return"fixed"===x.css(n,"position")?t=n.getBoundingClientRect():(e=this.offsetParent(),t=this.offset(),x.nodeName(e[0],"html")||(r=e.offset()),r.top+=x.css(e[0],"borderTopWidth",!0),r.left+=x.css(e[0],"borderLeftWidth",!0)),{top:t.top-r.top-x.css(n,"marginTop",!0),left:t.left-r.left-x.css(n,"marginLeft",!0)}}},offsetParent:function(){return this.map(function(){var e=this.offsetParent||s;while(e&&!x.nodeName(e,"html")&&"static"===x.css(e,"position"))e=e.offsetParent;return e||s})}}),x.each({scrollLeft:"pageXOffset",scrollTop:"pageYOffset"},function(t,n){var r="pageYOffset"===n;x.fn[t]=function(i){return x.access(this,function(t,i,o){var s=Hn(t);return o===undefined?s?s[n]:t[i]:(s?s.scrollTo(r?e.pageXOffset:o,r?o:e.pageYOffset):t[i]=o,undefined)},t,i,arguments.length,null)}});function Hn(e){return x.isWindow(e)?e:9===e.nodeType&&e.defaultView}x.each({Height:"height",Width:"width"},function(e,t){x.each({padding:"inner"+e,content:t,"":"outer"+e},function(n,r){x.fn[r]=function(r,i){var o=arguments.length&&(n||"boolean"!=typeof r),s=n||(r===!0||i===!0?"margin":"border");return x.access(this,function(t,n,r){var i;return x.isWindow(t)?t.document.documentElement["client"+e]:9===t.nodeType?(i=t.documentElement,Math.max(t.body["scroll"+e],i["scroll"+e],t.body["offset"+e],i["offset"+e],i["client"+e])):r===undefined?x.css(t,n,s):x.style(t,n,r,s)},t,o?r:undefined,o,null)}})}),x.fn.size=function(){return this.length},x.fn.andSelf=x.fn.addBack,"object"==typeof module&&module&&"object"==typeof module.exports?module.exports=x:"function"==typeof define&&define.amd&&define("jquery",[],function(){return x}),"object"==typeof e&&"object"==typeof e.document&&(e.jQuery=e.$=x)})(window);

}

modularjs.loaded["lib.jquery"] = true;


if (!modularjs.loaded["lib.jquerynoconflicts"]) {
var $j = jQuery.noConflict();

}

modularjs.loaded["lib.jquerynoconflicts"] = true;



if (!modularjs.loaded["fitbank.util"]) {
include("lib.prototype");

if (!modularjs.loaded["lib.split"]) {
/*!
 * Cross-Browser Split 1.1.1
 * Copyright 2007-2012 Steven Levithan <stevenlevithan.com>
 * Available under the MIT License
 * ECMAScript compliant, uniform cross-browser split method
 */

/**
 * Splits a string into an array of strings using a regex or string separator. Matches of the
 * separator are not included in the result array. However, if `separator` is a regex that contains
 * capturing groups, backreferences are spliced into the result each time `separator` is matched.
 * Fixes browser bugs compared to the native `String.prototype.split` and can be used reliably
 * cross-browser.
 * @param {String} str String to split.
 * @param {RegExp|String} separator Regex or string to use for separating the string.
 * @param {Number} [limit] Maximum number of items to include in the result array.
 * @returns {Array} Array of substrings.
 * @example
 *
 * // Basic use
 * split('a b c d', ' ');
 * // -> ['a', 'b', 'c', 'd']
 *
 * // With limit
 * split('a b c d', ' ', 2);
 * // -> ['a', 'b']
 *
 * // Backreferences in result array
 * split('..word1 word2..', /([a-z]+)(\d+)/i);
 * // -> ['..', 'word', '1', ' ', 'word', '2', '..']
 */
var split;

// Avoid running twice; that would break the `nativeSplit` reference
split = split || function (undef) {

    var nativeSplit = String.prototype.split,
        compliantExecNpcg = /()??/.exec("")[1] === undef, // NPCG: nonparticipating capturing group
        self;

    self = function (str, separator, limit) {
        // If `separator` is not a regex, use `nativeSplit`
        if (Object.prototype.toString.call(separator) !== "[object RegExp]") {
            return nativeSplit.call(str, separator, limit);
        }
        var output = [],
            flags = (separator.ignoreCase ? "i" : "") +
                    (separator.multiline  ? "m" : "") +
                    (separator.extended   ? "x" : "") + // Proposed for ES6
                    (separator.sticky     ? "y" : ""), // Firefox 3+
            lastLastIndex = 0,
            // Make `global` and avoid `lastIndex` issues by working with a copy
            separator = new RegExp(separator.source, flags + "g"),
            separator2, match, lastIndex, lastLength;
        str += ""; // Type-convert
        if (!compliantExecNpcg) {
            // Doesn't need flags gy, but they don't hurt
            separator2 = new RegExp("^" + separator.source + "$(?!\\s)", flags);
        }
        /* Values for `limit`, per the spec:
         * If undefined: 4294967295 // Math.pow(2, 32) - 1
         * If 0, Infinity, or NaN: 0
         * If positive number: limit = Math.floor(limit); if (limit > 4294967295) limit -= 4294967296;
         * If negative number: 4294967296 - Math.floor(Math.abs(limit))
         * If other: Type-convert, then use the above rules
         */
        limit = limit === undef ?
            -1 >>> 0 : // Math.pow(2, 32) - 1
            limit >>> 0; // ToUint32(limit)
        while (match = separator.exec(str)) {
            // `separator.lastIndex` is not reliable cross-browser
            lastIndex = match.index + match[0].length;
            if (lastIndex > lastLastIndex) {
                output.push(str.slice(lastLastIndex, match.index));
                // Fix browsers whose `exec` methods don't consistently return `undefined` for
                // nonparticipating capturing groups
                if (!compliantExecNpcg && match.length > 1) {
                    match[0].replace(separator2, function () {
                        for (var i = 1; i < arguments.length - 2; i++) {
                            if (arguments[i] === undef) {
                                match[i] = undef;
                            }
                        }
                    });
                }
                if (match.length > 1 && match.index < str.length) {
                    Array.prototype.push.apply(output, match.slice(1));
                }
                lastLength = match[0].length;
                lastLastIndex = lastIndex;
                if (output.length >= limit) {
                    break;
                }
            }
            if (separator.lastIndex === match.index) {
                separator.lastIndex++; // Avoid an infinite loop
            }
        }
        if (lastLastIndex === str.length) {
            if (lastLength || !separator.test("")) {
                output.push("");
            }
        } else {
            output.push(str.slice(lastLastIndex));
        }
        return output.length > limit ? output.slice(0, limit) : output;
    };

    // For convenience
    String.prototype.split = function (separator, limit) {
        return self(this, separator, limit);
    };

    return self;

}();

}

modularjs.loaded["lib.split"] = true;


/**
 * Namespace Util - Define funciones utilitarias.
 */
var Util = {

    //Selectores para encontrar los elementos candidatos a verificar si su valor 
    //ha cambiado, pueden agregarse mas filtros
    selectors: [
        "input:not([readonly='']), select:not([readonly='']), textarea:not([readonly=''])",
        "[type!='hidden']",
        ".record, [class*='control']"
    ],

    getCaret: function(elemento) {
        var caret = '';
        return caret;
    },

    //Aplicar selectores para encontrar campos candidatos a revisar cambios
    applySelectors: function() {
        var target = new Element("input");
        var first = true;

        this.selectors.each(function(selector) {
            if (first) {
                target = c.form;
                first = false;
            }

            var selected = Prototype.Selector.select(selector, target);
            target = new Element("input");
            selected.each(function(el) {
                if(el.type === "select-one") {
                    var tmpInput = new Element("input", {
                        id: el.id,
                        "class": el.className
                    });

                    tmpInput.value = el.options[el.selectedIndex].value;
                    target.appendChild(tmpInput);
                } else if(el.type === "checkbox") {
                    var tmpInput = new Element("input", {
                        id: el.id,
                        "class": el.className
                    });

                    tmpInput.value = el.value;
                    target.appendChild(tmpInput);
                } else {
                    target.appendChild(el.clone(true));
                }
            });
        });

        return target.childElements();
    },

    //Obtener el estatos actual de campos y valores en el formulario
    getOriginalElements: function() {
        var elements = {};
        var targetElements = Util.applySelectors();

        targetElements.each(function(e) {
            elements[e.id] = e.value;
        });

        return elements;
    },

    //Revisar si hay cambios en los elementos candidatos, segun su estado original
    checkForChanges: function(originalElements) {
        if (!originalElements || !c.form || !c.formulario) {
            return false;
        }

        var changes = false;
        var currentElements = {};

        var targetElements = Util.applySelectors();

        targetElements.each(function(e) {
            if(e.type !== "select-one") {
                currentElements[e.id] = e.value;
            } else {
                currentElements[e.id] = e.options[e.selectedIndex].text;
            }
        });

        $H(originalElements).each(function(pair) {
            if (currentElements[pair.key]) {
                var check = pair.value !== currentElements[pair.key];
                changes = changes || check;
            }
        });

        return changes;
    },

    /**
     * Función que obtiene el valor del nombre de la clase css.
     *
     * @param className
     *            Valor del nombre de la clase css.
     */
    getStyleClass: function(className) {
        for ( var s = 0; s < document.styleSheets.length; s++) {
            if (document.styleSheets[s].rules) {
                for ( var r = 0; r < document.styleSheets[s].rules.length; r++) {
                    if (document.styleSheets[s].rules[r].selectorText == '.' + className) {
                        return document.styleSheets[s].rules[r];
                    }
                }
            } else if (document.styleSheets[s].cssRules) {
                for ( var r = 0; r < document.styleSheets[s].cssRules.length; r++) {
                    if (document.styleSheets[s].cssRules[r].selectorText == '.' + className) {
                        return document.styleSheets[s].cssRules[r];
                    }
                }
            }
        }
        return null;
    },

    encodeHTML: function(string) {
        return string.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(
                />/g, "&gt;");
    },

    firstUpperOtherLower: function(string) {
        return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
    },

    getContentWindow: function(iframe) {
        iframe = $(iframe);
        return iframe.contentWindow || iframe;
    },

    getMensaje: function(mensajes, msg) {

        var mobileMsg = msg + "_MOBILE";

        if(window.Mobile && mensajes[mobileMsg]) {
            return mensajes[mobileMsg];
        } else {
            return mensajes[msg];
        }

    },

    /**
     * Inicializa un elemento para que use un oculto.
     */
    initHtmlElement: function(elementId, reverse) {
        var elemento = $(elementId);
        var oculto = $(elementId + "_oculto");

        if (reverse && reverse == "1") {
            oculto.widget = oculto;
            oculto.oculto = oculto;
        } else {
            oculto.widget = elemento;
            oculto.oculto = oculto;
        }

        elemento.oculto = oculto;
        elemento.widget = elemento;

        oculto.hide = Element.hideCurry(elemento);
        oculto.show = Element.showCurry(elemento);
    },

    /**
     * Inicializa un elemento para que use un oculto.
     */
    initHiddenInput: function(elemento, suffix) {
        elemento = $(elemento);
        
        if (!elemento) {
            return;
        }

        elemento.sync = function(oculto, e) {
            elemento.changeValue(oculto.value, e && e.options || e);
        };

        elemento.setValueOculto = function (oculto) {
            oculto.changeValue(elemento.value);
        };

        Util._initHiddenInput(elemento, suffix);
    },

    /**
     * Inicializa un checkbox para que use un oculto.
     */
    initCheckBox: function(elemento) {
        elemento = $(elemento);

        elemento.valueOn = elemento.getAttribute("value-on");
        elemento.valueOff = elemento.getAttribute("value-off");

        elemento.hide = Element.hideCurry(elemento.next("label"));
        elemento.show = Element.showCurry(elemento.next("label"));

        elemento.sync = function(e) {
            elemento.setChecked(e.target.value == elemento.valueOn, e && e.options || e);
        };

        elemento.fixValue = function() {
            var value = elemento.checked ? elemento.valueOn : elemento.valueOff;
            elemento.value = value;
            return value;
        };

        elemento.setValueOculto = function (oculto) {
            oculto.value = elemento.fixValue();
        };

        Util._initHiddenInput(elemento, "checkbox");
    },

    /**
     * Inicializa un combobox para que use un oculto.
     */
    initComboBox: function(elemento) {
        elemento = $(elemento);

        elemento.on("keyup", function(e) {
            elemento.fireDOMEvent("change", {
                generated: false
            });
        });

        elemento.sync = function(e) {
            for (var i = 0 ; i < elemento.options.length ; i++) {
                if (e.target && e.target.value == elemento.options[i].value) {
                    elemento.selectedIndex = i;
                    break;
                }
            }
        };

        elemento.setValueOculto = function (oculto) {
            oculto.value = elemento.options[elemento.selectedIndex].value;
        };

        Util._initHiddenInput(elemento, "combobox");
    },

    /**
     * Inicializa un elemento para que use un oculto.
     * Se sincronizan los cambios efectuados por evento onChange
     */
    _initHiddenInput: function(elemento, suffix) {
        var name = elemento.name;

        elemento.name = name + "_" + (suffix || "widget");

        var oculto = new Element("input", {
            type: "hidden",
            name: name,
            registro: elemento.registro
        });

        elemento.insert( {
            before: oculto
        });

        oculto.oculto = oculto;
        elemento.oculto = oculto;

        oculto.widget = elemento;
        elemento.widget = elemento;

        oculto.hide = Element.hide.curry(elemento);
        oculto.show = Element.show.curry(elemento);

        if (suffix) {
            oculto[suffix] = elemento;
            elemento[suffix] = elemento;
        }

        if (elemento.sync) {
            oculto.on("change", elemento.sync.curry(oculto));
            oculto.on("widget:init", elemento.sync.curry(oculto, {
                load: true
            }));
        }

        if (elemento.setValueOculto) {
            elemento.on("change", elemento.setValueOculto.curry(oculto));
            elemento.setValueOculto(oculto);
        }

        return oculto;
    },

    /**
     * Inicializa una tabla para que tenga scroll.
     */
    initTableScroll: function(elemento, rows, horizontal) {
        if (Mobile) {
            return;
        }

        elemento = $(elemento);

        if (elemento.visible()) {
            Tabs.removeListener(elemento.scrollHandler);
            Util._initTableScroll(elemento, rows, horizontal);
            c.resize(elemento);
        } else if (!elemento.scrollHandler) {
            elemento.scrollHandler = Util.initTableScroll.curry(elemento, rows,
                    horizontal);
            Tabs.addListener(elemento.scrollHandler);
        }
    },

    _initTableScroll: function(elemento, rows, horizontal) {
        var div = elemento.down("div");
        if (div && !div.hasClassName('*-container')) {
            div = elemento;
        }

        var table = elemento.down("table");
        var thead = table.down("thead");
        var tbody = table.down("tbody");
        var tfoot = table.down("tfoot");
        var tr = tbody && tbody.down("tr");
        var borders = 2;

        if (!tbody || !tr || (div && div.className.match('dynamic-*').length > 0)) {
            return;
        }

        if (!horizontal) {
            var resize = function(td) {
                var w = parseInt(td.getStyle("width"));
                td.setStyle("width:" + w + "px");
            };

            table && table.select("th, td").each(resize);

            var totalHeight = (((thead && thead.getHeight() || 0) + 4) + (rows * ((tr && tr.getHeight() || 0) + borders)));

            div && div.setStyle({
                display: "block",
                overflowY: "auto",
                overflowX: "auto",
                height: totalHeight + "px"
            });

            thead && thead.setStyle({
                display: "block"
            });

            tbody && tbody.setStyle({
                display: "block"
            });

            tfoot && tfoot.setStyle({
                display: "block"
            });

        } else if (horizontal) {
            // TODO implementar scroll horizontal

        } else {
            var height = rows * tr.getHeight()
                    + (thead ? thead.getHeight() : 0)
                    + (tfoot ? tfoot.getHeight() : 0);

            elemento.setStyle({
                overflowY: "auto",
                overflowX: "hidden",
                paddingRight: "20px",
                height: height + "px"
            });
        }
    },

    initDeleteRecord: function(name) {
        c.$N(name).each(function(elemento) {
            if (elemento.widget) {
                elemento = elemento.widget;
            }

            elemento.setDisabled(true);

            elemento.on("change", function(e) {
                var tr = elemento.up("td").up("tr");
                if (elemento.checked) {
                    tr.addClassName("delete-record");
                } else {
                    tr.removeClassName("delete-record");
                }
                c.formulario.evalFormulas(elemento);
                c.calcular();
            });
        });
    },

    generarIdUnicoTemporal: function() {
        // IMPORTANTE: Mantener sincronizado con Servicios.java
        var id = "_id_";

        id += Math.round(Math.random() * 999);
        id += "_";
        id += Math.round(Math.random() * 999);
        id += "_";
        id += Math.round(Math.random() * 999);

        return id;
    },

    generarIdUnicoPermanente: function() {
        // IMPORTANTE: Mantener sincronizado con Servicios.java
        return "ID_" + Util.generarIdUnicoTemporal();
    },

    eliminarReferenciasCirculares: function(obj) {
        var seen = {};

        function isPrimitive(obj) {
            var t = typeof obj;
            return !obj || t == 'string' || t == 'number' || t == 'boolean';
        }

        function deCycle(obj) {
            var deCycled;

            if (!isPrimitive(obj)) {
                seen[obj] = true;
            }

            if (obj instanceof Array) {
                deCycled = [];

                for (var i = 0; i < obj.length; i += 1) {
                    if (!seen[obj[i]]) {
                        deCycled[i] = deCycle(obj[i]);
                    }
                }

            } else if (typeof obj == 'object' && obj) {
                deCycled = {};

                for (var k in obj) {
                    if (obj.hasOwnProperty(k) && !seen[obj[k]]) {
                        try {
                             deCycled[k] = deCycle(obj[k]);
                        } catch(e) {
                            // no hacer nada
                        }
                    }
                }
            } else {
                deCycled = obj;
            }

            return deCycled;
        }

        return deCycle(obj);
    },

    clean: function(obj) {
        if (!obj) {
            return;
        }

        try {
            obj.initialize = null;
            obj.constructor = null;
            delete obj.initialize;
            delete obj.constructor;
        } catch(e) {
            // no hacer nada
        }

        return obj;
    },

    isError: function(codigo) {
        // Esto debe ser igual a ManejoExcepcion.isError()
        return codigo && !/0|.*-0|ok-.*/i.test(codigo);
    },

    /**
     * Hace un elemento que sea movible.
     *
     * @param movableElement El elemento movible
     * @param handlerElement El elemento que puede mover
     */
    makeMovable: function(movableElement, handlerElement) {
        handlerElement.unselectable = "on";
        handlerElement.onselectstart = function() { return false };
        handlerElement.style.userSelect = handlerElement.style.MozUserSelect = "none";

        handlerElement.on('mousedown', function(e) {
            e = $E(e);

            var initX = e.X;
            var initY = e.Y;

            var divx = movableElement.style.left;
            var divy = movableElement.style.top;

            var divLeft = divx.substr(0, divx.indexOf('px')) * 1;
            var divTop = divy.substr(0, divy.indexOf('px')) * 1;

            var divNewLeft = initX - divLeft;
            var divNewTop = initY - divTop;

            handlerElement.moveHandler = Event.on(document.body, 'mousemove', function(e) {
                e = $E(e);

                movableElement.style.left = Math.max(0, e.X - divNewLeft) + 'px';
                movableElement.style.top = Math.max(0, e.Y - divNewTop) + 'px';
            });
        });

        handlerElement.on('mouseup', function(e) {
            e = $E(e);
            if (handlerElement.moveHandler) {
                handlerElement.moveHandler.stop();
            }
        });
    }

};

/**
 * Extensiones para elementos de html
 */
Element.addMethods({

    ensureVisible: function(element) {
        element = $(element);
        var parent = element.parentNode;
        if (parent) {
            var parentPosition = parent.positionedOffset().top;
            var minScroll = parentPosition + parent.scrollTop;
            var maxScroll = parentPosition + parent.scrollTop
                    + parent.getHeight();
            var position = element.positionedOffset().top;

            if (position < minScroll) {
                parent.scrollTop = position - parentPosition;
            } else if (position + element.getHeight() > maxScroll) {
                parent.scrollTop = position + element.getHeight()
                        - parent.getHeight() - parentPosition;
            }
        }
    },

    ensureInside: function(element, parent) {
        element = $(element);
        parent = ($(parent) || document.viewport);

        var d = element.getDimensions();
        var vd = parent.getDimensions();

        var p = element.viewportOffset();
        var diff = vd.height - p.top - d.height;
        if (diff < 0) {
            element.style.top = (parseInt("0" + element.style.top, 10) + diff) + "px";
        }

        p = element.viewportOffset();
        diff = p.top;
        if (diff < 0) {
            element.style.top = (parseInt("0" + element.style.top, 10) - diff) + "px";
        }

        p = element.viewportOffset();
        diff = vd.width - p.left - d.width;
        if (diff < 0) {
            element.style.left = (parseInt("0" + element.style.left, 10) + diff) + "px";
        }

        p = element.viewportOffset();
        diff = p.left;
        if (diff < 0) {
            element.style.left = (parseInt("0" + element.style.left, 10) - diff) + "px";
        }
    },

    center: function(element, parent) {
        parent = parent || element.getOffsetParent();

        var top = (parent.getHeight() - element.getHeight()) / 2;
        var left = (parent.getWidth() - element.getWidth()) / 2;

        if (top < 0) {
            top = 0;
        }
        if (left < 0) {
            left = 0;
        }

        element.absolutize();
        element.setStyle( {
            top: top + "px",
            left: left + "px"
        });
    },

    relativize2: function(element) {
        element = $(element);

        var pos = element.positionedOffset();
        element.relativize();
        var newPos = element.positionedOffset();

        var dx = pos[0] - newPos[0];
        var dy = pos[1] - newPos[1];

        element.moveMargin(dx, dy);

        element.nextSiblings().each(function(sibling) {
            if (element.visible()) {
                sibling.moveMargin(dx, dy);
            }
        });
    },

    moveMargin: function(element, dx, dy) {
        if (dx != 0) {
            element.style.marginLeft = (parseInt(element.style.marginLeft) + dx) + "px";
        }
        if (dy != 0) {
            element.style.marginTop = (parseInt(element.style.marginTop) + dy) + "px";
        }
    },

    fireDOMEvent: function(element, event, options) {
        element = $(element);

        options = Object.extend({
            generated: true
        }, options);

        if (document.createEventObject){
            // dispatch para IE
            var evt = document.createEventObject();
            evt.options = options;
            return element.fireEvent('on' + event, evt)
        } else{
            // dispatch para firefox + others
            var evt = document.createEvent("HTMLEvents");
            evt.initEvent(event, true, true); // event type,bubbling,cancelable
            evt.options = options;
            return !element.dispatchEvent(evt);
        }
    },

    getOriginalDimensions: function(element) {
        element = $(element);

        var currentW;
        var currentH;

        if (element.tagName == "IMG") {
            currentW = element.width;
            currentH = element.height;
        } else {
            currentW = element.getWidth();
            currentH = element.getHeight();
        }

        element.removeAttribute("width");
        element.removeAttribute("height");
        var h = element.getHeight();
        var w = element.getWidth();

        if (element.tagName == "IMG") {
            element.width = currentW;
            element.height = currentH;
        } else {
            element.setStyle({
                width: currentW + "px",
                height: currentH + "px"
            });
        }

        return {width: w, height: h};
    },

    hide: function(element) {
        element = $(element);
        element.style.display = 'none';

        var nextElement = element.next();
        if (nextElement && nextElement.hasClassName("asistente-icono")) {
            nextElement.style.display = 'none';
        }

        return element;
    },

    show: function(element) {
        element = $(element);
        element.style.display = '';

        var nextElement = element.next();
        if (nextElement && nextElement.hasClassName("asistente-icono")) {
            nextElement.style.display = '';
        }

        return element;
    },

    // Metodos para optimizar carga de formularios solamente

    hideCurry: function(element) {
        return function() { element.hide(); };
    },

    showCurry: function(element) {
        return function() { element.show(); };
    },

    syncCurry: function(element) {
        return function(e) { element.sync(e); };
    },

    setValueOcultoCurry: function(element, oculto) {
        return function() { element.setValueOculto(oculto); };
    }

});

/**
 * Estos metodos sirven para elementos de tipo Form.Element aunque hay que
 * registrarlos en Element directamente
 */
Element.addMethods({

    /**
     * Cambia el valor de un elemento de un formulario.
     *
     * @param element Elemento donde se cambia el valor
     * @param newValue Nuevo valor del elemento
     * @param options Opciones donde se especifica si el evento es parcial
     */
    changeValue: function(element, value, options) {
        if (element.nodeName == "SPAN" || element.nodeName == "LABEL") {
            var originalValue = element.innerHTML;
            if (value != originalValue) {
                element.update(value);
                return true;
            } else {
                return false;
            }
        }

        var originalValue = element.value;
        element._formatValue(value, options);

        if (originalValue != element.value) {
            element.fireDOMEvent("change", options);
            return true;
        } else {
            return false;
        }
    },

    _processValue: function(element, options) {
        element = $(element);
        var originalValue = element.value;
        var cambios = false;

        if (element.value != "") {
            Validar.ok(element, "required");
        } else {
            Validar.ok(element, "empty");
        }

        element._formatValue(element.value, options);

        if (originalValue != element.value) {
            if (!options.partial) {
                element.fireDOMEvent("change", options);
            }

            cambios = true;
        }

        c.formulario.evalFormulas(element);

        return cambios;
    },

    _formatValue: function(element, value, options) {
        var newValue = value;
        var className = null;
        options = options || {};

        try {
            // Formatear valor con todos los formateadores
            (element.formatters || $A()).each(function(formatter) {
                className = formatter.constructor.simpleClassName;
                newValue = formatter.transform(newValue, options.partial);
                Validar.ok(element, className);
            });
        } catch(e) {
            Validar.error(element, e, className);
            return element.value;
        }

        newValue = typeof newValue != "undefined" && newValue != null && newValue.toString() || "";

        if (element.value != newValue) {
            var pos = element.value.length - element.getCaretPosition();
            //Hack temporal. Ver Incidencia #8266, bug Chrome #152537
            element.value = "";
            element.value = newValue;
            element.setCaretPosition(element.value.length - pos, false);
        }

        (element.formatters || $A()).each(function(formatter) {
            formatter.changeValues(element, options.partial);
        });
    },

    /**
     * Obtiene el objectValue o value adecuadamente
     *
     * @param element Elemento de donde obtener el objectValue
     */
    getObjectValue: function(element) {
        element = $(element);
        return typeof element.objectValue != "undefined" ? element.objectValue : element.value;
    },

    /**
     * Obtiene el elemento visible de un objeto HTML
     *
     * @param element Elemento de referencia
     */
    getWidget: function(element) {
        element = $(element);
        return typeof element.widget != "undefined" ? element.widget : element;
    },

    getCaretPosition: function(element) {
        element = $(element);

        if (!element.focused) {
            return -1;
        }

        try {
            if (element.type === "date" || element.type === "number") {
                return element.value.length;
            }

            if (typeof document.selection != "undefined") {
                // IE
                var sel = document.selection.createRange();
                sel.moveStart('character', -element.value.length);

                return sel.text.length;
            } else if (typeof element.selectionStart != "undefined") {
                // Otros browsers
                return element.selectionStart;
            }

        } catch(e) {
             console.log("No se puede obtener la posicion en el texto: " + e);
        }

        return element.value.length;
    },

    setCaretPosition: function(element, pos, focus) {
        element = $(element);

        if (!element.focused && !focus) {
            return;
        } else {
            element.focus();
        }

        if (element.type === "date" || element.type === "number") {
            return;
        }

        if (typeof element.createTextRange != "undefined") {
            // IE
            var range = element.createTextRange();
            range.collapse(true);
            range.moveEnd('character', pos);
            range.moveStart('character', pos);
            range.select();
        } else if (typeof element.setSelectionRange != "undefined") {
            // Otros browsers
            element.setSelectionRange(pos, pos);
        }
    },

    setChecked: function(elemento, checked, options) {
        if (!Object.isElement(elemento)) {
            elemento = c.$(elemento);
        }

        if (elemento.widget) {
            elemento = elemento.widget;
        }

        elemento.checked = checked;
        elemento.fireDOMEvent("change", options);
    },

    setDisabled: function(elemento, disabled) {
        if (!Object.isElement(elemento)) {
            elemento = c.$(elemento);
        }

        if (elemento.widget) {
            elemento = elemento.widget;
        }

        if (elemento.type != "checkbox"  && elemento.type != "radio" 
                && elemento.type != "image" && elemento.type != "select-one"
                && elemento.type != "button") {
            elemento.readOnly = disabled;
        } else {
            elemento.disabled = disabled;
        }

        if (elemento.hasDatePicker) {
            datePickerController[disabled ? "disable" : "enable"](elemento.id);
        }

        elemento.tabIndex = disabled ? -1 : elemento.originalTabIndex;
    },

    getScrollFromBottom: function(elemento) {
        return elemento.scrollHeight - elemento.clientHeight - elemento.scrollTop;
    }
});

String.prototype.hashCode = function(){
    var hash = 0;

    for (var i = 0; i < this.length; i++) {
        hash = 31 * hash + this.charCodeAt(i);
        hash = hash & hash;
    }

    return hash;
};

String.prototype.capitalizeFirstLetterWords = function() {
    var l = this.split(" ");
    var result = "";
    var counter = 0;

    l.map(function(i) {
        result = result + Util.firstUpperOtherLower(i) + (counter === l.lenght ? "" :  " ");
    });

    return result;
};

/**
 * Obtiene un array de elementos dado su name. Los parametros pueden ser así:
 *
 * $N(name) => Obtiene un array de elementos buscando en toda la página
 * $N(name, index) => Obtiene el elemento indicado del array
 * $N(base, name) => Obtiene un elemento con el name indicado dentro de la base
 * $N(base, name, index) => Obtiene el elemento indicado del array
 *
 * @param a Ver arriba.
 * @param b Ver arriba.
 * @param c Ver arriba.
 */
var $N = function(a, b, c) {
    var base = null;
    var index = null;
    var name = null;

    if (typeof c == "number") {
        base = a;
        name = b;
        index = c;
    } else if (typeof b == "number") {
        base = document;
        name = a;
        index = b;
    } else if (a && (a.querySelectorAll || base.getElementsByName || a.elements || a.select)) {
        base = a;
        name = b;
    } else {
        base = document;
        name = a;
    }

    var isNumber = (typeof index == "number");

    if (!name) {
        return isNumber ? null : [];
    }

    var elements = null;

    if (base.querySelectorAll) {
        // Nativo rapido
        if (isNumber) {
            return base.querySelector("#c_" + name + "_" + index);
        }
        elements = $A(base.querySelectorAll("*[name='" + name + "']"));

    } else if (base.getElementsByName) {
        // También rápido
        elements = $A(base.getElementsByName(name));

    } else if (base.elements) {
        // Optimizado
        elements = $A();
        var els = base.elements;
        for (var i = 0; i < els.length; i++) {
            if (els[i].name == name) {
                elements.push(els[i]);
            }
        }

    } else {
        // Mas lento
        elements = base.select("*[name='" + name + "']");
    }

    return isNumber ? elements[index] : elements;
};

/**
 * Obtiene un array de valores de un elemento dado su name.
 *
 * @param i, j, k se pasan directo a $N
 */
var $V = function(i, j, k) {
    var n = $N(i, j, k);
    return Object.isArray(n) ? n.invoke("getObjectValue") : n && n.getObjectValue();
};

/**
 * Obtiene un array de widgets visibles de un elemento dado su name.
 *
 * @param i, j, k se pasan directo a $N
 */
var $W = function(i, j, k) {
    var n = $N(i, j, k);
    return Object.isArray(n) ? n.invoke("getWidget") : n && n.getWidget();
};

var trim = function(s) {
    Logger.trace("Usar mejor s.strip en vez de trim");
    return s.strip();
};

var recargar = function(modulo) {
    modularjs.loading[modulo] = false;
    modularjs.loaded[modulo] = false;
    include(modulo);
};

var rethrow = function(transport, e) {
    console && console.log("Exception", transport, e, arguments);
    Estatus.mensaje(e && e.message || Util.getMensaje(Mensajes, 'fitbank.validar.ERROR'),
            e && e.stack, "error");
    throw e;
};

var deepCopy = function(object) {
    if (!object || typeof object != "object") {
        return object;
    } else if (Object.isArray(object)) {
        var copy = $A();

        object.each(function(value) {
            copy.push(deepCopy(value));
        });

        return copy;
    } else {
        var copy = new object.constructor();

        $H(object).each(function(pair) {
            copy[pair.key] = deepCopy(pair.value);
        });

        return copy;
    }
};

var copyConstructor = function(params) {
    if (this.id && this.id.startsWith("_id_")) {
        this.id = Util.generarIdUnicoTemporal();
    }

    $H(this).each(function(pair) {
        this[pair.key] = deepCopy(pair.value);
    }, this);

    if (params) {
        Object.extend(this, params);
    }

    if (this.constructor.className) {
        this.className = this.constructor.className;
        this.simpleClassName = this.constructor.simpleClassName;
    }
};

var caducar = function () {
    window.onbeforeunload = null;
    document.location.href = "caducidad.html#cerrar";
}

Object.extend(Function.prototype, (function() {
    var slice = Array.prototype.slice;

    function tryCatch() {
        var args = slice.call(arguments, 0);
        try {
            return this.apply(this, args);
        } catch (e) {
            Estatus.mensaje(e, e && e.stack, 'error');
            throw e;
        }
    }

    function bindTryCatch() {
        var args = slice.call(arguments, 0);
        var f = this.bind.apply(this, args);
        return f.tryCatch.bind(f);
    }

    return {
        tryCatch: tryCatch,
        bindTryCatch: bindTryCatch,
        tryDefer: tryCatch.defer
    }
})());

var tryEval = function(code) {
    return (function() {
        eval(code);
    }).tryCatch();
};

var tryEvent = function(nameOrId, event, func) {
    var elements = c.$N(nameOrId) || [ $(nameOrId) ];

    elements.each(function(element) {
        if (element.widget) {
            element = element.widget;
        }
        element.on(event, func.bindTryCatch(element));
    });
};

Ajax.Request.addMethods({
    abort: function() {
        this.transport.onreadystatechange = Prototype.emptyFunction;
        this.transport.abort();
        if (Ajax.activeRequestCount > 0) {
            Ajax.activeRequestCount--;
        }
    }
});

document.disableContextMenu = function() {
    if (this.captureEvents) {
        this.captureEvents(Event.MOUSEDOWN);
        this.onmousedown = function(e) {
            if (e.which == 2 || e.which == 3) {
                return false;
            }
        };
    }

    this.oncontextmenu = function() {
        return false;
    };
};

}

modularjs.loaded["fitbank.util"] = true;

include("fitbank.proc.parametros");

if (!modularjs.loaded["fitbank.entorno"]) {


if (!modularjs.loaded["lib.onload"]) {
__onload__ = false;

addOnLoad = function(f) {
    if (__onload__) {
        f();
    } else {
        document.observe("dom:loaded", f);
    }
}

addOnLoad(function() { __onload__ = true; });


}

modularjs.loaded["lib.onload"] = true;


if (!modularjs.loaded["lib.css3hacks"]) {



var CSS3Hacks = {

    STYLESHEET_ID: "__css3hacks__",

    IMPORT_REGEX: /@import ["'](.*)["'];/i,

    VARIABLES_REGEX: /@variables/i,

    VARIABLE_REGEX: /^\s*(.*)\s*:\s*(.*)\s*;\s*/i,

    VAR_REGEX: /var\(([^\)]+)\)/i,

    BR_REGEX: /border-radius/i,

    TR_REGEX: /transition/i,

    variables: $H(),

    init: function() {
        for (var s = 0; s < document.styleSheets.length; s++) {
            CSS3Hacks.process(document.styleSheets[s].href);
        }
    },

    process: function(file) {
        file && new Ajax.Request(file, {
            method: "GET",
            onComplete: CSS3Hacks.parse,
            asynchronous: false  // Should not block, file is in cache, but
                                 // needed in order to parse files in order
        });
    },

    parse: function(response) {
        var css = response.responseText.split("\n");
        var selector = "";
        for (var l = 0; l < css.length; l++) {
            // Process imports
            var import_res = CSS3Hacks.IMPORT_REGEX.exec(css[l]);
            if (import_res && import_res.length > 1 && import_res[1].length > 0) {
                var url = response.request.url;
                url = url.substring(0, url.lastIndexOf("/") + 1) + import_res[1];
                CSS3Hacks.process(url);
                continue;
            }

            // Process variables definition
            if (CSS3Hacks.VARIABLES_REGEX.test(css[l])) {
                while (css[++l].indexOf("}") == -1) {
                    var variable_res = CSS3Hacks.VARIABLE_REGEX.exec(css[l]);
                    if (variable_res) {
                        CSS3Hacks.variables.set(variable_res[1], variable_res[2]);
                    }
                }
                continue;
            }

            // Process browser-specific tweaks
            var open = css[l].indexOf("{");
            if (open > 0) {
                selector = css[l].substring(0, open);
                selector = selector.replace(/^\s*/, '').replace(/\s*$/, '');
            }
            if (CSS3Hacks.BR_REGEX.test(css[l])) {
                CSS3Hacks.createCSS(selector,
                    css[l].replace(CSS3Hacks.BR_REGEX, "-moz-border-radius") +
                        css[l].replace(CSS3Hacks.BR_REGEX, "-webkit-border-radius") +
                        css[l].replace(CSS3Hacks.BR_REGEX, "-khtml-border-radius") +
                        css[l].replace(CSS3Hacks.BR_REGEX, "-o-border-radius")
                    /*+ css[l].replace(CSS3Hacks.BR_REGEX, "-ms-border-radius")
                     + "behavior:url(css/border-radius.htc);"*/);
            }
            if (CSS3Hacks.TR_REGEX.test(css[l])) {
                CSS3Hacks.createCSS(selector,
                    css[l].replace(CSS3Hacks.TR_REGEX, "-moz-transition") +
                        css[l].replace(CSS3Hacks.TR_REGEX, "-webkit-transition") +
                        css[l].replace(CSS3Hacks.TR_REGEX, "-khtml-transition") +
                        css[l].replace(CSS3Hacks.TR_REGEX, "-o-transition") +
                        css[l].replace(CSS3Hacks.TR_REGEX, "-ms-transition"));
            }

            // Process variables
            var var_res = CSS3Hacks.VAR_REGEX.exec(css[l]);
            if (var_res) {
                CSS3Hacks.createCSS(selector, css[l].replace(CSS3Hacks.VAR_REGEX,
                        CSS3Hacks.variables.get(var_res[1])));
            }
        }
    },

    getRule: function(selectorText) {
        for ( var s = 0; s < document.styleSheets.length; s++) {
            var rules = document.styleSheets[s].rules
                    || document.styleSheets[s].cssRules;

            for ( var r = 0; r < rules.length; r++) {
                if (rules[r].selectorText == selectorText) {
                    return rules[r];
                }
            }
        }

        return null;
    },

    createCSS: function(selector, declaration) {
        var styleElement = $(CSS3Hacks.STYLESHEET_ID);

        if (!styleElement) {
            styleElement = document.createElement("style");
            styleElement.setAttribute("id", CSS3Hacks.STYLESHEET_ID);
            styleElement.setAttribute("type", "text/css");
            styleElement.setAttribute("media", "screen");
            document.getElementsByTagName("head")[0].appendChild(styleElement);
        }

        if (!Prototype.Browser.IE) {
            styleElement.appendChild(document.createTextNode(selector + " {"
                    + declaration + "}"));
        } else {
            var last = document.styleSheets[document.styleSheets.length - 1];
            last.addRule(selector, declaration);
        }
    }

};

addOnLoad(CSS3Hacks.init);

}

modularjs.loaded["lib.css3hacks"] = true;





if (!modularjs.loaded["fitbank.logger"]) {


/**
 * Namespace Logger - Define funciones para el logging de JS. Si el entorno no
 * está en modo GEN hace el log en el application server. Siempre se muestra en
 * la consola del navegador si existe o si no muestra un alert con la
 * severidad y el mensaje.
 */
var Logger = {

    LOG : 'LOG',

    INFO : 'INFO',

    DEBUG : 'DEBUG',

    WARNING : 'WARNING',

    ERROR : 'ERROR',

    /**
     * Función que procesa el log.
     *
     * @param mensaje El String con el mensaje.
     * @param severidad Puede tomar estos valores: Logger.LOG, Logger.INFO, Logger.DEBUG, 
     *        Logger.ERROR. Si no se pasa toma valor de Logger.LOG.
     */
    log : function(mensaje, severidad) {
        severidad = severidad ? severidad : Logger.LOG;

        if (typeof(console) != 'undefined') {
            switch (severidad) {
            case Logger.LOG:
                console.log(mensaje);
                break;

            case Logger.INFO:
                console.info(mensaje);
                break;

            case Logger.DEBUG:
                console.debug(mensaje);
                break;

            case Logger.WARNING:
                console.warn(mensaje);
                break;

            case Logger.ERROR:
                console.error(mensaje);
                break;
            }
        }

        new Ajax.Request('proc/log', {
            parameters : 'mensaje=' + mensaje + '&severidad='
                    + severidad,
            onComplete : Logger.resultado
        });
    },

    /**
     * Función que presenta un mensaje en el log con severidad Logger.INFO.
     *
     * @param mensaje El String con el mensaje.
     */
    info : function(mensaje) {
        Logger.log(mensaje, Logger.INFO);
    },

    /**
     * Función que presenta un mensaje en el log con severidad Logger.DEBUG.
     *
     * @param mensaje El String con el mensaje.
     */
    debug : function(mensaje) {
        Logger.log(mensaje, Logger.DEBUG);
    },

    /**
     * Función que presenta un mensaje en el log con severidad Logger.WARNING.
     *
     * @param mensaje El String con el mensaje.
     */
    warning : function(mensaje) {
        Logger.log(mensaje, Logger.WARNING);
    },

    /**
     * Función que presenta un mensaje en el log con severidad Logger.ERROR.
     *
     * @param mensaje El String con el mensaje.
     */
    error : function(mensaje) {
        Logger.log(mensaje, Logger.ERROR);
    },

    /**
     * Función que presenta un mensaje en el log junto con un trace.
     *
     * @param mensaje El String con el mensaje.
     */
    trace : function(mensaje) {
        Logger.log(mensaje, Logger.INFO);
        if (typeof(console) != 'undefined') {
            console.trace();
        } else {
            Logger.log(new Error().stack, Logger.INFO);
        }
    },

    /**
     * @private
     */
    resultado : function(respuesta) {
        // TODO: No hacer nada por el momento, revisar que se debería hacer
    }

};

}

modularjs.loaded["fitbank.logger"] = true;


if (!modularjs.loaded["fitbank.evento"]) {


/**
 * Inicializa el evento si no está inicializado y lo devuelve.
 */
$E = function(e) {
    // Si está extendido, simplemente devolverlo
    if (window.event && window.event.inicializado) {
        return window.event.evento;
    } else if (e && e.inicializado) {
        return e.evento;
    }

    // Si se pasó un objeto tipo Evento usar ese.
    var evento = e && e.evento ? e : e && new Evento(e);
    
    if (evento) {
        evento.evento.evento = evento;
    }

    return evento;
};

/**
 * Clase Evento - Clase que contiene los manejadores de eventos disparados desde
 * los elementos. Se recomienda usar mejor el método $E en lugar de esta clase
 * directamente.
 */
var Evento = Class.create( {

    /**
     * Es el evento en si
     */
    evento: null,

    /**
     * Contiene la tecla si se apalastó una tecla
     */
    tecla: null,

    /**
     * Verdadero si se aplastó alt
     */
    alt: null,

    /**
     * Verdadero si se aplastó ctrl
     */
    ctrl: null,

    /**
     * Verdadero si se aplastó shift
     */
    shift: null,

    /**
     * Contiene el caracter correspondiente a la tecla
     */
    caracter: null,

    /**
     * Contiene el elemento que lanzó el evento
     */
    elemento: null,

    /**
     * Contiene la coordenada en x del elemento que lanzó el evento
     */
    x: null,

    /**
     * Contiene la coordenada en y del elemento que lanzó el evento
     */
    y: null,

    /**
     * @private
     */
    initialize: function(e, debug) {
        // capturar el evento para todos los navegadores
        // capturar tecla del evento
        if (window.event) {
            this.evento = window.event; // IE
            this.tecla = window.event.keyCode;
        } else {
            this.evento = e;
            this.tecla = e.which;
        }

        this.initTeclas();

        switch (this.tecla) {
        case this.SLASH:
            this.caracter = '/';
            break;
        case this.DOT:
            this.caracter = '.';
            break;
        case this.DASH:
            this.caracter = '-';
            break;
        case this.BACKSLASH:
            this.caracter = '\\';
            break;
        default:
            if (!this.esEspecial()) {
                this.caracter = String.fromCharCode(this.tecla);
            } else {
                this.caracter = 13;
            }
            break;
        }

        this.alt = this.evento.altKey;
        this.ctrl = this.evento.ctrlKey;
        this.shift = this.evento.shiftKey;

        // capturar posición del evento
        if (this.evento.layerX && this.evento.layerY) {
            this.x = this.evento.layerX;
            this.y = this.evento.layerY;
        } else {
            this.x = this.evento.offsetX;
            this.y = this.evento.offsetY;
        }

        if (window.scrollX && window.scrollY) {
            this.X = this.evento.clientX + window.scrollX;
            this.Y = this.evento.clientY + window.scrollY;
        } else {
            this.X = this.evento.clientX + document.documentElement.scrollLeft
                    + document.body.scrollLeft;
            this.Y = this.evento.clientY + document.documentElement.scrollTop
                    + document.body.scrollTop;
        }

        // capturar origen del evento
        if (this.evento.srcElement) {
            this.elemento = this.evento.srcElement;
        } else if (this.evento.target) {
            this.elemento = this.evento.target;
        } else {
            Logger.warning("No hay elemento que genere el evento!!!!");
        }

        if (debug) {
            Logger.debug(this.toString());
        }
    },

    toString: function() {
        var string = '';

        string += 'Evento\n';
        string += 'evento:' + this.evento + '\n';
        string += 'tecla:' + this.tecla + '\n';
        string += 'caracter:' + this.caracter + '\n';
        string += 'alt:' + this.alt + '\n';
        string += 'ctrl:' + this.ctrl + '\n';
        string += 'shift:' + this.shift + '\n';
        string += 'elemento:' + this.elemento + '\n';
        string += 'x:' + this.x + '\n';
        string += 'y:' + this.y + '\n';
        string += 'X:' + this.X + '\n';
        string += 'Y:' + this.Y + '\n';

        return string;
    },

    /**
     * Cancela la propagación del evento.
     * 
     * @param (Event)
     *            e Evento pasado por el browser.
     */
    cancelar: function(e) {
        if (!e || !this.esEspecial()) {
            try {
                event.keyCode = 0;
            } catch (e) {
            }

            try {
                event.returnValue = false;
            } catch (e) {
            }

            Event.stop(this.evento);
        }
    },

    /**
     * Verifica si una tecla especial fue presionada.
     * 
     * @return (Boolean) Verdadero si una tecla especial fue presionada
     */
    esEspecial: function() {
        return !this.tecla || (this.tecla == this.TAB)
                || (this.tecla == this.BACKSPACE) || (this.tecla == this.ENTER)
                || (this.tecla == this.FIN) || (this.tecla == this.INICIO)
                || (this.tecla == this.IZQUIERDA)
                || (this.tecla == this.ARRIBA) || (this.tecla == this.DERECHA)
                || (this.tecla == this.ABAJO) || (this.tecla == this.ESC)
                || (this.tecla == this.SUPR);
    },

    /**
     * Verifica si una tecla especial fue presionada.
     * 
     * @return (Boolean) Verdadero si una tecla especial fue presionada
     */
    esIngreso: function() {
        return !this.esEspecial() || (this.tecla == this.BACKSPACE)
                || (this.tecla == this.SUPR);
    },

    esFuncion: function() {
        return !Object.isNumber(this.tecla) || (this.F1 == this.tecla)
                || (this.F2 == this.tecla) || (this.F3 == this.tecla)
                || (this.F4 == this.tecla) || (this.F5 == this.tecla)
                || (this.F6 == this.tecla) || (this.F7 == this.tecla)
                || (this.F8 == this.tecla) || (this.F9 == this.tecla)
                || (this.F10 == this.tecla) || (this.F11 == this.tecla)
                || (this.F12 == this.tecla);
    },

    /**
     * Encuentra la longitud de la selección en el campo donde se disparó el
     * evento.
     * 
     * @return (int) La longitud de la selección
     */
    getSelLength: function() {
        if (document.getSelection) {
            return (document.getSelection() + '').length;
        } else if (this.evento.elemento
                && Object.isNumber(this.evento.elemento.selectionStart)) {
            return this.evento.elemento.selectionEnd
                    - this.evento.elemento.selectionStart;
        } else if (window.getSelection) {
            return (window.getSelection() + '').length;
        } else if (document.selection) {
            return (document.selection.createRange().text + '').length;
        } else {
            return -1;
        }
    },

    /**
     * @private
     */
    initTeclas: function() {
        this.TAB = 9;
        this.BACKSPACE = 8;
        this.ENTER = 13;
        this.SHIFT = 16;
        this.CTRL = 17;
        this.ESC = 27;
        this.ESPACIO = 32;
        this.PGUP = 33;
        this.PGDOWN = 34;
        this.FIN = 35;
        this.INICIO = 36;
        this.IZQUIERDA = 37;
        this.ARRIBA = 38;
        this.DERECHA = 39;
        this.ABAJO = 40;
        this.INS = 45;
        this.SUPR = 46;
        this.PUNTO = 190;
        this.DECIMAL = 110;
        this.F1 = 112;
        this.F2 = 113;
        this.F3 = 114;
        this.F4 = 115;
        this.F5 = 116;
        this.F6 = 117;
        this.F7 = 118;
        this.F8 = 119;
        this.F9 = 120;
        this.F10 = 121;
        this.F11 = 122;
        this.F12 = 123;
        this.DOT = 190;
        this.SLASH = 191;
        if (Prototype.Browser.IE) {
            this.DASH = 189;
        } else {
            this.DASH = 109;
        }
        this.BACKSLASH = 220;
    }

});

}

modularjs.loaded["fitbank.evento"] = true;


if (!modularjs.loaded["fitbank.escaneo"]) {


if (!modularjs.loaded["lib.shiftzoom.shiftzoom"]) {
/**
 * shiftzoom.js 3.7 (06-Oct-2010) (c) by Christian Effenberger 
 * All Rights Reserved. Source: shiftzoom.netzgesta.de
 * Distributed under Netzgestade Software License Agreement.
 * This license permits free of charge use on non-commercial 
 * and private web sites only under special conditions. 
 * Read more at... http://www.netzgesta.de/cvi/LICENSE.txt
 *
 * syntax:
	shiftzoom.defaultFading = true;		//BOOLEAN startup fading
	shiftzoom.defaultButtons = true;	//BOOLEAN left top info & zoom buttons
	shiftzoom.defaultNozoom = false;	//BOOLEAN disable zooming feature
	shiftzoom.defaultBicubic = false;	//BOOLEAN enable MS bicubic image interpolation mode for IE7+
	shiftzoom.defaultZoom = 0;			//INT/FLOAT 0-100 (%) zooming percentage
	shiftzoom.defaultXpos = 50;			//INT/FLOAT 0-100 (%) horizontal position
	shiftzoom.defaultYpos = 50;			//INT/FLOAT 0-100 (%) vertical position
	shiftzoom.defaultOpacity = 90;		//INT 0-100 (%) zoom button opacity
	shiftzoom.defaultMillisec = 40;		//INT 5-100 zoom interval delay
	shiftzoom.defaultIntitle = '';		//STR 'click or press shift key to zoom in'
	shiftzoom.defaultOuttitle = '';		//STR 'click or press alt key to zoom out'
	shiftzoom.defaultInfoblock = '';	//STR '<dl><div align="right">Mouseover <big>Keyboard Support<\/big><\/div><dt>Zoom in:<\/dt><dd>[+] / [PgDn] / [End] <em>(is faster)<\/em> /<br \/> [shift] + <u>left</u> mouse button /<br \/><u>middle</u> / <u>wheel</u> mouse button /<br \/>mouse wheel <u>down</u><small><br \/><br \/><\/small><\/dd><dt>Zoom out:<\/dt><dd>[–] / [PgUp] / [Home] <em>(is faster)<\/em> /<br \/> [alt] + <u>left</u> mouse button /<br \/><u>right</u> mouse button /<br \/>mouse wheel <u>up</u><small><br \/><br \/><\/small><\/dd><dt>Pan / Shift / Move:<\/dt><dd>[left] / [right] / [down] / [up] arrow buttons<br \/>+ [shift] <em>(is faster)</em> and + [alt] <em>(is slower)<\/em><\/dd><\/dl>'
	shiftzoom.defaultCurpath = '';		//STR cursor path (*.cur) IE only
	shiftzoom.defaultLowres = '';		//STR lowres image (dimension should equal elements width and height)
	shiftzoom.defaultIcons = null;		//OBJ icon array (see shiftzoom.construct)
	shiftzoom.defaultShowcoords = false;//BOOLEAN show coordinates
	shiftzoom.defaultRelativecoords = false;//BOOLEAN Pixel coordinates are relative instead of absolute
	shiftzoom.defaultPixelcoords = true;//BOOLEAN Pixel instead of Latitude/Longitude coordinates
	shiftzoom.defaultPercentcoords=false;//BOOLEAN Percentage instead of Lat/Lon/Pixel coordinates
	shiftzoom.defaultForcetouchui=false;//BOOLEAN Forces touch UI over the mouse UI if both available
	shiftzoom.defaultOverview = true;	//BOOLEAN show overview
	shiftzoom.defaultOvsfact = 25;		//INT 10-50 (%) overview size percentage
	shiftzoom.defaultOvaopac = 75;		//INT 0-100 (%) overview area opacity
	shiftzoom.defaultOvacolor = 'red';	//STR overview area css color 
	shiftzoom.defaultOvbcolor = 'white';//STR overview border css color
	shiftzoom.defaultOvborder = '';		//INT 0-20 (px) or "" overview border width
	shiftzoom.add( image, options );
	shiftzoom.add( image, { fading: value, buttons: value, nozoom: value, zoom: value, xpos: value, ypos: value, overview: value, curpath: value, intitle: value, outtitle: value, millisec: value, ovaopac: value, opacity: value, ovborder: value, ovacolor: value, ovbcolor: value, ovsfact: value } );
	shiftzoom.remove( image, value );	//BOOLEAN reset to max image width/height
	shiftzoom.source( image, URI, value ); //BOOLEAN with fading
	shiftzoom.lowsource( image, URI ); 
	shiftzoom.set( image, ['buttons'|'overview'|'showcoords'|'relativecoords'|'pixelcoords'|'percentcoords'|'zoomin'|'zoomout'|'nozoom'], [true|false] );
INT=shiftzoom.get( image, ['maxzoomx'|'maxzoomy'|'maxwidth'|'maxheight'] );
BOL=shiftzoom.get( image, 'playing' );
OBJ=shiftzoom.get( image, 'currentxyz' );//returns current x=Xpos, y=Ypos and z=Zoom as INT/FLOAT 0-100 (%)
FLT=shiftzoom.version;
STR=shiftzoom.released;
	shiftzoom.zooming( image, value );	//INT 0 - 100 (%) zoom factor (e.g. 33.33)
	shiftzoom.moveto( image, x, y );	//INT x|y from within natural image dimension (e.g. 400,297) or
										//STR Lon|Lat (e.g. '52.04','-23.4405') or
										//STR %|% (e.g. '50%','50%')
	shiftzoom.kenburns( image, [x, y, z, e, s, d, callback, arg] ); //INT x|y|z 0 - 100 (%) move/zoom factor
										//FLT 0-2|3 e == progression [< 1 == ease-out | 1 == linear | > 1 == ease-in | 3 == ease-in-out] (default: 1) optional (set to false for default value if you want to use callback)
										//INT 10-100 s equals animation steps (default: auto equals max distance/interval delay) optional (set to false for default value if you want to use callback)
										//INT 10-100 d equals interval delay (default: 30) optional (set to false for default value if you want to use callback)
										//STR callback function name (executes on end playing)
										//STR arg callback function argument 
	shiftzoom.play( image, delay, loop, array, callback ); //INT delay between anims (millisec)
										//BOOLEAN endless loop or once
										//OBJ two dimensional Array [[x,y,z,e,s,d], [x,y,z,e,s,d]...] (syntax like kenburns)
										//STR callback function name (executes on stop playing)
	shiftzoom.stop( image ); 			//stop auto playing
	shiftzoom.construct( image, object ); //create icon object(s)
	object = [{x:INT, y:INT, w:INT, h:INT, pos:INT, noscale:BOL, id:'STR', href:'STR', target:'STR', title:'STR', src:'STR', src2:'STR'}, {...}]
			pos equals 1=left-top, 2=center-top, 3=right-top, 4=center-left, 0/5=center, 6=center-right, 7=left-bottom, 8=center-bottom, 9=right-bottom
			if noscale is true (fixed icon dimensions), pos equals always left-top
	shiftzoom.destruct( image, id|true ); //delete named or all icon(s)
 *
**/
var cvi_szclback, cvi_sztimer, cvi_szactive, cvi_szimage=null, shiftzoom = { _shiftzoom : null, version : 3.7, released : '2010-10-06 12:00:00',
	defaultFading : true, defaultButtons : true, defaultOverview : true, defaultNozoom : false, defaultIcons : null, defaultBicubic : false, defaultForcetouchui : false,
	defaultShowcoords : false, defaultPixelcoords : true, defaultRelativecoords : false, defaultPercentcoords : false, defaultLowres : '', defaultMillisec : 40, 
	defaultOpacity : 90, defaultOvsfact : 25, defaultOvaopac : 75, defaultOvacolor : 'red', defaultOvbcolor : 'white',
	defaultIntitle : 'click or press shift key to zoom in', defaultOuttitle : 'click or press alt key to zoom out',
	defaultInfoblock : '<dl><div align="right">Mouseover <big>Keyboard Support<\/big><\/div><dt>Zoom in:<\/dt><dd>[+] / [PgDn] / [End] <em>(is faster)<\/em> /<br \/> [shift] + <u>left</u> mouse button /<br \/> double click + <u>left</u> mouse button /<br \/><u>middle</u> / <u>wheel</u> mouse button /<br \/>mouse wheel <u>down</u><small><br \/><br \/><\/small><\/dd><dt>Zoom out:<\/dt><dd>[–] / [PgUp] / [Home] <em>(is faster)<\/em> /<br \/> [alt] + <u>left</u> mouse button /<br \/><u>right</u> mouse button /<br \/>mouse wheel <u>up</u><small><br \/><br \/><\/small><\/dd><dt>Pan / Shift / Move:<\/dt><dd>[left] / [right] / [down] / [up] arrow buttons<br \/>+ [shift] <em>(is faster)</em> and + [alt] <em>(is slower)<\/em><\/dd><\/dl>',
	defaultOvborder : '', defaultCurpath : '', defaultZoom : 0, defaultXpos : 50, defaultYpos : 50,
	gif : "data:image/gif;base64,R0lGODlhAQABAJH/AP///wAAAP///wAAACH/C0FET0JFOklSMS4wAt7tACH5BAEAAAIALAAAAAABAAEAAAICVAEAOw==",				
	add : function(ele,opts) {
		function roundTo(val,dig) {var num=val; if(val>8191&&val<10485) {val=val-5000; num=Math.round(val*Math.pow(10,dig))/Math.pow(10,dig); num=num+5000;}else {num=Math.round(val*Math.pow(10,dig))/Math.pow(10,dig);} return num;}
		function uniqueID() {var val=Date.parse(new Date())+Math.floor(Math.random()*100000000000); return val.toString(16);}
		function boxShadow() {var bs=false,mbs=false,kbs=false,wbs=false; try {bs=(document.body.style.boxShadow!==undefined);}catch(e) {} try {mbs=(document.body.style.MozBoxShadow!==undefined);}catch(e) {} try {kbs=(document.body.style.KhtmlBoxShadow!==undefined);}catch(e) {} try {wbs=(document.body.style.WebkitBoxShadow!==undefined);}catch(e) {} return (bs||mbs||kbs||wbs?true:false);}
		if(!ele.active) {ele.style.visibility="hidden"; 
			var defopts={"curpath" : shiftzoom.defaultCurpath, "opacity" : shiftzoom.defaultOpacity, "millisec" : shiftzoom.defaultMillisec, "intitle" : shiftzoom.defaultIntitle, "outtitle" : shiftzoom.defaultOuttitle, "infoblock" : shiftzoom.defaultInfoblock, "ovsfact" : shiftzoom.defaultOvsfact, "ovaopac" : shiftzoom.defaultOvaopac, "ovacolor" : shiftzoom.defaultOvacolor, "ovbcolor" : shiftzoom.defaultOvbcolor, "zoom" : shiftzoom.defaultZoom, "xpos" : shiftzoom.defaultXpos, "ypos" : shiftzoom.defaultYpos, "lowres" : shiftzoom.defaultLowres, "icons" : shiftzoom.defaultIcons, "bicubic" : shiftzoom.defaultBicubic, "forcetouchui" : shiftzoom.defaultForcetouchui};
			if(opts) {for(var i in defopts){if(!opts[i]){opts[i]=defopts[i];}}}else{opts=defopts;}
			if(document.images&&document.createElement&&document.getElementById&&document.getElementsByTagName) {
				var st,over,view,div=ele.parentNode,img=shiftzoom.E('div'),xref=shiftzoom.E('img'),outer=shiftzoom.E('div'); img.xid=(ele.id!=""?ele.id:ele.id=uniqueID()); 
				div.appendChild(outer); outer.id=img.xid+'_wrap'; outer.appendChild(xref); outer.appendChild(img); img.wrapid=outer.id; img.opts=defopts; img.highres=ele.src;
				if(ele.naturalWidth && ele.naturalHeight) {img.xfactor=roundTo(ele.naturalWidth/ele.width,4); img.yfactor=roundTo(ele.naturalHeight/ele.height,4); img.maxwidth=ele.naturalWidth*2; img.maxheight=ele.naturalHeight*2;}
				else {var tmp=new Image; tmp.src=ele.src; img.xfactor=roundTo(tmp.width/ele.width,4); img.yfactor=roundTo(tmp.height/ele.height,4); img.maxwidth=tmp.width*2; img.maxheight=tmp.height*2; tmp=null; delete tmp;}
				if(ele.width>=100&&ele.width<img.maxwidth&&ele.height>=100&&ele.height<img.maxheight){
					img.fading=(typeof opts['fading']==='boolean'?opts['fading']:shiftzoom.defaultFading);
					img.buttons=(typeof opts['buttons']==='boolean'?opts['buttons']:shiftzoom.defaultButtons);
					img.nozoom=(typeof opts['nozoom']==='boolean'?opts['nozoom']:shiftzoom.defaultNozoom);
					img.bicubic=(typeof opts['bicubic']==='boolean'?opts['bicubic']:shiftzoom.defaultBicubic);
					img.overview=(typeof opts['overview']==='boolean'?opts['overview']:shiftzoom.defaultOverview);
					img.showcoords=(typeof opts['showcoords']==='boolean'?opts['showcoords']:shiftzoom.defaultShowcoords);
					img.relativecoords=(typeof opts['relativecoords']==='boolean'?opts['relativecoords']:shiftzoom.defaultRelativecoords);
					img.pixelcoords=(typeof opts['pixelcoords']==='boolean'?opts['pixelcoords']:shiftzoom.defaultPixelcoords);
					img.percentcoords=(typeof opts['percentcoords']==='boolean'?opts['percentcoords']:shiftzoom.defaultPercentcoords);
					img.forcetouchui=(typeof opts['forcetouchui']==='boolean'?opts['forcetouchui']:shiftzoom.defaultForcetouchui);
					img.lowres=(typeof opts['lowres']==='string'?opts['lowres']:img.opts['lowres']);
					img.icons=(typeof opts['icons']==='object'?opts['icons']:img.opts['icons']); img.bicubic=(img.bicubic?"bicubic":"nearest-neighbor");
					img.curpath=(typeof opts['curpath']==='string'?opts['curpath']:img.opts['curpath']);
					img.intitle=(typeof opts['intitle']==='string'?opts['intitle']:img.opts['intitle']);
					img.outtitle=(typeof opts['outtitle']==='string'?opts['outtitle']:img.opts['outtitle']);
					img.infoblock=(typeof opts['infoblock']==='string'?opts['infoblock']:img.opts['infoblock']); img.defblock=img.infoblock;
					img.ovacolor=(typeof opts['ovacolor']==='string'?opts['ovacolor']:img.opts['ovacolor']);
					img.ovbcolor=(typeof opts['ovbcolor']==='string'?opts['ovbcolor']:img.opts['ovbcolor']);
					img.ovsfact=(typeof opts['ovsfact']==='number'?parseInt(Math.min(Math.max(10,opts['ovsfact']),50)):img.opts['ovsfact'])/100;
					img.millisec=(typeof opts['millisec']==='number'?parseInt(Math.min(Math.max(5,opts['millisec']),100)):img.opts['millisec']);
					img.ovaopac=(typeof opts['ovaopac']==='number'?parseInt(Math.min(Math.max(0,opts['ovaopac']),100)):img.opts['ovaopac']);
					img.opacity=(typeof opts['opacity']==='number'?parseInt(Math.min(Math.max(0,opts['opacity']),100)):img.opts['opacity']);
					img.ovborder=(typeof opts['ovborder']==='number'?parseInt(Math.min(Math.max(0,opts['ovborder']),20)):Math.min(Math.round(ele.width/100),Math.round(ele.height/100)));
					img.zoom=(typeof opts['zoom']==='number'?parseFloat(Math.min(Math.max(0,opts['zoom']),100)):img.opts['zoom']);
					img.xpos=(typeof opts['xpos']==='number'?parseFloat(Math.min(Math.max(0,opts['xpos']),100)):img.opts['xpos']);
					img.ypos=(typeof opts['ypos']==='number'?parseFloat(Math.min(Math.max(0,opts['ypos']),100)):img.opts['ypos']);
					img.opts=null; defopts=null; img.bc="1px white solid"; img.dc="1px gray solid"; img.automode=false; img.autoloop=false; img.autowait=0; img.zoomin=false; img.zoomout=false;
					st=ele.parentNode.style; st.position=(st.position=='static'||st.position==''?'relative':st.position); st.height=ele.height+'px'; st.width=ele.width+'px'; 
					st.padding='0px'; st.overflow='hidden'; st.MozUserSelect=st.KhtmlUserSelect="none"; ele.parentNode.unselectable="on"; st.border="none";
					outer.left=0; outer.top=0; outer.width=ele.width; outer.height=ele.height; outer.unselectable="on"; st=outer.style; st.MozUserSelect=st.KhtmlUserSelect="none";
					st.visibility="hidden"; st.display="block"; st.position="absolute"; st.left='0px'; st.top='0px'; st.width=ele.width+'px'; st.height=ele.height+'px';
					xref.id=img.xid+'_img'; xref.src=ele.src; st=xref.style; st.msInterpolationMode=img.bicubic; st.position="absolute"; st.left='0px'; st.top='0px'; 
					st.width='100%'; st.height='100%'; img.xrefid=xref.id; img.unselectable="on"; st=img.style; st.MozUserSelect=st.KhtmlUserSelect=st.WebkitTouchCallout="none";
					st.display="block"; st.position="relative"; if(document.all&&!window.opera&&(!document.documentMode||document.documentMode<9)){st.background="url('"+img.curpath+"nop.gif') transparent";}
					if(document.all&&document.documentMode&&document.documentMode>=9) {st.background="url("+shiftzoom.gif+") transparent";}
					st.left='0px'; st.top='0px'; st.width='100%'; st.height='100%'; st.cursor="crosshair"; img.pointer=st.cursor; img.minwidth=outer.width; img.hasmoved=false; img.lasttap=0;
					img.minheight=outer.height; img.maxleft=img.maxwidth-img.minwidth; img.maxtop=img.maxheight-img.minheight; ele.id=""; outer.parentNode.removeChild(ele); img.id=img.xid;img.aos=navigator.userAgent.match(/android/i);img.ios=navigator.platform.match(/iPad|iPhone|iPod/i);
					img.stg=typeof(document.ontouchstart)!="undefined"?true:false;img.mtg=typeof(document.ongesturestart)!="undefined"?true:false;img.tod=img.stg&&(img.ios||img.aos||img.forcetouchui)?true:false;if(img.tod) {img.buttons=false; img.showcoords=false;}
					img.trident=document.all&&!window.opera&&(!document.documentMode||document.documentMode<9)?1:0; img.chakra=document.all&&document.documentMode&&document.documentMode>=9?1:0; img.notrans=img.trident&&!window.XMLHttpRequest?1:0; 
					if(img.fading) {if(img.trident) {outer.style.filter="alpha(opacity=0)";}else{outer.style.opacity=0;}} outer.style.visibility='visible';
					img.webkit=window.atob!=undefined&&!window.updateCommands&&!window.opera?1:0; img.divbug=!img.webkit&&navigator.userAgent.indexOf('WebKit')>-1?1:0;
					img.gecko=navigator.userAgent.indexOf('Gecko')>-1&&window.updateCommands&&!window.opera?1:0; img.presto=window.opera?1:0; img.bshadow=boxShadow();
					img.bmode=(img.trident&&(document.compatMode=='BackCompat'||document.compatMode=='QuirksMode')?true:false); img.active=true;
					over=shiftzoom.E('img'); over.src=img.trident?null:null; over.style.display='none'; over.id=img.id+'_isrc'; div.appendChild(over); img.isrcid=over.id;
					over=shiftzoom.E('div'); over.id=img.id+'_xyco'; st=over.style; if(img.trident) {st.backgroundColor='black';} st.height='auto'; st.width='auto'; 
					st.display='block'; st.position='absolute'; st.left='0px'; st.bottom='0px'; st.MozUserSelect=st.KhtmlUserSelect="none"; over.unselectable="on"; 
					if(img.fading&&img.showcoords||!img.showcoords) {st.visibility='hidden';} st.cursor='help'; div.appendChild(over); img.xycoid=over.id; 
					if(!img.trident) {var view=shiftzoom.E('div'); st=view.style; st.height='100%'; st.width='100%'; st.left='0px'; st.bottom='0px'; st.position='absolute'; st.backgroundColor='black'; st.opacity=0.5; over.appendChild(view);}
					view=shiftzoom.E('div'); view.id=img.id+'_cpos'; view.innerHTML="x:0 y:0"; view.unselectable="on"; st=view.style; st.textAlign='left'; st.verticalAlign='middle'; st.left='0px'; st.bottom='0px';
					st.position='relative'; st.display='block'; st.color='white'; st.fontSize='10px'; st.fontFamily='Arial, Helvetica, sans-serif'; st.fontStyle='normal'; 
					st.fontWeight='bold'; st.whiteSpace='nowrap'; st.padding='2px 4px'; st.textShadow='0px 0px 4px black'; over.appendChild(view); img.cposid=view.id;
					over=shiftzoom.E('div'); st=over.style; if(img.fading&&img.buttons||!img.buttons) {st.visibility='hidden';} over.id=img.id+'_ctrl'; st.height='16px'; 
					st.width='42px'; st.display="block"; st.position='absolute'; st.lineHeight='1px'; st.fontSize='1px'; st.backgroundColor="#cccccc";
					if(img.trident) {st.filter="alpha(opacity="+img.opacity+")";}else{st.opacity=img.opacity/100;} st.cursor='pointer'; st.left='0px'; st.top='0px';  
					if(img.webkit||img.bshadow) {st.boxShadow=st.MozBoxShadow=st.KhtmlBoxShadow=st.WebkitBoxShadow="0px 0px 8px black";} div.appendChild(over); img.ctrlid=over.id;
					view=shiftzoom.E('div'); st=view.style; st.height='2px'; st.width='2px'; st.position='absolute'; st.lineHeight='1px'; st.fontSize='1px'; st.left='4px'; st.top='3px'; st.backgroundColor="black"; over.appendChild(view);
					view=shiftzoom.E('div'); st=view.style; st.height='6px'; st.width='2px'; st.position='absolute'; st.lineHeight='1px'; st.fontSize='1px'; st.left='4px'; st.top='7px'; st.backgroundColor="black"; over.appendChild(view);
					view=shiftzoom.E('div'); st=view.style; st.height='2px'; st.width='8px'; st.position='absolute'; st.lineHeight='1px'; st.fontSize='1px'; st.left='14px'; st.top='7px'; st.backgroundColor="black"; over.appendChild(view);
					view=shiftzoom.E('div'); st=view.style; st.height='8px'; st.width='2px'; st.position='absolute'; st.lineHeight='1px'; st.fontSize='1px'; st.left='17px'; st.top='4px'; st.backgroundColor="black"; over.appendChild(view);
					view=shiftzoom.E('div'); st=view.style; st.height='2px'; st.width='8px'; st.position='absolute'; st.lineHeight='1px'; st.fontSize='1px'; st.left='30px'; st.top='7px'; st.backgroundColor="black"; over.appendChild(view);
					view=shiftzoom.E('div'); view.id=img.id+'_kbin'; st=view.style; st.height=(img.bmode?16:14)+'px'; st.cursor='help'; st.width=(img.bmode?10:8)+'px'; st.display="block"; 
					st.position='absolute'; st.border=img.bc; st.borderBottom=img.dc; st.borderRight=img.dc; st.left='0px'; st.top='0px'; img.ttipid=img.id+'_ttip';
					if(img.trident) {view.onmouseover=new Function('shiftzoom._showTooltip("'+img.id+'");'); view.onmouseout=new Function('shiftzoom._killTooltip("'+img.id+'");');}
					else {view.setAttribute("onmouseover","shiftzoom._showTooltip('"+img.id+"');"); view.setAttribute("onmouseout","shiftzoom._killTooltip('"+img.id+"');");} 
					over.appendChild(view); img.kbinid=view.id; view=shiftzoom.E('div'); view.id=img.id+'_zoin'; view.title=img.intitle; st=view.style; st.height=(img.bmode?16:14)+'px'; st.width=(img.bmode?16:14)+'px'; 
					st.display="block"; st.position='absolute'; st.border=img.bc; st.borderBottom=img.dc; st.borderRight=img.dc; st.left='10px';st.top='0px';
					if(img.trident) {view.onclick=new Function('shiftzoom._setCursor(this,1,"'+img.id+'");');}else {view.setAttribute("onclick","shiftzoom._setCursor(this,1,'"+img.id+"');");}
					over.appendChild(view); img.zoinid=view.id; view=shiftzoom.E('div'); view.id=img.id+'_zout'; view.title=img.outtitle; st=view.style; st.height=(img.bmode?16:14)+'px'; st.width=(img.bmode?16:14)+'px'; 
					st.display="block"; st.position='absolute'; st.border=img.bc; st.borderBottom=img.dc; st.borderRight=img.dc; st.left='26px'; st.top='0px';
					if(img.trident) {view.onclick=new Function('shiftzoom._setCursor(this,0,"'+img.id+'");');}else {view.setAttribute("onclick","shiftzoom._setCursor(this,0,'"+img.id+"');"); }
					over.appendChild(view); img.zoutid=view.id; over=shiftzoom.E('div'); over.id=img.id+'_info'; st=over.style; st.visibility='hidden'; st.height='16px'; st.width='7em'; st.left=(img.buttons?'42px':'0px'); st.top='0px';
					st.display="block"; st.overflow='hidden'; st.position='absolute'; st.lineHeight='16px'; st.fontSize='10px'; st.fontFamily='Arial, Helvetica, sans-serif'; 
					st.fontStyle='normal'; st.fontWeight='bold'; st.textShadow='0px 0px 4px black'; st.color="#ffffff"; if(img.trident) {st.filter="alpha(opacity=100)";}else{st.opacity=1;} st.cursor='default'; div.appendChild(over); img.infoid=over.id;
					view=shiftzoom.E('div'); st=view.style; st.position='absolute'; st.height='16px'; st.width='7em'; st.left='0px'; st.top='0px';
					st.display="block"; st.backgroundColor="#000000"; if(img.trident) {st.filter="alpha(opacity=50)";}else{st.opacity=0.50;} over.appendChild(view); 
					view=shiftzoom.E('div'); view.id=img.id+'_text'; st=view.style; st.position='absolute'; st.height='16px'; st.width='7em'; st.left='0px'; st.top='0px'; st.textAlign='center';
					st.verticalAlign='middle'; st.overflow='hidden'; st.display="block"; st.color="#ffffff"; if(img.trident) {st.filter="alpha(opacity=100)";} 
					over.appendChild(view); img.textid=view.id; view.innerHTML="100 / "+parseInt(img.xfactor*100)+" %"; over=shiftzoom.E('div'); over.id=img.id+'_over'; st=over.style; st.height=(outer.height*img.ovsfact)+'px'; st.width=(outer.width*img.ovsfact)+'px'; 
					st.display="block"; st.position='absolute'; st.bottom='0px'; st.right='0px'; st.borderLeft=img.ovborder+'px solid '+img.ovbcolor; st.borderTop=img.ovborder+'px solid '+img.ovbcolor;
					if(img.webkit||img.bshadow) {st.borderLeft='0px solid '+img.ovbcolor; st.borderTop='0px solid '+img.ovbcolor; st.WebkitBoxShadow=st.MozBoxShadow=st.KhtmlBoxShadow=st.boxShadow="0px 0px 8px black";}
					st.MozUserSelect=st.KhtmlUserSelect="none"; st.visibility="hidden"; over.unselectable="on"; div.appendChild(over);
					view=shiftzoom.E('img'); view.id=img.id+'_tumb'; view.src=xref.src; st=view.style; st.height=(outer.height*img.ovsfact)+'px'; st.width=(outer.width*img.ovsfact)+'px';
					st.display="block"; st.position='absolute'; st.bottom='0px'; st.right='0px'; st.msInterpolationMode=img.bicubic; over.appendChild(view); img.tumbid=view.id; if(!img.tod) {view.onmousedown=shiftzoom._catchDrag;}
					view=shiftzoom.E('div'); view.id=img.id+'_view'; view.maxleft=0; view.maxtop=0; st=view.style; st.lineHeight='1px'; st.fontSize='1px'; st.display="block"; st.position='absolute'; st.left='0px'; st.top='0px'; 
					st.border='1px solid '+img.ovacolor; st.height=parseInt((outer.height*img.ovsfact)-(img.bmode?0:2))+'px'; st.width=parseInt((outer.width*img.ovsfact)-(img.bmode?0:2))+'px';
					if(img.trident){st.background="url('"+img.curpath+"nop.gif') transparent"; st.filter="alpha(opacity="+img.ovaopac+")";}else{st.opacity=img.ovaopac/100;} if(img.chakra) {st.background="url("+shiftzoom.gif+") transparent";}
					over.appendChild(view); img.overid=over.id; img.viewid=view.id; cvi_szclback=function(){var img=shiftzoom.G(cvi_szactive);shiftzoom.G(img.textid).innerHTML=parseInt((img.parentNode.width/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %";};
					if(img.tod) {img.ontouchstart=shiftzoom._catchTouch; if(img.mtg) {img.ongesturestart=shiftzoom._catchGesture;}}else{view.onmousedown=shiftzoom._startMove; img.ondblclick=function(){shiftzoom._setCursor(this,1,img.id);};
					img.oncontextmenu=function() {return false;shiftzoom._setCursor(this,0,img.id);return false;}; img.onmousedown=shiftzoom._catchKey; img.onmouseover=shiftzoom._catchOver; img.onmouseout=shiftzoom._catchOut;
					if(img.showcoords) {img.onmousemove=(img.pixelcoords?img.relativecoords?shiftzoom._showPixel:shiftzoom._showCoords:img.percentcoords?shiftzoom._showPercent:shiftzoom._showLatLon);}}if(img.zoom>0&&img.fading&&img.overview) {img.overview=false; img.special=true;}
					if(img.zoom>0) {shiftzoom.zooming(img,img.zoom);} if(img.xpos!=50||img.ypos!=50) {shiftzoom.moveto(img,img.xpos+'%',img.ypos+'%');} if(img.icons) {shiftzoom.construct(img,img.icons);} if(img.fading) {shiftzoom._fadeImage(img.id,0);}
				}else {ele.parentNode.removeChild(outer); ele.style.visibility='visible';}
			}else {ele.style.visibility='visible';}
		} return false;
	},
	remove : function(img,v) {
		if(img&&typeof(img.ctrlid)==="string") {var ele,obj=img.parentNode.parentNode; img.onmousedown=null; img.onmousemove=null;
			document.onmousemove=null; document.onmouseup=null; document.onkeydown=null; document.onkeyup=null; document.onkeypress=null;
			if(img.gecko) {window.removeEventListener('DOMMouseScroll', shiftzoom._catchWheel, false);}else {window.onmousewheel=null;}
			ele=shiftzoom.G(img.overid); if(ele) {obj.removeChild(ele);} ele=shiftzoom.G(img.infoid); if(ele) {obj.removeChild(ele);}
			ele=shiftzoom.G(img.ctrlid); if(ele) {obj.removeChild(ele);} ele=shiftzoom.G(img.xycoid); if(ele) {obj.removeChild(ele);}
			ele=shiftzoom.G(img.isrcid); if(ele) {obj.removeChild(ele);} ele=shiftzoom.E('img'); ele.id=img.id; img.id=""; img.ctrlid=false;
			ele.width=(v?img.maxwidth:img.minwidth); ele.height=(v?img.maxheight:img.minheight); ele.style.width=(v?img.maxwidth:img.minwidth)+'px'; 
			ele.style.height=(v?img.maxheight:img.minheight)+'px'; ele.style.border="0px none"; ele.style.cursor="default"; ele.src=img.highres;
			obj.style.width=(v?img.maxwidth:img.minwidth)+'px'; obj.style.height=(v?img.maxheight:img.minheight)+'px'; obj.removeChild(img.parentNode); obj.appendChild(ele);
		}return false;
	},
	construct : function(img,v) {
		if(img&&typeof(v)==="object"&&typeof(img.ctrlid)==="string") {var i,d,x,y,w,h,p,q,r,t,g,s,z,m,n,oe,oes,ie,ies,ele,l=v.length;
			for(i=0;i<l;i++) {w=v[i].w||0; h=v[i].h||0; s=v[i].src||0; q=v[i].noscale||0; d=v[i].id||0; if(d) {ele=shiftzoom.G(d); }else {ele=false;}
				if(!ele&&w>=8&&h>=8&&s!='') {x=Math.abs(v[i].x)||0; y=Math.abs(v[i].y)||0; p=Math.max(Math.min(Math.abs(v[i].pos),9),0)||0;
					z=v[i].src2||0; r=v[i].href||0; t=v[i].title||0; g=v[i].target||0; oe=shiftzoom.E('a'); oes=oe.style; if(d) {oe.id=d;} if(r) {oe.href=r;} if(g) {oe.target=g;} oe.unselectable="on";
					oes.border="0px none"; oes.fontSize="0px"; oes.lineHeight="0px"; oes.margin="0px"; oes.padding="0px"; oes.textDecoration="none"; 
					oes.mozUserSelect=oes.khtmlUserSelect=oes.webkitUserSelect="none"; img.appendChild(oe); ie=shiftzoom.E('img'); ies=ie.style;
					if(img.notrans) {ie.src=img.curpath+"nop.gif"; ie.style.filter="progid:DXImageTransform.Microsoft.AlphaImageLoader(src='"+s+"', sizingMethod='scale')";}else {ie.src=s;}
					ie.width=w; ie.height=h; if(t) {ie.title=t;} ie.unselectable="on"; ies.position="absolute"; ies.margin="0px"; ies.padding="0px"; ies.border="0px none"; 
					ies.width=q?w+'px':(w/(img.maxwidth/100))+'%'; ies.height=q?h+'px':(h/(img.maxheight/100))+'%'; n=(img.maxheight/100); m=(img.maxwidth/100); if(q) {ies.top=(y?y/n:0)+'%'; ies.left=(x?x/m:0)+'%';}else {
					if(!p||p==4||p==5||p==6) {ies.top=((y?y/n:0)-(parseFloat(ies.height)/2))+'%';}else if(p==7||p==8||p==9) {ies.top=((y?y/n:0)-parseFloat(ies.height))+'%';}else if(p==1||p==2||p==3) {ies.top=(y?y/n:0)+'%';}
					if(!p||p==2||p==5||p==8) {ies.left=((x?x/m:0)-(parseFloat(ies.width)/2))+'%';}else if(p==3||p==6||p==9) {ies.left=((x?x/m:0)-parseFloat(ies.width))+'%';}else if(p==1||p==4||p==7) {ies.left=(x?x/m:0)+'%';}}
					ies.mozUserSelect=ies.khtmlUserSelect=ies.webkitUserSelect="none"; ies.msInterpolationMode=img.bicubic;
					if(z) {ie.first=s; ie.secnd=z; if(!img.trident) {ie.setAttribute("onmouseover","this.src=this.secnd;"); ie.setAttribute("onmouseout","this.src=this.first;");}}
					oe.appendChild(ie); if(z&&img.trident) {oe.onmouseover=shiftzoom._switchOver; oe.onmouseout=shiftzoom._switchOut;}
				}
			}
		}return false;
	},
	destruct : function(img,v) {
		if(img&&v&&typeof(img.ctrlid)==="string") {
			if(typeof(v)==="string") {var ele=shiftzoom.G(v); if(ele) {img.removeChild(ele);}} if(typeof(v)==="boolean") {img.innerHTML="";}
		}return false;
	},
	moveto : function(img,x,y) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) {
				function LFL(m,i,n){var d=parseFloat(m); if(d>n){d=n;}else if(d<i){d=i;} return d;}	var f,h,v,q=parseFloat((img.parentNode.width-img.minwidth)/(img.maxwidth-img.minwidth));
				if(typeof(x)=="string") {if(x.match(/^([+-])?\d*([\.])?\d*$/)) {f=(LFL(x,-180,180)*-1)+180; x=f*(((img.maxwidth-img.minwidth)*q)/360); h=(0.5-(f/360))*img.minwidth; x=x-h;}else if(x.match(/^\d*([\.])?\d*([%]){1,1}$/)) {x=((img.maxwidth-img.minwidth)*q)*(parseFloat(x)/100);}else {x=0;}}else {x=(x-(img.minwidth/2))*q;}
				if(typeof(y)=="string") {if(y.match(/^([+-])?\d*([\.])?\d*$/)) {f=(LFL(y,-90,90)*-1)+90; y=f*(((img.maxheight-img.minheight)*q)/180); v=(0.5-(f/180))*img.minheight; y=y-v;}else if(y.match(/^\d*([\.])?\d*([%]){1,1}$/)) {y=((img.maxheight-img.minheight)*q)*(parseFloat(y)/100);}else {y=0;}}else {y=(y-(img.minheight/2))*q;}
				h=Math.max(0,Math.min(img.maxleft,x||0)); v=Math.max(0,Math.min(img.maxtop,y||0)); img.parentNode.style.left=(h*-1)+'px'; img.parentNode.style.top=(v*-1)+'px'; img.parentNode.left=(h*-1); img.parentNode.top=(v*-1);
				if(img.overview) {var view=shiftzoom.G(img.viewid).style;
					view.left=Math.round((Math.abs(parseInt(img.parentNode.style.left,10))/(img.parentNode.width/img.minwidth))*img.ovsfact)-(img.bmode?2:0)+'px';
					view.top=Math.round((Math.abs(parseInt(img.parentNode.style.top,10))/(img.parentNode.height/img.minheight))*img.ovsfact)-(img.bmode?2:0)+'px';
				}
			}
		}return false;
	},
	zooming : function(img,v) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(typeof(v)==="number") {var mw,mh,mx,my,f; v=Math.max(0,Math.min(100,parseFloat(v))); f=v>0?v/100:0;
				mw=Math.round(f*(img.maxwidth-img.minwidth))+img.minwidth; mh=Math.round(f*(img.maxheight-img.minheight))+img.minheight;
				mx=Math.round((mw/2)-(img.minwidth/2))*-1; my=Math.round((mh/2)-(img.minheight/2))*-1;
				img.parentNode.style.width=mw+'px'; img.parentNode.style.height=mh+'px'; img.parentNode.style.left=mx+'px'; img.parentNode.style.top=my+'px'; 
				img.parentNode.width=mw; img.parentNode.height=mh; img.parentNode.left=mx; img.parentNode.top=my; img.maxleft=img.parentNode.width-img.minwidth; img.maxtop=img.parentNode.height-img.minheight;
				if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) {
					if(img.trident) {img.style.cursor="url('"+img.curpath+"grab.cur'),move";}else {img.style.cursor="move";}
					if(img.overview) {shiftzoom._setOverview(img); shiftzoom.G(img.overid).style.visibility="visible";}
				}else {img.style.cursor="crosshair"; if(img.overview) {shiftzoom.G(img.overid).style.visibility="hidden";}}
			}
		}return false;
	},
	kenburns : function(img,obj) {
		if(img&&typeof(img.ctrlid)==="string") {
			function GNV(v){if(typeof(v)==="number") {v=Math.max(0,Math.min(100,parseFloat(v)));}else {v=0.5;} return v;}; var io=false,x=obj[0],y=obj[1],z=obj[2],p=obj[3]||false,s=obj[4]||false,d=obj[5]||false,b=obj[6]||false,a=obj[7]||false; 
			if(typeof(p)==="number") {if(p==3) {io=true;}else if(p==0) {p=1;}else {p=Math.max(0,Math.min(2,parseFloat(p)));}}else {p=1;} if(typeof(s)==="number") {s=Math.max(10,Math.min(100,parseInt(s)));} if(typeof(d)==="number") {d=Math.max(10,Math.min(100,parseInt(d)));}else {d=30;}
			var fz,mz,ix,iy,wf,hf,sw,sh,sx,sy,ew,eh,ex,ey; x=GNV(x); y=GNV(y); z=GNV(z); fz=z*0.01; if(img.lowres&&img.highres) {shiftzoom.source(img,img.lowres,false,true);} img.zoomin=false; img.zoomout=false;
			if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) {if(img.trident) {img.style.cursor="url('"+img.curpath+"grab.cur'),move";}else {img.style.cursor="move";}}else {img.style.cursor="crosshair";}
			ix=(img.maxwidth-img.minwidth)*(x*0.01); iy=(img.maxheight-img.minheight)*(y*0.01); sw=parseInt(img.parentNode.style.width,10); sh=parseInt(img.parentNode.style.height,10); 
			sx=parseInt(img.parentNode.style.left,10); sy=parseInt(img.parentNode.style.top,10); ew=z>-1?Math.round(fz*(img.maxwidth-img.minwidth))+img.minwidth:sw; eh=z>-1?Math.round(fz*(img.maxheight-img.minheight))+img.minheight:sh; 
			wf=parseFloat((ew-img.minwidth)/(img.maxwidth-img.minwidth)); hf=parseFloat((eh-img.minheight)/(img.maxheight-img.minheight)); ex=Math.max(0,Math.min(ew-img.minwidth,ix*wf))*-1; ey=Math.max(0,Math.min(eh-img.minheight,iy*hf))*-1;
			if(typeof(s)!=="number") {mz=Math.abs(Math.abs(ex)-Math.abs(sx)); mz=Math.max(mz,Math.abs(Math.abs(ey)-Math.abs(sy))); mz=Math.max(mz,Math.abs(Math.abs(ew)-Math.abs(sw))); mz=Math.max(mz,Math.abs(Math.abs(eh)-Math.abs(sh))); s=Math.round(mz/d);}
			if(img.timer) {window.clearInterval(img.timer);} var mx,my,mw,mh,q=0,c=0,t=Math.max(5,s),k=1/t; img.timer=window.setInterval(function() {
			q=io?((-Math.cos((k*c)*Math.PI)/2)+0.5)||0:Math.pow((k*c),p)||0; mw=Math.ceil(sw+(q*(ew-sw))); mh=Math.ceil(sh+(q*(eh-sh))); mx=Math.ceil(sx+(q*(ex-sx))); my=Math.ceil(sy+(q*(ey-sy)));
			img.parentNode.style.width=mw+'px'; img.parentNode.style.height=mh+'px'; img.parentNode.style.left=mx+'px'; img.parentNode.style.top=my+'px'; img.parentNode.width=mw; img.parentNode.height=mh; 
			img.parentNode.left=mx; img.parentNode.top=my; if(img.divbug) {img.parentNode.firstChild.style.width=mw+'px'; img.parentNode.firstChild.style.height=mh+'px';}
			c++; if(c>t) {window.clearInterval(img.timer); img.maxleft=img.parentNode.width-img.minwidth; img.maxtop=img.parentNode.height-img.minheight; img.zoomin=false; img.zoomout=false;
				if(img.lowres&&img.highres) {shiftzoom.source(img,img.highres,false,true);} if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) {
					if(img.trident) {img.style.cursor="url('"+img.curpath+"grab.cur'),move";}else {img.style.cursor="move";} if(img.overview) {shiftzoom._setOverview(img); shiftzoom.G(img.overid).style.visibility="visible";}
				}else {img.style.cursor="crosshair"; if(img.overview) {shiftzoom.G(img.overid).style.visibility="hidden";}}
				if(img.automode) {if(b&&typeof(b)==="string"&&eval('typeof '+b)=="function") {window.setTimeout("window['"+b+"']('"+(typeof(a)=='number'||typeof(a)=='string'?a:'')+"')",30);}				
				window.setTimeout("shiftzoom._next(shiftzoom.G('"+img.id+"'))",img.autowait+1000);}else {if(b&&typeof(b)==="string"&&eval('typeof '+b)=="function") {window.setTimeout("window['"+b+"']('"+(typeof(a)=='number'||typeof(a)=='string'?a:'')+"')",200);}}}
			},d);
		}return false;
	},
	play : function(img,d,l,obj,c) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(!img.automode&&typeof(d)==="number"&&typeof(l)==="boolean"&&typeof(obj)==="object") {
				if(obj.length>=1) {var n=0,mx=3,t=obj.length,i; for(i=0;i<t;++i) {n=Math.max(0,obj[i].length);mx=n<mx?n:mx;} img.callback=(c&&typeof(c)==="string"&&eval('typeof '+c)=="function"?c:0);
					if(mx>=3) {img.step=obj; img.cpos=0; img.automode=true; img.autoloop=l; img.autowait=Math.abs(d); img.nozoom=true;
						if(img.overview) {shiftzoom.set(img,'overview',false);} if(img.buttons&&!img.tod) {shiftzoom.set(img,'buttons',false);} if(img.showcoords&&!img.tod) {shiftzoom.set(img,'showcoords',false);} shiftzoom.kenburns(shiftzoom.G(img.id),img.step[img.cpos]);
					}
				}
			}
		}return false;
	},
	stop : function(img) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(img.automode) {
				img.automode=false; if(img.timer) {window.clearInterval(img.timer);} img.autoloop=false; img.cpos=0; img.maxleft=img.parentNode.width-img.minwidth; img.maxtop=img.parentNode.height-img.minheight; 
				if(img.lowres&&img.highres) {shiftzoom.source(img,img.highres,false,true);} if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) {
					if(img.trident) {img.style.cursor="url('"+img.curpath+"grab.cur'),move";}else {img.style.cursor="move";} if(img.overview) {shiftzoom._setOverview(img); shiftzoom.G(img.overid).style.visibility="visible";}
				}else {img.style.cursor="crosshair"; if(img.overview) {shiftzoom.G(img.overid).style.visibility="hidden";}} if(img.callback) {window.setTimeout("window['"+img.callback+"']()",200);}
			}
		}return false;
	},
	source : function(img,src,v,z) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(typeof(src)==="string"&&typeof(v)==="boolean") {
				var tmp=new Image(); shiftzoom.G(img.xrefid)
				tmp.onload=function() {
					shiftzoom.G(img.ctrlid).style.visibility="hidden"; shiftzoom.G(img.overid).style.visibility="hidden"; shiftzoom.G(img.xycoid).style.visibility="hidden"; 
					if(v==true) {
						shiftzoom.G(img.isrcid).src=tmp.src; if(!z) {if(img.trident) {tmp.onload=''; tmp=null;} delete tmp;} shiftzoom._fadeOut(img.id,100);
					}else if(v==false) {var obj=shiftzoom.G(img.xrefid);
						obj.src=tmp.src; obj.style.msInterpolationMode=img.bicubic; if(!z) {shiftzoom.G(img.tumbid).src=obj.src; if(img.highres!=obj.src) {img.highres=obj.src;} if(img.trident) {tmp.onload=''; tmp=null;} delete tmp;} if(img.buttons&&!img.tod) {shiftzoom.G(img.ctrlid).style.visibility="visible";}
						if(img.overview&&(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight)) {shiftzoom.G(img.overid).style.visibility="visible";} if(img.showcoords&&!img.tod) {shiftzoom.G(img.xycoid).style.visibility="visible";}
					}
				}; tmp.src=src;
			}
		}return false;
	},
	lowsource : function(img,src) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(typeof(src)==="string"&&!img.automode&&!img.zoomin&&!img.zoomout) {
				var low=new Image(); low.onload=function() {img.lowres=low.src; if(img.trident) {low.onload=''; low=null;} delete low;}; low.src=src;
			}
		}return false;
	},
	info : function(img,v) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(v&&typeof(v)==="string") {img.infoblock=v;}else {img.infoblock=img.defblock;}
		}return false;
	},
	set : function(img,d,v) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(d&&typeof(v)==="boolean") {
				switch(d.toLowerCase()) {
					case 'overview': if(v==false&&img.overview==true) {shiftzoom.G(img.overid).style.visibility="hidden";}else if(v==true&&img.overview==false) {
					if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) {shiftzoom._setOverview(img); shiftzoom.G(img.overid).style.visibility="visible";}else {shiftzoom.G(img.overid).style.visibility="hidden";}}img.overview=v; break;
					case 'showcoords': if(v==false&&img.showcoords==true) {img.onmousemove=null; shiftzoom.G(img.xycoid).style.visibility="hidden";}else 
					if(v==true&&img.showcoords==false&&!img.tod) {shiftzoom.G(img.xycoid).style.visibility="visible"; img.onmousemove=shiftzoom._showCoords;}img.showcoords=v; break;
					case 'relativecoords': if(v==false&&img.pixelcoords==true&&img.showcoords==true&&!img.tod) {img.onmousemove=shiftzoom._showCoords;}else 
					if(v==true&&img.pixelcoords==true&&img.showcoords==true&&!img.tod) {img.onmousemove=shiftzoom._showPixel;}img.relativecoords=v; break;
					case 'pixelcoords': if(v==false&&img.pixelcoords==true&&img.showcoords==true&&!img.tod) {img.onmousemove=shiftzoom._showLatLon;}else 
					if(v==true&&img.pixelcoords==false&&img.showcoords==true&&!img.tod) {img.onmousemove=shiftzoom._showCoords;}img.pixelcoords=v; break;
					case 'percentcoords': if(v==false&&img.percentcoords==true&&img.showcoords==true&&!img.tod) {img.onmousemove=shiftzoom._showLatLon;}else 
					if(v==true&&img.percentcoords==false&&img.showcoords==true&&!img.tod) {img.onmousemove=shiftzoom._showPercent;}img.percentcoords=v; break;
					case 'buttons': if(v==false&&img.buttons==true) {shiftzoom.G(img.ctrlid).style.visibility="hidden"; shiftzoom.G(img.infoid).style.left='0px';}else 
					if(v==true&&img.buttons==false&&!img.tod) {shiftzoom.G(img.infoid).style.left='42px'; shiftzoom.G(img.ctrlid).style.visibility="visible";}img.buttons=v; break;
					case 'zoomin': if(!img.nozoom&&!img.buttons&&(parseInt(img.parentNode.style.width,10)<img.maxwidth||parseInt(img.parentNode.style.height,10)<img.maxheight)) {
					if(v==true) {img.zoomin=true; img.zoomout=false; if(img.gecko) {img.style.cursor="-moz-zoom-in";}else if(img.webkit) {img.style.cursor="-webkit-zoom-in";}
					else if(img.trident||img.chakra) {img.style.cursor="url('"+img.curpath+"zoom-in.cur'),crosshair";}else {img.style.cursor="crosshair";}}else {img.zoomin=false;}}break;
					case 'zoomout': if(!img.nozoom&&!img.buttons&&(parseInt(img.parentNode.style.width,10)>img.minwidth||parseInt(img.parentNode.style.height,10)>img.minheight)) {
					if(v==true) {img.zoomout=true; img.zoomin=false; if(img.gecko) {img.style.cursor="-moz-zoom-out";}else if(img.webkit) {img.style.cursor="-webkit-zoom-out";}
					else if(img.trident||img.chakra) {img.style.cursor="url('"+img.curpath+"zoom-out.cur'),crosshair";}else {img.style.cursor="crosshair";}}else {img.zoomout=false;}}break;
					case 'nozoom': img.nozoom=v; break;
				}
			}
		}return false;
	},
	get : function(img,d) {
		if(img&&d&&typeof(img.ctrlid)==="string") {
			if(d.toLowerCase()=="maxzoomx") {return img.xfactor;}else if(d.toLowerCase()=="maxzoomy") {return img.yfactor;}else
			if(d.toLowerCase()=="maxwidth") {return img.maxwidth;}else if(d.toLowerCase()=="maxheight") {return img.maxheight;}else
			if(d.toLowerCase()=="playing") {return img.automode;}else if(d.toLowerCase()=="currentxyz") {
				var q=parseFloat((img.parentNode.width-img.minwidth)/(img.maxwidth-img.minwidth)),z=Math.min(Math.max(q*100,0),100)||0;
				var x=Math.min(Math.max(((Math.abs(parseFloat(img.parentNode.style.left))/((img.maxwidth-img.minwidth)*q))*100),0),100)||0;
				var y=Math.min(Math.max(((Math.abs(parseFloat(img.parentNode.style.top))/((img.maxheight-img.minheight)*q))*100),0),100)||0;
				return {x:x,y:y,z:z};
			}	
		}return false;
	},
	G : function(v) {return(document.getElementById(v));},
	E : function(v) {return(document.createElement(v));},
	L : function(s,v) {s=s.toUpperCase()||'LOG'; if(window.console) {if(!window.console.warn) {window.console.log(s+': '+v);}else {window.console[s.toLowerCase()||'log'](v);}}else if(window.opera) {opera.postError(s+': '+v);}else {window.document.title=s+': '+v;} return false;},
	_next : function(img) {
		if(img&&typeof(img.ctrlid)==="string") {
			if(img.automode) {
				if(img.autoloop&&img.cpos<(img.step.length-1)) {img.cpos=img.cpos+1;}else if(img.autoloop&&img.cpos>=(img.step.length-1)) {img.cpos=0;}else if(!img.autoloop&&img.cpos<(img.step.length-1)) {img.cpos=img.cpos+1;}else {img.cpos=img.step.length; }
				if(img.cpos<img.step.length) {shiftzoom.kenburns(shiftzoom.G(img.id),img.step[img.cpos]);}else {shiftzoom.stop(img);}
			}
		}return false;
	},
	_setOverview : function(img) {var view=shiftzoom.G(img.viewid);
		view.style.width=(Math.round((img.ovsfact*img.minwidth)/(img.parentNode.width/img.minwidth))-(img.bmode?0:2))+'px';
		view.style.height=(Math.round((img.ovsfact*img.minheight)/(img.parentNode.height/img.minheight))-(img.bmode?0:2))+'px';
		view.style.left=Math.round((Math.abs(img.parentNode.left)/(img.parentNode.width/img.minwidth))*img.ovsfact)-(img.bmode?2:0)+'px';
		view.style.top=Math.round((Math.abs(img.parentNode.top)/(img.parentNode.height/img.minheight))*img.ovsfact)-(img.bmode?2:0)+'px';
		view.maxleft=(img.minwidth*img.ovsfact)-(img.bmode?0:2)-parseInt(view.style.width,10); 
		view.maxtop=(img.minheight*img.ovsfact)-(img.bmode?0:2)-parseInt(view.style.height,10);
		return false;
	},
	_findPosXY : function(ele) {var t,d={x:ele.offsetLeft, y:ele.offsetTop}; if(ele.offsetParent) { t=shiftzoom._findPosXY(ele.offsetParent); d.x+=t.x; d.y+=t.y;} return d;},
	_getMousePos : function (ex,ey,px,py) {var ox,oy,k={ox:0,oy:0,ex:ex,ey:ey };
		if(self.pageXOffset||self.pageYOffset) {ox=self.pageXOffset; if(ox>0&&px==ex) {ex-=ox;} oy=self.pageYOffset; if(oy>0&&py==ey) {ey-=oy;}}else 
		if(document.documentElement) {ox=document.documentElement.scrollLeft; oy=document.documentElement.scrollTop;}else 
		if(document.body) {ox=document.body.scrollLeft; oy=document.body.scrollTop;} k.ox=ox; k.oy=oy; k.ex=ex; k.ey=ey; return k;
	},
	_showCoords : function(e) {
		if(cvi_szactive!=null) {var k,t,x,y,ex,ey,px=0,py=0,o=shiftzoom.G(cvi_szactive),w=o.parentNode.width,h=o.parentNode.height;
			e=e?e:window.event; ex=e.clientX; ey=e.clientY; if(e.pageX||e.pageY) {px=e.pageX; py=e.pageY;} k=shiftzoom._getMousePos(ex,ey,px,py); 
			t=shiftzoom._findPosXY(o); x=Math.min(Math.max(k.ex+k.ox-t.x,0),w); y=Math.min(Math.max(k.ey+k.oy-t.y,0),h);
			shiftzoom.G(o.cposid).innerHTML='<span>x:'+x+' y:'+y+'<\/span>';
		}return false;
	},
	_showPixel : function(e) {
		if(cvi_szactive!=null) {var k,t,x,y,z,ex,ey,px=0,py=0,o=shiftzoom.G(cvi_szactive),w=o.parentNode.width,h=o.parentNode.height;
			e=e?e:window.event; ex=e.clientX; ey=e.clientY; if(e.pageX||e.pageY) {px=e.pageX; py=e.pageY;} k=shiftzoom._getMousePos(ex,ey,px,py); 
			t=shiftzoom._findPosXY(o); z=(o.minwidth/w)*o.xfactor; x=parseInt((Math.min(Math.max(k.ex+k.ox-t.x,0),w)*z),10); y=parseInt((Math.min(Math.max(k.ey+k.oy-t.y,0),h)*z),10);
			shiftzoom.G(o.cposid).innerHTML='<span>x:'+x+' y:'+y+'<\/span>';
		}return false;
	},
	_showPercent : function(e) {
		if(cvi_szactive!=null) {var k,t,x,y,z,ex,ey,px=0,py=0,na=!Number.prototype.toFixed?0:1,o=shiftzoom.G(cvi_szactive),w=o.parentNode.width,h=o.parentNode.height;
			e=e?e:window.event; ex=e.clientX; ey=e.clientY; if(e.pageX||e.pageY) {px=e.pageX; py=e.pageY;} k=shiftzoom._getMousePos(ex,ey,px,py); t=shiftzoom._findPosXY(o); 
			x=parseFloat((Math.min(Math.max(k.ex+k.ox-t.x,0.0),w)/w)*100); x=na?x.toFixed(2):parseInt(x); y=parseFloat((Math.min(Math.max(k.ey+k.oy-t.y,0.0),h)/h)*100); 
			y=na?y.toFixed(2):parseInt(y); z=parseFloat(((w-o.minwidth)/(o.maxwidth-o.minwidth))*100); z=na?z.toFixed(2):parseInt(z);
			shiftzoom.G(o.cposid).innerHTML='<span>x:'+x+'% y:'+y+'% z:'+z+'%<\/span>';
		}return false;
	},
	_showLatLon : function(e) {
		if(cvi_szactive!=null) {function parseDMS(v,n){var d,m,s; d=parseInt(v); m=Math.abs(parseFloat(v-d)*60); s=Math.abs(parseFloat(parseInt(m)-m)*60); return Math.abs(d)+"°"+parseInt(m)+"'"+parseInt(s)+"'' "+n;}	
			var k,t,x,y,lat,lon,ex,ey,px=0,py=0,o=document.getElementById(cvi_szactive),w=o.parentNode.width,h=o.parentNode.height;
			e=e?e:window.event; ex=e.clientX; ey=e.clientY; if(e.pageX||e.pageY) {px=e.pageX; py=e.pageY;} k=shiftzoom._getMousePos(ex,ey,px,py); 
			t=shiftzoom._findPosXY(o); x=Math.min(Math.max(k.ex+k.ox-t.x,0),w); y=Math.min(Math.max(k.ey+k.oy-t.y,0),h);
			lon=(x*360/w)-180; lat=90-(y*180/h); lon=parseDMS(lon,lon!=0?(lon<0?"W":"E"):""); lat=parseDMS(lat,lat!=0?(lat<0?"S":"N"):"");
			shiftzoom.G(o.cposid).innerHTML='<span>Lat: '+lat+' &bull; Lon: '+lon+'<\/span>';
		}return false;
	},
	_killTooltip : function(id) {var ison,img=shiftzoom.G(id); ison=shiftzoom.G(img.ttipid); if(ison) {document.getElementsByTagName("body")[0].removeChild(ison);}return false;},
	_showTooltip : function(id,xx,yy) {xx=xx||0;yy=yy||0;var over,view,img=shiftzoom.G(id),ison=shiftzoom.G(img.ttipid);
		if(!ison) {var t=shiftzoom._findPosXY(img.parentNode.parentNode); over=shiftzoom.E('div'); if(img.trident) {over.style.backgroundColor='black';}
			over.id=img.ttipid; over.style.height='auto'; over.style.width='auto'; over.style.display='block'; over.style.position='absolute'; over.style.filter="alpha(opacity=0)"; 
			over.style.opacity=0; over.style.left=(t.x+10+xx)+'px'; over.style.top=(t.y+yy)+'px'; over.style.visibility='visible'; over.style.border='solid 2px white';
			over.style.MozBorderRadius=over.style.KhtmlBorderRadius=over.style.WebkitBorderRadius=over.style.borderRadius='6px'; over.unselectable="on";
			over.style.MozBoxShadow=over.style.WebkitBoxShadow=over.style.KhtmlBoxShadow=over.style.boxShadow='0px 0px 8px black'; over.style.MozUserSelect=over.style.KhtmlUserSelect="none";  
			document.getElementsByTagName("body")[0].appendChild(over);	over.onclick=function(){document.getElementsByTagName("body")[0].removeChild(this);};
			if(!img.trident) {view=shiftzoom.E('div'); view.style.height='100%'; view.style.width='100%'; view.style.left='0px'; view.style.top='0px'; view.style.position='absolute'; view.style.opacity=0.5; 
			view.style.backgroundColor='black'; view.style.MozBorderRadius=view.style.KhtmlBorderRadius=view.style.WebkitBorderRadius=view.style.borderRadius='4px'; over.appendChild(view);} 
			view=shiftzoom.E('div'); view.style.display='block'; view.style.left='0px'; view.style.top='0px'; view.style.position='relative'; 
			view.style.textAlign='left'; view.style.verticalAlign='middle'; view.style.color='white'; view.style.fontSize='12px'; view.style.fontFamily='Arial,Helvetica,sans-serif'; 
			view.style.fontStyle='normal'; view.style.fontWeight='bold'; view.style.whiteSpace='nowrap'; view.style.textShadow='black 0px 0px 4px'; view.style.margin='10px';
			view.innerHTML=img.infoblock; over.appendChild(view); if(img.timer) {window.clearInterval(img.timer);} var q=0,c=0,t=5,k=20; 
			img.timer=window.setInterval(function() {q+=k; over.style.filter="alpha(opacity="+q+")"; over.style.opacity=q/100; c++;  
				if(c>t) {window.clearInterval(img.timer); over.style.filter="alpha(opacity=100)"; over.style.opacity=1;} 
			},30);
		}return false;
	},
	_setCursor : function(ele,d,id) {var img=shiftzoom.G(id);
		if(!img.nozoom) {var butt=shiftzoom.G(d==1?img.zoutid:img.zoinid).style; img.zoomin=false; img.zoomout=false; 
			ele.style.border=img.bc; ele.style.borderBottom=img.dc; ele.style.borderRight=img.dc;
			butt.border=img.bc; butt.borderBottom=img.dc; butt.borderRight=img.dc;
			if(d==1&&(parseInt(img.parentNode.style.width,10)<img.maxwidth||parseInt(img.parentNode.style.height,10)<img.maxheight)) {
				ele.style.border=img.bc; ele.style.borderTop=img.dc; ele.style.borderLeft=img.dc; img.zoomin=true;
				if(img.gecko) {img.style.cursor="-moz-zoom-in";}else if(img.webkit) {img.style.cursor="-webkit-zoom-in";}
				else if(img.trident||img.chakra) {img.style.cursor="url('"+img.curpath+"zoom-in.cur'),crosshair";}else {img.style.cursor="crosshair";}  
			}else if(d==0&&(parseInt(img.parentNode.style.width,10)>img.minwidth||parseInt(img.parentNode.style.height,10)>img.minheight)) {
				ele.style.border=img.bc; ele.style.borderTop=img.dc; ele.style.borderLeft=img.dc; img.zoomout=true;
				if(img.gecko) {img.style.cursor="-moz-zoom-out";}else if(img.webkit) {img.style.cursor="-webkit-zoom-out";}
				else if(img.trident||img.chakra) {img.style.cursor="url('"+img.curpath+"zoom-out.cur'),crosshair";}else {img.style.cursor="crosshair";}
			}else {img.style.cursor=img.pointer;}
		}return false;
	},
	_zoomIn : function(id,ct,st,sw,ew,sh,eh,sx,ex,sy,ey,nz) {
		if(!nz) {var mw,mh,mx,my,obj=shiftzoom.G(id); 
			if(parseInt(obj.parentNode.style.width,10)<obj.maxwidth||parseInt(obj.parentNode.style.height,10)<obj.maxheight) {clearInterval(cvi_sztimer);
				mw=Math.max(obj.minwidth,Math.min(obj.maxwidth,Math.round(ew*ct/st+sw))); mx=Math.round(ex*ct/st+sx);
				mh=Math.max(obj.minheight,Math.min(obj.maxheight,Math.round(eh*ct/st+sh))); my=Math.round(ey*ct/st+sy);
				obj.parentNode.style.width=mw+'px'; obj.parentNode.style.height=mh+'px'; obj.parentNode.style.left=mx+'px'; obj.parentNode.style.top=my+'px'; ct++;
				if(obj.divbug) {obj.parentNode.firstChild.style.width=mw+'px'; obj.parentNode.firstChild.style.height=mh+'px';}
				shiftzoom.G(obj.textid).innerHTML=parseInt((mw/obj.minwidth)*100)+" / "+parseInt(obj.xfactor*100)+" %";
				cvi_sztimer=setInterval("shiftzoom._zoomIn('"+id+"',"+ct+","+st+","+sw+","+ew+","+sh+","+eh+","+sx+","+ex+","+sy+","+ey+","+nz+")",obj.millisec);
			}else {clearInterval(cvi_sztimer); }
		}return false;
	},
	_zoomOut : function(id,rm,ct,st,sw,ew,sh,eh,sx,ex,sy,ey,nz) {
		if(!nz) {var mw,mh,mx,my,obj=shiftzoom.G(id); 
			if(parseInt(obj.parentNode.style.width,10)>obj.minwidth||parseInt(obj.parentNode.style.height,10)>obj.minheight) {clearInterval(cvi_sztimer);
				mw=Math.max(obj.minwidth,Math.min(obj.maxwidth,Math.round(ew*ct/st+sw))); mx=Math.round(ex*ct/st+sx); 
				mh=Math.max(obj.minheight,Math.min(obj.maxheight,Math.round(eh*ct/st+sh))); my=Math.round(ey*ct/st+sy);
				obj.parentNode.style.width=mw+'px'; obj.parentNode.style.height=mh+'px'; obj.parentNode.style.left=mx+'px'; obj.parentNode.style.top=my+'px'; ct++;
				if(obj.divbug) {obj.parentNode.firstChild.style.width=mw+'px'; obj.parentNode.firstChild.style.height=mh+'px';}
				shiftzoom.G(obj.textid).innerHTML=parseInt((mw/obj.minwidth)*100)+" / "+parseInt(obj.xfactor*100)+" %";
				cvi_sztimer=setInterval("shiftzoom._zoomOut('"+id+"',"+rm+","+ct+","+st+","+sw+","+ew+","+sh+","+eh+","+sx+","+ex+","+sy+","+ey+","+nz+")",obj.millisec);
			}else {clearInterval(cvi_sztimer); if(obj.webkit&&rm){shiftzoom._stopZoom();}}
		}return false;
	},
	_stopZoom : function() {
		var view, butt, img=shiftzoom._shiftzoom; document.onmouseup=null;
		clearInterval(cvi_sztimer); img.zoomin=false; img.zoomout=false;
		img.parentNode.left=parseInt(img.parentNode.style.left,10); img.parentNode.top=parseInt(img.parentNode.style.top,10);
		img.parentNode.width=parseInt(img.parentNode.style.width,10); img.parentNode.height=parseInt(img.parentNode.style.height,10);
		img.maxleft=img.parentNode.width-img.minwidth; img.maxtop=img.parentNode.height-img.minheight;
		if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) {
			if(img.trident) {img.style.cursor="url('"+img.curpath+"grab.cur'),move";}else {img.style.cursor="move";}
			if(img.overview) {shiftzoom._setOverview(img); shiftzoom.G(img.overid).style.visibility="visible";}
		}else {img.style.cursor="crosshair"; if(img.overview) {shiftzoom.G(img.overid).style.visibility="hidden";}}
		butt=shiftzoom.G(img.zoinid).style; butt.border=img.bc; butt.borderBottom=img.dc; butt.borderRight=img.dc;
		butt=shiftzoom.G(img.zoutid).style; butt.border=img.bc; butt.borderBottom=img.dc; butt.borderRight=img.dc;
		img.pointer=img.style.cursor; shiftzoom.G(img.textid).innerHTML=parseInt((img.parentNode.width/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %";
		if(img.lowres&&img.highres) {shiftzoom.source(img,img.highres,false,true);}
		cvi_sztimer=setInterval("shiftzoom._fadeInfo('"+img.id+"',100)",30); shiftzoom._shiftzoom=null; return false;
	},
	_catchDrag : function(e) {return false;},
	_catchWheel : function(e){
		var d,p,n,v=0; e=e?e:window.event; if(e.wheelDelta) {v=e.wheelDelta/120; d=(v<0?1:0);}else if (e.detail) {v=-e.detail/3; d=(v<0?1:0);}
		if(e.preventDefault) {e.preventDefault();}else {e.returnValue=false;} 
		if(cvi_szactive!=null&&v!=0) {cvi_szimage=true; var img=shiftzoom.G(cvi_szactive),obj=shiftzoom.G(img.infoid).style;
			obj.visibility='visible'; obj.opacity=1; p=shiftzoom.get(img,'currentxyz'); if(p.z<=0) {p.x=50;p.y=50;} 
			shiftzoom.G(img.textid).innerHTML=parseInt((img.parentNode.width/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %";
			n=d<1?Math.max(p.z-20,0):Math.min(p.z+20,100); shiftzoom.kenburns(img,[p.x,p.y,n,3,false,false,'cvi_szclback']); 
			shiftzoom.G(img.textid).innerHTML=parseInt((img.parentNode.width/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %"; shiftzoom._fadeInfo(img.id,100);
		} return false;
	},
	_catchOver : function(e) {
		cvi_szactive=this.id; this.focus(); if(this.gecko) {window.addEventListener('DOMMouseScroll', shiftzoom._catchWheel, false);}else {window.onmousewheel=document.onmousewheel=shiftzoom._catchWheel;} document.onkeyup=shiftzoom._upKey;document.onkeypress=shiftzoom._pressKey; document.onkeydown=shiftzoom._downKey;return false;
	},
	_catchOut : function() {
		cvi_szactive=null; if(this.gecko) {window.removeEventListener('DOMMouseScroll', shiftzoom._catchWheel, false);}else {window.onmousewheel=document.onmousewheel=null;} document.onkeydown=null;document.onkeypress=null;document.onkeyup=null;return false;
	},
	_switchOver : function(e) {
		if(window.XMLHttpRequest) {this.firstChild.src=this.firstChild.secnd; return false;} else {this.firstChild.style.filter="progid:DXImageTransform.Microsoft.AlphaImageLoader(src='"+this.firstChild.secnd+"', sizingMethod='scale')";} return false;
	},
	_switchOut : function(e) {
		if(window.XMLHttpRequest) {this.firstChild.src=this.firstChild.first; return false;} else {this.firstChild.style.filter="progid:DXImageTransform.Microsoft.AlphaImageLoader(src='"+this.firstChild.first+"', sizingMethod='scale')";} return false;
	},
	_catchKey : function(e) { clearInterval(cvi_sztimer);
		var img=shiftzoom._shiftzoom=this; var rm=false,mm=false,k,t,ex,ey,px=0,py=0,obj=shiftzoom.G(img.infoid).style; 
		e=e?e:window.event; if(e.which) {mm=(e.which==2); rm=(e.which==3);}else if(e.button) {mm=(e.button==4); rm=(e.button==2);}
		if(img.trident) {obj.filter="alpha(opacity=100)";}else {obj.opacity=1;} obj.visibility='hidden';
		ex=e.clientX; ey=e.clientY; if(e.pageX||e.pageY) {px=e.pageX; py=e.pageY;} k=shiftzoom._getMousePos(ex,ey,px,py); t=shiftzoom._findPosXY(img.parentNode.parentNode); 
		img.mouseX=Math.min(Math.max(k.ex+k.ox-t.x,0),img.minwidth); img.mouseY=Math.min(Math.max(k.ey+k.oy-t.y,0),img.minheight);
		if(((e.altKey&&!e.shiftKey)||rm||img.zoomout)&&!img.automode&&!img.nozoom&&(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight)) {
			var butt,sw,ew,sh,eh,sx,ex,sy,ey,st; if(img.gecko) {img.style.cursor="-moz-zoom-out";}else if(img.webkit) {img.style.cursor="-webkit-zoom-out";}
			else if(img.trident||img.chakra) {img.style.cursor="url('"+img.curpath+"zoom-out.cur'),crosshair";}else {img.style.cursor="crosshair";}img.pointer=img.style.cursor;
			if(!img.zoomout) {butt=shiftzoom.G(img.zoutid).style; butt.border=img.bc; butt.borderLeft=img.dc; butt.borderTop=img.dc; img.zoomout=true;}
			sw=img.parentNode.width; ew=(img.parentNode.width-img.minwidth)*-1; sh=img.parentNode.height; eh=(img.parentNode.height-img.minheight)*-1; sx=parseInt(img.parentNode.style.left,10); ex=sx*-1; sy=parseInt(img.parentNode.style.top,10); ey=sy*-1;
			st=Math.max(1,Math.round((img.parentNode.width/img.minwidth)*3)); document.onmouseup=shiftzoom._stopZoom; obj.visibility='visible';
			if(img.lowres&&img.highres) {shiftzoom.source(img,img.lowres,false,true);}
			cvi_sztimer=setInterval("shiftzoom._zoomOut('"+img.id+"',"+rm+","+(img.webkit&&rm?1:0)+","+st+","+sw+","+ew+","+sh+","+eh+","+sx+","+ex+","+sy+","+ey+","+img.nozoom+")",img.millisec);
		}else if(((!e.altKey&&e.shiftKey)||mm||img.zoomin)&&!img.automode&&!img.nozoom&&(img.parentNode.width<img.maxwidth||img.parentNode.height<img.maxheight)) {
			var butt,sw,ew,sh,eh,sx,ex,sy,ey,st; if(img.gecko) {img.style.cursor="-moz-zoom-in";}else if(img.webkit) {img.style.cursor="-webkit-zoom-in";}
			else if(img.trident||img.chakra) {img.style.cursor="url('"+img.curpath+"zoom-in.cur'),crosshair";}else {img.style.cursor="crosshair";}img.pointer=img.style.cursor; 
			if(!img.zoomin) {butt=shiftzoom.G(img.zoinid).style; butt.border=img.bc; butt.borderLeft=img.dc; butt.borderTop=img.dc; img.zoomin=true;}
			sw=img.parentNode.width; ew=img.maxwidth-img.parentNode.width; sh=img.parentNode.height; eh=img.maxheight-img.parentNode.height; sx=parseInt(img.parentNode.style.left,10); sy=parseInt(img.parentNode.style.top,10);
			ex=Math.max(0,Math.min(ew,Math.round(((img.mouseX-sx)*(img.maxwidth/img.parentNode.width))-(img.minwidth*0.5)+sx)))*-1; 
			ey=Math.max(0,Math.min(eh,Math.round(((img.mouseY-sy)*(img.maxheight/img.parentNode.height))-(img.minheight*0.5)+sy)))*-1; 
			st=Math.max(1,Math.round((img.maxwidth/img.parentNode.width)*3)); document.onmouseup=shiftzoom._stopZoom; obj.visibility='visible';
			if(img.lowres&&img.highres) {shiftzoom.source(img,img.lowres,false,true);}
			cvi_sztimer=setInterval("shiftzoom._zoomIn('"+img.id+"',0,"+st+","+sw+","+ew+","+sh+","+eh+","+sx+","+ex+","+sy+","+ey+","+img.nozoom+")",img.millisec);
		}else if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) { if(img.automode) {shiftzoom.stop(img);}
			if(img.gecko) {img.style.cursor="-moz-grabbing";}else if(img.trident) {img.style.cursor="url('"+img.curpath+"grabbing.cur'),move";}else {img.style.cursor="move";}
			var x=parseInt(img.parentNode.style.left,10), y=parseInt(img.parentNode.style.top,10); img.mouseX=e.clientX; img.mouseY=e.clientY;
			document.onmousemove=shiftzoom._whilePan; document.onmouseup=shiftzoom._stopPan;
		}return false;
	},
	_catchTouch : function(e) { 
		if(e.touches.length==1) {e.preventDefault(); clearInterval(cvi_sztimer); var img=shiftzoom._shiftzoom=e.target; 
			if(img&&typeof(img.ctrlid)==="string") {cvi_sztimer=new Date().getTime(); cvi_szactive=img.id; cvi_szimage=true; var delay=cvi_sztimer-img.lasttap;
      			if(delay<500&&delay>0) {img.lasttap=0; var p=shiftzoom.get(img,'currentxyz'); if(p.z<=0) {p.x=50;p.y=50;} if(p.z<100) {shiftzoom.kenburns(img,[p.x,p.y,100,3]);}}else{
					var k,t,ex,ey,px=0,py=0,obj=shiftzoom.G(img.infoid).style; obj.opacity=1; obj.visibility='hidden'; img.lasttap=cvi_sztimer;
					ex=e.touches[0].clientX; ey=e.touches[0].clientY; if(e.touches[0].pageX||e.touches[0].pageY) {px=e.touches[0].pageX; py=e.touches[0].pageY;} k=shiftzoom._getMousePos(ex,ey,px,py); 
					t=shiftzoom._findPosXY(img.parentNode.parentNode); img.mouseX=Math.min(Math.max(k.ex+k.ox-t.x,0),img.minwidth); img.mouseY=Math.min(Math.max(k.ey+k.oy-t.y,0),img.minheight);
					if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) { 
						if(img.automode) {shiftzoom.stop(img);} img.hasmoved=false; img.mouseX=e.touches[0].clientX; img.mouseY=e.touches[0].clientY; img.ontouchmove=shiftzoom._touchMove; img.ontouchend=shiftzoom._touchEnd;
					} 
      			}
			}
		} return false;
	},
	_touchMove : function(e) {  
		if(e.touches.length==1) { var img=shiftzoom._shiftzoom; 
			if(img&&typeof(img.ctrlid)==="string") { 
				var x=Math.max(0,Math.min(img.maxleft,Math.abs(parseInt(img.parentNode.style.left,10))-(e.touches[0].clientX-img.mouseX)));
				var y=Math.max(0,Math.min(img.maxtop,Math.abs(parseInt(img.parentNode.style.top,10))-(e.touches[0].clientY-img.mouseY)));
				img.parentNode.style.left=(x*-1)+'px'; img.parentNode.style.top=(y*-1)+'px'; img.parentNode.left=(x*-1); img.parentNode.top=(y*-1); 
				img.mouseX=e.touches[0].clientX; img.mouseY=e.touches[0].clientY; img.hasmoved=true;
			}
		} return false;
	},
	_touchEnd : function() {var img=shiftzoom._shiftzoom; 
		if(img&&typeof(img.ctrlid)==="string") {clearInterval(cvi_sztimer); img.ontouchmove=null; img.ontouchend=null; 
			if(img.overview) { var view=shiftzoom.G(img.viewid).style;
				view.left=Math.round((Math.abs(parseInt(img.parentNode.style.left,10))/(img.parentNode.width/img.minwidth))*img.ovsfact)-(img.bmode?2:0)+'px';
				view.top=Math.round((Math.abs(parseInt(img.parentNode.style.top,10))/(img.parentNode.height/img.minheight))*img.ovsfact)-(img.bmode?2:0)+'px';
			} 
		} cvi_szactive=null; cvi_szimage=false; shiftzoom._shiftzoom=null; return false;
	},
	_catchGesture : function(e) {e.preventDefault(); clearInterval(cvi_sztimer); var img=shiftzoom._shiftzoom=e.target;
		if(img&&typeof(img.ctrlid)==="string"&&!img.zoomin&&!img.zoomout&&!img.automode&&!img.nozoom) {cvi_szactive=img.id; 
			cvi_szimage=true; var obj=shiftzoom.G(img.infoid).style; obj.visibility='hidden'; obj.opacity=1; obj.visibility='visible';
			shiftzoom.G(img.textid).innerHTML=parseInt((img.parentNode.width/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %"; 
			img.ongesturechange=shiftzoom._gestureChange; img.ongestureend=shiftzoom._gestureEnd;
		} return false;
	},
	_gestureChange : function(e) {e.preventDefault(); var img=shiftzoom._shiftzoom; 
		if(img&&typeof(img.ctrlid)==="string") {
			var n,obj=shiftzoom.G(img.infoid).style,p=shiftzoom.get(img,'currentxyz'); if(p.z<=0) {p.x=50;p.y=50;} obj.visibility='visible'; obj.opacity=1; 
			shiftzoom.G(img.textid).innerHTML=parseInt((img.parentNode.width/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %";
			n=e.scale<1?Math.max(p.z-33.333333,0):Math.min(p.z+33.333333,100); shiftzoom.kenburns(img,[p.x,p.y,n,3]); 
			shiftzoom.G(img.textid).innerHTML=parseInt((img.parentNode.width/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %";
		} return false;
	},
	_gestureEnd : function() {var img=shiftzoom._shiftzoom;
		if(img&&typeof(img.ctrlid)==="string") {img.ongesturechange=null; img.ongestureend=null; clearInterval(cvi_sztimer); img.zoomin=false; img.zoomout=false;
			img.parentNode.left=parseInt(img.parentNode.style.left,10); img.parentNode.top=parseInt(img.parentNode.style.top,10);
			img.parentNode.width=parseInt(img.parentNode.style.width,10); img.parentNode.height=parseInt(img.parentNode.style.height,10);
			img.maxleft=img.parentNode.width-img.minwidth; img.maxtop=img.parentNode.height-img.minheight;
			shiftzoom.G(img.textid).innerHTML=parseInt((img.parentNode.width/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %";
			if(img.lowres&&img.highres) {shiftzoom.source(img,img.highres,false,true);} shiftzoom._fadeInfo(img.id,100);
		} cvi_szactive=null; cvi_szimage=false; shiftzoom._shiftzoom=null; return false;
	},
	_downKey : function(e) {
		if(cvi_szactive!=null) {
			e=e?e:window.event; var k=(e.keyCode?e.keyCode:e.which),s=e.shiftKey,a=e.altKey,w=false,AL=37,AU=38,AR=39,AD=40,HO=36,EN=35,PD=34,PU=33,PL=187,MN=189;
			switch(k) {
				case AL : cvi_szimage=true; shiftzoom._panKey(8,0,s,a); break;
				case AR : cvi_szimage=true; shiftzoom._panKey(-8,0,s,a); break;
				case AU : cvi_szimage=true; shiftzoom._panKey(0,8,s,a); break;
				case AD : cvi_szimage=true; shiftzoom._panKey(0,-8,s,a); break;
				case HO : if(cvi_szimage==null) {cvi_szimage=true; shiftzoom._initZoom(0,1,w); }break;
				case EN : if(cvi_szimage==null) {cvi_szimage=true; shiftzoom._initZoom(1,1,w); }break;
				case MN : case PU : if(cvi_szimage==null) {cvi_szimage=true; shiftzoom._initZoom(0,4,w); }break;
				case PL : case PD : if(cvi_szimage==null) {cvi_szimage=true; shiftzoom._initZoom(1,4,w); }break;
			} 
		}return false;
	},
	_pressKey : function(e) {return false; },
	_upKey : function() {if(cvi_szactive!=null) {cvi_szimage=null;}return false;},
	_initZoom : function(d,v,w) {var sw,ew,sh,eh,sx,ex,sy,ey,st,img=shiftzoom.G(cvi_szactive);
		if(img.automode) {shiftzoom.stop(img);}
		if(d==0&&!img.nozoom&&(parseInt(img.parentNode.style.width,10)>img.minwidth||parseInt(img.parentNode.style.height,10)>img.minheight)) {
			if(img.gecko) {img.style.cursor="-moz-zoom-out";}else if(img.webkit) {img.style.cursor="-webkit-zoom-out";}
			else if(img.trident||img.chakra) {img.style.cursor="url('"+img.curpath+"zoom-out.cur'),crosshair";}else {img.style.cursor="crosshair";}img.pointer=img.style.cursor;
			sw=img.parentNode.width; ew=(img.parentNode.width-img.minwidth)*-1; sh=img.parentNode.height; eh=(img.parentNode.height-img.minheight)*-1; 
			sx=parseInt(img.parentNode.style.left,10); ex=sx*-1; sy=parseInt(img.parentNode.style.top,10); ey=sy*-1;
			st=Math.max(1,Math.round((img.parentNode.width/img.minwidth)*v)); 
			if(img.lowres&&img.highres) {shiftzoom.source(img,img.lowres,false,true);}
			shiftzoom._zoomKey(d,(w?1:0),w,st,sw,ew,sh,eh,sx,ex,sy,ey,img.nozoom);
		}else if(d==1&&!img.nozoom&&(parseInt(img.parentNode.style.width,10)<img.maxwidth||parseInt(img.parentNode.style.height,10)<img.maxheight)) {
			if(img.gecko) {img.style.cursor="-moz-zoom-in";}else if(img.webkit) {img.style.cursor="-webkit-zoom-in";}
			else if(img.trident||img.chakra) {img.style.cursor="url('"+img.curpath+"zoom-in.cur'),crosshair";}else {img.style.cursor="crosshair";}img.pointer=img.style.cursor; 
			sw=img.parentNode.width; ew=img.maxwidth-img.parentNode.width; sh=img.parentNode.height; eh=img.maxheight-img.parentNode.height; sx=parseInt(img.parentNode.style.left,10); sy=parseInt(img.parentNode.style.top,10);
			ex=Math.max(0,Math.min(ew,Math.round((((img.minwidth/2)-sx)*(img.maxwidth/img.parentNode.width))-(img.minwidth*0.5)+sx)))*-1; 
			ey=Math.max(0,Math.min(eh,Math.round((((img.minheight/2)-sy)*(img.maxheight/img.parentNode.height))-(img.minheight*0.5)+sy)))*-1; 
			st=Math.max(1,Math.round((img.maxwidth/img.parentNode.width)*v)); 
			if(img.lowres&&img.highres) {shiftzoom.source(img,img.lowres,false,true);}
			shiftzoom._zoomKey(d,(w?1:0),w,st,sw,ew,sh,eh,sx,ex,sy,ey,img.nozoom);
		}return false;
	},
	_zoomKey : function(d,ct,ww,st,sw,ew,sh,eh,sx,ex,sy,ey,nz) {
		if(cvi_szactive!=null&&!nz) {var view,mw,mh,mx,my,img=shiftzoom.G(cvi_szactive);
			if(!img.automode&&!img.zoomout&&!img.zoomin) {
				function setoverview() {
					if(img.lowres&&img.highres) {shiftzoom.source(img,img.highres,false,true);}
					if(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight) {
						if(img.trident) {img.style.cursor="url('"+img.curpath+"grab.cur'),move";}else {img.style.cursor="move";}
						if(img.overview) {shiftzoom._setOverview(img); shiftzoom.G(img.overid).style.visibility="visible";}
					}else {img.style.cursor="crosshair"; if(img.overview) {shiftzoom.G(img.overid).style.visibility="hidden";}}
					img.pointer=img.style.cursor; shiftzoom.G(img.infoid).style.visibility='hidden';
				}
				if(d==0&&(parseInt(img.parentNode.style.width,10)>img.minwidth||parseInt(img.parentNode.style.height,10)>img.minheight)) {
					mw=Math.max(img.minwidth,Math.min(img.maxwidth,Math.round(ew*ct/st+sw))); mx=Math.round(ex*ct/st+sx); mh=Math.max(img.minheight,Math.min(img.maxheight,Math.round(eh*ct/st+sh))); my=Math.round(ey*ct/st+sy); 
					img.parentNode.style.width=mw+'px'; img.parentNode.style.height=mh+'px'; img.parentNode.style.left=mx+'px'; img.parentNode.style.top=my+'px'; 
					shiftzoom.G(img.infoid).style.visibility='visible'; shiftzoom.G(img.textid).innerHTML=parseInt((mw/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %";
					img.parentNode.width=mw; img.parentNode.height=mh; img.parentNode.left=mx; img.parentNode.top=my; 
					img.maxleft=img.parentNode.width-img.minwidth; img.maxtop=img.parentNode.height-img.minheight; 
					ct++; if(img.divbug) {img.parentNode.firstChild.style.width=mw+'px'; img.parentNode.firstChild.style.height=mh+'px';}
					if((cvi_szimage||ww)&&(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight)) {
						if(!ww) {setTimeout("shiftzoom._zoomKey("+d+","+ct+","+ww+","+st+","+sw+","+ew+","+sh+","+eh+","+sx+","+ex+","+sy+","+ey+","+nz+")",50);}
						else {setoverview(); if(cvi_szactive!=null) {cvi_szimage=null;}}
					}else {setoverview();}
				}else if(d==1&&(parseInt(img.parentNode.style.width,10)<img.maxwidth||parseInt(img.parentNode.style.height,10)<img.maxheight)) {
					mw=Math.max(img.minwidth,Math.min(img.maxwidth,Math.round(ew*ct/st+sw))); mx=Math.round(ex*ct/st+sx); mh=Math.max(img.minheight,Math.min(img.maxheight,Math.round(eh*ct/st+sh))); my=Math.round(ey*ct/st+sy); 
					img.parentNode.style.width=mw+'px'; img.parentNode.style.height=mh+'px'; img.parentNode.style.left=mx+'px'; img.parentNode.style.top=my+'px'; 
					shiftzoom.G(img.infoid).style.visibility='visible'; shiftzoom.G(img.textid).innerHTML=parseInt((mw/img.minwidth)*100)+" / "+parseInt(img.xfactor*100)+" %";
					img.parentNode.width=mw; img.parentNode.height=mh; img.parentNode.left=mx; img.parentNode.top=my; 
					img.maxleft=img.parentNode.width-img.minwidth; img.maxtop=img.parentNode.height-img.minheight; 
					ct++; if(img.divbug) {img.parentNode.firstChild.style.width=mw+'px'; img.parentNode.firstChild.style.height=mh+'px';}
					if((cvi_szimage||ww)&&(img.parentNode.width<img.maxwidth||img.parentNode.height<img.maxheight)) {
						if(!ww) {setTimeout("shiftzoom._zoomKey("+d+","+ct+","+ww+","+st+","+sw+","+ew+","+sh+","+eh+","+sx+","+ex+","+sy+","+ey+","+nz+")",50);}
						else {setoverview(); if(cvi_szactive!=null) {cvi_szimage=null;}}
					}else {setoverview();}
				}else {setoverview();}
			}
		}return false;
	},
	_panKey : function(h,v,s,a) {
		if(cvi_szactive!=null) {var img=shiftzoom.G(cvi_szactive); if(img.automode) {shiftzoom.stop(img);}
			if(!img.automode&&(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight)) {
				var x=Math.max(0,Math.min(img.maxleft,Math.abs(parseInt(img.parentNode.style.left))-(s?4*h:a?h/4:h)));
				var y=Math.max(0,Math.min(img.maxtop,Math.abs(parseInt(img.parentNode.style.top))-(s?4*v:a?v/4:v)));
				img.parentNode.style.left=(x*-1)+'px'; img.parentNode.style.top=(y*-1)+'px'; img.parentNode.left=(x*-1); img.parentNode.top=(y*-1);
				if(img.overview) {var view=shiftzoom.G(img.viewid).style;
					view.left=Math.round((Math.abs(parseInt(img.parentNode.style.left))/(img.parentNode.width/img.minwidth))*img.ovsfact)-(img.bmode?2:0)+'px';
					view.top=Math.round((Math.abs(parseInt(img.parentNode.style.top))/(img.parentNode.height/img.minheight))*img.ovsfact)-(img.bmode?2:0)+'px';
				} if(cvi_szimage) {setTimeout("shiftzoom._panKey("+h+","+v+","+s+","+a+")",50);}
			}
		}return false;
	},
	_fadeImage : function(id,o) {var img=shiftzoom.G(id); 
		if(o<=100) {if(img.trident) {img.parentNode.style.filter="alpha(opacity="+o+")";}else {img.parentNode.style.opacity=o/100;} o+=10; 
			window.setTimeout("shiftzoom._fadeImage('"+id+"',"+o+")",30);}else {if(img.buttons&&!img.tod) {shiftzoom.G(img.ctrlid).style.visibility='visible';} if(img.showcoords&&!img.tod) {shiftzoom.G(img.xycoid).style.visibility='visible';}
			if(img.special&&(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight)) {img.overview=true; img.special=false; shiftzoom._setOverview(img); shiftzoom.G(img.overid).style.visibility="visible";} 
		}return false;
	},
	_fadeInfo : function(id,o) {
		clearInterval(cvi_sztimer); var img=shiftzoom.G(id), obj=shiftzoom.G(img.infoid); if(o>0&&cvi_szactive==img.id&&!img.zoomin&&!img.zoomout){
		if(img.trident) {obj.style.filter="alpha(opacity="+o+")";}else {obj.style.opacity=o/100;} o-=5; cvi_sztimer=setInterval("shiftzoom._fadeInfo('"+id+"',"+o+")",50);}
		else {if(img.trident) {obj.style.filter="alpha(opacity=100)";}else {obj.style.opacity=1;} obj.style.visibility='hidden';}
		return false;
	},
	_fadeOut : function(id,o) {
		var img=shiftzoom.G(id); if(o>0) {if(img.trident) {img.parentNode.style.filter="alpha(opacity="+o+")";}else {img.parentNode.style.opacity=o/100;} o-=10;
		window.setTimeout("shiftzoom._fadeOut('"+id+"',"+o+")",30);}else {var obj=shiftzoom.G(img.xrefid); obj.src=shiftzoom.G(img.isrcid).src; shiftzoom.G(img.tumbid).src=obj.src; 
		obj.style.msInterpolationMode=img.bicubic; shiftzoom.G(img.isrcid).src=img.trident?null:null; if(img.highres!=obj.src) {img.highres=obj.src;} shiftzoom._fadeIn(id,0);}
		return false;
	},
	_fadeIn : function(id,o) {var img=shiftzoom.G(id); 
		if(o<=100) {if(img.trident) {img.parentNode.style.filter="alpha(opacity="+o+")";}else {img.parentNode.style.opacity=o/100;} o+=10;
		window.setTimeout("shiftzoom._fadeIn('"+id+"',"+o+")",30);}else {if(img.buttons&&!img.tod) {shiftzoom.G(img.ctrlid).style.visibility="visible";} if(img.overview&&(img.parentNode.width>img.minwidth||img.parentNode.height>img.minheight)) {shiftzoom.G(img.overid).style.visibility="visible";} if(img.showcoords&&!img.tod) {shiftzoom.G(img.xycoid).style.visibility="visible";}}
		return false;
	},
	_whilePan : function(e) {
		var img=shiftzoom._shiftzoom; e=e?e:window.event;
		var x=Math.max(0,Math.min(img.maxleft,Math.abs(parseInt(img.parentNode.style.left))-(e.clientX-img.mouseX)));
		var y=Math.max(0,Math.min(img.maxtop,Math.abs(parseInt(img.parentNode.style.top))-(e.clientY-img.mouseY)));
		img.parentNode.style.left=(x*-1)+'px'; img.parentNode.style.top=(y*-1)+'px'; img.parentNode.left=(x*-1); img.parentNode.top=(y*-1); img.mouseX=e.clientX; img.mouseY=e.clientY;
		return false;
	},
	_stopPan : function() {
		var view, butt, img=shiftzoom._shiftzoom; document.onmousemove=null; document.onmouseup=null;
		if(img.gecko||img.presto) {img.style.cursor="move";} else {img.style.cursor=img.pointer;}if(img.overview) { view=shiftzoom.G(img.viewid).style;
			view.left=Math.round((Math.abs(parseInt(img.parentNode.style.left))/(img.parentNode.width/img.minwidth))*img.ovsfact)-(img.bmode?2:0)+'px';
			view.top=Math.round((Math.abs(parseInt(img.parentNode.style.top))/(img.parentNode.height/img.minheight))*img.ovsfact)-(img.bmode?2:0)+'px';
		} shiftzoom._shiftzoom=null; return false;
	},
	_startMove : function(e) {
		if(!e) {e=window.event; var view=e.srcElement;}else {var view=e.target;}
		var l=parseInt(view.style.left), t=parseInt(view.style.top); cvi_szimage=view.id.substring(0,view.id.indexOf("_"));
		view.style.cursor="default"; view.mouseX=e.clientX; view.mouseY=e.clientY;
		document.onmousemove=shiftzoom._whileMove; document.onmouseup=shiftzoom._stopMove;
		return false;
	},
	_whileMove : function(e) {
		if(!e) {e=window.event; var view=e.srcElement;}else {var view=e.target;}
		var cen=view.id.split("_"), img=shiftzoom.G(cvi_szimage); 
		if(view && cen[cen.length-1]=='view' && view.maxleft && view.maxtop) {
			var l=Math.max(0,Math.min(view.maxleft,Math.abs(parseInt(view.style.left))+(e.clientX-view.mouseX)));
			var t=Math.max(0,Math.min(view.maxtop,Math.abs(parseInt(view.style.top))+(e.clientY-view.mouseY)));
			view.style.left=(l-(img.bmode?2:0))+'px'; view.style.top=(t-(img.bmode?2:0))+'px'; view.mouseX=e.clientX; view.mouseY=e.clientY;
			var x=Math.max(0,Math.min(img.maxleft,Math.abs(l*(img.parentNode.width/img.minwidth)*(1/img.ovsfact))));
			var y=Math.max(0,Math.min(img.maxtop,Math.abs(t*(img.parentNode.height/img.minheight)*(1/img.ovsfact))));
			img.parentNode.style.left=(x*-1)+'px'; img.parentNode.style.top=(y*-1)+'px'; img.parentNode.left=(x*-1); img.parentNode.top=(y*-1);
		}else {document.onmousemove=null; document.onmouseup=null; img.onmousedown=shiftzoom._catchKey; cvi_szimage=null;} 
		return false;
	},
	_stopMove : function() {document.onmousemove=null; document.onmouseup=null; shiftzoom.G(cvi_szimage).onmousedown=shiftzoom._catchKey; cvi_szimage=null; return false;}
}

shiftzoom.defaultCurpath="js/lib/shiftzoom/shiftzoom/images/cursors/";


}

modularjs.loaded["lib.shiftzoom.shiftzoom"] = true;



if (!modularjs.loaded["fitbank.ui.ventana"]) {






/**
 * Clase Ventana - Representa una ventana con cualquier tipo de contenido.
 */
var Ventana = Class.create({

    /**
     * Título de la ventana.
     */
    titulo: null,

    /**
     * Contenedor del título de la ventana.
     */
    divTitulo: null,

    /**
     * Elemento dentro del que va a crear la ventana si se lo especifica.
     */
    elementoPadre: null,

    /**
     * Elemento junto al que va a crear la ventana si se lo especifica.
     */
    elemento: null,

    /**
     * Posición en x de la ventana.
     */
    x: null,

    /**
     * Posición en y de la ventana.
     */
    y: null,

    /**
     * Ancho de la ventana.
     */
    w: null,

    /**
     * Alto de la ventana.
     */
    h: null,

    /**
     * Condición de centrado de la ventana.
     */
    centrada: true,

    /**
     * Contenido de la ventana.
     */
    contenido: null,

    /**
     * Ver fondo oscuro.
     */
    verFondo: true,

    /**
     * Activar el bloqueo de ventanas modales. Cuando el bloqueo está activado, cualquier cambio que se haga a la
     * ventana causa que se cierre la sesión.
     */
    bloqueoModal: false,

    /**
     * Indica si se debe destruir al cerrar.
     */
    destruirAlCerrar: true,

    /**
     * Indica si se puede seleccionar el texto del contenido.
     */
    selectable: true,

    /**
     * Indica si se puede mover la ventana.
     */
    movable: true,

    /**
     * @private
     */
    table: null,

    /**
     * @private
     */
    barra: null,

    /**
     * @private
     */
    onVer: function() {
        if (!this.selectable) {
            this.divContenido.onmousedown = function() { return false; };
        }
    },

    /**
     * @private
     */
    onCerrar: function() {
    },

    /**
     * @private
     */
    initialize: function(parametros) {
        this.verFondo = Parametros["fitbank.ui.ventana.fondo.ENABLED"] == "true";
        this.movable = Parametros["fitbank.ui.ventana.MAKE_MOVABLE"] == "true";
        this.bloqueoModal = Parametros["fitbank.ui.ventana.BLOQUEOMODAL"] == "true";

        Object.extend(this, parametros);

        if (!this.elementoPadre) {
            this.elementoPadre = document.body;
        } else {
            this.elementoPadre = $(this.elementoPadre);
        }

        if (this.elemento) {
            this.elemento = $(this.elemento);
            this.centrada = false;
        }

        if (Mobile) {
            this.centrada = false;
            this.x = 0;
            this.y = 0;
            this.w = "100%";
            this.h = "100%";
            this.verFondo = false;
            this.movable = false;
        }

        this.crear();
        
        this.insertar();
    },

    /**
     * @private
     */
    crear: function() {
        this.div = new Element('div', {
            className: "ventana"
        }).hide();

        var x = function(n) {
            return n + (Object.isNumber(n) ? 'px' : '');
        };

        if (this.x) {
            this.div.style.left = x(this.x);
        }

        if (this.y) {
            this.div.style.top = x(this.y);
        }

        var divTitulo = new Element("div", {
            className: "titulo holo-action-bar"
        });
        this.div.insert(divTitulo);

        var cerrar = new Element("a", {
            'href': "#",
            'class': "holo-up"
        }).update(new Element("img", {
            src: "img/cerrar.png"
        }));

        if (Mobile) {
            divTitulo.insert(new Element("h1").update(cerrar).insert(this.titulo));
        } else {
            divTitulo.insert(cerrar);
            divTitulo.insert(new Element("span").update(this.titulo || "FitBank"));
        }

        cerrar.on("click", this.cerrar.bind(this));

        if (this.movable) {
            Util.makeMovable(this.div, divTitulo);
        }

        if (!Mobile) {
            divTitulo.on("dblclick", function(e) {
                this.divContenido.toggle();
            }.bind(this));
        }

        this.divTitulo = divTitulo;

        this.divContenido = new Element("div", {
            className: "contenido"
        });
        this.div.insert(this.divContenido);

        this.divContenido.style.width = x(this.w);
        this.divContenido.style.height = x(this.h);

        if (this.contenido) {
            this.setContenido(this.contenido);
        }
    },

    /**
     * Inserta la ventana en el documento en la posicion necesitada.
     * 
     * @private
     */
    setContenido: function(contenido) {
        if (typeof contenido == "string") {
            contenido = new Element("span").update(contenido);
        }
        this.contenido = contenido;
        this.divContenido.update(this.contenido);
    },

    /**
     * Inserta la ventana en el documento en la posicion necesitada.
     * 
     * @private
     */
    insertar: function() {
        if (this.elemento) {
            Element.insert(this.elemento, {
                after: this.div
            });
        } else {
            Element.insert(this.elementoPadre, this.div);
        }
    },

    _getSecureModalStyle: function() {
        return Object.toJSON(new copyConstructor(getComputedStyle(Ventana.fondo)));
    },

    /**
     * Muestra la ventana.
     */
    ver: function() {
        this.insertar();

        if (this.verFondo) {
            Ventana.fondo.show();
            c && c.form && c.form.setStyle("pointer-events: none");
            var style = this._getSecureModalStyle();
            if (this.bloqueoModal) {
                this.verFondoInterval = setInterval(function () {
                    if (!Ventana.fondo.visible() || !Ventana.fondo.parentElement
                        || style != this._getSecureModalStyle()) {
                        clearInterval(this.verFondoInterval);
                        alert("Acción no permitida");
                        Entorno.caducar(null);
                    }
                }.bind(this), 1000);
            }
            Ventana.abiertas++;
        }
        this.div.show();
        Element.addClassName.defer(this.div, "visible");

        var maxTamano = document.viewport.getHeight() - (Mobile ? 0 : 10);
        if (this.div.getHeight() > maxTamano) {
            this.div.setStyle({
                height: maxTamano + "px"
            });

            this.divContenido.setStyle({
                height: (maxTamano - this.divTitulo.getHeight() - 20) + "px"
            });
        }

        if (this.centrada) {
            this.div.style.position = "absolute";
            if (this.contenido.getWidth() && !this.w) {
                this.div.setStyle({
                    width: (this.contenido.getWidth() + 20) + "px"
                });
            }
            this.div.center();
        }

        this.visible = true;

        this.onVer();
    },

    /**
     * Esconde la ventana.
     */
    esconder: function() {
        if (this.visible) {
            if (this.verFondo) {
                Ventana.abiertas--;
                if (!Ventana.abiertas) {
                    Ventana.fondo.hide();
                    c && c.form && c.form.setStyle("pointer-events: initial");
                    this.bloqueoModal && this.verFondoInterval && clearInterval(this.verFondoInterval);
                }
            }
            (function() {
                this.div.hide();
                this.visible = false;
            }).bind(this).delay(0.2);
            this.div.removeClassName("visible");
        }
    },

    /**
     * Cierra la ventana.
     */
    cerrar: function() {
        if (this.onCerrar() !== false) {
            this.esconder();
            if (this.destruirAlCerrar) {
                this.destruir.bind(this).delay(0.2);
            }
        }
    },

    /**
     * Destruye la ventana.
     */
    destruir: function() {
        this.div.remove();
    }

});

addOnLoad(function() {
    Ventana.fondo = new Element('div', {
        className: "ventana-fondo"
    });
    document.body.appendChild(Ventana.fondo);
    Ventana.fondo.setOpacity(0.8);
    Ventana.fondo.hide();

    Ventana.abiertas = 0;
});

}

modularjs.loaded["fitbank.ui.ventana"] = true;


/**
 * Namespace Escaneo - Contiene funciones para manejar el escaneo.
 */
var Escaneo = {
    
    webCamInterval: null,

    BASE: "http://localhost:1089/",

    escanear : function(trabajoEscaneo, opciones) {
        trabajoEscaneo = new ScanningJob(trabajoEscaneo);
        
        trabajoEscaneo.query = $H({
            json: Object.toJSON(Util.clean(trabajoEscaneo))
        });
        trabajoEscaneo.pagina = 0;

        // Opciones por default
        trabajoEscaneo.opciones = {
            crossDomain: true,
            paginar: false,
            elemento: null,
            onComplete: function() {},
            onCancel: function() {}
        }

        if (Object.isFunction(opciones)) {
            trabajoEscaneo.opciones.onComplete = opciones;
        } else if (Object.isElement(opciones)) {
            trabajoEscaneo.opciones.elemento = opciones;
        } else {
            Object.extend(trabajoEscaneo.opciones, opciones || {});
        }

        var contenido = new Element("div");

        var ventana = new Ventana({
            titulo: "Escanear",
            contenido: contenido,
            w: 640,
            h: 480
        });

        // Crear imagen (con contenedor)
        contenido.insert(Escaneo._crearImagen(trabajoEscaneo));

        // Compara Tipo Normal o Photo
        if (trabajoEscaneo.scannerType == ScannerType.PHOTO) {
            contenido.insert(Escaneo._crearControlesWebCam(trabajoEscaneo, ventana));
        } else {
            contenido.insert(Escaneo._crearControles(trabajoEscaneo, ventana));
        }

        ventana.ver();
        
        Escaneo._hacerPedido(trabajoEscaneo);
    },

    _crearImagen: function(trabajoEscaneo) {
        var w = trabajoEscaneo.w * trabajoEscaneo.resolution;
        var h = trabajoEscaneo.w * trabajoEscaneo.resolution;

        if (w > 600) {
            h = h * 600 / w;
            w = 600;
        }

        if (h > 350) {
            w = w * 350 / h;
            h = 350;
        }

        var divImagen = new Element("div", {
            className: "escaneo-imagen-container"
        }).setStyle({
            width: (w + 40) + "px",
            height: (h + 40) + "px"
        });

        var imagen = new Element("img", {
            src: "img/blanco.png",
            width: w,
            height: h
        });
        divImagen.insert(imagen);
        trabajoEscaneo.imagenId = imagen.identify();

        return divImagen;
    },
    
    _crearControlesWebCam: function(trabajoEscaneo, ventana) {
        var controles = new Element("div", {
           className: "escaneo-botones"
        });

        var tomarFoto = new Element("button").update("Capturar");
        var cancelar = new Element("button").update("Cancelar");
        //Check sirve para  envair peticiones/s al scanner-server
        var chkWebCamInterval = new Element("input", {
           type: "checkbox",
           value: "0"
        });
        //Boton de guardar
        trabajoEscaneo.guardar = new Element("button", {
            title: "Guardar esta pagina y cerrar la ventana."
        }).update("Terminar");

        controles.insert(tomarFoto);
        controles.insert(trabajoEscaneo.guardar);
        controles.insert(cancelar);
        
        controles.insert(chkWebCamInterval);
        
        
        tomarFoto.on("click", function() {
            if (chkWebCamInterval.checked) {
                clearTimeout(Escaneo.webCamInterval.timeout);
                chkWebCamInterval.checked = false;
            } else {
               Escaneo._hacerPedido(trabajoEscaneo);
            }
        });

       cancelar.on("click", function() {
            if (Escaneo.webCamInterval) {
                clearTimeout(Escaneo.webCamInterval.timeout);
            }

           ventana.cerrar();
           trabajoEscaneo.opciones.onCancel(trabajoEscaneo);
       });

       trabajoEscaneo.guardar.on("click", function() {
           if (Escaneo.webCamInterval) {
               clearTimeout(Escaneo.webCamInterval.timeout);
           }

           Escaneo._guardar(trabajoEscaneo);
           ventana.cerrar();
        });

       chkWebCamInterval.on("change", function() {
           
           if (chkWebCamInterval.checked) {
               Escaneo.webCamInterval = function() {
                    Escaneo._hacerPedido(trabajoEscaneo);
                    Escaneo.webCamInterval.timeout = setTimeout(Escaneo.webCamInterval, 1500);
               }

               Escaneo.webCamInterval();
           } else {
               clearTimeout(Escaneo.webCamInterval.timeout);
           }

       });

       return controles;
    },
    
    _crearControles: function(trabajoEscaneo, ventana) {
        var controles = new Element("div", {
            className: "escaneo-botones"
        });

        var label = new Element("span").update("Pagina 1: ");
        controles.insert(label);

        ///////////////////////////////////////////////////////
        // Boton de escanear
        var escanear = new Element("button").update("Re-escanear");
        controles.insert(escanear);

        escanear.on("click", function() {
            Escaneo._hacerPedido(trabajoEscaneo);
        });

        ///////////////////////////////////////////////////////
        // Pagina actual
        trabajoEscaneo.siguiente = new Element("button", {
            title: "Guardar esta pagina y escanear la siguiente pagina."
        }).update("Siguiente");
        controles.insert(trabajoEscaneo.siguiente);
        trabajoEscaneo.siguiente.disabled = true;
        if (!trabajoEscaneo.opciones.paginar) {
            trabajoEscaneo.siguiente.hide();
        }

        trabajoEscaneo.siguiente.on("click", function() {
            Escaneo._guardar(trabajoEscaneo);
            label.update("Pagina " + (++trabajoEscaneo.pagina + 1) + ": ");
            Escaneo._hacerPedido(trabajoEscaneo);
        });

        ///////////////////////////////////////////////////////
        // Boton de guardar
        trabajoEscaneo.guardar = new Element("button", {
            title: "Guardar esta pagina y cerrar la ventana."
        }).update("Terminar");
        controles.insert(trabajoEscaneo.guardar);
        trabajoEscaneo.guardar.disabled = true;

        trabajoEscaneo.guardar.on("click", function() {
            Escaneo._guardar(trabajoEscaneo);
            ventana.cerrar();
        });

        ///////////////////////////////////////////////////////
        // Boton de cancelar
        var cancelar = new Element("button").update("Cancelar");
        controles.insert(cancelar);

        if (trabajoEscaneo.opciones.paginar) {
            cancelar.hide();
        }

        cancelar.on("click", function() {
            ventana.cerrar();
            trabajoEscaneo.opciones.onCancel(trabajoEscaneo);
        });

        ///////////////////////////////////////////////////////
        // Imagen de progreso
        trabajoEscaneo.progreso = new Element("img", {
            src: "img/blanco.png",
            width: 56,
            height: 21
        });
        controles.insert(trabajoEscaneo.progreso);

        return controles;
    },
    
    _hacerPedido: function(trabajoEscaneo) {
        var cb = Escaneo._previsualizar.curry(trabajoEscaneo);
        var url = Escaneo.BASE + 'preview/default/imagen.jpg';
        
        if (trabajoEscaneo.scannerType == ScannerType.NORMAL) {
            trabajoEscaneo.progreso.src = "img/progreso2.gif";
        }

        if (trabajoEscaneo.opciones.crossDomain) {
            var unique = Math.random();
            trabajoEscaneo.query.set("callback", "Escaneo['" + unique + "']");
            var script = new Element("script", {
                src: url + '/data.js?' + trabajoEscaneo.query.toQueryString()
            });
            Escaneo[unique] = function(json) {
                cb({
                    responseJSON: json
                });

                script.remove();
            }
            $$("head")[0].insert(script);
        } else {
            new Ajax.Request(url + '/data.json', {
                parameters: trabajoEscaneo.query,
                onComplete: cb
            });
        }
    },

    _previsualizar: function(trabajoEscaneo, response) {
        trabajoEscaneo.data = response.responseJSON.data;
        trabajoEscaneo.guardar.disabled = false;
        
        if (trabajoEscaneo.siguiente) {
            trabajoEscaneo.siguiente.disabled = false;
            trabajoEscaneo.progreso.src = "img/blanco.png";
        }

        Escaneo._verImagen(trabajoEscaneo);
    },

    _verImagen: function(trabajoEscaneo) {
        var imagen = $(trabajoEscaneo.imagenId);
        var url = "data:image/jpeg;base64," + trabajoEscaneo.data;
        
        if (imagen.parentNode.hasClassName("escaneo-imagen-container")) {
            imagen.src = url;
            
            if (trabajoEscaneo.scannerType == ScannerType.NORMAL) {
                imagen.onload = function() {
                    shiftzoom.add(imagen, {
                        buttons: false
                    });
                    imagen.onload = null;
                };
            }
        } else {
            shiftzoom.source(imagen, url, true);
        }
    },

    _guardar: function(trabajoEscaneo) {
        trabajoEscaneo.opciones.onComplete(trabajoEscaneo);

        if (trabajoEscaneo.opciones.elemento) {
            trabajoEscaneo.opciones.elemento.changeValue(trabajoEscaneo.data);
            Estatus.mensaje("ESCANEO REALIZADO CORRECTAMENTE, DEBE GUARDAR PARA FINALIZAR LA TRANSACCION", null, null); 
        }
    }

};

}

modularjs.loaded["fitbank.escaneo"] = true;


if (!modularjs.loaded["fitbank.validar"]) {



if (!modularjs.loaded["fitbank.ui.estatus"]) {





if (!modularjs.loaded["lib.nprogress"]) {
/*! NProgress (c) 2013, Rico Sta. Cruz
 *  http://ricostacruz.com/nprogress */

;(function(factory) {

  if (typeof module === 'function') {
    module.exports = factory(this.jQuery || require('jquery'));
  } else {
    this.NProgress = factory(this.jQuery);
  }

})(function($j) {
  var NProgress = {};

  NProgress.version = '0.1.2';

  var Settings = NProgress.settings = {
    minimum: 0.08,
    easing: 'ease',
    positionUsing: '',
    speed: 200,
    trickle: true,
    trickleRate: 0.02,
    trickleSpeed: 800,
    showSpinner: true,
    template: '<div class="bar" role="bar"><div class="peg"></div></div><div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
  };

  /**
   * Updates configuration.
   *
   *     NProgress.configure({
   *       minimum: 0.1
   *     });
   */
  NProgress.configure = function(options) {
    $j.extend(Settings, options);
    return this;
  };

  /**
   * Last number.
   */

  NProgress.status = null;

  /**
   * Sets the progress bar status, where `n` is a number from `0.0` to `1.0`.
   *
   *     NProgress.set(0.4);
   *     NProgress.set(1.0);
   */

  NProgress.set = function(n) {
    var started = NProgress.isStarted();

    n = clamp(n, Settings.minimum, 1);
    NProgress.status = (n === 1 ? null : n);

    var $jprogress = NProgress.render(!started),
        $jbar      = $jprogress.find('[role="bar"]'),
        speed     = Settings.speed,
        ease      = Settings.easing;

    $jprogress[0].offsetWidth; /* Repaint */

    $jprogress.queue(function(next) {
      // Set positionUsing if it hasn't already been set
      if (Settings.positionUsing === '') Settings.positionUsing = NProgress.getPositioningCSS();
      
      // Add transition
      $jbar.css(barPositionCSS(n, speed, ease));

      if (n === 1) {
        // Fade out
        $jprogress.css({ transition: 'none', opacity: 1 });
        $jprogress[0].offsetWidth; /* Repaint */

        setTimeout(function() {
          $jprogress.css({ transition: 'all '+speed+'ms linear', opacity: 0 });
          setTimeout(function() {
            NProgress.remove();
            next();
          }, speed);
        }, speed);
      } else {
        setTimeout(next, speed);
      }
    });

    return this;
  };

  NProgress.isStarted = function() {
    return typeof NProgress.status === 'number';
  };

  /**
   * Shows the progress bar.
   * This is the same as setting the status to 0%, except that it doesn't go backwards.
   *
   *     NProgress.start();
   *
   */
  NProgress.start = function() {
    if (!NProgress.status) NProgress.set(0);

    var work = function() {
      setTimeout(function() {
        if (!NProgress.status) return;
        NProgress.trickle();
        work();
      }, Settings.trickleSpeed);
    };

    if (Settings.trickle) work();

    return this;
  };

  /**
   * Hides the progress bar.
   * This is the *sort of* the same as setting the status to 100%, with the
   * difference being `done()` makes some placebo effect of some realistic motion.
   *
   *     NProgress.done();
   *
   * If `true` is passed, it will show the progress bar even if its hidden.
   *
   *     NProgress.done(true);
   */

  NProgress.done = function(force) {
    if (!force && !NProgress.status) return this;

    return NProgress.inc(0.3 + 0.5 * Math.random()).set(1);
  };

  /**
   * Increments by a random amount.
   */

  NProgress.inc = function(amount) {
    var n = NProgress.status;

    if (!n) {
      return NProgress.start();
    } else {
      if (typeof amount !== 'number') {
        amount = (1 - n) * clamp(Math.random() * n, 0.1, 0.95);
      }

      n = clamp(n + amount, 0, 0.994);
      return NProgress.set(n);
    }
  };

  NProgress.trickle = function() {
    return NProgress.inc(Math.random() * Settings.trickleRate);
  };

  /**
   * (Internal) renders the progress bar markup based on the `template`
   * setting.
   */

  NProgress.render = function(fromStart) {
    if (NProgress.isRendered()) return $j("#nprogress");
    $j('html').addClass('nprogress-busy');

    var $jel = $j("<div id='nprogress'>")
      .html(Settings.template);

    var perc = fromStart ? '-100' : toBarPerc(NProgress.status || 0);

    $jel.find('[role="bar"]').css({
      transition: 'all 0 linear',
      transform: 'translate3d('+perc+'%,0,0)'
    });

    if (!Settings.showSpinner)
      $jel.find('[role="spinner"]').remove();

    $jel.appendTo(document.body);

    return $jel;
  };

  /**
   * Removes the element. Opposite of render().
   */

  NProgress.remove = function() {
    $j('html').removeClass('nprogress-busy');
    $j('#nprogress').remove();
  };

  /**
   * Checks if the progress bar is rendered.
   */

  NProgress.isRendered = function() {
    return ($j("#nprogress").length > 0);
  };

  /**
   * Determine which positioning CSS rule to use.
   */

  NProgress.getPositioningCSS = function() {
    // Sniff on document.body.style
    var bodyStyle = document.body.style;

    // Sniff prefixes
    var vendorPrefix = ('WebkitTransform' in bodyStyle) ? 'Webkit' :
                       ('MozTransform' in bodyStyle) ? 'Moz' :
                       ('msTransform' in bodyStyle) ? 'ms' :
                       ('OTransform' in bodyStyle) ? 'O' : '';

    if (vendorPrefix + 'Perspective' in bodyStyle) {
      // Modern browsers with 3D support, e.g. Webkit, IE10
      return 'translate3d';
    } else if (vendorPrefix + 'Transform' in bodyStyle) {
      // Browsers without 3D support, e.g. IE9
      return 'translate';
    } else {
      // Browsers without translate() support, e.g. IE7-8
      return 'margin';
    }
  };

  /**
   * Helpers
   */

  function clamp(n, min, max) {
    if (n < min) return min;
    if (n > max) return max;
    return n;
  }

  /**
   * (Internal) converts a percentage (`0..1`) to a bar translateX
   * percentage (`-100%..0%`).
   */

  function toBarPerc(n) {
    return (-1 + n) * 100;
  }


  /**
   * (Internal) returns the correct CSS for changing the bar's
   * position given an n percentage, and speed and ease from Settings
   */

  function barPositionCSS(n, speed, ease) {
    var barCSS;

    if (Settings.positionUsing === 'translate3d') {
      barCSS = { transform: 'translate3d('+toBarPerc(n)+'%,0,0)' };
    } else if (Settings.positionUsing === 'translate') {
      barCSS = { transform: 'translate('+toBarPerc(n)+'%,0)' };
    } else {
      barCSS = { 'margin-left': toBarPerc(n)+'%' };
    }

    barCSS.transition = 'all '+speed+'ms '+ease;

    return barCSS;
  }

  return NProgress;
});


}

modularjs.loaded["lib.nprogress"] = true;


/**
 * Namespace Estatus - Contiene funciones para manejar el estatus.
 */
var Estatus = {

    /**
     * Elemento sobre el que se construye el estatus.
     */
    _elemento: null,

    /**
     * Hash de procesos con su id y su estado.
     */
    _procesos: $H(),

    /**
     * Guarda los mensajes.
     */
    _logMensajes: $A(),

    /**
     * Elemento que es el dueño del mensaje.
     */
    _owner: null,

    /**
     * Guarda la información del proceso.
     */
    InfoProceso: Class.create({
        _mensaje: '',

        _callback: null,

        _request: null,

        initialize: function (mensaje, callback) {
            this._mensaje = mensaje || '';
            this._callback = callback;
        },

        setRequest: function(request) {
            this._request = request;
        },

        setCallback: function(callback) {
            this._callback = callback;
        },

        abortar: function() {
            if (this._request) {
                this._request.abort();

                if (this._callback) {
                    try {
                        this._callback();
                    } catch (e) {
                        Estatus.mensaje(e, e && e.stack, 'error');
                    }
                }
            }
        }
    }),

    init: function(elemento) {
        Estatus._elemento = $(elemento);

        Estatus._progreso = new Element("img", {
            src: "img/progreso2.gif"
        }).hide();
        Estatus._elemento.insert({
            after: Estatus._progreso
        });
        Estatus._progreso.on("click", function() {
            Estatus._procesos.keys().each(function(key) {
                Estatus.abortarProceso(key);
            });
        });

        if(Mobile) {
            Estatus._elemento.on("click", function() {
                Estatus._procesos.keys().each(function(key) {
                    console.log("abortar");
                    Estatus.abortarProceso(key);
                });
            });
        }

        Estatus._temporizador = new Element("input", {
            id: "estatus-temporizador",
            value: "00.000s",
            tabIndex: -1,
            disabled: true
        });
        Estatus._elemento.insert({
            before: Estatus._temporizador
        });

        Estatus._cuerpo = new Element("div");

        Estatus._debug = new Ventana({
            titulo: "Debug",
            contenido: Estatus._cuerpo,
            destruirAlCerrar: false,
            w: 640,
            h: 480
        });

        if (!Parametros["fitbank.entorno.INITIAL"]) {
            Estatus._elemento.on('dblclick', Estatus._debug.ver.bind(Estatus._debug));
        }
    },

    /**
     * Muestra el estatus en la barra inferior de la aplicación.
     *
     * @param mensajeUsuario
     *            Mensaje de usuario.
     * @param stack
     *            Stacktrace.
     * @param className
     *            Clase CSS.
     * @param owner
     *            Elemento que es dueño del mensaje (opcional).
     */
    mensaje: function(mensajeUsuario, stack, className, owner) {
        Estatus._elemento.className = className || "";
        Estatus._elemento.up().className = className || "";
        Estatus._owner = owner;

        if (stack) {
            Estatus.log(stack, className);
        } else {
            Estatus.log(mensajeUsuario, className);
        }

        if (mensajeUsuario) {
            Estatus._elemento.update(mensajeUsuario);
        }

    },

    /**
     * Aumenta un mensaje al cuerpo.
     */
    log: function(mensaje, className) {
        if (!mensaje) {
            return;
        }

        var item = new Element("div", {
            className: "estatus-log"
        });
        if (className) {
            item.addClassName(className);
        }
        Estatus._cuerpo.insert({
            top: item
        });

        var borrar = new Element("button").update("X");
        borrar.on("click", function() {
            item.remove();
        });
        item.insert(borrar);

        item.insert(new Element("span").update(new Date() + ": "));
        item.insert(new Element("pre").update(mensaje));

        while (Estatus._cuerpo.childNodes.length > 50) {
            $A(Estatus._cuerpo.childNodes).last().remove();
        }
    },

    /**
     * Limpia el estatus si el owner es null o si es el owner del mensaje.
     */
    limpiar: function(owner) {
        if (!owner || owner == Estatus._owner) {
            Estatus.mensaje("OK", null, "", null);
        }
    },

    /**
     * Inicia un proceso y presenta el mensaje de inicialización.
     *
     * @param mensaje
     *            String con el mensaje
     * @param stopCallback función usada para cancelar el proceso.
     *
     * @returns Id del proceso creado
     */
    iniciarProceso: function(mensaje, stopCallback) {
        var id = Math.random();
        Estatus._procesos.set(id, new this.InfoProceso(mensaje, stopCallback));

        if(!Mobile) {
            Estatus._progreso.show();
        } else {
            NProgress.start();
            NProgress.set(parseFloat("0." + (Math.floor(Math.random() * 8) + 1)));
        }
        Estatus.mensaje(mensaje || "Procesando...", null, "processing");
        Entorno.cambiarCursor(true);
        if (!Estatus._temporizador.interval) {
            Estatus._temporizador.value = "";
            Estatus._temporizador.inicio = new Date();
            Estatus._temporizador.interval = setInterval(function() {
                Estatus._temporizador.value = ((new Date() - Estatus._temporizador.inicio) / 1000) + "s";
            }, 10);
        }

        return id;
    },

    /**
     * Termina un proceso y presenta el mensaje de finalización.
     *
     * @param mensaje
     *            String con el mensaje a mostrar en el estatus si ya no hay
     *            más procesos activos.
     * @param id
     *            Id del proceso a finalizar.
     * @param claseCSS
     *            Clase que se aplicará al mensaje: "error", "warning" o nulo
     * @param stack
     *            Stacktrace
     */
    finalizarProceso: function(mensaje, id, claseCSS, stack) {
        Estatus._procesos.unset(id);

        if (Estatus.activo()) {
            if(!Mobile) {
                Estatus._progreso.hide();
            } else {
                NProgress.done();
                $('entorno-formulario').show();
            }

            Estatus.mensaje(mensaje || "Listo", stack, claseCSS);

            setTimeout(function() {
                Estatus._elemento.removeClassName(claseCSS || "");
            }, 2000);

            clearInterval(Estatus._temporizador.interval);
            Estatus._temporizador.interval = null;
            Entorno.cambiarCursor(false);
            if (Estatus._temporizador.value == ""
                && Estatus._temporizador.inicio) {
                Estatus._temporizador.value = ((new Date() - Estatus._temporizador.inicio) / 1000) + "s";
            }
            return true;
        } else {
            return false;
        }

    },

    /**
     * Cancela la ejecución de un proceso.
     */
    abortarProceso: function(id) {
        var proc = Estatus._procesos.get(id);

        if (proc) {
            proc.abortar();
            Estatus.finalizarProceso("Eliminado proceso '"
            + proc._mensaje + "'...", id);
        }
    },

    getProceso: function(id) {
        return Estatus._procesos.get(id);
    },

    /**
     * Registra un evento para ser enviado posteriormente a grabar.
     *
     * @param response Respuesta del servidor
     */
    registrar: function(response) {
        if (Parametros["fitbank.ui.estatus.REGISTER"] != "true") {
            return;
        }

        Estatus._logMensajes.push({
            messageId: response.responseJSON.messageId,
            realDate: new Date().getTime(),
            subsystem: c.subsystem,
            transaction: c.transaction,
            result: response.responseJSON.mensajeUsuario,
            code: response.responseJSON.codigo,
            time: Estatus._temporizador.value.replace(/[^0-9\.]/, ""),
            type: response.request.url
        });
    },

    /**
     * Envia a grabar los eventos registrados.
     */
    enviarLog: function(todo) {
        if (!todo && Estatus._logMensajes.size() < 10) {
            return;
        }

        var json = Object.toJSON(Estatus._logMensajes);
        Estatus._logMensajes.clear();

        new Ajax.Request("proc/" + GeneralRequestTypes.LOG_MENSAJES, {
            asynchronous: false,
            parameters: {
                logs: json
            }
        });
    },

    /**
     * Determina si hay procesos activos y está bloqueado el estatus.
     *
     * @deprecated Usar Entorno.bloqueado() que es más entendible
     */
    activo: function() {
        return !Estatus._procesos.keys().size();
    },

    /**
     * Determina si hay errores.
     */
    tieneError: function() {
        return Estatus._elemento.className != "";
    }

};

}

modularjs.loaded["fitbank.ui.estatus"] = true;


/**
 * Namespace Validar - Define funciones para manejar las validaciones.
 */
var Validar = {

    /**
     * Marca con error un campo requerido.
     *
     * @param elemento Elemento que se va a marcar con error
     * @param e Mensaje o objeto de excepci�n
     */
    required: function(elemento, e) {
        Validar.error(elemento, e, 'required');
    },

    /**
     * Marca con error un campo.
     *
     * @param elemento Elemento que se va a marcar con error
     * @param e Mensaje o objeto de excepción
     * @param id Id de validacion
     */
    error: function(elemento, e, id) {
        id = id || "default";

        if (Object.isArray(elemento)) {
            elemento.each(function(el) {
                Validar.error(el, e, id);
            });
            return;
        }

        elemento = Validar._filtrar(elemento);

        if (!elemento) {
            return;
        }

        Validar._error(elemento, e, id);
    },

    _error: function(elemento, e, id) {
        elemento.addClassName("error");
        elemento.addClassName("error-" + id);

        var mensaje = e && e.message || e;
        var stack = e && e.stack || new Error(mensaje).stack;

        elemento._validar.set(id, mensaje);

        Tooltip.mostrar(elemento);

        if (Estatus.tieneError() && !mensaje) {
            return;
        }

        mensaje = mensaje || Util.getMensaje(Mensajes, "fitbank.validar.ERROR");

        Estatus.mensaje(mensaje, stack, "error", elemento);
    },

    /**
     * Desmarca un error de un campo si ya no hay mas errores.
     *
     * @param elemento Elemento que se quiere desmarcar;
     * @param id Id de validacion
     */
    ok: function(elemento, id) {
        id = id || "default";

        if (Object.isArray(elemento)) {
            elemento.each(function(el) {
                Validar.ok(el, id);
            });
            return;
        }

        elemento = Validar._filtrar(elemento);

        if (!elemento) {
            return;
        }

        elemento.removeClassName("error-" + id);
        elemento._validar.unset(id);

        if (!elemento._validar.size()) {
            elemento.removeClassName("error");
            Tooltip.quitar(elemento);
        }
        
        if (!elemento.hasClassName('error')) {
            Estatus.limpiar(elemento);
        }
    },

    disable: function(elemento, disabled) {
        elemento.setDisabled(disabled);
    },

    /**
     * Obtiene el mensaje de validacion del campo.
     */
    getMessage: function(elemento) {
        var mensaje = null;

        if (elemento._validar) {
            elemento._validar.values().each(function(m) {
                if (m && mensaje) {
                    mensaje += "<br/>" + m;
                } else if (m) {
                    mensaje = m;
                }
            });
        }

        return mensaje;
    },

    _filtrar: function(elemento) {
        if (!elemento || elemento.disabled || elemento.readOnly || !elemento.visible()) {
            return null;
        }

        if (!Object.isElement(elemento)) {
            elemento = c.$(elemento);
        }

        if (elemento.widget) {
            elemento = elemento.widget;
        }

        if (!elemento._validar) {
            elemento._validar = $H();
        }

        return elemento;
    }

};

}

modularjs.loaded["fitbank.validar"] = true;







if (!modularjs.loaded["lib.datepicker.datepicker"]) {
/*! DatePicker v6 MIT/GPL2 @freqdec */
var datePickerController = (function datePickerController() {

    var debug               = false,
        isOpera             = Object.prototype.toString.call(window.opera) === "[object Opera]",
        describedBy         = "",
        languageInfo        = parseUILanguage(),
        nbsp                = String.fromCharCode(160),
        datePickers         = {},
        weeksInYearCache    = {},
        bespokeTitles       = {},
        uniqueId            = 0,
        finalOpacity        = 100,
        buttonTabIndex      = true,
        mouseWheel          = true,
        deriveLocale        = true,
        localeImport        = false,
        nodrag              = false,
        returnLocaleDate    = false,
        kbEvent             = false,
        cellFormat          = "%d %F %Y",
        titleFormat         = "%F %d, %Y",
        statusFormat        = "",
        formatParts         = isOpera ? ["%j"] : ["%j", " %F %Y"],
        dPartsRegExp        = /%([d|j])/,
        mPartsRegExp        = /%([M|F|m|n])/,
        yPartsRegExp        = /%[y|Y]/,
        noSelectionRegExp   = /date-picker-unused|out-of-range|day-disabled|not-selectable/,
        formatTestRegExp    = /%([d|j|M|F|m|n|Y|y])/,
        formatSplitRegExp   = /%([d|D|l|j|N|w|S|W|M|F|m|n|t|Y|y])/,
        rangeRegExp         = /^((\d\d\d\d)(0[1-9]|1[012])(0[1-9]|[12][0-9]|3[01]))$/,
        wcDateRegExp        = /^(((\d\d\d\d)|(\*\*\*\*))((0[1-9]|1[012])|(\*\*))(0[1-9]|[12][0-9]|3[01]))$/,
        wsCharClass         = "\u0009\u000A\u000B\u000C\u000D\u0020\u00A0\u1680\u180E\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029";

    (function() {
        var scriptFiles = document.getElementsByTagName('script'),
            json        = parseJSON(String(scriptFiles[scriptFiles.length - 1].innerHTML).replace(/[\n\r\s\t]+/g, " ").replace(/^\s+/, "").replace(/\s+$/, ""));

        if(typeof json === "object" && !("err" in json)) {
            affectJSON(json);
        };

        if(deriveLocale && typeof(fdLocale) != "object") {
            var head   = document.getElementsByTagName("head")[0] || document.documentElement,
                loc    = scriptFiles[scriptFiles.length - 1].src.substr(0, scriptFiles[scriptFiles.length - 1].src.lastIndexOf("/")) + "/lang/",
                script,
                i;

            for(i = 0; i < languageInfo.length; i++) {
                script          = document.createElement('script');
                script.type     = "text/javascript";
                script.src      = loc + languageInfo[i] + ".js";
                script.charSet  = "utf-8";

                /*@cc_on
                /*@if(@_win32)
                var bases = document.getElementsByTagName('base');
                if (bases.length && bases[0].childNodes.length) {
                        bases[0].appendChild(script);
                } else {
                        head.appendChild(script);
                };
                bases = null;
                @else @*/
                head.appendChild(script);
                /*@end
                @*/
            };

            script = null;
        } else {
            returnLocaleDate = true;
        };
    })();

    function removeChildNodes(elem) {
        while(elem.firstChild) {
            elem.removeChild(elem.firstChild);
        };
    };

    // Simple add/remove class methods - they are slow but used rarely
    function addClass(e, c) {
        if(new RegExp("(^|[" + wsCharClass + "])" + c + "([" + wsCharClass + "]|$)").test(e.className)) {
            return;
        };
        e.className += ( e.className ? " " : "" ) + c;
    };

    function removeClass(e, c) {
        e.className = !c ? "" : e.className.replace(new RegExp("(^|[" + wsCharClass + "])" + c + "([" + wsCharClass + "]|$)"), " ").replace(new RegExp("/^[" + wsCharClass + "][" + wsCharClass + "]*/"), '').replace(new RegExp("/[" + wsCharClass + "][" + wsCharClass + "]*$/"), '');
    };

    // Attempts to parse the current language from the HTML element. Defaults to "en" if none given.
    function parseUILanguage() {
        var languageTag = document.getElementsByTagName('html')[0].getAttribute('lang') || document.getElementsByTagName('html')[0].getAttribute('xml:lang');
        languageTag = !languageTag ? "en" : languageTag.toLowerCase();
        return languageTag.search(/^([a-z]{2,3})-([a-z]{2})$/) != -1 ? [languageTag.match(/^([a-z]{2,3})-([a-z]{2})$/)[1], languageTag] : [languageTag];
    };

    // Cross browser split from http://blog.stevenlevithan.com/archives/cross-browser-split
    cbSplit = function(str, separator, limit) {
        // if `separator` is not a regex, use the native `split`
        if(Object.prototype.toString.call(separator) !== "[object RegExp]") {
                return cbSplit._nativeSplit.call(str, separator, limit);
        };

        var output        = [],
            lastLastIndex = 0,
            flags         = "",
            separator     = RegExp(separator.source, "g"),
            separator2, match, lastIndex, lastLength;

        str = str + "";

        if(!cbSplit._compliantExecNpcg) {
            separator2 = RegExp("^" + separator.source + "$(?!\\s)", flags);
        };

        /* behavior for `limit`: if it's...
        - `undefined`: no limit.
        - `NaN` or zero: return an empty array.
        - a positive number: use `Math.floor(limit)`.
        - a negative number: no limit.
        - other: type-convert, then use the above rules. */
        if(limit === undefined || +limit < 0) {
            limit = Infinity;
        } else {
            limit = Math.floor(+limit);
            if(!limit) {
                return [];
            };
        };

        while(match = separator.exec(str)) {
            lastIndex = match.index + match[0].length; // `separator.lastIndex` is not reliable cross-browser

            if (lastIndex > lastLastIndex) {
                output.push(str.slice(lastLastIndex, match.index));

                // fix browsers whose `exec` methods don't consistently return `undefined` for nonparticipating capturing groups
                if(!cbSplit._compliantExecNpcg && match.length > 1) {
                    match[0].replace(separator2, function () {
                        for (var i = 1; i < arguments.length - 2; i++) {
                            if(arguments[i] === undefined) {
                                match[i] = undefined;
                            };
                        };
                    });
                };

                if(match.length > 1 && match.index < str.length) {
                    Array.prototype.push.apply(output, match.slice(1));
                };

                lastLength = match[0].length;
                lastLastIndex = lastIndex;

                if(output.length >= limit) {
                    break;
                };
            };

            if(separator.lastIndex === match.index) {
                // avoid an infinite loop
                separator.lastIndex++;
            };
        };

        if(lastLastIndex === str.length) {
            if (lastLength || !separator.test("")) {
                output.push("");
            };
        } else {
            output.push(str.slice(lastLastIndex));
        };

        return output.length > limit ? output.slice(0, limit) : output;
    };
    // NPCG: nonparticipating capturing group
    cbSplit._compliantExecNpcg = /()??/.exec("")[1] === undefined;
    cbSplit._nativeSplit = String.prototype.split;

    // Affects the JSON passed to the script
    function affectJSON(json) {
        if(!(typeof json === "object")) {
            return;
        };

        var key,
            switchObj = {
                "debug":function(value) {
                    debug = !!value;
                    return true;
                },
                "lang":function(value) {
                    if(typeof value === "string" && value.search(/^[a-z]{2,3}(-([a-z]{2}))?$/i) != -1) {
                        languageInfo = [value.toLowerCase()];
                        returnLocaleDate = true;
                        deriveLocale = true;
                    };
                    return true;
                },
                "nodrag":function(value) {
                    nodrag = !!value;
                    return true;
                },
                "buttontabindex":function(value) {
                    buttonTabIndex = !!value;
                    return true;
                },
                "derivelocale":function(value) {
                    deriveLocale = !!value;
                    return true;
                },
                "mousewheel":function(value) {
                    mouseWheel = !!value;
                    return true;
                },
                "cellformat":function(value) {
                    if(typeof value === "string") {
                        parseCellFormat(value);
                    };
                    return true;
                },
                "titleformat":function(value) {
                    if(typeof value === "string") {
                        titleFormat = value;
                    };
                    return true;
                },
                "statusformat":function(value) {
                    if(typeof value === "string") {
                        statusFormat = value;
                    };
                    return true;
                },
                "describedby":function(value) {
                    if(typeof value === "string") {
                        describedBy = value;
                    };
                    return true;
                },
                "finalopacity":function(value) {
                    if(typeof value === 'number' && (+value > 20 && +value <= 100)) {
                        finalOpacity = parseInt(value, 10);
                    };
                    return true;
                },
                "bespoketitles":function(value) {
                    if(typeof value === "object") {
                        bespokeTitles = {};
                        for(var dt in value) {
                            if(value.hasOwnProperty(dt) && String(dt).match(wcDateRegExp) != -1) {
                                bespokeTitles[dt] = String(value[dt]);
                            };
                        };
                    };
                    return true;
                },
                "_default":function() {
                    if(debug) {
                        throw "Unknown key located within JSON data: " + key;
                    };
                    return true;
                }
            };

        for(key in json) {
            if(!json.hasOwnProperty(key)) {
                continue;
            };
            (switchObj.hasOwnProperty(String(key).toLowerCase()) && switchObj[key] || switchObj._default)(json[key]);
        };
    };

    // Parses the JSON passed between the script tags or by using the
    // setGlobalOptions method
    function parseJSON(str) {
        if(!(typeof str === 'string') || str == "") {
            return {};
        };
        try {
            // Does a JSON (native or not) Object exist
            if(typeof JSON === "object" && JSON.parse) {
                return window.JSON.parse(str);
            // Genious code taken from: http://kentbrewster.com/badges/
            } else if(/debug|lang|nodrag|buttontabindex|derivelocale|mousewheel|cellformat|titleformat|statusformat|describedby|finalopacity|bespoketitles/.test(str.toLowerCase())) {
                var f = Function(['var document,top,self,window,parent,Number,Date,Object,Function,',
                    'Array,String,Math,RegExp,Image,ActiveXObject;',
                    'return (' , str.replace(/<\!--.+-->/gim,'').replace(/\bfunction\b/g,'function-') , ');'].join(''));
                return f();
            };
        } catch (e) { };

        if(debug) {
            throw "Could not parse the JSON object";
        };

        return {"err":1};
    };

    // Parses the cell format to use whenever the datepicker has keyboard focus
    function parseCellFormat(value) {
        if(isOpera) {
            // Don't use hidden text for opera due to the default
            // browser focus outline stretching outside of the viewport
            formatParts = ["%j"];
            cellFormat  = "%j %F %Y";
            return;
        };

        // If no day part stipulated then use presets
        if(value.match(/%([d|j])/) == -1) {
            return;
        };

        // Basic split on the %j or %d modifiers
        formatParts = cbSplit(value, /%([d|j])/);
        cellFormat  = value;
    };

        // Pads a number to "length"
    function pad(value, length) {
        length = Math.min(4, length || 2);
        return "0000".substr(0,length - Math.min(String(value).length, length)) + value;
    };

    // Basic event functions
    function addEvent(obj, type, fn) {
        try {
            if(obj.attachEvent) {
                obj.attachEvent("on"+type, fn);
            } else {
                obj.addEventListener(type, fn, true);
            };
        } catch(err) {};
    };

    function removeEvent(obj, type, fn) {
        try {
            if(obj.detachEvent) {
                obj.detachEvent("on"+type, fn);
            } else {
                obj.removeEventListener(type, fn, true);
            };
        } catch(err) {};
    };

    function stopEvent(e) {
        e = e || document.parentWindow.event;
        if(e.stopPropagation) {
            e.stopPropagation();
            e.preventDefault();
        };
        /*@cc_on
        @if(@_win32)
        e.cancelBubble = true;
        e.returnValue = false;
        @end
        @*/
        return false;
    };


    // Sets an ARIA role on an element
    function setARIARole(element, role) {
        if(element && element.tagName) {
            element.setAttribute("role", role);
        };
    };

    // Sets an ARIA property on an element
    function setARIAProperty(element, property, value) {
	    if(element && element.tagName) {
            element.setAttribute("aria-" + property, value);
        };
    };

    // Sets a tabindex attribute on an element, bends over for IE.
    function setTabIndex(e, i) {
        e.setAttribute(!false ? "tabIndex" : "tabindex", i);
        e.tabIndex = i;
    };

    function dateToYYYYMMDD(dt) {
        return dt instanceof Date && !isNaN(dt) ? dt.getFullYear() + pad(dt.getMonth() + 1) + "" + pad(dt.getDate()) : dt;
    };

    // The datePicker object itself
    function datePicker(options) {
        this.dateSet             = null;
        this.timerSet            = false;
        this.visible             = false;
        this.fadeTimer           = null;
        this.timer               = null;
        this.yearInc             = 0;
        this.monthInc            = 0;
        this.dayInc              = 0;
        this.mx                  = 0;
        this.my                  = 0;
        this.x                   = 0;
        this.y                   = 0;
        this.created             = false;
        this.disabled            = false;
        this.opacity             = 0;
        this.opacityTo           = 99;
        this.inUpdate            = false;
        this.kbEventsAdded       = false;
        this.fullCreate          = false;
        this.selectedTD          = null;
        this.cursorTD            = null;
        this.cursorDate          = options.cursorDate ? options.cursorDate : "",
        this.date                = options.cursorDate ? new Date(+options.cursorDate.substr(0,4), +options.cursorDate.substr(4,2) - 1, +options.cursorDate.substr(6,2),5,0,0) : new Date();
        this.defaults            = {};
        this.dynDisabledDates    = {};
        this.dateList            = [];
        this.bespokeClass        = options.bespokeClass;
        this.firstDayOfWeek      = localeImport.firstDayOfWeek;
        this.interval            = new Date();
        this.clickActivated      = false;
        this.noFocus             = true;
        this.kbEvent             = false;
        this.delayedUpdate       = false;
        this.bespokeTitles       = {};
        this.bespokeTabIndex     = options.bespokeTabIndex;

        for(var thing in options) {
            if(!options.hasOwnProperty(thing) || String(thing).search(/^(callbacks|formElements|enabledDates|disabledDates)$/) != -1) {
                continue;
            };
            this[thing] = options[thing];
        };

        /*@cc_on
        @if(@_win32)
        this.iePopUp = null;
        this.isIE7 = false;
        @end
        @*/

        /*@cc_on
        @if(@_jscript_version <= 5.7)
            this.isIE7 = document.documentElement && typeof document.documentElement.style.maxHeight != "undefined";
        @end
        @*/

        for(var i = 0, prop; prop = ["callbacks", "formElements"][i]; i++) {
            this[prop] = {};
            if(prop in options) {
                for(thing in options[prop]) {
                    if(options[prop].hasOwnProperty(thing)) {
                            this[prop][thing] = options[prop][thing];
                    }
                }
            }
        }

        // Adjust time to stop daylight savings madness on windows
        this.date.setHours(5);

        // Called from an associated form elements onchange event
        this.changeHandler = function() {
            // In a perfect world this shouldn't ever happen
            if(o.disabled) {
                return;
            }
            o.setDateFromInput();
            o.callback("dateset", o.createCbArgObj());
        };

        // Creates the object passed to the callback functions
        this.createCbArgObj = function() {
            return this.dateSet ? {"id":this.id,"date":this.dateSet,"dd":pad(this.date.getDate()),"mm":pad(this.date.getMonth() + 1),"yyyy":this.date.getFullYear()} : {"id":this.id,"date":null,"dd":null,"mm":null,"yyyy":null};
        };

        // Attempts to grab the window scroll offsets
        this.getScrollOffsets = function() {
            if(typeof(window.pageYOffset) == 'number') {
                //Netscape compliant
                return [window.pageXOffset, window.pageYOffset];
            } else if(document.body && (document.body.scrollLeft || document.body.scrollTop)) {
                //DOM compliant
                return [document.body.scrollLeft, document.body.scrollTop];
            } else if(document.documentElement && (document.documentElement.scrollLeft || document.documentElement.scrollTop)) {
                //IE6 standards compliant mode
                return [document.documentElement.scrollLeft, document.documentElement.scrollTop];
            };
            return [0,0];
        };

        // Calculates the current list of disabled & enabled dates for a specific year/month
        this.getDateExceptions = function(y, m) {

            m = pad(m);

            var obj     = {},
                lower   = o.firstDateShown,
                upper   = o.lastDateShown,
                rLength = o.dateList.length,
                rNumber, workingDt, workingY, workingM, dtLower, dtUpper, i, dt, dt1, dt2, rngLower, rngUpper, cDate;

            if(!upper || !lower) {
                lower = o.firstDateShown = y + pad(m) + "01";
                upper = o.lastDateShown  = y + pad(m) + pad(daysInMonth(m, y));
            }

            dtLower = Number(lower.substr(0,6));
            dtUpper = Number(upper.substr(0,6));

            workingDt = String(dtLower);

            while(+workingDt <= dtUpper) {
                workingY = workingDt.substr(0,4);
                workingM = workingDt.substr(4,2);

                for(rNumber = 0; rNumber < rLength; rNumber++) {
                    dt1 = String(o.dateList[rNumber].rLow).replace(/^(\*\*\*\*)/, workingY).replace(/^(\d\d\d\d)(\*\*)/, "$1"+workingM);
                    dt2 = String(o.dateList[rNumber].rHigh).replace(/^(\*\*\*\*)/, workingY).replace(/^(\d\d\d\d)(\*\*)/, "$1"+workingM);

                    // Single date
                    if(dt2 == 1) {
                        if(+dt1 >= +o.firstDateShown && +dt1 <= +o.lastDateShown) {
                            obj[dt1] = o.dateList[rNumber].type;
                        }
                        continue;
                    }

                    // Range
                    if(+dt1 <= +dt2
                       &&
                       +workingDt >= dt1.substr(0,6)
                       &&
                       +workingDt <= dt2.substr(0,6)
                       ) {
                        rngLower = Math.max(dt1,Math.max(String(workingDt) + "01", this.firstDateShown));
                        rngUpper = Math.min(dt2,Math.min(String(workingDt) + "31", this.lastDateShown));
                        for(var i = rngLower; i <= rngUpper; i++) {
                            obj[i] = o.dateList[rNumber].type;
                        }
                    }
                }

                workingDt = new Date(workingY, +workingM, 2);
                workingDt = workingDt.getFullYear()+""+pad(workingDt.getMonth()+1);
            }

            return obj;
        };

        // Repositions the datepicker beside the button
        this.reposition = function() {
            if(!o.created || o.staticPos) {
                return;
            }

            o.div.style.visibility = "hidden";
            o.div.style.left = o.div.style.top = "0px";
            o.div.style.display = "block";

            var osh         = o.div.offsetHeight,
                osw         = o.div.offsetWidth,
                elem        = document.getElementById('fd-but-' + o.id),
                pos         = o.truePosition(elem),
                trueBody    = (document.compatMode && document.compatMode!="BackCompat") ? document.documentElement : document.body,
                sOffsets    = o.getScrollOffsets(),
                scrollTop   = sOffsets[1],
                scrollLeft  = sOffsets[0],
                tSpace      = parseInt(pos[1] - 2) - parseInt(scrollTop),
                bSpace      = parseInt(trueBody.clientHeight + scrollTop) - parseInt(pos[1] + elem.offsetHeight + 2);

            o.div.style.visibility = "visible";

            o.div.style.left = Number(parseInt(trueBody.clientWidth+scrollLeft) < parseInt(osw+pos[0]) ? Math.abs(parseInt((trueBody.clientWidth+scrollLeft) - osw)) : pos[0]) + "px";
            o.div.style.top  = (bSpace > tSpace) ? Math.abs(parseInt(pos[1] + elem.offsetHeight + 2)) + "px" : Math.abs(parseInt(pos[1] - (osh + 2))) + "px";
            /*@cc_on
            @if(@_jscript_version <= 5.7)
            if(o.isIE7) return;
            o.iePopUp.style.top    = o.div.style.top;
            o.iePopUp.style.left   = o.div.style.left;
            o.iePopUp.style.width  = osw + "px";
            o.iePopUp.style.height = (osh - 2) + "px";
            @end
            @*/
        };

        // Resets the tabindex of the previously focused cell
        this.removeOldFocus = function() {
            var td = document.getElementById(o.id + "-date-picker-hover");
            if(td) {
                try {
                    setTabIndex(td, -1);
                    removeClass(td, "date-picker-hover");
                    td.id = "";
                    td.onblur  = null;
                    td.onfocus = null;
                } catch(err) {}
            }
        };

        // Sets the tabindex & focus on the currently highlighted cell
        this.setNewFocus = function() {
            var td = document.getElementById(o.id + "-date-picker-hover");
            if(td) {
                try {
                    setTabIndex(td, 0);
                    addClass(td, "date-picker-hover");
                    // If opened with the keyboard then add focus & blur events to the cell
                    if(!this.clickActivated) {
                        td.onblur    = o.onblur;
                        td.onfocus   = o.onfocus;
                    }

                    // If opened with the keyboard (and not in opera) then add a screen-reader friendly date format
                    if(!isOpera && !this.clickActivated) {
                        o.addAccessibleDate();
                    }

                    // Try to programmatically set focus on the cell
                    if(!this.noFocus && !this.clickActivated) {
                        setTimeout(function() { try { td.focus(); } catch(err) {}; }, 0);
                    }
                } catch(err) { }
            }
        };

        // Adds a screen-reader friendly date to the current cell whenever
        // the datepicker has been opened with the keyboard
        this.addAccessibleDate = function() {
            var td   = document.getElementById(o.id + "-date-picker-hover");

            if(td && !(td.getElementsByTagName("span").length)) {
                var ymd = td.className.match(/cd-([\d]{4})([\d]{2})([\d]{2})/),
                    noS = td.className.search(noSelectionRegExp) != -1,
                    spn = document.createElement('span'),
                    spnC;

                spn.className       = "fd-screen-reader";

                removeChildNodes(td);

                if(noS) {
                    spnC = spn.cloneNode(false);
                    spnC.appendChild(document.createTextNode(getTitleTranslation(13)));
                    td.appendChild(spnC);
                }

                for(var pt = 0, part; part = formatParts[pt]; pt++) {
                    if(part == "%j" || part == "%d") {
                        td.appendChild(document.createTextNode(printFormattedDate(new Date(ymd[1], +ymd[2]-1, ymd[3], 5, 0, 0), part, true)));
                    } else {
                        spnC = spn.cloneNode(false);
                        spnC.appendChild(document.createTextNode(printFormattedDate(new Date(ymd[1], +ymd[2]-1, ymd[3], 5, 0, 0), part, true)));
                        td.appendChild(spnC);
                    }
                }
            }
        };

        // Sets the current cursor to a specific date
        this.setCursorDate = function(yyyymmdd) {
            if(String(yyyymmdd).search(/^([0-9]{8})$/) != -1) {
                this.date = new Date(+yyyymmdd.substr(0,4), +yyyymmdd.substr(4,2) - 1, +yyyymmdd.substr(6,2), 5, 0, 0);
                this.cursorDate = yyyymmdd;

                if(this.staticPos) {
                    this.updateTable();
                }
            }
        };

        // Updates the table used to display the datepicker
        this.updateTable = function(noCallback) {
            if(!o || o.inUpdate || !o.created) {
                return;
            }

            // We are currently updating (used to stop public methods from firing)
            o.inUpdate = true;

            // Remove the focus from the currently highlighted cell
            o.removeOldFocus();

            o.div.dir = localeImport.rtl ? "rtl" : "ltr";

            // If the update timer initiated
            if(o.timerSet && !o.delayedUpdate) {
                // Are we incrementing/decrementing the month
                if(o.monthInc) {
                    var n = o.date.getDate(),
                        d = new Date(o.date);

                    d.setDate(2);
                    d.setMonth(d.getMonth() + o.monthInc * 1);
                    // Don't go over the days in the month
                    d.setDate(Math.min(n, daysInMonth(d.getMonth(),d.getFullYear())));

                    o.date = new Date(d);
                } else {
                    o.date.setDate(Math.min(o.date.getDate()+o.dayInc, daysInMonth(o.date.getMonth()+o.monthInc,o.date.getFullYear()+o.yearInc)));
                    o.date.setMonth(o.date.getMonth() + o.monthInc);
                    o.date.setFullYear(o.date.getFullYear() + o.yearInc);
                }
            }

            // Make sure the internal date is within range
            o.outOfRange();

            // Disable/enable the today button
            if(!o.noToday) {
                o.disableTodayButton();
            }

            // Disable/enable the month & year buttons
            o.showHideButtons(o.date);

            var cd = o.date.getDate(),
                cm = o.date.getMonth(),
                cy = o.date.getFullYear(),
                cursorDate = (String(cy) + pad(cm+1) + pad(cd)),
                tmpDate    = new Date(cy, cm, 1, 5, 0, 0);

            tmpDate.setHours(5);

            var dt, cName, td, i, currentDate, cellAdded, col, currentStub, abbr, bespokeRenderClass, spnC, dateSetD,
                // Weekday of the fist of the month
                weekDayC            = (tmpDate.getDay() + 6) % 7,
                // The column index this weekday will occupy
                firstColIndex       = (((weekDayC - o.firstDayOfWeek) + 7 ) % 7) - 1,
                // The number of days in the current month
                dpm                 = daysInMonth(cm, cy),
                // Today as a Date Object
                today               = new Date(),
                // Today as a YYYYMMDD String
                today               = today.getFullYear() + pad(today.getMonth()+1) + pad(today.getDate()),
                // A Sring date stub in a YYYYMM format for the current date
                stub                = String(tmpDate.getFullYear()) + pad(tmpDate.getMonth()+1),
                //
                cellAdded           = [4,4,4,4,4,4],
                // The first day of the previous month as a Date Object
                lm                  = new Date(cy, cm-1, 1, 5, 0, 0),
                // The first day of the next month as a Date Object
                nm                  = new Date(cy, cm+1, 1, 5, 0, 0),
                // The number of days in the previous month
                daySub              = daysInMonth(lm.getMonth(), lm.getFullYear()),
                // YYYYMM String date stub for the next month
                stubN               = String(nm.getFullYear()) + pad(nm.getMonth()+1),
                // YYYYMM String date stub for the previous month
                stubP               = String(lm.getFullYear()) + pad(lm.getMonth()+1),
                weekDayN            = (nm.getDay() + 6) % 7,
                weekDayP            = (lm.getDay() + 6) % 7,
                // A SPAN node to clone when adding dates to individual cells
                spn                 = document.createElement('span');

            // Give the "fd-screen-reader" class to the span in order to hide them in the UI
            // but keep them accessible to screen-readers
            spn.className       = "fd-screen-reader";

            // The first & last dates shown on the datepicker UI - could be a date from the previous & next month respectively
            o.firstDateShown    = !o.constrainSelection && o.fillGrid && (0 - firstColIndex < 1) ? String(stubP) + (daySub + (0 - firstColIndex)) : stub + "01";
            o.lastDateShown     = !o.constrainSelection && o.fillGrid ? stubN + pad(41 - firstColIndex - dpm) : stub + String(dpm);

            // Store a reference to the current YYYYMM String representation of the current month
            o.currentYYYYMM     = stub;

            bespokeRenderClass  = o.callback("redraw", {id:o.id, dd:pad(cd), mm:pad(cm+1), yyyy:cy, firstDateDisplayed:o.firstDateShown, lastDateDisplayed:o.lastDateShown}) || {};

            // An Object of dates that have been explicitly disabled (1) or enabled (0)
            dts                 = o.getDateExceptions(cy, cm+1);

            // Double check current date within limits etc
            o.checkSelectedDate();

            //
            dateSetD            = (o.dateSet != null) ? o.dateSet.getFullYear() + pad(o.dateSet.getMonth()+1) + pad(o.dateSet.getDate()) : false;

            // If we have selected a date then set its ARIA selected property
            // to false. We then set the ARIA selected property to true on the
            // newly selected cell after redrawing the table
            if(this.selectedTD != null) {
                setARIAProperty(this.selectedTD, "selected", false);
                this.selectedTD = null;
            }

            // Redraw all of the table cells representing the date parts of the UI
            for(var curr = 0; curr < 42; curr++) {
                // Current row
                row  = Math.floor(curr / 7);
                // Current TD node
                td   = o.tds[curr];
                // Clone our SPAN node
                spnC = spn.cloneNode(false);
                // Remove any previous contents from the cell
                removeChildNodes(td)

                // If the current cell contains a date
                if((curr > firstColIndex && curr <= (firstColIndex + dpm)) || o.fillGrid) {
                    currentStub     = stub;
                    weekDay         = weekDayC;
                    dt              = curr - firstColIndex;
                    cName           = [];
                    selectable      = true;

                    // Are we drawing last month
                    if(dt < 1) {
                        dt              = daySub + dt;
                        currentStub     = stubP;
                        weekDay         = weekDayP;
                        selectable      = !o.constrainSelection;
                        cName.push("month-out");
                    // Are we drawing next month
                    } else if(dt > dpm) {
                        dt -= dpm;
                        currentStub     = stubN;
                        weekDay         = weekDayN;
                        selectable      = !o.constrainSelection;
                        cName.push("month-out");
                    }

                    // Calcuate this cells weekday
                    weekDay = (weekDay + dt + 6) % 7;

                    // Push a classname representing the weekday e.g. "day-3"
                    cName.push("day-" + weekDay + " cell-" + curr);

                    // A YYYYMMDD String representation of this cells date
                    currentDate = currentStub + String(dt < 10 ? "0" : "") + dt;

                    // If this cells date is out of range
                    if(o.rangeLow && +currentDate < +o.rangeLow || o.rangeHigh && +currentDate > +o.rangeHigh) {
                        // Add a classname to style the cell and stop selection
                        td.className = "out-of-range";
                        // Reset this TD nodes title attribute
                        td.title = "";
                        // Append the cells date as a text node to the TD
                        td.appendChild(document.createTextNode(dt));
                        // Jaysus, what the feck does this line do again...
                        if(o.showWeeks) {
                            cellAdded[row] = Math.min(cellAdded[row], 2);
                        }
                    // This cells date is within the lower & upper ranges (or no ranges have been defined)
                    } else {
                        // If it's a date from last or next month and the "constrainSelection" option
                        // is false then give the cell a CD-YYYYMMDD class
                        if(selectable) {
                            td.title = titleFormat ? printFormattedDate(new Date(+String(currentStub).substr(0,4), +String(currentStub).substr(4, 2) - 1, +dt, 5, 0, 0), titleFormat, true) : "";
                            cName.push("cd-" + currentDate + " yyyymm-" + currentStub + " mmdd-" + currentStub.substr(4,2) + pad(dt));
                        // Otherwise give a "not-selectable" class (which shouldn't be styled in any way, it's for internal use)
                        } else {
                            td.title = titleFormat ? getTitleTranslation(13) + " " + printFormattedDate(new Date(+String(currentStub).substr(0,4), +String(currentStub).substr(4, 2) - 1, +dt, 5, 0, 0), titleFormat, true) : "";
                            cName.push("yyyymm-" + currentStub + " mmdd-" + currentStub.substr(4,2) + pad(dt) + " not-selectable");
                        }

                        // Add a classname if the current cells date is today
                        if(currentDate == today) {
                            cName.push("date-picker-today");
                        }

                        // If this cell represents the currently selected date
                        if(dateSetD == currentDate) {
                            // Add a classname (for styling purposes)
                            cName.push("date-picker-selected-date");
                            // Set the ARIA selected property to true
                            setARIAProperty(td, "selected", "true");
                            // And cache a reference to the current cell
                            this.selectedTD = td;
                        }

                        // If the current cell has been explicitly disabled
                        if(((currentDate in dts) && dts[currentDate] == 1)
                           // or
                           ||
                           // ... the current weekday has been disabled
                           (o.disabledDays[weekDay]
                            &&
                           // ... and the current date has not been explicitly enabled
                           !((currentDate in dts) && dts[currentDate] == 0)
                           )
                          ) {
                            // Add a classname to style the cell and stop selection
                            cName.push("day-disabled");
                            // Update the current cells title to say "Disabled date: ..." (or whatever the translation says)
                            if(titleFormat && selectable) {
                                td.title = getTitleTranslation(13) + " " + td.title;
                            }
                        }

                        // Has the redraw callback given us a bespoke classname to add to this cell
                        if(currentDate in bespokeRenderClass) {
                            cName.push(bespokeRenderClass[currentDate]);
                        }

                        // Do we need to highlight this cells weekday representation
                        if(o.highlightDays[weekDay]) {
                            cName.push("date-picker-highlight");
                        }

                        // Is the current onscreen cursor set to this cells date
                        if(cursorDate == currentDate) {
                            td.id = o.id + "-date-picker-hover";
                        }

                        // Add the date to the TD cell as a text node. Note: If the datepicker has been given keyboard
                        // events, this textnode is replaced by a more screen-reader friendly date during the focus event
                        td.appendChild(document.createTextNode(dt));

                        // Add the classnames to the TD node
                        td.className = cName.join(" ");

                        // If the UI displays week numbers then update the celladded
                        if(o.showWeeks) {
                            cellAdded[row] = Math.min(cName[0] == "month-out" ? 3 : 1, cellAdded[row]);
                        }
                    }
                // The current TD node is empty i.e. represents no date in the UI
                } else {
                    // Add a classname to style the cell
                    td.className = "date-picker-unused";
                    // Add a non-breaking space to unused TD node (for IEs benefit mostly)
                    td.appendChild(document.createTextNode(nbsp));
                    // Reset the TD nodes title attribute
                    td.title = "";
                }

                // Do we update the week number for this row
                if(o.showWeeks && curr - (row * 7) == 6) {
                    removeChildNodes(o.wkThs[row]);
                    o.wkThs[row].appendChild(document.createTextNode(cellAdded[row] == 4 && !o.fillGrid ? nbsp : getWeekNumber(cy, cm, curr - firstColIndex - 6)));
                    o.wkThs[row].className = "date-picker-week-header" + (["",""," out-of-range"," month-out",""][cellAdded[row]]);
                }
            }

            // Update the UI title bar displaying the year & month
            var span = o.titleBar.getElementsByTagName("span");
            removeChildNodes(span[0]);
            removeChildNodes(span[1]);
            span[0].appendChild(document.createTextNode(getMonthTranslation(cm, false) + nbsp));
            span[1].appendChild(document.createTextNode(cy));

            // If we are in an animation
            if(o.timerSet) {
                // Speed the timer up a little bit to make the pause between updates quicker
                o.timerInc = 50 + Math.round(((o.timerInc - 50) / 1.8));
                // Recall this function in a timeout
                o.timer = window.setTimeout(o.updateTable, o.timerInc);
            }

            // We are not currently updating the UI
            o.inUpdate = o.delayedUpdate = false;
            // Focus on the correct TD node
            o.setNewFocus();
        };

        // Removes all scaffold from the DOM & events from memory
        this.destroy = function() {

            // Remove the button if it exists
            if(document.getElementById("fd-but-" + this.id)) {
                document.getElementById("fd-but-" + this.id).parentNode.removeChild(document.getElementById("fd-but-" + this.id));
            }

            if(!this.created) {
                return;
            }

            // Event cleanup for Internet Explorers benefit
            removeEvent(this.table, "mousedown", o.onmousedown);
            removeEvent(this.table, "mouseover", o.onmouseover);
            removeEvent(this.table, "mouseout", o.onmouseout);
            removeEvent(document, "mousedown", o.onmousedown);
            removeEvent(document, "mouseup",   o.clearTimer);

            if (window.addEventListener && !window.devicePixelRatio) {
                try {
                    window.removeEventListener('DOMMouseScroll', this.onmousewheel, false);
                } catch(err) {}
            } else {
                removeEvent(document, "mousewheel", this.onmousewheel);
                removeEvent(window,   "mousewheel", this.onmousewheel);
            }
            o.removeOnFocusEvents();
            clearTimeout(o.fadeTimer);
            clearTimeout(o.timer);

            /*@cc_on
            @if(@_jscript_version <= 5.7)
            if(!o.staticPos && !o.isIE7) {
                try {
                    o.iePopUp.parentNode.removeChild(o.iePopUp);
                    o.iePopUp = null;
                } catch(err) {};
            };
            @end
            @*/

            if(this.div && this.div.parentNode) {
                this.div.parentNode.removeChild(this.div);
            }

            o = null;
        };

        this.resizeInlineDiv = function()  {
            o.div.style.width = o.table.offsetWidth + "px";
            o.div.style.height = o.table.offsetHeight + "px";
        };

        this.reset = function() {
            var elemID, elem;
            for(elemID in o.formElements) {
                elem = document.getElementById(elemID);
                if(elem) {
                    if(elem.tagName.toLowerCase() == "select") {
                        elem.selectedIndex = o.formElements[elemID.defaultVal];
                    } else {
                        elem.value = o.formElements[elemID.defaultVal];
                    }
                }
            }
            o.changeHandler();
        };

        // Creates the DOM scaffold
        this.create = function() {

            if(document.getElementById("fd-" + this.id)) {
                return;
            }

            this.noFocus = true;

            function createTH(details) {
                var th = document.createElement('th');
                if(details.thClassName) {
                    th.className = details.thClassName;
                }
                if(details.colspan) {
                    /*@cc_on
                    /*@if (@_win32)
                    th.setAttribute('colSpan',details.colspan);
                    @else @*/
                    th.setAttribute('colspan',details.colspan);
                    /*@end
                    @*/
                }
                th.unselectable = "on";
                return th;
            }
            function createThAndButton(tr, obj) {
                for(var i = 0, details; details = obj[i]; i++) {
                    var th = createTH(details);
                    tr.appendChild(th);
                    var but = document.createElement('span');
                    but.className = details.className;
                    but.id = o.id + details.id;
                    but.appendChild(document.createTextNode(details.text || o.nbsp));
                    but.title = details.title || "";
                    but.unselectable = "on";
                    th.appendChild(but);
                }
            }

            this.div                     = document.createElement('div');
            this.div.id                  = "fd-" + this.id;
            this.div.className           = "date-picker" + this.bespokeClass;

            // Attempt to hide the div from screen readers during content creation
            this.div.style.visibility = "hidden";
            this.div.style.display = "none";

            // Set the ARIA describedby property if the required block available
            if(this.describedBy && document.getElementById(this.describedBy)) {
                setARIAProperty(this.div, "describedby", this.describedBy);
            }

            // Set the ARIA labelled property if the required label available
            if(this.labelledBy) {
                setARIAProperty(this.div, "labelledby", this.labelledBy.id);
            }

            var tr, row, col, tableHead, tableBody, tableFoot;

            this.table             = document.createElement('table');
            this.table.className   = "date-picker-table";
            this.table.onmouseover = this.onmouseover;
            this.table.onmouseout  = this.onmouseout;
            this.table.onclick     = this.onclick;

            if(this.staticPos) {
                this.table.onmousedown  = this.onmousedown;
            }

            this.div.appendChild(this.table);

            var dragEnabledCN = !this.dragDisabled ? " drag-enabled" : "";

            if(!this.staticPos) {
                this.div.style.visibility = "hidden";
                this.div.className += dragEnabledCN;
                document.getElementsByTagName('body')[0].appendChild(this.div);

                /*@cc_on
                @if(@_jscript_version <= 5.7)

                if(!this.isIE7) {
                    this.iePopUp = document.createElement('iframe');
                    this.iePopUp.src = "javascript:'<html></html>';";
                    this.iePopUp.setAttribute('className','iehack');
                    // Remove iFrame from tabIndex
                    this.iePopUp.setAttribute("tabIndex", -1);
                    // Hide it from ARIA aware technologies
                    setARIARole(this.iePopUp, "presentation");
                    setARIAProperty(this.iePopUp, "hidden", "true");
                    this.iePopUp.scrolling = "no";
                    this.iePopUp.frameBorder = "0";
                    this.iePopUp.name = this.iePopUp.id = this.id + "-iePopUpHack";
                    document.body.appendChild(this.iePopUp);
                };

                @end
                @*/

                // Aria "hidden" property for non active popup datepickers
                setARIAProperty(this.div, "hidden", "true");
            } else {
                elem = document.getElementById(this.positioned ? this.positioned : this.id);
                if(!elem) {
                    this.div = null;
                    if(debug) {
                        throw this.positioned ? "Could not locate a datePickers associated parent element with an id:" + this.positioned : "Could not locate a datePickers associated input with an id:" + this.id;
                    }
                    return;
                }

                this.div.className += " static-datepicker";

                if(this.positioned) {
                    elem.appendChild(this.div);
                } else {
                    elem.parentNode.insertBefore(this.div, elem.nextSibling);
                }

                if(this.hideInput) {
                    for(var elemID in this.formElements) {
                        elem = document.getElementById(elemID);
                        if(elem) {
                            elem.className += " fd-hidden-input";
                        }
                    }
                }

                setTimeout(this.resizeInlineDiv, 300);
            }

            // ARIA Application role
            setARIARole(this.div, "application");
            setARIARole(this.table, "grid");

            if(this.statusFormat) {
                tableFoot = document.createElement('tfoot');
                this.table.appendChild(tableFoot);
                tr = document.createElement('tr');
                tr.className = "date-picker-tfoot";
                tableFoot.appendChild(tr);
                this.statusBar = createTH({thClassName:"date-picker-statusbar" + dragEnabledCN, colspan:this.showWeeks ? 8 : 7});
                tr.appendChild(this.statusBar);
                this.updateStatus();
            }

            tableHead = document.createElement('thead');
            tableHead.className = "date-picker-thead";
            this.table.appendChild(tableHead);

            tr  = document.createElement('tr');
            setARIARole(tr, "presentation");

            tableHead.appendChild(tr);

            // Title Bar
            this.titleBar = createTH({thClassName:"date-picker-title" + dragEnabledCN, colspan:this.showWeeks ? 8 : 7});

            tr.appendChild(this.titleBar);
            tr = null;

            var span = document.createElement('span');
            span.appendChild(document.createTextNode(nbsp));
            span.className = "month-display" + dragEnabledCN;
            this.titleBar.appendChild(span);

            span = document.createElement('span');
            span.appendChild(document.createTextNode(nbsp));
            span.className = "year-display" + dragEnabledCN;
            this.titleBar.appendChild(span);

            span = null;

            tr  = document.createElement('tr');
            setARIARole(tr, "presentation");
            tableHead.appendChild(tr);

            createThAndButton(tr, [
            {className:"prev-but prev-year",  id:"-prev-year-but", text:"\u00AB", title:getTitleTranslation(2) },
            {className:"prev-but prev-month", id:"-prev-month-but", text:"\u2039", title:getTitleTranslation(0) },
            {colspan:this.showWeeks ? 4 : 3, className:"today-but", id:"-today-but", text:getTitleTranslation(4)},
            {className:"next-but next-month", id:"-next-month-but", text:"\u203A", title:getTitleTranslation(1)},
            {className:"next-but next-year",  id:"-next-year-but", text:"\u00BB", title:getTitleTranslation(3) }
            ]);

            tableBody = document.createElement('tbody');
            this.table.appendChild(tableBody);

            var colspanTotal = this.showWeeks ? 8 : 7,
                colOffset    = this.showWeeks ? 0 : -1,
                but, abbr, formElemId, formElem;

            for(var rows = 0; rows < 7; rows++) {
                row = document.createElement('tr');

                if(rows != 0) {
                    // ARIA Grid role
                    setARIARole(row, "row");
                    tableBody.appendChild(row);
                } else {
                    tableHead.appendChild(row);
                }

                for(var cols = 0; cols < colspanTotal; cols++) {
                    if(rows === 0 || (this.showWeeks && cols === 0)) {
                        col = document.createElement('th');
                    } else {
                        col = document.createElement('td');
                        setARIAProperty(col, "describedby", this.id + "-col-" + cols + (this.showWeeks ? " " + this.id + "-row-" + rows : ""));
                        setARIAProperty(col, "selected", "false");
                    }

                    /*@cc_on@*/
                    /*@if(@_win32)
                    col.unselectable = "on";
                    /*@end@*/

                    row.appendChild(col);
                    if((this.showWeeks && cols > 0 && rows > 0) || (!this.showWeeks && rows > 0)) {
                        setARIARole(col, "gridcell");
                    } else {
                        if(rows === 0 && cols > colOffset) {
                            col.className = "date-picker-day-header";
                            col.scope = "col";
                            setARIARole(col, "columnheader");
                            col.id = this.id + "-col-" + cols;
                        } else {
                            col.className = "date-picker-week-header";
                            col.scope = "row";
                            setARIARole(col, "rowheader");
                            col.id = this.id + "-row-" + rows;
                        }
                    }
                }
            }

            col = row = null;

            this.ths = this.table.getElementsByTagName('thead')[0].getElementsByTagName('tr')[2].getElementsByTagName('th');

            for (var y = 0; y < colspanTotal; y++) {

                if(y == 0 && this.showWeeks) {
                    this.ths[y].appendChild(document.createTextNode(getTitleTranslation(6)));
                    this.ths[y].title = getTitleTranslation(8);
                    continue;
                }

                if(y > (this.showWeeks ? 0 : -1)) {
                    but = document.createElement("span");
                    but.className = "fd-day-header";
                    /*@cc_on@*/
                    /*@if(@_win32)
                    but.unselectable = "on";
                    /*@end@*/
                    this.ths[y].appendChild(but);
                }
            }

            but = null;

            this.trs             = this.table.getElementsByTagName('tbody')[0].getElementsByTagName('tr');
            this.tds             = this.table.getElementsByTagName('tbody')[0].getElementsByTagName('td');
            this.butPrevYear     = document.getElementById(this.id + "-prev-year-but");
            this.butPrevMonth    = document.getElementById(this.id + "-prev-month-but");
            this.butToday        = document.getElementById(this.id + "-today-but");
            this.butNextYear     = document.getElementById(this.id + "-next-year-but");
            this.butNextMonth    = document.getElementById(this.id + "-next-month-but");

            if(this.noToday) {
                this.butToday.style.display = "none";
            }

            if(this.showWeeks) {
                this.wkThs = this.table.getElementsByTagName('tbody')[0].getElementsByTagName('th');
                this.div.className += " weeks-displayed";
            }

            tableBody = tableHead = tr = createThAndButton = createTH = null;

            this.updateTableHeaders();
            this.created = true;
            this.updateTable();

            if(this.staticPos) {
                this.visible = true;
                this.opacity = this.opacityTo = this.finalOpacity;
                this.div.style.visibility = "visible";
                this.div.style.display = "block";
                this.noFocus = true;
                this.fade();
            } else {
                this.reposition();
                this.div.style.visibility = "visible";
                this.fade();
                this.noFocus = true;
            }

            this.callback("domcreate", { "id":this.id });
        };
        this.fade = function() {
            window.clearTimeout(o.fadeTimer);
            o.fadeTimer = null;
            var diff = Math.round(o.opacity + ((o.opacityTo - o.opacity) / 4));
            o.setOpacity(diff);
            if(Math.abs(o.opacityTo - diff) > 3 && !o.noFadeEffect) {
                o.fadeTimer = window.setTimeout(o.fade, 50);
            } else {
                o.setOpacity(o.opacityTo);
                if(o.opacityTo == 0) {
                    o.div.style.display    = "none";
                    o.div.style.visibility = "hidden";
                    setARIAProperty(o.div, "hidden", "true");
                    o.visible = false;
                } else {
                    setARIAProperty(o.div, "hidden", "false");
                    o.visible = true;
                }
            }
        };
        this.trackDrag = function(e) {
            e = e || window.event;
            var diffx = (e.pageX?e.pageX:e.clientX?e.clientX:e.x) - o.mx;
            var diffy = (e.pageY?e.pageY:e.clientY?e.clientY:e.Y) - o.my;
            o.div.style.left = Math.round(o.x + diffx) > 0 ? Math.round(o.x + diffx) + 'px' : "0px";
            o.div.style.top  = Math.round(o.y + diffy) > 0 ? Math.round(o.y + diffy) + 'px' : "0px";
            /*@cc_on
            @if(@_jscript_version <= 5.7)
            if(o.staticPos || o.isIE7) {
                    return;
            };
            o.iePopUp.style.top    = o.div.style.top;
            o.iePopUp.style.left   = o.div.style.left;
            @end
            @*/
        };
        this.stopDrag = function(e) {
            var b = document.getElementsByTagName("body")[0];
            removeClass(b, "fd-drag-active");
            removeEvent(document,'mousemove',o.trackDrag, false);
            removeEvent(document,'mouseup',o.stopDrag, false);
            o.div.style.zIndex = 9999;

            //Callback agregado por fitbank
            o.callback('stopdrag', {id: o.id});
        };
        this.onmousedown = function(e) {
            e = e || document.parentWindow.event;
            var el     = e.target != null ? e.target : e.srcElement,
                origEl = el,
                hideDP = true,
                reg    = new RegExp("^fd-(but-)?" + o.id + "$");

            o.mouseDownElem = null;

            // Are we within the wrapper div or the button
            while(el) {
                if(el.id && el.id.length && el.id.search(reg) != -1) {
                    hideDP = false;
                    break;
                }
                try {
                    el = el.parentNode;
                } catch(err) {
                    break;
                }
            }

            // If not, then ...
            if(hideDP) {
                hideAll();
                return true;
            }

            if((o.div.className + origEl.className).search('fd-disabled') != -1) {
                return true;
            }

            // We check the mousedown events on the buttons
            if(origEl.id.search(new RegExp("^" + o.id + "(-prev-year-but|-prev-month-but|-next-month-but|-next-year-but)$")) != -1) {

                o.mouseDownElem = origEl;

                addEvent(document, "mouseup", o.clearTimer);
                addEvent(origEl, "mouseout",  o.clearTimer);

                var incs = {
                        "-prev-year-but":[0,-1,0],
                        "-prev-month-but":[0,0,-1],
                        "-next-year-but":[0,1,0],
                        "-next-month-but":[0,0,1]
                    },
                    check = origEl.id.replace(o.id, ""),
                    dateYYYYMM = Number(o.date.getFullYear() + pad(o.date.getMonth()+1));

                o.timerInc      = 800;
                o.timerSet      = true;
                o.dayInc        = incs[check][0];
                o.yearInc       = incs[check][1];
                o.monthInc      = incs[check][2];
                o.accellerator  = 1;

                if(!(o.currentYYYYMM == dateYYYYMM)) {
                    if((o.currentYYYYMM < dateYYYYMM && (o.yearInc == -1 || o.monthInc == -1)) || (o.currentYYYYMM > dateYYYYMM && (o.yearInc == 1 || o.monthInc == 1))) {
                        o.delayedUpdate = false;
                        o.timerInc = 1200;
                    } else {
                        o.delayedUpdate = true;
                    };
                };

                o.updateTable();

                return stopEvent(e);

            } else if(el.className.search("drag-enabled") != -1) {
                    o.mx = e.pageX ? e.pageX : e.clientX ? e.clientX : e.x;
                    o.my = e.pageY ? e.pageY : e.clientY ? e.clientY : e.Y;
                    o.x  = parseInt(o.div.style.left, 10);
                    o.y  = parseInt(o.div.style.top, 10);
                    addEvent(document,'mousemove',o.trackDrag, false);
                    addEvent(document,'mouseup',o.stopDrag, false);
                    addClass(document.getElementsByTagName("body")[0], "fd-drag-active");
                    o.div.style.zIndex = 10000;

                    //Callback agregado por fitbank
                    o.callback('startdrag', {id: o.id});

                    return stopEvent(e);
            }
            return true;
        };
        this.onclick = function(e) {
            if(o.opacity != o.opacityTo || o.disabled) {
                return stopEvent(e);
            };

            e = e || document.parentWindow.event;
            var el = e.target != null ? e.target : e.srcElement;

            while(el.parentNode) {
                // Are we within a valid i.e. clickable TD node
                if(el.tagName && el.tagName.toLowerCase() == "td") {

                    if(el.className.search(/cd-([0-9]{8})/) == -1 || el.className.search(noSelectionRegExp) != -1) {
                        return stopEvent(e);
                    }

                    var cellDate = el.className.match(/cd-([0-9]{8})/)[1];
                    o.date       = new Date(cellDate.substr(0,4),cellDate.substr(4,2)-1,cellDate.substr(6,2), 5, 0, 0);
                    o.dateSet    = new Date(o.date);
                    o.noFocus    = true;
                    o.callback("dateset", { "id":o.id, "date":o.dateSet, "dd":o.dateSet.getDate(), "mm":o.dateSet.getMonth() + 1, "yyyy":o.dateSet.getFullYear() });
                    o.returnFormattedDate();
                    o.hide();
                    o.stopTimer();
                    break;
                } else if(el.id && el.id == o.id + "-today-but") {
                    o.date = new Date();
                    o.updateTable();
                    o.stopTimer();
                    break;
                } else if(el.className.search(/date-picker-day-header/) != -1) {
                    var cnt = o.showWeeks ? -1 : 0,
                    elem = el;

                    while(elem.previousSibling) {
                        elem = elem.previousSibling;
                        if(elem.tagName && elem.tagName.toLowerCase() == "th") {
                            cnt++;
                        }
                    }

                    o.firstDayOfWeek = (o.firstDayOfWeek + cnt) % 7;
                    o.updateTableHeaders();
                    break;
                }
                try {
                    el = el.parentNode;
                } catch(err) {
                    break;
                }
            };

            return stopEvent(e);
        };

        this.show = function(autoFocus) {
            if(this.staticPos) {
                return;
            }

            var elem, elemID;
            for(elemID in this.formElements) {
                elem = document.getElementById(this.id);
                if(!elem || (elem && elem.disabled)) {
                    return;
                }
            }

            this.noFocus = true;

            // If the datepicker doesn't exist in the dom
            if(!this.created || !document.getElementById('fd-' + this.id)) {
                this.created    = false;
                this.fullCreate = false;
                this.create();
                this.fullCreate = true;
            } else {
                this.setDateFromInput();
                this.reposition();
            }

            this.noFocus = !!!autoFocus;

            if(this.noFocus) {
                this.clickActivated = true;
                addEvent(document, "mousedown", this.onmousedown);
                if(mouseWheel) {
                    if (window.addEventListener && !window.devicePixelRatio) {
                        window.addEventListener('DOMMouseScroll', this.onmousewheel, false);
                    } else {
                        addEvent(document, "mousewheel", this.onmousewheel);
                        addEvent(window,   "mousewheel", this.onmousewheel);
                    }
                }
            } else {
                this.clickActivated = false;
            }

            this.opacityTo = this.finalOpacity;
            this.div.style.display = "block";

            /*@cc_on
            @if(@_jscript_version <= 5.7)
            if(!o.isIE7) {
                    this.iePopUp.style.width = this.div.offsetWidth + "px";
                    this.iePopUp.style.height = this.div.offsetHeight + "px";
                    this.iePopUp.style.display = "block";
            };
            @end
            @*/

            this.setNewFocus();
            this.fade();
            var butt = document.getElementById('fd-but-' + this.id);
            if(butt) {
                  addClass(butt, "date-picker-button-active");
            }

            //Callback para entorno de fitbank
            this.callback('show', {id: this.id});
        };

        this.hide = function() {
            if(!this.visible || !this.created || !document.getElementById('fd-' + this.id)) {
                return;
            }

            this.kbEvent = false;

            removeClass(o.div, "date-picker-focus");

            this.stopTimer();
            this.removeOnFocusEvents();
            this.clickActivated = false;
            this.noFocus = true;
            this.setNewFocus();

            if(this.staticPos) {
                return;
            }

            if(this.statusBar) {
                this.updateStatus(getTitleTranslation(9));
            }

            var butt = document.getElementById('fd-but-' + this.id);

            if(butt) {
                removeClass(butt, "date-picker-button-active");
            }

            removeEvent(document, "mousedown", this.onmousedown);

            if(mouseWheel) {
                if (window.addEventListener && !window.devicePixelRatio) {
                    try {
                        window.removeEventListener('DOMMouseScroll', this.onmousewheel, false);
                    } catch(err) {};
                } else {
                    removeEvent(document, "mousewheel", this.onmousewheel);
                    removeEvent(window,   "mousewheel", this.onmousewheel);
                }
            }

            /*@cc_on
            @if(@_jscript_version <= 5.7)
            if(!this.isIE7) { this.iePopUp.style.display = "none"; };
            @end
            @*/

            this.opacityTo = 0;
            this.fade();

            //Callback para entorno de fitbank
            this.callback('hide', {id: this.id});
        };

        this.onblur = function(e) {
            o.hide();
        };
        // The current cursor cell gains focus
        this.onfocus = function(e) {
            o.noFocus = false;
            addClass(o.div, "date-picker-focus");
            if(o.statusBar) {
                o.updateStatus(printFormattedDate(o.date, o.statusFormat, true));
            }
            o.addOnFocusEvents();
        };
        this.onmousewheel = function(e) {
            e = e || document.parentWindow.event;
            var delta = 0;

            if (e.wheelDelta) {
                delta = e.wheelDelta/120;
                if (isOpera && window.opera.version() < 9.2) {
                    delta = -delta;
                }
            } else if(e.detail) {
                delta = -e.detail/3;
            }

            var n = o.date.getDate(),
                d = new Date(o.date),
                inc = delta > 0 ? 1 : -1;

            d.setDate(2);
            d.setMonth(d.getMonth() + inc * 1);
            d.setDate(Math.min(n, daysInMonth(d.getMonth(),d.getFullYear())));

            if(o.outOfRange(d)) {
                return stopEvent(e);
            }

            o.date = new Date(d);

            o.updateTable();

            if(o.statusBar) {
                o.updateStatus(printFormattedDate(o.date, o.statusFormat, true));
            }

            return stopEvent(e);
        }
        this.onkeydown = function (e) {
            o.stopTimer();

            if(!o.visible) {
                return false;
            }

            e = e || document.parentWindow.event;

            var kc = e.keyCode ? e.keyCode : e.charCode;

            if(kc == 13) {
                // RETURN/ENTER: close & select the date
                var td = document.getElementById(o.id + "-date-picker-hover");
                if(!td || td.className.search(/cd-([0-9]{8})/) == -1 || td.className.search(/out-of-range|day-disabled/) != -1) {
                    return stopEvent(e);
                };
                o.dateSet = new Date(o.date);
                o.callback("dateset", o.createCbArgObj());
                o.returnFormattedDate();
                o.hide();
                return stopEvent(e);
            } else if(kc == 27) {
                // ESC: close, no date selection, refocus on popup button
                if(!o.staticPos) {
                    o.hide();
                    var butt = document.getElementById('fd-but-' + o.id);
                    if(butt) {
                        setTimeout(function(){try{butt.focus()}catch(err){}},0);
                    }
                    return stopEvent(e);
                }
                return true;
            } else if(kc == 32 || kc == 0) {
                // SPACE: goto todays date
                o.date = new Date();
                o.updateTable();

                return stopEvent(e);
            } else if(kc == 9) {
                // TAB: pass focus - non popup datepickers only
                if(!o.staticPos) {
                    return stopEvent(e);
                };
                return true;
            }
            // TODO - test the need for the IE specific stuff in IE9

            // Internet Explorer fires the keydown event faster than the JavaScript engine can
            // update the interface. The following attempts to fix this.

            /*@cc_on
            @if(@_win32)
            if(new Date().getTime() - o.interval.getTime() < 50) { return stopEvent(e); };
            o.interval = new Date();
            @end
            @*/

            // A number key has been pressed so change the first day of the week
            if((kc > 49 && kc < 56) || (kc > 97 && kc < 104)) {
                if(kc > 96) {
                    kc -= (96-48);
                };
                kc -= 49;
                o.firstDayOfWeek = (o.firstDayOfWeek + kc) % 7;
                o.updateTableHeaders();
                return stopEvent(e);
            }

            // If outside any other tested keycodes then let the keystroke pass
            if(kc < 33 || kc > 40) {
                return true;
            }

            var d = new Date(o.date),
                cursorYYYYMM = o.date.getFullYear() + pad(o.date.getMonth()+1),
                tmp;

            // HOME: Set date to first day of current month
            if(kc == 36) {
                d.setDate(1);
            // END: Set date to last day of current month
            } else if(kc == 35) {
                d.setDate(daysInMonth(d.getMonth(),d.getFullYear()));
            // PAGE UP & DOWN
            } else if ( kc == 33 || kc == 34) {
                var inc = (kc == 34) ? 1 : -1;

                // CTRL + PAGE UP/DOWN: Moves to the same date in the previous/next year
                if(e.ctrlKey) {
                    d.setFullYear(d.getFullYear() + inc * 1);
                // PAGE UP/DOWN: Moves to the same date in the previous/next month
                } else {
                    var n = o.date.getDate();

                    d.setDate(2);
                    d.setMonth(d.getMonth() + inc * 1);
                    d.setDate(Math.min(n, daysInMonth(d.getMonth(),d.getFullYear())));
                }
            // LEFT ARROW
            } else if ( kc == 37 ) {
                d = new Date(o.date.getFullYear(), o.date.getMonth(), o.date.getDate() - 1, 5, 0, 0);
            // RIGHT ARROW
            } else if ( kc == 39 || kc == 34) {
                d = new Date(o.date.getFullYear(), o.date.getMonth(), o.date.getDate() + 1, 5, 0, 0);
            // UP ARROW
            } else if ( kc == 38 ) {
                d = new Date(o.date.getFullYear(), o.date.getMonth(), o.date.getDate() - 7, 5, 0, 0);
            // DOWN ARROW
            } else if ( kc == 40 ) {
                d = new Date(o.date.getFullYear(), o.date.getMonth(), o.date.getDate() + 7, 5, 0, 0);
            }

            // If the new date is out of range then disallow action
            if(o.outOfRange(d)) {
                return stopEvent(e);
            }

            // Otherwise set the new cursor date
            o.date = d;

            // Update the status bar if needs be
            if(o.statusBar) {
                o.updateStatus(o.getBespokeTitle(o.date.getFullYear(),o.date.getMonth() + 1,o.date.getDate()) || printFormattedDate(o.date, o.statusFormat, true));
            }

            // YYYYMMDD format String of the current cursor date
            var t = String(o.date.getFullYear()) + pad(o.date.getMonth()+1) + pad(o.date.getDate());

            // If we need to redraw the UI completely
            if(e.ctrlKey || (kc == 33 || kc == 34) || t < o.firstDateShown || t > o.lastDateShown) {
                o.updateTable();
                /*@cc_on
                @if(@_win32)
                o.interval = new Date();
                @end
                @*/
            // Just highlight current cell
            } else {
                // Do we need to disable the today button for this date
                if(!o.noToday) {
                    o.disableTodayButton();
                }
                // Remove focus from the previous cell
                o.removeOldFocus();
                // Show/hide the month & year buttons
                o.showHideButtons(o.date);

                // Locate this TD
                for(var i = 0, td; td = o.tds[i]; i++) {
                    if(td.className.search("cd-" + t) == -1) {
                        continue;
                    }

                    td.id = o.id + "-date-picker-hover";
                    o.setNewFocus();
                    break;
                }
            }

            return stopEvent(e);
        };
        this.onmouseout = function(e) {
            e = e || document.parentWindow.event;
            var p = e.toElement || e.relatedTarget;

            while(p && p != this) {
                try {
                    p = p.parentNode
                } catch(e) {
                    p = this;
                }
            }

            if(p == this) {
                return false;
            }

            if(o.currentTR) {
                o.currentTR.className = "";
                o.currentTR = null;
            }

            if(o.statusBar) {
                o.updateStatus(o.dateSet ? o.getBespokeTitle(o.dateSet.getFullYear(),o.dateSet.getMonth() + 1,o.dateSet.getDate()) || printFormattedDate(o.dateSet, o.statusFormat, true) : getTitleTranslation(9));
            }
        };
        this.onmouseover = function(e) {
            e = e || document.parentWindow.event;
            var el = e.target != null ? e.target : e.srcElement;
            while(el.nodeType != 1) {
                el = el.parentNode;
            }

            if(!el || ! el.tagName) {
                return;
            }

            o.noFocus = true;

            var statusText = getTitleTranslation(9);

            switch (el.tagName.toLowerCase()) {
                case "td":
                    if(el.className.search(/date-picker-unused|out-of-range/) != -1) {
                        statusText = getTitleTranslation(9);
                    } if(el.className.search(/cd-([0-9]{8})/) != -1) {
                        o.stopTimer();
                        var cellDate = el.className.match(/cd-([0-9]{8})/)[1];

                        o.removeOldFocus();
                        el.id = o.id+"-date-picker-hover";
                        o.setNewFocus();

                        o.date = new Date(+cellDate.substr(0,4),+cellDate.substr(4,2)-1,+cellDate.substr(6,2), 5, 0, 0);
                        if(!o.noToday) {
                            o.disableTodayButton();
                        }

                        statusText = o.getBespokeTitle(+cellDate.substr(0,4),+cellDate.substr(4,2),+cellDate.substr(6,2)) || printFormattedDate(o.date, o.statusFormat, true);
                    }
                    break;
                case "th":
                    if(!o.statusBar) {
                        break;
                    }
                    if(el.className.search(/drag-enabled/) != -1) {
                        statusText = getTitleTranslation(10);
                    } else if(el.className.search(/date-picker-week-header/) != -1) {
                        var txt = el.firstChild ? el.firstChild.nodeValue : "";
                        statusText = txt.search(/^(\d+)$/) != -1 ? getTitleTranslation(7, [txt, txt < 3 && o.date.getMonth() == 11 ? getWeeksInYear(o.date.getFullYear()) + 1 : getWeeksInYear(o.date.getFullYear())]) : getTitleTranslation(9);
                    }
                    break;
                case "span":
                    if(!o.statusBar) {
                        break;
                    }

                    if(el.className.search(/day-([0-6])/) != -1) {
                        var day = el.className.match(/day-([0-6])/)[1];
                        statusText = getTitleTranslation(11, [getDayTranslation(day, false)]);
                    } else if(el.className.search(/(drag-enabled|today-but|prev-(year|month)|next-(year|month))/) != -1 && el.className.search(/disabled/) == -1) {
                        statusText = getTitleTranslation({"drag-enabled":10,"prev-year":2,"prev-month":0,"next-year":3,"next-month":1,"today-but":12}[el.className.match(/(drag-enabled|today-but|prev-(year|month)|next-(year|month))/)[0]]);
                    }

                    break;
                default:
                    statusText = "";
            };
            while(el.parentNode) {
                el = el.parentNode;
                if(el.nodeType == 1 && el.tagName.toLowerCase() == "tr") {
                    if(o.currentTR) {
                        if(el == o.currentTR) {
                            break;
                        }
                        o.currentTR.className = "";
                    }
                    el.className = "dp-row-highlight";
                    o.currentTR = el;
                    break;
                }
            }
            if(o.statusBar && statusText) {
                o.updateStatus(statusText);
            }
        };
        this.clearTimer = function() {
            o.stopTimer();
            o.timerInc      = 800;
            o.yearInc       = 0;
            o.monthInc      = 0;
            o.dayInc        = 0;

            removeEvent(document, "mouseup", o.clearTimer);
            if(o.mouseDownElem != null) {
                removeEvent(o.mouseDownElem, "mouseout",  o.clearTimer);
            }
            o.mouseDownElem = null;
        };

        var o = this;

        this.setDateFromInput();

        if(this.staticPos) {
            this.create();
        } else {
            this.createButton();
        }

        (function() {
            var elemID,
                elem,
                elemCnt = 0;

            for(elemID in o.formElements) {
                elem = document.getElementById(elemID);
                if(elem && elem.tagName && elem.tagName.search(/select|input/i) != -1) {
                    addEvent(elem, "change", o.changeHandler);
                    if(elemCnt == 0 && elem.form) {
                        addEvent(elem.form, "reset", o.reset);
                    }
                    elemCnt++;
                }

                if(!elem || elem.disabled == true) {
                    o.disableDatePicker();
                }
            }
        })();

        // We have fully created the datepicker...
        this.fullCreate = true;
    };
    datePicker.prototype.addButtonEvents = function(but) {
        function buttonEvent (e) {
            e = e || window.event;

            var inpId     = this.id.replace('fd-but-',''),
                dpVisible = isVisible(inpId),
                autoFocus = false,
                kbEvent   = datePickers[inpId].kbEvent;

            if(kbEvent) {
                datePickers[inpId].kbEvent = false;
                return;
            };

            if(e.type == "keydown") {
                datePickers[inpId].kbEvent = true;
                var kc = e.keyCode != null ? e.keyCode : e.charCode;
                if(kc != 13) return true;
                if(dpVisible) {
                    removeClass(this, "date-picker-button-active")
                    hideAll();
                    return stopEvent(e);
                };
                autoFocus = true;
            } else {
                datePickers[inpId].kbEvent = false;
            };

            if(!dpVisible) {
                addClass(this, "date-picker-button-active")
                hideAll(inpId);
                showDatePicker(inpId, autoFocus);
            } else {
                removeClass(this, "date-picker-button-active");
                hideAll();
            };

            return stopEvent(e);
        };

        but.onclick     = buttonEvent;
        but.onkeydown   = buttonEvent;

        if(!buttonTabIndex) {
            setTabIndex(but, -1);
        } else {
            setTabIndex(but, this.bespokeTabIndex);
        };
    };

    datePicker.prototype.createButton = function() {

        if(this.staticPos || document.getElementById("fd-but-" + this.id)) {
                return;
        };

        var inp         = document.getElementById(this.id),
            span        = document.createElement('span'),
            but         = document.createElement('a');

        but.href        = "#" + this.id;
        but.className   = "date-picker-control";
        but.title       = getTitleTranslation(5);
        but.id          = "fd-but-" + this.id;

        span.appendChild(document.createTextNode(nbsp));
        but.appendChild(span);

        span = document.createElement('span');
        span.className = "fd-screen-reader";
        span.appendChild(document.createTextNode(but.title));
        but.appendChild(span);

        // Set the ARIA role to be "button"
        setARIARole(but, "button");

        // Set a "haspopup" ARIA property - should this not be a list if ID's????
        setARIAProperty(but, "haspopup", true);

        if(this.positioned && document.getElementById(this.positioned)) {
            document.getElementById(this.positioned).appendChild(but);
        } else {
            inp.parentNode.insertBefore(but, inp.nextSibling);
        };

        this.addButtonEvents(but);

        but = null;

        this.callback("dombuttoncreate", {id:this.id});
    };
    datePicker.prototype.setBespokeTitles = function(titles) {
        this.bespokeTitles = {};
        this.addBespokeTitles(titles);
    };
    datePicker.prototype.addBespokeTitles = function(titles) {
        for(var dt in titles) {
            if(titles.hasOwnProperty(dt)) {
                this.bespokeTitles[dt] = titles[dt];
            }
        }
    };
    datePicker.prototype.getBespokeTitle = function(y,m,d) {
        var dt,
            dtFull,
            yyyymmdd = y + String(pad(m)) + pad(d);

        // Try the datepickers bespoke titles
        for(dt in this.bespokeTitles) {
            if(this.bespokeTitles.hasOwnProperty(dt)) {
                dtFull = String(dt).replace(/^(\*\*\*\*)/, y).replace(/^(\d\d\d\d)(\*\*)/, "$1"+ pad(m));
                if(dtFull == yyyymmdd) {
                    return this.bespokeTitles[dt];
                };
            };
        };

        // Try the generic bespoke titles
        for(dt in bespokeTitles) {
            if(bespokeTitles.hasOwnProperty(dt)) {
                dtFull = String(dt).replace(/^(\*\*\*\*)/, y).replace(/^(\d\d\d\d)(\*\*)/, "$1"+ pad(m));
                if(dtFull == yyyymmdd) {
                    return bespokeTitles[dt];
                };
            };
        };

        return false;
    };
    datePicker.prototype.returnSelectedDate = function() {
        return this.dateSet;
    };
    datePicker.prototype.setRangeLow = function(range) {
        if(String(range).search(rangeRegExp) == -1) {
            if(debug) {
                throw "Invalid value passed to setRangeLow method: " + range;
            };
            return false;
        };
        this.rangeLow = range;
        if(!this.inUpdate) {
            this.setDateFromInput();
        };
    };
    datePicker.prototype.setRangeHigh = function(range) {
        if(String(range).search(rangeRegExp) == -1) {
            if(debug) {
                throw "Invalid value passed to setRangeHigh method: " + range;
            };
            return false;
        };
        this.rangeHigh = range;
        if(!this.inUpdate) {
            this.setDateFromInput();
        };
    };
    datePicker.prototype.setDisabledDays = function(dayArray) {
        if(!dayArray.length || dayArray.join("").search(/^([0|1]{7})$/) == -1) {
            if(debug) {
                throw "Invalid values located when attempting to call setDisabledDays";
            };
            return false;
        };
        this.disabledDays = dayArray;
        if(!this.inUpdate) {
            this.setDateFromInput();
        };
    };

    datePicker.prototype.setDisabledDates = function(dateObj) {
        this.filterDateList(dateObj, true);
    };
    datePicker.prototype.setEnabledDates = function(dateObj) {
        this.filterDateList(dateObj, false);
    };
    datePicker.prototype.addDisabledDates = function(dateObj) {
        this.addDatesToList(dateObj, true);
    };
    datePicker.prototype.addEnabledDates = function(dateObj) {
        this.addDatesToList(dateObj, false);
    };
    datePicker.prototype.filterDateList = function(dateObj, type) {
        var tmpDates = [];
        for(var i = 0; i < this.dateList.length; i++) {
            if(this.dateList[i].type != type) {
                tmpDates.push(this.dateList[i]);
            };
        };

        this.dateList = tmpDates.concat();
        this.addDatesToList(dateObj, type);
    };
    datePicker.prototype.addDatesToList = function(dateObj, areDisabled) {
        var startD;
        for(startD in dateObj) {
            if(String(startD).search(wcDateRegExp) != -1 && (dateObj[startD] == 1 || String(dateObj[startD]).search(wcDateRegExp) != -1)) {

                if(dateObj[startD] != 1 && Number(String(startD).replace(/^\*\*\*\*/, 2010).replace(/^(\d\d\d\d)(\*\*)/, "$1"+"22")) > Number(String(dateObj[startD]).replace(/^\*\*\*\*/, 2010).replace(/^(\d\d\d\d)(\*\*)/, "$1"+"22"))) {
                    continue;
                };

                this.dateList.push({
                    type:!!(areDisabled),
                    rLow:startD,
                    rHigh:dateObj[startD]
                });
            };
        };

        if(!this.inUpdate) {
            this.setDateFromInput();
        };
    };
    datePicker.prototype.setSelectedDate = function(yyyymmdd) {
        if(String(yyyymmdd).search(wcDateRegExp) == -1) {
            return false;
        };

        var match = yyyymmdd.match(rangeRegExp),
            dt    = new Date(+match[2],+match[3]-1,+match[4], 5, 0, 0);

        if(!dt || isNaN(dt) || !this.canDateBeSelected(dt)) {
            return false;
        };

        this.dateSet = new Date(dt);

        if(!this.inUpdate) {
            this.updateTable();
        };

        this.callback("dateset", this.createCbArgObj());
        this.returnFormattedDate();
    };
    datePicker.prototype.checkSelectedDate = function() {
        if(this.dateSet && !this.canDateBeSelected(this.dateSet)) {
            this.dateSet = null;
        };
        if(!this.inUpdate) {
            this.updateTable();
        };
    };
    datePicker.prototype.addOnFocusEvents = function() {
        if(this.kbEventsAdded || this.noFocus) {
            return;
        };

        addEvent(document, "keypress", this.onkeydown);
        addEvent(document, "mousedown", this.onmousedown);

        /*@cc_on
        @if(@_win32)
        removeEvent(document, "keypress", this.onkeydown);
        addEvent(document, "keydown", this.onkeydown);
        @end
        @*/
        if(window.devicePixelRatio) {
            removeEvent(document, "keypress", this.onkeydown);
            addEvent(document, "keydown", this.onkeydown);
        };
        this.noFocus = false;
        this.kbEventsAdded = true;
    };
    datePicker.prototype.removeOnFocusEvents = function() {

        if(!this.kbEventsAdded) {
            return;
        };

        removeEvent(document, "keypress",  this.onkeydown);
        removeEvent(document, "keydown",   this.onkeydown);
        removeEvent(document, "mousedown", this.onmousedown);

        this.kbEventsAdded = false;
    };
    datePicker.prototype.stopTimer = function() {
        this.timerSet = false;
        window.clearTimeout(this.timer);
    };
    datePicker.prototype.setOpacity = function(op) {
        this.div.style.opacity = op/100;
        this.div.style.filter = 'alpha(opacity=' + op + ')';
        this.opacity = op;
    };
    datePicker.prototype.truePosition = function(element) {
        var pos = this.cumulativeOffset(element);
        if(isOpera) {
                return pos;
        };
        var iebody      = (document.compatMode && document.compatMode != "BackCompat")? document.documentElement : document.body,
            dsocleft    = document.all ? iebody.scrollLeft : window.pageXOffset,
            dsoctop     = document.all ? iebody.scrollTop  : window.pageYOffset,
            posReal     = this.realOffset(element);
        return [pos[0] - posReal[0] + dsocleft, pos[1] - posReal[1] + dsoctop];
    };
    datePicker.prototype.realOffset = function(element) {
        var t = 0, l = 0;
        do {
            t += element.scrollTop  || 0;
            l += element.scrollLeft || 0;
            element = element.parentNode;
        } while(element);
        return [l, t];
    };
    datePicker.prototype.cumulativeOffset = function(element) {
        var t = 0, l = 0;
        do {
            t += element.offsetTop  || 0;
            l += element.offsetLeft || 0;
            element = element.offsetParent;
        } while(element);
        return [l, t];
    };
    datePicker.prototype.outOfRange = function(tmpDate) {

        if(!this.rangeLow && !this.rangeHigh) {
            return false;
        };

        var level = false;

        if(!tmpDate) {
            level   = true;
            tmpDate = this.date;
        };

        var d  = pad(tmpDate.getDate()),
            m  = pad(tmpDate.getMonth() + 1),
            y  = tmpDate.getFullYear(),
            dt = String(y)+String(m)+String(d);

        if(this.rangeLow && +dt < +this.rangeLow) {
            if(!level) {
                return true;
            };
            this.date = new Date(this.rangeLow.substr(0,4), this.rangeLow.substr(4,2)-1, this.rangeLow.substr(6,2), 5, 0, 0);
            return false;
        };
        if(this.rangeHigh && +dt > +this.rangeHigh) {
            if(!level) {
                return true;
            };
            this.date = new Date(this.rangeHigh.substr(0,4), this.rangeHigh.substr(4,2)-1, this.rangeHigh.substr(6,2), 5, 0, 0);
        };
        return false;
    };
    datePicker.prototype.canDateBeSelected = function(tmpDate) {
        if(!tmpDate || isNaN(tmpDate)) {
            return false;
        };

        var d  = pad(tmpDate.getDate()),
            m  = pad(tmpDate.getMonth() + 1),
            y  = tmpDate.getFullYear(),
            dt = y + "" + m + "" + d,
            dd = this.getDateExceptions(y, m),
            wd = tmpDate.getDay() == 0 ? 7 : tmpDate.getDay();

        // If date out of range
        if((this.rangeLow && +dt < +this.rangeLow)
           ||
           (this.rangeHigh && +dt > +this.rangeHigh)
           ||
           // or the date has been explicitly disabled
           ((dt in dd) && dd[dt] == 1)
           ||
           // or the date lies on a disabled weekday and it hasn't been explicitly enabled
           (this.disabledDays[wd-1] && (!(dt in dd) || ((dt in dd) && dd[dt] == 1)))) {
                return false;
        };

        return true;
    };
    datePicker.prototype.updateStatus = function(msg) {
        removeChildNodes(this.statusBar);

        // All this arseing about just for sups in the footer... nice typography and all that...
        if(msg && this.statusFormat.search(/%S/) != -1 && msg.search(/([0-9]{1,2})(st|nd|rd|th)/) != -1) {
            msg = cbSplit(msg.replace(/([0-9]{1,2})(st|nd|rd|th)/, "$1<sup>$2</sup>"), /<sup>|<\/sup>/);
            var dc = document.createDocumentFragment();
            for(var i = 0, nd; nd = msg[i]; i++) {
                if(/^(st|nd|rd|th)$/.test(nd)) {
                    var sup = document.createElement("sup");
                    sup.appendChild(document.createTextNode(nd));
                    dc.appendChild(sup);
                } else {
                    dc.appendChild(document.createTextNode(nd));
                };
            };
            this.statusBar.appendChild(dc);
        } else {
            this.statusBar.appendChild(document.createTextNode(msg ? msg : getTitleTranslation(9)));
        };
    };

    /* So needs rewritten */
    datePicker.prototype.setDateFromInput = function() {
        var origDateSet = this.dateSet,
            m           = false,
            but         = this.staticPos ? false : document.getElementById("fd-but-" + this.id),
            i, dt, elemID, elem, elemFmt, d, y, elemVal, dp, mp, yp, dpt;

        // Reset the internal dateSet variable
        this.dateSet = null;

        // Try and get a year, month and day from the form element values
        for(elemID in this.formElements) {

            elem = document.getElementById(elemID);

            if(!elem) {
                    return false;
            };

            elemVal = String(elem.value);
            elemFmt = this.formElements[elemID];
            dt      = false;

            dp = elemFmt.search(dPartsRegExp) != -1 ? 1 : 0;
            mp = elemFmt.search(mPartsRegExp) != -1 ? 1 : 0;
            yp = elemFmt.search(yPartsRegExp) != -1 ? 1 : 0;

            dpt = dp + mp + yp;

            allFormats = [];
            allFormats.push(elemFmt);

            // Try to assign some default date formats to throw at
            // the (simple) regExp parser.

            // If year, month & day required
            if(dp && mp && yp) {
                // Inject some common formats, placing the easiest
                // to spot at the beginning.
                allFormats = allFormats.concat([
                    "%Y%m%d",
                    "%Y/%m/%d",
                    "%Y/%n/%d",
                    "%Y/%n/%j",
                    "%d/%m/%Y",
                    "%j/%m/%Y",
                    "%j/%n/%Y",
                    "%d/%m/%y",
                    "%d/%M/%Y",
                    "%d/%F/%Y",
                    "%d/%M/%y",
                    "%d/%F/%y",
                    "%d%m%Y",
                    "%j%m%Y",
                    "%d%n%Y",
                    "%j%n%Y",
                    "%d%m%y",
                    "%j%m%y",
                    "%j%n%y"
                    ]);
            } else if(yp) {
                allFormats = allFormats.concat([
                    "%Y",
                    "%y"
                    ]);
            } else if(mp) {
                allFormats = allFormats.concat([
                    "%M",
                    "%F",
                    "%m",
                    "%n"
                    ]);
            } else if(dp) {
                allFormats = allFormats.concat([
                    "%d%",
                    "%j"
                    ]);
            };

            for(i = 0; i < allFormats.length; i++) {
                dt = parseDateString(elemVal, allFormats[i]);

                if(dt) {
                    if(!d && dp && dt.d) {
                        d = dt.d;
                    };
                    if(m === false && mp && dt.m) {
                        m = dt.m;
                    };
                    if(!y && yp && dt.y) {
                        y = dt.y;
                    };
                };

                if(((dp && d) || !dp)
                   &&
                   ((mp && !m === false) || !mp)
                   &&
                   ((yp && y) || !yp)) {
                    break;
                };
            };
        };

        dt = false;

        if(d && !(m === false) && y) {
            if(+d > daysInMonth(+m - 1, +y)) {
                d  = daysInMonth(+m - 1, +y);
                dt = false;
            } else {
                dt = new Date(+y, +m - 1, +d, 5, 0, 0);
            };
        };

        if(but) {
            removeClass(but, "date-picker-dateval");
        };

        if(!dt || isNaN(dt)) {
            var newDate = new Date(y || new Date().getFullYear(), !(m === false) ? m - 1 : new Date().getMonth(), 1, 5, 0, 0);
            this.date = this.cursorDate ? new Date(+this.cursorDate.substr(0,4), +this.cursorDate.substr(4,2) - 1, +this.cursorDate.substr(6,2), 5, 0, 0) : new Date(newDate.getFullYear(), newDate.getMonth(), Math.min(+d || new Date().getDate(), daysInMonth(newDate.getMonth(), newDate.getFullYear())), 5, 0, 0);

            this.outOfRange();
            if(this.fullCreate) {
                this.updateTable();
            };
            return;
        };

        dt.setHours(5);
        this.date = new Date(dt);
        this.outOfRange();

        if(dt.getTime() == this.date.getTime() && this.canDateBeSelected(this.date)) {
            this.dateSet = new Date(this.date);
            if(but) {
                addClass(but, "date-picker-dateval");
            };
        };

        if(this.fullCreate) {
            this.updateTable();
        };

        this.returnFormattedDate(true);
    };

    datePicker.prototype.setSelectIndex = function(elem, indx) {
        for(var opt = elem.options.length-1; opt >= 0; opt--) {
            if(elem.options[opt].value == indx) {
                elem.selectedIndex = opt;
                return;
            };
        };
    };
    datePicker.prototype.returnFormattedDate = function(noFocus) {
        var but = this.staticPos ? false : document.getElementById("fd-but-" + this.id);

        if(!this.dateSet) {
            if(but) {
                removeClass(but, "date-picker-dateval");
            }
            return;
        }

        var d   = pad(this.dateSet.getDate()),
            m   = pad(this.dateSet.getMonth() + 1),
            y   = this.dateSet.getFullYear(),
            el  = false,
            elemID, elem, elemFmt, fmtDate;

        noFocus = !!noFocus;

        for(elemID in this.formElements) {
            elem    = document.getElementById(elemID);

            if(!elem) {
                return;
            }

            if(!el) {
                el = elem;
            }

            elemFmt = this.formElements[elemID];

            fmtDate = printFormattedDate(this.dateSet, elemFmt, returnLocaleDate);
            if(elem.tagName.toLowerCase() == "input") {
                elem.value = fmtDate;
            } else {
                this.setSelectIndex(elem, fmtDate);
            }
        }

        if(this.staticPos) {
            this.noFocus = true;
            this.updateTable();
            this.noFocus = false;
        } else if(but) {
            addClass(but, "date-picker-dateval");
        }

        if(this.fullCreate) {
            if(el.type && el.type != "hidden" && !noFocus) {
                try{
                    if(!Mobile) {
                        el.focus();
                    }
                } catch(err) {};
            }
        }

		if(!noFocus) {
            this.callback("datereturned", this.createCbArgObj());
        }
    };
    datePicker.prototype.disableDatePicker = function() {
        if(this.disabled) {
            return;
        }

        if(this.staticPos) {
            this.removeOnFocusEvents();
            this.removeOldFocus();
            this.noFocus = true;
            addClass(this.div, "date-picker-disabled")
            this.table.onmouseover = this.table.onclick = this.table.onmouseout = this.table.onmousedown = null;
            removeEvent(document, "mousedown", this.onmousedown);
            removeEvent(document, "mouseup",   this.clearTimer);
        } else {
            if(this.visible) {
                this.hide();
            }
            var but = document.getElementById("fd-but-" + this.id);
            if(but) {
                addClass(but, "date-picker-control-disabled");
                // Set a "disabled" ARIA state
                setARIAProperty(but, "disabled", true);
                but.onkeydown = but.onclick = function() {
                    return false;
                };
                setTabIndex(but, -1);
            }
        }

        clearTimeout(this.timer);
        this.disabled = true;
    };
    datePicker.prototype.enableDatePicker = function() {
        if(!this.disabled) {
            return;
        }

        if(this.staticPos) {
            this.removeOldFocus();

            // Reset the cursor to the selected date
            if(this.dateSet != null) {
                this.date = this.dateSet;
            };
            this.noFocus = true;
            this.updateTable();
            removeClass(this.div, "date-picker-disabled");
            this.disabled = false;
            this.table.onmouseover = this.onmouseover;
            this.table.onmouseout  = this.onmouseout;
            this.table.onclick     = this.onclick;
            this.table.onmousedown = this.onmousedown;
        } else {
            var but = document.getElementById("fd-but-" + this.id);
            if(but) {
                removeClass(but, "date-picker-control-disabled");
                // Reset the "disabled" ARIA state
                setARIAProperty(but, "disabled", false);
                this.addButtonEvents(but);
            }
        }

        this.disabled = false;
    };
    datePicker.prototype.disableTodayButton = function() {
        var today = new Date();
        removeClass(this.butToday, "fd-disabled");
        if(this.outOfRange(today)
           ||
           (this.date.getDate() == today.getDate()
            &&
            this.date.getMonth() == today.getMonth()
            &&
            this.date.getFullYear() == today.getFullYear())
            ) {
            addClass(this.butToday, "fd-disabled");
        }
    };
    datePicker.prototype.updateTableHeaders = function() {
        var colspanTotal = this.showWeeks ? 8 : 7,
            colOffset    = this.showWeeks ? 1 : 0,
            d, but;

        for(var col = colOffset; col < colspanTotal; col++ ) {
            d = (this.firstDayOfWeek + (col - colOffset)) % 7;
            this.ths[col].title = getDayTranslation(d, false);

            if(col > colOffset) {
                but = this.ths[col].getElementsByTagName("span")[0];
                removeChildNodes(but);

                but.appendChild(document.createTextNode(getDayTranslation(d, true)));
                but.title = this.ths[col].title;
                but = null;
            } else {
                removeChildNodes(this.ths[col]);
                this.ths[col].appendChild(document.createTextNode(getDayTranslation(d, true)));
            }

            removeClass(this.ths[col], "date-picker-highlight");
            if(this.highlightDays[d]) {
                addClass(this.ths[col], "date-picker-highlight");
            }
        }

        if(this.created) {
            this.updateTable();
        }
    };
    datePicker.prototype.callback = function(type, args) {
        if(!type || !(type in this.callbacks)) {
            return false;
        }

        var ret = false,
            func;

        for(func = 0; func < this.callbacks[type].length; func++) {
            ret = this.callbacks[type][func](args || this.id);
        }

        return ret;
    };
    datePicker.prototype.showHideButtons = function(tmpDate) {
        if(!this.butPrevYear) {
            return;
        }

        var tdm = tmpDate.getMonth(),
            tdy = tmpDate.getFullYear();

        if(this.outOfRange(new Date((tdy - 1), tdm, daysInMonth(+tdm, tdy-1), 5, 0, 0))) {
            addClass(this.butPrevYear, "fd-disabled");
            if(this.yearInc == -1) {
                this.stopTimer();
            }
        } else {
            removeClass(this.butPrevYear, "fd-disabled");
        };

        if(this.outOfRange(new Date(tdy, (+tdm - 1), daysInMonth(+tdm-1, tdy), 5, 0, 0))) {
            addClass(this.butPrevMonth, "fd-disabled");
            if(this.monthInc == -1) {
                this.stopTimer();
            }
        } else {
            removeClass(this.butPrevMonth, "fd-disabled");
        }

        if(this.outOfRange(new Date((tdy + 1), +tdm, 1, 5, 0, 0))) {
            addClass(this.butNextYear, "fd-disabled");
            if(this.yearInc == 1) {
                this.stopTimer();
            }
        } else {
            removeClass(this.butNextYear, "fd-disabled");
        }

        if(this.outOfRange(new Date(tdy, +tdm + 1, 1, 5, 0, 0))) {
            addClass(this.butNextMonth, "fd-disabled");
            if(this.monthInc == 1) {
                this.stopTimer();
            }
        } else {
            removeClass(this.butNextMonth, "fd-disabled");
        }
    };
    var localeDefaults = {
        fullMonths:["January","February","March","April","May","June","July","August","September","October","November","December"],
        monthAbbrs:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
        fullDays:  ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
        dayAbbrs:  ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],
        titles:    ["Previous month","Next month","Previous year","Next year", "Today", "Show Calendar", "wk", "Week [[%0%]] of [[%1%]]", "Week", "Select a date", "Click \u0026 Drag to move", "Display \u201C[[%0%]]\u201D first", "Go to Today\u2019s date", "Disabled date :"],
        rtl:       false,
        firstDayOfWeek:0,
        imported:  false
    };
    var joinNodeLists = function() {
        if(!arguments.length) {
            return [];
        };
        var nodeList = [];
        for (var i = 0; i < arguments.length; i++) {
            for (var j = 0, item; item = arguments[i][j]; j++) {
                nodeList[nodeList.length] = item;
            }
        }
        return nodeList;
    };
    var cleanUp = function() {
        var dp, fe;
        for(dp in datePickers) {
            for(fe in datePickers[dp].formElements) {
                if(!document.getElementById(fe)) {
                    datePickers[dp].destroy();
                    datePickers[dp] = null;
                    delete datePickers[dp];
                    break;
                }
            }
        }
    };
    var hideAll = function(exception) {
        var dp;
        for(dp in datePickers) {
            if(!datePickers[dp].created || (exception && exception == datePickers[dp].id)) {
                continue;
            };
            datePickers[dp].hide();
        };
    };
    var hideDatePicker = function(inpID) {
        if(inpID in datePickers) {
            if(!datePickers[inpID].created || datePickers[inpID].staticPos) {
                return;
            }
            datePickers[inpID].hide();
        }
    };
    var showDatePicker = function(inpID, autoFocus) {
        if(!(inpID in datePickers)) {
            return false;
        }

        datePickers[inpID].clickActivated = !!!autoFocus;
        datePickers[inpID].show(autoFocus);
        return true;
    };
    var destroy = function(e) {
        e = e || window.event;

        // Don't remove datepickers if it's a pagehide/pagecache event (webkit et al)
        if(e.persisted) {
            return;
        }

        for(dp in datePickers) {
            datePickers[dp].destroy();
            datePickers[dp] = null;
            delete datePickers[dp];
        }
        datePickers = null;

        removeEvent(window, 'unload', datePickerController.destroy);
    };
    var destroySingleDatePicker = function(id) {
        if(id && (id in datePickers)) {
            datePickers[id].destroy();
            datePickers[id] = null;
            delete datePickers[id];
        }
    };
    var getTitleTranslation = function(num, replacements) {
        replacements = replacements || [];
        if(localeImport.titles.length > num) {
             var txt = localeImport.titles[num];
             if(replacements && replacements.length) {
                for(var i = 0; i < replacements.length; i++) {
                    txt = txt.replace("[[%" + i + "%]]", replacements[i]);
                }
             }
             return txt.replace(/[[%(\d)%]]/g,"");
        }
        return "";
    };
    var getDayTranslation = function(day, abbreviation) {
        var titles = localeImport[abbreviation ? "dayAbbrs" : "fullDays"];
        return titles.length && titles.length > day ? titles[day] : "";
    };
    var getMonthTranslation = function(month, abbreviation) {
        var titles = localeImport[abbreviation ? "monthAbbrs" : "fullMonths"];
        return titles.length && titles.length > month ? titles[month] : "";
    };
    var daysInMonth = function(nMonth, nYear) {
        nMonth = (nMonth + 12) % 12;
        return (((0 == (nYear%4)) && ((0 != (nYear%100)) || (0 == (nYear%400)))) && nMonth == 1) ? 29: [31,28,31,30,31,30,31,31,30,31,30,31][nMonth];
    };

    var getWeeksInYear = function(Y) {
        if(Y in weeksInYearCache) {
            return weeksInYearCache[Y];
        }

        var X1 = new Date(Y, 0, 4),
            X2 = new Date(Y, 11, 28);

        X1.setDate(X1.getDate() - (6 + X1.getDay()) % 7);
        X2.setDate(X2.getDate() + (7 - X2.getDay()) % 7);

        weeksInYearCache[Y] = Math.round((X2 - X1) / 604800000);

        return weeksInYearCache[Y];
    };

    var getWeekNumber = function(y,m,d) {
        var d   = new Date(y, m, d, 0, 0, 0),
            DoW = d.getDay(),
            ms;

        d.setDate(d.getDate() - (DoW + 6) % 7 + 3);

        ms = d.valueOf();

        d.setMonth(0);
        d.setDate(4);

        return Math.round((ms - d.valueOf()) / (7 * 864e5)) + 1;
    };

    var printFormattedDate = function(date, fmt, useImportedLocale) {
        if(!date || isNaN(date)) {
            return fmt;
        }

        var d           = date.getDate(),
            D           = date.getDay(),
            m           = date.getMonth(),
            y           = date.getFullYear(),
            locale      = useImportedLocale ? localeImport : localeDefaults,
            fmtParts    = String(fmt).split(formatSplitRegExp),
            fmtParts    = cbSplit(fmt, formatSplitRegExp),
            fmtNewParts = [],
            flags       = {
                        "d":pad(d),
                        "D":locale.dayAbbrs[D == 0 ? 6 : D - 1],
                        "l":locale.fullDays[D == 0 ? 6 : D - 1],
                        "j":d,
                        "N":D == 0 ? 7 : D,
                        "w":D,
                        "W":getWeekNumber(y,m,d),
                        "M":locale.monthAbbrs[m],
                        "F":locale.fullMonths[m],
                        "m":pad(m + 1),
                        "n":m + 1,
                        "t":daysInMonth(m, y),
                        "y":String(y).substr(2,2),
                        "Y":y,
                        "S":["th", "st", "nd", "rd"][d % 10 > 3 ? 0 : (d % 100 - d % 10 != 10) * d % 10]
                        },
            len         = fmtParts.length,
            currFlag, f;


        for(f = 0; f < len; f++) {
            currFlag = fmtParts[f];
            fmtNewParts.push(currFlag in flags ? flags[currFlag] : currFlag);
        }

        return fmtNewParts.join("");
    };
    var parseDateString = function(str, fmt) {
        var d     = false,
            m     = false,
            y     = false,
            dp    = fmt.search(dPartsRegExp) != -1 ? 1 : 0,
            mp    = fmt.search(mPartsRegExp) != -1 ? 1 : 0,
            yp    = fmt.search(yPartsRegExp) != -1 ? 1 : 0,
            now   = new Date(),
            parts = cbSplit(fmt, formatSplitRegExp),
            str   = "" + str,
            len   = parts.length,
            pt, part;

        loopLabel:
        for(pt = 0; pt < len; pt++) {
            part = parts[pt];

            if(part === "") {
                continue loopLabel;
            };

            if(str.length == 0) {
                break;
            }

            switch(part) {
                // Dividers - be easy on them all i.e. accept them all when parsing...
                case "/":
                case ".":
                case " ":
                case "-":
                case ",":
                case ":":
                    str = str.substr(1);
                    break;
                // DAY
                case "d":
                    // Day of the month, 2 digits with leading zeros (01 - 31)
                    if(str.search(/^(3[01]|[12][0-9]|0[1-9])/) != -1) {
                        d = str.substr(0,2);
                        str = str.substr(2);
                        break;
                    } else {
                        return false;
                    }
                case "j": // Day of the month without leading zeros (1 - 31)
                    if(str.search(/^(3[01]|[12][0-9]|[1-9])/) != -1) {
                        d = +str.match(/^(3[01]|[12][0-9]|[1-9])/)[0];
                        str = str.substr(str.match(/^(3[01]|[12][0-9]|[1-9])/)[0].length);
                        break;
                    } else {
                        return false;
                    }
                case "D": // A textual representation of a day, three letters (Mon - Sun)
                case "l": // A full textual representation of the day of the week (Monday - Sunday)
                          // Accept English & imported locales and both modifiers
                    l = localeDefaults.fullDays.concat(localeDefaults.dayAbbrs);
                    if(localeImport.imported) {
                        l = l.concat(localeImport.fullDays).concat(localeImport.dayAbbrs);
                    }

                    for(var i = 0; i < l.length; i++) {
                        if(new RegExp("^" + l[i], "i").test(str)) {
                            str = str.substr(l[i].length);
                            continue loopLabel;
                        }
                    }

                    break;
                case "N": // ISO-8601 numeric representation of the day of the week (added in PHP 5.1.0) 1 (for Monday) through 7 (for Sunday)
                case "w": // Numeric representation of the day of the week 0 (for Sunday) through 6 (for Saturday)
                    if(str.search(part == "N" ? /^([1-7])/ : /^([0-6])/) != -1) {
                        str = str.substr(1);
                    };
                    break;
                case "S": // English ordinal suffix for the day of the month, 2 characters: st, nd, rd or th
                    if(str.search(/^(st|nd|rd|th)/i) != -1) {
                        str = str.substr(2);
                    }
                    break;
                // WEEK
                case "W": // ISO-8601 week number of year, weeks starting on Monday (added in PHP 4.1.0): 1 - 53
                    if(str.search(/^([1-9]|[1234[0-9]|5[0-3])/) != -1) {
                        str = str.substr(str.match(/^([1-9]|[1234[0-9]|5[0-3])/)[0].length);
                    }
                    break;
                // MONTH
                case "M": // A short textual representation of a month, three letters
                case "F": // A full textual representation of a month, such as January or March
                          // Accept English & imported locales and both modifiers
                    l = localeDefaults.fullMonths.concat(localeDefaults.monthAbbrs);
                    if(localeImport.imported) {
                        l = l.concat(localeImport.fullMonths).concat(localeImport.monthAbbrs);
                    }
                    for(var i = 0; i < l.length; i++) {
                        if(str.search(new RegExp("^" + l[i],"i")) != -1) {
                            str = str.substr(l[i].length);
                            m = ((i + 12) % 12) + 1;
                            continue loopLabel;
                        }
                    }
                    return false;
                case "m": // Numeric representation of a month, with leading zeros
                    l = /^(1[012]|0[1-9])/;
                    if(str.search(l) != -1) {
                        m = +str.substr(0, 2);
                        str = str.substr(2);
                        break;
                    } else {
                        return false;
                    }
                case "n": // Numeric representation of a month, without leading zeros
                          // Accept either when parsing
                    l = /^(1[012]|[1-9])/;
                    if(str.search(l) != -1) {
                        m = +str.match(l)[0];
                        str = str.substr(str.match(l)[0].length);
                        break;
                    } else {
                        return false;
                    }
                case "t": // Number of days in the given month: 28 through 31
                    if(str.search(/2[89]|3[01]/) != -1) {
                        str = str.substr(2);
                        break;
                    } else {
                        return false;
                    }
                // YEAR

                case "Y": // A full numeric representation of a year, 4 digits
                    if(str.search(/^(\d{4})/) != -1) {
                        y = str.substr(0,4);
                        str = str.substr(4);
                        break;
                    } else {
                        return false;
                    }
                case "y": // A two digit representation of a year
                    if(str.search(/^(0[0-9]|[1-9][0-9])/) != -1) {
                        y = str.substr(0,2);
                        y = +y < 50 ? '20' + String(y) : '19' + String(y);
                        str = str.substr(2);
                        break;
                    } else {
                        return false;
                    }
                default:
                   str = str.substr(part.length);
            }
        }

        if((dp && d === false) || (mp && m === false) || (yp && y === false)) {
            return false;
        }

        if(dp && mp && yp && +d > daysInMonth(+m - 1, +y)) {
            return false;
        }

        return {
            "d":dp ? +d : false,
            "m":mp ? +m : false,
            "y":yp ? +y : false
            };
    };

    var findLabelForElement = function(element) {
        var label;
        if(element.parentNode && element.parentNode.tagName.toLowerCase() == "label") {
            label = element.parentNode;
        } else {
            var labelList = document.getElementsByTagName('label');
            // loop through label array attempting to match each 'for' attribute to the id of the current element
            for(var lbl = 0; lbl < labelList.length; lbl++) {
                // Internet Explorer requires the htmlFor test
                if((labelList[lbl]['htmlFor'] && labelList[lbl]['htmlFor'] == element.id) || (labelList[lbl].getAttribute('for') == element.id)) {
                    label = labelList[lbl];
                    break;
                };
            };
        };

        if(label && !label.id && element.id) {
            label.id = element.id + "_label";
        };

        return label;
    };
    var updateLanguage = function() {
        if(typeof(window.fdLocale) == "object" ) {
            localeImport = {
                titles          : fdLocale.titles,
                fullMonths      : fdLocale.fullMonths,
                monthAbbrs      : fdLocale.monthAbbrs,
                fullDays        : fdLocale.fullDays,
                dayAbbrs        : fdLocale.dayAbbrs,
                firstDayOfWeek  : ("firstDayOfWeek" in fdLocale) ? fdLocale.firstDayOfWeek : 0,
                rtl             : ("rtl" in fdLocale) ? !!(fdLocale.rtl) : false,
                imported        : true
            };
        } else if(!localeImport) {
            localeImport = localeDefaults;
        };
    };
    var loadLanguage = function() {
        updateLanguage();
        for(dp in datePickers) {
            if(!datePickers[dp].created) {
                continue;
            };
            datePickers[dp].updateTable();
        };
    };
    var checkElem = function(elem) {
        return !(!elem || !elem.tagName || !((elem.tagName.toLowerCase() == "input" && (elem.type == "text" || elem.type == "hidden")) || elem.tagName.toLowerCase() == "select"));
    };
    var addDatePicker = function(options) {
        updateLanguage();

        if(!options.formElements) {
            if(debug) {
                throw "No form elements stipulated within initialisation parameters";
            };
            return;
        };

        options.id            = (options.id && (options.id in options.formElements)) ? options.id : "";
        options.enabledDates  = false;
        options.disabledDates = false;

        var partsFound  = {d:0,m:0,y:0},
            cursorDate  = false,
            myMin       = 0,
            myMax       = 0,
            fmt,
            opts,
            dtPartStr,
            elemID,
            elem;

        for(elemID in options.formElements) {
            elem = document.getElementById(elemID);

            if(!checkElem(elem)) {
                if(debug) {
                    throw "Element '" + elemID + "' is of the wrong type or does not exist within the DOM";
                };
                return false;
            };

            if(!(options.formElements[elemID].match(formatTestRegExp))) {
                if(debug) {
                    throw "Element '" + elemID + "' has a date format that does not contain either a day (d|j), month (m|F|n) or year (y|Y) part: " + options.formElements[elemID];
                };
                return false;
            };

            if(!options.id) {
                options.id = elemID;
            };

            options.formElements[elemID].defaultVal = elem.tagName == "select" ? elem.selectedIndex || 0 : elem.defaultValue;

            fmt             = {
                    "value":options.formElements[elemID]
            };

            fmt.d = fmt.value.search(dPartsRegExp) != -1;
            fmt.m = fmt.value.search(mPartsRegExp) != -1;
            fmt.y = fmt.value.search(yPartsRegExp) != -1;

            if(fmt.d) {
                partsFound.d++;
            };
            if(fmt.m) {
                partsFound.m++;
            };
            if(fmt.y) {
                partsFound.y++;
            };

            if(elem.tagName.toLowerCase() == "select") {
                // If we have a selectList, then try to parse the higher and lower limits
                var selOptions = elem.options;

                // Check the yyyymmdd
                if(fmt.d && fmt.m && fmt.y) {
                    cursorDate = false;

                    // Dynamically calculate the available "enabled" dates
                    options.enabledDates = {};
                    options.disabledDates = {};

                    for(i = 0; i < selOptions.length; i++) {
                        dt = parseDateString(selOptions[i].value, fmt.value);

                        if(dt && dt.y && !(dt.m === false) && dt.d) {

                            dtPartStr = dt.y + "" + pad(dt.m) + pad(dt.d);
                            if(!cursorDate) {
                                cursorDate = dtPartStr;
                            };

                            options.enabledDates[dtPartStr] = 1;

                            if(!myMin || +dtPartStr < +myMin) {
                                myMin = dtPartStr;
                            };

                            if(!myMax || +dtPartStr > +myMax) {
                                myMax = dtPartStr;
                            };
                        };
                    };

                    // Automatically set cursor to first available date (if no bespoke cursorDate was set);
                    if(!options.cursorDate && cursorDate) {
                        options.cursorDate = cursorDate;
                    };

                    options.disabledDates[myMin] = myMax;

                } else if(fmt.m && fmt.y) {

                    for(i = 0; i < selOptions.length; i++) {
                        dt = parseDateString(selOptions[i].value, fmt.value);
                        if(dt.y && !(dt.m === false)) {
                            dtPartStr = dt.y + "" + pad(dt.m);

                            if(!myMin || +dtPartStr < +myMin) {
                                myMin = dtPartStr;
                            };

                            if(!myMax || +dtPartStr > +myMax) {
                                myMax = dtPartStr;
                            };
                        };
                    };

                    // Round the min & max values to be used as rangeLow & rangeHigh
                    myMin += "" + "01";
                    myMax += "" + daysInMonth(+myMax.substr(4,2) - 1, +myMax.substr(0,4));

                } else if(fmt.y) {
                    for(i = 0; i < selOptions.length; i++) {
                        dt = parseDateString(selOptions[i].value, fmt.value);
                        if(dt.y) {
                            if(!myMin || +dt.y < +myMin) {
                                myMin = dt.y;
                            };

                            if(!myMax || +dt.y > +myMax) {
                                myMax = dt.y;
                            };
                        };
                    };

                    // Round the min & max values to be used as rangeLow & rangeHigh
                    myMin += "" + "0101";
                    myMax += "" + "1231";
                };
            };
        };

        if(!(partsFound.d == 1 && partsFound.m == 1 && partsFound.y == 1)) {
            if(debug) {
                throw "Could not find all of the required date parts within the date format for element: " + elem.id;
            };
            return false;
        };

        if(myMin && (!options.rangeLow  || (+options.rangeLow < +myMin))) {
            options.rangeLow = myMin;
        };
        if(myMax && (!options.rangeHigh || (+options.rangeHigh > +myMin))) {
            options.rangeHigh = myMax;
        };

        opts = {
            formElements:options.formElements,
            // Form element id
            id:options.id,
            // Non popup datepicker required
            staticPos:!!(options.staticPos),
            // Position static datepicker or popup datepicker's button
            positioned:options.positioned && document.getElementById(options.positioned) ? options.positioned : "",
            // Ranges stipulated in YYYYMMDD format
            rangeLow:options.rangeLow && String(options.rangeLow).search(rangeRegExp) != -1 ? options.rangeLow : "",
            rangeHigh:options.rangeHigh && String(options.rangeHigh).search(rangeRegExp) != -1 ? options.rangeHigh : "",
            // Status bar format
            statusFormat:options.statusFormat || statusFormat,
            // No fade in/out effect
            noFadeEffect:!!(options.staticPos) ? true : !!(options.noFadeEffect),
            // No drag functionality
            dragDisabled:nodrag || !!(options.staticPos) ? true : !!(options.dragDisabled),
            // Bespoke tabindex for this datePicker (or its activation button)
            bespokeTabIndex:options.bespokeTabindex && typeof options.bespokeTabindex == 'number' ? parseInt(options.bespokeTabindex, 10) : 0,
            // Bespoke titles
            bespokeTitles:options.bespokeTitles || (bespokeTitles || {}),
            // Final opacity
            finalOpacity:options.finalOpacity && typeof options.finalOpacity == 'number' && (options.finalOpacity > 20 && options.finalOpacity <= 100) ? parseInt(+options.finalOpacity, 10) : (!!(options.staticPos) ? 100 : finalOpacity),
            // Do we hide the form elements on datepicker creation
            hideInput:!!(options.hideInput),
            // Do we hide the "today" button
            noToday:!!(options.noTodayButton),
            // Do we show week numbers
            showWeeks:!!(options.showWeeks),
            // Do we fill the entire grid with dates
            fillGrid:!!(options.fillGrid),
            // Do we constrain selection of dates outside the current month
            constrainSelection:"constrainSelection" in options ? !!(options.constrainSelection) : true,
            // The date to set the initial cursor to
            cursorDate:options.cursorDate && String(options.cursorDate).search(rangeRegExp) != -1 ? options.cursorDate : "",
            // Locate label to set the ARIA labelled-by property
            labelledBy:findLabelForElement(elem),
            // Have we been passed a describedBy to set the ARIA decribed-by property...
            describedBy:(options.describedBy && document.getElementById(options.describedBy)) ? options.describedBy : describedBy && document.getElementById(describedBy) ? describedBy : "",
            // Callback functions
            callbacks:options.callbackFunctions ? options.callbackFunctions : {},
            // Days of the week to highlight (normally the weekend)
            highlightDays:options.highlightDays && options.highlightDays.length && options.highlightDays.length == 7 ? options.highlightDays : [0,0,0,0,0,1,1],
            // Days of the week to disable
            disabledDays:options.disabledDays && options.disabledDays.length && options.disabledDays.length == 7 ? options.disabledDays : [0,0,0,0,0,0,0],
            // A bespoke class to give the datepicker
            bespokeClass:options.bespokeClass ? " " + options.bespokeClass : ""
        };

        datePickers[options.id] = new datePicker(opts);

        if("disabledDates" in options && !(options.disabledDates === false)) {
            datePickers[options.id].setDisabledDates(options.disabledDates)
        };

        if("enabledDates" in options && !(options.enabledDates === false)) {
            datePickers[options.id].setEnabledDates(options.enabledDates)
        };

        datePickers[options.id].callback("create", datePickers[options.id].createCbArgObj());
    };

    // Used by the button to dictate whether to open or close the datePicker
    var isVisible = function(id) {
        return (!id || !(id in datePickers)) ? false : datePickers[id].visible;
    };

    var updateStatic = function() {
        var dp;
        for(dp in datePickers) {
            if(datePickers.hasOwnProperty(dp)) {
                datePickers[dp].changeHandler();
            };
        };
    };

    addEvent(window, 'unload', destroy);
    addEvent(window, "load", function() { setTimeout(updateStatic, 0); });

    // Add oldie class if needed for IE < 9
    /*@cc_on
    @if (@_jscript_version < 9)
            addClass(document.documentElement, "oldie");
    @end
    @*/

    return {
        // General event functions...
        addEvent:               function(obj, type, fn) { return addEvent(obj, type, fn); },
        removeEvent:            function(obj, type, fn) { return removeEvent(obj, type, fn); },
        stopEvent:              function(e) { return stopEvent(e); },
        // Show a single popup datepicker
        show:                   function(inpID) { return showDatePicker(inpID, false); },
        // Hide a popup datepicker
        hide:                   function(inpID) { return hideDatePicker(inpID); },
        // Create a new datepicker
        createDatePicker:       function(options) { addDatePicker(options); },
        // Destroy a datepicker (remove events and DOM nodes)
        destroyDatePicker:      function(inpID) { destroySingleDatePicker(inpID); },
        // Check datePicker form elements exist, if not, destroy the datepicker
        cleanUp:                function() { cleanUp(); },
        // Pretty print a date object according to the format passed in
        printFormattedDate:     function(dt, fmt, useImportedLocale) { return printFormattedDate(dt, fmt, useImportedLocale); },
        // Update the internal date using the form element value
        setDateFromInput:       function(inpID) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].setDateFromInput(); },
        // Set low and high date ranges
        setRangeLow:            function(inpID, yyyymmdd) { if(!inpID || !(inpID in datePickers)) { return false; }; datePickers[inpID].setRangeLow(dateToYYYYMMDD(yyyymmdd)); },
        setRangeHigh:           function(inpID, yyyymmdd) { if(!inpID || !(inpID in datePickers)) { return false; }; datePickers[inpID].setRangeHigh(dateToYYYYMMDD(yyyymmdd)); },
        // Set bespoke titles for a datepicker instance
        setBespokeTitles:       function(inpID, titles) {if(!inpID || !(inpID in datePickers)) { return false; }; datePickers[inpID].setBespokeTitles(titles); },
        // Add bespoke titles for a datepicker instance
        addBespokeTitles:       function(inpID, titles) {if(!inpID || !(inpID in datePickers)) { return false; }; datePickers[inpID].addBespokeTitles(titles); },
        // Attempt to parse a valid date from a date string using the passed in format
        parseDateString:        function(str, format) { return parseDateString(str, format); },
        // Change global configuration parameters
        setGlobalOptions:       function(json) { affectJSON(json); },
        // Forces the datepickers "selected" date
        setSelectedDate:        function(inpID, yyyymmdd) { if(!inpID || !(inpID in datePickers)) { return false; }; datePickers[inpID].setSelectedDate(dateToYYYYMMDD(yyyymmdd)); },
        // Is the date valid for selection i.e. not outside ranges etc
        dateValidForSelection:  function(inpID, dt) { if(!inpID || !(inpID in datePickers)) return false; return datePickers[inpID].canDateBeSelected(dt); },
        // Add disabled and enabled dates
        addDisabledDates:       function(inpID, dts) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].addDisabledDates(dts); },
        setDisabledDates:       function(inpID, dts) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].setDisabledDates(dts); },
        addEnabledDates:        function(inpID, dts) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].addEnabledDates(dts); },
        setEnabledDates:        function(inpID, dts) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].setEnabledDates(dts); },
        // Disable and enable the datepicker
        disable:                function(inpID) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].disableDatePicker(); },
        enable:                 function(inpID) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].enableDatePicker(); },
        // Set the cursor date
        setCursorDate:          function(inpID, yyyymmdd) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].setCursorDate(dateToYYYYMMDD(yyyymmdd)); },
        // Whats the currently selected date
        getSelectedDate:        function(inpID) { return (!inpID || !(inpID in datePickers)) ? false : datePickers[inpID].returnSelectedDate(); },
        // Attempt to update the language (causes a redraw of all datepickers on the page)
        loadLanguage:           function() { loadLanguage(); },
        // Set the debug level i.e. throw errors or fail silently
        setDebug:               function(dbg) { debug = !!(dbg); },
        // Converts Date Object to a YYYYMMDD formatted String
        dateToYYYYMMDDStr:      function(dt) { return dateToYYYYMMDD(dt); },

        // Métodos de extensión de fitbank
        reposition:             function(inpID) { if(!inpID || !(inpID in datePickers)) return false; datePickers[inpID].reposition(); return true; }
    };
})();


}

modularjs.loaded["lib.datepicker.datepicker"] = true;



if (!modularjs.loaded["lib.simpledateformat"]) {
/**
 * Copyright 2007 Tim Down.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * simpledateformat.js
 *
 * A faithful JavaScript implementation of Java's SimpleDateFormat's format
 * method. All pattern layouts present in the Java implementation are
 * implemented here except for z, the text version of the date's time zone.
 *
 * Thanks to Ash Searle (http://hexmen.com/blog/) for his fix to my
 * misinterpretation of pattern letters h and k.
 *
 * See the official Sun documentation for the Java version:
 * http://java.sun.com/j2se/1.5.0/docs/api/java/text/SimpleDateFormat.html
 *
 * Author: Tim Down <tim@timdown.co.uk>
 * Last modified: 6/2/2007
 * Website: http://www.timdown.co.uk/code/simpledateformat.php
 */

/* ------------------------------------------------------------------------- */

var SimpleDateFormat;

(function() {
	function isUndefined(obj) {
		return typeof obj == "undefined";
	}

	var regex = /('[^']*')|(G+|y+|M+|w+|W+|D+|d+|F+|E+|a+|H+|k+|K+|h+|m+|s+|S+|Z+)|([a-zA-Z]+)|([^a-zA-Z']+)/;
    var TEXT2 = 0, TEXT3 = 1, NUMBER = 2, YEAR = 3, MONTH = 4, TIMEZONE = 5;
	var types = {
		G : TEXT2,
		y : YEAR,
		M : MONTH,
		w : NUMBER,
		W : NUMBER,
		D : NUMBER,
		d : NUMBER,
		F : NUMBER,
		E : TEXT3,
		a : TEXT2,
		H : NUMBER,
		k : NUMBER,
		K : NUMBER,
		h : NUMBER,
		m : NUMBER,
		s : NUMBER,
		S : NUMBER,
		Z : TIMEZONE
	};
	var ONE_DAY = 24 * 60 * 60 * 1000;
	var ONE_WEEK = 7 * ONE_DAY;
	var DEFAULT_MINIMAL_DAYS_IN_FIRST_WEEK = 1;

	var newDateAtMidnight = function(year, month, day) {
		var d = new Date(year, month, day, 0, 0, 0);
		d.setMilliseconds(0);
		return d;
	}

	Date.prototype.getDifference = function(date) {
		return this.getTime() - date.getTime();
	};

	Date.prototype.isBefore = function(d) {
		return this.getTime() < d.getTime();
	};

	Date.prototype.getUTCTime = function() {
		return Date.UTC(this.getFullYear(), this.getMonth(), this.getDate(), this.getHours(), this.getMinutes(),
				this.getSeconds(), this.getMilliseconds());
	};

	Date.prototype.getTimeSince = function(d) {
		return this.getUTCTime() - d.getUTCTime();
	};

	Date.prototype.getPreviousSunday = function() {
		// Using midday avoids any possibility of DST messing things up
		var midday = new Date(this.getFullYear(), this.getMonth(), this.getDate(), 12, 0, 0);
		var previousSunday = new Date(midday.getTime() - this.getDay() * ONE_DAY);
		return newDateAtMidnight(previousSunday.getFullYear(), previousSunday.getMonth(),
				previousSunday.getDate());
	}

	Date.prototype.getWeekInYear = function(minimalDaysInFirstWeek) {
		if (isUndefined(this.minimalDaysInFirstWeek)) {
			minimalDaysInFirstWeek = DEFAULT_MINIMAL_DAYS_IN_FIRST_WEEK;
		}
		var previousSunday = this.getPreviousSunday();
		var startOfYear = newDateAtMidnight(this.getFullYear(), 0, 1);
		var numberOfSundays = previousSunday.isBefore(startOfYear) ?
			0 : 1 + Math.floor(previousSunday.getTimeSince(startOfYear) / ONE_WEEK);
		var numberOfDaysInFirstWeek =  7 - startOfYear.getDay();
		var weekInYear = numberOfSundays;
		if (numberOfDaysInFirstWeek < minimalDaysInFirstWeek) {
			weekInYear--;
		}
		return weekInYear;
	};

	Date.prototype.getWeekInMonth = function(minimalDaysInFirstWeek) {
		if (isUndefined(this.minimalDaysInFirstWeek)) {
			minimalDaysInFirstWeek = DEFAULT_MINIMAL_DAYS_IN_FIRST_WEEK;
		}
		var previousSunday = this.getPreviousSunday();
		var startOfMonth = newDateAtMidnight(this.getFullYear(), this.getMonth(), 1);
		var numberOfSundays = previousSunday.isBefore(startOfMonth) ?
			0 : 1 + Math.floor((previousSunday.getTimeSince(startOfMonth)) / ONE_WEEK);
		var numberOfDaysInFirstWeek =  7 - startOfMonth.getDay();
		var weekInMonth = numberOfSundays;
		if (numberOfDaysInFirstWeek >= minimalDaysInFirstWeek) {
			weekInMonth++;
		}
		return weekInMonth;
	};

	Date.prototype.getDayInYear = function() {
		var startOfYear = newDateAtMidnight(this.getFullYear(), 0, 1);
		return 1 + Math.floor(this.getTimeSince(startOfYear) / ONE_DAY);
	};

	/* ----------------------------------------------------------------- */

	SimpleDateFormat = function(formatString, language) {
		this.formatString = formatString;
        this.language = language || 'en';
	};

    SimpleDateFormat.languages = {
        'en': {
            monthNames: ["January", "February", "March", "April", "May", "June",
                "July", "August", "September", "October", "November", "December"],
            dayNames: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        },
        'es': {
            monthNames: ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
                "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"],
            dayNames: ["Domingo", "Lunes", "Martes", "Miercoles", "Jueves", "Viernes", "Sabado"]
        }
    };

	/**
	 * Sets the minimum number of days in a week in order for that week to
	 * be considered as belonging to a particular month or year
	 */
	SimpleDateFormat.prototype.setMinimalDaysInFirstWeek = function(days) {
		this.minimalDaysInFirstWeek = days;
	};

	SimpleDateFormat.prototype.getMinimalDaysInFirstWeek = function(days) {
		return isUndefined(this.minimalDaysInFirstWeek)	?
			DEFAULT_MINIMAL_DAYS_IN_FIRST_WEEK : this.minimalDaysInFirstWeek;
	};

	SimpleDateFormat.prototype.format = function(date) {
		var formattedString = "";
		var result;

		var padWithZeroes = function(str, len) {
			while (str.length < len) {
				str = "0" + str;
			}
			return str;
		};

		var formatText = function(data, numberOfLetters, minLength) {
			return (numberOfLetters >= 4) ? data : data.substr(0, Math.max(minLength, numberOfLetters));
		};

		var formatNumber = function(data, numberOfLetters) {
			var dataString = "" + data;
			// Pad with 0s as necessary
			return padWithZeroes(dataString, numberOfLetters);
		};

		var searchString = this.formatString;
		while ((result = regex.exec(searchString))) {
			var matchedString = result[0];
			var quotedString = result[1];
			var patternLetters = result[2];
			var otherLetters = result[3];
			var otherCharacters = result[4];

			// If the pattern matched is quoted string, output the text between the quotes
			if (quotedString) {
				if (quotedString == "''") {
					formattedString += "'";
				} else {
					formattedString += quotedString.substring(1, quotedString.length - 1);
				}
			} else if (otherLetters) {
				// Swallow non-pattern letters by doing nothing here
			} else if (otherCharacters) {
				// Simply output other characters
				formattedString += otherCharacters;
			} else if (patternLetters) {
				// Replace pattern letters
				var patternLetter = patternLetters.charAt(0);
				var numberOfLetters = patternLetters.length;
				var rawData = "";
				switch (patternLetter) {
					case "G":
						rawData = "AD";
						break;
					case "y":
						rawData = date.getFullYear();
						break;
					case "M":
						rawData = date.getMonth();
						break;
					case "w":
						rawData = date.getWeekInYear(this.getMinimalDaysInFirstWeek());
						break;
					case "W":
						rawData = date.getWeekInMonth(this.getMinimalDaysInFirstWeek());
						break;
					case "D":
						rawData = date.getDayInYear();
						break;
					case "d":
						rawData = date.getDate();
						break;
					case "F":
						rawData = 1 + Math.floor((date.getDate() - 1) / 7);
						break;
					case "E":
						rawData = SimpleDateFormat.languages[this.language].dayNames[date.getDay()];
						break;
					case "a":
						rawData = (date.getHours() >= 12) ? "PM" : "AM";
						break;
					case "H":
						rawData = date.getHours();
						break;
					case "k":
						rawData = date.getHours() || 24;
						break;
					case "K":
						rawData = date.getHours() % 12;
						break;
					case "h":
						rawData = (date.getHours() % 12) || 12;
						break;
					case "m":
						rawData = date.getMinutes();
						break;
					case "s":
						rawData = date.getSeconds();
						break;
					case "S":
						rawData = date.getMilliseconds();
						break;
					case "Z":
						rawData = date.getTimezoneOffset(); // This is returns the number of minutes since GMT was this time.
						break;
				}
				// Format the raw data depending on the type
				switch (types[patternLetter]) {
					case TEXT2:
						formattedString += formatText(rawData, numberOfLetters, 2);
						break;
					case TEXT3:
						formattedString += formatText(rawData, numberOfLetters, 3);
						break;
					case NUMBER:
						formattedString += formatNumber(rawData, numberOfLetters);
						break;
					case YEAR:
						if (numberOfLetters <= 3) {
							// Output a 2-digit year
							var dataString = "" + rawData;
							formattedString += dataString.substr(2, 2);
						} else {
							formattedString += formatNumber(rawData, numberOfLetters);
						}
						break;
					case MONTH:
						if (numberOfLetters >= 3) {
							formattedString += formatText(SimpleDateFormat.languages[this.language].monthNames[rawData], numberOfLetters, numberOfLetters);
						} else {
							// NB. Months returned by getMonth are zero-based
							formattedString += formatNumber(rawData + 1, numberOfLetters);
						}
						break;
					case TIMEZONE:
						var isPositive = (rawData > 0);
						// The following line looks like a mistake but isn't
						// because of the way getTimezoneOffset measures.
						var prefix = isPositive ? "-" : "+";
						var absData = Math.abs(rawData);

						// Hours
						var hours = "" + Math.floor(absData / 60);
						hours = padWithZeroes(hours, 2);
						// Minutes
						var minutes = "" + (absData % 60);
						minutes = padWithZeroes(minutes, 2);

						formattedString += prefix + hours + minutes;
						break;
				}
			}
			searchString = searchString.substr(result.index + result[0].length);
		}
		return formattedString;
	};
})();

}

modularjs.loaded["lib.simpledateformat"] = true;



if (!modularjs.loaded["lib.fastclick"]) {
/**
 * @preserve FastClick: polyfill to remove click delays on browsers with touch UIs.
 *
 * @version 0.6.11
 * @codingstandard ftlabs-jsv2
 * @copyright The Financial Times Limited [All Rights Reserved]
 * @license MIT License (see LICENSE.txt)
 */

/*jslint browser:true, node:true*/
/*global define, Event, Node*/


/**
 * Instantiate fast-clicking listeners on the specificed layer.
 *
 * @constructor
 * @param {Element} layer The layer to listen on
 */
function FastClick(layer) {
	'use strict';
	var oldOnClick, self = this;


	/**
	 * Whether a click is currently being tracked.
	 *
	 * @type boolean
	 */
	this.trackingClick = false;


	/**
	 * Timestamp for when when click tracking started.
	 *
	 * @type number
	 */
	this.trackingClickStart = 0;


	/**
	 * The element being tracked for a click.
	 *
	 * @type EventTarget
	 */
	this.targetElement = null;


	/**
	 * X-coordinate of touch start event.
	 *
	 * @type number
	 */
	this.touchStartX = 0;


	/**
	 * Y-coordinate of touch start event.
	 *
	 * @type number
	 */
	this.touchStartY = 0;


	/**
	 * ID of the last touch, retrieved from Touch.identifier.
	 *
	 * @type number
	 */
	this.lastTouchIdentifier = 0;


	/**
	 * Touchmove boundary, beyond which a click will be cancelled.
	 *
	 * @type number
	 */
	this.touchBoundary = 10;


	/**
	 * The FastClick layer.
	 *
	 * @type Element
	 */
	this.layer = layer;

	if (!layer || !layer.nodeType) {
		throw new TypeError('Layer must be a document node');
	}

	/** @type function() */
	this.onClick = function() { return FastClick.prototype.onClick.apply(self, arguments); };

	/** @type function() */
	this.onMouse = function() { return FastClick.prototype.onMouse.apply(self, arguments); };

	/** @type function() */
	this.onTouchStart = function() { return FastClick.prototype.onTouchStart.apply(self, arguments); };

	/** @type function() */
	this.onTouchMove = function() { return FastClick.prototype.onTouchMove.apply(self, arguments); };

	/** @type function() */
	this.onTouchEnd = function() { return FastClick.prototype.onTouchEnd.apply(self, arguments); };

	/** @type function() */
	this.onTouchCancel = function() { return FastClick.prototype.onTouchCancel.apply(self, arguments); };

	if (FastClick.notNeeded(layer)) {
		return;
	}

	// Set up event handlers as required
	if (this.deviceIsAndroid) {
		layer.addEventListener('mouseover', this.onMouse, true);
		layer.addEventListener('mousedown', this.onMouse, true);
		layer.addEventListener('mouseup', this.onMouse, true);
	}

	layer.addEventListener('click', this.onClick, true);
	layer.addEventListener('touchstart', this.onTouchStart, false);
	layer.addEventListener('touchmove', this.onTouchMove, false);
	layer.addEventListener('touchend', this.onTouchEnd, false);
	layer.addEventListener('touchcancel', this.onTouchCancel, false);

	// Hack is required for browsers that don't support Event#stopImmediatePropagation (e.g. Android 2)
	// which is how FastClick normally stops click events bubbling to callbacks registered on the FastClick
	// layer when they are cancelled.
	if (!Event.prototype.stopImmediatePropagation) {
		layer.removeEventListener = function(type, callback, capture) {
			var rmv = Node.prototype.removeEventListener;
			if (type === 'click') {
				rmv.call(layer, type, callback.hijacked || callback, capture);
			} else {
				rmv.call(layer, type, callback, capture);
			}
		};

		layer.addEventListener = function(type, callback, capture) {
			var adv = Node.prototype.addEventListener;
			if (type === 'click') {
				adv.call(layer, type, callback.hijacked || (callback.hijacked = function(event) {
					if (!event.propagationStopped) {
						callback(event);
					}
				}), capture);
			} else {
				adv.call(layer, type, callback, capture);
			}
		};
	}

	// If a handler is already declared in the element's onclick attribute, it will be fired before
	// FastClick's onClick handler. Fix this by pulling out the user-defined handler function and
	// adding it as listener.
	if (typeof layer.onclick === 'function') {

		// Android browser on at least 3.2 requires a new reference to the function in layer.onclick
		// - the old one won't work if passed to addEventListener directly.
		oldOnClick = layer.onclick;
		layer.addEventListener('click', function(event) {
			oldOnClick(event);
		}, false);
		layer.onclick = null;
	}
}


/**
 * Android requires exceptions.
 *
 * @type boolean
 */
FastClick.prototype.deviceIsAndroid = navigator.userAgent.indexOf('Android') > 0;


/**
 * iOS requires exceptions.
 *
 * @type boolean
 */
FastClick.prototype.deviceIsIOS = /iP(ad|hone|od)/.test(navigator.userAgent);


/**
 * iOS 4 requires an exception for select elements.
 *
 * @type boolean
 */
FastClick.prototype.deviceIsIOS4 = FastClick.prototype.deviceIsIOS && (/OS 4_\d(_\d)?/).test(navigator.userAgent);


/**
 * iOS 6.0(+?) requires the target element to be manually derived
 *
 * @type boolean
 */
FastClick.prototype.deviceIsIOSWithBadTarget = FastClick.prototype.deviceIsIOS && (/OS ([6-9]|\d{2})_\d/).test(navigator.userAgent);


/**
 * Determine whether a given element requires a native click.
 *
 * @param {EventTarget|Element} target Target DOM element
 * @returns {boolean} Returns true if the element needs a native click
 */
FastClick.prototype.needsClick = function(target) {
	'use strict';
	switch (target.nodeName.toLowerCase()) {

	// Don't send a synthetic click to disabled inputs (issue #62)
	case 'button':
	case 'select':
	case 'textarea':
		if (target.disabled) {
			return true;
		}

		break;
	case 'input':

		// File inputs need real clicks on iOS 6 due to a browser bug (issue #68)
		if ((this.deviceIsIOS && target.type === 'file') || target.disabled) {
			return true;
		}

		break;
	case 'label':
	case 'video':
		return true;
	}

	return (/\bneedsclick\b/).test(target.className);
};


/**
 * Determine whether a given element requires a call to focus to simulate click into element.
 *
 * @param {EventTarget|Element} target Target DOM element
 * @returns {boolean} Returns true if the element requires a call to focus to simulate native click.
 */
FastClick.prototype.needsFocus = function(target) {
	'use strict';
	switch (target.nodeName.toLowerCase()) {
	case 'textarea':
		return true;
	case 'select':
		return !this.deviceIsAndroid;
	case 'input':
		switch (target.type) {
		case 'button':
		case 'checkbox':
		case 'file':
		case 'image':
		case 'radio':
		case 'submit':
			return false;
		}

		// No point in attempting to focus disabled inputs
		return !target.disabled && !target.readOnly;
	default:
		return (/\bneedsfocus\b/).test(target.className);
	}
};


/**
 * Send a click event to the specified element.
 *
 * @param {EventTarget|Element} targetElement
 * @param {Event} event
 */
FastClick.prototype.sendClick = function(targetElement, event) {
	'use strict';
	var clickEvent, touch;

	// On some Android devices activeElement needs to be blurred otherwise the synthetic click will have no effect (#24)
	if (document.activeElement && document.activeElement !== targetElement) {
		document.activeElement.blur();
	}

	touch = event.changedTouches[0];

	// Synthesise a click event, with an extra attribute so it can be tracked
	clickEvent = document.createEvent('MouseEvents');
	clickEvent.initMouseEvent(this.determineEventType(targetElement), true, true, window, 1, touch.screenX, touch.screenY, touch.clientX, touch.clientY, false, false, false, false, 0, null);
	clickEvent.forwardedTouchEvent = true;
	targetElement.dispatchEvent(clickEvent);
};

FastClick.prototype.determineEventType = function(targetElement) {
	'use strict';

	//Issue #159: Android Chrome Select Box does not open with a synthetic click event
	if (this.deviceIsAndroid && targetElement.tagName.toLowerCase() === 'select') {
		return 'mousedown';
	}

	return 'click';
};


/**
 * @param {EventTarget|Element} targetElement
 */
FastClick.prototype.focus = function(targetElement) {
	'use strict';
	var length;

	// Issue #160: on iOS 7, some input elements (e.g. date datetime) throw a vague TypeError on setSelectionRange. These elements don't have an integer value for the selectionStart and selectionEnd properties, but unfortunately that can't be used for detection because accessing the properties also throws a TypeError. Just check the type instead. Filed as Apple bug #15122724.
	if (this.deviceIsIOS && targetElement.setSelectionRange && targetElement.type.indexOf('date') !== 0 && targetElement.type !== 'time') {
		length = targetElement.value.length;
		targetElement.setSelectionRange(length, length);
	} else {
		targetElement.focus();
	}
};


/**
 * Check whether the given target element is a child of a scrollable layer and if so, set a flag on it.
 *
 * @param {EventTarget|Element} targetElement
 */
FastClick.prototype.updateScrollParent = function(targetElement) {
	'use strict';
	var scrollParent, parentElement;

	scrollParent = targetElement.fastClickScrollParent;

	// Attempt to discover whether the target element is contained within a scrollable layer. Re-check if the
	// target element was moved to another parent.
	if (!scrollParent || !scrollParent.contains(targetElement)) {
		parentElement = targetElement;
		do {
			if (parentElement.scrollHeight > parentElement.offsetHeight) {
				scrollParent = parentElement;
				targetElement.fastClickScrollParent = parentElement;
				break;
			}

			parentElement = parentElement.parentElement;
		} while (parentElement);
	}

	// Always update the scroll top tracker if possible.
	if (scrollParent) {
		scrollParent.fastClickLastScrollTop = scrollParent.scrollTop;
	}
};


/**
 * @param {EventTarget} targetElement
 * @returns {Element|EventTarget}
 */
FastClick.prototype.getTargetElementFromEventTarget = function(eventTarget) {
	'use strict';

	// On some older browsers (notably Safari on iOS 4.1 - see issue #56) the event target may be a text node.
	if (eventTarget.nodeType === Node.TEXT_NODE) {
		return eventTarget.parentNode;
	}

	return eventTarget;
};


/**
 * On touch start, record the position and scroll offset.
 *
 * @param {Event} event
 * @returns {boolean}
 */
FastClick.prototype.onTouchStart = function(event) {
	'use strict';
	var targetElement, touch, selection;

	// Ignore multiple touches, otherwise pinch-to-zoom is prevented if both fingers are on the FastClick element (issue #111).
	if (event.targetTouches.length > 1) {
		return true;
	}

	targetElement = this.getTargetElementFromEventTarget(event.target);
	touch = event.targetTouches[0];

	if (this.deviceIsIOS) {

		// Only trusted events will deselect text on iOS (issue #49)
		selection = window.getSelection();
		if (selection.rangeCount && !selection.isCollapsed) {
			return true;
		}

		if (!this.deviceIsIOS4) {

			// Weird things happen on iOS when an alert or confirm dialog is opened from a click event callback (issue #23):
			// when the user next taps anywhere else on the page, new touchstart and touchend events are dispatched
			// with the same identifier as the touch event that previously triggered the click that triggered the alert.
			// Sadly, there is an issue on iOS 4 that causes some normal touch events to have the same identifier as an
			// immediately preceeding touch event (issue #52), so this fix is unavailable on that platform.
			if (touch.identifier === this.lastTouchIdentifier) {
				event.preventDefault();
				return false;
			}

			this.lastTouchIdentifier = touch.identifier;

			// If the target element is a child of a scrollable layer (using -webkit-overflow-scrolling: touch) and:
			// 1) the user does a fling scroll on the scrollable layer
			// 2) the user stops the fling scroll with another tap
			// then the event.target of the last 'touchend' event will be the element that was under the user's finger
			// when the fling scroll was started, causing FastClick to send a click event to that layer - unless a check
			// is made to ensure that a parent layer was not scrolled before sending a synthetic click (issue #42).
			this.updateScrollParent(targetElement);
		}
	}

	this.trackingClick = true;
	this.trackingClickStart = event.timeStamp;
	this.targetElement = targetElement;

	this.touchStartX = touch.pageX;
	this.touchStartY = touch.pageY;

	// Prevent phantom clicks on fast double-tap (issue #36)
	if ((event.timeStamp - this.lastClickTime) < 200) {
		event.preventDefault();
	}

	return true;
};


/**
 * Based on a touchmove event object, check whether the touch has moved past a boundary since it started.
 *
 * @param {Event} event
 * @returns {boolean}
 */
FastClick.prototype.touchHasMoved = function(event) {
	'use strict';
	var touch = event.changedTouches[0], boundary = this.touchBoundary;

	if (Math.abs(touch.pageX - this.touchStartX) > boundary || Math.abs(touch.pageY - this.touchStartY) > boundary) {
		return true;
	}

	return false;
};


/**
 * Update the last position.
 *
 * @param {Event} event
 * @returns {boolean}
 */
FastClick.prototype.onTouchMove = function(event) {
	'use strict';
	if (!this.trackingClick) {
		return true;
	}

	// If the touch has moved, cancel the click tracking
	if (this.targetElement !== this.getTargetElementFromEventTarget(event.target) || this.touchHasMoved(event)) {
		this.trackingClick = false;
		this.targetElement = null;
	}

	return true;
};


/**
 * Attempt to find the labelled control for the given label element.
 *
 * @param {EventTarget|HTMLLabelElement} labelElement
 * @returns {Element|null}
 */
FastClick.prototype.findControl = function(labelElement) {
	'use strict';

	// Fast path for newer browsers supporting the HTML5 control attribute
	if (labelElement.control !== undefined) {
		return labelElement.control;
	}

	// All browsers under test that support touch events also support the HTML5 htmlFor attribute
	if (labelElement.htmlFor) {
		return document.getElementById(labelElement.htmlFor);
	}

	// If no for attribute exists, attempt to retrieve the first labellable descendant element
	// the list of which is defined here: http://www.w3.org/TR/html5/forms.html#category-label
	return labelElement.querySelector('button, input:not([type=hidden]), keygen, meter, output, progress, select, textarea');
};


/**
 * On touch end, determine whether to send a click event at once.
 *
 * @param {Event} event
 * @returns {boolean}
 */
FastClick.prototype.onTouchEnd = function(event) {
	'use strict';
	var forElement, trackingClickStart, targetTagName, scrollParent, touch, targetElement = this.targetElement;

	if (!this.trackingClick) {
		return true;
	}

	// Prevent phantom clicks on fast double-tap (issue #36)
	if ((event.timeStamp - this.lastClickTime) < 200) {
		this.cancelNextClick = true;
		return true;
	}

	// Reset to prevent wrong click cancel on input (issue #156).
	this.cancelNextClick = false;

	this.lastClickTime = event.timeStamp;

	trackingClickStart = this.trackingClickStart;
	this.trackingClick = false;
	this.trackingClickStart = 0;

	// On some iOS devices, the targetElement supplied with the event is invalid if the layer
	// is performing a transition or scroll, and has to be re-detected manually. Note that
	// for this to function correctly, it must be called *after* the event target is checked!
	// See issue #57; also filed as rdar://13048589 .
	if (this.deviceIsIOSWithBadTarget) {
		touch = event.changedTouches[0];

		// In certain cases arguments of elementFromPoint can be negative, so prevent setting targetElement to null
		targetElement = document.elementFromPoint(touch.pageX - window.pageXOffset, touch.pageY - window.pageYOffset) || targetElement;
		targetElement.fastClickScrollParent = this.targetElement.fastClickScrollParent;
	}

	targetTagName = targetElement.tagName.toLowerCase();
	if (targetTagName === 'label') {
		forElement = this.findControl(targetElement);
		if (forElement) {
			this.focus(targetElement);
			if (this.deviceIsAndroid) {
				return false;
			}

			targetElement = forElement;
		}
	} else if (this.needsFocus(targetElement)) {

		// Case 1: If the touch started a while ago (best guess is 100ms based on tests for issue #36) then focus will be triggered anyway. Return early and unset the target element reference so that the subsequent click will be allowed through.
		// Case 2: Without this exception for input elements tapped when the document is contained in an iframe, then any inputted text won't be visible even though the value attribute is updated as the user types (issue #37).
		if ((event.timeStamp - trackingClickStart) > 100 || (this.deviceIsIOS && window.top !== window && targetTagName === 'input')) {
			this.targetElement = null;
			return false;
		}

		this.focus(targetElement);

		// Select elements need the event to go through on iOS 4, otherwise the selector menu won't open.
		if (!this.deviceIsIOS4 || targetTagName !== 'select') {
			this.targetElement = null;
			event.preventDefault();
		}

		return false;
	}

	if (this.deviceIsIOS && !this.deviceIsIOS4) {

		// Don't send a synthetic click event if the target element is contained within a parent layer that was scrolled
		// and this tap is being used to stop the scrolling (usually initiated by a fling - issue #42).
		scrollParent = targetElement.fastClickScrollParent;
		if (scrollParent && scrollParent.fastClickLastScrollTop !== scrollParent.scrollTop) {
			return true;
		}
	}

	// Prevent the actual click from going though - unless the target node is marked as requiring
	// real clicks or if it is in the whitelist in which case only non-programmatic clicks are permitted.
	if (!this.needsClick(targetElement)) {
		event.preventDefault();
		this.sendClick(targetElement, event);
	}

	return false;
};


/**
 * On touch cancel, stop tracking the click.
 *
 * @returns {void}
 */
FastClick.prototype.onTouchCancel = function() {
	'use strict';
	this.trackingClick = false;
	this.targetElement = null;
};


/**
 * Determine mouse events which should be permitted.
 *
 * @param {Event} event
 * @returns {boolean}
 */
FastClick.prototype.onMouse = function(event) {
	'use strict';

	// If a target element was never set (because a touch event was never fired) allow the event
	if (!this.targetElement) {
		return true;
	}

	if (event.forwardedTouchEvent) {
		return true;
	}

	// Programmatically generated events targeting a specific element should be permitted
	if (!event.cancelable) {
		return true;
	}

	// Derive and check the target element to see whether the mouse event needs to be permitted;
	// unless explicitly enabled, prevent non-touch click events from triggering actions,
	// to prevent ghost/doubleclicks.
	if (!this.needsClick(this.targetElement) || this.cancelNextClick) {

		// Prevent any user-added listeners declared on FastClick element from being fired.
		if (event.stopImmediatePropagation) {
			event.stopImmediatePropagation();
		} else {

			// Part of the hack for browsers that don't support Event#stopImmediatePropagation (e.g. Android 2)
			event.propagationStopped = true;
		}

		// Cancel the event
		event.stopPropagation();
		event.preventDefault();

		return false;
	}

	// If the mouse event is permitted, return true for the action to go through.
	return true;
};


/**
 * On actual clicks, determine whether this is a touch-generated click, a click action occurring
 * naturally after a delay after a touch (which needs to be cancelled to avoid duplication), or
 * an actual click which should be permitted.
 *
 * @param {Event} event
 * @returns {boolean}
 */
FastClick.prototype.onClick = function(event) {
	'use strict';
	var permitted;

	// It's possible for another FastClick-like library delivered with third-party code to fire a click event before FastClick does (issue #44). In that case, set the click-tracking flag back to false and return early. This will cause onTouchEnd to return early.
	if (this.trackingClick) {
		this.targetElement = null;
		this.trackingClick = false;
		return true;
	}

	// Very odd behaviour on iOS (issue #18): if a submit element is present inside a form and the user hits enter in the iOS simulator or clicks the Go button on the pop-up OS keyboard the a kind of 'fake' click event will be triggered with the submit-type input element as the target.
	if (event.target.type === 'submit' && event.detail === 0) {
		return true;
	}

	permitted = this.onMouse(event);

	// Only unset targetElement if the click is not permitted. This will ensure that the check for !targetElement in onMouse fails and the browser's click doesn't go through.
	if (!permitted) {
		this.targetElement = null;
	}

	// If clicks are permitted, return true for the action to go through.
	return permitted;
};


/**
 * Remove all FastClick's event listeners.
 *
 * @returns {void}
 */
FastClick.prototype.destroy = function() {
	'use strict';
	var layer = this.layer;

	if (this.deviceIsAndroid) {
		layer.removeEventListener('mouseover', this.onMouse, true);
		layer.removeEventListener('mousedown', this.onMouse, true);
		layer.removeEventListener('mouseup', this.onMouse, true);
	}

	layer.removeEventListener('click', this.onClick, true);
	layer.removeEventListener('touchstart', this.onTouchStart, false);
	layer.removeEventListener('touchmove', this.onTouchMove, false);
	layer.removeEventListener('touchend', this.onTouchEnd, false);
	layer.removeEventListener('touchcancel', this.onTouchCancel, false);
};


/**
 * Check whether FastClick is needed.
 *
 * @param {Element} layer The layer to listen on
 */
FastClick.notNeeded = function(layer) {
	'use strict';
	var metaViewport;
	var chromeVersion;

	// Devices that don't support touch don't need FastClick
	if (typeof window.ontouchstart === 'undefined') {
		return true;
	}

	// Chrome version - zero for other browsers
	chromeVersion = +(/Chrome\/([0-9]+)/.exec(navigator.userAgent) || [,0])[1];

	if (chromeVersion) {

		if (FastClick.prototype.deviceIsAndroid) {
			metaViewport = document.querySelector('meta[name=viewport]');
			
			if (metaViewport) {
				// Chrome on Android with user-scalable="no" doesn't need FastClick (issue #89)
				if (metaViewport.content.indexOf('user-scalable=no') !== -1) {
					return true;
				}
				// Chrome 32 and above with width=device-width or less don't need FastClick
				if (chromeVersion > 31 && window.innerWidth <= window.screen.width) {
					return true;
				}
			}

		// Chrome desktop doesn't need FastClick (issue #15)
		} else {
			return true;
		}
	}

	// IE10 with -ms-touch-action: none, which disables double-tap-to-zoom (issue #97)
	if (layer.style.msTouchAction === 'none') {
		return true;
	}

	return false;
};


/**
 * Factory method for creating a FastClick object
 *
 * @param {Element} layer The layer to listen on
 */
FastClick.attach = function(layer) {
	'use strict';
	return new FastClick(layer);
};


if (typeof define !== 'undefined' && define.amd) {

	// AMD. Register as an anonymous module.
	define(function() {
		'use strict';
		return FastClick;
	});
} else if (typeof module !== 'undefined' && module.exports) {
	module.exports = FastClick.attach;
	module.exports.FastClick = FastClick;
} else {
	window.FastClick = FastClick;
}

}

modularjs.loaded["lib.fastclick"] = true;


try {
    include("fitbank.proc.clases");
    include("fitbank.proc.mensajes");
    include("fitbank.proc.parametros");
} catch (e) {
    addOnLoad(function() {

        new Ventana({
            titulo: "Prueba",
            contenido: "Error fatal al cargar los javascripts: " + e
        }).ver();
    });
}


if (!modularjs.loaded["fitbank.contexto"]) {


if (!modularjs.loaded["lib.tristate"]) {
Element.addMethods("INPUT", (function() {
    var changeHandler = function(e) {
        if (this.greyed || this.checked) {
            this.setGreyed(!this.greyed);
            if (!this.greyed) {
                this.checked = true;
            }
        }
    };

    function setGreyed(checkbox, greyed) {
        checkbox.greyed = typeof greyed == "undefined" ? true : !!greyed;
        checkbox.setOpacity(checkbox.greyed ? 0.33 : 1);
        if (checkbox.greyed) {
            checkbox.checked = checkbox.greyedState;
        }            
    }

    function setGreyable(element, enable) {
        if (!(element = $(element))) return;
        
        if (!(/checkbox|radiobutton/i.test(element.type))) {
            return;
        }

        if (typeof element.greyedState == "undefined" || enable) {
            element.observe("change", changeHandler);
            element.setGreyState(false);
            element.setGreyed(false);
        } else {
            element.stopObserving("change", changeHandler);
            element.setGreyed(false);
            element.checked = element.greyedState; 
            element.greyedState = undefined;
            element.greyed = undefined;
        }
    }

    function setGreyState(element, greyedState) {
        if (!(element = $(element))) return;
        
        if (!(/checkbox|radiobutton/i.test(element.type))) {
            return;
        }

        element.greyedState = typeof greyedState == "undefined" ? true :
            !!greyedState;
    }

    return {
        setGreyed: setGreyed,
        setGreyable: setGreyable,
        setGreyState: setGreyState
    }
})());

}

modularjs.loaded["lib.tristate"] = true;


include("fitbank.proc.clases");

if (!modularjs.loaded["fitbank.formulario"]) {


// ////////////////////////////////
// Usadas por formularios



if (!modularjs.loaded["fitbank.formulas"]) {





/**
 * Namespace Formulas - Contiene las funciones de las formulas de los formularios.
 */
var Formulas = {

    DATE0: new Date(0, 0, 0, 0, 0, 0, 0),

    execute: function(name, func) {
        c.$N(name).each(function (element) {
            try {
                element.changeValue(func.call(element, element.registro), {
                    formula: true
                });
                Validar.ok(element, "formulas");
            } catch (e) {
                Validar.error(element, e, "formulas");
            }
        });
    },

    RESOLVE: $H(),

    /**
     * Atajo para generar metodos de resolve hechos curry.
     *
     * @param record El registro que se quiere resolver
     * @returns Una funcion Formulas.resolve hecho curry el record
     */
    r: function(record) {
        return Formulas.RESOLVE.get(record) || Formulas.RESOLVE.set(record, Formulas.resolve.curry(record));
    },

    resolve: function(record, value) {
        if (Object.isElement(value)) {
            return value.getObjectValue();
        } else if (Object.isArray(value)) {
            if (value.length > record) {
                return Formulas.resolve(record, value[record]);
            } else {
                return Formulas.resolve(record, value[0]);
            }
        } else {
            return value;
        }
    },

    noDate: function(d) {
        return !d || d.constructor != Date || isNaN(d.getTime()) || d.getTime() == Formulas.DATE0.getTime();
    },

    IF: function(a, b, c) {
        return a ? b : c;
    },

    NOT: function(a) {
        return !a;
    },

    EMPTY: function(e) {
        return e[e.length > this.record ? this.record : 0].value == '';
    },

    SUM: function(values) {
        var res = 0.0;

        values.each(function (e) {
            res += this.resolve(e);
        }, this);

        return res;
    },

    POWER: function(number, power) {
        number = this.resolve(number);
        power = this.resolve(power);
        return Math.pow(number, power);
    },

    ROUND: function(number, digits) {
        number = this.resolve(number);
        return Math.round(number, digits);
    },
    
    CEIL: function(number) {
        number = this.resolve(number);
        return Math.ceil(number);
    },
    
    FLOOR: function(number) {
        number = this.resolve(number);
        return Math.floor(number);
    },

    MAX: function(a, b) {
        if (Object.isArray(a)) {
            var max = -Number.MAX_VALUE;

            a.each(function (e) {
                max = Math.max(max, this.resolve(e));
            }, this);

            return max;
        } else {
            a = this.resolve(a);
            b = this.resolve(b);

            return Math.max(a, b);
        }
    },

    AGE: function(d) {
        d = this.resolve(d);

        if (Formulas.noDate(d)) {
            return "";
        }

        var today = new Date();
        var y = today.getFullYear() - d.getFullYear();
        var m = today.getMonth() - d.getMonth();
        var day = today.getDate() - d.getDate();

        if ((today.getMonth() == d.getMonth() && day < 0) || m < 0) {
            y -= 1;
        }

        return y;
    },

    FULLAGE: function(d) {
        d = this.resolve(d);

        if (Formulas.noDate(d)) {
            return "";
        }

        var today = new Date();
        var y = today.getFullYear() - d.getFullYear();
        var m = today.getMonth() - d.getMonth();
        var day = today.getDate() - d.getDate();

        if ((today.getMonth() == d.getMonth() && day < 0) || m < 0) {
            y -= 1;
            m += 12;
        }

        if (y < 0) {
            throw new Error("Fecha de nacimiento inválida");
        }

        if (day < 0) {
            m -= 1;
        }

        return y + " años " + m + " meses";
    },

    NOW: function() {
        return new Date();
    },

    TODAY: function() {
        var res = new Date();

        // TODO revisar si es que hay que usar setUTCXXX en vez de setXXX
        res.setHours(0);
        res.setMinutes(0);
        res.setSeconds(0);
        res.setMilliseconds(0);

        return res;
    },

    DATEDIF: function(d1, d2, format) {
        d1 = this.resolve(d1);
        d2 = this.resolve(d2);

        if (Formulas.noDate(d1) || Formulas.noDate(d2)) {
            return Number.NaN;
        }

        format = format.toLowerCase();

        if (format == "d") {
            return (d2 - d1) / (1000 * 60 * 60 * 24);

        } else if (format == "m") {
            var months = (d2.getFullYear() - d1.getFullYear()) * 12;
            months += d2.getMonth() - d1.getMonth();
            months -= (d2.getDate() < d1.getDate()) ? 1 : 0;
            return months;

        } else if (format == "y") {
            return d2.getFullYear() - d1.getFullYear();

        } else if (format == "yd" || format == "ym") {
            return Formulas.DATEDIF(d1, new Date(d1.getFullYear(),
                    d2.getMonth(), d2.getDate()), format[1]);

        } else if (format == "md") {
            return Formulas.DATEDIF(d1, new Date(d1.getFullYear(),
                    d1.getMonth(), d2.getDate()), format[1]);
        }

        return Number.NaN;
    },

    YEAR: function(d) {
        d = this.resolve(d);
        return !Formulas.noDate(d) && d.getFullYear() || 0;
    },

    MONTH: function(d) {
        d = this.resolve(d);
        return !Formulas.noDate(d) && d.getMonth() + 1 || 1;
    },

    DAY: function(d) {
        d = this.resolve(d);
        return !Formulas.noDate(d) && d.getDate() || 1;
    },

    HOUR: function(d) {
        d = this.resolve(d);
        return !Formulas.noDate(d) && d.getHours() || 0;
    },

    MINUTE: function(d) {
        d = this.resolve(d);
        return !Formulas.noDate(d) && d.getMinutes() || 0;
    },

    SECOND: function(d) {
        d = this.resolve(d);
        return !Formulas.noDate(d) && d.getSeconds() || 0;
    },

    DATE: function(y, m, d) {
        return new Date(y, m - 1, d);
    },

    TIME: function(h, m, s) {
        return new Date(0, 0, 0, h, m, s);
    },

    CONCATENATE: function() {
        return $A(arguments).collect(this.resolve.bind(this)).join("");
    },

    TEXT: function(value, format) {
        value = this.resolve(value);

        if (value == "" || Formulas.noDate(value)) {
            return "";
        }

        if (format.match("[#0]")) {
            return new NumberFormatter({
                format: format
            }).transform(value);
        } else {
            return new SimpleDateFormat(format, c.language.toLowerCase()).format(value);
        }
    }

};

}

modularjs.loaded["fitbank.formulas"] = true;


if (!modularjs.loaded["fitbank.reporte"]) {


/**
 * Namespace Reporte - Define funciones para manejar los reportes.
 */
var Reporte = {

    /**
     * Funcion que genera un reporte.
     *
     * @parameter (String) name Nombre de reporte a ser bajado, la extension denota el tipo de reporte
     */
    mostrar: function(name, directDownload, downloadName) {
        var randomId = 'reporte' + Math.floor(Math.random() * 10001);

        var fileName;
        var fileExtension;
        if (name.indexOf(".") < 0) {
            fileName = name;
            fileExtension = "";
        } else {
            fileName = name.split(".")[0];
            fileExtension = name.split(".")[1];
        }

        var rParams = $H({
            name: fileName,
            extension: fileExtension,
            directDownload: directDownload,
            downloadName: downloadName,
            randomId: randomId
        });

        if (Mobile) {
            if ("1" === directDownload) {
                this.openNewBackgroundTab(c.id, rParams)
            } else {
                callback = function(opciones) {
                    new Element('a', {
                        id: 'reportView' + Reporte.getReportName(opciones.params), 
                        href: 'reports/' + Reporte.getReportName(opciones.params) + '.pdf'
                    }).fireDOMEvent('click');
                };

                Enlace.submit(c, {
                    tipo: 'rep',
                    params: rParams,
                    skipFiles: true,
                    callback: callback
                }, true);
            }
        } else {
            window.open('about:blank', randomId, '');

            Enlace.submit(c, {
                target: randomId,
                action: "proc/rep/",
                params: rParams,
                skipFiles: true
            });
        }
    },

    openNewBackgroundTab: function(context, params) {
        var reportLink = new Element("a", {
            id: "reporte" + this.getReportName(params),
            href: "proc/rep/?_contexto=" + context + "&" + params.toQueryString()
        });

        reportLink.fireDOMEvent('click');
    },

    /**
     * Esta funci�n debe ser igual a al metodo del mismo nombre en Report.java
     * 
     * @param {Map} params mapa de parametros
     * @returns {String} nombre del reporte
     */
    getReportName: function(params) {
        return params.get('name') + "_" + params.get('randomId');
    }
};

}

modularjs.loaded["fitbank.reporte"] = true;


if (!modularjs.loaded["fitbank.huella"]) {


/**
 * Captura de huellas digitales para FingKey Hamster
 */
var Huella = {

    /**
     * Capturar la huella
     * 
     * @param id Identificación de la persona
     * @param callback Funcion a ser ejecutada cuando se haya capturado la huella
     * @param callbackError Funcion a ser ejecutada cuando se haya error
     */
    capturar: function(id, callback, callbackError) {
        var process = Estatus.iniciarProceso(Util.getMensaje(Mensajes, "fitbank.huella.CAPTURANDO"));
        id = ("0".times(14 - id.length)) + id;
        var url = Parametros['fitbank.huella.FINGERPRINT_URL'].replace("{0}", id);
        var provider = Huella[Parametros['fitbank.huella.FINGERPRINT_PROVIDER']];

        var request = new Ajax.Request(url, {
            method: "get",
            onComplete: function(response) {
                var json = provider(response);
                var message = null;
                var stackTrace = null;

                if (json.error || isNaN(json.error)) {
                    message = callbackError && callbackError(json) || json.message;
                    stackTrace = json.stackTrace;
                } else {
                    message = callback && callback(json);
                }

                Estatus.finalizarProceso(message || Util.getMensaje(Mensajes, "fitbank.huella.CAPTURADA"),
                    process, message && "error", stackTrace);
            }
        });
        
        Estatus.getProceso(process).setRequest(request);
    },

    BIOMETRIKA: function(response) {
        var result = response.responseText;
        var code = parseInt(result.substr(0, 2));

        if (code != 0) {
            return {
                error: code,
                message: result.substring(3, result.length)
            }
        }

        return {
            result: result.substring(6, result.length),
            quality: result.substring(3, 6)
        }
    }

}

}

modularjs.loaded["fitbank.huella"] = true;


/**
 * Clase Formulario - Clase que se usa para contener informacion sobre el
 * formulario.
 */
var Formulario = Class.create( {

    /**
     * Listas valores cargadas.
     */
    listaValores: null,

    /**
     * Control que tiene foco.
     */
    controlConFoco: null,

    /**
     * Registro activo en el formulario.
     */
    registroActivo: null,

    /**
     * Variables locales seteadas por el formulario.
     */
    vars: null,

    /**
     * Contiene el subsistema del formulario
     */
    subsistema: null,

    /**
     * Contiene la transaccion del formulario
     */
    transaccion: null,

    /**
     * Contiene otras funciones de calculos a ser ejecutadas
     */
    otrosCalculos: null,

    /**
     * Indica si hace una consulta al formulario
     */
    consultando: false,

    /**
     * Contiene las formulas ordenadas por los campos dependientes.
     */
    formulasMap: null,

    /**
     * Contiene las formulas ordenadas por los campos dependientes.
     */
    formulasWithElements: null,

    /**
     * Marca usada para debug en firebug y otros.
     */
    _jsMark: "\n//# sourceURL=fitbank/proc/formulario/",

    initialize: function(parametros) {
        this.listaValores = $H();
        this.vars = {};
        this.otrosCalculos = $A();
        this.formulas = $A();
        this.formulasMap = $H();
        this.formulasWithElements = $A();
        this.ie = Prototype.Browser.IE;

        Object.extend(this, parametros);

        this.formulas.each(function(formula) {
            formula.eval = tryEval.curry(formula.javaScript + this._jsMark +
                "formulas/" + formula.elementName + ".js");

            if (formula.elements.size) {
                this.formulasWithElements.push(formula);

                formula.elements.each(function(elementName) {
                    if (!this.formulasMap.get(elementName)) {
                        this.formulasMap.set(elementName, $A());
                    }
                    this.formulasMap.get(elementName).push(formula);
                }, this);
            }
        }, this);

        if (typeof this.jsInicial == "string") {
            this.jsInicial = tryEval.curry(this.jsInicial + this._jsMark + "jsInicial.js");
        }

        if (typeof this.jsInicialWebPage == "string") {
            this.jsInicialWebPage = tryEval.curry(this.jsInicialWebPage
                + this._jsMark + "jsInicialWebPage.js");
        }

        if (typeof this.calculos == "string") {
            this.calculos = tryEval.curry(this.calculos + this._jsMark + "calculos.js");
        }
    },

    evalFormulas: function(elemento) {
        if (elemento && elemento.oculto) {
            elemento = elemento.oculto;
        }

        if (elemento && elemento.name) {
            var f = this.formulasMap.get(elemento.name);
            f && f.invoke("eval");
        } else {
            this.formulas.invoke("eval");
        }
    },

    evalFormulasWithElements: function() {
        this.formulasWithElements.invoke("eval");
    },

    calcular: function() {
        try {
            this.calculos();
            this.otrosCalculos.invoke("call", this.formulario);
        } catch (e) {
            // Ya se proceso con el tryCatch
        }
    },

    /**
     * Contiene el javascript inicial. Se sobre-escribe al momento de cargar un
     * formulario.
     */
    jsInicial: function() {
    },

    /**
     * Contiene el javascript inicial definido en el webPage. Se sobre-escribe
     * al momento de cargar un formulario.
     */
    jsInicialWebPage: function() {
    },

    /**
     * Contiene las formulas. Se sobre-escribe al momento de cargar
     * un formulario.
     */
    formulas: null,

    /**
     * Contiene los calculos. Se sobre-escribe al momento de cargar un
     * formulario.
     */
    calculos: function() {
    },

    /**
     * Contiene instrucciones a ejecutar despues de cargar un formulario. Se
     * sobre-escribe al momento de cargar un formulario.
     */
    posCargar: function() {
        return true;
    },

    /**
     * Contiene instrucciones a ejecutar antes de efectuar una consulta. Se
     * sobre-escribe al momento de cargar un formulario.
     */
    preConsultar: function() {
        return true;
    },

    /**
     * Contiene instrucciones a ejecutar antes de efectuar un mantenimiento. Se
     * sobre-escribe al momento de cargar un formulario.
     */
    preMantener: function() {
        return true;
    },

    /**
     * Contiene instrucciones a ejecutar despues de efectuar una consulta. Se
     * sobre-escribe al momento de cargar un formulario.
     */
    posConsultar: function() {
        return true;
    },

    /**
     * Contiene instrucciones a ejecutar despues de efectuar un mantenimiento. Se
     * sobre-escribe al momento de cargar un formulario.
     */
    posMantener: function() {
        return true;
    }

});

}

modularjs.loaded["fitbank.formulario"] = true;






if (!modularjs.loaded["fitbank.ui.tabs"]) {


include("fitbank.proc.clases");

/**
 * Namespace Tabs - Define funciones para manejar los Tabs.
 */
var Tabs = {

    tabActual: $A(),

    /**
     * @private
     */
    _listeners: $A(),

    /**
     * @private
     */
    _disabled: $H(),

    /**
     * @private
     */
    _hidden: $H(),

    /**
     * @private
     */
    reset: function(mantenerTab) {
        if (!mantenerTab) {
            Tabs.tabActual = $A([ "1" ]);
        }
        Tabs._listeners.clear();
        Tabs._disabled = $H();
        Tabs.mostrar.defer(Tabs.tabActual.join("-"));
        Tabs.mostrar("0");
    },

    get: function(length) {
        if (!Tabs.tabActual) {
            return null;
        }

        if (!length) {
            length = Tabs.tabActual.length;
        }

        if (!Object.isNumber(length)) {
            length = length.split("-").length;
        }

        return Tabs.tabActual.inGroupsOf(length)[0].join("-") || null;
    },

    getLast: function(length) {
        return Tabs.get(length).split("-").last();
    },

    /**
     * Función que muestra los tabs.
     */
    mostrar: function(tab, elemento) {
        if (elemento && elemento.blur) {
            elemento.blur();
        }
        
        if (Tabs.get(tab) == tab || Tabs.isDisabled(tab)) {
            return;
        }

        // Primero intentar mostrar el primer tab de ese grupo
        if (!tab.endsWith("-1") && tab.split("-").length > Tabs.tabActual.length) {
            Tabs.mostrar(tab.substring(0, tab.lastIndexOf("-")) + "-1");
        }

        // Ocultar tab actual si existe y si no es el tab 0 (siempre visible)
        if (Tabs.get(tab) && Tabs.getLast(tab) != "0") {
            c.$$(".tab-" + Tabs.get(tab)).each(Element.hide);
            c.$$(".tab-child-" + Tabs.get(tab)).each(Element.hide);
        }

        // Mostrar nuevo tab
        c.$$(".tab-" + tab).each(Element.show);

        // Arreglar elementos TabBar
        Tabs.setTabBar(Tabs.get(tab), false);
        Tabs.tabActual = tab.split("-");
        Tabs.setTabBar(Tabs.get(tab), true);

        Tabs._listeners.each(function(listener) {
            listener(Tabs.tabActual);
        });
    },

    /**
     * Deshabilita o habilita un tab.
     * 
     * @param tab Tab a deshabilitar o habilitar
     * @param disable Indica si se tiene que deshabilitar (default: true)
     */
    disable: function(tab, disable) {
        Tabs._disabled.set(tab, disable !== false);

        c.$$(".tab-bar-" + tab).each(function(e) {
            if (Tabs.isDisabled(tab)) {
                e.addClassName("disabled");
            } else {
                e.removeClassName("disabled");
            }
        });
    },

    isDisabled: function(tab) {
        return Tabs._disabled.get(tab);
    },

    hide: function(tab, hide) {
        Tabs._hidden.set(tab, hide !== false);

        c.$$(".tab-bar-" + tab).each(function(e) {
            if (Tabs.isHidden(tab)) {
                e.hide();
            } else {
                e.show();
            }
        });
    },

    isHidden: function(tab) {
        return Tabs._hidden.get(tab);
    },

    addListener: function(listener) {
        Tabs.removeListener(listener);
        Tabs._listeners.push(listener);
    },

    removeListener: function(listener) {
        Tabs._listeners = Tabs._listeners.without(listener);
    },

    /**
     * Maneja los elementos TabBar
     * @private
     */
    setTabBar: function(tab, activo) {
        if (activo) {
            c.$$("li.tab-bar-" + tab).each(function(li) {
                li.addClassName("activo");
            });
        } else {
            c.$$("li.tab-bar-" + tab + ", li.tab-bar-child-" + tab).each(function(li) {
                li.removeClassName("activo");
            });
        }
    },

    /**
     * Función para cambiar de tab.
     * 
     * @param formulario Contiene el nombre completo del formulario (ej. '010234').
     * @param namesCampos Name de los campos que se van a pasar a c.cargar
     * @param elemento Elemento donde se hizo click
     * @param options Opciones
     */
    irA: function(formulario, namesCampos, elemento, options) {
        if (elemento && elemento.blur) {
            elemento.blur();
        }

        if (Tabs.isDisabled(formulario)) {
            return;
        }

        if (c.$(formulario, 0) != null) {
            formulario = c.$V(formulario, 0);
        }

        var subsistema = formulario.substring(0, 2);
        var transaccion = formulario.substring(2);

        options = Object.extend({
            subsistema: subsistema,
            transaccion: transaccion,
            registro: elemento.registro,
            preLink: function(options) {},
            posLink: function(options) {}
        }, options);
        
        if (options.preLink && c._checkError(options.preLink.curry(options),
            Util.getMensaje(Mensajes, 'fitbank.ui.tabs.ERROR_PRELINK'))) {
            return;
        }

        var campos = {};
        
        namesCampos.each(function(name) {
            if (c.$(name, 0)) {
                campos[name] = c.$V(name, 0);
            }
        });

        options = Object.extend({
            subsistema: subsistema,
            transaccion: transaccion,
            campos: campos,
            registro: elemento.registro,
            preLink: options.preLink.curry(options),
            posLink: options.posLink.curry(options)
        }, options);

        c.cargar(options);
    }

};

}

modularjs.loaded["fitbank.ui.tabs"] = true;


if (!modularjs.loaded["fitbank.ui.teclas"]) {




if (!modularjs.loaded["fitbank.enlace"]) {


include("fitbank.proc.clases");


/**
 * Namespace Enlace - Define funciones de conexión con el servidor.
 */
var Enlace = {

    /**
     * Usado para guardar los datos en caso de tener que hacer un submit con
     * archivos.
     */
    callbacks: {},

    /**
     * Funcion envia un submit al servidor.
     * 
     * @param contexto Contexto sobre el que se ejecuta las acciones
     * @param opciones Objeto que puede tener estas propiedades:
     *    - tipo: Tipo del pedido
     *    - paginacion: Indica si se debe cambiar de pagina (-1, 0, 1,
     *      null=volver a la página 1)
     *    - callback: Funcion a ser llamada despues de recibir respuesta
     * @param posSubir Usado internamente despues de un submit de archivos.
     * @param fullQuery Indica si se debe ejecutar un query completo en una nueva ventana.
     *
     * @return true si no hubo problemas o false si hubo problemas
     */
    submit: function(contexto, opciones, posSubir) {
        opciones = Object.extend({
            tipo: null,
            paginacion: 0,
            callback: function() {},
            target: null,
            action: null,
            skipFiles: false,
            params: $H(),
            fullQuery: false
        }, opciones);

        var files = Form.getInputs(contexto.form, "file");

        if (!opciones.target && (opciones.tipo == GeneralRequestTypes.CONSULTA
            || posSubir || !files.length)) {
            if (Enlace.idProceso) {
                Estatus.finalizarProceso("OK", Enlace.idProceso);
            }
            contexto.idProceso = Estatus.iniciarProceso(
                    Util.getMensaje(Mensajes, "fitbank.enlace.PROCESANDO"));

            var fullQueryNewWindow = opciones.fullQuery && !opciones.paginacion;

            var secondaryId = Math.round(Math.random() * 10000);
            var request = new Ajax.Request("proc/" + opciones.tipo, {
                parameters: $H({
                    _contexto: !fullQueryNewWindow && contexto.id || secondaryId,
                    _contextoPadre: fullQueryNewWindow && contexto.id || "",
                    _controlConFoco: contexto.formulario.controlConFoco,
                    _registroActivo: contexto.formulario.registroActivo,
                    _paginacion: opciones.paginacion,
                    _fullQuery: opciones.fullQuery
                }).merge(opciones.params).toQueryString() + "&" + Form.serialize(contexto.form),
                onSuccess: function(response) {
                    var error = response.responseJSON && response.responseJSON.codigo || "";
                    if (!Util.isError(error.toLowerCase())) {
                        error = "";
                    }

                    if (fullQueryNewWindow) {
                        var iframe = new Element("iframe", { src: "entorno-min.html" });
                        iframe.onload = function() {
                            var cw = Util.getContentWindow(iframe);
                            cw.c.id = secondaryId;
                            cw.c.mostrarFormSimple(opciones, response);
                            cw.c.setupAutoScroll();
                            cw.onbeforeunload = function() {}
                        }
                        var ef = $$(".entorno-html")[0];
                        var w = parseInt(ef.getStyle("maxWidth"));
                        iframe.setStyle({ width: (w - 40) + "px", height: ef.getStyle("maxHeight") });
                        var v = new Ventana({
                            contenido: iframe,
                            titulo: c.formulario.titulo,
                            verFondo: false,
                            w: w - 30,
                            movable: false
                        });
                        c.resize(iframe);
                        v.ver();
                        Estatus.finalizarProceso(Util.getMensaje(Mensajes, "fitbank.contexto.RESULTADO_NUEVA_VENTANA"), c.idProceso);
                    } else {
                        if (response.responseJSON) {
                            opciones.drawHtml = response.responseJSON.drawHtml || false;
                            contexto.loadValues(response, error, opciones);

                            if (response.responseJSON.notifica) {
                                NotificacionesComentarios.consultar(contexto, opciones);
                            }
                        } else {
                            Estatus.finalizarProceso("", contexto.idProceso, (Mobile?"processing":"ok"));
                        }

                        if (!error) {
                            opciones.callback(opciones);
                        }
                    }
                },
                onFailure: contexto.onError.bind(contexto),
                onException: rethrow
            });
            
            Estatus.getProceso(contexto.idProceso).setRequest(request);
        } else {
            if (files.length && !opciones.skipFiles) {
                Enlace.idProceso = Estatus.iniciarProceso(
                        Util.getMensaje(Mensajes, "fitbank.enlace.CARGANDO_ARCHIVOS"));
    
                Enlace.callbacks[Enlace.idProceso] = function() {
                    Enlace.submit(contexto, opciones, true);
                };
                opciones.action = "proc/subir";
            } else {
                Enlace.idProceso = null;
            }

            var params = $H({
                _contexto: contexto.id,
                _proceso: Enlace.idProceso
            }).merge(opciones.params);

            var action = contexto.form.action;

            contexto.form.onsubmit = "return true;";
            contexto.form.action = opciones.action + "?" + params.toQueryString();
            contexto.form.target = opciones.target || "entorno-iframe-ajax";
            contexto.form.method = "POST";
            contexto.form.enctype = (files.length && !opciones.skipFiles) ? "multipart/form-data" : "";
            contexto.form.submit();
            contexto.form.action = action;
            contexto.form.onsubmit = "return false;";
        }
    }

};

}

modularjs.loaded["fitbank.enlace"] = true;




if (!modularjs.loaded["fitbank.ui.dispensadora"]) {


var Dispensadora = {
    element: null,
    ingresaNumerosNaturales: function(e, elemento, siguienteElemento,
            anteriorElemento, monto) {
        if (e.keyCode == 9) {
            if (e.shiftKey) {
                $(anteriorElemento).focus();
            } else {
                $(siguienteElemento).focus();
            }
            Event.stop(e);
        } else if (e.keyCode > 47 && e.keyCode < 58) {// números normales
            $("t" + elemento.name).value = Dispensadora.calculo(elemento,
                    String.fromCharCode(e.keyCode) * 1, monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 96) {// cero
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 0,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 97) {// uno
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 1,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 98) {// dos
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 2,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 99) {// tres
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 3,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 100) {// cuatro
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 4,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 101) {// cinco
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 5,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 102) {// seis
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 6,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 103) {// siete
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 7,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 104) {// ocho
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 8,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 105) {// nueve
            $("t" + elemento.name).value = Dispensadora.calculo(elemento, 9,
                    monto);
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 8) {// borrar
            if (elemento.value != "" && elemento.value.length > 0) {
                subtotal = (elemento.value.substring(0,
                        (elemento.value.length - 1)) * 1)
                        * monto;
            } else {
                subtotal = 0.00;
            }
            subtotal = Dispensadora.formatoNumero(subtotal);
            $("t" + elemento.name).value = subtotal;
            Dispensadora.sumaTotal();
        } else if (e.keyCode == 114) {// F3
            if (Prototype.Browser.IE) {
                window.event.keyCode = 0;
                window.event.returnValue = false;
            } else {
                e.preventDefault();
            }
            Event.stop(e);
            window.close();
        } else if (e.keyCode > 111 && e.keyCode < 124) {// desabilito funciones
            if (Prototype.Browser.IE) {
                window.event.keyCode = 0;
                window.event.returnValue = false;
            } else {
                e.preventDefault();
            }
            Event.stop(e);
        } else if (e.keyCode == 13) {// Enter
            Dispensadora.aceptar();
        } else if (e.keyCode == 27) {// Esc
            window.close();
        } else if (e.keyCode > 34 && e.keyCode < 41) {// fin-inicio-izquierda-arriba-derecha-abajo
        } else {
            Event.stop(e);
        }
    },
    /**
     * Función que permite el ingreso de numeros
     */
    ingresoNumeros: function(e, elemento, siguienteElemento, anteriorElemento,
            monto) {
        if (e.keyCode == 9) {
            if (e.shiftKey) {
                $(anteriorElemento).focus();
            } else {
                $(siguienteElemento).focus();
            }
            Event.stop(e);
        } else if (e.keyCode > 47 && e.keyCode < 58) {// números normales
        } else if (e.keyCode == 96) {// cero
        } else if (e.keyCode == 97) {// uno
        } else if (e.keyCode == 98) {// dos
        } else if (e.keyCode == 99) {// tres
        } else if (e.keyCode == 100) {// cuatro
        } else if (e.keyCode == 101) {// cinco
        } else if (e.keyCode == 102) {// seis
        } else if (e.keyCode == 103) {// siete
        } else if (e.keyCode == 104) {// ocho
        } else if (e.keyCode == 105) {// nueve
        } else if (e.keyCode == 8) {// borrar
        } else if (e.keyCode == 114) {// F3
            if (Prototype.Browser.IE) {
                window.event.keyCode = 0;
                window.event.returnValue = false;
            } else {
                e.preventDefault();
            }
            Event.stop(e);
            window.close();
        } else if (e.keyCode > 111 && e.keyCode < 124) {// desabilito funciones
            if (Prototype.Browser.IE) {
                window.event.keyCode = 0;
                window.event.returnValue = false;
            } else {
                e.preventDefault();
            }
            Event.stop(e);
        } else if (e.keyCode == 110 || e.keyCode == 190) {// punto
        } else if (e.keyCode == 188) {// coma
        } else if (e.keyCode == 13) {// Enter
            Dispensadora.aceptar();
        } else if (e.keyCode == 27) {// Esc
            window.close();
        } else if (e.keyCode > 34 && e.keyCode < 41) {// fin-inicio-izquierda-arriba-derecha-abajo
        } else {
            Event.stop(e);
        }
    },
    /**
     * Función que se encarga de quitar las comas y comilla simple de un n�mero
     * para que puedan operar sin problemas
     */
    elimarComas: function(monto) {
        nuevoNumeroMiles = "";
        separador = monto.split(",");
        if (separador.length > 1) {
            for (i = 0; i < separador.length; i++) {
                nuevoNumeroMiles += separador[i];
            }
        } else {
            nuevoNumeroMiles = monto;
        }
        nuevoNumero = "";
        separador = nuevoNumeroMiles.split("'");
        if (separador.length > 1) {
            for (i = 0; i < separador.length; i++) {
                nuevoNumero += separador[i];
            }
        } else {
            nuevoNumero = nuevoNumeroMiles;
        }
        return nuevoNumero;
    },
    /**
     * Función que realiza la suma total
     */
    sumaTotal: function() {
        valorBilletes = 0.00;
        valorMonedas = 0.00;
        for (posIni = 1; posIni < 8; posIni++) {
            valorCampoBillete = Dispensadora
                    .elimarComas($("tb" + posIni).value) * 1;
            if (valorCampoBillete > 0) {
                valorBilletes += valorCampoBillete;
            }
        }
        valorTotal = valorBilletes * 1;
        valorBilletes = Dispensadora.formatoNumero(valorBilletes);
        $("stb").value = valorBilletes;
        for (posIni = 1; posIni < 7; posIni++) {
            valorCampoMoneda = Dispensadora.elimarComas($("tm" + posIni).value) * 1;
            if (valorCampoMoneda > 0) {
                valorMonedas += valorCampoMoneda;
            }
        }
        valorTotal += valorMonedas * 1;
        valorMonedas = Dispensadora.formatoNumero(valorMonedas);
        $("stm").value = valorMonedas;
        if ($("tusuario").value != '') {
            valorSobrante = valorTotal
                    - (Dispensadora.elimarComas($("tusuario").value) * 1)
            valorSobrante = Dispensadora.formatoNumero(valorSobrante);
            $('sobrante').value = valorSobrante;
        }
        valorTotal = Dispensadora.formatoNumero(valorTotal);
        $("total").value = valorTotal;
    },
    /**
     * Función que se encarga de realizar la multiplicaci�n de la cantidad por
     * la denominaci�n
     */
    calculo: function(elemento, tecla, monto) {
        if (elemento.value != "") {
            subtotal = ((elemento.value + tecla) * 1) * monto;
        } else {
            subtotal = (tecla * 1) * monto;
        }
        subtotal = Dispensadora.formatoNumero(subtotal);
        return subtotal;
    },
    /**
     * Función que se encarga de dar el formato a cualquier n�mero
     */
    formatoNumero: function(monto) {
        monto = Dispensadora.formatoMillar(monto);
        monto = Dispensadora.formatoDecimal(monto);
        return monto;
    },
    /**
     * Función que se encarga de dar el formato a cifras con miles y millones
     */
    formatoMillar: function(monto) {
        monto = Dispensadora.formatoDecimal(monto);
        nuevoMonto = '' + monto;
        miles = nuevoMonto.indexOf(",");
        if (miles == -1 && nuevoMonto.length > 3) {
            if (nuevoMonto.split(".").length == 2) {
                separador = nuevoMonto.split(".");
                numeromiles = '' + separador[0];
                if (numeromiles.length > 3) {
                    numeroNegativo = false;
                    coma = ",";
                    posicionUno = numeromiles.substring(0,
                            numeromiles.length - 3);
                    if (posicionUno.indexOf("-") == 0) {
                        posicionUno = posicionUno.substring(1,
                                posicionUno.length);
                        if (posicionUno == "-") {
                            return posicionUno
                                    + numeromiles.substring(
                                            numeromiles.length - 3,
                                            numeromiles.length);
                        } else if (posicionUno == "") {
                            return "-"
                                    + numeromiles.substring(
                                            numeromiles.length - 3,
                                            numeromiles.length);
                        }
                        numeroNegativo = true;
                    }
                    posicionDos = ","
                            + numeromiles.substring(numeromiles.length - 3,
                                    numeromiles.length);
                    posicionTres = "";
                    posicionCuatro = "";
                    if (posicionUno.length > 3) {
                        posicionTres = posicionUno.substring(0,
                                posicionUno.length - 3);
                        posicionCuatro = "'"
                                + posicionUno.substring(posicionUno.length - 3,
                                        posicionUno.length);
                    }
                    if (posicionTres == "" && posicionCuatro == "") {
                        if (numeroNegativo) {
                            nuevoMonto = "-" + posicionUno + posicionDos;
                        } else {
                            nuevoMonto = posicionUno + posicionDos;
                        }
                    } else if (posicionTres != "" && posicionCuatro != "") {
                        if (numeroNegativo) {
                            nuevoMonto = "-" + posicionTres + posicionCuatro
                                    + posicionDos;
                        } else {
                            nuevoMonto = posicionTres + posicionCuatro
                                    + posicionDos;
                        }
                    }
                }
            }
        }
        return nuevoMonto;
    },
    /**
     * Función que se encarga de dar el formato a cifras decimales
     */
    formatoDecimal: function(monto) {
        numeroDecimales = 2;
        nuevoMonto = '' + monto;
        decimales = nuevoMonto.indexOf(".");
        if (decimales == -1) {
            punto = ".";
            for (i = 0; i < numeroDecimales; i++) {
                punto += 0;
            }
            nuevoMonto += punto;
        } else {
            separador = nuevoMonto.split(".");
            if (separador.length == 2) {
                numeromiles = '' + separador[0];
                numeroDecimal = '' + separador[1];
                if (numeroDecimal.length > numeroDecimales) {
                    numeroDecimal = numeroDecimal.substring(0, numeroDecimales);
                } else if (numeroDecimal.length < numeroDecimales) {
                    for (i = numeroDecimal.length; i < numeroDecimales; i++) {
                        numeroDecimal += "0";
                    }
                }
                nuevoMonto = numeromiles + "." + numeroDecimal
            }
        }
        return nuevoMonto;
    },
    /**
     * Función que se ejecuta al dar enter
     */
    aceptar: function() {
        if (opener && opener.Dispensadora.element) {
            opener.Dispensadora.element.value = $("total").value;
        }
        window.close();
    },
    /**
     * Función que despliega la dispensadora de efectivo
     */
    mostrar: function(elemento) {
        if (elemento != null) {
            Dispensadora.element = elemento;
        }
        if (Prototype.Browser.IE) {
            alto = 456;
            largo = 618;
        } else {
            alto = 431;// 426
    largo = 616;// 616
}
posX = (screen.width / 2) - (largo / 2);// para centrar a lo largo de la
                                        // pantalla
posY = (screen.height / 2) - (alto / 2);// para centrar a lo ancho de la
                                        // pantalla
window.open("dispensadora.html", "Dispensadora", "width=" + largo
        + "px,height=" + alto
        + "px,help=no,status=no,scrollbars=no,resizable=no,top=" + posY
        + ",left=" + posX + ",dependent=yes,alwaysRaised=yes", true);
}
};

}

modularjs.loaded["fitbank.ui.dispensadora"] = true;


if (!modularjs.loaded["fitbank.ui.menu"]) {




if (!modularjs.loaded["fitbank.ui.menurapido"]) {


if (!modularjs.loaded["lib.bsharptree"]) {
var BSharpTree = Class.create( {
    root: null,

    initialize: function(comparator) {
        this.root = $A();
        this.comparator = comparator || function(x) {
            return x
        };
    },

    add: function(text, object, node) {
        var node = node || this.root;

        node.objects = node.objects || $A();
        if (node != this.root) {
            node.objects.push(object);
        }

        if (text.length > 0) {
            var chr = text.charCodeAt(0) - 32;
            var next = node[chr] = chr == 0 ? this.root : node[chr] || $A();
            this.add(text.substring(1), object, next);
        }
    },

    getAll: function() {
        var node = this.root;
        var result = [];

        node.forEach(function(r) {
            if(r !== undefined) {
                r.objects.forEach(function(d) {
                    result.push(d);
                });
            }
        });

        return result;
    },

    getAllSingle: function() {
        var node = this.root;
        var result = [];

        node.forEach(function(r) {
            if(r !== undefined) {
                r.objects.forEach(function(d) {
                    if(result.indexOf(d) === -1) {
                        result.push(d);
                    }
                });
            }
        });

        return result;
    },

    search: function(text, objects) {
        var node = this.root;
        var result = null;

        while (text.length > 0) {
            var chr = text.charCodeAt(0) - 32;
            text = text.substring(1);

            if (chr == 0) {
                result = this.search(text, result);
                break;
            } else {
                node = node[chr];
                if (!node) {
                    return $A();
                }
                result = node.objects;
            }
        }

        if (objects) {
            if (node == this.root) {
                return objects;
            } else {
                return this.intersect(result, objects);
            }
        } else {
            if (node == this.root) {
                return $A();
            } else {
                return result;
            }
        }
    },

    intersect: function(a, b) {
        var i = 0;
        var j = 0
        var intersect = $A();

        a = a.sortBy(this.comparator);
        b = b.sortBy(this.comparator);

        while (i < a.length && j < b.length) {
            if (this.comparator(a[i]) == this.comparator(b[j])) {
                intersect.push(a[i]);
                i++;
                j++;
            } else if (this.comparator(a[i]) > this.comparator(b[j])) {
                j++;
            } else {
                i++;
            }
        }

        return intersect;
    }
});

}

modularjs.loaded["lib.bsharptree"] = true;






if (!modularjs.loaded["fitbank.templates"]) {


if (!modularjs.loaded["lib.underscore"]) {
//     Underscore.js 1.5.2
//     http://underscorejs.org
//     (c) 2009-2013 Jeremy Ashkenas, DocumentCloud and Investigative Reporters & Editors
//     Underscore may be freely distributed under the MIT license.

(function() {

  // Baseline setup
  // --------------

  // Establish the root object, `window` in the browser, or `exports` on the server.
  var root = this;

  // Save the previous value of the `_` variable.
  var previousUnderscore = root._;

  // Establish the object that gets returned to break out of a loop iteration.
  var breaker = {};

  // Save bytes in the minified (but not gzipped) version:
  var ArrayProto = Array.prototype, ObjProto = Object.prototype, FuncProto = Function.prototype;

  // Create quick reference variables for speed access to core prototypes.
  var
    push             = ArrayProto.push,
    slice            = ArrayProto.slice,
    concat           = ArrayProto.concat,
    toString         = ObjProto.toString,
    hasOwnProperty   = ObjProto.hasOwnProperty;

  // All **ECMAScript 5** native function implementations that we hope to use
  // are declared here.
  var
    nativeForEach      = ArrayProto.forEach,
    nativeMap          = ArrayProto.map,
    nativeReduce       = ArrayProto.reduce,
    nativeReduceRight  = ArrayProto.reduceRight,
    nativeFilter       = ArrayProto.filter,
    nativeEvery        = ArrayProto.every,
    nativeSome         = ArrayProto.some,
    nativeIndexOf      = ArrayProto.indexOf,
    nativeLastIndexOf  = ArrayProto.lastIndexOf,
    nativeIsArray      = Array.isArray,
    nativeKeys         = Object.keys,
    nativeBind         = FuncProto.bind;

  // Create a safe reference to the Underscore object for use below.
  var _ = function(obj) {
    if (obj instanceof _) return obj;
    if (!(this instanceof _)) return new _(obj);
    this._wrapped = obj;
  };

  // Export the Underscore object for **Node.js**, with
  // backwards-compatibility for the old `require()` API. If we're in
  // the browser, add `_` as a global object via a string identifier,
  // for Closure Compiler "advanced" mode.
  if (typeof exports !== 'undefined') {
    if (typeof module !== 'undefined' && module.exports) {
      exports = module.exports = _;
    }
    exports._ = _;
  } else {
    root._ = _;
  }

  // Current version.
  _.VERSION = '1.5.2';

  // Collection Functions
  // --------------------

  // The cornerstone, an `each` implementation, aka `forEach`.
  // Handles objects with the built-in `forEach`, arrays, and raw objects.
  // Delegates to **ECMAScript 5**'s native `forEach` if available.
  var each = _.each = _.forEach = function(obj, iterator, context) {
    if (obj == null) return;
    if (nativeForEach && obj.forEach === nativeForEach) {
      obj.forEach(iterator, context);
    } else if (obj.length === +obj.length) {
      for (var i = 0, length = obj.length; i < length; i++) {
        if (iterator.call(context, obj[i], i, obj) === breaker) return;
      }
    } else {
      var keys = _.keys(obj);
      for (var i = 0, length = keys.length; i < length; i++) {
        if (iterator.call(context, obj[keys[i]], keys[i], obj) === breaker) return;
      }
    }
  };

  // Return the results of applying the iterator to each element.
  // Delegates to **ECMAScript 5**'s native `map` if available.
  _.map = _.collect = function(obj, iterator, context) {
    var results = [];
    if (obj == null) return results;
    if (nativeMap && obj.map === nativeMap) return obj.map(iterator, context);
    each(obj, function(value, index, list) {
      results.push(iterator.call(context, value, index, list));
    });
    return results;
  };

  var reduceError = 'Reduce of empty array with no initial value';

  // **Reduce** builds up a single result from a list of values, aka `inject`,
  // or `foldl`. Delegates to **ECMAScript 5**'s native `reduce` if available.
  _.reduce = _.foldl = _.inject = function(obj, iterator, memo, context) {
    var initial = arguments.length > 2;
    if (obj == null) obj = [];
    if (nativeReduce && obj.reduce === nativeReduce) {
      if (context) iterator = _.bind(iterator, context);
      return initial ? obj.reduce(iterator, memo) : obj.reduce(iterator);
    }
    each(obj, function(value, index, list) {
      if (!initial) {
        memo = value;
        initial = true;
      } else {
        memo = iterator.call(context, memo, value, index, list);
      }
    });
    if (!initial) throw new TypeError(reduceError);
    return memo;
  };

  // The right-associative version of reduce, also known as `foldr`.
  // Delegates to **ECMAScript 5**'s native `reduceRight` if available.
  _.reduceRight = _.foldr = function(obj, iterator, memo, context) {
    var initial = arguments.length > 2;
    if (obj == null) obj = [];
    if (nativeReduceRight && obj.reduceRight === nativeReduceRight) {
      if (context) iterator = _.bind(iterator, context);
      return initial ? obj.reduceRight(iterator, memo) : obj.reduceRight(iterator);
    }
    var length = obj.length;
    if (length !== +length) {
      var keys = _.keys(obj);
      length = keys.length;
    }
    each(obj, function(value, index, list) {
      index = keys ? keys[--length] : --length;
      if (!initial) {
        memo = obj[index];
        initial = true;
      } else {
        memo = iterator.call(context, memo, obj[index], index, list);
      }
    });
    if (!initial) throw new TypeError(reduceError);
    return memo;
  };

  // Return the first value which passes a truth test. Aliased as `detect`.
  _.find = _.detect = function(obj, iterator, context) {
    var result;
    any(obj, function(value, index, list) {
      if (iterator.call(context, value, index, list)) {
        result = value;
        return true;
      }
    });
    return result;
  };

  // Return all the elements that pass a truth test.
  // Delegates to **ECMAScript 5**'s native `filter` if available.
  // Aliased as `select`.
  _.filter = _.select = function(obj, iterator, context) {
    var results = [];
    if (obj == null) return results;
    if (nativeFilter && obj.filter === nativeFilter) return obj.filter(iterator, context);
    each(obj, function(value, index, list) {
      if (iterator.call(context, value, index, list)) results.push(value);
    });
    return results;
  };

  // Return all the elements for which a truth test fails.
  _.reject = function(obj, iterator, context) {
    return _.filter(obj, function(value, index, list) {
      return !iterator.call(context, value, index, list);
    }, context);
  };

  // Determine whether all of the elements match a truth test.
  // Delegates to **ECMAScript 5**'s native `every` if available.
  // Aliased as `all`.
  _.every = _.all = function(obj, iterator, context) {
    iterator || (iterator = _.identity);
    var result = true;
    if (obj == null) return result;
    if (nativeEvery && obj.every === nativeEvery) return obj.every(iterator, context);
    each(obj, function(value, index, list) {
      if (!(result = result && iterator.call(context, value, index, list))) return breaker;
    });
    return !!result;
  };

  // Determine if at least one element in the object matches a truth test.
  // Delegates to **ECMAScript 5**'s native `some` if available.
  // Aliased as `any`.
  var any = _.some = _.any = function(obj, iterator, context) {
    iterator || (iterator = _.identity);
    var result = false;
    if (obj == null) return result;
    if (nativeSome && obj.some === nativeSome) return obj.some(iterator, context);
    each(obj, function(value, index, list) {
      if (result || (result = iterator.call(context, value, index, list))) return breaker;
    });
    return !!result;
  };

  // Determine if the array or object contains a given value (using `===`).
  // Aliased as `include`.
  _.contains = _.include = function(obj, target) {
    if (obj == null) return false;
    if (nativeIndexOf && obj.indexOf === nativeIndexOf) return obj.indexOf(target) != -1;
    return any(obj, function(value) {
      return value === target;
    });
  };

  // Invoke a method (with arguments) on every item in a collection.
  _.invoke = function(obj, method) {
    var args = slice.call(arguments, 2);
    var isFunc = _.isFunction(method);
    return _.map(obj, function(value) {
      return (isFunc ? method : value[method]).apply(value, args);
    });
  };

  // Convenience version of a common use case of `map`: fetching a property.
  _.pluck = function(obj, key) {
    return _.map(obj, function(value){ return value[key]; });
  };

  // Convenience version of a common use case of `filter`: selecting only objects
  // containing specific `key:value` pairs.
  _.where = function(obj, attrs, first) {
    if (_.isEmpty(attrs)) return first ? void 0 : [];
    return _[first ? 'find' : 'filter'](obj, function(value) {
      for (var key in attrs) {
        if (attrs[key] !== value[key]) return false;
      }
      return true;
    });
  };

  // Convenience version of a common use case of `find`: getting the first object
  // containing specific `key:value` pairs.
  _.findWhere = function(obj, attrs) {
    return _.where(obj, attrs, true);
  };

  // Return the maximum element or (element-based computation).
  // Can't optimize arrays of integers longer than 65,535 elements.
  // See [WebKit Bug 80797](https://bugs.webkit.org/show_bug.cgi?id=80797)
  _.max = function(obj, iterator, context) {
    if (!iterator && _.isArray(obj) && obj[0] === +obj[0] && obj.length < 65535) {
      return Math.max.apply(Math, obj);
    }
    if (!iterator && _.isEmpty(obj)) return -Infinity;
    var result = {computed : -Infinity, value: -Infinity};
    each(obj, function(value, index, list) {
      var computed = iterator ? iterator.call(context, value, index, list) : value;
      computed > result.computed && (result = {value : value, computed : computed});
    });
    return result.value;
  };

  // Return the minimum element (or element-based computation).
  _.min = function(obj, iterator, context) {
    if (!iterator && _.isArray(obj) && obj[0] === +obj[0] && obj.length < 65535) {
      return Math.min.apply(Math, obj);
    }
    if (!iterator && _.isEmpty(obj)) return Infinity;
    var result = {computed : Infinity, value: Infinity};
    each(obj, function(value, index, list) {
      var computed = iterator ? iterator.call(context, value, index, list) : value;
      computed < result.computed && (result = {value : value, computed : computed});
    });
    return result.value;
  };

  // Shuffle an array, using the modern version of the 
  // [Fisher-Yates shuffle](http://en.wikipedia.org/wiki/Fisher–Yates_shuffle).
  _.shuffle = function(obj) {
    var rand;
    var index = 0;
    var shuffled = [];
    each(obj, function(value) {
      rand = _.random(index++);
      shuffled[index - 1] = shuffled[rand];
      shuffled[rand] = value;
    });
    return shuffled;
  };

  // Sample **n** random values from an array.
  // If **n** is not specified, returns a single random element from the array.
  // The internal `guard` argument allows it to work with `map`.
  _.sample = function(obj, n, guard) {
    if (arguments.length < 2 || guard) {
      return obj[_.random(obj.length - 1)];
    }
    return _.shuffle(obj).slice(0, Math.max(0, n));
  };

  // An internal function to generate lookup iterators.
  var lookupIterator = function(value) {
    return _.isFunction(value) ? value : function(obj){ return obj[value]; };
  };

  // Sort the object's values by a criterion produced by an iterator.
  _.sortBy = function(obj, value, context) {
    var iterator = lookupIterator(value);
    return _.pluck(_.map(obj, function(value, index, list) {
      return {
        value: value,
        index: index,
        criteria: iterator.call(context, value, index, list)
      };
    }).sort(function(left, right) {
      var a = left.criteria;
      var b = right.criteria;
      if (a !== b) {
        if (a > b || a === void 0) return 1;
        if (a < b || b === void 0) return -1;
      }
      return left.index - right.index;
    }), 'value');
  };

  // An internal function used for aggregate "group by" operations.
  var group = function(behavior) {
    return function(obj, value, context) {
      var result = {};
      var iterator = value == null ? _.identity : lookupIterator(value);
      each(obj, function(value, index) {
        var key = iterator.call(context, value, index, obj);
        behavior(result, key, value);
      });
      return result;
    };
  };

  // Groups the object's values by a criterion. Pass either a string attribute
  // to group by, or a function that returns the criterion.
  _.groupBy = group(function(result, key, value) {
    (_.has(result, key) ? result[key] : (result[key] = [])).push(value);
  });

  // Indexes the object's values by a criterion, similar to `groupBy`, but for
  // when you know that your index values will be unique.
  _.indexBy = group(function(result, key, value) {
    result[key] = value;
  });

  // Counts instances of an object that group by a certain criterion. Pass
  // either a string attribute to count by, or a function that returns the
  // criterion.
  _.countBy = group(function(result, key) {
    _.has(result, key) ? result[key]++ : result[key] = 1;
  });

  // Use a comparator function to figure out the smallest index at which
  // an object should be inserted so as to maintain order. Uses binary search.
  _.sortedIndex = function(array, obj, iterator, context) {
    iterator = iterator == null ? _.identity : lookupIterator(iterator);
    var value = iterator.call(context, obj);
    var low = 0, high = array.length;
    while (low < high) {
      var mid = (low + high) >>> 1;
      iterator.call(context, array[mid]) < value ? low = mid + 1 : high = mid;
    }
    return low;
  };

  // Safely create a real, live array from anything iterable.
  _.toArray = function(obj) {
    if (!obj) return [];
    if (_.isArray(obj)) return slice.call(obj);
    if (obj.length === +obj.length) return _.map(obj, _.identity);
    return _.values(obj);
  };

  // Return the number of elements in an object.
  _.size = function(obj) {
    if (obj == null) return 0;
    return (obj.length === +obj.length) ? obj.length : _.keys(obj).length;
  };

  // Array Functions
  // ---------------

  // Get the first element of an array. Passing **n** will return the first N
  // values in the array. Aliased as `head` and `take`. The **guard** check
  // allows it to work with `_.map`.
  _.first = _.head = _.take = function(array, n, guard) {
    if (array == null) return void 0;
    return (n == null) || guard ? array[0] : slice.call(array, 0, n);
  };

  // Returns everything but the last entry of the array. Especially useful on
  // the arguments object. Passing **n** will return all the values in
  // the array, excluding the last N. The **guard** check allows it to work with
  // `_.map`.
  _.initial = function(array, n, guard) {
    return slice.call(array, 0, array.length - ((n == null) || guard ? 1 : n));
  };

  // Get the last element of an array. Passing **n** will return the last N
  // values in the array. The **guard** check allows it to work with `_.map`.
  _.last = function(array, n, guard) {
    if (array == null) return void 0;
    if ((n == null) || guard) {
      return array[array.length - 1];
    } else {
      return slice.call(array, Math.max(array.length - n, 0));
    }
  };

  // Returns everything but the first entry of the array. Aliased as `tail` and `drop`.
  // Especially useful on the arguments object. Passing an **n** will return
  // the rest N values in the array. The **guard**
  // check allows it to work with `_.map`.
  _.rest = _.tail = _.drop = function(array, n, guard) {
    return slice.call(array, (n == null) || guard ? 1 : n);
  };

  // Trim out all falsy values from an array.
  _.compact = function(array) {
    return _.filter(array, _.identity);
  };

  // Internal implementation of a recursive `flatten` function.
  var flatten = function(input, shallow, output) {
    if (shallow && _.every(input, _.isArray)) {
      return concat.apply(output, input);
    }
    each(input, function(value) {
      if (_.isArray(value) || _.isArguments(value)) {
        shallow ? push.apply(output, value) : flatten(value, shallow, output);
      } else {
        output.push(value);
      }
    });
    return output;
  };

  // Flatten out an array, either recursively (by default), or just one level.
  _.flatten = function(array, shallow) {
    return flatten(array, shallow, []);
  };

  // Return a version of the array that does not contain the specified value(s).
  _.without = function(array) {
    return _.difference(array, slice.call(arguments, 1));
  };

  // Produce a duplicate-free version of the array. If the array has already
  // been sorted, you have the option of using a faster algorithm.
  // Aliased as `unique`.
  _.uniq = _.unique = function(array, isSorted, iterator, context) {
    if (_.isFunction(isSorted)) {
      context = iterator;
      iterator = isSorted;
      isSorted = false;
    }
    var initial = iterator ? _.map(array, iterator, context) : array;
    var results = [];
    var seen = [];
    each(initial, function(value, index) {
      if (isSorted ? (!index || seen[seen.length - 1] !== value) : !_.contains(seen, value)) {
        seen.push(value);
        results.push(array[index]);
      }
    });
    return results;
  };

  // Produce an array that contains the union: each distinct element from all of
  // the passed-in arrays.
  _.union = function() {
    return _.uniq(_.flatten(arguments, true));
  };

  // Produce an array that contains every item shared between all the
  // passed-in arrays.
  _.intersection = function(array) {
    var rest = slice.call(arguments, 1);
    return _.filter(_.uniq(array), function(item) {
      return _.every(rest, function(other) {
        return _.indexOf(other, item) >= 0;
      });
    });
  };

  // Take the difference between one array and a number of other arrays.
  // Only the elements present in just the first array will remain.
  _.difference = function(array) {
    var rest = concat.apply(ArrayProto, slice.call(arguments, 1));
    return _.filter(array, function(value){ return !_.contains(rest, value); });
  };

  // Zip together multiple lists into a single array -- elements that share
  // an index go together.
  _.zip = function() {
    var length = _.max(_.pluck(arguments, "length").concat(0));
    var results = new Array(length);
    for (var i = 0; i < length; i++) {
      results[i] = _.pluck(arguments, '' + i);
    }
    return results;
  };

  // Converts lists into objects. Pass either a single array of `[key, value]`
  // pairs, or two parallel arrays of the same length -- one of keys, and one of
  // the corresponding values.
  _.object = function(list, values) {
    if (list == null) return {};
    var result = {};
    for (var i = 0, length = list.length; i < length; i++) {
      if (values) {
        result[list[i]] = values[i];
      } else {
        result[list[i][0]] = list[i][1];
      }
    }
    return result;
  };

  // If the browser doesn't supply us with indexOf (I'm looking at you, **MSIE**),
  // we need this function. Return the position of the first occurrence of an
  // item in an array, or -1 if the item is not included in the array.
  // Delegates to **ECMAScript 5**'s native `indexOf` if available.
  // If the array is large and already in sort order, pass `true`
  // for **isSorted** to use binary search.
  _.indexOf = function(array, item, isSorted) {
    if (array == null) return -1;
    var i = 0, length = array.length;
    if (isSorted) {
      if (typeof isSorted == 'number') {
        i = (isSorted < 0 ? Math.max(0, length + isSorted) : isSorted);
      } else {
        i = _.sortedIndex(array, item);
        return array[i] === item ? i : -1;
      }
    }
    if (nativeIndexOf && array.indexOf === nativeIndexOf) return array.indexOf(item, isSorted);
    for (; i < length; i++) if (array[i] === item) return i;
    return -1;
  };

  // Delegates to **ECMAScript 5**'s native `lastIndexOf` if available.
  _.lastIndexOf = function(array, item, from) {
    if (array == null) return -1;
    var hasIndex = from != null;
    if (nativeLastIndexOf && array.lastIndexOf === nativeLastIndexOf) {
      return hasIndex ? array.lastIndexOf(item, from) : array.lastIndexOf(item);
    }
    var i = (hasIndex ? from : array.length);
    while (i--) if (array[i] === item) return i;
    return -1;
  };

  // Generate an integer Array containing an arithmetic progression. A port of
  // the native Python `range()` function. See
  // [the Python documentation](http://docs.python.org/library/functions.html#range).
  _.range = function(start, stop, step) {
    if (arguments.length <= 1) {
      stop = start || 0;
      start = 0;
    }
    step = arguments[2] || 1;

    var length = Math.max(Math.ceil((stop - start) / step), 0);
    var idx = 0;
    var range = new Array(length);

    while(idx < length) {
      range[idx++] = start;
      start += step;
    }

    return range;
  };

  // Function (ahem) Functions
  // ------------------

  // Reusable constructor function for prototype setting.
  var ctor = function(){};

  // Create a function bound to a given object (assigning `this`, and arguments,
  // optionally). Delegates to **ECMAScript 5**'s native `Function.bind` if
  // available.
  _.bind = function(func, context) {
    var args, bound;
    if (nativeBind && func.bind === nativeBind) return nativeBind.apply(func, slice.call(arguments, 1));
    if (!_.isFunction(func)) throw new TypeError;
    args = slice.call(arguments, 2);
    return bound = function() {
      if (!(this instanceof bound)) return func.apply(context, args.concat(slice.call(arguments)));
      ctor.prototype = func.prototype;
      var self = new ctor;
      ctor.prototype = null;
      var result = func.apply(self, args.concat(slice.call(arguments)));
      if (Object(result) === result) return result;
      return self;
    };
  };

  // Partially apply a function by creating a version that has had some of its
  // arguments pre-filled, without changing its dynamic `this` context.
  _.partial = function(func) {
    var args = slice.call(arguments, 1);
    return function() {
      return func.apply(this, args.concat(slice.call(arguments)));
    };
  };

  // Bind all of an object's methods to that object. Useful for ensuring that
  // all callbacks defined on an object belong to it.
  _.bindAll = function(obj) {
    var funcs = slice.call(arguments, 1);
    if (funcs.length === 0) throw new Error("bindAll must be passed function names");
    each(funcs, function(f) { obj[f] = _.bind(obj[f], obj); });
    return obj;
  };

  // Memoize an expensive function by storing its results.
  _.memoize = function(func, hasher) {
    var memo = {};
    hasher || (hasher = _.identity);
    return function() {
      var key = hasher.apply(this, arguments);
      return _.has(memo, key) ? memo[key] : (memo[key] = func.apply(this, arguments));
    };
  };

  // Delays a function for the given number of milliseconds, and then calls
  // it with the arguments supplied.
  _.delay = function(func, wait) {
    var args = slice.call(arguments, 2);
    return setTimeout(function(){ return func.apply(null, args); }, wait);
  };

  // Defers a function, scheduling it to run after the current call stack has
  // cleared.
  _.defer = function(func) {
    return _.delay.apply(_, [func, 1].concat(slice.call(arguments, 1)));
  };

  // Returns a function, that, when invoked, will only be triggered at most once
  // during a given window of time. Normally, the throttled function will run
  // as much as it can, without ever going more than once per `wait` duration;
  // but if you'd like to disable the execution on the leading edge, pass
  // `{leading: false}`. To disable execution on the trailing edge, ditto.
  _.throttle = function(func, wait, options) {
    var context, args, result;
    var timeout = null;
    var previous = 0;
    options || (options = {});
    var later = function() {
      previous = options.leading === false ? 0 : new Date;
      timeout = null;
      result = func.apply(context, args);
    };
    return function() {
      var now = new Date;
      if (!previous && options.leading === false) previous = now;
      var remaining = wait - (now - previous);
      context = this;
      args = arguments;
      if (remaining <= 0) {
        clearTimeout(timeout);
        timeout = null;
        previous = now;
        result = func.apply(context, args);
      } else if (!timeout && options.trailing !== false) {
        timeout = setTimeout(later, remaining);
      }
      return result;
    };
  };

  // Returns a function, that, as long as it continues to be invoked, will not
  // be triggered. The function will be called after it stops being called for
  // N milliseconds. If `immediate` is passed, trigger the function on the
  // leading edge, instead of the trailing.
  _.debounce = function(func, wait, immediate) {
    var timeout, args, context, timestamp, result;
    return function() {
      context = this;
      args = arguments;
      timestamp = new Date();
      var later = function() {
        var last = (new Date()) - timestamp;
        if (last < wait) {
          timeout = setTimeout(later, wait - last);
        } else {
          timeout = null;
          if (!immediate) result = func.apply(context, args);
        }
      };
      var callNow = immediate && !timeout;
      if (!timeout) {
        timeout = setTimeout(later, wait);
      }
      if (callNow) result = func.apply(context, args);
      return result;
    };
  };

  // Returns a function that will be executed at most one time, no matter how
  // often you call it. Useful for lazy initialization.
  _.once = function(func) {
    var ran = false, memo;
    return function() {
      if (ran) return memo;
      ran = true;
      memo = func.apply(this, arguments);
      func = null;
      return memo;
    };
  };

  // Returns the first function passed as an argument to the second,
  // allowing you to adjust arguments, run code before and after, and
  // conditionally execute the original function.
  _.wrap = function(func, wrapper) {
    return function() {
      var args = [func];
      push.apply(args, arguments);
      return wrapper.apply(this, args);
    };
  };

  // Returns a function that is the composition of a list of functions, each
  // consuming the return value of the function that follows.
  _.compose = function() {
    var funcs = arguments;
    return function() {
      var args = arguments;
      for (var i = funcs.length - 1; i >= 0; i--) {
        args = [funcs[i].apply(this, args)];
      }
      return args[0];
    };
  };

  // Returns a function that will only be executed after being called N times.
  _.after = function(times, func) {
    return function() {
      if (--times < 1) {
        return func.apply(this, arguments);
      }
    };
  };

  // Object Functions
  // ----------------

  // Retrieve the names of an object's properties.
  // Delegates to **ECMAScript 5**'s native `Object.keys`
  _.keys = nativeKeys || function(obj) {
    if (obj !== Object(obj)) throw new TypeError('Invalid object');
    var keys = [];
    for (var key in obj) if (_.has(obj, key)) keys.push(key);
    return keys;
  };

  // Retrieve the values of an object's properties.
  _.values = function(obj) {
    var keys = _.keys(obj);
    var length = keys.length;
    var values = new Array(length);
    for (var i = 0; i < length; i++) {
      values[i] = obj[keys[i]];
    }
    return values;
  };

  // Convert an object into a list of `[key, value]` pairs.
  _.pairs = function(obj) {
    var keys = _.keys(obj);
    var length = keys.length;
    var pairs = new Array(length);
    for (var i = 0; i < length; i++) {
      pairs[i] = [keys[i], obj[keys[i]]];
    }
    return pairs;
  };

  // Invert the keys and values of an object. The values must be serializable.
  _.invert = function(obj) {
    var result = {};
    var keys = _.keys(obj);
    for (var i = 0, length = keys.length; i < length; i++) {
      result[obj[keys[i]]] = keys[i];
    }
    return result;
  };

  // Return a sorted list of the function names available on the object.
  // Aliased as `methods`
  _.functions = _.methods = function(obj) {
    var names = [];
    for (var key in obj) {
      if (_.isFunction(obj[key])) names.push(key);
    }
    return names.sort();
  };

  // Extend a given object with all the properties in passed-in object(s).
  _.extend = function(obj) {
    each(slice.call(arguments, 1), function(source) {
      if (source) {
        for (var prop in source) {
          obj[prop] = source[prop];
        }
      }
    });
    return obj;
  };

  // Return a copy of the object only containing the whitelisted properties.
  _.pick = function(obj) {
    var copy = {};
    var keys = concat.apply(ArrayProto, slice.call(arguments, 1));
    each(keys, function(key) {
      if (key in obj) copy[key] = obj[key];
    });
    return copy;
  };

   // Return a copy of the object without the blacklisted properties.
  _.omit = function(obj) {
    var copy = {};
    var keys = concat.apply(ArrayProto, slice.call(arguments, 1));
    for (var key in obj) {
      if (!_.contains(keys, key)) copy[key] = obj[key];
    }
    return copy;
  };

  // Fill in a given object with default properties.
  _.defaults = function(obj) {
    each(slice.call(arguments, 1), function(source) {
      if (source) {
        for (var prop in source) {
          if (obj[prop] === void 0) obj[prop] = source[prop];
        }
      }
    });
    return obj;
  };

  // Create a (shallow-cloned) duplicate of an object.
  _.clone = function(obj) {
    if (!_.isObject(obj)) return obj;
    return _.isArray(obj) ? obj.slice() : _.extend({}, obj);
  };

  // Invokes interceptor with the obj, and then returns obj.
  // The primary purpose of this method is to "tap into" a method chain, in
  // order to perform operations on intermediate results within the chain.
  _.tap = function(obj, interceptor) {
    interceptor(obj);
    return obj;
  };

  // Internal recursive comparison function for `isEqual`.
  var eq = function(a, b, aStack, bStack) {
    // Identical objects are equal. `0 === -0`, but they aren't identical.
    // See the [Harmony `egal` proposal](http://wiki.ecmascript.org/doku.php?id=harmony:egal).
    if (a === b) return a !== 0 || 1 / a == 1 / b;
    // A strict comparison is necessary because `null == undefined`.
    if (a == null || b == null) return a === b;
    // Unwrap any wrapped objects.
    if (a instanceof _) a = a._wrapped;
    if (b instanceof _) b = b._wrapped;
    // Compare `[[Class]]` names.
    var className = toString.call(a);
    if (className != toString.call(b)) return false;
    switch (className) {
      // Strings, numbers, dates, and booleans are compared by value.
      case '[object String]':
        // Primitives and their corresponding object wrappers are equivalent; thus, `"5"` is
        // equivalent to `new String("5")`.
        return a == String(b);
      case '[object Number]':
        // `NaN`s are equivalent, but non-reflexive. An `egal` comparison is performed for
        // other numeric values.
        return a != +a ? b != +b : (a == 0 ? 1 / a == 1 / b : a == +b);
      case '[object Date]':
      case '[object Boolean]':
        // Coerce dates and booleans to numeric primitive values. Dates are compared by their
        // millisecond representations. Note that invalid dates with millisecond representations
        // of `NaN` are not equivalent.
        return +a == +b;
      // RegExps are compared by their source patterns and flags.
      case '[object RegExp]':
        return a.source == b.source &&
               a.global == b.global &&
               a.multiline == b.multiline &&
               a.ignoreCase == b.ignoreCase;
    }
    if (typeof a != 'object' || typeof b != 'object') return false;
    // Assume equality for cyclic structures. The algorithm for detecting cyclic
    // structures is adapted from ES 5.1 section 15.12.3, abstract operation `JO`.
    var length = aStack.length;
    while (length--) {
      // Linear search. Performance is inversely proportional to the number of
      // unique nested structures.
      if (aStack[length] == a) return bStack[length] == b;
    }
    // Objects with different constructors are not equivalent, but `Object`s
    // from different frames are.
    var aCtor = a.constructor, bCtor = b.constructor;
    if (aCtor !== bCtor && !(_.isFunction(aCtor) && (aCtor instanceof aCtor) &&
                             _.isFunction(bCtor) && (bCtor instanceof bCtor))) {
      return false;
    }
    // Add the first object to the stack of traversed objects.
    aStack.push(a);
    bStack.push(b);
    var size = 0, result = true;
    // Recursively compare objects and arrays.
    if (className == '[object Array]') {
      // Compare array lengths to determine if a deep comparison is necessary.
      size = a.length;
      result = size == b.length;
      if (result) {
        // Deep compare the contents, ignoring non-numeric properties.
        while (size--) {
          if (!(result = eq(a[size], b[size], aStack, bStack))) break;
        }
      }
    } else {
      // Deep compare objects.
      for (var key in a) {
        if (_.has(a, key)) {
          // Count the expected number of properties.
          size++;
          // Deep compare each member.
          if (!(result = _.has(b, key) && eq(a[key], b[key], aStack, bStack))) break;
        }
      }
      // Ensure that both objects contain the same number of properties.
      if (result) {
        for (key in b) {
          if (_.has(b, key) && !(size--)) break;
        }
        result = !size;
      }
    }
    // Remove the first object from the stack of traversed objects.
    aStack.pop();
    bStack.pop();
    return result;
  };

  // Perform a deep comparison to check if two objects are equal.
  _.isEqual = function(a, b) {
    return eq(a, b, [], []);
  };

  // Is a given array, string, or object empty?
  // An "empty" object has no enumerable own-properties.
  _.isEmpty = function(obj) {
    if (obj == null) return true;
    if (_.isArray(obj) || _.isString(obj)) return obj.length === 0;
    for (var key in obj) if (_.has(obj, key)) return false;
    return true;
  };

  // Is a given value a DOM element?
  _.isElement = function(obj) {
    return !!(obj && obj.nodeType === 1);
  };

  // Is a given value an array?
  // Delegates to ECMA5's native Array.isArray
  _.isArray = nativeIsArray || function(obj) {
    return toString.call(obj) == '[object Array]';
  };

  // Is a given variable an object?
  _.isObject = function(obj) {
    return obj === Object(obj);
  };

  // Add some isType methods: isArguments, isFunction, isString, isNumber, isDate, isRegExp.
  each(['Arguments', 'Function', 'String', 'Number', 'Date', 'RegExp'], function(name) {
    _['is' + name] = function(obj) {
      return toString.call(obj) == '[object ' + name + ']';
    };
  });

  // Define a fallback version of the method in browsers (ahem, IE), where
  // there isn't any inspectable "Arguments" type.
  if (!_.isArguments(arguments)) {
    _.isArguments = function(obj) {
      return !!(obj && _.has(obj, 'callee'));
    };
  }

  // Optimize `isFunction` if appropriate.
  if (typeof (/./) !== 'function') {
    _.isFunction = function(obj) {
      return typeof obj === 'function';
    };
  }

  // Is a given object a finite number?
  _.isFinite = function(obj) {
    return isFinite(obj) && !isNaN(parseFloat(obj));
  };

  // Is the given value `NaN`? (NaN is the only number which does not equal itself).
  _.isNaN = function(obj) {
    return _.isNumber(obj) && obj != +obj;
  };

  // Is a given value a boolean?
  _.isBoolean = function(obj) {
    return obj === true || obj === false || toString.call(obj) == '[object Boolean]';
  };

  // Is a given value equal to null?
  _.isNull = function(obj) {
    return obj === null;
  };

  // Is a given variable undefined?
  _.isUndefined = function(obj) {
    return obj === void 0;
  };

  // Shortcut function for checking if an object has a given property directly
  // on itself (in other words, not on a prototype).
  _.has = function(obj, key) {
    return hasOwnProperty.call(obj, key);
  };

  // Utility Functions
  // -----------------

  // Run Underscore.js in *noConflict* mode, returning the `_` variable to its
  // previous owner. Returns a reference to the Underscore object.
  _.noConflict = function() {
    root._ = previousUnderscore;
    return this;
  };

  // Keep the identity function around for default iterators.
  _.identity = function(value) {
    return value;
  };

  // Run a function **n** times.
  _.times = function(n, iterator, context) {
    var accum = Array(Math.max(0, n));
    for (var i = 0; i < n; i++) accum[i] = iterator.call(context, i);
    return accum;
  };

  // Return a random integer between min and max (inclusive).
  _.random = function(min, max) {
    if (max == null) {
      max = min;
      min = 0;
    }
    return min + Math.floor(Math.random() * (max - min + 1));
  };

  // List of HTML entities for escaping.
  var entityMap = {
    escape: {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;'
    }
  };
  entityMap.unescape = _.invert(entityMap.escape);

  // Regexes containing the keys and values listed immediately above.
  var entityRegexes = {
    escape:   new RegExp('[' + _.keys(entityMap.escape).join('') + ']', 'g'),
    unescape: new RegExp('(' + _.keys(entityMap.unescape).join('|') + ')', 'g')
  };

  // Functions for escaping and unescaping strings to/from HTML interpolation.
  _.each(['escape', 'unescape'], function(method) {
    _[method] = function(string) {
      if (string == null) return '';
      return ('' + string).replace(entityRegexes[method], function(match) {
        return entityMap[method][match];
      });
    };
  });

  // If the value of the named `property` is a function then invoke it with the
  // `object` as context; otherwise, return it.
  _.result = function(object, property) {
    if (object == null) return void 0;
    var value = object[property];
    return _.isFunction(value) ? value.call(object) : value;
  };

  // Add your own custom functions to the Underscore object.
  _.mixin = function(obj) {
    each(_.functions(obj), function(name) {
      var func = _[name] = obj[name];
      _.prototype[name] = function() {
        var args = [this._wrapped];
        push.apply(args, arguments);
        return result.call(this, func.apply(_, args));
      };
    });
  };

  // Generate a unique integer id (unique within the entire client session).
  // Useful for temporary DOM ids.
  var idCounter = 0;
  _.uniqueId = function(prefix) {
    var id = ++idCounter + '';
    return prefix ? prefix + id : id;
  };

  // By default, Underscore uses ERB-style template delimiters, change the
  // following template settings to use alternative delimiters.
  _.templateSettings = {
    evaluate    : /<%([\s\S]+?)%>/g,
    interpolate : /<%=([\s\S]+?)%>/g,
    escape      : /<%-([\s\S]+?)%>/g
  };

  // When customizing `templateSettings`, if you don't want to define an
  // interpolation, evaluation or escaping regex, we need one that is
  // guaranteed not to match.
  var noMatch = /(.)^/;

  // Certain characters need to be escaped so that they can be put into a
  // string literal.
  var escapes = {
    "'":      "'",
    '\\':     '\\',
    '\r':     'r',
    '\n':     'n',
    '\t':     't',
    '\u2028': 'u2028',
    '\u2029': 'u2029'
  };

  var escaper = /\\|'|\r|\n|\t|\u2028|\u2029/g;

  // JavaScript micro-templating, similar to John Resig's implementation.
  // Underscore templating handles arbitrary delimiters, preserves whitespace,
  // and correctly escapes quotes within interpolated code.
  _.template = function(text, data, settings) {
    var render;
    settings = _.defaults({}, settings, _.templateSettings);

    // Combine delimiters into one regular expression via alternation.
    var matcher = new RegExp([
      (settings.escape || noMatch).source,
      (settings.interpolate || noMatch).source,
      (settings.evaluate || noMatch).source
    ].join('|') + '|$', 'g');

    // Compile the template source, escaping string literals appropriately.
    var index = 0;
    var source = "__p+='";
    text.replace(matcher, function(match, escape, interpolate, evaluate, offset) {
      source += text.slice(index, offset)
        .replace(escaper, function(match) { return '\\' + escapes[match]; });

      if (escape) {
        source += "'+\n((__t=(" + escape + "))==null?'':_.escape(__t))+\n'";
      }
      if (interpolate) {
        source += "'+\n((__t=(" + interpolate + "))==null?'':__t)+\n'";
      }
      if (evaluate) {
        source += "';\n" + evaluate + "\n__p+='";
      }
      index = offset + match.length;
      return match;
    });
    source += "';\n";

    // If a variable is not specified, place data values in local scope.
    if (!settings.variable) source = 'with(obj||{}){\n' + source + '}\n';

    source = "var __t,__p='',__j=Array.prototype.join," +
      "print=function(){__p+=__j.call(arguments,'');};\n" +
      source + "return __p;\n";

    try {
      render = new Function(settings.variable || 'obj', '_', source);
    } catch (e) {
      e.source = source;
      throw e;
    }

    if (data) return render(data, _);
    var template = function(data) {
      return render.call(this, data, _);
    };

    // Provide the compiled function source as a convenience for precompilation.
    template.source = 'function(' + (settings.variable || 'obj') + '){\n' + source + '}';

    return template;
  };

  // Add a "chain" function, which will delegate to the wrapper.
  _.chain = function(obj) {
    return _(obj).chain();
  };

  // OOP
  // ---------------
  // If Underscore is called as a function, it returns a wrapped object that
  // can be used OO-style. This wrapper holds altered versions of all the
  // underscore functions. Wrapped objects may be chained.

  // Helper function to continue chaining intermediate results.
  var result = function(obj) {
    return this._chain ? _(obj).chain() : obj;
  };

  // Add all of the Underscore functions to the wrapper object.
  _.mixin(_);

  // Add all mutator Array functions to the wrapper.
  each(['pop', 'push', 'reverse', 'shift', 'sort', 'splice', 'unshift'], function(name) {
    var method = ArrayProto[name];
    _.prototype[name] = function() {
      var obj = this._wrapped;
      method.apply(obj, arguments);
      if ((name == 'shift' || name == 'splice') && obj.length === 0) delete obj[0];
      return result.call(this, obj);
    };
  });

  // Add all accessor Array functions to the wrapper.
  each(['concat', 'join', 'slice'], function(name) {
    var method = ArrayProto[name];
    _.prototype[name] = function() {
      return result.call(this, method.apply(this._wrapped, arguments));
    };
  });

  _.extend(_.prototype, {

    // Start chaining a wrapped Underscore object.
    chain: function() {
      this._chain = true;
      return this;
    },

    // Extracts the result from a wrapped and chained object.
    value: function() {
      return this._wrapped;
    }

  });

}).call(this);

}

modularjs.loaded["lib.underscore"] = true;


var Templates = {

    PRECOMPILED: $H(),

    load: function(name, callback) {
        new Ajax.Request("templates/" + name + ".template.html", {

            asynchronous: false,
            
            method: "get",

            onSuccess: function(response) {
                Templates.PRECOMPILED[name] = _.template(response.responseText);
                callback && callback.defer();
            },

            onException: function(response, e) {
                console.log(response);
                console.log(e);
            }

        });

        return function() {
            if (!Templates.PRECOMPILED[name]) {
                console.error("Template not loaded yet!");
                return "";
            }
            return Templates.PRECOMPILED[name].apply(Templates.PRECOMPILED[name], arguments);
        }
    },

    toDOM: function(string) {
        var div = new Element('div');
        div.update(string);
        return div.firstChild;
    }

};

}

modularjs.loaded["fitbank.templates"] = true;




/**
 * Clase MenuRapido - Funciones para crear un menú rapido.
 */
var MenuRapido = Class.create({

    transacciones: null,

    seleccionado: null,

    cuenta: 0,

    menu: null,

    favs: {},

    template: Templates.load("menu-rapido"),

    templateTransacciones: Mobile && Templates.load("menu-rapido-transacciones"),

    initialize: function() {
        this.ventana = new Ventana({
            titulo: Mobile ? this.input : "Cargar nueva transacción",
            contenido: this.template(),
            fondo: true,
            destruirAlCerrar: false
        });

        this.elemento = this.ventana.contenido;
        this.input = this.elemento.select(".menu-rapido-input")[0];
        this.favoritos = this.elemento.select(".favoritos")[0];
        this.filtrosDiv = this.elemento.select(".menu")[0];
        this.resultadosDiv = this.elemento.select(".resultados")[0];

        Mobile && $('menu-rapido').update(this.resultadosDiv);

        this.input.on("keyup", this.keyup.bind(this));

        this.resultadosDiv.on("click", function(e) {
            this.activar(Event.element(e));
        }.bind(this));

        this.resultadosDiv.on("mouseover", function(e) {
            this.seleccionar(Event.element(e));
        }.bind(this));

        this.reset();
    },

    reset: function() {
        this.transacciones = new BSharpTree(function(x) {
            return x.n;
        });
        this.filtrosDiv.update("");
    },

    cargarMenu: function(menu) {
        var transacciones = $A();

        var cargarTransacciones = function(parent, item) {
            item.parent = parent;
            if (item.transaccion) {
                transacciones.push(item);
            }
            if (item.items) {
                item.items.each(cargarTransacciones.curry(item));
            }
        };

        if (menu.items) {
            var itemsArbol = $H();

            menu.items.each(function(item) {
                cargarTransacciones(null, item);

                if (item.items) {
                    item.items.each(function(subitem) {
                        if (!subitem.transaccion) {
                            itemsArbol.set(subitem.nombre, subitem);
                        }
                    });
                }
            }.bind(this));

            if (itemsArbol.size() > 0) {
                this.cargarArbolFiltros(itemsArbol.values());
            }
        }

        if (menu.favoritos) {
            this.cargarFavoritos(menu.favoritos);
        }

        this.cargarTransacciones(transacciones);
    },

    cargarArbolFiltros: function(items) {
        if (Mobile) return;

        var ul = new Element("ul", {
            className: "menu-rapido-arbol"
        });

        this.filtrosDiv.insert(ul);

        items.each(function(item) {
            this.cargarItem(item, ul);
        }, this);
    },

    cargarTransacciones: function(transacciones) {
        if (Mobile) {
            this.menu = new Element("div");
            this.menu.update(this.templateTransacciones({ tran: transacciones }));
        }
        transacciones.each(this.indexar.bind(this));
        this.llenaConTodo();
    },

    cargarItem: function(item, ul) {
        var li = new Element("li");
        ul.insert(li);

        var a = new Element("a", {
            href: "#"
        }).update(item.nombre);
        li.insert(a);

        a.on("click", (function(e) {
            this.input.value = "";
            this.query("p:" + item.nombre + "*");
            $E(e).cancelar();
        }).bind(this));

        a.on("dblclick", (function(e) {
            li.toggleClassName("show");
            $E(e).cancelar();
        }).bind(this));

        li.on("click", (function(e) {
            this.input.value = "";
            this.input.select();
            li.toggleClassName("show");
            $E(e).cancelar();
        }).bind(this));

        var ulSub = new Element("ul");
        item.items.each(function(item) {
            if (!item.transaccion) {
                this.cargarItem(item, ulSub);
            }
        }, this);

        if (ulSub.hasChildNodes()) {
            li.addClassName("subitems");
            li.insert(ulSub);
        }
    },

    cargarFavoritos: function(favoritos) {
        var f = 1;
        favoritos.each((function(fav) {
            var button = new Element("button", {
                title: fav.nombre
            }).update(fav.nombre);

            if (f <= 12) {
                button.insert({
                    top: new Element("span").update("F" + f)
                });

                this.favs[f] = function(e) {
                    this.activar(button);
                }.bind(this);

                f++;
            }

            button.contenido = fav;

            button.on("click", function(e) {
                this.activar(button);
            }.bind(this));

            this.favoritos.insert(button);
        }).bind(this));
    },

    ver: function() {
        this.ventana.ver();
        Mobile && this.limpiarResultados();
        this.llenaConTodo();
        this.input.activate.bind(this.input).delay(0.1);
    },

    esconder: function() {
        this.ventana.esconder();
        this.deseleccionar();
        this.input.value = "";
        !Mobile && this.resultadosDiv.update("");
    },

    alternar: function() {
        if (this.ventana.visible) {
            this.esconder();
        } else {
            this.ver();
        }
    },

    llenaConTodo: function() {
        if (!Mobile) return;

        var all = this.transacciones.getAllSingle();
        all.each(this.resultadosDiv.insert.bind(this.resultadosDiv));
    },

    limpiarResultados: function() {
        this.deseleccionar();
        this.resultadosDiv.childElements().each(Element.remove);
    },

    /**
     * @private
     */
    seleccionar: function(elemento) {
        if (Mobile) return;

        if (elemento && elemento.contenido) {
            var seleccionado = this.deseleccionar();
            this.seleccionado = elemento || seleccionado;

            if (this.seleccionado) {
                this.seleccionado.addClassName("seleccionado");
                this.seleccionado.ensureVisible();
            }
        }
    },

    /**
     * @private
     */
    deseleccionar: function() {
        if (Mobile) return;

        var seleccionado = this.seleccionado;

        this.seleccionado = null;

        if (seleccionado) {
            seleccionado.removeClassName("seleccionado");
        }

        return seleccionado;
    },

    /**
     * @private
     */
    activar: function(elemento) {
        elemento = elemento || this.seleccionado;

        if (Mobile) {
            $('entorno-formulario').hide();
            Mobile.snapper.close();
        }

        if (elemento) {
            if (elemento.nodeName.toLowerCase() === "span") {
                elemento = elemento.parentNode;
            }

            if (elemento.contenido) {
                this.esconder();
                Entorno.contexto.cargar({
                    subsistema: elemento.contenido.subsistema,
                    transaccion: elemento.contenido.transaccion
                });
            }
        }
    },

    /**
     * @private
     */
    keyup: function(e) {
        e = $E(e);

        switch (e.tecla) {
        case e.ARRIBA:
            if (this.seleccionado) {
                this.seleccionar(this.seleccionado.previous());
            }
            return;

        case e.ABAJO:
            if (this.seleccionado) {
                this.seleccionar(this.seleccionado.next());
            }
            return;

        case e.ENTER:
            this.activar();
            return;

        case e.ESC:
            this.esconder();
            return;
        }

        if (!this.input.value) {
            !Mobile && this.limpiarResultados();
            this.llenaConTodo();
            return;
        }

        if (!this.timeout) {
            var query = this.input.value;
            this.timeout = setTimeout(this.query.bind(this, query), 100);
        }
    },

    query: function(query) {
        this.limpiarResultados();
        var resultados = this.transacciones.search(query.toLowerCase());
        resultados.each(this.resultadosDiv.insert
                .bind(this.resultadosDiv));
        if (resultados.length > 0) {
            this.seleccionar(this.resultadosDiv.firstChild);
        }
        this.timeout = null;
    },

    /**
     * @private
     */
    indexar: function(contenido) {
        var elemento = this.getElemento(contenido);

        this.addIndice(contenido.subsistema, elemento);
        this.addIndice(contenido.transaccion, elemento);
        this.addIndice(contenido.nombre, elemento);
        this.addIndice(contenido.parent && contenido.parent.nombre, elemento);
        this.addIndice(contenido.subsistema + contenido.transaccion, elemento);

        this.addIndice("p:" + (contenido.parent && contenido.parent.nombre)
                + "*", elemento);
        this.addIndice("st:" + contenido.subsistema + contenido.transaccion
                + "*", elemento);
    },

    /**
     * @private
     */
    addIndice: function(texto, elemento) {
        if (texto) {
            this.transacciones.add(texto.toLowerCase(), elemento);
        }
    },

    /**
     * @private
     */
    getElemento: function(contenido) {
        var elemento;

        if (Mobile) {
            var elementName = contenido.subsistema + contenido.transaccion;

            elemento = this.menu.select('.' + elementName)[0];
        } else {
            elemento = new Element("div").update(contenido.nombre);

            if (contenido.transaccion) {
                elemento.insert({
                    top: new Element("span", {
                        className: "tag transaccion"
                    }).update(contenido.transaccion)
                });
            }

            if (contenido.subsistema) {
                elemento.insert({
                    top: new Element("span", {
                        className: "tag subsistema"
                    }).update(contenido.subsistema)
                });
            }
        }

        elemento.contenido = contenido;
        elemento.n = this.cuenta++;

        return elemento;
    }
});

}

modularjs.loaded["fitbank.ui.menurapido"] = true;


if (!modularjs.loaded["fitbank.ui.menubarra"]) {


/**
 * Clase MenuBarra - Funciones para crear un menú barra.
 */
var MenuBarra = Class.create( {

    initialize: function(elemento) {
        this.elemento = $(elemento);
        this.reset();
    },

    reset: function() {
        this.elemento.update("");
    },

    cargarMenu: function(menu) {
        var ul = new Element("ul", {
            className: "nav",
            id: "nav"
        });
        this.elemento.insert(ul);

        menu.items.each(function(item){
            this.cargarItem(item, ul, true);
        }, this);
    },

    cargarItem: function(item, ul, principal) {

        if(Mobile) {
            return;
        }

        var li = new Element("li", {
            className: "list-item"
        });
        ul.insert(li);

        var titulo = "";
        if (!principal) {
            if (item.transaccion){
                titulo += item.transaccion + " ";
            } else if (item.subsistema){
                titulo += item.subsistema + " ";
            }
        }

        titulo += item.nombre

        var a = new Element("a", {
            href: "#",
            tabIndex: -1
        }).update(titulo);
        li.insert(a);

        if (item.transaccion) {
            a.on("click", (function(e) {
                if(ul.parentNode.parentNode.parentNode.parentNode && ul.parentNode.parentNode.parentNode.parentNode.className != "nav") {
                    ul.parentNode.parentNode.parentNode.parentNode.hide();
                }
                ul.parentNode.parentNode.hide();
                ul.hide();
                Element.show.defer(ul);
                Element.show.defer(ul.parentNode.parentNode);
                if(ul.parentNode.parentNode.parentNode.parentNode && ul.parentNode.parentNode.parentNode.parentNode.className != "nav") {
                    Element.show.defer(ul.parentNode.parentNode.parentNode.parentNode);
                }
                Entorno.contexto.cargar({
                    subsistema: item.subsistema,
                    transaccion: item.transaccion
                });
            }).bind(this));
        }

        if (item.items && item.items.length) {
            var ulSub = new Element("ul");
            li.insert(ulSub);
            li.addClassName("sub");

            a.on("click", (function(e) {
                if(ul.className != "nav") {
                    if(ulSub.style.left != "40px") {
                        ulSub.style.left = "40px";
                    }else if(1024 - (e.pageX ? e.pageX : e.clientX) > 180 && ulSub.style.left != "-207px") {
                        ulSub.style.left = "140px";
                    }else {
                        ulSub.style.left = "-207px";
                    }
                }
            }).bind(this));

            a.on("mouseover", (function(e) {
                if(ul.className != "nav") {
                    if(1024 - (e.pageX ? e.pageX : e.clientX) < 180) {    // screen.availWidth <=> 1024
                        ulSub.style.left = "-207px";
                    }else if(ulSub.style.left != "140px") {
                        ulSub.style.left = "140px";
                    }
                    if((e.pageY ? e.pageY : e.clientY) > 140 && ulSub.style.top == "" && item.items.length > 2) {
                        var pos = e.pageY ? e.pageY : e.clientY;
                        pos = pos > 540 ? 540 : pos;
                        ulSub.style.top = "-" + Math.round(pos * pos * (item.items.length - 2) / 14000) + "px";
                    }
                }
            }).bind(this));

            item.items.each(function(item) {
                this.cargarItem(item, ulSub, false);
            }, this);
        }
    }

});

}

modularjs.loaded["fitbank.ui.menubarra"] = true;


/**
 * Namespace Menu - Funciones para manejar el menú.
 */
var Menu = {

    menuRapido: null,

    /**
     * Inicializa el menu pidiendo al backend una lista de conpañias.
     *
     * @private
     */
    init: function() {
        if (!$("entorno-barra-menu")) {
            Entorno.activar();
            Entorno.contexto.reset();
            return;
        }

        Menu.barra = new MenuBarra("entorno-barra-menu");
        Menu.menuRapido = new MenuRapido();

        Menu.idProceso = Estatus.iniciarProceso("Cargando compañías...");

        var request = new Ajax.Request('proc/' + GeneralRequestTypes.MENU, {
            parameters: 'menu=CIAS',
            onSuccess: Menu.llenarCias,
            onFailure: function() {
                Estatus.finalizarProceso(Util.getMensaje(Mensajes, 'fitbank.ui.menu.ERROR_CIAS'),
                        Menu.idProceso, "error");
            },
            onException: rethrow
        });

        Estatus.getProceso(Menu.idProceso).setRequest(request);
    },

    /**
     * Llena el combo de compañias con la respuesta del backend.
     *
     * @private
     */
    llenarCias: function(respuesta) {
        var menu = respuesta.responseJSON;

        if (!menu || !menu.items) {
            Estatus.finalizarProceso(Util.getMensaje(Mensajes, 'fitbank.ui.menu.ERROR_CIAS'),
                    Menu.idProceso, "error", "Resultado: "
                    + Util.encodeHTML(respuesta.responseText));
            return;
        } else {
            Estatus.finalizarProceso("OK", Menu.idProceso);
        }

        var nombre = new Element("div");
        $('cc').insert(nombre);
        var hashParts = document.location.hash &&
                document.location.hash.substring(1).split("/");

        if (menu.items.length == 1) {
            nombre.update(menu.items[0].nombre);
            Menu.cargarTrans(menu.items[0].compania);

        } else {
            var combo = new Element("select").update(respuesta.responseText);
            var seleccionar = new Element("option").update("--Seleccionar--");

            $('cc').insert(combo);
            nombre.hide();

            combo.insert(seleccionar);

            menu.items.each(function(item) {
                combo.insert(new Element("option", {
                    value: item.compania
                }).update(item.nombre));
            });

            nombre.on("click", function() {
                nombre.hide();
                combo.show();
            });

            combo.on("change", function() {
                if (combo.value) {
                    var seleccionado = combo.options[combo.selectedIndex];
                    Menu.cargarTrans(combo.value, combo.options.length >= 2);
                    nombre.update(seleccionado.innerHTML).show();
                    combo.hide();
                    Mobile && Mobile.preInitMenu();
                }
                try {
                    seleccionar.remove();
                } catch(ex) {
                    // Ignorar
                }
            });

            if(!Entorno.activo && hashParts) {
                var cia = parseInt(hashParts[0]);
                combo.select("option")[cia].selected = true;
                combo.fireDOMEvent("change");
            }
        }
    },

    /**
     * Hace un pedido al backend pidiendo una lista de transacciones.
     *
     * @private
     */
    cargarTrans: function(cia, openDialog) {
        Entorno.activar();
        Entorno.contexto.reset();
        var ventana;
        if(openDialog){
            ventana = new Ventana({
                titulo: "",
                contenido: "Estableciendo la compa&ntilde;&iacute;a, por favor espere..."
            });
            ventana.contenido.up().insert(new Element("div", {
                style: "text-align: center"
            }).insert(new Element("img", {
                src: "img/progreso2.gif",
                width: 56,
                height: 21
            })));
            ventana.ver();
        }

        new Ajax.Request('proc/menu', {
            parameters: 'menu=TRANS&cia=' + cia,
            onSuccess: function(respuesta) {
                Menu.llenarTrans(respuesta, openDialog ? ventana : null);
                Informacion.init.tryCatch();
            },
            onFailure: function(transport) {
                if (openDialog) {
                    ventana.cerrar();
                }
                var json = transport.responseJSON || {};
                Estatus.mensaje(json.mensajeUsuario ||
                    Util.getMensaje(Mensajes, 'fitbank.ui.menu.ERROR_TRANS'),
                    json.stackTrace || "", json.messageType || "error");
            },
            onException: rethrow
        });

        var pt = $('entorno-pt');
        if (pt) {
            pt.value = "";
        }
    },

    /**
     * Llena el menu de transacciones con la respuesta del backend.
     *
     * @private
     */
    llenarTrans: function(respuesta, ventana) {
        var menu = respuesta.responseJSON;

        Menu.barra.reset();
        Menu.menuRapido.reset();

        if (!menu || !menu.items) {
            Estatus.mensaje(Util.getMensaje(Mensajes, 'fitbank.ui.menu.ERROR_TRANS'), "Resultado: "
                    + Util.encodeHTML(respuesta.responseText), "error");
            ventana && ventana.cerrar();
            return;
        }

        Menu.barra.cargarMenu(menu);
        Menu.menuRapido.cargarMenu(menu);

        ventana && ventana.cerrar();
    }
};

}

modularjs.loaded["fitbank.ui.menu"] = true;


if (!modularjs.loaded["fitbank.ui.calculadora"]) {

if (!modularjs.loaded["lib.calculator.jquery-plugin"]) {
﻿/** Abstract base class for collection plugins v1.0.1.
	Written by Keith Wood (kbwood{at}iinet.com.au) December 2013.
	Licensed under the MIT (https://github.com/jquery/jquery/blob/master/MIT-LICENSE.txt) license. */
(function(){var j=false;window.JQClass=function(){};JQClass.classes={};JQClass.extend=function extender(f){var g=this.prototype;j=true;var h=new this();j=false;for(var i in f){h[i]=typeof f[i]=='function'&&typeof g[i]=='function'?(function(d,e){return function(){var b=this._super;this._super=function(a){return g[d].apply(this,a||[])};var c=e.apply(this,arguments);this._super=b;return c}})(i,f[i]):f[i]}function JQClass(){if(!j&&this._init){this._init.apply(this,arguments)}}JQClass.prototype=h;JQClass.prototype.constructor=JQClass;JQClass.extend=extender;return JQClass}})();(function($){JQClass.classes.JQPlugin=JQClass.extend({name:'plugin',defaultOptions:{},regionalOptions:{},_getters:[],_getMarker:function(){return'is-'+this.name},_init:function(){$.extend(this.defaultOptions,(this.regionalOptions&&this.regionalOptions[''])||{});var c=camelCase(this.name);$[c]=this;$.fn[c]=function(a){var b=Array.prototype.slice.call(arguments,1);if($[c]._isNotChained(a,b)){return $[c][a].apply($[c],[this[0]].concat(b))}return this.each(function(){if(typeof a==='string'){if(a[0]==='_'||!$[c][a]){throw'Unknown method: '+a;}$[c][a].apply($[c],[this].concat(b))}else{$[c]._attach(this,a)}})}},setDefaults:function(a){$.extend(this.defaultOptions,a||{})},_isNotChained:function(a,b){if(a==='option'&&(b.length===0||(b.length===1&&typeof b[0]==='string'))){return true}return $.inArray(a,this._getters)>-1},_attach:function(a,b){a=$(a);if(a.hasClass(this._getMarker())){return}a.addClass(this._getMarker());b=$.extend({},this.defaultOptions,this._getMetadata(a),b||{});var c=$.extend({name:this.name,elem:a,options:b},this._instSettings(a,b));a.data(this.name,c);this._postAttach(a,c);this.option(a,b)},_instSettings:function(a,b){return{}},_postAttach:function(a,b){},_getMetadata:function(d){try{var f=d.data(this.name.toLowerCase())||'';f=f.replace(/'/g,'"');f=f.replace(/([a-zA-Z0-9]+):/g,function(a,b,i){var c=f.substring(0,i).match(/"/g);return(!c||c.length%2===0?'"'+b+'":':b+':')});f=$.parseJSON('{'+f+'}');for(var g in f){var h=f[g];if(typeof h==='string'&&h.match(/^new Date\((.*)\)$/)){f[g]=eval(h)}}return f}catch(e){return{}}},_getInst:function(a){return $(a).data(this.name)||{}},option:function(a,b,c){a=$(a);var d=a.data(this.name);if(!b||(typeof b==='string'&&c==null)){var e=(d||{}).options;return(e&&b?e[b]:e)}if(!a.hasClass(this._getMarker())){return}var e=b||{};if(typeof b==='string'){e={};e[b]=c}this._optionsChanged(a,d,e);$.extend(d.options,e)},_optionsChanged:function(a,b,c){},destroy:function(a){a=$(a);if(!a.hasClass(this._getMarker())){return}this._preDestroy(a,this._getInst(a));a.removeData(this.name).removeClass(this._getMarker())},_preDestroy:function(a,b){}});function camelCase(c){return c.replace(/-([a-z])/g,function(a,b){return b.toUpperCase()})}$.JQPlugin={createPlugin:function(a,b){if(typeof a==='object'){b=a;a='JQPlugin'}a=camelCase(a);var c=camelCase(b.name);JQClass.classes[c]=JQClass.classes[a].extend(b);new JQClass.classes[c]()}}})(jQuery);

}

modularjs.loaded["lib.calculator.jquery-plugin"] = true;


if (!modularjs.loaded["lib.calculator.jquery-calculator"]) {
﻿/* http://keith-wood.name/calculator.html
   Calculator field entry extension for jQuery v2.0.1.
   Written by Keith Wood (kbwood{at}iinet.com.au) October 2008.
   Licensed under the MIT (https://github.com/jquery/jquery/blob/master/MIT-LICENSE.txt) licence. 
   Please attribute the author if you use it. */
(function($){var m='calculator';var n=['  BSCECA','_1_2_3_+@X','_4_5_6_-@U','_7_8_9_*@E','_0_._=_/'];var o='d';var p='b';var q='u';var r='c';var s='s';$.JQPlugin.createPlugin({name:m,defaultOptions:{showOn:'focus',buttonImage:'',buttonImageOnly:false,isOperator:null,showAnim:'show',showOptions:{},duration:'normal',appendText:'',useThemeRoller:false,calculatorClass:'',showFormula:false,prompt:'',layout:n,value:0,base:10,precision:10,memoryAsCookie:false,cookieName:'calculatorMemory',cookieExpires:24*60*60,cookiePath:'',useDegrees:false,constrainInput:true,onOpen:null,onButton:null,onClose:null},regionalOptions:{'':{decimalChar:'.',buttonText:'...',buttonStatus:'Open the calculator',closeText:'Close',closeStatus:'Close the calculator',useText:'Use',useStatus:'Use the current value',eraseText:'Erase',eraseStatus:'Erase the value from the field',backspaceText:'BS',backspaceStatus:'Erase the last digit',clearErrorText:'CE',clearErrorStatus:'Erase the last number',clearText:'CA',clearStatus:'Reset the calculator',memClearText:'MC',memClearStatus:'Clear the memory',memRecallText:'MR',memRecallStatus:'Recall the value from memory',memStoreText:'MS',memStoreStatus:'Store the value in memory',memAddText:'M+',memAddStatus:'Add to memory',memSubtractText:'M-',memSubtractStatus:'Subtract from memory',base2Text:'Bin',base2Status:'Switch to binary',base8Text:'Oct',base8Status:'Switch to octal',base10Text:'Dec',base10Status:'Switch to decimal',base16Text:'Hex',base16Status:'Switch to hexadecimal',degreesText:'Deg',degreesStatus:'Switch to degrees',radiansText:'Rad',radiansStatus:'Switch to radians',isRTL:false}},_getters:['isDisabled'],_curInst:null,_disabledFields:[],_showingCalculator:false,_showingKeystrokes:false,_keyDefs:{},digit:o,binary:p,unary:q,control:r,space:s,_mainDivClass:m+'-popup',_inlineClass:m+'-inline',_appendClass:m+'-append',_triggerClass:m+'-trigger',_disableClass:m+'-disabled',_inlineEntryClass:m+'-keyentry',_promptClass:m+'-prompt',_formulaClass:m+'-formula',_resultClass:m+'-result',_focussedClass:m+'-focussed',_keystrokeClass:m+'-keystroke',_rtlClass:m+'-rtl',_rowClass:m+'-row',_ctrlClass:m+'-ctrl',_baseActiveClass:m+'-base-active',_angleActiveClass:m+'-angle-active',_digitClass:m+'-digit',_operatorClass:m+'-oper',_memEmptyClass:m+'-mem-empty',_keyNameClass:m+'-keyname',_keyDownClass:m+'-key-down',_keyStrokeClass:m+'-keystroke',standardLayout:n,scientificLayout:['@X@U@E  BSCECA','DGRD    _ MC_ _7_8_9_+','SNASSRLG_ MR_ _4_5_6_-','CSACSQLN_ MS_ _1_2_3_*','TNATXYEX_ M+_ _0_.+-_/','PIRN1X  _ M-_   _%_='],addKeyDef:function(a,b,c,d,e,f,g,h){this._keyDefs[a]=[b,(typeof c==='boolean'?(c?this.binary:this.unary):c),d,e,f,g,h];if(f){this[f]=a}if(g){if(typeof g==='number'){this._keyCodes[g]=a}else{this._keyChars[g]=a}}return this},_init:function(){this.mainDiv=$('<div class="'+this._mainDivClass+'" style="display: none;"></div>').on('click.'+m,this._focusEntry);this._keyCodes={};this._keyChars={};this._super()},_instSettings:function(a,b){var c=a[0].nodeName.toLowerCase()!=='input';var d=(!c?a:$('<input type="text" class="'+this._inlineEntryClass+'"/>'));return{_input:d,_inline:c,memory:0,_mainDiv:(c?$('<div class="'+this._inlineClass+'"></div>'):this.mainDiv)}},_postAttach:function(a,b){if(b.options.memoryAsCookie){var c=this._getMemoryCookie(b);if(c&&!isNaN(c)){b.memory=c}}if(!b._inline&&a.is(':disabled')){this.disable(a[0])}},_optionsChanged:function(d,e,f){$.extend(e.options,f);if(this._curInst===e){this.hide()}d.empty().off('.'+e.name).siblings('.'+this._appendClass).remove().end().siblings('.'+this._triggerClass).remove().end().prev('.'+this._inlineEntryClass).remove();if(e.options.appendText){d[e.options.isRTL?'before':'after']('<span class="'+this._appendClass+'">'+e.options.appendText+'</span>')}if(!e._inline){if(e.options.showOn==='focus'||e.options.showOn==='both'){d.on('focus.'+e.name,this.show)}if(e.options.showOn==='button'||e.options.showOn==='both'||e.options.showOn==='opbutton'){var g=$(e.options.buttonImageOnly?$('<img/>').attr({src:e.options.buttonImage,alt:e.options.buttonStatus,title:e.options.buttonStatus}):$('<button type="button" title="'+e.options.buttonStatus+'"></button>').html(e.options.buttonImage===''?e.options.buttonText:$('<img/>').attr({src:e.options.buttonImage})));d[e.options.isRTL?'before':'after'](g);g.addClass(this._triggerClass).on('click.'+e.name,function(){if(t._showingCalculator&&t._lastInput===d[0]){t.hide()}else{t.show(d[0])}return false})}}e._input.on('keydown.'+e.name,this._doKeyDown).on('keyup.'+e.name,this._doKeyUp).on('keypress.'+e.name,this._doKeyPress);if(e._inline){d.append(e._input).append(e._mainDiv).on('click.'+e.name,function(){e._input.focus()});this._reset(e,'0');this._setValue(e);this._updateCalculator(e);e._mainDiv.on('keydown.'+e.name,this._doKeyDown).on('keyup.'+e.name,this._doKeyUp).on('keypress.'+e.name,this._doKeyPress);e._input.on('focus.'+e.name,function(){if(!t.isDisabled(d[0])){e._focussed=true;$('.'+t._resultClass,e._mainDiv).addClass(t._focussedClass)}}).on('blur.'+e.name,function(){e._focussed=false;$('.'+t._resultClass,e._mainDiv).removeClass(t._focussedClass)})}d.addClass(this._getMarker()).on('setData.'+e.name,function(a,b,c){e.options[b]=c}).on('getData.'+e.name,function(a,b){return e.options[b]}).data(e.name,e);e._input.data(e.name,e);if(e._inline){this._setValue(e)}this._updateCalculator(e)},_preDestroy:function(a,b){b._input.off('.'+b.name).removeData(b.name);a.empty().off('.'+b.name).siblings('.'+this._appendClass).remove().end().siblings('.'+this._triggerClass).remove().end().prev('.'+this._inlineEntryClass).remove()},enable:function(b){b=$(b);if(!b.hasClass(this._getMarker())){return}var c=b[0].nodeName.toLowerCase();if(c==='input'){b.prop('disabled',false).siblings('button.'+this._triggerClass).prop('disabled',false).end().siblings('img.'+this._triggerClass).css({opacity:'1.0',cursor:''})}else if(c==='div'||c==='span'){b.find('.'+this._inlineEntryClass+',button').prop('disabled',false).end().children('.'+this._disableClass).remove()}this._disabledFields=$.map(this._disabledFields,function(a){return(a===b[0]?null:a)})},disable:function(b){b=$(b);if(!b.hasClass(this._getMarker())){return}var c=b[0].nodeName.toLowerCase();if(c==='input'){b.prop('disabled',true).siblings('button.'+this._triggerClass).prop('disabled',true).end().siblings('img.'+this._triggerClass).css({opacity:'0.5',cursor:'default'})}else if(c==='div'||c==='span'){var d=b.children('.'+this._inlineClass);var e=d.offset();var f={left:0,top:0};d.parents().each(function(){if($(this).css('position')==='relative'){f=$(this).offset();return false}});b.find('.'+this._inlineEntryClass+',button').prop('disabled',true);if(b.find('.'+this._disableClass).length===0){b.prepend('<div class="'+this._disableClass+'" style="width: '+d.outerWidth()+'px; height: '+d.outerHeight()+'px; left: '+(e.left-f.left)+'px; top: '+(e.top-f.top)+'px;"></div>')}}this._disabledFields=$.map(this._disabledFields,function(a){return(a===b[0]?null:a)});this._disabledFields[this._disabledFields.length]=b[0]},isDisabled:function(a){return(a&&$.inArray(a,this._disabledFields)>-1)},show:function(a){a=a.target||a;if(t.isDisabled(a)||t._lastInput===a){return}var b=t._getInst(a);t.hide(null,'');t._lastInput=a;t._pos=t._findPos(a);t._pos[1]+=a.offsetHeight;var c=false;$(a).parents().each(function(){c|=$(this).css('position')==='fixed';return!c});var d={left:t._pos[0],top:t._pos[1]};t._pos=null;b._mainDiv.css({position:'absolute',display:'block',top:'-1000px',width:'auto'});if($.isFunction(b.options.onOpen)){b.options.onOpen.apply((b._input?b._input[0]:null),[(b._inline?b.curValue:b._input.val()),b])}t._reset(b,b._input.val());t._updateCalculator(b);d=t._checkOffset(b,d,c);b._mainDiv.css({position:(c?'fixed':'absolute'),display:'none',left:d.left+'px',top:d.top+'px'});var e=b.options.duration;e=(e=='normal'&&$.ui&&parseInt($.ui.version.substring(2))>=8?'_default':e);var f=function(){t._showingCalculator=true};if($.effects&&($.effects[b.options.showAnim]||($.effects.effect&&$.effects.effect[b.options.showAnim]))){var g=b._mainDiv.data();for(var h in g){if(h.match(/^ec\.storage\./)){g[h]=b._mainDiv.css(h.replace(/ec\.storage\./,''))}}b._mainDiv.data(g).show(b.options.showAnim,b.options.showOptions,e,f)}else{b._mainDiv[b.options.showAnim||'show']((b.options.showAnim?e:null),f)}if(!b.options.showAnim){f()}if(b._input[0].type!=='hidden'){b._input[0].focus()}t._curInst=b},_reset:function(a,b){b=''+(b||0);b=(a.options.decimalChar!=='.'?b.replace(new RegExp(a.options.decimalChar),'.'):b);a.curValue=(a.options.base===10?parseFloat(b):parseInt(b,a.options.base))||0;a.dispValue=this._setDisplay(a);a.prevValue=a._savedValue=0;a._pendingOp=a._savedOp=this._noOp;a._formula='';a._newValue=true},_getMemoryCookie:function(a){var b=new RegExp('^.*'+a.options.cookieName+'=([^;]*).*$');return parseFloat(document.cookie.replace(b,'$1'))},_setMemoryCookie:function(a){if(!a.options.memoryAsCookie){return}var b=a.options.cookieExpires;if(typeof b==='number'){var c=new Date();c.setTime(c.getTime()+b*1000);b=c.toUTCString()}else if(b.constructor===Date){b=c.toUTCString()}else{b=''}document.cookie=a.options.cookieName+'='+a.memory+'; expires='+b+'; path='+a.options.cookiePath},_setValue:function(a){a.curValue=a.options.value||0;a.dispValue=this._setDisplay(a)},_updateCalculator:function(a){var b=this._getBorders(a._mainDiv);a._mainDiv.html(this._generateHTML(a)).removeClass().addClass(a.options.calculatorClass+(a.options.useThemeRoller?' ui-widget ui-widget-content':'')+(a.options.isRTL?' '+t._rtlClass:'')+' '+(a._inline?this._inlineClass:this._mainDivClass));if(this.isDisabled(a.elem[0])){this.disable(a.elem[0])}if(this._curInst===a){a._input.focus()}},_getBorders:function(b){var c=function(a){return{thin:1,medium:3,thick:5}[a]||a};return[parseFloat(c(b.css('border-left-width'))),parseFloat(c(b.css('border-top-width')))]},_checkOffset:function(a,b,c){var d=a._input?this._findPos(a._input[0]):null;var e=window.innerWidth||document.documentElement.clientWidth;var f=window.innerHeight||document.documentElement.clientHeight;var g=document.documentElement.scrollLeft||document.body.scrollLeft;var h=document.documentElement.scrollTop||document.body.scrollTop;if(a.options.isRTL||(b.left+a._mainDiv.outerWidth()-g)>e){b.left=Math.max((c?0:g),d[0]+(a._input?a._input.outerWidth():0)-(c?g:0)-a._mainDiv.outerWidth())}else{b.left=Math.max((c?0:g),b.left-(c?g:0))}if((b.top+a._mainDiv.outerHeight()-h)>f){b.top=Math.max((c?0:h),d[1]-(c?h:0)-a._mainDiv.outerHeight())}else{b.top=Math.max((c?0:h),b.top-(c?h:0))}return b},_findPos:function(a){while(a&&(a.type==='hidden'||a.nodeType!==1)){a=a.nextSibling}var b=$(a).offset();return[b.left,b.top]},hide:function(a,b){var c=this._curInst;if(!c||(a&&c!==t._getInst(a))){return}if(this._showingCalculator){b=(b!=null?b:c.options.duration);b=(b==='normal'&&$.ui&&parseInt($.ui.version.substring(2))>=8?'_default':b);if($.effects&&($.effects[c.options.showAnim]||($.effects.effect&&$.effects.effect[c.options.showAnim]))){c._mainDiv.hide(c.options.showAnim,c.options.showOptions,b)}else{c._mainDiv[(c.options.showAnim==='slideDown'?'slideUp':(c.options.showAnim==='fadeIn'?'fadeOut':'hide'))](c.options.showAnim?b:null)}}if($.isFunction(c.options.onClose)){c.options.onClose.apply((c._input?c._input[0]:null),[(c._inline?c.curValue:c._input.val()),c])}if(this._showingCalculator){this._showingCalculator=false;this._lastInput=null}this._curInst=null},_checkExternalClick:function(a){if(!t._curInst){return}var b=$(a.target);if(!b.parents().andSelf().hasClass(t._mainDivClass)&&!b.hasClass(t._getMarker())&&!b.parents().andSelf().hasClass(t._triggerClass)&&t._showingCalculator){t.hide()}},_focusEntry:function(){if(t._curInst&&t._curInst._input){t._curInst._input.focus()}},_doKeyDown:function(e){var a=false;var b=t._getInst(e.target);var c=(b&&b._inline?$(e.target).parent()[0]:null);if(e.keyCode===9){t.mainDiv.stop(true,true);t.hide();if(b&&b._inline){b._input.blur()}}else if(t._showingCalculator||(c&&!t.isDisabled(c))){if(e.keyCode===18){if(!t._showingKeystrokes){b._mainDiv.find('.'+t._keystrokeClass).show();t._showingKeystrokes=true}a=true}else{var d=t._keyCodes[e.keyCode];if(d){$('button[data-keystroke="'+d+'"]',b._mainDiv).not(':disabled').click();a=true}}}else if(e.keyCode===36&&e.ctrlKey&&b&&!b._inline){t.show(this)}if(a){e.preventDefault();e.stopPropagation()}return!a},_doKeyUp:function(e){if(t._showingKeystrokes){var a=t._getInst(e.target);a._mainDiv.find('.'+t._keystrokeClass).hide();t._showingKeystrokes=false}},_doKeyPress:function(e){var a=t._getInst(e.target);if(!a){return true}var b=(a&&a._inline?$(e.target).parent()[0]:null);var c=String.fromCharCode(e.charCode===undefined?e.keyCode:e.charCode);var d=a.options.isOperator||t.isOperator;if(!t._showingCalculator&&!b&&(a.options.showOn==='operator'||a.options.showOn==='opbutton')&&d.apply(a._input,[c,e,a._input.val(),a.options.base,a.options.decimalChar])){t.show(this);t._showingCalculator=true}if(t._showingCalculator||(b&&!t.isDisabled(b))){var f=t._keyChars[c===a.options.decimalChar?'.':c];if(f){$('button[data-keystroke="'+f+'"]',a._mainDiv).not(':disabled').click()}return false}if(c>=' '&&a.options.constrainInput){var g=new RegExp('^-?'+(a.options.base===10?'[0-9]*(\\'+a.options.decimalChar+'[0-9]*)?':'['+'0123456789abcdef'.substring(0,a.options.base)+']*')+'$');return(a._input.val()+c).toLowerCase().match(g)!=null}return true},isOperator:function(a,b,c,d,e){return a>' '&&!(a==='-'&&c==='')&&('0123456789abcdef'.substr(0,d)+'.'+e).indexOf(a.toLowerCase())===-1},_generateHTML:function(a){var b=(!a.options.prompt?'':'<div class="'+this._promptClass+(a.options.useThemeRoller?' ui-widget-header ui-corner-all':'')+'">'+a.options.prompt+'</div>')+'<div class="'+this._resultClass+(a.options.useThemeRoller?' ui-widget-header':'')+(a._focussed?' '+this._focussedClass:'')+'">'+(a.options.showFormula?'<span class="'+this._formulaClass+'">'+a._formula+'</span>':'')+'<span>'+a.dispValue+'</span></div>';for(var i=0;i<a.options.layout.length;i++){b+='<div class="'+this._rowClass+'">';for(var j=0;j<a.options.layout[i].length;j+=2){var c=a.options.layout[i].substr(j,2);var d=this._keyDefs[c]||this._keyDefs['??'];var e=(d[0].charAt(0)==='#'?a.options[d[0].substr(1)+'Text']:d[0]);var f=(d[0].charAt(0)==='#'?a.options[d[0].substr(1)+'Status']:'');var g=(d[3]?d[3].split(' '):[]);for(var k=0;k<g.length;k++){g[k]=a.name+'-'+g[k]}g=g.join(' ');var h=(a.options.useThemeRoller?' ui-state-active':'');var l=(a.options.useThemeRoller?' ui-state-highlight':'');b+=(d[1]===this.space?'<span class="'+a.name+'-'+d[3]+'"></span>':(a._inline&&(d[2]==='._close'||d[2]==='._erase')?'':'<button type="button" data-keystroke="'+c+'"'+(d[1]===this.control?' class="'+this._ctrlClass+(d[0].match(/^#base/)?(d[0].replace(/^#base/,'')===a.options.base?h||' '+this._baseActiveClass:l):(d[0]==='#degrees'?(a.options.useDegrees?h||' '+this._angleActiveClass:l):(d[0]==='#radians'?(!a.options.useDegrees?h||' '+this._angleActiveClass:l):l))):(d[1]===this.digit?(parseInt(d[0],16)>=a.options.base||(a.options.base!==10&&d[0]==='.')?' disabled="disabled"':'')+' class="'+this._digitClass:(d[1]===this.binary?' class="'+this._operatorClass:' class="'+this._operatorClass+(d[0].match(/^#mem(Clear|Recall)$/)&&!a.memory?' '+this._memEmptyClass:''))))+(a.options.useThemeRoller?' ui-state-default':'')+(g?' '+g:'')+'" '+(f?'title="'+f+'"':'')+'>'+(c==='_.'?a.options.decimalChar:e)+(d[5]&&d[5]!==d[0]?'<span class="'+this._keystrokeClass+(a.options.useThemeRoller?' ui-state-error':'')+(d[6]?' '+this._keyNameClass:'')+'">'+(d[6]||d[5])+'</span>':'')+'</button>'))}b+='</div>'}b+='<div style="clear: both;"></div>';b=$(b);b.find('button').on('mouseover.'+a.name,function(){t._saveClasses=this.className}).on('mousedown.'+a.name,function(){$(this).addClass(this._keyDownClass+(a.options.useThemeRoller?' ui-state-active':''))}).on('mouseup.'+a.name,function(){$(this).removeClass().addClass(t._saveClasses)}).on('mouseout.'+a.name,function(){$(this).removeClass().addClass(t._saveClasses)}).on('click.'+a.name,function(){t._handleButton(a,$(this))});return b},_setDisplay:function(a){var b=new Number(a.curValue).toFixed(a.options.precision).valueOf();var c=b.replace(/^.+(e.+)$/,'$1').replace(/^[^e].*$/,'');if(c){b=new Number(b.replace(/e.+$/,'')).toFixed(a.options.precision).valueOf()}return parseFloat(b.replace(/0+$/,'')+c).toString(a.options.base).toUpperCase().replace(/\./,a.options.decimalChar)},_sendButton:function(a,b){if($.isFunction(a.options.onButton)){a.options.onButton.apply((a._input?a._input[0]:null),[b,a.dispValue,a])}},_handleButton:function(a,b){var c=this._keyDefs[b.data('keystroke')];if(!c){return}var d=b.text().substr(0,b.text().length-b.children('.'+this._keyStrokeClass).text().length);switch(c[1]){case this.control:c[2].apply(this,[a,d]);break;case this.digit:this._digit(a,d);break;case this.binary:this._binaryOp(a,c[2],d);break;case this.unary:this._unaryOp(a,c[2],d);break}if(t._showingCalculator||a._inline){a._input.focus()}},_noOp:function(a){},_digit:function(a,b){a.dispValue=(a._newValue?'':a.dispValue);if(b===a.options.decimalChar&&a.dispValue.indexOf(b)>-1){return}a.dispValue=(a.dispValue+b).replace(/^0(\d)/,'$1').replace(new RegExp('^(-?)([\\.'+a.options.decimalChar+'])'),'$10$2');a._formula+=b;if(a.options.decimalChar!=='.'){a.dispValue=a.dispValue.replace(new RegExp('^'+a.options.decimalChar),'0.')}var c=(a.options.decimalChar!=='.'?a.dispValue.replace(new RegExp(a.options.decimalChar),'.'):a.dispValue);a.curValue=(a.options.base===10?parseFloat(c):parseInt(c,a.options.base));a._newValue=false;this._sendButton(a,b);this._updateCalculator(a)},_binaryOp:function(a,b,c){if(!a._newValue&&a._pendingOp){a._pendingOp(a);a.curValue=(a.options.base===10?a.curValue:Math.floor(a.curValue));a.dispValue=this._setDisplay(a)}a.prevValue=a.curValue;a._newValue=true;a._pendingOp=b;a._formula=a._formula.replace(/\D$/,'')+c;this._sendButton(a,c);this._updateCalculator(a)},_add:function(a){a.curValue=a.prevValue+a.curValue},_subtract:function(a){a.curValue=a.prevValue-a.curValue},_multiply:function(a){a.curValue=a.prevValue*a.curValue},_divide:function(a){a.curValue=a.prevValue/a.curValue},_power:function(a){a.curValue=Math.pow(a.prevValue,a.curValue)},_unaryOp:function(a,b,c){a._newValue=true;b.apply(this,[a]);a.curValue=(a.options.base===10?a.curValue:Math.floor(a.curValue));a.dispValue=this._setDisplay(a);a._formula+=(c==='='?'':' '+c+' ');this._sendButton(a,c);this._updateCalculator(a)},_plusMinus:function(a){a.curValue=-1*a.curValue;a.dispValue=this._setDisplay(a);a._newValue=false},_pi:function(a){a.curValue=Math.PI},_percent:function(a){if(a._pendingOp===this._add){a.curValue=a.prevValue*(1+a.curValue/100)}else if(a._pendingOp===this._subtract){a.curValue=a.prevValue*(1-a.curValue/100)}else if(a._pendingOp===this._multiply){a.curValue=a.prevValue*a.curValue/100}else if(a._pendingOp===this._divide){a.curValue=a.prevValue/a.curValue*100}a._savedOp=a._pendingOp;a._pendingOp=this._noOp},_equals:function(a){if(a._pendingOp===this._noOp){if(a._savedOp!==this._noOp){a.prevValue=a.curValue;a.curValue=a._savedValue;a._savedOp(a)}}else{a._savedOp=a._pendingOp;a._savedValue=a.curValue;a._pendingOp(a);a._pendingOp=this._noOp}a._formula=''},_memAdd:function(a){a.memory+=a.curValue;this._setMemoryCookie(a)},_memSubtract:function(a){a.memory-=a.curValue;this._setMemoryCookie(a)},_memStore:function(a){a.memory=a.curValue;this._setMemoryCookie(a)},_memRecall:function(a){a.curValue=a.memory},_memClear:function(a){a.memory=0;this._setMemoryCookie(a)},_sin:function(a){this._trig(a,Math.sin)},_cos:function(a){this._trig(a,Math.cos)},_tan:function(a){this._trig(a,Math.tan)},_trig:function(a,b,c){a.curValue=b(a.curValue*(a.options.useDegrees?Math.PI/180:1))},_asin:function(a){this._atrig(a,Math.asin)},_acos:function(a){this._atrig(a,Math.acos)},_atan:function(a){this._atrig(a,Math.atan)},_atrig:function(a,b,c){a.curValue=b(a.curValue);if(a.options.useDegrees){a.curValue=a.curValue/Math.PI*180}},_inverse:function(a){a.curValue=1/a.curValue},_log:function(a){a.curValue=Math.log(a.curValue)/Math.log(10)},_ln:function(a){a.curValue=Math.log(a.curValue)},_exp:function(a){a.curValue=Math.exp(a.curValue)},_sqr:function(a){a.curValue*=a.curValue},_sqrt:function(a){a.curValue=Math.sqrt(a.curValue)},_random:function(a){a.curValue=Math.random()},_base2:function(a,b){this._changeBase(a,b,2)},_base8:function(a,b){this._changeBase(a,b,8)},_base10:function(a,b){this._changeBase(a,b,10)},_base16:function(a,b){this._changeBase(a,b,16)},_changeBase:function(a,b,c){a.options.base=c;a.curValue=(c===10?a.curValue:Math.floor(a.curValue));a.dispValue=this._setDisplay(a);a._newValue=true;this._sendButton(a,b);this._updateCalculator(a)},_degrees:function(a,b){this._degreesRadians(a,b,true)},_radians:function(a,b){this._degreesRadians(a,b,false)},_degreesRadians:function(a,b,c){a.options.useDegrees=c;this._sendButton(a,b);this._updateCalculator(a)},_undo:function(a,b){a.dispValue=a.dispValue.substr(0,a.dispValue.length-1)||'0';a.curValue=(a.options.base===10?parseFloat(a.dispValue):parseInt(a.dispValue,a.options.base));a._formula=a._formula.replace(/[\.\d]$/,'');this._sendButton(a,b);this._updateCalculator(a)},_clearError:function(a,b){a.dispValue='0';a.curValue=0;a._formula=a._formula.replace(/[\.\d]+$/,'');a._newValue=true;this._sendButton(a,b);this._updateCalculator(a)},_clear:function(a,b){this._reset(a,0);this._sendButton(a,b);this._updateCalculator(a)},_close:function(a,b){this._finished(a,b,a._input.val())},_use:function(a,b){if(a._pendingOp!==this._noOp){this._unaryOp(a,this._equals,b)}this._finished(a,b,a.dispValue)},_erase:function(a,b){this._reset(a,0);this._updateCalculator(a);this._finished(a,b,'')},_finished:function(a,b,c){if(a._inline){this._curInst=a}else{a._input.val(c)}this._sendButton(a,b);this.hide(a._input[0])}});var t=$.calculator;var u=[['_0','0',t.digit,null,'','0','0'],['_1','1',t.digit,null,'','1','1'],['_2','2',t.digit,null,'','2','2'],['_3','3',t.digit,null,'','3','3'],['_4','4',t.digit,null,'','4','4'],['_5','5',t.digit,null,'','5','5'],['_6','6',t.digit,null,'','6','6'],['_7','7',t.digit,null,'','7','7'],['_8','8',t.digit,null,'','8','8'],['_9','9',t.digit,null,'','9','9'],['_A','A',t.digit,null,'hex-digit','A','a'],['_B','B',t.digit,null,'hex-digit','B','b'],['_C','C',t.digit,null,'hex-digit','C','c'],['_D','D',t.digit,null,'hex-digit','D','d'],['_E','E',t.digit,null,'hex-digit','E','e'],['_F','F',t.digit,null,'hex-digit','F','f'],['_.','.',t.digit,null,'decimal','DECIMAL','.'],['_+','+',t.binary,t._add,'arith add','ADD','+'],['_-','-',t.binary,t._subtract,'arith subtract','SUBTRACT','-'],['_*','*',t.binary,t._multiply,'arith multiply','MULTIPLY','*'],['_/','/',t.binary,t._divide,'arith divide','DIVIDE','/'],['_%','%',t.unary,t._percent,'arith percent','PERCENT','%'],['_=','=',t.unary,t._equals,'arith equals','EQUALS','='],['+-','±',t.unary,t._plusMinus,'arith plus-minus','PLUS_MINUS','#'],['PI','π',t.unary,t._pi,'pi','PI','p'],['1X','1/x',t.unary,t._inverse,'fn inverse','INV','i'],['LG','log',t.unary,t._log,'fn log','LOG','l'],['LN','ln',t.unary,t._ln,'fn ln','LN','n'],['EX','eⁿ',t.unary,t._exp,'fn exp','EXP','E'],['SQ','x²',t.unary,t._sqr,'fn sqr','SQR','@'],['SR','√',t.unary,t._sqrt,'fn sqrt','SQRT','!'],['XY','x^y',t.binary,t._power,'fn power','POWER','^'],['RN','rnd',t.unary,t._random,'random','RANDOM','?'],['SN','sin',t.unary,t._sin,'trig sin','SIN','s'],['CS','cos',t.unary,t._cos,'trig cos','COS','o'],['TN','tan',t.unary,t._tan,'trig tan','TAN','t'],['AS','asin',t.unary,t._asin,'trig asin','ASIN','S'],['AC','acos',t.unary,t._acos,'trig acos','ACOS','O'],['AT','atan',t.unary,t._atan,'trig atan','ATAN','T'],['MC','#memClear',t.unary,t._memClear,'memory mem-clear','MEM_CLEAR','x'],['MR','#memRecall',t.unary,t._memRecall,'memory mem-recall','MEM_RECALL','r'],['MS','#memStore',t.unary,t._memStore,'memory mem-store','MEM_STORE','m'],['M+','#memAdd',t.unary,t._memAdd,'memory mem-add','MEM_ADD','>'],['M-','#memSubtract',t.unary,t._memSubtract,'memory mem-subtract','MEM_SUBTRACT','<'],['BB','#base2',t.control,t._base2,'base base2','BASE_2','B'],['BO','#base8',t.control,t._base8,'base base8','BASE_8','C'],['BD','#base10',t.control,t._base10,'base base10','BASE_10','D'],['BH','#base16',t.control,t._base16,'base base16','BASE_16','H'],['DG','#degrees',t.control,t._degrees,'angle degrees','DEGREES','G'],['RD','#radians',t.control,t._radians,'angle radians','RADIANS','R'],['BS','#backspace',t.control,t._undo,'undo','UNDO',8,'BSp'],['CE','#clearError',t.control,t._clearError,'clear-error','CLEAR_ERROR',36,'Hom'],['CA','#clear',t.control,t._clear,'clear','CLEAR',35,'End'],['@X','#close',t.control,t._close,'close','CLOSE',27,'Esc'],['@U','#use',t.control,t._use,'use','USE',13,'Ent'],['@E','#erase',t.control,t._erase,'erase','ERASE',46,'Del'],['  ','',t.space,null,'space','SPACE'],['_ ','',t.space,null,'half-space','HALF_SPACE'],['??','??',t.unary,t._noOp]];$.each(u,function(i,a){t.addKeyDef.apply(t,a)});$(function(){$('body').append(t.mainDiv).on('mousedown.'+m,t._checkExternalClick)})})(jQuery);

}

modularjs.loaded["lib.calculator.jquery-calculator"] = true;


if (!modularjs.loaded["lib.calculator.jquery-calculator-es"]) {
﻿/* http://keith-wood.name/calculator.html
   Spanish initialisation for the jQuery calculator extension
   Written by David Esperalta (http://www.davidesperalta.com) October 2008. */
(function($) { // hide the namespace
	$.calculator.regionalOptions['es'] = {
		decimalChar: ',',
		buttonText: '...', buttonStatus: 'Abrir la calculadora',
		closeText: 'Cerrar', closeStatus: 'Cerrar la calculadora',
		useText: 'Usar', useStatus: 'Usar el valor actual',
		eraseText: 'Borrar', eraseStatus: 'Borrar el valor actual',
		backspaceText: 'BS', backspaceStatus: 'Borrar el &uacute;ltimo d&iacute;gito',
		clearErrorText: 'CE', clearErrorStatus: 'Borrar el &uacute;ltimo n&uacute;mero',
		clearText: 'CA', clearStatus: 'Reiniciar el c&aacute;lculo',
		memClearText: 'MC', memClearStatus: 'Borrar la memoria',
		memRecallText: 'MR', memRecallStatus: 'Retomar el valor de la memoria',
		memStoreText: 'MS', memStoreStatus: 'Guardar el valor en la memoria',
		memAddText: 'M+', memAddStatus: 'Añadir en la memoria',
		memSubtractText: 'M-', memSubtractStatus: 'Quitar de la memoria',
		base2Text: 'Bin', base2Status: 'Cambiar al modo Binario',
		base8Text: 'Oct', base8Status: 'Cambiar al modo Octal',
		base10Text: 'Dec', base10Status: 'Cambiar al modo Decimal',
		base16Text: 'Hex', base16Status: 'Cambiar al modo Hexadecimal',
		degreesText: 'Deg', degreesStatus: 'Cambiar al modo Grados',
		radiansText: 'Rad', radiansStatus: 'Cambiar al modo Radianes',
		isRTL: false};
	$.calculator.setDefaults($.calculator.regionalOptions['es']);
})(jQuery);

}

modularjs.loaded["lib.calculator.jquery-calculator-es"] = true;


/**
 * Namespace Calculadora - Define funciones para manejo de la calculadora.
 */
var Calculadora = {

    init: function() {
        window.$calc = jQuery.calculator
    },

    ver: function() {
        var el = new Element("div");

        var ventana = new Ventana({
            titulo: "Calculadora",
            contenido: el,
            verFondo: false
        });

        var value = c.$V(c.formulario.controlConFoco, c.formulario.registroActivo);

        jQuery(el).calculator({

            value: isNaN(value) ? 0 : value,

            calculatorClass: 'noborder',

            decimalChar: '.',

            backspaceText: '⇤',

            clearText: 'C',

            layout: [
                '_ MCM+MR_ _%',
                '_ CABSSR_ _/',
                '_ _7_8_9_ _+',
                '_ _4_5_6_ _-',
                '_ _1_2_3_ _*',
                '_ _0+-_._ _=',
                '_   ' + $calc.USE
            ],

            onClose: function(value, inst) {
                ventana.cerrar();
                var curr = c.$N(c.formulario.controlConFoco, c.formulario.registroActivo || 0);
                if (curr && value) {
                    curr.changeValue(value);
                }
            }

        });

        ventana.ver();
    }

};

Calculadora.init();

}

modularjs.loaded["fitbank.ui.calculadora"] = true;


/**
 * Namespace Teclas - Define funciones para manejo del teclado en general.
 */
var Teclas = {

    ACCIONES: {
        ayuda: {
            nombre: "ayuda",
            titulo: "Ayuda",
            evento: function() {
                c.ayudar();
            }
        },

        manualTecnico: {
            nombre: "manual_tecnico",
            titulo: "Manual Tecnico",
            evento: function() {
                c.manualTecnico();
            }
        },

        nueva: {
            nombre: "nueva",
            titulo: "Nueva Ventana",
            evento: function() {
                window.open(document.location.href, "", "fullscreen=yes");
            }
        },

        menu: {
            nombre: "menu",
            titulo: "Menu",
            evento: function() {
                c.menuRapido();
            }
        },

        dispensadora: {
            nombre: "dispensadora",
            titulo: "Dispensadora",
            evento: function() {
                Dispensadora.mostrar();
            }
        },

        salir: {
            nombre: "salir",
            titulo: "Cerrar Sesión",
            evento: function() {
                if (confirm("Acepta cerrar la sesión")) {
                    new Ajax.Request("proc/" + GeneralRequestTypes.CADUCAR, {
                        onSuccess: function() {
                            setTimeout(function() {
                                var ww = window.open(window.location, '_self');
                                ww.close();
                            }, 1000);
                        }
                    });

                    document.location.href = "sesioncerrada.html";
                }
            }
        },

        recargar: {
            nombre: "recargar",
            titulo: "Recargar",
            evento: function() {
                if (c.revisarCambios()) {
                    return;
                }

                c.recargar();
            }
        },

        limpiar: {
            nombre: "limpiar",
            titulo: "Limpiar",
            evento: function() {
                c.limpiar();
            }
        },

        borrarCache: {
            nombre: "borrarCache",
            titulo: "Borrar Cache",
            evento: function() {
                c.borrarCache();
            }
        },

        calendario: {
            nombre: "calendario",
            titulo: "Ver calendario",
            evento: function() {
                // FIXME: usar scwShow. Ver Calendar.js en el proyecto
                // formas
            }
        },

        calculadora: {
            nombre: "calculadora",
            titulo: "Ver calculadora",
            evento: function() {
                Calculadora.ver();
            }
        },

        anterior: {
            nombre: "anterior",
            titulo: "Anterior",
            evento: function() {
                c.consultar(-1);
            }
        },

        consultar: {
            nombre: "consultar",
            titulo: "Consultar",
            evento: function() {
                c.consultar();
            }
        },

        consultar0: {
            nombre: "consultar0",
            titulo: "Consultar 0",
            evento: function() {
                c.consultar(null, null, true);
            }
        },

        siguiente: {
            nombre: "siguiente",
            titulo: "Siguiente",
            evento: function() {
                c.consultar(1);
            }
        },

        guardar: {
            nombre: "guardar",
            titulo: "Guardar",
            evento: function() {
                c.mantener();
            }
        },

        version: {
            nombre: "version",
            titulo: "Versión",
            evento: function() {
                c.mostrarVersion();
            }
        },

        sinevento: {
            nombre: "sinevento",
            titulo: "Sin evento",
            evento: function () {
                console && console.log("No existe un evento definido para esta tecla");
            }
        }
    },

    init: function(elemento) {
        Teclas.elemento = $(elemento);

        if (!Teclas.elemento) {
            return;
        }

        Event.on(document, 'keydown', Teclas.procesar);

        $R(1, 12).each(function(i) {
            var nombre = "f" + i;
            var t = Teclas.BINDINGS[nombre];

            Teclas[nombre] = function(e) {
                e = $E(e);

                var fav = false;
                try {
                    fav = Menu.menuRapido.ventana.visible && Menu.menuRapido.favs[i]
                } catch (e) {
                    // Ignore
                }

                if (fav) {
                    fav(e);
                } else if (!Entorno.bloqueado() && !Entorno.lv) {
                    if (c.formulario && c.formulario["onF" + i]) {
                        var ret = c.formulario["onF" + i](e);
                        if (ret !== true) {
                            return;
                        }
                    }

                    if (!t) {
                        return;
                    }

                    var funcion = t.evento || t.normal.evento;

                    if (e && e.ctrl) {
                        funcion = t.ctrl && t.ctrl.evento;
                    } else if (e && e.alt) {
                        funcion = t.alt && t.alt.evento;
                    } else if (e && e.shift) {
                        funcion = t.shift && t.shift.evento;
                    }

                    if (funcion) {
                        c.refrescarFoco();
                        funcion.defer();
                    }
                }
            };

            if (t) {
                t = t.normal || t;

                if (t.nombre === "sinevento") {
                    return;
                }

                var img = new Element("img", {
                    src: "img/teclas/" + t.nombre + ".png",
                    alt: t.titulo
                });

                var span = new Element("span").update(nombre.toUpperCase());

                var tecla = new Element("button", {
                    className: "tecla " + t.nombre,
                    title: t.titulo,
                    tabIndex: -1
                }).update(img).insert(span);

                tecla.on("click", Teclas[nombre]);

                Teclas.elemento.insert(tecla);
            }
        });

        var alternarTeclas = new Element("div", {
            'id': "entorno-boton-alternar-teclas"
        });

        alternarTeclas.on("click", Element.toggle.curry(Teclas.elemento));

        Element.insert(document.body, alternarTeclas);
    },

    f: function(f) {
        return Teclas["f" + f];
    },

    procesar: function(e) {
        e = $E(e);

        if (e.esFuncion()) {
            e.cancelar();
        }

        switch (e.tecla) {
        case e.F1:
            return Teclas.f1(e);

        case e.F2:
            return Teclas.f2(e);

        case e.F3:
            return Teclas.f3(e);

        case e.F4:
            return Teclas.f4(e);

        case e.F5:
            return Teclas.f5(e);

        case e.F6:
            return Teclas.f6(e);

        case e.F7:
            return Teclas.f7(e);

        case e.F8:
            return Teclas.f8(e);

        case e.F9:
            return Teclas.f9(e);

        case e.F10:
            return Teclas.f10(e);

        case e.F11:
            return Teclas.f11(e);

        case e.F12:
            return Teclas.f12(e);

        case e.BACKSPACE:
            if (Prototype.Browser.IE) {
                var el = e.elemento;
                var type = el && el.type;
                if(!el || (type != 'text' && type != 'password'
                    && type != 'file' && el.tagName != 'TEXTAREA')) {
                    e.cancelar();
                }
            }
            return false;

        default:
            return false;
        }
    },

    esconder: function() {
        Teclas.elemento && Teclas.elemento.hide();
    },

    mostrar: function() {
        Teclas.elemento && Teclas.elemento.show();
    }

};

Teclas.BINDINGS = {

    f1: Teclas.ACCIONES.ayuda,

    f2: {
        normal: Teclas.ACCIONES.recargar,
        shift: Teclas.ACCIONES.limpiar,
        ctrl: Teclas.ACCIONES.borrarCache
    },

    f3: Mobile && Teclas.ACCIONES.limpiar,

    f4: {
        normal: Teclas.ACCIONES.salir,
        alt: Teclas.ACCIONES.salir
    },

    f5: Teclas.ACCIONES.sinevento,

    f6: Teclas.ACCIONES.calculadora,

    f7: {
        normal: Teclas.ACCIONES.consultar,
        shift: Teclas.ACCIONES.consultar
    },

    f8: Teclas.ACCIONES.anterior,

    f9: Teclas.ACCIONES.siguiente,

    f10: Teclas.ACCIONES.sinevento,

    f11: Teclas.ACCIONES.menu,

    f12: Teclas.ACCIONES.guardar

};

Teclas.KEYMAP = {};

$H(Teclas.BINDINGS).each(function(pair) {
    var keyName = pair.key.toUpperCase();

    if (pair.value.evento || pair.value.normal) {
        Teclas.KEYMAP[pair.value.nombre || pair.value.normal.nombre] = keyName;
    }
    if (pair.value.shift) {
        Teclas.KEYMAP[pair.value.shift.nombre] = "Shift " + keyName;
    }
    if (pair.value.alt) {
        Teclas.KEYMAP[pair.value.alt.nombre] = "Alt " + keyName;
    }
    if (pair.value.ctrl) {
        Teclas.KEYMAP[pair.value.ctrl.nombre] = "Ctrl " + keyName;
    }
});

}

modularjs.loaded["fitbank.ui.teclas"] = true;




/**
 * Espacio horizontal que se debe guardar para poner barras de scroll
 */
var WIDTH_SPACE_NORMAL = 20;

/**
 * Espacio vertical que se debe guardar para poner barras de scroll
 * (contando tambien barras de herramientas, de teclas, etc).
 */
var HEIGHT_SPACE_NORMAL = 200;

/**
 * Espacio vertical que se debe guardar para poner barras de scroll
 * (contando tambien barras de herramientas, etc) menos las teclas.
 * Para mostrar aplicaciones remotas unicamente
 */
var HEIGHT_SPACE_NO_KEYS = 80;

/**
 * Espacio vertical que se debe guardar para poner barras de scroll
 * (contando tambien barras de herramientas, etc) menos las teclas.
 * Para mostrar aplicaciones remotas unicamente
 */
var HEIGHT_SPACE_REMOTE = 30;

/**
 * Class Contexto - Contiene información sobre el contexto en que se ejecuta un
 * formulario.
 */
var Contexto = Class.create( {

    widthSpace: WIDTH_SPACE_NORMAL,

    heightSpace: HEIGHT_SPACE_NORMAL,

    /**
     * Id del contexto.
     */
    id: null,

    /**
     * Indica si el contexto actual, es para un entorno remoto.
     */
    isRemoteContext: window.location.pathname.endsWith("entornolimpio.html"),

    /**
     * Formulario.
     */
    formulario: null,

    /**
     * Elemento FORM que contiene los campos.
     */
    form: null,

    /**
     * Elemento donde se carga el contexto.
     */
    elemento: null,

    /**
     * Lista Valores actualmente visibles.
     */
    listaValores: null,

    /**
     * Es un contexto secundario.
     */
    secundario: false,

    /**
     * Subcontextos.
     */
    subContextos: $A(),

    /**
     * Si el contexto es remoto, contiene el iframe del formulario.
     */
    remoto: null,

    /**
     * Variables del contexto.
     */
    vars: {},

    /**
     * Elementos en su estado original (al cargar o despues de una peticion).
     */
    originalElements: {},

    /**
     * Guarda la navegación para cuando se utiliza ReturnLink.
     */
    navegacion: $A(),

    /**
     * Variable que indica si se deben guardar los webpages en cache para esta
     * sesion web.
     */
    saveWebpagesInCache: Parametros['fitbank.cacheWebpages.ENABLED'] == "true",

    /**
     * Guarda un registro de formularios previamente cargados (carga en cache)
     * Valido unicamente para la sesion web actual. 
     * 
     * Se reinicia en cada nueva sesion.
     */
    webpagesCache: $H(),

    //Constructor, llamado automáticamente por Prototype.
    initialize: function(elemento, secundario) {
        this.elemento = $(elemento);
        this.secundario = secundario;
        this.reset();
    },

    reset: function(keepContent) {
        this.id = Math.round(Math.random() * 10000);
        this.formulario = new Formulario();
        this.subContextos = $A();
        this.consultar = this._consultar;
        this.mantener = this._mantener;
        this.limpiar = this._limpiar;
        this.manualTecnico = this._manualTecnico;
        this.ayudar = this._ayudar;
        this.menuRapido = this._menuRapido;
        this.mostrarVersion = this._mostrarVersion;
        this.recargar = this._recargar;
        this.calcular = this._calcular;
        if (!keepContent) {
            this.elemento.update("");
        }
        this.elemento.removeClassName("remote");
        this.remoto = null;
        ListaFormularios.cargar();
        this.widthSpace = WIDTH_SPACE_NORMAL;
        this.heightSpace = this.isRemoteContext ? HEIGHT_SPACE_REMOTE : HEIGHT_SPACE_NORMAL;
    },

    resize: function(contenedor) {
        var resizeElement = document.onresize ? document : window;

        if (!contenedor.visible()) {
            contenedor.resize.stop();
            return;
        }

        if(!Mobile) {
            contenedor.setStyle({
                maxWidth: ($(document.body).getWidth() - this.widthSpace) + "px",
                maxHeight: ($(document.body).getHeight() - this.heightSpace) + "px"
            });
        }

        if (!contenedor.resize) {
            contenedor.resize = Event.on(resizeElement, "resize",
                this.resize.bind(this, contenedor));
        }
    },

    /**
     * Revisa si existen cambios pendientes en el formulario y pregunta si se
     * quiere continuar. Devuelve true si se cancela la acción. False en caso
     * de que no existan cambios.
     */
    revisarCambios: function() {
        return Parametros['fitbank.revisarCambios.ENABLED'] == "true" 
                && Util.checkForChanges(this.originalElements) 
                && !confirm(Util.getMensaje(Mensajes, "fitbank.contexto.CAMBIOS"));
    },

    /**
     * Devuelve las opciones indicadas con los defaults para los campos no
     * especificados.
     *
     * @private
     */
    _default: function(opciones) {
        return Object.extend({
            subsistema: null,
            transaccion: null,
            campos: null,
            nameMap: null,
            objetoJS: null,
            action: null,
            fields: null,
            consulta: true,
            reset: true,
            registro: 0,
            fullQuery: false
        }, opciones);
    },

    /**
     * Carga un formulario. Las opciones que acepta son las siguientes:
     *
     * <dl>
     * <dt>subsistema</dt><dd>(String) Subsistema</dd>
     * <dt>transaccion</dt><dd>(String) Transaccion</dd>
     * <dt>campos</dt><dd>(Objeto) Indica los campos que se van a cargar en el prÃ³ximo
     *              formulario, en la forma { "nameOtroFormulario": valor, ... }</dd>
     * <dt>nameMap</dt><dd>(Objeto) Es el mapa de nombres de campos en la forma
     *              { "nameFormularioDestino": "nameFormularioActual", ... }
     *              para poder tener links de regreso</dd>
     * <dt>objetoJS</dt><dd>En Caso de que el link quiera mandar un objeto JS</dd>
     * <dt>action</dt><dd>(String) AcciÃ³n extra a ser ejecutada: "NEXT", "PREV", "END"</dd>
     * <dt>fields</dt><dd>(Objeto) Es el mapa de nombres de campos en la forma
     *              { "nameFormularioActual": "id", ... }</dd>
     * <dt>consulta</dt><dd>(boolean) Indica si se consulta despues de cargar el
     *              formulario, solo sirve si se paso la opcion campos</dd>
     * <dt>registro</dt><dd>(int) Registro destino de la carga de campos</dd>
     * </dl>
     *
     * @param opciones (Object) objeto con las opciones
     */
    cargar: function(opciones) {
        if (this._revisarBloqueo() || this.revisarCambios()) {
            return;
        }

        // Soportar llamada con muchos parámetros
        if (Object.isString(opciones)) {
            Logger.warning("Se está llamando a Contexto#cargar incorrectamente");

            var n = Object.isString(arguments[1]) ? 2 : 1;

            opciones = {
                subsistema: arguments[0],
                transaccion: arguments[1],
                campos: arguments[n++],
                nameMap: arguments[n++],
                objetoJS: arguments[n++]
            }

            if (n == 1) {
                opciones.st = opciones.subsistema;
            }
        }

        var pt = $("entorno-pt");

        if (opciones.st) {
            opciones.st = opciones.st.replace(/[^\d]/g, "");

            if (opciones.st.length <= 2) {
                Estatus.mensaje("Ingrese por lo menos 3 digitos.", null, "error");
                pt && Form.Element.activate("entorno-pt");
                return;
            }

            opciones.subsistema = opciones.st.substring(0, 2);
            opciones.transaccion = opciones.st.substring(2, 6);
            opciones.st = null;
        }

        opciones = this._default(opciones);

        while (opciones.transaccion.length < 4) {
            opciones.transaccion = 0 + opciones.transaccion;
        }

        // Información necesaria para los links de regreso
        if (opciones.nameMap) {
            this.navegacion.push({
                subsistema: this.formulario.subsistema,
                transaccion: this.formulario.transaccion,
                nameMap: opciones.nameMap,
                objetoJS: opciones.objetoJS
            });
        } else if (opciones.nameMap == null 
                || typeof opciones.nameMap == "undefined") {
            this.navegacion.clear();
        }

        if (!this.secundario && pt) {
            pt.value = opciones.subsistema + "-" + opciones.transaccion;
        }

        this._obtener(opciones);
    },

    _revisarBloqueo: function() {
        if (Entorno.bloqueado()) {
            Estatus.mensaje("Por favor espere a que el proceso actual termine.",
                null, "warning");
            return true;
        } else {
            return false;
        }
    },

    /**
     * @private
     */
    _obtener: function(opciones) {
        if (opciones.reset) {
            this.reset(true);
        }

        var cargandoTexto = Mobile ? "Cargando..." : "Cargando formulario...";

        this.idProceso = Estatus.iniciarProceso(cargandoTexto);

        //Obtener informacion del formulario desde cache
        var cache = this.webpagesCache.get(opciones.subsistema + opciones.transaccion);

        var request;
        if (cache) {
            this.id = cache.contexto;
            this.mostrarForm(opciones, cache.respuesta);
            request = null;
        } else {
            request = new Ajax.Request('proc/' + (opciones.tipo || GeneralRequestTypes.FORM), {
                parameters: {
                    _contexto: this.id,
                    _subs: opciones.subsistema,
                    _tran: opciones.transaccion,
                    _values: Object.toJSON(opciones.values),
                    _fields: Object.toJSON(opciones.fields),
                    _action: opciones.action
                },
                onSuccess: this.mostrarForm.bind(this, opciones),
                onFailure: this.onError.bind(this),
                onException: rethrow
            });
        }

        Estatus.getProceso(this.idProceso).setRequest(request);
    },

    /**
     * @private
     */
    mostrarFormSimple: function(opciones, respuesta) {
        var json = respuesta.responseJSON;

        this.formulario = new Formulario(Object.extend({
            subsistema: this.subsystem,
            transaccion: this.transaction
        }, json));

        this.elemento.update(this._crearTitulo(json));
        document.title = json.titulo + " - FitBank";

        var contenedor = new Element("div", {
            className: "entorno-html"
        }).update(json.html);
        this.resize(contenedor);

        this.elemento.insert(contenedor);

        this._initFormularioSimple.bind(this).defer(respuesta, opciones);
    },

    /**
     * @private
     */
    mostrarForm: function(opciones, respuesta) {
        var json = respuesta.responseJSON;

        opciones = this._default(opciones);

        // Cargar variables del contexto que vienen del transporte db
        $H(json && json.db).keys().each(function(key) {
            this[key] = json.db[key];
        }, this);
        this.accountingDate = new Date(this.accountingDate);

        var original = this.formulario;
        this.formulario = new Formulario(Object.extend({
            subsistema: this.subsystem,
            transaccion: this.transaction
        }, json));

        // Copiar estados originales
        if (!opciones.reset) {
            this.formulario.consultado = original.consultado;
        }

        ListaFormularios.cargar(json.navigation);

        var contenedor;
        if (this.secundario) {
            contenedor = this.elemento;
        } else {
            contenedor = new Element("div", {
                className: "entorno-html"
            });
            this.resize(contenedor);

            this.elemento.update(this._crearTitulo(json));
            document.title = json.titulo + " - FitBank";
        }

        if(Mobile) {
            FastClick.attach(contenedor);
            FastClick.attach($('entorno-teclas'));
        }

        contenedor.insert(json.html);

        //Limpiar datepickers del formulario anterior
        if(!Mobile) {
            datePickerController && datePickerController.cleanUp();
            //En este punto ya está disponible la información de idioma.
            //Configurar a todos los datepickers con el idioma del formulario.
            datePickerController && datePickerController.setGlobalOptions({
                lang: (this.language || "es").toLowerCase()
            });
        }

        if (!this.secundario) {
            this.elemento.insert(contenedor);
        }

        //Guardar la respuesta del formulario en cache
        if (this.saveWebpagesInCache) {
            this.webpagesCache.set(this.subsystem + this.transaction, {
                contexto: this.id, 
                respuesta: respuesta
            });
        }

        this._initFormulario.bind(this).defer(respuesta, opciones);
    },

    /**
     * @private
     */
    _crearTitulo: function(json) {
        var div = new Element("div", {
            className: "entorno-formulario-titulo"
        });

        div.update(json.titulo);

        return div;
    },

    /**
     * Inicializa un formulario remoto
     *
     * @param src dirección de la pÃ¡gina a la que se hace el post
     * @param id Id del elemento
     * @param consultar si es true hace una consulta previa.
     * @param post usar POST o GET.
     * @param hideKeys Muestra o no las teclas de F1...F12
     * @param initRemoto Especifica si se debe iniciar un proceso y mostrar la
     *                   animación en la barra de estado.
     * @param expand Indica si se va a expandir el iFrame en todo el entorno
     */
    initRemoto: function(src, id, consultar, post, hideKeys, initRemoto, expand) {
        this.remoto = $(id);

        this.remoto.on("load", c._registrarRemoto.bind(c));

        var callback = (function() {
            var params = $H({
                _subs: this.formulario.subsistema,
                _tran: this.formulario.transaccion,
                _contexto: this.id
            });

            if (initRemoto) {

                var cargandoTextoExterno = Mobile ? "Carga externa..." : "Cargando formulario externo...";

                this.idInicial = Estatus.iniciarProceso(cargandoTextoExterno);
            } else {
                Estatus.mensaje("Formulario externo activo", null, false);
            }

            var files = Form.getInputs(this.form, "file");
            var action = this.form.action;
            var separador = src.indexOf("?") > 0 ? "&" : "?";

            this.form.onsubmit = "return true;";
            this.form.method = post ? "POST" : "GET";
            this.form.enctype = post && files.length ? "multipart/form-data" : "";
            this.form.action = src + separador + params.toQueryString();
            this.form.target = id;
            this.form.submit();
            this.form.action = action;
            this.form.onsubmit = "return false;";
        }).bind(this);

        if (consultar) {
            this.consultar.bind(this).defer(null, Function.defer.bind(callback));
        } else {
            callback.defer();
        }

        if (hideKeys) {
            Teclas.esconder();
            this.heightSpace = this.HEIGHT_SPACE_NO_KEYS;
        }

        if (expand) {
            var interval = setInterval(function() {
                if (!c.remoto) {
                    clearInterval(interval);
                    return;
                }
                c.remoto.setStyle({
                    width: ($(document.body).getWidth() - c.widthSpace - 10) + "px",
                    height: ($(document.body).getHeight() - c.heightSpace - 10) + "px"
                });
            }, 1000);

            this.resize(this.form.up());
        }
    },

    /**
     * Registra un formulario remoto.
     *
     * @private
     */
    _registrarRemoto: function() {
        this.elemento.addClassName("remote");
        var cw = Util.getContentWindow(this.remoto);

        this.consultar = cw.consultar;
        this.mantener = cw.mantener;
        this.limpiar = cw.limpiar;
        this.recargar = cw.recargar;
        this.manualTecnico = cw.manualTecnico;
        this.ayudar = cw.ayudar;
        this.menuRapido = cw.menuRapido;
        this.calcular = cw.calcular;

        var proceso = c.idInicial;
        cw.addStatusListener && cw.addStatusListener(function(mensaje, iniciar, cod) {
            if (iniciar) {
                proceso = Estatus.iniciarProceso(mensaje);
            } else {
                Estatus.finalizarProceso(mensaje, proceso, cod != 0 ? "error" : "");
            }
        });
        cw.addTransactionListener && cw.addTransactionListener(function(st, t) {
            st = Object.isString(t) ? st + ":" + t : st;
            st = st.replace(/[^\d]/g, "");
            var subs = st.substring(0, 2);
            var tran = st.substring(2, 6);
            var pt = $("entorno-pt");
            if (pt) {
                pt.value = subs + "-" + tran;
            }
        });
    },

    /**
     * Inicializa el formulario
     *
     * @private
     */
    _initFormularioSimple: function(respuesta, opciones) {
        this.form = this.elemento.select("form")[0];

        Tabs.reset();

        this.loadValues(respuesta);

        this.$$("*[registro]").each(function(elemento) {
            elemento.removeAttribute("id");
            elemento.removeAttribute("name");
        });

        var tables = c.$$("table");
        document.on("scroll", function() {
            tables.each(function(elemento) {
                if (elemento.viewportOffset().top < 0) {
                    elemento.addClassName("fixed");
                } else {
                    elemento.removeClassName("fixed");
                }
            });
        });
    },

    /**
     * Inicializa el formulario
     *
     * @private
     */
    _initFormulario: function(respuesta, opciones) {
        var json = respuesta.responseJSON;

        this.form = this.elemento.select("form")[0];
        Tabs.reset(opciones === true || opciones && opciones.mantenerTab);

        this.$$("input, select, textarea, button").each(function(elemento) {
            elemento.on("focus", (function(e) {
                elemento.focused = true;
                this.formulario.controlConFoco = elemento.name;
                this.formulario.registroActivo = elemento.registro;
            }).bind(this));

            elemento.on("blur", (function(e) {
                elemento.focused = false;
            }).bind(this));

            elemento.focused = false;

            // Para llamar formateadores con valores completos
            var change = (function(e) {
                e.options = e.options || {};

                if (e.options.load) {
                    return;
                }

                // Solo llamar una vez este onchange por evento
                if (elemento._disparando) {
                    return;
                }

                elemento._disparando = true;

                (function() {
                    elemento._disparando = false;
                    elemento._processValue(e.options);
                    this.calcular();
                }).bind(this).defer();
            }).bind(this);

            var blur = (function(e) {
                e.options = e.options || {};

                if (e.options.load) {
                    return;
                }

                (function() {
                    elemento._processValue(e.options);
                    this.calcular();
                }).bind(this).defer();
            }).bind(this);

            elemento.on("blur", blur);
            elemento.on("change", change);

            // Para llamar formateadores con valores parciales y asegurarse que
            // se dispare onchange si se cambio el valor. Bug de Chrome: 92492
            elemento.on("keyup", (function(e) {
                if (elemento._processValue({
                    partial: true
                }) && !elemento.onblurchange) {
                    elemento.onblurchange = elemento.on("blur", function() {
                        elemento.fireDOMEvent("change", {
                            generated: false
                        });

                        elemento.onblurchange.stop();
                        elemento.onblurchange = null;
                    });
                }
            }).bind(this));

            if (elemento.type == "checkbox") {
                Util.initCheckBox(elemento);
            }

            if (elemento.tagName.toLowerCase() == "select") {
                Util.initComboBox(elemento);
            }

            elemento.originalTabIndex = elemento.getAttribute("tabindex-original");

        }, this);

        this.$$("*[registro]").each(function(elemento) {
            elemento.registro = parseInt(elemento.getAttribute("registro")) || 0;
        });

        this.$$("tr.clonada input").each(function(input) {
            var tr = input.up("tr");
            input.on("blur", function() {
                tr.removeClassName("selected");
            });
            input.on("focus", function() {
                tr.addClassName("selected");
            });
        });

        $H(json.values).each(function(pair) {
            var name = pair.key;
            var obj = pair.value;

            this.$N(name).each(function(element, n) {
                if (element.widget) {
                    element = element.widget;
                }
                element.setDisabled(obj.disabled[n]);
            }, this);
        }, this);

        if (!this.isRemoteContext) {
            Teclas.mostrar();
        }

        this.formulario.jsInicial();
        this.loadValues(respuesta);
        this.formulario.evalFormulas();
        this.calcular();

        (function () {
            this.formulario.jsInicialWebPage();

            var firstFocus = this.$N(this.formulario.firstFocus, 0);
            if (firstFocus) {
                Form.Element.activate(firstFocus);
            }

            if (opciones.campos) {
                opciones.campos = $H(opciones.campos);
                opciones.campos.keys().each(function(campo) {
                    c.$N(campo, opciones.registro) && c.$N(campo, opciones.registro).changeValue(opciones.campos.get(campo));
                }, this);

                if (opciones.consulta) {
                    this.consultar.bind(this).defer();
                }
            }

            if (opciones.posLink) {
                this._checkError(opciones.posLink.curry(opciones),
                    Util.getMensaje(Mensajes, 'fitbank.contexto.ERROR_POSLINK'));
            }

            //Registrar los campos y sus valores originales en la carga del formulario
            this.originalElements = Util.getOriginalElements();

            this._checkError.defer(this.formulario.posCargar.bind(this.formulario),
                Util.getMensaje(Mensajes, 'fitbank.contexto.ERROR_POSCARGAR'));
        }).bind(this).defer();

        this._mostrarControlesTablaDinamica();
        this._mostrarMensajeTablaDinamica(Util.getMensaje(Mensajes, 'fitbank.contexto.dynamictable.PERFORM_QUERY'), 
                this.consultar.bind(this));

        //Si el container es oculto, ocultar su titulo tambien.
        $$("fieldset .oculto").each(function (elemento) {
            elemento.up("fieldset").addClassName("oculto");
        });

        Mobile && Mobile.initForm();

        //Reiniciar estatus de notificaciones
        if (Parametros['fitbank.notificacionescomentarios.ENABLED'] === "true") {
            NotificacionesComentarios.notificar();
        }

        //Enviar peticion de consulta de notificaciones en cada carga de formularios
        if (Parametros['fitbank.notificaciones.ENABLED'] === "true" 
                && Parametros['fitbank.notificaciones.PUSH_ON_FORM_LOAD'] === "true") {
            Notificaciones.consultar();
        }
    },

    _checkError: function(funcion, mensaje) {
        var res;
        var stacktrace = null;

        if (!funcion) {
            return false;
        }

        try {
            res = funcion();
        } catch(e) {
            res = false;
            stacktrace = e && e.stack;
        }

        if (res === false) {
            Estatus.mensaje(mensaje, stacktrace, "error");
            return true;
        } else if (res && res.length > 1) {
            Estatus.mensaje(res, stacktrace, "error");
            return true;
        }

        return false;
    },

    /**
     * Revisa que no existan campos sin validarse.
     **/
    _validar: function() {
        var errorElements = [];
        this.$$('tr.delete-record').each(function(row) {
            row.getElementsBySelector('.error').each(function(element) {
                element.removeClassName('error');
                errorElements.push(element);
            });
        });
        this.$$(".error-required").each(function(e) {
            Validar.ok(e, "required");
        }, this);
        var errors = this.$$(".error");
        if (errors && errors.length) {
            Estatus.mensaje(Validar.getMessage(errors[0])
                || Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_VALIDACION"), null, "error");
            errorElements.each(function(element) {
                element && element.addClassName('error');
            });
            return true;
        }

        errorElements.each(function(element) {
            element && element.addClassName('error');
        });

        return false;
    },

    /**
     * Quita el foco del elemento y lo regresa al terminar de procesar el thread.
     */
    refrescarFoco: function() {
        var controlConFoco = this.formulario.controlConFoco;
        var registroActivo = this.formulario.registroActivo;
        var elemento = this.$(controlConFoco, registroActivo);

        if (elemento && elemento.blur) {
            elemento.blur();
            Form.Element.activate.defer(elemento);
        }
    },

    /**
     * Hace un mantenimiento con el formulario del contexto actual.
     */
    setupAutoScroll: function() {
        document.on("scroll", (function() {
            var el = document.body;
            var scrollPos = el.scrollHeight - el.clientHeight - el.scrollTop;

            if (scrollPos < 500 && !Entorno.bloqueado()) {
                this.consultar.bind(this).defer(1, null, true);
            }
        }).bind(this));
    },

    /**
     * Obtiene una lista de contextos y subcontextos en orden.
     */
    _getContextos: function(behaviorType) {
        var contextos = [];

        this.subContextos.each(function(contexto) {
            if (contexto.adjunto[behaviorType] == AttachedBehavior.BEFORE) {
                contextos.push(contexto);
            }
        });

        contextos.push(this);

        this.subContextos.each(function(contexto) {
            if (contexto.adjunto[behaviorType] == AttachedBehavior.AFTER) {
                contextos.push(contexto);
            }
        });

        contextos.reverse();

        return contextos;
    },

    /**
     * Hace una consulta con el formulario del contexto actual.
     */
    _consultar: function(paginacion, callback, fullQuery) {
        if (paginacion && this.formulario.paginacion != Paginacion.HABILITADA) {
            Estatus.mensaje(Util.getMensaje(Mensajes, "fitbank.contexto.PAGINACION_NO_HABILITADA"), null, "error");
            return;
        }

        if (this._revisarBloqueo() || this._checkError(this.formulario.preConsultar,
            Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_PRE_CONSULTA")) || this._validar()) {
            return;
        }

        if (this.formulario.query && !this.formulario.query) {
            Estatus.mensaje(Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_NO_APLICA_CONSULTA"),
                null, "error");
            return;
        }

        if (!this.formulario.fullQuery && fullQuery) {
            Estatus.mensaje(Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_NO_APLICA_FULLQUERY"),
                null, "error");
            return;
        }

        if (this.revisarCambios()) {
            return;
        }

        this.formulario.consultando = true;

        var contextos = this._getContextos("queryBehavior");

        var submit = (function() {
            if (!contextos.length) {
                this.formulario.consultando = false;

                //Registrar los campos y sus valores luego de la consulta
                this.originalElements = Util.getOriginalElements();

                this._resetearTablaDinamica();

                if (this._checkError(this.formulario.posConsultar,
                    Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_POS_CONSULTA"))) {
                    return;
                }

                this.formulario.consultado = true;

                if (!fullQuery) {
                    this.formulario.evalFormulasWithElements();
                    callback && callback();
                    this.calcular();

                    var queryFocus = this.$N(this.formulario.queryFocus, 0);

                    if (queryFocus) {
                        queryFocus.focus();
                    }

                    this._mostrarMensajeTablaDinamica(Util.getMensaje(Mensajes, "fitbank.contexto.dynamictable.NO_RECORDS"));
                }
            } else {
                Enlace.submit(contextos.pop(), {
                    tipo: GeneralRequestTypes.CONSULTA,
                    paginacion: paginacion,
                    callback: submit,
                    fullQuery: fullQuery
                });
            }
        }).bind(this);

        submit();
    },

    /**
     * Hace un mantenimiento con el formulario del contexto actual.
     */
    _mantener: function(callback) {
        if (this.formulario.requiresQuery && !this.formulario.consultado) {
            Estatus.mensaje(Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_REQUIERE_CONSULTA"),
                null, "error");
            return;
        }

        if (!this.formulario.store) {
            Estatus.mensaje(Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_NO_APLICA_MANTENIMIENTO"),
                null, "error");
            return;
        }

        if (this._revisarBloqueo() || this._checkError(this.formulario.preMantener,
            Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_PRE_MANTENIMIENTO")) || this._validar()) {
            return;
        }

        this.formulario.manteniendo = true;

        var contextos = this._getContextos("storeBehavior");

        var submit = (function() {
            if (!contextos.length) {
                this.formulario.manteniendo = false;

                //Registrar los campos y sus valores luego del mantenimiento
                this.originalElements = Util.getOriginalElements();

                if (this._checkError(this.formulario.posMantener,
                    Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_POS_MANTENIMIENTO"))) {
                    return;
                }

                this.formulario.evalFormulasWithElements();
                callback && callback();
                this.calcular();

                if (this.formulario.postQuery) {
                    this.consultar.bind(this).defer(0);
                }

		this._resetearTablaDinamica();
            } else {
                Enlace.submit(contextos.pop(), {
                    tipo: GeneralRequestTypes.MANTENIMIENTO,
                    callback: submit
                });
            }
        }).bind(this);

        submit();
    },

    /**
     * Limpia el formulario en el contexto actual
     */
    _limpiar: function() {
        if (c.formulario.clean) {
            if (!this._revisarBloqueo()) {
                this._obtener(this._default({
                    tipo: GeneralRequestTypes.LIMPIAR,
                    subsistema: c.subsystem,
                    transaccion: c.transaction,
                    reset: false
                }));
            }
        } else {
            Estatus.mensaje(Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_NO_APLICA_LIMPIEZA"), null, "error");
        }
    },

    /**
     * Recarga el formulario
     */
    _recargar: function() {
        var requestConfirm = Parametros['fitbank.recargar.confirmar.ENABLED'] == "true";
        var recargar = (function () {
            if (!this._revisarBloqueo()) {
                this._obtener({
                    subsistema: this.subsystem,
                    transaccion: this.transaction,
                    tipo: GeneralRequestTypes.RECARGAR
                });

                this.formulario.recargarVentana && this.formulario.recargarVentana.cerrar();
            }
        }).bind(this);

        //Verificar si est� habilitada la confirmaci�n de recarga de formularios
        if (requestConfirm) {
            //Si la ventana ya est� abierta, no volver a mostrarla
            if (this.confirmandoRecargar()) {
                return;
            }

            var div = new Element("div");
            var ventana = new Ventana({
                titulo: Mensajes["fitbank.contexto.recargar.TITULO"] || "Reload",
                contenido: div
            });

            var table = new Element("table");
            var messageTr = new Element("tr");
            var messageTd = new Element("td", {
                colspan: "2"
            });
            var message = Mensajes["fitbank.contexto.recargar.MENSAJE"] || "Reload?";
            var messageSpan = new Element("span").update(message);
            messageTd.insert(messageSpan);
            messageTr.insert(messageTd);
            table.insert(messageTr);

            var buttonsTr = new Element("tr");
            var bOkTd = new Element("td");
            bOkTd.setStyle({
                textAlign: "center"
            });

            var bOk = new Element("button", {
                'class': "button"
            }).update(Mensajes["fitbank.contexto.recargar.OK"] || "Ok");

            bOk.on("click", (function () {
                if (this.formulario.recargarVentana) {
                    this.formulario.recargarVentana.closing = true;
                }

                recargar();
            }).bind(this));
            bOk.on("keyup", (function(e) {
                if (e.keyCode == 27) {
                    this.formulario.recargarVentana &&
                    this.formulario.recargarVentana.cerrar();
                }
            }).bind(this));
            bOkTd.insert(bOk);

            var bCancelarTd = new Element("td");
            bCancelarTd.setStyle({
                textAlign: "center"
            });

            var bCancelar = new Element("button", {
                'class': "button"
            }).update(Mensajes["fitbank.contexto.recargar.CANCELAR"] || "No");

            bCancelar.on("click", function () {
                ventana.cerrar();
            });

            bCancelarTd.insert(bCancelar);
            buttonsTr.insert(bOkTd);
            buttonsTr.insert(bCancelarTd);
            table.insert(buttonsTr);
            div.insert(table);

            ventana.ver();
            this.formulario.recargarVentana = ventana;
            bOk.activate();
        } else {
            recargar();
        }
    },

    confirmandoRecargar: function() {
        return this.formulario 
                && this.formulario.recargarVentana 
                && this.formulario.recargarVentana.visible 
                && !this.formulario.recargarVentana.closing;
    },

    /**
     * Llama al proceso BorrarCache, que recarga el formulario actual sin
     * traerlo desde la cache de formularios.
     */
    borrarCache: function() {
        if (this.revisarCambios() || this._revisarBloqueo() || !this.subsystem
            || !this.form) {
            return;
        }

        //Borrar cache de webpages en el explorador.
        this.webpagesCache = $H();

        //Borrar cache de webpages en el servidor.
        this._obtener({
            subsistema: this.subsystem,
            transaccion: this.transaction,
            tipo: GeneralRequestTypes.BORRAR_CACHE
        });
    },

    /**
     * Carga los values del response simplemente.
     *
     * @private
     */
    loadValues: function(response, error, opciones) {
        if (!response.responseJSON) {
            var msj = Util.getMensaje(Mensajes, "fitbank.contexto.RESPUESTA_VACIA");
            Estatus.mensaje(msj, null, 'error');
            return;
        }

        this.cargando = true;

        if (opciones && opciones.fullQuery) {
            var newHtml = new Element("div").update(response.responseJSON.html);

            var newTbodies = newHtml.select("tbody");
            var curTbodies = this.$$("tbody");

            for (var i = 0; i < newTbodies.length; i++) {
                curTbodies[i].insert({ bottom: newTbodies[i].innerHTML });
            }
        }

        $H(response.responseJSON.values).each((function(pair) {
            var name = pair.key;
            var obj = pair.value;

            this.$N(name).each(function(element, n) {
                element.changeValue(obj.values[n], {
                    load: true
                });

                if (element.widget) {
                    element = element.widget;
                }

                !error && element.setDisabled(obj.disabled[n]);

                if (obj.error[n] && obj.error[n].id) {
                    Validar.error(element, obj.error[n].mensaje, obj.error[n].id);

                    if (obj.error[n].id == "required") {
                        Logger.debug("Requerido: " + element.name);
                    }
                }

                if (obj.classNames && obj.classNames[n]) {
                    obj.classNames[n].split(" ").each(function(className) {
                        element.addClassName(className);
                    });
                }

                element.fire("widget:init");
            }, this);
        }).bindTryCatch(this));

        if (opciones && opciones.drawHtml) {
            this.mostrarForm(opciones, response);
        }

        this.cargando = false;

        this._ready(response, error);
    },

    /**
     * Maneja mensajes de error.
     */
    onError: function(response) {
        var json = response.responseJSON;

        if (!json) {
            Estatus.finalizarProceso(Util.getMensaje(Mensajes, "fitbank.contexto.SIN_RESPUESTA", null, "error"),
                this.idProceso, "error");
            this.elemento.update("");
        } else {
            this.loadValues(response, "error");
        }
    },

    /**
     * Función llamada al terminar de cargar un formulario.
     *
     * @param response La respuesta
     * @param error Boolean que indica si hubo error
     */
    _ready: function(response, error) {
        var json = response.responseJSON;
        if (error) {
            Estatus.finalizarProceso(json.mensajeUsuario
                || Util.getMensaje(Mensajes, "fitbank.contexto.ERROR_CARGANDO", null, "error"),
                this.idProceso, error && "error", json.stack);
        } else {
            Estatus.finalizarProceso(json.mensajeUsuario
                || Util.getMensaje(Mensajes, "fitbank.contexto.CARGADO"), this.idProceso, (Mobile?"processing":"ok"));
        }
        Estatus.registrar(response);
    },


    /**
     * Función que ejecuta calculos.
     */
    _calcular: function() {
        this.formulario.calcular();
    },

    /**
     * Función que muestra ventana emergente de ayuda
     */
    _manualTecnico: function() {
        open("manualtecnico.html#" + c.id, "manual_tecnico");
    },

    /**
     * Función que muestra ventana emergente de ayuda
     */
    _ayudar: function() {
        var ventana = new Ventana({
            titulo: "Ayuda",
            contenido: "Cargando...",
            w: 500,
            h: 300,
            verFondo: false
        });
        new Ajax.Updater(ventana.contenido, "../MANUAL/manuales/"
            + c.subsystem + c.transaction + ".html");
        ventana.ver();
    },

    /**
     * Función que muestra ventana emergente del menu
     */
    _menuRapido: function() {
        Menu.menuRapido.alternar();
    },

    /**
     * Función que muestra ventana emergente de version del sistema
     */
    _mostrarVersion: function() {
        var divVersion = $('entorno-barra-version');

        if (divVersion) {
            var versionContent = new Element("div", {
                id: 'barra-botones-version'
            });

            if (divVersion.textContent) {
                var libraries = divVersion.textContent.split(',');

                //Para casos donde solo viene el esquema (versiones anteriores)
                if (libraries.length == 1) {
                    var libraryDiv = new Element("div", {
                            'class': 'barra-botones-library'
                        }).update("Esquema: " + libraries[0]);
                    versionContent.insert(libraryDiv);
                } else {
                    libraries.each(function(library) {
                        var libraryName = library.split("=")[0];
                        var libraryVersion = library.split("=")[1];

                        var libraryNameDiv = new Element("div").update(libraryName);
                        var libraryVersionDiv = new Element("div").update(libraryVersion);

                        var libraryDiv = new Element("div", {
                            'class': 'barra-botones-library'
                        });

                        libraryDiv.insert(libraryNameDiv);
                        libraryDiv.insert(libraryVersionDiv);

                        versionContent.insert(libraryDiv)
                    });
                }
            } else {
                var libraryDiv = new Element("div", {
                        'class': 'barra-botones-library'
                    }).update(Util.getMensaje(Mensajes, "fitbank.contexto.NO_EXISTE_VERSION"));
                versionContent.insert(libraryDiv);
            }

            var ventana = new Ventana({
                titulo: "Versión",
                contenido: versionContent
            });
            ventana.ver();
        }
    },

    /**
     * Muestra un mensaje bajo tablas dinamicas
     *
     * @param mensaje Mensaje a mostrar
     * @param funcion Funcion JS a ejecutarse al hacer click en el mensaje
     * @param dynamicTable Elemento de la tabla dinamica a ocupar (opcional)
     */
    _mostrarMensajeTablaDinamica: function(mensaje, funcion, dynamicTable) {
        if (!dynamicTable) {
            $$("div.dynamic-table-container > table, div.dynamic-columns-container > table").each((function (tableElement) {
                this._mostrarMensajeTablaDinamica(mensaje, funcion, tableElement);
            }).bind(this));

            return;
        }

        var bodyElement = dynamicTable.down("tbody");

        if (bodyElement && bodyElement.select("tr.show").length == 0) {
            var labelElement = new Element("label").update(mensaje);
            if (funcion) {
                labelElement.observe("click", funcion);
            }

            var td = new Element("td", {
                colspan: "100%", 
                align: "center"
            });
            td.insert(labelElement);

            var tr = new Element("tr", {
                'class': "message"
            });
            tr.insert(td);

            bodyElement.insert({
                bottom: tr
            });
        }
    },

    /**
     * Agrega botones de control sobre tablas dinamicas
     */
    _mostrarControlesTablaDinamica: function() {
        $$("div.dynamic-table-container > table.showControls > thead").each((function(element) {
            var tr = element.select("tr");

            //Agregar los controles unicamente a tablas con cabeceras
            if (tr && tr.length > 0) {
                var addRowButton = new Element("button", {
                    'class':'addRow',
                    onmouseover: "window.status=title='" + Util.getMensaje(Mensajes, "fitbank.contexto.controls.ADD_ROW") + "';"
                }).observe("click", (function(e) {
                    var element = Event.element(e);
                    var dynamicTable = element.up('table');

                    var messageElement = dynamicTable.down('tbody tr.message');

                    if (messageElement) {
                        element =  dynamicTable.down('tbody tr');
                        this._resetearTablaDinamica(dynamicTable);
                    } else {
                        element = dynamicTable.down('tbody tr[class^=\'clonada show\'] + tr[class=\'clonada par\'], tr[class^=\'clonada par show\'] + tr[class=\'clonada\']');
                    }

                    if (element) {
                        element.addClassName('show new-record');

                        //Buscar el primer elemento visible modificable y asignarle el foco
                        var focusElement = element.select("input[type!=hidden][readonly!=\'\']")[0];
                        if (focusElement) {
                            this.$$(' .current-focus').invoke('removeClassName','current-focus');
                            focusElement.addClassName('current-focus');
                            focusElement.activate();
                        }
                    }
                }).bind(this));

               var cloneRowButton = new Element("button", {
                    'class':'cloneRow',
                    onmouseover: "window.status=title='" + Util.getMensaje(Mensajes, "fitbank.contexto.controls.CLONE_ROW") + "';"
                }).observe("click", (function(e) {
                    var element = Event.element(e);
                    var dynamicTable = element.up('table');

                    var messageElement = dynamicTable.down('tbody tr.message');

                    if (!messageElement) {
                        element = dynamicTable.down('tbody tr[class^=\'clonada show\'] + tr[class=\'clonada par\'], tr[class^=\'clonada par show\'] + tr[class=\'clonada\']');

                        if (element) {
                            var cloneRow = this.$$(' .current-focus')[0].up('tr.clonada');
                            if (cloneRow) {
                                var index = 0;
                                var copyCount = 0;
                                cloneRow.select('input').each(function (cloneElement) {
                                    var targetElement = element.select('input')[index];
                                    if (cloneElement.name == targetElement.name) {
                                        targetElement.changeValue(cloneElement.value);
                                        copyCount++;
                                    }

                                    index++;
                                });

                                if (copyCount == index) {
                                    element.addClassName("show new-record");

                                    //Buscar el primer elemento visible modificable y asignarle el foco
                                    var focusElement = element.select("input[type!=hidden][readonly!=\'\']")[0];
                                    if (focusElement) {
                                        this.$$(' .current-focus').invoke('removeClassName','current-focus');
                                        focusElement.addClassName('current-focus');
                                        focusElement.activate();
                                    }
                                } else {
                                    element.select("input[type!=hidden]").each(function(el) {
                                        el.changeValue('');
                                    });
                                }
                            }
                        }
                    }
                }).bind(this));

                var removeRowButton = new Element("button", {
                    'class':'removeRow',
                    onmouseover: "window.status=title='" + Util.getMensaje(Mensajes, "fitbank.contexto.controls.REMOVE_ROW") + "';"
                }).observe("click", (function(e) {
                    var element = Event.element(e);
                    var dynamicTable = element.up('table');

                    var clearElement = dynamicTable.down('input.current-focus');
                    if (clearElement) {
                        clearElement = clearElement.up('tr.clonada');
                    }

                    if (clearElement) {
                        //Borrar la fila unicamente si es nueva
                        if (!clearElement.hasClassName('new-record')) {
                            //Si no es nueva pero tiene un delete-record, activarlo
                            if (clearElement.select('td.delete-record').length > 0) {
                                var deleteRecord = clearElement.select('td.delete-record input[type=checkbox]')[0];
                                if (deleteRecord) {
                                    deleteRecord.setChecked(true);
                                }
                            }

                            return;
                        }

                        clearElement.removeClassName('show');
                        clearElement.removeClassName('new-record');
                        clearElement.select("input[type!=hidden]").each(function(element) {
                            if (element.hasClassName('pk-disabled')) {
                                element.readOnly = false;
                            }

                            if (element.hasClassName('delete-record')) {
                                element.setDisabled(true);
                            }

                            element.changeValue('');
                        });

                        //Buscar la siguiente fila visible para ubicar el foco
                        var nextRow = clearElement.next("tr.show");
                        var previousRow = clearElement.previous("tr.show");
                        var focusElement = null;

                        //Buscar el primer elemento visible modificable del registro anterior y asignarle el foco
                        if (nextRow) {
                            focusElement = nextRow.select("input[type!=hidden][readonly!=\'\']")[0];
                        } else if (previousRow) {
                            focusElement = previousRow.select("input[type!=hidden][readonly!=\'\']")[0];
                        }

                        if (focusElement) {
                            this.$$(' .current-focus').invoke('removeClassName','current-focus');
                            focusElement.addClassName('current-focus');
                            focusElement.activate();
                        }
                    }

                    var nexElement = dynamicTable.down('tbody tr.show');
                    if (!nexElement) {
                        this._resetearTablaDinamica(dynamicTable);
                        this._mostrarMensajeTablaDinamica(Util.getMensaje(Mensajes, "fitbank.contexto.dynamictable.PERFORM_QUERY"), 
                        this.consultar.bind(this), dynamicTable);
                    }
                }).bind(this));

                var td = new Element("td", {
                    colspan: "100%", 
                    align: "right",
                    'class': "table-controls"
                });

                td.insert(addRowButton);
                td.insert(cloneRowButton);
                td.insert(removeRowButton);

                tr = tr.reverse()[0];
                tr.insert(td)
            }
        }).bind(this));
    },

    /**
     * Controla los estilos para elementos de tablas dinamicas
     */
    _resetearTablaDinamica: function(dynamicTable) {
        if (!dynamicTable) {
            $$("div.dynamic-table-container > table, div.dynamic-columns-container > table").each((function (tableElement) {
                this._resetearTablaDinamica(tableElement);
            }).bind(this));

            return;
        }

        if (dynamicTable.up("div.oculto")) {
            return;
        }

        var tableBody = dynamicTable.down("tbody");

        if (!tableBody) {
            return;
        }

        var bodyRows = tableBody.select("tr");

        bodyRows.each(function (element) {
            if (element.hasClassName("show")) {
                element.removeClassName("show");
            }

            if (element.hasClassName("message")) {
                element.remove();
            }

            var tdElements = element.select("td .show");
            var showRow = tdElements.length > 0;

            if (showRow) {
                tdElements.invoke("removeClassName", "show");
                element.addClassName("show");

                element.removeClassName('new-record');
                dynamicTable.removeClassName("oculto");
                dynamicTable.up("fieldset") && dynamicTable.up("fieldset").removeClassName("oculto");
                dynamicTable.down("table.oculto") && dynamicTable.down("table.oculto").removeClassName("oculto");
            }
        });
    },

    /**
     * Borra todos los campos indicados.
     *
     * @param a
     *            Primer parámetro (se pueden pasar más parametros tambien)
     */
    borrar: function(a) {
        a.split(",").each(function(e) {
            this.$(e).value = '';
        }, this);
    },

    /**
     * Cambia el aspecto de los elementos del formulario para que ocupen toda
     * la pantalla del formulario.
     */
    stretchColumnContents: function() {
        this.$$('table.columnas').invoke('setStyle', 'height: 100%;');
        this.$$('div.columns-container').invoke('setStyle', 'height: 100%;');
        var trs = this.$$('.columnas.button-row tr tr');
        trs.invoke('setStyle', 'height: ' + ((100/trs.size()) + 2) + '%;');
    },

    /**
     * Ejecuta una Lista de Valores de forma automatica.
     */
    ejecutarLoV: function(name, record, value, opciones) {
      record = record || 0;
      opciones = Object.extend({
            soloConsulta: true
        }, opciones);

      if(this.$(name, record)) {
          if (value) {
              this.$(name, record).changeValue(value);
          }

        this.$(name, record).lv && this.$(name, record).lv.consultar(record, opciones);
      }
    },

    /**
     * Obtiene el elemento (o elementos) referenciados por el name y el
     * registro. Si hay un solo elemento no devuelve un array si no el elemento
     * en sí.
     *
     * @param name
     *            Nombre del elemento.
     * @param registro
     *            Opcional, el numero de registro que se quiere obtener.
     *
     * @return Un elemento o un array de elementos
     */
    $: function(name, registro) {
        var e = this.$W(name, registro);
        return Object.isArray(e) && e.length == 1 ? e[0] : e;
    },

    /**
     * Obtiene un array de los elementos referenciados por el name y el
     * registro.
     *
     * @param name
     *            Nombre del elemento.
     * @param registro
     *            Opcional, el numero de registro que se quiere obtener.
     *
     * @return Un array de elementos incluso si hay un solo elemento
     */
    $N: function(name, registro) {
        return $N(this.form, name, registro);
    },

    /**
     * Obtiene un array de los valores de los elementos referenciados por el
     * name y el registro.
     *
     * @param name
     *            Nombre del elemento.
     * @param registro
     *            Opcional, el numero de registro que se quiere obtener.
     *
     * @return Un array de valores incluso si hay un solo valor
     */
    $V: function(name, registro) {
        return $V(this.form, name, registro);
    },

    /**
     * Obtiene un array de los widgets visible de los elementos referenciados por el
     * name y el registro.
     *
     * @param name
     *            Nombre del elemento.
     * @param registro
     *            Opcional, el numero de registro que se quiere obtener.
     *
     * @return Un array de valores incluso si hay un solo valor
     */
    $W: function(name, registro) {
        return $W(this.form, name, registro);
    },

    /**
     * Obtiene un array de los elementos que cumplen con el selector.
     *
     * @param selector
     *            Un selector CSS
     *
     * @return Un array de elementos
     */
    $$: function(selector) {
        return this.form.select(selector);
    }

});

}

modularjs.loaded["fitbank.contexto"] = true;



if (!modularjs.loaded["fitbank.ui.barra"]) {







/**
 * Namespace Barra - Define funciones para manejo de la barra de tareas.
 */
var Barra = {

    BOTONES: $A([
        Teclas.ACCIONES.nueva,
        Teclas.ACCIONES.menu,
        Teclas.ACCIONES.calculadora,
        Teclas.ACCIONES.ayuda,
        Teclas.ACCIONES.manualTecnico,
        Teclas.ACCIONES.salir,
        Teclas.ACCIONES.version
    ]),

    init: function(elemento) {
        if (Mobile) {
            Barra.BOTONES.splice(2, 0, Teclas.ACCIONES.limpiar);
        }

        Barra.elemento = $(elemento);
        Barra.templateBoton = Templates.load("barra-boton", function() {
            Barra.elemento && Barra.BOTONES.each(Barra.agregarBoton);
        });
        Barra.templateSeparador = Templates.load("barra-separador");
    },

    agregarBoton: function(boton) {
        var content = Barra.templateBoton({ boton: boton, tecla: Teclas.KEYMAP[boton.nombre] });
        var element = Barra.elemento.insert(content);

        element.lastElementChild.on("click", boton.evento);

        return element.lastElementChild;
    },

    agregarSeparador: function() {
        Barra.elemento.insert(Barra.templateSeparador());
    }

};

}

modularjs.loaded["fitbank.ui.barra"] = true;


if (!modularjs.loaded["fitbank.ui.informacion"]) {




var Informacion = {

    init: function() {
        Informacion.template = Templates.load("sidebar", function() {
            var i = $("entorno-informacion");
            i && Informacion.consultar(i);
        });
    },

    consultar: function(elemento) {
        Estatus.enviarLog();

        new Ajax.Request("proc/" + GeneralRequestTypes.INF, {

            onSuccess: function(response) {
                var inf = response.responseJSON;

                if (!inf || !inf.valores) {
                    elemento.update("");
                    return Entorno.respuestaCaducar(response);
                }

                elemento.update(Informacion.template({ inf: inf }));

                Informacion.updateDivs(inf);

                setTimeout(Informacion.consultar.curry(elemento), 10000);
            },

            onFailure: function() {
                Entorno.respuestaCaducar();
                window.onbeforeunload = null;
                document.location.href = "error.html";
            },

            onError: function(response) {
                Entorno.respuestaCaducar(response);
            },

            onException: function(response, e) {
                console.log(e);
            }

        });
    },

    updateDivs: function (inf) {
        var divVersion = $('entorno-barra-version');
        if (divVersion) {
            divVersion.hide();
            divVersion.update(inf.version ? inf.version : "");
        }

        var divPreviousLogin = $('entorno-login-anterior');
        if (divPreviousLogin) {
            divPreviousLogin.update("");
            divPreviousLogin.insert(new Element("label", {
                className: 'entorno-login-label'
            }).update("Ultima Sesión: "));
            divPreviousLogin.insert(new Element("div", {
                className: 'entorno-login-input',
                readOnly: "readonly",
                tabIndex: -1
            }).update(inf.previousLogin));
            inf.previousLogin && divPreviousLogin.show() || divPreviousLogin.hide();
        }

        var divCurrentLogin = $('entorno-login-actual');
        if (divCurrentLogin) {
            divCurrentLogin.update("");
            divCurrentLogin.insert(new Element("label", {
                className: 'entorno-login-label'
            }).update("Sesión Actual: "));
            divCurrentLogin.insert(new Element("div", {
                className: 'entorno-login-input',
                readOnly: "readonly",
                tabIndex: -1
            }).update(inf.currentLogin));
            inf.currentLogin && divCurrentLogin.show() || divCurrentLogin.hide();
        }

        var divClientName = $('entorno-login-clientName');
        if (divClientName) {
            divClientName.update("");
            divClientName.insert(new Element("label", {
                className: 'entorno-login-label'
            }).update("Nombre del Cliente: "));
            divClientName.insert(new Element("div", {
                className: 'entorno-login-input',
                readOnly: "readonly",
                tabIndex: -1
            }).update(inf.clientName));
            inf.clientName && divClientName.show() || divClientName.hide();
        }
    }

};

}

modularjs.loaded["fitbank.ui.informacion"] = true;


if (!modularjs.loaded["fitbank.ui.listaformularios"]) {


var ListaFormularios = {

    init: function(elemento) {
        this.elemento = $(elemento);

        if (!this.elemento) {
            return;
        }

        // ANTERIOR
        this.botonAnterior = new Element("button", {
            className: "boton"
        }).update(new Element("img", {
            src: "img/formularios/anterior.png"
        })).hide();
        this.elemento.insert(this.botonAnterior);

        this.botonAnterior.on("click", (function() {
            c.cargar({
                st: this.navigation.prev.uri,
                campos: this.getValues(this.navigation.values),
                action: "PREV",
                fields: this.navigation.fields
            });
            this.cargar();
        }).bind(this));

        // SIGUIENTE
        this.botonSiguiente = new Element("button", {
            className: "boton"
        }).update(new Element("img", {
            src: "img/formularios/siguiente.png"
        })).hide();
        this.elemento.insert(this.botonSiguiente);

        this.botonSiguiente.on("click", (function() {
            c.cargar({
                st: this.navigation.next.uri,
                campos: this.getValues(this.navigation.values),
                action: "NEXT",
                fields: this.navigation.fields
            });
            this.cargar();
        }).bind(this));
    },

    getValues: function(values) {
        var newValues = $H(values);

        newValues.each(function(value) {
            newValues.set(value.key, value.key);
        });

        return Link.getValues(newValues, 0, values);
    },

    /**
     * Carga la información de navegación.
     *
     * @param navigation Información del navegación
     */
    cargar: function(navigation) {
        if (!this.elemento) {
            return;
        }

        this.navigation = navigation || {};

        if (this.navigation.prev) {
            this.botonAnterior.show();
        } else {
            this.botonAnterior.hide();
        }

        if (this.navigation.next) {
            this.botonSiguiente.show();
        } else {
            this.botonSiguiente.hide();
        }
    }

};

}

modularjs.loaded["fitbank.ui.listaformularios"] = true;



if (!modularjs.loaded["fitbank.ui.notificaciones"]) {


include("fitbank.proc.clases");



/**
 * Namespace Notificaciones - Define funciones para manejar las notificaciones.
 */
var Notificaciones = {
    /**
     * @private
     */
    timeout: null,

    /**
     * @private
     */
    opacidad: 0,

    /**
     * @private
     */
    ventana: null,

    /**
     * @private
     */
    nuevas: 0,

    /**
     * @private
     */
    init: function() {
        Notificaciones.elemento = Barra.agregarBoton( {
            nombre: "notificacion",
            titulo: "Notificaciones",
            evento: function() {
                Notificaciones.consultar(true);
            }
        }).hide();

        Notificaciones.elemento.img = Notificaciones.elemento.down("img");
        Notificaciones.lista = new Element("div");
        Element.insert(document.body, Notificaciones.lista);
        Notificaciones.lista.setOpacity(0);
        Notificaciones.lista.hide();

        Notificaciones.ventana = new Ventana( {
            titulo: "Notificaciones",
            destruirAlCerrar: false
        });

        Notificaciones.consultar();
    },

    /**
     * @private
     */
    animar: function(animar) {
        if (animar) {
            Notificaciones.lista.show();
            Notificaciones.opacidad += 0.05;
        } else {
            Notificaciones.opacidad -= 0.05;
        }

        Notificaciones.lista.setOpacity(Notificaciones.opacidad);

        if (Notificaciones.opacidad < 1 && Notificaciones.opacidad > 0) {
            Notificaciones.timeout = setTimeout(function() {
                Notificaciones.animar(animar);
            }, 1);
        } else if (Notificaciones.opacidad <= 0) {
            Notificaciones.lista.hide();
            clearTimeout(Notificaciones.timeout);
        } else {
            clearTimeout(Notificaciones.timeout);
        }

        if (Notificaciones.opacidad >= 1) {
            Notificaciones.timeout = setTimeout(function() {
                Notificaciones.animar();
            }, 5000);
        }
    },

    iniciarParapadeo: function() {
        Notificaciones.interval = setInterval(function() {
            if (Notificaciones.elemento.img.src.endsWith("img/barra/notificacion.png")) {
                Notificaciones.elemento.img.src = "img/barra/notificacionalert.png";
            } else {
                Notificaciones.elemento.img.src = "img/barra/notificacion.png";
            }
        }, 600);
    },

    finalizarParapadeo: function(notified) {
        clearInterval(Notificaciones.interval);

        if (notified) {
            Notificaciones.elemento.img.src = "img/barra/notificacion.png";
        }
    },

    /**
     * @private
     */
    consultar: function(pushNotification) {
        new Ajax.Request('proc/notif', {
            parameters: $H( {
                _contexto: "notificaciones",
                notificacion: GeneralRequestTypes.CONSULTA
            }).toQueryString(),
            onSuccess: function(response) {
                var notified = Notificaciones.notificar(response, pushNotification);

                if (pushNotification) {
                    Notificaciones.ventana.ver();
                    Notificaciones.finalizarParapadeo(notified);
                }
            },
            onException: rethrow
        });
    },

    /**
     * @private
     */
    notificar: function(response, pushNotification) {
        var notificacion = response && response.responseJSON;
        var notified = false;
        if (notificacion && notificacion.items.length > 0) {
            if (Notificaciones.nuevas != notificacion.items.length) {
                Notificaciones.animar(true);
                Notificaciones.nuevas = notificacion.items.length;
            }
            Notificaciones.elemento.img.src = "img/barra/notificacion.png";
            Notificaciones.elemento.img.alt = "Hay notificaciones";
            Notificaciones.ventana.setContenido(Notificaciones.crearForm(notificacion));
            if (!pushNotification) {
                if (Parametros['fitbank.notificaciones.AUTOMATIC_SHOW'] === "true") {
                    Notificaciones.elemento.fireDOMEvent('click');
                } else {
                    Notificaciones.iniciarParapadeo();
                }
            }

            notified = true;
        } else {
            Notificaciones.nuevas = 0;
            Notificaciones.elemento.img.src = "img/barra/sinnotificacion.png";
            Notificaciones.elemento.img.alt = "No hay notificaciones";
            Notificaciones.ventana.setContenido("No tiene notificaciones pendientes");
            Notificaciones.ventana.esconder();
            Notificaciones.finalizarParapadeo();
            notified = false;
        }

        Notificaciones.elemento.show();
        return notified;
    },

    /**
     * @private
     */
    crearForm: function(notificacion) {
        var table = new Element("table", {
            className: "tabla notificaciones"
        });

        var tr = new Element("tr");

        tr.insert(new Element("td").update("Subsistema"));
        tr.insert(new Element("td").update("Transaccion"));
        tr.insert(new Element("td").update("Mensaje"));

        table.insert(new Element("thead").insert(tr));

        var tbody = new Element("tbody");

        notificacion.items.each(function(item) {
            tbody.insert(Notificaciones.crearItem(item));
        });

        table.insert(tbody);

        var formContenedor = new Element("form");
        formContenedor.insert(table);
        if (Prototype.Browser.IE) {
            formContenedor.style.display = "inline";
        } else {
            formContenedor.style.display = "table";
        }
        return formContenedor;
    },

    /**
     * Función que crea todos los item que va a contener la tabla de
     * notificaciones
     * 
     * @private
     */
    crearItem: function(item) {
        var tr = new Element("tr");

        tr.insert(new Element("td").update(item.subsistema));
        tr.insert(new Element("td").update(item.transaccion));

        var itemlink = new Element("a", {
            href: "#"
        }).update(item.mensaje);

        tr.insert(new Element("td").update(itemlink));

        itemlink.on("click", function(e) {
            Notificaciones.eliminaItem(item);
            Entorno.contexto.cargar({
                subsistema: item.subsistema,
                transaccion: item.transaccion
            });
            Notificaciones.ventana.esconder();
            Event.stop(e);
        });

        return tr;
    },

    /**
     * Función que elimina la notificacion que se le envíe
     * 
     * @private
     */
    eliminaItem: function(item) {
        new Ajax.Request('proc/notif', {
            parameters: $H( {
                _contexto: "notificaciones",
                notificacion: GeneralRequestTypes.MANTENIMIENTO,
                item: item.registro
            }).toQueryString(),
            onSuccess: Notificaciones.consultar,
            onException: rethrow
        });
    }

};

}

modularjs.loaded["fitbank.ui.notificaciones"] = true;


if (!modularjs.loaded["fitbank.ui.notificacionescomentarios"]) {




include("fitbank.proc.clases");



/**
 * Namespace NotificacionesComentarios - Define funciones para manejar las NotificacionesComentarios.
 */
var NotificacionesComentarios = {
    /**
     * @private
     */
    timeout: null,
    
    /**
     * @private
     */
    boton: null,

    /**
     * @private
     */
    opacidad: 0,

    /**
     * @private
     */
    ventana: null,

    /**
     * @private
     */
    nuevas: 0,

    /**
     * @private
     */
    intervalo: 0,

    init: function() {
        NotificacionesComentarios.elemento = Barra.agregarBoton( {
            nombre: "notificacioncomentarios",
            titulo: "Notificaciones Comentarios",
            evento: function() {
                NotificacionesComentarios.ventana.ver();
                NotificacionesComentarios.finalizarParapadeo(true);
            }
        }).hide();

        NotificacionesComentarios.elemento.img = NotificacionesComentarios.elemento.down("img");
        NotificacionesComentarios.lista = new Element("div");
        Element.insert(document.body, NotificacionesComentarios.lista);
        NotificacionesComentarios.lista.setOpacity(0);
        NotificacionesComentarios.lista.hide();

        NotificacionesComentarios.ventana = new Ventana( {
            titulo: "Notificaciones Comentarios",
            destruirAlCerrar: false
        });

        NotificacionesComentarios.notificar();
    },

    /**
     * @private
     */
    animar: function(animar) {
        if (animar) {
            NotificacionesComentarios.lista.show();
            NotificacionesComentarios.opacidad += 0.05;
        } else {
            NotificacionesComentarios.opacidad -= 0.05;
        }

        NotificacionesComentarios.lista.setOpacity(NotificacionesComentarios.opacidad);

        if (NotificacionesComentarios.opacidad < 1 && NotificacionesComentarios.opacidad > 0) {
            NotificacionesComentarios.timeout = setTimeout(function() {
                NotificacionesComentarios.animar(animar);
            }, 1);
        } else if (NotificacionesComentarios.opacidad <= 0) {
            NotificacionesComentarios.lista.hide();
            clearTimeout(NotificacionesComentarios.timeout);
        } else {
            clearTimeout(NotificacionesComentarios.timeout);
        }

        if (NotificacionesComentarios.opacidad >= 1) {
            NotificacionesComentarios.timeout = setTimeout(function() {
                NotificacionesComentarios.animar();
            }, 5000);
        }
    },

    iniciarParapadeo: function() {
        NotificacionesComentarios.interval = setInterval(function() {
            if (NotificacionesComentarios.elemento.img.src.endsWith("img/barra/notificacioncomentarios.png")) {
                NotificacionesComentarios.elemento.img.src = "img/barra/notificacioncomentariosalert.png";
            } else {
                NotificacionesComentarios.elemento.img.src = "img/barra/notificacioncomentarios.png";
            }
        }, 600);
    },

    finalizarParapadeo: function(notified) {
        clearInterval(NotificacionesComentarios.interval);

        if (notified) {
            NotificacionesComentarios.elemento.img.src = "img/barra/notificacioncomentarios.png";
        }
    },

    /**
     * @private
     */
    consultar: function(contexto, opciones) {
        if (Parametros['fitbank.notificacionescomentarios.ENABLED'] === "true") {
            new Ajax.Request('proc/notifcomentarios', {
                parameters: $H({
                    notificacion: GeneralRequestTypes.CONSULTA,
                    _contexto: contexto.id ,
                    _contextoPadre: contexto.id || "",
                    _controlConFoco: contexto.formulario.controlConFoco,
                    _registroActivo: contexto.formulario.registroActivo
                }).merge(opciones.params).toQueryString() + "&" + Form.serialize(contexto.form),
                onSuccess: NotificacionesComentarios.notificar,
                onException: rethrow
            });
        }
    },

    notificar: function(response) {
        var notificacion = response && response.responseJSON;
        if (notificacion && notificacion.items.length > 0) {
            if (NotificacionesComentarios.nuevas != notificacion.items.length) {
                NotificacionesComentarios.animar(true);
                NotificacionesComentarios.nuevas = notificacion.items.length;
            }

            NotificacionesComentarios.elemento.img.src = "img/barra/notificacioncomentarios.png";
            NotificacionesComentarios.elemento.img.alt = "Hay comentarios";
            NotificacionesComentarios.ventana.setContenido(NotificacionesComentarios.crearForm(notificacion));
            if (Parametros['fitbank.notificaciones.AUTOMATIC_SHOW'] == "true") {
                NotificacionesComentarios.elemento.fireDOMEvent('click');
            } else {
                NotificacionesComentarios.iniciarParapadeo();
            }
        } else {
            NotificacionesComentarios.nuevas = 0;
            NotificacionesComentarios.elemento.img.src = "img/barra/sinnotificacioncomentarios.png";
            NotificacionesComentarios.elemento.img.alt = "No hay comentarios";
            NotificacionesComentarios.ventana.setContenido("No tiene comentarios existentes");
            NotificacionesComentarios.ventana.esconder();
            NotificacionesComentarios.finalizarParapadeo();
        }

        NotificacionesComentarios.elemento.show();
    },
    /**
     * @private
     */
    crearForm: function(notificacion) {
        var table = new Element("table", {
            className: "tabla notificaciones"
        });

        var tr = new Element("tr");

        tr.insert(new Element("td").update("Identificación"));
        tr.insert(new Element("td").update("Cuenta"));
        tr.insert(new Element("td").update("Mensaje"));

        table.insert(new Element("thead").insert(tr));

        var tbody = new Element("tbody");

        notificacion.items.each(function(item) {
            tbody.insert(NotificacionesComentarios.crearItem(item));
        });

        table.insert(tbody);

        var formContenedor = new Element("form");
        formContenedor.insert(table);
        if (Prototype.Browser.IE) {
            formContenedor.style.display = "inline";
        } else {
            formContenedor.style.display = "table";
        }
        return formContenedor;
    },

    /**
     * Función que crea todos los item que va a contener la tabla de
     * notificaciones
     *
     * @private
     */
    crearItem: function(item) {
        var tr = new Element("tr");

        tr.insert(new Element("td").update(item.identificacion));
        tr.insert(new Element("td").update(item.ccuenta));
        tr.insert(new Element("td").update(item.mensaje));

        return tr;
    }
};

}

modularjs.loaded["fitbank.ui.notificacionescomentarios"] = true;



if (!modularjs.loaded["fitbank.ui.tooltips"]) {


/**
 * Clase que crea el globo de texto y guarda las referencias a los manejadores
 * de eventos agregados al objeto para poder quitarlos después.
 *
 * @author Fitbank RB
 */
var ManejadorTooltip = Class.create({

    /**
     * Elemento al que se asocia el tooltip.
     */
    _elemento: null,

    /**
     * El tooltip en sí: la referencia al globo de texto
     */
    _globo: null,

    /**
     * Referencia a la div que tiene el mensaje
     */
    _divTexto: null,

    /**
     * Manejadores de eventos
     */
    _manejadores: $A(),

    /**
     * Guarda el temporizador para actualizar la posición del elemento
     */
    _temporizador: null,

    initialize: function(elemento, mensaje) {
        this._elemento = elemento;

        this._globo = new Element('div', {
            className: 'globo-tooltip'
        }).hide();
        elemento.insert({
            before: this._globo
        });

        this._divTexto = new Element('div', {
            className: 'tooltip-superior fondoGlobo'
        });
        this._globo.insert(this._divTexto);
        this._mensaje = mensaje;

        var divInferior = new Element('div', {
            className: 'tooltip-inferior fondoGlobo'
        });
        this._globo.insert(divInferior);

        this._manejadores.push(elemento.on("focus", this.mostrar.bind(this)));
        this._manejadores.push(elemento.on("blur", this.esconder.bind(this)));
    },

    _updateMensaje: function() {
        var mensaje = (this._mensaje || "") + (Validar.getMessage(this._elemento) || "");

        if (mensaje) {
            this._divTexto.update(mensaje);
        } else {
            this._divTexto.update(Util.getMensaje(Mensajes, "fitbank.ui.tooltips.MENSAJE_PREDETERMINADO"));
        }
    },

    mostrar: function() {
        if (Tooltip._visible == this._elemento) {
            return;
        }

        if (Tooltip._visible && Tooltip._visible.tooltip) {
            Tooltip._visible.tooltip.esconder();
        }

        Tooltip._visible = this._elemento;

        this._updateMensaje();
        this._posicionar();
        this._globo.show();

        clearInterval(this._temporizador);

        this._temporizador = setInterval((function(){
            if (!this._globo.visible()) {
                clearInterval(this._temporizador);
                this._temporizador = null;
                return;
            }

            this._posicionar();
        }).bind(this), 200);
    },

    esconder: function() {
        if (Tooltip._visible == this._elemento) {
            Tooltip._visible = null;
        }

        clearInterval(this._temporizador);

        this._globo.hide();
    },

    /**
     * Quita los manejadores de eventos del elemento, y remueve el globo del
     * DOM para liberar recursos.
     */
    desechar: function() {
        this.esconder();
        this._manejadores.invoke("stop");
        this._globo.remove();
    },

    _posicionar: function() {
        this._globo.removeClassName('tooltip-derecha');
        this._globo.removeClassName('tooltip-izquierda');

        var despl = this._elemento.measure('left') - this._globo.getWidth();
        if (despl < 0) {
            this._globo.addClassName('tooltip-izquierda');
            despl = this._elemento.getWidth();
        } else {
            this._globo.addClassName('tooltip-derecha');
            despl = -this._globo.getWidth();
        }

        this._globo.clonePosition(this._elemento, {
            setLeft: true,
            setTop: true,
            setWidth: false,
            setHeight: false,
            offsetLeft: despl,
            offsetTop: -17
        });
    }

});

/**
 * Funciones para crear un tooltip asociado a un elemento dentro del formulario.
 * El tooltip es un globo de texto que se muestra junto al elemento asociado
 * cuando se crea y se enfoca el elemento, y desaparece cuando se sale de él.
 *
 * @author: Fitbank RB
 */
var Tooltip = {

    /**
     * Tooltip visible actualmente.
     */
    _visible: null,

    /**
     * Muestra un tooltip sobre el elemento indicado.
     */
    mostrar: function(elemento, mensaje) {
        if (elemento.widget) {
            elemento = elemento.widget;
        }

        if (!elemento || Parametros["fitbank.ui.tooltips.ENABLED"] == "false") {
            return;
        }

        if (!elemento.tooltip) {
            elemento.tooltip = new ManejadorTooltip(elemento, mensaje);
        } else {
            elemento.tooltip._mensaje = mensaje;
        }

        if (elemento.focused) {
            elemento.tooltip.mostrar();
        }
    },

    /**
     * Quita el tooltip asociado a un elemento, deregistrando los manejadores de eventos
     * y quitando el globo de texto del DOM. Se recomienda llamar a esta función en lugar
     * de invocar directamente el método desechar del tooltip.
     */
    quitar: function(elemento) {
        if (elemento.tooltip) {
            elemento.tooltip.desechar();
            elemento.tooltip = null;
        }
    }

};

}

modularjs.loaded["fitbank.ui.tooltips"] = true;


/**
 * Variable c - Usado en los formularios para acceder a elementos en el contexto
 * actual. FIXME: debe setearse antes de ejecutar calculos, js inicial, o
 * cualquier evento de los elementos.
 */
var c = null;

/**
 * Namespace Entorno - Contiene funciones para manejar el entorno.
 */
var Entorno = {

    /**
     * @private
     */
    activo: false,

    /**
     * @private
     */
    init: function() {
        try {
            if (window.opener && window.opener.Entorno) {
                Entorno.ventanas = window.opener.Entorno.ventanas;
            } else {
                Entorno.ventanas = $H();
            }
        } catch (e) {
            console.error("Problemas al inicializar ventanas remotas: " + e);
            Entorno.ventanas = $H();
        }

        Entorno.id = Math.random();
        Entorno.ventanas.set(Entorno.id, window);
        Event.on(window, "unload", function() {
            Entorno.ventanas.unset(Entorno.id);
        });

        Estatus.init("entorno-estatus-contenido");
        ListaFormularios.init("entorno-lista-formularios");
        Entorno.contexto = new Contexto("entorno-formulario");
        c = Entorno.contexto;

        Barra.init("entorno-barra-botones");
        Informacion.init.tryCatch();

        //Por defecto desabilitar las notificaciones FitBank (query cada 60 segundos).
        if (Parametros['fitbank.notificaciones.ENABLED'] === "true") {
            Notificaciones.init.tryCatch();
        }
        if (Parametros['fitbank.notificacionescomentarios.ENABLED'] === "true") {
            NotificacionesComentarios.init.tryCatch();
        }

        Menu.init.tryCatch();

        Element.insert(document.body, new Element("iframe", {
            name: "entorno-iframe-ajax"
        }).hide());
    },

    /**
     * @private
     */
    activar: function() {
        var pt = $("entorno-pt");
        var tran = $("entorno-transaccion");
        var reloj = $("entorno-reloj");

        if (Entorno.activo) {
            pt && pt.activate();
            return;
        }
        Entorno.activo = true;

        Teclas.init("entorno-teclas");

        if (pt && tran) {
            Entorno._initPT(pt, tran);
        }

        if (reloj) {
            Entorno._initClock(reloj);
        }

        if (document.location.hash) {
            Entorno.contexto.cargar({
                st: document.location.hash.split("/")[1]
            });
        } else if (Parametros["fitbank.entorno.INITIAL"]) {
            Entorno.contexto.cargar({
                st: Parametros["fitbank.entorno.INITIAL"]
            });
        } else {
            pt && pt.activate();
        }
    },

    _initPT: function(pt, tran) {
        var enter = function(e) {
            e = $E(e);

            if (e.tecla == e.ENTER) {
                Entorno.contexto.cargar({
                    st: pt.value
                });
                e.elemento.blur();
            }
        };

        var img = new Element("img", {
            className: "entono-pt-activar",
            src: "img/activar.png",
            alt: "activar",
            title: "activar"
        });

        pt.insert( {
            after: img
        });
        tran.show();

        img.on("click", function() {
            Entorno.contexto.cargar({
                st: pt.value
            });
        });

        pt.on("keypress", enter);
        pt.on("keyup", function(e) {
            e = $E(e);

            if (pt.value.length >= 2 && e.tecla != e.BACKSPACE) {
                var value = pt.value.replace(/[^\d]/g, "");
                pt.value = value.substring(0, 2) + "-" + value.substring(2);
            } else if (pt.value.length == 2 && e.tecla == e.BACKSPACE) {
                pt.value = pt.value.substring(0, 1);
            }

            if (pt.value.length > 7) {
                pt.value = pt.value.substring(0, 7);
            }
        });
    },

    /**
     * Inicializa un reloj del sistema
     */
    _initClock: function(elemento) {
        var now = new Date();
        var nowString = now.getHours().toPaddedString(2)
                + ":" + now.getMinutes().toPaddedString(2)
                + ":" + now.getSeconds().toPaddedString(2);
        elemento.update(nowString);

        setInterval(function(){
            var now = new Date();
            var nowString = now.getHours().toPaddedString(2)
                    + ":" + now.getMinutes().toPaddedString(2)
                    + ":" + now.getSeconds().toPaddedString(2);
            elemento.update(nowString);
        }, 1000);
    },

    /**
     * Determina si hay procesos activos y está bloqueado el estatus.
     */
    bloqueado: function() {
        return !Estatus.activo() 
                || (Entorno.contexto && Entorno.contexto.confirmandoRecargar());
    },

    /**
     * Función que se encarga de cerrar la sesión
     *
     * @param e Evento
     */
    caducar: function(e) {
        if (Entorno.ventanas.size() > 1) {
            return;
        }

        new Ventana({
            titulo: "Caducar",
            contenido: "Caducando la sesion, por favor espere..."
        }).ver();

        Estatus.enviarLog(true);

        new Ajax.Request("proc/" + GeneralRequestTypes.CADUCAR, {
            asynchronous: false,
            onComplete: function(response) {
                Logger.log(response.responseText);
            }
        });
    },

    respuestaCaducar: function(e) {
        var res = e && e.responseJSON || e && e.mensajeUsuario || {
                    mensajeUsuario: "Hemos notado inactividad en su operaci�n, la sesi�n ha caducado.",
                    stackTrace: "Su sesion web se ha perdido, posiblemente por"
                                 + " limpieza de la cache del explorador o"
                                 + " se ha perdido la conexion con el servidor."
                };
        alert("Mensaje:\n\n" + (res.mensajeUsuario || res.mensaje));
        caducar();
    },

    cambiarCursor: function(esperando) {
        if (esperando) {
            document.body.addClassName('bloqueado');
        } else {
            document.body.removeClassName('bloqueado');
        }
    }

};

document.onhelp = function() {
    event.cancelBubble = true;
    event.returnValue = false;
};

//Corrección temporal para el bug de chrome #45465 y #974:
//Backspace hace que se vaya a la página anterior.
document.observe('keydown', function (event) {
    var stop = false;
    if (event.keyCode === Event.KEY_BACKSPACE) {
        var d = Event.element(event);
        var tag = d.tagName && d.tagName.toUpperCase();
        if (tag == 'BODY') {
            stop = true;
        } else {
            var type = d.type && d.type.toUpperCase();
            if ((tag === 'INPUT' && (type === 'TEXT' || type === 'PASSWORD'))
                || tag === 'TEXTAREA') {
                stop = d.readOnly || d.disabled;
            } else {
                stop = true;
            }
        }
    }

    if (Parametros["fitbank.entorno.INITIAL"]) {
        var keyEvent = $E(event);
        if (keyEvent.esFuncion()) {
            stop = true;
        }
    }

    if (stop) {
        Event.stop(event);
    }
});

document.observe('click', function (event) {
    var element = Event.element(event);

    if (element && element.tagName.toLowerCase() == "input"
            && !element.hasClassName('current-focus')) {
        $$(' .current-focus').invoke('removeClassName','current-focus');
        element.addClassName('current-focus');
    }
});

addOnLoad(Entorno.init);

}

modularjs.loaded["fitbank.entorno"] = true;


document.disableContextMenu();

WIDTH_SPACE_NORMAL = 0;
HEIGHT_SPACE_NORMAL = 100;

if (Parametros['fitbank.config.DOMAIN']) {
    document.domain = Parametros['fitbank.config.DOMAIN'];
}
