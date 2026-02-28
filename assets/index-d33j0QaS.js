const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/aruco-BM-iQE4g.js","assets/aruco-CFuqNiZF.js","assets/apriltag_36h11-BaJw33bU.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const c of r)if(c.type==="childList")for(const u of c.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&a(u)}).observe(document,{childList:!0,subtree:!0});function n(r){const c={};return r.integrity&&(c.integrity=r.integrity),r.referrerPolicy&&(c.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?c.credentials="include":r.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(r){if(r.ep)return;r.ep=!0;const c=n(r);fetch(r.href,c)}})();var Yh={exports:{}},ul={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function hM(){if(I_)return ul;I_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function n(a,r,c){var u=null;if(c!==void 0&&(u=""+c),r.key!==void 0&&(u=""+r.key),"key"in r){c={};for(var f in r)f!=="key"&&(c[f]=r[f])}else c=r;return r=c.ref,{$$typeof:o,type:a,key:u,ref:r!==void 0?r:null,props:c}}return ul.Fragment=e,ul.jsx=n,ul.jsxs=n,ul}var P_;function dM(){return P_||(P_=1,Yh.exports=hM()),Yh.exports}var qe=dM(),jh={exports:{}},ft={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var B_;function pM(){if(B_)return ft;B_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),a=Symbol.for("react.strict_mode"),r=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),_=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),v=Symbol.iterator;function x(I){return I===null||typeof I!="object"?null:(I=v&&I[v]||I["@@iterator"],typeof I=="function"?I:null)}var b={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function y(I,ne,ge){this.props=I,this.context=ne,this.refs=M,this.updater=ge||b}y.prototype.isReactComponent={},y.prototype.setState=function(I,ne){if(typeof I!="object"&&typeof I!="function"&&I!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,I,ne,"setState")},y.prototype.forceUpdate=function(I){this.updater.enqueueForceUpdate(this,I,"forceUpdate")};function U(){}U.prototype=y.prototype;function N(I,ne,ge){this.props=I,this.context=ne,this.refs=M,this.updater=ge||b}var D=N.prototype=new U;D.constructor=N,T(D,y.prototype),D.isPureReactComponent=!0;var P=Array.isArray;function F(){}var O={H:null,A:null,T:null,S:null},W=Object.prototype.hasOwnProperty;function A(I,ne,ge){var Ce=ge.ref;return{$$typeof:o,type:I,key:ne,ref:Ce!==void 0?Ce:null,props:ge}}function w(I,ne){return A(I.type,ne,I.props)}function V(I){return typeof I=="object"&&I!==null&&I.$$typeof===o}function Q(I){var ne={"=":"=0",":":"=2"};return"$"+I.replace(/[=:]/g,function(ge){return ne[ge]})}var J=/\/+/g;function ue(I,ne){return typeof I=="object"&&I!==null&&I.key!=null?Q(""+I.key):ne.toString(36)}function ce(I){switch(I.status){case"fulfilled":return I.value;case"rejected":throw I.reason;default:switch(typeof I.status=="string"?I.then(F,F):(I.status="pending",I.then(function(ne){I.status==="pending"&&(I.status="fulfilled",I.value=ne)},function(ne){I.status==="pending"&&(I.status="rejected",I.reason=ne)})),I.status){case"fulfilled":return I.value;case"rejected":throw I.reason}}throw I}function B(I,ne,ge,Ce,He){var te=typeof I;(te==="undefined"||te==="boolean")&&(I=null);var he=!1;if(I===null)he=!0;else switch(te){case"bigint":case"string":case"number":he=!0;break;case"object":switch(I.$$typeof){case o:case e:he=!0;break;case _:return he=I._init,B(he(I._payload),ne,ge,Ce,He)}}if(he)return He=He(I),he=Ce===""?"."+ue(I,0):Ce,P(He)?(ge="",he!=null&&(ge=he.replace(J,"$&/")+"/"),B(He,ne,ge,"",function(be){return be})):He!=null&&(V(He)&&(He=w(He,ge+(He.key==null||I&&I.key===He.key?"":(""+He.key).replace(J,"$&/")+"/")+he)),ne.push(He)),1;he=0;var re=Ce===""?".":Ce+":";if(P(I))for(var Te=0;Te<I.length;Te++)Ce=I[Te],te=re+ue(Ce,Te),he+=B(Ce,ne,ge,te,He);else if(Te=x(I),typeof Te=="function")for(I=Te.call(I),Te=0;!(Ce=I.next()).done;)Ce=Ce.value,te=re+ue(Ce,Te++),he+=B(Ce,ne,ge,te,He);else if(te==="object"){if(typeof I.then=="function")return B(ce(I),ne,ge,Ce,He);throw ne=String(I),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(I).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.")}return he}function H(I,ne,ge){if(I==null)return I;var Ce=[],He=0;return B(I,Ce,"","",function(te){return ne.call(ge,te,He++)}),Ce}function ie(I){if(I._status===-1){var ne=I._result;ne=ne(),ne.then(function(ge){(I._status===0||I._status===-1)&&(I._status=1,I._result=ge)},function(ge){(I._status===0||I._status===-1)&&(I._status=2,I._result=ge)}),I._status===-1&&(I._status=0,I._result=ne)}if(I._status===1)return I._result.default;throw I._result}var Me=typeof reportError=="function"?reportError:function(I){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ne=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof I=="object"&&I!==null&&typeof I.message=="string"?String(I.message):String(I),error:I});if(!window.dispatchEvent(ne))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",I);return}console.error(I)},ye={map:H,forEach:function(I,ne,ge){H(I,function(){ne.apply(this,arguments)},ge)},count:function(I){var ne=0;return H(I,function(){ne++}),ne},toArray:function(I){return H(I,function(ne){return ne})||[]},only:function(I){if(!V(I))throw Error("React.Children.only expected to receive a single React element child.");return I}};return ft.Activity=g,ft.Children=ye,ft.Component=y,ft.Fragment=n,ft.Profiler=r,ft.PureComponent=N,ft.StrictMode=a,ft.Suspense=p,ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=O,ft.__COMPILER_RUNTIME={__proto__:null,c:function(I){return O.H.useMemoCache(I)}},ft.cache=function(I){return function(){return I.apply(null,arguments)}},ft.cacheSignal=function(){return null},ft.cloneElement=function(I,ne,ge){if(I==null)throw Error("The argument must be a React element, but you passed "+I+".");var Ce=T({},I.props),He=I.key;if(ne!=null)for(te in ne.key!==void 0&&(He=""+ne.key),ne)!W.call(ne,te)||te==="key"||te==="__self"||te==="__source"||te==="ref"&&ne.ref===void 0||(Ce[te]=ne[te]);var te=arguments.length-2;if(te===1)Ce.children=ge;else if(1<te){for(var he=Array(te),re=0;re<te;re++)he[re]=arguments[re+2];Ce.children=he}return A(I.type,He,Ce)},ft.createContext=function(I){return I={$$typeof:u,_currentValue:I,_currentValue2:I,_threadCount:0,Provider:null,Consumer:null},I.Provider=I,I.Consumer={$$typeof:c,_context:I},I},ft.createElement=function(I,ne,ge){var Ce,He={},te=null;if(ne!=null)for(Ce in ne.key!==void 0&&(te=""+ne.key),ne)W.call(ne,Ce)&&Ce!=="key"&&Ce!=="__self"&&Ce!=="__source"&&(He[Ce]=ne[Ce]);var he=arguments.length-2;if(he===1)He.children=ge;else if(1<he){for(var re=Array(he),Te=0;Te<he;Te++)re[Te]=arguments[Te+2];He.children=re}if(I&&I.defaultProps)for(Ce in he=I.defaultProps,he)He[Ce]===void 0&&(He[Ce]=he[Ce]);return A(I,te,He)},ft.createRef=function(){return{current:null}},ft.forwardRef=function(I){return{$$typeof:f,render:I}},ft.isValidElement=V,ft.lazy=function(I){return{$$typeof:_,_payload:{_status:-1,_result:I},_init:ie}},ft.memo=function(I,ne){return{$$typeof:d,type:I,compare:ne===void 0?null:ne}},ft.startTransition=function(I){var ne=O.T,ge={};O.T=ge;try{var Ce=I(),He=O.S;He!==null&&He(ge,Ce),typeof Ce=="object"&&Ce!==null&&typeof Ce.then=="function"&&Ce.then(F,Me)}catch(te){Me(te)}finally{ne!==null&&ge.types!==null&&(ne.types=ge.types),O.T=ne}},ft.unstable_useCacheRefresh=function(){return O.H.useCacheRefresh()},ft.use=function(I){return O.H.use(I)},ft.useActionState=function(I,ne,ge){return O.H.useActionState(I,ne,ge)},ft.useCallback=function(I,ne){return O.H.useCallback(I,ne)},ft.useContext=function(I){return O.H.useContext(I)},ft.useDebugValue=function(){},ft.useDeferredValue=function(I,ne){return O.H.useDeferredValue(I,ne)},ft.useEffect=function(I,ne){return O.H.useEffect(I,ne)},ft.useEffectEvent=function(I){return O.H.useEffectEvent(I)},ft.useId=function(){return O.H.useId()},ft.useImperativeHandle=function(I,ne,ge){return O.H.useImperativeHandle(I,ne,ge)},ft.useInsertionEffect=function(I,ne){return O.H.useInsertionEffect(I,ne)},ft.useLayoutEffect=function(I,ne){return O.H.useLayoutEffect(I,ne)},ft.useMemo=function(I,ne){return O.H.useMemo(I,ne)},ft.useOptimistic=function(I,ne){return O.H.useOptimistic(I,ne)},ft.useReducer=function(I,ne,ge){return O.H.useReducer(I,ne,ge)},ft.useRef=function(I){return O.H.useRef(I)},ft.useState=function(I){return O.H.useState(I)},ft.useSyncExternalStore=function(I,ne,ge){return O.H.useSyncExternalStore(I,ne,ge)},ft.useTransition=function(){return O.H.useTransition()},ft.version="19.2.4",ft}var F_;function Op(){return F_||(F_=1,jh.exports=pM()),jh.exports}var yt=Op(),Zh={exports:{}},fl={},Kh={exports:{}},Qh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function mM(){return z_||(z_=1,(function(o){function e(B,H){var ie=B.length;B.push(H);e:for(;0<ie;){var Me=ie-1>>>1,ye=B[Me];if(0<r(ye,H))B[Me]=H,B[ie]=ye,ie=Me;else break e}}function n(B){return B.length===0?null:B[0]}function a(B){if(B.length===0)return null;var H=B[0],ie=B.pop();if(ie!==H){B[0]=ie;e:for(var Me=0,ye=B.length,I=ye>>>1;Me<I;){var ne=2*(Me+1)-1,ge=B[ne],Ce=ne+1,He=B[Ce];if(0>r(ge,ie))Ce<ye&&0>r(He,ge)?(B[Me]=He,B[Ce]=ie,Me=Ce):(B[Me]=ge,B[ne]=ie,Me=ne);else if(Ce<ye&&0>r(He,ie))B[Me]=He,B[Ce]=ie,Me=Ce;else break e}}return H}function r(B,H){var ie=B.sortIndex-H.sortIndex;return ie!==0?ie:B.id-H.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var u=Date,f=u.now();o.unstable_now=function(){return u.now()-f}}var p=[],d=[],_=1,g=null,v=3,x=!1,b=!1,T=!1,M=!1,y=typeof setTimeout=="function"?setTimeout:null,U=typeof clearTimeout=="function"?clearTimeout:null,N=typeof setImmediate<"u"?setImmediate:null;function D(B){for(var H=n(d);H!==null;){if(H.callback===null)a(d);else if(H.startTime<=B)a(d),H.sortIndex=H.expirationTime,e(p,H);else break;H=n(d)}}function P(B){if(T=!1,D(B),!b)if(n(p)!==null)b=!0,F||(F=!0,Q());else{var H=n(d);H!==null&&ce(P,H.startTime-B)}}var F=!1,O=-1,W=5,A=-1;function w(){return M?!0:!(o.unstable_now()-A<W)}function V(){if(M=!1,F){var B=o.unstable_now();A=B;var H=!0;try{e:{b=!1,T&&(T=!1,U(O),O=-1),x=!0;var ie=v;try{t:{for(D(B),g=n(p);g!==null&&!(g.expirationTime>B&&w());){var Me=g.callback;if(typeof Me=="function"){g.callback=null,v=g.priorityLevel;var ye=Me(g.expirationTime<=B);if(B=o.unstable_now(),typeof ye=="function"){g.callback=ye,D(B),H=!0;break t}g===n(p)&&a(p),D(B)}else a(p);g=n(p)}if(g!==null)H=!0;else{var I=n(d);I!==null&&ce(P,I.startTime-B),H=!1}}break e}finally{g=null,v=ie,x=!1}H=void 0}}finally{H?Q():F=!1}}}var Q;if(typeof N=="function")Q=function(){N(V)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,ue=J.port2;J.port1.onmessage=V,Q=function(){ue.postMessage(null)}}else Q=function(){y(V,0)};function ce(B,H){O=y(function(){B(o.unstable_now())},H)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(B){B.callback=null},o.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):W=0<B?Math.floor(1e3/B):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(B){switch(v){case 1:case 2:case 3:var H=3;break;default:H=v}var ie=v;v=H;try{return B()}finally{v=ie}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(B,H){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var ie=v;v=B;try{return H()}finally{v=ie}},o.unstable_scheduleCallback=function(B,H,ie){var Me=o.unstable_now();switch(typeof ie=="object"&&ie!==null?(ie=ie.delay,ie=typeof ie=="number"&&0<ie?Me+ie:Me):ie=Me,B){case 1:var ye=-1;break;case 2:ye=250;break;case 5:ye=1073741823;break;case 4:ye=1e4;break;default:ye=5e3}return ye=ie+ye,B={id:_++,callback:H,priorityLevel:B,startTime:ie,expirationTime:ye,sortIndex:-1},ie>Me?(B.sortIndex=ie,e(d,B),n(p)===null&&B===n(d)&&(T?(U(O),O=-1):T=!0,ce(P,ie-Me))):(B.sortIndex=ye,e(p,B),b||x||(b=!0,F||(F=!0,Q()))),B},o.unstable_shouldYield=w,o.unstable_wrapCallback=function(B){var H=v;return function(){var ie=v;v=H;try{return B.apply(this,arguments)}finally{v=ie}}}})(Qh)),Qh}var H_;function gM(){return H_||(H_=1,Kh.exports=mM()),Kh.exports}var Jh={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var G_;function _M(){if(G_)return Bn;G_=1;var o=Op();function e(p){var d="https://react.dev/errors/"+p;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var _=2;_<arguments.length;_++)d+="&args[]="+encodeURIComponent(arguments[_])}return"Minified React error #"+p+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var a={d:{f:n,r:function(){throw Error(e(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},r=Symbol.for("react.portal");function c(p,d,_){var g=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:r,key:g==null?null:""+g,children:p,containerInfo:d,implementation:_}}var u=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function f(p,d){if(p==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,Bn.createPortal=function(p,d){var _=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(e(299));return c(p,d,null,_)},Bn.flushSync=function(p){var d=u.T,_=a.p;try{if(u.T=null,a.p=2,p)return p()}finally{u.T=d,a.p=_,a.d.f()}},Bn.preconnect=function(p,d){typeof p=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,a.d.C(p,d))},Bn.prefetchDNS=function(p){typeof p=="string"&&a.d.D(p)},Bn.preinit=function(p,d){if(typeof p=="string"&&d&&typeof d.as=="string"){var _=d.as,g=f(_,d.crossOrigin),v=typeof d.integrity=="string"?d.integrity:void 0,x=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;_==="style"?a.d.S(p,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:g,integrity:v,fetchPriority:x}):_==="script"&&a.d.X(p,{crossOrigin:g,integrity:v,fetchPriority:x,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},Bn.preinitModule=function(p,d){if(typeof p=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var _=f(d.as,d.crossOrigin);a.d.M(p,{crossOrigin:_,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&a.d.M(p)},Bn.preload=function(p,d){if(typeof p=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var _=d.as,g=f(_,d.crossOrigin);a.d.L(p,_,{crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},Bn.preloadModule=function(p,d){if(typeof p=="string")if(d){var _=f(d.as,d.crossOrigin);a.d.m(p,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:_,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else a.d.m(p)},Bn.requestFormReset=function(p){a.d.r(p)},Bn.unstable_batchedUpdates=function(p,d){return p(d)},Bn.useFormState=function(p,d,_){return u.H.useFormState(p,d,_)},Bn.useFormStatus=function(){return u.H.useHostTransitionStatus()},Bn.version="19.2.4",Bn}var V_;function vM(){if(V_)return Jh.exports;V_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Jh.exports=_M(),Jh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_;function xM(){if(k_)return fl;k_=1;var o=gM(),e=Op(),n=vM();function a(t){var i="https://react.dev/errors/"+t;if(1<arguments.length){i+="?args[]="+encodeURIComponent(arguments[1]);for(var s=2;s<arguments.length;s++)i+="&args[]="+encodeURIComponent(arguments[s])}return"Minified React error #"+t+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function r(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){var i=t,s=t;if(t.alternate)for(;i.return;)i=i.return;else{t=i;do i=t,(i.flags&4098)!==0&&(s=i.return),t=i.return;while(t)}return i.tag===3?s:null}function u(t){if(t.tag===13){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function f(t){if(t.tag===31){var i=t.memoizedState;if(i===null&&(t=t.alternate,t!==null&&(i=t.memoizedState)),i!==null)return i.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(a(188))}function d(t){var i=t.alternate;if(!i){if(i=c(t),i===null)throw Error(a(188));return i!==t?null:t}for(var s=t,l=i;;){var h=s.return;if(h===null)break;var m=h.alternate;if(m===null){if(l=h.return,l!==null){s=l;continue}break}if(h.child===m.child){for(m=h.child;m;){if(m===s)return p(h),t;if(m===l)return p(h),i;m=m.sibling}throw Error(a(188))}if(s.return!==l.return)s=h,l=m;else{for(var S=!1,R=h.child;R;){if(R===s){S=!0,s=h,l=m;break}if(R===l){S=!0,l=h,s=m;break}R=R.sibling}if(!S){for(R=m.child;R;){if(R===s){S=!0,s=m,l=h;break}if(R===l){S=!0,l=m,s=h;break}R=R.sibling}if(!S)throw Error(a(189))}}if(s.alternate!==l)throw Error(a(190))}if(s.tag!==3)throw Error(a(188));return s.stateNode.current===s?t:i}function _(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t;for(t=t.child;t!==null;){if(i=_(t),i!==null)return i;t=t.sibling}return null}var g=Object.assign,v=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),b=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),y=Symbol.for("react.profiler"),U=Symbol.for("react.consumer"),N=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),O=Symbol.for("react.memo"),W=Symbol.for("react.lazy"),A=Symbol.for("react.activity"),w=Symbol.for("react.memo_cache_sentinel"),V=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=V&&t[V]||t["@@iterator"],typeof t=="function"?t:null)}var J=Symbol.for("react.client.reference");function ue(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===J?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case T:return"Fragment";case y:return"Profiler";case M:return"StrictMode";case P:return"Suspense";case F:return"SuspenseList";case A:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case b:return"Portal";case N:return t.displayName||"Context";case U:return(t._context.displayName||"Context")+".Consumer";case D:var i=t.render;return t=t.displayName,t||(t=i.displayName||i.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case O:return i=t.displayName||null,i!==null?i:ue(t.type)||"Memo";case W:i=t._payload,t=t._init;try{return ue(t(i))}catch{}}return null}var ce=Array.isArray,B=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,H=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ie={pending:!1,data:null,method:null,action:null},Me=[],ye=-1;function I(t){return{current:t}}function ne(t){0>ye||(t.current=Me[ye],Me[ye]=null,ye--)}function ge(t,i){ye++,Me[ye]=t.current,t.current=i}var Ce=I(null),He=I(null),te=I(null),he=I(null);function re(t,i){switch(ge(te,i),ge(He,t),ge(Ce,null),i.nodeType){case 9:case 11:t=(t=i.documentElement)&&(t=t.namespaceURI)?a_(t):0;break;default:if(t=i.tagName,i=i.namespaceURI)i=a_(i),t=s_(i,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ne(Ce),ge(Ce,t)}function Te(){ne(Ce),ne(He),ne(te)}function be(t){t.memoizedState!==null&&ge(he,t);var i=Ce.current,s=s_(i,t.type);i!==s&&(ge(He,t),ge(Ce,s))}function je(t){He.current===t&&(ne(Ce),ne(He)),he.current===t&&(ne(he),rl._currentValue=ie)}var ut,at;function ot(t){if(ut===void 0)try{throw Error()}catch(s){var i=s.stack.trim().match(/\n( *(at )?)/);ut=i&&i[1]||"",at=-1<s.stack.indexOf(`
    at`)?" (<anonymous>)":-1<s.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ut+t+at}var pt=!1;function st(t,i){if(!t||pt)return"";pt=!0;var s=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(i){var _e=function(){throw Error()};if(Object.defineProperty(_e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_e,[])}catch(le){var se=le}Reflect.construct(t,[],_e)}else{try{_e.call()}catch(le){se=le}t.call(_e.prototype)}}else{try{throw Error()}catch(le){se=le}(_e=t())&&typeof _e.catch=="function"&&_e.catch(function(){})}}catch(le){if(le&&se&&typeof le.stack=="string")return[le.stack,se.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var h=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");h&&h.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=l.DetermineComponentFrameRoot(),S=m[0],R=m[1];if(S&&R){var z=S.split(`
`),ee=R.split(`
`);for(h=l=0;l<z.length&&!z[l].includes("DetermineComponentFrameRoot");)l++;for(;h<ee.length&&!ee[h].includes("DetermineComponentFrameRoot");)h++;if(l===z.length||h===ee.length)for(l=z.length-1,h=ee.length-1;1<=l&&0<=h&&z[l]!==ee[h];)h--;for(;1<=l&&0<=h;l--,h--)if(z[l]!==ee[h]){if(l!==1||h!==1)do if(l--,h--,0>h||z[l]!==ee[h]){var pe=`
`+z[l].replace(" at new "," at ");return t.displayName&&pe.includes("<anonymous>")&&(pe=pe.replace("<anonymous>",t.displayName)),pe}while(1<=l&&0<=h);break}}}finally{pt=!1,Error.prepareStackTrace=s}return(s=t?t.displayName||t.name:"")?ot(s):""}function Qt(t,i){switch(t.tag){case 26:case 27:case 5:return ot(t.type);case 16:return ot("Lazy");case 13:return t.child!==i&&i!==null?ot("Suspense Fallback"):ot("Suspense");case 19:return ot("SuspenseList");case 0:case 15:return st(t.type,!1);case 11:return st(t.type.render,!1);case 1:return st(t.type,!0);case 31:return ot("Activity");default:return""}}function G(t){try{var i="",s=null;do i+=Qt(t,s),s=t,t=t.return;while(t);return i}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ot=Object.prototype.hasOwnProperty,St=o.unstable_scheduleCallback,It=o.unstable_cancelCallback,We=o.unstable_shouldYield,L=o.unstable_requestPaint,E=o.unstable_now,q=o.unstable_getCurrentPriorityLevel,de=o.unstable_ImmediatePriority,xe=o.unstable_UserBlockingPriority,fe=o.unstable_NormalPriority,Ye=o.unstable_LowPriority,De=o.unstable_IdlePriority,Ue=o.log,Ve=o.unstable_setDisableYieldValue,Se=null,Ae=null;function Pe(t){if(typeof Ue=="function"&&Ve(t),Ae&&typeof Ae.setStrictMode=="function")try{Ae.setStrictMode(Se,t)}catch{}}var Fe=Math.clz32?Math.clz32:X,Ne=Math.log,mt=Math.LN2;function X(t){return t>>>=0,t===0?32:31-(Ne(t)/mt|0)|0}var Oe=256,Re=262144,ze=4194304;function Ee(t){var i=t&42;if(i!==0)return i;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ve(t,i,s){var l=t.pendingLanes;if(l===0)return 0;var h=0,m=t.suspendedLanes,S=t.pingedLanes;t=t.warmLanes;var R=l&134217727;return R!==0?(l=R&~m,l!==0?h=Ee(l):(S&=R,S!==0?h=Ee(S):s||(s=R&~t,s!==0&&(h=Ee(s))))):(R=l&~m,R!==0?h=Ee(R):S!==0?h=Ee(S):s||(s=l&~t,s!==0&&(h=Ee(s)))),h===0?0:i!==0&&i!==h&&(i&m)===0&&(m=h&-h,s=i&-i,m>=s||m===32&&(s&4194048)!==0)?i:h}function we(t,i){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&i)===0}function lt(t,i){switch(t){case 1:case 2:case 4:case 8:case 64:return i+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ht(){var t=ze;return ze<<=1,(ze&62914560)===0&&(ze=4194304),t}function Nt(t){for(var i=[],s=0;31>s;s++)i.push(t);return i}function Pn(t,i){t.pendingLanes|=i,i!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ri(t,i,s,l,h,m){var S=t.pendingLanes;t.pendingLanes=s,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=s,t.entangledLanes&=s,t.errorRecoveryDisabledLanes&=s,t.shellSuspendCounter=0;var R=t.entanglements,z=t.expirationTimes,ee=t.hiddenUpdates;for(s=S&~s;0<s;){var pe=31-Fe(s),_e=1<<pe;R[pe]=0,z[pe]=-1;var se=ee[pe];if(se!==null)for(ee[pe]=null,pe=0;pe<se.length;pe++){var le=se[pe];le!==null&&(le.lane&=-536870913)}s&=~_e}l!==0&&Il(t,l,0),m!==0&&h===0&&t.tag!==0&&(t.suspendedLanes|=m&~(S&~i))}function Il(t,i,s){t.pendingLanes|=i,t.suspendedLanes&=~i;var l=31-Fe(i);t.entangledLanes|=i,t.entanglements[l]=t.entanglements[l]|1073741824|s&261930}function vo(t,i){var s=t.entangledLanes|=i;for(t=t.entanglements;s;){var l=31-Fe(s),h=1<<l;h&i|t[l]&i&&(t[l]|=i),s&=~h}}function Js(t,i){var s=i&-i;return s=(s&42)!==0?1:xo(s),(s&(t.suspendedLanes|i))!==0?0:s}function xo(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function $s(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function yo(){var t=H.p;return t!==0?t:(t=window.event,t===void 0?32:C_(t.type))}function Hi(t,i){var s=H.p;try{return H.p=t,i()}finally{H.p=s}}var hi=Math.random().toString(36).slice(2),un="__reactFiber$"+hi,Tn="__reactProps$"+hi,Ci="__reactContainer$"+hi,er="__reactEvents$"+hi,tr="__reactListeners$"+hi,Pl="__reactHandles$"+hi,So="__reactResources$"+hi,ys="__reactMarker$"+hi;function Mo(t){delete t[un],delete t[Tn],delete t[er],delete t[tr],delete t[Pl]}function Pa(t){var i=t[un];if(i)return i;for(var s=t.parentNode;s;){if(i=s[Ci]||s[un]){if(s=i.alternate,i.child!==null||s!==null&&s.child!==null)for(t=h_(t);t!==null;){if(s=t[un])return s;t=h_(t)}return i}t=s,s=t.parentNode}return null}function Ba(t){if(t=t[un]||t[Ci]){var i=t.tag;if(i===5||i===6||i===13||i===31||i===26||i===27||i===3)return t}return null}function Ss(t){var i=t.tag;if(i===5||i===26||i===27||i===6)return t.stateNode;throw Error(a(33))}function Fa(t){var i=t[So];return i||(i=t[So]={hoistableStyles:new Map,hoistableScripts:new Map}),i}function C(t){t[ys]=!0}var Y=new Set,oe={};function ae(t,i){K(t,i),K(t+"Capture",i)}function K(t,i){for(oe[t]=i,t=0;t<i.length;t++)Y.add(i[t])}var Le=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ge={},Ie={};function ke(t){return Ot.call(Ie,t)?!0:Ot.call(Ge,t)?!1:Le.test(t)?Ie[t]=!0:(Ge[t]=!0,!1)}function Ze(t,i,s){if(ke(i))if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":t.removeAttribute(i);return;case"boolean":var l=i.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){t.removeAttribute(i);return}}t.setAttribute(i,""+s)}}function tt(t,i,s){if(s===null)t.removeAttribute(i);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttribute(i,""+s)}}function Ke(t,i,s,l){if(l===null)t.removeAttribute(s);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(s);return}t.setAttributeNS(i,s,""+l)}}function nt(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Pt(t){var i=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function nn(t,i,s){var l=Object.getOwnPropertyDescriptor(t.constructor.prototype,i);if(!t.hasOwnProperty(i)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var h=l.get,m=l.set;return Object.defineProperty(t,i,{configurable:!0,get:function(){return h.call(this)},set:function(S){s=""+S,m.call(this,S)}}),Object.defineProperty(t,i,{enumerable:l.enumerable}),{getValue:function(){return s},setValue:function(S){s=""+S},stopTracking:function(){t._valueTracker=null,delete t[i]}}}}function Jt(t){if(!t._valueTracker){var i=Pt(t)?"checked":"value";t._valueTracker=nn(t,i,""+t[i])}}function zt(t){if(!t)return!1;var i=t._valueTracker;if(!i)return!0;var s=i.getValue(),l="";return t&&(l=Pt(t)?t.checked?"true":"false":t.value),t=l,t!==s?(i.setValue(t),!0):!1}function Je(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var Bt=/[\n"\\]/g;function ct(t){return t.replace(Bt,function(i){return"\\"+i.charCodeAt(0).toString(16)+" "})}function An(t,i,s,l,h,m,S,R){t.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?t.type=S:t.removeAttribute("type"),i!=null?S==="number"?(i===0&&t.value===""||t.value!=i)&&(t.value=""+nt(i)):t.value!==""+nt(i)&&(t.value=""+nt(i)):S!=="submit"&&S!=="reset"||t.removeAttribute("value"),i!=null?Rn(t,S,nt(i)):s!=null?Rn(t,S,nt(s)):l!=null&&t.removeAttribute("value"),h==null&&m!=null&&(t.defaultChecked=!!m),h!=null&&(t.checked=h&&typeof h!="function"&&typeof h!="symbol"),R!=null&&typeof R!="function"&&typeof R!="symbol"&&typeof R!="boolean"?t.name=""+nt(R):t.removeAttribute("name")}function aa(t,i,s,l,h,m,S,R){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.type=m),i!=null||s!=null){if(!(m!=="submit"&&m!=="reset"||i!=null)){Jt(t);return}s=s!=null?""+nt(s):"",i=i!=null?""+nt(i):s,R||i===t.value||(t.value=i),t.defaultValue=i}l=l??h,l=typeof l!="function"&&typeof l!="symbol"&&!!l,t.checked=R?t.checked:!!l,t.defaultChecked=!!l,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(t.name=S),Jt(t)}function Rn(t,i,s){i==="number"&&Je(t.ownerDocument)===t||t.defaultValue===""+s||(t.defaultValue=""+s)}function di(t,i,s,l){if(t=t.options,i){i={};for(var h=0;h<s.length;h++)i["$"+s[h]]=!0;for(s=0;s<t.length;s++)h=i.hasOwnProperty("$"+t[s].value),t[s].selected!==h&&(t[s].selected=h),h&&l&&(t[s].defaultSelected=!0)}else{for(s=""+nt(s),i=null,h=0;h<t.length;h++){if(t[h].value===s){t[h].selected=!0,l&&(t[h].defaultSelected=!0);return}i!==null||t[h].disabled||(i=t[h])}i!==null&&(i.selected=!0)}}function Gt(t,i,s){if(i!=null&&(i=""+nt(i),i!==t.value&&(t.value=i),s==null)){t.defaultValue!==i&&(t.defaultValue=i);return}t.defaultValue=s!=null?""+nt(s):""}function Cn(t,i,s,l){if(i==null){if(l!=null){if(s!=null)throw Error(a(92));if(ce(l)){if(1<l.length)throw Error(a(93));l=l[0]}s=l}s==null&&(s=""),i=s}s=nt(i),t.defaultValue=s,l=t.textContent,l===s&&l!==""&&l!==null&&(t.value=l),Jt(t)}function gn(t,i){if(i){var s=t.firstChild;if(s&&s===t.lastChild&&s.nodeType===3){s.nodeValue=i;return}}t.textContent=i}var wn=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dn(t,i,s){var l=i.indexOf("--")===0;s==null||typeof s=="boolean"||s===""?l?t.setProperty(i,""):i==="float"?t.cssFloat="":t[i]="":l?t.setProperty(i,s):typeof s!="number"||s===0||wn.has(i)?i==="float"?t.cssFloat=s:t[i]=(""+s).trim():t[i]=s+"px"}function nr(t,i,s){if(i!=null&&typeof i!="object")throw Error(a(62));if(t=t.style,s!=null){for(var l in s)!s.hasOwnProperty(l)||i!=null&&i.hasOwnProperty(l)||(l.indexOf("--")===0?t.setProperty(l,""):l==="float"?t.cssFloat="":t[l]="");for(var h in i)l=i[h],i.hasOwnProperty(h)&&s[h]!==l&&Dn(t,h,l)}else for(var m in i)i.hasOwnProperty(m)&&Dn(t,m,i[m])}function wi(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ly=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),cy=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Bl(t){return cy.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function sa(){}var ku=null;function Xu(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ir=null,ar=null;function im(t){var i=Ba(t);if(i&&(t=i.stateNode)){var s=t[Tn]||null;e:switch(t=i.stateNode,i.type){case"input":if(An(t,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name),i=s.name,s.type==="radio"&&i!=null){for(s=t;s.parentNode;)s=s.parentNode;for(s=s.querySelectorAll('input[name="'+ct(""+i)+'"][type="radio"]'),i=0;i<s.length;i++){var l=s[i];if(l!==t&&l.form===t.form){var h=l[Tn]||null;if(!h)throw Error(a(90));An(l,h.value,h.defaultValue,h.defaultValue,h.checked,h.defaultChecked,h.type,h.name)}}for(i=0;i<s.length;i++)l=s[i],l.form===t.form&&zt(l)}break e;case"textarea":Gt(t,s.value,s.defaultValue);break e;case"select":i=s.value,i!=null&&di(t,!!s.multiple,i,!1)}}}var Wu=!1;function am(t,i,s){if(Wu)return t(i,s);Wu=!0;try{var l=t(i);return l}finally{if(Wu=!1,(ir!==null||ar!==null)&&(Ec(),ir&&(i=ir,t=ar,ar=ir=null,im(i),t)))for(i=0;i<t.length;i++)im(t[i])}}function bo(t,i){var s=t.stateNode;if(s===null)return null;var l=s[Tn]||null;if(l===null)return null;s=l[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(t=t.type,l=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!l;break e;default:t=!1}if(t)return null;if(s&&typeof s!="function")throw Error(a(231,i,typeof s));return s}var ra=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qu=!1;if(ra)try{var Eo={};Object.defineProperty(Eo,"passive",{get:function(){qu=!0}}),window.addEventListener("test",Eo,Eo),window.removeEventListener("test",Eo,Eo)}catch{qu=!1}var za=null,Yu=null,Fl=null;function sm(){if(Fl)return Fl;var t,i=Yu,s=i.length,l,h="value"in za?za.value:za.textContent,m=h.length;for(t=0;t<s&&i[t]===h[t];t++);var S=s-t;for(l=1;l<=S&&i[s-l]===h[m-l];l++);return Fl=h.slice(t,1<l?1-l:void 0)}function zl(t){var i=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&i===13&&(t=13)):t=i,t===10&&(t=13),32<=t||t===13?t:0}function Hl(){return!0}function rm(){return!1}function jn(t){function i(s,l,h,m,S){this._reactName=s,this._targetInst=h,this.type=l,this.nativeEvent=m,this.target=S,this.currentTarget=null;for(var R in t)t.hasOwnProperty(R)&&(s=t[R],this[R]=s?s(m):m[R]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Hl:rm,this.isPropagationStopped=rm,this}return g(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var s=this.nativeEvent;s&&(s.preventDefault?s.preventDefault():typeof s.returnValue!="unknown"&&(s.returnValue=!1),this.isDefaultPrevented=Hl)},stopPropagation:function(){var s=this.nativeEvent;s&&(s.stopPropagation?s.stopPropagation():typeof s.cancelBubble!="unknown"&&(s.cancelBubble=!0),this.isPropagationStopped=Hl)},persist:function(){},isPersistent:Hl}),i}var Ms={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gl=jn(Ms),To=g({},Ms,{view:0,detail:0}),uy=jn(To),ju,Zu,Ao,Vl=g({},To,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Qu,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ao&&(Ao&&t.type==="mousemove"?(ju=t.screenX-Ao.screenX,Zu=t.screenY-Ao.screenY):Zu=ju=0,Ao=t),ju)},movementY:function(t){return"movementY"in t?t.movementY:Zu}}),om=jn(Vl),fy=g({},Vl,{dataTransfer:0}),hy=jn(fy),dy=g({},To,{relatedTarget:0}),Ku=jn(dy),py=g({},Ms,{animationName:0,elapsedTime:0,pseudoElement:0}),my=jn(py),gy=g({},Ms,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),_y=jn(gy),vy=g({},Ms,{data:0}),lm=jn(vy),xy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},yy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Sy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function My(t){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(t):(t=Sy[t])?!!i[t]:!1}function Qu(){return My}var by=g({},To,{key:function(t){if(t.key){var i=xy[t.key]||t.key;if(i!=="Unidentified")return i}return t.type==="keypress"?(t=zl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?yy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Qu,charCode:function(t){return t.type==="keypress"?zl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ey=jn(by),Ty=g({},Vl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cm=jn(Ty),Ay=g({},To,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Qu}),Ry=jn(Ay),Cy=g({},Ms,{propertyName:0,elapsedTime:0,pseudoElement:0}),wy=jn(Cy),Dy=g({},Vl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ny=jn(Dy),Uy=g({},Ms,{newState:0,oldState:0}),Ly=jn(Uy),Oy=[9,13,27,32],Ju=ra&&"CompositionEvent"in window,Ro=null;ra&&"documentMode"in document&&(Ro=document.documentMode);var Iy=ra&&"TextEvent"in window&&!Ro,um=ra&&(!Ju||Ro&&8<Ro&&11>=Ro),fm=" ",hm=!1;function dm(t,i){switch(t){case"keyup":return Oy.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function pm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var sr=!1;function Py(t,i){switch(t){case"compositionend":return pm(i);case"keypress":return i.which!==32?null:(hm=!0,fm);case"textInput":return t=i.data,t===fm&&hm?null:t;default:return null}}function By(t,i){if(sr)return t==="compositionend"||!Ju&&dm(t,i)?(t=sm(),Fl=Yu=za=null,sr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return um&&i.locale!=="ko"?null:i.data;default:return null}}var Fy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mm(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i==="input"?!!Fy[t.type]:i==="textarea"}function gm(t,i,s,l){ir?ar?ar.push(l):ar=[l]:ir=l,i=Nc(i,"onChange"),0<i.length&&(s=new Gl("onChange","change",null,s,l),t.push({event:s,listeners:i}))}var Co=null,wo=null;function zy(t){J0(t,0)}function kl(t){var i=Ss(t);if(zt(i))return t}function _m(t,i){if(t==="change")return i}var vm=!1;if(ra){var $u;if(ra){var ef="oninput"in document;if(!ef){var xm=document.createElement("div");xm.setAttribute("oninput","return;"),ef=typeof xm.oninput=="function"}$u=ef}else $u=!1;vm=$u&&(!document.documentMode||9<document.documentMode)}function ym(){Co&&(Co.detachEvent("onpropertychange",Sm),wo=Co=null)}function Sm(t){if(t.propertyName==="value"&&kl(wo)){var i=[];gm(i,wo,t,Xu(t)),am(zy,i)}}function Hy(t,i,s){t==="focusin"?(ym(),Co=i,wo=s,Co.attachEvent("onpropertychange",Sm)):t==="focusout"&&ym()}function Gy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return kl(wo)}function Vy(t,i){if(t==="click")return kl(i)}function ky(t,i){if(t==="input"||t==="change")return kl(i)}function Xy(t,i){return t===i&&(t!==0||1/t===1/i)||t!==t&&i!==i}var ni=typeof Object.is=="function"?Object.is:Xy;function Do(t,i){if(ni(t,i))return!0;if(typeof t!="object"||t===null||typeof i!="object"||i===null)return!1;var s=Object.keys(t),l=Object.keys(i);if(s.length!==l.length)return!1;for(l=0;l<s.length;l++){var h=s[l];if(!Ot.call(i,h)||!ni(t[h],i[h]))return!1}return!0}function Mm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function bm(t,i){var s=Mm(t);t=0;for(var l;s;){if(s.nodeType===3){if(l=t+s.textContent.length,t<=i&&l>=i)return{node:s,offset:i-t};t=l}e:{for(;s;){if(s.nextSibling){s=s.nextSibling;break e}s=s.parentNode}s=void 0}s=Mm(s)}}function Em(t,i){return t&&i?t===i?!0:t&&t.nodeType===3?!1:i&&i.nodeType===3?Em(t,i.parentNode):"contains"in t?t.contains(i):t.compareDocumentPosition?!!(t.compareDocumentPosition(i)&16):!1:!1}function Tm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var i=Je(t.document);i instanceof t.HTMLIFrameElement;){try{var s=typeof i.contentWindow.location.href=="string"}catch{s=!1}if(s)t=i.contentWindow;else break;i=Je(t.document)}return i}function tf(t){var i=t&&t.nodeName&&t.nodeName.toLowerCase();return i&&(i==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||i==="textarea"||t.contentEditable==="true")}var Wy=ra&&"documentMode"in document&&11>=document.documentMode,rr=null,nf=null,No=null,af=!1;function Am(t,i,s){var l=s.window===s?s.document:s.nodeType===9?s:s.ownerDocument;af||rr==null||rr!==Je(l)||(l=rr,"selectionStart"in l&&tf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),No&&Do(No,l)||(No=l,l=Nc(nf,"onSelect"),0<l.length&&(i=new Gl("onSelect","select",null,i,s),t.push({event:i,listeners:l}),i.target=rr)))}function bs(t,i){var s={};return s[t.toLowerCase()]=i.toLowerCase(),s["Webkit"+t]="webkit"+i,s["Moz"+t]="moz"+i,s}var or={animationend:bs("Animation","AnimationEnd"),animationiteration:bs("Animation","AnimationIteration"),animationstart:bs("Animation","AnimationStart"),transitionrun:bs("Transition","TransitionRun"),transitionstart:bs("Transition","TransitionStart"),transitioncancel:bs("Transition","TransitionCancel"),transitionend:bs("Transition","TransitionEnd")},sf={},Rm={};ra&&(Rm=document.createElement("div").style,"AnimationEvent"in window||(delete or.animationend.animation,delete or.animationiteration.animation,delete or.animationstart.animation),"TransitionEvent"in window||delete or.transitionend.transition);function Es(t){if(sf[t])return sf[t];if(!or[t])return t;var i=or[t],s;for(s in i)if(i.hasOwnProperty(s)&&s in Rm)return sf[t]=i[s];return t}var Cm=Es("animationend"),wm=Es("animationiteration"),Dm=Es("animationstart"),qy=Es("transitionrun"),Yy=Es("transitionstart"),jy=Es("transitioncancel"),Nm=Es("transitionend"),Um=new Map,rf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");rf.push("scrollEnd");function Di(t,i){Um.set(t,i),ae(i,[t])}var Xl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var i=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(i))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},pi=[],lr=0,of=0;function Wl(){for(var t=lr,i=of=lr=0;i<t;){var s=pi[i];pi[i++]=null;var l=pi[i];pi[i++]=null;var h=pi[i];pi[i++]=null;var m=pi[i];if(pi[i++]=null,l!==null&&h!==null){var S=l.pending;S===null?h.next=h:(h.next=S.next,S.next=h),l.pending=h}m!==0&&Lm(s,h,m)}}function ql(t,i,s,l){pi[lr++]=t,pi[lr++]=i,pi[lr++]=s,pi[lr++]=l,of|=l,t.lanes|=l,t=t.alternate,t!==null&&(t.lanes|=l)}function lf(t,i,s,l){return ql(t,i,s,l),Yl(t)}function Ts(t,i){return ql(t,null,null,i),Yl(t)}function Lm(t,i,s){t.lanes|=s;var l=t.alternate;l!==null&&(l.lanes|=s);for(var h=!1,m=t.return;m!==null;)m.childLanes|=s,l=m.alternate,l!==null&&(l.childLanes|=s),m.tag===22&&(t=m.stateNode,t===null||t._visibility&1||(h=!0)),t=m,m=m.return;return t.tag===3?(m=t.stateNode,h&&i!==null&&(h=31-Fe(s),t=m.hiddenUpdates,l=t[h],l===null?t[h]=[i]:l.push(i),i.lane=s|536870912),m):null}function Yl(t){if(50<$o)throw $o=0,_h=null,Error(a(185));for(var i=t.return;i!==null;)t=i,i=t.return;return t.tag===3?t.stateNode:null}var cr={};function Zy(t,i,s,l){this.tag=t,this.key=s,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(t,i,s,l){return new Zy(t,i,s,l)}function cf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function oa(t,i){var s=t.alternate;return s===null?(s=ii(t.tag,i,t.key,t.mode),s.elementType=t.elementType,s.type=t.type,s.stateNode=t.stateNode,s.alternate=t,t.alternate=s):(s.pendingProps=i,s.type=t.type,s.flags=0,s.subtreeFlags=0,s.deletions=null),s.flags=t.flags&65011712,s.childLanes=t.childLanes,s.lanes=t.lanes,s.child=t.child,s.memoizedProps=t.memoizedProps,s.memoizedState=t.memoizedState,s.updateQueue=t.updateQueue,i=t.dependencies,s.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},s.sibling=t.sibling,s.index=t.index,s.ref=t.ref,s.refCleanup=t.refCleanup,s}function Om(t,i){t.flags&=65011714;var s=t.alternate;return s===null?(t.childLanes=0,t.lanes=i,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=s.childLanes,t.lanes=s.lanes,t.child=s.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=s.memoizedProps,t.memoizedState=s.memoizedState,t.updateQueue=s.updateQueue,t.type=s.type,i=s.dependencies,t.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext}),t}function jl(t,i,s,l,h,m){var S=0;if(l=t,typeof t=="function")cf(t)&&(S=1);else if(typeof t=="string")S=eM(t,s,Ce.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(t){case A:return t=ii(31,s,i,h),t.elementType=A,t.lanes=m,t;case T:return As(s.children,h,m,i);case M:S=8,h|=24;break;case y:return t=ii(12,s,i,h|2),t.elementType=y,t.lanes=m,t;case P:return t=ii(13,s,i,h),t.elementType=P,t.lanes=m,t;case F:return t=ii(19,s,i,h),t.elementType=F,t.lanes=m,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case N:S=10;break e;case U:S=9;break e;case D:S=11;break e;case O:S=14;break e;case W:S=16,l=null;break e}S=29,s=Error(a(130,t===null?"null":typeof t,"")),l=null}return i=ii(S,s,i,h),i.elementType=t,i.type=l,i.lanes=m,i}function As(t,i,s,l){return t=ii(7,t,l,i),t.lanes=s,t}function uf(t,i,s){return t=ii(6,t,null,i),t.lanes=s,t}function Im(t){var i=ii(18,null,null,0);return i.stateNode=t,i}function ff(t,i,s){return i=ii(4,t.children!==null?t.children:[],t.key,i),i.lanes=s,i.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},i}var Pm=new WeakMap;function mi(t,i){if(typeof t=="object"&&t!==null){var s=Pm.get(t);return s!==void 0?s:(i={value:t,source:i,stack:G(i)},Pm.set(t,i),i)}return{value:t,source:i,stack:G(i)}}var ur=[],fr=0,Zl=null,Uo=0,gi=[],_i=0,Ha=null,Gi=1,Vi="";function la(t,i){ur[fr++]=Uo,ur[fr++]=Zl,Zl=t,Uo=i}function Bm(t,i,s){gi[_i++]=Gi,gi[_i++]=Vi,gi[_i++]=Ha,Ha=t;var l=Gi;t=Vi;var h=32-Fe(l)-1;l&=~(1<<h),s+=1;var m=32-Fe(i)+h;if(30<m){var S=h-h%5;m=(l&(1<<S)-1).toString(32),l>>=S,h-=S,Gi=1<<32-Fe(i)+h|s<<h|l,Vi=m+t}else Gi=1<<m|s<<h|l,Vi=t}function hf(t){t.return!==null&&(la(t,1),Bm(t,1,0))}function df(t){for(;t===Zl;)Zl=ur[--fr],ur[fr]=null,Uo=ur[--fr],ur[fr]=null;for(;t===Ha;)Ha=gi[--_i],gi[_i]=null,Vi=gi[--_i],gi[_i]=null,Gi=gi[--_i],gi[_i]=null}function Fm(t,i){gi[_i++]=Gi,gi[_i++]=Vi,gi[_i++]=Ha,Gi=i.id,Vi=i.overflow,Ha=t}var Nn=null,$t=null,Ct=!1,Ga=null,vi=!1,pf=Error(a(519));function Va(t){var i=Error(a(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Lo(mi(i,t)),pf}function zm(t){var i=t.stateNode,s=t.type,l=t.memoizedProps;switch(i[un]=t,i[Tn]=l,s){case"dialog":bt("cancel",i),bt("close",i);break;case"iframe":case"object":case"embed":bt("load",i);break;case"video":case"audio":for(s=0;s<tl.length;s++)bt(tl[s],i);break;case"source":bt("error",i);break;case"img":case"image":case"link":bt("error",i),bt("load",i);break;case"details":bt("toggle",i);break;case"input":bt("invalid",i),aa(i,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":bt("invalid",i);break;case"textarea":bt("invalid",i),Cn(i,l.value,l.defaultValue,l.children)}s=l.children,typeof s!="string"&&typeof s!="number"&&typeof s!="bigint"||i.textContent===""+s||l.suppressHydrationWarning===!0||n_(i.textContent,s)?(l.popover!=null&&(bt("beforetoggle",i),bt("toggle",i)),l.onScroll!=null&&bt("scroll",i),l.onScrollEnd!=null&&bt("scrollend",i),l.onClick!=null&&(i.onclick=sa),i=!0):i=!1,i||Va(t,!0)}function Hm(t){for(Nn=t.return;Nn;)switch(Nn.tag){case 5:case 31:case 13:vi=!1;return;case 27:case 3:vi=!0;return;default:Nn=Nn.return}}function hr(t){if(t!==Nn)return!1;if(!Ct)return Hm(t),Ct=!0,!1;var i=t.tag,s;if((s=i!==3&&i!==27)&&((s=i===5)&&(s=t.type,s=!(s!=="form"&&s!=="button")||Uh(t.type,t.memoizedProps)),s=!s),s&&$t&&Va(t),Hm(t),i===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));$t=f_(t)}else if(i===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(317));$t=f_(t)}else i===27?(i=$t,ns(t.type)?(t=Bh,Bh=null,$t=t):$t=i):$t=Nn?yi(t.stateNode.nextSibling):null;return!0}function Rs(){$t=Nn=null,Ct=!1}function mf(){var t=Ga;return t!==null&&(Jn===null?Jn=t:Jn.push.apply(Jn,t),Ga=null),t}function Lo(t){Ga===null?Ga=[t]:Ga.push(t)}var gf=I(null),Cs=null,ca=null;function ka(t,i,s){ge(gf,i._currentValue),i._currentValue=s}function ua(t){t._currentValue=gf.current,ne(gf)}function _f(t,i,s){for(;t!==null;){var l=t.alternate;if((t.childLanes&i)!==i?(t.childLanes|=i,l!==null&&(l.childLanes|=i)):l!==null&&(l.childLanes&i)!==i&&(l.childLanes|=i),t===s)break;t=t.return}}function vf(t,i,s,l){var h=t.child;for(h!==null&&(h.return=t);h!==null;){var m=h.dependencies;if(m!==null){var S=h.child;m=m.firstContext;e:for(;m!==null;){var R=m;m=h;for(var z=0;z<i.length;z++)if(R.context===i[z]){m.lanes|=s,R=m.alternate,R!==null&&(R.lanes|=s),_f(m.return,s,t),l||(S=null);break e}m=R.next}}else if(h.tag===18){if(S=h.return,S===null)throw Error(a(341));S.lanes|=s,m=S.alternate,m!==null&&(m.lanes|=s),_f(S,s,t),S=null}else S=h.child;if(S!==null)S.return=h;else for(S=h;S!==null;){if(S===t){S=null;break}if(h=S.sibling,h!==null){h.return=S.return,S=h;break}S=S.return}h=S}}function dr(t,i,s,l){t=null;for(var h=i,m=!1;h!==null;){if(!m){if((h.flags&524288)!==0)m=!0;else if((h.flags&262144)!==0)break}if(h.tag===10){var S=h.alternate;if(S===null)throw Error(a(387));if(S=S.memoizedProps,S!==null){var R=h.type;ni(h.pendingProps.value,S.value)||(t!==null?t.push(R):t=[R])}}else if(h===he.current){if(S=h.alternate,S===null)throw Error(a(387));S.memoizedState.memoizedState!==h.memoizedState.memoizedState&&(t!==null?t.push(rl):t=[rl])}h=h.return}t!==null&&vf(i,t,s,l),i.flags|=262144}function Kl(t){for(t=t.firstContext;t!==null;){if(!ni(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function ws(t){Cs=t,ca=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Un(t){return Gm(Cs,t)}function Ql(t,i){return Cs===null&&ws(t),Gm(t,i)}function Gm(t,i){var s=i._currentValue;if(i={context:i,memoizedValue:s,next:null},ca===null){if(t===null)throw Error(a(308));ca=i,t.dependencies={lanes:0,firstContext:i},t.flags|=524288}else ca=ca.next=i;return s}var Ky=typeof AbortController<"u"?AbortController:function(){var t=[],i=this.signal={aborted:!1,addEventListener:function(s,l){t.push(l)}};this.abort=function(){i.aborted=!0,t.forEach(function(s){return s()})}},Qy=o.unstable_scheduleCallback,Jy=o.unstable_NormalPriority,fn={$$typeof:N,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xf(){return{controller:new Ky,data:new Map,refCount:0}}function Oo(t){t.refCount--,t.refCount===0&&Qy(Jy,function(){t.controller.abort()})}var Io=null,yf=0,pr=0,mr=null;function $y(t,i){if(Io===null){var s=Io=[];yf=0,pr=bh(),mr={status:"pending",value:void 0,then:function(l){s.push(l)}}}return yf++,i.then(Vm,Vm),i}function Vm(){if(--yf===0&&Io!==null){mr!==null&&(mr.status="fulfilled");var t=Io;Io=null,pr=0,mr=null;for(var i=0;i<t.length;i++)(0,t[i])()}}function eS(t,i){var s=[],l={status:"pending",value:null,reason:null,then:function(h){s.push(h)}};return t.then(function(){l.status="fulfilled",l.value=i;for(var h=0;h<s.length;h++)(0,s[h])(i)},function(h){for(l.status="rejected",l.reason=h,h=0;h<s.length;h++)(0,s[h])(void 0)}),l}var km=B.S;B.S=function(t,i){A0=E(),typeof i=="object"&&i!==null&&typeof i.then=="function"&&$y(t,i),km!==null&&km(t,i)};var Ds=I(null);function Sf(){var t=Ds.current;return t!==null?t:Kt.pooledCache}function Jl(t,i){i===null?ge(Ds,Ds.current):ge(Ds,i.pool)}function Xm(){var t=Sf();return t===null?null:{parent:fn._currentValue,pool:t}}var gr=Error(a(460)),Mf=Error(a(474)),$l=Error(a(542)),ec={then:function(){}};function Wm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function qm(t,i,s){switch(s=t[s],s===void 0?t.push(i):s!==i&&(i.then(sa,sa),i=s),i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,jm(t),t;default:if(typeof i.status=="string")i.then(sa,sa);else{if(t=Kt,t!==null&&100<t.shellSuspendCounter)throw Error(a(482));t=i,t.status="pending",t.then(function(l){if(i.status==="pending"){var h=i;h.status="fulfilled",h.value=l}},function(l){if(i.status==="pending"){var h=i;h.status="rejected",h.reason=l}})}switch(i.status){case"fulfilled":return i.value;case"rejected":throw t=i.reason,jm(t),t}throw Us=i,gr}}function Ns(t){try{var i=t._init;return i(t._payload)}catch(s){throw s!==null&&typeof s=="object"&&typeof s.then=="function"?(Us=s,gr):s}}var Us=null;function Ym(){if(Us===null)throw Error(a(459));var t=Us;return Us=null,t}function jm(t){if(t===gr||t===$l)throw Error(a(483))}var _r=null,Po=0;function tc(t){var i=Po;return Po+=1,_r===null&&(_r=[]),qm(_r,t,i)}function Bo(t,i){i=i.props.ref,t.ref=i!==void 0?i:null}function nc(t,i){throw i.$$typeof===v?Error(a(525)):(t=Object.prototype.toString.call(i),Error(a(31,t==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":t)))}function Zm(t){function i(j,k){if(t){var $=j.deletions;$===null?(j.deletions=[k],j.flags|=16):$.push(k)}}function s(j,k){if(!t)return null;for(;k!==null;)i(j,k),k=k.sibling;return null}function l(j){for(var k=new Map;j!==null;)j.key!==null?k.set(j.key,j):k.set(j.index,j),j=j.sibling;return k}function h(j,k){return j=oa(j,k),j.index=0,j.sibling=null,j}function m(j,k,$){return j.index=$,t?($=j.alternate,$!==null?($=$.index,$<k?(j.flags|=67108866,k):$):(j.flags|=67108866,k)):(j.flags|=1048576,k)}function S(j){return t&&j.alternate===null&&(j.flags|=67108866),j}function R(j,k,$,me){return k===null||k.tag!==6?(k=uf($,j.mode,me),k.return=j,k):(k=h(k,$),k.return=j,k)}function z(j,k,$,me){var et=$.type;return et===T?pe(j,k,$.props.children,me,$.key):k!==null&&(k.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===W&&Ns(et)===k.type)?(k=h(k,$.props),Bo(k,$),k.return=j,k):(k=jl($.type,$.key,$.props,null,j.mode,me),Bo(k,$),k.return=j,k)}function ee(j,k,$,me){return k===null||k.tag!==4||k.stateNode.containerInfo!==$.containerInfo||k.stateNode.implementation!==$.implementation?(k=ff($,j.mode,me),k.return=j,k):(k=h(k,$.children||[]),k.return=j,k)}function pe(j,k,$,me,et){return k===null||k.tag!==7?(k=As($,j.mode,me,et),k.return=j,k):(k=h(k,$),k.return=j,k)}function _e(j,k,$){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=uf(""+k,j.mode,$),k.return=j,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case x:return $=jl(k.type,k.key,k.props,null,j.mode,$),Bo($,k),$.return=j,$;case b:return k=ff(k,j.mode,$),k.return=j,k;case W:return k=Ns(k),_e(j,k,$)}if(ce(k)||Q(k))return k=As(k,j.mode,$,null),k.return=j,k;if(typeof k.then=="function")return _e(j,tc(k),$);if(k.$$typeof===N)return _e(j,Ql(j,k),$);nc(j,k)}return null}function se(j,k,$,me){var et=k!==null?k.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return et!==null?null:R(j,k,""+$,me);if(typeof $=="object"&&$!==null){switch($.$$typeof){case x:return $.key===et?z(j,k,$,me):null;case b:return $.key===et?ee(j,k,$,me):null;case W:return $=Ns($),se(j,k,$,me)}if(ce($)||Q($))return et!==null?null:pe(j,k,$,me,null);if(typeof $.then=="function")return se(j,k,tc($),me);if($.$$typeof===N)return se(j,k,Ql(j,$),me);nc(j,$)}return null}function le(j,k,$,me,et){if(typeof me=="string"&&me!==""||typeof me=="number"||typeof me=="bigint")return j=j.get($)||null,R(k,j,""+me,et);if(typeof me=="object"&&me!==null){switch(me.$$typeof){case x:return j=j.get(me.key===null?$:me.key)||null,z(k,j,me,et);case b:return j=j.get(me.key===null?$:me.key)||null,ee(k,j,me,et);case W:return me=Ns(me),le(j,k,$,me,et)}if(ce(me)||Q(me))return j=j.get($)||null,pe(k,j,me,et,null);if(typeof me.then=="function")return le(j,k,$,tc(me),et);if(me.$$typeof===N)return le(j,k,$,Ql(k,me),et);nc(k,me)}return null}function Xe(j,k,$,me){for(var et=null,Ut=null,Qe=k,gt=k=0,Rt=null;Qe!==null&&gt<$.length;gt++){Qe.index>gt?(Rt=Qe,Qe=null):Rt=Qe.sibling;var Lt=se(j,Qe,$[gt],me);if(Lt===null){Qe===null&&(Qe=Rt);break}t&&Qe&&Lt.alternate===null&&i(j,Qe),k=m(Lt,k,gt),Ut===null?et=Lt:Ut.sibling=Lt,Ut=Lt,Qe=Rt}if(gt===$.length)return s(j,Qe),Ct&&la(j,gt),et;if(Qe===null){for(;gt<$.length;gt++)Qe=_e(j,$[gt],me),Qe!==null&&(k=m(Qe,k,gt),Ut===null?et=Qe:Ut.sibling=Qe,Ut=Qe);return Ct&&la(j,gt),et}for(Qe=l(Qe);gt<$.length;gt++)Rt=le(Qe,j,gt,$[gt],me),Rt!==null&&(t&&Rt.alternate!==null&&Qe.delete(Rt.key===null?gt:Rt.key),k=m(Rt,k,gt),Ut===null?et=Rt:Ut.sibling=Rt,Ut=Rt);return t&&Qe.forEach(function(os){return i(j,os)}),Ct&&la(j,gt),et}function it(j,k,$,me){if($==null)throw Error(a(151));for(var et=null,Ut=null,Qe=k,gt=k=0,Rt=null,Lt=$.next();Qe!==null&&!Lt.done;gt++,Lt=$.next()){Qe.index>gt?(Rt=Qe,Qe=null):Rt=Qe.sibling;var os=se(j,Qe,Lt.value,me);if(os===null){Qe===null&&(Qe=Rt);break}t&&Qe&&os.alternate===null&&i(j,Qe),k=m(os,k,gt),Ut===null?et=os:Ut.sibling=os,Ut=os,Qe=Rt}if(Lt.done)return s(j,Qe),Ct&&la(j,gt),et;if(Qe===null){for(;!Lt.done;gt++,Lt=$.next())Lt=_e(j,Lt.value,me),Lt!==null&&(k=m(Lt,k,gt),Ut===null?et=Lt:Ut.sibling=Lt,Ut=Lt);return Ct&&la(j,gt),et}for(Qe=l(Qe);!Lt.done;gt++,Lt=$.next())Lt=le(Qe,j,gt,Lt.value,me),Lt!==null&&(t&&Lt.alternate!==null&&Qe.delete(Lt.key===null?gt:Lt.key),k=m(Lt,k,gt),Ut===null?et=Lt:Ut.sibling=Lt,Ut=Lt);return t&&Qe.forEach(function(fM){return i(j,fM)}),Ct&&la(j,gt),et}function Zt(j,k,$,me){if(typeof $=="object"&&$!==null&&$.type===T&&$.key===null&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case x:e:{for(var et=$.key;k!==null;){if(k.key===et){if(et=$.type,et===T){if(k.tag===7){s(j,k.sibling),me=h(k,$.props.children),me.return=j,j=me;break e}}else if(k.elementType===et||typeof et=="object"&&et!==null&&et.$$typeof===W&&Ns(et)===k.type){s(j,k.sibling),me=h(k,$.props),Bo(me,$),me.return=j,j=me;break e}s(j,k);break}else i(j,k);k=k.sibling}$.type===T?(me=As($.props.children,j.mode,me,$.key),me.return=j,j=me):(me=jl($.type,$.key,$.props,null,j.mode,me),Bo(me,$),me.return=j,j=me)}return S(j);case b:e:{for(et=$.key;k!==null;){if(k.key===et)if(k.tag===4&&k.stateNode.containerInfo===$.containerInfo&&k.stateNode.implementation===$.implementation){s(j,k.sibling),me=h(k,$.children||[]),me.return=j,j=me;break e}else{s(j,k);break}else i(j,k);k=k.sibling}me=ff($,j.mode,me),me.return=j,j=me}return S(j);case W:return $=Ns($),Zt(j,k,$,me)}if(ce($))return Xe(j,k,$,me);if(Q($)){if(et=Q($),typeof et!="function")throw Error(a(150));return $=et.call($),it(j,k,$,me)}if(typeof $.then=="function")return Zt(j,k,tc($),me);if($.$$typeof===N)return Zt(j,k,Ql(j,$),me);nc(j,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,k!==null&&k.tag===6?(s(j,k.sibling),me=h(k,$),me.return=j,j=me):(s(j,k),me=uf($,j.mode,me),me.return=j,j=me),S(j)):s(j,k)}return function(j,k,$,me){try{Po=0;var et=Zt(j,k,$,me);return _r=null,et}catch(Qe){if(Qe===gr||Qe===$l)throw Qe;var Ut=ii(29,Qe,null,j.mode);return Ut.lanes=me,Ut.return=j,Ut}finally{}}}var Ls=Zm(!0),Km=Zm(!1),Xa=!1;function bf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ef(t,i){t=t.updateQueue,i.updateQueue===t&&(i.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Wa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function qa(t,i,s){var l=t.updateQueue;if(l===null)return null;if(l=l.shared,(Ft&2)!==0){var h=l.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),l.pending=i,i=Yl(t),Lm(t,null,s),i}return ql(t,l,i,s),Yl(t)}function Fo(t,i,s){if(i=i.updateQueue,i!==null&&(i=i.shared,(s&4194048)!==0)){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,vo(t,s)}}function Tf(t,i){var s=t.updateQueue,l=t.alternate;if(l!==null&&(l=l.updateQueue,s===l)){var h=null,m=null;if(s=s.firstBaseUpdate,s!==null){do{var S={lane:s.lane,tag:s.tag,payload:s.payload,callback:null,next:null};m===null?h=m=S:m=m.next=S,s=s.next}while(s!==null);m===null?h=m=i:m=m.next=i}else h=m=i;s={baseState:l.baseState,firstBaseUpdate:h,lastBaseUpdate:m,shared:l.shared,callbacks:l.callbacks},t.updateQueue=s;return}t=s.lastBaseUpdate,t===null?s.firstBaseUpdate=i:t.next=i,s.lastBaseUpdate=i}var Af=!1;function zo(){if(Af){var t=mr;if(t!==null)throw t}}function Ho(t,i,s,l){Af=!1;var h=t.updateQueue;Xa=!1;var m=h.firstBaseUpdate,S=h.lastBaseUpdate,R=h.shared.pending;if(R!==null){h.shared.pending=null;var z=R,ee=z.next;z.next=null,S===null?m=ee:S.next=ee,S=z;var pe=t.alternate;pe!==null&&(pe=pe.updateQueue,R=pe.lastBaseUpdate,R!==S&&(R===null?pe.firstBaseUpdate=ee:R.next=ee,pe.lastBaseUpdate=z))}if(m!==null){var _e=h.baseState;S=0,pe=ee=z=null,R=m;do{var se=R.lane&-536870913,le=se!==R.lane;if(le?(At&se)===se:(l&se)===se){se!==0&&se===pr&&(Af=!0),pe!==null&&(pe=pe.next={lane:0,tag:R.tag,payload:R.payload,callback:null,next:null});e:{var Xe=t,it=R;se=i;var Zt=s;switch(it.tag){case 1:if(Xe=it.payload,typeof Xe=="function"){_e=Xe.call(Zt,_e,se);break e}_e=Xe;break e;case 3:Xe.flags=Xe.flags&-65537|128;case 0:if(Xe=it.payload,se=typeof Xe=="function"?Xe.call(Zt,_e,se):Xe,se==null)break e;_e=g({},_e,se);break e;case 2:Xa=!0}}se=R.callback,se!==null&&(t.flags|=64,le&&(t.flags|=8192),le=h.callbacks,le===null?h.callbacks=[se]:le.push(se))}else le={lane:se,tag:R.tag,payload:R.payload,callback:R.callback,next:null},pe===null?(ee=pe=le,z=_e):pe=pe.next=le,S|=se;if(R=R.next,R===null){if(R=h.shared.pending,R===null)break;le=R,R=le.next,le.next=null,h.lastBaseUpdate=le,h.shared.pending=null}}while(!0);pe===null&&(z=_e),h.baseState=z,h.firstBaseUpdate=ee,h.lastBaseUpdate=pe,m===null&&(h.shared.lanes=0),Qa|=S,t.lanes=S,t.memoizedState=_e}}function Qm(t,i){if(typeof t!="function")throw Error(a(191,t));t.call(i)}function Jm(t,i){var s=t.callbacks;if(s!==null)for(t.callbacks=null,t=0;t<s.length;t++)Qm(s[t],i)}var vr=I(null),ic=I(0);function $m(t,i){t=xa,ge(ic,t),ge(vr,i),xa=t|i.baseLanes}function Rf(){ge(ic,xa),ge(vr,vr.current)}function Cf(){xa=ic.current,ne(vr),ne(ic)}var ai=I(null),xi=null;function Ya(t){var i=t.alternate;ge(ln,ln.current&1),ge(ai,t),xi===null&&(i===null||vr.current!==null||i.memoizedState!==null)&&(xi=t)}function wf(t){ge(ln,ln.current),ge(ai,t),xi===null&&(xi=t)}function eg(t){t.tag===22?(ge(ln,ln.current),ge(ai,t),xi===null&&(xi=t)):ja()}function ja(){ge(ln,ln.current),ge(ai,ai.current)}function si(t){ne(ai),xi===t&&(xi=null),ne(ln)}var ln=I(0);function ac(t){for(var i=t;i!==null;){if(i.tag===13){var s=i.memoizedState;if(s!==null&&(s=s.dehydrated,s===null||Ih(s)||Ph(s)))return i}else if(i.tag===19&&(i.memoizedProps.revealOrder==="forwards"||i.memoizedProps.revealOrder==="backwards"||i.memoizedProps.revealOrder==="unstable_legacy-backwards"||i.memoizedProps.revealOrder==="together")){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var fa=0,dt=null,Yt=null,hn=null,sc=!1,xr=!1,Os=!1,rc=0,Go=0,yr=null,tS=0;function rn(){throw Error(a(321))}function Df(t,i){if(i===null)return!1;for(var s=0;s<i.length&&s<t.length;s++)if(!ni(t[s],i[s]))return!1;return!0}function Nf(t,i,s,l,h,m){return fa=m,dt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,B.H=t===null||t.memoizedState===null?Bg:qf,Os=!1,m=s(l,h),Os=!1,xr&&(m=ng(i,s,l,h)),tg(t),m}function tg(t){B.H=Xo;var i=Yt!==null&&Yt.next!==null;if(fa=0,hn=Yt=dt=null,sc=!1,Go=0,yr=null,i)throw Error(a(300));t===null||dn||(t=t.dependencies,t!==null&&Kl(t)&&(dn=!0))}function ng(t,i,s,l){dt=t;var h=0;do{if(xr&&(yr=null),Go=0,xr=!1,25<=h)throw Error(a(301));if(h+=1,hn=Yt=null,t.updateQueue!=null){var m=t.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}B.H=Fg,m=i(s,l)}while(xr);return m}function nS(){var t=B.H,i=t.useState()[0];return i=typeof i.then=="function"?Vo(i):i,t=t.useState()[0],(Yt!==null?Yt.memoizedState:null)!==t&&(dt.flags|=1024),i}function Uf(){var t=rc!==0;return rc=0,t}function Lf(t,i,s){i.updateQueue=t.updateQueue,i.flags&=-2053,t.lanes&=~s}function Of(t){if(sc){for(t=t.memoizedState;t!==null;){var i=t.queue;i!==null&&(i.pending=null),t=t.next}sc=!1}fa=0,hn=Yt=dt=null,xr=!1,Go=rc=0,yr=null}function Hn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return hn===null?dt.memoizedState=hn=t:hn=hn.next=t,hn}function cn(){if(Yt===null){var t=dt.alternate;t=t!==null?t.memoizedState:null}else t=Yt.next;var i=hn===null?dt.memoizedState:hn.next;if(i!==null)hn=i,Yt=t;else{if(t===null)throw dt.alternate===null?Error(a(467)):Error(a(310));Yt=t,t={memoizedState:Yt.memoizedState,baseState:Yt.baseState,baseQueue:Yt.baseQueue,queue:Yt.queue,next:null},hn===null?dt.memoizedState=hn=t:hn=hn.next=t}return hn}function oc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Vo(t){var i=Go;return Go+=1,yr===null&&(yr=[]),t=qm(yr,t,i),i=dt,(hn===null?i.memoizedState:hn.next)===null&&(i=i.alternate,B.H=i===null||i.memoizedState===null?Bg:qf),t}function lc(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Vo(t);if(t.$$typeof===N)return Un(t)}throw Error(a(438,String(t)))}function If(t){var i=null,s=dt.updateQueue;if(s!==null&&(i=s.memoCache),i==null){var l=dt.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(i={data:l.data.map(function(h){return h.slice()}),index:0})))}if(i==null&&(i={data:[],index:0}),s===null&&(s=oc(),dt.updateQueue=s),s.memoCache=i,s=i.data[i.index],s===void 0)for(s=i.data[i.index]=Array(t),l=0;l<t;l++)s[l]=w;return i.index++,s}function ha(t,i){return typeof i=="function"?i(t):i}function cc(t){var i=cn();return Pf(i,Yt,t)}function Pf(t,i,s){var l=t.queue;if(l===null)throw Error(a(311));l.lastRenderedReducer=s;var h=t.baseQueue,m=l.pending;if(m!==null){if(h!==null){var S=h.next;h.next=m.next,m.next=S}i.baseQueue=h=m,l.pending=null}if(m=t.baseState,h===null)t.memoizedState=m;else{i=h.next;var R=S=null,z=null,ee=i,pe=!1;do{var _e=ee.lane&-536870913;if(_e!==ee.lane?(At&_e)===_e:(fa&_e)===_e){var se=ee.revertLane;if(se===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null}),_e===pr&&(pe=!0);else if((fa&se)===se){ee=ee.next,se===pr&&(pe=!0);continue}else _e={lane:0,revertLane:ee.revertLane,gesture:null,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},z===null?(R=z=_e,S=m):z=z.next=_e,dt.lanes|=se,Qa|=se;_e=ee.action,Os&&s(m,_e),m=ee.hasEagerState?ee.eagerState:s(m,_e)}else se={lane:_e,revertLane:ee.revertLane,gesture:ee.gesture,action:ee.action,hasEagerState:ee.hasEagerState,eagerState:ee.eagerState,next:null},z===null?(R=z=se,S=m):z=z.next=se,dt.lanes|=_e,Qa|=_e;ee=ee.next}while(ee!==null&&ee!==i);if(z===null?S=m:z.next=R,!ni(m,t.memoizedState)&&(dn=!0,pe&&(s=mr,s!==null)))throw s;t.memoizedState=m,t.baseState=S,t.baseQueue=z,l.lastRenderedState=m}return h===null&&(l.lanes=0),[t.memoizedState,l.dispatch]}function Bf(t){var i=cn(),s=i.queue;if(s===null)throw Error(a(311));s.lastRenderedReducer=t;var l=s.dispatch,h=s.pending,m=i.memoizedState;if(h!==null){s.pending=null;var S=h=h.next;do m=t(m,S.action),S=S.next;while(S!==h);ni(m,i.memoizedState)||(dn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),s.lastRenderedState=m}return[m,l]}function ig(t,i,s){var l=dt,h=cn(),m=Ct;if(m){if(s===void 0)throw Error(a(407));s=s()}else s=i();var S=!ni((Yt||h).memoizedState,s);if(S&&(h.memoizedState=s,dn=!0),h=h.queue,Hf(rg.bind(null,l,h,t),[t]),h.getSnapshot!==i||S||hn!==null&&hn.memoizedState.tag&1){if(l.flags|=2048,Sr(9,{destroy:void 0},sg.bind(null,l,h,s,i),null),Kt===null)throw Error(a(349));m||(fa&127)!==0||ag(l,i,s)}return s}function ag(t,i,s){t.flags|=16384,t={getSnapshot:i,value:s},i=dt.updateQueue,i===null?(i=oc(),dt.updateQueue=i,i.stores=[t]):(s=i.stores,s===null?i.stores=[t]:s.push(t))}function sg(t,i,s,l){i.value=s,i.getSnapshot=l,og(i)&&lg(t)}function rg(t,i,s){return s(function(){og(i)&&lg(t)})}function og(t){var i=t.getSnapshot;t=t.value;try{var s=i();return!ni(t,s)}catch{return!0}}function lg(t){var i=Ts(t,2);i!==null&&$n(i,t,2)}function Ff(t){var i=Hn();if(typeof t=="function"){var s=t;if(t=s(),Os){Pe(!0);try{s()}finally{Pe(!1)}}}return i.memoizedState=i.baseState=t,i.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:t},i}function cg(t,i,s,l){return t.baseState=s,Pf(t,Yt,typeof l=="function"?l:ha)}function iS(t,i,s,l,h){if(hc(t))throw Error(a(485));if(t=i.action,t!==null){var m={payload:h,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){m.listeners.push(S)}};B.T!==null?s(!0):m.isTransition=!1,l(m),s=i.pending,s===null?(m.next=i.pending=m,ug(i,m)):(m.next=s.next,i.pending=s.next=m)}}function ug(t,i){var s=i.action,l=i.payload,h=t.state;if(i.isTransition){var m=B.T,S={};B.T=S;try{var R=s(h,l),z=B.S;z!==null&&z(S,R),fg(t,i,R)}catch(ee){zf(t,i,ee)}finally{m!==null&&S.types!==null&&(m.types=S.types),B.T=m}}else try{m=s(h,l),fg(t,i,m)}catch(ee){zf(t,i,ee)}}function fg(t,i,s){s!==null&&typeof s=="object"&&typeof s.then=="function"?s.then(function(l){hg(t,i,l)},function(l){return zf(t,i,l)}):hg(t,i,s)}function hg(t,i,s){i.status="fulfilled",i.value=s,dg(i),t.state=s,i=t.pending,i!==null&&(s=i.next,s===i?t.pending=null:(s=s.next,i.next=s,ug(t,s)))}function zf(t,i,s){var l=t.pending;if(t.pending=null,l!==null){l=l.next;do i.status="rejected",i.reason=s,dg(i),i=i.next;while(i!==l)}t.action=null}function dg(t){t=t.listeners;for(var i=0;i<t.length;i++)(0,t[i])()}function pg(t,i){return i}function mg(t,i){if(Ct){var s=Kt.formState;if(s!==null){e:{var l=dt;if(Ct){if($t){t:{for(var h=$t,m=vi;h.nodeType!==8;){if(!m){h=null;break t}if(h=yi(h.nextSibling),h===null){h=null;break t}}m=h.data,h=m==="F!"||m==="F"?h:null}if(h){$t=yi(h.nextSibling),l=h.data==="F!";break e}}Va(l)}l=!1}l&&(i=s[0])}}return s=Hn(),s.memoizedState=s.baseState=i,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:pg,lastRenderedState:i},s.queue=l,s=Og.bind(null,dt,l),l.dispatch=s,l=Ff(!1),m=Wf.bind(null,dt,!1,l.queue),l=Hn(),h={state:i,dispatch:null,action:t,pending:null},l.queue=h,s=iS.bind(null,dt,h,m,s),h.dispatch=s,l.memoizedState=t,[i,s,!1]}function gg(t){var i=cn();return _g(i,Yt,t)}function _g(t,i,s){if(i=Pf(t,i,pg)[0],t=cc(ha)[0],typeof i=="object"&&i!==null&&typeof i.then=="function")try{var l=Vo(i)}catch(S){throw S===gr?$l:S}else l=i;i=cn();var h=i.queue,m=h.dispatch;return s!==i.memoizedState&&(dt.flags|=2048,Sr(9,{destroy:void 0},aS.bind(null,h,s),null)),[l,m,t]}function aS(t,i){t.action=i}function vg(t){var i=cn(),s=Yt;if(s!==null)return _g(i,s,t);cn(),i=i.memoizedState,s=cn();var l=s.queue.dispatch;return s.memoizedState=t,[i,l,!1]}function Sr(t,i,s,l){return t={tag:t,create:s,deps:l,inst:i,next:null},i=dt.updateQueue,i===null&&(i=oc(),dt.updateQueue=i),s=i.lastEffect,s===null?i.lastEffect=t.next=t:(l=s.next,s.next=t,t.next=l,i.lastEffect=t),t}function xg(){return cn().memoizedState}function uc(t,i,s,l){var h=Hn();dt.flags|=t,h.memoizedState=Sr(1|i,{destroy:void 0},s,l===void 0?null:l)}function fc(t,i,s,l){var h=cn();l=l===void 0?null:l;var m=h.memoizedState.inst;Yt!==null&&l!==null&&Df(l,Yt.memoizedState.deps)?h.memoizedState=Sr(i,m,s,l):(dt.flags|=t,h.memoizedState=Sr(1|i,m,s,l))}function yg(t,i){uc(8390656,8,t,i)}function Hf(t,i){fc(2048,8,t,i)}function sS(t){dt.flags|=4;var i=dt.updateQueue;if(i===null)i=oc(),dt.updateQueue=i,i.events=[t];else{var s=i.events;s===null?i.events=[t]:s.push(t)}}function Sg(t){var i=cn().memoizedState;return sS({ref:i,nextImpl:t}),function(){if((Ft&2)!==0)throw Error(a(440));return i.impl.apply(void 0,arguments)}}function Mg(t,i){return fc(4,2,t,i)}function bg(t,i){return fc(4,4,t,i)}function Eg(t,i){if(typeof i=="function"){t=t();var s=i(t);return function(){typeof s=="function"?s():i(null)}}if(i!=null)return t=t(),i.current=t,function(){i.current=null}}function Tg(t,i,s){s=s!=null?s.concat([t]):null,fc(4,4,Eg.bind(null,i,t),s)}function Gf(){}function Ag(t,i){var s=cn();i=i===void 0?null:i;var l=s.memoizedState;return i!==null&&Df(i,l[1])?l[0]:(s.memoizedState=[t,i],t)}function Rg(t,i){var s=cn();i=i===void 0?null:i;var l=s.memoizedState;if(i!==null&&Df(i,l[1]))return l[0];if(l=t(),Os){Pe(!0);try{t()}finally{Pe(!1)}}return s.memoizedState=[l,i],l}function Vf(t,i,s){return s===void 0||(fa&1073741824)!==0&&(At&261930)===0?t.memoizedState=i:(t.memoizedState=s,t=C0(),dt.lanes|=t,Qa|=t,s)}function Cg(t,i,s,l){return ni(s,i)?s:vr.current!==null?(t=Vf(t,s,l),ni(t,i)||(dn=!0),t):(fa&42)===0||(fa&1073741824)!==0&&(At&261930)===0?(dn=!0,t.memoizedState=s):(t=C0(),dt.lanes|=t,Qa|=t,i)}function wg(t,i,s,l,h){var m=H.p;H.p=m!==0&&8>m?m:8;var S=B.T,R={};B.T=R,Wf(t,!1,i,s);try{var z=h(),ee=B.S;if(ee!==null&&ee(R,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var pe=eS(z,l);ko(t,i,pe,li(t))}else ko(t,i,l,li(t))}catch(_e){ko(t,i,{then:function(){},status:"rejected",reason:_e},li())}finally{H.p=m,S!==null&&R.types!==null&&(S.types=R.types),B.T=S}}function rS(){}function kf(t,i,s,l){if(t.tag!==5)throw Error(a(476));var h=Dg(t).queue;wg(t,h,i,ie,s===null?rS:function(){return Ng(t),s(l)})}function Dg(t){var i=t.memoizedState;if(i!==null)return i;i={memoizedState:ie,baseState:ie,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:ie},next:null};var s={};return i.next={memoizedState:s,baseState:s,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ha,lastRenderedState:s},next:null},t.memoizedState=i,t=t.alternate,t!==null&&(t.memoizedState=i),i}function Ng(t){var i=Dg(t);i.next===null&&(i=t.alternate.memoizedState),ko(t,i.next.queue,{},li())}function Xf(){return Un(rl)}function Ug(){return cn().memoizedState}function Lg(){return cn().memoizedState}function oS(t){for(var i=t.return;i!==null;){switch(i.tag){case 24:case 3:var s=li();t=Wa(s);var l=qa(i,t,s);l!==null&&($n(l,i,s),Fo(l,i,s)),i={cache:xf()},t.payload=i;return}i=i.return}}function lS(t,i,s){var l=li();s={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},hc(t)?Ig(i,s):(s=lf(t,i,s,l),s!==null&&($n(s,t,l),Pg(s,i,l)))}function Og(t,i,s){var l=li();ko(t,i,s,l)}function ko(t,i,s,l){var h={lane:l,revertLane:0,gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null};if(hc(t))Ig(i,h);else{var m=t.alternate;if(t.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var S=i.lastRenderedState,R=m(S,s);if(h.hasEagerState=!0,h.eagerState=R,ni(R,S))return ql(t,i,h,0),Kt===null&&Wl(),!1}catch{}finally{}if(s=lf(t,i,h,l),s!==null)return $n(s,t,l),Pg(s,i,l),!0}return!1}function Wf(t,i,s,l){if(l={lane:2,revertLane:bh(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},hc(t)){if(i)throw Error(a(479))}else i=lf(t,s,l,2),i!==null&&$n(i,t,2)}function hc(t){var i=t.alternate;return t===dt||i!==null&&i===dt}function Ig(t,i){xr=sc=!0;var s=t.pending;s===null?i.next=i:(i.next=s.next,s.next=i),t.pending=i}function Pg(t,i,s){if((s&4194048)!==0){var l=i.lanes;l&=t.pendingLanes,s|=l,i.lanes=s,vo(t,s)}}var Xo={readContext:Un,use:lc,useCallback:rn,useContext:rn,useEffect:rn,useImperativeHandle:rn,useLayoutEffect:rn,useInsertionEffect:rn,useMemo:rn,useReducer:rn,useRef:rn,useState:rn,useDebugValue:rn,useDeferredValue:rn,useTransition:rn,useSyncExternalStore:rn,useId:rn,useHostTransitionStatus:rn,useFormState:rn,useActionState:rn,useOptimistic:rn,useMemoCache:rn,useCacheRefresh:rn};Xo.useEffectEvent=rn;var Bg={readContext:Un,use:lc,useCallback:function(t,i){return Hn().memoizedState=[t,i===void 0?null:i],t},useContext:Un,useEffect:yg,useImperativeHandle:function(t,i,s){s=s!=null?s.concat([t]):null,uc(4194308,4,Eg.bind(null,i,t),s)},useLayoutEffect:function(t,i){return uc(4194308,4,t,i)},useInsertionEffect:function(t,i){uc(4,2,t,i)},useMemo:function(t,i){var s=Hn();i=i===void 0?null:i;var l=t();if(Os){Pe(!0);try{t()}finally{Pe(!1)}}return s.memoizedState=[l,i],l},useReducer:function(t,i,s){var l=Hn();if(s!==void 0){var h=s(i);if(Os){Pe(!0);try{s(i)}finally{Pe(!1)}}}else h=i;return l.memoizedState=l.baseState=h,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:h},l.queue=t,t=t.dispatch=lS.bind(null,dt,t),[l.memoizedState,t]},useRef:function(t){var i=Hn();return t={current:t},i.memoizedState=t},useState:function(t){t=Ff(t);var i=t.queue,s=Og.bind(null,dt,i);return i.dispatch=s,[t.memoizedState,s]},useDebugValue:Gf,useDeferredValue:function(t,i){var s=Hn();return Vf(s,t,i)},useTransition:function(){var t=Ff(!1);return t=wg.bind(null,dt,t.queue,!0,!1),Hn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,i,s){var l=dt,h=Hn();if(Ct){if(s===void 0)throw Error(a(407));s=s()}else{if(s=i(),Kt===null)throw Error(a(349));(At&127)!==0||ag(l,i,s)}h.memoizedState=s;var m={value:s,getSnapshot:i};return h.queue=m,yg(rg.bind(null,l,m,t),[t]),l.flags|=2048,Sr(9,{destroy:void 0},sg.bind(null,l,m,s,i),null),s},useId:function(){var t=Hn(),i=Kt.identifierPrefix;if(Ct){var s=Vi,l=Gi;s=(l&~(1<<32-Fe(l)-1)).toString(32)+s,i="_"+i+"R_"+s,s=rc++,0<s&&(i+="H"+s.toString(32)),i+="_"}else s=tS++,i="_"+i+"r_"+s.toString(32)+"_";return t.memoizedState=i},useHostTransitionStatus:Xf,useFormState:mg,useActionState:mg,useOptimistic:function(t){var i=Hn();i.memoizedState=i.baseState=t;var s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return i.queue=s,i=Wf.bind(null,dt,!0,s),s.dispatch=i,[t,i]},useMemoCache:If,useCacheRefresh:function(){return Hn().memoizedState=oS.bind(null,dt)},useEffectEvent:function(t){var i=Hn(),s={impl:t};return i.memoizedState=s,function(){if((Ft&2)!==0)throw Error(a(440));return s.impl.apply(void 0,arguments)}}},qf={readContext:Un,use:lc,useCallback:Ag,useContext:Un,useEffect:Hf,useImperativeHandle:Tg,useInsertionEffect:Mg,useLayoutEffect:bg,useMemo:Rg,useReducer:cc,useRef:xg,useState:function(){return cc(ha)},useDebugValue:Gf,useDeferredValue:function(t,i){var s=cn();return Cg(s,Yt.memoizedState,t,i)},useTransition:function(){var t=cc(ha)[0],i=cn().memoizedState;return[typeof t=="boolean"?t:Vo(t),i]},useSyncExternalStore:ig,useId:Ug,useHostTransitionStatus:Xf,useFormState:gg,useActionState:gg,useOptimistic:function(t,i){var s=cn();return cg(s,Yt,t,i)},useMemoCache:If,useCacheRefresh:Lg};qf.useEffectEvent=Sg;var Fg={readContext:Un,use:lc,useCallback:Ag,useContext:Un,useEffect:Hf,useImperativeHandle:Tg,useInsertionEffect:Mg,useLayoutEffect:bg,useMemo:Rg,useReducer:Bf,useRef:xg,useState:function(){return Bf(ha)},useDebugValue:Gf,useDeferredValue:function(t,i){var s=cn();return Yt===null?Vf(s,t,i):Cg(s,Yt.memoizedState,t,i)},useTransition:function(){var t=Bf(ha)[0],i=cn().memoizedState;return[typeof t=="boolean"?t:Vo(t),i]},useSyncExternalStore:ig,useId:Ug,useHostTransitionStatus:Xf,useFormState:vg,useActionState:vg,useOptimistic:function(t,i){var s=cn();return Yt!==null?cg(s,Yt,t,i):(s.baseState=t,[t,s.queue.dispatch])},useMemoCache:If,useCacheRefresh:Lg};Fg.useEffectEvent=Sg;function Yf(t,i,s,l){i=t.memoizedState,s=s(l,i),s=s==null?i:g({},i,s),t.memoizedState=s,t.lanes===0&&(t.updateQueue.baseState=s)}var jf={enqueueSetState:function(t,i,s){t=t._reactInternals;var l=li(),h=Wa(l);h.payload=i,s!=null&&(h.callback=s),i=qa(t,h,l),i!==null&&($n(i,t,l),Fo(i,t,l))},enqueueReplaceState:function(t,i,s){t=t._reactInternals;var l=li(),h=Wa(l);h.tag=1,h.payload=i,s!=null&&(h.callback=s),i=qa(t,h,l),i!==null&&($n(i,t,l),Fo(i,t,l))},enqueueForceUpdate:function(t,i){t=t._reactInternals;var s=li(),l=Wa(s);l.tag=2,i!=null&&(l.callback=i),i=qa(t,l,s),i!==null&&($n(i,t,s),Fo(i,t,s))}};function zg(t,i,s,l,h,m,S){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(l,m,S):i.prototype&&i.prototype.isPureReactComponent?!Do(s,l)||!Do(h,m):!0}function Hg(t,i,s,l){t=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(s,l),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(s,l),i.state!==t&&jf.enqueueReplaceState(i,i.state,null)}function Is(t,i){var s=i;if("ref"in i){s={};for(var l in i)l!=="ref"&&(s[l]=i[l])}if(t=t.defaultProps){s===i&&(s=g({},s));for(var h in t)s[h]===void 0&&(s[h]=t[h])}return s}function Gg(t){Xl(t)}function Vg(t){console.error(t)}function kg(t){Xl(t)}function dc(t,i){try{var s=t.onUncaughtError;s(i.value,{componentStack:i.stack})}catch(l){setTimeout(function(){throw l})}}function Xg(t,i,s){try{var l=t.onCaughtError;l(s.value,{componentStack:s.stack,errorBoundary:i.tag===1?i.stateNode:null})}catch(h){setTimeout(function(){throw h})}}function Zf(t,i,s){return s=Wa(s),s.tag=3,s.payload={element:null},s.callback=function(){dc(t,i)},s}function Wg(t){return t=Wa(t),t.tag=3,t}function qg(t,i,s,l){var h=s.type.getDerivedStateFromError;if(typeof h=="function"){var m=l.value;t.payload=function(){return h(m)},t.callback=function(){Xg(i,s,l)}}var S=s.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(t.callback=function(){Xg(i,s,l),typeof h!="function"&&(Ja===null?Ja=new Set([this]):Ja.add(this));var R=l.stack;this.componentDidCatch(l.value,{componentStack:R!==null?R:""})})}function cS(t,i,s,l,h){if(s.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(i=s.alternate,i!==null&&dr(i,s,h,!0),s=ai.current,s!==null){switch(s.tag){case 31:case 13:return xi===null?Tc():s.alternate===null&&on===0&&(on=3),s.flags&=-257,s.flags|=65536,s.lanes=h,l===ec?s.flags|=16384:(i=s.updateQueue,i===null?s.updateQueue=new Set([l]):i.add(l),yh(t,l,h)),!1;case 22:return s.flags|=65536,l===ec?s.flags|=16384:(i=s.updateQueue,i===null?(i={transitions:null,markerInstances:null,retryQueue:new Set([l])},s.updateQueue=i):(s=i.retryQueue,s===null?i.retryQueue=new Set([l]):s.add(l)),yh(t,l,h)),!1}throw Error(a(435,s.tag))}return yh(t,l,h),Tc(),!1}if(Ct)return i=ai.current,i!==null?((i.flags&65536)===0&&(i.flags|=256),i.flags|=65536,i.lanes=h,l!==pf&&(t=Error(a(422),{cause:l}),Lo(mi(t,s)))):(l!==pf&&(i=Error(a(423),{cause:l}),Lo(mi(i,s))),t=t.current.alternate,t.flags|=65536,h&=-h,t.lanes|=h,l=mi(l,s),h=Zf(t.stateNode,l,h),Tf(t,h),on!==4&&(on=2)),!1;var m=Error(a(520),{cause:l});if(m=mi(m,s),Jo===null?Jo=[m]:Jo.push(m),on!==4&&(on=2),i===null)return!0;l=mi(l,s),s=i;do{switch(s.tag){case 3:return s.flags|=65536,t=h&-h,s.lanes|=t,t=Zf(s.stateNode,l,t),Tf(s,t),!1;case 1:if(i=s.type,m=s.stateNode,(s.flags&128)===0&&(typeof i.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Ja===null||!Ja.has(m))))return s.flags|=65536,h&=-h,s.lanes|=h,h=Wg(h),qg(h,t,s,l),Tf(s,h),!1}s=s.return}while(s!==null);return!1}var Kf=Error(a(461)),dn=!1;function Ln(t,i,s,l){i.child=t===null?Km(i,null,s,l):Ls(i,t.child,s,l)}function Yg(t,i,s,l,h){s=s.render;var m=i.ref;if("ref"in l){var S={};for(var R in l)R!=="ref"&&(S[R]=l[R])}else S=l;return ws(i),l=Nf(t,i,s,S,m,h),R=Uf(),t!==null&&!dn?(Lf(t,i,h),da(t,i,h)):(Ct&&R&&hf(i),i.flags|=1,Ln(t,i,l,h),i.child)}function jg(t,i,s,l,h){if(t===null){var m=s.type;return typeof m=="function"&&!cf(m)&&m.defaultProps===void 0&&s.compare===null?(i.tag=15,i.type=m,Zg(t,i,m,l,h)):(t=jl(s.type,null,l,i,i.mode,h),t.ref=i.ref,t.return=i,i.child=t)}if(m=t.child,!ah(t,h)){var S=m.memoizedProps;if(s=s.compare,s=s!==null?s:Do,s(S,l)&&t.ref===i.ref)return da(t,i,h)}return i.flags|=1,t=oa(m,l),t.ref=i.ref,t.return=i,i.child=t}function Zg(t,i,s,l,h){if(t!==null){var m=t.memoizedProps;if(Do(m,l)&&t.ref===i.ref)if(dn=!1,i.pendingProps=l=m,ah(t,h))(t.flags&131072)!==0&&(dn=!0);else return i.lanes=t.lanes,da(t,i,h)}return Qf(t,i,s,l,h)}function Kg(t,i,s,l){var h=l.children,m=t!==null?t.memoizedState:null;if(t===null&&i.stateNode===null&&(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((i.flags&128)!==0){if(m=m!==null?m.baseLanes|s:s,t!==null){for(l=i.child=t.child,h=0;l!==null;)h=h|l.lanes|l.childLanes,l=l.sibling;l=h&~m}else l=0,i.child=null;return Qg(t,i,m,s,l)}if((s&536870912)!==0)i.memoizedState={baseLanes:0,cachePool:null},t!==null&&Jl(i,m!==null?m.cachePool:null),m!==null?$m(i,m):Rf(),eg(i);else return l=i.lanes=536870912,Qg(t,i,m!==null?m.baseLanes|s:s,s,l)}else m!==null?(Jl(i,m.cachePool),$m(i,m),ja(),i.memoizedState=null):(t!==null&&Jl(i,null),Rf(),ja());return Ln(t,i,h,s),i.child}function Wo(t,i){return t!==null&&t.tag===22||i.stateNode!==null||(i.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.sibling}function Qg(t,i,s,l,h){var m=Sf();return m=m===null?null:{parent:fn._currentValue,pool:m},i.memoizedState={baseLanes:s,cachePool:m},t!==null&&Jl(i,null),Rf(),eg(i),t!==null&&dr(t,i,l,!0),i.childLanes=h,null}function pc(t,i){return i=gc({mode:i.mode,children:i.children},t.mode),i.ref=t.ref,t.child=i,i.return=t,i}function Jg(t,i,s){return Ls(i,t.child,null,s),t=pc(i,i.pendingProps),t.flags|=2,si(i),i.memoizedState=null,t}function uS(t,i,s){var l=i.pendingProps,h=(i.flags&128)!==0;if(i.flags&=-129,t===null){if(Ct){if(l.mode==="hidden")return t=pc(i,l),i.lanes=536870912,Wo(null,t);if(wf(i),(t=$t)?(t=u_(t,vi),t=t!==null&&t.data==="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},s=Im(t),s.return=i,i.child=s,Nn=i,$t=null)):t=null,t===null)throw Va(i);return i.lanes=536870912,null}return pc(i,l)}var m=t.memoizedState;if(m!==null){var S=m.dehydrated;if(wf(i),h)if(i.flags&256)i.flags&=-257,i=Jg(t,i,s);else if(i.memoizedState!==null)i.child=t.child,i.flags|=128,i=null;else throw Error(a(558));else if(dn||dr(t,i,s,!1),h=(s&t.childLanes)!==0,dn||h){if(l=Kt,l!==null&&(S=Js(l,s),S!==0&&S!==m.retryLane))throw m.retryLane=S,Ts(t,S),$n(l,t,S),Kf;Tc(),i=Jg(t,i,s)}else t=m.treeContext,$t=yi(S.nextSibling),Nn=i,Ct=!0,Ga=null,vi=!1,t!==null&&Fm(i,t),i=pc(i,l),i.flags|=4096;return i}return t=oa(t.child,{mode:l.mode,children:l.children}),t.ref=i.ref,i.child=t,t.return=i,t}function mc(t,i){var s=i.ref;if(s===null)t!==null&&t.ref!==null&&(i.flags|=4194816);else{if(typeof s!="function"&&typeof s!="object")throw Error(a(284));(t===null||t.ref!==s)&&(i.flags|=4194816)}}function Qf(t,i,s,l,h){return ws(i),s=Nf(t,i,s,l,void 0,h),l=Uf(),t!==null&&!dn?(Lf(t,i,h),da(t,i,h)):(Ct&&l&&hf(i),i.flags|=1,Ln(t,i,s,h),i.child)}function $g(t,i,s,l,h,m){return ws(i),i.updateQueue=null,s=ng(i,l,s,h),tg(t),l=Uf(),t!==null&&!dn?(Lf(t,i,m),da(t,i,m)):(Ct&&l&&hf(i),i.flags|=1,Ln(t,i,s,m),i.child)}function e0(t,i,s,l,h){if(ws(i),i.stateNode===null){var m=cr,S=s.contextType;typeof S=="object"&&S!==null&&(m=Un(S)),m=new s(l,m),i.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=jf,i.stateNode=m,m._reactInternals=i,m=i.stateNode,m.props=l,m.state=i.memoizedState,m.refs={},bf(i),S=s.contextType,m.context=typeof S=="object"&&S!==null?Un(S):cr,m.state=i.memoizedState,S=s.getDerivedStateFromProps,typeof S=="function"&&(Yf(i,s,S,l),m.state=i.memoizedState),typeof s.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(S=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),S!==m.state&&jf.enqueueReplaceState(m,m.state,null),Ho(i,l,m,h),zo(),m.state=i.memoizedState),typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!0}else if(t===null){m=i.stateNode;var R=i.memoizedProps,z=Is(s,R);m.props=z;var ee=m.context,pe=s.contextType;S=cr,typeof pe=="object"&&pe!==null&&(S=Un(pe));var _e=s.getDerivedStateFromProps;pe=typeof _e=="function"||typeof m.getSnapshotBeforeUpdate=="function",R=i.pendingProps!==R,pe||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(R||ee!==S)&&Hg(i,m,l,S),Xa=!1;var se=i.memoizedState;m.state=se,Ho(i,l,m,h),zo(),ee=i.memoizedState,R||se!==ee||Xa?(typeof _e=="function"&&(Yf(i,s,_e,l),ee=i.memoizedState),(z=Xa||zg(i,s,z,l,se,ee,S))?(pe||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(i.flags|=4194308)):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=l,i.memoizedState=ee),m.props=l,m.state=ee,m.context=S,l=z):(typeof m.componentDidMount=="function"&&(i.flags|=4194308),l=!1)}else{m=i.stateNode,Ef(t,i),S=i.memoizedProps,pe=Is(s,S),m.props=pe,_e=i.pendingProps,se=m.context,ee=s.contextType,z=cr,typeof ee=="object"&&ee!==null&&(z=Un(ee)),R=s.getDerivedStateFromProps,(ee=typeof R=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(S!==_e||se!==z)&&Hg(i,m,l,z),Xa=!1,se=i.memoizedState,m.state=se,Ho(i,l,m,h),zo();var le=i.memoizedState;S!==_e||se!==le||Xa||t!==null&&t.dependencies!==null&&Kl(t.dependencies)?(typeof R=="function"&&(Yf(i,s,R,l),le=i.memoizedState),(pe=Xa||zg(i,s,pe,l,se,le,z)||t!==null&&t.dependencies!==null&&Kl(t.dependencies))?(ee||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(l,le,z),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(l,le,z)),typeof m.componentDidUpdate=="function"&&(i.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof m.componentDidUpdate!="function"||S===t.memoizedProps&&se===t.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&se===t.memoizedState||(i.flags|=1024),i.memoizedProps=l,i.memoizedState=le),m.props=l,m.state=le,m.context=z,l=pe):(typeof m.componentDidUpdate!="function"||S===t.memoizedProps&&se===t.memoizedState||(i.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||S===t.memoizedProps&&se===t.memoizedState||(i.flags|=1024),l=!1)}return m=l,mc(t,i),l=(i.flags&128)!==0,m||l?(m=i.stateNode,s=l&&typeof s.getDerivedStateFromError!="function"?null:m.render(),i.flags|=1,t!==null&&l?(i.child=Ls(i,t.child,null,h),i.child=Ls(i,null,s,h)):Ln(t,i,s,h),i.memoizedState=m.state,t=i.child):t=da(t,i,h),t}function t0(t,i,s,l){return Rs(),i.flags|=256,Ln(t,i,s,l),i.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(t){return{baseLanes:t,cachePool:Xm()}}function eh(t,i,s){return t=t!==null?t.childLanes&~s:0,i&&(t|=oi),t}function n0(t,i,s){var l=i.pendingProps,h=!1,m=(i.flags&128)!==0,S;if((S=m)||(S=t!==null&&t.memoizedState===null?!1:(ln.current&2)!==0),S&&(h=!0,i.flags&=-129),S=(i.flags&32)!==0,i.flags&=-33,t===null){if(Ct){if(h?Ya(i):ja(),(t=$t)?(t=u_(t,vi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(i.memoizedState={dehydrated:t,treeContext:Ha!==null?{id:Gi,overflow:Vi}:null,retryLane:536870912,hydrationErrors:null},s=Im(t),s.return=i,i.child=s,Nn=i,$t=null)):t=null,t===null)throw Va(i);return Ph(t)?i.lanes=32:i.lanes=536870912,null}var R=l.children;return l=l.fallback,h?(ja(),h=i.mode,R=gc({mode:"hidden",children:R},h),l=As(l,h,s,null),R.return=i,l.return=i,R.sibling=l,i.child=R,l=i.child,l.memoizedState=$f(s),l.childLanes=eh(t,S,s),i.memoizedState=Jf,Wo(null,l)):(Ya(i),th(i,R))}var z=t.memoizedState;if(z!==null&&(R=z.dehydrated,R!==null)){if(m)i.flags&256?(Ya(i),i.flags&=-257,i=nh(t,i,s)):i.memoizedState!==null?(ja(),i.child=t.child,i.flags|=128,i=null):(ja(),R=l.fallback,h=i.mode,l=gc({mode:"visible",children:l.children},h),R=As(R,h,s,null),R.flags|=2,l.return=i,R.return=i,l.sibling=R,i.child=l,Ls(i,t.child,null,s),l=i.child,l.memoizedState=$f(s),l.childLanes=eh(t,S,s),i.memoizedState=Jf,i=Wo(null,l));else if(Ya(i),Ph(R)){if(S=R.nextSibling&&R.nextSibling.dataset,S)var ee=S.dgst;S=ee,l=Error(a(419)),l.stack="",l.digest=S,Lo({value:l,source:null,stack:null}),i=nh(t,i,s)}else if(dn||dr(t,i,s,!1),S=(s&t.childLanes)!==0,dn||S){if(S=Kt,S!==null&&(l=Js(S,s),l!==0&&l!==z.retryLane))throw z.retryLane=l,Ts(t,l),$n(S,t,l),Kf;Ih(R)||Tc(),i=nh(t,i,s)}else Ih(R)?(i.flags|=192,i.child=t.child,i=null):(t=z.treeContext,$t=yi(R.nextSibling),Nn=i,Ct=!0,Ga=null,vi=!1,t!==null&&Fm(i,t),i=th(i,l.children),i.flags|=4096);return i}return h?(ja(),R=l.fallback,h=i.mode,z=t.child,ee=z.sibling,l=oa(z,{mode:"hidden",children:l.children}),l.subtreeFlags=z.subtreeFlags&65011712,ee!==null?R=oa(ee,R):(R=As(R,h,s,null),R.flags|=2),R.return=i,l.return=i,l.sibling=R,i.child=l,Wo(null,l),l=i.child,R=t.child.memoizedState,R===null?R=$f(s):(h=R.cachePool,h!==null?(z=fn._currentValue,h=h.parent!==z?{parent:z,pool:z}:h):h=Xm(),R={baseLanes:R.baseLanes|s,cachePool:h}),l.memoizedState=R,l.childLanes=eh(t,S,s),i.memoizedState=Jf,Wo(t.child,l)):(Ya(i),s=t.child,t=s.sibling,s=oa(s,{mode:"visible",children:l.children}),s.return=i,s.sibling=null,t!==null&&(S=i.deletions,S===null?(i.deletions=[t],i.flags|=16):S.push(t)),i.child=s,i.memoizedState=null,s)}function th(t,i){return i=gc({mode:"visible",children:i},t.mode),i.return=t,t.child=i}function gc(t,i){return t=ii(22,t,null,i),t.lanes=0,t}function nh(t,i,s){return Ls(i,t.child,null,s),t=th(i,i.pendingProps.children),t.flags|=2,i.memoizedState=null,t}function i0(t,i,s){t.lanes|=i;var l=t.alternate;l!==null&&(l.lanes|=i),_f(t.return,i,s)}function ih(t,i,s,l,h,m){var S=t.memoizedState;S===null?t.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:l,tail:s,tailMode:h,treeForkCount:m}:(S.isBackwards=i,S.rendering=null,S.renderingStartTime=0,S.last=l,S.tail=s,S.tailMode=h,S.treeForkCount=m)}function a0(t,i,s){var l=i.pendingProps,h=l.revealOrder,m=l.tail;l=l.children;var S=ln.current,R=(S&2)!==0;if(R?(S=S&1|2,i.flags|=128):S&=1,ge(ln,S),Ln(t,i,l,s),l=Ct?Uo:0,!R&&t!==null&&(t.flags&128)!==0)e:for(t=i.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&i0(t,s,i);else if(t.tag===19)i0(t,s,i);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===i)break e;for(;t.sibling===null;){if(t.return===null||t.return===i)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(h){case"forwards":for(s=i.child,h=null;s!==null;)t=s.alternate,t!==null&&ac(t)===null&&(h=s),s=s.sibling;s=h,s===null?(h=i.child,i.child=null):(h=s.sibling,s.sibling=null),ih(i,!1,h,s,m,l);break;case"backwards":case"unstable_legacy-backwards":for(s=null,h=i.child,i.child=null;h!==null;){if(t=h.alternate,t!==null&&ac(t)===null){i.child=h;break}t=h.sibling,h.sibling=s,s=h,h=t}ih(i,!0,s,null,m,l);break;case"together":ih(i,!1,null,null,void 0,l);break;default:i.memoizedState=null}return i.child}function da(t,i,s){if(t!==null&&(i.dependencies=t.dependencies),Qa|=i.lanes,(s&i.childLanes)===0)if(t!==null){if(dr(t,i,s,!1),(s&i.childLanes)===0)return null}else return null;if(t!==null&&i.child!==t.child)throw Error(a(153));if(i.child!==null){for(t=i.child,s=oa(t,t.pendingProps),i.child=s,s.return=i;t.sibling!==null;)t=t.sibling,s=s.sibling=oa(t,t.pendingProps),s.return=i;s.sibling=null}return i.child}function ah(t,i){return(t.lanes&i)!==0?!0:(t=t.dependencies,!!(t!==null&&Kl(t)))}function fS(t,i,s){switch(i.tag){case 3:re(i,i.stateNode.containerInfo),ka(i,fn,t.memoizedState.cache),Rs();break;case 27:case 5:be(i);break;case 4:re(i,i.stateNode.containerInfo);break;case 10:ka(i,i.type,i.memoizedProps.value);break;case 31:if(i.memoizedState!==null)return i.flags|=128,wf(i),null;break;case 13:var l=i.memoizedState;if(l!==null)return l.dehydrated!==null?(Ya(i),i.flags|=128,null):(s&i.child.childLanes)!==0?n0(t,i,s):(Ya(i),t=da(t,i,s),t!==null?t.sibling:null);Ya(i);break;case 19:var h=(t.flags&128)!==0;if(l=(s&i.childLanes)!==0,l||(dr(t,i,s,!1),l=(s&i.childLanes)!==0),h){if(l)return a0(t,i,s);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),ge(ln,ln.current),l)break;return null;case 22:return i.lanes=0,Kg(t,i,s,i.pendingProps);case 24:ka(i,fn,t.memoizedState.cache)}return da(t,i,s)}function s0(t,i,s){if(t!==null)if(t.memoizedProps!==i.pendingProps)dn=!0;else{if(!ah(t,s)&&(i.flags&128)===0)return dn=!1,fS(t,i,s);dn=(t.flags&131072)!==0}else dn=!1,Ct&&(i.flags&1048576)!==0&&Bm(i,Uo,i.index);switch(i.lanes=0,i.tag){case 16:e:{var l=i.pendingProps;if(t=Ns(i.elementType),i.type=t,typeof t=="function")cf(t)?(l=Is(t,l),i.tag=1,i=e0(null,i,t,l,s)):(i.tag=0,i=Qf(null,i,t,l,s));else{if(t!=null){var h=t.$$typeof;if(h===D){i.tag=11,i=Yg(null,i,t,l,s);break e}else if(h===O){i.tag=14,i=jg(null,i,t,l,s);break e}}throw i=ue(t)||t,Error(a(306,i,""))}}return i;case 0:return Qf(t,i,i.type,i.pendingProps,s);case 1:return l=i.type,h=Is(l,i.pendingProps),e0(t,i,l,h,s);case 3:e:{if(re(i,i.stateNode.containerInfo),t===null)throw Error(a(387));l=i.pendingProps;var m=i.memoizedState;h=m.element,Ef(t,i),Ho(i,l,null,s);var S=i.memoizedState;if(l=S.cache,ka(i,fn,l),l!==m.cache&&vf(i,[fn],s,!0),zo(),l=S.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:S.cache},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){i=t0(t,i,l,s);break e}else if(l!==h){h=mi(Error(a(424)),i),Lo(h),i=t0(t,i,l,s);break e}else{switch(t=i.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for($t=yi(t.firstChild),Nn=i,Ct=!0,Ga=null,vi=!0,s=Km(i,null,l,s),i.child=s;s;)s.flags=s.flags&-3|4096,s=s.sibling}else{if(Rs(),l===h){i=da(t,i,s);break e}Ln(t,i,l,s)}i=i.child}return i;case 26:return mc(t,i),t===null?(s=g_(i.type,null,i.pendingProps,null))?i.memoizedState=s:Ct||(s=i.type,t=i.pendingProps,l=Uc(te.current).createElement(s),l[un]=i,l[Tn]=t,On(l,s,t),C(l),i.stateNode=l):i.memoizedState=g_(i.type,t.memoizedProps,i.pendingProps,t.memoizedState),null;case 27:return be(i),t===null&&Ct&&(l=i.stateNode=d_(i.type,i.pendingProps,te.current),Nn=i,vi=!0,h=$t,ns(i.type)?(Bh=h,$t=yi(l.firstChild)):$t=h),Ln(t,i,i.pendingProps.children,s),mc(t,i),t===null&&(i.flags|=4194304),i.child;case 5:return t===null&&Ct&&((h=l=$t)&&(l=GS(l,i.type,i.pendingProps,vi),l!==null?(i.stateNode=l,Nn=i,$t=yi(l.firstChild),vi=!1,h=!0):h=!1),h||Va(i)),be(i),h=i.type,m=i.pendingProps,S=t!==null?t.memoizedProps:null,l=m.children,Uh(h,m)?l=null:S!==null&&Uh(h,S)&&(i.flags|=32),i.memoizedState!==null&&(h=Nf(t,i,nS,null,null,s),rl._currentValue=h),mc(t,i),Ln(t,i,l,s),i.child;case 6:return t===null&&Ct&&((t=s=$t)&&(s=VS(s,i.pendingProps,vi),s!==null?(i.stateNode=s,Nn=i,$t=null,t=!0):t=!1),t||Va(i)),null;case 13:return n0(t,i,s);case 4:return re(i,i.stateNode.containerInfo),l=i.pendingProps,t===null?i.child=Ls(i,null,l,s):Ln(t,i,l,s),i.child;case 11:return Yg(t,i,i.type,i.pendingProps,s);case 7:return Ln(t,i,i.pendingProps,s),i.child;case 8:return Ln(t,i,i.pendingProps.children,s),i.child;case 12:return Ln(t,i,i.pendingProps.children,s),i.child;case 10:return l=i.pendingProps,ka(i,i.type,l.value),Ln(t,i,l.children,s),i.child;case 9:return h=i.type._context,l=i.pendingProps.children,ws(i),h=Un(h),l=l(h),i.flags|=1,Ln(t,i,l,s),i.child;case 14:return jg(t,i,i.type,i.pendingProps,s);case 15:return Zg(t,i,i.type,i.pendingProps,s);case 19:return a0(t,i,s);case 31:return uS(t,i,s);case 22:return Kg(t,i,s,i.pendingProps);case 24:return ws(i),l=Un(fn),t===null?(h=Sf(),h===null&&(h=Kt,m=xf(),h.pooledCache=m,m.refCount++,m!==null&&(h.pooledCacheLanes|=s),h=m),i.memoizedState={parent:l,cache:h},bf(i),ka(i,fn,h)):((t.lanes&s)!==0&&(Ef(t,i),Ho(i,null,null,s),zo()),h=t.memoizedState,m=i.memoizedState,h.parent!==l?(h={parent:l,cache:l},i.memoizedState=h,i.lanes===0&&(i.memoizedState=i.updateQueue.baseState=h),ka(i,fn,l)):(l=m.cache,ka(i,fn,l),l!==h.cache&&vf(i,[fn],s,!0))),Ln(t,i,i.pendingProps.children,s),i.child;case 29:throw i.pendingProps}throw Error(a(156,i.tag))}function pa(t){t.flags|=4}function sh(t,i,s,l,h){if((i=(t.mode&32)!==0)&&(i=!1),i){if(t.flags|=16777216,(h&335544128)===h)if(t.stateNode.complete)t.flags|=8192;else if(U0())t.flags|=8192;else throw Us=ec,Mf}else t.flags&=-16777217}function r0(t,i){if(i.type!=="stylesheet"||(i.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!S_(i))if(U0())t.flags|=8192;else throw Us=ec,Mf}function _c(t,i){i!==null&&(t.flags|=4),t.flags&16384&&(i=t.tag!==22?Ht():536870912,t.lanes|=i,Tr|=i)}function qo(t,i){if(!Ct)switch(t.tailMode){case"hidden":i=t.tail;for(var s=null;i!==null;)i.alternate!==null&&(s=i),i=i.sibling;s===null?t.tail=null:s.sibling=null;break;case"collapsed":s=t.tail;for(var l=null;s!==null;)s.alternate!==null&&(l=s),s=s.sibling;l===null?i||t.tail===null?t.tail=null:t.tail.sibling=null:l.sibling=null}}function en(t){var i=t.alternate!==null&&t.alternate.child===t.child,s=0,l=0;if(i)for(var h=t.child;h!==null;)s|=h.lanes|h.childLanes,l|=h.subtreeFlags&65011712,l|=h.flags&65011712,h.return=t,h=h.sibling;else for(h=t.child;h!==null;)s|=h.lanes|h.childLanes,l|=h.subtreeFlags,l|=h.flags,h.return=t,h=h.sibling;return t.subtreeFlags|=l,t.childLanes=s,i}function hS(t,i,s){var l=i.pendingProps;switch(df(i),i.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return en(i),null;case 1:return en(i),null;case 3:return s=i.stateNode,l=null,t!==null&&(l=t.memoizedState.cache),i.memoizedState.cache!==l&&(i.flags|=2048),ua(fn),Te(),s.pendingContext&&(s.context=s.pendingContext,s.pendingContext=null),(t===null||t.child===null)&&(hr(i)?pa(i):t===null||t.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,mf())),en(i),null;case 26:var h=i.type,m=i.memoizedState;return t===null?(pa(i),m!==null?(en(i),r0(i,m)):(en(i),sh(i,h,null,l,s))):m?m!==t.memoizedState?(pa(i),en(i),r0(i,m)):(en(i),i.flags&=-16777217):(t=t.memoizedProps,t!==l&&pa(i),en(i),sh(i,h,t,l,s)),null;case 27:if(je(i),s=te.current,h=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&pa(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return en(i),null}t=Ce.current,hr(i)?zm(i):(t=d_(h,l,s),i.stateNode=t,pa(i))}return en(i),null;case 5:if(je(i),h=i.type,t!==null&&i.stateNode!=null)t.memoizedProps!==l&&pa(i);else{if(!l){if(i.stateNode===null)throw Error(a(166));return en(i),null}if(m=Ce.current,hr(i))zm(i);else{var S=Uc(te.current);switch(m){case 1:m=S.createElementNS("http://www.w3.org/2000/svg",h);break;case 2:m=S.createElementNS("http://www.w3.org/1998/Math/MathML",h);break;default:switch(h){case"svg":m=S.createElementNS("http://www.w3.org/2000/svg",h);break;case"math":m=S.createElementNS("http://www.w3.org/1998/Math/MathML",h);break;case"script":m=S.createElement("div"),m.innerHTML="<script><\/script>",m=m.removeChild(m.firstChild);break;case"select":m=typeof l.is=="string"?S.createElement("select",{is:l.is}):S.createElement("select"),l.multiple?m.multiple=!0:l.size&&(m.size=l.size);break;default:m=typeof l.is=="string"?S.createElement(h,{is:l.is}):S.createElement(h)}}m[un]=i,m[Tn]=l;e:for(S=i.child;S!==null;){if(S.tag===5||S.tag===6)m.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===i)break e;for(;S.sibling===null;){if(S.return===null||S.return===i)break e;S=S.return}S.sibling.return=S.return,S=S.sibling}i.stateNode=m;e:switch(On(m,h,l),h){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&pa(i)}}return en(i),sh(i,i.type,t===null?null:t.memoizedProps,i.pendingProps,s),null;case 6:if(t&&i.stateNode!=null)t.memoizedProps!==l&&pa(i);else{if(typeof l!="string"&&i.stateNode===null)throw Error(a(166));if(t=te.current,hr(i)){if(t=i.stateNode,s=i.memoizedProps,l=null,h=Nn,h!==null)switch(h.tag){case 27:case 5:l=h.memoizedProps}t[un]=i,t=!!(t.nodeValue===s||l!==null&&l.suppressHydrationWarning===!0||n_(t.nodeValue,s)),t||Va(i,!0)}else t=Uc(t).createTextNode(l),t[un]=i,i.stateNode=t}return en(i),null;case 31:if(s=i.memoizedState,t===null||t.memoizedState!==null){if(l=hr(i),s!==null){if(t===null){if(!l)throw Error(a(318));if(t=i.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(a(557));t[un]=i}else Rs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;en(i),t=!1}else s=mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=s),t=!0;if(!t)return i.flags&256?(si(i),i):(si(i),null);if((i.flags&128)!==0)throw Error(a(558))}return en(i),null;case 13:if(l=i.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(h=hr(i),l!==null&&l.dehydrated!==null){if(t===null){if(!h)throw Error(a(318));if(h=i.memoizedState,h=h!==null?h.dehydrated:null,!h)throw Error(a(317));h[un]=i}else Rs(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;en(i),h=!1}else h=mf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=h),h=!0;if(!h)return i.flags&256?(si(i),i):(si(i),null)}return si(i),(i.flags&128)!==0?(i.lanes=s,i):(s=l!==null,t=t!==null&&t.memoizedState!==null,s&&(l=i.child,h=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(h=l.alternate.memoizedState.cachePool.pool),m=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(m=l.memoizedState.cachePool.pool),m!==h&&(l.flags|=2048)),s!==t&&s&&(i.child.flags|=8192),_c(i,i.updateQueue),en(i),null);case 4:return Te(),t===null&&Rh(i.stateNode.containerInfo),en(i),null;case 10:return ua(i.type),en(i),null;case 19:if(ne(ln),l=i.memoizedState,l===null)return en(i),null;if(h=(i.flags&128)!==0,m=l.rendering,m===null)if(h)qo(l,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=i.child;t!==null;){if(m=ac(t),m!==null){for(i.flags|=128,qo(l,!1),t=m.updateQueue,i.updateQueue=t,_c(i,t),i.subtreeFlags=0,t=s,s=i.child;s!==null;)Om(s,t),s=s.sibling;return ge(ln,ln.current&1|2),Ct&&la(i,l.treeForkCount),i.child}t=t.sibling}l.tail!==null&&E()>Mc&&(i.flags|=128,h=!0,qo(l,!1),i.lanes=4194304)}else{if(!h)if(t=ac(m),t!==null){if(i.flags|=128,h=!0,t=t.updateQueue,i.updateQueue=t,_c(i,t),qo(l,!0),l.tail===null&&l.tailMode==="hidden"&&!m.alternate&&!Ct)return en(i),null}else 2*E()-l.renderingStartTime>Mc&&s!==536870912&&(i.flags|=128,h=!0,qo(l,!1),i.lanes=4194304);l.isBackwards?(m.sibling=i.child,i.child=m):(t=l.last,t!==null?t.sibling=m:i.child=m,l.last=m)}return l.tail!==null?(t=l.tail,l.rendering=t,l.tail=t.sibling,l.renderingStartTime=E(),t.sibling=null,s=ln.current,ge(ln,h?s&1|2:s&1),Ct&&la(i,l.treeForkCount),t):(en(i),null);case 22:case 23:return si(i),Cf(),l=i.memoizedState!==null,t!==null?t.memoizedState!==null!==l&&(i.flags|=8192):l&&(i.flags|=8192),l?(s&536870912)!==0&&(i.flags&128)===0&&(en(i),i.subtreeFlags&6&&(i.flags|=8192)):en(i),s=i.updateQueue,s!==null&&_c(i,s.retryQueue),s=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),l=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(l=i.memoizedState.cachePool.pool),l!==s&&(i.flags|=2048),t!==null&&ne(Ds),null;case 24:return s=null,t!==null&&(s=t.memoizedState.cache),i.memoizedState.cache!==s&&(i.flags|=2048),ua(fn),en(i),null;case 25:return null;case 30:return null}throw Error(a(156,i.tag))}function dS(t,i){switch(df(i),i.tag){case 1:return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 3:return ua(fn),Te(),t=i.flags,(t&65536)!==0&&(t&128)===0?(i.flags=t&-65537|128,i):null;case 26:case 27:case 5:return je(i),null;case 31:if(i.memoizedState!==null){if(si(i),i.alternate===null)throw Error(a(340));Rs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 13:if(si(i),t=i.memoizedState,t!==null&&t.dehydrated!==null){if(i.alternate===null)throw Error(a(340));Rs()}return t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 19:return ne(ln),null;case 4:return Te(),null;case 10:return ua(i.type),null;case 22:case 23:return si(i),Cf(),t!==null&&ne(Ds),t=i.flags,t&65536?(i.flags=t&-65537|128,i):null;case 24:return ua(fn),null;case 25:return null;default:return null}}function o0(t,i){switch(df(i),i.tag){case 3:ua(fn),Te();break;case 26:case 27:case 5:je(i);break;case 4:Te();break;case 31:i.memoizedState!==null&&si(i);break;case 13:si(i);break;case 19:ne(ln);break;case 10:ua(i.type);break;case 22:case 23:si(i),Cf(),t!==null&&ne(Ds);break;case 24:ua(fn)}}function Yo(t,i){try{var s=i.updateQueue,l=s!==null?s.lastEffect:null;if(l!==null){var h=l.next;s=h;do{if((s.tag&t)===t){l=void 0;var m=s.create,S=s.inst;l=m(),S.destroy=l}s=s.next}while(s!==h)}}catch(R){kt(i,i.return,R)}}function Za(t,i,s){try{var l=i.updateQueue,h=l!==null?l.lastEffect:null;if(h!==null){var m=h.next;l=m;do{if((l.tag&t)===t){var S=l.inst,R=S.destroy;if(R!==void 0){S.destroy=void 0,h=i;var z=s,ee=R;try{ee()}catch(pe){kt(h,z,pe)}}}l=l.next}while(l!==m)}}catch(pe){kt(i,i.return,pe)}}function l0(t){var i=t.updateQueue;if(i!==null){var s=t.stateNode;try{Jm(i,s)}catch(l){kt(t,t.return,l)}}}function c0(t,i,s){s.props=Is(t.type,t.memoizedProps),s.state=t.memoizedState;try{s.componentWillUnmount()}catch(l){kt(t,i,l)}}function jo(t,i){try{var s=t.ref;if(s!==null){switch(t.tag){case 26:case 27:case 5:var l=t.stateNode;break;case 30:l=t.stateNode;break;default:l=t.stateNode}typeof s=="function"?t.refCleanup=s(l):s.current=l}}catch(h){kt(t,i,h)}}function ki(t,i){var s=t.ref,l=t.refCleanup;if(s!==null)if(typeof l=="function")try{l()}catch(h){kt(t,i,h)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof s=="function")try{s(null)}catch(h){kt(t,i,h)}else s.current=null}function u0(t){var i=t.type,s=t.memoizedProps,l=t.stateNode;try{e:switch(i){case"button":case"input":case"select":case"textarea":s.autoFocus&&l.focus();break e;case"img":s.src?l.src=s.src:s.srcSet&&(l.srcset=s.srcSet)}}catch(h){kt(t,t.return,h)}}function rh(t,i,s){try{var l=t.stateNode;IS(l,t.type,s,i),l[Tn]=i}catch(h){kt(t,t.return,h)}}function f0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ns(t.type)||t.tag===4}function oh(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||f0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ns(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function lh(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?(s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s).insertBefore(t,i):(i=s.nodeType===9?s.body:s.nodeName==="HTML"?s.ownerDocument.body:s,i.appendChild(t),s=s._reactRootContainer,s!=null||i.onclick!==null||(i.onclick=sa));else if(l!==4&&(l===27&&ns(t.type)&&(s=t.stateNode,i=null),t=t.child,t!==null))for(lh(t,i,s),t=t.sibling;t!==null;)lh(t,i,s),t=t.sibling}function vc(t,i,s){var l=t.tag;if(l===5||l===6)t=t.stateNode,i?s.insertBefore(t,i):s.appendChild(t);else if(l!==4&&(l===27&&ns(t.type)&&(s=t.stateNode),t=t.child,t!==null))for(vc(t,i,s),t=t.sibling;t!==null;)vc(t,i,s),t=t.sibling}function h0(t){var i=t.stateNode,s=t.memoizedProps;try{for(var l=t.type,h=i.attributes;h.length;)i.removeAttributeNode(h[0]);On(i,l,s),i[un]=t,i[Tn]=s}catch(m){kt(t,t.return,m)}}var ma=!1,pn=!1,ch=!1,d0=typeof WeakSet=="function"?WeakSet:Set,Mn=null;function pS(t,i){if(t=t.containerInfo,Dh=zc,t=Tm(t),tf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else e:{s=(s=t.ownerDocument)&&s.defaultView||window;var l=s.getSelection&&s.getSelection();if(l&&l.rangeCount!==0){s=l.anchorNode;var h=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{s.nodeType,m.nodeType}catch{s=null;break e}var S=0,R=-1,z=-1,ee=0,pe=0,_e=t,se=null;t:for(;;){for(var le;_e!==s||h!==0&&_e.nodeType!==3||(R=S+h),_e!==m||l!==0&&_e.nodeType!==3||(z=S+l),_e.nodeType===3&&(S+=_e.nodeValue.length),(le=_e.firstChild)!==null;)se=_e,_e=le;for(;;){if(_e===t)break t;if(se===s&&++ee===h&&(R=S),se===m&&++pe===l&&(z=S),(le=_e.nextSibling)!==null)break;_e=se,se=_e.parentNode}_e=le}s=R===-1||z===-1?null:{start:R,end:z}}else s=null}s=s||{start:0,end:0}}else s=null;for(Nh={focusedElem:t,selectionRange:s},zc=!1,Mn=i;Mn!==null;)if(i=Mn,t=i.child,(i.subtreeFlags&1028)!==0&&t!==null)t.return=i,Mn=t;else for(;Mn!==null;){switch(i=Mn,m=i.alternate,t=i.flags,i.tag){case 0:if((t&4)!==0&&(t=i.updateQueue,t=t!==null?t.events:null,t!==null))for(s=0;s<t.length;s++)h=t[s],h.ref.impl=h.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&m!==null){t=void 0,s=i,h=m.memoizedProps,m=m.memoizedState,l=s.stateNode;try{var Xe=Is(s.type,h);t=l.getSnapshotBeforeUpdate(Xe,m),l.__reactInternalSnapshotBeforeUpdate=t}catch(it){kt(s,s.return,it)}}break;case 3:if((t&1024)!==0){if(t=i.stateNode.containerInfo,s=t.nodeType,s===9)Oh(t);else if(s===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Oh(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(a(163))}if(t=i.sibling,t!==null){t.return=i.return,Mn=t;break}Mn=i.return}}function p0(t,i,s){var l=s.flags;switch(s.tag){case 0:case 11:case 15:_a(t,s),l&4&&Yo(5,s);break;case 1:if(_a(t,s),l&4)if(t=s.stateNode,i===null)try{t.componentDidMount()}catch(S){kt(s,s.return,S)}else{var h=Is(s.type,i.memoizedProps);i=i.memoizedState;try{t.componentDidUpdate(h,i,t.__reactInternalSnapshotBeforeUpdate)}catch(S){kt(s,s.return,S)}}l&64&&l0(s),l&512&&jo(s,s.return);break;case 3:if(_a(t,s),l&64&&(t=s.updateQueue,t!==null)){if(i=null,s.child!==null)switch(s.child.tag){case 27:case 5:i=s.child.stateNode;break;case 1:i=s.child.stateNode}try{Jm(t,i)}catch(S){kt(s,s.return,S)}}break;case 27:i===null&&l&4&&h0(s);case 26:case 5:_a(t,s),i===null&&l&4&&u0(s),l&512&&jo(s,s.return);break;case 12:_a(t,s);break;case 31:_a(t,s),l&4&&_0(t,s);break;case 13:_a(t,s),l&4&&v0(t,s),l&64&&(t=s.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(s=bS.bind(null,s),kS(t,s))));break;case 22:if(l=s.memoizedState!==null||ma,!l){i=i!==null&&i.memoizedState!==null||pn,h=ma;var m=pn;ma=l,(pn=i)&&!m?va(t,s,(s.subtreeFlags&8772)!==0):_a(t,s),ma=h,pn=m}break;case 30:break;default:_a(t,s)}}function m0(t){var i=t.alternate;i!==null&&(t.alternate=null,m0(i)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(i=t.stateNode,i!==null&&Mo(i)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var an=null,Zn=!1;function ga(t,i,s){for(s=s.child;s!==null;)g0(t,i,s),s=s.sibling}function g0(t,i,s){if(Ae&&typeof Ae.onCommitFiberUnmount=="function")try{Ae.onCommitFiberUnmount(Se,s)}catch{}switch(s.tag){case 26:pn||ki(s,i),ga(t,i,s),s.memoizedState?s.memoizedState.count--:s.stateNode&&(s=s.stateNode,s.parentNode.removeChild(s));break;case 27:pn||ki(s,i);var l=an,h=Zn;ns(s.type)&&(an=s.stateNode,Zn=!1),ga(t,i,s),il(s.stateNode),an=l,Zn=h;break;case 5:pn||ki(s,i);case 6:if(l=an,h=Zn,an=null,ga(t,i,s),an=l,Zn=h,an!==null)if(Zn)try{(an.nodeType===9?an.body:an.nodeName==="HTML"?an.ownerDocument.body:an).removeChild(s.stateNode)}catch(m){kt(s,i,m)}else try{an.removeChild(s.stateNode)}catch(m){kt(s,i,m)}break;case 18:an!==null&&(Zn?(t=an,l_(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,s.stateNode),Lr(t)):l_(an,s.stateNode));break;case 4:l=an,h=Zn,an=s.stateNode.containerInfo,Zn=!0,ga(t,i,s),an=l,Zn=h;break;case 0:case 11:case 14:case 15:Za(2,s,i),pn||Za(4,s,i),ga(t,i,s);break;case 1:pn||(ki(s,i),l=s.stateNode,typeof l.componentWillUnmount=="function"&&c0(s,i,l)),ga(t,i,s);break;case 21:ga(t,i,s);break;case 22:pn=(l=pn)||s.memoizedState!==null,ga(t,i,s),pn=l;break;default:ga(t,i,s)}}function _0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Lr(t)}catch(s){kt(i,i.return,s)}}}function v0(t,i){if(i.memoizedState===null&&(t=i.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Lr(t)}catch(s){kt(i,i.return,s)}}function mS(t){switch(t.tag){case 31:case 13:case 19:var i=t.stateNode;return i===null&&(i=t.stateNode=new d0),i;case 22:return t=t.stateNode,i=t._retryCache,i===null&&(i=t._retryCache=new d0),i;default:throw Error(a(435,t.tag))}}function xc(t,i){var s=mS(t);i.forEach(function(l){if(!s.has(l)){s.add(l);var h=ES.bind(null,t,l);l.then(h,h)}})}function Kn(t,i){var s=i.deletions;if(s!==null)for(var l=0;l<s.length;l++){var h=s[l],m=t,S=i,R=S;e:for(;R!==null;){switch(R.tag){case 27:if(ns(R.type)){an=R.stateNode,Zn=!1;break e}break;case 5:an=R.stateNode,Zn=!1;break e;case 3:case 4:an=R.stateNode.containerInfo,Zn=!0;break e}R=R.return}if(an===null)throw Error(a(160));g0(m,S,h),an=null,Zn=!1,m=h.alternate,m!==null&&(m.return=null),h.return=null}if(i.subtreeFlags&13886)for(i=i.child;i!==null;)x0(i,t),i=i.sibling}var Ni=null;function x0(t,i){var s=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Kn(i,t),Qn(t),l&4&&(Za(3,t,t.return),Yo(3,t),Za(5,t,t.return));break;case 1:Kn(i,t),Qn(t),l&512&&(pn||s===null||ki(s,s.return)),l&64&&ma&&(t=t.updateQueue,t!==null&&(l=t.callbacks,l!==null&&(s=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=s===null?l:s.concat(l))));break;case 26:var h=Ni;if(Kn(i,t),Qn(t),l&512&&(pn||s===null||ki(s,s.return)),l&4){var m=s!==null?s.memoizedState:null;if(l=t.memoizedState,s===null)if(l===null)if(t.stateNode===null){e:{l=t.type,s=t.memoizedProps,h=h.ownerDocument||h;t:switch(l){case"title":m=h.getElementsByTagName("title")[0],(!m||m[ys]||m[un]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=h.createElement(l),h.head.insertBefore(m,h.querySelector("head > title"))),On(m,l,s),m[un]=t,C(m),l=m;break e;case"link":var S=x_("link","href",h).get(l+(s.href||""));if(S){for(var R=0;R<S.length;R++)if(m=S[R],m.getAttribute("href")===(s.href==null||s.href===""?null:s.href)&&m.getAttribute("rel")===(s.rel==null?null:s.rel)&&m.getAttribute("title")===(s.title==null?null:s.title)&&m.getAttribute("crossorigin")===(s.crossOrigin==null?null:s.crossOrigin)){S.splice(R,1);break t}}m=h.createElement(l),On(m,l,s),h.head.appendChild(m);break;case"meta":if(S=x_("meta","content",h).get(l+(s.content||""))){for(R=0;R<S.length;R++)if(m=S[R],m.getAttribute("content")===(s.content==null?null:""+s.content)&&m.getAttribute("name")===(s.name==null?null:s.name)&&m.getAttribute("property")===(s.property==null?null:s.property)&&m.getAttribute("http-equiv")===(s.httpEquiv==null?null:s.httpEquiv)&&m.getAttribute("charset")===(s.charSet==null?null:s.charSet)){S.splice(R,1);break t}}m=h.createElement(l),On(m,l,s),h.head.appendChild(m);break;default:throw Error(a(468,l))}m[un]=t,C(m),l=m}t.stateNode=l}else y_(h,t.type,t.stateNode);else t.stateNode=v_(h,l,t.memoizedProps);else m!==l?(m===null?s.stateNode!==null&&(s=s.stateNode,s.parentNode.removeChild(s)):m.count--,l===null?y_(h,t.type,t.stateNode):v_(h,l,t.memoizedProps)):l===null&&t.stateNode!==null&&rh(t,t.memoizedProps,s.memoizedProps)}break;case 27:Kn(i,t),Qn(t),l&512&&(pn||s===null||ki(s,s.return)),s!==null&&l&4&&rh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(Kn(i,t),Qn(t),l&512&&(pn||s===null||ki(s,s.return)),t.flags&32){h=t.stateNode;try{gn(h,"")}catch(Xe){kt(t,t.return,Xe)}}l&4&&t.stateNode!=null&&(h=t.memoizedProps,rh(t,h,s!==null?s.memoizedProps:h)),l&1024&&(ch=!0);break;case 6:if(Kn(i,t),Qn(t),l&4){if(t.stateNode===null)throw Error(a(162));l=t.memoizedProps,s=t.stateNode;try{s.nodeValue=l}catch(Xe){kt(t,t.return,Xe)}}break;case 3:if(Ic=null,h=Ni,Ni=Lc(i.containerInfo),Kn(i,t),Ni=h,Qn(t),l&4&&s!==null&&s.memoizedState.isDehydrated)try{Lr(i.containerInfo)}catch(Xe){kt(t,t.return,Xe)}ch&&(ch=!1,y0(t));break;case 4:l=Ni,Ni=Lc(t.stateNode.containerInfo),Kn(i,t),Qn(t),Ni=l;break;case 12:Kn(i,t),Qn(t);break;case 31:Kn(i,t),Qn(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,xc(t,l)));break;case 13:Kn(i,t),Qn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Sc=E()),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,xc(t,l)));break;case 22:h=t.memoizedState!==null;var z=s!==null&&s.memoizedState!==null,ee=ma,pe=pn;if(ma=ee||h,pn=pe||z,Kn(i,t),pn=pe,ma=ee,Qn(t),l&8192)e:for(i=t.stateNode,i._visibility=h?i._visibility&-2:i._visibility|1,h&&(s===null||z||ma||pn||Ps(t)),s=null,i=t;;){if(i.tag===5||i.tag===26){if(s===null){z=s=i;try{if(m=z.stateNode,h)S=m.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{R=z.stateNode;var _e=z.memoizedProps.style,se=_e!=null&&_e.hasOwnProperty("display")?_e.display:null;R.style.display=se==null||typeof se=="boolean"?"":(""+se).trim()}}catch(Xe){kt(z,z.return,Xe)}}}else if(i.tag===6){if(s===null){z=i;try{z.stateNode.nodeValue=h?"":z.memoizedProps}catch(Xe){kt(z,z.return,Xe)}}}else if(i.tag===18){if(s===null){z=i;try{var le=z.stateNode;h?c_(le,!0):c_(z.stateNode,!1)}catch(Xe){kt(z,z.return,Xe)}}}else if((i.tag!==22&&i.tag!==23||i.memoizedState===null||i===t)&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break e;for(;i.sibling===null;){if(i.return===null||i.return===t)break e;s===i&&(s=null),i=i.return}s===i&&(s=null),i.sibling.return=i.return,i=i.sibling}l&4&&(l=t.updateQueue,l!==null&&(s=l.retryQueue,s!==null&&(l.retryQueue=null,xc(t,s))));break;case 19:Kn(i,t),Qn(t),l&4&&(l=t.updateQueue,l!==null&&(t.updateQueue=null,xc(t,l)));break;case 30:break;case 21:break;default:Kn(i,t),Qn(t)}}function Qn(t){var i=t.flags;if(i&2){try{for(var s,l=t.return;l!==null;){if(f0(l)){s=l;break}l=l.return}if(s==null)throw Error(a(160));switch(s.tag){case 27:var h=s.stateNode,m=oh(t);vc(t,m,h);break;case 5:var S=s.stateNode;s.flags&32&&(gn(S,""),s.flags&=-33);var R=oh(t);vc(t,R,S);break;case 3:case 4:var z=s.stateNode.containerInfo,ee=oh(t);lh(t,ee,z);break;default:throw Error(a(161))}}catch(pe){kt(t,t.return,pe)}t.flags&=-3}i&4096&&(t.flags&=-4097)}function y0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var i=t;y0(i),i.tag===5&&i.flags&1024&&i.stateNode.reset(),t=t.sibling}}function _a(t,i){if(i.subtreeFlags&8772)for(i=i.child;i!==null;)p0(t,i.alternate,i),i=i.sibling}function Ps(t){for(t=t.child;t!==null;){var i=t;switch(i.tag){case 0:case 11:case 14:case 15:Za(4,i,i.return),Ps(i);break;case 1:ki(i,i.return);var s=i.stateNode;typeof s.componentWillUnmount=="function"&&c0(i,i.return,s),Ps(i);break;case 27:il(i.stateNode);case 26:case 5:ki(i,i.return),Ps(i);break;case 22:i.memoizedState===null&&Ps(i);break;case 30:Ps(i);break;default:Ps(i)}t=t.sibling}}function va(t,i,s){for(s=s&&(i.subtreeFlags&8772)!==0,i=i.child;i!==null;){var l=i.alternate,h=t,m=i,S=m.flags;switch(m.tag){case 0:case 11:case 15:va(h,m,s),Yo(4,m);break;case 1:if(va(h,m,s),l=m,h=l.stateNode,typeof h.componentDidMount=="function")try{h.componentDidMount()}catch(ee){kt(l,l.return,ee)}if(l=m,h=l.updateQueue,h!==null){var R=l.stateNode;try{var z=h.shared.hiddenCallbacks;if(z!==null)for(h.shared.hiddenCallbacks=null,h=0;h<z.length;h++)Qm(z[h],R)}catch(ee){kt(l,l.return,ee)}}s&&S&64&&l0(m),jo(m,m.return);break;case 27:h0(m);case 26:case 5:va(h,m,s),s&&l===null&&S&4&&u0(m),jo(m,m.return);break;case 12:va(h,m,s);break;case 31:va(h,m,s),s&&S&4&&_0(h,m);break;case 13:va(h,m,s),s&&S&4&&v0(h,m);break;case 22:m.memoizedState===null&&va(h,m,s),jo(m,m.return);break;case 30:break;default:va(h,m,s)}i=i.sibling}}function uh(t,i){var s=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(s=t.memoizedState.cachePool.pool),t=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(t=i.memoizedState.cachePool.pool),t!==s&&(t!=null&&t.refCount++,s!=null&&Oo(s))}function fh(t,i){t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Oo(t))}function Ui(t,i,s,l){if(i.subtreeFlags&10256)for(i=i.child;i!==null;)S0(t,i,s,l),i=i.sibling}function S0(t,i,s,l){var h=i.flags;switch(i.tag){case 0:case 11:case 15:Ui(t,i,s,l),h&2048&&Yo(9,i);break;case 1:Ui(t,i,s,l);break;case 3:Ui(t,i,s,l),h&2048&&(t=null,i.alternate!==null&&(t=i.alternate.memoizedState.cache),i=i.memoizedState.cache,i!==t&&(i.refCount++,t!=null&&Oo(t)));break;case 12:if(h&2048){Ui(t,i,s,l),t=i.stateNode;try{var m=i.memoizedProps,S=m.id,R=m.onPostCommit;typeof R=="function"&&R(S,i.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(z){kt(i,i.return,z)}}else Ui(t,i,s,l);break;case 31:Ui(t,i,s,l);break;case 13:Ui(t,i,s,l);break;case 23:break;case 22:m=i.stateNode,S=i.alternate,i.memoizedState!==null?m._visibility&2?Ui(t,i,s,l):Zo(t,i):m._visibility&2?Ui(t,i,s,l):(m._visibility|=2,Mr(t,i,s,l,(i.subtreeFlags&10256)!==0||!1)),h&2048&&uh(S,i);break;case 24:Ui(t,i,s,l),h&2048&&fh(i.alternate,i);break;default:Ui(t,i,s,l)}}function Mr(t,i,s,l,h){for(h=h&&((i.subtreeFlags&10256)!==0||!1),i=i.child;i!==null;){var m=t,S=i,R=s,z=l,ee=S.flags;switch(S.tag){case 0:case 11:case 15:Mr(m,S,R,z,h),Yo(8,S);break;case 23:break;case 22:var pe=S.stateNode;S.memoizedState!==null?pe._visibility&2?Mr(m,S,R,z,h):Zo(m,S):(pe._visibility|=2,Mr(m,S,R,z,h)),h&&ee&2048&&uh(S.alternate,S);break;case 24:Mr(m,S,R,z,h),h&&ee&2048&&fh(S.alternate,S);break;default:Mr(m,S,R,z,h)}i=i.sibling}}function Zo(t,i){if(i.subtreeFlags&10256)for(i=i.child;i!==null;){var s=t,l=i,h=l.flags;switch(l.tag){case 22:Zo(s,l),h&2048&&uh(l.alternate,l);break;case 24:Zo(s,l),h&2048&&fh(l.alternate,l);break;default:Zo(s,l)}i=i.sibling}}var Ko=8192;function br(t,i,s){if(t.subtreeFlags&Ko)for(t=t.child;t!==null;)M0(t,i,s),t=t.sibling}function M0(t,i,s){switch(t.tag){case 26:br(t,i,s),t.flags&Ko&&t.memoizedState!==null&&tM(s,Ni,t.memoizedState,t.memoizedProps);break;case 5:br(t,i,s);break;case 3:case 4:var l=Ni;Ni=Lc(t.stateNode.containerInfo),br(t,i,s),Ni=l;break;case 22:t.memoizedState===null&&(l=t.alternate,l!==null&&l.memoizedState!==null?(l=Ko,Ko=16777216,br(t,i,s),Ko=l):br(t,i,s));break;default:br(t,i,s)}}function b0(t){var i=t.alternate;if(i!==null&&(t=i.child,t!==null)){i.child=null;do i=t.sibling,t.sibling=null,t=i;while(t!==null)}}function Qo(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Mn=l,T0(l,t)}b0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)E0(t),t=t.sibling}function E0(t){switch(t.tag){case 0:case 11:case 15:Qo(t),t.flags&2048&&Za(9,t,t.return);break;case 3:Qo(t);break;case 12:Qo(t);break;case 22:var i=t.stateNode;t.memoizedState!==null&&i._visibility&2&&(t.return===null||t.return.tag!==13)?(i._visibility&=-3,yc(t)):Qo(t);break;default:Qo(t)}}function yc(t){var i=t.deletions;if((t.flags&16)!==0){if(i!==null)for(var s=0;s<i.length;s++){var l=i[s];Mn=l,T0(l,t)}b0(t)}for(t=t.child;t!==null;){switch(i=t,i.tag){case 0:case 11:case 15:Za(8,i,i.return),yc(i);break;case 22:s=i.stateNode,s._visibility&2&&(s._visibility&=-3,yc(i));break;default:yc(i)}t=t.sibling}}function T0(t,i){for(;Mn!==null;){var s=Mn;switch(s.tag){case 0:case 11:case 15:Za(8,s,i);break;case 23:case 22:if(s.memoizedState!==null&&s.memoizedState.cachePool!==null){var l=s.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Oo(s.memoizedState.cache)}if(l=s.child,l!==null)l.return=s,Mn=l;else e:for(s=t;Mn!==null;){l=Mn;var h=l.sibling,m=l.return;if(m0(l),l===s){Mn=null;break e}if(h!==null){h.return=m,Mn=h;break e}Mn=m}}}var gS={getCacheForType:function(t){var i=Un(fn),s=i.data.get(t);return s===void 0&&(s=t(),i.data.set(t,s)),s},cacheSignal:function(){return Un(fn).controller.signal}},_S=typeof WeakMap=="function"?WeakMap:Map,Ft=0,Kt=null,Mt=null,At=0,Vt=0,ri=null,Ka=!1,Er=!1,hh=!1,xa=0,on=0,Qa=0,Bs=0,dh=0,oi=0,Tr=0,Jo=null,Jn=null,ph=!1,Sc=0,A0=0,Mc=1/0,bc=null,Ja=null,_n=0,$a=null,Ar=null,ya=0,mh=0,gh=null,R0=null,$o=0,_h=null;function li(){return(Ft&2)!==0&&At!==0?At&-At:B.T!==null?bh():yo()}function C0(){if(oi===0)if((At&536870912)===0||Ct){var t=Re;Re<<=1,(Re&3932160)===0&&(Re=262144),oi=t}else oi=536870912;return t=ai.current,t!==null&&(t.flags|=32),oi}function $n(t,i,s){(t===Kt&&(Vt===2||Vt===9)||t.cancelPendingCommit!==null)&&(Rr(t,0),es(t,At,oi,!1)),Pn(t,s),((Ft&2)===0||t!==Kt)&&(t===Kt&&((Ft&2)===0&&(Bs|=s),on===4&&es(t,At,oi,!1)),Xi(t))}function w0(t,i,s){if((Ft&6)!==0)throw Error(a(327));var l=!s&&(i&127)===0&&(i&t.expiredLanes)===0||we(t,i),h=l?yS(t,i):xh(t,i,!0),m=l;do{if(h===0){Er&&!l&&es(t,i,0,!1);break}else{if(s=t.current.alternate,m&&!vS(s)){h=xh(t,i,!1),m=!1;continue}if(h===2){if(m=i,t.errorRecoveryDisabledLanes&m)var S=0;else S=t.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){i=S;e:{var R=t;h=Jo;var z=R.current.memoizedState.isDehydrated;if(z&&(Rr(R,S).flags|=256),S=xh(R,S,!1),S!==2){if(hh&&!z){R.errorRecoveryDisabledLanes|=m,Bs|=m,h=4;break e}m=Jn,Jn=h,m!==null&&(Jn===null?Jn=m:Jn.push.apply(Jn,m))}h=S}if(m=!1,h!==2)continue}}if(h===1){Rr(t,0),es(t,i,0,!0);break}e:{switch(l=t,m=h,m){case 0:case 1:throw Error(a(345));case 4:if((i&4194048)!==i)break;case 6:es(l,i,oi,!Ka);break e;case 2:Jn=null;break;case 3:case 5:break;default:throw Error(a(329))}if((i&62914560)===i&&(h=Sc+300-E(),10<h)){if(es(l,i,oi,!Ka),ve(l,0,!0)!==0)break e;ya=i,l.timeoutHandle=r_(D0.bind(null,l,s,Jn,bc,ph,i,oi,Bs,Tr,Ka,m,"Throttled",-0,0),h);break e}D0(l,s,Jn,bc,ph,i,oi,Bs,Tr,Ka,m,null,-0,0)}}break}while(!0);Xi(t)}function D0(t,i,s,l,h,m,S,R,z,ee,pe,_e,se,le){if(t.timeoutHandle=-1,_e=i.subtreeFlags,_e&8192||(_e&16785408)===16785408){_e={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:sa},M0(i,m,_e);var Xe=(m&62914560)===m?Sc-E():(m&4194048)===m?A0-E():0;if(Xe=nM(_e,Xe),Xe!==null){ya=m,t.cancelPendingCommit=Xe(F0.bind(null,t,i,m,s,l,h,S,R,z,pe,_e,null,se,le)),es(t,m,S,!ee);return}}F0(t,i,m,s,l,h,S,R,z)}function vS(t){for(var i=t;;){var s=i.tag;if((s===0||s===11||s===15)&&i.flags&16384&&(s=i.updateQueue,s!==null&&(s=s.stores,s!==null)))for(var l=0;l<s.length;l++){var h=s[l],m=h.getSnapshot;h=h.value;try{if(!ni(m(),h))return!1}catch{return!1}}if(s=i.child,i.subtreeFlags&16384&&s!==null)s.return=i,i=s;else{if(i===t)break;for(;i.sibling===null;){if(i.return===null||i.return===t)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function es(t,i,s,l){i&=~dh,i&=~Bs,t.suspendedLanes|=i,t.pingedLanes&=~i,l&&(t.warmLanes|=i),l=t.expirationTimes;for(var h=i;0<h;){var m=31-Fe(h),S=1<<m;l[m]=-1,h&=~S}s!==0&&Il(t,s,i)}function Ec(){return(Ft&6)===0?(el(0),!1):!0}function vh(){if(Mt!==null){if(Vt===0)var t=Mt.return;else t=Mt,ca=Cs=null,Of(t),_r=null,Po=0,t=Mt;for(;t!==null;)o0(t.alternate,t),t=t.return;Mt=null}}function Rr(t,i){var s=t.timeoutHandle;s!==-1&&(t.timeoutHandle=-1,FS(s)),s=t.cancelPendingCommit,s!==null&&(t.cancelPendingCommit=null,s()),ya=0,vh(),Kt=t,Mt=s=oa(t.current,null),At=i,Vt=0,ri=null,Ka=!1,Er=we(t,i),hh=!1,Tr=oi=dh=Bs=Qa=on=0,Jn=Jo=null,ph=!1,(i&8)!==0&&(i|=i&32);var l=t.entangledLanes;if(l!==0)for(t=t.entanglements,l&=i;0<l;){var h=31-Fe(l),m=1<<h;i|=t[h],l&=~m}return xa=i,Wl(),s}function N0(t,i){dt=null,B.H=Xo,i===gr||i===$l?(i=Ym(),Vt=3):i===Mf?(i=Ym(),Vt=4):Vt=i===Kf?8:i!==null&&typeof i=="object"&&typeof i.then=="function"?6:1,ri=i,Mt===null&&(on=1,dc(t,mi(i,t.current)))}function U0(){var t=ai.current;return t===null?!0:(At&4194048)===At?xi===null:(At&62914560)===At||(At&536870912)!==0?t===xi:!1}function L0(){var t=B.H;return B.H=Xo,t===null?Xo:t}function O0(){var t=B.A;return B.A=gS,t}function Tc(){on=4,Ka||(At&4194048)!==At&&ai.current!==null||(Er=!0),(Qa&134217727)===0&&(Bs&134217727)===0||Kt===null||es(Kt,At,oi,!1)}function xh(t,i,s){var l=Ft;Ft|=2;var h=L0(),m=O0();(Kt!==t||At!==i)&&(bc=null,Rr(t,i)),i=!1;var S=on;e:do try{if(Vt!==0&&Mt!==null){var R=Mt,z=ri;switch(Vt){case 8:vh(),S=6;break e;case 3:case 2:case 9:case 6:ai.current===null&&(i=!0);var ee=Vt;if(Vt=0,ri=null,Cr(t,R,z,ee),s&&Er){S=0;break e}break;default:ee=Vt,Vt=0,ri=null,Cr(t,R,z,ee)}}xS(),S=on;break}catch(pe){N0(t,pe)}while(!0);return i&&t.shellSuspendCounter++,ca=Cs=null,Ft=l,B.H=h,B.A=m,Mt===null&&(Kt=null,At=0,Wl()),S}function xS(){for(;Mt!==null;)I0(Mt)}function yS(t,i){var s=Ft;Ft|=2;var l=L0(),h=O0();Kt!==t||At!==i?(bc=null,Mc=E()+500,Rr(t,i)):Er=we(t,i);e:do try{if(Vt!==0&&Mt!==null){i=Mt;var m=ri;t:switch(Vt){case 1:Vt=0,ri=null,Cr(t,i,m,1);break;case 2:case 9:if(Wm(m)){Vt=0,ri=null,P0(i);break}i=function(){Vt!==2&&Vt!==9||Kt!==t||(Vt=7),Xi(t)},m.then(i,i);break e;case 3:Vt=7;break e;case 4:Vt=5;break e;case 7:Wm(m)?(Vt=0,ri=null,P0(i)):(Vt=0,ri=null,Cr(t,i,m,7));break;case 5:var S=null;switch(Mt.tag){case 26:S=Mt.memoizedState;case 5:case 27:var R=Mt;if(S?S_(S):R.stateNode.complete){Vt=0,ri=null;var z=R.sibling;if(z!==null)Mt=z;else{var ee=R.return;ee!==null?(Mt=ee,Ac(ee)):Mt=null}break t}}Vt=0,ri=null,Cr(t,i,m,5);break;case 6:Vt=0,ri=null,Cr(t,i,m,6);break;case 8:vh(),on=6;break e;default:throw Error(a(462))}}SS();break}catch(pe){N0(t,pe)}while(!0);return ca=Cs=null,B.H=l,B.A=h,Ft=s,Mt!==null?0:(Kt=null,At=0,Wl(),on)}function SS(){for(;Mt!==null&&!We();)I0(Mt)}function I0(t){var i=s0(t.alternate,t,xa);t.memoizedProps=t.pendingProps,i===null?Ac(t):Mt=i}function P0(t){var i=t,s=i.alternate;switch(i.tag){case 15:case 0:i=$g(s,i,i.pendingProps,i.type,void 0,At);break;case 11:i=$g(s,i,i.pendingProps,i.type.render,i.ref,At);break;case 5:Of(i);default:o0(s,i),i=Mt=Om(i,xa),i=s0(s,i,xa)}t.memoizedProps=t.pendingProps,i===null?Ac(t):Mt=i}function Cr(t,i,s,l){ca=Cs=null,Of(i),_r=null,Po=0;var h=i.return;try{if(cS(t,h,i,s,At)){on=1,dc(t,mi(s,t.current)),Mt=null;return}}catch(m){if(h!==null)throw Mt=h,m;on=1,dc(t,mi(s,t.current)),Mt=null;return}i.flags&32768?(Ct||l===1?t=!0:Er||(At&536870912)!==0?t=!1:(Ka=t=!0,(l===2||l===9||l===3||l===6)&&(l=ai.current,l!==null&&l.tag===13&&(l.flags|=16384))),B0(i,t)):Ac(i)}function Ac(t){var i=t;do{if((i.flags&32768)!==0){B0(i,Ka);return}t=i.return;var s=hS(i.alternate,i,xa);if(s!==null){Mt=s;return}if(i=i.sibling,i!==null){Mt=i;return}Mt=i=t}while(i!==null);on===0&&(on=5)}function B0(t,i){do{var s=dS(t.alternate,t);if(s!==null){s.flags&=32767,Mt=s;return}if(s=t.return,s!==null&&(s.flags|=32768,s.subtreeFlags=0,s.deletions=null),!i&&(t=t.sibling,t!==null)){Mt=t;return}Mt=t=s}while(t!==null);on=6,Mt=null}function F0(t,i,s,l,h,m,S,R,z){t.cancelPendingCommit=null;do Rc();while(_n!==0);if((Ft&6)!==0)throw Error(a(327));if(i!==null){if(i===t.current)throw Error(a(177));if(m=i.lanes|i.childLanes,m|=of,Ri(t,s,m,S,R,z),t===Kt&&(Mt=Kt=null,At=0),Ar=i,$a=t,ya=s,mh=m,gh=h,R0=l,(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,TS(fe,function(){return k0(),null})):(t.callbackNode=null,t.callbackPriority=0),l=(i.flags&13878)!==0,(i.subtreeFlags&13878)!==0||l){l=B.T,B.T=null,h=H.p,H.p=2,S=Ft,Ft|=4;try{pS(t,i,s)}finally{Ft=S,H.p=h,B.T=l}}_n=1,z0(),H0(),G0()}}function z0(){if(_n===1){_n=0;var t=$a,i=Ar,s=(i.flags&13878)!==0;if((i.subtreeFlags&13878)!==0||s){s=B.T,B.T=null;var l=H.p;H.p=2;var h=Ft;Ft|=4;try{x0(i,t);var m=Nh,S=Tm(t.containerInfo),R=m.focusedElem,z=m.selectionRange;if(S!==R&&R&&R.ownerDocument&&Em(R.ownerDocument.documentElement,R)){if(z!==null&&tf(R)){var ee=z.start,pe=z.end;if(pe===void 0&&(pe=ee),"selectionStart"in R)R.selectionStart=ee,R.selectionEnd=Math.min(pe,R.value.length);else{var _e=R.ownerDocument||document,se=_e&&_e.defaultView||window;if(se.getSelection){var le=se.getSelection(),Xe=R.textContent.length,it=Math.min(z.start,Xe),Zt=z.end===void 0?it:Math.min(z.end,Xe);!le.extend&&it>Zt&&(S=Zt,Zt=it,it=S);var j=bm(R,it),k=bm(R,Zt);if(j&&k&&(le.rangeCount!==1||le.anchorNode!==j.node||le.anchorOffset!==j.offset||le.focusNode!==k.node||le.focusOffset!==k.offset)){var $=_e.createRange();$.setStart(j.node,j.offset),le.removeAllRanges(),it>Zt?(le.addRange($),le.extend(k.node,k.offset)):($.setEnd(k.node,k.offset),le.addRange($))}}}}for(_e=[],le=R;le=le.parentNode;)le.nodeType===1&&_e.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof R.focus=="function"&&R.focus(),R=0;R<_e.length;R++){var me=_e[R];me.element.scrollLeft=me.left,me.element.scrollTop=me.top}}zc=!!Dh,Nh=Dh=null}finally{Ft=h,H.p=l,B.T=s}}t.current=i,_n=2}}function H0(){if(_n===2){_n=0;var t=$a,i=Ar,s=(i.flags&8772)!==0;if((i.subtreeFlags&8772)!==0||s){s=B.T,B.T=null;var l=H.p;H.p=2;var h=Ft;Ft|=4;try{p0(t,i.alternate,i)}finally{Ft=h,H.p=l,B.T=s}}_n=3}}function G0(){if(_n===4||_n===3){_n=0,L();var t=$a,i=Ar,s=ya,l=R0;(i.subtreeFlags&10256)!==0||(i.flags&10256)!==0?_n=5:(_n=0,Ar=$a=null,V0(t,t.pendingLanes));var h=t.pendingLanes;if(h===0&&(Ja=null),$s(s),i=i.stateNode,Ae&&typeof Ae.onCommitFiberRoot=="function")try{Ae.onCommitFiberRoot(Se,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=B.T,h=H.p,H.p=2,B.T=null;try{for(var m=t.onRecoverableError,S=0;S<l.length;S++){var R=l[S];m(R.value,{componentStack:R.stack})}}finally{B.T=i,H.p=h}}(ya&3)!==0&&Rc(),Xi(t),h=t.pendingLanes,(s&261930)!==0&&(h&42)!==0?t===_h?$o++:($o=0,_h=t):$o=0,el(0)}}function V0(t,i){(t.pooledCacheLanes&=i)===0&&(i=t.pooledCache,i!=null&&(t.pooledCache=null,Oo(i)))}function Rc(){return z0(),H0(),G0(),k0()}function k0(){if(_n!==5)return!1;var t=$a,i=mh;mh=0;var s=$s(ya),l=B.T,h=H.p;try{H.p=32>s?32:s,B.T=null,s=gh,gh=null;var m=$a,S=ya;if(_n=0,Ar=$a=null,ya=0,(Ft&6)!==0)throw Error(a(331));var R=Ft;if(Ft|=4,E0(m.current),S0(m,m.current,S,s),Ft=R,el(0,!1),Ae&&typeof Ae.onPostCommitFiberRoot=="function")try{Ae.onPostCommitFiberRoot(Se,m)}catch{}return!0}finally{H.p=h,B.T=l,V0(t,i)}}function X0(t,i,s){i=mi(s,i),i=Zf(t.stateNode,i,2),t=qa(t,i,2),t!==null&&(Pn(t,2),Xi(t))}function kt(t,i,s){if(t.tag===3)X0(t,t,s);else for(;i!==null;){if(i.tag===3){X0(i,t,s);break}else if(i.tag===1){var l=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ja===null||!Ja.has(l))){t=mi(s,t),s=Wg(2),l=qa(i,s,2),l!==null&&(qg(s,l,i,t),Pn(l,2),Xi(l));break}}i=i.return}}function yh(t,i,s){var l=t.pingCache;if(l===null){l=t.pingCache=new _S;var h=new Set;l.set(i,h)}else h=l.get(i),h===void 0&&(h=new Set,l.set(i,h));h.has(s)||(hh=!0,h.add(s),t=MS.bind(null,t,i,s),i.then(t,t))}function MS(t,i,s){var l=t.pingCache;l!==null&&l.delete(i),t.pingedLanes|=t.suspendedLanes&s,t.warmLanes&=~s,Kt===t&&(At&s)===s&&(on===4||on===3&&(At&62914560)===At&&300>E()-Sc?(Ft&2)===0&&Rr(t,0):dh|=s,Tr===At&&(Tr=0)),Xi(t)}function W0(t,i){i===0&&(i=Ht()),t=Ts(t,i),t!==null&&(Pn(t,i),Xi(t))}function bS(t){var i=t.memoizedState,s=0;i!==null&&(s=i.retryLane),W0(t,s)}function ES(t,i){var s=0;switch(t.tag){case 31:case 13:var l=t.stateNode,h=t.memoizedState;h!==null&&(s=h.retryLane);break;case 19:l=t.stateNode;break;case 22:l=t.stateNode._retryCache;break;default:throw Error(a(314))}l!==null&&l.delete(i),W0(t,s)}function TS(t,i){return St(t,i)}var Cc=null,wr=null,Sh=!1,wc=!1,Mh=!1,ts=0;function Xi(t){t!==wr&&t.next===null&&(wr===null?Cc=wr=t:wr=wr.next=t),wc=!0,Sh||(Sh=!0,RS())}function el(t,i){if(!Mh&&wc){Mh=!0;do for(var s=!1,l=Cc;l!==null;){if(t!==0){var h=l.pendingLanes;if(h===0)var m=0;else{var S=l.suspendedLanes,R=l.pingedLanes;m=(1<<31-Fe(42|t)+1)-1,m&=h&~(S&~R),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(s=!0,Z0(l,m))}else m=At,m=ve(l,l===Kt?m:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(m&3)===0||we(l,m)||(s=!0,Z0(l,m));l=l.next}while(s);Mh=!1}}function AS(){q0()}function q0(){wc=Sh=!1;var t=0;ts!==0&&BS()&&(t=ts);for(var i=E(),s=null,l=Cc;l!==null;){var h=l.next,m=Y0(l,i);m===0?(l.next=null,s===null?Cc=h:s.next=h,h===null&&(wr=s)):(s=l,(t!==0||(m&3)!==0)&&(wc=!0)),l=h}_n!==0&&_n!==5||el(t),ts!==0&&(ts=0)}function Y0(t,i){for(var s=t.suspendedLanes,l=t.pingedLanes,h=t.expirationTimes,m=t.pendingLanes&-62914561;0<m;){var S=31-Fe(m),R=1<<S,z=h[S];z===-1?((R&s)===0||(R&l)!==0)&&(h[S]=lt(R,i)):z<=i&&(t.expiredLanes|=R),m&=~R}if(i=Kt,s=At,s=ve(t,t===i?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l=t.callbackNode,s===0||t===i&&(Vt===2||Vt===9)||t.cancelPendingCommit!==null)return l!==null&&l!==null&&It(l),t.callbackNode=null,t.callbackPriority=0;if((s&3)===0||we(t,s)){if(i=s&-s,i===t.callbackPriority)return i;switch(l!==null&&It(l),$s(s)){case 2:case 8:s=xe;break;case 32:s=fe;break;case 268435456:s=De;break;default:s=fe}return l=j0.bind(null,t),s=St(s,l),t.callbackPriority=i,t.callbackNode=s,i}return l!==null&&l!==null&&It(l),t.callbackPriority=2,t.callbackNode=null,2}function j0(t,i){if(_n!==0&&_n!==5)return t.callbackNode=null,t.callbackPriority=0,null;var s=t.callbackNode;if(Rc()&&t.callbackNode!==s)return null;var l=At;return l=ve(t,t===Kt?l:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),l===0?null:(w0(t,l,i),Y0(t,E()),t.callbackNode!=null&&t.callbackNode===s?j0.bind(null,t):null)}function Z0(t,i){if(Rc())return null;w0(t,i,!0)}function RS(){zS(function(){(Ft&6)!==0?St(de,AS):q0()})}function bh(){if(ts===0){var t=pr;t===0&&(t=Oe,Oe<<=1,(Oe&261888)===0&&(Oe=256)),ts=t}return ts}function K0(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Bl(""+t)}function Q0(t,i){var s=i.ownerDocument.createElement("input");return s.name=i.name,s.value=i.value,t.id&&s.setAttribute("form",t.id),i.parentNode.insertBefore(s,i),t=new FormData(t),s.parentNode.removeChild(s),t}function CS(t,i,s,l,h){if(i==="submit"&&s&&s.stateNode===h){var m=K0((h[Tn]||null).action),S=l.submitter;S&&(i=(i=S[Tn]||null)?K0(i.formAction):S.getAttribute("formAction"),i!==null&&(m=i,S=null));var R=new Gl("action","action",null,l,h);t.push({event:R,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(ts!==0){var z=S?Q0(h,S):new FormData(h);kf(s,{pending:!0,data:z,method:h.method,action:m},null,z)}}else typeof m=="function"&&(R.preventDefault(),z=S?Q0(h,S):new FormData(h),kf(s,{pending:!0,data:z,method:h.method,action:m},m,z))},currentTarget:h}]})}}for(var Eh=0;Eh<rf.length;Eh++){var Th=rf[Eh],wS=Th.toLowerCase(),DS=Th[0].toUpperCase()+Th.slice(1);Di(wS,"on"+DS)}Di(Cm,"onAnimationEnd"),Di(wm,"onAnimationIteration"),Di(Dm,"onAnimationStart"),Di("dblclick","onDoubleClick"),Di("focusin","onFocus"),Di("focusout","onBlur"),Di(qy,"onTransitionRun"),Di(Yy,"onTransitionStart"),Di(jy,"onTransitionCancel"),Di(Nm,"onTransitionEnd"),K("onMouseEnter",["mouseout","mouseover"]),K("onMouseLeave",["mouseout","mouseover"]),K("onPointerEnter",["pointerout","pointerover"]),K("onPointerLeave",["pointerout","pointerover"]),ae("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),ae("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),ae("onBeforeInput",["compositionend","keypress","textInput","paste"]),ae("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),ae("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),ae("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var tl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),NS=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(tl));function J0(t,i){i=(i&4)!==0;for(var s=0;s<t.length;s++){var l=t[s],h=l.event;l=l.listeners;e:{var m=void 0;if(i)for(var S=l.length-1;0<=S;S--){var R=l[S],z=R.instance,ee=R.currentTarget;if(R=R.listener,z!==m&&h.isPropagationStopped())break e;m=R,h.currentTarget=ee;try{m(h)}catch(pe){Xl(pe)}h.currentTarget=null,m=z}else for(S=0;S<l.length;S++){if(R=l[S],z=R.instance,ee=R.currentTarget,R=R.listener,z!==m&&h.isPropagationStopped())break e;m=R,h.currentTarget=ee;try{m(h)}catch(pe){Xl(pe)}h.currentTarget=null,m=z}}}}function bt(t,i){var s=i[er];s===void 0&&(s=i[er]=new Set);var l=t+"__bubble";s.has(l)||($0(i,t,2,!1),s.add(l))}function Ah(t,i,s){var l=0;i&&(l|=4),$0(s,t,l,i)}var Dc="_reactListening"+Math.random().toString(36).slice(2);function Rh(t){if(!t[Dc]){t[Dc]=!0,Y.forEach(function(s){s!=="selectionchange"&&(NS.has(s)||Ah(s,!1,t),Ah(s,!0,t))});var i=t.nodeType===9?t:t.ownerDocument;i===null||i[Dc]||(i[Dc]=!0,Ah("selectionchange",!1,i))}}function $0(t,i,s,l){switch(C_(i)){case 2:var h=sM;break;case 8:h=rM;break;default:h=Vh}s=h.bind(null,i,s,t),h=void 0,!qu||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),l?h!==void 0?t.addEventListener(i,s,{capture:!0,passive:h}):t.addEventListener(i,s,!0):h!==void 0?t.addEventListener(i,s,{passive:h}):t.addEventListener(i,s,!1)}function Ch(t,i,s,l,h){var m=l;if((i&1)===0&&(i&2)===0&&l!==null)e:for(;;){if(l===null)return;var S=l.tag;if(S===3||S===4){var R=l.stateNode.containerInfo;if(R===h)break;if(S===4)for(S=l.return;S!==null;){var z=S.tag;if((z===3||z===4)&&S.stateNode.containerInfo===h)return;S=S.return}for(;R!==null;){if(S=Pa(R),S===null)return;if(z=S.tag,z===5||z===6||z===26||z===27){l=m=S;continue e}R=R.parentNode}}l=l.return}am(function(){var ee=m,pe=Xu(s),_e=[];e:{var se=Um.get(t);if(se!==void 0){var le=Gl,Xe=t;switch(t){case"keypress":if(zl(s)===0)break e;case"keydown":case"keyup":le=Ey;break;case"focusin":Xe="focus",le=Ku;break;case"focusout":Xe="blur",le=Ku;break;case"beforeblur":case"afterblur":le=Ku;break;case"click":if(s.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=om;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=hy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=Ry;break;case Cm:case wm:case Dm:le=my;break;case Nm:le=wy;break;case"scroll":case"scrollend":le=uy;break;case"wheel":le=Ny;break;case"copy":case"cut":case"paste":le=_y;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=cm;break;case"toggle":case"beforetoggle":le=Ly}var it=(i&4)!==0,Zt=!it&&(t==="scroll"||t==="scrollend"),j=it?se!==null?se+"Capture":null:se;it=[];for(var k=ee,$;k!==null;){var me=k;if($=me.stateNode,me=me.tag,me!==5&&me!==26&&me!==27||$===null||j===null||(me=bo(k,j),me!=null&&it.push(nl(k,me,$))),Zt)break;k=k.return}0<it.length&&(se=new le(se,Xe,null,s,pe),_e.push({event:se,listeners:it}))}}if((i&7)===0){e:{if(se=t==="mouseover"||t==="pointerover",le=t==="mouseout"||t==="pointerout",se&&s!==ku&&(Xe=s.relatedTarget||s.fromElement)&&(Pa(Xe)||Xe[Ci]))break e;if((le||se)&&(se=pe.window===pe?pe:(se=pe.ownerDocument)?se.defaultView||se.parentWindow:window,le?(Xe=s.relatedTarget||s.toElement,le=ee,Xe=Xe?Pa(Xe):null,Xe!==null&&(Zt=c(Xe),it=Xe.tag,Xe!==Zt||it!==5&&it!==27&&it!==6)&&(Xe=null)):(le=null,Xe=ee),le!==Xe)){if(it=om,me="onMouseLeave",j="onMouseEnter",k="mouse",(t==="pointerout"||t==="pointerover")&&(it=cm,me="onPointerLeave",j="onPointerEnter",k="pointer"),Zt=le==null?se:Ss(le),$=Xe==null?se:Ss(Xe),se=new it(me,k+"leave",le,s,pe),se.target=Zt,se.relatedTarget=$,me=null,Pa(pe)===ee&&(it=new it(j,k+"enter",Xe,s,pe),it.target=$,it.relatedTarget=Zt,me=it),Zt=me,le&&Xe)t:{for(it=US,j=le,k=Xe,$=0,me=j;me;me=it(me))$++;me=0;for(var et=k;et;et=it(et))me++;for(;0<$-me;)j=it(j),$--;for(;0<me-$;)k=it(k),me--;for(;$--;){if(j===k||k!==null&&j===k.alternate){it=j;break t}j=it(j),k=it(k)}it=null}else it=null;le!==null&&e_(_e,se,le,it,!1),Xe!==null&&Zt!==null&&e_(_e,Zt,Xe,it,!0)}}e:{if(se=ee?Ss(ee):window,le=se.nodeName&&se.nodeName.toLowerCase(),le==="select"||le==="input"&&se.type==="file")var Ut=_m;else if(mm(se))if(vm)Ut=ky;else{Ut=Gy;var Qe=Hy}else le=se.nodeName,!le||le.toLowerCase()!=="input"||se.type!=="checkbox"&&se.type!=="radio"?ee&&wi(ee.elementType)&&(Ut=_m):Ut=Vy;if(Ut&&(Ut=Ut(t,ee))){gm(_e,Ut,s,pe);break e}Qe&&Qe(t,se,ee),t==="focusout"&&ee&&se.type==="number"&&ee.memoizedProps.value!=null&&Rn(se,"number",se.value)}switch(Qe=ee?Ss(ee):window,t){case"focusin":(mm(Qe)||Qe.contentEditable==="true")&&(rr=Qe,nf=ee,No=null);break;case"focusout":No=nf=rr=null;break;case"mousedown":af=!0;break;case"contextmenu":case"mouseup":case"dragend":af=!1,Am(_e,s,pe);break;case"selectionchange":if(Wy)break;case"keydown":case"keyup":Am(_e,s,pe)}var gt;if(Ju)e:{switch(t){case"compositionstart":var Rt="onCompositionStart";break e;case"compositionend":Rt="onCompositionEnd";break e;case"compositionupdate":Rt="onCompositionUpdate";break e}Rt=void 0}else sr?dm(t,s)&&(Rt="onCompositionEnd"):t==="keydown"&&s.keyCode===229&&(Rt="onCompositionStart");Rt&&(um&&s.locale!=="ko"&&(sr||Rt!=="onCompositionStart"?Rt==="onCompositionEnd"&&sr&&(gt=sm()):(za=pe,Yu="value"in za?za.value:za.textContent,sr=!0)),Qe=Nc(ee,Rt),0<Qe.length&&(Rt=new lm(Rt,t,null,s,pe),_e.push({event:Rt,listeners:Qe}),gt?Rt.data=gt:(gt=pm(s),gt!==null&&(Rt.data=gt)))),(gt=Iy?Py(t,s):By(t,s))&&(Rt=Nc(ee,"onBeforeInput"),0<Rt.length&&(Qe=new lm("onBeforeInput","beforeinput",null,s,pe),_e.push({event:Qe,listeners:Rt}),Qe.data=gt)),CS(_e,t,ee,s,pe)}J0(_e,i)})}function nl(t,i,s){return{instance:t,listener:i,currentTarget:s}}function Nc(t,i){for(var s=i+"Capture",l=[];t!==null;){var h=t,m=h.stateNode;if(h=h.tag,h!==5&&h!==26&&h!==27||m===null||(h=bo(t,s),h!=null&&l.unshift(nl(t,h,m)),h=bo(t,i),h!=null&&l.push(nl(t,h,m))),t.tag===3)return l;t=t.return}return[]}function US(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function e_(t,i,s,l,h){for(var m=i._reactName,S=[];s!==null&&s!==l;){var R=s,z=R.alternate,ee=R.stateNode;if(R=R.tag,z!==null&&z===l)break;R!==5&&R!==26&&R!==27||ee===null||(z=ee,h?(ee=bo(s,m),ee!=null&&S.unshift(nl(s,ee,z))):h||(ee=bo(s,m),ee!=null&&S.push(nl(s,ee,z)))),s=s.return}S.length!==0&&t.push({event:i,listeners:S})}var LS=/\r\n?/g,OS=/\u0000|\uFFFD/g;function t_(t){return(typeof t=="string"?t:""+t).replace(LS,`
`).replace(OS,"")}function n_(t,i){return i=t_(i),t_(t)===i}function jt(t,i,s,l,h,m){switch(s){case"children":typeof l=="string"?i==="body"||i==="textarea"&&l===""||gn(t,l):(typeof l=="number"||typeof l=="bigint")&&i!=="body"&&gn(t,""+l);break;case"className":tt(t,"class",l);break;case"tabIndex":tt(t,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":tt(t,s,l);break;case"style":nr(t,l,m);break;case"data":if(i!=="object"){tt(t,"data",l);break}case"src":case"href":if(l===""&&(i!=="a"||s!=="href")){t.removeAttribute(s);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(s);break}l=Bl(""+l),t.setAttribute(s,l);break;case"action":case"formAction":if(typeof l=="function"){t.setAttribute(s,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(s==="formAction"?(i!=="input"&&jt(t,i,"name",h.name,h,null),jt(t,i,"formEncType",h.formEncType,h,null),jt(t,i,"formMethod",h.formMethod,h,null),jt(t,i,"formTarget",h.formTarget,h,null)):(jt(t,i,"encType",h.encType,h,null),jt(t,i,"method",h.method,h,null),jt(t,i,"target",h.target,h,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){t.removeAttribute(s);break}l=Bl(""+l),t.setAttribute(s,l);break;case"onClick":l!=null&&(t.onclick=sa);break;case"onScroll":l!=null&&bt("scroll",t);break;case"onScrollEnd":l!=null&&bt("scrollend",t);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(h.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"multiple":t.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":t.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){t.removeAttribute("xlink:href");break}s=Bl(""+l),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",s);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(s,""+l):t.removeAttribute(s);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(s,""):t.removeAttribute(s);break;case"capture":case"download":l===!0?t.setAttribute(s,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?t.setAttribute(s,l):t.removeAttribute(s);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?t.setAttribute(s,l):t.removeAttribute(s);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?t.removeAttribute(s):t.setAttribute(s,l);break;case"popover":bt("beforetoggle",t),bt("toggle",t),Ze(t,"popover",l);break;case"xlinkActuate":Ke(t,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Ke(t,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Ke(t,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Ke(t,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Ke(t,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Ke(t,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Ke(t,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Ke(t,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Ke(t,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Ze(t,"is",l);break;case"innerText":case"textContent":break;default:(!(2<s.length)||s[0]!=="o"&&s[0]!=="O"||s[1]!=="n"&&s[1]!=="N")&&(s=ly.get(s)||s,Ze(t,s,l))}}function wh(t,i,s,l,h,m){switch(s){case"style":nr(t,l,m);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(a(61));if(s=l.__html,s!=null){if(h.children!=null)throw Error(a(60));t.innerHTML=s}}break;case"children":typeof l=="string"?gn(t,l):(typeof l=="number"||typeof l=="bigint")&&gn(t,""+l);break;case"onScroll":l!=null&&bt("scroll",t);break;case"onScrollEnd":l!=null&&bt("scrollend",t);break;case"onClick":l!=null&&(t.onclick=sa);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!oe.hasOwnProperty(s))e:{if(s[0]==="o"&&s[1]==="n"&&(h=s.endsWith("Capture"),i=s.slice(2,h?s.length-7:void 0),m=t[Tn]||null,m=m!=null?m[s]:null,typeof m=="function"&&t.removeEventListener(i,m,h),typeof l=="function")){typeof m!="function"&&m!==null&&(s in t?t[s]=null:t.hasAttribute(s)&&t.removeAttribute(s)),t.addEventListener(i,l,h);break e}s in t?t[s]=l:l===!0?t.setAttribute(s,""):Ze(t,s,l)}}}function On(t,i,s){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":bt("error",t),bt("load",t);var l=!1,h=!1,m;for(m in s)if(s.hasOwnProperty(m)){var S=s[m];if(S!=null)switch(m){case"src":l=!0;break;case"srcSet":h=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:jt(t,i,m,S,s,null)}}h&&jt(t,i,"srcSet",s.srcSet,s,null),l&&jt(t,i,"src",s.src,s,null);return;case"input":bt("invalid",t);var R=m=S=h=null,z=null,ee=null;for(l in s)if(s.hasOwnProperty(l)){var pe=s[l];if(pe!=null)switch(l){case"name":h=pe;break;case"type":S=pe;break;case"checked":z=pe;break;case"defaultChecked":ee=pe;break;case"value":m=pe;break;case"defaultValue":R=pe;break;case"children":case"dangerouslySetInnerHTML":if(pe!=null)throw Error(a(137,i));break;default:jt(t,i,l,pe,s,null)}}aa(t,m,R,z,ee,S,h,!1);return;case"select":bt("invalid",t),l=S=m=null;for(h in s)if(s.hasOwnProperty(h)&&(R=s[h],R!=null))switch(h){case"value":m=R;break;case"defaultValue":S=R;break;case"multiple":l=R;default:jt(t,i,h,R,s,null)}i=m,s=S,t.multiple=!!l,i!=null?di(t,!!l,i,!1):s!=null&&di(t,!!l,s,!0);return;case"textarea":bt("invalid",t),m=h=l=null;for(S in s)if(s.hasOwnProperty(S)&&(R=s[S],R!=null))switch(S){case"value":l=R;break;case"defaultValue":h=R;break;case"children":m=R;break;case"dangerouslySetInnerHTML":if(R!=null)throw Error(a(91));break;default:jt(t,i,S,R,s,null)}Cn(t,l,h,m);return;case"option":for(z in s)if(s.hasOwnProperty(z)&&(l=s[z],l!=null))switch(z){case"selected":t.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:jt(t,i,z,l,s,null)}return;case"dialog":bt("beforetoggle",t),bt("toggle",t),bt("cancel",t),bt("close",t);break;case"iframe":case"object":bt("load",t);break;case"video":case"audio":for(l=0;l<tl.length;l++)bt(tl[l],t);break;case"image":bt("error",t),bt("load",t);break;case"details":bt("toggle",t);break;case"embed":case"source":case"link":bt("error",t),bt("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ee in s)if(s.hasOwnProperty(ee)&&(l=s[ee],l!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":throw Error(a(137,i));default:jt(t,i,ee,l,s,null)}return;default:if(wi(i)){for(pe in s)s.hasOwnProperty(pe)&&(l=s[pe],l!==void 0&&wh(t,i,pe,l,s,void 0));return}}for(R in s)s.hasOwnProperty(R)&&(l=s[R],l!=null&&jt(t,i,R,l,s,null))}function IS(t,i,s,l){switch(i){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var h=null,m=null,S=null,R=null,z=null,ee=null,pe=null;for(le in s){var _e=s[le];if(s.hasOwnProperty(le)&&_e!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":z=_e;default:l.hasOwnProperty(le)||jt(t,i,le,null,l,_e)}}for(var se in l){var le=l[se];if(_e=s[se],l.hasOwnProperty(se)&&(le!=null||_e!=null))switch(se){case"type":m=le;break;case"name":h=le;break;case"checked":ee=le;break;case"defaultChecked":pe=le;break;case"value":S=le;break;case"defaultValue":R=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(a(137,i));break;default:le!==_e&&jt(t,i,se,le,l,_e)}}An(t,S,R,z,ee,pe,m,h);return;case"select":le=S=R=se=null;for(m in s)if(z=s[m],s.hasOwnProperty(m)&&z!=null)switch(m){case"value":break;case"multiple":le=z;default:l.hasOwnProperty(m)||jt(t,i,m,null,l,z)}for(h in l)if(m=l[h],z=s[h],l.hasOwnProperty(h)&&(m!=null||z!=null))switch(h){case"value":se=m;break;case"defaultValue":R=m;break;case"multiple":S=m;default:m!==z&&jt(t,i,h,m,l,z)}i=R,s=S,l=le,se!=null?di(t,!!s,se,!1):!!l!=!!s&&(i!=null?di(t,!!s,i,!0):di(t,!!s,s?[]:"",!1));return;case"textarea":le=se=null;for(R in s)if(h=s[R],s.hasOwnProperty(R)&&h!=null&&!l.hasOwnProperty(R))switch(R){case"value":break;case"children":break;default:jt(t,i,R,null,l,h)}for(S in l)if(h=l[S],m=s[S],l.hasOwnProperty(S)&&(h!=null||m!=null))switch(S){case"value":se=h;break;case"defaultValue":le=h;break;case"children":break;case"dangerouslySetInnerHTML":if(h!=null)throw Error(a(91));break;default:h!==m&&jt(t,i,S,h,l,m)}Gt(t,se,le);return;case"option":for(var Xe in s)if(se=s[Xe],s.hasOwnProperty(Xe)&&se!=null&&!l.hasOwnProperty(Xe))switch(Xe){case"selected":t.selected=!1;break;default:jt(t,i,Xe,null,l,se)}for(z in l)if(se=l[z],le=s[z],l.hasOwnProperty(z)&&se!==le&&(se!=null||le!=null))switch(z){case"selected":t.selected=se&&typeof se!="function"&&typeof se!="symbol";break;default:jt(t,i,z,se,l,le)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var it in s)se=s[it],s.hasOwnProperty(it)&&se!=null&&!l.hasOwnProperty(it)&&jt(t,i,it,null,l,se);for(ee in l)if(se=l[ee],le=s[ee],l.hasOwnProperty(ee)&&se!==le&&(se!=null||le!=null))switch(ee){case"children":case"dangerouslySetInnerHTML":if(se!=null)throw Error(a(137,i));break;default:jt(t,i,ee,se,l,le)}return;default:if(wi(i)){for(var Zt in s)se=s[Zt],s.hasOwnProperty(Zt)&&se!==void 0&&!l.hasOwnProperty(Zt)&&wh(t,i,Zt,void 0,l,se);for(pe in l)se=l[pe],le=s[pe],!l.hasOwnProperty(pe)||se===le||se===void 0&&le===void 0||wh(t,i,pe,se,l,le);return}}for(var j in s)se=s[j],s.hasOwnProperty(j)&&se!=null&&!l.hasOwnProperty(j)&&jt(t,i,j,null,l,se);for(_e in l)se=l[_e],le=s[_e],!l.hasOwnProperty(_e)||se===le||se==null&&le==null||jt(t,i,_e,se,l,le)}function i_(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function PS(){if(typeof performance.getEntriesByType=="function"){for(var t=0,i=0,s=performance.getEntriesByType("resource"),l=0;l<s.length;l++){var h=s[l],m=h.transferSize,S=h.initiatorType,R=h.duration;if(m&&R&&i_(S)){for(S=0,R=h.responseEnd,l+=1;l<s.length;l++){var z=s[l],ee=z.startTime;if(ee>R)break;var pe=z.transferSize,_e=z.initiatorType;pe&&i_(_e)&&(z=z.responseEnd,S+=pe*(z<R?1:(R-ee)/(z-ee)))}if(--l,i+=8*(m+S)/(h.duration/1e3),t++,10<t)break}}if(0<t)return i/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Dh=null,Nh=null;function Uc(t){return t.nodeType===9?t:t.ownerDocument}function a_(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function s_(t,i){if(t===0)switch(i){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&i==="foreignObject"?0:t}function Uh(t,i){return t==="textarea"||t==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.children=="bigint"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Lh=null;function BS(){var t=window.event;return t&&t.type==="popstate"?t===Lh?!1:(Lh=t,!0):(Lh=null,!1)}var r_=typeof setTimeout=="function"?setTimeout:void 0,FS=typeof clearTimeout=="function"?clearTimeout:void 0,o_=typeof Promise=="function"?Promise:void 0,zS=typeof queueMicrotask=="function"?queueMicrotask:typeof o_<"u"?function(t){return o_.resolve(null).then(t).catch(HS)}:r_;function HS(t){setTimeout(function(){throw t})}function ns(t){return t==="head"}function l_(t,i){var s=i,l=0;do{var h=s.nextSibling;if(t.removeChild(s),h&&h.nodeType===8)if(s=h.data,s==="/$"||s==="/&"){if(l===0){t.removeChild(h),Lr(i);return}l--}else if(s==="$"||s==="$?"||s==="$~"||s==="$!"||s==="&")l++;else if(s==="html")il(t.ownerDocument.documentElement);else if(s==="head"){s=t.ownerDocument.head,il(s);for(var m=s.firstChild;m;){var S=m.nextSibling,R=m.nodeName;m[ys]||R==="SCRIPT"||R==="STYLE"||R==="LINK"&&m.rel.toLowerCase()==="stylesheet"||s.removeChild(m),m=S}}else s==="body"&&il(t.ownerDocument.body);s=h}while(s);Lr(i)}function c_(t,i){var s=t;t=0;do{var l=s.nextSibling;if(s.nodeType===1?i?(s._stashedDisplay=s.style.display,s.style.display="none"):(s.style.display=s._stashedDisplay||"",s.getAttribute("style")===""&&s.removeAttribute("style")):s.nodeType===3&&(i?(s._stashedText=s.nodeValue,s.nodeValue=""):s.nodeValue=s._stashedText||""),l&&l.nodeType===8)if(s=l.data,s==="/$"){if(t===0)break;t--}else s!=="$"&&s!=="$?"&&s!=="$~"&&s!=="$!"||t++;s=l}while(s)}function Oh(t){var i=t.firstChild;for(i&&i.nodeType===10&&(i=i.nextSibling);i;){var s=i;switch(i=i.nextSibling,s.nodeName){case"HTML":case"HEAD":case"BODY":Oh(s),Mo(s);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(s.rel.toLowerCase()==="stylesheet")continue}t.removeChild(s)}}function GS(t,i,s,l){for(;t.nodeType===1;){var h=s;if(t.nodeName.toLowerCase()!==i.toLowerCase()){if(!l&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(l){if(!t[ys])switch(i){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(m=t.getAttribute("rel"),m==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(m!==h.rel||t.getAttribute("href")!==(h.href==null||h.href===""?null:h.href)||t.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin)||t.getAttribute("title")!==(h.title==null?null:h.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(m=t.getAttribute("src"),(m!==(h.src==null?null:h.src)||t.getAttribute("type")!==(h.type==null?null:h.type)||t.getAttribute("crossorigin")!==(h.crossOrigin==null?null:h.crossOrigin))&&m&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(i==="input"&&t.type==="hidden"){var m=h.name==null?null:""+h.name;if(h.type==="hidden"&&t.getAttribute("name")===m)return t}else return t;if(t=yi(t.nextSibling),t===null)break}return null}function VS(t,i,s){if(i==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!s||(t=yi(t.nextSibling),t===null))return null;return t}function u_(t,i){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=yi(t.nextSibling),t===null))return null;return t}function Ih(t){return t.data==="$?"||t.data==="$~"}function Ph(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function kS(t,i){var s=t.ownerDocument;if(t.data==="$~")t._reactRetry=i;else if(t.data!=="$?"||s.readyState!=="loading")i();else{var l=function(){i(),s.removeEventListener("DOMContentLoaded",l)};s.addEventListener("DOMContentLoaded",l),t._reactRetry=l}}function yi(t){for(;t!=null;t=t.nextSibling){var i=t.nodeType;if(i===1||i===3)break;if(i===8){if(i=t.data,i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"||i==="F!"||i==="F")break;if(i==="/$"||i==="/&")return null}}return t}var Bh=null;function f_(t){t=t.nextSibling;for(var i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="/$"||s==="/&"){if(i===0)return yi(t.nextSibling);i--}else s!=="$"&&s!=="$!"&&s!=="$?"&&s!=="$~"&&s!=="&"||i++}t=t.nextSibling}return null}function h_(t){t=t.previousSibling;for(var i=0;t;){if(t.nodeType===8){var s=t.data;if(s==="$"||s==="$!"||s==="$?"||s==="$~"||s==="&"){if(i===0)return t;i--}else s!=="/$"&&s!=="/&"||i++}t=t.previousSibling}return null}function d_(t,i,s){switch(i=Uc(s),t){case"html":if(t=i.documentElement,!t)throw Error(a(452));return t;case"head":if(t=i.head,!t)throw Error(a(453));return t;case"body":if(t=i.body,!t)throw Error(a(454));return t;default:throw Error(a(451))}}function il(t){for(var i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Mo(t)}var Si=new Map,p_=new Set;function Lc(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Sa=H.d;H.d={f:XS,r:WS,D:qS,C:YS,L:jS,m:ZS,X:QS,S:KS,M:JS};function XS(){var t=Sa.f(),i=Ec();return t||i}function WS(t){var i=Ba(t);i!==null&&i.tag===5&&i.type==="form"?Ng(i):Sa.r(t)}var Dr=typeof document>"u"?null:document;function m_(t,i,s){var l=Dr;if(l&&typeof i=="string"&&i){var h=ct(i);h='link[rel="'+t+'"][href="'+h+'"]',typeof s=="string"&&(h+='[crossorigin="'+s+'"]'),p_.has(h)||(p_.add(h),t={rel:t,crossOrigin:s,href:i},l.querySelector(h)===null&&(i=l.createElement("link"),On(i,"link",t),C(i),l.head.appendChild(i)))}}function qS(t){Sa.D(t),m_("dns-prefetch",t,null)}function YS(t,i){Sa.C(t,i),m_("preconnect",t,i)}function jS(t,i,s){Sa.L(t,i,s);var l=Dr;if(l&&t&&i){var h='link[rel="preload"][as="'+ct(i)+'"]';i==="image"&&s&&s.imageSrcSet?(h+='[imagesrcset="'+ct(s.imageSrcSet)+'"]',typeof s.imageSizes=="string"&&(h+='[imagesizes="'+ct(s.imageSizes)+'"]')):h+='[href="'+ct(t)+'"]';var m=h;switch(i){case"style":m=Nr(t);break;case"script":m=Ur(t)}Si.has(m)||(t=g({rel:"preload",href:i==="image"&&s&&s.imageSrcSet?void 0:t,as:i},s),Si.set(m,t),l.querySelector(h)!==null||i==="style"&&l.querySelector(al(m))||i==="script"&&l.querySelector(sl(m))||(i=l.createElement("link"),On(i,"link",t),C(i),l.head.appendChild(i)))}}function ZS(t,i){Sa.m(t,i);var s=Dr;if(s&&t){var l=i&&typeof i.as=="string"?i.as:"script",h='link[rel="modulepreload"][as="'+ct(l)+'"][href="'+ct(t)+'"]',m=h;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=Ur(t)}if(!Si.has(m)&&(t=g({rel:"modulepreload",href:t},i),Si.set(m,t),s.querySelector(h)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(s.querySelector(sl(m)))return}l=s.createElement("link"),On(l,"link",t),C(l),s.head.appendChild(l)}}}function KS(t,i,s){Sa.S(t,i,s);var l=Dr;if(l&&t){var h=Fa(l).hoistableStyles,m=Nr(t);i=i||"default";var S=h.get(m);if(!S){var R={loading:0,preload:null};if(S=l.querySelector(al(m)))R.loading=5;else{t=g({rel:"stylesheet",href:t,"data-precedence":i},s),(s=Si.get(m))&&Fh(t,s);var z=S=l.createElement("link");C(z),On(z,"link",t),z._p=new Promise(function(ee,pe){z.onload=ee,z.onerror=pe}),z.addEventListener("load",function(){R.loading|=1}),z.addEventListener("error",function(){R.loading|=2}),R.loading|=4,Oc(S,i,l)}S={type:"stylesheet",instance:S,count:1,state:R},h.set(m,S)}}}function QS(t,i){Sa.X(t,i);var s=Dr;if(s&&t){var l=Fa(s).hoistableScripts,h=Ur(t),m=l.get(h);m||(m=s.querySelector(sl(h)),m||(t=g({src:t,async:!0},i),(i=Si.get(h))&&zh(t,i),m=s.createElement("script"),C(m),On(m,"link",t),s.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(h,m))}}function JS(t,i){Sa.M(t,i);var s=Dr;if(s&&t){var l=Fa(s).hoistableScripts,h=Ur(t),m=l.get(h);m||(m=s.querySelector(sl(h)),m||(t=g({src:t,async:!0,type:"module"},i),(i=Si.get(h))&&zh(t,i),m=s.createElement("script"),C(m),On(m,"link",t),s.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(h,m))}}function g_(t,i,s,l){var h=(h=te.current)?Lc(h):null;if(!h)throw Error(a(446));switch(t){case"meta":case"title":return null;case"style":return typeof s.precedence=="string"&&typeof s.href=="string"?(i=Nr(s.href),s=Fa(h).hoistableStyles,l=s.get(i),l||(l={type:"style",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(s.rel==="stylesheet"&&typeof s.href=="string"&&typeof s.precedence=="string"){t=Nr(s.href);var m=Fa(h).hoistableStyles,S=m.get(t);if(S||(h=h.ownerDocument||h,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(t,S),(m=h.querySelector(al(t)))&&!m._p&&(S.instance=m,S.state.loading=5),Si.has(t)||(s={rel:"preload",as:"style",href:s.href,crossOrigin:s.crossOrigin,integrity:s.integrity,media:s.media,hrefLang:s.hrefLang,referrerPolicy:s.referrerPolicy},Si.set(t,s),m||$S(h,t,s,S.state))),i&&l===null)throw Error(a(528,""));return S}if(i&&l!==null)throw Error(a(529,""));return null;case"script":return i=s.async,s=s.src,typeof s=="string"&&i&&typeof i!="function"&&typeof i!="symbol"?(i=Ur(s),s=Fa(h).hoistableScripts,l=s.get(i),l||(l={type:"script",instance:null,count:0,state:null},s.set(i,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(a(444,t))}}function Nr(t){return'href="'+ct(t)+'"'}function al(t){return'link[rel="stylesheet"]['+t+"]"}function __(t){return g({},t,{"data-precedence":t.precedence,precedence:null})}function $S(t,i,s,l){t.querySelector('link[rel="preload"][as="style"]['+i+"]")?l.loading=1:(i=t.createElement("link"),l.preload=i,i.addEventListener("load",function(){return l.loading|=1}),i.addEventListener("error",function(){return l.loading|=2}),On(i,"link",s),C(i),t.head.appendChild(i))}function Ur(t){return'[src="'+ct(t)+'"]'}function sl(t){return"script[async]"+t}function v_(t,i,s){if(i.count++,i.instance===null)switch(i.type){case"style":var l=t.querySelector('style[data-href~="'+ct(s.href)+'"]');if(l)return i.instance=l,C(l),l;var h=g({},s,{"data-href":s.href,"data-precedence":s.precedence,href:null,precedence:null});return l=(t.ownerDocument||t).createElement("style"),C(l),On(l,"style",h),Oc(l,s.precedence,t),i.instance=l;case"stylesheet":h=Nr(s.href);var m=t.querySelector(al(h));if(m)return i.state.loading|=4,i.instance=m,C(m),m;l=__(s),(h=Si.get(h))&&Fh(l,h),m=(t.ownerDocument||t).createElement("link"),C(m);var S=m;return S._p=new Promise(function(R,z){S.onload=R,S.onerror=z}),On(m,"link",l),i.state.loading|=4,Oc(m,s.precedence,t),i.instance=m;case"script":return m=Ur(s.src),(h=t.querySelector(sl(m)))?(i.instance=h,C(h),h):(l=s,(h=Si.get(m))&&(l=g({},s),zh(l,h)),t=t.ownerDocument||t,h=t.createElement("script"),C(h),On(h,"link",l),t.head.appendChild(h),i.instance=h);case"void":return null;default:throw Error(a(443,i.type))}else i.type==="stylesheet"&&(i.state.loading&4)===0&&(l=i.instance,i.state.loading|=4,Oc(l,s.precedence,t));return i.instance}function Oc(t,i,s){for(var l=s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),h=l.length?l[l.length-1]:null,m=h,S=0;S<l.length;S++){var R=l[S];if(R.dataset.precedence===i)m=R;else if(m!==h)break}m?m.parentNode.insertBefore(t,m.nextSibling):(i=s.nodeType===9?s.head:s,i.insertBefore(t,i.firstChild))}function Fh(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.title==null&&(t.title=i.title)}function zh(t,i){t.crossOrigin==null&&(t.crossOrigin=i.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=i.referrerPolicy),t.integrity==null&&(t.integrity=i.integrity)}var Ic=null;function x_(t,i,s){if(Ic===null){var l=new Map,h=Ic=new Map;h.set(s,l)}else h=Ic,l=h.get(s),l||(l=new Map,h.set(s,l));if(l.has(t))return l;for(l.set(t,null),s=s.getElementsByTagName(t),h=0;h<s.length;h++){var m=s[h];if(!(m[ys]||m[un]||t==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var S=m.getAttribute(i)||"";S=t+S;var R=l.get(S);R?R.push(m):l.set(S,[m])}}return l}function y_(t,i,s){t=t.ownerDocument||t,t.head.insertBefore(s,i==="title"?t.querySelector("head > title"):null)}function eM(t,i,s){if(s===1||i.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof i.precedence!="string"||typeof i.href!="string"||i.href==="")break;return!0;case"link":if(typeof i.rel!="string"||typeof i.href!="string"||i.href===""||i.onLoad||i.onError)break;switch(i.rel){case"stylesheet":return t=i.disabled,typeof i.precedence=="string"&&t==null;default:return!0}case"script":if(i.async&&typeof i.async!="function"&&typeof i.async!="symbol"&&!i.onLoad&&!i.onError&&i.src&&typeof i.src=="string")return!0}return!1}function S_(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function tM(t,i,s,l){if(s.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(s.state.loading&4)===0){if(s.instance===null){var h=Nr(l.href),m=i.querySelector(al(h));if(m){i=m._p,i!==null&&typeof i=="object"&&typeof i.then=="function"&&(t.count++,t=Pc.bind(t),i.then(t,t)),s.state.loading|=4,s.instance=m,C(m);return}m=i.ownerDocument||i,l=__(l),(h=Si.get(h))&&Fh(l,h),m=m.createElement("link"),C(m);var S=m;S._p=new Promise(function(R,z){S.onload=R,S.onerror=z}),On(m,"link",l),s.instance=m}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(s,i),(i=s.state.preload)&&(s.state.loading&3)===0&&(t.count++,s=Pc.bind(t),i.addEventListener("load",s),i.addEventListener("error",s))}}var Hh=0;function nM(t,i){return t.stylesheets&&t.count===0&&Fc(t,t.stylesheets),0<t.count||0<t.imgCount?function(s){var l=setTimeout(function(){if(t.stylesheets&&Fc(t,t.stylesheets),t.unsuspend){var m=t.unsuspend;t.unsuspend=null,m()}},6e4+i);0<t.imgBytes&&Hh===0&&(Hh=62500*PS());var h=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Fc(t,t.stylesheets),t.unsuspend)){var m=t.unsuspend;t.unsuspend=null,m()}},(t.imgBytes>Hh?50:800)+i);return t.unsuspend=s,function(){t.unsuspend=null,clearTimeout(l),clearTimeout(h)}}:null}function Pc(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Fc(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Bc=null;function Fc(t,i){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Bc=new Map,i.forEach(iM,t),Bc=null,Pc.call(t))}function iM(t,i){if(!(i.state.loading&4)){var s=Bc.get(t);if(s)var l=s.get(null);else{s=new Map,Bc.set(t,s);for(var h=t.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<h.length;m++){var S=h[m];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(s.set(S.dataset.precedence,S),l=S)}l&&s.set(null,l)}h=i.instance,S=h.getAttribute("data-precedence"),m=s.get(S)||l,m===l&&s.set(null,h),s.set(S,h),this.count++,l=Pc.bind(this),h.addEventListener("load",l),h.addEventListener("error",l),m?m.parentNode.insertBefore(h,m.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(h,t.firstChild)),i.state.loading|=4}}var rl={$$typeof:N,Provider:null,Consumer:null,_currentValue:ie,_currentValue2:ie,_threadCount:0};function aM(t,i,s,l,h,m,S,R,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Nt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Nt(0),this.hiddenUpdates=Nt(null),this.identifierPrefix=l,this.onUncaughtError=h,this.onCaughtError=m,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.incompleteTransitions=new Map}function M_(t,i,s,l,h,m,S,R,z,ee,pe,_e){return t=new aM(t,i,s,S,z,ee,pe,_e,R),i=1,m===!0&&(i|=24),m=ii(3,null,null,i),t.current=m,m.stateNode=t,i=xf(),i.refCount++,t.pooledCache=i,i.refCount++,m.memoizedState={element:l,isDehydrated:s,cache:i},bf(m),t}function b_(t){return t?(t=cr,t):cr}function E_(t,i,s,l,h,m){h=b_(h),l.context===null?l.context=h:l.pendingContext=h,l=Wa(i),l.payload={element:s},m=m===void 0?null:m,m!==null&&(l.callback=m),s=qa(t,l,i),s!==null&&($n(s,t,i),Fo(s,t,i))}function T_(t,i){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var s=t.retryLane;t.retryLane=s!==0&&s<i?s:i}}function Gh(t,i){T_(t,i),(t=t.alternate)&&T_(t,i)}function A_(t){if(t.tag===13||t.tag===31){var i=Ts(t,67108864);i!==null&&$n(i,t,67108864),Gh(t,67108864)}}function R_(t){if(t.tag===13||t.tag===31){var i=li();i=xo(i);var s=Ts(t,i);s!==null&&$n(s,t,i),Gh(t,i)}}var zc=!0;function sM(t,i,s,l){var h=B.T;B.T=null;var m=H.p;try{H.p=2,Vh(t,i,s,l)}finally{H.p=m,B.T=h}}function rM(t,i,s,l){var h=B.T;B.T=null;var m=H.p;try{H.p=8,Vh(t,i,s,l)}finally{H.p=m,B.T=h}}function Vh(t,i,s,l){if(zc){var h=kh(l);if(h===null)Ch(t,i,l,Hc,s),w_(t,l);else if(lM(h,t,i,s,l))l.stopPropagation();else if(w_(t,l),i&4&&-1<oM.indexOf(t)){for(;h!==null;){var m=Ba(h);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var S=Ee(m.pendingLanes);if(S!==0){var R=m;for(R.pendingLanes|=2,R.entangledLanes|=2;S;){var z=1<<31-Fe(S);R.entanglements[1]|=z,S&=~z}Xi(m),(Ft&6)===0&&(Mc=E()+500,el(0))}}break;case 31:case 13:R=Ts(m,2),R!==null&&$n(R,m,2),Ec(),Gh(m,2)}if(m=kh(l),m===null&&Ch(t,i,l,Hc,s),m===h)break;h=m}h!==null&&l.stopPropagation()}else Ch(t,i,l,null,s)}}function kh(t){return t=Xu(t),Xh(t)}var Hc=null;function Xh(t){if(Hc=null,t=Pa(t),t!==null){var i=c(t);if(i===null)t=null;else{var s=i.tag;if(s===13){if(t=u(i),t!==null)return t;t=null}else if(s===31){if(t=f(i),t!==null)return t;t=null}else if(s===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;t=null}else i!==t&&(t=null)}}return Hc=t,null}function C_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(q()){case de:return 2;case xe:return 8;case fe:case Ye:return 32;case De:return 268435456;default:return 32}default:return 32}}var Wh=!1,is=null,as=null,ss=null,ol=new Map,ll=new Map,rs=[],oM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function w_(t,i){switch(t){case"focusin":case"focusout":is=null;break;case"dragenter":case"dragleave":as=null;break;case"mouseover":case"mouseout":ss=null;break;case"pointerover":case"pointerout":ol.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ll.delete(i.pointerId)}}function cl(t,i,s,l,h,m){return t===null||t.nativeEvent!==m?(t={blockedOn:i,domEventName:s,eventSystemFlags:l,nativeEvent:m,targetContainers:[h]},i!==null&&(i=Ba(i),i!==null&&A_(i)),t):(t.eventSystemFlags|=l,i=t.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),t)}function lM(t,i,s,l,h){switch(i){case"focusin":return is=cl(is,t,i,s,l,h),!0;case"dragenter":return as=cl(as,t,i,s,l,h),!0;case"mouseover":return ss=cl(ss,t,i,s,l,h),!0;case"pointerover":var m=h.pointerId;return ol.set(m,cl(ol.get(m)||null,t,i,s,l,h)),!0;case"gotpointercapture":return m=h.pointerId,ll.set(m,cl(ll.get(m)||null,t,i,s,l,h)),!0}return!1}function D_(t){var i=Pa(t.target);if(i!==null){var s=c(i);if(s!==null){if(i=s.tag,i===13){if(i=u(s),i!==null){t.blockedOn=i,Hi(t.priority,function(){R_(s)});return}}else if(i===31){if(i=f(s),i!==null){t.blockedOn=i,Hi(t.priority,function(){R_(s)});return}}else if(i===3&&s.stateNode.current.memoizedState.isDehydrated){t.blockedOn=s.tag===3?s.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Gc(t){if(t.blockedOn!==null)return!1;for(var i=t.targetContainers;0<i.length;){var s=kh(t.nativeEvent);if(s===null){s=t.nativeEvent;var l=new s.constructor(s.type,s);ku=l,s.target.dispatchEvent(l),ku=null}else return i=Ba(s),i!==null&&A_(i),t.blockedOn=s,!1;i.shift()}return!0}function N_(t,i,s){Gc(t)&&s.delete(i)}function cM(){Wh=!1,is!==null&&Gc(is)&&(is=null),as!==null&&Gc(as)&&(as=null),ss!==null&&Gc(ss)&&(ss=null),ol.forEach(N_),ll.forEach(N_)}function Vc(t,i){t.blockedOn===i&&(t.blockedOn=null,Wh||(Wh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,cM)))}var kc=null;function U_(t){kc!==t&&(kc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){kc===t&&(kc=null);for(var i=0;i<t.length;i+=3){var s=t[i],l=t[i+1],h=t[i+2];if(typeof l!="function"){if(Xh(l||s)===null)continue;break}var m=Ba(s);m!==null&&(t.splice(i,3),i-=3,kf(m,{pending:!0,data:h,method:s.method,action:l},l,h))}}))}function Lr(t){function i(z){return Vc(z,t)}is!==null&&Vc(is,t),as!==null&&Vc(as,t),ss!==null&&Vc(ss,t),ol.forEach(i),ll.forEach(i);for(var s=0;s<rs.length;s++){var l=rs[s];l.blockedOn===t&&(l.blockedOn=null)}for(;0<rs.length&&(s=rs[0],s.blockedOn===null);)D_(s),s.blockedOn===null&&rs.shift();if(s=(t.ownerDocument||t).$$reactFormReplay,s!=null)for(l=0;l<s.length;l+=3){var h=s[l],m=s[l+1],S=h[Tn]||null;if(typeof m=="function")S||U_(s);else if(S){var R=null;if(m&&m.hasAttribute("formAction")){if(h=m,S=m[Tn]||null)R=S.formAction;else if(Xh(h)!==null)continue}else R=S.action;typeof R=="function"?s[l+1]=R:(s.splice(l,3),l-=3),U_(s)}}}function L_(){function t(m){m.canIntercept&&m.info==="react-transition"&&m.intercept({handler:function(){return new Promise(function(S){return h=S})},focusReset:"manual",scroll:"manual"})}function i(){h!==null&&(h(),h=null),l||setTimeout(s,20)}function s(){if(!l&&!navigation.transition){var m=navigation.currentEntry;m&&m.url!=null&&navigation.navigate(m.url,{state:m.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,h=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",i),navigation.addEventListener("navigateerror",i),setTimeout(s,100),function(){l=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",i),navigation.removeEventListener("navigateerror",i),h!==null&&(h(),h=null)}}}function qh(t){this._internalRoot=t}Xc.prototype.render=qh.prototype.render=function(t){var i=this._internalRoot;if(i===null)throw Error(a(409));var s=i.current,l=li();E_(s,l,t,i,null,null)},Xc.prototype.unmount=qh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var i=t.containerInfo;E_(t.current,2,null,t,null,null),Ec(),i[Ci]=null}};function Xc(t){this._internalRoot=t}Xc.prototype.unstable_scheduleHydration=function(t){if(t){var i=yo();t={blockedOn:null,target:t,priority:i};for(var s=0;s<rs.length&&i!==0&&i<rs[s].priority;s++);rs.splice(s,0,t),s===0&&D_(t)}};var O_=e.version;if(O_!=="19.2.4")throw Error(a(527,O_,"19.2.4"));H.findDOMNode=function(t){var i=t._reactInternals;if(i===void 0)throw typeof t.render=="function"?Error(a(188)):(t=Object.keys(t).join(","),Error(a(268,t)));return t=d(i),t=t!==null?_(t):null,t=t===null?null:t.stateNode,t};var uM={bundleType:0,version:"19.2.4",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.2.4"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Wc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Wc.isDisabled&&Wc.supportsFiber)try{Se=Wc.inject(uM),Ae=Wc}catch{}}return fl.createRoot=function(t,i){if(!r(t))throw Error(a(299));var s=!1,l="",h=Gg,m=Vg,S=kg;return i!=null&&(i.unstable_strictMode===!0&&(s=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(h=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(S=i.onRecoverableError)),i=M_(t,1,!1,null,null,s,l,null,h,m,S,L_),t[Ci]=i.current,Rh(t),new qh(i)},fl.hydrateRoot=function(t,i,s){if(!r(t))throw Error(a(299));var l=!1,h="",m=Gg,S=Vg,R=kg,z=null;return s!=null&&(s.unstable_strictMode===!0&&(l=!0),s.identifierPrefix!==void 0&&(h=s.identifierPrefix),s.onUncaughtError!==void 0&&(m=s.onUncaughtError),s.onCaughtError!==void 0&&(S=s.onCaughtError),s.onRecoverableError!==void 0&&(R=s.onRecoverableError),s.formState!==void 0&&(z=s.formState)),i=M_(t,1,!0,i,s??null,l,h,z,m,S,R,L_),i.context=b_(null),s=i.current,l=li(),l=xo(l),h=Wa(l),h.callback=null,qa(s,h,l),s=l,i.current.lanes=s,Pn(i,s),Xi(i),t[Ci]=i.current,Rh(t),new Xc(i)},fl.version="19.2.4",fl}var X_;function yM(){if(X_)return Zh.exports;X_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Zh.exports=xM(),Zh.exports}var SM=yM();const MM="modulepreload",bM=function(o){return"/ar-apriltag-app/"+o},W_={},q_=function(e,n,a){let r=Promise.resolve();if(n&&n.length>0){let u=function(d){return Promise.all(d.map(_=>Promise.resolve(_).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),p=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));r=u(n.map(d=>{if(d=bM(d),d in W_)return;W_[d]=!0;const _=d.endsWith(".css"),g=_?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${g}`))return;const v=document.createElement("link");if(v.rel=_?"stylesheet":MM,_||(v.as="script"),v.crossOrigin="",v.href=d,p&&v.setAttribute("nonce",p),document.head.appendChild(v),_)return new Promise((x,b)=>{v.addEventListener("load",x),v.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${d}`)))})}))}function c(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return r.then(u=>{for(const f of u||[])f.status==="rejected"&&c(f.reason);return e().catch(c)})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ip="182",EM=0,Y_=1,TM=2,Mu=1,AM=2,Ml=3,Ua=0,ei=1,Pi=2,Da=0,Jr=1,j_=2,Z_=3,K_=4,RM=5,qs=100,CM=101,wM=102,DM=103,NM=104,UM=200,LM=201,OM=202,IM=203,Bd=204,Fd=205,PM=206,BM=207,FM=208,zM=209,HM=210,GM=211,VM=212,kM=213,XM=214,zd=0,Hd=1,Gd=2,io=3,Vd=4,kd=5,Xd=6,Wd=7,xx=0,WM=1,qM=2,Ki=0,yx=1,Sx=2,Mx=3,bx=4,Ex=5,Tx=6,Ax=7,Q_="attached",YM="detached",Rx=300,Ks=301,ao=302,qd=303,Yd=304,Pu=306,so=1e3,ji=1001,Du=1002,vn=1003,Cx=1004,bl=1005,xn=1006,bu=1007,Ca=1008,fi=1009,wx=1010,Dx=1011,Rl=1012,Pp=1013,$i=1014,Ti=1015,La=1016,Bp=1017,Fp=1018,Cl=1020,Nx=35902,Ux=35899,Lx=1021,Ox=1022,Ai=1023,Oa=1026,js=1027,zp=1028,Hp=1029,ro=1030,Gp=1031,Vp=1033,Eu=33776,Tu=33777,Au=33778,Ru=33779,jd=35840,Zd=35841,Kd=35842,Qd=35843,Jd=36196,$d=37492,ep=37496,tp=37488,np=37489,ip=37490,ap=37491,sp=37808,rp=37809,op=37810,lp=37811,cp=37812,up=37813,fp=37814,hp=37815,dp=37816,pp=37817,mp=37818,gp=37819,_p=37820,vp=37821,xp=36492,yp=36494,Sp=36495,Mp=36283,bp=36284,Ep=36285,Tp=36286,wl=2300,Dl=2301,$h=2302,J_=2400,$_=2401,ev=2402,jM=2500,ZM=0,Ix=1,Ap=2,KM=3200,Px=0,QM=1,gs="",In="srgb",qn="srgb-linear",Nu="linear",Xt="srgb",Or=7680,tv=519,JM=512,$M=513,eb=514,kp=515,tb=516,nb=517,Xp=518,ib=519,Rp=35044,nv="300 es",Zi=2e3,Uu=2001;function Bx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function ab(o){return ArrayBuffer.isView(o)&&!(o instanceof DataView)}function Nl(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function sb(){const o=Nl("canvas");return o.style.display="block",o}const iv={};function Lu(...o){const e="THREE."+o.shift();console.log(e,...o)}function $e(...o){const e="THREE."+o.shift();console.warn(e,...o)}function rt(...o){const e="THREE."+o.shift();console.error(e,...o)}function Ul(...o){const e=o.join(" ");e in iv||(iv[e]=!0,$e(...o))}function rb(o,e,n){return new Promise(function(a,r){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:r();break;case o.TIMEOUT_EXPIRED:setTimeout(c,n);break;default:a()}}setTimeout(c,n)})}class ho{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const a=this._listeners;a[e]===void 0&&(a[e]=[]),a[e].indexOf(n)===-1&&a[e].push(n)}hasEventListener(e,n){const a=this._listeners;return a===void 0?!1:a[e]!==void 0&&a[e].indexOf(n)!==-1}removeEventListener(e,n){const a=this._listeners;if(a===void 0)return;const r=a[e];if(r!==void 0){const c=r.indexOf(n);c!==-1&&r.splice(c,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const a=n[e.type];if(a!==void 0){e.target=this;const r=a.slice(0);for(let c=0,u=r.length;c<u;c++)r[c].call(this,e);e.target=null}}}const Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let av=1234567;const $r=Math.PI/180,oo=180/Math.PI;function Fi(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0;return(Fn[o&255]+Fn[o>>8&255]+Fn[o>>16&255]+Fn[o>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[n&63|128]+Fn[n>>8&255]+"-"+Fn[n>>16&255]+Fn[n>>24&255]+Fn[a&255]+Fn[a>>8&255]+Fn[a>>16&255]+Fn[a>>24&255]).toLowerCase()}function Et(o,e,n){return Math.max(e,Math.min(n,o))}function Wp(o,e){return(o%e+e)%e}function ob(o,e,n,a,r){return a+(o-e)*(r-a)/(n-e)}function lb(o,e,n){return o!==e?(n-o)/(e-o):0}function Tl(o,e,n){return(1-n)*o+n*e}function cb(o,e,n,a){return Tl(o,e,1-Math.exp(-n*a))}function ub(o,e=1){return e-Math.abs(Wp(o,e*2)-e)}function fb(o,e,n){return o<=e?0:o>=n?1:(o=(o-e)/(n-e),o*o*(3-2*o))}function hb(o,e,n){return o<=e?0:o>=n?1:(o=(o-e)/(n-e),o*o*o*(o*(o*6-15)+10))}function db(o,e){return o+Math.floor(Math.random()*(e-o+1))}function pb(o,e){return o+Math.random()*(e-o)}function mb(o){return o*(.5-Math.random())}function gb(o){o!==void 0&&(av=o);let e=av+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _b(o){return o*$r}function vb(o){return o*oo}function xb(o){return(o&o-1)===0&&o!==0}function yb(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function Sb(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Mb(o,e,n,a,r){const c=Math.cos,u=Math.sin,f=c(n/2),p=u(n/2),d=c((e+a)/2),_=u((e+a)/2),g=c((e-a)/2),v=u((e-a)/2),x=c((a-e)/2),b=u((a-e)/2);switch(r){case"XYX":o.set(f*_,p*g,p*v,f*d);break;case"YZY":o.set(p*v,f*_,p*g,f*d);break;case"ZXZ":o.set(p*g,p*v,f*_,f*d);break;case"XZX":o.set(f*_,p*b,p*x,f*d);break;case"YXY":o.set(p*x,f*_,p*b,f*d);break;case"ZYZ":o.set(p*b,p*x,f*_,f*d);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Bi(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Wt(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const bb={DEG2RAD:$r,RAD2DEG:oo,generateUUID:Fi,clamp:Et,euclideanModulo:Wp,mapLinear:ob,inverseLerp:lb,lerp:Tl,damp:cb,pingpong:ub,smoothstep:fb,smootherstep:hb,randInt:db,randFloat:pb,randFloatSpread:mb,seededRandom:gb,degToRad:_b,radToDeg:vb,isPowerOfTwo:xb,ceilPowerOfTwo:yb,floorPowerOfTwo:Sb,setQuaternionFromProperEuler:Mb,normalize:Wt,denormalize:Bi};class Dt{constructor(e=0,n=0){Dt.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,a=this.y,r=e.elements;return this.x=r[0]*n+r[3]*a+r[6],this.y=r[1]*n+r[4]*a+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Et(this.x,e.x,n.x),this.y=Et(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Et(this.x,e,n),this.y=Et(this.y,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Et(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(Et(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y;return n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const a=Math.cos(n),r=Math.sin(n),c=this.x-e.x,u=this.y-e.y;return this.x=c*a-u*r+e.x,this.y=c*r+u*a+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xs{constructor(e=0,n=0,a=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=a,this._w=r}static slerpFlat(e,n,a,r,c,u,f){let p=a[r+0],d=a[r+1],_=a[r+2],g=a[r+3],v=c[u+0],x=c[u+1],b=c[u+2],T=c[u+3];if(f<=0){e[n+0]=p,e[n+1]=d,e[n+2]=_,e[n+3]=g;return}if(f>=1){e[n+0]=v,e[n+1]=x,e[n+2]=b,e[n+3]=T;return}if(g!==T||p!==v||d!==x||_!==b){let M=p*v+d*x+_*b+g*T;M<0&&(v=-v,x=-x,b=-b,T=-T,M=-M);let y=1-f;if(M<.9995){const U=Math.acos(M),N=Math.sin(U);y=Math.sin(y*U)/N,f=Math.sin(f*U)/N,p=p*y+v*f,d=d*y+x*f,_=_*y+b*f,g=g*y+T*f}else{p=p*y+v*f,d=d*y+x*f,_=_*y+b*f,g=g*y+T*f;const U=1/Math.sqrt(p*p+d*d+_*_+g*g);p*=U,d*=U,_*=U,g*=U}}e[n]=p,e[n+1]=d,e[n+2]=_,e[n+3]=g}static multiplyQuaternionsFlat(e,n,a,r,c,u){const f=a[r],p=a[r+1],d=a[r+2],_=a[r+3],g=c[u],v=c[u+1],x=c[u+2],b=c[u+3];return e[n]=f*b+_*g+p*x-d*v,e[n+1]=p*b+_*v+d*g-f*x,e[n+2]=d*b+_*x+f*v-p*g,e[n+3]=_*b-f*g-p*v-d*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,a,r){return this._x=e,this._y=n,this._z=a,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const a=e._x,r=e._y,c=e._z,u=e._order,f=Math.cos,p=Math.sin,d=f(a/2),_=f(r/2),g=f(c/2),v=p(a/2),x=p(r/2),b=p(c/2);switch(u){case"XYZ":this._x=v*_*g+d*x*b,this._y=d*x*g-v*_*b,this._z=d*_*b+v*x*g,this._w=d*_*g-v*x*b;break;case"YXZ":this._x=v*_*g+d*x*b,this._y=d*x*g-v*_*b,this._z=d*_*b-v*x*g,this._w=d*_*g+v*x*b;break;case"ZXY":this._x=v*_*g-d*x*b,this._y=d*x*g+v*_*b,this._z=d*_*b+v*x*g,this._w=d*_*g-v*x*b;break;case"ZYX":this._x=v*_*g-d*x*b,this._y=d*x*g+v*_*b,this._z=d*_*b-v*x*g,this._w=d*_*g+v*x*b;break;case"YZX":this._x=v*_*g+d*x*b,this._y=d*x*g+v*_*b,this._z=d*_*b-v*x*g,this._w=d*_*g-v*x*b;break;case"XZY":this._x=v*_*g-d*x*b,this._y=d*x*g-v*_*b,this._z=d*_*b+v*x*g,this._w=d*_*g+v*x*b;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const a=n/2,r=Math.sin(a);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(a),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,a=n[0],r=n[4],c=n[8],u=n[1],f=n[5],p=n[9],d=n[2],_=n[6],g=n[10],v=a+f+g;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(_-p)*x,this._y=(c-d)*x,this._z=(u-r)*x}else if(a>f&&a>g){const x=2*Math.sqrt(1+a-f-g);this._w=(_-p)/x,this._x=.25*x,this._y=(r+u)/x,this._z=(c+d)/x}else if(f>g){const x=2*Math.sqrt(1+f-a-g);this._w=(c-d)/x,this._x=(r+u)/x,this._y=.25*x,this._z=(p+_)/x}else{const x=2*Math.sqrt(1+g-a-f);this._w=(u-r)/x,this._x=(c+d)/x,this._y=(p+_)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let a=e.dot(n)+1;return a<1e-8?(a=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=a):(this._x=0,this._y=-e.z,this._z=e.y,this._w=a)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=a),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,n){const a=this.angleTo(e);if(a===0)return this;const r=Math.min(1,n/a);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const a=e._x,r=e._y,c=e._z,u=e._w,f=n._x,p=n._y,d=n._z,_=n._w;return this._x=a*_+u*f+r*d-c*p,this._y=r*_+u*p+c*f-a*d,this._z=c*_+u*d+a*p-r*f,this._w=u*_-a*f-r*p-c*d,this._onChangeCallback(),this}slerp(e,n){if(n<=0)return this;if(n>=1)return this.copy(e);let a=e._x,r=e._y,c=e._z,u=e._w,f=this.dot(e);f<0&&(a=-a,r=-r,c=-c,u=-u,f=-f);let p=1-n;if(f<.9995){const d=Math.acos(f),_=Math.sin(d);p=Math.sin(p*d)/_,n=Math.sin(n*d)/_,this._x=this._x*p+a*n,this._y=this._y*p+r*n,this._z=this._z*p+c*n,this._w=this._w*p+u*n,this._onChangeCallback()}else this._x=this._x*p+a*n,this._y=this._y*p+r*n,this._z=this._z*p+c*n,this._w=this._w*p+u*n,this.normalize();return this}slerpQuaternions(e,n,a){return this.copy(e).slerp(n,a)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),a=Math.random(),r=Math.sqrt(1-a),c=Math.sqrt(a);return this.set(r*Math.sin(e),r*Math.cos(e),c*Math.sin(n),c*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class Z{constructor(e=0,n=0,a=0){Z.prototype.isVector3=!0,this.x=e,this.y=n,this.z=a}set(e,n,a){return a===void 0&&(a=this.z),this.x=e,this.y=n,this.z=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(sv.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(sv.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,a=this.y,r=this.z,c=e.elements;return this.x=c[0]*n+c[3]*a+c[6]*r,this.y=c[1]*n+c[4]*a+c[7]*r,this.z=c[2]*n+c[5]*a+c[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,a=this.y,r=this.z,c=e.elements,u=1/(c[3]*n+c[7]*a+c[11]*r+c[15]);return this.x=(c[0]*n+c[4]*a+c[8]*r+c[12])*u,this.y=(c[1]*n+c[5]*a+c[9]*r+c[13])*u,this.z=(c[2]*n+c[6]*a+c[10]*r+c[14])*u,this}applyQuaternion(e){const n=this.x,a=this.y,r=this.z,c=e.x,u=e.y,f=e.z,p=e.w,d=2*(u*r-f*a),_=2*(f*n-c*r),g=2*(c*a-u*n);return this.x=n+p*d+u*g-f*_,this.y=a+p*_+f*d-c*g,this.z=r+p*g+c*_-u*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,a=this.y,r=this.z,c=e.elements;return this.x=c[0]*n+c[4]*a+c[8]*r,this.y=c[1]*n+c[5]*a+c[9]*r,this.z=c[2]*n+c[6]*a+c[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Et(this.x,e.x,n.x),this.y=Et(this.y,e.y,n.y),this.z=Et(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Et(this.x,e,n),this.y=Et(this.y,e,n),this.z=Et(this.z,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Et(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const a=e.x,r=e.y,c=e.z,u=n.x,f=n.y,p=n.z;return this.x=r*p-c*f,this.y=c*u-a*p,this.z=a*f-r*u,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const a=e.dot(this)/n;return this.copy(e).multiplyScalar(a)}projectOnPlane(e){return ed.copy(this).projectOnVector(e),this.sub(ed)}reflect(e){return this.sub(ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const a=this.dot(e)/n;return Math.acos(Et(a,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,a=this.y-e.y,r=this.z-e.z;return n*n+a*a+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,a){const r=Math.sin(n)*e;return this.x=r*Math.sin(a),this.y=Math.cos(n)*e,this.z=r*Math.cos(a),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,a){return this.x=e*Math.sin(n),this.y=a,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),a=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=a,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,a=Math.sqrt(1-n*n);return this.x=a*Math.cos(e),this.y=n,this.z=a*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ed=new Z,sv=new xs;class _t{constructor(e,n,a,r,c,u,f,p,d){_t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,a,r,c,u,f,p,d)}set(e,n,a,r,c,u,f,p,d){const _=this.elements;return _[0]=e,_[1]=r,_[2]=f,_[3]=n,_[4]=c,_[5]=p,_[6]=a,_[7]=u,_[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],this}extractBasis(e,n,a){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),a.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,r=n.elements,c=this.elements,u=a[0],f=a[3],p=a[6],d=a[1],_=a[4],g=a[7],v=a[2],x=a[5],b=a[8],T=r[0],M=r[3],y=r[6],U=r[1],N=r[4],D=r[7],P=r[2],F=r[5],O=r[8];return c[0]=u*T+f*U+p*P,c[3]=u*M+f*N+p*F,c[6]=u*y+f*D+p*O,c[1]=d*T+_*U+g*P,c[4]=d*M+_*N+g*F,c[7]=d*y+_*D+g*O,c[2]=v*T+x*U+b*P,c[5]=v*M+x*N+b*F,c[8]=v*y+x*D+b*O,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[1],r=e[2],c=e[3],u=e[4],f=e[5],p=e[6],d=e[7],_=e[8];return n*u*_-n*f*d-a*c*_+a*f*p+r*c*d-r*u*p}invert(){const e=this.elements,n=e[0],a=e[1],r=e[2],c=e[3],u=e[4],f=e[5],p=e[6],d=e[7],_=e[8],g=_*u-f*d,v=f*p-_*c,x=d*c-u*p,b=n*g+a*v+r*x;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/b;return e[0]=g*T,e[1]=(r*d-_*a)*T,e[2]=(f*a-r*u)*T,e[3]=v*T,e[4]=(_*n-r*p)*T,e[5]=(r*c-f*n)*T,e[6]=x*T,e[7]=(a*p-d*n)*T,e[8]=(u*n-a*c)*T,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,a,r,c,u,f){const p=Math.cos(c),d=Math.sin(c);return this.set(a*p,a*d,-a*(p*u+d*f)+u+e,-r*d,r*p,-r*(-d*u+p*f)+f+n,0,0,1),this}scale(e,n){return this.premultiply(td.makeScale(e,n)),this}rotate(e){return this.premultiply(td.makeRotation(-e)),this}translate(e,n){return this.premultiply(td.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,a,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,a=e.elements;for(let r=0;r<9;r++)if(n[r]!==a[r])return!1;return!0}fromArray(e,n=0){for(let a=0;a<9;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const td=new _t,rv=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ov=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Eb(){const o={enabled:!0,workingColorSpace:qn,spaces:{},convert:function(r,c,u){return this.enabled===!1||c===u||!c||!u||(this.spaces[c].transfer===Xt&&(r.r=Na(r.r),r.g=Na(r.g),r.b=Na(r.b)),this.spaces[c].primaries!==this.spaces[u].primaries&&(r.applyMatrix3(this.spaces[c].toXYZ),r.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Xt&&(r.r=eo(r.r),r.g=eo(r.g),r.b=eo(r.b))),r},workingToColorSpace:function(r,c){return this.convert(r,this.workingColorSpace,c)},colorSpaceToWorking:function(r,c){return this.convert(r,c,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gs?Nu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,c=this.workingColorSpace){return r.fromArray(this.spaces[c].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,c,u){return r.copy(this.spaces[c].toXYZ).multiply(this.spaces[u].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,c){return Ul("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),o.workingToColorSpace(r,c)},toWorkingColorSpace:function(r,c){return Ul("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),o.colorSpaceToWorking(r,c)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],a=[.3127,.329];return o.define({[qn]:{primaries:e,whitePoint:a,transfer:Nu,toXYZ:rv,fromXYZ:ov,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:e,whitePoint:a,transfer:Xt,toXYZ:rv,fromXYZ:ov,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),o}const wt=Eb();function Na(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function eo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Ir;class Tb{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let a;if(e instanceof HTMLCanvasElement)a=e;else{Ir===void 0&&(Ir=Nl("canvas")),Ir.width=e.width,Ir.height=e.height;const r=Ir.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),a=Ir}return a.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Nl("canvas");n.width=e.width,n.height=e.height;const a=n.getContext("2d");a.drawImage(e,0,0,e.width,e.height);const r=a.getImageData(0,0,e.width,e.height),c=r.data;for(let u=0;u<c.length;u++)c[u]=Na(c[u]/255)*255;return a.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let a=0;a<n.length;a++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[a]=Math.floor(Na(n[a]/255)*255):n[a]=Na(n[a]);return{data:n,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ab=0;class qp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ab++}),this.uuid=Fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const a={uuid:this.uuid,url:""},r=this.data;if(r!==null){let c;if(Array.isArray(r)){c=[];for(let u=0,f=r.length;u<f;u++)r[u].isDataTexture?c.push(nd(r[u].image)):c.push(nd(r[u]))}else c=nd(r);a.url=c}return n||(e.images[this.uuid]=a),a}}function nd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Tb.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let Rb=0;const id=new Z;class En extends ho{constructor(e=En.DEFAULT_IMAGE,n=En.DEFAULT_MAPPING,a=ji,r=ji,c=xn,u=Ca,f=Ai,p=fi,d=En.DEFAULT_ANISOTROPY,_=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rb++}),this.uuid=Fi(),this.name="",this.source=new qp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=a,this.wrapT=r,this.magFilter=c,this.minFilter=u,this.anisotropy=d,this.format=f,this.internalFormat=null,this.type=p,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=_,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(id).x}get height(){return this.source.getSize(id).y}get depth(){return this.source.getSize(id).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const a=e[n];if(a===void 0){$e(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){$e(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&a&&r.isVector2&&a.isVector2||r&&a&&r.isVector3&&a.isVector3||r&&a&&r.isMatrix3&&a.isMatrix3?r.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const a={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(a.userData=this.userData),n||(e.textures[this.uuid]=a),a}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Rx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case so:e.x=e.x-Math.floor(e.x);break;case ji:e.x=e.x<0?0:1;break;case Du:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case so:e.y=e.y-Math.floor(e.y);break;case ji:e.y=e.y<0?0:1;break;case Du:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Rx;En.DEFAULT_ANISOTROPY=1;class tn{constructor(e=0,n=0,a=0,r=1){tn.prototype.isVector4=!0,this.x=e,this.y=n,this.z=a,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,a,r){return this.x=e,this.y=n,this.z=a,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,a=this.y,r=this.z,c=this.w,u=e.elements;return this.x=u[0]*n+u[4]*a+u[8]*r+u[12]*c,this.y=u[1]*n+u[5]*a+u[9]*r+u[13]*c,this.z=u[2]*n+u[6]*a+u[10]*r+u[14]*c,this.w=u[3]*n+u[7]*a+u[11]*r+u[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,a,r,c;const p=e.elements,d=p[0],_=p[4],g=p[8],v=p[1],x=p[5],b=p[9],T=p[2],M=p[6],y=p[10];if(Math.abs(_-v)<.01&&Math.abs(g-T)<.01&&Math.abs(b-M)<.01){if(Math.abs(_+v)<.1&&Math.abs(g+T)<.1&&Math.abs(b+M)<.1&&Math.abs(d+x+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const N=(d+1)/2,D=(x+1)/2,P=(y+1)/2,F=(_+v)/4,O=(g+T)/4,W=(b+M)/4;return N>D&&N>P?N<.01?(a=0,r=.707106781,c=.707106781):(a=Math.sqrt(N),r=F/a,c=O/a):D>P?D<.01?(a=.707106781,r=0,c=.707106781):(r=Math.sqrt(D),a=F/r,c=W/r):P<.01?(a=.707106781,r=.707106781,c=0):(c=Math.sqrt(P),a=O/c,r=W/c),this.set(a,r,c,n),this}let U=Math.sqrt((M-b)*(M-b)+(g-T)*(g-T)+(v-_)*(v-_));return Math.abs(U)<.001&&(U=1),this.x=(M-b)/U,this.y=(g-T)/U,this.z=(v-_)/U,this.w=Math.acos((d+x+y-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Et(this.x,e.x,n.x),this.y=Et(this.y,e.y,n.y),this.z=Et(this.z,e.z,n.z),this.w=Et(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Et(this.x,e,n),this.y=Et(this.y,e,n),this.z=Et(this.z,e,n),this.w=Et(this.w,e,n),this}clampLength(e,n){const a=this.length();return this.divideScalar(a||1).multiplyScalar(Et(a,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,a){return this.x=e.x+(n.x-e.x)*a,this.y=e.y+(n.y-e.y)*a,this.z=e.z+(n.z-e.z)*a,this.w=e.w+(n.w-e.w)*a,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cb extends ho{constructor(e=1,n=1,a={}){super(),a=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},a),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=a.depth,this.scissor=new tn(0,0,e,n),this.scissorTest=!1,this.viewport=new tn(0,0,e,n);const r={width:e,height:n,depth:a.depth},c=new En(r);this.textures=[];const u=a.count;for(let f=0;f<u;f++)this.textures[f]=c.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(a),this.depthBuffer=a.depthBuffer,this.stencilBuffer=a.stencilBuffer,this.resolveDepthBuffer=a.resolveDepthBuffer,this.resolveStencilBuffer=a.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=a.depthTexture,this.samples=a.samples,this.multiview=a.multiview}_setTextureOptions(e={}){const n={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let a=0;a<this.textures.length;a++)this.textures[a].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,a=1){if(this.width!==e||this.height!==n||this.depth!==a){this.width=e,this.height=n,this.depth=a;for(let r=0,c=this.textures.length;r<c;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=a,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new qp(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends Cb{constructor(e=1,n=1,a={}){super(e,n,a),this.isWebGLRenderTarget=!0}}class Fx extends En{constructor(e=null,n=1,a=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:a,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wb extends En{constructor(e=null,n=1,a=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:a,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ia{constructor(e=new Z(1/0,1/0,1/0),n=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n+=3)this.expandByPoint(Li.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,a=e.count;n<a;n++)this.expandByPoint(Li.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,a=e.length;n<a;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const a=Li.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(a),this.max.copy(e).add(a),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const a=e.geometry;if(a!==void 0){const c=a.getAttribute("position");if(n===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let u=0,f=c.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,Li):Li.fromBufferAttribute(c,u),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qc.copy(e.boundingBox)):(a.boundingBox===null&&a.computeBoundingBox(),qc.copy(a.boundingBox)),qc.applyMatrix4(e.matrixWorld),this.union(qc)}const r=e.children;for(let c=0,u=r.length;c<u;c++)this.expandByObject(r[c],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,a;return e.normal.x>0?(n=e.normal.x*this.min.x,a=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,a=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,a+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,a+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,a+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,a+=e.normal.z*this.min.z),n<=-e.constant&&a>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hl),Yc.subVectors(this.max,hl),Pr.subVectors(e.a,hl),Br.subVectors(e.b,hl),Fr.subVectors(e.c,hl),ls.subVectors(Br,Pr),cs.subVectors(Fr,Br),Fs.subVectors(Pr,Fr);let n=[0,-ls.z,ls.y,0,-cs.z,cs.y,0,-Fs.z,Fs.y,ls.z,0,-ls.x,cs.z,0,-cs.x,Fs.z,0,-Fs.x,-ls.y,ls.x,0,-cs.y,cs.x,0,-Fs.y,Fs.x,0];return!ad(n,Pr,Br,Fr,Yc)||(n=[1,0,0,0,1,0,0,0,1],!ad(n,Pr,Br,Fr,Yc))?!1:(jc.crossVectors(ls,cs),n=[jc.x,jc.y,jc.z],ad(n,Pr,Br,Fr,Yc))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ma),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ma=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],Li=new Z,qc=new Ia,Pr=new Z,Br=new Z,Fr=new Z,ls=new Z,cs=new Z,Fs=new Z,hl=new Z,Yc=new Z,jc=new Z,zs=new Z;function ad(o,e,n,a,r){for(let c=0,u=o.length-3;c<=u;c+=3){zs.fromArray(o,c);const f=r.x*Math.abs(zs.x)+r.y*Math.abs(zs.y)+r.z*Math.abs(zs.z),p=e.dot(zs),d=n.dot(zs),_=a.dot(zs);if(Math.max(-Math.max(p,d,_),Math.min(p,d,_))>f)return!1}return!0}const Db=new Ia,dl=new Z,sd=new Z;class na{constructor(e=new Z,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const a=this.center;n!==void 0?a.copy(n):Db.setFromPoints(e).getCenter(a);let r=0;for(let c=0,u=e.length;c<u;c++)r=Math.max(r,a.distanceToSquared(e[c]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const a=this.center.distanceToSquared(e);return n.copy(e),a>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;dl.subVectors(e,this.center);const n=dl.lengthSq();if(n>this.radius*this.radius){const a=Math.sqrt(n),r=(a-this.radius)*.5;this.center.addScaledVector(dl,r/a),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(dl.copy(e.center).add(sd)),this.expandByPoint(dl.copy(e.center).sub(sd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const ba=new Z,rd=new Z,Zc=new Z,us=new Z,od=new Z,Kc=new Z,ld=new Z;class Bu{constructor(e=new Z,n=new Z(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ba)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const a=n.dot(this.direction);return a<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,a)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ba.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ba.copy(this.origin).addScaledVector(this.direction,n),ba.distanceToSquared(e))}distanceSqToSegment(e,n,a,r){rd.copy(e).add(n).multiplyScalar(.5),Zc.copy(n).sub(e).normalize(),us.copy(this.origin).sub(rd);const c=e.distanceTo(n)*.5,u=-this.direction.dot(Zc),f=us.dot(this.direction),p=-us.dot(Zc),d=us.lengthSq(),_=Math.abs(1-u*u);let g,v,x,b;if(_>0)if(g=u*p-f,v=u*f-p,b=c*_,g>=0)if(v>=-b)if(v<=b){const T=1/_;g*=T,v*=T,x=g*(g+u*v+2*f)+v*(u*g+v+2*p)+d}else v=c,g=Math.max(0,-(u*v+f)),x=-g*g+v*(v+2*p)+d;else v=-c,g=Math.max(0,-(u*v+f)),x=-g*g+v*(v+2*p)+d;else v<=-b?(g=Math.max(0,-(-u*c+f)),v=g>0?-c:Math.min(Math.max(-c,-p),c),x=-g*g+v*(v+2*p)+d):v<=b?(g=0,v=Math.min(Math.max(-c,-p),c),x=v*(v+2*p)+d):(g=Math.max(0,-(u*c+f)),v=g>0?c:Math.min(Math.max(-c,-p),c),x=-g*g+v*(v+2*p)+d);else v=u>0?-c:c,g=Math.max(0,-(u*v+f)),x=-g*g+v*(v+2*p)+d;return a&&a.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(rd).addScaledVector(Zc,v),x}intersectSphere(e,n){ba.subVectors(e.center,this.origin);const a=ba.dot(this.direction),r=ba.dot(ba)-a*a,c=e.radius*e.radius;if(r>c)return null;const u=Math.sqrt(c-r),f=a-u,p=a+u;return p<0?null:f<0?this.at(p,n):this.at(f,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const a=-(this.origin.dot(e.normal)+e.constant)/n;return a>=0?a:null}intersectPlane(e,n){const a=this.distanceToPlane(e);return a===null?null:this.at(a,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let a,r,c,u,f,p;const d=1/this.direction.x,_=1/this.direction.y,g=1/this.direction.z,v=this.origin;return d>=0?(a=(e.min.x-v.x)*d,r=(e.max.x-v.x)*d):(a=(e.max.x-v.x)*d,r=(e.min.x-v.x)*d),_>=0?(c=(e.min.y-v.y)*_,u=(e.max.y-v.y)*_):(c=(e.max.y-v.y)*_,u=(e.min.y-v.y)*_),a>u||c>r||((c>a||isNaN(a))&&(a=c),(u<r||isNaN(r))&&(r=u),g>=0?(f=(e.min.z-v.z)*g,p=(e.max.z-v.z)*g):(f=(e.max.z-v.z)*g,p=(e.min.z-v.z)*g),a>p||f>r)||((f>a||a!==a)&&(a=f),(p<r||r!==r)&&(r=p),r<0)?null:this.at(a>=0?a:r,n)}intersectsBox(e){return this.intersectBox(e,ba)!==null}intersectTriangle(e,n,a,r,c){od.subVectors(n,e),Kc.subVectors(a,e),ld.crossVectors(od,Kc);let u=this.direction.dot(ld),f;if(u>0){if(r)return null;f=1}else if(u<0)f=-1,u=-u;else return null;us.subVectors(this.origin,e);const p=f*this.direction.dot(Kc.crossVectors(us,Kc));if(p<0)return null;const d=f*this.direction.dot(od.cross(us));if(d<0||p+d>u)return null;const _=-f*us.dot(ld);return _<0?null:this.at(_/u,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vt{constructor(e,n,a,r,c,u,f,p,d,_,g,v,x,b,T,M){vt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,a,r,c,u,f,p,d,_,g,v,x,b,T,M)}set(e,n,a,r,c,u,f,p,d,_,g,v,x,b,T,M){const y=this.elements;return y[0]=e,y[4]=n,y[8]=a,y[12]=r,y[1]=c,y[5]=u,y[9]=f,y[13]=p,y[2]=d,y[6]=_,y[10]=g,y[14]=v,y[3]=x,y[7]=b,y[11]=T,y[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const n=this.elements,a=e.elements;return n[0]=a[0],n[1]=a[1],n[2]=a[2],n[3]=a[3],n[4]=a[4],n[5]=a[5],n[6]=a[6],n[7]=a[7],n[8]=a[8],n[9]=a[9],n[10]=a[10],n[11]=a[11],n[12]=a[12],n[13]=a[13],n[14]=a[14],n[15]=a[15],this}copyPosition(e){const n=this.elements,a=e.elements;return n[12]=a[12],n[13]=a[13],n[14]=a[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,a){return this.determinant()===0?(e.set(1,0,0),n.set(0,1,0),a.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),a.setFromMatrixColumn(this,2),this)}makeBasis(e,n,a){return this.set(e.x,n.x,a.x,0,e.y,n.y,a.y,0,e.z,n.z,a.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const n=this.elements,a=e.elements,r=1/zr.setFromMatrixColumn(e,0).length(),c=1/zr.setFromMatrixColumn(e,1).length(),u=1/zr.setFromMatrixColumn(e,2).length();return n[0]=a[0]*r,n[1]=a[1]*r,n[2]=a[2]*r,n[3]=0,n[4]=a[4]*c,n[5]=a[5]*c,n[6]=a[6]*c,n[7]=0,n[8]=a[8]*u,n[9]=a[9]*u,n[10]=a[10]*u,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,a=e.x,r=e.y,c=e.z,u=Math.cos(a),f=Math.sin(a),p=Math.cos(r),d=Math.sin(r),_=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const v=u*_,x=u*g,b=f*_,T=f*g;n[0]=p*_,n[4]=-p*g,n[8]=d,n[1]=x+b*d,n[5]=v-T*d,n[9]=-f*p,n[2]=T-v*d,n[6]=b+x*d,n[10]=u*p}else if(e.order==="YXZ"){const v=p*_,x=p*g,b=d*_,T=d*g;n[0]=v+T*f,n[4]=b*f-x,n[8]=u*d,n[1]=u*g,n[5]=u*_,n[9]=-f,n[2]=x*f-b,n[6]=T+v*f,n[10]=u*p}else if(e.order==="ZXY"){const v=p*_,x=p*g,b=d*_,T=d*g;n[0]=v-T*f,n[4]=-u*g,n[8]=b+x*f,n[1]=x+b*f,n[5]=u*_,n[9]=T-v*f,n[2]=-u*d,n[6]=f,n[10]=u*p}else if(e.order==="ZYX"){const v=u*_,x=u*g,b=f*_,T=f*g;n[0]=p*_,n[4]=b*d-x,n[8]=v*d+T,n[1]=p*g,n[5]=T*d+v,n[9]=x*d-b,n[2]=-d,n[6]=f*p,n[10]=u*p}else if(e.order==="YZX"){const v=u*p,x=u*d,b=f*p,T=f*d;n[0]=p*_,n[4]=T-v*g,n[8]=b*g+x,n[1]=g,n[5]=u*_,n[9]=-f*_,n[2]=-d*_,n[6]=x*g+b,n[10]=v-T*g}else if(e.order==="XZY"){const v=u*p,x=u*d,b=f*p,T=f*d;n[0]=p*_,n[4]=-g,n[8]=d*_,n[1]=v*g+T,n[5]=u*_,n[9]=x*g-b,n[2]=b*g-x,n[6]=f*_,n[10]=T*g+v}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Nb,e,Ub)}lookAt(e,n,a){const r=this.elements;return ci.subVectors(e,n),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),fs.crossVectors(a,ci),fs.lengthSq()===0&&(Math.abs(a.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),fs.crossVectors(a,ci)),fs.normalize(),Qc.crossVectors(ci,fs),r[0]=fs.x,r[4]=Qc.x,r[8]=ci.x,r[1]=fs.y,r[5]=Qc.y,r[9]=ci.y,r[2]=fs.z,r[6]=Qc.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const a=e.elements,r=n.elements,c=this.elements,u=a[0],f=a[4],p=a[8],d=a[12],_=a[1],g=a[5],v=a[9],x=a[13],b=a[2],T=a[6],M=a[10],y=a[14],U=a[3],N=a[7],D=a[11],P=a[15],F=r[0],O=r[4],W=r[8],A=r[12],w=r[1],V=r[5],Q=r[9],J=r[13],ue=r[2],ce=r[6],B=r[10],H=r[14],ie=r[3],Me=r[7],ye=r[11],I=r[15];return c[0]=u*F+f*w+p*ue+d*ie,c[4]=u*O+f*V+p*ce+d*Me,c[8]=u*W+f*Q+p*B+d*ye,c[12]=u*A+f*J+p*H+d*I,c[1]=_*F+g*w+v*ue+x*ie,c[5]=_*O+g*V+v*ce+x*Me,c[9]=_*W+g*Q+v*B+x*ye,c[13]=_*A+g*J+v*H+x*I,c[2]=b*F+T*w+M*ue+y*ie,c[6]=b*O+T*V+M*ce+y*Me,c[10]=b*W+T*Q+M*B+y*ye,c[14]=b*A+T*J+M*H+y*I,c[3]=U*F+N*w+D*ue+P*ie,c[7]=U*O+N*V+D*ce+P*Me,c[11]=U*W+N*Q+D*B+P*ye,c[15]=U*A+N*J+D*H+P*I,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],a=e[4],r=e[8],c=e[12],u=e[1],f=e[5],p=e[9],d=e[13],_=e[2],g=e[6],v=e[10],x=e[14],b=e[3],T=e[7],M=e[11],y=e[15],U=p*x-d*v,N=f*x-d*g,D=f*v-p*g,P=u*x-d*_,F=u*v-p*_,O=u*g-f*_;return n*(T*U-M*N+y*D)-a*(b*U-M*P+y*F)+r*(b*N-T*P+y*O)-c*(b*D-T*F+M*O)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,a){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=a),this}invert(){const e=this.elements,n=e[0],a=e[1],r=e[2],c=e[3],u=e[4],f=e[5],p=e[6],d=e[7],_=e[8],g=e[9],v=e[10],x=e[11],b=e[12],T=e[13],M=e[14],y=e[15],U=g*M*d-T*v*d+T*p*x-f*M*x-g*p*y+f*v*y,N=b*v*d-_*M*d-b*p*x+u*M*x+_*p*y-u*v*y,D=_*T*d-b*g*d+b*f*x-u*T*x-_*f*y+u*g*y,P=b*g*p-_*T*p-b*f*v+u*T*v+_*f*M-u*g*M,F=n*U+a*N+r*D+c*P;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/F;return e[0]=U*O,e[1]=(T*v*c-g*M*c-T*r*x+a*M*x+g*r*y-a*v*y)*O,e[2]=(f*M*c-T*p*c+T*r*d-a*M*d-f*r*y+a*p*y)*O,e[3]=(g*p*c-f*v*c-g*r*d+a*v*d+f*r*x-a*p*x)*O,e[4]=N*O,e[5]=(_*M*c-b*v*c+b*r*x-n*M*x-_*r*y+n*v*y)*O,e[6]=(b*p*c-u*M*c-b*r*d+n*M*d+u*r*y-n*p*y)*O,e[7]=(u*v*c-_*p*c+_*r*d-n*v*d-u*r*x+n*p*x)*O,e[8]=D*O,e[9]=(b*g*c-_*T*c-b*a*x+n*T*x+_*a*y-n*g*y)*O,e[10]=(u*T*c-b*f*c+b*a*d-n*T*d-u*a*y+n*f*y)*O,e[11]=(_*f*c-u*g*c-_*a*d+n*g*d+u*a*x-n*f*x)*O,e[12]=P*O,e[13]=(_*T*r-b*g*r+b*a*v-n*T*v-_*a*M+n*g*M)*O,e[14]=(b*f*r-u*T*r-b*a*p+n*T*p+u*a*M-n*f*M)*O,e[15]=(u*g*r-_*f*r+_*a*p-n*g*p-u*a*v+n*f*v)*O,this}scale(e){const n=this.elements,a=e.x,r=e.y,c=e.z;return n[0]*=a,n[4]*=r,n[8]*=c,n[1]*=a,n[5]*=r,n[9]*=c,n[2]*=a,n[6]*=r,n[10]*=c,n[3]*=a,n[7]*=r,n[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],a=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,a,r))}makeTranslation(e,n,a){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,a,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),a=Math.sin(e);return this.set(1,0,0,0,0,n,-a,0,0,a,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,0,a,0,0,1,0,0,-a,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),a=Math.sin(e);return this.set(n,-a,0,0,a,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const a=Math.cos(n),r=Math.sin(n),c=1-a,u=e.x,f=e.y,p=e.z,d=c*u,_=c*f;return this.set(d*u+a,d*f-r*p,d*p+r*f,0,d*f+r*p,_*f+a,_*p-r*u,0,d*p-r*f,_*p+r*u,c*p*p+a,0,0,0,0,1),this}makeScale(e,n,a){return this.set(e,0,0,0,0,n,0,0,0,0,a,0,0,0,0,1),this}makeShear(e,n,a,r,c,u){return this.set(1,a,c,0,e,1,u,0,n,r,1,0,0,0,0,1),this}compose(e,n,a){const r=this.elements,c=n._x,u=n._y,f=n._z,p=n._w,d=c+c,_=u+u,g=f+f,v=c*d,x=c*_,b=c*g,T=u*_,M=u*g,y=f*g,U=p*d,N=p*_,D=p*g,P=a.x,F=a.y,O=a.z;return r[0]=(1-(T+y))*P,r[1]=(x+D)*P,r[2]=(b-N)*P,r[3]=0,r[4]=(x-D)*F,r[5]=(1-(v+y))*F,r[6]=(M+U)*F,r[7]=0,r[8]=(b+N)*O,r[9]=(M-U)*O,r[10]=(1-(v+T))*O,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,a){const r=this.elements;if(e.x=r[12],e.y=r[13],e.z=r[14],this.determinant()===0)return a.set(1,1,1),n.identity(),this;let c=zr.set(r[0],r[1],r[2]).length();const u=zr.set(r[4],r[5],r[6]).length(),f=zr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(c=-c),Oi.copy(this);const d=1/c,_=1/u,g=1/f;return Oi.elements[0]*=d,Oi.elements[1]*=d,Oi.elements[2]*=d,Oi.elements[4]*=_,Oi.elements[5]*=_,Oi.elements[6]*=_,Oi.elements[8]*=g,Oi.elements[9]*=g,Oi.elements[10]*=g,n.setFromRotationMatrix(Oi),a.x=c,a.y=u,a.z=f,this}makePerspective(e,n,a,r,c,u,f=Zi,p=!1){const d=this.elements,_=2*c/(n-e),g=2*c/(a-r),v=(n+e)/(n-e),x=(a+r)/(a-r);let b,T;if(p)b=c/(u-c),T=u*c/(u-c);else if(f===Zi)b=-(u+c)/(u-c),T=-2*u*c/(u-c);else if(f===Uu)b=-u/(u-c),T=-u*c/(u-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return d[0]=_,d[4]=0,d[8]=v,d[12]=0,d[1]=0,d[5]=g,d[9]=x,d[13]=0,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,n,a,r,c,u,f=Zi,p=!1){const d=this.elements,_=2/(n-e),g=2/(a-r),v=-(n+e)/(n-e),x=-(a+r)/(a-r);let b,T;if(p)b=1/(u-c),T=u/(u-c);else if(f===Zi)b=-2/(u-c),T=-(u+c)/(u-c);else if(f===Uu)b=-1/(u-c),T=-c/(u-c);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return d[0]=_,d[4]=0,d[8]=0,d[12]=v,d[1]=0,d[5]=g,d[9]=0,d[13]=x,d[2]=0,d[6]=0,d[10]=b,d[14]=T,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const n=this.elements,a=e.elements;for(let r=0;r<16;r++)if(n[r]!==a[r])return!1;return!0}fromArray(e,n=0){for(let a=0;a<16;a++)this.elements[a]=e[a+n];return this}toArray(e=[],n=0){const a=this.elements;return e[n]=a[0],e[n+1]=a[1],e[n+2]=a[2],e[n+3]=a[3],e[n+4]=a[4],e[n+5]=a[5],e[n+6]=a[6],e[n+7]=a[7],e[n+8]=a[8],e[n+9]=a[9],e[n+10]=a[10],e[n+11]=a[11],e[n+12]=a[12],e[n+13]=a[13],e[n+14]=a[14],e[n+15]=a[15],e}}const zr=new Z,Oi=new vt,Nb=new Z(0,0,0),Ub=new Z(1,1,1),fs=new Z,Qc=new Z,ci=new Z,lv=new vt,cv=new xs;class ea{constructor(e=0,n=0,a=0,r=ea.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=a,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,a,r=this._order){return this._x=e,this._y=n,this._z=a,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,a=!0){const r=e.elements,c=r[0],u=r[4],f=r[8],p=r[1],d=r[5],_=r[9],g=r[2],v=r[6],x=r[10];switch(n){case"XYZ":this._y=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-_,x),this._z=Math.atan2(-u,c)):(this._x=Math.atan2(v,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(f,x),this._z=Math.atan2(p,d)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Et(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-g,x),this._z=Math.atan2(-u,d)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Et(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-u,d));break;case"YZX":this._z=Math.asin(Et(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-_,d),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(f,x));break;case"XZY":this._z=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(v,d),this._y=Math.atan2(f,c)):(this._x=Math.atan2(-_,x),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,a===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,a){return lv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lv,n,a)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return cv.setFromEuler(this),this.setFromQuaternion(cv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ea.DEFAULT_ORDER="XYZ";class zx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lb=0;const uv=new Z,Hr=new xs,Ea=new vt,Jc=new Z,pl=new Z,Ob=new Z,Ib=new xs,fv=new Z(1,0,0),hv=new Z(0,1,0),dv=new Z(0,0,1),pv={type:"added"},Pb={type:"removed"},Gr={type:"childadded",child:null},cd={type:"childremoved",child:null};class sn extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const e=new Z,n=new ea,a=new xs,r=new Z(1,1,1);function c(){a.setFromEuler(n,!1)}function u(){n.setFromQuaternion(a,void 0,!1)}n._onChange(c),a._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:a},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new _t}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Hr.setFromAxisAngle(e,n),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,n){return Hr.setFromAxisAngle(e,n),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(fv,e)}rotateY(e){return this.rotateOnAxis(hv,e)}rotateZ(e){return this.rotateOnAxis(dv,e)}translateOnAxis(e,n){return uv.copy(e).applyQuaternion(this.quaternion),this.position.add(uv.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(fv,e)}translateY(e){return this.translateOnAxis(hv,e)}translateZ(e){return this.translateOnAxis(dv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ea.copy(this.matrixWorld).invert())}lookAt(e,n,a){e.isVector3?Jc.copy(e):Jc.set(e,n,a);const r=this.parent;this.updateWorldMatrix(!0,!1),pl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ea.lookAt(pl,Jc,this.up):Ea.lookAt(Jc,pl,this.up),this.quaternion.setFromRotationMatrix(Ea),r&&(Ea.extractRotation(r.matrixWorld),Hr.setFromRotationMatrix(Ea),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pv),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.remove(arguments[a]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Pb),cd.child=e,this.dispatchEvent(cd),cd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ea.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ea.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ea),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pv),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let a=0,r=this.children.length;a<r;a++){const u=this.children[a].getObjectByProperty(e,n);if(u!==void 0)return u}}getObjectsByProperty(e,n,a=[]){this[e]===n&&a.push(this);const r=this.children;for(let c=0,u=r.length;c<u;c++)r[c].getObjectsByProperty(e,n,a);return a}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,e,Ob),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pl,Ib,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateMatrixWorld(e)}updateWorldMatrix(e,n){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let c=0,u=r.length;c<u;c++)r[c].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",a={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},a.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(f=>({...f})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function c(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=c(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let d=0,_=p.length;d<_;d++){const g=p[d];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,d=this.material.length;p<d;p++)f.push(c(e.materials,this.material[p]));r.material=f}else r.material=c(e.materials,this.material);if(this.children.length>0){r.children=[];for(let f=0;f<this.children.length;f++)r.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];r.animations.push(c(e.animations,p))}}if(n){const f=u(e.geometries),p=u(e.materials),d=u(e.textures),_=u(e.images),g=u(e.shapes),v=u(e.skeletons),x=u(e.animations),b=u(e.nodes);f.length>0&&(a.geometries=f),p.length>0&&(a.materials=p),d.length>0&&(a.textures=d),_.length>0&&(a.images=_),g.length>0&&(a.shapes=g),v.length>0&&(a.skeletons=v),x.length>0&&(a.animations=x),b.length>0&&(a.nodes=b)}return a.object=r,a;function u(f){const p=[];for(const d in f){const _=f[d];delete _.metadata,p.push(_)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let a=0;a<e.children.length;a++){const r=e.children[a];this.add(r.clone())}return this}}sn.DEFAULT_UP=new Z(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ii=new Z,Ta=new Z,ud=new Z,Aa=new Z,Vr=new Z,kr=new Z,mv=new Z,fd=new Z,hd=new Z,dd=new Z,pd=new tn,md=new tn,gd=new tn;class Ei{constructor(e=new Z,n=new Z,a=new Z){this.a=e,this.b=n,this.c=a}static getNormal(e,n,a,r){r.subVectors(a,n),Ii.subVectors(e,n),r.cross(Ii);const c=r.lengthSq();return c>0?r.multiplyScalar(1/Math.sqrt(c)):r.set(0,0,0)}static getBarycoord(e,n,a,r,c){Ii.subVectors(r,n),Ta.subVectors(a,n),ud.subVectors(e,n);const u=Ii.dot(Ii),f=Ii.dot(Ta),p=Ii.dot(ud),d=Ta.dot(Ta),_=Ta.dot(ud),g=u*d-f*f;if(g===0)return c.set(0,0,0),null;const v=1/g,x=(d*p-f*_)*v,b=(u*_-f*p)*v;return c.set(1-x-b,b,x)}static containsPoint(e,n,a,r){return this.getBarycoord(e,n,a,r,Aa)===null?!1:Aa.x>=0&&Aa.y>=0&&Aa.x+Aa.y<=1}static getInterpolation(e,n,a,r,c,u,f,p){return this.getBarycoord(e,n,a,r,Aa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,Aa.x),p.addScaledVector(u,Aa.y),p.addScaledVector(f,Aa.z),p)}static getInterpolatedAttribute(e,n,a,r,c,u){return pd.setScalar(0),md.setScalar(0),gd.setScalar(0),pd.fromBufferAttribute(e,n),md.fromBufferAttribute(e,a),gd.fromBufferAttribute(e,r),u.setScalar(0),u.addScaledVector(pd,c.x),u.addScaledVector(md,c.y),u.addScaledVector(gd,c.z),u}static isFrontFacing(e,n,a,r){return Ii.subVectors(a,n),Ta.subVectors(e,n),Ii.cross(Ta).dot(r)<0}set(e,n,a){return this.a.copy(e),this.b.copy(n),this.c.copy(a),this}setFromPointsAndIndices(e,n,a,r){return this.a.copy(e[n]),this.b.copy(e[a]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,a,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,a),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ii.subVectors(this.c,this.b),Ta.subVectors(this.a,this.b),Ii.cross(Ta).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ei.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Ei.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,a,r,c){return Ei.getInterpolation(e,this.a,this.b,this.c,n,a,r,c)}containsPoint(e){return Ei.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ei.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const a=this.a,r=this.b,c=this.c;let u,f;Vr.subVectors(r,a),kr.subVectors(c,a),fd.subVectors(e,a);const p=Vr.dot(fd),d=kr.dot(fd);if(p<=0&&d<=0)return n.copy(a);hd.subVectors(e,r);const _=Vr.dot(hd),g=kr.dot(hd);if(_>=0&&g<=_)return n.copy(r);const v=p*g-_*d;if(v<=0&&p>=0&&_<=0)return u=p/(p-_),n.copy(a).addScaledVector(Vr,u);dd.subVectors(e,c);const x=Vr.dot(dd),b=kr.dot(dd);if(b>=0&&x<=b)return n.copy(c);const T=x*d-p*b;if(T<=0&&d>=0&&b<=0)return f=d/(d-b),n.copy(a).addScaledVector(kr,f);const M=_*b-x*g;if(M<=0&&g-_>=0&&x-b>=0)return mv.subVectors(c,r),f=(g-_)/(g-_+(x-b)),n.copy(r).addScaledVector(mv,f);const y=1/(M+T+v);return u=T*y,f=v*y,n.copy(a).addScaledVector(Vr,u).addScaledVector(kr,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},$c={h:0,s:0,l:0};function _d(o,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?o+(e-o)*6*n:n<1/2?e:n<2/3?o+(e-o)*6*(2/3-n):o}class ht{constructor(e,n,a){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,a)}set(e,n,a){if(n===void 0&&a===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,a);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=In){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,n),this}setRGB(e,n,a,r=wt.workingColorSpace){return this.r=e,this.g=n,this.b=a,wt.colorSpaceToWorking(this,r),this}setHSL(e,n,a,r=wt.workingColorSpace){if(e=Wp(e,1),n=Et(n,0,1),a=Et(a,0,1),n===0)this.r=this.g=this.b=a;else{const c=a<=.5?a*(1+n):a+n-a*n,u=2*a-c;this.r=_d(u,c,e+1/3),this.g=_d(u,c,e),this.b=_d(u,c,e-1/3)}return wt.colorSpaceToWorking(this,r),this}setStyle(e,n=In){function a(c){c!==void 0&&parseFloat(c)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const u=r[1],f=r[2];switch(u){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return a(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,n);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return a(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,n);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return a(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,n);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=r[1],u=c.length;if(u===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,n);if(u===6)return this.setHex(parseInt(c,16),n);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=In){const a=Hx[e.toLowerCase()];return a!==void 0?this.setHex(a,n):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Na(e.r),this.g=Na(e.g),this.b=Na(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=In){return wt.workingToColorSpace(zn.copy(this),e),Math.round(Et(zn.r*255,0,255))*65536+Math.round(Et(zn.g*255,0,255))*256+Math.round(Et(zn.b*255,0,255))}getHexString(e=In){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=wt.workingColorSpace){wt.workingToColorSpace(zn.copy(this),n);const a=zn.r,r=zn.g,c=zn.b,u=Math.max(a,r,c),f=Math.min(a,r,c);let p,d;const _=(f+u)/2;if(f===u)p=0,d=0;else{const g=u-f;switch(d=_<=.5?g/(u+f):g/(2-u-f),u){case a:p=(r-c)/g+(r<c?6:0);break;case r:p=(c-a)/g+2;break;case c:p=(a-r)/g+4;break}p/=6}return e.h=p,e.s=d,e.l=_,e}getRGB(e,n=wt.workingColorSpace){return wt.workingToColorSpace(zn.copy(this),n),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=In){wt.workingToColorSpace(zn.copy(this),e);const n=zn.r,a=zn.g,r=zn.b;return e!==In?`color(${e} ${n.toFixed(3)} ${a.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(a*255)},${Math.round(r*255)})`}offsetHSL(e,n,a){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+n,hs.l+a)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,a){return this.r=e.r+(n.r-e.r)*a,this.g=e.g+(n.g-e.g)*a,this.b=e.b+(n.b-e.b)*a,this}lerpHSL(e,n){this.getHSL(hs),e.getHSL($c);const a=Tl(hs.h,$c.h,n),r=Tl(hs.s,$c.s,n),c=Tl(hs.l,$c.l,n);return this.setHSL(a,r,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,a=this.g,r=this.b,c=e.elements;return this.r=c[0]*n+c[3]*a+c[6]*r,this.g=c[1]*n+c[4]*a+c[7]*r,this.b=c[2]*n+c[5]*a+c[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new ht;ht.NAMES=Hx;let Bb=0;class Ji extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bb++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=Jr,this.side=Ua,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bd,this.blendDst=Fd,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ht(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const a=e[n];if(a===void 0){$e(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){$e(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(a):r&&r.isVector3&&a&&a.isVector3?r.copy(a):this[n]=a}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const a={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.color&&this.color.isColor&&(a.color=this.color.getHex()),this.roughness!==void 0&&(a.roughness=this.roughness),this.metalness!==void 0&&(a.metalness=this.metalness),this.sheen!==void 0&&(a.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(a.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(a.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(a.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(a.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(a.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(a.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(a.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(a.shininess=this.shininess),this.clearcoat!==void 0&&(a.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(a.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(a.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(a.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(a.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,a.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(a.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(a.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(a.dispersion=this.dispersion),this.iridescence!==void 0&&(a.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(a.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(a.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(a.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(a.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(a.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(a.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(a.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(a.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(a.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(a.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(a.lightMap=this.lightMap.toJSON(e).uuid,a.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(a.aoMap=this.aoMap.toJSON(e).uuid,a.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(a.bumpMap=this.bumpMap.toJSON(e).uuid,a.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(a.normalMap=this.normalMap.toJSON(e).uuid,a.normalMapType=this.normalMapType,a.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(a.displacementMap=this.displacementMap.toJSON(e).uuid,a.displacementScale=this.displacementScale,a.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(a.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(a.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(a.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(a.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(a.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(a.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(a.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(a.combine=this.combine)),this.envMapRotation!==void 0&&(a.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(a.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(a.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(a.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(a.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(a.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(a.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(a.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(a.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(a.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(a.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(a.size=this.size),this.shadowSide!==null&&(a.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(a.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(a.blending=this.blending),this.side!==Ua&&(a.side=this.side),this.vertexColors===!0&&(a.vertexColors=!0),this.opacity<1&&(a.opacity=this.opacity),this.transparent===!0&&(a.transparent=!0),this.blendSrc!==Bd&&(a.blendSrc=this.blendSrc),this.blendDst!==Fd&&(a.blendDst=this.blendDst),this.blendEquation!==qs&&(a.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(a.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(a.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(a.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(a.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(a.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(a.depthFunc=this.depthFunc),this.depthTest===!1&&(a.depthTest=this.depthTest),this.depthWrite===!1&&(a.depthWrite=this.depthWrite),this.colorWrite===!1&&(a.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(a.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==tv&&(a.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(a.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(a.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Or&&(a.stencilFail=this.stencilFail),this.stencilZFail!==Or&&(a.stencilZFail=this.stencilZFail),this.stencilZPass!==Or&&(a.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(a.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(a.rotation=this.rotation),this.polygonOffset===!0&&(a.polygonOffset=!0),this.polygonOffsetFactor!==0&&(a.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(a.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(a.linewidth=this.linewidth),this.dashSize!==void 0&&(a.dashSize=this.dashSize),this.gapSize!==void 0&&(a.gapSize=this.gapSize),this.scale!==void 0&&(a.scale=this.scale),this.dithering===!0&&(a.dithering=!0),this.alphaTest>0&&(a.alphaTest=this.alphaTest),this.alphaHash===!0&&(a.alphaHash=!0),this.alphaToCoverage===!0&&(a.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(a.premultipliedAlpha=!0),this.forceSinglePass===!0&&(a.forceSinglePass=!0),this.allowOverride===!1&&(a.allowOverride=!1),this.wireframe===!0&&(a.wireframe=!0),this.wireframeLinewidth>1&&(a.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(a.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(a.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(a.flatShading=!0),this.visible===!1&&(a.visible=!1),this.toneMapped===!1&&(a.toneMapped=!1),this.fog===!1&&(a.fog=!1),Object.keys(this.userData).length>0&&(a.userData=this.userData);function r(c){const u=[];for(const f in c){const p=c[f];delete p.metadata,u.push(p)}return u}if(n){const c=r(e.textures),u=r(e.images);c.length>0&&(a.textures=c),u.length>0&&(a.images=u)}return a}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let a=null;if(n!==null){const r=n.length;a=new Array(r);for(let c=0;c!==r;++c)a[c]=n[c].clone()}return this.clippingPlanes=a,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Zs extends Ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=xx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mn=new Z,eu=new Dt;let Fb=0;class Xn{constructor(e,n,a=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fb++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=a,this.usage=Rp,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,a){e*=this.itemSize,a*=n.itemSize;for(let r=0,c=this.itemSize;r<c;r++)this.array[e+r]=n.array[a+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,a=this.count;n<a;n++)eu.fromBufferAttribute(this,n),eu.applyMatrix3(e),this.setXY(n,eu.x,eu.y);else if(this.itemSize===3)for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix3(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyMatrix4(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.applyNormalMatrix(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)mn.fromBufferAttribute(this,n),mn.transformDirection(e),this.setXYZ(n,mn.x,mn.y,mn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let a=this.array[e*this.itemSize+n];return this.normalized&&(a=Bi(a,this.array)),a}setComponent(e,n,a){return this.normalized&&(a=Wt(a,this.array)),this.array[e*this.itemSize+n]=a,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Bi(n,this.array)),n}setX(e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Bi(n,this.array)),n}setY(e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Bi(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Bi(n,this.array)),n}setW(e,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,a){return e*=this.itemSize,this.normalized&&(n=Wt(n,this.array),a=Wt(a,this.array)),this.array[e+0]=n,this.array[e+1]=a,this}setXYZ(e,n,a,r){return e*=this.itemSize,this.normalized&&(n=Wt(n,this.array),a=Wt(a,this.array),r=Wt(r,this.array)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=r,this}setXYZW(e,n,a,r,c){return e*=this.itemSize,this.normalized&&(n=Wt(n,this.array),a=Wt(a,this.array),r=Wt(r,this.array),c=Wt(c,this.array)),this.array[e+0]=n,this.array[e+1]=a,this.array[e+2]=r,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rp&&(e.usage=this.usage),e}}class Gx extends Xn{constructor(e,n,a){super(new Uint16Array(e),n,a)}}class Vx extends Xn{constructor(e,n,a){super(new Uint32Array(e),n,a)}}class Wn extends Xn{constructor(e,n,a){super(new Float32Array(e),n,a)}}let zb=0;const Mi=new vt,vd=new sn,Xr=new Z,ui=new Ia,ml=new Ia,bn=new Z;class ti extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:zb++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bx(e)?Vx:Gx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,a=0){this.groups.push({start:e,count:n,materialIndex:a})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const a=this.attributes.normal;if(a!==void 0){const c=new _t().getNormalMatrix(e);a.applyNormalMatrix(c),a.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mi.makeRotationFromQuaternion(e),this.applyMatrix4(Mi),this}rotateX(e){return Mi.makeRotationX(e),this.applyMatrix4(Mi),this}rotateY(e){return Mi.makeRotationY(e),this.applyMatrix4(Mi),this}rotateZ(e){return Mi.makeRotationZ(e),this.applyMatrix4(Mi),this}translate(e,n,a){return Mi.makeTranslation(e,n,a),this.applyMatrix4(Mi),this}scale(e,n,a){return Mi.makeScale(e,n,a),this.applyMatrix4(Mi),this}lookAt(e){return vd.lookAt(e),vd.updateMatrix(),this.applyMatrix4(vd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const a=[];for(let r=0,c=e.length;r<c;r++){const u=e[r];a.push(u.x,u.y,u.z||0)}this.setAttribute("position",new Wn(a,3))}else{const a=Math.min(e.length,n.count);for(let r=0;r<a;r++){const c=e[r];n.setXYZ(r,c.x,c.y,c.z||0)}e.length>n.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ia);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let a=0,r=n.length;a<r;a++){const c=n[a];ui.setFromBufferAttribute(c),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new na);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(e){const a=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),n)for(let c=0,u=n.length;c<u;c++){const f=n[c];ml.setFromBufferAttribute(f),this.morphTargetsRelative?(bn.addVectors(ui.min,ml.min),ui.expandByPoint(bn),bn.addVectors(ui.max,ml.max),ui.expandByPoint(bn)):(ui.expandByPoint(ml.min),ui.expandByPoint(ml.max))}ui.getCenter(a);let r=0;for(let c=0,u=e.count;c<u;c++)bn.fromBufferAttribute(e,c),r=Math.max(r,a.distanceToSquared(bn));if(n)for(let c=0,u=n.length;c<u;c++){const f=n[c],p=this.morphTargetsRelative;for(let d=0,_=f.count;d<_;d++)bn.fromBufferAttribute(f,d),p&&(Xr.fromBufferAttribute(e,d),bn.add(Xr)),r=Math.max(r,a.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const a=n.position,r=n.normal,c=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*a.count),4));const u=this.getAttribute("tangent"),f=[],p=[];for(let W=0;W<a.count;W++)f[W]=new Z,p[W]=new Z;const d=new Z,_=new Z,g=new Z,v=new Dt,x=new Dt,b=new Dt,T=new Z,M=new Z;function y(W,A,w){d.fromBufferAttribute(a,W),_.fromBufferAttribute(a,A),g.fromBufferAttribute(a,w),v.fromBufferAttribute(c,W),x.fromBufferAttribute(c,A),b.fromBufferAttribute(c,w),_.sub(d),g.sub(d),x.sub(v),b.sub(v);const V=1/(x.x*b.y-b.x*x.y);isFinite(V)&&(T.copy(_).multiplyScalar(b.y).addScaledVector(g,-x.y).multiplyScalar(V),M.copy(g).multiplyScalar(x.x).addScaledVector(_,-b.x).multiplyScalar(V),f[W].add(T),f[A].add(T),f[w].add(T),p[W].add(M),p[A].add(M),p[w].add(M))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let W=0,A=U.length;W<A;++W){const w=U[W],V=w.start,Q=w.count;for(let J=V,ue=V+Q;J<ue;J+=3)y(e.getX(J+0),e.getX(J+1),e.getX(J+2))}const N=new Z,D=new Z,P=new Z,F=new Z;function O(W){P.fromBufferAttribute(r,W),F.copy(P);const A=f[W];N.copy(A),N.sub(P.multiplyScalar(P.dot(A))).normalize(),D.crossVectors(F,A);const V=D.dot(p[W])<0?-1:1;u.setXYZW(W,N.x,N.y,N.z,V)}for(let W=0,A=U.length;W<A;++W){const w=U[W],V=w.start,Q=w.count;for(let J=V,ue=V+Q;J<ue;J+=3)O(e.getX(J+0)),O(e.getX(J+1)),O(e.getX(J+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let a=this.getAttribute("normal");if(a===void 0)a=new Xn(new Float32Array(n.count*3),3),this.setAttribute("normal",a);else for(let v=0,x=a.count;v<x;v++)a.setXYZ(v,0,0,0);const r=new Z,c=new Z,u=new Z,f=new Z,p=new Z,d=new Z,_=new Z,g=new Z;if(e)for(let v=0,x=e.count;v<x;v+=3){const b=e.getX(v+0),T=e.getX(v+1),M=e.getX(v+2);r.fromBufferAttribute(n,b),c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),_.subVectors(u,c),g.subVectors(r,c),_.cross(g),f.fromBufferAttribute(a,b),p.fromBufferAttribute(a,T),d.fromBufferAttribute(a,M),f.add(_),p.add(_),d.add(_),a.setXYZ(b,f.x,f.y,f.z),a.setXYZ(T,p.x,p.y,p.z),a.setXYZ(M,d.x,d.y,d.z)}else for(let v=0,x=n.count;v<x;v+=3)r.fromBufferAttribute(n,v+0),c.fromBufferAttribute(n,v+1),u.fromBufferAttribute(n,v+2),_.subVectors(u,c),g.subVectors(r,c),_.cross(g),a.setXYZ(v+0,_.x,_.y,_.z),a.setXYZ(v+1,_.x,_.y,_.z),a.setXYZ(v+2,_.x,_.y,_.z);this.normalizeNormals(),a.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,a=e.count;n<a;n++)bn.fromBufferAttribute(e,n),bn.normalize(),e.setXYZ(n,bn.x,bn.y,bn.z)}toNonIndexed(){function e(f,p){const d=f.array,_=f.itemSize,g=f.normalized,v=new d.constructor(p.length*_);let x=0,b=0;for(let T=0,M=p.length;T<M;T++){f.isInterleavedBufferAttribute?x=p[T]*f.data.stride+f.offset:x=p[T]*_;for(let y=0;y<_;y++)v[b++]=d[x++]}return new Xn(v,_,g)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ti,a=this.index.array,r=this.attributes;for(const f in r){const p=r[f],d=e(p,a);n.setAttribute(f,d)}const c=this.morphAttributes;for(const f in c){const p=[],d=c[f];for(let _=0,g=d.length;_<g;_++){const v=d[_],x=e(v,a);p.push(x)}n.morphAttributes[f]=p}n.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,p=u.length;f<p;f++){const d=u[f];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const d in p)p[d]!==void 0&&(e[d]=p[d]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const a=this.attributes;for(const p in a){const d=a[p];e.data.attributes[p]=d.toJSON(e.data)}const r={};let c=!1;for(const p in this.morphAttributes){const d=this.morphAttributes[p],_=[];for(let g=0,v=d.length;g<v;g++){const x=d[g];_.push(x.toJSON(e.data))}_.length>0&&(r[p]=_,c=!0)}c&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const a=e.index;a!==null&&this.setIndex(a.clone());const r=e.attributes;for(const d in r){const _=r[d];this.setAttribute(d,_.clone(n))}const c=e.morphAttributes;for(const d in c){const _=[],g=c[d];for(let v=0,x=g.length;v<x;v++)_.push(g[v].clone(n));this.morphAttributes[d]=_}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let d=0,_=u.length;d<_;d++){const g=u[d];this.addGroup(g.start,g.count,g.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gv=new vt,Hs=new Bu,tu=new na,_v=new Z,nu=new Z,iu=new Z,au=new Z,xd=new Z,su=new Z,vv=new Z,ru=new Z;class Yn extends sn{constructor(e=new ti,n=new Zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const r=n[a[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=r.length;c<u;c++){const f=r[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}getVertexPosition(e,n){const a=this.geometry,r=a.attributes.position,c=a.morphAttributes.position,u=a.morphTargetsRelative;n.fromBufferAttribute(r,e);const f=this.morphTargetInfluences;if(c&&f){su.set(0,0,0);for(let p=0,d=c.length;p<d;p++){const _=f[p],g=c[p];_!==0&&(xd.fromBufferAttribute(g,e),u?su.addScaledVector(xd,_):su.addScaledVector(xd.sub(n),_))}n.add(su)}return n}raycast(e,n){const a=this.geometry,r=this.material,c=this.matrixWorld;r!==void 0&&(a.boundingSphere===null&&a.computeBoundingSphere(),tu.copy(a.boundingSphere),tu.applyMatrix4(c),Hs.copy(e.ray).recast(e.near),!(tu.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(tu,_v)===null||Hs.origin.distanceToSquared(_v)>(e.far-e.near)**2))&&(gv.copy(c).invert(),Hs.copy(e.ray).applyMatrix4(gv),!(a.boundingBox!==null&&Hs.intersectsBox(a.boundingBox)===!1)&&this._computeIntersections(e,n,Hs)))}_computeIntersections(e,n,a){let r;const c=this.geometry,u=this.material,f=c.index,p=c.attributes.position,d=c.attributes.uv,_=c.attributes.uv1,g=c.attributes.normal,v=c.groups,x=c.drawRange;if(f!==null)if(Array.isArray(u))for(let b=0,T=v.length;b<T;b++){const M=v[b],y=u[M.materialIndex],U=Math.max(M.start,x.start),N=Math.min(f.count,Math.min(M.start+M.count,x.start+x.count));for(let D=U,P=N;D<P;D+=3){const F=f.getX(D),O=f.getX(D+1),W=f.getX(D+2);r=ou(this,y,e,a,d,_,g,F,O,W),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=M.materialIndex,n.push(r))}}else{const b=Math.max(0,x.start),T=Math.min(f.count,x.start+x.count);for(let M=b,y=T;M<y;M+=3){const U=f.getX(M),N=f.getX(M+1),D=f.getX(M+2);r=ou(this,u,e,a,d,_,g,U,N,D),r&&(r.faceIndex=Math.floor(M/3),n.push(r))}}else if(p!==void 0)if(Array.isArray(u))for(let b=0,T=v.length;b<T;b++){const M=v[b],y=u[M.materialIndex],U=Math.max(M.start,x.start),N=Math.min(p.count,Math.min(M.start+M.count,x.start+x.count));for(let D=U,P=N;D<P;D+=3){const F=D,O=D+1,W=D+2;r=ou(this,y,e,a,d,_,g,F,O,W),r&&(r.faceIndex=Math.floor(D/3),r.face.materialIndex=M.materialIndex,n.push(r))}}else{const b=Math.max(0,x.start),T=Math.min(p.count,x.start+x.count);for(let M=b,y=T;M<y;M+=3){const U=M,N=M+1,D=M+2;r=ou(this,u,e,a,d,_,g,U,N,D),r&&(r.faceIndex=Math.floor(M/3),n.push(r))}}}}function Hb(o,e,n,a,r,c,u,f){let p;if(e.side===ei?p=a.intersectTriangle(u,c,r,!0,f):p=a.intersectTriangle(r,c,u,e.side===Ua,f),p===null)return null;ru.copy(f),ru.applyMatrix4(o.matrixWorld);const d=n.ray.origin.distanceTo(ru);return d<n.near||d>n.far?null:{distance:d,point:ru.clone(),object:o}}function ou(o,e,n,a,r,c,u,f,p,d){o.getVertexPosition(f,nu),o.getVertexPosition(p,iu),o.getVertexPosition(d,au);const _=Hb(o,e,n,a,nu,iu,au,vv);if(_){const g=new Z;Ei.getBarycoord(vv,nu,iu,au,g),r&&(_.uv=Ei.getInterpolatedAttribute(r,f,p,d,g,new Dt)),c&&(_.uv1=Ei.getInterpolatedAttribute(c,f,p,d,g,new Dt)),u&&(_.normal=Ei.getInterpolatedAttribute(u,f,p,d,g,new Z),_.normal.dot(a.direction)>0&&_.normal.multiplyScalar(-1));const v={a:f,b:p,c:d,normal:new Z,materialIndex:0};Ei.getNormal(nu,iu,au,v.normal),_.face=v,_.barycoord=g}return _}class Qs extends ti{constructor(e=1,n=1,a=1,r=1,c=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:a,widthSegments:r,heightSegments:c,depthSegments:u};const f=this;r=Math.floor(r),c=Math.floor(c),u=Math.floor(u);const p=[],d=[],_=[],g=[];let v=0,x=0;b("z","y","x",-1,-1,a,n,e,u,c,0),b("z","y","x",1,-1,a,n,-e,u,c,1),b("x","z","y",1,1,e,a,n,r,u,2),b("x","z","y",1,-1,e,a,-n,r,u,3),b("x","y","z",1,-1,e,n,a,r,c,4),b("x","y","z",-1,-1,e,n,-a,r,c,5),this.setIndex(p),this.setAttribute("position",new Wn(d,3)),this.setAttribute("normal",new Wn(_,3)),this.setAttribute("uv",new Wn(g,2));function b(T,M,y,U,N,D,P,F,O,W,A){const w=D/O,V=P/W,Q=D/2,J=P/2,ue=F/2,ce=O+1,B=W+1;let H=0,ie=0;const Me=new Z;for(let ye=0;ye<B;ye++){const I=ye*V-J;for(let ne=0;ne<ce;ne++){const ge=ne*w-Q;Me[T]=ge*U,Me[M]=I*N,Me[y]=ue,d.push(Me.x,Me.y,Me.z),Me[T]=0,Me[M]=0,Me[y]=F>0?1:-1,_.push(Me.x,Me.y,Me.z),g.push(ne/O),g.push(1-ye/W),H+=1}}for(let ye=0;ye<W;ye++)for(let I=0;I<O;I++){const ne=v+I+ce*ye,ge=v+I+ce*(ye+1),Ce=v+(I+1)+ce*(ye+1),He=v+(I+1)+ce*ye;p.push(ne,ge,He),p.push(ge,Ce,He),ie+=6}f.addGroup(x,ie,A),x+=ie,v+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function lo(o){const e={};for(const n in o){e[n]={};for(const a in o[n]){const r=o[n][a];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][a]=null):e[n][a]=r.clone():Array.isArray(r)?e[n][a]=r.slice():e[n][a]=r}}return e}function Vn(o){const e={};for(let n=0;n<o.length;n++){const a=lo(o[n]);for(const r in a)e[r]=a[r]}return e}function Gb(o){const e=[];for(let n=0;n<o.length;n++)e.push(o[n].clone());return e}function kx(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}const Vb={clone:lo,merge:Vn};var kb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ta extends Ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kb,this.fragmentShader=Xb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=lo(e.uniforms),this.uniformsGroups=Gb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const u=this.uniforms[r].value;u&&u.isTexture?n.uniforms[r]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?n.uniforms[r]={type:"c",value:u.getHex()}:u&&u.isVector2?n.uniforms[r]={type:"v2",value:u.toArray()}:u&&u.isVector3?n.uniforms[r]={type:"v3",value:u.toArray()}:u&&u.isVector4?n.uniforms[r]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?n.uniforms[r]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?n.uniforms[r]={type:"m4",value:u.toArray()}:n.uniforms[r]={value:u}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const a={};for(const r in this.extensions)this.extensions[r]===!0&&(a[r]=!0);return Object.keys(a).length>0&&(n.extensions=a),n}}class Xx extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ds=new Z,xv=new Dt,yv=new Dt;class kn extends Xx{constructor(e=50,n=1,a=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=a,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=oo*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oo*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,a){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,n){return this.getViewBounds(e,xv,yv),n.subVectors(yv,xv)}setViewOffset(e,n,a,r,c,u){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=r,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan($r*.5*this.fov)/this.zoom,a=2*n,r=this.aspect*a,c=-.5*r;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,d=u.fullHeight;c+=u.offsetX*r/p,n-=u.offsetY*a/d,r*=u.width/p,a*=u.height/d}const f=this.filmOffset;f!==0&&(c+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+r,n,n-a,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Wr=-90,qr=1;class Wb extends sn{constructor(e,n,a){super(),this.type="CubeCamera",this.renderTarget=a,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new kn(Wr,qr,e,n);r.layers=this.layers,this.add(r);const c=new kn(Wr,qr,e,n);c.layers=this.layers,this.add(c);const u=new kn(Wr,qr,e,n);u.layers=this.layers,this.add(u);const f=new kn(Wr,qr,e,n);f.layers=this.layers,this.add(f);const p=new kn(Wr,qr,e,n);p.layers=this.layers,this.add(p);const d=new kn(Wr,qr,e,n);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[a,r,c,u,f,p]=n;for(const d of n)this.remove(d);if(e===Zi)a.up.set(0,1,0),a.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Uu)a.up.set(0,-1,0),a.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of n)this.add(d),d.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:a,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,u,f,p,d,_]=this.children,g=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),b=e.xr.enabled;e.xr.enabled=!1;const T=a.texture.generateMipmaps;a.texture.generateMipmaps=!1,e.setRenderTarget(a,0,r),e.render(n,c),e.setRenderTarget(a,1,r),e.render(n,u),e.setRenderTarget(a,2,r),e.render(n,f),e.setRenderTarget(a,3,r),e.render(n,p),e.setRenderTarget(a,4,r),e.render(n,d),a.texture.generateMipmaps=T,e.setRenderTarget(a,5,r),e.render(n,_),e.setRenderTarget(g,v,x),e.xr.enabled=b,a.texture.needsPMREMUpdate=!0}}class Wx extends En{constructor(e=[],n=Ks,a,r,c,u,f,p,d,_){super(e,n,a,r,c,u,f,p,d,_),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qx extends Qi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const a={width:e,height:e,depth:1},r=[a,a,a,a,a,a];this.texture=new Wx(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const a={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Qs(5,5,5),c=new ta({name:"CubemapFromEquirect",uniforms:lo(a.uniforms),vertexShader:a.vertexShader,fragmentShader:a.fragmentShader,side:ei,blending:Da});c.uniforms.tEquirect.value=n;const u=new Yn(r,c),f=n.minFilter;return n.minFilter===Ca&&(n.minFilter=xn),new Wb(1,10,this).update(e,u),n.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,n=!0,a=!0,r=!0){const c=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(n,a,r);e.setRenderTarget(c)}}class _s extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const qb={type:"move"};class yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const a of e.hand.values())this._getHandJoint(n,a)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,a){let r=null,c=null,u=null;const f=this._targetRay,p=this._grip,d=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(d&&e.hand){u=!0;for(const T of e.hand.values()){const M=n.getJointPose(T,a),y=this._getHandJoint(d,T);M!==null&&(y.matrix.fromArray(M.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=M.radius),y.visible=M!==null}const _=d.joints["index-finger-tip"],g=d.joints["thumb-tip"],v=_.position.distanceTo(g.position),x=.02,b=.005;d.inputState.pinching&&v>x+b?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&v<=x-b&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=n.getPose(e.gripSpace,a),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));f!==null&&(r=n.getPose(e.targetRaySpace,a),r===null&&c!==null&&(r=c),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(qb)))}return f!==null&&(f.visible=r!==null),p!==null&&(p.visible=c!==null),d!==null&&(d.visible=u!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const a=new _s;a.matrixAutoUpdate=!1,a.visible=!1,e.joints[n.jointName]=a,e.add(a)}return e.joints[n.jointName]}}class Yb extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class jb{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Rp,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,a){e*=this.stride,a*=n.stride;for(let r=0,c=this.stride;r<c;r++)this.array[e+r]=n.array[a+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),a=new this.constructor(n,this.stride);return a.setUsage(this.usage),a}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Gn=new Z;class Yp{constructor(e,n,a,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=a,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,a=this.data.count;n<a;n++)Gn.fromBufferAttribute(this,n),Gn.applyMatrix4(e),this.setXYZ(n,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let n=0,a=this.count;n<a;n++)Gn.fromBufferAttribute(this,n),Gn.applyNormalMatrix(e),this.setXYZ(n,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let n=0,a=this.count;n<a;n++)Gn.fromBufferAttribute(this,n),Gn.transformDirection(e),this.setXYZ(n,Gn.x,Gn.y,Gn.z);return this}getComponent(e,n){let a=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(a=Bi(a,this.array)),a}setComponent(e,n,a){return this.normalized&&(a=Wt(a,this.array)),this.data.array[e*this.data.stride+this.offset+n]=a,this}setX(e,n){return this.normalized&&(n=Wt(n,this.array)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=Wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=Wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=Wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=Bi(n,this.array)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=Bi(n,this.array)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=Bi(n,this.array)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=Bi(n,this.array)),n}setXY(e,n,a){return e=e*this.data.stride+this.offset,this.normalized&&(n=Wt(n,this.array),a=Wt(a,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this}setXYZ(e,n,a,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=Wt(n,this.array),a=Wt(a,this.array),r=Wt(r,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this.data.array[e+2]=r,this}setXYZW(e,n,a,r,c){return e=e*this.data.stride+this.offset,this.normalized&&(n=Wt(n,this.array),a=Wt(a,this.array),r=Wt(r,this.array),c=Wt(c,this.array)),this.data.array[e+0]=n,this.data.array[e+1]=a,this.data.array[e+2]=r,this.data.array[e+3]=c,this}clone(e){if(e===void 0){Lu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const r=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[r+c])}return new Xn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Yp(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Lu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let a=0;a<this.count;a++){const r=a*this.data.stride+this.offset;for(let c=0;c<this.itemSize;c++)n.push(this.data.array[r+c])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Sv=new Z,Mv=new tn,bv=new tn,Zb=new Z,Ev=new vt,lu=new Z,Sd=new na,Tv=new vt,Md=new Bu;class Kb extends Yn{constructor(e,n){super(e,n),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Q_,this.bindMatrix=new vt,this.bindMatrixInverse=new vt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ia),this.boundingBox.makeEmpty();const n=e.getAttribute("position");for(let a=0;a<n.count;a++)this.getVertexPosition(a,lu),this.boundingBox.expandByPoint(lu)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new na),this.boundingSphere.makeEmpty();const n=e.getAttribute("position");for(let a=0;a<n.count;a++)this.getVertexPosition(a,lu),this.boundingSphere.expandByPoint(lu)}copy(e,n){return super.copy(e,n),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,n){const a=this.material,r=this.matrixWorld;a!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sd.copy(this.boundingSphere),Sd.applyMatrix4(r),e.ray.intersectsSphere(Sd)!==!1&&(Tv.copy(r).invert(),Md.copy(e.ray).applyMatrix4(Tv),!(this.boundingBox!==null&&Md.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,n,Md)))}getVertexPosition(e,n){return super.getVertexPosition(e,n),this.applyBoneTransform(e,n),n}bind(e,n){this.skeleton=e,n===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),n=this.matrixWorld),this.bindMatrix.copy(n),this.bindMatrixInverse.copy(n).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new tn,n=this.geometry.attributes.skinWeight;for(let a=0,r=n.count;a<r;a++){e.fromBufferAttribute(n,a);const c=1/e.manhattanLength();c!==1/0?e.multiplyScalar(c):e.set(1,0,0,0),n.setXYZW(a,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Q_?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===YM?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,n){const a=this.skeleton,r=this.geometry;Mv.fromBufferAttribute(r.attributes.skinIndex,e),bv.fromBufferAttribute(r.attributes.skinWeight,e),Sv.copy(n).applyMatrix4(this.bindMatrix),n.set(0,0,0);for(let c=0;c<4;c++){const u=bv.getComponent(c);if(u!==0){const f=Mv.getComponent(c);Ev.multiplyMatrices(a.bones[f].matrixWorld,a.boneInverses[f]),n.addScaledVector(Zb.copy(Sv).applyMatrix4(Ev),u)}}return n.applyMatrix4(this.bindMatrixInverse)}}class Yx extends sn{constructor(){super(),this.isBone=!0,this.type="Bone"}}class jp extends En{constructor(e=null,n=1,a=1,r,c,u,f,p,d=vn,_=vn,g,v){super(null,u,f,p,d,_,r,c,g,v),this.isDataTexture=!0,this.image={data:e,width:n,height:a},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Av=new vt,Qb=new vt;class Zp{constructor(e=[],n=[]){this.uuid=Fi(),this.bones=e.slice(0),this.boneInverses=n,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,n=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),n.length===0)this.calculateInverses();else if(e.length!==n.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let a=0,r=this.bones.length;a<r;a++)this.boneInverses.push(new vt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,n=this.bones.length;e<n;e++){const a=new vt;this.bones[e]&&a.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(a)}}pose(){for(let e=0,n=this.bones.length;e<n;e++){const a=this.bones[e];a&&a.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,n=this.bones.length;e<n;e++){const a=this.bones[e];a&&(a.parent&&a.parent.isBone?(a.matrix.copy(a.parent.matrixWorld).invert(),a.matrix.multiply(a.matrixWorld)):a.matrix.copy(a.matrixWorld),a.matrix.decompose(a.position,a.quaternion,a.scale))}}update(){const e=this.bones,n=this.boneInverses,a=this.boneMatrices,r=this.boneTexture;for(let c=0,u=e.length;c<u;c++){const f=e[c]?e[c].matrixWorld:Qb;Av.multiplyMatrices(f,n[c]),Av.toArray(a,c*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new Zp(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const n=new Float32Array(e*e*4);n.set(this.boneMatrices);const a=new jp(n,e,e,Ai,Ti);return a.needsUpdate=!0,this.boneMatrices=n,this.boneTexture=a,this}getBoneByName(e){for(let n=0,a=this.bones.length;n<a;n++){const r=this.bones[n];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,n){this.uuid=e.uuid;for(let a=0,r=e.bones.length;a<r;a++){const c=e.bones[a];let u=n[c];u===void 0&&($e("Skeleton: No bone found with UUID:",c),u=new Yx),this.bones.push(u),this.boneInverses.push(new vt().fromArray(e.boneInverses[a]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const n=this.bones,a=this.boneInverses;for(let r=0,c=n.length;r<c;r++){const u=n[r];e.bones.push(u.uuid);const f=a[r];e.boneInverses.push(f.toArray())}return e}}class Cp extends Xn{constructor(e,n,a,r=1){super(e,n,a),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Yr=new vt,Rv=new vt,cu=[],Cv=new Ia,Jb=new vt,gl=new Yn,_l=new na;class $b extends Yn{constructor(e,n,a){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new Cp(new Float32Array(a*16),16),this.instanceColor=null,this.morphTexture=null,this.count=a,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<a;r++)this.setMatrixAt(r,Jb)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Ia),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Yr),Cv.copy(e.boundingBox).applyMatrix4(Yr),this.boundingBox.union(Cv)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new na),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let a=0;a<n;a++)this.getMatrixAt(a,Yr),_l.copy(e.boundingSphere).applyMatrix4(Yr),this.boundingSphere.union(_l)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const a=n.morphTargetInfluences,r=this.morphTexture.source.data.data,c=a.length+1,u=e*c+1;for(let f=0;f<a.length;f++)a[f]=r[u+f]}raycast(e,n){const a=this.matrixWorld,r=this.count;if(gl.geometry=this.geometry,gl.material=this.material,gl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_l.copy(this.boundingSphere),_l.applyMatrix4(a),e.ray.intersectsSphere(_l)!==!1))for(let c=0;c<r;c++){this.getMatrixAt(c,Yr),Rv.multiplyMatrices(a,Yr),gl.matrixWorld=Rv,gl.raycast(e,cu);for(let u=0,f=cu.length;u<f;u++){const p=cu[u];p.instanceId=c,p.object=this,n.push(p)}cu.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new Cp(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const a=n.morphTargetInfluences,r=a.length+1;this.morphTexture===null&&(this.morphTexture=new jp(new Float32Array(r*this.count),r,this.count,zp,Ti));const c=this.morphTexture.source.data.data;let u=0;for(let d=0;d<a.length;d++)u+=a[d];const f=this.geometry.morphTargetsRelative?1:1-u,p=r*e;c[p]=f,c.set(a,p+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const bd=new Z,eE=new Z,tE=new _t;class Ws{constructor(e=new Z(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,a,r){return this.normal.set(e,n,a),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,a){const r=bd.subVectors(a,n).cross(eE.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const a=e.delta(bd),r=this.normal.dot(a);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/r;return c<0||c>1?null:n.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const n=this.distanceToPoint(e.start),a=this.distanceToPoint(e.end);return n<0&&a>0||a<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const a=n||tE.getNormalMatrix(e),r=this.coplanarPoint(bd).applyMatrix4(e),c=this.normal.applyMatrix3(a).normalize();return this.constant=-r.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gs=new na,nE=new Dt(.5,.5),uu=new Z;class Kp{constructor(e=new Ws,n=new Ws,a=new Ws,r=new Ws,c=new Ws,u=new Ws){this.planes=[e,n,a,r,c,u]}set(e,n,a,r,c,u){const f=this.planes;return f[0].copy(e),f[1].copy(n),f[2].copy(a),f[3].copy(r),f[4].copy(c),f[5].copy(u),this}copy(e){const n=this.planes;for(let a=0;a<6;a++)n[a].copy(e.planes[a]);return this}setFromProjectionMatrix(e,n=Zi,a=!1){const r=this.planes,c=e.elements,u=c[0],f=c[1],p=c[2],d=c[3],_=c[4],g=c[5],v=c[6],x=c[7],b=c[8],T=c[9],M=c[10],y=c[11],U=c[12],N=c[13],D=c[14],P=c[15];if(r[0].setComponents(d-u,x-_,y-b,P-U).normalize(),r[1].setComponents(d+u,x+_,y+b,P+U).normalize(),r[2].setComponents(d+f,x+g,y+T,P+N).normalize(),r[3].setComponents(d-f,x-g,y-T,P-N).normalize(),a)r[4].setComponents(p,v,M,D).normalize(),r[5].setComponents(d-p,x-v,y-M,P-D).normalize();else if(r[4].setComponents(d-p,x-v,y-M,P-D).normalize(),n===Zi)r[5].setComponents(d+p,x+v,y+M,P+D).normalize();else if(n===Uu)r[5].setComponents(p,v,M,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gs)}intersectsSprite(e){Gs.center.set(0,0,0);const n=nE.distanceTo(e.center);return Gs.radius=.7071067811865476+n,Gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gs)}intersectsSphere(e){const n=this.planes,a=e.center,r=-e.radius;for(let c=0;c<6;c++)if(n[c].distanceToPoint(a)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let a=0;a<6;a++){const r=n[a];if(uu.x=r.normal.x>0?e.max.x:e.min.x,uu.y=r.normal.y>0?e.max.y:e.min.y,uu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(uu)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let a=0;a<6;a++)if(n[a].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qp extends Ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ou=new Z,Iu=new Z,wv=new vt,vl=new Bu,fu=new na,Ed=new Z,Dv=new Z;class Jp extends sn{constructor(e=new ti,n=new Qp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,a=[0];for(let r=1,c=n.count;r<c;r++)Ou.fromBufferAttribute(n,r-1),Iu.fromBufferAttribute(n,r),a[r]=a[r-1],a[r]+=Ou.distanceTo(Iu);e.setAttribute("lineDistance",new Wn(a,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){const a=this.geometry,r=this.matrixWorld,c=e.params.Line.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),fu.copy(a.boundingSphere),fu.applyMatrix4(r),fu.radius+=c,e.ray.intersectsSphere(fu)===!1)return;wv.copy(r).invert(),vl.copy(e.ray).applyMatrix4(wv);const f=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=f*f,d=this.isLineSegments?2:1,_=a.index,v=a.attributes.position;if(_!==null){const x=Math.max(0,u.start),b=Math.min(_.count,u.start+u.count);for(let T=x,M=b-1;T<M;T+=d){const y=_.getX(T),U=_.getX(T+1),N=hu(this,e,vl,p,y,U,T);N&&n.push(N)}if(this.isLineLoop){const T=_.getX(b-1),M=_.getX(x),y=hu(this,e,vl,p,T,M,b-1);y&&n.push(y)}}else{const x=Math.max(0,u.start),b=Math.min(v.count,u.start+u.count);for(let T=x,M=b-1;T<M;T+=d){const y=hu(this,e,vl,p,T,T+1,T);y&&n.push(y)}if(this.isLineLoop){const T=hu(this,e,vl,p,b-1,x,b-1);T&&n.push(T)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const r=n[a[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=r.length;c<u;c++){const f=r[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}}function hu(o,e,n,a,r,c,u){const f=o.geometry.attributes.position;if(Ou.fromBufferAttribute(f,r),Iu.fromBufferAttribute(f,c),n.distanceSqToSegment(Ou,Iu,Ed,Dv)>a)return;Ed.applyMatrix4(o.matrixWorld);const d=e.ray.origin.distanceTo(Ed);if(!(d<e.near||d>e.far))return{distance:d,point:Dv.clone().applyMatrix4(o.matrixWorld),index:u,face:null,faceIndex:null,barycoord:null,object:o}}const Nv=new Z,Uv=new Z;class jx extends Jp{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,a=[];for(let r=0,c=n.count;r<c;r+=2)Nv.fromBufferAttribute(n,r),Uv.fromBufferAttribute(n,r+1),a[r]=r===0?0:a[r-1],a[r+1]=a[r]+Nv.distanceTo(Uv);e.setAttribute("lineDistance",new Wn(a,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class iE extends Jp{constructor(e,n){super(e,n),this.isLineLoop=!0,this.type="LineLoop"}}class Zx extends Ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lv=new vt,wp=new Bu,du=new na,pu=new Z;class aE extends sn{constructor(e=new ti,n=new Zx){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){const a=this.geometry,r=this.matrixWorld,c=e.params.Points.threshold,u=a.drawRange;if(a.boundingSphere===null&&a.computeBoundingSphere(),du.copy(a.boundingSphere),du.applyMatrix4(r),du.radius+=c,e.ray.intersectsSphere(du)===!1)return;Lv.copy(r).invert(),wp.copy(e.ray).applyMatrix4(Lv);const f=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=f*f,d=a.index,g=a.attributes.position;if(d!==null){const v=Math.max(0,u.start),x=Math.min(d.count,u.start+u.count);for(let b=v,T=x;b<T;b++){const M=d.getX(b);pu.fromBufferAttribute(g,M),Ov(pu,M,p,r,e,n,this)}}else{const v=Math.max(0,u.start),x=Math.min(g.count,u.start+u.count);for(let b=v,T=x;b<T;b++)pu.fromBufferAttribute(g,b),Ov(pu,b,p,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,a=Object.keys(n);if(a.length>0){const r=n[a[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,u=r.length;c<u;c++){const f=r[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=c}}}}}function Ov(o,e,n,a,r,c,u){const f=wp.distanceSqToPoint(o);if(f<n){const p=new Z;wp.closestPointToPoint(o,p),p.applyMatrix4(a);const d=r.ray.origin.distanceTo(p);if(d<r.near||d>r.far)return;c.push({distance:d,distanceToRay:Math.sqrt(f),point:p,index:e,face:null,faceIndex:null,barycoord:null,object:u})}}class Ll extends En{constructor(e,n,a=$i,r,c,u,f=vn,p=vn,d,_=Oa,g=1){if(_!==Oa&&_!==js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:n,depth:g};super(v,r,c,u,f,p,_,a,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class sE extends Ll{constructor(e,n=$i,a=Ks,r,c,u=vn,f=vn,p,d=Oa){const _={width:e,height:e,depth:1},g=[_,_,_,_,_,_];super(e,e,n,a,r,c,u,f,p,d),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Kx extends En{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $p extends ti{constructor(e=1,n=1,a=1,r=32,c=1,u=!1,f=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:a,radialSegments:r,heightSegments:c,openEnded:u,thetaStart:f,thetaLength:p};const d=this;r=Math.floor(r),c=Math.floor(c);const _=[],g=[],v=[],x=[];let b=0;const T=[],M=a/2;let y=0;U(),u===!1&&(e>0&&N(!0),n>0&&N(!1)),this.setIndex(_),this.setAttribute("position",new Wn(g,3)),this.setAttribute("normal",new Wn(v,3)),this.setAttribute("uv",new Wn(x,2));function U(){const D=new Z,P=new Z;let F=0;const O=(n-e)/a;for(let W=0;W<=c;W++){const A=[],w=W/c,V=w*(n-e)+e;for(let Q=0;Q<=r;Q++){const J=Q/r,ue=J*p+f,ce=Math.sin(ue),B=Math.cos(ue);P.x=V*ce,P.y=-w*a+M,P.z=V*B,g.push(P.x,P.y,P.z),D.set(ce,O,B).normalize(),v.push(D.x,D.y,D.z),x.push(J,1-w),A.push(b++)}T.push(A)}for(let W=0;W<r;W++)for(let A=0;A<c;A++){const w=T[A][W],V=T[A+1][W],Q=T[A+1][W+1],J=T[A][W+1];(e>0||A!==0)&&(_.push(w,V,J),F+=3),(n>0||A!==c-1)&&(_.push(V,Q,J),F+=3)}d.addGroup(y,F,0),y+=F}function N(D){const P=b,F=new Dt,O=new Z;let W=0;const A=D===!0?e:n,w=D===!0?1:-1;for(let Q=1;Q<=r;Q++)g.push(0,M*w,0),v.push(0,w,0),x.push(.5,.5),b++;const V=b;for(let Q=0;Q<=r;Q++){const ue=Q/r*p+f,ce=Math.cos(ue),B=Math.sin(ue);O.x=A*B,O.y=M*w,O.z=A*ce,g.push(O.x,O.y,O.z),v.push(0,w,0),F.x=ce*.5+.5,F.y=B*.5*w+.5,x.push(F.x,F.y),b++}for(let Q=0;Q<r;Q++){const J=P+Q,ue=V+Q;D===!0?_.push(ue,ue+1,J):_.push(ue+1,ue,J),W+=3}d.addGroup(y,W,D===!0?1:2),y+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $p(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const mu=new Z,gu=new Z,Td=new Z,_u=new Ei;class rE extends ti{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),c=Math.cos($r*n),u=e.getIndex(),f=e.getAttribute("position"),p=u?u.count:f.count,d=[0,0,0],_=["a","b","c"],g=new Array(3),v={},x=[];for(let b=0;b<p;b+=3){u?(d[0]=u.getX(b),d[1]=u.getX(b+1),d[2]=u.getX(b+2)):(d[0]=b,d[1]=b+1,d[2]=b+2);const{a:T,b:M,c:y}=_u;if(T.fromBufferAttribute(f,d[0]),M.fromBufferAttribute(f,d[1]),y.fromBufferAttribute(f,d[2]),_u.getNormal(Td),g[0]=`${Math.round(T.x*r)},${Math.round(T.y*r)},${Math.round(T.z*r)}`,g[1]=`${Math.round(M.x*r)},${Math.round(M.y*r)},${Math.round(M.z*r)}`,g[2]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,!(g[0]===g[1]||g[1]===g[2]||g[2]===g[0]))for(let U=0;U<3;U++){const N=(U+1)%3,D=g[U],P=g[N],F=_u[_[U]],O=_u[_[N]],W=`${D}_${P}`,A=`${P}_${D}`;A in v&&v[A]?(Td.dot(v[A].normal)<=c&&(x.push(F.x,F.y,F.z),x.push(O.x,O.y,O.z)),v[A]=null):W in v||(v[W]={index0:d[U],index1:d[N],normal:Td.clone()})}}for(const b in v)if(v[b]){const{index0:T,index1:M}=v[b];mu.fromBufferAttribute(f,T),gu.fromBufferAttribute(f,M),x.push(mu.x,mu.y,mu.z),x.push(gu.x,gu.y,gu.z)}this.setAttribute("position",new Wn(x,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Fu extends ti{constructor(e=1,n=1,a=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:a,heightSegments:r};const c=e/2,u=n/2,f=Math.floor(a),p=Math.floor(r),d=f+1,_=p+1,g=e/f,v=n/p,x=[],b=[],T=[],M=[];for(let y=0;y<_;y++){const U=y*v-u;for(let N=0;N<d;N++){const D=N*g-c;b.push(D,-U,0),T.push(0,0,1),M.push(N/f),M.push(1-y/p)}}for(let y=0;y<p;y++)for(let U=0;U<f;U++){const N=U+d*y,D=U+d*(y+1),P=U+1+d*(y+1),F=U+1+d*y;x.push(N,D,F),x.push(D,P,F)}this.setIndex(x),this.setAttribute("position",new Wn(b,3)),this.setAttribute("normal",new Wn(T,3)),this.setAttribute("uv",new Wn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fu(e.width,e.height,e.widthSegments,e.heightSegments)}}class oE extends ta{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class to extends Ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Px,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ia extends to{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Dt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(n){this.ior=(1+.4*n)/(1-.4*n)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class lE extends Ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=KM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class cE extends Ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function vu(o,e){return!o||o.constructor===e?o:typeof e.BYTES_PER_ELEMENT=="number"?new e(o):Array.prototype.slice.call(o)}function uE(o){function e(r,c){return o[r]-o[c]}const n=o.length,a=new Array(n);for(let r=0;r!==n;++r)a[r]=r;return a.sort(e),a}function Iv(o,e,n){const a=o.length,r=new o.constructor(a);for(let c=0,u=0;u!==a;++c){const f=n[c]*e;for(let p=0;p!==e;++p)r[u++]=o[f+p]}return r}function Qx(o,e,n,a){let r=1,c=o[0];for(;c!==void 0&&c[a]===void 0;)c=o[r++];if(c===void 0)return;let u=c[a];if(u!==void 0)if(Array.isArray(u))do u=c[a],u!==void 0&&(e.push(c.time),n.push(...u)),c=o[r++];while(c!==void 0);else if(u.toArray!==void 0)do u=c[a],u!==void 0&&(e.push(c.time),u.toArray(n,n.length)),c=o[r++];while(c!==void 0);else do u=c[a],u!==void 0&&(e.push(c.time),n.push(u)),c=o[r++];while(c!==void 0)}class Ol{constructor(e,n,a,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(a),this.sampleValues=n,this.valueSize=a,this.settings=null,this.DefaultSettings_={}}evaluate(e){const n=this.parameterPositions;let a=this._cachedIndex,r=n[a],c=n[a-1];e:{t:{let u;n:{i:if(!(e<r)){for(let f=a+2;;){if(r===void 0){if(e<c)break i;return a=n.length,this._cachedIndex=a,this.copySampleValue_(a-1)}if(a===f)break;if(c=r,r=n[++a],e<r)break t}u=n.length;break n}if(!(e>=c)){const f=n[1];e<f&&(a=2,c=f);for(let p=a-2;;){if(c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(a===p)break;if(r=c,c=n[--a-1],e>=c)break t}u=a,a=0;break n}break e}for(;a<u;){const f=a+u>>>1;e<n[f]?u=f:a=f+1}if(r=n[a],c=n[a-1],c===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return a=n.length,this._cachedIndex=a,this.copySampleValue_(a-1)}this._cachedIndex=a,this.intervalChanged_(a,c,r)}return this.interpolate_(a,c,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const n=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=e*r;for(let u=0;u!==r;++u)n[u]=a[c+u];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class fE extends Ol{constructor(e,n,a,r){super(e,n,a,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:J_,endingEnd:J_}}intervalChanged_(e,n,a){const r=this.parameterPositions;let c=e-2,u=e+1,f=r[c],p=r[u];if(f===void 0)switch(this.getSettings_().endingStart){case $_:c=e,f=2*n-a;break;case ev:c=r.length-2,f=n+r[c]-r[c+1];break;default:c=e,f=a}if(p===void 0)switch(this.getSettings_().endingEnd){case $_:u=e,p=2*a-n;break;case ev:u=1,p=a+r[1]-r[0];break;default:u=e-1,p=n}const d=(a-n)*.5,_=this.valueSize;this._weightPrev=d/(n-f),this._weightNext=d/(p-a),this._offsetPrev=c*_,this._offsetNext=u*_}interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,f=this.valueSize,p=e*f,d=p-f,_=this._offsetPrev,g=this._offsetNext,v=this._weightPrev,x=this._weightNext,b=(a-n)/(r-n),T=b*b,M=T*b,y=-v*M+2*v*T-v*b,U=(1+v)*M+(-1.5-2*v)*T+(-.5+v)*b+1,N=(-1-x)*M+(1.5+x)*T+.5*b,D=x*M-x*T;for(let P=0;P!==f;++P)c[P]=y*u[_+P]+U*u[d+P]+N*u[p+P]+D*u[g+P];return c}}class hE extends Ol{constructor(e,n,a,r){super(e,n,a,r)}interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,f=this.valueSize,p=e*f,d=p-f,_=(a-n)/(r-n),g=1-_;for(let v=0;v!==f;++v)c[v]=u[d+v]*g+u[p+v]*_;return c}}class dE extends Ol{constructor(e,n,a,r){super(e,n,a,r)}interpolate_(e){return this.copySampleValue_(e-1)}}class zi{constructor(e,n,a,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vu(n,this.TimeBufferType),this.values=vu(a,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){const n=e.constructor;let a;if(n.toJSON!==this.toJSON)a=n.toJSON(e);else{a={name:e.name,times:vu(e.times,Array),values:vu(e.values,Array)};const r=e.getInterpolation();r!==e.DefaultInterpolation&&(a.interpolation=r)}return a.type=e.ValueTypeName,a}InterpolantFactoryMethodDiscrete(e){return new dE(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hE(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fE(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case wl:n=this.InterpolantFactoryMethodDiscrete;break;case Dl:n=this.InterpolantFactoryMethodLinear;break;case $h:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){const a="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(a);return $e("KeyframeTrack:",a),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wl;case this.InterpolantFactoryMethodLinear:return Dl;case this.InterpolantFactoryMethodSmooth:return $h}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const n=this.times;for(let a=0,r=n.length;a!==r;++a)n[a]+=e}return this}scale(e){if(e!==1){const n=this.times;for(let a=0,r=n.length;a!==r;++a)n[a]*=e}return this}trim(e,n){const a=this.times,r=a.length;let c=0,u=r-1;for(;c!==r&&a[c]<e;)++c;for(;u!==-1&&a[u]>n;)--u;if(++u,c!==0||u!==r){c>=u&&(u=Math.max(u,1),c=u-1);const f=this.getValueSize();this.times=a.slice(c,u),this.values=this.values.slice(c*f,u*f)}return this}validate(){let e=!0;const n=this.getValueSize();n-Math.floor(n)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);const a=this.times,r=this.values,c=a.length;c===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let u=null;for(let f=0;f!==c;f++){const p=a[f];if(typeof p=="number"&&isNaN(p)){rt("KeyframeTrack: Time is not a valid number.",this,f,p),e=!1;break}if(u!==null&&u>p){rt("KeyframeTrack: Out of order keys.",this,f,p,u),e=!1;break}u=p}if(r!==void 0&&ab(r))for(let f=0,p=r.length;f!==p;++f){const d=r[f];if(isNaN(d)){rt("KeyframeTrack: Value is not a valid number.",this,f,d),e=!1;break}}return e}optimize(){const e=this.times.slice(),n=this.values.slice(),a=this.getValueSize(),r=this.getInterpolation()===$h,c=e.length-1;let u=1;for(let f=1;f<c;++f){let p=!1;const d=e[f],_=e[f+1];if(d!==_&&(f!==1||d!==e[0]))if(r)p=!0;else{const g=f*a,v=g-a,x=g+a;for(let b=0;b!==a;++b){const T=n[g+b];if(T!==n[v+b]||T!==n[x+b]){p=!0;break}}}if(p){if(f!==u){e[u]=e[f];const g=f*a,v=u*a;for(let x=0;x!==a;++x)n[v+x]=n[g+x]}++u}}if(c>0){e[u]=e[c];for(let f=c*a,p=u*a,d=0;d!==a;++d)n[p+d]=n[f+d];++u}return u!==e.length?(this.times=e.slice(0,u),this.values=n.slice(0,u*a)):(this.times=e,this.values=n),this}clone(){const e=this.times.slice(),n=this.values.slice(),a=this.constructor,r=new a(this.name,e,n);return r.createInterpolant=this.createInterpolant,r}}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Dl;class po extends zi{constructor(e,n,a){super(e,n,a)}}po.prototype.ValueTypeName="bool";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=wl;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;class Jx extends zi{constructor(e,n,a,r){super(e,n,a,r)}}Jx.prototype.ValueTypeName="color";class co extends zi{constructor(e,n,a,r){super(e,n,a,r)}}co.prototype.ValueTypeName="number";class pE extends Ol{constructor(e,n,a,r){super(e,n,a,r)}interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,f=this.valueSize,p=(a-n)/(r-n);let d=e*f;for(let _=d+f;d!==_;d+=4)xs.slerpFlat(c,0,u,d-f,u,d,p);return c}}class uo extends zi{constructor(e,n,a,r){super(e,n,a,r)}InterpolantFactoryMethodLinear(e){return new pE(this.times,this.values,this.getValueSize(),e)}}uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;class mo extends zi{constructor(e,n,a){super(e,n,a)}}mo.prototype.ValueTypeName="string";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=wl;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;class fo extends zi{constructor(e,n,a,r){super(e,n,a,r)}}fo.prototype.ValueTypeName="vector";class mE{constructor(e="",n=-1,a=[],r=jM){this.name=e,this.tracks=a,this.duration=n,this.blendMode=r,this.uuid=Fi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const n=[],a=e.tracks,r=1/(e.fps||1);for(let u=0,f=a.length;u!==f;++u)n.push(_E(a[u]).scale(r));const c=new this(e.name,e.duration,n,e.blendMode);return c.uuid=e.uuid,c.userData=JSON.parse(e.userData||"{}"),c}static toJSON(e){const n=[],a=e.tracks,r={name:e.name,duration:e.duration,tracks:n,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let c=0,u=a.length;c!==u;++c)n.push(zi.toJSON(a[c]));return r}static CreateFromMorphTargetSequence(e,n,a,r){const c=n.length,u=[];for(let f=0;f<c;f++){let p=[],d=[];p.push((f+c-1)%c,f,(f+1)%c),d.push(0,1,0);const _=uE(p);p=Iv(p,1,_),d=Iv(d,1,_),!r&&p[0]===0&&(p.push(c),d.push(d[0])),u.push(new co(".morphTargetInfluences["+n[f].name+"]",p,d).scale(1/a))}return new this(e,-1,u)}static findByName(e,n){let a=e;if(!Array.isArray(e)){const r=e;a=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<a.length;r++)if(a[r].name===n)return a[r];return null}static CreateClipsFromMorphTargetSequences(e,n,a){const r={},c=/^([\w-]*?)([\d]+)$/;for(let f=0,p=e.length;f<p;f++){const d=e[f],_=d.name.match(c);if(_&&_.length>1){const g=_[1];let v=r[g];v||(r[g]=v=[]),v.push(d)}}const u=[];for(const f in r)u.push(this.CreateFromMorphTargetSequence(f,r[f],n,a));return u}static parseAnimation(e,n){if($e("AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return rt("AnimationClip: No animation in JSONLoader data."),null;const a=function(g,v,x,b,T){if(x.length!==0){const M=[],y=[];Qx(x,M,y,b),M.length!==0&&T.push(new g(v,M,y))}},r=[],c=e.name||"default",u=e.fps||30,f=e.blendMode;let p=e.length||-1;const d=e.hierarchy||[];for(let g=0;g<d.length;g++){const v=d[g].keys;if(!(!v||v.length===0))if(v[0].morphTargets){const x={};let b;for(b=0;b<v.length;b++)if(v[b].morphTargets)for(let T=0;T<v[b].morphTargets.length;T++)x[v[b].morphTargets[T]]=-1;for(const T in x){const M=[],y=[];for(let U=0;U!==v[b].morphTargets.length;++U){const N=v[b];M.push(N.time),y.push(N.morphTarget===T?1:0)}r.push(new co(".morphTargetInfluence["+T+"]",M,y))}p=x.length*u}else{const x=".bones["+n[g].name+"]";a(fo,x+".position",v,"pos",r),a(uo,x+".quaternion",v,"rot",r),a(fo,x+".scale",v,"scl",r)}}return r.length===0?null:new this(c,p,r,f)}resetDuration(){const e=this.tracks;let n=0;for(let a=0,r=e.length;a!==r;++a){const c=this.tracks[a];n=Math.max(n,c.times[c.times.length-1])}return this.duration=n,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let n=0;n<this.tracks.length;n++)e=e&&this.tracks[n].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let a=0;a<this.tracks.length;a++)e.push(this.tracks[a].clone());const n=new this.constructor(this.name,this.duration,e,this.blendMode);return n.userData=JSON.parse(JSON.stringify(this.userData)),n}toJSON(){return this.constructor.toJSON(this)}}function gE(o){switch(o.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return co;case"vector":case"vector2":case"vector3":case"vector4":return fo;case"color":return Jx;case"quaternion":return uo;case"bool":case"boolean":return po;case"string":return mo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+o)}function _E(o){if(o.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=gE(o.type);if(o.times===void 0){const n=[],a=[];Qx(o.keys,n,a,"value"),o.times=n,o.values=a}return e.parse!==void 0?e.parse(o):new e(o.name,o.times,o.values,o.interpolation)}const wa={enabled:!1,files:{},add:function(o,e){this.enabled!==!1&&(this.files[o]=e)},get:function(o){if(this.enabled!==!1)return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};class vE{constructor(e,n,a){const r=this;let c=!1,u=0,f=0,p;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=a,this._abortController=null,this.itemStart=function(_){f++,c===!1&&r.onStart!==void 0&&r.onStart(_,u,f),c=!0},this.itemEnd=function(_){u++,r.onProgress!==void 0&&r.onProgress(_,u,f),u===f&&(c=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(_){r.onError!==void 0&&r.onError(_)},this.resolveURL=function(_){return p?p(_):_},this.setURLModifier=function(_){return p=_,this},this.addHandler=function(_,g){return d.push(_,g),this},this.removeHandler=function(_){const g=d.indexOf(_);return g!==-1&&d.splice(g,2),this},this.getHandler=function(_){for(let g=0,v=d.length;g<v;g+=2){const x=d[g],b=d[g+1];if(x.global&&(x.lastIndex=0),x.test(_))return b}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const xE=new vE;class go{constructor(e){this.manager=e!==void 0?e:xE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){const a=this;return new Promise(function(r,c){a.load(e,r,n,c)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}go.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ra={};class yE extends Error{constructor(e,n){super(e),this.response=n}}class $x extends go{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,a,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=wa.get(`file:${e}`);if(c!==void 0)return this.manager.itemStart(e),setTimeout(()=>{n&&n(c),this.manager.itemEnd(e)},0),c;if(Ra[e]!==void 0){Ra[e].push({onLoad:n,onProgress:a,onError:r});return}Ra[e]=[],Ra[e].push({onLoad:n,onProgress:a,onError:r});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),f=this.mimeType,p=this.responseType;fetch(u).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const _=Ra[e],g=d.body.getReader(),v=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),x=v?parseInt(v):0,b=x!==0;let T=0;const M=new ReadableStream({start(y){U();function U(){g.read().then(({done:N,value:D})=>{if(N)y.close();else{T+=D.byteLength;const P=new ProgressEvent("progress",{lengthComputable:b,loaded:T,total:x});for(let F=0,O=_.length;F<O;F++){const W=_[F];W.onProgress&&W.onProgress(P)}y.enqueue(D),U()}},N=>{y.error(N)})}}});return new Response(M)}else throw new yE(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(p){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(_=>new DOMParser().parseFromString(_,f));case"json":return d.json();default:if(f==="")return d.text();{const g=/charset="?([^;"\s]*)"?/i.exec(f),v=g&&g[1]?g[1].toLowerCase():void 0,x=new TextDecoder(v);return d.arrayBuffer().then(b=>x.decode(b))}}}).then(d=>{wa.add(`file:${e}`,d);const _=Ra[e];delete Ra[e];for(let g=0,v=_.length;g<v;g++){const x=_[g];x.onLoad&&x.onLoad(d)}}).catch(d=>{const _=Ra[e];if(_===void 0)throw this.manager.itemError(e),d;delete Ra[e];for(let g=0,v=_.length;g<v;g++){const x=_[g];x.onError&&x.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const jr=new WeakMap;class SE extends go{constructor(e){super(e)}load(e,n,a,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,u=wa.get(`image:${e}`);if(u!==void 0){if(u.complete===!0)c.manager.itemStart(e),setTimeout(function(){n&&n(u),c.manager.itemEnd(e)},0);else{let g=jr.get(u);g===void 0&&(g=[],jr.set(u,g)),g.push({onLoad:n,onError:r})}return u}const f=Nl("img");function p(){_(),n&&n(this);const g=jr.get(this)||[];for(let v=0;v<g.length;v++){const x=g[v];x.onLoad&&x.onLoad(this)}jr.delete(this),c.manager.itemEnd(e)}function d(g){_(),r&&r(g),wa.remove(`image:${e}`);const v=jr.get(this)||[];for(let x=0;x<v.length;x++){const b=v[x];b.onError&&b.onError(g)}jr.delete(this),c.manager.itemError(e),c.manager.itemEnd(e)}function _(){f.removeEventListener("load",p,!1),f.removeEventListener("error",d,!1)}return f.addEventListener("load",p,!1),f.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(f.crossOrigin=this.crossOrigin),wa.add(`image:${e}`,f),c.manager.itemStart(e),f.src=e,f}}class ME extends go{constructor(e){super(e)}load(e,n,a,r){const c=new En,u=new SE(this.manager);return u.setCrossOrigin(this.crossOrigin),u.setPath(this.path),u.load(e,function(f){c.image=f,c.needsUpdate=!0,n!==void 0&&n(c)},a,r),c}}class zu extends sn{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ht(e),this.intensity=n}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}const Ad=new vt,Pv=new Z,Bv=new Z;class em{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kp,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,a=this.matrix;Pv.setFromMatrixPosition(e.matrixWorld),n.position.copy(Pv),Bv.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(Bv),n.updateMatrixWorld(),Ad.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ad,n.coordinateSystem,n.reversedDepth),n.reversedDepth?a.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):a.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),a.multiply(Ad)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bE extends em{constructor(){super(new kn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const n=this.camera,a=oo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,c=e.distance||n.far;(a!==n.fov||r!==n.aspect||c!==n.far)&&(n.fov=a,n.aspect=r,n.far=c,n.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class EE extends zu{constructor(e,n,a=0,r=Math.PI/3,c=0,u=2){super(e,n),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.distance=a,this.angle=r,this.penumbra=c,this.decay=u,this.map=null,this.shadow=new bE}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.angle=this.angle,n.object.decay=this.decay,n.object.penumbra=this.penumbra,n.object.target=this.target.uuid,this.map&&this.map.isTexture&&(n.object.map=this.map.toJSON(e).uuid),n.object.shadow=this.shadow.toJSON(),n}}class TE extends em{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0}}class AE extends zu{constructor(e,n,a=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=a,this.decay=r,this.shadow=new TE}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Hu extends Xx{constructor(e=-1,n=1,a=1,r=-1,c=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=a,this.bottom=r,this.near=c,this.far=u,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,a,r,c,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=a,this.view.offsetY=r,this.view.width=c,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),a=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let c=a-e,u=a+e,f=r+n,p=r-n;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,_=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=d*this.view.offsetX,u=c+d*this.view.width,f-=_*this.view.offsetY,p=f-_*this.view.height}this.projectionMatrix.makeOrthographic(c,u,f,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class RE extends em{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ey extends zu{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new RE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class CE extends zu{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}class Al{static extractUrlBase(e){const n=e.lastIndexOf("/");return n===-1?"./":e.slice(0,n+1)}static resolveURL(e,n){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(n)&&/^\//.test(e)&&(n=n.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:n+e)}}const Rd=new WeakMap;class wE extends go{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,n,a,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const c=this,u=wa.get(`image-bitmap:${e}`);if(u!==void 0){if(c.manager.itemStart(e),u.then){u.then(d=>{if(Rd.has(u)===!0)r&&r(Rd.get(u)),c.manager.itemError(e),c.manager.itemEnd(e);else return n&&n(d),c.manager.itemEnd(e),d});return}return setTimeout(function(){n&&n(u),c.manager.itemEnd(e)},0),u}const f={};f.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",f.headers=this.requestHeader,f.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const p=fetch(e,f).then(function(d){return d.blob()}).then(function(d){return createImageBitmap(d,Object.assign(c.options,{colorSpaceConversion:"none"}))}).then(function(d){return wa.add(`image-bitmap:${e}`,d),n&&n(d),c.manager.itemEnd(e),d}).catch(function(d){r&&r(d),Rd.set(p,d),wa.remove(`image-bitmap:${e}`),c.manager.itemError(e),c.manager.itemEnd(e)});wa.add(`image-bitmap:${e}`,p),c.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class DE extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const tm="\\[\\]\\.:\\/",NE=new RegExp("["+tm+"]","g"),nm="[^"+tm+"]",UE="[^"+tm.replace("\\.","")+"]",LE=/((?:WC+[\/:])*)/.source.replace("WC",nm),OE=/(WCOD+)?/.source.replace("WCOD",UE),IE=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nm),PE=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nm),BE=new RegExp("^"+LE+OE+IE+PE+"$"),FE=["material","materials","bones","map"];class zE{constructor(e,n,a){const r=a||qt.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,r)}getValue(e,n){this.bind();const a=this._targetGroup.nCachedObjects_,r=this._bindings[a];r!==void 0&&r.getValue(e,n)}setValue(e,n){const a=this._bindings;for(let r=this._targetGroup.nCachedObjects_,c=a.length;r!==c;++r)a[r].setValue(e,n)}bind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=e.length;n!==a;++n)e[n].bind()}unbind(){const e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=e.length;n!==a;++n)e[n].unbind()}}class qt{constructor(e,n,a){this.path=n,this.parsedPath=a||qt.parseTrackName(n),this.node=qt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,a){return e&&e.isAnimationObjectGroup?new qt.Composite(e,n,a):new qt(e,n,a)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(NE,"")}static parseTrackName(e){const n=BE.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const a={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=a.nodeName&&a.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){const c=a.nodeName.substring(r+1);FE.indexOf(c)!==-1&&(a.nodeName=a.nodeName.substring(0,r),a.objectName=c)}if(a.propertyName===null||a.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return a}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){const a=e.skeleton.getBoneByName(n);if(a!==void 0)return a}if(e.children){const a=function(c){for(let u=0;u<c.length;u++){const f=c[u];if(f.name===n||f.uuid===n)return f;const p=a(f.children);if(p)return p}return null},r=a(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){const a=this.resolvedProperty;for(let r=0,c=a.length;r!==c;++r)e[n++]=a[r]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){const a=this.resolvedProperty;for(let r=0,c=a.length;r!==c;++r)a[r]=e[n++]}_setValue_array_setNeedsUpdate(e,n){const a=this.resolvedProperty;for(let r=0,c=a.length;r!==c;++r)a[r]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){const a=this.resolvedProperty;for(let r=0,c=a.length;r!==c;++r)a[r]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node;const n=this.parsedPath,a=n.objectName,r=n.propertyName;let c=n.propertyIndex;if(e||(e=qt.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(a){let d=n.objectIndex;switch(a){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let _=0;_<e.length;_++)if(e[_].name===d){d=_;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[a]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[a]}if(d!==void 0){if(e[d]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[d]}}const u=e[r];if(u===void 0){const d=n.nodeName;rt("PropertyBinding: Trying to update property for track: "+d+"."+r+" but it wasn't found.",e);return}let f=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?f=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(f=this.Versioning.MatrixWorldNeedsUpdate);let p=this.BindingType.Direct;if(c!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[c]!==void 0&&(c=e.morphTargetDictionary[c])}p=this.BindingType.ArrayElement,this.resolvedProperty=u,this.propertyIndex=c}else u.fromArray!==void 0&&u.toArray!==void 0?(p=this.BindingType.HasFromToArray,this.resolvedProperty=u):Array.isArray(u)?(p=this.BindingType.EntireArray,this.resolvedProperty=u):this.propertyName=r;this.getValue=this.GetterByBindingType[p],this.setValue=this.SetterByBindingTypeAndVersioning[p][f]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}qt.Composite=zE;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Fv(o,e,n,a){const r=HE(a);switch(n){case Lx:return o*e;case zp:return o*e/r.components*r.byteLength;case Hp:return o*e/r.components*r.byteLength;case ro:return o*e*2/r.components*r.byteLength;case Gp:return o*e*2/r.components*r.byteLength;case Ox:return o*e*3/r.components*r.byteLength;case Ai:return o*e*4/r.components*r.byteLength;case Vp:return o*e*4/r.components*r.byteLength;case Eu:case Tu:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Au:case Ru:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Zd:case Qd:return Math.max(o,16)*Math.max(e,8)/4;case jd:case Kd:return Math.max(o,8)*Math.max(e,8)/2;case Jd:case $d:case tp:case np:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case ep:case ip:case ap:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case rp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case op:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case lp:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case cp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case up:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case fp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case hp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case dp:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case pp:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case mp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case gp:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case _p:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case vp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case xp:case yp:case Sp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Mp:case bp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Ep:case Tp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function HE(o){switch(o){case fi:case wx:return{byteLength:1,components:1};case Rl:case Dx:case La:return{byteLength:2,components:1};case Bp:case Fp:return{byteLength:2,components:4};case $i:case Pp:case Ti:return{byteLength:4,components:1};case Nx:case Ux:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ip}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ip);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ty(){let o=null,e=!1,n=null,a=null;function r(c,u){n(c,u),a=o.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(a=o.requestAnimationFrame(r),e=!0)},stop:function(){o.cancelAnimationFrame(a),e=!1},setAnimationLoop:function(c){n=c},setContext:function(c){o=c}}}function GE(o){const e=new WeakMap;function n(f,p){const d=f.array,_=f.usage,g=d.byteLength,v=o.createBuffer();o.bindBuffer(p,v),o.bufferData(p,d,_),f.onUploadCallback();let x;if(d instanceof Float32Array)x=o.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=o.HALF_FLOAT;else if(d instanceof Uint16Array)f.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=o.SHORT;else if(d instanceof Uint32Array)x=o.UNSIGNED_INT;else if(d instanceof Int32Array)x=o.INT;else if(d instanceof Int8Array)x=o.BYTE;else if(d instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:v,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:f.version,size:g}}function a(f,p,d){const _=p.array,g=p.updateRanges;if(o.bindBuffer(d,f),g.length===0)o.bufferSubData(d,0,_);else{g.sort((x,b)=>x.start-b.start);let v=0;for(let x=1;x<g.length;x++){const b=g[v],T=g[x];T.start<=b.start+b.count+1?b.count=Math.max(b.count,T.start+T.count-b.start):(++v,g[v]=T)}g.length=v+1;for(let x=0,b=g.length;x<b;x++){const T=g[x];o.bufferSubData(d,T.start*_.BYTES_PER_ELEMENT,_,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function r(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function c(f){f.isInterleavedBufferAttribute&&(f=f.data);const p=e.get(f);p&&(o.deleteBuffer(p.buffer),e.delete(f))}function u(f,p){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const _=e.get(f);(!_||_.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const d=e.get(f);if(d===void 0)e.set(f,n(f,p));else if(d.version<f.version){if(d.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");a(d.buffer,f,p),d.version=f.version}}return{get:r,remove:c,update:u}}var VE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kE=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,XE=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,WE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jE=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ZE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KE=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,QE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$E=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,eT=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,tT=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,nT=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,iT=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,aT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,oT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,uT=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,fT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,hT=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,dT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,pT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_T=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vT="gl_FragColor = linearToOutputTexel( gl_FragColor );",xT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ST=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,MT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,bT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ET=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,TT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,AT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,RT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,CT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,DT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LT=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,OT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,IT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,BT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,FT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,HT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return v;
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( vec3( 1.0 ) - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,GT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,VT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,kT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,XT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,YT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ZT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,QT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,JT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$T=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,a1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,r1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,o1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,f1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,h1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,x1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,b1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * 6.28318530718;
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 0, 5, phi ).x + bitangent * vogelDiskSample( 0, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 1, 5, phi ).x + bitangent * vogelDiskSample( 1, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 2, 5, phi ).x + bitangent * vogelDiskSample( 2, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 3, 5, phi ).x + bitangent * vogelDiskSample( 3, 5, phi ).y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * vogelDiskSample( 4, 5, phi ).x + bitangent * vogelDiskSample( 4, 5, phi ).y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadow = step( depth, dp );
			#else
				shadow = step( dp, depth );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,E1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,T1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,A1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,R1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const G1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,j1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Z1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,K1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,eA=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,tA=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,nA=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,iA=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,aA=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sA=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rA=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,oA=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,lA=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,fA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,hA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,pA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,gA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_A=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,yA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xt={alphahash_fragment:VE,alphahash_pars_fragment:kE,alphamap_fragment:XE,alphamap_pars_fragment:WE,alphatest_fragment:qE,alphatest_pars_fragment:YE,aomap_fragment:jE,aomap_pars_fragment:ZE,batching_pars_vertex:KE,batching_vertex:QE,begin_vertex:JE,beginnormal_vertex:$E,bsdfs:eT,iridescence_fragment:tT,bumpmap_pars_fragment:nT,clipping_planes_fragment:iT,clipping_planes_pars_fragment:aT,clipping_planes_pars_vertex:sT,clipping_planes_vertex:rT,color_fragment:oT,color_pars_fragment:lT,color_pars_vertex:cT,color_vertex:uT,common:fT,cube_uv_reflection_fragment:hT,defaultnormal_vertex:dT,displacementmap_pars_vertex:pT,displacementmap_vertex:mT,emissivemap_fragment:gT,emissivemap_pars_fragment:_T,colorspace_fragment:vT,colorspace_pars_fragment:xT,envmap_fragment:yT,envmap_common_pars_fragment:ST,envmap_pars_fragment:MT,envmap_pars_vertex:bT,envmap_physical_pars_fragment:OT,envmap_vertex:ET,fog_vertex:TT,fog_pars_vertex:AT,fog_fragment:RT,fog_pars_fragment:CT,gradientmap_pars_fragment:wT,lightmap_pars_fragment:DT,lights_lambert_fragment:NT,lights_lambert_pars_fragment:UT,lights_pars_begin:LT,lights_toon_fragment:IT,lights_toon_pars_fragment:PT,lights_phong_fragment:BT,lights_phong_pars_fragment:FT,lights_physical_fragment:zT,lights_physical_pars_fragment:HT,lights_fragment_begin:GT,lights_fragment_maps:VT,lights_fragment_end:kT,logdepthbuf_fragment:XT,logdepthbuf_pars_fragment:WT,logdepthbuf_pars_vertex:qT,logdepthbuf_vertex:YT,map_fragment:jT,map_pars_fragment:ZT,map_particle_fragment:KT,map_particle_pars_fragment:QT,metalnessmap_fragment:JT,metalnessmap_pars_fragment:$T,morphinstance_vertex:e1,morphcolor_vertex:t1,morphnormal_vertex:n1,morphtarget_pars_vertex:i1,morphtarget_vertex:a1,normal_fragment_begin:s1,normal_fragment_maps:r1,normal_pars_fragment:o1,normal_pars_vertex:l1,normal_vertex:c1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:f1,clearcoat_normal_fragment_maps:h1,clearcoat_pars_fragment:d1,iridescence_pars_fragment:p1,opaque_fragment:m1,packing:g1,premultiplied_alpha_fragment:_1,project_vertex:v1,dithering_fragment:x1,dithering_pars_fragment:y1,roughnessmap_fragment:S1,roughnessmap_pars_fragment:M1,shadowmap_pars_fragment:b1,shadowmap_pars_vertex:E1,shadowmap_vertex:T1,shadowmask_pars_fragment:A1,skinbase_vertex:R1,skinning_pars_vertex:C1,skinning_vertex:w1,skinnormal_vertex:D1,specularmap_fragment:N1,specularmap_pars_fragment:U1,tonemapping_fragment:L1,tonemapping_pars_fragment:O1,transmission_fragment:I1,transmission_pars_fragment:P1,uv_pars_fragment:B1,uv_pars_vertex:F1,uv_vertex:z1,worldpos_vertex:H1,background_vert:G1,background_frag:V1,backgroundCube_vert:k1,backgroundCube_frag:X1,cube_vert:W1,cube_frag:q1,depth_vert:Y1,depth_frag:j1,distance_vert:Z1,distance_frag:K1,equirect_vert:Q1,equirect_frag:J1,linedashed_vert:$1,linedashed_frag:eA,meshbasic_vert:tA,meshbasic_frag:nA,meshlambert_vert:iA,meshlambert_frag:aA,meshmatcap_vert:sA,meshmatcap_frag:rA,meshnormal_vert:oA,meshnormal_frag:lA,meshphong_vert:cA,meshphong_frag:uA,meshphysical_vert:fA,meshphysical_frag:hA,meshtoon_vert:dA,meshtoon_frag:pA,points_vert:mA,points_frag:gA,shadow_vert:_A,shadow_frag:vA,sprite_vert:xA,sprite_frag:yA},Be={common:{diffuse:{value:new ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new ht(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Yi={basic:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ht(0)}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Vn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new ht(0)},specular:{value:new ht(1118481)},shininess:{value:30}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Vn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Vn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new ht(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Vn([Be.points,Be.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Vn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Vn([Be.common,Be.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Vn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Vn([Be.sprite,Be.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Vn([Be.common,Be.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Vn([Be.lights,Be.fog,{color:{value:new ht(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Yi.physical={uniforms:Vn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new ht(0)},specularColor:{value:new ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};const xu={r:0,b:0,g:0},Vs=new ea,SA=new vt;function MA(o,e,n,a,r,c,u){const f=new ht(0);let p=c===!0?0:1,d,_,g=null,v=0,x=null;function b(N){let D=N.isScene===!0?N.background:null;return D&&D.isTexture&&(D=(N.backgroundBlurriness>0?n:e).get(D)),D}function T(N){let D=!1;const P=b(N);P===null?y(f,p):P&&P.isColor&&(y(P,1),D=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?a.buffers.color.setClear(0,0,0,1,u):F==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,u),(o.autoClear||D)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(N,D){const P=b(D);P&&(P.isCubeTexture||P.mapping===Pu)?(_===void 0&&(_=new Yn(new Qs(1,1,1),new ta({name:"BackgroundCubeMaterial",uniforms:lo(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),_.geometry.deleteAttribute("normal"),_.geometry.deleteAttribute("uv"),_.onBeforeRender=function(F,O,W){this.matrixWorld.copyPosition(W.matrixWorld)},Object.defineProperty(_.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(_)),Vs.copy(D.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),_.material.uniforms.envMap.value=P,_.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,_.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.uniforms.backgroundRotation.value.setFromMatrix4(SA.makeRotationFromEuler(Vs)),_.material.toneMapped=wt.getTransfer(P.colorSpace)!==Xt,(g!==P||v!==P.version||x!==o.toneMapping)&&(_.material.needsUpdate=!0,g=P,v=P.version,x=o.toneMapping),_.layers.enableAll(),N.unshift(_,_.geometry,_.material,0,0,null)):P&&P.isTexture&&(d===void 0&&(d=new Yn(new Fu(2,2),new ta({name:"BackgroundMaterial",uniforms:lo(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ua,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=P,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.toneMapped=wt.getTransfer(P.colorSpace)!==Xt,P.matrixAutoUpdate===!0&&P.updateMatrix(),d.material.uniforms.uvTransform.value.copy(P.matrix),(g!==P||v!==P.version||x!==o.toneMapping)&&(d.material.needsUpdate=!0,g=P,v=P.version,x=o.toneMapping),d.layers.enableAll(),N.unshift(d,d.geometry,d.material,0,0,null))}function y(N,D){N.getRGB(xu,kx(o)),a.buffers.color.setClear(xu.r,xu.g,xu.b,D,u)}function U(){_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return f},setClearColor:function(N,D=1){f.set(N),p=D,y(f,p)},getClearAlpha:function(){return p},setClearAlpha:function(N){p=N,y(f,p)},render:T,addToRenderList:M,dispose:U}}function bA(o,e){const n=o.getParameter(o.MAX_VERTEX_ATTRIBS),a={},r=v(null);let c=r,u=!1;function f(w,V,Q,J,ue){let ce=!1;const B=g(J,Q,V);c!==B&&(c=B,d(c.object)),ce=x(w,J,Q,ue),ce&&b(w,J,Q,ue),ue!==null&&e.update(ue,o.ELEMENT_ARRAY_BUFFER),(ce||u)&&(u=!1,D(w,V,Q,J),ue!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(ue).buffer))}function p(){return o.createVertexArray()}function d(w){return o.bindVertexArray(w)}function _(w){return o.deleteVertexArray(w)}function g(w,V,Q){const J=Q.wireframe===!0;let ue=a[w.id];ue===void 0&&(ue={},a[w.id]=ue);let ce=ue[V.id];ce===void 0&&(ce={},ue[V.id]=ce);let B=ce[J];return B===void 0&&(B=v(p()),ce[J]=B),B}function v(w){const V=[],Q=[],J=[];for(let ue=0;ue<n;ue++)V[ue]=0,Q[ue]=0,J[ue]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:Q,attributeDivisors:J,object:w,attributes:{},index:null}}function x(w,V,Q,J){const ue=c.attributes,ce=V.attributes;let B=0;const H=Q.getAttributes();for(const ie in H)if(H[ie].location>=0){const ye=ue[ie];let I=ce[ie];if(I===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(I=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(I=w.instanceColor)),ye===void 0||ye.attribute!==I||I&&ye.data!==I.data)return!0;B++}return c.attributesNum!==B||c.index!==J}function b(w,V,Q,J){const ue={},ce=V.attributes;let B=0;const H=Q.getAttributes();for(const ie in H)if(H[ie].location>=0){let ye=ce[ie];ye===void 0&&(ie==="instanceMatrix"&&w.instanceMatrix&&(ye=w.instanceMatrix),ie==="instanceColor"&&w.instanceColor&&(ye=w.instanceColor));const I={};I.attribute=ye,ye&&ye.data&&(I.data=ye.data),ue[ie]=I,B++}c.attributes=ue,c.attributesNum=B,c.index=J}function T(){const w=c.newAttributes;for(let V=0,Q=w.length;V<Q;V++)w[V]=0}function M(w){y(w,0)}function y(w,V){const Q=c.newAttributes,J=c.enabledAttributes,ue=c.attributeDivisors;Q[w]=1,J[w]===0&&(o.enableVertexAttribArray(w),J[w]=1),ue[w]!==V&&(o.vertexAttribDivisor(w,V),ue[w]=V)}function U(){const w=c.newAttributes,V=c.enabledAttributes;for(let Q=0,J=V.length;Q<J;Q++)V[Q]!==w[Q]&&(o.disableVertexAttribArray(Q),V[Q]=0)}function N(w,V,Q,J,ue,ce,B){B===!0?o.vertexAttribIPointer(w,V,Q,ue,ce):o.vertexAttribPointer(w,V,Q,J,ue,ce)}function D(w,V,Q,J){T();const ue=J.attributes,ce=Q.getAttributes(),B=V.defaultAttributeValues;for(const H in ce){const ie=ce[H];if(ie.location>=0){let Me=ue[H];if(Me===void 0&&(H==="instanceMatrix"&&w.instanceMatrix&&(Me=w.instanceMatrix),H==="instanceColor"&&w.instanceColor&&(Me=w.instanceColor)),Me!==void 0){const ye=Me.normalized,I=Me.itemSize,ne=e.get(Me);if(ne===void 0)continue;const ge=ne.buffer,Ce=ne.type,He=ne.bytesPerElement,te=Ce===o.INT||Ce===o.UNSIGNED_INT||Me.gpuType===Pp;if(Me.isInterleavedBufferAttribute){const he=Me.data,re=he.stride,Te=Me.offset;if(he.isInstancedInterleavedBuffer){for(let be=0;be<ie.locationSize;be++)y(ie.location+be,he.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let be=0;be<ie.locationSize;be++)M(ie.location+be);o.bindBuffer(o.ARRAY_BUFFER,ge);for(let be=0;be<ie.locationSize;be++)N(ie.location+be,I/ie.locationSize,Ce,ye,re*He,(Te+I/ie.locationSize*be)*He,te)}else{if(Me.isInstancedBufferAttribute){for(let he=0;he<ie.locationSize;he++)y(ie.location+he,Me.meshPerAttribute);w.isInstancedMesh!==!0&&J._maxInstanceCount===void 0&&(J._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let he=0;he<ie.locationSize;he++)M(ie.location+he);o.bindBuffer(o.ARRAY_BUFFER,ge);for(let he=0;he<ie.locationSize;he++)N(ie.location+he,I/ie.locationSize,Ce,ye,I*He,I/ie.locationSize*he*He,te)}}else if(B!==void 0){const ye=B[H];if(ye!==void 0)switch(ye.length){case 2:o.vertexAttrib2fv(ie.location,ye);break;case 3:o.vertexAttrib3fv(ie.location,ye);break;case 4:o.vertexAttrib4fv(ie.location,ye);break;default:o.vertexAttrib1fv(ie.location,ye)}}}}U()}function P(){W();for(const w in a){const V=a[w];for(const Q in V){const J=V[Q];for(const ue in J)_(J[ue].object),delete J[ue];delete V[Q]}delete a[w]}}function F(w){if(a[w.id]===void 0)return;const V=a[w.id];for(const Q in V){const J=V[Q];for(const ue in J)_(J[ue].object),delete J[ue];delete V[Q]}delete a[w.id]}function O(w){for(const V in a){const Q=a[V];if(Q[w.id]===void 0)continue;const J=Q[w.id];for(const ue in J)_(J[ue].object),delete J[ue];delete Q[w.id]}}function W(){A(),u=!0,c!==r&&(c=r,d(c.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:f,reset:W,resetDefaultState:A,dispose:P,releaseStatesOfGeometry:F,releaseStatesOfProgram:O,initAttributes:T,enableAttribute:M,disableUnusedAttributes:U}}function EA(o,e,n){let a;function r(d){a=d}function c(d,_){o.drawArrays(a,d,_),n.update(_,a,1)}function u(d,_,g){g!==0&&(o.drawArraysInstanced(a,d,_,g),n.update(_,a,g))}function f(d,_,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(a,d,0,_,0,g);let x=0;for(let b=0;b<g;b++)x+=_[b];n.update(x,a,1)}function p(d,_,g,v){if(g===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let b=0;b<d.length;b++)u(d[b],_[b],v[b]);else{x.multiDrawArraysInstancedWEBGL(a,d,0,_,0,v,0,g);let b=0;for(let T=0;T<g;T++)b+=_[T]*v[T];n.update(b,a,1)}}this.setMode=r,this.render=c,this.renderInstances=u,this.renderMultiDraw=f,this.renderMultiDrawInstances=p}function TA(o,e,n,a){let r;function c(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const O=e.get("EXT_texture_filter_anisotropic");r=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function u(O){return!(O!==Ai&&a.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(O){const W=O===La&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(O!==fi&&a.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==Ti&&!W)}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=n.precision!==void 0?n.precision:"highp";const _=p(d);_!==d&&($e("WebGLRenderer:",d,"not supported, using",_,"instead."),d=_);const g=n.logarithmicDepthBuffer===!0,v=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),y=o.getParameter(o.MAX_VERTEX_ATTRIBS),U=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),N=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),P=o.getParameter(o.MAX_SAMPLES),F=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:f,precision:d,logarithmicDepthBuffer:g,reversedDepthBuffer:v,maxTextures:x,maxVertexTextures:b,maxTextureSize:T,maxCubemapSize:M,maxAttributes:y,maxVertexUniforms:U,maxVaryings:N,maxFragmentUniforms:D,maxSamples:P,samples:F}}function AA(o){const e=this;let n=null,a=0,r=!1,c=!1;const u=new Ws,f=new _t,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,v){const x=g.length!==0||v||a!==0||r;return r=v,a=g.length,x},this.beginShadows=function(){c=!0,_(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,v){n=_(g,v,0)},this.setState=function(g,v,x){const b=g.clippingPlanes,T=g.clipIntersection,M=g.clipShadows,y=o.get(g);if(!r||b===null||b.length===0||c&&!M)c?_(null):d();else{const U=c?0:a,N=U*4;let D=y.clippingState||null;p.value=D,D=_(b,v,N,x);for(let P=0;P!==N;++P)D[P]=n[P];y.clippingState=D,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=U}};function d(){p.value!==n&&(p.value=n,p.needsUpdate=a>0),e.numPlanes=a,e.numIntersection=0}function _(g,v,x,b){const T=g!==null?g.length:0;let M=null;if(T!==0){if(M=p.value,b!==!0||M===null){const y=x+T*4,U=v.matrixWorldInverse;f.getNormalMatrix(U),(M===null||M.length<y)&&(M=new Float32Array(y));for(let N=0,D=x;N!==T;++N,D+=4)u.copy(g[N]).applyMatrix4(U,f),u.normal.toArray(M,D),M[D+3]=u.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=T,e.numIntersection=0,M}}function RA(o){let e=new WeakMap;function n(u,f){return f===qd?u.mapping=Ks:f===Yd&&(u.mapping=ao),u}function a(u){if(u&&u.isTexture){const f=u.mapping;if(f===qd||f===Yd)if(e.has(u)){const p=e.get(u).texture;return n(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const d=new qx(p.height);return d.fromEquirectangularTexture(o,u),e.set(u,d),u.addEventListener("dispose",r),n(d.texture,u.mapping)}else return null}}return u}function r(u){const f=u.target;f.removeEventListener("dispose",r);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function c(){e=new WeakMap}return{get:a,dispose:c}}const vs=4,zv=[.125,.215,.35,.446,.526,.582],Ys=20,CA=256,xl=new Hu,Hv=new ht;let Cd=null,wd=0,Dd=0,Nd=!1;const wA=new Z;class Gv{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,n=0,a=.1,r=100,c={}){const{size:u=256,position:f=wA}=c;Cd=this._renderer.getRenderTarget(),wd=this._renderer.getActiveCubeFace(),Dd=this._renderer.getActiveMipmapLevel(),Nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(u);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,a,r,p,f),n>0&&this._blur(p,0,0,n),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Cd,wd,Dd),this._renderer.xr.enabled=Nd,e.scissorTest=!1,Zr(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Ks||e.mapping===ao?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Cd=this._renderer.getRenderTarget(),wd=this._renderer.getActiveCubeFace(),Dd=this._renderer.getActiveMipmapLevel(),Nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const a=n||this._allocateTargets();return this._textureToCubeUV(e,a),this._applyPMREM(a),this._cleanup(a),a}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,a={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:La,format:Ai,colorSpace:qn,depthBuffer:!1},r=Vv(e,n,a);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vv(e,n,a);const{_lodMax:c}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=DA(c)),this._blurMaterial=UA(c,e,n),this._ggxMaterial=NA(c,e,n)}return r}_compileMaterial(e){const n=new Yn(new ti,e);this._renderer.compile(n,xl)}_sceneToCubeUV(e,n,a,r,c){const p=new kn(90,1,n,a),d=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,x=g.toneMapping;g.getClearColor(Hv),g.toneMapping=Ki,g.autoClear=!1,g.state.buffers.depth.getReversed()&&(g.setRenderTarget(r),g.clearDepth(),g.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Yn(new Qs,new Zs({name:"PMREM.Background",side:ei,depthWrite:!1,depthTest:!1})));const T=this._backgroundBox,M=T.material;let y=!1;const U=e.background;U?U.isColor&&(M.color.copy(U),e.background=null,y=!0):(M.color.copy(Hv),y=!0);for(let N=0;N<6;N++){const D=N%3;D===0?(p.up.set(0,d[N],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+_[N],c.y,c.z)):D===1?(p.up.set(0,0,d[N]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+_[N],c.z)):(p.up.set(0,d[N],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+_[N]));const P=this._cubeSize;Zr(r,D*P,N>2?P:0,P,P),g.setRenderTarget(r),y&&g.render(T,p),g.render(e,p)}g.toneMapping=x,g.autoClear=v,e.background=U}_textureToCubeUV(e,n){const a=this._renderer,r=e.mapping===Ks||e.mapping===ao;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xv()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kv());const c=r?this._cubemapMaterial:this._equirectMaterial,u=this._lodMeshes[0];u.material=c;const f=c.uniforms;f.envMap.value=e;const p=this._cubeSize;Zr(n,0,0,3*p,2*p),a.setRenderTarget(n),a.render(u,xl)}_applyPMREM(e){const n=this._renderer,a=n.autoClear;n.autoClear=!1;const r=this._lodMeshes.length;for(let c=1;c<r;c++)this._applyGGXFilter(e,c-1,c);n.autoClear=a}_applyGGXFilter(e,n,a){const r=this._renderer,c=this._pingPongRenderTarget,u=this._ggxMaterial,f=this._lodMeshes[a];f.material=u;const p=u.uniforms,d=a/(this._lodMeshes.length-1),_=n/(this._lodMeshes.length-1),g=Math.sqrt(d*d-_*_),v=0+d*1.25,x=g*v,{_lodMax:b}=this,T=this._sizeLods[a],M=3*T*(a>b-vs?a-b+vs:0),y=4*(this._cubeSize-T);p.envMap.value=e.texture,p.roughness.value=x,p.mipInt.value=b-n,Zr(c,M,y,3*T,2*T),r.setRenderTarget(c),r.render(f,xl),p.envMap.value=c.texture,p.roughness.value=0,p.mipInt.value=b-a,Zr(e,M,y,3*T,2*T),r.setRenderTarget(e),r.render(f,xl)}_blur(e,n,a,r,c){const u=this._pingPongRenderTarget;this._halfBlur(e,u,n,a,r,"latitudinal",c),this._halfBlur(u,e,a,a,r,"longitudinal",c)}_halfBlur(e,n,a,r,c,u,f){const p=this._renderer,d=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&rt("blur direction must be either latitudinal or longitudinal!");const _=3,g=this._lodMeshes[r];g.material=d;const v=d.uniforms,x=this._sizeLods[a]-1,b=isFinite(c)?Math.PI/(2*x):2*Math.PI/(2*Ys-1),T=c/b,M=isFinite(c)?1+Math.floor(_*T):Ys;M>Ys&&$e(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Ys}`);const y=[];let U=0;for(let O=0;O<Ys;++O){const W=O/T,A=Math.exp(-W*W/2);y.push(A),O===0?U+=A:O<M&&(U+=2*A)}for(let O=0;O<y.length;O++)y[O]=y[O]/U;v.envMap.value=e.texture,v.samples.value=M,v.weights.value=y,v.latitudinal.value=u==="latitudinal",f&&(v.poleAxis.value=f);const{_lodMax:N}=this;v.dTheta.value=b,v.mipInt.value=N-a;const D=this._sizeLods[r],P=3*D*(r>N-vs?r-N+vs:0),F=4*(this._cubeSize-D);Zr(n,P,F,3*D,2*D),p.setRenderTarget(n),p.render(g,xl)}}function DA(o){const e=[],n=[],a=[];let r=o;const c=o-vs+1+zv.length;for(let u=0;u<c;u++){const f=Math.pow(2,r);e.push(f);let p=1/f;u>o-vs?p=zv[u-o+vs-1]:u===0&&(p=0),n.push(p);const d=1/(f-2),_=-d,g=1+d,v=[_,_,g,_,g,g,_,_,g,g,_,g],x=6,b=6,T=3,M=2,y=1,U=new Float32Array(T*b*x),N=new Float32Array(M*b*x),D=new Float32Array(y*b*x);for(let F=0;F<x;F++){const O=F%3*2/3-1,W=F>2?0:-1,A=[O,W,0,O+2/3,W,0,O+2/3,W+1,0,O,W,0,O+2/3,W+1,0,O,W+1,0];U.set(A,T*b*F),N.set(v,M*b*F);const w=[F,F,F,F,F,F];D.set(w,y*b*F)}const P=new ti;P.setAttribute("position",new Xn(U,T)),P.setAttribute("uv",new Xn(N,M)),P.setAttribute("faceIndex",new Xn(D,y)),a.push(new Yn(P,null)),r>vs&&r--}return{lodMeshes:a,sizeLods:e,sigmas:n}}function Vv(o,e,n){const a=new Qi(o,e,n);return a.texture.mapping=Pu,a.texture.name="PMREM.cubeUv",a.scissorTest=!0,a}function Zr(o,e,n,a,r){o.viewport.set(e,n,a,r),o.scissor.set(e,n,a,r)}function NA(o,e,n){return new ta({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:CA,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Gu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Da,depthTest:!1,depthWrite:!1})}function UA(o,e,n){const a=new Float32Array(Ys),r=new Z(0,1,0);return new ta({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:a},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Da,depthTest:!1,depthWrite:!1})}function kv(){return new ta({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Da,depthTest:!1,depthWrite:!1})}function Xv(){return new ta({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Da,depthTest:!1,depthWrite:!1})}function Gu(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function LA(o){let e=new WeakMap,n=null;function a(f){if(f&&f.isTexture){const p=f.mapping,d=p===qd||p===Yd,_=p===Ks||p===ao;if(d||_){let g=e.get(f);const v=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return n===null&&(n=new Gv(o)),g=d?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return d&&x&&x.height>0||_&&x&&r(x)?(n===null&&(n=new Gv(o)),g=d?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",c),g.texture):null}}}return f}function r(f){let p=0;const d=6;for(let _=0;_<d;_++)f[_]!==void 0&&p++;return p===d}function c(f){const p=f.target;p.removeEventListener("dispose",c);const d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:a,dispose:u}}function OA(o){const e={};function n(a){if(e[a]!==void 0)return e[a];const r=o.getExtension(a);return e[a]=r,r}return{has:function(a){return n(a)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(a){const r=n(a);return r===null&&Ul("WebGLRenderer: "+a+" extension not supported."),r}}}function IA(o,e,n,a){const r={},c=new WeakMap;function u(g){const v=g.target;v.index!==null&&e.remove(v.index);for(const b in v.attributes)e.remove(v.attributes[b]);v.removeEventListener("dispose",u),delete r[v.id];const x=c.get(v);x&&(e.remove(x),c.delete(v)),a.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function f(g,v){return r[v.id]===!0||(v.addEventListener("dispose",u),r[v.id]=!0,n.memory.geometries++),v}function p(g){const v=g.attributes;for(const x in v)e.update(v[x],o.ARRAY_BUFFER)}function d(g){const v=[],x=g.index,b=g.attributes.position;let T=0;if(x!==null){const U=x.array;T=x.version;for(let N=0,D=U.length;N<D;N+=3){const P=U[N+0],F=U[N+1],O=U[N+2];v.push(P,F,F,O,O,P)}}else if(b!==void 0){const U=b.array;T=b.version;for(let N=0,D=U.length/3-1;N<D;N+=3){const P=N+0,F=N+1,O=N+2;v.push(P,F,F,O,O,P)}}else return;const M=new(Bx(v)?Vx:Gx)(v,1);M.version=T;const y=c.get(g);y&&e.remove(y),c.set(g,M)}function _(g){const v=c.get(g);if(v){const x=g.index;x!==null&&v.version<x.version&&d(g)}else d(g);return c.get(g)}return{get:f,update:p,getWireframeAttribute:_}}function PA(o,e,n){let a;function r(v){a=v}let c,u;function f(v){c=v.type,u=v.bytesPerElement}function p(v,x){o.drawElements(a,x,c,v*u),n.update(x,a,1)}function d(v,x,b){b!==0&&(o.drawElementsInstanced(a,x,c,v*u,b),n.update(x,a,b))}function _(v,x,b){if(b===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(a,x,0,c,v,0,b);let M=0;for(let y=0;y<b;y++)M+=x[y];n.update(M,a,1)}function g(v,x,b,T){if(b===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let y=0;y<v.length;y++)d(v[y]/u,x[y],T[y]);else{M.multiDrawElementsInstancedWEBGL(a,x,0,c,v,0,T,0,b);let y=0;for(let U=0;U<b;U++)y+=x[U]*T[U];n.update(y,a,1)}}this.setMode=r,this.setIndex=f,this.render=p,this.renderInstances=d,this.renderMultiDraw=_,this.renderMultiDrawInstances=g}function BA(o){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function a(c,u,f){switch(n.calls++,u){case o.TRIANGLES:n.triangles+=f*(c/3);break;case o.LINES:n.lines+=f*(c/2);break;case o.LINE_STRIP:n.lines+=f*(c-1);break;case o.LINE_LOOP:n.lines+=f*c;break;case o.POINTS:n.points+=f*c;break;default:rt("WebGLInfo: Unknown draw mode:",u);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:a}}function FA(o,e,n){const a=new WeakMap,r=new tn;function c(u,f,p){const d=u.morphTargetInfluences,_=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,g=_!==void 0?_.length:0;let v=a.get(f);if(v===void 0||v.count!==g){let w=function(){W.dispose(),a.delete(f),f.removeEventListener("dispose",w)};var x=w;v!==void 0&&v.texture.dispose();const b=f.morphAttributes.position!==void 0,T=f.morphAttributes.normal!==void 0,M=f.morphAttributes.color!==void 0,y=f.morphAttributes.position||[],U=f.morphAttributes.normal||[],N=f.morphAttributes.color||[];let D=0;b===!0&&(D=1),T===!0&&(D=2),M===!0&&(D=3);let P=f.attributes.position.count*D,F=1;P>e.maxTextureSize&&(F=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const O=new Float32Array(P*F*4*g),W=new Fx(O,P,F,g);W.type=Ti,W.needsUpdate=!0;const A=D*4;for(let V=0;V<g;V++){const Q=y[V],J=U[V],ue=N[V],ce=P*F*4*V;for(let B=0;B<Q.count;B++){const H=B*A;b===!0&&(r.fromBufferAttribute(Q,B),O[ce+H+0]=r.x,O[ce+H+1]=r.y,O[ce+H+2]=r.z,O[ce+H+3]=0),T===!0&&(r.fromBufferAttribute(J,B),O[ce+H+4]=r.x,O[ce+H+5]=r.y,O[ce+H+6]=r.z,O[ce+H+7]=0),M===!0&&(r.fromBufferAttribute(ue,B),O[ce+H+8]=r.x,O[ce+H+9]=r.y,O[ce+H+10]=r.z,O[ce+H+11]=ue.itemSize===4?r.w:1)}}v={count:g,texture:W,size:new Dt(P,F)},a.set(f,v),f.addEventListener("dispose",w)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",u.morphTexture,n);else{let b=0;for(let M=0;M<d.length;M++)b+=d[M];const T=f.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",d)}p.getUniforms().setValue(o,"morphTargetsTexture",v.texture,n),p.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:c}}function zA(o,e,n,a){let r=new WeakMap;function c(p){const d=a.render.frame,_=p.geometry,g=e.get(p,_);if(r.get(g)!==d&&(e.update(g),r.set(g,d)),p.isInstancedMesh&&(p.hasEventListener("dispose",f)===!1&&p.addEventListener("dispose",f),r.get(p)!==d&&(n.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,o.ARRAY_BUFFER),r.set(p,d))),p.isSkinnedMesh){const v=p.skeleton;r.get(v)!==d&&(v.update(),r.set(v,d))}return g}function u(){r=new WeakMap}function f(p){const d=p.target;d.removeEventListener("dispose",f),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:c,dispose:u}}const HA={[yx]:"LINEAR_TONE_MAPPING",[Sx]:"REINHARD_TONE_MAPPING",[Mx]:"CINEON_TONE_MAPPING",[bx]:"ACES_FILMIC_TONE_MAPPING",[Tx]:"AGX_TONE_MAPPING",[Ax]:"NEUTRAL_TONE_MAPPING",[Ex]:"CUSTOM_TONE_MAPPING"};function GA(o,e,n,a,r){const c=new Qi(e,n,{type:o,depthBuffer:a,stencilBuffer:r}),u=new Qi(e,n,{type:La,depthBuffer:!1,stencilBuffer:!1}),f=new ti;f.setAttribute("position",new Wn([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Wn([0,2,0,0,2,0],2));const p=new oE({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Yn(f,p),_=new Hu(-1,1,1,-1,0,1);let g=null,v=null,x=!1,b,T=null,M=[],y=!1;this.setSize=function(U,N){c.setSize(U,N),u.setSize(U,N);for(let D=0;D<M.length;D++){const P=M[D];P.setSize&&P.setSize(U,N)}},this.setEffects=function(U){M=U,y=M.length>0&&M[0].isRenderPass===!0;const N=c.width,D=c.height;for(let P=0;P<M.length;P++){const F=M[P];F.setSize&&F.setSize(N,D)}},this.begin=function(U,N){if(x||U.toneMapping===Ki&&M.length===0)return!1;if(T=N,N!==null){const D=N.width,P=N.height;(c.width!==D||c.height!==P)&&this.setSize(D,P)}return y===!1&&U.setRenderTarget(c),b=U.toneMapping,U.toneMapping=Ki,!0},this.hasRenderPass=function(){return y},this.end=function(U,N){U.toneMapping=b,x=!0;let D=c,P=u;for(let F=0;F<M.length;F++){const O=M[F];if(O.enabled!==!1&&(O.render(U,P,D,N),O.needsSwap!==!1)){const W=D;D=P,P=W}}if(g!==U.outputColorSpace||v!==U.toneMapping){g=U.outputColorSpace,v=U.toneMapping,p.defines={},wt.getTransfer(g)===Xt&&(p.defines.SRGB_TRANSFER="");const F=HA[v];F&&(p.defines[F]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,U.setRenderTarget(T),U.render(d,_),T=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){c.dispose(),u.dispose(),f.dispose(),p.dispose()}}const ny=new En,Dp=new Ll(1,1),iy=new Fx,ay=new wb,sy=new Wx,Wv=[],qv=[],Yv=new Float32Array(16),jv=new Float32Array(9),Zv=new Float32Array(4);function _o(o,e,n){const a=o[0];if(a<=0||a>0)return o;const r=e*n;let c=Wv[r];if(c===void 0&&(c=new Float32Array(r),Wv[r]=c),e!==0){a.toArray(c,0);for(let u=1,f=0;u!==e;++u)f+=n,o[u].toArray(c,f)}return c}function yn(o,e){if(o.length!==e.length)return!1;for(let n=0,a=o.length;n<a;n++)if(o[n]!==e[n])return!1;return!0}function Sn(o,e){for(let n=0,a=e.length;n<a;n++)o[n]=e[n]}function Vu(o,e){let n=qv[e];n===void 0&&(n=new Int32Array(e),qv[e]=n);for(let a=0;a!==e;++a)n[a]=o.allocateTextureUnit();return n}function VA(o,e){const n=this.cache;n[0]!==e&&(o.uniform1f(this.addr,e),n[0]=e)}function kA(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;o.uniform2fv(this.addr,e),Sn(n,e)}}function XA(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(yn(n,e))return;o.uniform3fv(this.addr,e),Sn(n,e)}}function WA(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;o.uniform4fv(this.addr,e),Sn(n,e)}}function qA(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(yn(n,e))return;o.uniformMatrix2fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,a))return;Zv.set(a),o.uniformMatrix2fv(this.addr,!1,Zv),Sn(n,a)}}function YA(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(yn(n,e))return;o.uniformMatrix3fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,a))return;jv.set(a),o.uniformMatrix3fv(this.addr,!1,jv),Sn(n,a)}}function jA(o,e){const n=this.cache,a=e.elements;if(a===void 0){if(yn(n,e))return;o.uniformMatrix4fv(this.addr,!1,e),Sn(n,e)}else{if(yn(n,a))return;Yv.set(a),o.uniformMatrix4fv(this.addr,!1,Yv),Sn(n,a)}}function ZA(o,e){const n=this.cache;n[0]!==e&&(o.uniform1i(this.addr,e),n[0]=e)}function KA(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;o.uniform2iv(this.addr,e),Sn(n,e)}}function QA(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;o.uniform3iv(this.addr,e),Sn(n,e)}}function JA(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;o.uniform4iv(this.addr,e),Sn(n,e)}}function $A(o,e){const n=this.cache;n[0]!==e&&(o.uniform1ui(this.addr,e),n[0]=e)}function eR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(yn(n,e))return;o.uniform2uiv(this.addr,e),Sn(n,e)}}function tR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(yn(n,e))return;o.uniform3uiv(this.addr,e),Sn(n,e)}}function nR(o,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(yn(n,e))return;o.uniform4uiv(this.addr,e),Sn(n,e)}}function iR(o,e,n){const a=this.cache,r=n.allocateTextureUnit();a[0]!==r&&(o.uniform1i(this.addr,r),a[0]=r);let c;this.type===o.SAMPLER_2D_SHADOW?(Dp.compareFunction=n.isReversedDepthBuffer()?Xp:kp,c=Dp):c=ny,n.setTexture2D(e||c,r)}function aR(o,e,n){const a=this.cache,r=n.allocateTextureUnit();a[0]!==r&&(o.uniform1i(this.addr,r),a[0]=r),n.setTexture3D(e||ay,r)}function sR(o,e,n){const a=this.cache,r=n.allocateTextureUnit();a[0]!==r&&(o.uniform1i(this.addr,r),a[0]=r),n.setTextureCube(e||sy,r)}function rR(o,e,n){const a=this.cache,r=n.allocateTextureUnit();a[0]!==r&&(o.uniform1i(this.addr,r),a[0]=r),n.setTexture2DArray(e||iy,r)}function oR(o){switch(o){case 5126:return VA;case 35664:return kA;case 35665:return XA;case 35666:return WA;case 35674:return qA;case 35675:return YA;case 35676:return jA;case 5124:case 35670:return ZA;case 35667:case 35671:return KA;case 35668:case 35672:return QA;case 35669:case 35673:return JA;case 5125:return $A;case 36294:return eR;case 36295:return tR;case 36296:return nR;case 35678:case 36198:case 36298:case 36306:case 35682:return iR;case 35679:case 36299:case 36307:return aR;case 35680:case 36300:case 36308:case 36293:return sR;case 36289:case 36303:case 36311:case 36292:return rR}}function lR(o,e){o.uniform1fv(this.addr,e)}function cR(o,e){const n=_o(e,this.size,2);o.uniform2fv(this.addr,n)}function uR(o,e){const n=_o(e,this.size,3);o.uniform3fv(this.addr,n)}function fR(o,e){const n=_o(e,this.size,4);o.uniform4fv(this.addr,n)}function hR(o,e){const n=_o(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,n)}function dR(o,e){const n=_o(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,n)}function pR(o,e){const n=_o(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,n)}function mR(o,e){o.uniform1iv(this.addr,e)}function gR(o,e){o.uniform2iv(this.addr,e)}function _R(o,e){o.uniform3iv(this.addr,e)}function vR(o,e){o.uniform4iv(this.addr,e)}function xR(o,e){o.uniform1uiv(this.addr,e)}function yR(o,e){o.uniform2uiv(this.addr,e)}function SR(o,e){o.uniform3uiv(this.addr,e)}function MR(o,e){o.uniform4uiv(this.addr,e)}function bR(o,e,n){const a=this.cache,r=e.length,c=Vu(n,r);yn(a,c)||(o.uniform1iv(this.addr,c),Sn(a,c));let u;this.type===o.SAMPLER_2D_SHADOW?u=Dp:u=ny;for(let f=0;f!==r;++f)n.setTexture2D(e[f]||u,c[f])}function ER(o,e,n){const a=this.cache,r=e.length,c=Vu(n,r);yn(a,c)||(o.uniform1iv(this.addr,c),Sn(a,c));for(let u=0;u!==r;++u)n.setTexture3D(e[u]||ay,c[u])}function TR(o,e,n){const a=this.cache,r=e.length,c=Vu(n,r);yn(a,c)||(o.uniform1iv(this.addr,c),Sn(a,c));for(let u=0;u!==r;++u)n.setTextureCube(e[u]||sy,c[u])}function AR(o,e,n){const a=this.cache,r=e.length,c=Vu(n,r);yn(a,c)||(o.uniform1iv(this.addr,c),Sn(a,c));for(let u=0;u!==r;++u)n.setTexture2DArray(e[u]||iy,c[u])}function RR(o){switch(o){case 5126:return lR;case 35664:return cR;case 35665:return uR;case 35666:return fR;case 35674:return hR;case 35675:return dR;case 35676:return pR;case 5124:case 35670:return mR;case 35667:case 35671:return gR;case 35668:case 35672:return _R;case 35669:case 35673:return vR;case 5125:return xR;case 36294:return yR;case 36295:return SR;case 36296:return MR;case 35678:case 36198:case 36298:case 36306:case 35682:return bR;case 35679:case 36299:case 36307:return ER;case 35680:case 36300:case 36308:case 36293:return TR;case 36289:case 36303:case 36311:case 36292:return AR}}class CR{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.setValue=oR(n.type)}}class wR{constructor(e,n,a){this.id=e,this.addr=a,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=RR(n.type)}}class DR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,a){const r=this.seq;for(let c=0,u=r.length;c!==u;++c){const f=r[c];f.setValue(e,n[f.id],a)}}}const Ud=/(\w+)(\])?(\[|\.)?/g;function Kv(o,e){o.seq.push(e),o.map[e.id]=e}function NR(o,e,n){const a=o.name,r=a.length;for(Ud.lastIndex=0;;){const c=Ud.exec(a),u=Ud.lastIndex;let f=c[1];const p=c[2]==="]",d=c[3];if(p&&(f=f|0),d===void 0||d==="["&&u+2===r){Kv(n,d===void 0?new CR(f,o,e):new wR(f,o,e));break}else{let g=n.map[f];g===void 0&&(g=new DR(f),Kv(n,g)),n=g}}}class Cu{constructor(e,n){this.seq=[],this.map={};const a=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let u=0;u<a;++u){const f=e.getActiveUniform(n,u),p=e.getUniformLocation(n,f.name);NR(f,p,this)}const r=[],c=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(u):c.push(u);r.length>0&&(this.seq=r.concat(c))}setValue(e,n,a,r){const c=this.map[n];c!==void 0&&c.setValue(e,a,r)}setOptional(e,n,a){const r=n[a];r!==void 0&&this.setValue(e,a,r)}static upload(e,n,a,r){for(let c=0,u=n.length;c!==u;++c){const f=n[c],p=a[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,r)}}static seqWithValue(e,n){const a=[];for(let r=0,c=e.length;r!==c;++r){const u=e[r];u.id in n&&a.push(u)}return a}}function Qv(o,e,n){const a=o.createShader(e);return o.shaderSource(a,n),o.compileShader(a),a}const UR=37297;let LR=0;function OR(o,e){const n=o.split(`
`),a=[],r=Math.max(e-6,0),c=Math.min(e+6,n.length);for(let u=r;u<c;u++){const f=u+1;a.push(`${f===e?">":" "} ${f}: ${n[u]}`)}return a.join(`
`)}const Jv=new _t;function IR(o){wt._getMatrix(Jv,wt.workingColorSpace,o);const e=`mat3( ${Jv.elements.map(n=>n.toFixed(4))} )`;switch(wt.getTransfer(o)){case Nu:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function $v(o,e,n){const a=o.getShaderParameter(e,o.COMPILE_STATUS),c=(o.getShaderInfoLog(e)||"").trim();if(a&&c==="")return"";const u=/ERROR: 0:(\d+)/.exec(c);if(u){const f=parseInt(u[1]);return n.toUpperCase()+`

`+c+`

`+OR(o.getShaderSource(e),f)}else return c}function PR(o,e){const n=IR(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}const BR={[yx]:"Linear",[Sx]:"Reinhard",[Mx]:"Cineon",[bx]:"ACESFilmic",[Tx]:"AgX",[Ax]:"Neutral",[Ex]:"Custom"};function FR(o,e){const n=BR[e];return n===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const yu=new Z;function zR(){wt.getLuminanceCoefficients(yu);const o=yu.x.toFixed(4),e=yu.y.toFixed(4),n=yu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(El).join(`
`)}function GR(o){const e=[];for(const n in o){const a=o[n];a!==!1&&e.push("#define "+n+" "+a)}return e.join(`
`)}function VR(o,e){const n={},a=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let r=0;r<a;r++){const c=o.getActiveAttrib(e,r),u=c.name;let f=1;c.type===o.FLOAT_MAT2&&(f=2),c.type===o.FLOAT_MAT3&&(f=3),c.type===o.FLOAT_MAT4&&(f=4),n[u]={type:c.type,location:o.getAttribLocation(e,u),locationSize:f}}return n}function El(o){return o!==""}function ex(o,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function tx(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Np(o){return o.replace(kR,WR)}const XR=new Map;function WR(o,e){let n=xt[e];if(n===void 0){const a=XR.get(e);if(a!==void 0)n=xt[a],$e('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,a);else throw new Error("Can not resolve #include <"+e+">")}return Np(n)}const qR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nx(o){return o.replace(qR,YR)}function YR(o,e,n,a){let r="";for(let c=parseInt(e);c<parseInt(n);c++)r+=a.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return r}function ix(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const jR={[Mu]:"SHADOWMAP_TYPE_PCF",[Ml]:"SHADOWMAP_TYPE_VSM"};function ZR(o){return jR[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const KR={[Ks]:"ENVMAP_TYPE_CUBE",[ao]:"ENVMAP_TYPE_CUBE",[Pu]:"ENVMAP_TYPE_CUBE_UV"};function QR(o){return o.envMap===!1?"ENVMAP_TYPE_CUBE":KR[o.envMapMode]||"ENVMAP_TYPE_CUBE"}const JR={[ao]:"ENVMAP_MODE_REFRACTION"};function $R(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":JR[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const e2={[xx]:"ENVMAP_BLENDING_MULTIPLY",[WM]:"ENVMAP_BLENDING_MIX",[qM]:"ENVMAP_BLENDING_ADD"};function t2(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":e2[o.combine]||"ENVMAP_BLENDING_NONE"}function n2(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,a=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:a,maxMip:n}}function i2(o,e,n,a){const r=o.getContext(),c=n.defines;let u=n.vertexShader,f=n.fragmentShader;const p=ZR(n),d=QR(n),_=$R(n),g=t2(n),v=n2(n),x=HR(n),b=GR(c),T=r.createProgram();let M,y,U=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(M=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(El).join(`
`),M.length>0&&(M+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b].filter(El).join(`
`),y.length>0&&(y+=`
`)):(M=[ix(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+_:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(El).join(`
`),y=[ix(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,b,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.envMap?"#define "+_:"",n.envMap?"#define "+g:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Ki?"#define TONE_MAPPING":"",n.toneMapping!==Ki?xt.tonemapping_pars_fragment:"",n.toneMapping!==Ki?FR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,PR("linearToOutputTexel",n.outputColorSpace),zR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(El).join(`
`)),u=Np(u),u=ex(u,n),u=tx(u,n),f=Np(f),f=ex(f,n),f=tx(f,n),u=nx(u),f=nx(f),n.isRawShaderMaterial!==!0&&(U=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,y=["#define varying in",n.glslVersion===nv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===nv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const N=U+M+u,D=U+y+f,P=Qv(r,r.VERTEX_SHADER,N),F=Qv(r,r.FRAGMENT_SHADER,D);r.attachShader(T,P),r.attachShader(T,F),n.index0AttributeName!==void 0?r.bindAttribLocation(T,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(T,0,"position"),r.linkProgram(T);function O(V){if(o.debug.checkShaderErrors){const Q=r.getProgramInfoLog(T)||"",J=r.getShaderInfoLog(P)||"",ue=r.getShaderInfoLog(F)||"",ce=Q.trim(),B=J.trim(),H=ue.trim();let ie=!0,Me=!0;if(r.getProgramParameter(T,r.LINK_STATUS)===!1)if(ie=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(r,T,P,F);else{const ye=$v(r,P,"vertex"),I=$v(r,F,"fragment");rt("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(T,r.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+ce+`
`+ye+`
`+I)}else ce!==""?$e("WebGLProgram: Program Info Log:",ce):(B===""||H==="")&&(Me=!1);Me&&(V.diagnostics={runnable:ie,programLog:ce,vertexShader:{log:B,prefix:M},fragmentShader:{log:H,prefix:y}})}r.deleteShader(P),r.deleteShader(F),W=new Cu(r,T),A=VR(r,T)}let W;this.getUniforms=function(){return W===void 0&&O(this),W};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let w=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(T,UR)),w},this.destroy=function(){a.releaseStatesOfProgram(this),r.deleteProgram(T),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=LR++,this.cacheKey=e,this.usedTimes=1,this.program=T,this.vertexShader=P,this.fragmentShader=F,this}let a2=0;class s2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,a=e.fragmentShader,r=this._getShaderStage(n),c=this._getShaderStage(a),u=this._getShaderCacheForMaterial(e);return u.has(r)===!1&&(u.add(r),r.usedTimes++),u.has(c)===!1&&(u.add(c),c.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const a of n)a.usedTimes--,a.usedTimes===0&&this.shaderCache.delete(a.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let a=n.get(e);return a===void 0&&(a=new Set,n.set(e,a)),a}_getShaderStage(e){const n=this.shaderCache;let a=n.get(e);return a===void 0&&(a=new r2(e),n.set(e,a)),a}}class r2{constructor(e){this.id=a2++,this.code=e,this.usedTimes=0}}function o2(o,e,n,a,r,c,u){const f=new zx,p=new s2,d=new Set,_=[],g=new Map,v=r.logarithmicDepthBuffer;let x=r.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(A){return d.add(A),A===0?"uv":`uv${A}`}function M(A,w,V,Q,J){const ue=Q.fog,ce=J.geometry,B=A.isMeshStandardMaterial?Q.environment:null,H=(A.isMeshStandardMaterial?n:e).get(A.envMap||B),ie=H&&H.mapping===Pu?H.image.height:null,Me=b[A.type];A.precision!==null&&(x=r.getMaxPrecision(A.precision),x!==A.precision&&$e("WebGLProgram.getParameters:",A.precision,"not supported, using",x,"instead."));const ye=ce.morphAttributes.position||ce.morphAttributes.normal||ce.morphAttributes.color,I=ye!==void 0?ye.length:0;let ne=0;ce.morphAttributes.position!==void 0&&(ne=1),ce.morphAttributes.normal!==void 0&&(ne=2),ce.morphAttributes.color!==void 0&&(ne=3);let ge,Ce,He,te;if(Me){const Nt=Yi[Me];ge=Nt.vertexShader,Ce=Nt.fragmentShader}else ge=A.vertexShader,Ce=A.fragmentShader,p.update(A),He=p.getVertexShaderID(A),te=p.getFragmentShaderID(A);const he=o.getRenderTarget(),re=o.state.buffers.depth.getReversed(),Te=J.isInstancedMesh===!0,be=J.isBatchedMesh===!0,je=!!A.map,ut=!!A.matcap,at=!!H,ot=!!A.aoMap,pt=!!A.lightMap,st=!!A.bumpMap,Qt=!!A.normalMap,G=!!A.displacementMap,Ot=!!A.emissiveMap,St=!!A.metalnessMap,It=!!A.roughnessMap,We=A.anisotropy>0,L=A.clearcoat>0,E=A.dispersion>0,q=A.iridescence>0,de=A.sheen>0,xe=A.transmission>0,fe=We&&!!A.anisotropyMap,Ye=L&&!!A.clearcoatMap,De=L&&!!A.clearcoatNormalMap,Ue=L&&!!A.clearcoatRoughnessMap,Ve=q&&!!A.iridescenceMap,Se=q&&!!A.iridescenceThicknessMap,Ae=de&&!!A.sheenColorMap,Pe=de&&!!A.sheenRoughnessMap,Fe=!!A.specularMap,Ne=!!A.specularColorMap,mt=!!A.specularIntensityMap,X=xe&&!!A.transmissionMap,Oe=xe&&!!A.thicknessMap,Re=!!A.gradientMap,ze=!!A.alphaMap,Ee=A.alphaTest>0,ve=!!A.alphaHash,we=!!A.extensions;let lt=Ki;A.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(lt=o.toneMapping);const Ht={shaderID:Me,shaderType:A.type,shaderName:A.name,vertexShader:ge,fragmentShader:Ce,defines:A.defines,customVertexShaderID:He,customFragmentShaderID:te,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:x,batching:be,batchingColor:be&&J._colorsTexture!==null,instancing:Te,instancingColor:Te&&J.instanceColor!==null,instancingMorph:Te&&J.morphTexture!==null,outputColorSpace:he===null?o.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:qn,alphaToCoverage:!!A.alphaToCoverage,map:je,matcap:ut,envMap:at,envMapMode:at&&H.mapping,envMapCubeUVHeight:ie,aoMap:ot,lightMap:pt,bumpMap:st,normalMap:Qt,displacementMap:G,emissiveMap:Ot,normalMapObjectSpace:Qt&&A.normalMapType===QM,normalMapTangentSpace:Qt&&A.normalMapType===Px,metalnessMap:St,roughnessMap:It,anisotropy:We,anisotropyMap:fe,clearcoat:L,clearcoatMap:Ye,clearcoatNormalMap:De,clearcoatRoughnessMap:Ue,dispersion:E,iridescence:q,iridescenceMap:Ve,iridescenceThicknessMap:Se,sheen:de,sheenColorMap:Ae,sheenRoughnessMap:Pe,specularMap:Fe,specularColorMap:Ne,specularIntensityMap:mt,transmission:xe,transmissionMap:X,thicknessMap:Oe,gradientMap:Re,opaque:A.transparent===!1&&A.blending===Jr&&A.alphaToCoverage===!1,alphaMap:ze,alphaTest:Ee,alphaHash:ve,combine:A.combine,mapUv:je&&T(A.map.channel),aoMapUv:ot&&T(A.aoMap.channel),lightMapUv:pt&&T(A.lightMap.channel),bumpMapUv:st&&T(A.bumpMap.channel),normalMapUv:Qt&&T(A.normalMap.channel),displacementMapUv:G&&T(A.displacementMap.channel),emissiveMapUv:Ot&&T(A.emissiveMap.channel),metalnessMapUv:St&&T(A.metalnessMap.channel),roughnessMapUv:It&&T(A.roughnessMap.channel),anisotropyMapUv:fe&&T(A.anisotropyMap.channel),clearcoatMapUv:Ye&&T(A.clearcoatMap.channel),clearcoatNormalMapUv:De&&T(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ue&&T(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&T(A.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&T(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&T(A.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&T(A.sheenRoughnessMap.channel),specularMapUv:Fe&&T(A.specularMap.channel),specularColorMapUv:Ne&&T(A.specularColorMap.channel),specularIntensityMapUv:mt&&T(A.specularIntensityMap.channel),transmissionMapUv:X&&T(A.transmissionMap.channel),thicknessMapUv:Oe&&T(A.thicknessMap.channel),alphaMapUv:ze&&T(A.alphaMap.channel),vertexTangents:!!ce.attributes.tangent&&(Qt||We),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ce.attributes.color&&ce.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!ce.attributes.uv&&(je||ze),fog:!!ue,useFog:A.fog===!0,fogExp2:!!ue&&ue.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:re,skinning:J.isSkinnedMesh===!0,morphTargets:ce.morphAttributes.position!==void 0,morphNormals:ce.morphAttributes.normal!==void 0,morphColors:ce.morphAttributes.color!==void 0,morphTargetsCount:I,morphTextureStride:ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:A.dithering,shadowMapEnabled:o.shadowMap.enabled&&V.length>0,shadowMapType:o.shadowMap.type,toneMapping:lt,decodeVideoTexture:je&&A.map.isVideoTexture===!0&&wt.getTransfer(A.map.colorSpace)===Xt,decodeVideoTextureEmissive:Ot&&A.emissiveMap.isVideoTexture===!0&&wt.getTransfer(A.emissiveMap.colorSpace)===Xt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Pi,flipSided:A.side===ei,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:we&&A.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&A.extensions.multiDraw===!0||be)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ht.vertexUv1s=d.has(1),Ht.vertexUv2s=d.has(2),Ht.vertexUv3s=d.has(3),d.clear(),Ht}function y(A){const w=[];if(A.shaderID?w.push(A.shaderID):(w.push(A.customVertexShaderID),w.push(A.customFragmentShaderID)),A.defines!==void 0)for(const V in A.defines)w.push(V),w.push(A.defines[V]);return A.isRawShaderMaterial===!1&&(U(w,A),N(w,A),w.push(o.outputColorSpace)),w.push(A.customProgramCacheKey),w.join()}function U(A,w){A.push(w.precision),A.push(w.outputColorSpace),A.push(w.envMapMode),A.push(w.envMapCubeUVHeight),A.push(w.mapUv),A.push(w.alphaMapUv),A.push(w.lightMapUv),A.push(w.aoMapUv),A.push(w.bumpMapUv),A.push(w.normalMapUv),A.push(w.displacementMapUv),A.push(w.emissiveMapUv),A.push(w.metalnessMapUv),A.push(w.roughnessMapUv),A.push(w.anisotropyMapUv),A.push(w.clearcoatMapUv),A.push(w.clearcoatNormalMapUv),A.push(w.clearcoatRoughnessMapUv),A.push(w.iridescenceMapUv),A.push(w.iridescenceThicknessMapUv),A.push(w.sheenColorMapUv),A.push(w.sheenRoughnessMapUv),A.push(w.specularMapUv),A.push(w.specularColorMapUv),A.push(w.specularIntensityMapUv),A.push(w.transmissionMapUv),A.push(w.thicknessMapUv),A.push(w.combine),A.push(w.fogExp2),A.push(w.sizeAttenuation),A.push(w.morphTargetsCount),A.push(w.morphAttributeCount),A.push(w.numDirLights),A.push(w.numPointLights),A.push(w.numSpotLights),A.push(w.numSpotLightMaps),A.push(w.numHemiLights),A.push(w.numRectAreaLights),A.push(w.numDirLightShadows),A.push(w.numPointLightShadows),A.push(w.numSpotLightShadows),A.push(w.numSpotLightShadowsWithMaps),A.push(w.numLightProbes),A.push(w.shadowMapType),A.push(w.toneMapping),A.push(w.numClippingPlanes),A.push(w.numClipIntersection),A.push(w.depthPacking)}function N(A,w){f.disableAll(),w.instancing&&f.enable(0),w.instancingColor&&f.enable(1),w.instancingMorph&&f.enable(2),w.matcap&&f.enable(3),w.envMap&&f.enable(4),w.normalMapObjectSpace&&f.enable(5),w.normalMapTangentSpace&&f.enable(6),w.clearcoat&&f.enable(7),w.iridescence&&f.enable(8),w.alphaTest&&f.enable(9),w.vertexColors&&f.enable(10),w.vertexAlphas&&f.enable(11),w.vertexUv1s&&f.enable(12),w.vertexUv2s&&f.enable(13),w.vertexUv3s&&f.enable(14),w.vertexTangents&&f.enable(15),w.anisotropy&&f.enable(16),w.alphaHash&&f.enable(17),w.batching&&f.enable(18),w.dispersion&&f.enable(19),w.batchingColor&&f.enable(20),w.gradientMap&&f.enable(21),A.push(f.mask),f.disableAll(),w.fog&&f.enable(0),w.useFog&&f.enable(1),w.flatShading&&f.enable(2),w.logarithmicDepthBuffer&&f.enable(3),w.reversedDepthBuffer&&f.enable(4),w.skinning&&f.enable(5),w.morphTargets&&f.enable(6),w.morphNormals&&f.enable(7),w.morphColors&&f.enable(8),w.premultipliedAlpha&&f.enable(9),w.shadowMapEnabled&&f.enable(10),w.doubleSided&&f.enable(11),w.flipSided&&f.enable(12),w.useDepthPacking&&f.enable(13),w.dithering&&f.enable(14),w.transmission&&f.enable(15),w.sheen&&f.enable(16),w.opaque&&f.enable(17),w.pointsUvs&&f.enable(18),w.decodeVideoTexture&&f.enable(19),w.decodeVideoTextureEmissive&&f.enable(20),w.alphaToCoverage&&f.enable(21),A.push(f.mask)}function D(A){const w=b[A.type];let V;if(w){const Q=Yi[w];V=Vb.clone(Q.uniforms)}else V=A.uniforms;return V}function P(A,w){let V=g.get(w);return V!==void 0?++V.usedTimes:(V=new i2(o,w,A,c),_.push(V),g.set(w,V)),V}function F(A){if(--A.usedTimes===0){const w=_.indexOf(A);_[w]=_[_.length-1],_.pop(),g.delete(A.cacheKey),A.destroy()}}function O(A){p.remove(A)}function W(){p.dispose()}return{getParameters:M,getProgramCacheKey:y,getUniforms:D,acquireProgram:P,releaseProgram:F,releaseShaderCache:O,programs:_,dispose:W}}function l2(){let o=new WeakMap;function e(u){return o.has(u)}function n(u){let f=o.get(u);return f===void 0&&(f={},o.set(u,f)),f}function a(u){o.delete(u)}function r(u,f,p){o.get(u)[f]=p}function c(){o=new WeakMap}return{has:e,get:n,remove:a,update:r,dispose:c}}function c2(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function ax(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function sx(){const o=[];let e=0;const n=[],a=[],r=[];function c(){e=0,n.length=0,a.length=0,r.length=0}function u(g,v,x,b,T,M){let y=o[e];return y===void 0?(y={id:g.id,object:g,geometry:v,material:x,groupOrder:b,renderOrder:g.renderOrder,z:T,group:M},o[e]=y):(y.id=g.id,y.object=g,y.geometry=v,y.material=x,y.groupOrder=b,y.renderOrder=g.renderOrder,y.z=T,y.group=M),e++,y}function f(g,v,x,b,T,M){const y=u(g,v,x,b,T,M);x.transmission>0?a.push(y):x.transparent===!0?r.push(y):n.push(y)}function p(g,v,x,b,T,M){const y=u(g,v,x,b,T,M);x.transmission>0?a.unshift(y):x.transparent===!0?r.unshift(y):n.unshift(y)}function d(g,v){n.length>1&&n.sort(g||c2),a.length>1&&a.sort(v||ax),r.length>1&&r.sort(v||ax)}function _(){for(let g=e,v=o.length;g<v;g++){const x=o[g];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:a,transparent:r,init:c,push:f,unshift:p,finish:_,sort:d}}function u2(){let o=new WeakMap;function e(a,r){const c=o.get(a);let u;return c===void 0?(u=new sx,o.set(a,[u])):r>=c.length?(u=new sx,c.push(u)):u=c[r],u}function n(){o=new WeakMap}return{get:e,dispose:n}}function f2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Z,color:new ht};break;case"SpotLight":n={position:new Z,direction:new Z,color:new ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Z,color:new ht,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Z,skyColor:new ht,groundColor:new ht};break;case"RectAreaLight":n={color:new ht,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return o[e.id]=n,n}}}function h2(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=n,n}}}let d2=0;function p2(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function m2(o){const e=new f2,n=h2(),a={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)a.probe.push(new Z);const r=new Z,c=new vt,u=new vt;function f(d){let _=0,g=0,v=0;for(let A=0;A<9;A++)a.probe[A].set(0,0,0);let x=0,b=0,T=0,M=0,y=0,U=0,N=0,D=0,P=0,F=0,O=0;d.sort(p2);for(let A=0,w=d.length;A<w;A++){const V=d[A],Q=V.color,J=V.intensity,ue=V.distance;let ce=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===ro?ce=V.shadow.map.texture:ce=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)_+=Q.r*J,g+=Q.g*J,v+=Q.b*J;else if(V.isLightProbe){for(let B=0;B<9;B++)a.probe[B].addScaledVector(V.sh.coefficients[B],J);O++}else if(V.isDirectionalLight){const B=e.get(V);if(B.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const H=V.shadow,ie=n.get(V);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,a.directionalShadow[x]=ie,a.directionalShadowMap[x]=ce,a.directionalShadowMatrix[x]=V.shadow.matrix,U++}a.directional[x]=B,x++}else if(V.isSpotLight){const B=e.get(V);B.position.setFromMatrixPosition(V.matrixWorld),B.color.copy(Q).multiplyScalar(J),B.distance=ue,B.coneCos=Math.cos(V.angle),B.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),B.decay=V.decay,a.spot[T]=B;const H=V.shadow;if(V.map&&(a.spotLightMap[P]=V.map,P++,H.updateMatrices(V),V.castShadow&&F++),a.spotLightMatrix[T]=H.matrix,V.castShadow){const ie=n.get(V);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,a.spotShadow[T]=ie,a.spotShadowMap[T]=ce,D++}T++}else if(V.isRectAreaLight){const B=e.get(V);B.color.copy(Q).multiplyScalar(J),B.halfWidth.set(V.width*.5,0,0),B.halfHeight.set(0,V.height*.5,0),a.rectArea[M]=B,M++}else if(V.isPointLight){const B=e.get(V);if(B.color.copy(V.color).multiplyScalar(V.intensity),B.distance=V.distance,B.decay=V.decay,V.castShadow){const H=V.shadow,ie=n.get(V);ie.shadowIntensity=H.intensity,ie.shadowBias=H.bias,ie.shadowNormalBias=H.normalBias,ie.shadowRadius=H.radius,ie.shadowMapSize=H.mapSize,ie.shadowCameraNear=H.camera.near,ie.shadowCameraFar=H.camera.far,a.pointShadow[b]=ie,a.pointShadowMap[b]=ce,a.pointShadowMatrix[b]=V.shadow.matrix,N++}a.point[b]=B,b++}else if(V.isHemisphereLight){const B=e.get(V);B.skyColor.copy(V.color).multiplyScalar(J),B.groundColor.copy(V.groundColor).multiplyScalar(J),a.hemi[y]=B,y++}}M>0&&(o.has("OES_texture_float_linear")===!0?(a.rectAreaLTC1=Be.LTC_FLOAT_1,a.rectAreaLTC2=Be.LTC_FLOAT_2):(a.rectAreaLTC1=Be.LTC_HALF_1,a.rectAreaLTC2=Be.LTC_HALF_2)),a.ambient[0]=_,a.ambient[1]=g,a.ambient[2]=v;const W=a.hash;(W.directionalLength!==x||W.pointLength!==b||W.spotLength!==T||W.rectAreaLength!==M||W.hemiLength!==y||W.numDirectionalShadows!==U||W.numPointShadows!==N||W.numSpotShadows!==D||W.numSpotMaps!==P||W.numLightProbes!==O)&&(a.directional.length=x,a.spot.length=T,a.rectArea.length=M,a.point.length=b,a.hemi.length=y,a.directionalShadow.length=U,a.directionalShadowMap.length=U,a.pointShadow.length=N,a.pointShadowMap.length=N,a.spotShadow.length=D,a.spotShadowMap.length=D,a.directionalShadowMatrix.length=U,a.pointShadowMatrix.length=N,a.spotLightMatrix.length=D+P-F,a.spotLightMap.length=P,a.numSpotLightShadowsWithMaps=F,a.numLightProbes=O,W.directionalLength=x,W.pointLength=b,W.spotLength=T,W.rectAreaLength=M,W.hemiLength=y,W.numDirectionalShadows=U,W.numPointShadows=N,W.numSpotShadows=D,W.numSpotMaps=P,W.numLightProbes=O,a.version=d2++)}function p(d,_){let g=0,v=0,x=0,b=0,T=0;const M=_.matrixWorldInverse;for(let y=0,U=d.length;y<U;y++){const N=d[y];if(N.isDirectionalLight){const D=a.directional[g];D.direction.setFromMatrixPosition(N.matrixWorld),r.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(M),g++}else if(N.isSpotLight){const D=a.spot[x];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),D.direction.setFromMatrixPosition(N.matrixWorld),r.setFromMatrixPosition(N.target.matrixWorld),D.direction.sub(r),D.direction.transformDirection(M),x++}else if(N.isRectAreaLight){const D=a.rectArea[b];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),u.identity(),c.copy(N.matrixWorld),c.premultiply(M),u.extractRotation(c),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),D.halfWidth.applyMatrix4(u),D.halfHeight.applyMatrix4(u),b++}else if(N.isPointLight){const D=a.point[v];D.position.setFromMatrixPosition(N.matrixWorld),D.position.applyMatrix4(M),v++}else if(N.isHemisphereLight){const D=a.hemi[T];D.direction.setFromMatrixPosition(N.matrixWorld),D.direction.transformDirection(M),T++}}}return{setup:f,setupView:p,state:a}}function rx(o){const e=new m2(o),n=[],a=[];function r(_){d.camera=_,n.length=0,a.length=0}function c(_){n.push(_)}function u(_){a.push(_)}function f(){e.setup(n)}function p(_){e.setupView(n,_)}const d={lightsArray:n,shadowsArray:a,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:f,setupLightsView:p,pushLight:c,pushShadow:u}}function g2(o){let e=new WeakMap;function n(r,c=0){const u=e.get(r);let f;return u===void 0?(f=new rx(o),e.set(r,[f])):c>=u.length?(f=new rx(o),u.push(f)):f=u[c],f}function a(){e=new WeakMap}return{get:n,dispose:a}}const _2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v2=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x2=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],y2=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],ox=new vt,yl=new Z,Ld=new Z;function S2(o,e,n){let a=new Kp;const r=new Dt,c=new Dt,u=new tn,f=new lE,p=new cE,d={},_=n.maxTextureSize,g={[Ua]:ei,[ei]:Ua,[Pi]:Pi},v=new ta({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:_2,fragmentShader:v2}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const b=new ti;b.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new Yn(b,v),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mu;let y=this.type;this.render=function(F,O,W){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||F.length===0)return;F.type===AM&&($e("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),F.type=Mu);const A=o.getRenderTarget(),w=o.getActiveCubeFace(),V=o.getActiveMipmapLevel(),Q=o.state;Q.setBlending(Da),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const J=y!==this.type;J&&O.traverse(function(ue){ue.material&&(Array.isArray(ue.material)?ue.material.forEach(ce=>ce.needsUpdate=!0):ue.material.needsUpdate=!0)});for(let ue=0,ce=F.length;ue<ce;ue++){const B=F[ue],H=B.shadow;if(H===void 0){$e("WebGLShadowMap:",B,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);const ie=H.getFrameExtents();if(r.multiply(ie),c.copy(H.mapSize),(r.x>_||r.y>_)&&(r.x>_&&(c.x=Math.floor(_/ie.x),r.x=c.x*ie.x,H.mapSize.x=c.x),r.y>_&&(c.y=Math.floor(_/ie.y),r.y=c.y*ie.y,H.mapSize.y=c.y)),H.map===null||J===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ml){if(B.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qi(r.x,r.y,{format:ro,type:La,minFilter:xn,magFilter:xn,generateMipmaps:!1}),H.map.texture.name=B.name+".shadowMap",H.map.depthTexture=new Ll(r.x,r.y,Ti),H.map.depthTexture.name=B.name+".shadowMapDepth",H.map.depthTexture.format=Oa,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=vn,H.map.depthTexture.magFilter=vn}else{B.isPointLight?(H.map=new qx(r.x),H.map.depthTexture=new sE(r.x,$i)):(H.map=new Qi(r.x,r.y),H.map.depthTexture=new Ll(r.x,r.y,$i)),H.map.depthTexture.name=B.name+".shadowMap",H.map.depthTexture.format=Oa;const ye=o.state.buffers.depth.getReversed();this.type===Mu?(H.map.depthTexture.compareFunction=ye?Xp:kp,H.map.depthTexture.minFilter=xn,H.map.depthTexture.magFilter=xn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=vn,H.map.depthTexture.magFilter=vn)}H.camera.updateProjectionMatrix()}const Me=H.map.isWebGLCubeRenderTarget?6:1;for(let ye=0;ye<Me;ye++){if(H.map.isWebGLCubeRenderTarget)o.setRenderTarget(H.map,ye),o.clear();else{ye===0&&(o.setRenderTarget(H.map),o.clear());const I=H.getViewport(ye);u.set(c.x*I.x,c.y*I.y,c.x*I.z,c.y*I.w),Q.viewport(u)}if(B.isPointLight){const I=H.camera,ne=H.matrix,ge=B.distance||I.far;ge!==I.far&&(I.far=ge,I.updateProjectionMatrix()),yl.setFromMatrixPosition(B.matrixWorld),I.position.copy(yl),Ld.copy(I.position),Ld.add(x2[ye]),I.up.copy(y2[ye]),I.lookAt(Ld),I.updateMatrixWorld(),ne.makeTranslation(-yl.x,-yl.y,-yl.z),ox.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ox,I.coordinateSystem,I.reversedDepth)}else H.updateMatrices(B);a=H.getFrustum(),D(O,W,H.camera,B,this.type)}H.isPointLightShadow!==!0&&this.type===Ml&&U(H,W),H.needsUpdate=!1}y=this.type,M.needsUpdate=!1,o.setRenderTarget(A,w,V)};function U(F,O){const W=e.update(T);v.defines.VSM_SAMPLES!==F.blurSamples&&(v.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Qi(r.x,r.y,{format:ro,type:La})),v.uniforms.shadow_pass.value=F.map.depthTexture,v.uniforms.resolution.value=F.mapSize,v.uniforms.radius.value=F.radius,o.setRenderTarget(F.mapPass),o.clear(),o.renderBufferDirect(O,null,W,v,T,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,o.setRenderTarget(F.map),o.clear(),o.renderBufferDirect(O,null,W,x,T,null)}function N(F,O,W,A){let w=null;const V=W.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(V!==void 0)w=V;else if(w=W.isPointLight===!0?p:f,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0||O.alphaToCoverage===!0){const Q=w.uuid,J=O.uuid;let ue=d[Q];ue===void 0&&(ue={},d[Q]=ue);let ce=ue[J];ce===void 0&&(ce=w.clone(),ue[J]=ce,O.addEventListener("dispose",P)),w=ce}if(w.visible=O.visible,w.wireframe=O.wireframe,A===Ml?w.side=O.shadowSide!==null?O.shadowSide:O.side:w.side=O.shadowSide!==null?O.shadowSide:g[O.side],w.alphaMap=O.alphaMap,w.alphaTest=O.alphaToCoverage===!0?.5:O.alphaTest,w.map=O.map,w.clipShadows=O.clipShadows,w.clippingPlanes=O.clippingPlanes,w.clipIntersection=O.clipIntersection,w.displacementMap=O.displacementMap,w.displacementScale=O.displacementScale,w.displacementBias=O.displacementBias,w.wireframeLinewidth=O.wireframeLinewidth,w.linewidth=O.linewidth,W.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const Q=o.properties.get(w);Q.light=W}return w}function D(F,O,W,A,w){if(F.visible===!1)return;if(F.layers.test(O.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Ml)&&(!F.frustumCulled||a.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,F.matrixWorld);const J=e.update(F),ue=F.material;if(Array.isArray(ue)){const ce=J.groups;for(let B=0,H=ce.length;B<H;B++){const ie=ce[B],Me=ue[ie.materialIndex];if(Me&&Me.visible){const ye=N(F,Me,A,w);F.onBeforeShadow(o,F,O,W,J,ye,ie),o.renderBufferDirect(W,null,J,ye,F,ie),F.onAfterShadow(o,F,O,W,J,ye,ie)}}}else if(ue.visible){const ce=N(F,ue,A,w);F.onBeforeShadow(o,F,O,W,J,ce,null),o.renderBufferDirect(W,null,J,ce,F,null),F.onAfterShadow(o,F,O,W,J,ce,null)}}const Q=F.children;for(let J=0,ue=Q.length;J<ue;J++)D(Q[J],O,W,A,w)}function P(F){F.target.removeEventListener("dispose",P);for(const W in d){const A=d[W],w=F.target.uuid;w in A&&(A[w].dispose(),delete A[w])}}}const M2={[zd]:Hd,[Gd]:Xd,[Vd]:Wd,[io]:kd,[Hd]:zd,[Xd]:Gd,[Wd]:Vd,[kd]:io};function b2(o,e){function n(){let X=!1;const Oe=new tn;let Re=null;const ze=new tn(0,0,0,0);return{setMask:function(Ee){Re!==Ee&&!X&&(o.colorMask(Ee,Ee,Ee,Ee),Re=Ee)},setLocked:function(Ee){X=Ee},setClear:function(Ee,ve,we,lt,Ht){Ht===!0&&(Ee*=lt,ve*=lt,we*=lt),Oe.set(Ee,ve,we,lt),ze.equals(Oe)===!1&&(o.clearColor(Ee,ve,we,lt),ze.copy(Oe))},reset:function(){X=!1,Re=null,ze.set(-1,0,0,0)}}}function a(){let X=!1,Oe=!1,Re=null,ze=null,Ee=null;return{setReversed:function(ve){if(Oe!==ve){const we=e.get("EXT_clip_control");ve?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),Oe=ve;const lt=Ee;Ee=null,this.setClear(lt)}},getReversed:function(){return Oe},setTest:function(ve){ve?he(o.DEPTH_TEST):re(o.DEPTH_TEST)},setMask:function(ve){Re!==ve&&!X&&(o.depthMask(ve),Re=ve)},setFunc:function(ve){if(Oe&&(ve=M2[ve]),ze!==ve){switch(ve){case zd:o.depthFunc(o.NEVER);break;case Hd:o.depthFunc(o.ALWAYS);break;case Gd:o.depthFunc(o.LESS);break;case io:o.depthFunc(o.LEQUAL);break;case Vd:o.depthFunc(o.EQUAL);break;case kd:o.depthFunc(o.GEQUAL);break;case Xd:o.depthFunc(o.GREATER);break;case Wd:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}ze=ve}},setLocked:function(ve){X=ve},setClear:function(ve){Ee!==ve&&(Oe&&(ve=1-ve),o.clearDepth(ve),Ee=ve)},reset:function(){X=!1,Re=null,ze=null,Ee=null,Oe=!1}}}function r(){let X=!1,Oe=null,Re=null,ze=null,Ee=null,ve=null,we=null,lt=null,Ht=null;return{setTest:function(Nt){X||(Nt?he(o.STENCIL_TEST):re(o.STENCIL_TEST))},setMask:function(Nt){Oe!==Nt&&!X&&(o.stencilMask(Nt),Oe=Nt)},setFunc:function(Nt,Pn,Ri){(Re!==Nt||ze!==Pn||Ee!==Ri)&&(o.stencilFunc(Nt,Pn,Ri),Re=Nt,ze=Pn,Ee=Ri)},setOp:function(Nt,Pn,Ri){(ve!==Nt||we!==Pn||lt!==Ri)&&(o.stencilOp(Nt,Pn,Ri),ve=Nt,we=Pn,lt=Ri)},setLocked:function(Nt){X=Nt},setClear:function(Nt){Ht!==Nt&&(o.clearStencil(Nt),Ht=Nt)},reset:function(){X=!1,Oe=null,Re=null,ze=null,Ee=null,ve=null,we=null,lt=null,Ht=null}}}const c=new n,u=new a,f=new r,p=new WeakMap,d=new WeakMap;let _={},g={},v=new WeakMap,x=[],b=null,T=!1,M=null,y=null,U=null,N=null,D=null,P=null,F=null,O=new ht(0,0,0),W=0,A=!1,w=null,V=null,Q=null,J=null,ue=null;const ce=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,H=0;const ie=o.getParameter(o.VERSION);ie.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(ie)[1]),B=H>=1):ie.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(ie)[1]),B=H>=2);let Me=null,ye={};const I=o.getParameter(o.SCISSOR_BOX),ne=o.getParameter(o.VIEWPORT),ge=new tn().fromArray(I),Ce=new tn().fromArray(ne);function He(X,Oe,Re,ze){const Ee=new Uint8Array(4),ve=o.createTexture();o.bindTexture(X,ve),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let we=0;we<Re;we++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Oe,0,o.RGBA,1,1,ze,0,o.RGBA,o.UNSIGNED_BYTE,Ee):o.texImage2D(Oe+we,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ee);return ve}const te={};te[o.TEXTURE_2D]=He(o.TEXTURE_2D,o.TEXTURE_2D,1),te[o.TEXTURE_CUBE_MAP]=He(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[o.TEXTURE_2D_ARRAY]=He(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),te[o.TEXTURE_3D]=He(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),u.setClear(1),f.setClear(0),he(o.DEPTH_TEST),u.setFunc(io),st(!1),Qt(Y_),he(o.CULL_FACE),ot(Da);function he(X){_[X]!==!0&&(o.enable(X),_[X]=!0)}function re(X){_[X]!==!1&&(o.disable(X),_[X]=!1)}function Te(X,Oe){return g[X]!==Oe?(o.bindFramebuffer(X,Oe),g[X]=Oe,X===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Oe),X===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Oe),!0):!1}function be(X,Oe){let Re=x,ze=!1;if(X){Re=v.get(Oe),Re===void 0&&(Re=[],v.set(Oe,Re));const Ee=X.textures;if(Re.length!==Ee.length||Re[0]!==o.COLOR_ATTACHMENT0){for(let ve=0,we=Ee.length;ve<we;ve++)Re[ve]=o.COLOR_ATTACHMENT0+ve;Re.length=Ee.length,ze=!0}}else Re[0]!==o.BACK&&(Re[0]=o.BACK,ze=!0);ze&&o.drawBuffers(Re)}function je(X){return b!==X?(o.useProgram(X),b=X,!0):!1}const ut={[qs]:o.FUNC_ADD,[CM]:o.FUNC_SUBTRACT,[wM]:o.FUNC_REVERSE_SUBTRACT};ut[DM]=o.MIN,ut[NM]=o.MAX;const at={[UM]:o.ZERO,[LM]:o.ONE,[OM]:o.SRC_COLOR,[Bd]:o.SRC_ALPHA,[HM]:o.SRC_ALPHA_SATURATE,[FM]:o.DST_COLOR,[PM]:o.DST_ALPHA,[IM]:o.ONE_MINUS_SRC_COLOR,[Fd]:o.ONE_MINUS_SRC_ALPHA,[zM]:o.ONE_MINUS_DST_COLOR,[BM]:o.ONE_MINUS_DST_ALPHA,[GM]:o.CONSTANT_COLOR,[VM]:o.ONE_MINUS_CONSTANT_COLOR,[kM]:o.CONSTANT_ALPHA,[XM]:o.ONE_MINUS_CONSTANT_ALPHA};function ot(X,Oe,Re,ze,Ee,ve,we,lt,Ht,Nt){if(X===Da){T===!0&&(re(o.BLEND),T=!1);return}if(T===!1&&(he(o.BLEND),T=!0),X!==RM){if(X!==M||Nt!==A){if((y!==qs||D!==qs)&&(o.blendEquation(o.FUNC_ADD),y=qs,D=qs),Nt)switch(X){case Jr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case j_:o.blendFunc(o.ONE,o.ONE);break;case Z_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case K_:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:rt("WebGLState: Invalid blending: ",X);break}else switch(X){case Jr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case j_:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case Z_:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case K_:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",X);break}U=null,N=null,P=null,F=null,O.set(0,0,0),W=0,M=X,A=Nt}return}Ee=Ee||Oe,ve=ve||Re,we=we||ze,(Oe!==y||Ee!==D)&&(o.blendEquationSeparate(ut[Oe],ut[Ee]),y=Oe,D=Ee),(Re!==U||ze!==N||ve!==P||we!==F)&&(o.blendFuncSeparate(at[Re],at[ze],at[ve],at[we]),U=Re,N=ze,P=ve,F=we),(lt.equals(O)===!1||Ht!==W)&&(o.blendColor(lt.r,lt.g,lt.b,Ht),O.copy(lt),W=Ht),M=X,A=!1}function pt(X,Oe){X.side===Pi?re(o.CULL_FACE):he(o.CULL_FACE);let Re=X.side===ei;Oe&&(Re=!Re),st(Re),X.blending===Jr&&X.transparent===!1?ot(Da):ot(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),u.setFunc(X.depthFunc),u.setTest(X.depthTest),u.setMask(X.depthWrite),c.setMask(X.colorWrite);const ze=X.stencilWrite;f.setTest(ze),ze&&(f.setMask(X.stencilWriteMask),f.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),f.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ot(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?he(o.SAMPLE_ALPHA_TO_COVERAGE):re(o.SAMPLE_ALPHA_TO_COVERAGE)}function st(X){w!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),w=X)}function Qt(X){X!==EM?(he(o.CULL_FACE),X!==V&&(X===Y_?o.cullFace(o.BACK):X===TM?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):re(o.CULL_FACE),V=X}function G(X){X!==Q&&(B&&o.lineWidth(X),Q=X)}function Ot(X,Oe,Re){X?(he(o.POLYGON_OFFSET_FILL),(J!==Oe||ue!==Re)&&(o.polygonOffset(Oe,Re),J=Oe,ue=Re)):re(o.POLYGON_OFFSET_FILL)}function St(X){X?he(o.SCISSOR_TEST):re(o.SCISSOR_TEST)}function It(X){X===void 0&&(X=o.TEXTURE0+ce-1),Me!==X&&(o.activeTexture(X),Me=X)}function We(X,Oe,Re){Re===void 0&&(Me===null?Re=o.TEXTURE0+ce-1:Re=Me);let ze=ye[Re];ze===void 0&&(ze={type:void 0,texture:void 0},ye[Re]=ze),(ze.type!==X||ze.texture!==Oe)&&(Me!==Re&&(o.activeTexture(Re),Me=Re),o.bindTexture(X,Oe||te[X]),ze.type=X,ze.texture=Oe)}function L(){const X=ye[Me];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function E(){try{o.compressedTexImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function q(){try{o.compressedTexImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function de(){try{o.texSubImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function xe(){try{o.texSubImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function fe(){try{o.compressedTexSubImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ye(){try{o.compressedTexSubImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function De(){try{o.texStorage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ue(){try{o.texStorage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ve(){try{o.texImage2D(...arguments)}catch(X){rt("WebGLState:",X)}}function Se(){try{o.texImage3D(...arguments)}catch(X){rt("WebGLState:",X)}}function Ae(X){ge.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),ge.copy(X))}function Pe(X){Ce.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),Ce.copy(X))}function Fe(X,Oe){let Re=d.get(Oe);Re===void 0&&(Re=new WeakMap,d.set(Oe,Re));let ze=Re.get(X);ze===void 0&&(ze=o.getUniformBlockIndex(Oe,X.name),Re.set(X,ze))}function Ne(X,Oe){const ze=d.get(Oe).get(X);p.get(Oe)!==ze&&(o.uniformBlockBinding(Oe,ze,X.__bindingPointIndex),p.set(Oe,ze))}function mt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),u.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),_={},Me=null,ye={},g={},v=new WeakMap,x=[],b=null,T=!1,M=null,y=null,U=null,N=null,D=null,P=null,F=null,O=new ht(0,0,0),W=0,A=!1,w=null,V=null,Q=null,J=null,ue=null,ge.set(0,0,o.canvas.width,o.canvas.height),Ce.set(0,0,o.canvas.width,o.canvas.height),c.reset(),u.reset(),f.reset()}return{buffers:{color:c,depth:u,stencil:f},enable:he,disable:re,bindFramebuffer:Te,drawBuffers:be,useProgram:je,setBlending:ot,setMaterial:pt,setFlipSided:st,setCullFace:Qt,setLineWidth:G,setPolygonOffset:Ot,setScissorTest:St,activeTexture:It,bindTexture:We,unbindTexture:L,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:Ve,texImage3D:Se,updateUBOMapping:Fe,uniformBlockBinding:Ne,texStorage2D:De,texStorage3D:Ue,texSubImage2D:de,texSubImage3D:xe,compressedTexSubImage2D:fe,compressedTexSubImage3D:Ye,scissor:Ae,viewport:Pe,reset:mt}}function E2(o,e,n,a,r,c,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Dt,_=new WeakMap;let g;const v=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(L,E){return x?new OffscreenCanvas(L,E):Nl("canvas")}function T(L,E,q){let de=1;const xe=We(L);if((xe.width>q||xe.height>q)&&(de=q/Math.max(xe.width,xe.height)),de<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const fe=Math.floor(de*xe.width),Ye=Math.floor(de*xe.height);g===void 0&&(g=b(fe,Ye));const De=E?b(fe,Ye):g;return De.width=fe,De.height=Ye,De.getContext("2d").drawImage(L,0,0,fe,Ye),$e("WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+fe+"x"+Ye+")."),De}else return"data"in L&&$e("WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),L;return L}function M(L){return L.generateMipmaps}function y(L){o.generateMipmap(L)}function U(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function N(L,E,q,de,xe=!1){if(L!==null){if(o[L]!==void 0)return o[L];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let fe=E;if(E===o.RED&&(q===o.FLOAT&&(fe=o.R32F),q===o.HALF_FLOAT&&(fe=o.R16F),q===o.UNSIGNED_BYTE&&(fe=o.R8)),E===o.RED_INTEGER&&(q===o.UNSIGNED_BYTE&&(fe=o.R8UI),q===o.UNSIGNED_SHORT&&(fe=o.R16UI),q===o.UNSIGNED_INT&&(fe=o.R32UI),q===o.BYTE&&(fe=o.R8I),q===o.SHORT&&(fe=o.R16I),q===o.INT&&(fe=o.R32I)),E===o.RG&&(q===o.FLOAT&&(fe=o.RG32F),q===o.HALF_FLOAT&&(fe=o.RG16F),q===o.UNSIGNED_BYTE&&(fe=o.RG8)),E===o.RG_INTEGER&&(q===o.UNSIGNED_BYTE&&(fe=o.RG8UI),q===o.UNSIGNED_SHORT&&(fe=o.RG16UI),q===o.UNSIGNED_INT&&(fe=o.RG32UI),q===o.BYTE&&(fe=o.RG8I),q===o.SHORT&&(fe=o.RG16I),q===o.INT&&(fe=o.RG32I)),E===o.RGB_INTEGER&&(q===o.UNSIGNED_BYTE&&(fe=o.RGB8UI),q===o.UNSIGNED_SHORT&&(fe=o.RGB16UI),q===o.UNSIGNED_INT&&(fe=o.RGB32UI),q===o.BYTE&&(fe=o.RGB8I),q===o.SHORT&&(fe=o.RGB16I),q===o.INT&&(fe=o.RGB32I)),E===o.RGBA_INTEGER&&(q===o.UNSIGNED_BYTE&&(fe=o.RGBA8UI),q===o.UNSIGNED_SHORT&&(fe=o.RGBA16UI),q===o.UNSIGNED_INT&&(fe=o.RGBA32UI),q===o.BYTE&&(fe=o.RGBA8I),q===o.SHORT&&(fe=o.RGBA16I),q===o.INT&&(fe=o.RGBA32I)),E===o.RGB&&(q===o.UNSIGNED_INT_5_9_9_9_REV&&(fe=o.RGB9_E5),q===o.UNSIGNED_INT_10F_11F_11F_REV&&(fe=o.R11F_G11F_B10F)),E===o.RGBA){const Ye=xe?Nu:wt.getTransfer(de);q===o.FLOAT&&(fe=o.RGBA32F),q===o.HALF_FLOAT&&(fe=o.RGBA16F),q===o.UNSIGNED_BYTE&&(fe=Ye===Xt?o.SRGB8_ALPHA8:o.RGBA8),q===o.UNSIGNED_SHORT_4_4_4_4&&(fe=o.RGBA4),q===o.UNSIGNED_SHORT_5_5_5_1&&(fe=o.RGB5_A1)}return(fe===o.R16F||fe===o.R32F||fe===o.RG16F||fe===o.RG32F||fe===o.RGBA16F||fe===o.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function D(L,E){let q;return L?E===null||E===$i||E===Cl?q=o.DEPTH24_STENCIL8:E===Ti?q=o.DEPTH32F_STENCIL8:E===Rl&&(q=o.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$i||E===Cl?q=o.DEPTH_COMPONENT24:E===Ti?q=o.DEPTH_COMPONENT32F:E===Rl&&(q=o.DEPTH_COMPONENT16),q}function P(L,E){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==xn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function F(L){const E=L.target;E.removeEventListener("dispose",F),W(E),E.isVideoTexture&&_.delete(E)}function O(L){const E=L.target;E.removeEventListener("dispose",O),w(E)}function W(L){const E=a.get(L);if(E.__webglInit===void 0)return;const q=L.source,de=v.get(q);if(de){const xe=de[E.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&A(L),Object.keys(de).length===0&&v.delete(q)}a.remove(L)}function A(L){const E=a.get(L);o.deleteTexture(E.__webglTexture);const q=L.source,de=v.get(q);delete de[E.__cacheKey],u.memory.textures--}function w(L){const E=a.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),a.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(E.__webglFramebuffer[de]))for(let xe=0;xe<E.__webglFramebuffer[de].length;xe++)o.deleteFramebuffer(E.__webglFramebuffer[de][xe]);else o.deleteFramebuffer(E.__webglFramebuffer[de]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[de])}else{if(Array.isArray(E.__webglFramebuffer))for(let de=0;de<E.__webglFramebuffer.length;de++)o.deleteFramebuffer(E.__webglFramebuffer[de]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let de=0;de<E.__webglColorRenderbuffer.length;de++)E.__webglColorRenderbuffer[de]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[de]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=L.textures;for(let de=0,xe=q.length;de<xe;de++){const fe=a.get(q[de]);fe.__webglTexture&&(o.deleteTexture(fe.__webglTexture),u.memory.textures--),a.remove(q[de])}a.remove(L)}let V=0;function Q(){V=0}function J(){const L=V;return L>=r.maxTextures&&$e("WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),V+=1,L}function ue(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function ce(L,E){const q=a.get(L);if(L.isVideoTexture&&St(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){const de=L.image;if(de===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{te(q,L,E);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(o.TEXTURE_2D,q.__webglTexture,o.TEXTURE0+E)}function B(L,E){const q=a.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){te(q,L,E);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(o.TEXTURE_2D_ARRAY,q.__webglTexture,o.TEXTURE0+E)}function H(L,E){const q=a.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){te(q,L,E);return}n.bindTexture(o.TEXTURE_3D,q.__webglTexture,o.TEXTURE0+E)}function ie(L,E){const q=a.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&q.__version!==L.version){he(q,L,E);return}n.bindTexture(o.TEXTURE_CUBE_MAP,q.__webglTexture,o.TEXTURE0+E)}const Me={[so]:o.REPEAT,[ji]:o.CLAMP_TO_EDGE,[Du]:o.MIRRORED_REPEAT},ye={[vn]:o.NEAREST,[Cx]:o.NEAREST_MIPMAP_NEAREST,[bl]:o.NEAREST_MIPMAP_LINEAR,[xn]:o.LINEAR,[bu]:o.LINEAR_MIPMAP_NEAREST,[Ca]:o.LINEAR_MIPMAP_LINEAR},I={[JM]:o.NEVER,[ib]:o.ALWAYS,[$M]:o.LESS,[kp]:o.LEQUAL,[eb]:o.EQUAL,[Xp]:o.GEQUAL,[tb]:o.GREATER,[nb]:o.NOTEQUAL};function ne(L,E){if(E.type===Ti&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===xn||E.magFilter===bu||E.magFilter===bl||E.magFilter===Ca||E.minFilter===xn||E.minFilter===bu||E.minFilter===bl||E.minFilter===Ca)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,Me[E.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Me[E.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Me[E.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,ye[E.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,ye[E.minFilter]),E.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,I[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===vn||E.minFilter!==bl&&E.minFilter!==Ca||E.type===Ti&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||a.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),a.get(E).__currentAnisotropy=E.anisotropy}}}function ge(L,E){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",F));const de=E.source;let xe=v.get(de);xe===void 0&&(xe={},v.set(de,xe));const fe=ue(E);if(fe!==L.__cacheKey){xe[fe]===void 0&&(xe[fe]={texture:o.createTexture(),usedTimes:0},u.memory.textures++,q=!0),xe[fe].usedTimes++;const Ye=xe[L.__cacheKey];Ye!==void 0&&(xe[L.__cacheKey].usedTimes--,Ye.usedTimes===0&&A(E)),L.__cacheKey=fe,L.__webglTexture=xe[fe].texture}return q}function Ce(L,E,q){return Math.floor(Math.floor(L/q)/E)}function He(L,E,q,de){const fe=L.updateRanges;if(fe.length===0)n.texSubImage2D(o.TEXTURE_2D,0,0,0,E.width,E.height,q,de,E.data);else{fe.sort((Se,Ae)=>Se.start-Ae.start);let Ye=0;for(let Se=1;Se<fe.length;Se++){const Ae=fe[Ye],Pe=fe[Se],Fe=Ae.start+Ae.count,Ne=Ce(Pe.start,E.width,4),mt=Ce(Ae.start,E.width,4);Pe.start<=Fe+1&&Ne===mt&&Ce(Pe.start+Pe.count-1,E.width,4)===Ne?Ae.count=Math.max(Ae.count,Pe.start+Pe.count-Ae.start):(++Ye,fe[Ye]=Pe)}fe.length=Ye+1;const De=o.getParameter(o.UNPACK_ROW_LENGTH),Ue=o.getParameter(o.UNPACK_SKIP_PIXELS),Ve=o.getParameter(o.UNPACK_SKIP_ROWS);o.pixelStorei(o.UNPACK_ROW_LENGTH,E.width);for(let Se=0,Ae=fe.length;Se<Ae;Se++){const Pe=fe[Se],Fe=Math.floor(Pe.start/4),Ne=Math.ceil(Pe.count/4),mt=Fe%E.width,X=Math.floor(Fe/E.width),Oe=Ne,Re=1;o.pixelStorei(o.UNPACK_SKIP_PIXELS,mt),o.pixelStorei(o.UNPACK_SKIP_ROWS,X),n.texSubImage2D(o.TEXTURE_2D,0,mt,X,Oe,Re,q,de,E.data)}L.clearUpdateRanges(),o.pixelStorei(o.UNPACK_ROW_LENGTH,De),o.pixelStorei(o.UNPACK_SKIP_PIXELS,Ue),o.pixelStorei(o.UNPACK_SKIP_ROWS,Ve)}}function te(L,E,q){let de=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(de=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(de=o.TEXTURE_3D);const xe=ge(L,E),fe=E.source;n.bindTexture(de,L.__webglTexture,o.TEXTURE0+q);const Ye=a.get(fe);if(fe.version!==Ye.__version||xe===!0){n.activeTexture(o.TEXTURE0+q);const De=wt.getPrimaries(wt.workingColorSpace),Ue=E.colorSpace===gs?null:wt.getPrimaries(E.colorSpace),Ve=E.colorSpace===gs||De===Ue?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Se=T(E.image,!1,r.maxTextureSize);Se=It(E,Se);const Ae=c.convert(E.format,E.colorSpace),Pe=c.convert(E.type);let Fe=N(E.internalFormat,Ae,Pe,E.colorSpace,E.isVideoTexture);ne(de,E);let Ne;const mt=E.mipmaps,X=E.isVideoTexture!==!0,Oe=Ye.__version===void 0||xe===!0,Re=fe.dataReady,ze=P(E,Se);if(E.isDepthTexture)Fe=D(E.format===js,E.type),Oe&&(X?n.texStorage2D(o.TEXTURE_2D,1,Fe,Se.width,Se.height):n.texImage2D(o.TEXTURE_2D,0,Fe,Se.width,Se.height,0,Ae,Pe,null));else if(E.isDataTexture)if(mt.length>0){X&&Oe&&n.texStorage2D(o.TEXTURE_2D,ze,Fe,mt[0].width,mt[0].height);for(let Ee=0,ve=mt.length;Ee<ve;Ee++)Ne=mt[Ee],X?Re&&n.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Ae,Pe,Ne.data):n.texImage2D(o.TEXTURE_2D,Ee,Fe,Ne.width,Ne.height,0,Ae,Pe,Ne.data);E.generateMipmaps=!1}else X?(Oe&&n.texStorage2D(o.TEXTURE_2D,ze,Fe,Se.width,Se.height),Re&&He(E,Se,Ae,Pe)):n.texImage2D(o.TEXTURE_2D,0,Fe,Se.width,Se.height,0,Ae,Pe,Se.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){X&&Oe&&n.texStorage3D(o.TEXTURE_2D_ARRAY,ze,Fe,mt[0].width,mt[0].height,Se.depth);for(let Ee=0,ve=mt.length;Ee<ve;Ee++)if(Ne=mt[Ee],E.format!==Ai)if(Ae!==null)if(X){if(Re)if(E.layerUpdates.size>0){const we=Fv(Ne.width,Ne.height,E.format,E.type);for(const lt of E.layerUpdates){const Ht=Ne.data.subarray(lt*we/Ne.data.BYTES_PER_ELEMENT,(lt+1)*we/Ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,lt,Ne.width,Ne.height,1,Ae,Ht)}E.clearLayerUpdates()}else n.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,Se.depth,Ae,Ne.data)}else n.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Ee,Fe,Ne.width,Ne.height,Se.depth,0,Ne.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Re&&n.texSubImage3D(o.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,Se.depth,Ae,Pe,Ne.data):n.texImage3D(o.TEXTURE_2D_ARRAY,Ee,Fe,Ne.width,Ne.height,Se.depth,0,Ae,Pe,Ne.data)}else{X&&Oe&&n.texStorage2D(o.TEXTURE_2D,ze,Fe,mt[0].width,mt[0].height);for(let Ee=0,ve=mt.length;Ee<ve;Ee++)Ne=mt[Ee],E.format!==Ai?Ae!==null?X?Re&&n.compressedTexSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Ae,Ne.data):n.compressedTexImage2D(o.TEXTURE_2D,Ee,Fe,Ne.width,Ne.height,0,Ne.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Re&&n.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Ae,Pe,Ne.data):n.texImage2D(o.TEXTURE_2D,Ee,Fe,Ne.width,Ne.height,0,Ae,Pe,Ne.data)}else if(E.isDataArrayTexture)if(X){if(Oe&&n.texStorage3D(o.TEXTURE_2D_ARRAY,ze,Fe,Se.width,Se.height,Se.depth),Re)if(E.layerUpdates.size>0){const Ee=Fv(Se.width,Se.height,E.format,E.type);for(const ve of E.layerUpdates){const we=Se.data.subarray(ve*Ee/Se.data.BYTES_PER_ELEMENT,(ve+1)*Ee/Se.data.BYTES_PER_ELEMENT);n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,ve,Se.width,Se.height,1,Ae,Pe,we)}E.clearLayerUpdates()}else n.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Se.width,Se.height,Se.depth,Ae,Pe,Se.data)}else n.texImage3D(o.TEXTURE_2D_ARRAY,0,Fe,Se.width,Se.height,Se.depth,0,Ae,Pe,Se.data);else if(E.isData3DTexture)X?(Oe&&n.texStorage3D(o.TEXTURE_3D,ze,Fe,Se.width,Se.height,Se.depth),Re&&n.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Se.width,Se.height,Se.depth,Ae,Pe,Se.data)):n.texImage3D(o.TEXTURE_3D,0,Fe,Se.width,Se.height,Se.depth,0,Ae,Pe,Se.data);else if(E.isFramebufferTexture){if(Oe)if(X)n.texStorage2D(o.TEXTURE_2D,ze,Fe,Se.width,Se.height);else{let Ee=Se.width,ve=Se.height;for(let we=0;we<ze;we++)n.texImage2D(o.TEXTURE_2D,we,Fe,Ee,ve,0,Ae,Pe,null),Ee>>=1,ve>>=1}}else if(mt.length>0){if(X&&Oe){const Ee=We(mt[0]);n.texStorage2D(o.TEXTURE_2D,ze,Fe,Ee.width,Ee.height)}for(let Ee=0,ve=mt.length;Ee<ve;Ee++)Ne=mt[Ee],X?Re&&n.texSubImage2D(o.TEXTURE_2D,Ee,0,0,Ae,Pe,Ne):n.texImage2D(o.TEXTURE_2D,Ee,Fe,Ae,Pe,Ne);E.generateMipmaps=!1}else if(X){if(Oe){const Ee=We(Se);n.texStorage2D(o.TEXTURE_2D,ze,Fe,Ee.width,Ee.height)}Re&&n.texSubImage2D(o.TEXTURE_2D,0,0,0,Ae,Pe,Se)}else n.texImage2D(o.TEXTURE_2D,0,Fe,Ae,Pe,Se);M(E)&&y(de),Ye.__version=fe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function he(L,E,q){if(E.image.length!==6)return;const de=ge(L,E),xe=E.source;n.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+q);const fe=a.get(xe);if(xe.version!==fe.__version||de===!0){n.activeTexture(o.TEXTURE0+q);const Ye=wt.getPrimaries(wt.workingColorSpace),De=E.colorSpace===gs?null:wt.getPrimaries(E.colorSpace),Ue=E.colorSpace===gs||Ye===De?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);const Ve=E.isCompressedTexture||E.image[0].isCompressedTexture,Se=E.image[0]&&E.image[0].isDataTexture,Ae=[];for(let ve=0;ve<6;ve++)!Ve&&!Se?Ae[ve]=T(E.image[ve],!0,r.maxCubemapSize):Ae[ve]=Se?E.image[ve].image:E.image[ve],Ae[ve]=It(E,Ae[ve]);const Pe=Ae[0],Fe=c.convert(E.format,E.colorSpace),Ne=c.convert(E.type),mt=N(E.internalFormat,Fe,Ne,E.colorSpace),X=E.isVideoTexture!==!0,Oe=fe.__version===void 0||de===!0,Re=xe.dataReady;let ze=P(E,Pe);ne(o.TEXTURE_CUBE_MAP,E);let Ee;if(Ve){X&&Oe&&n.texStorage2D(o.TEXTURE_CUBE_MAP,ze,mt,Pe.width,Pe.height);for(let ve=0;ve<6;ve++){Ee=Ae[ve].mipmaps;for(let we=0;we<Ee.length;we++){const lt=Ee[we];E.format!==Ai?Fe!==null?X?Re&&n.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we,0,0,lt.width,lt.height,Fe,lt.data):n.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we,mt,lt.width,lt.height,0,lt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Re&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we,0,0,lt.width,lt.height,Fe,Ne,lt.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we,mt,lt.width,lt.height,0,Fe,Ne,lt.data)}}}else{if(Ee=E.mipmaps,X&&Oe){Ee.length>0&&ze++;const ve=We(Ae[0]);n.texStorage2D(o.TEXTURE_CUBE_MAP,ze,mt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(Se){X?Re&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Ae[ve].width,Ae[ve].height,Fe,Ne,Ae[ve].data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,mt,Ae[ve].width,Ae[ve].height,0,Fe,Ne,Ae[ve].data);for(let we=0;we<Ee.length;we++){const Ht=Ee[we].image[ve].image;X?Re&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we+1,0,0,Ht.width,Ht.height,Fe,Ne,Ht.data):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we+1,mt,Ht.width,Ht.height,0,Fe,Ne,Ht.data)}}else{X?Re&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,Fe,Ne,Ae[ve]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,mt,Fe,Ne,Ae[ve]);for(let we=0;we<Ee.length;we++){const lt=Ee[we];X?Re&&n.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we+1,0,0,Fe,Ne,lt.image[ve]):n.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+ve,we+1,mt,Fe,Ne,lt.image[ve])}}}M(E)&&y(o.TEXTURE_CUBE_MAP),fe.__version=xe.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function re(L,E,q,de,xe,fe){const Ye=c.convert(q.format,q.colorSpace),De=c.convert(q.type),Ue=N(q.internalFormat,Ye,De,q.colorSpace),Ve=a.get(E),Se=a.get(q);if(Se.__renderTarget=E,!Ve.__hasExternalTextures){const Ae=Math.max(1,E.width>>fe),Pe=Math.max(1,E.height>>fe);xe===o.TEXTURE_3D||xe===o.TEXTURE_2D_ARRAY?n.texImage3D(xe,fe,Ue,Ae,Pe,E.depth,0,Ye,De,null):n.texImage2D(xe,fe,Ue,Ae,Pe,0,Ye,De,null)}n.bindFramebuffer(o.FRAMEBUFFER,L),Ot(E)?f.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,de,xe,Se.__webglTexture,0,G(E)):(xe===o.TEXTURE_2D||xe>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,de,xe,Se.__webglTexture,fe),n.bindFramebuffer(o.FRAMEBUFFER,null)}function Te(L,E,q){if(o.bindRenderbuffer(o.RENDERBUFFER,L),E.depthBuffer){const de=E.depthTexture,xe=de&&de.isDepthTexture?de.type:null,fe=D(E.stencilBuffer,xe),Ye=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Ot(E)?f.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,G(E),fe,E.width,E.height):q?o.renderbufferStorageMultisample(o.RENDERBUFFER,G(E),fe,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,fe,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ye,o.RENDERBUFFER,L)}else{const de=E.textures;for(let xe=0;xe<de.length;xe++){const fe=de[xe],Ye=c.convert(fe.format,fe.colorSpace),De=c.convert(fe.type),Ue=N(fe.internalFormat,Ye,De,fe.colorSpace);Ot(E)?f.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,G(E),Ue,E.width,E.height):q?o.renderbufferStorageMultisample(o.RENDERBUFFER,G(E),Ue,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Ue,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function be(L,E,q){const de=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(o.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const xe=a.get(E.depthTexture);if(xe.__renderTarget=E,(!xe.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),de){if(xe.__webglInit===void 0&&(xe.__webglInit=!0,E.depthTexture.addEventListener("dispose",F)),xe.__webglTexture===void 0){xe.__webglTexture=o.createTexture(),n.bindTexture(o.TEXTURE_CUBE_MAP,xe.__webglTexture),ne(o.TEXTURE_CUBE_MAP,E.depthTexture);const Ve=c.convert(E.depthTexture.format),Se=c.convert(E.depthTexture.type);let Ae;E.depthTexture.format===Oa?Ae=o.DEPTH_COMPONENT24:E.depthTexture.format===js&&(Ae=o.DEPTH24_STENCIL8);for(let Pe=0;Pe<6;Pe++)o.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Ae,E.width,E.height,0,Ve,Se,null)}}else ce(E.depthTexture,0);const fe=xe.__webglTexture,Ye=G(E),De=de?o.TEXTURE_CUBE_MAP_POSITIVE_X+q:o.TEXTURE_2D,Ue=E.depthTexture.format===js?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(E.depthTexture.format===Oa)Ot(E)?f.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ue,De,fe,0,Ye):o.framebufferTexture2D(o.FRAMEBUFFER,Ue,De,fe,0);else if(E.depthTexture.format===js)Ot(E)?f.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ue,De,fe,0,Ye):o.framebufferTexture2D(o.FRAMEBUFFER,Ue,De,fe,0);else throw new Error("Unknown depthTexture format")}function je(L){const E=a.get(L),q=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const de=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),de){const xe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,de.removeEventListener("dispose",xe)};de.addEventListener("dispose",xe),E.__depthDisposeCallback=xe}E.__boundDepthTexture=de}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(q)for(let de=0;de<6;de++)be(E.__webglFramebuffer[de],L,de);else{const de=L.texture.mipmaps;de&&de.length>0?be(E.__webglFramebuffer[0],L,0):be(E.__webglFramebuffer,L,0)}else if(q){E.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(n.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[de]),E.__webglDepthbuffer[de]===void 0)E.__webglDepthbuffer[de]=o.createRenderbuffer(),Te(E.__webglDepthbuffer[de],L,!1);else{const xe=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer[de];o.bindRenderbuffer(o.RENDERBUFFER,fe),o.framebufferRenderbuffer(o.FRAMEBUFFER,xe,o.RENDERBUFFER,fe)}}else{const de=L.texture.mipmaps;if(de&&de.length>0?n.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),Te(E.__webglDepthbuffer,L,!1);else{const xe=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,fe),o.framebufferRenderbuffer(o.FRAMEBUFFER,xe,o.RENDERBUFFER,fe)}}n.bindFramebuffer(o.FRAMEBUFFER,null)}function ut(L,E,q){const de=a.get(L);E!==void 0&&re(de.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),q!==void 0&&je(L)}function at(L){const E=L.texture,q=a.get(L),de=a.get(E);L.addEventListener("dispose",O);const xe=L.textures,fe=L.isWebGLCubeRenderTarget===!0,Ye=xe.length>1;if(Ye||(de.__webglTexture===void 0&&(de.__webglTexture=o.createTexture()),de.__version=E.version,u.memory.textures++),fe){q.__webglFramebuffer=[];for(let De=0;De<6;De++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[De]=[];for(let Ue=0;Ue<E.mipmaps.length;Ue++)q.__webglFramebuffer[De][Ue]=o.createFramebuffer()}else q.__webglFramebuffer[De]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let De=0;De<E.mipmaps.length;De++)q.__webglFramebuffer[De]=o.createFramebuffer()}else q.__webglFramebuffer=o.createFramebuffer();if(Ye)for(let De=0,Ue=xe.length;De<Ue;De++){const Ve=a.get(xe[De]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=o.createTexture(),u.memory.textures++)}if(L.samples>0&&Ot(L)===!1){q.__webglMultisampledFramebuffer=o.createFramebuffer(),q.__webglColorRenderbuffer=[],n.bindFramebuffer(o.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let De=0;De<xe.length;De++){const Ue=xe[De];q.__webglColorRenderbuffer[De]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,q.__webglColorRenderbuffer[De]);const Ve=c.convert(Ue.format,Ue.colorSpace),Se=c.convert(Ue.type),Ae=N(Ue.internalFormat,Ve,Se,Ue.colorSpace,L.isXRRenderTarget===!0),Pe=G(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,Pe,Ae,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+De,o.RENDERBUFFER,q.__webglColorRenderbuffer[De])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=o.createRenderbuffer(),Te(q.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(o.FRAMEBUFFER,null)}}if(fe){n.bindTexture(o.TEXTURE_CUBE_MAP,de.__webglTexture),ne(o.TEXTURE_CUBE_MAP,E);for(let De=0;De<6;De++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)re(q.__webglFramebuffer[De][Ue],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+De,Ue);else re(q.__webglFramebuffer[De],L,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+De,0);M(E)&&y(o.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ye){for(let De=0,Ue=xe.length;De<Ue;De++){const Ve=xe[De],Se=a.get(Ve);let Ae=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ae=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(Ae,Se.__webglTexture),ne(Ae,Ve),re(q.__webglFramebuffer,L,Ve,o.COLOR_ATTACHMENT0+De,Ae,0),M(Ve)&&y(Ae)}n.unbindTexture()}else{let De=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(De=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),n.bindTexture(De,de.__webglTexture),ne(De,E),E.mipmaps&&E.mipmaps.length>0)for(let Ue=0;Ue<E.mipmaps.length;Ue++)re(q.__webglFramebuffer[Ue],L,E,o.COLOR_ATTACHMENT0,De,Ue);else re(q.__webglFramebuffer,L,E,o.COLOR_ATTACHMENT0,De,0);M(E)&&y(De),n.unbindTexture()}L.depthBuffer&&je(L)}function ot(L){const E=L.textures;for(let q=0,de=E.length;q<de;q++){const xe=E[q];if(M(xe)){const fe=U(L),Ye=a.get(xe).__webglTexture;n.bindTexture(fe,Ye),y(fe),n.unbindTexture()}}}const pt=[],st=[];function Qt(L){if(L.samples>0){if(Ot(L)===!1){const E=L.textures,q=L.width,de=L.height;let xe=o.COLOR_BUFFER_BIT;const fe=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ye=a.get(L),De=E.length>1;if(De)for(let Ve=0;Ve<E.length;Ve++)n.bindFramebuffer(o.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ve,o.RENDERBUFFER,null),n.bindFramebuffer(o.FRAMEBUFFER,Ye.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ve,o.TEXTURE_2D,null,0);n.bindFramebuffer(o.READ_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer);const Ue=L.texture.mipmaps;Ue&&Ue.length>0?n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer[0]):n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let Ve=0;Ve<E.length;Ve++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(xe|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(xe|=o.STENCIL_BUFFER_BIT)),De){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ve]);const Se=a.get(E[Ve]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,Se,0)}o.blitFramebuffer(0,0,q,de,0,0,q,de,xe,o.NEAREST),p===!0&&(pt.length=0,st.length=0,pt.push(o.COLOR_ATTACHMENT0+Ve),L.depthBuffer&&L.resolveDepthBuffer===!1&&(pt.push(fe),st.push(fe),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,st)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,pt))}if(n.bindFramebuffer(o.READ_FRAMEBUFFER,null),n.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),De)for(let Ve=0;Ve<E.length;Ve++){n.bindFramebuffer(o.FRAMEBUFFER,Ye.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ve,o.RENDERBUFFER,Ye.__webglColorRenderbuffer[Ve]);const Se=a.get(E[Ve]).__webglTexture;n.bindFramebuffer(o.FRAMEBUFFER,Ye.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ve,o.TEXTURE_2D,Se,0)}n.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ye.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&p){const E=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function G(L){return Math.min(r.maxSamples,L.samples)}function Ot(L){const E=a.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function St(L){const E=u.render.frame;_.get(L)!==E&&(_.set(L,E),L.update())}function It(L,E){const q=L.colorSpace,de=L.format,xe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==qn&&q!==gs&&(wt.getTransfer(q)===Xt?(de!==Ai||xe!==fi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",q)),E}function We(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(d.width=L.naturalWidth||L.width,d.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(d.width=L.displayWidth,d.height=L.displayHeight):(d.width=L.width,d.height=L.height),d}this.allocateTextureUnit=J,this.resetTextureUnits=Q,this.setTexture2D=ce,this.setTexture2DArray=B,this.setTexture3D=H,this.setTextureCube=ie,this.rebindTextures=ut,this.setupRenderTarget=at,this.updateRenderTargetMipmap=ot,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ot,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function T2(o,e){function n(a,r=gs){let c;const u=wt.getTransfer(r);if(a===fi)return o.UNSIGNED_BYTE;if(a===Bp)return o.UNSIGNED_SHORT_4_4_4_4;if(a===Fp)return o.UNSIGNED_SHORT_5_5_5_1;if(a===Nx)return o.UNSIGNED_INT_5_9_9_9_REV;if(a===Ux)return o.UNSIGNED_INT_10F_11F_11F_REV;if(a===wx)return o.BYTE;if(a===Dx)return o.SHORT;if(a===Rl)return o.UNSIGNED_SHORT;if(a===Pp)return o.INT;if(a===$i)return o.UNSIGNED_INT;if(a===Ti)return o.FLOAT;if(a===La)return o.HALF_FLOAT;if(a===Lx)return o.ALPHA;if(a===Ox)return o.RGB;if(a===Ai)return o.RGBA;if(a===Oa)return o.DEPTH_COMPONENT;if(a===js)return o.DEPTH_STENCIL;if(a===zp)return o.RED;if(a===Hp)return o.RED_INTEGER;if(a===ro)return o.RG;if(a===Gp)return o.RG_INTEGER;if(a===Vp)return o.RGBA_INTEGER;if(a===Eu||a===Tu||a===Au||a===Ru)if(u===Xt)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(a===Eu)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(a===Tu)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(a===Au)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(a===Ru)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(a===Eu)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(a===Tu)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(a===Au)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(a===Ru)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(a===jd||a===Zd||a===Kd||a===Qd)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(a===jd)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(a===Zd)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(a===Kd)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(a===Qd)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(a===Jd||a===$d||a===ep||a===tp||a===np||a===ip||a===ap)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(a===Jd||a===$d)return u===Xt?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(a===ep)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC;if(a===tp)return c.COMPRESSED_R11_EAC;if(a===np)return c.COMPRESSED_SIGNED_R11_EAC;if(a===ip)return c.COMPRESSED_RG11_EAC;if(a===ap)return c.COMPRESSED_SIGNED_RG11_EAC}else return null;if(a===sp||a===rp||a===op||a===lp||a===cp||a===up||a===fp||a===hp||a===dp||a===pp||a===mp||a===gp||a===_p||a===vp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(a===sp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(a===rp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(a===op)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(a===lp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(a===cp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(a===up)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(a===fp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(a===hp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(a===dp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(a===pp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(a===mp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(a===gp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(a===_p)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(a===vp)return u===Xt?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(a===xp||a===yp||a===Sp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(a===xp)return u===Xt?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(a===yp)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(a===Sp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(a===Mp||a===bp||a===Ep||a===Tp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(a===Mp)return c.COMPRESSED_RED_RGTC1_EXT;if(a===bp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(a===Ep)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(a===Tp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return a===Cl?o.UNSIGNED_INT_24_8:o[a]!==void 0?o[a]:null}return{convert:n}}const A2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R2=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class C2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const a=new Kx(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,a=new ta({vertexShader:A2,fragmentShader:R2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Yn(new Fu(20,20),a)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class w2 extends ho{constructor(e,n){super();const a=this;let r=null,c=1,u=null,f="local-floor",p=1,d=null,_=null,g=null,v=null,x=null,b=null;const T=typeof XRWebGLBinding<"u",M=new C2,y={},U=n.getContextAttributes();let N=null,D=null;const P=[],F=[],O=new Dt;let W=null;const A=new kn;A.viewport=new tn;const w=new kn;w.viewport=new tn;const V=[A,w],Q=new DE;let J=null,ue=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let he=P[te];return he===void 0&&(he=new yd,P[te]=he),he.getTargetRaySpace()},this.getControllerGrip=function(te){let he=P[te];return he===void 0&&(he=new yd,P[te]=he),he.getGripSpace()},this.getHand=function(te){let he=P[te];return he===void 0&&(he=new yd,P[te]=he),he.getHandSpace()};function ce(te){const he=F.indexOf(te.inputSource);if(he===-1)return;const re=P[he];re!==void 0&&(re.update(te.inputSource,te.frame,d||u),re.dispatchEvent({type:te.type,data:te.inputSource}))}function B(){r.removeEventListener("select",ce),r.removeEventListener("selectstart",ce),r.removeEventListener("selectend",ce),r.removeEventListener("squeeze",ce),r.removeEventListener("squeezestart",ce),r.removeEventListener("squeezeend",ce),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",H);for(let te=0;te<P.length;te++){const he=F[te];he!==null&&(F[te]=null,P[te].disconnect(he))}J=null,ue=null,M.reset();for(const te in y)delete y[te];e.setRenderTarget(N),x=null,v=null,g=null,r=null,D=null,He.stop(),a.isPresenting=!1,e.setPixelRatio(W),e.setSize(O.width,O.height,!1),a.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){c=te,a.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){f=te,a.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||u},this.setReferenceSpace=function(te){d=te},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return g===null&&T&&(g=new XRWebGLBinding(r,n)),g},this.getFrame=function(){return b},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(N=e.getRenderTarget(),r.addEventListener("select",ce),r.addEventListener("selectstart",ce),r.addEventListener("selectend",ce),r.addEventListener("squeeze",ce),r.addEventListener("squeezestart",ce),r.addEventListener("squeezeend",ce),r.addEventListener("end",B),r.addEventListener("inputsourceschange",H),U.xrCompatible!==!0&&await n.makeXRCompatible(),W=e.getPixelRatio(),e.getSize(O),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,Te=null,be=null;U.depth&&(be=U.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,re=U.stencil?js:Oa,Te=U.stencil?Cl:$i);const je={colorFormat:n.RGBA8,depthFormat:be,scaleFactor:c};g=this.getBinding(),v=g.createProjectionLayer(je),r.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),D=new Qi(v.textureWidth,v.textureHeight,{format:Ai,type:fi,depthTexture:new Ll(v.textureWidth,v.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:U.stencil,colorSpace:e.outputColorSpace,samples:U.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1})}else{const re={antialias:U.antialias,alpha:!0,depth:U.depth,stencil:U.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(r,n,re),r.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),D=new Qi(x.framebufferWidth,x.framebufferHeight,{format:Ai,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:U.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(p),d=null,u=await r.requestReferenceSpace(f),He.setContext(r),He.start(),a.isPresenting=!0,a.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function H(te){for(let he=0;he<te.removed.length;he++){const re=te.removed[he],Te=F.indexOf(re);Te>=0&&(F[Te]=null,P[Te].disconnect(re))}for(let he=0;he<te.added.length;he++){const re=te.added[he];let Te=F.indexOf(re);if(Te===-1){for(let je=0;je<P.length;je++)if(je>=F.length){F.push(re),Te=je;break}else if(F[je]===null){F[je]=re,Te=je;break}if(Te===-1)break}const be=P[Te];be&&be.connect(re)}}const ie=new Z,Me=new Z;function ye(te,he,re){ie.setFromMatrixPosition(he.matrixWorld),Me.setFromMatrixPosition(re.matrixWorld);const Te=ie.distanceTo(Me),be=he.projectionMatrix.elements,je=re.projectionMatrix.elements,ut=be[14]/(be[10]-1),at=be[14]/(be[10]+1),ot=(be[9]+1)/be[5],pt=(be[9]-1)/be[5],st=(be[8]-1)/be[0],Qt=(je[8]+1)/je[0],G=ut*st,Ot=ut*Qt,St=Te/(-st+Qt),It=St*-st;if(he.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(It),te.translateZ(St),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),be[10]===-1)te.projectionMatrix.copy(he.projectionMatrix),te.projectionMatrixInverse.copy(he.projectionMatrixInverse);else{const We=ut+St,L=at+St,E=G-It,q=Ot+(Te-It),de=ot*at/L*We,xe=pt*at/L*We;te.projectionMatrix.makePerspective(E,q,de,xe,We,L),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function I(te,he){he===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(he.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let he=te.near,re=te.far;M.texture!==null&&(M.depthNear>0&&(he=M.depthNear),M.depthFar>0&&(re=M.depthFar)),Q.near=w.near=A.near=he,Q.far=w.far=A.far=re,(J!==Q.near||ue!==Q.far)&&(r.updateRenderState({depthNear:Q.near,depthFar:Q.far}),J=Q.near,ue=Q.far),Q.layers.mask=te.layers.mask|6,A.layers.mask=Q.layers.mask&3,w.layers.mask=Q.layers.mask&5;const Te=te.parent,be=Q.cameras;I(Q,Te);for(let je=0;je<be.length;je++)I(be[je],Te);be.length===2?ye(Q,A,w):Q.projectionMatrix.copy(A.projectionMatrix),ne(te,Q,Te)};function ne(te,he,re){re===null?te.matrix.copy(he.matrixWorld):(te.matrix.copy(re.matrixWorld),te.matrix.invert(),te.matrix.multiply(he.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(he.projectionMatrix),te.projectionMatrixInverse.copy(he.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=oo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return Q},this.getFoveation=function(){if(!(v===null&&x===null))return p},this.setFoveation=function(te){p=te,v!==null&&(v.fixedFoveation=te),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=te)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(Q)},this.getCameraTexture=function(te){return y[te]};let ge=null;function Ce(te,he){if(_=he.getViewerPose(d||u),b=he,_!==null){const re=_.views;x!==null&&(e.setRenderTargetFramebuffer(D,x.framebuffer),e.setRenderTarget(D));let Te=!1;re.length!==Q.cameras.length&&(Q.cameras.length=0,Te=!0);for(let at=0;at<re.length;at++){const ot=re[at];let pt=null;if(x!==null)pt=x.getViewport(ot);else{const Qt=g.getViewSubImage(v,ot);pt=Qt.viewport,at===0&&(e.setRenderTargetTextures(D,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(D))}let st=V[at];st===void 0&&(st=new kn,st.layers.enable(at),st.viewport=new tn,V[at]=st),st.matrix.fromArray(ot.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(ot.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(pt.x,pt.y,pt.width,pt.height),at===0&&(Q.matrix.copy(st.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale)),Te===!0&&Q.cameras.push(st)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&T){g=a.getBinding();const at=g.getDepthInformation(re[0]);at&&at.isValid&&at.texture&&M.init(at,r.renderState)}if(be&&be.includes("camera-access")&&T){e.state.unbindTexture(),g=a.getBinding();for(let at=0;at<re.length;at++){const ot=re[at].camera;if(ot){let pt=y[ot];pt||(pt=new Kx,y[ot]=pt);const st=g.getCameraImage(ot);pt.sourceTexture=st}}}}for(let re=0;re<P.length;re++){const Te=F[re],be=P[re];Te!==null&&be!==void 0&&be.update(Te,he,d||u)}ge&&ge(te,he),he.detectedPlanes&&a.dispatchEvent({type:"planesdetected",data:he}),b=null}const He=new ty;He.setAnimationLoop(Ce),this.setAnimationLoop=function(te){ge=te},this.dispose=function(){}}}const ks=new ea,D2=new vt;function N2(o,e){function n(M,y){M.matrixAutoUpdate===!0&&M.updateMatrix(),y.value.copy(M.matrix)}function a(M,y){y.color.getRGB(M.fogColor.value,kx(o)),y.isFog?(M.fogNear.value=y.near,M.fogFar.value=y.far):y.isFogExp2&&(M.fogDensity.value=y.density)}function r(M,y,U,N,D){y.isMeshBasicMaterial||y.isMeshLambertMaterial?c(M,y):y.isMeshToonMaterial?(c(M,y),g(M,y)):y.isMeshPhongMaterial?(c(M,y),_(M,y)):y.isMeshStandardMaterial?(c(M,y),v(M,y),y.isMeshPhysicalMaterial&&x(M,y,D)):y.isMeshMatcapMaterial?(c(M,y),b(M,y)):y.isMeshDepthMaterial?c(M,y):y.isMeshDistanceMaterial?(c(M,y),T(M,y)):y.isMeshNormalMaterial?c(M,y):y.isLineBasicMaterial?(u(M,y),y.isLineDashedMaterial&&f(M,y)):y.isPointsMaterial?p(M,y,U,N):y.isSpriteMaterial?d(M,y):y.isShadowMaterial?(M.color.value.copy(y.color),M.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function c(M,y){M.opacity.value=y.opacity,y.color&&M.diffuse.value.copy(y.color),y.emissive&&M.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(M.map.value=y.map,n(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,n(y.alphaMap,M.alphaMapTransform)),y.bumpMap&&(M.bumpMap.value=y.bumpMap,n(y.bumpMap,M.bumpMapTransform),M.bumpScale.value=y.bumpScale,y.side===ei&&(M.bumpScale.value*=-1)),y.normalMap&&(M.normalMap.value=y.normalMap,n(y.normalMap,M.normalMapTransform),M.normalScale.value.copy(y.normalScale),y.side===ei&&M.normalScale.value.negate()),y.displacementMap&&(M.displacementMap.value=y.displacementMap,n(y.displacementMap,M.displacementMapTransform),M.displacementScale.value=y.displacementScale,M.displacementBias.value=y.displacementBias),y.emissiveMap&&(M.emissiveMap.value=y.emissiveMap,n(y.emissiveMap,M.emissiveMapTransform)),y.specularMap&&(M.specularMap.value=y.specularMap,n(y.specularMap,M.specularMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest);const U=e.get(y),N=U.envMap,D=U.envMapRotation;N&&(M.envMap.value=N,ks.copy(D),ks.x*=-1,ks.y*=-1,ks.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(ks.y*=-1,ks.z*=-1),M.envMapRotation.value.setFromMatrix4(D2.makeRotationFromEuler(ks)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=y.reflectivity,M.ior.value=y.ior,M.refractionRatio.value=y.refractionRatio),y.lightMap&&(M.lightMap.value=y.lightMap,M.lightMapIntensity.value=y.lightMapIntensity,n(y.lightMap,M.lightMapTransform)),y.aoMap&&(M.aoMap.value=y.aoMap,M.aoMapIntensity.value=y.aoMapIntensity,n(y.aoMap,M.aoMapTransform))}function u(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,y.map&&(M.map.value=y.map,n(y.map,M.mapTransform))}function f(M,y){M.dashSize.value=y.dashSize,M.totalSize.value=y.dashSize+y.gapSize,M.scale.value=y.scale}function p(M,y,U,N){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.size.value=y.size*U,M.scale.value=N*.5,y.map&&(M.map.value=y.map,n(y.map,M.uvTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,n(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function d(M,y){M.diffuse.value.copy(y.color),M.opacity.value=y.opacity,M.rotation.value=y.rotation,y.map&&(M.map.value=y.map,n(y.map,M.mapTransform)),y.alphaMap&&(M.alphaMap.value=y.alphaMap,n(y.alphaMap,M.alphaMapTransform)),y.alphaTest>0&&(M.alphaTest.value=y.alphaTest)}function _(M,y){M.specular.value.copy(y.specular),M.shininess.value=Math.max(y.shininess,1e-4)}function g(M,y){y.gradientMap&&(M.gradientMap.value=y.gradientMap)}function v(M,y){M.metalness.value=y.metalness,y.metalnessMap&&(M.metalnessMap.value=y.metalnessMap,n(y.metalnessMap,M.metalnessMapTransform)),M.roughness.value=y.roughness,y.roughnessMap&&(M.roughnessMap.value=y.roughnessMap,n(y.roughnessMap,M.roughnessMapTransform)),y.envMap&&(M.envMapIntensity.value=y.envMapIntensity)}function x(M,y,U){M.ior.value=y.ior,y.sheen>0&&(M.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),M.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(M.sheenColorMap.value=y.sheenColorMap,n(y.sheenColorMap,M.sheenColorMapTransform)),y.sheenRoughnessMap&&(M.sheenRoughnessMap.value=y.sheenRoughnessMap,n(y.sheenRoughnessMap,M.sheenRoughnessMapTransform))),y.clearcoat>0&&(M.clearcoat.value=y.clearcoat,M.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(M.clearcoatMap.value=y.clearcoatMap,n(y.clearcoatMap,M.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,n(y.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(M.clearcoatNormalMap.value=y.clearcoatNormalMap,n(y.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ei&&M.clearcoatNormalScale.value.negate())),y.dispersion>0&&(M.dispersion.value=y.dispersion),y.iridescence>0&&(M.iridescence.value=y.iridescence,M.iridescenceIOR.value=y.iridescenceIOR,M.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(M.iridescenceMap.value=y.iridescenceMap,n(y.iridescenceMap,M.iridescenceMapTransform)),y.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=y.iridescenceThicknessMap,n(y.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),y.transmission>0&&(M.transmission.value=y.transmission,M.transmissionSamplerMap.value=U.texture,M.transmissionSamplerSize.value.set(U.width,U.height),y.transmissionMap&&(M.transmissionMap.value=y.transmissionMap,n(y.transmissionMap,M.transmissionMapTransform)),M.thickness.value=y.thickness,y.thicknessMap&&(M.thicknessMap.value=y.thicknessMap,n(y.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=y.attenuationDistance,M.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(M.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(M.anisotropyMap.value=y.anisotropyMap,n(y.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=y.specularIntensity,M.specularColor.value.copy(y.specularColor),y.specularColorMap&&(M.specularColorMap.value=y.specularColorMap,n(y.specularColorMap,M.specularColorMapTransform)),y.specularIntensityMap&&(M.specularIntensityMap.value=y.specularIntensityMap,n(y.specularIntensityMap,M.specularIntensityMapTransform))}function b(M,y){y.matcap&&(M.matcap.value=y.matcap)}function T(M,y){const U=e.get(y).light;M.referencePosition.value.setFromMatrixPosition(U.matrixWorld),M.nearDistance.value=U.shadow.camera.near,M.farDistance.value=U.shadow.camera.far}return{refreshFogUniforms:a,refreshMaterialUniforms:r}}function U2(o,e,n,a){let r={},c={},u=[];const f=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(U,N){const D=N.program;a.uniformBlockBinding(U,D)}function d(U,N){let D=r[U.id];D===void 0&&(b(U),D=_(U),r[U.id]=D,U.addEventListener("dispose",M));const P=N.program;a.updateUBOMapping(U,P);const F=e.render.frame;c[U.id]!==F&&(v(U),c[U.id]=F)}function _(U){const N=g();U.__bindingPointIndex=N;const D=o.createBuffer(),P=U.__size,F=U.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,P,F),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,N,D),D}function g(){for(let U=0;U<f;U++)if(u.indexOf(U)===-1)return u.push(U),U;return rt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(U){const N=r[U.id],D=U.uniforms,P=U.__cache;o.bindBuffer(o.UNIFORM_BUFFER,N);for(let F=0,O=D.length;F<O;F++){const W=Array.isArray(D[F])?D[F]:[D[F]];for(let A=0,w=W.length;A<w;A++){const V=W[A];if(x(V,F,A,P)===!0){const Q=V.__offset,J=Array.isArray(V.value)?V.value:[V.value];let ue=0;for(let ce=0;ce<J.length;ce++){const B=J[ce],H=T(B);typeof B=="number"||typeof B=="boolean"?(V.__data[0]=B,o.bufferSubData(o.UNIFORM_BUFFER,Q+ue,V.__data)):B.isMatrix3?(V.__data[0]=B.elements[0],V.__data[1]=B.elements[1],V.__data[2]=B.elements[2],V.__data[3]=0,V.__data[4]=B.elements[3],V.__data[5]=B.elements[4],V.__data[6]=B.elements[5],V.__data[7]=0,V.__data[8]=B.elements[6],V.__data[9]=B.elements[7],V.__data[10]=B.elements[8],V.__data[11]=0):(B.toArray(V.__data,ue),ue+=H.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,Q,V.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(U,N,D,P){const F=U.value,O=N+"_"+D;if(P[O]===void 0)return typeof F=="number"||typeof F=="boolean"?P[O]=F:P[O]=F.clone(),!0;{const W=P[O];if(typeof F=="number"||typeof F=="boolean"){if(W!==F)return P[O]=F,!0}else if(W.equals(F)===!1)return W.copy(F),!0}return!1}function b(U){const N=U.uniforms;let D=0;const P=16;for(let O=0,W=N.length;O<W;O++){const A=Array.isArray(N[O])?N[O]:[N[O]];for(let w=0,V=A.length;w<V;w++){const Q=A[w],J=Array.isArray(Q.value)?Q.value:[Q.value];for(let ue=0,ce=J.length;ue<ce;ue++){const B=J[ue],H=T(B),ie=D%P,Me=ie%H.boundary,ye=ie+Me;D+=Me,ye!==0&&P-ye<H.storage&&(D+=P-ye),Q.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=D,D+=H.storage}}}const F=D%P;return F>0&&(D+=P-F),U.__size=D,U.__cache={},this}function T(U){const N={boundary:0,storage:0};return typeof U=="number"||typeof U=="boolean"?(N.boundary=4,N.storage=4):U.isVector2?(N.boundary=8,N.storage=8):U.isVector3||U.isColor?(N.boundary=16,N.storage=12):U.isVector4?(N.boundary=16,N.storage=16):U.isMatrix3?(N.boundary=48,N.storage=48):U.isMatrix4?(N.boundary=64,N.storage=64):U.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):$e("WebGLRenderer: Unsupported uniform value type.",U),N}function M(U){const N=U.target;N.removeEventListener("dispose",M);const D=u.indexOf(N.__bindingPointIndex);u.splice(D,1),o.deleteBuffer(r[N.id]),delete r[N.id],delete c[N.id]}function y(){for(const U in r)o.deleteBuffer(r[U]);u=[],r={},c={}}return{bind:p,update:d,dispose:y}}const L2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Wi=null;function O2(){return Wi===null&&(Wi=new jp(L2,16,16,ro,La),Wi.name="DFG_LUT",Wi.minFilter=xn,Wi.magFilter=xn,Wi.wrapS=ji,Wi.wrapT=ji,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}class I2{constructor(e={}){const{canvas:n=sb(),context:a=null,depth:r=!0,stencil:c=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:d=!1,powerPreference:_="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:v=!1,outputBufferType:x=fi}=e;this.isWebGLRenderer=!0;let b;if(a!==null){if(typeof WebGLRenderingContext<"u"&&a instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");b=a.getContextAttributes().alpha}else b=u;const T=x,M=new Set([Vp,Gp,Hp]),y=new Set([fi,$i,Rl,Cl,Bp,Fp]),U=new Uint32Array(4),N=new Int32Array(4);let D=null,P=null;const F=[],O=[];let W=null;this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let w=!1;this._outputColorSpace=In;let V=0,Q=0,J=null,ue=-1,ce=null;const B=new tn,H=new tn;let ie=null;const Me=new ht(0);let ye=0,I=n.width,ne=n.height,ge=1,Ce=null,He=null;const te=new tn(0,0,I,ne),he=new tn(0,0,I,ne);let re=!1;const Te=new Kp;let be=!1,je=!1;const ut=new vt,at=new Z,ot=new tn,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Qt(){return J===null?ge:1}let G=a;function Ot(C,Y){return n.getContext(C,Y)}try{const C={alpha:!0,depth:r,stencil:c,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:d,powerPreference:_,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Ip}`),n.addEventListener("webglcontextlost",lt,!1),n.addEventListener("webglcontextrestored",Ht,!1),n.addEventListener("webglcontextcreationerror",Nt,!1),G===null){const Y="webgl2";if(G=Ot(Y,C),G===null)throw Ot(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw rt("WebGLRenderer: "+C.message),C}let St,It,We,L,E,q,de,xe,fe,Ye,De,Ue,Ve,Se,Ae,Pe,Fe,Ne,mt,X,Oe,Re,ze,Ee;function ve(){St=new OA(G),St.init(),Re=new T2(G,St),It=new TA(G,St,e,Re),We=new b2(G,St),It.reversedDepthBuffer&&v&&We.buffers.depth.setReversed(!0),L=new BA(G),E=new l2,q=new E2(G,St,We,E,It,Re,L),de=new RA(A),xe=new LA(A),fe=new GE(G),ze=new bA(G,fe),Ye=new IA(G,fe,L,ze),De=new zA(G,Ye,fe,L),mt=new FA(G,It,q),Pe=new AA(E),Ue=new o2(A,de,xe,St,It,ze,Pe),Ve=new N2(A,E),Se=new u2,Ae=new g2(St),Ne=new MA(A,de,xe,We,De,b,p),Fe=new S2(A,De,It),Ee=new U2(G,L,It,We),X=new EA(G,St,L),Oe=new PA(G,St,L),L.programs=Ue.programs,A.capabilities=It,A.extensions=St,A.properties=E,A.renderLists=Se,A.shadowMap=Fe,A.state=We,A.info=L}ve(),T!==fi&&(W=new GA(T,n.width,n.height,r,c));const we=new w2(A,G);this.xr=we,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){const C=St.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=St.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(C){C!==void 0&&(ge=C,this.setSize(I,ne,!1))},this.getSize=function(C){return C.set(I,ne)},this.setSize=function(C,Y,oe=!0){if(we.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}I=C,ne=Y,n.width=Math.floor(C*ge),n.height=Math.floor(Y*ge),oe===!0&&(n.style.width=C+"px",n.style.height=Y+"px"),W!==null&&W.setSize(n.width,n.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(I*ge,ne*ge).floor()},this.setDrawingBufferSize=function(C,Y,oe){I=C,ne=Y,ge=oe,n.width=Math.floor(C*oe),n.height=Math.floor(Y*oe),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(T===fi){console.error("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){console.warn("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(B)},this.getViewport=function(C){return C.copy(te)},this.setViewport=function(C,Y,oe,ae){C.isVector4?te.set(C.x,C.y,C.z,C.w):te.set(C,Y,oe,ae),We.viewport(B.copy(te).multiplyScalar(ge).round())},this.getScissor=function(C){return C.copy(he)},this.setScissor=function(C,Y,oe,ae){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,Y,oe,ae),We.scissor(H.copy(he).multiplyScalar(ge).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){We.setScissorTest(re=C)},this.setOpaqueSort=function(C){Ce=C},this.setTransparentSort=function(C){He=C},this.getClearColor=function(C){return C.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,oe=!0){let ae=0;if(C){let K=!1;if(J!==null){const Le=J.texture.format;K=M.has(Le)}if(K){const Le=J.texture.type,Ge=y.has(Le),Ie=Ne.getClearColor(),ke=Ne.getClearAlpha(),Ze=Ie.r,tt=Ie.g,Ke=Ie.b;Ge?(U[0]=Ze,U[1]=tt,U[2]=Ke,U[3]=ke,G.clearBufferuiv(G.COLOR,0,U)):(N[0]=Ze,N[1]=tt,N[2]=Ke,N[3]=ke,G.clearBufferiv(G.COLOR,0,N))}else ae|=G.COLOR_BUFFER_BIT}Y&&(ae|=G.DEPTH_BUFFER_BIT),oe&&(ae|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",lt,!1),n.removeEventListener("webglcontextrestored",Ht,!1),n.removeEventListener("webglcontextcreationerror",Nt,!1),Ne.dispose(),Se.dispose(),Ae.dispose(),E.dispose(),de.dispose(),xe.dispose(),De.dispose(),ze.dispose(),Ee.dispose(),Ue.dispose(),we.dispose(),we.removeEventListener("sessionstart",$s),we.removeEventListener("sessionend",yo),Hi.stop()};function lt(C){C.preventDefault(),Lu("WebGLRenderer: Context Lost."),w=!0}function Ht(){Lu("WebGLRenderer: Context Restored."),w=!1;const C=L.autoReset,Y=Fe.enabled,oe=Fe.autoUpdate,ae=Fe.needsUpdate,K=Fe.type;ve(),L.autoReset=C,Fe.enabled=Y,Fe.autoUpdate=oe,Fe.needsUpdate=ae,Fe.type=K}function Nt(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Pn(C){const Y=C.target;Y.removeEventListener("dispose",Pn),Ri(Y)}function Ri(C){Il(C),E.remove(C)}function Il(C){const Y=E.get(C).programs;Y!==void 0&&(Y.forEach(function(oe){Ue.releaseProgram(oe)}),C.isShaderMaterial&&Ue.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,oe,ae,K,Le){Y===null&&(Y=pt);const Ge=K.isMesh&&K.matrixWorld.determinant()<0,Ie=ys(C,Y,oe,ae,K);We.setMaterial(ae,Ge);let ke=oe.index,Ze=1;if(ae.wireframe===!0){if(ke=Ye.getWireframeAttribute(oe),ke===void 0)return;Ze=2}const tt=oe.drawRange,Ke=oe.attributes.position;let nt=tt.start*Ze,Pt=(tt.start+tt.count)*Ze;Le!==null&&(nt=Math.max(nt,Le.start*Ze),Pt=Math.min(Pt,(Le.start+Le.count)*Ze)),ke!==null?(nt=Math.max(nt,0),Pt=Math.min(Pt,ke.count)):Ke!=null&&(nt=Math.max(nt,0),Pt=Math.min(Pt,Ke.count));const nn=Pt-nt;if(nn<0||nn===1/0)return;ze.setup(K,ae,Ie,oe,ke);let Jt,zt=X;if(ke!==null&&(Jt=fe.get(ke),zt=Oe,zt.setIndex(Jt)),K.isMesh)ae.wireframe===!0?(We.setLineWidth(ae.wireframeLinewidth*Qt()),zt.setMode(G.LINES)):zt.setMode(G.TRIANGLES);else if(K.isLine){let Je=ae.linewidth;Je===void 0&&(Je=1),We.setLineWidth(Je*Qt()),K.isLineSegments?zt.setMode(G.LINES):K.isLineLoop?zt.setMode(G.LINE_LOOP):zt.setMode(G.LINE_STRIP)}else K.isPoints?zt.setMode(G.POINTS):K.isSprite&&zt.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ul("WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),zt.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))zt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Je=K._multiDrawStarts,Bt=K._multiDrawCounts,ct=K._multiDrawCount,An=ke?fe.get(ke).bytesPerElement:1,aa=E.get(ae).currentProgram.getUniforms();for(let Rn=0;Rn<ct;Rn++)aa.setValue(G,"_gl_DrawID",Rn),zt.render(Je[Rn]/An,Bt[Rn])}else if(K.isInstancedMesh)zt.renderInstances(nt,nn,K.count);else if(oe.isInstancedBufferGeometry){const Je=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Bt=Math.min(oe.instanceCount,Je);zt.renderInstances(nt,nn,Bt)}else zt.render(nt,nn)};function vo(C,Y,oe){C.transparent===!0&&C.side===Pi&&C.forceSinglePass===!1?(C.side=ei,C.needsUpdate=!0,tr(C,Y,oe),C.side=Ua,C.needsUpdate=!0,tr(C,Y,oe),C.side=Pi):tr(C,Y,oe)}this.compile=function(C,Y,oe=null){oe===null&&(oe=C),P=Ae.get(oe),P.init(Y),O.push(P),oe.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(P.pushLight(K),K.castShadow&&P.pushShadow(K))}),C!==oe&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(P.pushLight(K),K.castShadow&&P.pushShadow(K))}),P.setupLights();const ae=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Le=K.material;if(Le)if(Array.isArray(Le))for(let Ge=0;Ge<Le.length;Ge++){const Ie=Le[Ge];vo(Ie,oe,K),ae.add(Ie)}else vo(Le,oe,K),ae.add(Le)}),P=O.pop(),ae},this.compileAsync=function(C,Y,oe=null){const ae=this.compile(C,Y,oe);return new Promise(K=>{function Le(){if(ae.forEach(function(Ge){E.get(Ge).currentProgram.isReady()&&ae.delete(Ge)}),ae.size===0){K(C);return}setTimeout(Le,10)}St.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Js=null;function xo(C){Js&&Js(C)}function $s(){Hi.stop()}function yo(){Hi.start()}const Hi=new ty;Hi.setAnimationLoop(xo),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(C){Js=C,we.setAnimationLoop(C),C===null?Hi.stop():Hi.start()},we.addEventListener("sessionstart",$s),we.addEventListener("sessionend",yo),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;const oe=we.enabled===!0&&we.isPresenting===!0,ae=W!==null&&(J===null||oe)&&W.begin(A,J);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(Y),Y=we.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Y,J),P=Ae.get(C,O.length),P.init(Y),O.push(P),ut.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Te.setFromProjectionMatrix(ut,Zi,Y.reversedDepth),je=this.localClippingEnabled,be=Pe.init(this.clippingPlanes,je),D=Se.get(C,F.length),D.init(),F.push(D),we.enabled===!0&&we.isPresenting===!0){const Ge=A.xr.getDepthSensingMesh();Ge!==null&&hi(Ge,Y,-1/0,A.sortObjects)}hi(C,Y,0,A.sortObjects),D.finish(),A.sortObjects===!0&&D.sort(Ce,He),st=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,st&&Ne.addToRenderList(D,C),this.info.render.frame++,be===!0&&Pe.beginShadows();const K=P.state.shadowsArray;if(Fe.render(K,C,Y),be===!0&&Pe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ae&&W.hasRenderPass())===!1){const Ge=D.opaque,Ie=D.transmissive;if(P.setupLights(),Y.isArrayCamera){const ke=Y.cameras;if(Ie.length>0)for(let Ze=0,tt=ke.length;Ze<tt;Ze++){const Ke=ke[Ze];Tn(Ge,Ie,C,Ke)}st&&Ne.render(C);for(let Ze=0,tt=ke.length;Ze<tt;Ze++){const Ke=ke[Ze];un(D,C,Ke,Ke.viewport)}}else Ie.length>0&&Tn(Ge,Ie,C,Y),st&&Ne.render(C),un(D,C,Y)}J!==null&&Q===0&&(q.updateMultisampleRenderTarget(J),q.updateRenderTargetMipmap(J)),ae&&W.end(A),C.isScene===!0&&C.onAfterRender(A,C,Y),ze.resetDefaultState(),ue=-1,ce=null,O.pop(),O.length>0?(P=O[O.length-1],be===!0&&Pe.setGlobalState(A.clippingPlanes,P.state.camera)):P=null,F.pop(),F.length>0?D=F[F.length-1]:D=null};function hi(C,Y,oe,ae){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)oe=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)P.pushLight(C),C.castShadow&&P.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||Te.intersectsSprite(C)){ae&&ot.setFromMatrixPosition(C.matrixWorld).applyMatrix4(ut);const Ge=De.update(C),Ie=C.material;Ie.visible&&D.push(C,Ge,Ie,oe,ot.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||Te.intersectsObject(C))){const Ge=De.update(C),Ie=C.material;if(ae&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ot.copy(C.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),ot.copy(Ge.boundingSphere.center)),ot.applyMatrix4(C.matrixWorld).applyMatrix4(ut)),Array.isArray(Ie)){const ke=Ge.groups;for(let Ze=0,tt=ke.length;Ze<tt;Ze++){const Ke=ke[Ze],nt=Ie[Ke.materialIndex];nt&&nt.visible&&D.push(C,Ge,nt,oe,ot.z,Ke)}}else Ie.visible&&D.push(C,Ge,Ie,oe,ot.z,null)}}const Le=C.children;for(let Ge=0,Ie=Le.length;Ge<Ie;Ge++)hi(Le[Ge],Y,oe,ae)}function un(C,Y,oe,ae){const{opaque:K,transmissive:Le,transparent:Ge}=C;P.setupLightsView(oe),be===!0&&Pe.setGlobalState(A.clippingPlanes,oe),ae&&We.viewport(B.copy(ae)),K.length>0&&Ci(K,Y,oe),Le.length>0&&Ci(Le,Y,oe),Ge.length>0&&Ci(Ge,Y,oe),We.buffers.depth.setTest(!0),We.buffers.depth.setMask(!0),We.buffers.color.setMask(!0),We.setPolygonOffset(!1)}function Tn(C,Y,oe,ae){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[ae.id]===void 0){const nt=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[ae.id]=new Qi(1,1,{generateMipmaps:!0,type:nt?La:fi,minFilter:Ca,samples:It.samples,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:wt.workingColorSpace})}const Le=P.state.transmissionRenderTarget[ae.id],Ge=ae.viewport||B;Le.setSize(Ge.z*A.transmissionResolutionScale,Ge.w*A.transmissionResolutionScale);const Ie=A.getRenderTarget(),ke=A.getActiveCubeFace(),Ze=A.getActiveMipmapLevel();A.setRenderTarget(Le),A.getClearColor(Me),ye=A.getClearAlpha(),ye<1&&A.setClearColor(16777215,.5),A.clear(),st&&Ne.render(oe);const tt=A.toneMapping;A.toneMapping=Ki;const Ke=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),P.setupLightsView(ae),be===!0&&Pe.setGlobalState(A.clippingPlanes,ae),Ci(C,oe,ae),q.updateMultisampleRenderTarget(Le),q.updateRenderTargetMipmap(Le),St.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Pt=0,nn=Y.length;Pt<nn;Pt++){const Jt=Y[Pt],{object:zt,geometry:Je,material:Bt,group:ct}=Jt;if(Bt.side===Pi&&zt.layers.test(ae.layers)){const An=Bt.side;Bt.side=ei,Bt.needsUpdate=!0,er(zt,oe,ae,Je,Bt,ct),Bt.side=An,Bt.needsUpdate=!0,nt=!0}}nt===!0&&(q.updateMultisampleRenderTarget(Le),q.updateRenderTargetMipmap(Le))}A.setRenderTarget(Ie,ke,Ze),A.setClearColor(Me,ye),Ke!==void 0&&(ae.viewport=Ke),A.toneMapping=tt}function Ci(C,Y,oe){const ae=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Le=C.length;K<Le;K++){const Ge=C[K],{object:Ie,geometry:ke,group:Ze}=Ge;let tt=Ge.material;tt.allowOverride===!0&&ae!==null&&(tt=ae),Ie.layers.test(oe.layers)&&er(Ie,Y,oe,ke,tt,Ze)}}function er(C,Y,oe,ae,K,Le){C.onBeforeRender(A,Y,oe,ae,K,Le),C.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(A,Y,oe,ae,C,Le),K.transparent===!0&&K.side===Pi&&K.forceSinglePass===!1?(K.side=ei,K.needsUpdate=!0,A.renderBufferDirect(oe,Y,ae,K,C,Le),K.side=Ua,K.needsUpdate=!0,A.renderBufferDirect(oe,Y,ae,K,C,Le),K.side=Pi):A.renderBufferDirect(oe,Y,ae,K,C,Le),C.onAfterRender(A,Y,oe,ae,K,Le)}function tr(C,Y,oe){Y.isScene!==!0&&(Y=pt);const ae=E.get(C),K=P.state.lights,Le=P.state.shadowsArray,Ge=K.state.version,Ie=Ue.getParameters(C,K.state,Le,Y,oe),ke=Ue.getProgramCacheKey(Ie);let Ze=ae.programs;ae.environment=C.isMeshStandardMaterial?Y.environment:null,ae.fog=Y.fog,ae.envMap=(C.isMeshStandardMaterial?xe:de).get(C.envMap||ae.environment),ae.envMapRotation=ae.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",Pn),Ze=new Map,ae.programs=Ze);let tt=Ze.get(ke);if(tt!==void 0){if(ae.currentProgram===tt&&ae.lightsStateVersion===Ge)return So(C,Ie),tt}else Ie.uniforms=Ue.getUniforms(C),C.onBeforeCompile(Ie,A),tt=Ue.acquireProgram(Ie,ke),Ze.set(ke,tt),ae.uniforms=Ie.uniforms;const Ke=ae.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ke.clippingPlanes=Pe.uniform),So(C,Ie),ae.needsLights=Pa(C),ae.lightsStateVersion=Ge,ae.needsLights&&(Ke.ambientLightColor.value=K.state.ambient,Ke.lightProbe.value=K.state.probe,Ke.directionalLights.value=K.state.directional,Ke.directionalLightShadows.value=K.state.directionalShadow,Ke.spotLights.value=K.state.spot,Ke.spotLightShadows.value=K.state.spotShadow,Ke.rectAreaLights.value=K.state.rectArea,Ke.ltc_1.value=K.state.rectAreaLTC1,Ke.ltc_2.value=K.state.rectAreaLTC2,Ke.pointLights.value=K.state.point,Ke.pointLightShadows.value=K.state.pointShadow,Ke.hemisphereLights.value=K.state.hemi,Ke.directionalShadowMap.value=K.state.directionalShadowMap,Ke.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ke.spotShadowMap.value=K.state.spotShadowMap,Ke.spotLightMatrix.value=K.state.spotLightMatrix,Ke.spotLightMap.value=K.state.spotLightMap,Ke.pointShadowMap.value=K.state.pointShadowMap,Ke.pointShadowMatrix.value=K.state.pointShadowMatrix),ae.currentProgram=tt,ae.uniformsList=null,tt}function Pl(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Cu.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function So(C,Y){const oe=E.get(C);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function ys(C,Y,oe,ae,K){Y.isScene!==!0&&(Y=pt),q.resetTextureUnits();const Le=Y.fog,Ge=ae.isMeshStandardMaterial?Y.environment:null,Ie=J===null?A.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:qn,ke=(ae.isMeshStandardMaterial?xe:de).get(ae.envMap||Ge),Ze=ae.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,tt=!!oe.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ke=!!oe.morphAttributes.position,nt=!!oe.morphAttributes.normal,Pt=!!oe.morphAttributes.color;let nn=Ki;ae.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(nn=A.toneMapping);const Jt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,zt=Jt!==void 0?Jt.length:0,Je=E.get(ae),Bt=P.state.lights;if(be===!0&&(je===!0||C!==ce)){const wn=C===ce&&ae.id===ue;Pe.setState(ae,C,wn)}let ct=!1;ae.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Bt.state.version||Je.outputColorSpace!==Ie||K.isBatchedMesh&&Je.batching===!1||!K.isBatchedMesh&&Je.batching===!0||K.isBatchedMesh&&Je.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Je.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Je.instancing===!1||!K.isInstancedMesh&&Je.instancing===!0||K.isSkinnedMesh&&Je.skinning===!1||!K.isSkinnedMesh&&Je.skinning===!0||K.isInstancedMesh&&Je.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Je.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Je.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Je.instancingMorph===!1&&K.morphTexture!==null||Je.envMap!==ke||ae.fog===!0&&Je.fog!==Le||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Pe.numPlanes||Je.numIntersection!==Pe.numIntersection)||Je.vertexAlphas!==Ze||Je.vertexTangents!==tt||Je.morphTargets!==Ke||Je.morphNormals!==nt||Je.morphColors!==Pt||Je.toneMapping!==nn||Je.morphTargetsCount!==zt)&&(ct=!0):(ct=!0,Je.__version=ae.version);let An=Je.currentProgram;ct===!0&&(An=tr(ae,Y,K));let aa=!1,Rn=!1,di=!1;const Gt=An.getUniforms(),Cn=Je.uniforms;if(We.useProgram(An.program)&&(aa=!0,Rn=!0,di=!0),ae.id!==ue&&(ue=ae.id,Rn=!0),aa||ce!==C){We.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Gt.setValue(G,"projectionMatrix",C.projectionMatrix),Gt.setValue(G,"viewMatrix",C.matrixWorldInverse);const Dn=Gt.map.cameraPosition;Dn!==void 0&&Dn.setValue(G,at.setFromMatrixPosition(C.matrixWorld)),It.logarithmicDepthBuffer&&Gt.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Gt.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),ce!==C&&(ce=C,Rn=!0,di=!0)}if(Je.needsLights&&(Bt.state.directionalShadowMap.length>0&&Gt.setValue(G,"directionalShadowMap",Bt.state.directionalShadowMap,q),Bt.state.spotShadowMap.length>0&&Gt.setValue(G,"spotShadowMap",Bt.state.spotShadowMap,q),Bt.state.pointShadowMap.length>0&&Gt.setValue(G,"pointShadowMap",Bt.state.pointShadowMap,q)),K.isSkinnedMesh){Gt.setOptional(G,K,"bindMatrix"),Gt.setOptional(G,K,"bindMatrixInverse");const wn=K.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Gt.setValue(G,"boneTexture",wn.boneTexture,q))}K.isBatchedMesh&&(Gt.setOptional(G,K,"batchingTexture"),Gt.setValue(G,"batchingTexture",K._matricesTexture,q),Gt.setOptional(G,K,"batchingIdTexture"),Gt.setValue(G,"batchingIdTexture",K._indirectTexture,q),Gt.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&Gt.setValue(G,"batchingColorTexture",K._colorsTexture,q));const gn=oe.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&mt.update(K,oe,An),(Rn||Je.receiveShadow!==K.receiveShadow)&&(Je.receiveShadow=K.receiveShadow,Gt.setValue(G,"receiveShadow",K.receiveShadow)),ae.isMeshGouraudMaterial&&ae.envMap!==null&&(Cn.envMap.value=ke,Cn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),ae.isMeshStandardMaterial&&ae.envMap===null&&Y.environment!==null&&(Cn.envMapIntensity.value=Y.environmentIntensity),Cn.dfgLUT!==void 0&&(Cn.dfgLUT.value=O2()),Rn&&(Gt.setValue(G,"toneMappingExposure",A.toneMappingExposure),Je.needsLights&&Mo(Cn,di),Le&&ae.fog===!0&&Ve.refreshFogUniforms(Cn,Le),Ve.refreshMaterialUniforms(Cn,ae,ge,ne,P.state.transmissionRenderTarget[C.id]),Cu.upload(G,Pl(Je),Cn,q)),ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Cu.upload(G,Pl(Je),Cn,q),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Gt.setValue(G,"center",K.center),Gt.setValue(G,"modelViewMatrix",K.modelViewMatrix),Gt.setValue(G,"normalMatrix",K.normalMatrix),Gt.setValue(G,"modelMatrix",K.matrixWorld),ae.isShaderMaterial||ae.isRawShaderMaterial){const wn=ae.uniformsGroups;for(let Dn=0,nr=wn.length;Dn<nr;Dn++){const wi=wn[Dn];Ee.update(wi,An),Ee.bind(wi,An)}}return An}function Mo(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function Pa(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(C,Y,oe){const ae=E.get(C);ae.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),E.get(C.texture).__webglTexture=Y,E.get(C.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:oe,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){const oe=E.get(C);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0};const Ba=G.createFramebuffer();this.setRenderTarget=function(C,Y=0,oe=0){J=C,V=Y,Q=oe;let ae=null,K=!1,Le=!1;if(C){const Ie=E.get(C);if(Ie.__useDefaultFramebuffer!==void 0){We.bindFramebuffer(G.FRAMEBUFFER,Ie.__webglFramebuffer),B.copy(C.viewport),H.copy(C.scissor),ie=C.scissorTest,We.viewport(B),We.scissor(H),We.setScissorTest(ie),ue=-1;return}else if(Ie.__webglFramebuffer===void 0)q.setupRenderTarget(C);else if(Ie.__hasExternalTextures)q.rebindTextures(C,E.get(C.texture).__webglTexture,E.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const tt=C.depthTexture;if(Ie.__boundDepthTexture!==tt){if(tt!==null&&E.has(tt)&&(C.width!==tt.image.width||C.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");q.setupDepthRenderbuffer(C)}}const ke=C.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Le=!0);const Ze=E.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[Y])?ae=Ze[Y][oe]:ae=Ze[Y],K=!0):C.samples>0&&q.useMultisampledRTT(C)===!1?ae=E.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?ae=Ze[oe]:ae=Ze,B.copy(C.viewport),H.copy(C.scissor),ie=C.scissorTest}else B.copy(te).multiplyScalar(ge).floor(),H.copy(he).multiplyScalar(ge).floor(),ie=re;if(oe!==0&&(ae=Ba),We.bindFramebuffer(G.FRAMEBUFFER,ae)&&We.drawBuffers(C,ae),We.viewport(B),We.scissor(H),We.setScissorTest(ie),K){const Ie=E.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ie.__webglTexture,oe)}else if(Le){const Ie=Y;for(let ke=0;ke<C.textures.length;ke++){const Ze=E.get(C.textures[ke]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+ke,Ze.__webglTexture,oe,Ie)}}else if(C!==null&&oe!==0){const Ie=E.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ie.__webglTexture,oe)}ue=-1},this.readRenderTargetPixels=function(C,Y,oe,ae,K,Le,Ge,Ie=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=E.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ge!==void 0&&(ke=ke[Ge]),ke){We.bindFramebuffer(G.FRAMEBUFFER,ke);try{const Ze=C.textures[Ie],tt=Ze.format,Ke=Ze.type;if(!It.textureFormatReadable(tt)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Ke)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-ae&&oe>=0&&oe<=C.height-K&&(C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie),G.readPixels(Y,oe,ae,K,Re.convert(tt),Re.convert(Ke),Le))}finally{const Ze=J!==null?E.get(J).__webglFramebuffer:null;We.bindFramebuffer(G.FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,Y,oe,ae,K,Le,Ge,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=E.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ge!==void 0&&(ke=ke[Ge]),ke)if(Y>=0&&Y<=C.width-ae&&oe>=0&&oe<=C.height-K){We.bindFramebuffer(G.FRAMEBUFFER,ke);const Ze=C.textures[Ie],tt=Ze.format,Ke=Ze.type;if(!It.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const nt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,nt),G.bufferData(G.PIXEL_PACK_BUFFER,Le.byteLength,G.STREAM_READ),C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ie),G.readPixels(Y,oe,ae,K,Re.convert(tt),Re.convert(Ke),0);const Pt=J!==null?E.get(J).__webglFramebuffer:null;We.bindFramebuffer(G.FRAMEBUFFER,Pt);const nn=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await rb(G,nn,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,nt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Le),G.deleteBuffer(nt),G.deleteSync(nn),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,oe=0){const ae=Math.pow(2,-oe),K=Math.floor(C.image.width*ae),Le=Math.floor(C.image.height*ae),Ge=Y!==null?Y.x:0,Ie=Y!==null?Y.y:0;q.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,oe,0,0,Ge,Ie,K,Le),We.unbindTexture()};const Ss=G.createFramebuffer(),Fa=G.createFramebuffer();this.copyTextureToTexture=function(C,Y,oe=null,ae=null,K=0,Le=null){Le===null&&(K!==0?(Ul("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=K,K=0):Le=0);let Ge,Ie,ke,Ze,tt,Ke,nt,Pt,nn;const Jt=C.isCompressedTexture?C.mipmaps[Le]:C.image;if(oe!==null)Ge=oe.max.x-oe.min.x,Ie=oe.max.y-oe.min.y,ke=oe.isBox3?oe.max.z-oe.min.z:1,Ze=oe.min.x,tt=oe.min.y,Ke=oe.isBox3?oe.min.z:0;else{const gn=Math.pow(2,-K);Ge=Math.floor(Jt.width*gn),Ie=Math.floor(Jt.height*gn),C.isDataArrayTexture?ke=Jt.depth:C.isData3DTexture?ke=Math.floor(Jt.depth*gn):ke=1,Ze=0,tt=0,Ke=0}ae!==null?(nt=ae.x,Pt=ae.y,nn=ae.z):(nt=0,Pt=0,nn=0);const zt=Re.convert(Y.format),Je=Re.convert(Y.type);let Bt;Y.isData3DTexture?(q.setTexture3D(Y,0),Bt=G.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(q.setTexture2DArray(Y,0),Bt=G.TEXTURE_2D_ARRAY):(q.setTexture2D(Y,0),Bt=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment);const ct=G.getParameter(G.UNPACK_ROW_LENGTH),An=G.getParameter(G.UNPACK_IMAGE_HEIGHT),aa=G.getParameter(G.UNPACK_SKIP_PIXELS),Rn=G.getParameter(G.UNPACK_SKIP_ROWS),di=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Jt.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Jt.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Ze),G.pixelStorei(G.UNPACK_SKIP_ROWS,tt),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ke);const Gt=C.isDataArrayTexture||C.isData3DTexture,Cn=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const gn=E.get(C),wn=E.get(Y),Dn=E.get(gn.__renderTarget),nr=E.get(wn.__renderTarget);We.bindFramebuffer(G.READ_FRAMEBUFFER,Dn.__webglFramebuffer),We.bindFramebuffer(G.DRAW_FRAMEBUFFER,nr.__webglFramebuffer);for(let wi=0;wi<ke;wi++)Gt&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,E.get(C).__webglTexture,K,Ke+wi),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,E.get(Y).__webglTexture,Le,nn+wi)),G.blitFramebuffer(Ze,tt,Ge,Ie,nt,Pt,Ge,Ie,G.DEPTH_BUFFER_BIT,G.NEAREST);We.bindFramebuffer(G.READ_FRAMEBUFFER,null),We.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||E.has(C)){const gn=E.get(C),wn=E.get(Y);We.bindFramebuffer(G.READ_FRAMEBUFFER,Ss),We.bindFramebuffer(G.DRAW_FRAMEBUFFER,Fa);for(let Dn=0;Dn<ke;Dn++)Gt?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,gn.__webglTexture,K,Ke+Dn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,gn.__webglTexture,K),Cn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,wn.__webglTexture,Le,nn+Dn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,wn.__webglTexture,Le),K!==0?G.blitFramebuffer(Ze,tt,Ge,Ie,nt,Pt,Ge,Ie,G.COLOR_BUFFER_BIT,G.NEAREST):Cn?G.copyTexSubImage3D(Bt,Le,nt,Pt,nn+Dn,Ze,tt,Ge,Ie):G.copyTexSubImage2D(Bt,Le,nt,Pt,Ze,tt,Ge,Ie);We.bindFramebuffer(G.READ_FRAMEBUFFER,null),We.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Cn?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Bt,Le,nt,Pt,nn,Ge,Ie,ke,zt,Je,Jt.data):Y.isCompressedArrayTexture?G.compressedTexSubImage3D(Bt,Le,nt,Pt,nn,Ge,Ie,ke,zt,Jt.data):G.texSubImage3D(Bt,Le,nt,Pt,nn,Ge,Ie,ke,zt,Je,Jt):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Le,nt,Pt,Ge,Ie,zt,Je,Jt.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Le,nt,Pt,Jt.width,Jt.height,zt,Jt.data):G.texSubImage2D(G.TEXTURE_2D,Le,nt,Pt,Ge,Ie,zt,Je,Jt);G.pixelStorei(G.UNPACK_ROW_LENGTH,ct),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,An),G.pixelStorei(G.UNPACK_SKIP_PIXELS,aa),G.pixelStorei(G.UNPACK_SKIP_ROWS,Rn),G.pixelStorei(G.UNPACK_SKIP_IMAGES,di),Le===0&&Y.generateMipmaps&&G.generateMipmap(Bt),We.unbindTexture()},this.initRenderTarget=function(C){E.get(C).__webglFramebuffer===void 0&&q.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?q.setTextureCube(C,0):C.isData3DTexture?q.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?q.setTexture2DArray(C,0):q.setTexture2D(C,0),We.unbindTexture()},this.resetState=function(){V=0,Q=0,J=null,We.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),n.unpackColorSpace=wt._getUnpackColorSpace()}}function lx(o,e){if(e===ZM)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),o;if(e===Ap||e===Ix){let n=o.getIndex();if(n===null){const u=[],f=o.getAttribute("position");if(f!==void 0){for(let p=0;p<f.count;p++)u.push(p);o.setIndex(u),n=o.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),o}const a=n.count-2,r=[];if(e===Ap)for(let u=1;u<=a;u++)r.push(n.getX(0)),r.push(n.getX(u)),r.push(n.getX(u+1));else for(let u=0;u<a;u++)u%2===0?(r.push(n.getX(u)),r.push(n.getX(u+1)),r.push(n.getX(u+2))):(r.push(n.getX(u+2)),r.push(n.getX(u+1)),r.push(n.getX(u)));r.length/3!==a&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const c=o.clone();return c.setIndex(r),c.clearGroups(),c}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),o}class P2 extends go{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(n){return new G2(n)}),this.register(function(n){return new V2(n)}),this.register(function(n){return new Q2(n)}),this.register(function(n){return new J2(n)}),this.register(function(n){return new $2(n)}),this.register(function(n){return new X2(n)}),this.register(function(n){return new W2(n)}),this.register(function(n){return new q2(n)}),this.register(function(n){return new Y2(n)}),this.register(function(n){return new H2(n)}),this.register(function(n){return new j2(n)}),this.register(function(n){return new k2(n)}),this.register(function(n){return new K2(n)}),this.register(function(n){return new Z2(n)}),this.register(function(n){return new F2(n)}),this.register(function(n){return new eC(n)}),this.register(function(n){return new tC(n)})}load(e,n,a,r){const c=this;let u;if(this.resourcePath!=="")u=this.resourcePath;else if(this.path!==""){const d=Al.extractUrlBase(e);u=Al.resolveURL(d,this.path)}else u=Al.extractUrlBase(e);this.manager.itemStart(e);const f=function(d){r?r(d):console.error(d),c.manager.itemError(e),c.manager.itemEnd(e)},p=new $x(this.manager);p.setPath(this.path),p.setResponseType("arraybuffer"),p.setRequestHeader(this.requestHeader),p.setWithCredentials(this.withCredentials),p.load(e,function(d){try{c.parse(d,u,function(_){n(_),c.manager.itemEnd(e)},f)}catch(_){f(_)}},a,f)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,n,a,r){let c;const u={},f={},p=new TextDecoder;if(typeof e=="string")c=JSON.parse(e);else if(e instanceof ArrayBuffer)if(p.decode(new Uint8Array(e,0,4))===ry){try{u[Tt.KHR_BINARY_GLTF]=new nC(e)}catch(g){r&&r(g);return}c=JSON.parse(u[Tt.KHR_BINARY_GLTF].content)}else c=JSON.parse(p.decode(e));else c=e;if(c.asset===void 0||c.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const d=new mC(c,{path:n||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});d.fileLoader.setRequestHeader(this.requestHeader);for(let _=0;_<this.pluginCallbacks.length;_++){const g=this.pluginCallbacks[_](d);g.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),f[g.name]=g,u[g.name]=!0}if(c.extensionsUsed)for(let _=0;_<c.extensionsUsed.length;++_){const g=c.extensionsUsed[_],v=c.extensionsRequired||[];switch(g){case Tt.KHR_MATERIALS_UNLIT:u[g]=new z2;break;case Tt.KHR_DRACO_MESH_COMPRESSION:u[g]=new iC(c,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:u[g]=new aC;break;case Tt.KHR_MESH_QUANTIZATION:u[g]=new sC;break;default:v.indexOf(g)>=0&&f[g]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+g+'".')}}d.setExtensions(u),d.setPlugins(f),d.parse(a,r)}parseAsync(e,n){const a=this;return new Promise(function(r,c){a.parse(e,n,r,c)})}}function B2(){let o={};return{get:function(e){return o[e]},add:function(e,n){o[e]=n},remove:function(e){delete o[e]},removeAll:function(){o={}}}}const Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class F2{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,n=this.parser.json.nodes||[];for(let a=0,r=n.length;a<r;a++){const c=n[a];c.extensions&&c.extensions[this.name]&&c.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,c.extensions[this.name].light)}}_loadLight(e){const n=this.parser,a="light:"+e;let r=n.cache.get(a);if(r)return r;const c=n.json,p=((c.extensions&&c.extensions[this.name]||{}).lights||[])[e];let d;const _=new ht(16777215);p.color!==void 0&&_.setRGB(p.color[0],p.color[1],p.color[2],qn);const g=p.range!==void 0?p.range:0;switch(p.type){case"directional":d=new ey(_),d.target.position.set(0,0,-1),d.add(d.target);break;case"point":d=new AE(_),d.distance=g;break;case"spot":d=new EE(_),d.distance=g,p.spot=p.spot||{},p.spot.innerConeAngle=p.spot.innerConeAngle!==void 0?p.spot.innerConeAngle:0,p.spot.outerConeAngle=p.spot.outerConeAngle!==void 0?p.spot.outerConeAngle:Math.PI/4,d.angle=p.spot.outerConeAngle,d.penumbra=1-p.spot.innerConeAngle/p.spot.outerConeAngle,d.target.position.set(0,0,-1),d.add(d.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+p.type)}return d.position.set(0,0,0),qi(d,p),p.intensity!==void 0&&(d.intensity=p.intensity),d.name=n.createUniqueName(p.name||"light_"+e),r=Promise.resolve(d),n.cache.add(a,r),r}getDependency(e,n){if(e==="light")return this._loadLight(n)}createNodeAttachment(e){const n=this,a=this.parser,c=a.json.nodes[e],f=(c.extensions&&c.extensions[this.name]||{}).light;return f===void 0?null:this._loadLight(f).then(function(p){return a._getNodeRef(n.cache,f,p)})}}class z2{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return Zs}extendParams(e,n,a){const r=[];e.color=new ht(1,1,1),e.opacity=1;const c=n.pbrMetallicRoughness;if(c){if(Array.isArray(c.baseColorFactor)){const u=c.baseColorFactor;e.color.setRGB(u[0],u[1],u[2],qn),e.opacity=u[3]}c.baseColorTexture!==void 0&&r.push(a.assignTexture(e,"map",c.baseColorTexture,In))}return Promise.all(r)}}class H2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,n){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=r.extensions[this.name].emissiveStrength;return c!==void 0&&(n.emissiveIntensity=c),Promise.resolve()}}class G2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const a=this.parser,r=a.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=[],u=r.extensions[this.name];if(u.clearcoatFactor!==void 0&&(n.clearcoat=u.clearcoatFactor),u.clearcoatTexture!==void 0&&c.push(a.assignTexture(n,"clearcoatMap",u.clearcoatTexture)),u.clearcoatRoughnessFactor!==void 0&&(n.clearcoatRoughness=u.clearcoatRoughnessFactor),u.clearcoatRoughnessTexture!==void 0&&c.push(a.assignTexture(n,"clearcoatRoughnessMap",u.clearcoatRoughnessTexture)),u.clearcoatNormalTexture!==void 0&&(c.push(a.assignTexture(n,"clearcoatNormalMap",u.clearcoatNormalTexture)),u.clearcoatNormalTexture.scale!==void 0)){const f=u.clearcoatNormalTexture.scale;n.clearcoatNormalScale=new Dt(f,f)}return Promise.all(c)}}class V2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=r.extensions[this.name];return n.dispersion=c.dispersion!==void 0?c.dispersion:0,Promise.resolve()}}class k2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const a=this.parser,r=a.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=[],u=r.extensions[this.name];return u.iridescenceFactor!==void 0&&(n.iridescence=u.iridescenceFactor),u.iridescenceTexture!==void 0&&c.push(a.assignTexture(n,"iridescenceMap",u.iridescenceTexture)),u.iridescenceIor!==void 0&&(n.iridescenceIOR=u.iridescenceIor),n.iridescenceThicknessRange===void 0&&(n.iridescenceThicknessRange=[100,400]),u.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessRange[0]=u.iridescenceThicknessMinimum),u.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessRange[1]=u.iridescenceThicknessMaximum),u.iridescenceThicknessTexture!==void 0&&c.push(a.assignTexture(n,"iridescenceThicknessMap",u.iridescenceThicknessTexture)),Promise.all(c)}}class X2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const a=this.parser,r=a.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=[];n.sheenColor=new ht(0,0,0),n.sheenRoughness=0,n.sheen=1;const u=r.extensions[this.name];if(u.sheenColorFactor!==void 0){const f=u.sheenColorFactor;n.sheenColor.setRGB(f[0],f[1],f[2],qn)}return u.sheenRoughnessFactor!==void 0&&(n.sheenRoughness=u.sheenRoughnessFactor),u.sheenColorTexture!==void 0&&c.push(a.assignTexture(n,"sheenColorMap",u.sheenColorTexture,In)),u.sheenRoughnessTexture!==void 0&&c.push(a.assignTexture(n,"sheenRoughnessMap",u.sheenRoughnessTexture)),Promise.all(c)}}class W2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const a=this.parser,r=a.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=[],u=r.extensions[this.name];return u.transmissionFactor!==void 0&&(n.transmission=u.transmissionFactor),u.transmissionTexture!==void 0&&c.push(a.assignTexture(n,"transmissionMap",u.transmissionTexture)),Promise.all(c)}}class q2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const a=this.parser,r=a.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=[],u=r.extensions[this.name];n.thickness=u.thicknessFactor!==void 0?u.thicknessFactor:0,u.thicknessTexture!==void 0&&c.push(a.assignTexture(n,"thicknessMap",u.thicknessTexture)),n.attenuationDistance=u.attenuationDistance||1/0;const f=u.attenuationColor||[1,1,1];return n.attenuationColor=new ht().setRGB(f[0],f[1],f[2],qn),Promise.all(c)}}class Y2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=r.extensions[this.name];return n.ior=c.ior!==void 0?c.ior:1.5,Promise.resolve()}}class j2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const a=this.parser,r=a.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=[],u=r.extensions[this.name];n.specularIntensity=u.specularFactor!==void 0?u.specularFactor:1,u.specularTexture!==void 0&&c.push(a.assignTexture(n,"specularIntensityMap",u.specularTexture));const f=u.specularColorFactor||[1,1,1];return n.specularColor=new ht().setRGB(f[0],f[1],f[2],qn),u.specularColorTexture!==void 0&&c.push(a.assignTexture(n,"specularColorMap",u.specularColorTexture,In)),Promise.all(c)}}class Z2{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const a=this.parser,r=a.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=[],u=r.extensions[this.name];return n.bumpScale=u.bumpFactor!==void 0?u.bumpFactor:1,u.bumpTexture!==void 0&&c.push(a.assignTexture(n,"bumpMap",u.bumpTexture)),Promise.all(c)}}class K2{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const a=this.parser.json.materials[e];return!a.extensions||!a.extensions[this.name]?null:ia}extendMaterialParams(e,n){const a=this.parser,r=a.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();const c=[],u=r.extensions[this.name];return u.anisotropyStrength!==void 0&&(n.anisotropy=u.anisotropyStrength),u.anisotropyRotation!==void 0&&(n.anisotropyRotation=u.anisotropyRotation),u.anisotropyTexture!==void 0&&c.push(a.assignTexture(n,"anisotropyMap",u.anisotropyTexture)),Promise.all(c)}}class Q2{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){const n=this.parser,a=n.json,r=a.textures[e];if(!r.extensions||!r.extensions[this.name])return null;const c=r.extensions[this.name],u=n.options.ktx2Loader;if(!u){if(a.extensionsRequired&&a.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return n.loadTextureImage(e,c.source,u)}}class J2{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){const n=this.name,a=this.parser,r=a.json,c=r.textures[e];if(!c.extensions||!c.extensions[n])return null;const u=c.extensions[n],f=r.images[u.source];let p=a.textureLoader;if(f.uri){const d=a.options.manager.getHandler(f.uri);d!==null&&(p=d)}return a.loadTextureImage(e,u.source,p)}}class $2{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){const n=this.name,a=this.parser,r=a.json,c=r.textures[e];if(!c.extensions||!c.extensions[n])return null;const u=c.extensions[n],f=r.images[u.source];let p=a.textureLoader;if(f.uri){const d=a.options.manager.getHandler(f.uri);d!==null&&(p=d)}return a.loadTextureImage(e,u.source,p)}}class eC{constructor(e){this.name=Tt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const n=this.parser.json,a=n.bufferViews[e];if(a.extensions&&a.extensions[this.name]){const r=a.extensions[this.name],c=this.parser.getDependency("buffer",r.buffer),u=this.parser.options.meshoptDecoder;if(!u||!u.supported){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return c.then(function(f){const p=r.byteOffset||0,d=r.byteLength||0,_=r.count,g=r.byteStride,v=new Uint8Array(f,p,d);return u.decodeGltfBufferAsync?u.decodeGltfBufferAsync(_,g,v,r.mode,r.filter).then(function(x){return x.buffer}):u.ready.then(function(){const x=new ArrayBuffer(_*g);return u.decodeGltfBuffer(new Uint8Array(x),_,g,v,r.mode,r.filter),x})})}else return null}}class tC{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const n=this.parser.json,a=n.nodes[e];if(!a.extensions||!a.extensions[this.name]||a.mesh===void 0)return null;const r=n.meshes[a.mesh];for(const d of r.primitives)if(d.mode!==bi.TRIANGLES&&d.mode!==bi.TRIANGLE_STRIP&&d.mode!==bi.TRIANGLE_FAN&&d.mode!==void 0)return null;const u=a.extensions[this.name].attributes,f=[],p={};for(const d in u)f.push(this.parser.getDependency("accessor",u[d]).then(_=>(p[d]=_,p[d])));return f.length<1?null:(f.push(this.parser.createNodeMesh(e)),Promise.all(f).then(d=>{const _=d.pop(),g=_.isGroup?_.children:[_],v=d[0].count,x=[];for(const b of g){const T=new vt,M=new Z,y=new xs,U=new Z(1,1,1),N=new $b(b.geometry,b.material,v);for(let D=0;D<v;D++)p.TRANSLATION&&M.fromBufferAttribute(p.TRANSLATION,D),p.ROTATION&&y.fromBufferAttribute(p.ROTATION,D),p.SCALE&&U.fromBufferAttribute(p.SCALE,D),N.setMatrixAt(D,T.compose(M,y,U));for(const D in p)if(D==="_COLOR_0"){const P=p[D];N.instanceColor=new Cp(P.array,P.itemSize,P.normalized)}else D!=="TRANSLATION"&&D!=="ROTATION"&&D!=="SCALE"&&b.geometry.setAttribute(D,p[D]);sn.prototype.copy.call(N,b),this.parser.assignFinalMaterial(N),x.push(N)}return _.isGroup?(_.clear(),_.add(...x),_):x[0]}))}}const ry="glTF",Sl=12,cx={JSON:1313821514,BIN:5130562};class nC{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;const n=new DataView(e,0,Sl),a=new TextDecoder;if(this.header={magic:a.decode(new Uint8Array(e.slice(0,4))),version:n.getUint32(4,!0),length:n.getUint32(8,!0)},this.header.magic!==ry)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const r=this.header.length-Sl,c=new DataView(e,Sl);let u=0;for(;u<r;){const f=c.getUint32(u,!0);u+=4;const p=c.getUint32(u,!0);if(u+=4,p===cx.JSON){const d=new Uint8Array(e,Sl+u,f);this.content=a.decode(d)}else if(p===cx.BIN){const d=Sl+u;this.body=e.slice(d,d+f)}u+=f}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class iC{constructor(e,n){if(!n)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=n,this.dracoLoader.preload()}decodePrimitive(e,n){const a=this.json,r=this.dracoLoader,c=e.extensions[this.name].bufferView,u=e.extensions[this.name].attributes,f={},p={},d={};for(const _ in u){const g=Up[_]||_.toLowerCase();f[g]=u[_]}for(const _ in e.attributes){const g=Up[_]||_.toLowerCase();if(u[_]!==void 0){const v=a.accessors[e.attributes[_]],x=no[v.componentType];d[g]=x.name,p[g]=v.normalized===!0}}return n.getDependency("bufferView",c).then(function(_){return new Promise(function(g,v){r.decodeDracoFile(_,function(x){for(const b in x.attributes){const T=x.attributes[b],M=p[b];M!==void 0&&(T.normalized=M)}g(x)},f,d,qn,v)})})}}class aC{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,n){return(n.texCoord===void 0||n.texCoord===e.channel)&&n.offset===void 0&&n.rotation===void 0&&n.scale===void 0||(e=e.clone(),n.texCoord!==void 0&&(e.channel=n.texCoord),n.offset!==void 0&&e.offset.fromArray(n.offset),n.rotation!==void 0&&(e.rotation=n.rotation),n.scale!==void 0&&e.repeat.fromArray(n.scale),e.needsUpdate=!0),e}}class sC{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}}class oy extends Ol{constructor(e,n,a,r){super(e,n,a,r)}copySampleValue_(e){const n=this.resultBuffer,a=this.sampleValues,r=this.valueSize,c=e*r*3+r;for(let u=0;u!==r;u++)n[u]=a[c+u];return n}interpolate_(e,n,a,r){const c=this.resultBuffer,u=this.sampleValues,f=this.valueSize,p=f*2,d=f*3,_=r-n,g=(a-n)/_,v=g*g,x=v*g,b=e*d,T=b-d,M=-2*x+3*v,y=x-v,U=1-M,N=y-v+g;for(let D=0;D!==f;D++){const P=u[T+D+f],F=u[T+D+p]*_,O=u[b+D+f],W=u[b+D]*_;c[D]=U*P+N*F+M*O+y*W}return c}}const rC=new xs;class oC extends oy{interpolate_(e,n,a,r){const c=super.interpolate_(e,n,a,r);return rC.fromArray(c).normalize().toArray(c),c}}const bi={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},no={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ux={9728:vn,9729:xn,9984:Cx,9985:bu,9986:bl,9987:Ca},fx={33071:ji,33648:Du,10497:so},Od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Up={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lC={CUBICSPLINE:void 0,LINEAR:Dl,STEP:wl},Id={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cC(o){return o.DefaultMaterial===void 0&&(o.DefaultMaterial=new to({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ua})),o.DefaultMaterial}function Xs(o,e,n){for(const a in n.extensions)o[a]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[a]=n.extensions[a])}function qi(o,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(o.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function uC(o,e,n){let a=!1,r=!1,c=!1;for(let d=0,_=e.length;d<_;d++){const g=e[d];if(g.POSITION!==void 0&&(a=!0),g.NORMAL!==void 0&&(r=!0),g.COLOR_0!==void 0&&(c=!0),a&&r&&c)break}if(!a&&!r&&!c)return Promise.resolve(o);const u=[],f=[],p=[];for(let d=0,_=e.length;d<_;d++){const g=e[d];if(a){const v=g.POSITION!==void 0?n.getDependency("accessor",g.POSITION):o.attributes.position;u.push(v)}if(r){const v=g.NORMAL!==void 0?n.getDependency("accessor",g.NORMAL):o.attributes.normal;f.push(v)}if(c){const v=g.COLOR_0!==void 0?n.getDependency("accessor",g.COLOR_0):o.attributes.color;p.push(v)}}return Promise.all([Promise.all(u),Promise.all(f),Promise.all(p)]).then(function(d){const _=d[0],g=d[1],v=d[2];return a&&(o.morphAttributes.position=_),r&&(o.morphAttributes.normal=g),c&&(o.morphAttributes.color=v),o.morphTargetsRelative=!0,o})}function fC(o,e){if(o.updateMorphTargets(),e.weights!==void 0)for(let n=0,a=e.weights.length;n<a;n++)o.morphTargetInfluences[n]=e.weights[n];if(e.extras&&Array.isArray(e.extras.targetNames)){const n=e.extras.targetNames;if(o.morphTargetInfluences.length===n.length){o.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++)o.morphTargetDictionary[n[a]]=a}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hC(o){let e;const n=o.extensions&&o.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(n?e="draco:"+n.bufferView+":"+n.indices+":"+Pd(n.attributes):e=o.indices+":"+Pd(o.attributes)+":"+o.mode,o.targets!==void 0)for(let a=0,r=o.targets.length;a<r;a++)e+=":"+Pd(o.targets[a]);return e}function Pd(o){let e="";const n=Object.keys(o).sort();for(let a=0,r=n.length;a<r;a++)e+=n[a]+":"+o[n[a]]+";";return e}function Lp(o){switch(o){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dC(o){return o.search(/\.jpe?g($|\?)/i)>0||o.search(/^data\:image\/jpeg/)===0?"image/jpeg":o.search(/\.webp($|\?)/i)>0||o.search(/^data\:image\/webp/)===0?"image/webp":o.search(/\.ktx2($|\?)/i)>0||o.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const pC=new vt;class mC{constructor(e={},n={}){this.json=e,this.extensions={},this.plugins={},this.options=n,this.cache=new B2,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let a=!1,r=-1,c=!1,u=-1;if(typeof navigator<"u"){const f=navigator.userAgent;a=/^((?!chrome|android).)*safari/i.test(f)===!0;const p=f.match(/Version\/(\d+)/);r=a&&p?parseInt(p[1],10):-1,c=f.indexOf("Firefox")>-1,u=c?f.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||a&&r<17||c&&u<98?this.textureLoader=new ME(this.options.manager):this.textureLoader=new wE(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $x(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,n){const a=this,r=this.json,c=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(u){return u._markDefs&&u._markDefs()}),Promise.all(this._invokeAll(function(u){return u.beforeRoot&&u.beforeRoot()})).then(function(){return Promise.all([a.getDependencies("scene"),a.getDependencies("animation"),a.getDependencies("camera")])}).then(function(u){const f={scene:u[0][r.scene||0],scenes:u[0],animations:u[1],cameras:u[2],asset:r.asset,parser:a,userData:{}};return Xs(c,f,r),qi(f,r),Promise.all(a._invokeAll(function(p){return p.afterRoot&&p.afterRoot(f)})).then(function(){for(const p of f.scenes)p.updateMatrixWorld();e(f)})}).catch(n)}_markDefs(){const e=this.json.nodes||[],n=this.json.skins||[],a=this.json.meshes||[];for(let r=0,c=n.length;r<c;r++){const u=n[r].joints;for(let f=0,p=u.length;f<p;f++)e[u[f]].isBone=!0}for(let r=0,c=e.length;r<c;r++){const u=e[r];u.mesh!==void 0&&(this._addNodeRef(this.meshCache,u.mesh),u.skin!==void 0&&(a[u.mesh].isSkinnedMesh=!0)),u.camera!==void 0&&this._addNodeRef(this.cameraCache,u.camera)}}_addNodeRef(e,n){n!==void 0&&(e.refs[n]===void 0&&(e.refs[n]=e.uses[n]=0),e.refs[n]++)}_getNodeRef(e,n,a){if(e.refs[n]<=1)return a;const r=a.clone(),c=(u,f)=>{const p=this.associations.get(u);p!=null&&this.associations.set(f,p);for(const[d,_]of u.children.entries())c(_,f.children[d])};return c(a,r),r.name+="_instance_"+e.uses[n]++,r}_invokeOne(e){const n=Object.values(this.plugins);n.push(this);for(let a=0;a<n.length;a++){const r=e(n[a]);if(r)return r}return null}_invokeAll(e){const n=Object.values(this.plugins);n.unshift(this);const a=[];for(let r=0;r<n.length;r++){const c=e(n[r]);c&&a.push(c)}return a}getDependency(e,n){const a=e+":"+n;let r=this.cache.get(a);if(!r){switch(e){case"scene":r=this.loadScene(n);break;case"node":r=this._invokeOne(function(c){return c.loadNode&&c.loadNode(n)});break;case"mesh":r=this._invokeOne(function(c){return c.loadMesh&&c.loadMesh(n)});break;case"accessor":r=this.loadAccessor(n);break;case"bufferView":r=this._invokeOne(function(c){return c.loadBufferView&&c.loadBufferView(n)});break;case"buffer":r=this.loadBuffer(n);break;case"material":r=this._invokeOne(function(c){return c.loadMaterial&&c.loadMaterial(n)});break;case"texture":r=this._invokeOne(function(c){return c.loadTexture&&c.loadTexture(n)});break;case"skin":r=this.loadSkin(n);break;case"animation":r=this._invokeOne(function(c){return c.loadAnimation&&c.loadAnimation(n)});break;case"camera":r=this.loadCamera(n);break;default:if(r=this._invokeOne(function(c){return c!=this&&c.getDependency&&c.getDependency(e,n)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(a,r)}return r}getDependencies(e){let n=this.cache.get(e);if(!n){const a=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];n=Promise.all(r.map(function(c,u){return a.getDependency(e,u)})),this.cache.add(e,n)}return n}loadBuffer(e){const n=this.json.buffers[e],a=this.fileLoader;if(n.type&&n.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+n.type+" buffer type is not supported.");if(n.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);const r=this.options;return new Promise(function(c,u){a.load(Al.resolveURL(n.uri,r.path),c,void 0,function(){u(new Error('THREE.GLTFLoader: Failed to load buffer "'+n.uri+'".'))})})}loadBufferView(e){const n=this.json.bufferViews[e];return this.getDependency("buffer",n.buffer).then(function(a){const r=n.byteLength||0,c=n.byteOffset||0;return a.slice(c,c+r)})}loadAccessor(e){const n=this,a=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){const u=Od[r.type],f=no[r.componentType],p=r.normalized===!0,d=new f(r.count*u);return Promise.resolve(new Xn(d,u,p))}const c=[];return r.bufferView!==void 0?c.push(this.getDependency("bufferView",r.bufferView)):c.push(null),r.sparse!==void 0&&(c.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),c.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(c).then(function(u){const f=u[0],p=Od[r.type],d=no[r.componentType],_=d.BYTES_PER_ELEMENT,g=_*p,v=r.byteOffset||0,x=r.bufferView!==void 0?a.bufferViews[r.bufferView].byteStride:void 0,b=r.normalized===!0;let T,M;if(x&&x!==g){const y=Math.floor(v/x),U="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+y+":"+r.count;let N=n.cache.get(U);N||(T=new d(f,y*x,r.count*x/_),N=new jb(T,x/_),n.cache.add(U,N)),M=new Yp(N,p,v%x/_,b)}else f===null?T=new d(r.count*p):T=new d(f,v,r.count*p),M=new Xn(T,p,b);if(r.sparse!==void 0){const y=Od.SCALAR,U=no[r.sparse.indices.componentType],N=r.sparse.indices.byteOffset||0,D=r.sparse.values.byteOffset||0,P=new U(u[1],N,r.sparse.count*y),F=new d(u[2],D,r.sparse.count*p);f!==null&&(M=new Xn(M.array.slice(),M.itemSize,M.normalized)),M.normalized=!1;for(let O=0,W=P.length;O<W;O++){const A=P[O];if(M.setX(A,F[O*p]),p>=2&&M.setY(A,F[O*p+1]),p>=3&&M.setZ(A,F[O*p+2]),p>=4&&M.setW(A,F[O*p+3]),p>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}M.normalized=b}return M})}loadTexture(e){const n=this.json,a=this.options,c=n.textures[e].source,u=n.images[c];let f=this.textureLoader;if(u.uri){const p=a.manager.getHandler(u.uri);p!==null&&(f=p)}return this.loadTextureImage(e,c,f)}loadTextureImage(e,n,a){const r=this,c=this.json,u=c.textures[e],f=c.images[n],p=(f.uri||f.bufferView)+":"+u.sampler;if(this.textureCache[p])return this.textureCache[p];const d=this.loadImageSource(n,a).then(function(_){_.flipY=!1,_.name=u.name||f.name||"",_.name===""&&typeof f.uri=="string"&&f.uri.startsWith("data:image/")===!1&&(_.name=f.uri);const v=(c.samplers||{})[u.sampler]||{};return _.magFilter=ux[v.magFilter]||xn,_.minFilter=ux[v.minFilter]||Ca,_.wrapS=fx[v.wrapS]||so,_.wrapT=fx[v.wrapT]||so,_.generateMipmaps=!_.isCompressedTexture&&_.minFilter!==vn&&_.minFilter!==xn,r.associations.set(_,{textures:e}),_}).catch(function(){return null});return this.textureCache[p]=d,d}loadImageSource(e,n){const a=this,r=this.json,c=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(g=>g.clone());const u=r.images[e],f=self.URL||self.webkitURL;let p=u.uri||"",d=!1;if(u.bufferView!==void 0)p=a.getDependency("bufferView",u.bufferView).then(function(g){d=!0;const v=new Blob([g],{type:u.mimeType});return p=f.createObjectURL(v),p});else if(u.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const _=Promise.resolve(p).then(function(g){return new Promise(function(v,x){let b=v;n.isImageBitmapLoader===!0&&(b=function(T){const M=new En(T);M.needsUpdate=!0,v(M)}),n.load(Al.resolveURL(g,c.path),b,void 0,x)})}).then(function(g){return d===!0&&f.revokeObjectURL(p),qi(g,u),g.userData.mimeType=u.mimeType||dC(u.uri),g}).catch(function(g){throw console.error("THREE.GLTFLoader: Couldn't load texture",p),g});return this.sourceCache[e]=_,_}assignTexture(e,n,a,r){const c=this;return this.getDependency("texture",a.index).then(function(u){if(!u)return null;if(a.texCoord!==void 0&&a.texCoord>0&&(u=u.clone(),u.channel=a.texCoord),c.extensions[Tt.KHR_TEXTURE_TRANSFORM]){const f=a.extensions!==void 0?a.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(f){const p=c.associations.get(u);u=c.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(u,f),c.associations.set(u,p)}}return r!==void 0&&(u.colorSpace=r),e[n]=u,u})}assignFinalMaterial(e){const n=e.geometry;let a=e.material;const r=n.attributes.tangent===void 0,c=n.attributes.color!==void 0,u=n.attributes.normal===void 0;if(e.isPoints){const f="PointsMaterial:"+a.uuid;let p=this.cache.get(f);p||(p=new Zx,Ji.prototype.copy.call(p,a),p.color.copy(a.color),p.map=a.map,p.sizeAttenuation=!1,this.cache.add(f,p)),a=p}else if(e.isLine){const f="LineBasicMaterial:"+a.uuid;let p=this.cache.get(f);p||(p=new Qp,Ji.prototype.copy.call(p,a),p.color.copy(a.color),p.map=a.map,this.cache.add(f,p)),a=p}if(r||c||u){let f="ClonedMaterial:"+a.uuid+":";r&&(f+="derivative-tangents:"),c&&(f+="vertex-colors:"),u&&(f+="flat-shading:");let p=this.cache.get(f);p||(p=a.clone(),c&&(p.vertexColors=!0),u&&(p.flatShading=!0),r&&(p.normalScale&&(p.normalScale.y*=-1),p.clearcoatNormalScale&&(p.clearcoatNormalScale.y*=-1)),this.cache.add(f,p),this.associations.set(p,this.associations.get(a))),a=p}e.material=a}getMaterialType(){return to}loadMaterial(e){const n=this,a=this.json,r=this.extensions,c=a.materials[e];let u;const f={},p=c.extensions||{},d=[];if(p[Tt.KHR_MATERIALS_UNLIT]){const g=r[Tt.KHR_MATERIALS_UNLIT];u=g.getMaterialType(),d.push(g.extendParams(f,c,n))}else{const g=c.pbrMetallicRoughness||{};if(f.color=new ht(1,1,1),f.opacity=1,Array.isArray(g.baseColorFactor)){const v=g.baseColorFactor;f.color.setRGB(v[0],v[1],v[2],qn),f.opacity=v[3]}g.baseColorTexture!==void 0&&d.push(n.assignTexture(f,"map",g.baseColorTexture,In)),f.metalness=g.metallicFactor!==void 0?g.metallicFactor:1,f.roughness=g.roughnessFactor!==void 0?g.roughnessFactor:1,g.metallicRoughnessTexture!==void 0&&(d.push(n.assignTexture(f,"metalnessMap",g.metallicRoughnessTexture)),d.push(n.assignTexture(f,"roughnessMap",g.metallicRoughnessTexture))),u=this._invokeOne(function(v){return v.getMaterialType&&v.getMaterialType(e)}),d.push(Promise.all(this._invokeAll(function(v){return v.extendMaterialParams&&v.extendMaterialParams(e,f)})))}c.doubleSided===!0&&(f.side=Pi);const _=c.alphaMode||Id.OPAQUE;if(_===Id.BLEND?(f.transparent=!0,f.depthWrite=!1):(f.transparent=!1,_===Id.MASK&&(f.alphaTest=c.alphaCutoff!==void 0?c.alphaCutoff:.5)),c.normalTexture!==void 0&&u!==Zs&&(d.push(n.assignTexture(f,"normalMap",c.normalTexture)),f.normalScale=new Dt(1,1),c.normalTexture.scale!==void 0)){const g=c.normalTexture.scale;f.normalScale.set(g,g)}if(c.occlusionTexture!==void 0&&u!==Zs&&(d.push(n.assignTexture(f,"aoMap",c.occlusionTexture)),c.occlusionTexture.strength!==void 0&&(f.aoMapIntensity=c.occlusionTexture.strength)),c.emissiveFactor!==void 0&&u!==Zs){const g=c.emissiveFactor;f.emissive=new ht().setRGB(g[0],g[1],g[2],qn)}return c.emissiveTexture!==void 0&&u!==Zs&&d.push(n.assignTexture(f,"emissiveMap",c.emissiveTexture,In)),Promise.all(d).then(function(){const g=new u(f);return c.name&&(g.name=c.name),qi(g,c),n.associations.set(g,{materials:e}),c.extensions&&Xs(r,g,c),g})}createUniqueName(e){const n=qt.sanitizeNodeName(e||"");return n in this.nodeNamesUsed?n+"_"+ ++this.nodeNamesUsed[n]:(this.nodeNamesUsed[n]=0,n)}loadGeometries(e){const n=this,a=this.extensions,r=this.primitiveCache;function c(f){return a[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(f,n).then(function(p){return hx(p,f,n)})}const u=[];for(let f=0,p=e.length;f<p;f++){const d=e[f],_=hC(d),g=r[_];if(g)u.push(g.promise);else{let v;d.extensions&&d.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?v=c(d):v=hx(new ti,d,n),r[_]={primitive:d,promise:v},u.push(v)}}return Promise.all(u)}loadMesh(e){const n=this,a=this.json,r=this.extensions,c=a.meshes[e],u=c.primitives,f=[];for(let p=0,d=u.length;p<d;p++){const _=u[p].material===void 0?cC(this.cache):this.getDependency("material",u[p].material);f.push(_)}return f.push(n.loadGeometries(u)),Promise.all(f).then(function(p){const d=p.slice(0,p.length-1),_=p[p.length-1],g=[];for(let x=0,b=_.length;x<b;x++){const T=_[x],M=u[x];let y;const U=d[x];if(M.mode===bi.TRIANGLES||M.mode===bi.TRIANGLE_STRIP||M.mode===bi.TRIANGLE_FAN||M.mode===void 0)y=c.isSkinnedMesh===!0?new Kb(T,U):new Yn(T,U),y.isSkinnedMesh===!0&&y.normalizeSkinWeights(),M.mode===bi.TRIANGLE_STRIP?y.geometry=lx(y.geometry,Ix):M.mode===bi.TRIANGLE_FAN&&(y.geometry=lx(y.geometry,Ap));else if(M.mode===bi.LINES)y=new jx(T,U);else if(M.mode===bi.LINE_STRIP)y=new Jp(T,U);else if(M.mode===bi.LINE_LOOP)y=new iE(T,U);else if(M.mode===bi.POINTS)y=new aE(T,U);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+M.mode);Object.keys(y.geometry.morphAttributes).length>0&&fC(y,c),y.name=n.createUniqueName(c.name||"mesh_"+e),qi(y,c),M.extensions&&Xs(r,y,M),n.assignFinalMaterial(y),g.push(y)}for(let x=0,b=g.length;x<b;x++)n.associations.set(g[x],{meshes:e,primitives:x});if(g.length===1)return c.extensions&&Xs(r,g[0],c),g[0];const v=new _s;c.extensions&&Xs(r,v,c),n.associations.set(v,{meshes:e});for(let x=0,b=g.length;x<b;x++)v.add(g[x]);return v})}loadCamera(e){let n;const a=this.json.cameras[e],r=a[a.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return a.type==="perspective"?n=new kn(bb.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):a.type==="orthographic"&&(n=new Hu(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),a.name&&(n.name=this.createUniqueName(a.name)),qi(n,a),Promise.resolve(n)}loadSkin(e){const n=this.json.skins[e],a=[];for(let r=0,c=n.joints.length;r<c;r++)a.push(this._loadNodeShallow(n.joints[r]));return n.inverseBindMatrices!==void 0?a.push(this.getDependency("accessor",n.inverseBindMatrices)):a.push(null),Promise.all(a).then(function(r){const c=r.pop(),u=r,f=[],p=[];for(let d=0,_=u.length;d<_;d++){const g=u[d];if(g){f.push(g);const v=new vt;c!==null&&v.fromArray(c.array,d*16),p.push(v)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',n.joints[d])}return new Zp(f,p)})}loadAnimation(e){const n=this.json,a=this,r=n.animations[e],c=r.name?r.name:"animation_"+e,u=[],f=[],p=[],d=[],_=[];for(let g=0,v=r.channels.length;g<v;g++){const x=r.channels[g],b=r.samplers[x.sampler],T=x.target,M=T.node,y=r.parameters!==void 0?r.parameters[b.input]:b.input,U=r.parameters!==void 0?r.parameters[b.output]:b.output;T.node!==void 0&&(u.push(this.getDependency("node",M)),f.push(this.getDependency("accessor",y)),p.push(this.getDependency("accessor",U)),d.push(b),_.push(T))}return Promise.all([Promise.all(u),Promise.all(f),Promise.all(p),Promise.all(d),Promise.all(_)]).then(function(g){const v=g[0],x=g[1],b=g[2],T=g[3],M=g[4],y=[];for(let N=0,D=v.length;N<D;N++){const P=v[N],F=x[N],O=b[N],W=T[N],A=M[N];if(P===void 0)continue;P.updateMatrix&&P.updateMatrix();const w=a._createAnimationTracks(P,F,O,W,A);if(w)for(let V=0;V<w.length;V++)y.push(w[V])}const U=new mE(c,void 0,y);return qi(U,r),U})}createNodeMesh(e){const n=this.json,a=this,r=n.nodes[e];return r.mesh===void 0?null:a.getDependency("mesh",r.mesh).then(function(c){const u=a._getNodeRef(a.meshCache,r.mesh,c);return r.weights!==void 0&&u.traverse(function(f){if(f.isMesh)for(let p=0,d=r.weights.length;p<d;p++)f.morphTargetInfluences[p]=r.weights[p]}),u})}loadNode(e){const n=this.json,a=this,r=n.nodes[e],c=a._loadNodeShallow(e),u=[],f=r.children||[];for(let d=0,_=f.length;d<_;d++)u.push(a.getDependency("node",f[d]));const p=r.skin===void 0?Promise.resolve(null):a.getDependency("skin",r.skin);return Promise.all([c,Promise.all(u),p]).then(function(d){const _=d[0],g=d[1],v=d[2];v!==null&&_.traverse(function(x){x.isSkinnedMesh&&x.bind(v,pC)});for(let x=0,b=g.length;x<b;x++)_.add(g[x]);return _})}_loadNodeShallow(e){const n=this.json,a=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const c=n.nodes[e],u=c.name?r.createUniqueName(c.name):"",f=[],p=r._invokeOne(function(d){return d.createNodeMesh&&d.createNodeMesh(e)});return p&&f.push(p),c.camera!==void 0&&f.push(r.getDependency("camera",c.camera).then(function(d){return r._getNodeRef(r.cameraCache,c.camera,d)})),r._invokeAll(function(d){return d.createNodeAttachment&&d.createNodeAttachment(e)}).forEach(function(d){f.push(d)}),this.nodeCache[e]=Promise.all(f).then(function(d){let _;if(c.isBone===!0?_=new Yx:d.length>1?_=new _s:d.length===1?_=d[0]:_=new sn,_!==d[0])for(let g=0,v=d.length;g<v;g++)_.add(d[g]);if(c.name&&(_.userData.name=c.name,_.name=u),qi(_,c),c.extensions&&Xs(a,_,c),c.matrix!==void 0){const g=new vt;g.fromArray(c.matrix),_.applyMatrix4(g)}else c.translation!==void 0&&_.position.fromArray(c.translation),c.rotation!==void 0&&_.quaternion.fromArray(c.rotation),c.scale!==void 0&&_.scale.fromArray(c.scale);if(!r.associations.has(_))r.associations.set(_,{});else if(c.mesh!==void 0&&r.meshCache.refs[c.mesh]>1){const g=r.associations.get(_);r.associations.set(_,{...g})}return r.associations.get(_).nodes=e,_}),this.nodeCache[e]}loadScene(e){const n=this.extensions,a=this.json.scenes[e],r=this,c=new _s;a.name&&(c.name=r.createUniqueName(a.name)),qi(c,a),a.extensions&&Xs(n,c,a);const u=a.nodes||[],f=[];for(let p=0,d=u.length;p<d;p++)f.push(r.getDependency("node",u[p]));return Promise.all(f).then(function(p){for(let _=0,g=p.length;_<g;_++)c.add(p[_]);const d=_=>{const g=new Map;for(const[v,x]of r.associations)(v instanceof Ji||v instanceof En)&&g.set(v,x);return _.traverse(v=>{const x=r.associations.get(v);x!=null&&g.set(v,x)}),g};return r.associations=d(c),c})}_createAnimationTracks(e,n,a,r,c){const u=[],f=e.name?e.name:e.uuid,p=[];ps[c.path]===ps.weights?e.traverse(function(v){v.morphTargetInfluences&&p.push(v.name?v.name:v.uuid)}):p.push(f);let d;switch(ps[c.path]){case ps.weights:d=co;break;case ps.rotation:d=uo;break;case ps.translation:case ps.scale:d=fo;break;default:switch(a.itemSize){case 1:d=co;break;case 2:case 3:default:d=fo;break}break}const _=r.interpolation!==void 0?lC[r.interpolation]:Dl,g=this._getArrayFromAccessor(a);for(let v=0,x=p.length;v<x;v++){const b=new d(p[v]+"."+ps[c.path],n.array,g,_);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(b),u.push(b)}return u}_getArrayFromAccessor(e){let n=e.array;if(e.normalized){const a=Lp(n.constructor),r=new Float32Array(n.length);for(let c=0,u=n.length;c<u;c++)r[c]=n[c]*a;n=r}return n}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(a){const r=this instanceof uo?oC:oy;return new r(this.times,this.values,this.getValueSize()/3,a)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function gC(o,e,n){const a=e.attributes,r=new Ia;if(a.POSITION!==void 0){const f=n.json.accessors[a.POSITION],p=f.min,d=f.max;if(p!==void 0&&d!==void 0){if(r.set(new Z(p[0],p[1],p[2]),new Z(d[0],d[1],d[2])),f.normalized){const _=Lp(no[f.componentType]);r.min.multiplyScalar(_),r.max.multiplyScalar(_)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const c=e.targets;if(c!==void 0){const f=new Z,p=new Z;for(let d=0,_=c.length;d<_;d++){const g=c[d];if(g.POSITION!==void 0){const v=n.json.accessors[g.POSITION],x=v.min,b=v.max;if(x!==void 0&&b!==void 0){if(p.setX(Math.max(Math.abs(x[0]),Math.abs(b[0]))),p.setY(Math.max(Math.abs(x[1]),Math.abs(b[1]))),p.setZ(Math.max(Math.abs(x[2]),Math.abs(b[2]))),v.normalized){const T=Lp(no[v.componentType]);p.multiplyScalar(T)}f.max(p)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(f)}o.boundingBox=r;const u=new na;r.getCenter(u.center),u.radius=r.min.distanceTo(r.max)/2,o.boundingSphere=u}function hx(o,e,n){const a=e.attributes,r=[];function c(u,f){return n.getDependency("accessor",u).then(function(p){o.setAttribute(f,p)})}for(const u in a){const f=Up[u]||u.toLowerCase();f in o.attributes||r.push(c(a[u],f))}if(e.indices!==void 0&&!o.index){const u=n.getDependency("accessor",e.indices).then(function(f){o.setIndex(f)});r.push(u)}return wt.workingColorSpace!==qn&&"COLOR_0"in a&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${wt.workingColorSpace}" not supported.`),qi(o,e),gC(o,e,n),Promise.all(r).then(function(){return e.targets!==void 0?uC(o,e.targets,n):o})}function _C(o,e,n=70){const a=e/(2*Math.tan(n*Math.PI/360));return{fx:a,fy:a,cx:o/2,cy:e/2}}function wu(o){return Math.sqrt(o[0]**2+o[1]**2+o[2]**2)}function dx(o){const e=wu(o);return e<1e-10?[0,0,0]:o.map(n=>n/e)}function px(o,e){return[o[1]*e[2]-o[2]*e[1],o[2]*e[0]-o[0]*e[2],o[0]*e[1]-o[1]*e[0]]}function vC(o,e){const n=e.length,a=o.map((c,u)=>[...c,e[u]]);for(let c=0;c<n;c++){let u=c;for(let p=c+1;p<n;p++)Math.abs(a[p][c])>Math.abs(a[u][c])&&(u=p);[a[c],a[u]]=[a[u],a[c]];const f=a[c][c];if(!(Math.abs(f)<1e-12))for(let p=c+1;p<n;p++){const d=a[p][c]/f;for(let _=c;_<=n;_++)a[p][_]-=d*a[c][_]}}const r=new Array(n).fill(0);for(let c=n-1;c>=0;c--){r[c]=a[c][n];for(let u=c+1;u<n;u++)r[c]-=a[c][u]*r[u];r[c]/=a[c][c]}return r}function xC(o,e){const n=[],a=[];for(let c=0;c<4;c++){const[u,f]=o[c],[p,d]=e[c];n.push([-u,-f,-1,0,0,0,p*u,p*f]),a.push(-p),n.push([0,0,0,-u,-f,-1,d*u,d*f]),a.push(-d)}const r=vC(n,a);return r.push(1),[[r[0],r[1],r[2]],[r[3],r[4],r[5]],[r[6],r[7],r[8]]]}function yC(o){const e=[o[0][0],o[1][0],o[2][0]],n=[o[0][1],o[1][1],o[2][1]],a=[o[0][2],o[1][2],o[2][2]],r=(wu(e)+wu(n))/2;if(r<1e-10)throw new Error("Degenerate homography");const c=dx(e),u=dx(n),f=px(c,u),p=px(f,c),d=a.map(x=>x/r),_=d[2]>=0?1:-1,g=[[_*c[0],_*p[0],_*f[0]],[_*c[1],_*p[1],_*f[1]],[_*c[2],_*p[2],_*f[2]]],v=d.map(x=>_*x);return{R:g,t:v,distance:wu(v)}}function SC(o,e,n){if(o.length<4)return null;const{fx:a,fy:r,cx:c,cy:u}=n,f=e/2,p=[[-f,f],[f,f],[f,-f],[-f,-f]],d=o.map(_=>[(_.x-c)/a,(_.y-u)/r]);try{const _=xC(p,d),{R:g,t:v,distance:x}=yC(_),b=[g[0][0],-g[1][0],-g[2][0],0,g[0][1],-g[1][1],-g[2][1],0,g[0][2],-g[1][2],-g[2][2],0,v[0],-v[1],-v[2],1],T=[v[0],-v[1],-v[2]];return{matrix4:b,translation:T,distance:x}}catch{return null}}function MC(o,e,n,a){const r=e[0]-o[0],c=e[1]-o[1],u=Math.sqrt(r**2+c**2),f=a[0]-n[0],p=a[2]-n[2],d=Math.sqrt(f**2+p**2);if(u<1e-6||d<1e-6)return{scale:1,rotationY:0,tx:0,ty:0,tz:0};const _=d/u,g=Math.atan2(c,r),x=Math.atan2(p,f)-g,b=Math.cos(x),T=Math.sin(x),M=_*(b*o[0]-T*o[1]),y=_*(T*o[0]+b*o[1]);return{scale:_,rotationY:x,tx:n[0]-M,ty:n[1],tz:n[2]-y}}const bC=[{id:"zone-1",original_name:"ZONE_Аккредитация",display_name:"Аккредитация",position:{x:-127.695,y:-.082,z:-6.858},blender_coords:[-127.6953353881836,-.08165216445922852,-6.858301162719727],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-2",original_name:"ZONE_Фойе",display_name:"Фойе",position:{x:-84.889,y:.019,z:1.54},blender_coords:[-84.88867950439453,.019268512725830078,1.5402545928955078],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-3",original_name:"ZONE_Овальный зал",display_name:"Овальный зал",position:{x:-63.34,y:.019,z:12.545},blender_coords:[-63.3399658203125,.019274234771728516,12.545317649841309],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-4",original_name:"ZONE_Инфо-стойка",display_name:"Инфо-стойка",position:{x:-63.039,y:.053,z:-4.556},blender_coords:[-63.03944778442383,.05328559875488281,-4.556362152099609],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-5",original_name:"ZONE_Конференц_зал 2",display_name:"Конференц зал 2",position:{x:-43.756,y:.111,z:14.4},blender_coords:[-43.75607681274414,.11121559143066406,14.400152206420898],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-6",original_name:"ZONE_Конференц_зал 1",display_name:"Конференц зал 1",position:{x:-39.434,y:.111,z:-12.028},blender_coords:[-39.43384552001953,.11121225357055664,-12.027811050415039],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-7",original_name:"ZONE_Конференц_зал 3",display_name:"Конференц зал 3",position:{x:-6.192,y:.111,z:-12.388},blender_coords:[-6.191658020019531,.11121511459350586,-12.388357162475586],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-8",original_name:"ZONE_Конференц_зал 4",display_name:"Конференц зал 4",position:{x:-6.264,y:.111,z:13.895},blender_coords:[-6.263771057128906,.11121988296508789,13.895322799682617],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-9",original_name:"ZONE_Лайндж_зона_2",display_name:"Лайндж зона 2",position:{x:-25.192,y:.066,z:11.732},blender_coords:[-25.192344665527344,.06606197357177734,11.732057571411133],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-10",original_name:"ZONE_Лайндж_зона_1",display_name:"Лайндж зона 1",position:{x:-22.993,y:.068,z:-7.124},blender_coords:[-22.993019104003906,.06776046752929688,-7.124410629272461],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-11",original_name:"ZONE_Арт_объект",display_name:"Арт объект",position:{x:-17.787,y:.039,z:2.435},blender_coords:[-17.786842346191406,.039269447326660156,2.434995651245117],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-12",original_name:"ZONE_Зал_Пленарного_Заседания",display_name:"Зал Пленарного Заседания",position:{x:27.267,y:.456,z:1.781},blender_coords:[27.266845703125,.4556407928466797,1.7810325622558594],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-13",original_name:"ZONE_VIP_зона",display_name:"VIP зона",position:{x:55.966,y:.019,z:-.779},blender_coords:[55.96617126464844,.019268512725830078,-.7788333892822266],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-14",original_name:"ZONE_Стенд_спонсора",display_name:"Стенд спонсора",position:{x:-29.188,y:.119,z:1.806},blender_coords:[-29.18824005126953,.11924409866333008,1.806112289428711],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-15",original_name:"ZONE_Фото_зона",display_name:"Фото зона",position:{x:2.796,y:.348,z:.758},blender_coords:[2.795654296875,.34754228591918945,.7582950592041016],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-16",original_name:"ZONE_Переговорная_2",display_name:"Переговорная 2",position:{x:-65.919,y:.019,z:-14.901},blender_coords:[-65.9189224243164,.019267559051513672,-14.90101432800293],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-17",original_name:"ZONE_Переговорная_1",display_name:"Переговорная 1",position:{x:-71.173,y:.019,z:-14.03},blender_coords:[-71.1727294921875,.019265174865722656,-14.030057907104492],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-18",original_name:"ZONE_ЗОНА ПРЕСС ПОДХОДА_1",display_name:"ЗОНА ПРЕСС ПОДХОДА 1",position:{x:-70.647,y:.03,z:-4.861},blender_coords:[-70.64706420898438,.029667377471923828,-4.860715866088867],rotation:[0,0,0,1],scale:[1,1,1]},{id:"zone-19",original_name:"ZONE_ЗОНА ПРЕСС ПОДХОДА_2",display_name:"ЗОНА ПРЕСС ПОДХОДА 2",position:{x:-70.794,y:.03,z:8.025},blender_coords:[-70.79440307617188,.029665470123291016,8.025274276733398],rotation:[0,0,0,1],scale:[1,1,1]}],EC={zones:bC},ms=.19,Kr=640,Qr=480,mx=70,Su=EC.zones,gx={tagId:0,zoneId:"zone-1"},_x={tagId:1,zoneId:"zone-12"};function vx(o){const e=["#00e5ff","#69ff47","#ff6d00","#d500f9","#ffea00","#00e676","#ff1744","#2979ff","#ff6d00","#76ff03"];return e[o%e.length]}function TC(){var te,he;const o=yt.useRef(null),e=yt.useRef(null),n=yt.useRef(null),a=yt.useRef(null),r=yt.useRef(null),c=yt.useRef(null),u=yt.useRef(new Map),f=yt.useRef(null),p=yt.useRef(!1),d=yt.useRef(0),_=yt.useRef(null),g=yt.useRef(0),v=yt.useRef([]),x=yt.useRef(new Map),[b,T]=yt.useState("loading"),[M,y]=yt.useState(1),[U,N]=yt.useState([]),[D,P]=yt.useState(gx),[F,O]=yt.useState(_x),[W,A]=yt.useState({a0:!1,a1:!1}),[w,V]=yt.useState(!1),[Q,J]=yt.useState(!1),ue=yt.useRef(1),ce=yt.useRef(gx),B=yt.useRef(_x);yt.useEffect(()=>{ue.current=M},[M]),yt.useEffect(()=>{ce.current=D},[D]),yt.useEffect(()=>{B.current=F},[F]);const H=re=>Su.find(Te=>Te.id===re),ie=re=>{const Te=H(re);return Te?[Te.position.x,Te.position.z]:[0,0]},Me=yt.useCallback((re,Te,be)=>{const je=c.current;if(!je)return null;const ut=re.clone().project(je);return ut.z>1?null:{x:(ut.x+1)/2*Te,y:(-ut.y+1)/2*be}},[]),ye=yt.useCallback(re=>{const Te=window.innerWidth,be=window.innerHeight,je=new I2({canvas:re,alpha:!0,antialias:!0});je.setPixelRatio(Math.min(window.devicePixelRatio,2)),je.setSize(Te,be),je.setClearColor(0,0),a.current=je;const ut=new kn(mx,Te/be,.01,500);c.current=ut;const at=new Yb;at.add(new CE(16777215,1));const ot=new ey(16777215,1.5);ot.position.set(0,5,5),at.add(ot),r.current=at},[]),I=yt.useCallback(re=>{if(u.current.has(re))return u.current.get(re);const Te=new ht(vx(re)),be=new _s,je=new rE(new Qs(ms,.003,ms)),ut=new Qp({color:Te});be.add(new jx(je,ut));const at=ms*.75,ot=new Qs(at,at,at),pt=new to({color:Te,transparent:!0,opacity:.65,roughness:.3,metalness:.5}),st=new Yn(ot,pt);st.position.y=ms*.5+at/2,be.add(st);const Qt=new $p(.004,.004,ms*.5,8),G=new to({color:Te,transparent:!0,opacity:.8}),Ot=new Yn(Qt,G);return Ot.position.y=ms*.25,be.add(Ot),r.current.add(be),u.current.set(re,be),be},[]),ne=yt.useCallback(()=>{if(p.current||!r.current)return;p.current=!0,new P2().load("/SM_MFF.glb",Te=>{const be=Te.scene;be.traverse(je=>{if(je.isMesh){const ut=je;ut.material=new to({color:4491519,transparent:!0,opacity:.25,side:Pi,wireframe:!1})}}),be.visible=!1,r.current.add(be),f.current=be},void 0,Te=>console.warn("Navmesh load error:",Te))},[]),ge=yt.useCallback(()=>{const re=f.current;if(!re)return;const Te=ce.current,be=B.current,je=x.current.get(Te.tagId),ut=x.current.get(be.tagId);if(!je||!ut)return;const at=ie(Te.zoneId),ot=ie(be.zoneId),pt=MC(at,ot,je,ut);re.scale.setScalar(pt.scale),re.rotation.set(0,pt.rotationY,0),re.position.set(pt.tx,pt.ty,pt.tz),re.visible=!0,J(!0)},[]),Ce=yt.useCallback(()=>{const re=o.current,Te=e.current,be=a.current,je=r.current,ut=c.current;if(!re||!Te||!be||!je||!ut)return;const at=Te.getContext("2d",{willReadFrequently:!0}),ot=_C(Kr,Qr,mx),pt=window.innerWidth,st=window.innerHeight,Qt=Kr/(re.videoWidth||Kr),G=Qr/(re.videoHeight||Qr);let Ot=0;const St=()=>{var We;if(d.current=requestAnimationFrame(St),re.readyState<2)return;if(g.current++,g.current%2===0&&_.current){at.drawImage(re,0,0,Kr,Qr);const L=at.getImageData(0,0,Kr,Qr);let E=[];try{E=_.current.detect(L)??[]}catch{}const q=E.map(Ue=>{const Ve=Ue.corners.map(Ae=>({x:Ae.x/Qt,y:Ae.y/G})),Se=SC(Ve,ms,ot);return{id:Ue.id,corners:Ue.corners,center:Ue.center,pose:Se}});v.current=q;const de=new Set;for(const Ue of q){if(de.add(Ue.id),!Ue.pose)continue;const Ve=I(Ue.id),Se=new vt;Se.fromArray(Ue.pose.matrix4),Ve.matrix.copy(Se),Ve.matrixAutoUpdate=!1,Ve.visible=!0;const Ae=ce.current.tagId,Pe=B.current.tagId;(Ue.id===Ae||Ue.id===Pe)&&x.current.set(Ue.id,Ue.pose.translation)}u.current.forEach((Ue,Ve)=>{de.has(Ve)||(Ue.visible=!1)});const xe=ce.current.tagId,fe=B.current.tagId,Ye=de.has(xe),De=de.has(fe);if(A({a0:Ye,a1:De}),ue.current===2&&Ye&&De?ge():ue.current!==2&&f.current&&(f.current.visible=!1),Ot++,Ot>=6){Ot=0;const Ue=[];for(const Ve of q){if(!Ve.pose)continue;const Se=new Z(...Ve.pose.translation),Ae=Me(Se,pt,st);if(!Ae)continue;const Pe=(We=Su.find((Fe,Ne)=>Ne===Ve.id))==null?void 0:We.display_name;Ue.push({id:Ve.id,screenX:Ae.x,screenY:Ae.y,distance:Ve.pose.distance,label:Pe??`Tag #${Ve.id}`,color:vx(Ve.id)})}N(Ue)}}be.render(je,ut)};St()},[]);yt.useEffect(()=>{(async()=>{var Te;try{const be=await q_(()=>import("./aruco-BM-iQE4g.js").then(ut=>ut.a),__vite__mapDeps([0,1]));await q_(()=>import("./apriltag_36h11-BaJw33bU.js").then(ut=>ut.a),__vite__mapDeps([2,1]));const je=be.AR??((Te=be.default)==null?void 0:Te.AR);if(!je)throw new Error("AR not found");_.current=new je.Detector({dictionaryName:"APRILTAG_36h11"}),T("ready")}catch(be){console.error("Detector init error:",be),T("error")}})()},[]),yt.useEffect(()=>{const re=n.current;return re?(ye(re),(async()=>{try{const be=await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment",width:{ideal:1280},height:{ideal:720}}});o.current&&(o.current.srcObject=be,o.current.onloadedmetadata=()=>{o.current.play().then(Ce)})}catch(be){console.error("Camera error:",be),alert("Нет доступа к камере. Разрешите доступ и перезагрузите страницу.")}})(),()=>{var be,je;cancelAnimationFrame(d.current),(be=o.current)!=null&&be.srcObject&&o.current.srcObject.getTracks().forEach(ut=>ut.stop()),(je=a.current)==null||je.dispose()}):void 0},[]),yt.useEffect(()=>{M===2&&ne(),M===1&&f.current&&(f.current.visible=!1,J(!1))},[M,ne]);const He=()=>{y(re=>re===1?2:1),J(!1)};return qe.jsxs("div",{className:"absolute inset-0 overflow-hidden bg-black",children:[qe.jsx("video",{ref:o,autoPlay:!0,playsInline:!0,muted:!0,className:"absolute inset-0 w-full h-full object-cover"}),qe.jsx("canvas",{ref:e,width:Kr,height:Qr,className:"hidden"}),qe.jsx("canvas",{ref:n,className:"absolute inset-0 w-full h-full pointer-events-none",style:{mixBlendMode:"normal"}}),U.map(re=>qe.jsxs("div",{className:"absolute pointer-events-none select-none",style:{left:re.screenX,top:re.screenY,transform:"translate(-50%, -130%)"},children:[qe.jsxs("div",{className:"px-2 py-1 rounded-lg text-xs font-bold shadow-lg text-white",style:{backgroundColor:re.color+"cc",border:`2px solid ${re.color}`},children:[qe.jsx("div",{children:re.label}),qe.jsxs("div",{className:"opacity-75 text-center",children:[re.distance.toFixed(2),"м"]})]}),qe.jsx("div",{className:"w-0 h-0 mx-auto",style:{borderLeft:"5px solid transparent",borderRight:"5px solid transparent",borderTop:`6px solid ${re.color}cc`}})]},re.id)),qe.jsx("div",{className:"absolute top-4 left-4 right-4 flex items-center justify-end z-20",children:qe.jsxs("div",{className:"flex items-center gap-2",children:[qe.jsx("button",{onClick:He,className:`px-3 py-1.5 rounded-full text-xs font-bold shadow transition ${M===1?"bg-blue-600/90 text-white":"bg-purple-600/90 text-white"}`,children:M===1?"Фаза 1":"Фаза 2"}),qe.jsx("div",{className:`w-3 h-3 rounded-full ${b==="ready"?"bg-green-400":b==="loading"?"bg-yellow-400 animate-pulse":"bg-red-500"}`,title:`Детектор: ${b}`})]})}),M===1&&U.length===0&&b==="ready"&&qe.jsx("div",{className:"absolute bottom-10 left-1/2 -translate-x-1/2 text-center pointer-events-none",children:qe.jsxs("div",{className:"bg-gray-900/80 backdrop-blur-sm text-white px-5 py-3 rounded-2xl text-sm shadow-xl",children:[qe.jsx("div",{className:"text-base mb-1",children:"Наведите на AprilTag"}),qe.jsx("div",{className:"opacity-70",children:"tag36h11 — 19 cm"})]})}),M===2&&qe.jsxs("div",{className:"absolute bottom-10 left-4 right-4 z-20",children:[qe.jsxs("div",{className:"bg-gray-900/85 backdrop-blur-sm rounded-2xl px-4 py-3 mb-3 shadow-xl",children:[qe.jsxs("div",{className:"flex justify-between items-center mb-2",children:[qe.jsx("span",{className:"text-white text-sm font-semibold",children:"Навмеш-якоря"}),qe.jsx("button",{onClick:()=>V(re=>!re),className:"text-gray-300 text-xs underline",children:w?"Скрыть":"Настройка"})]}),qe.jsxs("div",{className:"flex gap-4 text-sm",children:[qe.jsxs("span",{children:[qe.jsx("span",{className:W.a0?"text-green-400":"text-red-400",children:W.a0?"✓":"✗"}),qe.jsxs("span",{className:"text-gray-300 ml-1",children:["Tag ",D.tagId," — ",((te=H(D.zoneId))==null?void 0:te.display_name)??"—"]})]}),qe.jsxs("span",{children:[qe.jsx("span",{className:W.a1?"text-green-400":"text-red-400",children:W.a1?"✓":"✗"}),qe.jsxs("span",{className:"text-gray-300 ml-1",children:["Tag ",F.tagId," — ",((he=H(F.zoneId))==null?void 0:he.display_name)??"—"]})]})]}),Q&&qe.jsx("div",{className:"mt-2 text-green-400 font-semibold text-sm",children:"Навмеш закреплён"})]}),w&&qe.jsxs("div",{className:"bg-gray-900/90 backdrop-blur-sm rounded-2xl px-4 py-4 shadow-xl text-white text-sm space-y-4",children:[qe.jsxs("div",{children:[qe.jsx("div",{className:"font-semibold mb-1.5",children:"Якорь 0"}),qe.jsxs("div",{className:"flex gap-2 items-center",children:[qe.jsx("label",{className:"text-gray-400 text-xs w-16",children:"Tag ID:"}),qe.jsx("input",{type:"number",min:0,max:586,value:D.tagId,onChange:re=>P(Te=>({...Te,tagId:Number(re.target.value)})),className:"w-16 bg-gray-700 text-white rounded px-2 py-1 text-xs"}),qe.jsx("label",{className:"text-gray-400 text-xs w-12",children:"Зона:"}),qe.jsx("select",{value:D.zoneId,onChange:re=>P(Te=>({...Te,zoneId:re.target.value})),className:"flex-1 bg-gray-700 text-white rounded px-2 py-1 text-xs",children:Su.map(re=>qe.jsx("option",{value:re.id,children:re.display_name},re.id))})]})]}),qe.jsxs("div",{children:[qe.jsx("div",{className:"font-semibold mb-1.5",children:"Якорь 1"}),qe.jsxs("div",{className:"flex gap-2 items-center",children:[qe.jsx("label",{className:"text-gray-400 text-xs w-16",children:"Tag ID:"}),qe.jsx("input",{type:"number",min:0,max:586,value:F.tagId,onChange:re=>O(Te=>({...Te,tagId:Number(re.target.value)})),className:"w-16 bg-gray-700 text-white rounded px-2 py-1 text-xs"}),qe.jsx("label",{className:"text-gray-400 text-xs w-12",children:"Зона:"}),qe.jsx("select",{value:F.zoneId,onChange:re=>O(Te=>({...Te,zoneId:re.target.value})),className:"flex-1 bg-gray-700 text-white rounded px-2 py-1 text-xs",children:Su.map(re=>qe.jsx("option",{value:re.id,children:re.display_name},re.id))})]})]}),qe.jsxs("div",{className:"text-gray-400 text-xs",children:["Размер тега: ",ms*100," см (tag36h11)"]})]})]}),M===1&&U.length>0&&qe.jsx("div",{className:"absolute top-16 right-4 z-20 space-y-1.5",children:U.map(re=>qe.jsxs("div",{className:"flex items-center gap-2 bg-gray-900/80 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow",children:[qe.jsx("div",{className:"w-2.5 h-2.5 rounded-full",style:{backgroundColor:re.color}}),qe.jsxs("span",{className:"text-white text-xs font-medium",children:["Tag #",re.id]}),qe.jsxs("span",{className:"text-gray-400 text-xs",children:[re.distance.toFixed(1),"м"]})]},re.id))}),b==="loading"&&qe.jsx("div",{className:"absolute inset-0 flex items-center justify-center bg-black/60 z-30",children:qe.jsx("div",{className:"text-white text-center",children:qe.jsx("div",{className:"text-lg font-semibold",children:"Инициализация детектора..."})})}),b==="error"&&qe.jsx("div",{className:"absolute inset-0 flex items-center justify-center bg-black/60 z-30",children:qe.jsxs("div",{className:"text-white text-center px-8",children:[qe.jsx("div",{className:"text-lg font-semibold mb-2",children:"Детектор недоступен"}),qe.jsx("div",{className:"text-sm text-gray-300 mb-6",children:"Проверьте подключение к интернету и перезагрузите страницу"}),qe.jsx("button",{onClick:()=>window.location.reload(),className:"bg-white/10 border border-white/30 text-white px-6 py-2 rounded-full",children:"Перезагрузить"})]})})]})}function AC(){return qe.jsx(TC,{})}SM.createRoot(document.getElementById("root")).render(qe.jsx(yt.StrictMode,{children:qe.jsx(AC,{})}));
//# sourceMappingURL=index-d33j0QaS.js.map
