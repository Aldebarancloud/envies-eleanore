window.__eleanoreExt = function (root, gw, api) {
  "use strict";
  var LC = "7df5ab16-4ee3-4f06-91a3-8b8c92414ba7",
    LB = "3f460377-8948-4b56-b071-1ada650972ed",
    LP = "e0ac5c68-7386-4a49-9909-2a6bd3bde202",
    LF = "9b249f1b-5024-43c5-8b2d-533bda95ffd7",
    LM = "d4042c2c-db4e-4eb3-878e-7557e9309094";
  var MOMENT = "Moments à partager";
  var LEVELS = ["", "❤️❤️❤️ Coup de cœur", "❤️❤️ Elle adorerait", "❤️ Ça lui ferait plaisir", "🌱 Pas encore l’âge"];
  var PRIOS = ["", "1 — Coup de cœur", "2 — Elle adorerait", "3 — Ça lui ferait plaisir", "4 — 🌱 Pas encore l’âge, mais on y pense"];
  var NUDGE_DAYS = 5;
  var X = {};
  var QRSRC = "var qrcode=function(){var t=function(t,r){var e=t,n=g[r],o=null,i=0,a=null,u=[],f={},c=function(t,r){o=function(t){for(var r=new Array(t),e=0;e<t;e+=1){r[e]=new Array(t);for(var n=0;n<t;n+=1)r[e][n]=null}return r}(i=4*e+17),l(0,0),l(i-7,0),l(0,i-7),s(),h(),d(t,r),e>=7&&v(t),null==a&&(a=p(e,n,u)),w(a,r)},l=function(t,r){for(var e=-1;e<=7;e+=1)if(!(t+e<=-1||i<=t+e))for(var n=-1;n<=7;n+=1)r+n<=-1||i<=r+n||(o[t+e][r+n]=0<=e&&e<=6&&(0==n||6==n)||0<=n&&n<=6&&(0==e||6==e)||2<=e&&e<=4&&2<=n&&n<=4)},h=function(){for(var t=8;t<i-8;t+=1)null==o[t][6]&&(o[t][6]=t%2==0);for(var r=8;r<i-8;r+=1)null==o[6][r]&&(o[6][r]=r%2==0)},s=function(){for(var t=B.getPatternPosition(e),r=0;r<t.length;r+=1)for(var n=0;n<t.length;n+=1){var i=t[r],a=t[n];if(null==o[i][a])for(var u=-2;u<=2;u+=1)for(var f=-2;f<=2;f+=1)o[i+u][a+f]=-2==u||2==u||-2==f||2==f||0==u&&0==f}},v=function(t){for(var r=B.getBCHTypeNumber(e),n=0;n<18;n+=1){var a=!t&&1==(r>>n&1);o[Math.floor(n/3)][n%3+i-8-3]=a}for(n=0;n<18;n+=1){a=!t&&1==(r>>n&1);o[n%3+i-8-3][Math.floor(n/3)]=a}},d=function(t,r){for(var e=n<<3|r,a=B.getBCHTypeInfo(e),u=0;u<15;u+=1){var f=!t&&1==(a>>u&1);u<6?o[u][8]=f:u<8?o[u+1][8]=f:o[i-15+u][8]=f}for(u=0;u<15;u+=1){f=!t&&1==(a>>u&1);u<8?o[8][i-u-1]=f:u<9?o[8][15-u-1+1]=f:o[8][15-u-1]=f}o[i-8][8]=!t},w=function(t,r){for(var e=-1,n=i-1,a=7,u=0,f=B.getMaskFunction(r),c=i-1;c>0;c-=2)for(6==c&&(c-=1);;){for(var g=0;g<2;g+=1)if(null==o[n][c-g]){var l=!1;u<t.length&&(l=1==(t[u]>>>a&1)),f(n,c-g)&&(l=!l),o[n][c-g]=l,-1==(a-=1)&&(u+=1,a=7)}if((n+=e)<0||i<=n){n-=e,e=-e;break}}},p=function(t,r,e){for(var n=A.getRSBlocks(t,r),o=b(),i=0;i<e.length;i+=1){var a=e[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var u=0;for(i=0;i<n.length;i+=1)u+=n[i].dataCount;if(o.getLengthInBits()>8*u)throw\"code length overflow. (\"+o.getLengthInBits()+\">\"+8*u+\")\";for(o.getLengthInBits()+4<=8*u&&o.put(0,4);o.getLengthInBits()%8!=0;)o.putBit(!1);for(;!(o.getLengthInBits()>=8*u||(o.put(236,8),o.getLengthInBits()>=8*u));)o.put(17,8);return function(t,r){for(var e=0,n=0,o=0,i=new Array(r.length),a=new Array(r.length),u=0;u<r.length;u+=1){var f=r[u].dataCount,c=r[u].totalCount-f;n=Math.max(n,f),o=Math.max(o,c),i[u]=new Array(f);for(var g=0;g<i[u].length;g+=1)i[u][g]=255&t.getBuffer()[g+e];e+=f;var l=B.getErrorCorrectPolynomial(c),h=k(i[u],l.getLength()-1).mod(l);for(a[u]=new Array(l.getLength()-1),g=0;g<a[u].length;g+=1){var s=g+h.getLength()-a[u].length;a[u][g]=s>=0?h.getAt(s):0}}var v=0;for(g=0;g<r.length;g+=1)v+=r[g].totalCount;var d=new Array(v),w=0;for(g=0;g<n;g+=1)for(u=0;u<r.length;u+=1)g<i[u].length&&(d[w]=i[u][g],w+=1);for(g=0;g<o;g+=1)for(u=0;u<r.length;u+=1)g<a[u].length&&(d[w]=a[u][g],w+=1);return d}(o,n)};f.addData=function(t,r){var e=null;switch(r=r||\"Byte\"){case\"Numeric\":e=M(t);break;case\"Alphanumeric\":e=x(t);break;case\"Byte\":e=m(t);break;case\"Kanji\":e=L(t);break;default:throw\"mode:\"+r}u.push(e),a=null},f.isDark=function(t,r){if(t<0||i<=t||r<0||i<=r)throw t+\",\"+r;return o[t][r]},f.getModuleCount=function(){return i},f.make=function(){if(e<1){for(var t=1;t<40;t++){for(var r=A.getRSBlocks(t,n),o=b(),i=0;i<u.length;i++){var a=u[i];o.put(a.getMode(),4),o.put(a.getLength(),B.getLengthInBits(a.getMode(),t)),a.write(o)}var g=0;for(i=0;i<r.length;i++)g+=r[i].dataCount;if(o.getLengthInBits()<=8*g)break}e=t}c(!1,function(){for(var t=0,r=0,e=0;e<8;e+=1){c(!0,e);var n=B.getLostPoint(f);(0==e||t>n)&&(t=n,r=e)}return r}())},f.createTableTag=function(t,r){t=t||2;var e=\"\";e+='<table style=\"',e+=\" border-width: 0px; border-style: none;\",e+=\" border-collapse: collapse;\",e+=\" padding: 0px; margin: \"+(r=void 0===r?4*t:r)+\"px;\",e+='\">',e+=\"<tbody>\";for(var n=0;n<f.getModuleCount();n+=1){e+=\"<tr>\";for(var o=0;o<f.getModuleCount();o+=1)e+='<td style=\"',e+=\" border-width: 0px; border-style: none;\",e+=\" border-collapse: collapse;\",e+=\" padding: 0px; margin: 0px;\",e+=\" width: \"+t+\"px;\",e+=\" height: \"+t+\"px;\",e+=\" background-color: \",e+=f.isDark(n,o)?\"#000000\":\"#ffffff\",e+=\";\",e+='\"/>';e+=\"</tr>\"}return e+=\"</tbody>\",e+=\"</table>\"},f.createSvgTag=function(t,r,e,n){var o={};\"object\"==typeof arguments[0]&&(t=(o=arguments[0]).cellSize,r=o.margin,e=o.alt,n=o.title),t=t||2,r=void 0===r?4*t:r,(e=\"string\"==typeof e?{text:e}:e||{}).text=e.text||null,e.id=e.text?e.id||\"qrcode-description\":null,(n=\"string\"==typeof n?{text:n}:n||{}).text=n.text||null,n.id=n.text?n.id||\"qrcode-title\":null;var i,a,u,c,g=f.getModuleCount()*t+2*r,l=\"\";for(c=\"l\"+t+\",0 0,\"+t+\" -\"+t+\",0 0,-\"+t+\"z \",l+='<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"',l+=o.scalable?\"\":' width=\"'+g+'px\" height=\"'+g+'px\"',l+=' viewBox=\"0 0 '+g+\" \"+g+'\" ',l+=' preserveAspectRatio=\"xMinYMin meet\"',l+=n.text||e.text?' role=\"img\" aria-labelledby=\"'+y([n.id,e.id].join(\" \").trim())+'\"':\"\",l+=\">\",l+=n.text?'<title id=\"'+y(n.id)+'\">'+y(n.text)+\"</title>\":\"\",l+=e.text?'<description id=\"'+y(e.id)+'\">'+y(e.text)+\"</description>\":\"\",l+='<rect width=\"100%\" height=\"100%\" fill=\"white\" cx=\"0\" cy=\"0\"/>',l+='<path d=\"',a=0;a<f.getModuleCount();a+=1)for(u=a*t+r,i=0;i<f.getModuleCount();i+=1)f.isDark(a,i)&&(l+=\"M\"+(i*t+r)+\",\"+u+c);return l+='\" stroke=\"transparent\" fill=\"black\"/>',l+=\"</svg>\"},f.createDataURL=function(t,r){t=t||2,r=void 0===r?4*t:r;var e=f.getModuleCount()*t+2*r,n=r,o=e-r;return I(e,e,function(r,e){if(n<=r&&r<o&&n<=e&&e<o){var i=Math.floor((r-n)/t),a=Math.floor((e-n)/t);return f.isDark(a,i)?0:1}return 1})},f.createImgTag=function(t,r,e){t=t||2,r=void 0===r?4*t:r;var n=f.getModuleCount()*t+2*r,o=\"\";return o+=\"<img\",o+=' src=\"',o+=f.createDataURL(t,r),o+='\"',o+=' width=\"',o+=n,o+='\"',o+=' height=\"',o+=n,o+='\"',e&&(o+=' alt=\"',o+=y(e),o+='\"'),o+=\"/>\"};var y=function(t){for(var r=\"\",e=0;e<t.length;e+=1){var n=t.charAt(e);switch(n){case\"<\":r+=\"&lt;\";break;case\">\":r+=\"&gt;\";break;case\"&\":r+=\"&amp;\";break;case'\"':r+=\"&quot;\";break;default:r+=n}}return r};return f.createASCII=function(t,r){if((t=t||1)<2)return function(t){t=void 0===t?2:t;var r,e,n,o,i,a=1*f.getModuleCount()+2*t,u=t,c=a-t,g={\"\u2588\u2588\":\"\u2588\",\"\u2588 \":\"\u2580\",\" \u2588\":\"\u2584\",\"  \":\" \"},l={\"\u2588\u2588\":\"\u2580\",\"\u2588 \":\"\u2580\",\" \u2588\":\" \",\"  \":\" \"},h=\"\";for(r=0;r<a;r+=2){for(n=Math.floor((r-u)/1),o=Math.floor((r+1-u)/1),e=0;e<a;e+=1)i=\"\u2588\",u<=e&&e<c&&u<=r&&r<c&&f.isDark(n,Math.floor((e-u)/1))&&(i=\" \"),u<=e&&e<c&&u<=r+1&&r+1<c&&f.isDark(o,Math.floor((e-u)/1))?i+=\" \":i+=\"\u2588\",h+=t<1&&r+1>=c?l[i]:g[i];h+=\"\\n\"}return a%2&&t>0?h.substring(0,h.length-a-1)+Array(a+1).join(\"\u2580\"):h.substring(0,h.length-1)}(r);t-=1,r=void 0===r?2*t:r;var e,n,o,i,a=f.getModuleCount()*t+2*r,u=r,c=a-r,g=Array(t+1).join(\"\u2588\u2588\"),l=Array(t+1).join(\"  \"),h=\"\",s=\"\";for(e=0;e<a;e+=1){for(o=Math.floor((e-u)/t),s=\"\",n=0;n<a;n+=1)i=1,u<=n&&n<c&&u<=e&&e<c&&f.isDark(o,Math.floor((n-u)/t))&&(i=0),s+=i?g:l;for(o=0;o<t;o+=1)h+=s+\"\\n\"}return h.substring(0,h.length-1)},f.renderTo2dContext=function(t,r){r=r||2;for(var e=f.getModuleCount(),n=0;n<e;n++)for(var o=0;o<e;o++)t.fillStyle=f.isDark(n,o)?\"black\":\"white\",t.fillRect(n*r,o*r,r,r)},f};t.stringToBytes=(t.stringToBytesFuncs={default:function(t){for(var r=[],e=0;e<t.length;e+=1){var n=t.charCodeAt(e);r.push(255&n)}return r}}).default,t.createStringToBytes=function(t,r){var e=function(){for(var e=S(t),n=function(){var t=e.read();if(-1==t)throw\"eof\";return t},o=0,i={};;){var a=e.read();if(-1==a)break;var u=n(),f=n()<<8|n();i[String.fromCharCode(a<<8|u)]=f,o+=1}if(o!=r)throw o+\" != \"+r;return i}(),n=\"?\".charCodeAt(0);return function(t){for(var r=[],o=0;o<t.length;o+=1){var i=t.charCodeAt(o);if(i<128)r.push(i);else{var a=e[t.charAt(o)];\"number\"==typeof a?(255&a)==a?r.push(a):(r.push(a>>>8),r.push(255&a)):r.push(n)}}return r}};var r,e,n,o,i,a=1,u=2,f=4,c=8,g={L:1,M:0,Q:3,H:2},l=0,h=1,s=2,v=3,d=4,w=5,p=6,y=7,B=(r=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],e=1335,n=7973,i=function(t){for(var r=0;0!=t;)r+=1,t>>>=1;return r},(o={}).getBCHTypeInfo=function(t){for(var r=t<<10;i(r)-i(e)>=0;)r^=e<<i(r)-i(e);return 21522^(t<<10|r)},o.getBCHTypeNumber=function(t){for(var r=t<<12;i(r)-i(n)>=0;)r^=n<<i(r)-i(n);return t<<12|r},o.getPatternPosition=function(t){return r[t-1]},o.getMaskFunction=function(t){switch(t){case l:return function(t,r){return(t+r)%2==0};case h:return function(t,r){return t%2==0};case s:return function(t,r){return r%3==0};case v:return function(t,r){return(t+r)%3==0};case d:return function(t,r){return(Math.floor(t/2)+Math.floor(r/3))%2==0};case w:return function(t,r){return t*r%2+t*r%3==0};case p:return function(t,r){return(t*r%2+t*r%3)%2==0};case y:return function(t,r){return(t*r%3+(t+r)%2)%2==0};default:throw\"bad maskPattern:\"+t}},o.getErrorCorrectPolynomial=function(t){for(var r=k([1],0),e=0;e<t;e+=1)r=r.multiply(k([1,C.gexp(e)],0));return r},o.getLengthInBits=function(t,r){if(1<=r&&r<10)switch(t){case a:return 10;case u:return 9;case f:case c:return 8;default:throw\"mode:\"+t}else if(r<27)switch(t){case a:return 12;case u:return 11;case f:return 16;case c:return 10;default:throw\"mode:\"+t}else{if(!(r<41))throw\"type:\"+r;switch(t){case a:return 14;case u:return 13;case f:return 16;case c:return 12;default:throw\"mode:\"+t}}},o.getLostPoint=function(t){for(var r=t.getModuleCount(),e=0,n=0;n<r;n+=1)for(var o=0;o<r;o+=1){for(var i=0,a=t.isDark(n,o),u=-1;u<=1;u+=1)if(!(n+u<0||r<=n+u))for(var f=-1;f<=1;f+=1)o+f<0||r<=o+f||0==u&&0==f||a==t.isDark(n+u,o+f)&&(i+=1);i>5&&(e+=3+i-5)}for(n=0;n<r-1;n+=1)for(o=0;o<r-1;o+=1){var c=0;t.isDark(n,o)&&(c+=1),t.isDark(n+1,o)&&(c+=1),t.isDark(n,o+1)&&(c+=1),t.isDark(n+1,o+1)&&(c+=1),0!=c&&4!=c||(e+=3)}for(n=0;n<r;n+=1)for(o=0;o<r-6;o+=1)t.isDark(n,o)&&!t.isDark(n,o+1)&&t.isDark(n,o+2)&&t.isDark(n,o+3)&&t.isDark(n,o+4)&&!t.isDark(n,o+5)&&t.isDark(n,o+6)&&(e+=40);for(o=0;o<r;o+=1)for(n=0;n<r-6;n+=1)t.isDark(n,o)&&!t.isDark(n+1,o)&&t.isDark(n+2,o)&&t.isDark(n+3,o)&&t.isDark(n+4,o)&&!t.isDark(n+5,o)&&t.isDark(n+6,o)&&(e+=40);var g=0;for(o=0;o<r;o+=1)for(n=0;n<r;n+=1)t.isDark(n,o)&&(g+=1);return e+=Math.abs(100*g/r/r-50)/5*10},o),C=function(){for(var t=new Array(256),r=new Array(256),e=0;e<8;e+=1)t[e]=1<<e;for(e=8;e<256;e+=1)t[e]=t[e-4]^t[e-5]^t[e-6]^t[e-8];for(e=0;e<255;e+=1)r[t[e]]=e;var n={glog:function(t){if(t<1)throw\"glog(\"+t+\")\";return r[t]},gexp:function(r){for(;r<0;)r+=255;for(;r>=256;)r-=255;return t[r]}};return n}();function k(t,r){if(void 0===t.length)throw t.length+\"/\"+r;var e=function(){for(var e=0;e<t.length&&0==t[e];)e+=1;for(var n=new Array(t.length-e+r),o=0;o<t.length-e;o+=1)n[o]=t[o+e];return n}(),n={getAt:function(t){return e[t]},getLength:function(){return e.length},multiply:function(t){for(var r=new Array(n.getLength()+t.getLength()-1),e=0;e<n.getLength();e+=1)for(var o=0;o<t.getLength();o+=1)r[e+o]^=C.gexp(C.glog(n.getAt(e))+C.glog(t.getAt(o)));return k(r,0)},mod:function(t){if(n.getLength()-t.getLength()<0)return n;for(var r=C.glog(n.getAt(0))-C.glog(t.getAt(0)),e=new Array(n.getLength()),o=0;o<n.getLength();o+=1)e[o]=n.getAt(o);for(o=0;o<t.getLength();o+=1)e[o]^=C.gexp(C.glog(t.getAt(o))+r);return k(e,0).mod(t)}};return n}var A=function(){var t=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],r=function(t,r){var e={};return e.totalCount=t,e.dataCount=r,e},e={};return e.getRSBlocks=function(e,n){var o=function(r,e){switch(e){case g.L:return t[4*(r-1)+0];case g.M:return t[4*(r-1)+1];case g.Q:return t[4*(r-1)+2];case g.H:return t[4*(r-1)+3];default:return}}(e,n);if(void 0===o)throw\"bad rs block @ typeNumber:\"+e+\"/errorCorrectionLevel:\"+n;for(var i=o.length/3,a=[],u=0;u<i;u+=1)for(var f=o[3*u+0],c=o[3*u+1],l=o[3*u+2],h=0;h<f;h+=1)a.push(r(c,l));return a},e}(),b=function(){var t=[],r=0,e={getBuffer:function(){return t},getAt:function(r){var e=Math.floor(r/8);return 1==(t[e]>>>7-r%8&1)},put:function(t,r){for(var n=0;n<r;n+=1)e.putBit(1==(t>>>r-n-1&1))},getLengthInBits:function(){return r},putBit:function(e){var n=Math.floor(r/8);t.length<=n&&t.push(0),e&&(t[n]|=128>>>r%8),r+=1}};return e},M=function(t){var r=a,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+2<r.length;)t.put(o(r.substring(n,n+3)),10),n+=3;n<r.length&&(r.length-n==1?t.put(o(r.substring(n,n+1)),4):r.length-n==2&&t.put(o(r.substring(n,n+2)),7))}},o=function(t){for(var r=0,e=0;e<t.length;e+=1)r=10*r+i(t.charAt(e));return r},i=function(t){if(\"0\"<=t&&t<=\"9\")return t.charCodeAt(0)-\"0\".charCodeAt(0);throw\"illegal char :\"+t};return n},x=function(t){var r=u,e=t,n={getMode:function(){return r},getLength:function(t){return e.length},write:function(t){for(var r=e,n=0;n+1<r.length;)t.put(45*o(r.charAt(n))+o(r.charAt(n+1)),11),n+=2;n<r.length&&t.put(o(r.charAt(n)),6)}},o=function(t){if(\"0\"<=t&&t<=\"9\")return t.charCodeAt(0)-\"0\".charCodeAt(0);if(\"A\"<=t&&t<=\"Z\")return t.charCodeAt(0)-\"A\".charCodeAt(0)+10;switch(t){case\" \":return 36;case\"$\":return 37;case\"%\":return 38;case\"*\":return 39;case\"+\":return 40;case\"-\":return 41;case\".\":return 42;case\"/\":return 43;case\":\":return 44;default:throw\"illegal char :\"+t}};return n},m=function(r){var e=f,n=t.stringToBytes(r),o={getMode:function(){return e},getLength:function(t){return n.length},write:function(t){for(var r=0;r<n.length;r+=1)t.put(n[r],8)}};return o},L=function(r){var e=c,n=t.stringToBytesFuncs.SJIS;if(!n)throw\"sjis not supported.\";!function(){var t=n(\"\u53cb\");if(2!=t.length||38726!=(t[0]<<8|t[1]))throw\"sjis not supported.\"}();var o=n(r),i={getMode:function(){return e},getLength:function(t){return~~(o.length/2)},write:function(t){for(var r=o,e=0;e+1<r.length;){var n=(255&r[e])<<8|255&r[e+1];if(33088<=n&&n<=40956)n-=33088;else{if(!(57408<=n&&n<=60351))throw\"illegal char at \"+(e+1)+\"/\"+n;n-=49472}n=192*(n>>>8&255)+(255&n),t.put(n,13),e+=2}if(e<r.length)throw\"illegal char at \"+(e+1)}};return i},D=function(){var t=[],r={writeByte:function(r){t.push(255&r)},writeShort:function(t){r.writeByte(t),r.writeByte(t>>>8)},writeBytes:function(t,e,n){e=e||0,n=n||t.length;for(var o=0;o<n;o+=1)r.writeByte(t[o+e])},writeString:function(t){for(var e=0;e<t.length;e+=1)r.writeByte(t.charCodeAt(e))},toByteArray:function(){return t},toString:function(){var r=\"\";r+=\"[\";for(var e=0;e<t.length;e+=1)e>0&&(r+=\",\"),r+=t[e];return r+=\"]\"}};return r},S=function(t){var r=t,e=0,n=0,o=0,i={read:function(){for(;o<8;){if(e>=r.length){if(0==o)return-1;throw\"unexpected end of file./\"+o}var t=r.charAt(e);if(e+=1,\"=\"==t)return o=0,-1;t.match(/^\\s$/)||(n=n<<6|a(t.charCodeAt(0)),o+=6)}var i=n>>>o-8&255;return o-=8,i}},a=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(43==t)return 62;if(47==t)return 63;throw\"c:\"+t};return i},I=function(t,r,e){for(var n=function(t,r){var e=t,n=r,o=new Array(t*r),i={setPixel:function(t,r,n){o[r*e+t]=n},write:function(t){t.writeString(\"GIF87a\"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(\",\"),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);var r=a(2);t.writeByte(2);for(var o=0;r.length-o>255;)t.writeByte(255),t.writeBytes(r,o,255),o+=255;t.writeByte(r.length-o),t.writeBytes(r,o,r.length-o),t.writeByte(0),t.writeString(\";\")}},a=function(t){for(var r=1<<t,e=1+(1<<t),n=t+1,i=u(),a=0;a<r;a+=1)i.add(String.fromCharCode(a));i.add(String.fromCharCode(r)),i.add(String.fromCharCode(e));var f,c,g,l=D(),h=(f=l,c=0,g=0,{write:function(t,r){if(t>>>r!=0)throw\"length over\";for(;c+r>=8;)f.writeByte(255&(t<<c|g)),r-=8-c,t>>>=8-c,g=0,c=0;g|=t<<c,c+=r},flush:function(){c>0&&f.writeByte(g)}});h.write(r,n);var s=0,v=String.fromCharCode(o[s]);for(s+=1;s<o.length;){var d=String.fromCharCode(o[s]);s+=1,i.contains(v+d)?v+=d:(h.write(i.indexOf(v),n),i.size()<4095&&(i.size()==1<<n&&(n+=1),i.add(v+d)),v=d)}return h.write(i.indexOf(v),n),h.write(e,n),h.flush(),l.toByteArray()},u=function(){var t={},r=0,e={add:function(n){if(e.contains(n))throw\"dup key:\"+n;t[n]=r,r+=1},size:function(){return r},indexOf:function(r){return t[r]},contains:function(r){return void 0!==t[r]}};return e};return i}(t,r),o=0;o<r;o+=1)for(var i=0;i<t;i+=1)n.setPixel(i,o,e(i,o));var a=D();n.write(a);for(var u=function(){var t=0,r=0,e=0,n=\"\",o={},i=function(t){n+=String.fromCharCode(a(63&t))},a=function(t){if(t<0);else{if(t<26)return 65+t;if(t<52)return t-26+97;if(t<62)return t-52+48;if(62==t)return 43;if(63==t)return 47}throw\"n:\"+t};return o.writeByte=function(n){for(t=t<<8|255&n,r+=8,e+=1;r>=6;)i(t>>>r-6),r-=6},o.flush=function(){if(r>0&&(i(t<<6-r),t=0,r=0),e%3!=0)for(var o=3-e%3,a=0;a<o;a+=1)n+=\"=\"},o.toString=function(){return n},o}(),f=a.toByteArray(),c=0;c<f.length;c+=1)u.writeByte(f[c]);return u.flush(),\"data:image/gif;base64,\"+u};return t}();qrcode.stringToBytesFuncs[\"UTF-8\"]=function(t){return function(t){for(var r=[],e=0;e<t.length;e++){var n=t.charCodeAt(e);n<128?r.push(n):n<2048?r.push(192|n>>6,128|63&n):n<55296||n>=57344?r.push(224|n>>12,128|n>>6&63,128|63&n):(e++,n=65536+((1023&n)<<10|1023&t.charCodeAt(e)),r.push(240|n>>18,128|n>>12&63,128|n>>6&63,128|63&n))}return r}(t)},function(t){\"function\"==typeof define&&define.amd?define([],t):\"object\"==typeof exports&&(module.exports=t())}(function(){return qrcode});";
  var readyRes;
  X.ready = new Promise(function (r) { readyRes = r; });
  setTimeout(function () { readyRes(); }, 4000);
  var st = { fiche: [], ficheOk: false, birth: null, ageM: null, parts: [], partsOk: false, adm: false, own: false };

  function L(g, p) { return gw.webUrl + "/_api/web/lists(guid'" + g + "')" + (p || ""); }
  function q(s, el) { return (el || root).querySelector(s); }
  function qa(s, el) { return Array.prototype.slice.call((el || root).querySelectorAll(s)); }
  function esc(s) { return api.esc(s); }
  function fmt(n) { return api.fmt(n); }
  function toast(m) {
    var t = q("#toast"); if (!t) return;
    t.textContent = m; t.hidden = false;
    clearTimeout(toast.k); toast.k = setTimeout(function () { t.hidden = true; }, 5000);
  }
  function gift(id) { return (api.D() || []).filter(function (g) { return g.id === id; })[0]; }
  function first(n) { return String(n || "").trim().split(/\s+/)[0] || ""; }
  function days(d) { return Math.floor((Date.now() - new Date(d).getTime()) / 864e5); }
  function mb(n) { return n < 1048576 ? Math.max(1, Math.round(n / 1024)) + " Ko" : (n / 1048576).toFixed(n > 10485760 ? 0 : 1).replace(".", ",") + " Mo"; }

  /* ---------- Âge et « C'est le moment » ---------- */
  function ageMonths(b) {
    if (!b || !/^\d{4}-\d{2}-\d{2}$/.test(b)) return null;
    var d = new Date(b + "T12:00:00"), n = new Date();
    var m = (n.getFullYear() - d.getFullYear()) * 12 + (n.getMonth() - d.getMonth());
    if (n.getDate() < d.getDate()) m--;
    return m < 0 ? null : m;
  }
  function minMonths(a) {
    a = String(a || "").toLowerCase();
    var m = a.match(/(\d+)\s*mois/); if (m) return +m[1];
    m = a.match(/(\d+)\s*an/); return m ? +m[1] * 12 : null;
  }
  function lvlRaw(e) { return parseInt(e.priority, 10) || 0; }
  function isNow(e) {
    if (lvlRaw(e) !== 4 || st.ageM == null) return false;
    var mm = minMonths(e.age); return mm != null && st.ageM >= mm;
  }
  function ageText(m) {
    if (m == null) return "";
    if (m < 24) return m + " mois";
    var y = Math.floor(m / 12), r = m % 12;
    return y + " an" + (y > 1 ? "s" : "") + (r >= 6 ? " et demi" : "");
  }
  X.avail = function (e, label) { return st.adm ? true : label === "Disponible"; };
  X.lvl = function (e) { return isNow(e) ? 3 : (lvlRaw(e) || 9); };
  X.status = function (e) {
    if (st.adm) return "";
    if (e.commun && e.price && e.promis >= e.price) return "Objectif atteint";
    return e.status;
  };

  /* ---------- Cartes ---------- */
  X.badges = function (e) {
    var h = e.moment ? '<span class="agebadge momentbadge">✨ Un moment à partager</span>'
      : '<span class="agebadge">' + esc(e.age || "Âge à préciser") + "</span>";
    if (e.commun) h += '<span class="enviebadge commun">🤝 À plusieurs</span>';
    var l = lvlRaw(e);
    if (isNow(e)) h += '<span class="enviebadge now">' + X.prioImg(4) + "C’est le moment !</span>";
    else if (LEVELS[l]) h += '<span class="enviebadge' + (l === 4 ? " later" : "") + '">' + X.prioImg(l) + esc(LEVELS[l].replace(/^[❤️🌱\s]+/u, "")) + "</span>";
    return h;
  };
  function potHtml(e, big) {
    if (st.adm && !big) return "";
    var goal = e.price || 0, pr = e.promis || 0, pct = goal ? Math.min(100, Math.round(pr / goal * 100)) : 0;
    var txt = goal && pr >= goal ? "Objectif atteint 🎉"
      : pr ? fmt(pr) + " promis" + (goal ? " sur " + fmt(goal) : "") + (e.nbp ? " · " + e.nbp + " participant" + (e.nbp > 1 ? "s" : "") : "")
      : "Pas encore de participant : lancez-vous !";
    return '<div class="pot' + (big ? " big" : "") + '"><div class="potbar"><i style="width:' + pct + '%"></i></div><small>' + esc(txt) + "</small></div>";
  }
  X.cardExtra = function (e) {
    var h = e.commun ? potHtml(e) : "";
    if (st.adm) {
      h += '<label class="communadmin"><input type="checkbox" data-commun="' + e.id + '"' + (e.commun ? " checked" : "") + "> À offrir à plusieurs</label>";
    }
    return h;
  };
  X.price = function (e) {
    if (e.moment) return e.price != null ? fmt(e.price) + "<small>budget indicatif</small>" : "Un moment<small>à partager</small>";
    return fmt(e.price) + "<small>" + (e.commun ? "à offrir à plusieurs" : "prix indicatif") + "</small>";
  };
  // S-102 (arbitré le 30/11) : jamais de « Réserver » en un geste chez les parents, pour ne rien apprendre par mégarde
  function quickOk(e) { return !st.adm && !e.commun && !e.moment && e.price !== null && X.status(e) === "Disponible"; }
  // La maquette de référence sépare toujours la découverte de l'action de
  // réservation. Les cadeaux classiques gardent donc deux boutons distincts :
  // « Voir » puis « Réserver ». Les parcours spéciaux restent accessibles dans
  // la fiche, sans modifier leur logique métier.
  X.cta = function () { return "Voir"; };
  X.quick = function (e) { return quickOk(e) ? '<button type="button" class="quickres" data-quick="' + e.id + '">Réserver</button>' : ""; };
  var FAVK = "eleanore-favhint";
  function favSeen() { try { return !!localStorage.getItem(FAVK); } catch (x) { return true; } }
  root.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("[data-fav]"); if (!b) return;
    var first = !favSeen(); var adding = !b.classList.contains("active");
    try { localStorage.setItem(FAVK, "1"); } catch (x) { }
    qa(".favhint").forEach(function (h) { h.remove(); });
    if (first && adding) setTimeout(function () { toast("Ajouté à vos favoris ♡ Retrouvez-les avec « Mes favoris » en haut de la page."); }, 150);
  }, true);
  function favHelp() {
    qa("[data-fav]").forEach(function (b) {
      var on = b.classList.contains("active");
      b.title = on ? "Retirer de mes favoris" : "Ajouter à mes favoris";
    });
    if (favSeen() || q(".favhint")) return;
    var first = qa(".card").filter(function (c) { return c.offsetParent; })[0]; if (!first) return;
    var fb = q("[data-fav]", first); if (!fb) return;
    fb.classList.add("wiggle");
    var h = document.createElement("div"); h.className = "favhint"; h.setAttribute("role", "note");
    h.innerHTML = "Touchez Nono pour garder une idée dans vos favoris <button type=\"button\" aria-label=\"Fermer\">×</button>";
    fb.parentNode.appendChild(h);
    q("button", h).onclick = function (e) { e.stopPropagation(); try { localStorage.setItem(FAVK, "1"); } catch (x) { } h.remove(); fb.classList.remove("wiggle"); };
  }
  X.bind = function () {
    setTimeout(favHelp, 0);
    qa(".cardfooter .quickres").forEach(function (b) { b.parentNode.classList.add("hasq"); });
    qa("[data-quick]").forEach(function (b) {
      b.onclick = function () {
        if (b.disabled) return;
        var o = q('[data-open="' + b.dataset.quick + '"]'); if (!o) return;
        b.disabled = true; setTimeout(function () { b.disabled = false; }, 1500);
        o.click();
        // la fiche est construite de façon synchrone par le noyau : le bouton existe déjà
        var r = q("#reserveLive") || q("#reserveFake"); if (!r || r.disabled) return;
        r.click();
        var box = q("#detail .reservationbox"); box && box.scrollIntoView({ block: "center", behavior: "smooth" });
      };
    });
    qa("[data-commun]").forEach(function (c) {
      c.onchange = function () {
        var id = Number(c.dataset.commun), on = c.checked, g = gift(id);
        if (on && g && !g.price) { c.checked = false; toast("Indiquez d’abord un prix dans la liste : c’est l’objectif de la cagnotte."); return; }
        if (on && g && g.status !== "Disponible") { c.checked = false; toast("Ce cadeau ne peut pas passer « à plusieurs » pour le moment."); return; }
        c.disabled = true;
        gw.call(L(LC, "/items(" + id + ")"), "PATCH", { CadeauCommun: on }, "*").then(function () {
          g && (g.commun = on); toast(on ? "Ce cadeau s’offre maintenant à plusieurs." : "Ce cadeau se réserve de nouveau seul."); api.rerender();
        }).catch(function () { c.checked = !on; c.disabled = false; toast("Le changement n’a pas pu être enregistré. Réessayez."); });
      };
    });
  };

  /* ---------- Fiche cadeau (détail) ---------- */
  X.detail = function (s, l) {
    var body = q("#detailBody"); if (!body) return;
    if (st.adm) qa(".facts span", body).forEach(function (sp) { if (!sp.textContent.trim()) sp.remove(); });
    var hs = qa("h3", body);
    if (s.moment) {
      var eb = q(".eyebrow", body); eb && (eb.textContent = "UN MOMENT À PARTAGER");
      var pr = q(".price", body); pr && (pr.innerHTML = X.price(s));
      var f0 = q(".facts span", body); f0 && f0.remove();
      hs.forEach(function (h) {
        if (/Où le trouver/.test(h.textContent)) {
          var p = h.nextElementSibling, sh = q(".shops", body);
          p && p.tagName === "P" && p.remove(); sh && sh.remove(); h.remove();
        }
      });
      var rl = q("#reserveLive", body);
      if (rl) { rl.textContent = "Réserver ce moment"; var sm = rl.nextElementSibling; sm && (sm.textContent = "Les parents vous recontacteront pour l’organiser ensemble."); }
    }
    hs.forEach(function (h) {
      if (/Pour vous aider/.test(h.textContent)) {
        var p1 = h.nextElementSibling, p2 = p1 && p1.nextElementSibling;
        if (s.moment && p1) p1.textContent = s.desc || "Un moment à vivre avec Eléanore, à organiser avec les parents.";
        else if (s.desc && p1) { var d = document.createElement("p"); d.textContent = s.desc; h.after(d); }
        if (isNow(s) && p2) p2.textContent = "C’est le moment : Eléanore a maintenant l’âge conseillé !";
      }
    });
    if (st.adm && !(l && l.bookingId)) {
      var rb = q("#detail .reservationbox");
      if (rb) {
        var canRes = s.active && s.links && s.links.length && (s.price !== null || s.moment) && !s.commun, hasLive = !!q("#reserveLive", rb);
        var lbl = s.moment ? "Réserver ce moment" : "Réserver ce cadeau";
        rb.innerHTML = (s.commun && s.active ? '<div class="potbox"></div>' : "") + (canRes ? '<button id="' + (hasLive ? "reserveLive" : "reserveFake") + '" class="primary">' + lbl + "</button><small>" + (s.moment ? "Le moment sera noté à votre nom." : "Attendez la confirmation avant d’acheter.") + "</small>" : "") +
          '<p id="reservationResult" role="status"></p>' +
          '<p class="pnote">🤫 Pour garder la surprise, vous ne voyez pas si ' + (s.moment ? "ce moment est réservé" : "ce cadeau est réservé") + ', ni par qui. Tout se découvre le jour J dans « Qui a offert quoi ».</p>' +
          '<div class="padmin">' + (s.moment ? '<button type="button" data-medit>✏️ Modifier ce moment</button>' : "") + '<button type="button" data-archive>Retirer de la liste</button></div>';
        if (s.commun && s.active) { renderPot(s); var pn = q(".pnote", rb); pn && (pn.textContent = "🤫 Pour garder la surprise, vous ne voyez ni le montant déjà promis ni qui participe. Tout se découvre le jour J dans « Qui a offert quoi »."); }
        // S-102 : premier appui = avertissement, rien n'est envoyé ni révélé ; second appui = réservation
        var rbtn = q("#reserveLive", rb) || q("#reserveFake", rb);
        rbtn && rb.addEventListener("click", function (ev) {
          if (ev.target !== rbtn || rb.dataset.warned === "1") return;
          ev.preventDefault(); ev.stopImmediatePropagation(); ev.stopPropagation();
          rb.dataset.warned = "1"; rbtn.textContent = "Oui, réserver";
          q("#reservationResult", rb).textContent = "Si un proche a déjà prévu " + (s.moment ? "ce moment" : "ce cadeau") + ", vous le saurez (jamais qui). Continuer ?";
        }, true);
        var fk = q("#reserveFake", rb);
        fk && (fk.onclick = function () {
          fk.disabled = true; fk.textContent = "Déjà prévu par un proche"; qa("small,.pnote", rb).forEach(function (x) { x.hidden = true; });
          q("#reservationResult", rb).textContent = "🤫 Un proche a déjà prévu " + (s.moment ? "ce moment" : "ce cadeau") + ". Choisissez une autre idée, on garde la surprise !";
        });
        var me = q("[data-medit]", rb); me && (me.onclick = function () { q("#detail").close(); openMoment(s); });
        var ar = q("[data-archive]", rb);
        ar.onclick = function () {
          if (ar.dataset.sure !== "1") { ar.dataset.sure = "1"; ar.textContent = "Confirmer : retirer de la liste"; return; }
          ar.disabled = true;
          gw.call(L(LC, "/items(" + s.id + ")"), "PATCH", { EtatCadeau: "Archivé" }, "*").then(function () {
            q("#detail").close(); toast("« " + s.title + " » est retiré de la liste."); return api.reload();
          }).catch(function () { ar.disabled = false; toast("Le retrait n’a pas pu être enregistré."); });
        };
      }
      return;
    }
    if (s.commun && !(l && l.bookingId)) renderPot(s);
    else if (l && l.bookingId && (l.state === "Réservé" || l.state === "Acheté")) addMotButton(s.id, s.title);
  };
  X.afterConfirm = function (t) {
    if (!t || !t.bookingId || !q("#detail").open) return;
    var g = gift(t.giftId); addMotButton(t.giftId, g ? g.title : "");
    if (t.state === "Réservé" || t.state === "Acheté") {
      var rb = q("#reserveLive"); if (rb) { rb.textContent = "Réservé par vous ✓"; rb.disabled = true; rb.classList.add("done"); }
      var bx = q("#detail .reservationbox"); bx && !q(".confimg", bx) && bx.insertAdjacentHTML("afterbegin", confirmImg());
      var sm = q("#detail .reservationbox small"); sm && (sm.textContent = "Retrouvez-le à tout moment dans « Mes réservations ».");
      qa("#detail .facts span").forEach(function (x) { if (/^\s*Disponible\s*$/.test(x.textContent)) x.textContent = "Réservé par vous"; });
    }
    if (g && g.moment) { var rr = q("#reservationResult"); rr && (rr.textContent = "Moment réservé ! Les parents vous recontacteront pour l’organiser."); }
  };
  function motLabel(gid, has) {
    qa(".motbtn,[data-mot='" + gid + "']").forEach(function (b) {
      if (b.classList.contains("motbtn") && String(b.dataset.gid || gid) !== String(gid)) return;
      b.textContent = has ? "💌 Relire ou modifier mon petit mot" : "💌 Laisser un petit mot pour Eléanore";
    });
  }
  function addMotButton(gid, title) {
    var box = q("#detail .reservationbox"); if (!box || q(".motbtn", box)) return;
    var b = document.createElement("button"); b.className = "motbtn"; b.type = "button"; b.dataset.gid = gid;
    b.textContent = "💌 Laisser un petit mot pour Eléanore";
    b.onclick = function () { X.openMot({ gid: gid, title: title, src: "Réservation" }); };
    box.appendChild(b);
  }

  /* ---------- Cadeau à plusieurs ---------- */
  function loadParts() {
    return gw.identity().then(function (u) {
      return gw.call(L(LP, "/items?$select=Id,CadeauId,Montant,Annulee,Attachments,AuthorId&$filter=AuthorId eq " + u.id + "&$top=200"));
    }).then(function (r) { st.parts = (r.value || []); st.partsOk = true; }).catch(function () { st.partsOk = false; });
  }
  function myPart(gid, all) {
    return st.parts.filter(function (p) { return p.CadeauId === gid && (all || p.Montant > 0); })[0];
  }
  X.partCount = function () { return st.parts.filter(function (p) { return p.Montant > 0; }).length; };
  function renderPot(s) {
    var box = q("#detail .potbox") || q("#detail .reservationbox"); if (!box) return;
    var mine = myPart(s.id), goal = s.price || 0, done = !st.adm && goal && s.promis >= goal;
    var h = "<strong>🤝 Un cadeau à offrir à plusieurs</strong>" + (st.adm ? "" : potHtml(s, true));
    if (mine) {
      if (st.justPot === s.id) { h += confirmImg(); st.justPot = 0; }
      h += "<p>Vous participez pour <b>" + esc(fmt(mine.Montant)) + "</b>. Merci !</p>" +
        '<div class="potactions"><button type="button" data-potmot>💌 Un petit mot pour Eléanore</button><button type="button" data-potchange>Changer le montant</button><button type="button" data-potcancel>Annuler ma participation</button></div>';
    } else if (done) {
      h += "<p>L’objectif est atteint. Merci à toutes celles et ceux qui participent !</p>";
    }
    if (!mine && !done || box.dataset.change) {
      h += '<p class="potinfo">Promettez le montant de votre choix. Les parents achètent le cadeau et vous diront comment leur faire parvenir votre part.</p>' +
        '<div class="amounts" role="group" aria-label="Montant de votre participation">' + [10, 20, 30, 50].map(function (a) { return '<button type="button" data-amt="' + a + '">' + a + " €</button>"; }).join("") +
        '<label>Autre <input id="potAmt" type="number" min="1" max="2000" step="1" inputmode="decimal" placeholder="Ex. 25"> €</label></div>' +
        '<button type="button" class="primary" id="potGo">' + (mine ? "Enregistrer le nouveau montant" : "Je participe") + "</button>";
    }
    h += '<p id="potMsg" role="status"></p>';
    box.innerHTML = h;
    var amt = q("#potAmt", box);
    qa("[data-amt]", box).forEach(function (b) {
      b.onclick = function () { qa("[data-amt]", box).forEach(function (x) { x.classList.toggle("selected", x === b); }); amt.value = b.dataset.amt; };
    });
    var go = q("#potGo", box);
    go && (go.onclick = function () {
      var v = Math.round(Number(String(amt.value).replace(",", ".")) * 100) / 100;
      if (!(v >= 1 && v <= 2000)) { q("#potMsg", box).textContent = "Choisissez un montant."; return; }
      go.disabled = true; go.textContent = "Enregistrement…";
      var ex = myPart(s.id, true), before = ex && ex.Montant > 0 ? ex.Montant : 0;
      var pr = ex ? gw.call(L(LP, "/items(" + ex.Id + ")"), "PATCH", { Montant: v, Annulee: false }, "*")
        : gw.identity().then(function (u) { return gw.call(L(LP, "/items"), "POST", { Title: first(u.name) || "Proche", CadeauId: s.id, Montant: v }); });
      pr.then(function (created) {
        // si la liste rechargée ne contient pas encore la participation, on la garde localement
        return loadParts().then(function () {
          if (!ex && created && created.Id && !myPart(s.id, true)) st.parts.push({ Id: created.Id, CadeauId: s.id, Montant: v, Annulee: false, AuthorId: gw.user && gw.user.id });
        });
      }).then(function () {
        s.promis = (s.promis || 0) - before + v; if (!before) s.nbp = (s.nbp || 0) + 1;
        delete box.dataset.change; st.justPot = s.id; renderPot(s); api.rerender();
        toast("Merci ! Votre participation de " + fmt(v) + " est enregistrée.");
      }).catch(function () { go.disabled = false; go.textContent = "Réessayer"; q("#potMsg", box).textContent = "La participation n’a pas pu être enregistrée. Réessayez."; });
    });
    var ch = q("[data-potchange]", box); ch && (ch.onclick = function () { box.dataset.change = "1"; renderPot(s); });
    var mo = q("[data-potmot]", box); mo && (mo.onclick = function () { X.openMot({ gid: s.id, title: s.title, src: "Participation" }); });
    var ca = q("[data-potcancel]", box);
    ca && (ca.onclick = function () {
      if (ca.dataset.sure !== "1") { ca.dataset.sure = "1"; ca.textContent = "Confirmer l’annulation"; return; }
      ca.disabled = true;
      gw.call(L(LP, "/items(" + mine.Id + ")"), "PATCH", { Montant: 0, Annulee: true }, "*").then(function () { return loadParts(); }).then(function () {
        s.promis = Math.max(0, (s.promis || 0) - mine.Montant); s.nbp = Math.max(0, (s.nbp || 1) - 1);
        renderPot(s); api.rerender(); toast("Votre participation est annulée.");
      }).catch(function () { ca.disabled = false; toast("L’annulation n’a pas pu être enregistrée."); });
    });
  }

  /* ---------- Mes réservations ---------- */
  X.bookExtra = function (e, t) {
    if (!e.bookingId || ["Réservé", "Acheté"].indexOf(e.state) < 0) return "";
    var h = "";
    if (e.state === "Réservé" && e.created && days(e.created) >= NUDGE_DAYS)
      h += '<p class="nudgeline">Réservé il y a ' + days(e.created) + " jours. Une fois acheté, touchez « Marquer acheté ».</p>";
    if (e.state === "Réservé" && t && !t.moment && t.links && t.links.length)
      h += '<p class="shopline">Où l’acheter : ' + t.links.map(function (l) { return '<a href="' + esc(l[1]) + '" target="_blank" rel="noopener noreferrer">' + esc(l[0]) + " ↗</a>"; }).join(" · ") + "</p>";
    if (t && t.moment && e.state === "Réservé") h += '<p class="shopline">Les parents vous recontacteront pour organiser ce moment.</p>';
    return h + '<button data-mot="' + e.giftId + '" data-title="' + esc(t ? t.title : "") + '">💌 Un petit mot pour Eléanore</button>';
  };
  X.afterBookings = function () {
    var body = q("#bookingsBody"); if (!body) return;
    qa("[data-cancel]", body).forEach(function (b) {
      var go = b.onclick, t0;
      b.onclick = function () {
        if (b.dataset.sure) { clearTimeout(t0); return go.call(b); }
        b.dataset.sure = "1"; b.classList.add("sure"); b.textContent = "Oui, annuler et libérer ce cadeau";
        t0 = setTimeout(function () { delete b.dataset.sure; b.classList.remove("sure"); b.textContent = "Annuler ma réservation"; }, 5000);
      };
    });
    qa("[data-mot]", body).forEach(function (b) { b.onclick = function () { X.openMot({ gid: Number(b.dataset.mot), title: b.dataset.title, src: "Réservation" }); }; });
    loadParts().then(function () {
      var mine = st.parts.filter(function (p) { return p.Montant > 0; });
      if (!mine.length || q(".partsblock", body)) return;
      if (!(api.C() || []).length) body.innerHTML = "";
      var div = document.createElement("div"); div.className = "partsblock";
      div.innerHTML = "<h3>Mes participations</h3>" + mine.map(function (p) {
        var g = gift(p.CadeauId);
        return '<div class="booking">' + (g ? '<img src="' + esc(g.image || api.hero) + '" alt="">' : "<span></span>") + "<div><strong>" + esc(g ? g.title : "Cadeau n°" + p.CadeauId) +
          "</strong><p>Vous participez pour " + esc(fmt(p.Montant)) + ".</p>" +
          '<button data-pmot="' + p.CadeauId + '" data-title="' + esc(g ? g.title : "") + '">💌 Un petit mot pour Eléanore</button><button data-popen="' + p.CadeauId + '">Voir le cadeau</button></div></div>';
      }).join("");
      body.appendChild(div);
      qa("[data-pmot]", div).forEach(function (b) { b.onclick = function () { X.openMot({ gid: Number(b.dataset.pmot), title: b.dataset.title, src: "Participation" }); }; });
      qa("[data-popen]", div).forEach(function (b) {
        b.onclick = function () { q("#bookings").close(); var o = q('.card [data-open="' + b.dataset.popen + '"]'); o ? o.click() : toast("Ce cadeau n’est plus affiché dans la liste."); };
      });
      var n = q("#bookingCount"); n && (n.textContent = (api.C() || []).filter(function (e) { return ["pending", "Réservé", "Acheté"].indexOf(e.state) >= 0; }).length + mine.length);
    });
  };

  /* ---------- Rappel sur le site ---------- */
  function nudge() {
    var old = (api.C() || []).filter(function (e) { return e.state === "Réservé" && e.bookingId && e.created && days(e.created) >= NUDGE_DAYS; });
    var key = "eleanore-nudge:" + old.map(function (e) { return e.bookingId; }).join(",");
    var bar = q("#nudge");
    try { if (!old.length || sessionStorage.getItem(key)) { bar && bar.remove(); return; } } catch (x) { }
    if (bar) return;
    var e = old[0], g = gift(e.giftId);
    bar = document.createElement("div"); bar.id = "nudge"; bar.className = "nudge"; bar.setAttribute("role", "status");
    bar.innerHTML = "<span>⏰ Petit rappel : vous avez réservé <b>« " + esc(g ? g.title : "un cadeau") + " »</b> il y a " + days(e.created) + " jours." + (old.length > 1 ? " (et " + (old.length - 1) + " autre" + (old.length > 2 ? "s" : "") + ")" : "") +
      '</span><span class="nudgebtns"><button type="button" data-nb>C’est acheté ✓</button><button type="button" data-nl>Plus tard</button></span>';
    var cat = q("#cadeaux"); cat && cat.insertBefore(bar, cat.firstChild);
    q("[data-nl]", bar).onclick = function () { try { sessionStorage.setItem(key, "1"); } catch (x) { } bar.remove(); };
    q("[data-nb]", bar).onclick = function () {
      var b = this; b.disabled = true;
      gw.markBought(e.bookingId).then(function () { bar.remove(); toast("Merci ! Le cadeau est noté comme acheté."); return api.reload(); })
        .catch(function (err) { b.disabled = false; toast(err.message || "Réessayez dans « Mes réservations »."); });
    };
  }

  /* ---------- Fiche « Tailles et goûts » ---------- */
  function loadFiche() {
    return gw.call(L(LF, "/items?$select=Id,Title,Valeur,Ordre&$orderby=Ordre&$top=50")).then(function (r) {
      st.fiche = r.value || []; st.ficheOk = true;
      var b = st.fiche.filter(function (x) { return x.Title === "Date de naissance"; })[0];
      st.birth = b && b.Valeur ? String(b.Valeur).trim() : null; st.ageM = ageMonths(st.birth);
      var am = st.fiche.filter(function (x) { return x.Title === "Ambiance"; })[0];
      st.amb = am && am.Valeur ? String(am.Valeur).trim() : "auto"; applyAmb(); // sans réglage : ambiance automatique (calendrier)
      ambCache(st.amb);
      renderFiche(); api.rerender();
    }).catch(function () { st.ficheOk = false; }).then(function () { boot.fiche = true; bootCheck(); });
  }
  function renderFiche() {
    var box = q("#fiche"); if (!box) return;
    var rows = st.fiche.filter(function (x) { return x.Title !== "Date de naissance" && x.Title !== "Ambiance" && x.Valeur && String(x.Valeur).trim(); });
    if (!rows.length && st.ageM == null) { box.hidden = true; return; }
    box.hidden = false;
    box.innerHTML = '<div class="fichehead"><span class="ficheicon" aria-hidden="true">📏</span><div><strong>Bon à savoir pour bien choisir</strong>' +
      (st.ageM != null ? "<p>Eléanore a " + esc(ageText(st.ageM)) + ".</p>" : "") + "</div></div>" +
      (rows.length ? "<dl>" + rows.map(function (x) { return "<div><dt>" + esc(x.Title) + "</dt><dd>" + esc(x.Valeur) + "</dd></div>"; }).join("") + "</dl>" : "");
  }
  function openFiche() {
    var d = q("#ficheDlg"), f = q("#ficheForm", d);
    f.innerHTML = st.fiche.filter(function (x) { return x.Title !== "Ambiance"; }).map(function (x) {
      var isDate = x.Title === "Date de naissance";
      return "<label>" + esc(x.Title) + (isDate ? ' <em>(sert à calculer son âge, non affichée)</em><input type="date" data-fid="' + x.Id + '" value="' + esc(x.Valeur || "") + '">'
        : '<textarea rows="2" data-fid="' + x.Id + '" placeholder="À compléter">' + esc(x.Valeur || "") + "</textarea>") + "</label>";
    }).join("") || "<p>La fiche n’a pas pu être chargée.</p>";
    q("#ficheMsg", d).textContent = "";
    d.showModal();
  }
  function saveFiche() {
    var d = q("#ficheDlg"), btn = q("#ficheSave", d), jobs = [];
    qa("[data-fid]", d).forEach(function (el) {
      var id = Number(el.dataset.fid), it = st.fiche.filter(function (x) { return x.Id === id; })[0], v = el.value.trim();
      if (it && (it.Valeur || "") !== v) jobs.push(gw.call(L(LF, "/items(" + id + ")"), "PATCH", { Valeur: v || null }, "*"));
    });
    if (!jobs.length) { d.close(); return; }
    btn.disabled = true;
    Promise.all(jobs).then(function () { return loadFiche(); }).then(function () { btn.disabled = false; d.close(); toast("La fiche d’Eléanore est à jour."); })
      .catch(function () { btn.disabled = false; q("#ficheMsg", d).textContent = "Tout n’a pas pu être enregistré. Réessayez."; });
  }

  /* ---------- Petit mot : texte, vocal, vidéo ---------- */
  var mot = { target: null, audio: null, audioExt: "", video: null, rec: null, timer: null, files: [], mediaCheck: 0 };
  var MAX_AUDIO_SECONDS = 5 * 60;
  var MAX_VIDEO_SECONDS = 3 * 60;
  var MAX_VIDEO = 100 * 1048576;
  function pickMime() {
    var c = ["audio/mp4", "audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus"];
    if (!window.MediaRecorder || !MediaRecorder.isTypeSupported) return "";
    for (var k = 0; k < c.length; k++) if (MediaRecorder.isTypeSupported(c[k])) return c[k];
    return "";
  }
  function attUrl(f) { return new URL(f.ServerRelativeUrl, gw.webUrl).href; }
  function mediaDuration(file, tag) {
    return new Promise(function (resolve, reject) {
      var el = document.createElement(tag), url = URL.createObjectURL(file), ended = false;
      var timer = setTimeout(function () { finish(false); }, 10000);
      function finish(ok, value) {
        if (ended) return;
        ended = true; clearTimeout(timer);
        el.onloadedmetadata = el.ontimeupdate = el.onerror = null;
        try { el.removeAttribute("src"); el.load(); } catch (x) { }
        URL.revokeObjectURL(url);
        ok ? resolve(value) : reject(new Error("durée illisible"));
      }
      function readDuration() {
        var d = Number(el.duration);
        if (isFinite(d) && d > 0) finish(true, d);
        else finish(false);
      }
      el.preload = "metadata";
      el.onerror = function () { finish(false); };
      el.onloadedmetadata = function () {
        var d = Number(el.duration);
        if (isFinite(d) && d > 0) { finish(true, d); return; }
        el.ontimeupdate = readDuration;
        try { el.currentTime = 1e101; } catch (x) { finish(false); }
      };
      el.src = url;
    });
  }
  function motPreview() {
    var p = q("#motPreview"), h = "";
    mot.files.forEach(function (f) {
      var isA = /^mot-vocal/i.test(f.FileName), isV = /^mot-video/i.test(f.FileName);
      if (!isA && !isV) return;
      if ((isA && mot.audio) || (isV && mot.video)) return;
      h += '<div class="motitem"><span>' + (isA ? "🎤 Votre message vocal" : "🎬 Votre vidéo") + "</span>" +
        (isA ? '<audio controls preload="none" src="' + esc(attUrl(f)) + '"></audio>' : '<video controls playsinline preload="metadata" src="' + esc(attUrl(f)) + '"></video>') +
        '<button type="button" data-motdel="' + esc(f.FileName) + '">Supprimer</button></div>';
    });
    if (mot.audio) h += '<div class="motitem"><span>🎤 Nouveau message vocal</span><audio controls src="' + esc(mot.audio.url) + '"></audio><button type="button" data-motrm="a">Retirer</button></div>';
    if (mot.video) h += '<div class="motitem"><span>🎬 ' + esc(mot.video.name) + " (" + mb(mot.video.size) + ')</span><button type="button" data-motrm="v">Retirer</button></div>';
    p.innerHTML = h;
    qa("[data-motrm]", p).forEach(function (b) {
      b.onclick = function () { if (b.dataset.motrm === "a") { mot.audio = null; q("#motRec").textContent = "🎤 Message vocal"; } else { mot.video = null; q("#motVid").value = ""; } motPreview(); };
    });
    qa("[data-motdel]", p).forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.sure !== "1") { b.dataset.sure = "1"; b.textContent = "Confirmer"; return; }
        b.disabled = true;
        delAtt(mot.target, b.dataset.motdel).then(function () {
          mot.files = mot.files.filter(function (f) { return f.FileName !== b.dataset.motdel; }); motPreview();
        }).catch(function () { b.disabled = false; toast("La suppression n’a pas fonctionné."); });
      };
    });
  }
  function upAtt(t, name, blob) {
    return gw.transport(L(t.list, "/items(" + t.id + ")/AttachmentFiles/add(FileName='" + encodeURIComponent(name) + "')"),
      { method: "POST", headers: { Accept: "application/json;odata=nometadata", "Content-Type": "application/octet-stream" }, body: blob })
      .then(function (r) { if (!r.ok) throw new Error("upload " + r.status); });
  }
  function delAtt(t, name) {
    return gw.transport(L(t.list, "/items(" + t.id + ")/AttachmentFiles/getByFileName('" + encodeURIComponent(name) + "')"),
      { method: "POST", headers: { Accept: "application/json;odata=nometadata", "X-HTTP-Method": "DELETE", "IF-MATCH": "*" } })
      .then(function (r) { if (!r.ok && r.status !== 404) throw new Error("delete " + r.status); });
  }
  function stopRec() { if (mot.rec && mot.rec.state === "recording") mot.rec.stop(); }
  function updateMotCount() {
    var el = q("#motText"), out = q("#motCount");
    if (el && out) out.textContent = String((el.value || "").length).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " / 6 000";
  }
  X.openMot = function (t) {
    var d = q("#motDlg");
    var mb = q(".motban", d); mb && mb.setAttribute("src", asset("mot-" + thm() + ".webp"));
    stopRec(); mot.target = t; mot.audio = null; mot.video = null; mot.files = []; mot.mediaCheck++;
    q("#motFor", d).textContent = t.title ? "Avec « " + t.title + " »" : "";
    q("#motText", d).value = ""; updateMotCount(); q("#motMsg", d).textContent = "Chargement…";
    q("#motVid", d).value = ""; q("#motAud", d).value = ""; q("#motRec", d).innerHTML = "<strong>🎤 Message vocal</strong><small>Jusqu’à 5 minutes</small>";
    q("#motSave", d).disabled = true; q("#motPreview", d).innerHTML = "";
    d.open || d.showModal();
    t.list = LM; t.id = null;
    var tok = mot.loadTok = (mot.loadTok || 0) + 1, stale = function () { return tok !== mot.loadTok || mot.target !== t; };
    gw.identity().then(function (u) {
      return gw.call(L(LM, "/items?$select=Id,MotPourEleanore,Attachments&$filter=AuthorId eq " + u.id + " and CadeauId eq " + Number(t.gid) + "&$top=1"));
    }).then(function (r) {
      if (stale()) return { value: [], stale: true };
      var it = (r.value || [])[0];
      t.id = it ? it.Id : null; q("#motText", d).value = it && it.MotPourEleanore || ""; updateMotCount();
      if (it) motLabel(t.gid, true);
      return it && it.Attachments ? gw.call(L(LM, "/items(" + it.Id + ")/AttachmentFiles")) : { value: [] };
    }).then(function (r) {
      if (r.stale || stale()) return;
      mot.files = r.value || []; motPreview();
      q("#motMsg", d).textContent = ""; q("#motSave", d).disabled = false;
    }).catch(function () { if (!stale()) q("#motMsg", d).textContent = "Votre petit mot n’a pas pu être chargé. Réessayez plus tard."; });
  };
  function startRec() {
    var btn = q("#motRec");
    if (mot.rec && mot.rec.state === "recording") { stopRec(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) { q("#motAud").click(); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      var mt = pickMime(), chunks = [], t0 = Date.now();
      var rec = mot.rec = new MediaRecorder(stream, mt ? { mimeType: mt } : undefined);
      rec.ondataavailable = function (ev) { ev.data && ev.data.size && chunks.push(ev.data); };
      rec.onstop = function () {
        clearInterval(mot.timer); stream.getTracks().forEach(function (k) { k.stop(); });
        var type = rec.mimeType || mt || "audio/webm", blob = new Blob(chunks, { type: type });
        if (!blob.size) { btn.textContent = "🎤 Message vocal"; return; }
        mot.audio = { blob: blob, url: URL.createObjectURL(blob) };
        mot.audioExt = /mp4|aac/.test(type) ? "m4a" : /ogg/.test(type) ? "ogg" : "webm";
        btn.textContent = "🎤 Recommencer"; motPreview();
      };
      rec.start(1000);
      var tick = function () {
        var s = Math.round((Date.now() - t0) / 1000);
        btn.textContent = "⏹ Arrêter (" + Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2) + ")";
        if (s >= MAX_AUDIO_SECONDS) stopRec();
      };
      tick(); mot.timer = setInterval(tick, 500);
    }).catch(function () {
      q("#motMsg").innerHTML = 'Le micro n’est pas accessible ici. <button type="button" id="motAudPick">Choisir un fichier audio</button>';
      q("#motAudPick").onclick = function () { q("#motAud").click(); };
    });
  }
  function saveMot() {
    var d = q("#motDlg"), t = mot.target, btn = q("#motSave", d), msg = q("#motMsg", d);
    if (!t) return;
    stopRec();
    if (mot.rec && mot.rec.state === "recording") return;
    btn.disabled = true; msg.textContent = "Enregistrement…";
    var ts = new Date().toISOString().replace(/\D/g, "").slice(0, 14);
    var txt = q("#motText", d).value.trim() || null;
    var chain = t.id ? gw.call(L(LM, "/items(" + t.id + ")"), "PATCH", { MotPourEleanore: txt }, "*")
      : gw.identity().then(function (u) {
        return gw.call(L(LM, "/items"), "POST", { Title: first(u.name) || "Proche", CadeauId: Number(t.gid), Cadeau: (t.title || "").slice(0, 250), Source: t.src || "", MotPourEleanore: txt });
      }).then(function (r) { t.id = r.Id; });
    function replace(prefix, blob, ext, label) {
      // nouveau fichier d'abord (nom horodaté, pas de collision), anciens supprimés seulement
      // une fois l'envoi réussi : un échec réseau ne fait plus perdre l'ancien message.
      var name = prefix + "-" + ts + "." + ext;
      chain = chain.then(function () {
        msg.textContent = "Envoi " + label + "…";
        return upAtt(t, name, blob);
      }).then(function () {
        return mot.files.filter(function (f) { var n = f.FileName.toLowerCase(); return n.indexOf(prefix) === 0 && n !== name; })
          .reduce(function (p, f) { return p.then(function () { return delAtt(t, f.FileName).catch(function () { }); }); }, Promise.resolve());
      });
    }
    if (mot.audio) replace("mot-vocal", mot.audio.blob, mot.audioExt, "du message vocal");
    if (mot.video) replace("mot-video", mot.video, (mot.video.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "") || "mp4", "de la vidéo (cela peut prendre une minute)");
    chain.then(function () {
      btn.disabled = false; msg.textContent = ""; d.close(); motLabel(t.gid, true); toast("Votre petit mot est bien gardé pour Eléanore 💌");
    }).catch(function () { btn.disabled = false; msg.textContent = "Tout n’a pas pu être envoyé. Vérifiez votre connexion et réessayez."; });
  }

  /* ---------- Espace parents ---------- */
  X.admin = function (adm) {
    st.adm = !!adm; readyRes();
    // mémorise le profil pour que l'amorce puisse rediriger AVANT le chargement (BUG-001)
    try { localStorage.setItem("eleanore-role:" + gw.webUrl, adm ? "parent" : "proche"); } catch (x) { }
    if (!adm || Math.min(screen.width || 9999, window.innerWidth || 9999) <= 700) {
      // les proches (et les parents sur téléphone) voient le site sans l'habillage SharePoint
      try { if (!/[?&]env=/i.test(location.search) && /Envies-Eleanore\.aspx/i.test(location.pathname)) location.replace(location.pathname + (location.search ? location.search + "&" : "?") + "env=WebView" + location.hash); } catch (x) { }
      if (!adm) return;
    }
    var av = q("#available"); av && av.closest("label") && (av.closest("label").hidden = true);
    qa("#pDash,#pFiche,#pMoment,#pAmb,#pInv,#pLink").forEach(function (b) { b.hidden = false; });
    loadDrafts().then(linkCount).catch(function () { });
    gw.call(L(LB, "/EffectiveBasePermissions")).then(function (p) {
      st.own = 0 != (2048 & Number(p && p.Low));
      if (st.own) dashCount();
    }).catch(function () { });
    api.rerender();
  };
  function dashData() {
    var sel = "Id,CadeauId,MerciEnvoye,Created,AuthorId,Author/Title,Author/EMail";
    return Promise.all([
      gw.call(L(LB, "/items?$select=" + sel + ",EtatReservation&$expand=Author&$top=500")),
      gw.call(L(LP, "/items?$select=" + sel + ",Montant&$expand=Author&$filter=Montant gt 0&$top=500")),
      gw.call(L(LM, "/items?$select=" + sel + ",MotPourEleanore,AttachmentFiles&$expand=Author,AttachmentFiles&$top=500"))
    ]).then(function (r) {
      var givers = [], mots = {};
      (r[2].value || []).forEach(function (m) { mots[m.CadeauId + ":" + m.AuthorId] = m; });
      function withMot(x, aid) { var m = mots[x.gid + ":" + aid]; if (m) { x.mot = m.MotPourEleanore; x.files = m.AttachmentFiles || []; m.used = 1; } return x; }
      (r[0].value || []).forEach(function (b) { givers.push(withMot({ k: "b", created: b.Created, id: b.Id, gid: b.CadeauId, name: b.Author && b.Author.Title, email: b.Author && b.Author.EMail, state: b.EtatReservation, files: [], merci: !!b.MerciEnvoye }, b.AuthorId)); });
      (r[1].value || []).forEach(function (p) { givers.push(withMot({ k: "p", created: p.Created, id: p.Id, gid: p.CadeauId, name: p.Author && p.Author.Title, email: p.Author && p.Author.EMail, amount: p.Montant, files: [], merci: !!p.MerciEnvoye }, p.AuthorId)); });
      (r[2].value || []).forEach(function (m) { if (!m.used) givers.push({ k: "m", created: m.Created, id: m.Id, gid: m.CadeauId, name: m.Author && m.Author.Title, email: m.Author && m.Author.EMail, state: "Petit mot", mot: m.MotPourEleanore, files: m.AttachmentFiles || [], merci: !!m.MerciEnvoye }); });
      return givers;
    });
  }
  function dashCount() {
    dashData().then(function (gv) {
      var todo = gv.filter(function (x) { var g = gift(x.gid); return g && g.etat === "Déjà reçu" && !x.merci; }).length;
      var n = q("#pDashN"); n && (n.textContent = todo ? todo + " merci" + (todo > 1 ? "s" : "") + " à envoyer" : "", n.hidden = !todo);
    }).catch(function () { });
  }
  function mailto(x, g) {
    var body = "Bonjour " + first(x.name) + ",\n\nUn immense merci pour « " + (g ? g.title : "ton cadeau") + " » ! Eléanore est ravie.\nOn te joint une petite photo d’elle avec son cadeau.\n\nDes bisous,\n";
    return "mailto:" + encodeURIComponent(x.email || "") + "?subject=" + encodeURIComponent("Merci de la part d’Eléanore 💝") + "&body=" + encodeURIComponent(body);
  }
  var peek = false;
  function revealDate(created) {
    var c = new Date(created), y = c.getFullYear(), base = [[11, 25]];
    var b = st.birth && /^\d{4}-\d{2}-\d{2}$/.test(st.birth) ? st.birth.split("-").map(Number) : null;
    if (b) base.push([b[1] - 1, b[2]]);
    var c2 = [];
    [y, y + 1].forEach(function (yy) { base.forEach(function (m) { c2.push(new Date(yy, m[0], m[1])); }); });
    return c2.filter(function (d) { return d > c; }).sort(function (a, b2) { return a - b2; })[0];
  }
  function occName(d) { return d.getMonth() === 11 && d.getDate() === 25 ? "Noël" : "son anniversaire"; }
  function dayName(d) { return d.toLocaleDateString("fr-FR", { day: "numeric", month: "long" }); }
  function surpriseHtml(hidden) {
    if (!hidden.length) return "";
    var groups = {};
    hidden.forEach(function (x) { var d = revealDate(x.created), k = d.getTime(); (groups[k] = groups[k] || { d: d, g: {}, p: 0, b: 0, m: 0 }); groups[k].g[x.gid] = 1; x.k === "p" ? groups[k].p++ : groups[k].b++; if (x.mot || (x.files || []).length) groups[k].m++; });
    return '<div class="surprise"><strong>🤫 Chut, c’est une surprise</strong>' + Object.keys(groups).sort().map(function (k) {
      var g = groups[k], parts = [];
      if (g.b) parts.push(g.b + " cadeau" + (g.b > 1 ? "x" : "") + " réservé" + (g.b > 1 ? "s" : ""));
      if (g.p) parts.push(g.p + " participation" + (g.p > 1 ? "s" : ""));
      return "<p>Pour " + occName(g.d) + " : " + parts.join(" et ") + (g.m ? ", avec " + g.m + " petit" + (g.m > 1 ? "s" : "") + " mot" + (g.m > 1 ? "s" : "") : "") + ". Vous découvrirez qui a offert quoi ici le " + dayName(g.d) + ".</p>";
    }).join("") + '<button type="button" data-peek>Voir quand même</button></div>';
  }
  function openDash() {
    var d = q("#dashDlg"), body = q("#dashBody", d);
    body.innerHTML = "<p>Chargement…</p>"; d.open || d.showModal();
    var nowItems = (api.D() || []).filter(function (e) { return e.active && isNow(e); });
    var nowHtml = nowItems.length ? '<div class="nowbox"><strong>🌱 C’est le moment !</strong><p>Eléanore a maintenant l’âge conseillé pour ' + (nowItems.length > 1 ? "ces envies « 🌱 Pas encore l’âge »" : "cette envie « 🌱 Pas encore l’âge »") + ". Sur le site, elle remonte déjà avec « Ça lui ferait plaisir ».</p>" +
      nowItems.map(function (e) { return '<div class="nowrow"><span>' + esc(e.title) + '</span><button type="button" data-promote="' + e.id + '">Classer « Ça lui ferait plaisir »</button></div>'; }).join("") + "</div>" : "";
    if (!st.own) { body.innerHTML = nowHtml + '<p class="softnote">Seul le compte propriétaire du site voit qui a offert quoi, pour garder les surprises.</p>'; bindDash(body, []); return; }
    dashData().then(function (all) {
      var now = new Date(), hidden = peek ? [] : all.filter(function (x) { return x.created && now < revealDate(x.created); });
      var gv = all.filter(function (x) { return hidden.indexOf(x) < 0; });
      var by = {};
      gv.forEach(function (x) { (by[x.gid] = by[x.gid] || []).push(x); });
      var ids = Object.keys(by).map(Number), rows = ids.map(function (id) { return { g: gift(id), id: id, gv: by[id] }; });
      var recv = rows.filter(function (r) { return r.g && r.g.etat === "Déjà reçu"; }), wait = rows.filter(function (r) { return !(r.g && r.g.etat === "Déjà reçu"); });
      var todo = recv.reduce(function (n, r) { return n + r.gv.filter(function (x) { return !x.merci; }).length; }, 0);
      function row(r, received) {
        var g = r.g, tot = r.gv.reduce(function (n, x) { return n + (x.amount || 0); }, 0);
        var state = r.gv[0].k === "p" ? fmt(tot) + " promis" + (g && g.price ? " sur " + fmt(g.price) : "") : (r.gv[0].state || "Réservé");
        return '<div class="drow"><img src="' + esc(g && g.image || api.hero) + '" alt=""><div class="dmain"><strong>' + esc(g ? g.title : "Cadeau n°" + r.id) + '</strong><p class="dstate">' + esc(state) + "</p>" +
          r.gv.map(function (x) {
            var media = (x.files || []).map(function (f) {
              return /^mot-vocal/i.test(f.FileName) ? '<audio controls preload="none" src="' + esc(attUrl(f)) + '"></audio>'
                : /^mot-video/i.test(f.FileName) ? '<video controls playsinline preload="metadata" src="' + esc(attUrl(f)) + '"></video>' : "";
            }).join("");
            return '<div class="giver"><div class="gname"><b>' + esc(x.name || "Un proche") + "</b>" + (x.amount ? " · " + esc(fmt(x.amount)) : "") + "</div>" +
              (x.mot ? '<blockquote>« ' + esc(x.mot) + " »</blockquote>" : "") + media +
              (received ? (x.merci ? '<p class="okline">Merci envoyé ✓ <button type="button" data-merci="' + x.k + ":" + x.id + ':0">annuler</button></p>'
                : '<button type="button" class="mercibtn" data-card="' + x.k + ":" + x.id + '">💌 Dire merci</button>') : "") +
              "</div>";
          }).join("") +
          (received ? '<p class="okline">Reçu ✓ <button type="button" data-recu="' + r.id + ':0">annuler</button></p>'
            : '<button type="button" class="recubtn" data-recu="' + r.id + ':1">🎁 Marquer comme reçu</button>') + "</div></div>";
      }
      body.innerHTML = nowHtml + surpriseHtml(hidden) +
        (rows.length ? '<p class="dashsum">' + wait.length + " à venir · " + recv.length + " reçu" + (recv.length > 1 ? "s" : "") + (todo ? " · <b>" + todo + " merci" + (todo > 1 ? "s" : "") + " à envoyer</b>" : "") + "</p>" : "") +
        (wait.length > 1 ? closeBox(wait) : "") +
        (wait.length ? "<h3>À venir</h3>" + wait.map(function (r) { return row(r, false); }).join("") : "") +
        (recv.length ? "<h3>Reçus</h3>" + recv.map(function (r) { return row(r, true); }).join("") : "") +
        (rows.length || hidden.length ? "" : '<p class="softnote">Aucune réservation ni participation pour l’instant.</p>');
      dashGv = gv; bindDash(body, gv);
    }).catch(function () { body.innerHTML = nowHtml + "<p>La liste n’a pas pu être chargée. Réessayez.</p>"; bindDash(body, []); });
  }
  var dashGv = [];
  /* Clôture du jour J : marquer d'un coup les cadeaux reçus (seulement ceux déjà dévoilés) */
  function closeBox(wait) {
    return '<div class="closebox"><strong>🎉 Le jour J est passé ?</strong><p>Marquez d’un coup les cadeaux que vous avez reçus. Décochez ceux qui ne sont pas encore arrivés.</p>' +
      '<button type="button" class="closeopen" data-closeopen>Tout marquer comme reçu…</button><div class="closelist" hidden>' +
      wait.map(function (r) { return '<label><input type="checkbox" data-closeid="' + r.id + '" checked> ' + esc(r.g ? r.g.title : "Cadeau n°" + r.id) + "</label>"; }).join("") +
      '<button type="button" class="recubtn" data-closego>Marquer ' + wait.length + " cadeaux comme reçus</button></div></div>";
  }
  function bindClose(body) {
    var op = q("[data-closeopen]", body), go = q("[data-closego]", body); if (!op || !go) return;
    var list = q(".closelist", body);
    var count = function () { var n = qa("[data-closeid]:checked", body).length; go.disabled = !n; go.textContent = n ? "Marquer " + n + " cadeau" + (n > 1 ? "x" : "") + " comme reçu" + (n > 1 ? "s" : "") : "Aucun cadeau coché"; };
    op.onclick = function () { list.hidden = false; op.hidden = true; count(); };
    qa("[data-closeid]", body).forEach(function (c) { c.onchange = count; });
    go.onclick = function () {
      var ids = qa("[data-closeid]:checked", body).map(function (c) { return Number(c.dataset.closeid); }), done = 0, fail = 0;
      if (!ids.length) return; go.disabled = true; go.textContent = "Enregistrement…";
      ids.reduce(function (p, id) {
        return p.then(function () {
          return gw.call(L(LC, "/items(" + id + ")"), "PATCH", { EtatCadeau: "Déjà reçu" }, "*").then(function () {
            var g = gift(id); g && (g.etat = "Déjà reçu", g.active = false); done++;
          }).catch(function () { fail++; });
        });
      }, Promise.resolve()).then(function () {
        toast(fail ? done + " cadeau" + (done > 1 ? "x" : "") + " marqué" + (done > 1 ? "s" : "") + " reçu" + (done > 1 ? "s" : "") + ", " + fail + " en échec : réessayez." : "C’est noté : " + done + " cadeau" + (done > 1 ? "x" : "") + " reçu" + (done > 1 ? "s" : "") + ". Place aux mercis !");
        openDash(); dashCount(); return api.reload();
      });
    };
  }
  function bindDash(body) {
    bindClose(body);
    qa("[data-card]", body).forEach(function (b) {
      b.onclick = function () {
        var p = b.dataset.card.split(":"), x = dashGv.filter(function (y) { return y.k === p[0] && String(y.id) === p[1]; })[0];
        x && openCarte(x, gift(x.gid));
      };
    });
    var pk = q("[data-peek]", body);
    pk && (pk.onclick = function () {
      if (pk.dataset.sure !== "1") { pk.dataset.sure = "1"; pk.textContent = "Sûr ? La surprise sera gâchée — Voir"; return; }
      peek = true; openDash();
    });
    qa("[data-promote]", body).forEach(function (b) {
      b.onclick = function () {
        var id = Number(b.dataset.promote); b.disabled = true;
        gw.call(L(LC, "/items(" + id + ")"), "PATCH", { Priorite: PRIOS[3] }, "*").then(function () {
          var g = gift(id); g && (g.priority = PRIOS[3]); api.rerender(); b.closest(".nowrow").remove(); toast("Envie reclassée.");
        }).catch(function () { b.disabled = false; toast("Le classement n’a pas pu être enregistré."); });
      };
    });
    qa("[data-merci]", body).forEach(function (b) {
      b.addEventListener("click", function (ev) {
        var p = b.dataset.merci.split(":"), list = p[0] === "b" ? LB : p[0] === "p" ? LP : LM, on = p[2] === "1";
        if (b.tagName !== "A") ev.preventDefault();
        gw.call(L(list, "/items(" + p[1] + ")"), "PATCH", { MerciEnvoye: on }, "*").then(function () { setTimeout(openDash, b.tagName === "A" ? 800 : 0); dashCount(); })
          .catch(function () { toast("Le suivi du merci n’a pas pu être enregistré."); });
      });
    });
    qa("[data-recu]", body).forEach(function (b) {
      b.onclick = function () {
        var p = b.dataset.recu.split(":"), id = Number(p[0]), on = p[1] === "1"; b.disabled = true;
        gw.call(L(LC, "/items(" + id + ")"), "PATCH", { EtatCadeau: on ? "Déjà reçu" : "Dans la liste" }, "*").then(function () {
          var g = gift(id); g && (g.etat = on ? "Déjà reçu" : "Dans la liste", g.active = !on);
          toast(on ? "Cadeau reçu : il ne s’affiche plus dans la liste." : "Le cadeau revient dans la liste."); openDash(); dashCount(); return api.reload();
        }).catch(function () { b.disabled = false; toast("Le changement n’a pas pu être enregistré."); });
      };
    });
  }
  var editMoment = null;
  function openMoment(m) {
    var d = q("#momDlg"); editMoment = m && m.id ? m : null;
    q("#momTitle", d).value = editMoment ? editMoment.title : "";
    q("#momDesc", d).value = editMoment ? editMoment.desc || "" : "";
    q("#momPrix", d).value = editMoment && editMoment.price != null ? editMoment.price : "";
    q("#momPrio", d).value = editMoment ? editMoment.priority || "" : "";
    q("#momCommun", d).checked = !!(editMoment && editMoment.commun);
    q("#momMsg", d).textContent = "";
    q("h2", d).textContent = editMoment ? "Modifier le moment" : "Ajouter un moment";
    q("#momSave", d).textContent = editMoment ? "Enregistrer" : "Ajouter le moment";
    d.showModal();
  }
  function saveMoment() {
    var d = q("#momDlg"), btn = q("#momSave", d), msg = q("#momMsg", d);
    var title = q("#momTitle", d).value.trim(), prix = q("#momPrix", d).value.trim(), commun = q("#momCommun", d).checked;
    if (!title) { msg.textContent = "Donnez un nom au moment."; return; }
    if (commun && !(Number(prix) > 0)) { msg.textContent = "Pour l’offrir à plusieurs, indiquez un budget : c’est l’objectif de la cagnotte."; return; }
    var item = { Title: title, DescriptionIdee: q("#momDesc", d).value.trim() || null, CadeauCommun: commun };
    item.Prix = prix ? String(Number(prix)).replace(".", ",") : null;
    item.Priorite = q("#momPrio", d).value || null;
    if (!editMoment) { item.Categorie = MOMENT; item.LienAchat = gw.webUrl + "/SitePages/Envies-Eleanore.aspx"; item.Statut = "Disponible"; item.EtatCadeau = "Dans la liste"; if (!item.Prix) delete item.Prix; if (!item.Priorite) delete item.Priorite; }
    btn.disabled = true; msg.textContent = "Enregistrement…";
    var call = editMoment ? gw.call(L(LC, "/items(" + editMoment.id + ")"), "PATCH", item, "*") : gw.call(L(LC, "/items"), "POST", item);
    var wasEdit = !!editMoment;
    call.then(function () { return api.reload(); }).then(function () {
      btn.disabled = false; msg.textContent = ""; d.close(); toast(wasEdit ? "Le moment est modifié." : "Le moment est ajouté à la liste ✨");
    }).catch(function () { btn.disabled = false; msg.textContent = "Le moment n’a pas pu être enregistré. Réessayez."; });
  }



  /* ---------- Carte de remerciement ---------- */
  var carte = { x: null, g: null, photo: null, occ: "year", fontsP: null };
  function loadCarteFonts() {
    if (carte.fontsP) return carte.fontsP;
    carte.fontsP = new Promise(function (res) {
      var done = false, fin = function () { if (!done) { done = true; res(); } };
      setTimeout(fin, 3000);
      try {
        fetch("https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Fraunces:ital,wght@1,600&display=swap").then(function (r) { return r.text(); }).then(function (css) {
          var faces = [], re = /font-family:\s*'([^']+)';[\s\S]*?font-style:\s*(\w+);[\s\S]*?font-weight:\s*(\d+);[\s\S]*?src:\s*url\(([^)]+)\)[\s\S]*?unicode-range:\s*([^;]+);/g, m;
          while ((m = re.exec(css))) if (/U\+0000-00FF/.test(m[5])) faces.push(new FontFace(m[1], "url(" + m[4] + ")", { style: m[2], weight: m[3] }));
          return Promise.all(faces.map(function (f) { return f.load().then(function (ff) { document.fonts.add(ff); }); }));
        }).then(fin, fin);
      } catch (x) { fin(); }
    });
    return carte.fontsP;
  }
  var imgCache = {};
  function loadImg(src) {
    if (!imgCache[src]) imgCache[src] = new Promise(function (res) {
      var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src;
    });
    return imgCache[src];
  }
  function nonoImg() { return loadImg(asset(carte.occ === "sainte" ? "fav3-sainte.webp" : "nono.png")); }
  var OCC = {
    noel: { ink: "#2f5a43", stamp: "#e7efe4", tape: "rgba(192,66,78,.55)", label: "NOËL", day: "25 DÉC." },
    anniv: { ink: "#6a4f93", stamp: "#efe8f8", tape: "rgba(201,181,232,.7)", label: "ANNIV.", day: "18 AOÛT" },
    sainte: { ink: "#6f4c88", stamp: "#f2e8f7", tape: "rgba(194,164,221,.7)", label: "SAINTE-ELÉANORE", day: "25 JUIN" },
    year: { ink: "#9a3f62", stamp: "#fbe1e7", tape: "rgba(242,155,178,.6)", label: "MERCI", day: "MERCI" }
  };
  function wrapLines(ctx, text, maxw) {
    var out = [];
    String(text || "").split("\n").forEach(function (para) {
      var words = para.split(" "), cur = "";
      words.forEach(function (w) { var t = cur ? cur + " " + w : w; if (ctx.measureText(t).width > maxw && cur) { out.push(cur); cur = w; } else cur = t; });
      out.push(cur);
    });
    return out;
  }
  function drawCarte(nono, art, stamp) {
    var cv = q("#carteCanvas"), ctx = cv.getContext("2d"), W = 1600, H = 1040, o = OCC[carte.occ] || OCC.year;
    var hand = "'Caveat','Segoe Print','Bradley Hand','Comic Sans MS',cursive", serif = "'Fraunces',Georgia,serif";
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#f1e2df"; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.018);
    ctx.shadowColor = "rgba(107,63,74,.22)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 18;
    ctx.fillStyle = "#fffaf3"; ctx.fillRect(-730, -460, 1460, 920);
    ctx.shadowColor = "transparent"; ctx.translate(-730, -460);
    // photo façon tirage
    ctx.save(); ctx.translate(380, 450); ctx.rotate(0.042);
    ctx.shadowColor = "rgba(107,63,74,.2)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 10;
    ctx.fillStyle = "#fff"; ctx.fillRect(-290, -330, 580, 650); ctx.shadowColor = "transparent";
    var pw = 540, ph = 520, px = -270, py = -310;
    if (carte.photo) {
      var im = carte.photo, r = Math.max(pw / im.width, ph / im.height), sw = pw / r, sh = ph / r;
      ctx.drawImage(im, (im.width - sw) / 2, (im.height - sh) / 2, sw, sh, px, py, pw, ph);
    } else {
      if (art) { var ar = Math.max(pw / art.width, ph / art.height), aw = pw / ar, ah = ph / ar; ctx.drawImage(art, (art.width - aw) / 2, (art.height - ah) / 2, aw, ah, px, py, pw, ph); }
      else { ctx.fillStyle = "#f6e3e6"; ctx.fillRect(px, py, pw, ph); if (nono) ctx.drawImage(nono, -80, -150, 160, 160); }
    }
    ctx.fillStyle = "#5b3b48"; ctx.textAlign = "center"; ctx.font = "600 44px " + hand; ctx.fillText(carte.photo ? "Moi et mon cadeau !" : "Plein de bisous !", 0, 290);
    [[-200, -345, -0.14], [150, -342, 0.12]].forEach(function (t) { ctx.save(); ctx.translate(t[0], t[1]); ctx.rotate(t[2]); ctx.fillStyle = o.tape; ctx.fillRect(-70, -18, 140, 36); ctx.restore(); });
    ctx.restore();
    // séparateur
    ctx.strokeStyle = "#d9c5bd"; ctx.lineWidth = 2; ctx.setLineDash([10, 10]); ctx.beginPath(); ctx.moveTo(770, 50); ctx.lineTo(770, 870); ctx.stroke(); ctx.setLineDash([]);
    // timbre perforé
    ctx.save(); ctx.translate(1300, 165); ctx.rotate(0.05);
    if (stamp) { ctx.shadowColor = "rgba(107,63,74,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.drawImage(stamp, -105, -140, 210, 280); ctx.shadowColor = "transparent"; ctx.restore(); }
    else {
    ctx.shadowColor = "rgba(107,63,74,.25)"; ctx.shadowBlur = 10; ctx.fillStyle = "#fff"; ctx.fillRect(-90, -110, 180, 220); ctx.shadowColor = "transparent";
    ctx.fillStyle = "#fffaf3";
    for (var i = -90; i <= 90; i += 18) { ctx.beginPath(); ctx.arc(i, -110, 6, 0, 7); ctx.arc(i, 110, 6, 0, 7); ctx.fill(); }
    for (var j = -110; j <= 110; j += 18) { ctx.beginPath(); ctx.arc(-90, j, 6, 0, 7); ctx.arc(90, j, 6, 0, 7); ctx.fill(); }
    ctx.fillStyle = o.stamp; ctx.fillRect(-74, -94, 148, 188);
    if (nono) ctx.drawImage(nono, -52, -62, 104, 104);
    ctx.fillStyle = o.ink; ctx.textAlign = "center"; ctx.font = "700 17px system-ui,sans-serif"; ctx.fillText(o.label, 0, -70);
    ctx.font = "600 italic 24px " + serif; ctx.fillText("1 câlin", 0, 78);
    ctx.restore(); }
    // tampon de la poste
    ctx.save(); ctx.translate(1120, 230); ctx.rotate(-0.2); ctx.globalAlpha = 0.75; ctx.strokeStyle = o.ink; ctx.fillStyle = o.ink;
    ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 100, 0, 7); ctx.stroke(); ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.stroke();
    var txt = "LES ENVIES D’ELÉANORE · " + (o.label === "MERCI" ? "AVEC AMOUR" : o.label) + " · ", ang = -Math.PI;
    ctx.font = "700 17px system-ui,sans-serif"; ctx.textAlign = "center";
    for (var c = 0; c < txt.length; c++) { var a = ang + c * (2 * Math.PI / txt.length); ctx.save(); ctx.rotate(a + Math.PI / 2); ctx.fillText(txt[c], 0, -76); ctx.restore(); }
    ctx.font = "600 26px " + serif; ctx.fillText(o.day, 0, 0); ctx.font = "700 18px system-ui,sans-serif"; ctx.fillText(String(new Date().getFullYear()), 0, 30);
    ctx.lineWidth = 3; for (var w = 0; w < 3; w++) { ctx.beginPath(); for (var xx = -330; xx <= -120; xx += 4) { var yy = -30 + w * 22 + Math.sin(xx / 14) * 6; xx === -330 ? ctx.moveTo(xx, yy) : ctx.lineTo(xx, yy); } ctx.stroke(); }
    ctx.restore();
    // Merci !
    ctx.textAlign = "left"; ctx.fillStyle = "#b2486d"; ctx.font = "italic 600 120px " + serif; ctx.fillText("Merci !", 820, 400);
    ctx.fillStyle = "#4a3540"; ctx.font = "600 46px " + hand;
    var lines = wrapLines(ctx, q("#carteText").value, 620), ly = 480;
    lines.slice(0, 5).forEach(function (l) { ctx.fillText(l, 822, ly); ly += 50; });
    ctx.fillStyle = "#b2486d"; ctx.font = "700 76px " + hand; ctx.fillText(q("#carteSign").value || "Bibou", 822, ly + 46);
    ctx.fillStyle = "#7a6470"; ctx.font = "22px system-ui,sans-serif"; ctx.fillText("Eléanore et ses parents", 824, ly + 84);
    // adresse
    ctx.strokeStyle = "#d9c5bd"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(820, 885); ctx.lineTo(1400, 885); ctx.stroke();
    ctx.fillStyle = "#9a8189"; ctx.font = "700 16px system-ui,sans-serif"; ctx.fillText("POUR", 822, 875);
    ctx.fillStyle = "#4a3540"; ctx.font = "600 42px " + hand; ctx.fillText(carte.x ? carte.x.name || "" : "", 900, 877);
    ctx.fillStyle = "#9a5c74"; ctx.font = "italic 22px " + serif; ctx.fillText("Les envies d’Eléanore", 40, 900);
    ctx.restore();
  }
  var MERCI_ART = { noel: "merci2-noel.webp", anniv: "merci2-anniv.webp", sainte: "merci2-sainte.webp", year: "merci2-classique.webp" };
  var STAMP = { noel: "timbre-noel.webp", anniv: "timbre-anniv.webp", sainte: "timbre-sainte.webp", year: "timbre-classique.webp" };
  function redrawCarte() { Promise.all([loadCarteFonts(), nonoImg(), loadImg(asset(MERCI_ART[carte.occ] || MERCI_ART.year)), loadImg(asset(STAMP[carte.occ] || STAMP.year))]).then(function (r) { drawCarte(r[1], r[2], r[3]); }); }
  function openCarte(x, g) {
    var d = q("#carteDlg");
    carte.x = x; carte.g = g; carte.photo = null;
    var rd = x.created ? revealDate(x.created) : null;
    // Occasion par défaut : la date de révélation du cadeau prime (un cadeau de Noël reste « Noël » même si le site est
    // en ambiance Sainte) ; l'ambiance Sainte ne remplace que l'anniversaire (cadeaux d'avant le 18 août) ou l'absence de date.
    var sainte = thm() === "sainte";
    carte.occ = rd ? (rd.getMonth() === 11 ? "noel" : sainte ? "sainte" : "anniv") : sainte ? "sainte" : "year";
    q("#carteFor", d).textContent = (x.name || "Un proche") + (g ? " · « " + g.title + " »" : "");
    q("#carteText", d).value = "Coucou " + first(x.name) + " !\nMerci mille fois pour « " + (g ? g.title : "ton cadeau") + " » ! Je l’ai tout de suite adoré.\nPlein de gros bisous,";
    q("#carteSign", d).value = "Bibou"; q("#cartePhoto", d).value = ""; q("#carteMsg", d).textContent = "";
    qa("[data-occ]", d).forEach(function (b) { b.classList.toggle("selected", b.dataset.occ === carte.occ); });
    d.showModal(); redrawCarte();
  }
  function carteBlob() { return new Promise(function (res) { q("#carteCanvas").toBlob(function (b) { res(b); }, "image/jpeg", 0.92); }); }
  function markMerci() {
    var x = carte.x; if (!x) return Promise.resolve();
    var list = x.k === "b" ? LB : x.k === "p" ? LP : LM;
    return gw.call(L(list, "/items(" + x.id + ")"), "PATCH", { MerciEnvoye: true }, "*").then(function () { x.merci = true; dashCount(); });
  }
  function sendCarte() {
    var d = q("#carteDlg"), msg = q("#carteMsg", d), x = carte.x, btn = q("#carteSend", d);
    if (btn && btn.disabled) return;
    btn && (btn.disabled = true);
    var release = function () { btn && (btn.disabled = false); };
    carteBlob().then(function (blob) {
      var file = new File([blob], "merci-eleanore.jpg", { type: "image/jpeg" });
      var text = "Merci de la part d’Eléanore 💝";
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        return navigator.share({ files: [file], title: text, text: text }).then(function () {
          return markMerci().then(function () { d.close(); toast("Carte envoyée, merci noté ✓"); openDash(); },
            function () { msg.textContent = "Carte envoyée, mais le merci n’a pas pu être noté. Cochez-le dans « Qui a offert quoi »."; });
        }, function () { msg.textContent = "Envoi annulé. Vous pouvez réessayer ou télécharger la carte."; }).then(release);
      }
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "merci-eleanore.jpg"; document.body.appendChild(a); a.click(); a.remove();
      if (x && x.email) setTimeout(function () { location.href = mailto(x, carte.g); }, 600);
      msg.textContent = "La carte est téléchargée : joignez-la au mail qui s’ouvre.";
      return markMerci().then(function () { openDash(); }, function () { msg.textContent = "La carte est téléchargée, mais le merci n’a pas pu être noté. Réessayez."; }).then(release);
    }).catch(function () { release(); msg.textContent = "La carte n’a pas pu être préparée. Réessayez."; });
  }


  /* ---------- Kit d'invitation ---------- */
  var QRGEN = null;
  function qrGen() {
    if (!QRGEN) QRGEN = new Function("var module,define,exports;" + QRSRC + ";return qrcode;")();
    return QRGEN;
  }
  // 1.27.4 — lien court dans le message d'invitation et le QR : %%LIEN_COURT%%
  // (Azure Static Web App, redirection 301 vers la page ?env=WebView ; voir infra/azure du dépôt).
  // Seulement pour le vrai site : une copie ailleurs garde son propre lien SharePoint.
  var SHORT_LINK = "%%LIEN_COURT%%";
  function siteLink() {
    if (/^%%SITE_RE%%\/?$/i.test(gw.webUrl || "")) return SHORT_LINK;
    return gw.webUrl + "/SitePages/Envies-Eleanore.aspx?env=WebView";
  }
  function invMessage() {
    return "Coucou ! 🎁\n\nOn a préparé un petit site avec les envies d’Eléanore, pour Noël, son anniversaire ou juste pour le plaisir : des idées à tous les budgets, et on réserve son idée pour éviter les doublons.\n\n👉 " + siteLink() +
      "\n\nLa première fois : ouvre le mail d’invitation de Microsoft (regarde aussi dans les spams), puis connecte-toi avec ton adresse mail. Un code t’arrive par mail, pas de mot de passe à créer.\n\nDes bisous,\nLes parents d’Eléanore";
  }
  function emailsFrom(txt) {
    var seen = {};
    return String(txt || "").split(/[\s,;]+/).map(function (x) { return x.trim().toLowerCase(); })
      .filter(function (x) { return /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/.test(x) && !seen[x] && (seen[x] = 1); });
  }
  function shareOne(mail) {
    var pp = [{ Key: mail, Description: mail, DisplayText: mail, EntityType: "", ProviderDisplayName: "", ProviderName: "", IsResolved: true,
      EntityData: { Email: mail, AccountName: mail, PrincipalType: "UNVALIDATED_EMAIL_ADDRESS" }, MultipleMatches: [] }];
    return gw.call(gw.webUrl + "/_api/SP.Web.ShareObject", "POST", {
      url: gw.webUrl, peoplePickerInput: JSON.stringify(pp), roleValue: "group:4", groupId: 0, propagateAcl: false,
      sendEmail: true, includeAnonymousLinkInEmail: false, emailSubject: "Les envies d’Eléanore 🎁",
      emailBody: "Voici le petit site des envies d’Eléanore : des idées de cadeaux, et on réserve la sienne pour éviter les doublons. Connectez-vous avec cette adresse mail : un code vous sera envoyé, pas de mot de passe à créer.",
      useSimplifiedRoles: true
    }).then(function (r) {
      if (r && r.StatusCode && r.StatusCode < 0) throw new Error(r.ErrorMessage || "refus");
      return true;
    });
  }
  function sendInvites() {
    var d = q("#invDlg"), out = q("#invRes", d), access = q("#invAccess", d), btn = q("#invGo", d), raw = q("#invMails", d).value, list = emailsFrom(raw);
    var bad = String(raw).split(/[\s,;]+/).filter(function (x) { return x && !/^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(x); });
    if (!list.length) { out.innerHTML = '<p class="invko">Ajoutez au moins une adresse mail valide.</p>'; access.className = "invaccess ko"; access.textContent = "Accès non envoyé"; return; }
    access.className = "invaccess pending"; access.textContent = "Envoi de l’accès en cours…";
    btn.disabled = true; out.innerHTML = "<p>Envoi des invitations…</p>";
    var res = [];
    list.reduce(function (pr, m) {
      return pr.then(function () { return shareOne(m).then(function () { res.push([m, 1]); }, function () { res.push([m, 0]); }); });
    }, Promise.resolve()).then(function () {
      btn.disabled = false;
      var ok = res.filter(function (r) { return r[1]; }).length;
      out.innerHTML = res.map(function (r) { return '<p class="' + (r[1] ? "invok" : "invko") + '">' + (r[1] ? "✓ " : "✗ ") + esc(r[0]) + (r[1] ? " : invitation envoyée" : " : l’invitation n’est pas partie") + "</p>"; }).join("") +
        bad.map(function (x) { return '<p class="invko">✗ « ' + esc(x) + ' » : adresse mail non reconnue</p>'; }).join("") +
        (ok < res.length ? '<p class="softnote">Si ça bloque, partagez le site depuis le bouton « Partager » de SharePoint, en lecture.</p>' : "");
      access.className = "invaccess " + (ok ? "ok" : "ko");
      access.textContent = ok === res.length ? "Accès envoyé ✓" : ok ? ok + " accès envoyé" + (ok > 1 ? "s" : "") + " sur " + res.length : "Accès non envoyé";
      d.classList.toggle("invready", !!ok);
      if (ok) { q("#invMails", d).value = res.filter(function (r) { return !r[1]; }).map(function (r) { return r[0]; }).concat(bad).join("\n"); toast(ok > 1 ? ok + " invitations envoyées 💌" : "Invitation envoyée 💌"); }
    });
  }
  var invOcc = "year";
  var INV_OCC = {
    noel: { scene: "inv-noel.webp", medal: "fav3-noel.webp", eyebrow: "POUR NOËL", ink: "#a8434c", accent: "#2f5a43", bg: "#fcebdb", line: "Ses envies pour Noël sont prêtes !" },
    anniv: { scene: "inv-anniv.webp", medal: "fav3-anniv.webp", eyebrow: "POUR SON ANNIVERSAIRE", ink: "#7a5bb0", accent: "#7a5bb0", bg: "#fcebd9", line: "Ses envies d’anniversaire sont prêtes !" },
    sainte: { scene: "invit-sainte.webp", sy: 0.45, medal: "fav3-sainte.webp", eyebrow: "POUR LA SAINTE-ELÉANORE", ink: "#6f4c88", accent: "#76518f", bg: "#f9f0f8", line: "Son jardin devient royal le 25 juin !" },
    year: { scene: "inv-classique.webp", medal: "fav3-classique.webp", eyebrow: "VOUS ÊTES INVITÉS", ink: "#b2486d", accent: "#8b536c", bg: "#fcecd7", line: "Ses petites envies, toute l’année." }
  };
  function drawInvCard() {
    var o = INV_OCC[invOcc] || INV_OCC.year;
    var fk = invOcc === "noel" || invOcc === "anniv" || invOcc === "sainte" ? invOcc : "classique";
    return Promise.all([loadCarteFonts(), loadImg(asset(o.scene)), loadImg(asset(o.medal)), loadImg(asset("cadreqr-" + fk + ".webp"))]).then(function (r) {
      var scene = r[1], medal = r[2], frame = r[3], cv = q("#invCanvas"), ctx = cv.getContext("2d"), W = 1080, H = 1620;
      if (cv.height !== H) cv.height = H;
      var hand = "'Caveat','Segoe Print','Bradley Hand',cursive", serif = "'Fraunces',Georgia,serif";
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = o.bg; ctx.fillRect(0, 0, W, H);
      // scène en haut, fondue dans le papier
      var SH = 640;
      if (scene) {
        var rr = Math.max(W / scene.width, SH / scene.height), sw = W / rr, sh = SH / rr;
        ctx.drawImage(scene, (scene.width - sw) / 2, Math.round((scene.height - sh) * (o.sy || 0)), sw, sh, 0, 0, W, SH);
        var g = ctx.createLinearGradient(0, SH - 90, 0, SH);
        var bh = parseInt(o.bg.slice(1), 16), bt = "rgba(" + (bh >> 16) + "," + ((bh >> 8) & 255) + "," + (bh & 255) + ",0)";
        g.addColorStop(0, bt); g.addColorStop(1, o.bg);
        ctx.fillStyle = g; ctx.fillRect(0, SH - 90, W, 90);
      }
      ctx.textAlign = "center";
      ctx.fillStyle = o.accent; ctx.font = "700 26px system-ui,sans-serif";
      var eb = o.eyebrow.split("").join(String.fromCharCode(8202)); ctx.fillText(eb, W / 2, SH + 10);
      ctx.fillStyle = "#3d2b33"; ctx.font = "60px Georgia,serif"; ctx.fillText("Les envies", W / 2, SH + 88);
      ctx.fillStyle = o.ink; ctx.font = "italic 600 86px " + serif; ctx.fillText("d’Eléanore", W / 2, SH + 178);
      // QR code
      var Q = qrGen()(0, "H"); Q.addData(siteLink()); Q.make();
      var n = Q.getModuleCount(), cell = Math.floor((frame ? 360 : 400) / (n + 2)), qs = cell * (n + 2), qx = (W - qs) / 2, qy = SH + (frame ? 330 : 230);
      if (frame) { var F = Math.round((qs + 44) * 1200 / 780); ctx.drawImage(frame, (W - F) / 2, qy + qs / 2 - F / 2, F, F); }
      ctx.save(); ctx.shadowColor = "rgba(90,50,60,.16)"; ctx.shadowBlur = 24; ctx.shadowOffsetY = 8;
      ctx.fillStyle = "#fff"; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(qx - 18, qy - 18, qs + 36, qs + 36, 22); else ctx.rect(qx - 18, qy - 18, qs + 36, qs + 36); ctx.fill(); ctx.restore();
      if (!frame) { ctx.strokeStyle = "#e3c27a"; ctx.lineWidth = 3; } else { ctx.strokeStyle = "rgba(0,0,0,0)"; ctx.lineWidth = 0; }
      ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(qx - 18, qy - 18, qs + 36, qs + 36, 22); else ctx.rect(qx - 18, qy - 18, qs + 36, qs + 36); ctx.stroke();
      ctx.fillStyle = "#4a2f3b";
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (Q.isDark(y, x)) ctx.fillRect(qx + (x + 1) * cell, qy + (y + 1) * cell, cell, cell);
      if (medal) {
        var b = cell * 11, cx = W / 2, cy = qy + qs / 2;
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(cx, cy, b / 2 + 8, 0, 7); ctx.fill();
        ctx.drawImage(medal, cx - b / 2, cy - b / 2, b, b);
      }
      var ty = qy + qs + (frame ? Math.round((qs + 44) * 1200 / 780 - qs) / 2 + 40 : 92);
      ctx.fillStyle = "#4a3540"; ctx.font = "600 54px " + hand; ctx.fillText(o.line, W / 2, ty);
      ctx.fillStyle = "#7a6470"; ctx.font = "27px system-ui,sans-serif";
      ctx.fillText("Scannez le QR code, puis connectez-vous avec l’adresse mail", W / 2, ty + 56);
      ctx.fillText("invitée : un code arrive par mail, pas de mot de passe.", W / 2, ty + 92);
    });
  }
  function invAuto() {
    var a = root.dataset.amb || (st.amb && st.amb !== "auto" ? st.amb : ambAuto());
    return a === "noel" || a === "anniv" || a === "sainte" ? a : "year";
  }
  function setInvOcc(k) {
    invOcc = k;
    qa("#invDlg [data-iocc]").forEach(function (b) { b.classList.toggle("selected", b.dataset.iocc === k); });
    drawInvCard();
  }
  /* 1.26.4 — Sainte-Eléanore : illustration d’invitation dédiée (renarde et Nono tenant la lettre) ; l’accueil garde inv-sainte. */
  function invBanner() { var t = thm(); return t === "sainte" ? "invit-sainte.webp" : "inv-" + t + ".webp"; }
  function openInvite() {
    var d = q("#invDlg");
    var ban = q(".invban", d);
    if (!ban) {
      ban = document.createElement("img"); ban.className = "invban"; ban.alt = ""; ban.setAttribute("aria-hidden", "true");
      var eb = q(".eyebrow", d); eb && d.insertBefore(ban, eb);
    }
    ban.src = asset(invBanner()); ban.classList.toggle("invban-sainte", thm() === "sainte");
    q("#invMsg", d).value = invMessage(); q("#invRes", d).innerHTML = "";
    d.classList.remove("invready"); var access = q("#invAccess", d); access.className = "invaccess"; access.textContent = "Commencez par envoyer l’accès";
    d.showModal(); setInvOcc(invAuto());
  }
  function shareInvText() {
    var t = q("#invMsg").value;
    if (navigator.share) return navigator.share({ text: t }).catch(function () {});
    copyInvText();
  }
  function copyInvText() {
    var t = q("#invMsg").value, done = function () { toast("Message copié ✓"); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { q("#invMsg").select(); document.execCommand("copy"); done(); });
    else { q("#invMsg").select(); document.execCommand("copy"); done(); }
  }
  function dlInvCard() {
    q("#invCanvas").toBlob(function (blob) {
      var file = new File([blob], "invitation-eleanore.png", { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) return navigator.share({ files: [file], title: "Les envies d’Eléanore" }).catch(function () {});
      var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "invitation-eleanore.png"; document.body.appendChild(a); a.click(); a.remove();
    }, "image/png");
  }

  /* ---------- Illustrations (DA aquarelle) ---------- */
  function asset(n) { return gw.webUrl + "/SiteAssets/Ambiances/" + n + "?v=10"; }
  var heroOrig = null;
  function applyHero(k) {
    var img = q(".heroart img"); if (!img) return;
    if (heroOrig === null) heroOrig = img.getAttribute("src");
    var tk = k === "noel" ? "noel" : k === "anniv" ? "anniv" : k === "sainte" ? "sainte" : "classique";
    /* La scène reste désormais strictement identique sur PC et téléphone.
       Le responsive recadre le bandeau panoramique au lieu de charger une
       illustration portrait différente. */
    // Sainte-Eléanore : la scène royale (renarde et Nono couronnés, capes) plutôt que le bandeau sans couronnes
    var src = tk === "sainte" ? asset("inv-sainte.webp") : asset("banner-" + tk + ".webp");
    var hero = img.closest(".hero"); hero && hero.classList.remove("portrait");
    if (img.getAttribute("src") !== src) img.setAttribute("src", src);
    setFavicon(tk);
  }
  var phoneMQ = window.matchMedia("(max-width:700px)");
  try { phoneMQ.addEventListener("change", function () { applyHero(root.dataset.amb); }); } catch (x) { }
  function setFavicon(tk) {
    var href = asset("favicon-" + tk + ".png");
    [["icon", "image/png"], ["apple-touch-icon", ""]].forEach(function (r) {
      var l = document.querySelector('link[data-eleanore="' + r[0] + '"]');
      if (!l) { qa0('link[rel~="icon"],link[rel="shortcut icon"]').forEach(function (o) { if (!o.dataset.eleanore && r[0] === "icon") o.remove(); }); l = document.createElement("link"); l.rel = r[0]; l.dataset.eleanore = r[0]; r[1] && (l.type = r[1]); document.head.appendChild(l); }
      if (l.getAttribute("href") !== href) l.setAttribute("href", href);
    });
  }
  function qa0(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  var CATK = { "Livres": "livres", "Jouets": "jouets", "Vêtements": "vetements", "Moments à partager": "moments", "Autres idées": "autres" };
  X.catImg = function (e, cat) {
    var a = thm();
    var c = cat || (e && e.category); return asset("cat-" + (CATK[c] || "autres") + "-" + a + ".webp");
  };
  function thm() { var a = root.dataset.amb; return a === "noel" || a === "anniv" || a === "sainte" ? a : "classique"; }
  X.marionImg = function () {
    var a = thm();
    return asset("marion-" + a + ".webp");
  };
  X.emptyNote = function (cat) {
    if (cat !== "Vêtements") return "";
    var t = (st.fiche || []).filter(function (x) { return x.Title === "Taille de vêtements"; })[0], v = t && t.Valeur ? String(t.Valeur).trim() : "";
    if (v) return '<p class="marionsize">📏 Taille actuelle : <strong>' + esc(v) + "</strong></p>";
    return st.adm ? '<p class="marionsize hint">Renseignez sa taille dans « 📏 Sa fiche », elle s’affichera ici.</p>' : "";
  };

  /* ---------- Kit DA : pictogrammes, états vides, confirmations ---------- */
  function kit(n) { return asset(n + "-" + thm() + ".webp"); }
  X.emptyImg = function (small) { return '<img class="emptyimg' + (small ? " small" : "") + '" src="' + kit("vide") + '" alt="" aria-hidden="true">'; };
  X.prioImg = function (l) {
    var k = ["", "prio-3", "prio-2", "prio-1", "prio-p"][l];
    var src = k ? (root.dataset.amb === "sainte" && l < 4 ? asset(k + "-sainte.webp") : kit(k)) : "";
    return src ? '<img class="prioimg" src="' + src + '" alt="">' : "";
  };
  function confirmImg() { return '<img class="confimg" src="' + kit("confirm") + '" alt="" aria-hidden="true">'; }
  var KI = [
    [/^💌\s*/, "ecrire", 1], [/^🎤\s*/, "ecouter", 1], [/^🎁\s*(?=Marquer comme reçu)/, "recu", 1],
    [/^(Annuler ma réservation|Oui, annuler ma réservation|Oui, annuler et libérer ce cadeau|Annuler ma participation|Confirmer l’annulation)$/, "annuler"],
    [/^(Je participe|Enregistrer le nouveau montant)$/, "offrir"], [/^Réserver (ce cadeau|ce moment)$/, "reserver"], [/^Retirer de la liste$/, "archive"]
  ];
  var KS = [[/^Reçu/, "recu"], [/^(Réservé|Acheté)/, "reserve"], [/promis/, "offrir"]];
  function decorate() {
    qa("button,.motitem>span").forEach(function (b) {
      var ic = b.firstChild && b.firstChild.nodeType === 1 && b.firstChild.classList.contains("kicon") ? b.firstChild : null;
      var tn = ic ? ic.nextSibling : b.firstChild; if (!tn || tn.nodeType !== 3) { ic && ic.remove(); return; }
      var k = "";
      for (var i = 0; i < KI.length; i++) {
        var m = KI[i][0].exec(tn.nodeValue);
        if (m) { if (KI[i][2] && m[0]) tn.nodeValue = tn.nodeValue.slice(m[0].length); k = KI[i][1]; break; }
      }
      if (!k && ic && /^(ecrire|ecouter|recu)$/.test(ic.dataset.k)) k = ic.dataset.k;
      if (!k) { if (ic) { ic.remove(); b.classList.remove("kib"); } return; }
      if (b.tagName === "BUTTON") b.classList.add("kib");
      var src = kit(k === "archive" ? "st-archive" : k === "recu" ? "st-recu" : "act-" + k);
      if (!ic) { ic = document.createElement("img"); ic.className = "kicon"; ic.alt = ""; ic.setAttribute("aria-hidden", "true"); b.insertBefore(ic, tn); }
      ic.dataset.k = k; if (ic.getAttribute("src") !== src) ic.setAttribute("src", src);
    });
    qa(".dstate,.booking strong+p").forEach(function (p) {
      var s = (p.textContent || "").trim(), k = "";
      for (var i = 0; i < KS.length; i++) if (KS[i][0].test(s)) { k = KS[i][1]; break; }
      if (k) { if (p.dataset.ks !== k) p.dataset.ks = k; } else if (p.dataset.ks) delete p.dataset.ks;
    });
  }
  var decoT = 0;
  new MutationObserver(function () { if (decoT) return; decoT = requestAnimationFrame(function () { decoT = 0; decorate(); }); })
    .observe(root, { childList: true, subtree: true, characterData: true });
  X.kitRefresh = function () { decorate(); };

  /* ---------- Ajout de cadeaux par lien ---------- */
  var CATS = ["Tonie", "Livres", "Jouets", "Vêtements", "Autres idées"];
  function sitePath() { return new URL(gw.webUrl).pathname.replace(/\/$/, ""); }
  var FICHES = "/Documents partages/Export-parents/Fiches", PHOTOS = "/Documents partages/Photos cadeaux";
  st.drafts = [];
  function upFile(folder, name, body) {
    return gw.transport(gw.webUrl + "/_api/web/GetFolderByServerRelativeUrl('" + encodeURI(sitePath() + folder) + "')/Files/add(url='" + encodeURIComponent(name) + "',overwrite=true)",
      { method: "POST", headers: { Accept: "application/json;odata=nometadata", "Content-Type": "application/octet-stream" }, body: body })
      .then(function (r) { if (!r.ok) throw new Error("upload " + r.status); return r; });
  }
  function fileUrl(folder, name) { return gw.webUrl + encodeURI(folder + "/" + name); }
  function readFiche(id) {
    return fetch(fileUrl(FICHES, "brouillon-" + id + ".json") + "?nc=" + Date.now(), { credentials: "same-origin", cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function loadDrafts() {
    return gw.call(L(LC, "/items?$select=Id,Title,Categorie,Priorite,LienAchat,Created&$filter=EtatCadeau eq 'Brouillon'&$orderby=Id&$top=100")).then(function (r) {
      var d = r.value || [];
      return Promise.all(d.map(function (x) { return readFiche(x.Id); })).then(function (f) {
        st.drafts = d.map(function (x, i) { return { id: x.Id, title: x.Title, cat: x.Categorie, prio: x.Priorite, url: x.LienAchat, fiche: f[i] }; });
        return st.drafts;
      });
    });
  }
  function linkCount() {
    var n = st.drafts.filter(function (d) { return d.fiche; }).length, e = q("#pLinkN");
    if (e) { e.textContent = n; e.hidden = !n; }
  }
  function writeTodo() {
    var todo = st.drafts.filter(function (d) { return !d.fiche; }).map(function (d) { return { id: d.id, lien: d.url, categorie: d.cat, envie: d.prio || "" }; });
    var body = JSON.stringify({ maj: new Date().toISOString(), consigne: "Pour chaque lien : nom exact, prix (texte « 14,99 » ou null si incertain), AgeConseille (« 3 ans et + »), autres boutiques, imageUrl (photo du produit), puis déposer Fiches/brouillon-<id>.json.", brouillons: todo }, null, 1);
    return upFile(FICHES, "a-completer.json", new Blob([body], { type: "application/json" })).catch(function () { });
  }
  function hostOf(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (x) { return "lien"; } }
  function openLinks() {
    var d = q("#linkDlg"); q("#linkMsg", d).textContent = ""; q("#linkUrls", d).value = "";
    d.showModal(); q("#draftList", d).innerHTML = '<p class="softnote">Chargement…</p>';
    loadDrafts().then(function () { linkCount(); renderDrafts(); }).catch(function () { q("#draftList", d).innerHTML = '<p class="softnote">Les brouillons n’ont pas pu être chargés.</p>'; });
  }
  function createDrafts() {
    var d = q("#linkDlg"), msg = q("#linkMsg", d), btn = q("#linkGo", d);
    var urls = q("#linkUrls", d).value.split(/[\s,;]+/).map(function (x) { return x.trim(); }).filter(function (x) { return /^https?:\/\/[^\s]+\.[^\s]+/i.test(x); });
    if (!urls.length) { msg.textContent = "Collez au moins un lien de boutique (qui commence par https://)."; return; }
    var cat = q("#linkCat", d).value, prio = q("#linkPrio", d).value;
    btn.disabled = true; msg.textContent = "Création…";
    Promise.all(urls.map(function (u) {
      var it = { Title: "À compléter · " + hostOf(u), Categorie: cat, LienAchat: u, EtatCadeau: "Brouillon", Statut: "Disponible" };
      if (prio) it.Priorite = prio;
      return gw.call(L(LC, "/items"), "POST", it);
    })).then(function () { return loadDrafts(); }).then(function () {
      return writeTodo();
    }).then(function () {
      btn.disabled = false; q("#linkUrls", d).value = "";
      msg.textContent = urls.length > 1 ? urls.length + " brouillons créés. Demandez maintenant à Claude de les compléter (étape 2)." : "Brouillon créé. Demandez maintenant à Claude de le compléter (étape 2).";
      renderDrafts(); linkCount();
    }).catch(function () { btn.disabled = false; msg.textContent = "Les brouillons n’ont pas pu être créés. Réessayez."; });
  }
  function shopsOf(f) {
    return [["Amazon", f.LienAmazon], ["La Grande Récré", f.LienGrandeRecre], ["King Jouet", f.LienKingJouet], ["Smyths Toys", f.LienSmythsToys]].filter(function (x) { return x[1]; });
  }
  function renderDrafts() {
    var box = q("#draftList"); if (!box) return;
    if (!st.drafts.length) { box.innerHTML = '<p class="softnote">Aucun brouillon pour l’instant.</p>'; return; }
    box.innerHTML = st.drafts.map(function (dr) {
      var f = dr.fiche, h = '<div class="draft" data-draft="' + dr.id + '">';
      if (!f) {
        h += '<div class="dinfo"><b>' + esc(dr.title) + '</b><span class="dstate wait">⏳ En attente de Claude</span><a href="' + esc(dr.url) + '" target="_blank" rel="noopener noreferrer">Voir le lien ↗</a></div>';
      } else {
        h += (f.imageUrl ? '<img class="dimg" alt="" referrerpolicy="no-referrer" src="' + esc(f.imageUrl) + '">' : '<span class="dimg none">🎁</span>') +
          '<div class="dinfo"><b>' + esc(f.Title || dr.title) + '</b><span class="dstate ok">✅ Fiche prête</span>' +
          "<small>" + esc([f.Prix ? f.Prix + " €" : "Prix à vérifier", f.AgeConseille || "Âge à préciser", f.Categorie || dr.cat].join(" · ")) + "</small>" +
          (shopsOf(f).length ? "<small>Aussi chez : " + esc(shopsOf(f).map(function (x) { return x[0]; }).join(", ")) + "</small>" : "") +
          (f.note ? '<small class="dnote">' + esc(f.note) + "</small>" : "") +
          '<div class="dedit" hidden><label>Nom<input data-f="Title" maxlength="140" value="' + esc(f.Title || "") + '"></label>' +
          '<div class="frow"><label>Prix (€)<input data-f="Prix" inputmode="decimal" value="' + esc(f.Prix || "") + '"></label><label>Âge<input data-f="AgeConseille" value="' + esc(f.AgeConseille || "") + '"></label></div>' +
          '<label>Catégorie<select data-f="Categorie">' + CATS.map(function (c) { return "<option" + ((f.Categorie || dr.cat) === c ? " selected" : "") + ">" + c + "</option>"; }).join("") + "</select></label>" +
          '<label>Photo (facultatif)<input type="file" accept="image/*" data-photo></label></div></div>';
      }
      h += '<div class="dbtns">' + (f ? '<button type="button" class="primary" data-pub>Publier</button><button type="button" data-edit>Modifier</button>' : "") + '<button type="button" data-rej>Rejeter</button></div></div>';
      return h;
    }).join("");
    qa("[data-draft]", box).forEach(function (el) {
      var id = Number(el.dataset.draft), dr = st.drafts.filter(function (x) { return x.id === id; })[0];
      var ed = q("[data-edit]", el); ed && (ed.onclick = function () { var de = q(".dedit", el); de.hidden = !de.hidden; ed.textContent = de.hidden ? "Modifier" : "Fermer"; });
      var pb = q("[data-pub]", el); pb && (pb.onclick = function () { publishDraft(dr, el, pb); });
      var rj = q("[data-rej]", el);
      rj.onclick = function () {
        if (rj.dataset.sure !== "1") { rj.dataset.sure = "1"; rj.textContent = "Confirmer le rejet"; return; }
        rj.disabled = true;
        gw.call(L(LC, "/items(" + id + ")/recycle"), "POST").then(function () {
          if (dr.fiche) recycleFile(FICHES, "brouillon-" + id + ".json");
          return loadDrafts();
        }).then(function () { renderDrafts(); linkCount(); writeTodo(); toast("Brouillon rejeté."); })
          .catch(function () { rj.disabled = false; toast("Le rejet n’a pas pu être enregistré."); });
      };
    });
  }
  function recycleFile(folder, name) {
    return gw.call(gw.webUrl + "/_api/web/GetFileByServerRelativeUrl('" + encodeURI(sitePath() + folder + "/" + name) + "')/recycle", "POST").catch(function () { });
  }
  function photoFrom(dr, el) {
    var inp = q("[data-photo]", el), file = inp && inp.files && inp.files[0], ext;
    if (file) { ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "") || "jpg"; return upFile(PHOTOS, "cadeau-" + dr.id + "." + ext, file).then(function () { return fileUrl(PHOTOS, "cadeau-" + dr.id + "." + ext); }); }
    var u = dr.fiche && dr.fiche.imageUrl; if (!u) return Promise.resolve(null);
    return fetch(u, { mode: "cors", credentials: "omit" }).then(function (r) {
      if (!r.ok) throw 0; return r.blob();
    }).then(function (b) {
      if (!/^image\//.test(b.type)) throw 0;
      ext = (b.type.split("/")[1] || "jpg").replace("jpeg", "jpg").replace(/[^a-z0-9]/g, "");
      return upFile(PHOTOS, "cadeau-" + dr.id + "." + ext, b).then(function () { return fileUrl(PHOTOS, "cadeau-" + dr.id + "." + ext); });
    }).catch(function () { return null; });
  }
  function publishDraft(dr, el, btn) {
    var f = dr.fiche || {}, it = {};
    ["Title", "Prix", "AgeConseille", "Categorie", "LienAmazon", "LienGrandeRecre", "LienKingJouet", "LienSmythsToys", "DescriptionIdee"].forEach(function (k) { if (f[k]) it[k] = String(f[k]); });
    if (f.LienAchat) it.LienAchat = String(f.LienAchat);
    qa("[data-f]", el).forEach(function (i) { var v = i.value.trim(); if (v) it[i.dataset.f] = v; else if (i.dataset.f !== "Categorie") delete it[i.dataset.f]; });
    if (it.Prix) it.Prix = it.Prix.replace(".", ",").replace(/\s*€$/, "");
    if (!it.Title || /^À compléter/.test(it.Title)) { toast("Donnez un nom à ce cadeau (Modifier)."); return; }
    if (!it.Prix) { toast("Indiquez un prix (Modifier) : sans prix, le cadeau ne s’affiche pas."); return; }
    it.EtatCadeau = "Dans la liste"; it.Statut = "Disponible";
    btn.disabled = true; btn.textContent = "Publication…";
    photoFrom(dr, el).then(function (img) {
      if (img) it.LienImage = img;
      return gw.call(L(LC, "/items(" + dr.id + ")"), "PATCH", it, "*");
    }).then(function () {
      recycleFile(FICHES, "brouillon-" + dr.id + ".json");
      toast("« " + it.Title + " » est en ligne" + (it.LienImage ? "." : " (avec l’illustration de sa catégorie : ajoutez une photo plus tard si vous voulez)."));
      return loadDrafts();
    }).then(function () { renderDrafts(); linkCount(); return api.reload(); })
      .catch(function () { btn.disabled = false; btn.textContent = "Publier"; toast("La publication n’a pas pu être enregistrée."); });
  }
  function copyAsk() {
    var t = "Complète les brouillons du site d’Eléanore (fichier Export-parents/Fiches/a-completer.json).";
    var done = function () { toast("Demande copiée ✓ Collez-la dans le projet Claude."); };
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(done, function () { toast(t); }); else toast(t);
  }
  /* ---------- Ambiances ---------- */
  var AMBS = [
    { k: "auto", n: "Automatique", d: "Noël d’octobre à décembre, anniversaire de juin à août, classique le reste de l’année et Sainte-Eléanore le 25 juin.", sw: ["#2f5a43", "#7a5bb0", "#b2486d"] },
    { k: "classique", n: "Classique", d: "Crème et vieux rose, sans décor de saison.", sw: ["#fcfaf6", "#8b536c", "#e8e1d9"] },
    { k: "noel", n: "Noël enchanté", d: "Vert sapin, or et rouge, guirlande lumineuse, flocons.", sw: ["#2f5a43", "#e3c27a", "#a8434c"] },
    { k: "anniv", n: "Anniversaire pastel", d: "Lilas et pastels, fanions, confettis.", sw: ["#7a5bb0", "#f6b8c9", "#f6d27a"] },
    { k: "sainte", n: "Sainte-Eléanore", d: "Jardin royal lilas et crème, lavande et petites couronnes dorées.", sw: ["#76518f", "#c9b5e8", "#d8b65c"] }
  ];
  st.amb = "auto"; st.ambPreview = null;
  function ambAuto() {
    var n = new Date(), m = n.getMonth() + 1, d = n.getDate();
    return m === 6 && d === 25 ? "sainte" : m >= 10 ? "noel" : m >= 6 && m <= 8 ? "anniv" : "classique";
  }
  function applyAmb() {
    var k = st.ambPreview || st.amb || "classique";
    if (k === "rose") { k = "classique"; if (!st.ambPreview) st.amb = "classique"; }
    var prevAmb = root.dataset.amb;
    root.dataset.amb = k === "auto" ? ambAuto() : k;
    applyHero(root.dataset.amb);
    if (prevAmb && prevAmb !== root.dataset.amb) { try { api.rerender(); } catch (x) { } try { X.kitRefresh && X.kitRefresh(); } catch (x) { } }
    var pb = q("#pAmb"), nm = {};
    AMBS.forEach(function (a) { nm[a.k] = a.n; });
    if (pb) pb.textContent = "🎨 Ambiance : " + (st.amb === "auto" ? "auto (" + nm[ambAuto()] + ")" : (nm[st.amb] || nm.classique) + " (manuel)");
  }
  function openAmb() {
    var d = q("#ambDlg"), list = q("#ambList", d);
    var cur = st.ambPreview || st.amb;
    list.innerHTML = AMBS.map(function (a) {
      return '<button type="button" class="ambopt' + (a.k === cur ? " on" : "") + '" data-amb="' + a.k + '" aria-pressed="' + (a.k === cur) + '"><span class="ambsw">' +
        a.sw.map(function (c) { return '<i style="background:' + c + '"></i>'; }).join("") + '</span><span class="ambtx"><b>' + esc(a.n) + (a.k === st.amb ? " · en ligne" : "") + "</b><small>" + esc(a.d) + "</small></span></button>";
    }).join("");
    qa("[data-amb]", list).forEach(function (b) {
      b.onclick = function () { st.ambPreview = b.dataset.amb; applyAmb(); openAmb(); };
    });
    q("#ambMsg", d).textContent = st.ambPreview && st.ambPreview !== st.amb ? "Aperçu sur votre écran seulement. Les proches voient toujours l’ambiance en ligne." : "";
    d.open || d.showModal();
  }
  function saveAmb() {
    var d = q("#ambDlg"), k = st.ambPreview || st.amb, btn = q("#ambSave", d);
    var it = st.fiche.filter(function (x) { return x.Title === "Ambiance"; })[0];
    btn.disabled = true;
    var call = it ? gw.call(L(LF, "/items(" + it.Id + ")"), "PATCH", { Valeur: k }, "*") : gw.call(L(LF, "/items"), "POST", { Title: "Ambiance", Valeur: k, Ordre: 99 });
    call.then(function () { return loadFiche(); }).then(function () {
      btn.disabled = false; st.ambPreview = null; applyAmb(); d.close();
      toast("Nouvelle ambiance en ligne pour tout le monde 🎨");
    }).catch(function () { btn.disabled = false; q("#ambMsg", d).textContent = "L’ambiance n’a pas pu être enregistrée. Réessayez."; });
  }

  /* ---------- Guides (proches / parents) ---------- */
  // tutos : version téléphone (portrait) ou ordinateur (paysage) selon l'écran
  /* 1.27.0 — Tutos en vraie navigation : une vidéo par parcours, thème et format
     (tuto-<proches|parents>-<thème>-<mobile|pc>.mp4), avec pastilles de chapitres.
     Repli sur l'ancienne vidéo du format (v6) si la nouvelle n'est pas encore en ligne. */
  var VFMT = (window.matchMedia && window.matchMedia("(max-width: 700px)").matches) ? "mobile" : "pc", VVER = 7;
  var TUTO_DIR = { proches: "Interface-cadeaux", parents: "Export-parents" };
  var TUTO_LAB = {
    proches: ["Découvrir", "Trouver une idée", "Réserver", "Acheter", "Petit mot", "À plusieurs", "Un moment", "Changer d’avis", "Fin"],
    parents: ["Préparer", "Ajouter", "Gérer", "Ambiance et invitations", "L’attente", "Le jour J", "Souvenirs", "Fin"]
  };
  var TUTO_CH = /*TUTO_CH*/{"proches-anniv-mobile":[0.0,22.0,49.9,70.6,84.3,110.7,130.4,152.1,170.5],"proches-anniv-pc":[0.0,21.9,48.6,70.1,84.6,112.5,133.4,155.6,174.8],"proches-classique-mobile":[0.0,22.1,49.7,70.5,84.5,110.8,130.7,152.5,171.3],"proches-classique-pc":[0.0,21.9,47.7,68.8,83.0,110.1,130.6,152.6,171.4],"proches-noel-mobile":[0.0,22.1,49.2,69.9,83.7,109.4,129.1,150.5,168.9],"proches-noel-pc":[0.0,21.9,48.6,69.7,84.0,112.0,132.5,154.8,174.0],"proches-sainte-mobile":[0.0,22.1,50.2,70.9,84.8,111.3,130.9,152.6,171.3],"proches-sainte-pc":[0.0,21.9,48.1,69.1,83.4,111.5,132.1,154.5,173.6],"parents-anniv-mobile":[0.0,31.0,72.8,95.4,129.5,157.5,195.9,211.8],"parents-anniv-pc":[0.0,28.9,68.0,89.5,119.6,146.7,184.6,199.3],"parents-classique-mobile":[0.0,30.7,72.0,98.3,132.1,160.4,198.6,214.0],"parents-classique-pc":[0.0,28.4,67.6,93.0,122.5,149.5,186.6,201.3],"parents-noel-mobile":[0.0,30.7,72.6,98.9,133.2,161.3,199.1,214.8],"parents-noel-pc":[0.0,28.6,66.9,92.0,121.4,148.5,186.3,201.0],"parents-sainte-mobile":[0.0,30.8,72.6,98.8,133.0,161.3,199.7,215.2],"parents-sainte-pc":[0.0,28.2,66.0,91.2,120.3,147.4,184.3,198.4]}/*/TUTO_CH*/;
  function tutoSrc(kind, old) {
    return gw.webUrl + "/Documents%20partages/" + TUTO_DIR[kind] + "/tuto-" + kind + (old ? "" : "-" + thm()) + "-" + VFMT + ".mp4?v=" + (old ? 6 : VVER) + (old ? "#t=1.2" : "#t=0.3");
  }
  function tutoHtml(kind) {
    var ch = TUTO_CH[kind + "-" + thm() + "-" + VFMT], lab = TUTO_LAB[kind];
    return '<div class="tutowrap"><video class="tutovid" controls playsinline preload="metadata" data-kind="' + kind + '" src="' + tutoSrc(kind) + '"></video>' +
      (ch ? '<div class="tutochap" role="group" aria-label="Aller à une étape">' + ch.map(function (t, i) { return '<button type="button" data-t="' + t + '">' + esc(lab[i] || "Étape " + (i + 1)) + "</button>"; }).join("") + "</div>" : "") + "</div>";
  }
  function step(n, t, p) { return "<li><span>" + n + "</span><div><strong>" + t + "</strong><p>" + p + "</p></div></li>"; }
  var STEPS_P = '<ol class="steps">' +
    step(1, "Trouvez une idée", "Filtrez par budget, âge ou envie d’Eléanore. Touchez Nono, le petit lapin au cœur en haut d’une carte, pour la garder dans vos favoris.") +
    step(2, "Réservez avant d’acheter", "Touchez « Réserver » sur la carte (ou « Voir » pour lire la fiche d’abord). La confirmation arrive en une à deux minutes : attendez-la avant d’acheter. Le cadeau n’est alors plus proposé aux autres.") +
    step(3, "Achetez, puis dites-le", "Les liens des boutiques restent dans « Mes réservations ». Prenez le modèle exact, puis touchez « Marquer acheté ».") +
    step(4, "À plusieurs, c’est possible", "Sur les cadeaux « 🤝 À plusieurs », promettez le montant de votre choix. Les parents achètent et vous recontactent.") +
    step(5, "Offrez un moment", "Une sortie, une activité… les « Moments à partager » se réservent comme un cadeau.") +
    step(6, "Laissez un petit mot", "Après votre réservation : un mot écrit, vocal ou vidéo, qu’Eléanore découvrira en grandissant.") +
    step(7, "Changé d’avis ?", "Annulez dans « Mes réservations » (il faut confirmer) : le cadeau est de nouveau proposé aux autres d’ici une demi-heure.") +
    "</ol><p class=\"softnote\">Vos réservations et vos petits mots ne sont visibles que par vous et les parents, qui ne découvrent qui a offert quoi que le jour J.</p>";
  var STEPS_A = '<ol class="steps">' +
    step(1, "Classez les envies", "Menu sous chaque carte : ❤️❤️❤️ Coup de cœur, ❤️❤️ Elle adorerait, ❤️ Ça lui ferait plaisir, 🌱 Pas encore l’âge, mais on y pense. Quand Eléanore atteint l’âge conseillé, « C’est le moment ! » apparaît tout seul.") +
    step(2, "Remplissez sa fiche", "« 📏 Sa fiche » : tailles, pointure, goûts. Seul ce qui est rempli s’affiche pour les proches.") +
    step(3, "Ajoutez des moments", "« ✨ Ajouter un moment » : une sortie, une activité, avec un budget si besoin. Dans la fiche d’un moment : « Modifier » ou « Retirer de la liste ».") +
    step(4, "Cadeaux à plusieurs", "Cochez « À offrir à plusieurs » sous une carte. Le prix sert d’objectif à la cagnotte.") +
    step(5, "L’ambiance du site", "« 🎨 Ambiance » : en automatique, Noël d’octobre à décembre, anniversaire de juin à août et classique le reste de l’année. Le jardin royal de Sainte-Eléanore apparaît le 25 juin. Vous pouvez aussi forcer une ambiance à la main.") +
    step(6, "Invitez vos proches", "« 📨 Inviter des proches » : collez leurs adresses mail pour leur donner accès, partagez le petit message tout prêt et la carte avec QR code.") +
    step(7, "Aucune surprise gâchée", "Chez vous, aucun « Réservé » ne s’affiche. « 🎁 Qui a offert quoi » reste un simple résumé jusqu’au 25 décembre ou au 18 août.") +
    step(8, "Le jour J", "Un mail vous apporte, à tous les deux, tous les petits mots. Dans « Qui a offert quoi » : « Tout marquer comme reçu », ou cadeau par cadeau.") +
    step(9, "Dites merci en carte", "« 💌 Dire merci » : une photo de Bibou (ou un dessin de Nono), un mot, et la carte part depuis votre téléphone.") +
    step(10, "Prix et nouveaux cadeaux", "« Vérifier les prix avec Claude » prépare la demande. Pour un nouveau cadeau, envoyez son lien à Claude dans le projet.") +
    "</ol><p class=\"softnote\">Ce guide n’est visible que par les parents.</p>";
  function bindVideos(el) {
    qa("video.tutovid", el).forEach(function (v) {
      v.addEventListener("error", function () {
        var w = v.closest(".tutowrap");
        if (!v.dataset.old && v.dataset.kind) { v.dataset.old = "1"; var c = q(".tutochap", w); c && c.remove(); v.src = tutoSrc(v.dataset.kind, true); return; }
        w && w.remove();
      });
      var w = v.closest(".tutowrap");
      qa(".tutochap [data-t]", w).forEach(function (bt) {
        bt.onclick = function () { v.currentTime = +bt.dataset.t + 0.05; var pr = v.play(); pr && pr.catch && pr.catch(function () { }); };
      });
      v.addEventListener("timeupdate", function () {
        var bs = qa(".tutochap [data-t]", w), cur = -1;
        bs.forEach(function (bt, i) { if (v.currentTime + 0.1 >= +bt.dataset.t) cur = i; });
        bs.forEach(function (bt, i) { bt.classList.toggle("on", i === cur); });
      });
    });
  }
  var guideKey = "";
  function renderGuide() {
    var gb = q("#guideBody"); if (!gb) return;
    guideKey = thm() + VFMT + (st.adm ? "a" : "p");
    var GUIDE_P = tutoHtml("proches") + STEPS_P, GUIDE_A = tutoHtml("parents") + STEPS_A;
    if (!st.adm) {
      gb.innerHTML = '<p class="eyebrow">C’EST TOUT SIMPLE</p><h2>Comment ça marche</h2>' + GUIDE_P;
    } else {
      gb.innerHTML = '<p class="eyebrow">ESPACE PARENTS</p><h2>Le guide des parents</h2>' +
        '<div class="gtabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-gtab="a">Pour vous</button><button type="button" role="tab" aria-selected="false" data-gtab="p">Ce que voient les proches</button></div>' +
        '<div data-gpane="a">' + GUIDE_A + '</div><div data-gpane="p" hidden>' + GUIDE_P + "</div>";
      qa("[data-gtab]", gb).forEach(function (b) {
        b.onclick = function () {
          qa("[data-gtab]", gb).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
          qa("[data-gpane]", gb).forEach(function (pn) { pn.hidden = pn.dataset.gpane !== b.dataset.gtab; });
          qa("video", gb).forEach(function (v) { v.pause(); });
        };
      });
    }
    bindVideos(gb);
  }
  function welcome() {
    var key = "eleanore-welcome:" + (st.adm ? "a" : "p");
    try { if (localStorage.getItem(key)) return; } catch (x) { return; }
    var cat = q("#cadeaux"); if (!cat || q("#welcome")) return;
    var w = document.createElement("div"); w.id = "welcome"; w.className = "welcome";
    w.innerHTML = "<span>" + (st.adm ? "👋 Bienvenue dans votre espace parents." : "👋 Première visite ?") + '</span><span class="wbtns"><button type="button" data-wgo>' +
      (st.adm ? "Voir le guide des parents" : "Voir comment ça marche (3 min)") + '</button><button type="button" data-wx aria-label="Fermer">×</button></span>';
    cat.insertBefore(w, cat.firstChild);
    function done() { try { localStorage.setItem(key, "1"); } catch (x) { } w.remove(); }
    q("[data-wgo]", w).onclick = function () { done(); q("#help").showModal(); };
    q("[data-wx]", w).onclick = done;
  }
  (function () {
    var help = q("#help"); if (!help) return;
    var close = q(".close", help); help.innerHTML = ""; close && help.appendChild(close);
    var gb = document.createElement("div"); gb.id = "guideBody"; help.appendChild(gb);
    help.addEventListener("close", function () { qa("video", help).forEach(function (v) { v.pause(); }); });
  })();
  X.ready.then(function () {
    renderGuide(); welcome();
    // le guide suit le thème affiché (aperçu ou changement d'ambiance) : on le refait à l'ouverture si besoin
    var help = q("#help");
    help && new MutationObserver(function () {
      if (help.open) { if (guideKey !== thm() + VFMT + (st.adm ? "a" : "p")) renderGuide(); }
      else qa("video", help).forEach(function (v) { v.pause(); });
    }).observe(help, { attributes: true, attributeFilter: ["open"] });
  });
  (function () { var hd = q("header"); function hh() { hd && root.style.setProperty("--hh", hd.offsetHeight + "px"); } hh(); window.addEventListener("resize", hh); setTimeout(hh, 800); })();
  (function () {
    var mbk = q("#myBookings"); if (!mbk) return;
    var tn = mbk.firstChild; if (tn && tn.nodeType === 3 && /Mes réservations/.test(tn.nodeValue)) {
      var sp = document.createElement("span"); sp.className = "mrlbl"; sp.textContent = "Mes réservations ";
      var sh = document.createElement("span"); sh.className = "mrshort"; sh.textContent = "Réservations ";
      mbk.insertBefore(sp, tn); mbk.insertBefore(sh, tn); mbk.removeChild(tn);
    }
  })();


  /* ---------- Navigation téléphone ---------- */
  (function () {
    var mq = window.matchMedia("(max-width:700px)");
    // 1. barre d'onglets
    var bar = document.createElement("div"); bar.className = "bnav"; bar.setAttribute("role", "navigation"); bar.setAttribute("aria-label", "Navigation");
    bar.innerHTML = '<button type="button" data-bn="ideas" class="on"><span class="bi">🎁</span><span class="bl">Idées</span></button>' +
      '<button type="button" data-bn="favs"><span class="bi bnono"></span><span class="bc" data-bc="fav" hidden></span><span class="bl">Favoris</span></button>' +
      '<button type="button" data-bn="book"><span class="bi">📋</span><span class="bc" data-bc="book" hidden></span><span class="bl">Réservations</span></button>' +
      '<button type="button" data-bn="help"><span class="bi">❔</span><span class="bl">Aide</span></button>';
    root.appendChild(bar);
    function sync() {
      var fc = q("#favCount"), bc = q("#bookingCount"), sf = q("#showFavs");
      var f = q("[data-bc=fav]", bar), b = q("[data-bc=book]", bar);
      f.textContent = fc ? fc.textContent : ""; f.hidden = !fc || fc.textContent === "0";
      b.textContent = bc ? bc.textContent : ""; b.hidden = !bc || bc.textContent === "0";
      var favOn = sf && sf.classList.contains("active");
      q("[data-bn=favs]", bar).classList.toggle("on", !!favOn);
      q("[data-bn=ideas]", bar).classList.toggle("on", !favOn);
    }
    ["#favCount", "#bookingCount"].forEach(function (sel) { var el = q(sel); el && new MutationObserver(sync).observe(el, { childList: true, characterData: true, subtree: true }); });
    var sfb = q("#showFavs"); sfb && new MutationObserver(sync).observe(sfb, { attributes: true, attributeFilter: ["class"] });
    sync();
    q("[data-bn=ideas]", bar).onclick = function () {
      var sf = q("#showFavs"); if (sf && sf.classList.contains("active")) sf.click();
      var c = q("#cadeaux"); c && c.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    q("[data-bn=favs]", bar).onclick = function () { var sf = q("#showFavs"); sf && sf.click(); };
    q("[data-bn=book]", bar).onclick = function () { var m = q("#myBookings"); m && m.click(); };
    q("[data-bn=help]", bar).onclick = function () { var h = q("#how"); h && h.click(); };

    // 2. filtres repliés + tiroir
    var finder = q(".finder"); if (!finder) return;
    var home = document.createComment("finder"); finder.parentNode.insertBefore(home, finder);
    var fbar = document.createElement("div"); fbar.className = "fbar";
    fbar.innerHTML = '<button type="button" class="main" data-fb>⚙︎ Filtres<span class="fbn" hidden></span></button><button type="button" data-fb="budget"></button><button type="button" data-fb="age"></button><button type="button" data-fb="prio"></button><button type="button" data-fb="avail"></button>';
    home.parentNode.insertBefore(fbar, home);
    var sheet = document.createElement("dialog"); sheet.className = "fsheet"; sheet.setAttribute("aria-label", "Filtres");
    sheet.innerHTML = '<div class="grab" aria-hidden="true"></div><div class="fshead"><strong>Filtres</strong><button type="button" class="fsreset">Tout effacer</button></div><div class="fsbody"></div><button type="button" class="primary fsgo">Voir les idées</button>';
    root.appendChild(sheet);
    function selTxt(id) { var s2 = q("#" + id); return s2 && s2.selectedIndex >= 0 ? s2.options[s2.selectedIndex].text : ""; }
    function chips() {
      var bsel = q(".budgets button.selected"), bin = q("#budget"), n = 0;
      var budget = bin && bin.value ? "≤ " + bin.value + " €" : bsel ? bsel.textContent : "Tous les budgets";
      if ((bin && bin.value) || (bsel && bsel.dataset.budget)) n++;
      var age = selTxt("age"), prio = selTxt("priority"), av = q("#available"), srch = q("#search");
      if (q("#age") && q("#age").value) n++; if (q("#priority") && q("#priority").value) n++; if (srch && srch.value) n++;
      q("[data-fb=budget]", fbar).textContent = budget + " ▾";
      q("[data-fb=age]", fbar).textContent = (age || "Tous les âges") + " ▾";
      q("[data-fb=prio]", fbar).textContent = (prio || "Toutes les envies").replace("🌱 ", "") + " ▾";
      var ab = q("[data-fb=avail]", fbar); ab.textContent = av && av.checked ? "✓ Disponibles" : "Tout afficher"; ab.classList.toggle("on", !!(av && av.checked));
      var fbn = q(".fbn", fbar); fbn.hidden = !n; fbn.textContent = n;
      var r = q("#results"); var m = r && /(\d+)/.exec(r.textContent);
      q(".fsgo", sheet).textContent = m ? "Voir les " + m[1] + " idée" + (m[1] === "1" ? "" : "s") : "Voir les idées";
    }
    function openSheet() {
      q(".fsbody", sheet).appendChild(finder); chips();
      sheet.showModal(); sheet.setAttribute("tabindex", "-1"); sheet.focus();
    }
    function closeSheet() { sheet.open && sheet.close(); }
    sheet.addEventListener("close", function () { home.parentNode.insertBefore(finder, home); chips(); });
    sheet.addEventListener("click", function (e) { if (e.target === sheet) closeSheet(); });
    q(".fsgo", sheet).onclick = function () { closeSheet(); var c = q("#cadeaux") || q(".categories"); c && c.scrollIntoView({ behavior: "smooth", block: "start" }); };
    q(".fsreset", sheet).onclick = function () { var rs = q("#reset"); rs && !rs.hidden ? rs.click() : (function () { var all = q('.budgets [data-budget=""]'); all && all.click(); })(); setTimeout(chips, 50); };
    qa("[data-fb]", fbar).forEach(function (b) {
      b.onclick = function () {
        if (b.dataset.fb === "avail") { var av = q("#available"); if (av) { av.checked = !av.checked; av.dispatchEvent(new Event("change", { bubbles: true })); av.dispatchEvent(new Event("input", { bubbles: true })); } setTimeout(chips, 50); return; }
        openSheet();
      };
    });
    finder.addEventListener("click", function () { setTimeout(chips, 50); });
    finder.addEventListener("change", function () { setTimeout(chips, 50); });
    finder.addEventListener("input", function () { setTimeout(chips, 80); });
    var res = q("#results"); res && new MutationObserver(chips).observe(res, { childList: true, characterData: true, subtree: true });
    chips();
    mq.addEventListener && mq.addEventListener("change", function () { if (!mq.matches) closeSheet(); });
  })();

  /* ---------- Données à chaque actualisation ---------- */
  var booted = false;
  X.data = function () {
    if (!booted) { booted = true; loadFiche(); loadParts().then(function () { api.rerender(); }); }
    st.ageM = ageMonths(st.birth);
    nudge();
  };

  /* ---------- Gabarits ---------- */
  var dl = document.createElement("div");
  dl.innerHTML =
    '<dialog id="motDlg" class="smallmodal motdlg"><button class="close" data-close aria-label="Fermer">×</button><img class="motban" alt="" aria-hidden="true"><p class="eyebrow">POUR PLUS TARD</p><h2>Un petit mot pour Eléanore</h2>' +
    '<p class="softnote">Les parents le gardent précieusement pour le lui faire découvrir quand elle sera plus grande. Seuls vous et les parents pouvez le voir.</p><p id="motFor" class="motfor"></p>' +
    '<div class="motgrid"><div class="motwrite"><label class="flabel">Votre message <span id="motCount">0 / 6 000</span><textarea id="motText" rows="7" maxlength="6000" placeholder="Pour toi ma puce…"></textarea></label></div>' +
    '<div class="motadd"><p class="motaddtitle">Vous pouvez aussi ajouter</p><div class="motmedia"><button type="button" id="motRec"><strong>🎤 Message vocal</strong><small>Jusqu’à 5 minutes</small></button><button type="button" id="motVidBtn"><strong>🎬 Une vidéo</strong><small>Jusqu’à 3 minutes · 100 Mo</small></button>' +
    '<input id="motVid" type="file" accept="video/*" hidden><input id="motAud" type="file" accept="audio/*" hidden></div>' +
    '<p class="softnote motlimits">Le texte, le vocal et la vidéo peuvent être ajoutés ensemble.</p></div></div>' +
    '<div id="motPreview"></div><button type="button" class="primary" id="motSave">Garder mon petit mot</button><p id="motMsg" role="status"></p></dialog>' +
    '<dialog id="ficheDlg" class="smallmodal"><button class="close" data-close aria-label="Fermer">×</button><p class="eyebrow">ESPACE PARENTS</p><h2>Sa fiche « bon à savoir »</h2>' +
    '<p class="softnote">Ce qui est rempli s’affiche pour les proches au-dessus des idées. Laissez vide ce que vous ne voulez pas montrer.</p><div id="ficheForm" class="fform"></div>' +
    '<button type="button" class="primary" id="ficheSave">Enregistrer</button><p id="ficheMsg" role="status"></p></dialog>' +
    '<dialog id="momDlg" class="smallmodal"><button class="close" data-close aria-label="Fermer">×</button><p class="eyebrow">ESPACE PARENTS</p><h2>Ajouter un moment</h2>' +
    '<p class="softnote">Une sortie, une activité, du temps ensemble : une idée sans objet, que les proches réservent comme un cadeau.</p><div class="fform">' +
    '<label>Le moment<input id="momTitle" maxlength="120" placeholder="Une journée au zoo avec Eléanore"></label>' +
    '<label>Quelques mots<textarea id="momDesc" rows="3" maxlength="600" placeholder="Ce qu’on imagine, la bonne saison, à partir de quand…"></textarea></label>' +
    '<div class="frow"><label>Envie<select id="momPrio"><option value="">Non classée</option>' + PRIOS.slice(1).map(function (p) { return '<option value="' + p + '">' + p.replace(/^\d+ — /, "") + "</option>"; }).join("") + "</select></label>" +
    '<label>Budget indicatif (€)<input id="momPrix" type="number" min="0" step="1" inputmode="decimal" placeholder="Facultatif"></label></div>' +
    '<label class="fcheck"><input type="checkbox" id="momCommun"> À offrir à plusieurs</label></div>' +
    '<button type="button" class="primary" id="momSave">Ajouter le moment</button><p id="momMsg" role="status"></p></dialog>' +
    '<dialog id="carteDlg" class="smallmodal cartedlg"><button class="close" data-close aria-label="Fermer">×</button><p class="eyebrow">ESPACE PARENTS</p><h2>Une carte pour dire merci</h2><p id="carteFor" class="motfor"></p>' +
    '<canvas id="carteCanvas" width="1600" height="1040" role="img" aria-label="Aperçu de la carte de remerciement"></canvas>' +
    '<div class="fform"><label>Une photo de Bibou avec son cadeau (sinon, un dessin de Nono)<input id="cartePhoto" type="file" accept="image/*"></label>' +
    '<div class="occs" role="group" aria-label="Occasion"><button type="button" data-occ="noel">Noël</button><button type="button" data-occ="anniv">Anniversaire</button><button type="button" data-occ="sainte">Sainte-Eléanore</button><button type="button" data-occ="year">Toute l’année</button></div>' +
    '<label>Le message<textarea id="carteText" rows="4" maxlength="400"></textarea></label><label>Signé<input id="carteSign" maxlength="30"></label></div>' +
    '<button type="button" class="primary" id="carteSend">📤 Envoyer la carte</button><p id="carteMsg" role="status"></p></dialog>' +
    '<dialog id="invDlg" class="smallmodal invdlg"><button class="close" data-close aria-label="Fermer">×</button><p class="eyebrow">ESPACE PARENTS</p><h2>Inviter des proches</h2>' +
    '<p class="invintro">Un parcours simple : l’accès d’abord, puis le lien ou la jolie carte si vous le souhaitez.</p>' +
    '<section class="invstep invrequired"><h3><span>1</span>Donner l’accès <em class="ibadge required">Obligatoire</em></h3><p class="softnote">Saisissez une adresse par ligne. Chacun reçoit un mail Microsoft : c’est cette invitation qui autorise l’ouverture du site.</p>' +
    '<textarea id="invMails" rows="3" placeholder="mamie@gmail.com&#10;tonton.paul@outlook.fr"></textarea><button type="button" class="primary" id="invGo">Envoyer l’accès par e-mail</button><div id="invAccess" class="invaccess" role="status">Commencez par envoyer l’accès</div><div id="invRes" role="status"></div></section>' +
    '<div class="invextras"><section class="invstep"><h3><span>2</span>Envoyer le lien <em class="ibadge optional">Facultatif</em></h3><p class="softnote">À partager ensuite sur WhatsApp, par SMS ou par mail. Le message reste modifiable.</p>' +
    '<textarea id="invMsg" rows="7"></textarea><div class="invbtns"><button type="button" id="invShare">📤 Partager</button><button type="button" id="invCopy">Copier le message</button></div></section>' +
    '<section class="invstep"><h3><span>3</span>Carte avec QR code <em class="ibadge optional">Facultatif</em></h3><p class="softnote">À glisser dans une carte ou à envoyer comme une image.</p>' +
    '<p class="softnote invauto">L’occasion suit l’ambiance du site (Noël d’octobre à décembre, anniversaire de juin à août et Sainte-Eléanore le 25 juin en automatique). Vous pouvez la changer :</p><div class="occs" role="group" aria-label="Occasion de la carte"><button type="button" data-iocc="noel">Noël</button><button type="button" data-iocc="anniv">Anniversaire</button><button type="button" data-iocc="sainte">Sainte-Eléanore</button><button type="button" data-iocc="year">Toute l’année</button></div>' +
    '<canvas id="invCanvas" width="1080" height="1620" role="img" aria-label="Carte d’invitation avec QR code vers le site"></canvas><div class="invbtns"><button type="button" id="invDl">📥 Enregistrer la carte</button></div></section></div>' +
    '<p class="invlock">🔒 Le lien et le QR code fonctionnent uniquement pour les adresses auxquelles vous avez déjà donné accès à l’étape 1.</p></dialog>' +
    '<dialog id="linkDlg" class="smallmodal invdlg linkdlg"><button class="close" data-close aria-label="Fermer">×</button><p class="eyebrow">ESPACE PARENTS</p><h2>Ajouter des idées par lien</h2>' +
    '<section class="invstep"><h3><span>1</span>Coller les liens</h3><p class="softnote">Un lien de boutique par ligne. Chaque lien devient un brouillon, invisible pour les proches.</p>' +
    '<textarea id="linkUrls" rows="3" placeholder="https://www.king-jouet.com/…&#10;https://boutique.tonies.com/…"></textarea>' +
    '<div class="frow"><label>Catégorie<select id="linkCat">' + CATS.map(function (c) { return "<option" + (c === "Jouets" ? " selected" : "") + ">" + c + "</option>"; }).join("") + '</select></label>' +
    '<label>Envie<select id="linkPrio"><option value="">Non classée</option>' + PRIOS.slice(1).map(function (p) { return '<option value="' + p + '">' + p.replace(/^\d+ — /, "") + "</option>"; }).join("") + "</select></label></div>" +
    '<button type="button" class="primary" id="linkGo">Créer les brouillons</button><p id="linkMsg" role="status"></p></section>' +
    '<section class="invstep"><h3><span>2</span>Faire compléter par Claude</h3><p class="softnote">Dans le projet Claude « SP Liste Cadeau Eleanore », demandez : « Complète les brouillons du site ». Claude retrouve le nom exact, le prix, l’âge, la photo et les autres boutiques.</p><div class="invbtns"><button type="button" id="linkCopy">Copier la demande</button></div></section>' +
    '<section class="invstep"><h3><span>3</span>Vérifier et publier</h3><div id="draftList"></div></section></dialog>' +
    '<dialog id="ambDlg" class="smallmodal"><button class="close" data-close aria-label="Fermer">×</button><p class="eyebrow">ESPACE PARENTS</p><h2>L’ambiance du site</h2>' +
    '<p class="softnote">« Automatique » change tout seul selon la date. Pour forcer une ambiance à la main, touchez-la pour l’essayer sur votre écran, puis « Mettre en ligne » : elle reste jusqu’à ce que vous repassiez en Automatique.</p><div id="ambList"></div>' +
    '<button type="button" class="primary" id="ambSave">Mettre en ligne pour tout le monde</button><p id="ambMsg" role="status"></p></dialog>' +
    '<dialog id="dashDlg" class="smallmodal dashdlg"><button class="close" data-close aria-label="Fermer">×</button><p class="eyebrow">ESPACE PARENTS</p><h2>Qui a offert quoi</h2><div id="dashBody"></div></dialog>';
  while (dl.firstChild) root.appendChild(dl.firstChild);

  var css = document.createElement("style");
  css.textContent = [
    ".eleanore-app .parentbar .pbtns{display:flex;flex-wrap:wrap;gap:8px}",
    ".eleanore-app .parentbar .pbtns button{background:#fff;color:#8b536c;border:1px solid #d9bccb}",
    ".eleanore-app .parentbar .pbtns button#askClaude{background:#8b536c;color:#fff;border-color:#8b536c}",
    ".eleanore-app #pDashN{background:#c2577a;color:#fff;border-radius:10px;padding:1px 7px;margin-left:6px;font-size:10px}",
    ".eleanore-app .fiche{background:#fff;border:1px solid #eadfd8;border-radius:12px;padding:14px 18px;margin:0 0 22px}",
    ".eleanore-app .fichehead{display:flex;gap:12px;align-items:center}.eleanore-app .ficheicon{font-size:22px}",
    ".eleanore-app .fichehead strong{font-family:Georgia,serif;font-size:16px;font-weight:400;color:#5d3a4a}.eleanore-app .fichehead p{margin:2px 0 0;font-size:12px;color:#8a7680}",
    ".eleanore-app .fiche dl{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:10px 18px;margin:12px 0 0}",
    ".eleanore-app .fiche dt{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:#a07a8c}.eleanore-app .fiche dd{margin:2px 0 0;font-size:13px;white-space:pre-line}",
    ".eleanore-app .enviebadge.now{background:#e7f2df;color:#3f6b33}.eleanore-app .enviebadge.commun{background:#efe9f7;color:#6a4f93}.eleanore-app .momentbadge{background:#fdf1df!important;color:#8a5a1c!important}",
    ".eleanore-app .pot{margin-top:10px}.eleanore-app .potbar{height:7px;background:#f1e6ea;border-radius:9px;overflow:hidden}.eleanore-app .potbar i{display:block;height:100%;background:linear-gradient(90deg,#d99aae,#a55a73);border-radius:9px}",
    ".eleanore-app .pot small{display:block;font-size:10px;color:#8a7680;margin-top:4px}.eleanore-app .pot.big{margin:10px 0}.eleanore-app .pot.big .potbar{height:10px}.eleanore-app .pot.big small{font-size:12px}",
    ".eleanore-app .communadmin{display:flex;gap:6px;align-items:center;margin-top:6px;font-size:11px;color:#8a4f6c}",
    ".eleanore-app .amounts{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 0}.eleanore-app .reservationbox .amounts button{width:auto;background:#fff;border:1px solid #d8c8c0;border-radius:20px;padding:7px 12px;font-size:12px}",
    ".eleanore-app .reservationbox .amounts button.selected{background:#8b536c;color:#fff;border-color:#8b536c}.eleanore-app .amounts label{font-size:12px;display:flex;align-items:center;gap:4px}.eleanore-app .amounts input{width:70px;padding:6px;border:1px solid #d8c8c0;border-radius:6px}",
    ".eleanore-app .potinfo{font-size:11px!important}.eleanore-app .potactions{display:flex;flex-direction:column;gap:6px}.eleanore-app .reservationbox .potactions button,.eleanore-app .reservationbox .motbtn{background:#fff;border:1px solid #d9bccb;color:#8b536c;border-radius:8px;padding:9px;font-size:12px;margin-top:6px}",
    ".eleanore-app .nudge{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:#fff6e8;border:1px solid #f0d9b5;color:#6b4e2a;border-radius:12px;padding:11px 14px;margin:0 0 16px;font-size:13px}",
    ".eleanore-app .nudgebtns{display:flex;gap:6px}.eleanore-app .nudge button{border:1px solid #d9b98a;background:#fff;border-radius:20px;padding:6px 12px;font-size:12px}.eleanore-app .nudge button[data-nb]{background:#475d43;color:#fff;border-color:#475d43}",
    ".eleanore-app .nudgeline{color:#8a5a1c!important}.eleanore-app .partsblock h3{font-size:14px;margin:18px 0 0}",
    ".eleanore-app .flabel,.eleanore-app .fform label{display:block;font-size:12px;font-weight:600;color:#5d4a52;margin:12px 0 0}.eleanore-app .fform label em{font-weight:400;color:#9a8890;font-style:normal}",
    ".eleanore-app dialog textarea,.eleanore-app dialog input[type=text],.eleanore-app dialog input:not([type]),.eleanore-app dialog input[type=date],.eleanore-app dialog input[type=number],.eleanore-app dialog select{display:block;width:100%;margin-top:5px;padding:9px 10px;border:1px solid #dccfc8;border-radius:8px;background:#fffdfb;font:inherit;font-weight:400;font-size:14px}",
    ".eleanore-app .frow{display:grid;grid-template-columns:1fr 1fr;gap:10px}.eleanore-app .fcheck{display:flex!important;gap:8px;align-items:center}.eleanore-app .fcheck input{width:auto!important;margin:0!important}",
    ".eleanore-app dialog .primary{width:100%;margin-top:18px}.eleanore-app .motfor{font-size:12px;color:#8b536c;margin:10px 0 0}",
    ".eleanore-app .motdlg{width:min(820px,calc(100vw - 48px));max-width:820px}.eleanore-app .motgrid{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(240px,.65fr);gap:18px;align-items:stretch;margin-top:12px}.eleanore-app .motwrite,.eleanore-app .motadd{background:#fffdf8;border:1px solid #eadfd8;border-radius:16px;padding:14px}.eleanore-app .motwrite .flabel{margin:0}.eleanore-app #motCount{float:right;font-size:11px;font-weight:500;color:#8a7680}.eleanore-app #motText{min-height:190px;resize:vertical}.eleanore-app .motaddtitle{font:italic 600 15px Georgia,serif;color:#7d3557;margin:0 0 10px}.eleanore-app .motmedia{display:flex;flex-direction:column;gap:10px;margin-top:0}.eleanore-app .motmedia button{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;min-height:76px;background:#fff7f9;border:1px solid #e8c9d5;color:#8b536c;border-radius:14px;padding:12px 14px;text-align:left}.eleanore-app .motmedia button strong{font-size:14px}.eleanore-app .motmedia button small{font-size:11px;color:#8a7680;margin-top:4px}.eleanore-app .motlimits{font-size:11px!important;line-height:1.4;margin:10px 2px 0!important}",
    "@media(max-width:700px){.eleanore-app .motdlg{width:calc(100vw - 24px);max-width:none}.eleanore-app .motgrid{grid-template-columns:1fr;gap:12px}.eleanore-app #motText{min-height:150px}.eleanore-app .motmedia{display:grid;grid-template-columns:1fr 1fr}.eleanore-app .motmedia button{min-height:82px;padding:10px}.eleanore-app .motmedia button strong{font-size:13px}}@media(max-width:390px){.eleanore-app .motmedia{grid-template-columns:1fr}}",
    ".eleanore-app .motitem{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px;padding:9px;background:#f7f1ee;border-radius:9px;font-size:12px}.eleanore-app .motitem audio{max-width:100%;height:34px}.eleanore-app .motitem video{max-width:100%;max-height:200px;border-radius:8px}",
    ".eleanore-app .motitem button,.eleanore-app .okline button{border:0;background:none;color:#a55a73;text-decoration:underline;font-size:11px}",
    ".eleanore-app .dashdlg{max-width:720px}.eleanore-app .dashsum{font-size:12px;color:#7c6a72}.eleanore-app .dashdlg h3{font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#a07a8c;margin:20px 0 6px}",
    ".eleanore-app .drow{display:grid;grid-template-columns:64px 1fr;gap:14px;border-top:1px solid #eee3dc;padding:14px 0}.eleanore-app .drow img{width:64px;height:72px;object-fit:contain}",
    ".eleanore-app .dstate{font-size:11px;color:#8a7680;margin:3px 0 6px}.eleanore-app .giver{background:#faf6f3;border-radius:9px;padding:9px 11px;margin-top:7px;font-size:12px}",
    ".eleanore-app .giver blockquote{margin:6px 0;font-family:Georgia,serif;font-style:italic;color:#5d3a4a;white-space:pre-line}.eleanore-app .giver audio{width:100%;height:34px;margin-top:4px}.eleanore-app .giver video{width:100%;max-height:260px;border-radius:8px;margin-top:4px}",
    ".eleanore-app .mercibtn,.eleanore-app .recubtn{display:inline-block;margin-top:8px;background:#8b536c;color:#fff!important;border:0;border-radius:20px;padding:7px 13px;font-size:12px}",
    ".eleanore-app .newver{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:100000;width:max-content;box-sizing:border-box;display:flex;align-items:center;gap:10px;background:#fffaf3;border:1px solid #e2c9b8;border-radius:24px;box-shadow:0 6px 24px rgba(80,40,50,.18);padding:8px 10px 8px 16px;font-size:13px;color:#5b4450;max-width:calc(100vw - 24px)}.eleanore-app .newver button{border:0;border-radius:18px;background:#8b536c;color:#fff;padding:6px 12px;font-size:12px;cursor:pointer}.eleanore-app .newver .nvx{background:none;color:#8b536c;font-size:18px;padding:0 4px}",
    ".eleanore-app .closebox{background:#f3f6ef;border:1px solid #c9d8c0;border-radius:12px;padding:12px 14px;margin:12px 0}.eleanore-app .closebox p{font-size:12px;color:#55664f;margin:4px 0 8px}.eleanore-app .closeopen{border:0;background:none;color:#475d43;text-decoration:underline;font-size:12px;padding:2px 0}.eleanore-app .closelist label{display:flex;gap:8px;align-items:center;font-size:13px;padding:5px 0;border-bottom:1px dashed #dfe7d8}.eleanore-app .closelist .recubtn{margin-top:10px}",
    ".eleanore-app .recubtn{background:#fff;color:#475d43!important;border:1px solid #9fb596}.eleanore-app .okline{font-size:12px;color:#475d43;margin:8px 0 0}",
    ".eleanore-app .statepill:empty{display:none}",
    "html body .eleanore-app .card .fav::before{content:'+';position:absolute;right:-4px;bottom:-4px;width:17px;height:17px;border-radius:50%;background:#b03a62;color:#fff;font:700 13px/17px system-ui,sans-serif;text-align:center;z-index:3;box-shadow:0 0 0 2px #fff}",
    "html body .eleanore-app .card .fav.active::before{content:'♥';font-size:10px}",
    "html body .eleanore-app .card .fav:hover::after{filter:grayscale(.3) opacity(.9)}",
    "@keyframes favwig{0%,100%{transform:rotate(0)}20%{transform:rotate(-12deg) scale(1.08)}40%{transform:rotate(10deg) scale(1.08)}60%{transform:rotate(-6deg)}80%{transform:rotate(4deg)}}",
    ".eleanore-app .card .fav.wiggle{animation:favwig 1.4s ease-in-out 1s 3}",
    ".eleanore-app .favhint{position:absolute;right:6px;top:52px;z-index:4;max-width:170px;background:#fffaf3;border:1px solid #e6b3c4;color:#7d3557;font-size:12px;line-height:1.35;padding:8px 26px 8px 10px;border-radius:12px;box-shadow:0 6px 16px rgba(120,40,70,.18)}",
    ".eleanore-app .favhint::before{content:'';position:absolute;right:14px;top:-7px;width:12px;height:12px;background:#fffaf3;border-left:1px solid #e6b3c4;border-top:1px solid #e6b3c4;transform:rotate(45deg)}",
    ".eleanore-app .favhint button{position:absolute;right:4px;top:3px;border:0;background:none;color:#b03a62;font-size:16px;line-height:1;padding:2px 5px;cursor:pointer}",
    "html body .eleanore-app{--btnP:url(" + JSON.stringify(asset("btn-classique-0.webp")) + ");--btnS:url(" + JSON.stringify(asset("btn-classique-2.webp")) + ");--btnV:url(" + JSON.stringify(asset("btn-classique-3.webp")) + ");--star:url(" + JSON.stringify(asset("deco-classique-5.webp")) + ")}",
    "html body .eleanore-app[data-amb=noel]{--btnP:url(" + JSON.stringify(asset("btn-noel-0.webp")) + ");--btnS:url(" + JSON.stringify(asset("btn-noel-2.webp")) + ");--btnV:url(" + JSON.stringify(asset("btn-noel-3.webp")) + ");--star:url(" + JSON.stringify(asset("deco-noel-3.webp")) + ")}",
    "html body .eleanore-app[data-amb=sainte]{--btnP:url(" + JSON.stringify(asset("btn-sainte-0.webp")) + ");--btnS:url(" + JSON.stringify(asset("btn-sainte-2.webp")) + ");--btnV:url(" + JSON.stringify(asset("btn-sainte-3.webp")) + ");--star:url(" + JSON.stringify(asset("deco-sainte-5.webp")) + ")}",
    "html body .eleanore-app[data-amb=anniv]{--btnP:url(" + JSON.stringify(asset("btn-anniv-0.webp")) + ");--btnS:url(" + JSON.stringify(asset("btn-anniv-2.webp")) + ");--btnV:url(" + JSON.stringify(asset("btn-anniv-3.webp")) + ");--star:url(" + JSON.stringify(asset("deco-anniv-5.webp")) + ")}",
    "html body .eleanore-app .primary,html body .eleanore-app .cardfooter button,html body .eleanore-app .cardfooter button.quickres,html body .eleanore-app[data-amb] .primary,html body .eleanore-app[data-amb] .cardfooter button,html body .eleanore-app #reserveLive,html body .eleanore-app .fsheet .fsgo,html body .eleanore-app .empty button[data-reset],html body .eleanore-app #motSave,html body .eleanore-app #carteSend,html body .eleanore-app #ambSave,html body .eleanore-app #invGo,html body .eleanore-app #momSave,html body .eleanore-app #ficheSave{border-image-source:var(--btnP)!important;color:#fff!important;text-shadow:0 1px 1px rgba(80,10,40,.25);background:transparent!important;border-style:solid!important;border-color:transparent!important;border-width:0!important;border-radius:0!important;box-shadow:none!important;border-image-slice:80 80 50 190 fill;border-image-width:16px 16px 10px 38px;border-image-outset:7px 0 0 0;border-image-repeat:stretch;filter:drop-shadow(0 3px 5px rgba(120,40,70,.18));padding-left:34px!important;padding-right:16px!important}",
    "html body .eleanore-app .cardfooter.hasq button[data-open],html body .eleanore-app[data-amb] .cardfooter.hasq button[data-open],html body .eleanore-app .motbtn,html body .eleanore-app .potactions button,html body .eleanore-app #invShare,html body .eleanore-app #invCopy,html body .eleanore-app #invDl{border-image-source:var(--btnS)!important;color:#b03a62!important;text-shadow:none;background:transparent!important;border-style:solid!important;border-color:transparent!important;border-width:0!important;border-radius:0!important;box-shadow:none!important;border-image-slice:80 80 50 190 fill;border-image-width:16px 16px 10px 38px;border-image-outset:7px 0 0 0;border-image-repeat:stretch;filter:drop-shadow(0 3px 5px rgba(120,40,70,.18));padding-left:34px!important;padding-right:16px!important}",
    "html body .eleanore-app #reserveLive.done{border-image-source:var(--btnV)!important;color:#fff!important;text-shadow:0 1px 1px rgba(20,50,20,.3);background:transparent!important;border-style:solid!important;border-color:transparent!important;border-width:0!important;border-radius:0!important;box-shadow:none!important;border-image-slice:80 80 50 190 fill;border-image-width:16px 16px 10px 38px;border-image-outset:7px 0 0 0;border-image-repeat:stretch;filter:drop-shadow(0 3px 5px rgba(120,40,70,.18));padding-left:34px!important;padding-right:16px!important;border-image-outset:0;padding-left:16px!important}",
    "html body .eleanore-app .primary:hover,html body .eleanore-app .cardfooter button:hover,html body .eleanore-app #reserveLive:hover{filter:drop-shadow(0 4px 7px rgba(120,40,70,.28)) brightness(.93)}",
    "html body .eleanore-app .cardfooter .quickres::before{display:none!important}",
    "html body .eleanore-app .sectionhead h2::before,html body .eleanore-app .sectionhead h2::after{content:\"\"!important;width:22px;height:22px;margin-top:-11px!important;background:var(--star) center/contain no-repeat}",
    "html body .eleanore-app .totop{background:var(--star) center/22px no-repeat,radial-gradient(60% 90% at 20% 15%,rgba(255,255,255,.26),transparent 60%),#b03a62!important;color:transparent!important}",
    "html body .eleanore-app #detail .reservationbox .pnote{font-size:13px;opacity:.8;margin:10px 0 8px}html body .eleanore-app #reserveFake{border-image-source:var(--btnP)!important;color:#fff!important;background:transparent!important;border:0 solid transparent!important;border-radius:0!important;box-shadow:none!important;border-image-slice:80 80 50 190 fill;border-image-width:16px 16px 10px 38px;border-image-outset:7px 0 0 0;filter:drop-shadow(0 3px 5px rgba(120,40,70,.18));padding:12px 16px 12px 34px!important;font-weight:700}html body .eleanore-app #reserveFake:disabled{border-image-source:var(--btnS)!important;color:#8b536c!important;filter:none}",
    "html body .eleanore-app .motdlg .motban{display:block;width:100%;aspect-ratio:5/2;object-fit:cover;border-radius:16px;margin:4px 0 8px}html body .eleanore-app .motdlg .motban:not([src]){display:none}",
    "@media (max-width:700px){html body .eleanore-app .cardfooter.hasq .price,html body .eleanore-app[data-amb] .cardfooter.hasq .price{flex:0 0 auto!important;height:auto!important;min-height:0!important;max-height:none!important}html body .eleanore-app .cardfooter.hasq{margin-top:auto!important;flex:0 0 auto!important}}",
    ".eleanore-app .linkdlg .draft{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start;background:#fff;border:1px solid #eadfd8;border-radius:12px;padding:10px;margin:8px 0}.eleanore-app .linkdlg .dimg{width:64px;height:64px;object-fit:contain;border-radius:8px;background:#faf5f1;flex:none;display:flex;align-items:center;justify-content:center;font-size:26px}.eleanore-app .linkdlg .dinfo{flex:1;min-width:150px;display:flex;flex-direction:column;gap:3px;font-size:13px}.eleanore-app .linkdlg .dinfo small{color:#7a6470}.eleanore-app .linkdlg .dnote{color:#a0572f!important}.eleanore-app .linkdlg .dstate{font-size:12px;font-weight:600}.eleanore-app .linkdlg .dstate.wait{color:#9a7b2f}.eleanore-app .linkdlg .dstate.ok{color:#3f6b33}.eleanore-app .linkdlg .dbtns{display:flex;gap:6px;flex-wrap:wrap;width:100%}.eleanore-app .linkdlg .dbtns button{padding:7px 12px;font-size:12px}.eleanore-app .linkdlg .dedit{display:flex;flex-direction:column;gap:6px;margin-top:6px}.eleanore-app .linkdlg .dedit input,.eleanore-app .linkdlg .dedit select{width:100%}.eleanore-app #pLinkN{background:#3f8f5a;color:#fff;border-radius:10px;padding:1px 7px;margin-left:6px;font-size:10px}",
    "html body .eleanore-app .empty .marionsize{display:inline-block;margin:2px auto 10px;padding:6px 14px;border-radius:999px;background:rgba(255,255,255,.75);border:1px solid var(--c2,#e8d6dc);font-size:15px}html body .eleanore-app .empty .marionsize.hint{font-size:13px;opacity:.8}",
    "html body .eleanore-app .empty button.emptyart{background:none!important;padding:0!important;margin:0 auto 14px!important;border-radius:18px;overflow:hidden;box-shadow:0 10px 26px rgba(120,80,60,.12)}html body .eleanore-app .empty button.emptyart img{display:block;width:100%;border-radius:18px}",
    "html body .eleanore-app .empty button[data-reset]{background:radial-gradient(60% 90% at 20% 15%,rgba(255,255,255,.26),transparent 60%),#b03a62!important;border-radius:12px 14px 11px 15px!important;box-shadow:0 6px 14px rgba(150,40,80,.2)}",
    "html body .eleanore-app .primary,html body .eleanore-app .cardfooter button,html body .eleanore-app .cardfooter button.quickres,html body .eleanore-app[data-amb] .primary,html body .eleanore-app[data-amb] .cardfooter button,html body .eleanore-app #reserveLive,html body .eleanore-app .fsheet .fsgo,html body .eleanore-app .padmin button.primary{background:radial-gradient(60% 90% at 20% 15%,rgba(255,255,255,.26),transparent 60%),radial-gradient(50% 80% at 85% 90%,rgba(0,0,0,.10),transparent 70%),#b03a62!important;border-color:#b03a62!important;color:#fff!important;border-radius:12px 14px 11px 15px!important;box-shadow:0 2px 0 rgba(0,0,0,.06),0 6px 14px rgba(150,40,80,.20)!important}",
    "html body .eleanore-app .primary:hover,html body .eleanore-app .cardfooter button:hover{background:radial-gradient(60% 90% at 20% 15%,rgba(255,255,255,.26),transparent 60%),radial-gradient(50% 80% at 85% 90%,rgba(0,0,0,.10),transparent 70%),#962f52!important}",
    "html body .eleanore-app .cardfooter.hasq button[data-open],html body .eleanore-app[data-amb] .cardfooter.hasq button[data-open]{background:#fff!important;color:#b03a62!important;border:1.5px solid #e6b3c4!important;box-shadow:none!important}",
    "html body .eleanore-app .cardfooter .quickres{display:inline-flex;align-items:center;gap:6px}html body .eleanore-app .cardfooter .quickres::before{content:\"\";width:14px;height:14px;flex:none;background:#fff;-webkit-mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2011h16v9H4z%20M3%207h18v4H3z%20M12%207v13%20M12%207c-2-4-6-3-5%200%20M12%207c2-4%206-3%205%200%22/%3E%3C/svg%3E\") center/contain no-repeat;mask:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2011h16v9H4z%20M3%207h18v4H3z%20M12%207v13%20M12%207c-2-4-6-3-5%200%20M12%207c2-4%206-3%205%200%22/%3E%3C/svg%3E\") center/contain no-repeat}",
    "html body .eleanore-app[data-amb] .cardfooter.hasq button[data-open][data-open],html body .eleanore-app .cardfooter.hasq button[data-open][data-open]{border-style:solid!important;border-width:0!important;border-color:transparent!important;border-radius:0!important;box-shadow:none!important;background:transparent!important;border-image-slice:80 80 50 190 fill!important;border-image-repeat:stretch!important;filter:drop-shadow(0 3px 5px rgba(120,40,70,.18));border-image-source:var(--btnS)!important;border-image-width:16px 16px 10px 38px!important;border-image-outset:7px 0 0 0!important;color:#b03a62!important;padding-left:34px!important;padding-right:14px!important}",
    "@media (max-width:700px){html body .eleanore-app .cardfooter.hasq{display:flex!important;flex-direction:column!important;flex-wrap:nowrap!important;height:auto!important;align-items:stretch!important;gap:12px!important}html body .eleanore-app .cardfooter.hasq .price{width:100%!important}html body .eleanore-app .cardfooter.hasq button,html body .eleanore-app[data-amb] .cardfooter.hasq button[data-open][data-open]{flex:none!important;width:100%!important;min-width:0!important;margin:0!important;padding:10px 10px 10px 32px!important;font-size:14px!important;white-space:nowrap;justify-content:center;text-align:center}html body .eleanore-app .cardfooter.hasq .quickres{order:-1}html body .eleanore-app .cardfooter.hasq .price{order:-2}}",
    "html body .eleanore-app #reserveLive.done{background:#fff!important;color:#b03a62!important;border:1.5px solid #e6b3c4!important;box-shadow:none!important}",
    "html body .eleanore-app .budgets button.selected,html body .eleanore-app[data-amb] .budgets button.selected{background:var(--rib0) center/100% 100% no-repeat!important;border-color:transparent!important;color:#5b2343!important;font-weight:700}",
    "html body .eleanore-app .totop{background:#b03a62!important;box-shadow:0 6px 18px rgba(176,58,98,.35)!important}",
    "html body .eleanore-app .bnav button.on{color:#b03a62!important}html body .eleanore-app .bnav button.on .bi{background:#f8dde6!important}",
    "html body .eleanore-app .statepill{background:#e8f1e3!important;color:#4e6b45!important;font-weight:600}html body .eleanore-app .statepill.reserved{background:#f8e7c9!important;color:#8a5a1c!important}",
    "html body .eleanore-app{--c2:#f2b9c9}html body .eleanore-app[data-amb=noel]{--c2:#e3c27a}html body .eleanore-app[data-amb=anniv]{--c2:#c9b5e8}html body .eleanore-app[data-amb=sainte]{--c2:#d8b65c}",
    "html body .eleanore-app .fav.active::after{box-shadow:0 0 0 2px #fff,0 0 0 4px var(--c2),0 4px 10px rgba(90,50,60,.25)!important}",
    "html body .eleanore-app .motbtn,html body .eleanore-app .potactions button{border-color:#e6b3c4!important;color:#b03a62!important}",
    ".eleanore-app .categories button[data-category=\"Tous\"]{--rib:url(" + JSON.stringify(asset("ribbon-classique-0.webp")) + ")}",
    ".eleanore-app .categories button[data-category=\"Tonies\"]{--rib:url(" + JSON.stringify(asset("ribbon-classique-1.webp")) + ")}",
    ".eleanore-app .categories button[data-category=\"Livres\"]{--rib:url(" + JSON.stringify(asset("ribbon-classique-2.webp")) + ")}",
    ".eleanore-app .categories button[data-category=\"Jouets\"]{--rib:url(" + JSON.stringify(asset("ribbon-classique-3.webp")) + ")}",
    ".eleanore-app .categories button[data-category=\"Vêtements\"]{--rib:url(" + JSON.stringify(asset("ribbon-classique-4.webp")) + ")}",
    ".eleanore-app .categories button[data-category=\"Moments à partager\"]{--rib:url(" + JSON.stringify(asset("ribbon-classique-5.webp")) + ")}",
    ".eleanore-app .categories button[data-category=\"Autres idées\"]{--rib:url(" + JSON.stringify(asset("ribbon-classique-0.webp")) + ")}",
    ".eleanore-app{--rib0:url(" + JSON.stringify(asset("ribbon-classique-0.webp")) + ")}",
    ".eleanore-app[data-amb=noel] .categories button[data-category=\"Tous\"]{--rib:url(" + JSON.stringify(asset("ribbon-noel-0.webp")) + ")}",
    ".eleanore-app[data-amb=sainte] .categories button[data-category=\"Tous\"]{--rib:url(" + JSON.stringify(asset("ribbon-sainte-0.webp")) + ")}",
    ".eleanore-app[data-amb=noel] .categories button[data-category=\"Tonies\"]{--rib:url(" + JSON.stringify(asset("ribbon-noel-1.webp")) + ")}",
    ".eleanore-app[data-amb=sainte] .categories button[data-category=\"Tonies\"]{--rib:url(" + JSON.stringify(asset("ribbon-sainte-1.webp")) + ")}",
    ".eleanore-app[data-amb=noel] .categories button[data-category=\"Livres\"]{--rib:url(" + JSON.stringify(asset("ribbon-noel-2.webp")) + ")}",
    ".eleanore-app[data-amb=sainte] .categories button[data-category=\"Livres\"]{--rib:url(" + JSON.stringify(asset("ribbon-sainte-2.webp")) + ")}",
    ".eleanore-app[data-amb=noel] .categories button[data-category=\"Jouets\"]{--rib:url(" + JSON.stringify(asset("ribbon-noel-3.webp")) + ")}",
    ".eleanore-app[data-amb=sainte] .categories button[data-category=\"Jouets\"]{--rib:url(" + JSON.stringify(asset("ribbon-sainte-3.webp")) + ")}",
    ".eleanore-app[data-amb=noel] .categories button[data-category=\"Vêtements\"]{--rib:url(" + JSON.stringify(asset("ribbon-noel-4.webp")) + ")}",
    ".eleanore-app[data-amb=sainte] .categories button[data-category=\"Vêtements\"]{--rib:url(" + JSON.stringify(asset("ribbon-sainte-4.webp")) + ")}",
    ".eleanore-app[data-amb=noel] .categories button[data-category=\"Moments à partager\"]{--rib:url(" + JSON.stringify(asset("ribbon-noel-5.webp")) + ")}",
    ".eleanore-app[data-amb=sainte] .categories button[data-category=\"Moments à partager\"]{--rib:url(" + JSON.stringify(asset("ribbon-sainte-5.webp")) + ")}",
    ".eleanore-app[data-amb=noel] .categories button[data-category=\"Autres idées\"]{--rib:url(" + JSON.stringify(asset("ribbon-noel-0.webp")) + ")}",
    ".eleanore-app[data-amb=sainte] .categories button[data-category=\"Autres idées\"]{--rib:url(" + JSON.stringify(asset("ribbon-sainte-0.webp")) + ")}",
    ".eleanore-app[data-amb=noel]{--rib0:url(" + JSON.stringify(asset("ribbon-noel-0.webp")) + ")}",
    ".eleanore-app[data-amb=sainte]{--rib0:url(" + JSON.stringify(asset("ribbon-sainte-0.webp")) + ")}",
    ".eleanore-app[data-amb=anniv] .categories button[data-category=\"Tous\"]{--rib:url(" + JSON.stringify(asset("ribbon-anniv-0.webp")) + ")}",
    ".eleanore-app[data-amb=anniv] .categories button[data-category=\"Tonies\"]{--rib:url(" + JSON.stringify(asset("ribbon-anniv-1.webp")) + ")}",
    ".eleanore-app[data-amb=anniv] .categories button[data-category=\"Livres\"]{--rib:url(" + JSON.stringify(asset("ribbon-anniv-2.webp")) + ")}",
    ".eleanore-app[data-amb=anniv] .categories button[data-category=\"Jouets\"]{--rib:url(" + JSON.stringify(asset("ribbon-anniv-3.webp")) + ")}",
    ".eleanore-app[data-amb=anniv] .categories button[data-category=\"Vêtements\"]{--rib:url(" + JSON.stringify(asset("ribbon-anniv-4.webp")) + ")}",
    ".eleanore-app[data-amb=anniv] .categories button[data-category=\"Moments à partager\"]{--rib:url(" + JSON.stringify(asset("ribbon-anniv-5.webp")) + ")}",
    ".eleanore-app[data-amb=anniv] .categories button[data-category=\"Autres idées\"]{--rib:url(" + JSON.stringify(asset("ribbon-anniv-0.webp")) + ")}",
    ".eleanore-app[data-amb=anniv]{--rib0:url(" + JSON.stringify(asset("ribbon-anniv-0.webp")) + ")}",
    "html body .eleanore-app .categories button{background:var(--rib) center/100% 100% no-repeat!important;box-shadow:none!important;opacity:.88;padding:11px 20px 11px 42px!important}",
    "html body .eleanore-app .categories button.selected{opacity:1;filter:saturate(1.25) contrast(1.05);transform:scale(1.04)}",
    "html body .eleanore-app .sectionhead h2{background:var(--rib0) center/100% 100% no-repeat!important;padding:8px 30px 12px!important}",
    ".eleanore-app{--corner:url(" + JSON.stringify(asset("corner-classique.webp")) + ")}.eleanore-app[data-amb=noel]{--corner:url(" + JSON.stringify(asset("corner-noel.webp")) + ")}.eleanore-app[data-amb=anniv]{--corner:url(" + JSON.stringify(asset("corner-anniv.webp")) + ")}.eleanore-app[data-amb=sainte]{--corner:url(" + JSON.stringify(asset("corner-sainte.webp")) + ")}",
    "html body .eleanore-app .card::before,html body .eleanore-app[data-amb] .card::before{content:'';display:block;position:absolute;left:-4px;top:-4px;width:min(112px,38%);aspect-ratio:1;height:auto;background:var(--corner) left top/contain no-repeat;pointer-events:none;z-index:2}",
    ".eleanore-app .card .photo{position:relative}html body .eleanore-app .card .statepill{position:absolute;z-index:3;top:auto;bottom:8px;left:10px}",
    ".eleanore-app[data-amb=classique],.eleanore-app[data-amb=sainte],.eleanore-app[data-amb=anniv]{background:#fdf3e5}",
    ".eleanore-app .hero{aspect-ratio:3/1;min-height:0!important;max-height:none;display:block!important}",
    "html body .eleanore-app .hero .heroart{left:0!important;right:0!important;top:0!important;bottom:0!important}",
    ".eleanore-app .hero .heroart img{object-position:72% 0!important;object-fit:cover!important}",
    "html body .eleanore-app .hero .heroart::after,html body .eleanore-app[data-amb] .hero .heroart::after{background:linear-gradient(90deg,rgba(255,250,242,.7) 0%,rgba(255,250,242,.35) 30%,transparent 48%)!important;bottom:13%!important}",
    "html body .eleanore-app .hero::before{display:none!important}",
    "html body .eleanore-app .hero>div:first-child{padding:clamp(18px,3.2vw,56px) 0 0 max(5vw,28px)!important;max-width:min(520px,38%)!important;margin:0!important}",
    "@media (min-width:701px){html body .eleanore-app .hero h1{font-size:clamp(28px,3.5vw,54px)!important;margin:6px 0 10px!important}html body .eleanore-app .hero>div:first-child>p:not(.eyebrow){max-width:30vw;font-size:clamp(12px,1.1vw,15px)!important;margin:0 0 clamp(10px,1.5vw,22px)!important}html body .eleanore-app .hero .reassurance{display:none!important}html body .eleanore-app .hero .primary,html body .eleanore-app .hero a.primary{padding:clamp(8px,.9vw,13px) clamp(14px,1.6vw,22px)!important;font-size:clamp(12px,1vw,14px)!important}}",
    
    "@media (max-width:700px){html body .eleanore-app .hero{aspect-ratio:auto;min-height:0!important;display:flex!important;flex-direction:column-reverse}html body .eleanore-app .hero .heroart{position:relative!important;height:auto!important;aspect-ratio:1.9}html body .eleanore-app .hero .heroart img{object-position:78% 0!important}html body .eleanore-app .hero .heroart::after{display:none!important}html body .eleanore-app .hero>div:first-child{max-width:none!important;padding:6px 20px 22px!important}}",
    ".eleanore-app .brand>span:last-child{white-space:nowrap;padding-bottom:10px;background:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20200%2014%22%3E%3Cpath%20d%3D%22M4%209%20C60%203%20140%203%20196%209%22%20fill%3D%22none%22%20stroke%3D%22%23e7a7bb%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M92%207%20c-8%20-6%20-14%202%20-6%204%20z%20M108%207%20c8%20-6%2014%202%206%204%20z%20M100%207%20l-6%207%20M100%207%20l6%207%22%20fill%3D%22%23f3c2d1%22%20stroke%3D%22%23d9879f%22%20stroke-width%3D%221%22/%3E%3Ccircle%20cx%3D%22100%22%20cy%3D%227%22%20r%3D%222%22%20fill%3D%22%23d9879f%22/%3E%3C/svg%3E\") center bottom/100% 12px no-repeat}",
    ".eleanore-app .brand em{display:inline!important;margin-left:.25em}",
    ".eleanore-app .categories{gap:10px!important;scrollbar-width:none;padding-top:4px;padding-bottom:6px}.eleanore-app .categories::-webkit-scrollbar{display:none}",
    ".eleanore-app .categories button{position:relative;border:0!important;border-radius:4px 14px 6px 16px/12px 5px 14px 6px!important;padding:9px 16px 9px 40px!important;font-family:Georgia,serif!important;font-style:italic;font-size:15px!important;color:#7d3557!important;box-shadow:none!important;background:radial-gradient(120% 90% at 30% 40%,var(--wash) 0%,color-mix(in srgb,var(--wash) 70%,transparent) 55%,transparent 75%),radial-gradient(90% 120% at 80% 60%,var(--wash) 0%,transparent 70%)!important;opacity:.92}",
    ".eleanore-app .categories button::before{content:\"\";position:absolute;left:13px;top:50%;width:20px;height:20px;margin-top:-10px;background:currentColor;-webkit-mask:var(--ico) center/contain no-repeat;mask:var(--ico) center/contain no-repeat}",
    ".eleanore-app .categories button.selected{opacity:1;color:#6b2347!important;font-weight:700;box-shadow:inset 0 -3px 0 color-mix(in srgb,var(--wash) 60%,#b2486d)!important}",
    ".eleanore-app .categories button span{font-style:normal;font-family:system-ui,sans-serif;font-size:11px;opacity:.75}",
    ".eleanore-app .categories button[data-category=\"Tous\"]{--wash:#f6c9d6;--ico:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2011h16v9H4z%20M3%207h18v4H3z%20M12%207v13%20M12%207c-2-4-6-3-5%200%20M12%207c2-4%206-3%205%200%22/%3E%3C/svg%3E\")}",
    ".eleanore-app .categories button[data-category=\"Tonies\"]{--wash:#d8e6cf;--ico:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M9%2018a2.5%202.5%200%201%201-2.5-2.5H9V5l10-2v12%20M19%2015a2.5%202.5%200%201%201-2.5-2.5H19%22/%3E%3C/svg%3E\")}",
    ".eleanore-app .categories button[data-category=\"Livres\"]{--wash:#e3d6f0;--ico:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M3%205c3-1%206-1%209%201v14c-3-2-6-2-9-1z%20M21%205c-3-1-6-1-9%201v14c3-2%206-2%209-1z%22/%3E%3C/svg%3E\")}",
    ".eleanore-app .categories button[data-category=\"Jouets\"]{--wash:#f8e4b0;--ico:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%2013h7v7H4z%20M13%2013h7v7h-7z%20M8.5%204h7v7h-7z%22/%3E%3C/svg%3E\")}",
    ".eleanore-app .categories button[data-category=\"Vêtements\"]{--wash:#f7d0d9;--ico:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M9%203h6l-1%204%204%2013H6l4-13z%20M10%203c0%201.5%204%201.5%204%200%22/%3E%3C/svg%3E\")}",
    ".eleanore-app .categories button[data-category=\"Moments à partager\"]{--wash:#cfe6dc;--ico:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M4%206h16v14H4z%20M4%2010h16%20M8%203v5%20M16%203v5%20M12%2017.5l-2.3-2.2a1.4%201.4%200%200%201%202.3-1.6%201.4%201.4%200%200%201%202.3%201.6z%22/%3E%3C/svg%3E\")}",
    ".eleanore-app .categories button[data-category=\"Autres idées\"]{--wash:#f6d8c6;--ico:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.6%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20d%3D%22M12%203l1.8%205.2L19%2010l-5.2%201.8L12%2017l-1.8-5.2L5%2010l5.2-1.8z%22/%3E%3C/svg%3E\")}",
    ".eleanore-app .sectionhead h2{display:inline-block;position:relative;padding:4px 22px 8px;font-style:italic;color:#7d3557;background:radial-gradient(110% 80% at 50% 55%,#f6cdd9 0%,rgba(246,205,217,.75) 50%,transparent 72%)}",
    ".eleanore-app .sectionhead h2::before,.eleanore-app .sectionhead h2::after{content:\"✦\";color:#e3b54b;font-size:16px;position:absolute;top:50%;margin-top:-12px}.eleanore-app .sectionhead h2::before{left:-10px}.eleanore-app .sectionhead h2::after{right:-10px}",
    ".eleanore-app[data-amb=noel] .sectionhead h2{background:radial-gradient(110% 80% at 50% 55%,#f3d3d6 0%,rgba(243,211,214,.8) 50%,transparent 72%)}",
    ".eleanore-app .card{background:#fffdf8!important;border:0!important;border-radius:14px 18px 15px 20px!important;box-shadow:0 1px 0 #efe2d4,0 10px 26px rgba(120,80,60,.10)!important}",
    ".eleanore-app .cardfooter .quickres{margin-left:6px}.eleanore-app .cardfooter.hasq button[data-open]{background:#fff!important;color:#8b536c!important;border:1px solid #d9bccb!important;margin-left:auto}",
    "@media (max-width:700px){.eleanore-app .cardfooter.hasq{flex-direction:row!important;flex-wrap:wrap;align-items:center;gap:6px}.eleanore-app .cardfooter.hasq .price{flex:0 0 100%!important;width:100%!important}.eleanore-app .cardfooter.hasq button{flex:1 1 0!important;min-width:0!important;width:auto!important;margin:0!important;padding:9px 4px!important;font-size:12px!important}}",
    ".eleanore-app .bnav,.eleanore-app .fbar{display:none}",
    "@media (max-width:700px){" +
    ".eleanore-app header nav #how,.eleanore-app header nav #showFavs,.eleanore-app header nav #myBookings{display:none!important}" +
    ".eleanore-app{padding-bottom:92px}" +
    ".eleanore-app .bnav{display:grid;position:fixed;left:10px;right:10px;bottom:calc(10px + env(safe-area-inset-bottom));z-index:40;grid-template-columns:repeat(4,1fr);background:#fffaf6f2;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border:1px solid #ecdcd6;border-radius:24px;padding:6px 4px;box-shadow:0 8px 24px rgba(90,50,60,.16)}" +
    ".eleanore-app .bnav button{position:relative;background:none!important;border:0!important;box-shadow:none!important;display:flex;flex-direction:column;align-items:center;gap:2px;font:600 11px/1.15 system-ui,-apple-system,sans-serif!important;color:#7c6a72!important;min-height:0!important;margin:0!important;padding:3px 0!important;width:auto!important}" +
    ".eleanore-app .bnav button.on{color:#8b536c!important}.eleanore-app .bnav button.on .bi{background:#f6e3ea}" +
    ".eleanore-app .bnav .bi{width:46px;height:30px;border-radius:15px;display:flex;align-items:center;justify-content:center;font-size:18px;transition:background .15s}" +
    ".eleanore-app .bnav .bnono{background-image:var(--nono)!important;background-size:26px 26px!important;background-repeat:no-repeat!important;background-position:center!important}.eleanore-app .bnav button.on .bnono{background-color:#f6e3ea}" +
    ".eleanore-app .bnav .bc{position:absolute;top:0;left:calc(50% + 10px);background:#b2486d;color:#fff;font-size:10px;min-width:17px;height:17px;border-radius:9px;display:flex;align-items:center;justify-content:center;padding:0 4px}.eleanore-app .bnav .bc[hidden]{display:none}" +
    ".eleanore-app .totop{bottom:96px!important}" +
    ".eleanore-app .finder{display:none}.eleanore-app .fsheet .finder{display:block!important;margin:0!important;box-shadow:none!important;border:0!important;background:none!important}" +
    ".eleanore-app .fbar{display:flex;position:sticky;top:var(--hh,62px);z-index:9;gap:6px;overflow-x:auto;padding:10px 16px;margin:0 -16px 6px;background:color-mix(in srgb,var(--hvbg) 94%,transparent);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);scrollbar-width:none}.eleanore-app .fbar::-webkit-scrollbar{display:none}" +
    ".eleanore-app .fbar button{flex:none;border:1px solid #e3d2cb;background:#fff;border-radius:18px;padding:7px 12px;font:600 12px system-ui,-apple-system,sans-serif;color:#5b3b48;margin:0;white-space:nowrap}" +
    ".eleanore-app .fbar button.main{background:#8b536c;color:#fff;border-color:#8b536c}.eleanore-app .fbar button.on{border-color:#b9cfbe;background:#eef5ef;color:#2f5a43}" +
    ".eleanore-app .fbar .fbn{display:inline-flex;margin-left:6px;background:#fff;color:#8b536c;border-radius:9px;min-width:17px;height:17px;font-size:10px;align-items:center;justify-content:center}.eleanore-app .fbar .fbn[hidden]{display:none}" +
    ".eleanore-app .fsheet{position:fixed;inset:auto 0 0 0;margin:0;width:100%;max-width:none;max-height:82vh;overflow:auto;border:0;border-radius:22px 22px 0 0;background:#fffaf6;padding:10px 16px calc(18px + env(safe-area-inset-bottom));box-shadow:0 -10px 40px rgba(60,30,40,.25)}" +
    ".eleanore-app .fsheet:focus{outline:none}.eleanore-app .fsheet::backdrop{background:rgba(40,20,30,.38)}.eleanore-app .fsheet .grab{width:44px;height:5px;border-radius:3px;background:#ddcbc4;margin:0 auto 10px}" +
    ".eleanore-app .fsheet .fshead{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px}.eleanore-app .fsheet .fshead strong{font:600 18px Georgia,serif}.eleanore-app .fsheet .fsreset{background:none;border:0;color:#8b536c;text-decoration:underline;font-size:13px;padding:4px}" +
    ".eleanore-app .fsheet .fsgo{width:100%;margin-top:14px;padding:13px;border-radius:12px;font-size:15px}" +
    ".eleanore-app .fsheet .budgetrow{display:block}.eleanore-app .fsheet .custombudget{display:flex;align-items:center;gap:10px;margin-top:10px}.eleanore-app .fsheet .custombudget span{display:inline-flex;align-items:center;gap:4px;padding:0;border:0;background:none}.eleanore-app .fsheet .custombudget input{width:90px}" +
    ".eleanore-app #detail .reservationbox{position:sticky;bottom:-1px;z-index:3;box-shadow:0 -10px 24px rgba(90,50,60,.12)}" +
    "}",
    ".eleanore-app input[type=file]{font-size:12px;color:#7c6a72;max-width:100%}.eleanore-app input[type=file]::file-selector-button{border:1px solid #d9bccb;background:#fff;color:#8b536c;border-radius:20px;padding:8px 14px;margin-right:10px;font:inherit;font-size:13px;cursor:pointer}",
    "@media (max-width:480px){.eleanore-app .brand{gap:8px}.eleanore-app .brand>span:last-child{font-size:16px;white-space:nowrap;line-height:1.15}.eleanore-app .brand em{font-size:14px}.eleanore-app .brandmark{font-size:26px}.eleanore-app #myBookings{white-space:nowrap;font-size:12px;padding:7px 10px}html .eleanore-app #myBookings .mrlbl{display:none}html .eleanore-app #myBookings .mrshort{display:inline}}",
    ".eleanore-app #myBookings .mrshort{display:none}",
    ".eleanore-app #myBookings .mrlbl,.eleanore-app #myBookings .mrshort{background:none!important;padding:0!important;margin:0!important;min-width:0!important;border-radius:0!important;color:inherit!important;font-size:inherit!important;height:auto!important;width:auto!important}",
    ".eleanore-app #reserveLive.done{background:#e7efe4;color:#2f5a43;border-color:#cfe0cc}.eleanore-app [data-cancel].sure{background:#a8434c!important;color:#fff!important;border-color:#a8434c!important}",
    "@media (min-width:701px) and (max-width:1199px){html .eleanore-app .hero .heroart{left:44%!important}html .eleanore-app .hero>div:first-child{padding:56px 28px 56px 36px;max-width:40%}}",
    ".eleanore-app{--nono:url(" + JSON.stringify(asset("fav3-classique.webp")) + ");--hvbg:#fcfaf6}",
    ".eleanore-app[data-amb=noel]{--nono:url(" + JSON.stringify(asset("fav3-noel.webp")) + ");--hvbg:#c3dbc8}",
    ".eleanore-app[data-amb=anniv]{--nono:url(" + JSON.stringify(asset("fav3-anniv.webp")) + ");--hvbg:#faf6fd}",
    ".eleanore-app[data-amb=sainte]{--nono:url(" + JSON.stringify(asset("fav3-sainte.webp")) + ");--hvbg:#f4eef9}",
    ".eleanore-app .fav svg.bunny,.eleanore-app #showFavs svg.bunny{visibility:hidden}",
    ".eleanore-app .fav{background:none!important}",
    ".eleanore-app .fav::after{content:'';position:absolute;inset:0;border-radius:50%;background:var(--nono) center/contain no-repeat;filter:grayscale(.55) opacity(.85);box-shadow:0 2px 6px rgba(90,50,60,.15);transition:transform .15s,filter .15s}",
    ".eleanore-app .fav.active::after{filter:none;transform:scale(1.14);box-shadow:0 0 0 2px #fff,0 4px 10px rgba(90,50,60,.3)}",
    ".eleanore-app #showFavs.favtop{position:relative}.eleanore-app #showFavs.favtop::after{content:'';position:absolute;left:3px;top:50%;width:28px;height:28px;margin-top:-14px;border-radius:50%;background:var(--nono) center/contain no-repeat}",
    /* Accueil « fenêtre ouverte » */
    ".eleanore-app .hero{grid-template-columns:1fr;max-width:none;min-height:560px;padding:0;overflow:hidden;position:relative}",
    ".eleanore-app .hero>div:first-child{z-index:2;padding:70px 56px;max-width:520px;box-sizing:content-box;margin-left:max(0px,calc((100% - 1260px)/2))}",
    ".eleanore-app .hero .heroart{position:absolute!important;inset:0;z-index:0!important;display:block!important}",
    ".eleanore-app .hero .heroart img{width:100%;height:100%;aspect-ratio:auto;object-fit:cover;object-position:70% 50%;border-radius:0;box-shadow:none!important}",
    ".eleanore-app .hero .heroart::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,var(--hvbg) 0%,var(--hvbg) 30%,color-mix(in srgb,var(--hvbg) 70%,transparent) 44%,transparent 62%)}",
    ".eleanore-app .hero .artnote{display:none}",
    "@media (min-width:701px){.eleanore-app .hero .heroart{left:26%!important}.eleanore-app .hero .heroart::after{background:linear-gradient(90deg,var(--hvbg) 0%,color-mix(in srgb,var(--hvbg) 60%,transparent) 12%,transparent 30%)}}",
    "@media (min-width:701px){.eleanore-app[data-amb=noel] .hero .heroart::after,.eleanore-app[data-amb=anniv] .hero .heroart::after,.eleanore-app[data-amb=sainte] .hero .heroart::after{background:linear-gradient(90deg,var(--hvbg) 0%,color-mix(in srgb,var(--hvbg) 88%,transparent) 14%,color-mix(in srgb,var(--hvbg) 45%,transparent) 28%,transparent 44%)}}",
    ".eleanore-app .hero::before{z-index:1}",
    "@media (max-width:700px){.eleanore-app .hero{min-height:0;display:flex;flex-direction:column-reverse}.eleanore-app .hero .heroart{position:relative!important;height:280px}.eleanore-app .hero .heroart::after{background:linear-gradient(180deg,transparent 55%,var(--hvbg) 100%)}.eleanore-app .hero>div:first-child{padding:0 20px 26px;margin:0}.eleanore-app .hero .reassurance{display:none}}",
    "html body .eleanore-app #detail .reservationbox{position:relative;background:#fffaf3;border:1px solid #eadccf;border-radius:18px 14px 20px 15px;padding:18px;box-shadow:0 8px 24px rgba(105,70,55,.11)}html body .eleanore-app #detail .reservationbox::before{content:'';position:absolute;left:12px;right:12px;top:-5px;height:7px;background:radial-gradient(circle at 5px 7px,#fffaf3 5px,transparent 5.5px) 0 0/12px 7px repeat-x;pointer-events:none}html body .eleanore-app #detail .reservationbox>button{min-height:44px}html body .eleanore-app #detail #reservationResult:not(:empty){margin:10px 0 0;padding:9px 11px;border-radius:10px;background:#f5ecf0;color:#7d3557;font-size:12px;font-weight:600}html body .eleanore-app #detail #reserveLive.done{background:#e4efe1!important;color:#355f3b!important;border:1px solid #b9d0b6!important;border-radius:12px!important;box-shadow:none!important;filter:none!important}html body .eleanore-app #detail .confimg{width:118px;margin:0 auto 4px}",
    "@media(max-width:700px){html body .eleanore-app #detail .reservationbox{position:sticky;bottom:-1px;z-index:5;margin:14px -14px -14px;padding:16px 18px calc(18px + env(safe-area-inset-bottom));border-radius:20px 20px 0 0;box-shadow:0 -12px 28px rgba(90,50,60,.15)}html body .eleanore-app #detail .reservationbox>button,html body .eleanore-app #detail #reserveLive,html body .eleanore-app #detail #reserveFake{width:100%;min-height:48px}}",
    ".eleanore-app .invdlg{width:min(940px,calc(100vw - 48px));max-width:940px}.eleanore-app .invintro{margin:2px 0 16px;color:#765f69;font-size:13px}.eleanore-app .invstep{background:#fffdf8;border:1px solid #eadfd8;border-radius:16px;margin:0;padding:16px}.eleanore-app .invrequired{background:linear-gradient(135deg,#fffdf8,#fbf2f6);border-color:#e5bdcc}.eleanore-app .invextras{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;margin-top:14px}",
    ".eleanore-app .invstep h3{font-size:15px;margin:0 0 6px;display:flex;align-items:center;gap:8px;flex-wrap:wrap}.eleanore-app .invstep h3>span{width:28px;height:28px;border-radius:50%;background:#8b536c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center;flex:none}.eleanore-app .ibadge{margin-left:auto;border-radius:999px;padding:4px 8px;font:700 9px/1 system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase}.eleanore-app .ibadge.required{background:#b03a62;color:#fff}.eleanore-app .ibadge.optional{background:#eee8f4;color:#6f5687}",
    ".eleanore-app .invstep textarea{width:100%;box-sizing:border-box;border:1px solid #e0d3cc;border-radius:10px;padding:10px;font:inherit;font-size:13px;margin:6px 0}",
    ".eleanore-app .invbtns{display:flex;gap:8px;flex-wrap:wrap}.eleanore-app .invbtns button{border:1px solid #d9bccb;background:#fff;color:#8b536c;border-radius:20px;padding:8px 14px;font-size:13px}",
    ".eleanore-app #invCanvas{width:min(100%,230px);height:auto;display:block;margin:8px auto;border-radius:8px}.eleanore-app .invok{color:#2f5a43;font-size:13px;margin:4px 0}.eleanore-app .invko{color:#a8434c;font-size:13px;margin:4px 0}.eleanore-app .invaccess{display:inline-flex;align-items:center;min-height:28px;margin:10px 0 2px;padding:4px 10px;border-radius:999px;background:#f2ece8;color:#765f69;font-size:11px;font-weight:700}.eleanore-app .invaccess.pending{background:#f8efd8;color:#8a641c}.eleanore-app .invaccess.ok{background:#e5f0e1;color:#35613c}.eleanore-app .invaccess.ko{background:#f7e2e3;color:#943b45}.eleanore-app .invlock{margin:14px 2px 0;padding:10px 12px;border-radius:12px;background:#f2edf5;color:#695773;font-size:11px;line-height:1.45}",
    "@media(max-width:700px){.eleanore-app .invdlg{width:calc(100vw - 24px);max-width:none;padding-left:14px!important;padding-right:14px!important}.eleanore-app .invextras{grid-template-columns:1fr;gap:12px}.eleanore-app .invstep{padding:13px}.eleanore-app .invstep h3{font-size:14px}.eleanore-app .invstep h3>span{width:26px;height:26px}.eleanore-app .ibadge{margin-left:0}.eleanore-app #invGo{width:100%;min-height:44px}.eleanore-app .invbtns button{min-height:44px;flex:1}.eleanore-app #invCanvas{width:min(100%,260px)}}",
    ".eleanore-app .cartedlg{max-width:640px}.eleanore-app #carteCanvas{width:100%;height:auto;border-radius:10px;margin-top:10px;display:block}",
    ".eleanore-app .occs{display:flex;gap:6px;margin-top:12px;flex-wrap:wrap}.eleanore-app .occs button{border:1px solid #d9bccb;background:#fff;color:#8b536c;border-radius:20px;padding:7px 12px;font-size:12px}.eleanore-app .occs button.selected{background:#8b536c;color:#fff;border-color:#8b536c}",
    "@keyframes ambtw{0%,100%{opacity:1}50%{opacity:.45}}",
    ".eleanore-app .ambopt{display:flex;gap:12px;align-items:center;width:100%;text-align:left;background:#fff;border:1px solid #e6dad4;border-radius:12px;padding:11px 12px;margin-top:8px}",
    ".eleanore-app .ambopt.on{border-color:#8b536c;box-shadow:0 0 0 2px #8b536c33}",
    ".eleanore-app .ambsw{display:flex;flex:none}.eleanore-app .ambsw i{width:20px;height:34px;display:block}.eleanore-app .ambsw i:first-child{border-radius:8px 0 0 8px}.eleanore-app .ambsw i:last-child{border-radius:0 8px 8px 0}",
    ".eleanore-app .ambtx b{display:block;font-size:13px}.eleanore-app .ambtx small{display:block;font-size:11px;color:#7c6a72;margin-top:2px}",
    ".eleanore-app .hero{position:relative}.eleanore-app .hero>*{position:relative;z-index:1}.eleanore-app .card{position:relative}",

    /* Jardin royal de Sainte-Eléanore */
    ".eleanore-app[data-amb=sainte]{background:#eee5f5}",
    ".eleanore-app[data-amb=sainte] header{background:#f8f2fbf2;border-bottom-color:#d7c5e4}",
    ".eleanore-app[data-amb=sainte] header::after{content:'';position:absolute;left:0;right:0;bottom:-10px;height:12px;pointer-events:none;background:radial-gradient(circle at 50% 50%,#d8b65c 2px,#0000 2.8px) 0 0/34px 12px repeat-x,linear-gradient(#b99bca,#b99bca) 0 5px/100% 1px no-repeat}",
    ".eleanore-app[data-amb=sainte] .hero h1 em,.eleanore-app[data-amb=sainte] .brand em,.eleanore-app[data-amb=sainte] .brandmark,.eleanore-app[data-amb=sainte] .eyebrow{color:#76518f}",
    "html body .eleanore-app[data-amb=sainte] .primary,html body .eleanore-app[data-amb=sainte] .budgets button.selected,html body .eleanore-app[data-amb=sainte] .cardfooter button,html body .eleanore-app[data-amb=sainte] #reserveLive{background:radial-gradient(60% 90% at 20% 15%,rgba(255,255,255,.26),transparent 60%),#76518f!important;border-color:#76518f!important}",
    ".eleanore-app[data-amb=sainte] .card{border-color:#dfd0e9}.eleanore-app[data-amb=sainte] .sectionhead h2{color:#67437f;background:radial-gradient(110% 80% at 50% 55%,#dfd0ec 0%,rgba(223,208,236,.76) 50%,transparent 72%)}",

    /* Noël enchanté */
    ".eleanore-app[data-amb=noel]{background:#c3dbc8}",
    ".eleanore-app[data-amb=noel] header{background:#dbe9ddf2;border-bottom-color:#a9c6b0}",
    ".eleanore-app[data-amb=noel] header::after{content:'';position:absolute;left:0;right:0;bottom:-12px;height:16px;pointer-events:none;background:radial-gradient(circle at 50% 70%,#e3c27a 4px,#0000 4.6px) 0 0/42px 16px repeat-x,radial-gradient(circle at 50% 70%,#c0424e 4px,#0000 4.6px) 14px 0/42px 16px repeat-x,radial-gradient(circle at 50% 70%,#4e8a5f 4px,#0000 4.6px) 28px 0/42px 16px repeat-x,linear-gradient(#5b6b55,#5b6b55) 0 6px/100% 1px no-repeat;animation:ambtw 2.4s ease-in-out infinite}",
    ".eleanore-app[data-amb=noel] .hero h1 em,.eleanore-app[data-amb=noel] .brand em,.eleanore-app[data-amb=noel] .brandmark,.eleanore-app[data-amb=noel] .eyebrow{color:#a8434c}",
    ".eleanore-app[data-amb=noel] .primary,.eleanore-app[data-amb=noel] .budgets button.selected,.eleanore-app[data-amb=noel] .cardfooter button{background:#2f5a43;border-color:#2f5a43}",
    ".eleanore-app[data-amb=noel] .card{border-color:#e3dccd}",
    ".eleanore-app[data-amb=noel] .card::before{content:'';display:block;height:13px;background:radial-gradient(circle at 50% 65%,#e3c27a 3px,#0000 3.6px) 0 0/30px 13px repeat-x,radial-gradient(circle at 50% 65%,#c0424e 3px,#0000 3.6px) 10px 0/30px 13px repeat-x,radial-gradient(circle at 50% 65%,#4e8a5f 3px,#0000 3.6px) 20px 0/30px 13px repeat-x,linear-gradient(#8a9a84,#8a9a84) 0 4px/100% 1px no-repeat}",
    ".eleanore-app[data-amb=noel] .hero::before{content:'';position:absolute;inset:8px 0 auto auto;width:38%;height:55%;pointer-events:none;opacity:.9;background:radial-gradient(circle,#d8e2e6 3px,#0000 3.5px) 0 0/70px 64px,radial-gradient(circle,#e4ebee 2px,#0000 2.5px) 30px 34px/90px 80px,radial-gradient(circle,#d0dbe0 1.6px,#0000 2px) 52px 12px/54px 58px}",
    ".eleanore-app[data-amb=noel] .heroart img{box-shadow:0 0 0 6px #fff,0 0 0 8px #e3c27a}",

    /* Anniversaire pastel */
    ".eleanore-app[data-amb=anniv]{background:#faf6fd}",
    ".eleanore-app[data-amb=anniv] header{background:#fcf9fef2;border-bottom-color:#e8dff3}",
    ".eleanore-app[data-amb=anniv] header::after{content:'';position:absolute;left:0;right:0;bottom:-15px;height:16px;pointer-events:none;background:conic-gradient(from 135deg at 50% 0,#f6b8c9 90deg,#0000 0) 0 0/60px 14px repeat-x,conic-gradient(from 135deg at 50% 0,#c9b5e8 90deg,#0000 0) 20px 0/60px 14px repeat-x,conic-gradient(from 135deg at 50% 0,#f6d27a 90deg,#0000 0) 40px 0/60px 14px repeat-x}",
    ".eleanore-app[data-amb=anniv] .hero h1 em,.eleanore-app[data-amb=anniv] .brand em,.eleanore-app[data-amb=anniv] .brandmark,.eleanore-app[data-amb=anniv] .eyebrow{color:#7a5bb0}",
    ".eleanore-app[data-amb=anniv] .primary,.eleanore-app[data-amb=anniv] .budgets button.selected,.eleanore-app[data-amb=anniv] .cardfooter button{background:#7a5bb0;border-color:#7a5bb0}",
    ".eleanore-app[data-amb=anniv] .card{border-color:#e6dcf2}",
    ".eleanore-app[data-amb=anniv] .card::before{content:'';display:block;height:11px;background:conic-gradient(from 135deg at 50% 0,#f6b8c9 90deg,#0000 0) 0 0/36px 11px repeat-x,conic-gradient(from 135deg at 50% 0,#c9b5e8 90deg,#0000 0) 12px 0/36px 11px repeat-x,conic-gradient(from 135deg at 50% 0,#f6d27a 90deg,#0000 0) 24px 0/36px 11px repeat-x}",
    ".eleanore-app[data-amb=anniv] .hero::before{content:'';position:absolute;inset:8px 0 auto auto;width:38%;height:55%;pointer-events:none;opacity:.75;background:radial-gradient(circle,#f6b8c9 3.5px,#0000 4px) 10px 20px/86px 70px,radial-gradient(circle,#c9b5e8 3px,#0000 3.5px) 50px 8px/74px 92px,radial-gradient(circle,#f6d27a 3px,#0000 3.5px) 26px 52px/98px 64px,radial-gradient(circle,#a9dcc9 2.5px,#0000 3px) 64px 40px/60px 80px}",

    ".eleanore-app .shopline{font-size:11px!important;color:#7a6470!important}.eleanore-app .shopline a{color:#8b536c;text-decoration:underline}",
    ".eleanore-app .tutovid{display:block;width:100%;max-height:62vh;border-radius:14px;background:#2f2329;margin:6px 0 4px}",
    ".eleanore-app .tutochap{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 14px}",
    ".eleanore-app .tutochap button{min-height:36px;padding:6px 12px;border-radius:999px;border:1px solid #b03a62;background:#fff;color:#b03a62;font:600 13px/1.1 system-ui,sans-serif;cursor:pointer}",
    ".eleanore-app .tutochap button.on{background:linear-gradient(180deg,#ca4674,var(--v-accent-dark,#8f2f57));color:#fff;border-color:transparent}",
    ".eleanore-app .gtabs{display:flex;gap:6px;margin:-6px 0 14px;flex-wrap:wrap}.eleanore-app .gtabs button{border:1px solid #d9bccb;background:#fff;color:#8b536c;border-radius:20px;padding:7px 13px;font-size:12px}.eleanore-app .gtabs button[aria-selected=true]{background:#8b536c;color:#fff;border-color:#8b536c}",
    ".eleanore-app .welcome{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:#fbe9ee;border:1px solid #f1cdd8;color:#7a3f58;border-radius:12px;padding:11px 14px;margin:0 0 16px;font-size:13px}",
    ".eleanore-app .wbtns{display:flex;gap:6px;align-items:center}.eleanore-app .welcome [data-wgo]{border:0;background:#8b536c;color:#fff;border-radius:20px;padding:7px 13px;font-size:12px}.eleanore-app .welcome [data-wx]{border:0;background:none;font-size:20px;color:#8b536c;width:32px;height:32px}",
    ".eleanore-app .padmin{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.eleanore-app .reservationbox .padmin button{width:auto;background:#fff;border:1px solid #d9bccb;color:#8b536c;border-radius:8px;padding:8px 12px;font-size:12px}",
    ".eleanore-app .surprise{background:#f6eff8;border-radius:10px;padding:12px 14px;margin-bottom:12px}.eleanore-app .surprise p{font-size:12px;color:#6a557a;margin:5px 0}.eleanore-app .surprise button{border:0;background:none;color:#8b536c;text-decoration:underline;font-size:11px;padding:4px 0}",
    ".eleanore-app .nowbox{background:#f0f6ec;border-radius:10px;padding:12px 14px;margin-bottom:12px}.eleanore-app .nowbox p{font-size:12px;color:#5c6b54;margin:4px 0 8px}",
    ".eleanore-app .nowrow{display:flex;justify-content:space-between;gap:10px;align-items:center;font-size:12px;padding:5px 0;border-top:1px solid #dfe9d8}.eleanore-app .nowrow button{border:1px solid #9fb596;background:#fff;border-radius:20px;padding:5px 10px;font-size:11px;color:#3f6b33}",
    "@media(max-width:700px){.eleanore-app .frow{grid-template-columns:1fr}.eleanore-app .fiche dl{grid-template-columns:1fr 1fr}.eleanore-app .parentbar .pbtns button{font-size:11px;padding:7px 10px}}",
    /* Kit DA : variables par thème */
    [["classique", "html body .eleanore-app"], ["noel", "html body .eleanore-app[data-amb=noel]"], ["anniv", "html body .eleanore-app[data-amb=anniv]"], ["sainte", "html body .eleanore-app[data-amb=sainte]"]].map(function (r) {
      var u = function (n) { return "url(" + JSON.stringify(asset(n + "-" + r[0] + ".webp")) + ")"; };
      return r[1] + "{--kSep:" + u("sep") + ";--kFoot:" + u("footer") + ";--kStD:" + u("st-dispo") + ";--kStR:" + u("st-reserve") + ";--kStC:" + u("st-recu") + ";--kOff:" + u("act-offrir") + "}";
    }).join(""),
    /* Accueil portrait sur téléphone */
    "@media (max-width:700px){html body .eleanore-app .hero.portrait:not([hidden]),html body .eleanore-app[data-amb] .hero.portrait:not([hidden]){display:grid!important;grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto 1fr auto auto auto;padding:0!important;aspect-ratio:auto!important;min-height:0!important;max-height:none!important;overflow:hidden}" +
    "html body .eleanore-app .hero.portrait>div:first-child{display:contents!important}" +
    "html body .eleanore-app .hero.portrait .heroart{grid-area:1/1/4/2;position:relative!important;inset:auto!important;left:auto!important;aspect-ratio:4/5!important;height:auto!important;z-index:0!important}" +
    "html body .eleanore-app .hero.portrait .heroart img{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover!important;object-position:50% 100%!important;border-radius:0!important}" +
    "html body .eleanore-app .hero.portrait .heroart::after{display:none!important}" +
    "html body .eleanore-app .hero.portrait .eyebrow{grid-area:1/1;z-index:1;margin:0!important;padding:30px 22px 8px!important}" +
    "html body .eleanore-app .hero.portrait h1{grid-area:2/1;z-index:1;margin:0!important;padding:0 22px!important;font-size:34px!important;text-shadow:0 1px 0 rgba(255,250,242,.8)}" +
    "html body .eleanore-app .hero.portrait .intro{grid-row:4;margin:0!important;padding:16px 22px 0!important;max-width:none!important}" +
    "html body .eleanore-app .hero.portrait .primary{grid-row:5;justify-self:start;margin:14px 22px 24px!important}" +
    "html body .eleanore-app .hero.portrait .reassurance{grid-row:6;margin:0 22px 18px!important}}",
    /* Séparateurs et pied de page */
    "html body .eleanore-app #bookings h2::after,html body .eleanore-app #dashDlg h2::after,html body .eleanore-app #help h2::after{content:\"\";display:block;width:min(320px,82%);aspect-ratio:900/127;background:var(--kSep) left center/contain no-repeat;margin-top:10px}",
    "html body .eleanore-app #bookings h2::after,html body .eleanore-app #dashDlg h2::after,html body .eleanore-app #help h2::after{width:min(230px,70%);margin-top:8px}",
    "html body .eleanore-app footer{flex-wrap:wrap}html body .eleanore-app footer::before{content:\"\";display:block;flex:0 0 100%;height:clamp(84px,15vw,150px);background:var(--kFoot) center bottom/contain no-repeat;margin-bottom:4px}",
    /* États vides, confirmation, envies */
    "html body .eleanore-app .empty img.emptyimg,html body .eleanore-app img.emptyimg{display:block;width:80%;max-width:320px;height:auto;border-radius:16px;margin:0 auto 16px}html body .eleanore-app img.emptyimg.small{max-width:200px;margin-top:6px}",
    "html body .eleanore-app .confimg{display:block;width:140px;height:auto;margin:-4px auto 8px}",
    "html body .eleanore-app .prioimg{height:13px;width:auto;vertical-align:-2px;margin-right:4px}html body .eleanore-app .detail .prioimg{height:16px;vertical-align:-3px}",
    /* Pictogrammes de statut et d'action */
    "html body .eleanore-app .statepill:not(:empty)::before,html body .eleanore-app [data-ks]::before{content:\"\";display:inline-block;width:14px;height:14px;margin-right:4px;vertical-align:-3px;background:var(--kStD) center/contain no-repeat}",
    "html body .eleanore-app .statepill.reserved::before,html body .eleanore-app [data-ks=reserve]::before{background-image:var(--kStR)}html body .eleanore-app [data-ks=recu]::before{background-image:var(--kStC)}html body .eleanore-app [data-ks=offrir]::before{background-image:var(--kOff)}",
    "html body .eleanore-app .kicon{width:1.4em;height:1.4em;object-fit:contain;vertical-align:-.38em;margin-right:6px;flex:none;display:inline-block}html body .eleanore-app button.kib{display:inline-flex;align-items:center;justify-content:center}"
  ].join("");
  root.appendChild(css);

  /* ---------- Liaisons ---------- */
  q("#motText").addEventListener("input", updateMotCount);
  q("#motRec").onclick = startRec;
  q("#motVidBtn").onclick = function () { q("#motVid").click(); };
  q("#motVid").onchange = function () {
    var input = this, f = input.files && input.files[0]; if (!f) return;
    var check = ++mot.mediaCheck, save = q("#motSave"), msg = q("#motMsg");
    mot.video = null; motPreview();
    if (f.size > MAX_VIDEO) { input.value = ""; msg.textContent = "Cette vidéo est trop lourde (" + mb(f.size) + "). La limite est de 100 Mo."; return; }
    save.disabled = true; msg.textContent = "Vérification de la vidéo…";
    mediaDuration(f, "video").then(function (seconds) {
      if (check !== mot.mediaCheck) return;
      if (seconds > MAX_VIDEO_SECONDS + 0.5) {
        input.value = ""; msg.textContent = "Cette vidéo dure plus de 3 minutes. Choisissez une vidéo plus courte."; return;
      }
      mot.video = f; msg.textContent = ""; motPreview();
    }, function () {
      if (check !== mot.mediaCheck) return;
      input.value = ""; msg.textContent = "La durée de cette vidéo n’a pas pu être vérifiée. Essayez un autre fichier.";
    }).then(function () { if (check === mot.mediaCheck) save.disabled = false; });
  };
  q("#motAud").onchange = function () {
    var input = this, f = input.files && input.files[0]; if (!f) return;
    var check = ++mot.mediaCheck, save = q("#motSave"), msg = q("#motMsg");
    mot.audio = null; motPreview(); save.disabled = true; msg.textContent = "Vérification du message vocal…";
    mediaDuration(f, "audio").then(function (seconds) {
      if (check !== mot.mediaCheck) return;
      if (seconds > MAX_AUDIO_SECONDS + 0.5) {
        input.value = ""; msg.textContent = "Ce message vocal dure plus de 5 minutes. Choisissez un fichier plus court."; return;
      }
      mot.audio = { blob: f, url: URL.createObjectURL(f) }; mot.audioExt = (f.name.split(".").pop() || "m4a").toLowerCase().replace(/[^a-z0-9]/g, "") || "m4a";
      msg.textContent = ""; motPreview();
    }, function () {
      if (check !== mot.mediaCheck) return;
      input.value = ""; msg.textContent = "La durée de ce message vocal n’a pas pu être vérifiée. Essayez un autre fichier.";
    }).then(function () { if (check === mot.mediaCheck) save.disabled = false; });
  };
  q("#motSave").onclick = saveMot;
  q("#motDlg").addEventListener("close", stopRec);
  q("#ficheSave").onclick = saveFiche;
  q("#momSave").onclick = saveMoment;
  q("#ambSave").onclick = saveAmb;
  qa("#invDlg [data-iocc]").forEach(function (b) { b.onclick = function () { setInvOcc(b.dataset.iocc); }; });
  q("#invGo").onclick = sendInvites; q("#invShare").onclick = shareInvText; q("#invCopy").onclick = copyInvText; q("#invDl").onclick = dlInvCard;
  var pi = q("#pInv"); pi && (pi.onclick = openInvite);
  var pl = q("#pLink"); pl && (pl.onclick = openLinks);
  q("#linkGo").onclick = createDrafts; q("#linkCopy").onclick = copyAsk;
  q("#carteSend").onclick = sendCarte;
  ["#carteText", "#carteSign"].forEach(function (sel) { q(sel).addEventListener("input", function () { clearTimeout(carte.t); carte.t = setTimeout(redrawCarte, 250); }); });
  qa("#carteDlg [data-occ]").forEach(function (b) { b.onclick = function () { carte.occ = b.dataset.occ; qa("#carteDlg [data-occ]").forEach(function (x) { x.classList.toggle("selected", x === b); }); redrawCarte(); }; });
  q("#cartePhoto").onchange = function () {
    var f = this.files && this.files[0]; if (!f) return;
    var im = new Image(); im.onload = function () { carte.photo = im; redrawCarte(); }; im.src = URL.createObjectURL(f);
  };
  q("#ambDlg").addEventListener("close", function () { if (st.ambPreview && st.ambPreview !== st.amb) toast("Aperçu actif sur votre écran seulement. Rechargez la page pour revenir à l’ambiance en ligne."); });
  var pa = q("#pAmb"); pa && (pa.onclick = openAmb);
  var pd = q("#pDash"), pf = q("#pFiche"), pm = q("#pMoment");
  pd && (pd.onclick = openDash); pf && (pf.onclick = openFiche); pm && (pm.onclick = function () { openMoment(null); });

  /* ---------- Direction artistique v1.24 : maquettes validées ---------- */
  function v124Copy() {
    var k = root.dataset.amb || "classique";
    var copy = {
      classique: { eye: "LES PETITS BONHEURS, TOUTE L’ANNÉE", a: "Un petit cadeau,", b: "un grand sourire.", intro: "Des histoires à écouter, des découvertes à partager et de jolies idées pour grandir." },
      noel: { eye: "NOËL AU JARDIN", a: "Un petit cadeau,", b: "un grand sourire.", intro: "Des envies choisies avec tendresse pour un Noël plein de lumière." },
      anniv: { eye: "SON ANNIVERSAIRE AU JARDIN", a: "Aujourd’hui,", b: "son jardin est en fête.", intro: "Des idées joyeuses, des couleurs pastel et de beaux souvenirs à partager." },
      sainte: { eye: "25 JUIN · SAINTE-ELÉANORE", a: "Aujourd’hui,", b: "son jardin devient royal.", intro: "Le jardin d’Eléanore se pare de lavande, de fleurs et de petites couronnes." }
    }[k] || null;
    if (!copy) return;
    var hero = q(".hero"), eye = hero && q(".eyebrow", hero), h1 = hero && q("h1", hero), intro = hero && q(".intro", hero), cta = hero && q(".primary", hero);
    if (eye) eye.textContent = copy.eye;
    if (h1) h1.innerHTML = '<span>' + copy.a + '</span><em>' + copy.b + '</em>';
    if (intro) intro.textContent = copy.intro;
    if (cta) cta.innerHTML = '<span aria-hidden="true">🎁</span><span>Trouver une idée</span>';
    var ban = q("#invDlg .invban");
    if (ban) { ban.src = asset(invBanner()); ban.classList.toggle("invban-sainte", thm() === "sainte"); }
  }

  function v124Structure() {
    root.classList.add("v124");
    var finder = q(".finder"), cats = q(".categories"), fbar = q(".fbar");
    if (finder && cats && finder.parentNode) finder.parentNode.insertBefore(cats, fbar || finder);

    if (cats && !cats.parentNode.classList.contains("catrail")) {
      var rail = document.createElement("div"); rail.className = "catrail rail-start";
      cats.parentNode.insertBefore(rail, cats); rail.appendChild(cats);
      var hint = document.createElement("div"); hint.className = "cat-scroll-hint";
      hint.innerHTML = '<span aria-hidden="true">↔</span> Faites glisser pour voir toutes les catégories';
      rail.appendChild(hint);
      var syncRail = function () {
        rail.classList.toggle("rail-start", cats.scrollLeft <= 2);
        rail.classList.toggle("rail-end", cats.scrollLeft + cats.clientWidth >= cats.scrollWidth - 2);
      };
      cats.addEventListener("scroll", syncRail, { passive: true });
      window.addEventListener("resize", syncRail, { passive: true });
      setTimeout(syncRail, 0);
    }

    if (fbar) {
      var main = q(".main", fbar);
      if (main) main.innerHTML = '<span class="filterstar" aria-hidden="true">✦</span><span>Votre budget</span><span class="fbn" hidden></span><span class="filterchev" aria-hidden="true">⌄</span>';
      if (!q(".msearch")) {
        var ms = document.createElement("label"); ms.className = "msearch";
        ms.innerHTML = '<span aria-hidden="true">⌕</span><input type="search" aria-label="Rechercher une idée" placeholder="Une histoire, un personnage…">';
        fbar.parentNode.insertBefore(ms, fbar.nextSibling);
        var mi = q("input", ms), si = q("#search");
        if (mi && si) {
          mi.value = si.value || "";
          mi.addEventListener("input", function () { si.value = mi.value; si.dispatchEvent(new Event("input", { bubbles: true })); });
          si.addEventListener("input", function () { if (mi.value !== si.value) mi.value = si.value; });
        }
      }
    }
    v124Copy();
  }

  function v124Parent(adm) {
    var nav = q("header nav"), pb = q("#parentbar"); if (!nav || !pb) return;
    var b = q("#parentToggle");
    if (!b) {
      b = document.createElement("button"); b.id = "parentToggle"; b.type = "button"; b.setAttribute("aria-controls", "parentbar");
      b.innerHTML = '<span aria-hidden="true">⚙</span><em>Espace parents</em>';
      b.setAttribute("aria-label", "Ouvrir l’espace parents"); b.title = "Espace parents";
      nav.appendChild(b);
      b.onclick = function () {
        var on = !root.classList.contains("parentopen"); root.classList.toggle("parentopen", on); b.setAttribute("aria-expanded", String(on));
      };
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && root.classList.contains("parentopen")) { root.classList.remove("parentopen"); b.setAttribute("aria-expanded", "false"); } });
    }
    if (!q(".pbclose", pb)) {
      var x = document.createElement("button"); x.type = "button"; x.className = "pbclose"; x.setAttribute("aria-label", "Fermer l’espace parents"); x.innerHTML = "×";
      x.onclick = function () { root.classList.remove("parentopen"); b.setAttribute("aria-expanded", "false"); b.focus && b.focus({ preventScroll: true }); };
      pb.insertBefore(x, pb.firstChild);
      // sur téléphone, le panneau se referme dès qu'une action est choisie
      pb.addEventListener("click", function (e) {
        var t = e.target.closest && e.target.closest("button"); if (!t || t === x || !window.matchMedia("(max-width:700px)").matches) return;
        setTimeout(function () { root.classList.remove("parentopen"); b.setAttribute("aria-expanded", "false"); }, 0);
      });
    }
    root.classList.toggle("is-admin", !!adm);
    b.hidden = !adm; b.setAttribute("aria-expanded", String(root.classList.contains("parentopen")));
    if (!adm) root.classList.remove("parentopen");
  }

  var oldAdminV124 = X.admin;
  X.admin = function (adm) { oldAdminV124(adm); setTimeout(function () { v124Parent(!!adm); }, 0); };
  v124Structure();
  new MutationObserver(function (ms) { ms.forEach(function (m) { if (m.attributeName === "data-amb") v124Copy(); }); }).observe(root, { attributes: true, attributeFilter: ["data-amb"] });

  var cssV124 = document.createElement("style");
  cssV124.id = "eleanore-v124";
  cssV124.textContent = `
    html body .eleanore-app.v124{
      --v-paper:#fffaf2;--v-paper2:#fdf1e4;--v-ink:#5f253f;--v-accent:#b03a62;--v-accent-dark:#912b4e;--v-sage:#e8f0df;--v-sage-ink:#48623f;
      --v-corner:url("${asset("corner-classique.webp")}");--v-nono:url("${asset("fav3-classique.webp")}");
      --v-head-a:url("${asset("deco-classique-0.webp")}");--v-head-b:url("${asset("deco-classique-2.webp")}");
      min-height:100vh;color:#3f3036;background-color:var(--v-paper2)!important;
      background-image:radial-gradient(circle at 6% 13%,rgba(246,207,219,.28),transparent 18%),radial-gradient(circle at 95% 54%,rgba(218,229,202,.30),transparent 19%),repeating-linear-gradient(0deg,rgba(134,91,66,.018) 0 1px,transparent 1px 4px)!important;
      overflow-x:clip;font-family:"Segoe UI",Arial,sans-serif;
    }
    html body .eleanore-app.v124[data-amb=noel]{--v-ink:#7e2f42;--v-corner:url("${asset("corner-noel.webp")}");--v-nono:url("${asset("fav3-noel.webp")}");--v-head-a:url("${asset("deco-noel-0.webp")}");--v-head-b:url("${asset("deco-noel-5.webp")}");background-color:#fff8ee!important;background-image:radial-gradient(circle at 4% 15%,rgba(198,220,205,.26),transparent 19%),radial-gradient(circle at 96% 45%,rgba(196,53,64,.12),transparent 20%),repeating-linear-gradient(0deg,rgba(110,80,60,.018) 0 1px,transparent 1px 4px)!important}
    html body .eleanore-app.v124[data-amb=anniv]{--v-ink:#75518f;--v-corner:url("${asset("corner-anniv.webp")}");--v-nono:url("${asset("fav3-anniv.webp")}");--v-head-a:url("${asset("deco-anniv-2.webp")}");--v-head-b:url("${asset("deco-anniv-5.webp")}");background-color:#fff8f1!important;background-image:radial-gradient(circle at 5% 13%,rgba(201,181,232,.24),transparent 19%),radial-gradient(circle at 96% 48%,rgba(246,184,201,.24),transparent 21%),repeating-linear-gradient(0deg,rgba(110,80,60,.018) 0 1px,transparent 1px 4px)!important}
    html body .eleanore-app.v124[data-amb=sainte]{--v-ink:#6f4c88;--v-corner:url("${asset("corner-sainte.webp")}");--v-nono:url("${asset("fav3-sainte.webp")}");--v-head-a:url("${asset("deco-sainte-1.webp")}");--v-head-b:url("${asset("deco-sainte-0.webp")}");background-color:#fbf5fb!important;background-image:radial-gradient(circle at 4% 14%,rgba(171,139,198,.22),transparent 20%),radial-gradient(circle at 96% 51%,rgba(216,182,92,.14),transparent 18%),repeating-linear-gradient(0deg,rgba(110,80,60,.018) 0 1px,transparent 1px 4px)!important}

    html body .eleanore-app.v124 header{height:64px;box-sizing:border-box;padding:7px clamp(18px,4vw,70px)!important;gap:24px;background:rgba(255,250,244,.96)!important;border:0!important;border-bottom:1px solid rgba(176,58,98,.12)!important;box-shadow:0 2px 14px rgba(95,55,52,.06);backdrop-filter:blur(12px);position:sticky;top:0;z-index:30}
    html body .eleanore-app.v124 header::after{content:none!important}
    html body .eleanore-app.v124 .brand{position:relative;gap:0!important;color:var(--v-ink);font:600 clamp(22px,2.2vw,31px)/1.05 Georgia,"Times New Roman",serif!important;white-space:nowrap;padding:0 44px}
    html body .eleanore-app.v124 .brandmark{display:none!important}
    html body .eleanore-app.v124 .brand>span:last-child{display:block;padding:0 0 12px!important;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%20230%2018%22%3E%3Cpath%20d%3D%22M4%206%20C70%2014%20160%2014%20226%206%22%20fill%3D%22none%22%20stroke%3D%22%23e9a6b9%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22/%3E%3Cpath%20d%3D%22M107%207c-10-8-18%202-8%207zM123%207c10-8%2018%202%208%207z%22%20fill%3D%22%23f3c2d1%22%20stroke%3D%22%23d9879f%22/%3E%3Ccircle%20cx%3D%22115%22%20cy%3D%229%22%20r%3D%223%22%20fill%3D%22%23d9879f%22/%3E%3C/svg%3E") center bottom/100% 15px no-repeat!important}
    html body .eleanore-app.v124 .brand em{display:inline!important;margin-left:.22em;color:inherit!important;font-size:inherit!important;font-style:normal!important}
    html body .eleanore-app.v124 .brand::before,html body .eleanore-app.v124 .brand::after{content:"";position:absolute;top:50%;width:37px;height:37px;transform:translateY(-58%);background:center/contain no-repeat;pointer-events:none}
    html body .eleanore-app.v124 .brand::before{left:0;background-image:var(--v-head-a)}html body .eleanore-app.v124 .brand::after{right:0;background-image:var(--v-head-b)}
    html body .eleanore-app.v124 nav{gap:clamp(13px,2.1vw,30px)!important;font-family:Georgia,"Times New Roman",serif;color:var(--v-ink)}
    html body .eleanore-app.v124 nav>button,html body .eleanore-app.v124 nav>a{position:relative;border:0!important;background:transparent!important;border-radius:0!important;padding:10px 0!important;color:var(--v-ink)!important;font-size:14px;font-style:italic;box-shadow:none!important}
    html body .eleanore-app.v124 nav>button:not(:first-child)::before,html body .eleanore-app.v124 nav>a::before{content:"";position:absolute;left:calc(-1 * clamp(7px,1.1vw,15px));top:10px;bottom:10px;width:1px;background:rgba(176,58,98,.2)}
    html body .eleanore-app.v124 #parentToggle{display:inline-flex;align-items:center;gap:5px;font-family:"Segoe UI",Arial,sans-serif!important;font-style:normal!important;font-size:11px!important;border:1px solid rgba(176,58,98,.22)!important;border-radius:999px!important;padding:7px 10px!important}
    html body .eleanore-app.v124 #parentToggle[hidden]{display:none!important}html body .eleanore-app.v124 #parentToggle em{font-style:normal}

    html body .eleanore-app.v124 .hero,html body .eleanore-app.v124 .hero.portrait{display:block!important;position:relative;height:clamp(245px,20vw,318px)!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;margin:0!important;padding:0!important;overflow:hidden;background:var(--v-paper)}
    html body .eleanore-app.v124 .hero::before{display:none!important}
    html body .eleanore-app.v124 .hero .heroart,html body .eleanore-app.v124 .hero.portrait .heroart{display:block!important;position:absolute!important;inset:0!important;left:0!important;width:100%!important;height:100%!important;aspect-ratio:auto!important;z-index:0!important}
    html body .eleanore-app.v124 .hero .heroart img,html body .eleanore-app.v124 .hero.portrait .heroart img{position:absolute;inset:0;width:100%!important;height:100%!important;object-fit:cover!important;object-position:69% 50%!important;border:0!important;border-radius:0!important;box-shadow:none!important;mix-blend-mode:normal!important}
    html body .eleanore-app.v124 .hero .heroart::after{content:""!important;display:block!important;position:absolute!important;inset:0!important;background:linear-gradient(90deg,rgba(255,250,242,.94) 0%,rgba(255,250,242,.76) 22%,rgba(255,250,242,.18) 42%,transparent 56%)!important;pointer-events:none}
    html body .eleanore-app.v124[data-amb=sainte] .hero::before,html body .eleanore-app.v124[data-amb=sainte] .hero::after{display:block!important;position:absolute;z-index:3;top:22px;transform:translateX(-50%);color:#d4a92f;font:30px/1 Georgia,"Times New Roman",serif;text-shadow:0 1px #fff7d4,0 2px 3px rgba(119,82,24,.22);pointer-events:none}
    html body .eleanore-app.v124[data-amb=sainte] .hero::before{content:"♛";left:57%}html body .eleanore-app.v124[data-amb=sainte] .hero::after{content:"♛";left:69%;top:17px}
    html body .eleanore-app.v124 .hero>div:first-child,html body .eleanore-app.v124 .hero.portrait>div:first-child{display:block!important;position:relative!important;z-index:2!important;box-sizing:border-box!important;margin:0 0 0 clamp(32px,8.5vw,140px)!important;padding:clamp(26px,3.6vw,54px) 0 0!important;max-width:min(470px,39vw)!important}
    html body .eleanore-app.v124 .hero .eyebrow{margin:0 0 8px!important;color:var(--v-ink)!important;font-size:10px!important;font-weight:800;letter-spacing:.16em}
    html body .eleanore-app.v124 .hero h1{margin:0 0 15px!important;padding:0!important;color:#432f37;font:400 clamp(32px,3.2vw,49px)/1.02 Georgia,"Times New Roman",serif!important;letter-spacing:-.035em;text-shadow:0 1px rgba(255,255,255,.72)}
    html body .eleanore-app.v124 .hero h1 span,html body .eleanore-app.v124 .hero h1 em{display:block!important}html body .eleanore-app.v124 .hero h1 em{color:var(--v-accent)!important;font-weight:400;font-style:italic}
    html body .eleanore-app.v124[data-amb=sainte] .hero h1 em,html body .eleanore-app.v124[data-amb=anniv] .hero h1 em{color:var(--v-ink)!important}
    html body .eleanore-app.v124 .hero .intro,html body .eleanore-app.v124 .hero .reassurance,html body .eleanore-app.v124 .hero .artnote{display:none!important}
    html body .eleanore-app.v124 .hero .primary{display:inline-flex!important;gap:10px!important;min-height:44px;margin:0!important;padding:9px 25px!important;border:0!important;border-image:none!important;border-radius:999px!important;background:linear-gradient(180deg,#ca4674,var(--v-accent-dark))!important;color:#fff!important;font:600 16px Georgia,"Times New Roman",serif!important;box-shadow:0 5px 12px rgba(134,35,73,.25)!important;filter:none!important;text-shadow:0 1px rgba(83,16,42,.3)}

    html body .eleanore-app.v124 .catalogue{position:relative;max-width:1500px;margin:0 auto;padding:0 clamp(16px,3vw,42px) 52px!important}
    html body .eleanore-app.v124 .sectionhead,html body .eleanore-app.v124 #fiche{display:none!important}
    html body .eleanore-app.v124 .catrail{position:relative}
    html body .eleanore-app.v124 .cat-scroll-hint{display:none}
    html body .eleanore-app.v124 .categories{display:flex!important;justify-content:center;gap:7px!important;margin:0 calc(-1 * clamp(16px,3vw,42px)) 8px!important;padding:12px clamp(14px,3vw,45px) 13px!important;overflow-x:auto;background:rgba(255,250,242,.96);box-shadow:0 5px 15px rgba(93,55,48,.05);scrollbar-width:none}
    html body .eleanore-app.v124 .categories::-webkit-scrollbar{display:none}
    html body .eleanore-app.v124 .categories button{flex:1 1 0;min-width:118px;height:44px;box-sizing:border-box;position:relative;margin:0!important;padding:8px 10px 8px 38px!important;border:0!important;border-image:none!important;border-radius:0!important;background:var(--rib) center/100% 100% no-repeat!important;color:#6f3d54!important;font:italic 600 14px/1.1 Georgia,"Times New Roman",serif!important;opacity:.88;filter:none!important;transform:none!important;box-shadow:none!important}
    html body .eleanore-app.v124 .categories button::before{left:13px!important;top:50%!important;width:19px!important;height:19px!important;margin-top:-9px!important}
    html body .eleanore-app.v124 .categories button.selected{opacity:1;transform:translateY(-1px)!important;filter:saturate(1.12)!important}
    html body .eleanore-app.v124 .categories button.selected::after{content:"";position:absolute;left:18%;right:18%;bottom:1px;height:2px;border-radius:2px;background:var(--v-accent)}
    html body .eleanore-app.v124 .categories button span{font:500 9px/1 "Segoe UI",Arial,sans-serif!important;margin-left:3px;color:#8f7b83}

    html body .eleanore-app.v124 .finder{position:relative;margin:0 0 10px;border:0!important;border-radius:18px 14px 20px 15px!important;background:rgba(255,250,244,.92)!important;box-shadow:0 5px 18px rgba(106,72,59,.10)!important;overflow:visible!important}
    html body .eleanore-app.v124 .finder::after{content:"";position:absolute;left:12px;right:12px;bottom:-6px;height:8px;background:radial-gradient(circle at 6px 0,var(--v-paper) 6px,transparent 6.6px) 0 0/13px 8px repeat-x;opacity:.92;pointer-events:none}
    html body .eleanore-app.v124 .budgetrow{display:grid!important;grid-template-columns:minmax(220px,1fr) auto auto;align-items:center;gap:20px;padding:10px 22px!important;background:transparent!important;border-bottom:1px solid rgba(176,58,98,.10)}
    html body .eleanore-app.v124 .filterlabel{color:#49323c;font:400 20px/1.05 Georgia,"Times New Roman",serif!important}
    html body .eleanore-app.v124 .budgetrow p{margin:3px 0 0;font-size:11px;color:#806f75}
    html body .eleanore-app.v124 .budgets{gap:8px!important;flex-wrap:nowrap!important}
    html body .eleanore-app.v124 .budgets button{height:36px;padding:6px 15px!important;border:1px solid #e0d2cb!important;border-image:none!important;border-radius:999px!important;background:#fffdf9!important;color:#4d3b42!important;font-size:12px!important;box-shadow:0 2px 6px rgba(88,58,48,.04)!important}
    html body .eleanore-app.v124 .budgets button.selected{border-color:transparent!important;background:radial-gradient(ellipse at center,#f5c8d5 0,#f7dce4 64%,transparent 72%)!important;color:#6d2847!important}
    html body .eleanore-app.v124 .custombudget{display:grid!important;gap:3px;font-size:9px!important;color:#6e5d64}
    html body .eleanore-app.v124 .custombudget span{height:34px;box-sizing:border-box;padding:5px 9px!important;border:1px solid #dfd4ce!important;border-radius:7px!important;background:#fff!important}
    html body .eleanore-app.v124 .filterrow{display:grid!important;grid-template-columns:minmax(280px,1fr) minmax(145px,190px) minmax(160px,210px);align-items:end;gap:18px;padding:9px 22px 11px!important}
    html body .eleanore-app.v124 .search{min-width:0!important;height:38px;box-sizing:border-box;padding:7px 11px!important;border:1px solid #e0d6d0!important;border-radius:7px!important;background:#fff!important}
    html body .eleanore-app.v124 .search span{font-size:18px!important}html body .eleanore-app.v124 .search input{font-size:12px!important}
    html body .eleanore-app.v124 .filterrow>label:not(.search){font-size:9px!important;color:#715f67}
    html body .eleanore-app.v124 .filterrow select{height:32px;max-width:none!important;padding:4px 9px!important;border:1px solid #e2d8d1!important;border-radius:7px;background:#fff!important;font-size:12px!important}
    html body .eleanore-app.v124 .filterrow .check{display:none!important}
    html body .eleanore-app.v124 .fbar,html body .eleanore-app.v124 .msearch{display:none}

    html body .eleanore-app.v124 .resultbar{margin:7px 2px 9px!important}html body .eleanore-app.v124 .resultbar p{font-size:12px;color:#5e4b52}
    html body .eleanore-app.v124 .guide{min-height:46px;box-sizing:border-box;margin:0 0 12px!important;padding:8px 16px!important;border:1px solid rgba(118,147,98,.10);border-radius:15px!important;background:linear-gradient(90deg,#f2f7ed,#edf4e7,#f6f8f0)!important;color:#4f693f}
    html body .eleanore-app.v124 .guideicon{font-size:19px!important}html body .eleanore-app.v124 .guide strong{font:600 13px Georgia,"Times New Roman",serif!important}html body .eleanore-app.v124 .guide p{font-size:10px!important;margin-top:2px!important}
    html body .eleanore-app.v124 .welcome{position:fixed;left:50%;top:76px;transform:translateX(-50%);z-index:45;width:min(760px,calc(100vw - 32px));box-sizing:border-box;margin:0!important;padding:9px 12px!important;border:1px solid #ecc5d1!important;border-radius:12px!important;background:rgba(255,247,249,.96)!important;box-shadow:0 8px 24px rgba(100,50,70,.14)}
    html body .eleanore-app.v124 .nudge{position:fixed;right:20px;bottom:20px;z-index:46;width:min(520px,calc(100vw - 40px));box-sizing:border-box;margin:0!important;padding:10px 12px!important;border:1px solid #ead5b4!important;border-radius:14px!important;background:rgba(255,249,237,.97)!important;box-shadow:0 10px 30px rgba(78,52,42,.16)!important;font-size:11px!important}
    html body .eleanore-app.v124 .parentbar{display:none!important;position:fixed;right:18px;top:72px;z-index:50;width:min(430px,calc(100vw - 36px));max-height:calc(100dvh - 92px);overflow:auto;box-sizing:border-box;margin:0!important;padding:16px!important;border:1px solid #e5c8d3!important;border-radius:17px!important;background:rgba(255,250,246,.98)!important;box-shadow:0 18px 60px rgba(62,36,47,.24)!important}
    html body .eleanore-app.v124.parentopen .parentbar:not([hidden]){display:block!important}
    html body .eleanore-app.v124 .parentbar>span{display:block;margin:0 0 10px;font:600 20px Georgia,"Times New Roman",serif;color:var(--v-ink)}
    html body .eleanore-app.v124 .parentbar .pbtns{display:grid!important;grid-template-columns:1fr 1fr;gap:8px!important}
    html body .eleanore-app.v124 .parentbar .pbtns button{min-height:42px;border:1px solid #e4cbd4!important;border-radius:12px!important;background:#fff!important;color:#7b3e58!important;font-size:11px!important;padding:7px 9px!important}
    html body .eleanore-app.v124 .parentbar .pbtns #askClaude{grid-column:1/-1;background:var(--v-accent)!important;color:#fff!important;border-color:var(--v-accent)!important}

    html body .eleanore-app.v124 .grid{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:15px!important}
    html body .eleanore-app.v124 .card{position:relative;min-width:0;overflow:hidden;border:0!important;border-radius:17px 14px 20px 15px!important;background:rgba(255,253,249,.97)!important;box-shadow:0 4px 18px rgba(92,62,52,.10)!important;transform:none!important}
    html body .eleanore-app.v124 .card::before{left:-7px!important;top:-7px!important;width:min(104px,37%)!important;height:auto!important;aspect-ratio:1;background:var(--v-corner) left top/contain no-repeat!important;z-index:3!important}
    html body .eleanore-app.v124[data-amb=sainte] .card::after{content:"♛";position:absolute;left:74px;top:9px;z-index:4;color:#c79c31;font:22px Georgia,serif;text-shadow:0 1px #fff}
    html body .eleanore-app.v124 .photo{height:150px;box-sizing:border-box;padding:17px 13px 2px!important;background:transparent!important;border:0!important}
    html body .eleanore-app.v124 .photo img{height:130px!important;width:100%!important;object-fit:contain!important;mix-blend-mode:multiply!important}
    html body .eleanore-app.v124 .card .statepill{left:10px!important;bottom:6px!important;top:auto!important;z-index:4!important}
    html body .eleanore-app.v124 .card .fav{width:45px!important;height:45px!important;right:10px!important;top:9px!important;padding:0!important;border:0!important;border-radius:50%!important;background:transparent!important;z-index:5!important}
    html body .eleanore-app.v124 .card .fav::after{background:var(--v-nono) center/contain no-repeat!important;filter:grayscale(.55) opacity(.86)}
    html body .eleanore-app.v124 .card .fav.active::after{filter:none!important}
    html body .eleanore-app.v124 .cardcontent{padding:8px 14px 13px!important}
    html body .eleanore-app.v124 .cardcategory{margin:0 0 4px!important;color:#9b6679;font-size:8px!important;font-weight:700;letter-spacing:.09em}
    html body .eleanore-app.v124 .card h3{min-height:38px;margin:0 0 7px!important;color:#362c30;font:650 14px/1.3 "Segoe UI",Arial,sans-serif!important}
    html body .eleanore-app.v124 .badges{min-height:23px;gap:4px!important}html body .eleanore-app.v124 .agebadge,html body .eleanore-app.v124 .enviebadge{font-size:9px!important;padding:3px 6px!important}
    html body .eleanore-app.v124 .prioimg{height:12px!important}
    html body .eleanore-app.v124 .envieadmin{width:100%;box-sizing:border-box;margin-top:5px!important;font-size:10px!important}
    html body .eleanore-app.v124 .communadmin{font-size:9px!important;margin:5px 0 0!important}
    html body .eleanore-app.v124 .cardfooter,html body .eleanore-app.v124 .cardfooter.hasq{display:grid!important;grid-template-columns:1fr 1fr!important;align-items:center!important;gap:7px!important;height:auto!important;margin-top:9px!important;padding-top:8px!important;border-top:1px solid #f0e6e0!important;flex:0 0 auto!important}
    html body .eleanore-app.v124 .cardfooter .price{grid-column:1/-1;width:100%!important;min-height:0!important;margin:0!important;text-align:right;color:#3f3036;font-size:15px!important;line-height:1.05!important}
    html body .eleanore-app.v124 .price small{display:inline!important;margin-left:4px!important;font-size:7px!important;color:#8e7d83}
    html body .eleanore-app.v124 .cardfooter button,html body .eleanore-app.v124 .cardfooter.hasq button,html body .eleanore-app.v124[data-amb] .cardfooter button,html body .eleanore-app.v124[data-amb] .cardfooter.hasq button[data-open][data-open]{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:100%!important;min-width:0!important;min-height:38px!important;box-sizing:border-box!important;margin:0!important;padding:7px 8px!important;border:1.5px solid var(--v-accent)!important;border-image:none!important;border-radius:999px!important;background:#fff!important;color:var(--v-accent)!important;font:600 12px Georgia,"Times New Roman",serif!important;text-shadow:none!important;box-shadow:none!important;filter:none!important;white-space:nowrap}
    html body .eleanore-app.v124 .cardfooter .quickres,html body .eleanore-app.v124[data-amb] .cardfooter .quickres{background:linear-gradient(180deg,#ca4674,var(--v-accent-dark))!important;color:#fff!important;border-color:var(--v-accent)!important;box-shadow:0 3px 8px rgba(134,35,73,.18)!important}
    html body .eleanore-app.v124 .cardfooter .quickres::before{display:none!important}

    html body .eleanore-app.v124 dialog{border:1px solid rgba(180,137,111,.18)!important;border-radius:24px 19px 26px 20px!important;background:var(--v-paper)!important;color:#3e3036;box-shadow:0 22px 90px rgba(50,31,38,.30)!important}
    html body .eleanore-app.v124 dialog::backdrop{background:rgba(52,44,48,.62);backdrop-filter:blur(4px)}
    html body .eleanore-app.v124 #detail{width:min(980px,calc(100vw - 48px))!important;max-width:980px!important;box-sizing:border-box;padding:42px!important;overflow:auto}
    html body .eleanore-app.v124 #detail::before{content:"";position:absolute;left:-8px;top:-8px;width:132px;height:132px;background:var(--v-corner) left top/contain no-repeat;z-index:1;pointer-events:none}
    html body .eleanore-app.v124 #detail .close{top:14px;right:16px;width:40px;height:40px;border:1.5px solid var(--v-accent)!important;background:#fffaf4!important;color:var(--v-accent)!important;border-radius:50%!important}
    html body .eleanore-app.v124 .detailgrid{grid-template-columns:minmax(300px,.92fr) minmax(0,1.08fr)!important;gap:42px!important;align-items:center!important}
    html body .eleanore-app.v124 .detailphoto{height:390px!important;max-height:none!important;object-fit:contain!important;background:transparent!important;mix-blend-mode:multiply;border-radius:0!important}
    html body .eleanore-app.v124 .detail .eyebrow{margin:0 0 8px;color:var(--v-accent)!important;font-size:10px!important;font-weight:800;letter-spacing:.13em}
    html body .eleanore-app.v124 .detail h2{margin:0 0 10px!important;padding-right:35px!important;color:#452f39;font:400 clamp(27px,2.5vw,38px)/1.08 Georgia,"Times New Roman",serif!important}
    html body .eleanore-app.v124 .detail .price{font:650 27px Georgia,"Times New Roman",serif!important;color:var(--v-accent)}
    html body .eleanore-app.v124 .facts{margin:13px 0!important}html body .eleanore-app.v124 .facts span{padding:5px 9px!important;background:#f7eee9!important;font-size:10px!important}
    html body .eleanore-app.v124 .detail h3{margin:15px 0 5px!important;color:#49323c;font:650 12px "Segoe UI",Arial,sans-serif!important}html body .eleanore-app.v124 .detail p{margin:5px 0;font-size:11px!important;line-height:1.45;color:#75636a}
    html body .eleanore-app.v124 .shops{margin-top:8px!important}html body .eleanore-app.v124 .shops a{padding:8px 10px!important;border:1px solid #dfcbd3!important;border-radius:8px!important;color:var(--v-accent)!important}
    html body .eleanore-app.v124 #detail .reservationbox{position:relative!important;bottom:auto!important;margin-top:15px!important;padding:14px!important;border:0!important;border-radius:15px 12px 18px 13px!important;background:linear-gradient(90deg,#fff6ee,#fbf0eb)!important;box-shadow:0 6px 18px rgba(95,56,46,.08)!important}
    html body .eleanore-app.v124 #detail #reserveLive,html body .eleanore-app.v124 #detail #reserveFake,html body .eleanore-app.v124 .primary{min-height:44px;border:0!important;border-image:none!important;border-radius:999px!important;background:linear-gradient(180deg,#ca4674,var(--v-accent-dark))!important;color:#fff!important;box-shadow:0 4px 10px rgba(134,35,73,.20)!important;filter:none!important;padding:9px 18px!important}
    html body .eleanore-app.v124 #detail #reserveLive.done{background:var(--v-sage)!important;color:var(--v-sage-ink)!important;border:1px solid #b8ccb0!important;box-shadow:none!important;text-shadow:none!important}
    html body .eleanore-app.v124 #detail .confimg{width:80px!important;margin:-4px auto 3px!important}

    html body .eleanore-app.v124 .invdlg{width:min(980px,calc(100vw - 48px))!important;max-width:980px!important;padding:28px!important}
    html body .eleanore-app.v124 .invban{display:block;width:100%;height:220px;object-fit:cover;object-position:center 48%;margin:0 0 15px;border-radius:17px 13px 20px 14px;box-shadow:0 5px 15px rgba(83,55,48,.08)}
    html body .eleanore-app.v124 .invdlg>h2{font:400 31px Georgia,"Times New Roman",serif;color:var(--v-ink)}
    html body .eleanore-app.v124 .invstep{border:0!important;border-radius:18px 14px 20px 15px!important;background:rgba(255,253,248,.92)!important;box-shadow:0 4px 15px rgba(96,65,52,.08)!important}
    html body .eleanore-app.v124 .invrequired{background:linear-gradient(135deg,#fffdf8,#faeef2)!important}
    html body .eleanore-app.v124 .invstep h3>span{background:var(--v-accent)!important;color:#fff!important}
    html body .eleanore-app.v124 #invCanvas{border-radius:15px;box-shadow:0 5px 18px rgba(75,48,55,.12)}
    html body .eleanore-app.v124 .motdlg .motban{border-radius:17px 13px 20px 14px!important}

    @media(max-width:1180px){html body .eleanore-app.v124 .grid{grid-template-columns:repeat(3,minmax(0,1fr))!important}html body .eleanore-app.v124 .categories button{min-width:108px;font-size:13px!important}html body .eleanore-app.v124 .budgetrow{grid-template-columns:minmax(190px,1fr) auto}html body .eleanore-app.v124 .custombudget{grid-column:2}}

    @media(max-width:700px){
      html body .eleanore-app.v124{padding-bottom:0!important;background:#fff8ef!important}
      html body .eleanore-app.v124 header{height:60px!important;padding:0!important;display:block!important;backdrop-filter:none!important}
      html body .eleanore-app.v124 .brand{position:absolute!important;left:52px!important;right:100px!important;top:50%;z-index:3;width:auto!important;max-width:none!important;display:flex!important;align-items:center!important;justify-content:center!important;transform:translateY(-50%)!important;padding:0 0 0 18px!important;font-size:clamp(13px,4vw,15px)!important;overflow:visible}
      html body .eleanore-app.v124 .brand::before{display:block!important;left:0!important;width:17px;height:17px}html body .eleanore-app.v124 .brand::after{display:none!important}html body .eleanore-app.v124 .brand>span:last-child{max-width:100%;padding-bottom:8px!important;background-size:100% 9px!important;white-space:nowrap!important}
      html body .eleanore-app.v124 nav{position:absolute;inset:0;z-index:2;display:block!important;padding:0!important;box-sizing:border-box}
      html body .eleanore-app.v124 nav>button,html body .eleanore-app.v124 nav>a{position:absolute!important;display:inline-grid!important;place-items:center;width:42px;height:42px;box-sizing:border-box;padding:0!important;font-size:0!important;border:0!important}
      html body .eleanore-app.v124 header nav #how,html body .eleanore-app.v124 header nav #showFavs,html body .eleanore-app.v124 header nav #myBookings{display:inline-grid!important}
      html body .eleanore-app.v124 nav>button::before,html body .eleanore-app.v124 nav>a::before{position:static!important;width:auto!important;height:auto!important;background:none!important}
      html body .eleanore-app.v124 #how{left:8px;top:9px}html body .eleanore-app.v124 #how .ico,html body .eleanore-app.v124 #how .lbl{display:none!important}html body .eleanore-app.v124 #how::before{content:"☰"!important;color:var(--v-accent);font:23px/1 "Segoe UI",Arial,sans-serif!important}
      html body .eleanore-app.v124 #showFavs{right:53px;top:9px;margin:0!important}html body .eleanore-app.v124 #showFavs svg{display:block!important;width:24px!important;height:24px!important;margin:0!important}html body .eleanore-app.v124 #showFavs.favtop::after{left:50%!important;top:50%!important;width:34px!important;height:34px!important;margin:-17px 0 0 -17px!important}html body .eleanore-app.v124 #showFavs #favCount{position:absolute;right:-2px;top:0;font-size:9px!important;min-width:16px;height:16px;margin:0}
      html body .eleanore-app.v124 #myBookings{right:8px;top:9px}html body .eleanore-app.v124 #myBookings::before{content:""!important;width:25px!important;height:25px!important;background:var(--v-accent)!important;-webkit-mask:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%225%22%20width%3D%2218%22%20height%3D%2216%22%20rx%3D%222%22/%3E%3Cpath%20d%3D%22M3%209h18M8%203v4M16%203v4M12%2017l-2.3-2.2a1.4%201.4%200%200%201%202.3-1.6%201.4%201.4%200%200%201%202.3%201.6z%22/%3E%3C/svg%3E") center/contain no-repeat;mask:url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22black%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Crect%20x%3D%223%22%20y%3D%225%22%20width%3D%2218%22%20height%3D%2216%22%20rx%3D%222%22/%3E%3Cpath%20d%3D%22M3%209h18M8%203v4M16%203v4M12%2017l-2.3-2.2a1.4%201.4%200%200%201%202.3-1.6%201.4%201.4%200%200%201%202.3%201.6z%22/%3E%3C/svg%3E") center/contain no-repeat}html body .eleanore-app.v124 #myBookings #bookingCount{position:absolute;right:-2px;top:0;font-size:9px!important;min-width:16px;height:16px;margin:0}
      html body .eleanore-app.v124 #parentToggle{position:fixed!important;right:10px;top:auto!important;bottom:14px;z-index:42!important;width:auto!important;min-width:98px;height:44px;display:flex!important;align-items:center!important;justify-content:center!important;gap:6px!important;padding:0 12px!important;border:1px solid rgba(176,58,98,.24)!important;border-radius:999px!important;background:#fff8f1!important;color:var(--v-accent)!important;box-shadow:0 5px 14px rgba(92,45,65,.18)!important}html body .eleanore-app.v124 #parentToggle>span{font:20px/1 "Segoe UI Symbol","Segoe UI",sans-serif!important}html body .eleanore-app.v124 #parentToggle em{display:block!important;font:700 10px/1 "Segoe UI",Arial,sans-serif!important}
      html body .eleanore-app.v124 .totop{right:18px!important;bottom:18px!important;width:44px!important;height:44px!important;display:grid!important;place-items:center!important;padding:0!important;border:2px solid rgba(255,255,255,.72)!important;border-radius:50%!important;background:linear-gradient(180deg,#cf4d79,#a92f59)!important;color:#fff!important;font:700 23px/1 "Segoe UI Symbol","Segoe UI",sans-serif!important;text-indent:0!important;box-shadow:0 6px 18px rgba(176,58,98,.35)!important}html body .eleanore-app.v124.is-admin .totop{bottom:72px!important}
      html body .eleanore-app.v124 .bnav{display:none!important}

      html body .eleanore-app.v124 .hero,html body .eleanore-app.v124 .hero.portrait,html body .eleanore-app.v124[data-amb] .hero.portrait:not([hidden]){display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:0!important;width:100%!important;height:auto!important;min-height:0!important;max-height:none!important;overflow:hidden!important;background:var(--v-paper)!important}
      html body .eleanore-app.v124 .hero .heroart,html body .eleanore-app.v124 .hero.portrait .heroart{order:1;display:block!important;position:relative!important;inset:auto!important;left:auto!important;width:100%!important;height:190px!important;aspect-ratio:auto!important;grid-area:auto!important}
      html body .eleanore-app.v124 .hero .heroart img,html body .eleanore-app.v124 .hero.portrait .heroart img{object-position:70% 50%!important}
      html body .eleanore-app.v124 .hero .heroart::after{display:none!important}
      html body .eleanore-app.v124[data-amb=sainte] .hero::before,html body .eleanore-app.v124[data-amb=sainte] .hero::after{top:26px;font-size:23px}html body .eleanore-app.v124[data-amb=sainte] .hero::before{left:42%}html body .eleanore-app.v124[data-amb=sainte] .hero::after{left:62%;top:18px}
      html body .eleanore-app.v124 .hero>div:first-child,html body .eleanore-app.v124 .hero.portrait>div:first-child{order:2;display:block!important;position:relative!important;margin:0!important;padding:10px 18px 18px!important;max-width:none!important;text-align:center;background:linear-gradient(180deg,#fffaf2,#fff6eb)}
      html body .eleanore-app.v124 .hero .eyebrow{display:inline-flex!important;align-items:center;justify-content:center;min-height:26px;margin:0 auto 8px!important;padding:2px 12px;border:1px solid rgba(183,151,67,.42);border-radius:999px;background:#fffaf0;color:var(--v-ink)!important;font-size:8px!important;letter-spacing:.06em}
      html body .eleanore-app.v124 .hero h1{margin:0 0 12px!important;font-size:28px!important;line-height:1.02!important}html body .eleanore-app.v124 .hero .primary{min-height:44px;margin:0 auto!important;padding:9px 21px!important;font-size:14px!important}

      html body .eleanore-app.v124 .catalogue{padding:0 13px 34px!important}
      html body .eleanore-app.v124 .catrail{margin:0 -13px!important;background:rgba(255,250,242,.96)}
      html body .eleanore-app.v124 .catrail::before,html body .eleanore-app.v124 .catrail::after{position:absolute;top:8px;z-index:4;width:34px;height:66px;display:grid;place-items:center;pointer-events:none;color:var(--v-accent);font:700 27px/1 Georgia,serif;transition:opacity .18s ease}
      html body .eleanore-app.v124 .catrail::before{content:"‹";left:0;background:linear-gradient(90deg,#fffaf2 28%,rgba(255,250,242,0));opacity:1}html body .eleanore-app.v124 .catrail.rail-start::before{opacity:0}
      html body .eleanore-app.v124 .catrail::after{content:"›";right:0;background:linear-gradient(270deg,#fffaf2 28%,rgba(255,250,242,0));opacity:1}html body .eleanore-app.v124 .catrail.rail-end::after{opacity:0}
      html body .eleanore-app.v124 .categories{justify-content:flex-start;margin:0!important;padding:8px 36px 7px 9px!important;gap:5px!important;scroll-snap-type:x proximity;box-shadow:0 3px 10px rgba(95,55,48,.05)}
      html body .eleanore-app.v124 .categories button{display:flex!important;flex:0 0 100px;min-width:100px;height:66px;flex-direction:column;align-items:center;justify-content:flex-end;overflow:hidden;padding:28px 5px 6px!important;font-size:10px!important;line-height:1.05!important;text-align:center;white-space:normal!important;scroll-snap-align:start}
      html body .eleanore-app.v124 .categories button::before{left:50%!important;top:7px!important;width:18px!important;height:18px!important;margin:0 0 0 -9px!important}
      html body .eleanore-app.v124 .categories button span{display:block!important;flex:0 0 auto;margin:2px 0 0!important;font-size:7px!important;line-height:1!important}
      html body .eleanore-app.v124 .categories button.selected::after{left:42%;right:42%;bottom:0;height:4px;border-radius:50%}
      html body .eleanore-app.v124 .cat-scroll-hint{display:flex;align-items:center;justify-content:flex-end;gap:5px;min-height:18px;padding:0 14px 4px;color:#8f5570;font:600 9px/1.2 "Segoe UI",Arial,sans-serif;letter-spacing:.01em}html body .eleanore-app.v124 .cat-scroll-hint span{font-size:13px;color:var(--v-accent)}

      html body .eleanore-app.v124 .fbar{display:flex!important;position:relative!important;top:auto!important;z-index:3;margin:7px 0 5px!important;padding:0!important;overflow:visible!important;background:transparent!important;backdrop-filter:none!important}
      html body .eleanore-app.v124 .fbar button{display:none!important}html body .eleanore-app.v124 .fbar .main{display:flex!important;align-items:center;width:100%;min-height:44px;box-sizing:border-box;padding:8px 12px!important;border:0!important;border-radius:13px!important;background:rgba(255,250,244,.96)!important;color:#533947!important;box-shadow:0 3px 12px rgba(90,60,50,.08)!important;font:600 15px Georgia,"Times New Roman",serif!important;text-align:left}
      html body .eleanore-app.v124 .fbar .filterstar{margin-right:9px;color:var(--v-ink)}html body .eleanore-app.v124 .fbar .filterchev{margin-left:auto;font-size:18px;color:var(--v-accent)}html body .eleanore-app.v124 .fbar .fbn{margin-left:7px}
      html body .eleanore-app.v124 .msearch{display:flex;align-items:center;gap:8px;height:40px;box-sizing:border-box;margin:0 0 8px;padding:6px 10px;border:1px solid #e3d8d1;border-radius:8px;background:#fff;box-shadow:0 2px 8px rgba(90,60,50,.04)}
      html body .eleanore-app.v124 .msearch span{font-size:20px;color:#5e4d54}html body .eleanore-app.v124 .msearch input{width:100%;border:0;outline:0;background:transparent;font-size:12px;color:#3e3337}
      html body .eleanore-app.v124 .finder{display:none!important}html body .eleanore-app.v124 .fsheet .finder{display:block!important;margin:0!important;box-shadow:none!important;background:transparent!important}
      html body .eleanore-app.v124 .fsheet[open]{width:100vw!important;max-width:none!important;max-height:84dvh!important;box-sizing:border-box;margin:auto 0 0!important;padding:18px 16px calc(18px + env(safe-area-inset-bottom))!important;border:0!important;border-radius:24px 24px 0 0!important;background:var(--v-paper)!important}
      html body .eleanore-app.v124 .fsheet .budgetrow,html body .eleanore-app.v124 .fsheet .filterrow{display:flex!important;flex-direction:column!important;align-items:stretch!important;gap:12px!important;padding:12px 0!important}
      html body .eleanore-app.v124 .fsheet .budgets{display:grid!important;grid-template-columns:1fr 1fr!important}html body .eleanore-app.v124 .fsheet .filterrow>label{width:100%!important}

      html body .eleanore-app.v124 .resultbar{margin:7px 1px!important}html body .eleanore-app.v124 .guide{margin-bottom:9px!important;padding:8px 10px!important}html body .eleanore-app.v124 .guide p{font-size:9px!important}
      html body .eleanore-app.v124 .grid{grid-template-columns:1fr!important;gap:11px!important}
      html body .eleanore-app.v124 .card{border-radius:16px 13px 18px 14px!important}
      html body .eleanore-app.v124 .photo{height:142px!important;padding:17px 12px 0!important}html body .eleanore-app.v124 .photo img{height:125px!important}
      html body .eleanore-app.v124 .cardcontent{padding:8px 13px 13px!important}html body .eleanore-app.v124 .card h3{min-height:0!important;font-size:15px!important;margin-bottom:7px!important}
      html body .eleanore-app.v124 .cardfooter,html body .eleanore-app.v124 .cardfooter.hasq{display:grid!important;grid-template-columns:1fr 1fr!important;flex-direction:initial!important;gap:8px!important;height:auto!important;margin-top:8px!important}
      html body .eleanore-app.v124 .cardfooter .price{order:initial!important;grid-column:1/-1!important;text-align:right!important;font-size:16px!important}
      html body .eleanore-app.v124 .cardfooter button,html body .eleanore-app.v124 .cardfooter.hasq button,html body .eleanore-app.v124[data-amb] .cardfooter.hasq button[data-open][data-open]{order:initial!important;flex:none!important;width:100%!important;min-height:44px!important;margin:0!important;padding:8px!important;border:1.5px solid var(--v-accent)!important;border-image:none!important;border-radius:999px!important;background:#fff!important;color:var(--v-accent)!important;font-size:14px!important;filter:none!important}
      html body .eleanore-app.v124 .cardfooter .quickres,html body .eleanore-app.v124[data-amb] .cardfooter .quickres{background:linear-gradient(180deg,#ca4674,var(--v-accent-dark))!important;color:#fff!important}
      html body .eleanore-app.v124 .welcome{top:68px;font-size:11px!important}
      html body .eleanore-app.v124 .nudge{left:12px;right:12px;bottom:64px;width:auto;font-size:10px!important}
      html body .eleanore-app.v124 .parentbar{left:12px;right:12px;top:68px;width:auto;max-height:calc(100dvh - 88px)}html body .eleanore-app.v124 .parentbar .pbtns{grid-template-columns:1fr!important}

      html body .eleanore-app.v124 #detail{position:fixed!important;inset:0!important;width:100vw!important;max-width:none!important;height:100dvh!important;max-height:none!important;box-sizing:border-box;margin:0!important;padding:18px 17px calc(18px + env(safe-area-inset-bottom))!important;border:0!important;border-radius:0!important;background:var(--v-paper)!important}
      html body .eleanore-app.v124 #detail::before{width:92px;height:92px}html body .eleanore-app.v124 #detail .close{position:fixed;top:13px;right:13px;z-index:10}
      html body .eleanore-app.v124 .detailgrid{display:grid!important;grid-template-columns:1fr!important;gap:8px!important;align-items:start!important}
      html body .eleanore-app.v124 .detailphoto{height:245px!important;margin-top:6px!important}html body .eleanore-app.v124 .detail .eyebrow{margin-top:4px!important}
      html body .eleanore-app.v124 .detail h2{font-size:28px!important;padding-right:24px!important}html body .eleanore-app.v124 .detail .price{font-size:25px!important}
      html body .eleanore-app.v124 #detail .reservationbox{position:sticky!important;bottom:-19px!important;z-index:6;margin:14px -17px -18px!important;padding:14px 17px calc(16px + env(safe-area-inset-bottom))!important;border-radius:20px 20px 0 0!important;box-shadow:0 -10px 25px rgba(82,50,60,.12)!important}
      html body .eleanore-app.v124 .invdlg{width:calc(100vw - 20px)!important;max-width:none!important;padding:15px!important}html body .eleanore-app.v124 .invban{height:170px}html body .eleanore-app.v124 .invextras{grid-template-columns:1fr!important}
    }
  `;
  root.appendChild(cssV124);

  /* ==========================================================================
     v1.25 — Stabilisation (audit du 30/11/2026)
     ========================================================================== */

  /* ---------- BUG-001 : premier affichage stable ----------
     Cause racine : le noyau insère son HTML (avec l'ancienne illustration
     Illustration-Eleanor.png) puis l'extension attendait la fiche SharePoint
     (requête asynchrone) pour connaître l'ambiance. Pendant ~0,5 à 1 s, on
     voyait une interface sans thème, puis la bonne. Les cartes arrivaient
     encore plus tard (X.ready), d'où plusieurs reconstructions visibles.
     Correction :
       1. l'ambiance est décidée AVANT le premier affichage : dernier réglage
          connu (mémorisé sur cet appareil) ou, à défaut, le calendrier ;
       2. tant que le catalogue et la fiche ne sont pas prêts, l'application
          affiche un écran d'attente aux couleurs du thème au lieu d'une
          interface intermédiaire ;
       3. l'écran d'attente disparaît dès que les cartes (ou l'état vide) sont
          rendues et que l'ambiance définitive est appliquée. Un plafond de
          8 s évite de bloquer l'écran si SharePoint ne répond pas. */
  function ambKey() { return "eleanore-amb:" + gw.webUrl; }
  function ambCache(v) { try { v ? localStorage.setItem(ambKey(), v) : localStorage.removeItem(ambKey()); } catch (x) { } }
  function ambCached() { try { return localStorage.getItem(ambKey()); } catch (x) { return null; } }
  var boot = { fiche: false, cards: false, done: false };
  function bootDone() {
    if (boot.done) return; boot.done = true;
    root.classList.remove("is-booting"); root.removeAttribute("aria-busy");
    var l = q(".bootscreen"); l && l.remove();
  }
  function bootCheck() {
    if (boot.done) return;
    var em = q("#empty");
    boot.cards = boot.cards || !!q("#grid article.card") || !!(em && !em.hidden && em.innerHTML.trim());
    if (boot.fiche && boot.cards) requestAnimationFrame(bootDone);
  }
  (function bootScreen() {
    var cached = ambCached();
    st.amb = cached || "auto";
    applyAmb();
    root.classList.add("is-booting"); root.setAttribute("aria-busy", "true");
    var l = document.createElement("div"); l.className = "bootscreen"; l.setAttribute("role", "status");
    l.innerHTML = '<img src="' + asset("fav3-" + thm() + ".webp") + '" alt="" aria-hidden="true"><strong>Les envies d’Eléanore</strong><span>Préparation des idées…</span>';
    root.appendChild(l);
    var bo = new MutationObserver(function () { bootCheck(); if (boot.done) bo.disconnect(); });
    ["#grid", "#empty"].forEach(function (sel) { var el = q(sel); el && bo.observe(el, { childList: true, attributes: true, attributeFilter: ["hidden"] }); });
    setTimeout(bootDone, 8000);
  })();

  root.classList.add("v125");

  /* ---------- BUG-003 : navigation des catégories ----------
     Avant : flèches purement décoratives (pseudo-éléments non cliquables) qui
     recouvraient le libellé de la première catégorie, et un texte « Faites
     glisser… ». Les catégories cachées n'étaient accessibles qu'au geste.
     Maintenant : vraies flèches (boutons 44 px), points de pagination
     cliquables, catégorie sélectionnée toujours ramenée à l'écran, clavier. */
  (function catNav() {
    var rail = q(".catrail"), cats = q(".categories"); if (!rail || !cats) return;
    var hint = q(".cat-scroll-hint", rail); hint && hint.remove();
    var prev = document.createElement("button"), next = document.createElement("button"), dots = document.createElement("div");
    prev.type = next.type = "button"; prev.className = "catnav prev"; next.className = "catnav next";
    prev.setAttribute("aria-label", "Catégories précédentes"); next.setAttribute("aria-label", "Catégories suivantes");
    prev.innerHTML = '<span aria-hidden="true">‹</span>'; next.innerHTML = '<span aria-hidden="true">›</span>';
    dots.className = "catdots"; dots.setAttribute("aria-label", "Pages de catégories");
    rail.appendChild(prev); rail.appendChild(next); rail.appendChild(dots);
    function step(dir) { cats.scrollBy({ left: dir * Math.max(120, cats.clientWidth * 0.8), behavior: "smooth" }); }
    prev.onclick = function () { step(-1); }; next.onclick = function () { step(1); };
    function pages() { return Math.max(1, Math.ceil((cats.scrollWidth - 4) / Math.max(1, cats.clientWidth))); }
    function sync() {
      var max = cats.scrollWidth - cats.clientWidth, over = max > 4, n = pages();
      var atStart = cats.scrollLeft <= 12, atEnd = cats.scrollLeft >= max - 12;
      rail.classList.toggle("has-overflow", over);
      prev.hidden = !over || atStart; next.hidden = !over || atEnd;
      rail.classList.toggle("rail-start", atStart); rail.classList.toggle("rail-end", atEnd);
      if (dots.childElementCount !== (over ? n : 0)) {
        dots.innerHTML = over ? Array.apply(null, { length: n }).map(function (_, i) { return '<button type="button" data-page="' + i + '" aria-label="Catégories, page ' + (i + 1) + " sur " + n + '"></button>'; }).join("") : "";
        qa("[data-page]", dots).forEach(function (d) { d.onclick = function () { cats.scrollTo({ left: Number(d.dataset.page) * cats.clientWidth, behavior: "smooth" }); }; });
      }
      var cur = over ? Math.min(n - 1, Math.round(cats.scrollLeft / Math.max(1, max) * (n - 1))) : 0;
      qa("[data-page]", dots).forEach(function (d, i) { d.classList.toggle("on", i === cur); d.setAttribute("aria-current", i === cur ? "true" : "false"); });
    }
    function showSelected(smooth) {
      var b = q("[data-category].selected", cats); if (!b) return;
      var l = b.offsetLeft - (cats.clientWidth - b.offsetWidth) / 2;
      cats.scrollTo({ left: Math.max(0, l), behavior: smooth ? "smooth" : "auto" });
    }
    cats.addEventListener("scroll", function () { requestAnimationFrame(sync); }, { passive: true });
    window.addEventListener("resize", function () { sync(); showSelected(false); }, { passive: true });
    cats.addEventListener("click", function (e) { if (e.target.closest("[data-category]")) setTimeout(function () { showSelected(true); }, 0); });
    cats.addEventListener("focusin", function (e) { var b = e.target.closest("[data-category]"); b && b.scrollIntoView({ block: "nearest", inline: "nearest" }); });
    cats.scrollLeft = 0; sync();
    new MutationObserver(sync).observe(cats, { subtree: true, childList: true, characterData: true });
  })();

  /* ---------- BUG-007 : boutons flottants et menu mobile ----------
     - « Revenir en haut » : sur ordinateur, le rond framboise était vide
       (couleur du texte rendue transparente). On lui donne une vraie icône.
     - Sur téléphone, le ☰ ouvrait directement le guide (un menu qui n'en est
       pas un) et « Espace parents » flottait en bas à droite par-dessus les
       cartes. Le ☰ ouvre désormais un vrai menu ; l'espace parents y est rangé. */
  (function floating() {
    // le noyau crée ce bouton après l'extension : on l'habille dès qu'il apparaît
    function dressTop() {
      var tt = q(".totop"); if (!tt || tt.dataset.v125) return !!tt;
      tt.dataset.v125 = "1"; tt.title = "Revenir en haut de la page";
      tt.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      return true;
    }
    if (!dressTop()) { var tob = new MutationObserver(function () { if (dressTop()) tob.disconnect(); }); tob.observe(root, { childList: true }); }
    var nav = q("header nav"); if (!nav) return;
    var mb = document.createElement("button"); mb.type = "button"; mb.id = "menuBtn"; mb.className = "menubtn";
    mb.setAttribute("aria-label", "Menu"); mb.setAttribute("aria-expanded", "false"); mb.setAttribute("aria-controls", "mmenu");
    mb.innerHTML = '<span aria-hidden="true"></span>';
    var menu = document.createElement("div"); menu.id = "mmenu"; menu.className = "mmenu"; menu.hidden = true; menu.setAttribute("role", "menu");
    function item(label, ico, fn, cls) {
      var b = document.createElement("button"); b.type = "button"; b.setAttribute("role", "menuitem"); cls && (b.className = cls);
      b.innerHTML = '<span class="mi" aria-hidden="true">' + ico + "</span><span>" + label + "</span>";
      b.onclick = function () { close(); fn(); }; menu.appendChild(b); return b;
    }
    function click(sel) { return function () { var el = q(sel); el && el.click(); }; }
    item("Comment ça marche", "?", click("#how"));
    item("Mes favoris", "♡", click("#showFavs"), "mfav");
    item("Mes réservations", "🗓", click("#myBookings"));
    var parentItem = item("Espace parents", "⚙", function () { var b = q("#parentToggle"); if (b) { b.click(); var pb = q("#parentbar"); pb && pb.scrollIntoView({ block: "start", behavior: "smooth" }); } }, "mparent");
    parentItem.hidden = true;
    // le menu est accroché à la racine (pas dans l'en-tête) et positionné sous le bouton :
    // dans l'en-tête, il passait sous le bandeau « Première visite » et l'image d'accueil.
    function place() { var r = mb.getBoundingClientRect(); menu.style.top = Math.round(r.bottom + 6) + "px"; menu.style.left = Math.max(8, Math.round(r.left)) + "px"; }
    function open() { place(); menu.hidden = false; mb.setAttribute("aria-expanded", "true"); var f = q("button:not([hidden])", menu); f && f.focus(); }
    function close() { menu.hidden = true; mb.setAttribute("aria-expanded", "false"); }
    mb.onclick = function () { menu.hidden ? open() : close(); };
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { close(); mb.focus(); } });
    document.addEventListener("click", function (e) { if (!menu.hidden && !menu.contains(e.target) && e.target !== mb && !mb.contains(e.target)) close(); });
    var header = nav.closest("header") || nav.parentNode;
    header.insertBefore(mb, header.firstChild); root.appendChild(menu);
    window.addEventListener("scroll", function () { if (!menu.hidden) close(); }, { passive: true });
    window.addEventListener("resize", function () { if (!menu.hidden) place(); });
    var prevAdmin = X.admin;
    X.admin = function (adm) { prevAdmin(adm); parentItem.hidden = !adm; };
  })();

  /* ---------- Accessibilité et robustesse (audit S-210, S-403, S-404, S-407, S-408, S-505) ---------- */
  (function a11y() {
    // S-210 / S-403 : la grille est reconstruite toutes les 15 s (actualisation des
    // disponibilités) : on garde le focus clavier sur le même bouton.
    var lastKey = null, grid = q("#grid");
    root.addEventListener("focusin", function (e) {
      var el = e.target, g = el && el.closest && el.closest("#grid"); if (!g) { lastKey = null; return; }
      var at = ["data-quick", "data-fav", "data-prio", "data-commun", "data-open"].filter(function (a) { return el.hasAttribute(a); })[0];
      lastKey = at ? el.tagName.toLowerCase() + (el.classList.contains("photo") ? ".photo" : "") + "[" + at + '="' + el.getAttribute(at) + '"]' : null;
    });
    function labelCards() {
      qa("#grid article.card").forEach(function (c) {
        var h = q("h3", c), t = h ? h.textContent.trim() : ""; if (!t) return;
        qa(".cardfooter [data-open]", c).forEach(function (b) { b.setAttribute("aria-label", b.textContent.trim() + " : " + t); });
        qa(".cardfooter [data-quick]", c).forEach(function (b) { b.setAttribute("aria-label", "Réserver : " + t); });
      });
    }
    if (grid) new MutationObserver(function () {
      labelCards();
      if (lastKey && (!document.activeElement || document.activeElement === document.body || !root.contains(document.activeElement))) {
        var el = q("#grid " + lastKey); el && el.focus({ preventScroll: true });
      }
    }).observe(grid, { childList: true });
    labelCards();
    // S-404 : dialogues nommés par leur titre, zones de texte nommées
    var dlgN = 0;
    function nameDialogs() {
      Array.prototype.forEach.call(root.querySelectorAll("dialog:not([aria-labelledby]):not([aria-label])"), function (d) {
        var h = q("h2, h3", d); if (!h) return;
        h.id = h.id || "dlgtitle-" + (++dlgN); d.setAttribute("aria-labelledby", h.id);
      });
    }
    nameDialogs();
    // le guide remplit #help plus tard : on le nomme au moment où son contenu est prêt
    X.ready.then(function () { setTimeout(nameDialogs, 0); });
    // certains dialogues (aide, merci…) sont créés plus tard par le noyau
    new MutationObserver(function (ms) {
      for (var i = 0; i < ms.length; i++) for (var j = 0; j < ms[i].addedNodes.length; j++) {
        var n = ms[i].addedNodes[j]; if (n.nodeType === 1 && (n.tagName === "DIALOG" || n.querySelector && n.querySelector("dialog"))) { nameDialogs(); return; }
      }
    }).observe(root, { childList: true });
    [["#invMails", "Adresses mail des proches à inviter"], ["#invMsg", "Message d’invitation"], ["#linkUrls", "Liens des cadeaux à ajouter"], ["#motText", "Votre petit mot pour Eléanore"]].forEach(function (x) {
      var el = q(x[0]); el && !el.getAttribute("aria-label") && !(el.labels && el.labels.length) && el.setAttribute("aria-label", x[1]);
    });
    // S-407 : texte alternatif du héros selon l'ambiance
    var ALT = {
      classique: "Une renarde et un lapin en peluche dans un jardin fleuri",
      noel: "Une renarde et un lapin en peluche sous la neige, avec des cadeaux de Noël",
      anniv: "Une renarde et un lapin en peluche fêtent un anniversaire avec des ballons",
      sainte: "Une renarde et un lapin en peluche couronnés dans un jardin de lavande"
    };
    function heroAlt() { var img = q(".hero img"); img && img.setAttribute("alt", ALT[root.dataset.amb] || ALT.classique); }
    heroAlt();
    new MutationObserver(heroAlt).observe(root, { attributes: true, attributeFilter: ["data-amb"] });
  })();

  // S-505 : la fiche « Bon à savoir » se place juste avant la liste des idées
  (function () { var f = q("#fiche"), g = q("#guide") || q("#grid"); if (f && g && g.parentNode) g.parentNode.insertBefore(f, g); })();

  /* ---------- BUG-002 : titre ---------- */
  (function brand() {
    var s = q("a.brand > span:last-child");
    if (s && s.firstChild && s.firstChild.nodeType === 3) s.firstChild.nodeValue = s.firstChild.nodeValue.replace(/\s+$/, " ");
  })();

  var cssV125 = document.createElement("style");
  cssV125.setAttribute("data-eleanore", "v125");
  cssV125.textContent = `

    /* 1.26.0 — BUG-005 : les décors des maquettes, sans changer la largeur utile. */
    ${["classique", "noel", "anniv", "sainte"].map(function (k) {
      var base = "html body .eleanore-app.v124.v125[data-amb=" + k + "]";
      return base + '{--paper-art:url("' + asset("paper-" + k + ".webp") + '");--panel-art:url("' + asset("panel-" + k + ".webp") + '");--bord-art:url("' + asset("bord-" + k + ".webp") + '")}';
    }).join("\n")}
    html body .eleanore-app.v124.v125[data-amb]{background-image:var(--paper-art)!important;background-repeat:repeat!important;background-size:1024px 1024px!important}
    html body .eleanore-app.v124.v125 .finder .budgetrow,html body .eleanore-app.v124.v125 #fiche{position:relative}
    /* L'application forme son propre plan d'empilement : les ornements (z-index:-1) passent derrière les panneaux
       mais restent au-dessus du papier ; ils dépassent des coins sans jamais recouvrir un texte. */
    html body .eleanore-app.v124.v125{isolation:isolate}
    @media(min-width:0px){
      html body .eleanore-app.v124.v125 .finder .budgetrow::before,html body .eleanore-app.v124.v125 .finder .budgetrow::after,
      html body .eleanore-app.v124.v125 #fiche::before,html body .eleanore-app.v124.v125 #fiche::after{content:"";position:absolute;top:4px;left:-36px;width:clamp(56px,5.2vw,78px);aspect-ratio:320/220;height:auto;background:var(--panel-art) left top/contain no-repeat;pointer-events:none;z-index:-1}
      html body .eleanore-app.v124.v125 .finder .budgetrow::after,html body .eleanore-app.v124.v125 #fiche::after{left:auto;right:-36px;transform:scaleX(-1)}
    }
    @media(max-width:1099px){
      /* marges trop étroites pour les côtés : un seul ornement, au coin haut droit (jamais de texte à cet endroit) */
      html body .eleanore-app.v124.v125 .finder .budgetrow::before,html body .eleanore-app.v124.v125 .finder .budgetrow::after,html body .eleanore-app.v124.v125 #fiche::before,html body .eleanore-app.v124.v125 #fiche::after{width:50px;top:-18px;left:auto;right:-8px;transform:scaleX(-1)}
      html body .eleanore-app.v124.v125 .finder .budgetrow::before,html body .eleanore-app.v124.v125 #fiche::before{display:none!important}
    }
    @media(min-width:1441px){
      /* Aucun déplacement du catalogue : les ornements occupent seulement les marges au-delà de 1500 px. */
      html body .eleanore-app.v124.v125[data-amb]::before,html body .eleanore-app.v124.v125[data-amb]::after{content:"";position:fixed;top:max(64px,26vh);bottom:0;left:0;width:min(144px,max(0px,calc((100vw - 1500px)/2)));background:var(--bord-art) left top/100% auto no-repeat;pointer-events:none;z-index:1}
      html body .eleanore-app.v124.v125[data-amb]::after{left:auto;right:0;transform:scaleX(-1)}
    }
    /* 1.26.0 — Boutons d'action des fenêtres (Enregistrer la fiche, l'ambiance, un moment, envoyer l'invitation, le petit mot, la carte merci).
       Une règle par identifiant (#invGo…) leur donnait un fond par border-image, que la couche v124 annule (border:0) :
       texte blanc sur fond blanc, invisibles depuis la 1.24. On leur rend le fond du bouton principal du thème. */
    html body .eleanore-app.v124.v125 :is(#ambSave,#ficheSave,#invGo,#momSave,#motSave,#carteSend){border:0!important;border-image:none!important;border-radius:999px!important;background:linear-gradient(180deg,#ca4674,var(--v-accent-dark,#8f2f57))!important;color:#fff!important;min-height:44px;filter:none!important;text-shadow:0 1px 1px rgba(80,10,40,.25)}
    html body .eleanore-app.v124.v125 :is(#ambSave,#ficheSave,#invGo,#momSave,#motSave,#carteSend):disabled{opacity:.55;cursor:not-allowed}
    /* 1.26.2 — Accueil Sainte sur PC : la scène royale entière à droite (le bandeau très large la rognait),
       fondue dans un fond lavande à gauche, sous le titre. Sur téléphone, l'image remplit le cadre. */
    @media (min-width:701px){
      html body .eleanore-app.v124.v125[data-amb=sainte] .hero .heroart{background:linear-gradient(90deg,#fbf6ef 0%,#f6eff8 45%,#eee3f4 100%)!important}
      html body .eleanore-app.v124.v125[data-amb=sainte] .hero .heroart img{left:auto!important;right:0!important;width:auto!important;max-width:none!important;height:100%!important;aspect-ratio:1600/1000;object-fit:cover!important;object-position:50% 50%!important;-webkit-mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.55) 14%,#000 30%);mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.55) 14%,#000 30%)}
    }
    /* 1.26.3 — Boutons simples dans les 4 thèmes (choix du propriétaire, 01/12) : plus d'aquarelle btn-* ni de bordure illustrée.
       Principal = dégradé framboise de « Trouver une idée » ; secondaire = pilule blanche bordée de « Voir ». */
    html body .eleanore-app.v124.v125 :is(button,a,summary,label){border-image:none!important}
    html body .eleanore-app.v124.v125 :is(#ambSave,#ficheSave,#invGo,#momSave,#motSave,#carteSend,#askClaude,#linkGo,#reserveFake,.primary,.cardfooter .quickres),
    html body .eleanore-app.v124.v125 #detail #reserveLive:not(.done),html body .eleanore-app.v124.v125 .fsheet .fsgo.fsgo,html body .eleanore-app.v124.v125 #parentbar .pbtns #askClaude{background:linear-gradient(180deg,#ca4674,var(--v-accent-dark,#8f2f57))!important;color:#fff!important;border:0!important;border-radius:999px!important;box-shadow:0 5px 12px rgba(134,35,73,.25)!important}
    html body .eleanore-app.v124.v125 :is(#ambSave,#ficheSave,#invGo,#momSave,#motSave,#carteSend,#askClaude,#linkGo,#reserveFake,.primary):disabled{opacity:.55;cursor:not-allowed;box-shadow:none!important}
    html body .eleanore-app.v124.v125 #parentbar button:not(#askClaude):not(.pbclose),html body .eleanore-app.v124.v125 :is(#invShare,#invCopy,#invDl,.potactions button,.motbtn,.cardfooter button[data-open]){background:#fff!important;border:1px solid #b03a62!important;color:#b03a62!important;border-radius:999px!important;box-shadow:none!important}
    html body .eleanore-app.v124.v125 #parentbar button:not(#askClaude):not(.pbclose){min-height:48px}
    html body .eleanore-app.v124.v125 .invban.invban-sainte{object-position:center 34%}
    html body .eleanore-app.v124.v125 #parentbar{position:relative}
    html body .eleanore-app.v124.v125 #parentbar .pbclose{position:absolute;top:10px;right:10px;width:44px;height:44px;border-radius:50%;border:1px solid rgba(176,58,98,.25)!important;background:#fffaf4!important;color:#7d2f4f!important;font:400 26px/1 Georgia,serif!important;display:none;align-items:center;justify-content:center;padding:0!important;cursor:pointer;z-index:2}
    html body .eleanore-app.v124.v125.parentopen #parentbar .pbclose{display:inline-flex}
    /* Remplacer les couronnes typographiques décoratives par l'illustration, sans modifier les vrais boutons. */
    /* Les couronnes font deja partie du bandeau illustre : ne pas les doubler. */
    html body .eleanore-app.v124.v125[data-amb=sainte] .hero::before,html body .eleanore-app.v124.v125[data-amb=sainte] .hero::after{display:none!important;content:none!important}
    html body .eleanore-app.v124.v125[data-amb=sainte] .card::after{content:"";display:none!important}
    html body .eleanore-app.v124.v125[data-amb=sainte] .hero .eyebrow{display:inline-block;padding:6px 12px;border:1px solid #d8b65c;border-radius:20px;background:#fff9e9c9;color:#76518f!important;letter-spacing:.07em}
    html body .eleanore-app.v124.v125[data-amb=sainte] .mmenu .mfav .mi{background:url("${asset("act-favori-sainte.webp")}") center/contain no-repeat;font-size:0;color:transparent}
    html body .eleanore-app.v124.v125[data-amb=sainte] .hero .eyebrow::before{content:"";display:inline-block;width:14px;height:14px;vertical-align:-2px;margin-right:5px;background:url("${asset("deco-sainte-2.webp")}") center/contain no-repeat}

    /* BUG-001 — écran d'attente (aucune interface intermédiaire visible) */
    html body .eleanore-app.is-booting{min-height:100vh}
    html body .eleanore-app.is-booting > :not(.bootscreen):not(style):not(dialog){visibility:hidden!important}
    html body .eleanore-app .bootscreen{position:fixed;inset:0;z-index:2147483000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:#fbf6f0;color:#7d2f4f;font-family:Georgia,"Times New Roman",serif;text-align:center}
    html body .eleanore-app[data-amb="noel"] .bootscreen{background:#fbf5ee}
    html body .eleanore-app[data-amb="anniv"] .bootscreen{background:#fbf6fb}
    html body .eleanore-app[data-amb="sainte"] .bootscreen{background:#f8f4fb;color:#5f3f7a}
    html body .eleanore-app .bootscreen img{width:96px;height:96px;object-fit:contain;animation:eleBoot 1.6s ease-in-out infinite}
    html body .eleanore-app .bootscreen strong{font-size:26px;font-weight:400}
    html body .eleanore-app .bootscreen span{font:15px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;color:#6b5560}
    @keyframes eleBoot{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
    @media (prefers-reduced-motion:reduce){html body .eleanore-app .bootscreen img{animation:none}}

    /* BUG-002 — titre : une seule espace entre « envies » et « d’Eléanore » */
    html body .eleanore-app.v124.v125 .brand em{margin-left:0!important}

    /* BUG-003 — catégories : vraies flèches + points, plus de pseudo-flèches */
    html body .eleanore-app.v124.v125 .catrail::before,html body .eleanore-app.v124.v125 .catrail::after{display:none!important;content:none!important}
    html body .eleanore-app.v124.v125 .catrail{position:relative}
    html body .eleanore-app.v124.v125 .catrail .categories{scroll-padding-inline:48px}
    html body .eleanore-app.v124.v125 .catrail.has-overflow .categories{padding-right:52px!important}
    html body .eleanore-app.v124.v125 .catnav{position:absolute;top:calc(50% - 30px);z-index:6;width:44px;height:44px;border-radius:50%;border:1px solid rgba(176,58,98,.25);background:#fffaf4;color:#9d2f5a;box-shadow:0 3px 12px rgba(90,40,50,.18);display:grid;place-items:center;padding:0;cursor:pointer;font:400 30px/1 Georgia,serif}
    html body .eleanore-app.v124.v125 .catnav[hidden]{display:none!important}
    html body .eleanore-app.v124.v125 .catnav.prev{left:4px}html body .eleanore-app.v124.v125 .catnav.next{right:4px}
    html body .eleanore-app.v124.v125 .catnav span{margin-top:-4px}
    html body .eleanore-app.v124.v125 .catnav:focus-visible,html body .eleanore-app.v124.v125 .catdots button:focus-visible{outline:3px solid #9d2f5a;outline-offset:2px}
    html body .eleanore-app.v124.v125 .catdots{display:flex;justify-content:center;gap:4px;padding:2px 0 6px}
    html body .eleanore-app.v124.v125 .catdots:empty{display:none}
    html body .eleanore-app.v124.v125 .catdots button{width:24px;height:24px;border:0;background:none;padding:0;display:grid;place-items:center;cursor:pointer}
    html body .eleanore-app.v124.v125 .catdots button::before{content:"";width:8px;height:8px;border-radius:50%;background:#e4c9d2;transition:background .2s,transform .2s}
    html body .eleanore-app.v124.v125 .catdots button.on::before{background:#9d2f5a;transform:scale(1.15)}

    /* BUG-004 — lisibilité : plus aucun texte sous 11 px */
    html body .eleanore-app.v124.v125 .categories button{font-size:13px!important}
    @media (max-width:700px){html body .eleanore-app.v124.v125 .categories button{font-size:12px!important;letter-spacing:-.01em;white-space:nowrap!important;flex:0 0 auto!important;width:auto!important;min-width:104px!important;padding-left:12px!important;padding-right:12px!important}}
    /* Cibles tactiles : lien du titre et champs de recherche/budget sur tablette (relevés par l'audit, antérieurs à la 1.26) */
    html body .eleanore-app.v124.v125 a.brand{display:inline-flex!important;align-items:center;min-height:44px}
    @media (max-width:1099px){html body .eleanore-app.v124.v125 #search{min-height:44px!important;box-sizing:border-box}
      html body .eleanore-app.v124.v125 .custombudget>span{min-height:44px;display:flex!important;align-items:center;box-sizing:border-box}
      html body .eleanore-app.v124.v125 .custombudget #budget{min-height:0!important;height:auto!important;border:0!important;background:transparent!important;box-shadow:none!important;flex:1 1 auto;width:auto!important}}
    html body .eleanore-app.v124.v125 .categories button span{font-size:11px!important;opacity:1!important;color:#7a5560!important}
    html body .eleanore-app.v124.v125 .statepill{font-size:11px!important}
    html body .eleanore-app.v124.v125 .cardcategory{font-size:11px!important;letter-spacing:.06em}
    html body .eleanore-app.v124.v125 .agebadge,html body .eleanore-app.v124.v125 .enviebadge{font-size:12px!important}
    html body .eleanore-app.v124.v125 .price small{font-size:11px!important;color:#6f5a63!important}
    html body .eleanore-app.v124.v125 .eyebrow,html body .eleanore-app.v124.v125 .hero .eyebrow{font-size:12px!important}
    html body .eleanore-app.v124.v125 #showFavs #favCount,html body .eleanore-app.v124.v125 #myBookings #bookingCount,html body .eleanore-app.v124.v125 #favCount,html body .eleanore-app.v124.v125 #bookingCount{font-size:11px!important;font-weight:700}
    html body .eleanore-app.v124.v125 #guide p{font-size:13px!important}
    html body .eleanore-app.v124.v125 .finder label,html body .eleanore-app.v124.v125 label.custombudget,html body .eleanore-app.v124.v125 .custombudget span{font-size:12px!important}
    html body .eleanore-app.v124.v125 .envieadmin,html body .eleanore-app.v124.v125 .communtoggle,html body .eleanore-app.v124.v125 .communtoggle span{font-size:12px!important}

    /* BUG-004 — zones tactiles (téléphone et tablette) */
    @media (max-width:1024px){
      html body .eleanore-app.v124.v125 .cardfooter button,html body .eleanore-app.v124.v125[data-amb] .cardfooter.hasq button[data-open][data-open],html body .eleanore-app.v124.v125[data-amb] .cardfooter.hasq button.quickres,html body .eleanore-app.v124.v125 [data-budget],html body .eleanore-app.v124.v125 .finder select,html body .eleanore-app.v124.v125 #helpBottom{min-height:44px!important}
      html body .eleanore-app.v124.v125 #helpBottom{display:inline-flex!important;align-items:center}
    }
    html body .eleanore-app.v124.v125 .favhint button,html body .eleanore-app.v124.v125 .wbtns button[data-wx]{min-width:44px!important;min-height:44px!important}
    @media (max-width:700px){
      html body .eleanore-app.v124.v125 header nav > button,html body .eleanore-app.v124.v125 header nav > a{min-width:44px!important;min-height:44px!important}
      html body .eleanore-app.v124.v125 .msearch input{min-height:44px!important}
      html body .eleanore-app.v124.v125 #welcome button,html body .eleanore-app.v124.v125 .wbtns button,html body .eleanore-app.v124.v125 .favhint button{min-width:44px!important;min-height:44px!important}
    }

    /* S-505 — la fiche « Bon à savoir » (tailles, pointure, goûts) est de nouveau visible */
    html body .eleanore-app.v124.v125 #fiche:not([hidden]){display:block!important;margin:14px 0 4px;padding:14px 18px;border-radius:18px;background:rgba(255,250,244,.92);border:1px solid rgba(176,58,98,.14);box-shadow:0 4px 16px rgba(90,40,50,.06)}
    html body .eleanore-app.v124.v125 #fiche .fichehead{display:flex;align-items:center;gap:10px}
    html body .eleanore-app.v124.v125 #fiche .fichehead strong{font:400 18px/1.2 Georgia,"Times New Roman",serif;color:#7d2f4f}
    html body .eleanore-app.v124.v125 #fiche .fichehead p{margin:2px 0 0;font-size:13px;color:#6b5560}
    html body .eleanore-app.v124.v125 #fiche dl{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}
    html body .eleanore-app.v124.v125 #fiche dl div{display:flex;gap:6px;align-items:baseline;padding:6px 12px;border-radius:999px;background:#f6ece6}
    html body .eleanore-app.v124.v125 #fiche dt{font-size:12px;color:#7a5560}
    html body .eleanore-app.v124.v125 #fiche dd{margin:0;font-size:14px;font-weight:600;color:#4b2a37}
    /* S-701 — catégories qui débordent : la rangée commence au début, jamais rognée */
    html body .eleanore-app.v124.v125 .catrail.has-overflow .categories{justify-content:flex-start!important}
    @media (min-width:701px) and (max-width:1180px){
      html body .eleanore-app.v124.v125 .categories{gap:10px!important}
      html body .eleanore-app.v124.v125 .categories button{flex:0 0 auto!important;min-width:0!important;width:auto!important;padding-left:44px!important;padding-right:16px!important;white-space:nowrap!important}
    }

    /* 1.27.1 — PC (au-delà de 1180 px) : les 7 onglets avaient tous la même largeur (flex:1 1 0) ;
       « Moments à partager · À venir » est plus long que la moyenne et débordait sur « Autres idées »
       (vu en 1920 × 1080 et 1920 × 1200 sous Windows, et dans le banc dès 1440 px). Chaque onglet
       garde maintenant au moins la largeur de son texte, l'espace restant est réparti ; si la rangée
       ne tient plus, les flèches et les points du rail prennent le relais (BUG-003, S-701). */
    @media (min-width:1181px){
      html body .eleanore-app.v124.v125 .categories button{flex:1 1 auto!important;min-width:max-content!important;white-space:nowrap!important}
    }
    /* 1.27.2 — PC et tablette : Nono (::after, 28 px depuis 3 px) mordait de 4 px sur « Mes favoris »
       (l'emplacement du cœur caché ne faisait que 24 px). Le cœur caché ne prend plus de place et le
       texte commence après Nono, avec un petit écart. Le téléphone (≤ 700 px, icône seule) ne change pas. */
    @media (min-width:701px){
      html body .eleanore-app.v124.v125 #showFavs.favtop svg.bunny{display:none!important}
      html body .eleanore-app.v124.v125 #showFavs.favtop{padding-left:37px!important}
    }

    /* BUG-007 — « Revenir en haut » toujours lisible */
    html body .eleanore-app.v124.v125 .totop{color:#fff!important;display:grid!important;place-items:center!important}
    html body .eleanore-app.v124.v125 .totop svg{display:block}

    /* BUG-007 — menu mobile (☰) */
    html body .eleanore-app.v124.v125 .menubtn,html body .eleanore-app.v124.v125 .mmenu{display:none}
    @media (max-width:700px){
      html body .eleanore-app.v124.v125 #how{display:none!important}
      html body .eleanore-app.v124.v125 #parentToggle{display:none!important}
      html body .eleanore-app.v124.v125 .menubtn{display:grid;place-items:center;position:absolute;left:6px;top:8px;z-index:30;width:44px;height:44px;border:0;background:none;padding:0;cursor:pointer;color:#9d2f5a}
      html body .eleanore-app.v124.v125 .menubtn span,html body .eleanore-app.v124.v125 .menubtn span::before,html body .eleanore-app.v124.v125 .menubtn span::after{display:block;width:22px;height:2.5px;border-radius:2px;background:currentColor;position:relative}
      html body .eleanore-app.v124.v125 .menubtn span::before,html body .eleanore-app.v124.v125 .menubtn span::after{content:"";position:absolute;left:0}
      html body .eleanore-app.v124.v125 .menubtn span::before{top:-7px}html body .eleanore-app.v124.v125 .menubtn span::after{top:7px}
      html body .eleanore-app.v124.v125 .mmenu:not([hidden]){display:flex;flex-direction:column;position:fixed;z-index:2147483000;min-width:230px;padding:6px;border-radius:16px;background:#fffaf4;border:1px solid rgba(176,58,98,.18);box-shadow:0 12px 30px rgba(80,40,50,.22)}
      html body .eleanore-app.v124.v125 .mmenu button{display:flex;align-items:center;gap:12px;min-height:48px;padding:0 14px;border:0;background:none;border-radius:12px;font:500 16px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;color:#4b2a37;text-align:left;cursor:pointer}
      html body .eleanore-app.v124.v125 .mmenu button[hidden]{display:none}
      html body .eleanore-app.v124.v125 .mmenu button:hover,html body .eleanore-app.v124.v125 .mmenu button:focus-visible{background:#f6e7ec;outline:none}
      html body .eleanore-app.v124.v125 .mmenu .mi{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#f4e3e9;color:#9d2f5a;font-size:15px}
    }
  `;
  root.appendChild(cssV125);

  /* ---------- Nouvelle version en ligne ---------- */
  (function () {
    if (window.__eleanoreVerWatch || !window.__eleanoreAppFile) return; window.__eleanoreVerWatch = 1;
    var BOOT = "%%SITE%%/Documents%20partages/Interface-cadeaux/catalogue-app.js", last = 0, fresh = null, bar = null;
    var busy = function () { return !!document.querySelector("dialog[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement || {}).tagName || ""); };
    var show = function () {
      if (bar) return;
      bar = document.createElement("div"); bar.className = "newver"; bar.setAttribute("role", "status");
      bar.innerHTML = "<span>✨ Le site vient d’être mis à jour.</span><button type=\"button\">Recharger</button><button type=\"button\" class=\"nvx\" aria-label=\"Plus tard\">×</button>";
      bar.querySelector("button").onclick = function () { location.reload(); };
      bar.querySelector(".nvx").onclick = function () { bar.remove(); };
      root.appendChild(bar);
    };
    var check = function (fromHidden) {
      if (fresh) { fromHidden && !busy() ? location.reload() : show(); return; }
      if (Date.now() - last < 120000) return; last = Date.now();
      fetch(BOOT + "?v=" + Date.now(), { credentials: "include", cache: "no-store" }).then(function (r) { return r.ok ? r.text() : ""; }).then(function (t) {
        var m = /F = "([^"]+)"/.exec(t || "");
        if (m && m[1] !== window.__eleanoreAppFile) { fresh = m[1]; fromHidden && !busy() ? location.reload() : show(); }
      }).catch(function () { });
    };
    var hiddenAt = 0;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { hiddenAt = Date.now(); return; }
      check(hiddenAt && Date.now() - hiddenAt > 60000);
    });
    setInterval(function () { if (!document.hidden) check(false); }, 300000);
  })();

  return X;
};

