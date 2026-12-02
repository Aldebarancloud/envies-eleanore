define("0886c86a-efd9-4b9b-9e73-042994e72516_1.0.5",["@microsoft/sp-webpart-base","@microsoft/sp-http"],function(base,http){"use strict";
var APP="%%SITE%%/Documents%20partages/Interface-cadeaux/catalogue-app.js",loading=null;
function load(){if(window.__eleanoreAppClass)return Promise.resolve(window.__eleanoreAppClass);
if(!loading){loading=new Promise(function(res,rej){window.__eleanoreDefine=function(f){try{var m=f(base,http);window.__eleanoreAppClass=m&&m.default||m;res(window.__eleanoreAppClass)}catch(x){rej(x)}};
var s=document.createElement("script");s.src=(window.__eleanoreAppUrl||APP)+"?v="+Date.now();s.async=!0;s.onerror=function(){loading=null;rej(new Error("chargement"))};document.head.appendChild(s)})}
return loading}
var B=base.BaseClientSideWebPart;
function W(){var t=B.apply(this,arguments)||this;t.generation=0;return t}
W.prototype=Object.create(B.prototype,{constructor:{value:W,writable:!0,configurable:!0}});Object.setPrototypeOf(W,B);
W.prototype.render=function(){var self=this;load().then(function(C){self.__app=C;C.prototype.render.call(self)}).catch(function(){self.domElement.textContent="Le catalogue n’a pas pu être chargé. Actualisez la page."})};
W.prototype.onDispose=function(){if(this.__app&&this.__app.prototype.onDispose)this.__app.prototype.onDispose.call(this);else this.domElement.innerHTML=""};
return{__esModule:!0,default:W}});