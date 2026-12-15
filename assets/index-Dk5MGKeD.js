(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=n(a);fetch(a.href,r)}})();var Ho=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function qs(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var xc={exports:{}},Rr={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dp=Symbol.for("react.transitional.element"),jp=Symbol.for("react.fragment");function wc(e,t,n){var i=null;if(n!==void 0&&(i=""+n),t.key!==void 0&&(i=""+t.key),"key"in t){n={};for(var a in t)a!=="key"&&(n[a]=t[a])}else n=t;return t=n.ref,{$$typeof:Dp,type:e,key:i,ref:t!==void 0?t:null,props:n}}Rr.Fragment=jp;Rr.jsx=wc;Rr.jsxs=wc;xc.exports=Rr;var o=xc.exports,Sc={exports:{}},B={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qs=Symbol.for("react.transitional.element"),zp=Symbol.for("react.portal"),Mp=Symbol.for("react.fragment"),Rp=Symbol.for("react.strict_mode"),_p=Symbol.for("react.profiler"),Lp=Symbol.for("react.consumer"),Bp=Symbol.for("react.context"),qp=Symbol.for("react.forward_ref"),Qp=Symbol.for("react.suspense"),Ip=Symbol.for("react.memo"),Ac=Symbol.for("react.lazy"),Hp=Symbol.for("react.activity"),Uo=Symbol.iterator;function Up(e){return e===null||typeof e!="object"?null:(e=Uo&&e[Uo]||e["@@iterator"],typeof e=="function"?e:null)}var Tc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Nc=Object.assign,Cc={};function hi(e,t,n){this.props=e,this.context=t,this.refs=Cc,this.updater=n||Tc}hi.prototype.isReactComponent={};hi.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};hi.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Oc(){}Oc.prototype=hi.prototype;function Is(e,t,n){this.props=e,this.context=t,this.refs=Cc,this.updater=n||Tc}var Hs=Is.prototype=new Oc;Hs.constructor=Is;Nc(Hs,hi.prototype);Hs.isPureReactComponent=!0;var Go=Array.isArray;function Hl(){}var re={H:null,A:null,T:null,S:null},Ec=Object.prototype.hasOwnProperty;function Us(e,t,n){var i=n.ref;return{$$typeof:Qs,type:e,key:t,ref:i!==void 0?i:null,props:n}}function Gp(e,t){return Us(e.type,t,e.props)}function Gs(e){return typeof e=="object"&&e!==null&&e.$$typeof===Qs}function Yp(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var Yo=/\/+/g;function nl(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Yp(""+e.key):t.toString(36)}function Vp(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Hl,Hl):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function _n(e,t,n,i,a){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(r){case"bigint":case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Qs:case zp:l=!0;break;case Ac:return l=e._init,_n(l(e._payload),t,n,i,a)}}if(l)return a=a(e),l=i===""?"."+nl(e,0):i,Go(a)?(n="",l!=null&&(n=l.replace(Yo,"$&/")+"/"),_n(a,t,n,"",function(h){return h})):a!=null&&(Gs(a)&&(a=Gp(a,n+(a.key==null||e&&e.key===a.key?"":(""+a.key).replace(Yo,"$&/")+"/")+l)),t.push(a)),1;l=0;var s=i===""?".":i+":";if(Go(e))for(var d=0;d<e.length;d++)i=e[d],r=s+nl(i,d),l+=_n(i,t,n,r,a);else if(d=Up(e),typeof d=="function")for(e=d.call(e),d=0;!(i=e.next()).done;)i=i.value,r=s+nl(i,d++),l+=_n(i,t,n,r,a);else if(r==="object"){if(typeof e.then=="function")return _n(Vp(e),t,n,i,a);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return l}function Oa(e,t,n){if(e==null)return e;var i=[],a=0;return _n(e,i,"","",function(r){return t.call(n,r,a++)}),i}function Xp(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Vo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Pp={map:Oa,forEach:function(e,t,n){Oa(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Oa(e,function(){t++}),t},toArray:function(e){return Oa(e,function(t){return t})||[]},only:function(e){if(!Gs(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};B.Activity=Hp;B.Children=Pp;B.Component=hi;B.Fragment=Mp;B.Profiler=_p;B.PureComponent=Is;B.StrictMode=Rp;B.Suspense=Qp;B.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=re;B.__COMPILER_RUNTIME={__proto__:null,c:function(e){return re.H.useMemoCache(e)}};B.cache=function(e){return function(){return e.apply(null,arguments)}};B.cacheSignal=function(){return null};B.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Nc({},e.props),a=e.key;if(t!=null)for(r in t.key!==void 0&&(a=""+t.key),t)!Ec.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var l=Array(r),s=0;s<r;s++)l[s]=arguments[s+2];i.children=l}return Us(e.type,a,i)};B.createContext=function(e){return e={$$typeof:Bp,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Lp,_context:e},e};B.createElement=function(e,t,n){var i,a={},r=null;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)Ec.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(a[i]=t[i]);var l=arguments.length-2;if(l===1)a.children=n;else if(1<l){for(var s=Array(l),d=0;d<l;d++)s[d]=arguments[d+2];a.children=s}if(e&&e.defaultProps)for(i in l=e.defaultProps,l)a[i]===void 0&&(a[i]=l[i]);return Us(e,r,a)};B.createRef=function(){return{current:null}};B.forwardRef=function(e){return{$$typeof:qp,render:e}};B.isValidElement=Gs;B.lazy=function(e){return{$$typeof:Ac,_payload:{_status:-1,_result:e},_init:Xp}};B.memo=function(e,t){return{$$typeof:Ip,type:e,compare:t===void 0?null:t}};B.startTransition=function(e){var t=re.T,n={};re.T=n;try{var i=e(),a=re.S;a!==null&&a(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Hl,Vo)}catch(r){Vo(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),re.T=t}};B.unstable_useCacheRefresh=function(){return re.H.useCacheRefresh()};B.use=function(e){return re.H.use(e)};B.useActionState=function(e,t,n){return re.H.useActionState(e,t,n)};B.useCallback=function(e,t){return re.H.useCallback(e,t)};B.useContext=function(e){return re.H.useContext(e)};B.useDebugValue=function(){};B.useDeferredValue=function(e,t){return re.H.useDeferredValue(e,t)};B.useEffect=function(e,t){return re.H.useEffect(e,t)};B.useEffectEvent=function(e){return re.H.useEffectEvent(e)};B.useId=function(){return re.H.useId()};B.useImperativeHandle=function(e,t,n){return re.H.useImperativeHandle(e,t,n)};B.useInsertionEffect=function(e,t){return re.H.useInsertionEffect(e,t)};B.useLayoutEffect=function(e,t){return re.H.useLayoutEffect(e,t)};B.useMemo=function(e,t){return re.H.useMemo(e,t)};B.useOptimistic=function(e,t){return re.H.useOptimistic(e,t)};B.useReducer=function(e,t,n){return re.H.useReducer(e,t,n)};B.useRef=function(e){return re.H.useRef(e)};B.useState=function(e){return re.H.useState(e)};B.useSyncExternalStore=function(e,t,n){return re.H.useSyncExternalStore(e,t,n)};B.useTransition=function(){return re.H.useTransition()};B.version="19.2.8";Sc.exports=B;var _=Sc.exports;const ii=qs(_);var kc={exports:{}},_r={},Dc={exports:{}},jc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(N,D){var j=N.length;N.push(D);e:for(;0<j;){var L=j-1>>>1,Y=N[L];if(0<a(Y,D))N[L]=D,N[j]=Y,j=L;else break e}}function n(N){return N.length===0?null:N[0]}function i(N){if(N.length===0)return null;var D=N[0],j=N.pop();if(j!==D){N[0]=j;e:for(var L=0,Y=N.length,Ke=Y>>>1;L<Ke;){var be=2*(L+1)-1,cn=N[be],pe=be+1,k=N[pe];if(0>a(cn,j))pe<Y&&0>a(k,cn)?(N[L]=k,N[pe]=j,L=pe):(N[L]=cn,N[be]=j,L=be);else if(pe<Y&&0>a(k,j))N[L]=k,N[pe]=j,L=pe;else break e}}return D}function a(N,D){var j=N.sortIndex-D.sortIndex;return j!==0?j:N.id-D.id}if(e.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var r=performance;e.unstable_now=function(){return r.now()}}else{var l=Date,s=l.now();e.unstable_now=function(){return l.now()-s}}var d=[],h=[],b=1,g=null,f=3,y=!1,C=!1,T=!1,A=!1,m=typeof setTimeout=="function"?setTimeout:null,u=typeof clearTimeout=="function"?clearTimeout:null,c=typeof setImmediate<"u"?setImmediate:null;function p(N){for(var D=n(h);D!==null;){if(D.callback===null)i(h);else if(D.startTime<=N)i(h),D.sortIndex=D.expirationTime,t(d,D);else break;D=n(h)}}function v(N){if(T=!1,p(N),!C)if(n(d)!==null)C=!0,w||(w=!0,ee());else{var D=n(h);D!==null&&ce(v,D.startTime-N)}}var w=!1,x=-1,E=5,O=-1;function z(){return A?!0:!(e.unstable_now()-O<E)}function U(){if(A=!1,w){var N=e.unstable_now();O=N;var D=!0;try{e:{C=!1,T&&(T=!1,u(x),x=-1),y=!0;var j=f;try{t:{for(p(N),g=n(d);g!==null&&!(g.expirationTime>N&&z());){var L=g.callback;if(typeof L=="function"){g.callback=null,f=g.priorityLevel;var Y=L(g.expirationTime<=N);if(N=e.unstable_now(),typeof Y=="function"){g.callback=Y,p(N),D=!0;break t}g===n(d)&&i(d),p(N)}else i(d);g=n(d)}if(g!==null)D=!0;else{var Ke=n(h);Ke!==null&&ce(v,Ke.startTime-N),D=!1}}break e}finally{g=null,f=j,y=!1}D=void 0}}finally{D?ee():w=!1}}}var ee;if(typeof c=="function")ee=function(){c(U)};else if(typeof MessageChannel<"u"){var Fe=new MessageChannel,K=Fe.port2;Fe.port1.onmessage=U,ee=function(){K.postMessage(null)}}else ee=function(){m(U,0)};function ce(N,D){x=m(function(){N(e.unstable_now())},D)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(N){N.callback=null},e.unstable_forceFrameRate=function(N){0>N||125<N?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<N?Math.floor(1e3/N):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(N){switch(f){case 1:case 2:case 3:var D=3;break;default:D=f}var j=f;f=D;try{return N()}finally{f=j}},e.unstable_requestPaint=function(){A=!0},e.unstable_runWithPriority=function(N,D){switch(N){case 1:case 2:case 3:case 4:case 5:break;default:N=3}var j=f;f=N;try{return D()}finally{f=j}},e.unstable_scheduleCallback=function(N,D,j){var L=e.unstable_now();switch(typeof j=="object"&&j!==null?(j=j.delay,j=typeof j=="number"&&0<j?L+j:L):j=L,N){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=j+Y,N={id:b++,callback:D,priorityLevel:N,startTime:j,expirationTime:Y,sortIndex:-1},j>L?(N.sortIndex=j,t(h,N),n(d)===null&&N===n(h)&&(T?(u(x),x=-1):T=!0,ce(v,j-L))):(N.sortIndex=Y,t(d,N),C||y||(C=!0,w||(w=!0,ee()))),N},e.unstable_shouldYield=z,e.unstable_wrapCallback=function(N){var D=f;return function(){var j=f;f=D;try{return N.apply(this,arguments)}finally{f=j}}}})(jc);Dc.exports=jc;var Zp=Dc.exports,zc={exports:{}},je={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Fp=_;function Mc(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Lt(){}var De={d:{f:Lt,r:function(){throw Error(Mc(522))},D:Lt,C:Lt,L:Lt,m:Lt,X:Lt,S:Lt,M:Lt},p:0,findDOMNode:null},Kp=Symbol.for("react.portal");function Jp(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Kp,key:i==null?null:""+i,children:e,containerInfo:t,implementation:n}}var Qi=Fp.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Lr(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}je.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=De;je.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Mc(299));return Jp(e,t,null,n)};je.flushSync=function(e){var t=Qi.T,n=De.p;try{if(Qi.T=null,De.p=2,e)return e()}finally{Qi.T=t,De.p=n,De.d.f()}};je.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,De.d.C(e,t))};je.prefetchDNS=function(e){typeof e=="string"&&De.d.D(e)};je.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Lr(n,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?De.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:a,fetchPriority:r}):n==="script"&&De.d.X(e,{crossOrigin:i,integrity:a,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};je.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Lr(t.as,t.crossOrigin);De.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0})}}else t==null&&De.d.M(e)};je.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Lr(n,t.crossOrigin);De.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};je.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Lr(t.as,t.crossOrigin);De.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0})}else De.d.m(e)};je.requestFormReset=function(e){De.d.r(e)};je.unstable_batchedUpdates=function(e,t){return e(t)};je.useFormState=function(e,t,n){return Qi.H.useFormState(e,t,n)};je.useFormStatus=function(){return Qi.H.useHostTransitionStatus()};je.version="19.2.8";function Rc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Rc)}catch(e){console.error(e)}}Rc(),zc.exports=je;var Wp=zc.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xe=Zp,_c=_,$p=Wp;function S(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Lc(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function pa(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Bc(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function qc(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Xo(e){if(pa(e)!==e)throw Error(S(188))}function em(e){var t=e.alternate;if(!t){if(t=pa(e),t===null)throw Error(S(188));return t!==e?null:e}for(var n=e,i=t;;){var a=n.return;if(a===null)break;var r=a.alternate;if(r===null){if(i=a.return,i!==null){n=i;continue}break}if(a.child===r.child){for(r=a.child;r;){if(r===n)return Xo(a),e;if(r===i)return Xo(a),t;r=r.sibling}throw Error(S(188))}if(n.return!==i.return)n=a,i=r;else{for(var l=!1,s=a.child;s;){if(s===n){l=!0,n=a,i=r;break}if(s===i){l=!0,i=a,n=r;break}s=s.sibling}if(!l){for(s=r.child;s;){if(s===n){l=!0,n=r,i=a;break}if(s===i){l=!0,i=r,n=a;break}s=s.sibling}if(!l)throw Error(S(189))}}if(n.alternate!==i)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?e:t}function Qc(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=Qc(e),t!==null)return t;e=e.sibling}return null}var le=Object.assign,tm=Symbol.for("react.element"),Ea=Symbol.for("react.transitional.element"),Ri=Symbol.for("react.portal"),qn=Symbol.for("react.fragment"),Ic=Symbol.for("react.strict_mode"),Ul=Symbol.for("react.profiler"),Hc=Symbol.for("react.consumer"),Tt=Symbol.for("react.context"),Ys=Symbol.for("react.forward_ref"),Gl=Symbol.for("react.suspense"),Yl=Symbol.for("react.suspense_list"),Vs=Symbol.for("react.memo"),Bt=Symbol.for("react.lazy"),Vl=Symbol.for("react.activity"),nm=Symbol.for("react.memo_cache_sentinel"),Po=Symbol.iterator;function Ci(e){return e===null||typeof e!="object"?null:(e=Po&&e[Po]||e["@@iterator"],typeof e=="function"?e:null)}var im=Symbol.for("react.client.reference");function Xl(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===im?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case qn:return"Fragment";case Ul:return"Profiler";case Ic:return"StrictMode";case Gl:return"Suspense";case Yl:return"SuspenseList";case Vl:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case Ri:return"Portal";case Tt:return e.displayName||"Context";case Hc:return(e._context.displayName||"Context")+".Consumer";case Ys:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Vs:return t=e.displayName||null,t!==null?t:Xl(e.type)||"Memo";case Bt:t=e._payload,e=e._init;try{return Xl(e(t))}catch{}}return null}var _i=Array.isArray,M=_c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X=$p.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,yn={pending:!1,data:null,method:null,action:null},Pl=[],Qn=-1;function ht(e){return{current:e}}function Ae(e){0>Qn||(e.current=Pl[Qn],Pl[Qn]=null,Qn--)}function ne(e,t){Qn++,Pl[Qn]=e.current,e.current=t}var mt=ht(null),$i=ht(null),Zt=ht(null),rr=ht(null);function lr(e,t){switch(ne(Zt,t),ne($i,e),ne(mt,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?$u(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=$u(t),e=op(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ae(mt),ne(mt,e)}function ai(){Ae(mt),Ae($i),Ae(Zt)}function Zl(e){e.memoizedState!==null&&ne(rr,e);var t=mt.current,n=op(t,e.type);t!==n&&(ne($i,e),ne(mt,n))}function sr(e){$i.current===e&&(Ae(mt),Ae($i)),rr.current===e&&(Ae(rr),ca._currentValue=yn)}var il,Zo;function pn(e){if(il===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);il=t&&t[1]||"",Zo=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+il+e+Zo}var al=!1;function rl(e,t){if(!e||al)return"";al=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(y){var f=y}Reflect.construct(e,[],g)}else{try{g.call()}catch(y){f=y}e.call(g.prototype)}}else{try{throw Error()}catch(y){f=y}(g=e())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(y){if(y&&f&&typeof y.stack=="string")return[y.stack,f.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),l=r[0],s=r[1];if(l&&s){var d=l.split(`
`),h=s.split(`
`);for(a=i=0;i<d.length&&!d[i].includes("DetermineComponentFrameRoot");)i++;for(;a<h.length&&!h[a].includes("DetermineComponentFrameRoot");)a++;if(i===d.length||a===h.length)for(i=d.length-1,a=h.length-1;1<=i&&0<=a&&d[i]!==h[a];)a--;for(;1<=i&&0<=a;i--,a--)if(d[i]!==h[a]){if(i!==1||a!==1)do if(i--,a--,0>a||d[i]!==h[a]){var b=`
`+d[i].replace(" at new "," at ");return e.displayName&&b.includes("<anonymous>")&&(b=b.replace("<anonymous>",e.displayName)),b}while(1<=i&&0<=a);break}}}finally{al=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?pn(n):""}function am(e,t){switch(e.tag){case 26:case 27:case 5:return pn(e.type);case 16:return pn("Lazy");case 13:return e.child!==t&&t!==null?pn("Suspense Fallback"):pn("Suspense");case 19:return pn("SuspenseList");case 0:case 15:return rl(e.type,!1);case 11:return rl(e.type.render,!1);case 1:return rl(e.type,!0);case 31:return pn("Activity");default:return""}}function Fo(e){try{var t="",n=null;do t+=am(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Fl=Object.prototype.hasOwnProperty,Xs=xe.unstable_scheduleCallback,ll=xe.unstable_cancelCallback,rm=xe.unstable_shouldYield,lm=xe.unstable_requestPaint,Ge=xe.unstable_now,sm=xe.unstable_getCurrentPriorityLevel,Uc=xe.unstable_ImmediatePriority,Gc=xe.unstable_UserBlockingPriority,or=xe.unstable_NormalPriority,om=xe.unstable_LowPriority,Yc=xe.unstable_IdlePriority,um=xe.log,cm=xe.unstable_setDisableYieldValue,ma=null,Ye=null;function Gt(e){if(typeof um=="function"&&cm(e),Ye&&typeof Ye.setStrictMode=="function")try{Ye.setStrictMode(ma,e)}catch{}}var Ve=Math.clz32?Math.clz32:pm,dm=Math.log,fm=Math.LN2;function pm(e){return e>>>=0,e===0?32:31-(dm(e)/fm|0)|0}var ka=256,Da=262144,ja=4194304;function mn(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Br(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var a=0,r=e.suspendedLanes,l=e.pingedLanes;e=e.warmLanes;var s=i&134217727;return s!==0?(i=s&~r,i!==0?a=mn(i):(l&=s,l!==0?a=mn(l):n||(n=s&~e,n!==0&&(a=mn(n))))):(s=i&~r,s!==0?a=mn(s):l!==0?a=mn(l):n||(n=i&~e,n!==0&&(a=mn(n)))),a===0?0:t!==0&&t!==a&&!(t&r)&&(r=a&-a,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:a}function ha(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mm(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Vc(){var e=ja;return ja<<=1,!(ja&62914560)&&(ja=4194304),e}function sl(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ga(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function hm(e,t,n,i,a,r){var l=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,d=e.expirationTimes,h=e.hiddenUpdates;for(n=l&~n;0<n;){var b=31-Ve(n),g=1<<b;s[b]=0,d[b]=-1;var f=h[b];if(f!==null)for(h[b]=null,b=0;b<f.length;b++){var y=f[b];y!==null&&(y.lane&=-536870913)}n&=~g}i!==0&&Xc(e,i,0),r!==0&&a===0&&e.tag!==0&&(e.suspendedLanes|=r&~(l&~t))}function Xc(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-Ve(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function Pc(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-Ve(n),a=1<<i;a&t|e[i]&t&&(e[i]|=t),n&=~a}}function Zc(e,t){var n=t&-t;return n=n&42?1:Ps(n),n&(e.suspendedLanes|t)?0:n}function Ps(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Zs(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function Fc(){var e=X.p;return e!==0?e:(e=window.event,e===void 0?32:vp(e.type))}function Ko(e,t){var n=X.p;try{return X.p=e,t()}finally{X.p=n}}var on=Math.random().toString(36).slice(2),Ne="__reactFiber$"+on,Be="__reactProps$"+on,gi="__reactContainer$"+on,Kl="__reactEvents$"+on,gm="__reactListeners$"+on,ym="__reactHandles$"+on,Jo="__reactResources$"+on,ya="__reactMarker$"+on;function Fs(e){delete e[Ne],delete e[Be],delete e[Kl],delete e[gm],delete e[ym]}function In(e){var t=e[Ne];if(t)return t;for(var n=e.parentNode;n;){if(t=n[gi]||n[Ne]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ac(e);e!==null;){if(n=e[Ne])return n;e=ac(e)}return t}e=n,n=e.parentNode}return null}function yi(e){if(e=e[Ne]||e[gi]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Li(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(S(33))}function Kn(e){var t=e[Jo];return t||(t=e[Jo]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function Se(e){e[ya]=!0}var Kc=new Set,Jc={};function On(e,t){ri(e,t),ri(e+"Capture",t)}function ri(e,t){for(Jc[e]=t,e=0;e<t.length;e++)Kc.add(t[e])}var bm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Wo={},$o={};function vm(e){return Fl.call($o,e)?!0:Fl.call(Wo,e)?!1:bm.test(e)?$o[e]=!0:(Wo[e]=!0,!1)}function Ya(e,t,n){if(vm(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,""+n)}}function za(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,""+n)}}function yt(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,""+i)}}function $e(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Wc(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function xm(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var a=i.get,r=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(l){n=""+l,r.call(this,l)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Jl(e){if(!e._valueTracker){var t=Wc(e)?"checked":"value";e._valueTracker=xm(e,t,""+e[t])}}function $c(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=Wc(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}function ur(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var wm=/[\n"\\]/g;function nt(e){return e.replace(wm,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Wl(e,t,n,i,a,r,l,s){e.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?e.type=l:e.removeAttribute("type"),t!=null?l==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+$e(t)):e.value!==""+$e(t)&&(e.value=""+$e(t)):l!=="submit"&&l!=="reset"||e.removeAttribute("value"),t!=null?$l(e,l,$e(t)):n!=null?$l(e,l,$e(n)):i!=null&&e.removeAttribute("value"),a==null&&r!=null&&(e.defaultChecked=!!r),a!=null&&(e.checked=a&&typeof a!="function"&&typeof a!="symbol"),s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?e.name=""+$e(s):e.removeAttribute("name")}function ed(e,t,n,i,a,r,l,s){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Jl(e);return}n=n!=null?""+$e(n):"",t=t!=null?""+$e(t):n,s||t===e.value||(e.value=t),e.defaultValue=t}i=i??a,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=s?e.checked:!!i,e.defaultChecked=!!i,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(e.name=l),Jl(e)}function $l(e,t,n){t==="number"&&ur(e.ownerDocument)===e||e.defaultValue===""+n||(e.defaultValue=""+n)}function Jn(e,t,n,i){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&i&&(e[n].defaultSelected=!0)}else{for(n=""+$e(n),t=null,a=0;a<e.length;a++){if(e[a].value===n){e[a].selected=!0,i&&(e[a].defaultSelected=!0);return}t!==null||e[a].disabled||(t=e[a])}t!==null&&(t.selected=!0)}}function td(e,t,n){if(t!=null&&(t=""+$e(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+$e(n):""}function nd(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(S(92));if(_i(i)){if(1<i.length)throw Error(S(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=$e(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Jl(e)}function li(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Sm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function eu(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||Sm.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function id(e,t,n){if(t!=null&&typeof t!="object")throw Error(S(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="");for(var a in t)i=t[a],t.hasOwnProperty(a)&&n[a]!==i&&eu(e,a,i)}else for(var r in t)t.hasOwnProperty(r)&&eu(e,r,t[r])}function Ks(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Am=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Tm=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Va(e){return Tm.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Nt(){}var es=null;function Js(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Hn=null,Wn=null;function tu(e){var t=yi(e);if(t&&(e=t.stateNode)){var n=e[Be]||null;e:switch(e=t.stateNode,t.type){case"input":if(Wl(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+nt(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var a=i[Be]||null;if(!a)throw Error(S(90));Wl(i,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&$c(i)}break e;case"textarea":td(e,n.value,n.defaultValue);break e;case"select":t=n.value,t!=null&&Jn(e,!!n.multiple,t,!1)}}}var ol=!1;function ad(e,t,n){if(ol)return e(t,n);ol=!0;try{var i=e(t);return i}finally{if(ol=!1,(Hn!==null||Wn!==null)&&(Fr(),Hn&&(t=Hn,e=Wn,Wn=Hn=null,tu(t),e)))for(t=0;t<e.length;t++)tu(e[t])}}function ea(e,t){var n=e.stateNode;if(n===null)return null;var i=n[Be]||null;if(i===null)return null;n=i[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(S(231,t,typeof n));return n}var Dt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ts=!1;if(Dt)try{var Oi={};Object.defineProperty(Oi,"passive",{get:function(){ts=!0}}),window.addEventListener("test",Oi,Oi),window.removeEventListener("test",Oi,Oi)}catch{ts=!1}var Yt=null,Ws=null,Xa=null;function rd(){if(Xa)return Xa;var e,t=Ws,n=t.length,i,a="value"in Yt?Yt.value:Yt.textContent,r=a.length;for(e=0;e<n&&t[e]===a[e];e++);var l=n-e;for(i=1;i<=l&&t[n-i]===a[r-i];i++);return Xa=a.slice(e,1<i?1-i:void 0)}function Pa(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Ma(){return!0}function nu(){return!1}function qe(e){function t(n,i,a,r,l){this._reactName=n,this._targetInst=a,this.type=i,this.nativeEvent=r,this.target=l,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(n=e[s],this[s]=n?n(r):r[s]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Ma:nu,this.isPropagationStopped=nu,this}return le(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ma)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ma)},persist:function(){},isPersistent:Ma}),t}var En={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qr=qe(En),ba=le({},En,{view:0,detail:0}),Nm=qe(ba),ul,cl,Ei,Qr=le({},ba,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:$s,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ei&&(Ei&&e.type==="mousemove"?(ul=e.screenX-Ei.screenX,cl=e.screenY-Ei.screenY):cl=ul=0,Ei=e),ul)},movementY:function(e){return"movementY"in e?e.movementY:cl}}),iu=qe(Qr),Cm=le({},Qr,{dataTransfer:0}),Om=qe(Cm),Em=le({},ba,{relatedTarget:0}),dl=qe(Em),km=le({},En,{animationName:0,elapsedTime:0,pseudoElement:0}),Dm=qe(km),jm=le({},En,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),zm=qe(jm),Mm=le({},En,{data:0}),au=qe(Mm),Rm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},_m={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bm(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Lm[e])?!!t[e]:!1}function $s(){return Bm}var qm=le({},ba,{key:function(e){if(e.key){var t=Rm[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=Pa(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?_m[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:$s,charCode:function(e){return e.type==="keypress"?Pa(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?Pa(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Qm=qe(qm),Im=le({},Qr,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ru=qe(Im),Hm=le({},ba,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:$s}),Um=qe(Hm),Gm=le({},En,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ym=qe(Gm),Vm=le({},Qr,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Xm=qe(Vm),Pm=le({},En,{newState:0,oldState:0}),Zm=qe(Pm),Fm=[9,13,27,32],eo=Dt&&"CompositionEvent"in window,Ii=null;Dt&&"documentMode"in document&&(Ii=document.documentMode);var Km=Dt&&"TextEvent"in window&&!Ii,ld=Dt&&(!eo||Ii&&8<Ii&&11>=Ii),lu=" ",su=!1;function sd(e,t){switch(e){case"keyup":return Fm.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function od(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Un=!1;function Jm(e,t){switch(e){case"compositionend":return od(t);case"keypress":return t.which!==32?null:(su=!0,lu);case"textInput":return e=t.data,e===lu&&su?null:e;default:return null}}function Wm(e,t){if(Un)return e==="compositionend"||!eo&&sd(e,t)?(e=rd(),Xa=Ws=Yt=null,Un=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return ld&&t.locale!=="ko"?null:t.data;default:return null}}var $m={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ou(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!$m[e.type]:t==="textarea"}function ud(e,t,n,i){Hn?Wn?Wn.push(i):Wn=[i]:Hn=i,t=Or(t,"onChange"),0<t.length&&(n=new qr("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Hi=null,ta=null;function e0(e){rp(e,0)}function Ir(e){var t=Li(e);if($c(t))return e}function uu(e,t){if(e==="change")return t}var cd=!1;if(Dt){var fl;if(Dt){var pl="oninput"in document;if(!pl){var cu=document.createElement("div");cu.setAttribute("oninput","return;"),pl=typeof cu.oninput=="function"}fl=pl}else fl=!1;cd=fl&&(!document.documentMode||9<document.documentMode)}function du(){Hi&&(Hi.detachEvent("onpropertychange",dd),ta=Hi=null)}function dd(e){if(e.propertyName==="value"&&Ir(ta)){var t=[];ud(t,ta,e,Js(e)),ad(e0,t)}}function t0(e,t,n){e==="focusin"?(du(),Hi=t,ta=n,Hi.attachEvent("onpropertychange",dd)):e==="focusout"&&du()}function n0(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ir(ta)}function i0(e,t){if(e==="click")return Ir(t)}function a0(e,t){if(e==="input"||e==="change")return Ir(t)}function r0(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Pe=typeof Object.is=="function"?Object.is:r0;function na(e,t){if(Pe(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var a=n[i];if(!Fl.call(t,a)||!Pe(e[a],t[a]))return!1}return!0}function fu(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function pu(e,t){var n=fu(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=fu(n)}}function fd(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?fd(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function pd(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=ur(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=ur(e.document)}return t}function to(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var l0=Dt&&"documentMode"in document&&11>=document.documentMode,Gn=null,ns=null,Ui=null,is=!1;function mu(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;is||Gn==null||Gn!==ur(i)||(i=Gn,"selectionStart"in i&&to(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Ui&&na(Ui,i)||(Ui=i,i=Or(ns,"onSelect"),0<i.length&&(t=new qr("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Gn)))}function dn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Yn={animationend:dn("Animation","AnimationEnd"),animationiteration:dn("Animation","AnimationIteration"),animationstart:dn("Animation","AnimationStart"),transitionrun:dn("Transition","TransitionRun"),transitionstart:dn("Transition","TransitionStart"),transitioncancel:dn("Transition","TransitionCancel"),transitionend:dn("Transition","TransitionEnd")},ml={},md={};Dt&&(md=document.createElement("div").style,"AnimationEvent"in window||(delete Yn.animationend.animation,delete Yn.animationiteration.animation,delete Yn.animationstart.animation),"TransitionEvent"in window||delete Yn.transitionend.transition);function kn(e){if(ml[e])return ml[e];if(!Yn[e])return e;var t=Yn[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in md)return ml[e]=t[n];return e}var hd=kn("animationend"),gd=kn("animationiteration"),yd=kn("animationstart"),s0=kn("transitionrun"),o0=kn("transitionstart"),u0=kn("transitioncancel"),bd=kn("transitionend"),vd=new Map,as="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");as.push("scrollEnd");function ct(e,t){vd.set(e,t),On(t,[e])}var cr=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},We=[],Vn=0,no=0;function Hr(){for(var e=Vn,t=no=Vn=0;t<e;){var n=We[t];We[t++]=null;var i=We[t];We[t++]=null;var a=We[t];We[t++]=null;var r=We[t];if(We[t++]=null,i!==null&&a!==null){var l=i.pending;l===null?a.next=a:(a.next=l.next,l.next=a),i.pending=a}r!==0&&xd(n,a,r)}}function Ur(e,t,n,i){We[Vn++]=e,We[Vn++]=t,We[Vn++]=n,We[Vn++]=i,no|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function io(e,t,n,i){return Ur(e,t,n,i),dr(e)}function Dn(e,t){return Ur(e,null,null,t),dr(e)}function xd(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var a=!1,r=e.return;r!==null;)r.childLanes|=n,i=r.alternate,i!==null&&(i.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(a=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,a&&t!==null&&(a=31-Ve(n),e=r.hiddenUpdates,i=e[a],i===null?e[a]=[t]:i.push(t),t.lane=n|536870912),r):null}function dr(e){if(50<Ji)throw Ji=0,Ns=null,Error(S(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Xn={};function c0(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function He(e,t,n,i){return new c0(e,t,n,i)}function ao(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ot(e,t){var n=e.alternate;return n===null?(n=He(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function wd(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Za(e,t,n,i,a,r){var l=0;if(i=e,typeof e=="function")ao(e)&&(l=1);else if(typeof e=="string")l=hh(e,n,mt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(e){case Vl:return e=He(31,n,t,a),e.elementType=Vl,e.lanes=r,e;case qn:return bn(n.children,a,r,t);case Ic:l=8,a|=24;break;case Ul:return e=He(12,n,t,a|2),e.elementType=Ul,e.lanes=r,e;case Gl:return e=He(13,n,t,a),e.elementType=Gl,e.lanes=r,e;case Yl:return e=He(19,n,t,a),e.elementType=Yl,e.lanes=r,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case Tt:l=10;break e;case Hc:l=9;break e;case Ys:l=11;break e;case Vs:l=14;break e;case Bt:l=16,i=null;break e}l=29,n=Error(S(130,e===null?"null":typeof e,"")),i=null}return t=He(l,n,t,a),t.elementType=e,t.type=i,t.lanes=r,t}function bn(e,t,n,i){return e=He(7,e,i,t),e.lanes=n,e}function hl(e,t,n){return e=He(6,e,null,t),e.lanes=n,e}function Sd(e){var t=He(18,null,null,0);return t.stateNode=e,t}function gl(e,t,n){return t=He(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var hu=new WeakMap;function it(e,t){if(typeof e=="object"&&e!==null){var n=hu.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Fo(t)},hu.set(e,t),t)}return{value:e,source:t,stack:Fo(t)}}var Pn=[],Zn=0,fr=null,ia=0,et=[],tt=0,an=null,dt=1,ft="";function St(e,t){Pn[Zn++]=ia,Pn[Zn++]=fr,fr=e,ia=t}function Ad(e,t,n){et[tt++]=dt,et[tt++]=ft,et[tt++]=an,an=e;var i=dt;e=ft;var a=32-Ve(i)-1;i&=~(1<<a),n+=1;var r=32-Ve(t)+a;if(30<r){var l=a-a%5;r=(i&(1<<l)-1).toString(32),i>>=l,a-=l,dt=1<<32-Ve(t)+a|n<<a|i,ft=r+e}else dt=1<<r|n<<a|i,ft=e}function ro(e){e.return!==null&&(St(e,1),Ad(e,1,0))}function lo(e){for(;e===fr;)fr=Pn[--Zn],Pn[Zn]=null,ia=Pn[--Zn],Pn[Zn]=null;for(;e===an;)an=et[--tt],et[tt]=null,ft=et[--tt],et[tt]=null,dt=et[--tt],et[tt]=null}function Td(e,t){et[tt++]=dt,et[tt++]=ft,et[tt++]=an,dt=t.id,ft=t.overflow,an=e}var Ce=null,ae=null,G=!1,Ft=null,at=!1,rs=Error(S(519));function rn(e){var t=Error(S(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw aa(it(t,e)),rs}function gu(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[Ne]=e,t[Be]=i,n){case"dialog":Q("cancel",t),Q("close",t);break;case"iframe":case"object":case"embed":Q("load",t);break;case"video":case"audio":for(n=0;n<oa.length;n++)Q(oa[n],t);break;case"source":Q("error",t);break;case"img":case"image":case"link":Q("error",t),Q("load",t);break;case"details":Q("toggle",t);break;case"input":Q("invalid",t),ed(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Q("invalid",t);break;case"textarea":Q("invalid",t),nd(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||sp(t.textContent,n)?(i.popover!=null&&(Q("beforetoggle",t),Q("toggle",t)),i.onScroll!=null&&Q("scroll",t),i.onScrollEnd!=null&&Q("scrollend",t),i.onClick!=null&&(t.onclick=Nt),t=!0):t=!1,t||rn(e,!0)}function yu(e){for(Ce=e.return;Ce;)switch(Ce.tag){case 5:case 31:case 13:at=!1;return;case 27:case 3:at=!0;return;default:Ce=Ce.return}}function Mn(e){if(e!==Ce)return!1;if(!G)return yu(e),G=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||Ds(e.type,e.memoizedProps)),n=!n),n&&ae&&rn(e),yu(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));ae=ic(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(317));ae=ic(e)}else t===27?(t=ae,un(e.type)?(e=Rs,Rs=null,ae=e):ae=t):ae=Ce?lt(e.stateNode.nextSibling):null;return!0}function Sn(){ae=Ce=null,G=!1}function yl(){var e=Ft;return e!==null&&(_e===null?_e=e:_e.push.apply(_e,e),Ft=null),e}function aa(e){Ft===null?Ft=[e]:Ft.push(e)}var ls=ht(null),jn=null,Ct=null;function Qt(e,t,n){ne(ls,t._currentValue),t._currentValue=n}function Et(e){e._currentValue=ls.current,Ae(ls)}function ss(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function os(e,t,n,i){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var r=a.dependencies;if(r!==null){var l=a.child;r=r.firstContext;e:for(;r!==null;){var s=r;r=a;for(var d=0;d<t.length;d++)if(s.context===t[d]){r.lanes|=n,s=r.alternate,s!==null&&(s.lanes|=n),ss(r.return,n,e),i||(l=null);break e}r=s.next}}else if(a.tag===18){if(l=a.return,l===null)throw Error(S(341));l.lanes|=n,r=l.alternate,r!==null&&(r.lanes|=n),ss(l,n,e),l=null}else l=a.child;if(l!==null)l.return=a;else for(l=a;l!==null;){if(l===e){l=null;break}if(a=l.sibling,a!==null){a.return=l.return,l=a;break}l=l.return}a=l}}function bi(e,t,n,i){e=null;for(var a=t,r=!1;a!==null;){if(!r){if(a.flags&524288)r=!0;else if(a.flags&262144)break}if(a.tag===10){var l=a.alternate;if(l===null)throw Error(S(387));if(l=l.memoizedProps,l!==null){var s=a.type;Pe(a.pendingProps.value,l.value)||(e!==null?e.push(s):e=[s])}}else if(a===rr.current){if(l=a.alternate,l===null)throw Error(S(387));l.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e!==null?e.push(ca):e=[ca])}a=a.return}e!==null&&os(t,e,n,i),t.flags|=262144}function pr(e){for(e=e.firstContext;e!==null;){if(!Pe(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function An(e){jn=e,Ct=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Oe(e){return Nd(jn,e)}function Ra(e,t){return jn===null&&An(e),Nd(e,t)}function Nd(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Ct===null){if(e===null)throw Error(S(308));Ct=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ct=Ct.next=t;return n}var d0=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},f0=xe.unstable_scheduleCallback,p0=xe.unstable_NormalPriority,ge={$$typeof:Tt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function so(){return{controller:new d0,data:new Map,refCount:0}}function va(e){e.refCount--,e.refCount===0&&f0(p0,function(){e.controller.abort()})}var Gi=null,us=0,si=0,$n=null;function m0(e,t){if(Gi===null){var n=Gi=[];us=0,si=Mo(),$n={status:"pending",value:void 0,then:function(i){n.push(i)}}}return us++,t.then(bu,bu),t}function bu(){if(--us===0&&Gi!==null){$n!==null&&($n.status="fulfilled");var e=Gi;Gi=null,si=0,$n=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function h0(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(a){n.push(a)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var a=0;a<n.length;a++)(0,n[a])(t)},function(a){for(i.status="rejected",i.reason=a,a=0;a<n.length;a++)(0,n[a])(void 0)}),i}var vu=M.S;M.S=function(e,t){If=Ge(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&m0(e,t),vu!==null&&vu(e,t)};var vn=ht(null);function oo(){var e=vn.current;return e!==null?e:te.pooledCache}function Fa(e,t){t===null?ne(vn,vn.current):ne(vn,t.pool)}function Cd(){var e=oo();return e===null?null:{parent:ge._currentValue,pool:e}}var vi=Error(S(460)),uo=Error(S(474)),Gr=Error(S(542)),mr={then:function(){}};function xu(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Od(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Nt,Nt),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Su(e),e;default:if(typeof t.status=="string")t.then(Nt,Nt);else{if(e=te,e!==null&&100<e.shellSuspendCounter)throw Error(S(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=i}},function(i){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,Su(e),e}throw xn=t,vi}}function hn(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(xn=n,vi):n}}var xn=null;function wu(){if(xn===null)throw Error(S(459));var e=xn;return xn=null,e}function Su(e){if(e===vi||e===Gr)throw Error(S(483))}var ei=null,ra=0;function _a(e){var t=ra;return ra+=1,ei===null&&(ei=[]),Od(ei,e,t)}function ki(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function La(e,t){throw t.$$typeof===tm?Error(S(525)):(e=Object.prototype.toString.call(t),Error(S(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function Ed(e){function t(m,u){if(e){var c=m.deletions;c===null?(m.deletions=[u],m.flags|=16):c.push(u)}}function n(m,u){if(!e)return null;for(;u!==null;)t(m,u),u=u.sibling;return null}function i(m){for(var u=new Map;m!==null;)m.key!==null?u.set(m.key,m):u.set(m.index,m),m=m.sibling;return u}function a(m,u){return m=Ot(m,u),m.index=0,m.sibling=null,m}function r(m,u,c){return m.index=c,e?(c=m.alternate,c!==null?(c=c.index,c<u?(m.flags|=67108866,u):c):(m.flags|=67108866,u)):(m.flags|=1048576,u)}function l(m){return e&&m.alternate===null&&(m.flags|=67108866),m}function s(m,u,c,p){return u===null||u.tag!==6?(u=hl(c,m.mode,p),u.return=m,u):(u=a(u,c),u.return=m,u)}function d(m,u,c,p){var v=c.type;return v===qn?b(m,u,c.props.children,p,c.key):u!==null&&(u.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Bt&&hn(v)===u.type)?(u=a(u,c.props),ki(u,c),u.return=m,u):(u=Za(c.type,c.key,c.props,null,m.mode,p),ki(u,c),u.return=m,u)}function h(m,u,c,p){return u===null||u.tag!==4||u.stateNode.containerInfo!==c.containerInfo||u.stateNode.implementation!==c.implementation?(u=gl(c,m.mode,p),u.return=m,u):(u=a(u,c.children||[]),u.return=m,u)}function b(m,u,c,p,v){return u===null||u.tag!==7?(u=bn(c,m.mode,p,v),u.return=m,u):(u=a(u,c),u.return=m,u)}function g(m,u,c){if(typeof u=="string"&&u!==""||typeof u=="number"||typeof u=="bigint")return u=hl(""+u,m.mode,c),u.return=m,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case Ea:return c=Za(u.type,u.key,u.props,null,m.mode,c),ki(c,u),c.return=m,c;case Ri:return u=gl(u,m.mode,c),u.return=m,u;case Bt:return u=hn(u),g(m,u,c)}if(_i(u)||Ci(u))return u=bn(u,m.mode,c,null),u.return=m,u;if(typeof u.then=="function")return g(m,_a(u),c);if(u.$$typeof===Tt)return g(m,Ra(m,u),c);La(m,u)}return null}function f(m,u,c,p){var v=u!==null?u.key:null;if(typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint")return v!==null?null:s(m,u,""+c,p);if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Ea:return c.key===v?d(m,u,c,p):null;case Ri:return c.key===v?h(m,u,c,p):null;case Bt:return c=hn(c),f(m,u,c,p)}if(_i(c)||Ci(c))return v!==null?null:b(m,u,c,p,null);if(typeof c.then=="function")return f(m,u,_a(c),p);if(c.$$typeof===Tt)return f(m,u,Ra(m,c),p);La(m,c)}return null}function y(m,u,c,p,v){if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return m=m.get(c)||null,s(u,m,""+p,v);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ea:return m=m.get(p.key===null?c:p.key)||null,d(u,m,p,v);case Ri:return m=m.get(p.key===null?c:p.key)||null,h(u,m,p,v);case Bt:return p=hn(p),y(m,u,c,p,v)}if(_i(p)||Ci(p))return m=m.get(c)||null,b(u,m,p,v,null);if(typeof p.then=="function")return y(m,u,c,_a(p),v);if(p.$$typeof===Tt)return y(m,u,c,Ra(u,p),v);La(u,p)}return null}function C(m,u,c,p){for(var v=null,w=null,x=u,E=u=0,O=null;x!==null&&E<c.length;E++){x.index>E?(O=x,x=null):O=x.sibling;var z=f(m,x,c[E],p);if(z===null){x===null&&(x=O);break}e&&x&&z.alternate===null&&t(m,x),u=r(z,u,E),w===null?v=z:w.sibling=z,w=z,x=O}if(E===c.length)return n(m,x),G&&St(m,E),v;if(x===null){for(;E<c.length;E++)x=g(m,c[E],p),x!==null&&(u=r(x,u,E),w===null?v=x:w.sibling=x,w=x);return G&&St(m,E),v}for(x=i(x);E<c.length;E++)O=y(x,m,E,c[E],p),O!==null&&(e&&O.alternate!==null&&x.delete(O.key===null?E:O.key),u=r(O,u,E),w===null?v=O:w.sibling=O,w=O);return e&&x.forEach(function(U){return t(m,U)}),G&&St(m,E),v}function T(m,u,c,p){if(c==null)throw Error(S(151));for(var v=null,w=null,x=u,E=u=0,O=null,z=c.next();x!==null&&!z.done;E++,z=c.next()){x.index>E?(O=x,x=null):O=x.sibling;var U=f(m,x,z.value,p);if(U===null){x===null&&(x=O);break}e&&x&&U.alternate===null&&t(m,x),u=r(U,u,E),w===null?v=U:w.sibling=U,w=U,x=O}if(z.done)return n(m,x),G&&St(m,E),v;if(x===null){for(;!z.done;E++,z=c.next())z=g(m,z.value,p),z!==null&&(u=r(z,u,E),w===null?v=z:w.sibling=z,w=z);return G&&St(m,E),v}for(x=i(x);!z.done;E++,z=c.next())z=y(x,m,E,z.value,p),z!==null&&(e&&z.alternate!==null&&x.delete(z.key===null?E:z.key),u=r(z,u,E),w===null?v=z:w.sibling=z,w=z);return e&&x.forEach(function(ee){return t(m,ee)}),G&&St(m,E),v}function A(m,u,c,p){if(typeof c=="object"&&c!==null&&c.type===qn&&c.key===null&&(c=c.props.children),typeof c=="object"&&c!==null){switch(c.$$typeof){case Ea:e:{for(var v=c.key;u!==null;){if(u.key===v){if(v=c.type,v===qn){if(u.tag===7){n(m,u.sibling),p=a(u,c.props.children),p.return=m,m=p;break e}}else if(u.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Bt&&hn(v)===u.type){n(m,u.sibling),p=a(u,c.props),ki(p,c),p.return=m,m=p;break e}n(m,u);break}else t(m,u);u=u.sibling}c.type===qn?(p=bn(c.props.children,m.mode,p,c.key),p.return=m,m=p):(p=Za(c.type,c.key,c.props,null,m.mode,p),ki(p,c),p.return=m,m=p)}return l(m);case Ri:e:{for(v=c.key;u!==null;){if(u.key===v)if(u.tag===4&&u.stateNode.containerInfo===c.containerInfo&&u.stateNode.implementation===c.implementation){n(m,u.sibling),p=a(u,c.children||[]),p.return=m,m=p;break e}else{n(m,u);break}else t(m,u);u=u.sibling}p=gl(c,m.mode,p),p.return=m,m=p}return l(m);case Bt:return c=hn(c),A(m,u,c,p)}if(_i(c))return C(m,u,c,p);if(Ci(c)){if(v=Ci(c),typeof v!="function")throw Error(S(150));return c=v.call(c),T(m,u,c,p)}if(typeof c.then=="function")return A(m,u,_a(c),p);if(c.$$typeof===Tt)return A(m,u,Ra(m,c),p);La(m,c)}return typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint"?(c=""+c,u!==null&&u.tag===6?(n(m,u.sibling),p=a(u,c),p.return=m,m=p):(n(m,u),p=hl(c,m.mode,p),p.return=m,m=p),l(m)):n(m,u)}return function(m,u,c,p){try{ra=0;var v=A(m,u,c,p);return ei=null,v}catch(x){if(x===vi||x===Gr)throw x;var w=He(29,x,null,m.mode);return w.lanes=p,w.return=m,w}finally{}}}var Tn=Ed(!0),kd=Ed(!1),qt=!1;function co(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function cs(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Kt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Jt(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,V&2){var a=i.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),i.pending=t,t=dr(e),xd(e,null,n),t}return Ur(e,i,t,n),dr(e)}function Yi(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Pc(e,n)}}function bl(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var a=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var l={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?a=r=l:r=r.next=l,n=n.next}while(n!==null);r===null?a=r=t:r=r.next=t}else a=r=t;n={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var ds=!1;function Vi(){if(ds){var e=$n;if(e!==null)throw e}}function Xi(e,t,n,i){ds=!1;var a=e.updateQueue;qt=!1;var r=a.firstBaseUpdate,l=a.lastBaseUpdate,s=a.shared.pending;if(s!==null){a.shared.pending=null;var d=s,h=d.next;d.next=null,l===null?r=h:l.next=h,l=d;var b=e.alternate;b!==null&&(b=b.updateQueue,s=b.lastBaseUpdate,s!==l&&(s===null?b.firstBaseUpdate=h:s.next=h,b.lastBaseUpdate=d))}if(r!==null){var g=a.baseState;l=0,b=h=d=null,s=r;do{var f=s.lane&-536870913,y=f!==s.lane;if(y?(H&f)===f:(i&f)===f){f!==0&&f===si&&(ds=!0),b!==null&&(b=b.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var C=e,T=s;f=t;var A=n;switch(T.tag){case 1:if(C=T.payload,typeof C=="function"){g=C.call(A,g,f);break e}g=C;break e;case 3:C.flags=C.flags&-65537|128;case 0:if(C=T.payload,f=typeof C=="function"?C.call(A,g,f):C,f==null)break e;g=le({},g,f);break e;case 2:qt=!0}}f=s.callback,f!==null&&(e.flags|=64,y&&(e.flags|=8192),y=a.callbacks,y===null?a.callbacks=[f]:y.push(f))}else y={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},b===null?(h=b=y,d=g):b=b.next=y,l|=f;if(s=s.next,s===null){if(s=a.shared.pending,s===null)break;y=s,s=y.next,y.next=null,a.lastBaseUpdate=y,a.shared.pending=null}}while(!0);b===null&&(d=g),a.baseState=d,a.firstBaseUpdate=h,a.lastBaseUpdate=b,r===null&&(a.shared.lanes=0),sn|=l,e.lanes=l,e.memoizedState=g}}function Dd(e,t){if(typeof e!="function")throw Error(S(191,e));e.call(t)}function jd(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Dd(n[e],t)}var oi=ht(null),hr=ht(0);function Au(e,t){e=Rt,ne(hr,e),ne(oi,t),Rt=e|t.baseLanes}function fs(){ne(hr,Rt),ne(oi,oi.current)}function fo(){Rt=hr.current,Ae(oi),Ae(hr)}var Ze=ht(null),rt=null;function It(e){var t=e.alternate;ne(de,de.current&1),ne(Ze,e),rt===null&&(t===null||oi.current!==null||t.memoizedState!==null)&&(rt=e)}function ps(e){ne(de,de.current),ne(Ze,e),rt===null&&(rt=e)}function zd(e){e.tag===22?(ne(de,de.current),ne(Ze,e),rt===null&&(rt=e)):Ht()}function Ht(){ne(de,de.current),ne(Ze,Ze.current)}function Ie(e){Ae(Ze),rt===e&&(rt=null),Ae(de)}var de=ht(0);function gr(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||zs(n)||Ms(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder==="forwards"||t.memoizedProps.revealOrder==="backwards"||t.memoizedProps.revealOrder==="unstable_legacy-backwards"||t.memoizedProps.revealOrder==="together")){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var jt=0,q=null,W=null,me=null,yr=!1,ti=!1,Nn=!1,br=0,la=0,ni=null,g0=0;function oe(){throw Error(S(321))}function po(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Pe(e[n],t[n]))return!1;return!0}function mo(e,t,n,i,a,r){return jt=r,q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,M.H=e===null||e.memoizedState===null?cf:No,Nn=!1,r=n(i,a),Nn=!1,ti&&(r=Rd(t,n,i,a)),Md(e),r}function Md(e){M.H=sa;var t=W!==null&&W.next!==null;if(jt=0,me=W=q=null,yr=!1,la=0,ni=null,t)throw Error(S(300));e===null||ye||(e=e.dependencies,e!==null&&pr(e)&&(ye=!0))}function Rd(e,t,n,i){q=e;var a=0;do{if(ti&&(ni=null),la=0,ti=!1,25<=a)throw Error(S(301));if(a+=1,me=W=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}M.H=df,r=t(n,i)}while(ti);return r}function y0(){var e=M.H,t=e.useState()[0];return t=typeof t.then=="function"?xa(t):t,e=e.useState()[0],(W!==null?W.memoizedState:null)!==e&&(q.flags|=1024),t}function ho(){var e=br!==0;return br=0,e}function go(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function yo(e){if(yr){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}yr=!1}jt=0,me=W=q=null,ti=!1,la=br=0,ni=null}function ke(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return me===null?q.memoizedState=me=e:me=me.next=e,me}function fe(){if(W===null){var e=q.alternate;e=e!==null?e.memoizedState:null}else e=W.next;var t=me===null?q.memoizedState:me.next;if(t!==null)me=t,W=e;else{if(e===null)throw q.alternate===null?Error(S(467)):Error(S(310));W=e,e={memoizedState:W.memoizedState,baseState:W.baseState,baseQueue:W.baseQueue,queue:W.queue,next:null},me===null?q.memoizedState=me=e:me=me.next=e}return me}function Yr(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function xa(e){var t=la;return la+=1,ni===null&&(ni=[]),e=Od(ni,e,t),t=q,(me===null?t.memoizedState:me.next)===null&&(t=t.alternate,M.H=t===null||t.memoizedState===null?cf:No),e}function Vr(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return xa(e);if(e.$$typeof===Tt)return Oe(e)}throw Error(S(438,String(e)))}function bo(e){var t=null,n=q.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=q.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=Yr(),q.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=nm;return t.index++,n}function zt(e,t){return typeof t=="function"?t(e):t}function Ka(e){var t=fe();return vo(t,W,e)}function vo(e,t,n){var i=e.queue;if(i===null)throw Error(S(311));i.lastRenderedReducer=n;var a=e.baseQueue,r=i.pending;if(r!==null){if(a!==null){var l=a.next;a.next=r.next,r.next=l}t.baseQueue=a=r,i.pending=null}if(r=e.baseState,a===null)e.memoizedState=r;else{t=a.next;var s=l=null,d=null,h=t,b=!1;do{var g=h.lane&-536870913;if(g!==h.lane?(H&g)===g:(jt&g)===g){var f=h.revertLane;if(f===0)d!==null&&(d=d.next={lane:0,revertLane:0,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),g===si&&(b=!0);else if((jt&f)===f){h=h.next,f===si&&(b=!0);continue}else g={lane:0,revertLane:h.revertLane,gesture:null,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},d===null?(s=d=g,l=r):d=d.next=g,q.lanes|=f,sn|=f;g=h.action,Nn&&n(r,g),r=h.hasEagerState?h.eagerState:n(r,g)}else f={lane:g,revertLane:h.revertLane,gesture:h.gesture,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null},d===null?(s=d=f,l=r):d=d.next=f,q.lanes|=g,sn|=g;h=h.next}while(h!==null&&h!==t);if(d===null?l=r:d.next=s,!Pe(r,e.memoizedState)&&(ye=!0,b&&(n=$n,n!==null)))throw n;e.memoizedState=r,e.baseState=l,e.baseQueue=d,i.lastRenderedState=r}return a===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function vl(e){var t=fe(),n=t.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=e;var i=n.dispatch,a=n.pending,r=t.memoizedState;if(a!==null){n.pending=null;var l=a=a.next;do r=e(r,l.action),l=l.next;while(l!==a);Pe(r,t.memoizedState)||(ye=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,i]}function _d(e,t,n){var i=q,a=fe(),r=G;if(r){if(n===void 0)throw Error(S(407));n=n()}else n=t();var l=!Pe((W||a).memoizedState,n);if(l&&(a.memoizedState=n,ye=!0),a=a.queue,xo(qd.bind(null,i,a,e),[e]),a.getSnapshot!==t||l||me!==null&&me.memoizedState.tag&1){if(i.flags|=2048,ui(9,{destroy:void 0},Bd.bind(null,i,a,n,t),null),te===null)throw Error(S(349));r||jt&127||Ld(i,t,n)}return n}function Ld(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=q.updateQueue,t===null?(t=Yr(),q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Bd(e,t,n,i){t.value=n,t.getSnapshot=i,Qd(t)&&Id(e)}function qd(e,t,n){return n(function(){Qd(t)&&Id(e)})}function Qd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Pe(e,n)}catch{return!0}}function Id(e){var t=Dn(e,2);t!==null&&Le(t,e,2)}function ms(e){var t=ke();if(typeof e=="function"){var n=e;if(e=n(),Nn){Gt(!0);try{n()}finally{Gt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:zt,lastRenderedState:e},t}function Hd(e,t,n,i){return e.baseState=n,vo(e,W,typeof i=="function"?i:zt)}function b0(e,t,n,i,a){if(Pr(e))throw Error(S(485));if(e=t.action,e!==null){var r={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){r.listeners.push(l)}};M.T!==null?n(!0):r.isTransition=!1,i(r),n=t.pending,n===null?(r.next=t.pending=r,Ud(t,r)):(r.next=n.next,t.pending=n.next=r)}}function Ud(e,t){var n=t.action,i=t.payload,a=e.state;if(t.isTransition){var r=M.T,l={};M.T=l;try{var s=n(a,i),d=M.S;d!==null&&d(l,s),Tu(e,t,s)}catch(h){hs(e,t,h)}finally{r!==null&&l.types!==null&&(r.types=l.types),M.T=r}}else try{r=n(a,i),Tu(e,t,r)}catch(h){hs(e,t,h)}}function Tu(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){Nu(e,t,i)},function(i){return hs(e,t,i)}):Nu(e,t,n)}function Nu(e,t,n){t.status="fulfilled",t.value=n,Gd(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ud(e,n)))}function hs(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,Gd(t),t=t.next;while(t!==i)}e.action=null}function Gd(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Yd(e,t){return t}function Cu(e,t){if(G){var n=te.formState;if(n!==null){e:{var i=q;if(G){if(ae){t:{for(var a=ae,r=at;a.nodeType!==8;){if(!r){a=null;break t}if(a=lt(a.nextSibling),a===null){a=null;break t}}r=a.data,a=r==="F!"||r==="F"?a:null}if(a){ae=lt(a.nextSibling),i=a.data==="F!";break e}}rn(i)}i=!1}i&&(t=n[0])}}return n=ke(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Yd,lastRenderedState:t},n.queue=i,n=sf.bind(null,q,i),i.dispatch=n,i=ms(!1),r=To.bind(null,q,!1,i.queue),i=ke(),a={state:t,dispatch:null,action:e,pending:null},i.queue=a,n=b0.bind(null,q,a,r,n),a.dispatch=n,i.memoizedState=e,[t,n,!1]}function Ou(e){var t=fe();return Vd(t,W,e)}function Vd(e,t,n){if(t=vo(e,t,Yd)[0],e=Ka(zt)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=xa(t)}catch(l){throw l===vi?Gr:l}else i=t;t=fe();var a=t.queue,r=a.dispatch;return n!==t.memoizedState&&(q.flags|=2048,ui(9,{destroy:void 0},v0.bind(null,a,n),null)),[i,r,e]}function v0(e,t){e.action=t}function Eu(e){var t=fe(),n=W;if(n!==null)return Vd(t,n,e);fe(),t=t.memoizedState,n=fe();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function ui(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=q.updateQueue,t===null&&(t=Yr(),q.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Xd(){return fe().memoizedState}function Ja(e,t,n,i){var a=ke();q.flags|=e,a.memoizedState=ui(1|t,{destroy:void 0},n,i===void 0?null:i)}function Xr(e,t,n,i){var a=fe();i=i===void 0?null:i;var r=a.memoizedState.inst;W!==null&&i!==null&&po(i,W.memoizedState.deps)?a.memoizedState=ui(t,r,n,i):(q.flags|=e,a.memoizedState=ui(1|t,r,n,i))}function ku(e,t){Ja(8390656,8,e,t)}function xo(e,t){Xr(2048,8,e,t)}function x0(e){q.flags|=4;var t=q.updateQueue;if(t===null)t=Yr(),q.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Pd(e){var t=fe().memoizedState;return x0({ref:t,nextImpl:e}),function(){if(V&2)throw Error(S(440));return t.impl.apply(void 0,arguments)}}function Zd(e,t){return Xr(4,2,e,t)}function Fd(e,t){return Xr(4,4,e,t)}function Kd(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Jd(e,t,n){n=n!=null?n.concat([e]):null,Xr(4,4,Kd.bind(null,t,e),n)}function wo(){}function Wd(e,t){var n=fe();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&po(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function $d(e,t){var n=fe();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&po(t,i[1]))return i[0];if(i=e(),Nn){Gt(!0);try{e()}finally{Gt(!1)}}return n.memoizedState=[i,t],i}function So(e,t,n){return n===void 0||jt&1073741824&&!(H&261930)?e.memoizedState=t:(e.memoizedState=n,e=Uf(),q.lanes|=e,sn|=e,n)}function ef(e,t,n,i){return Pe(n,t)?n:oi.current!==null?(e=So(e,n,i),Pe(e,t)||(ye=!0),e):!(jt&42)||jt&1073741824&&!(H&261930)?(ye=!0,e.memoizedState=n):(e=Uf(),q.lanes|=e,sn|=e,t)}function tf(e,t,n,i,a){var r=X.p;X.p=r!==0&&8>r?r:8;var l=M.T,s={};M.T=s,To(e,!1,t,n);try{var d=a(),h=M.S;if(h!==null&&h(s,d),d!==null&&typeof d=="object"&&typeof d.then=="function"){var b=h0(d,i);Pi(e,t,b,Xe(e))}else Pi(e,t,i,Xe(e))}catch(g){Pi(e,t,{then:function(){},status:"rejected",reason:g},Xe())}finally{X.p=r,l!==null&&s.types!==null&&(l.types=s.types),M.T=l}}function w0(){}function gs(e,t,n,i){if(e.tag!==5)throw Error(S(476));var a=nf(e).queue;tf(e,a,t,yn,n===null?w0:function(){return af(e),n(i)})}function nf(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:yn,baseState:yn,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zt,lastRenderedState:yn},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:zt,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function af(e){var t=nf(e);t.next===null&&(t=e.alternate.memoizedState),Pi(e,t.next.queue,{},Xe())}function Ao(){return Oe(ca)}function rf(){return fe().memoizedState}function lf(){return fe().memoizedState}function S0(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Xe();e=Kt(n);var i=Jt(t,e,n);i!==null&&(Le(i,t,n),Yi(i,t,n)),t={cache:so()},e.payload=t;return}t=t.return}}function A0(e,t,n){var i=Xe();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Pr(e)?of(t,n):(n=io(e,t,n,i),n!==null&&(Le(n,e,i),uf(n,t,i)))}function sf(e,t,n){var i=Xe();Pi(e,t,n,i)}function Pi(e,t,n,i){var a={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Pr(e))of(t,a);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var l=t.lastRenderedState,s=r(l,n);if(a.hasEagerState=!0,a.eagerState=s,Pe(s,l))return Ur(e,t,a,0),te===null&&Hr(),!1}catch{}finally{}if(n=io(e,t,a,i),n!==null)return Le(n,e,i),uf(n,t,i),!0}return!1}function To(e,t,n,i){if(i={lane:2,revertLane:Mo(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},Pr(e)){if(t)throw Error(S(479))}else t=io(e,n,i,2),t!==null&&Le(t,e,2)}function Pr(e){var t=e.alternate;return e===q||t!==null&&t===q}function of(e,t){ti=yr=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function uf(e,t,n){if(n&4194048){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,Pc(e,n)}}var sa={readContext:Oe,use:Vr,useCallback:oe,useContext:oe,useEffect:oe,useImperativeHandle:oe,useLayoutEffect:oe,useInsertionEffect:oe,useMemo:oe,useReducer:oe,useRef:oe,useState:oe,useDebugValue:oe,useDeferredValue:oe,useTransition:oe,useSyncExternalStore:oe,useId:oe,useHostTransitionStatus:oe,useFormState:oe,useActionState:oe,useOptimistic:oe,useMemoCache:oe,useCacheRefresh:oe};sa.useEffectEvent=oe;var cf={readContext:Oe,use:Vr,useCallback:function(e,t){return ke().memoizedState=[e,t===void 0?null:t],e},useContext:Oe,useEffect:ku,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,Ja(4194308,4,Kd.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Ja(4194308,4,e,t)},useInsertionEffect:function(e,t){Ja(4,2,e,t)},useMemo:function(e,t){var n=ke();t=t===void 0?null:t;var i=e();if(Nn){Gt(!0);try{e()}finally{Gt(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=ke();if(n!==void 0){var a=n(t);if(Nn){Gt(!0);try{n(t)}finally{Gt(!1)}}}else a=t;return i.memoizedState=i.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},i.queue=e,e=e.dispatch=A0.bind(null,q,e),[i.memoizedState,e]},useRef:function(e){var t=ke();return e={current:e},t.memoizedState=e},useState:function(e){e=ms(e);var t=e.queue,n=sf.bind(null,q,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:wo,useDeferredValue:function(e,t){var n=ke();return So(n,e,t)},useTransition:function(){var e=ms(!1);return e=tf.bind(null,q,e.queue,!0,!1),ke().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=q,a=ke();if(G){if(n===void 0)throw Error(S(407));n=n()}else{if(n=t(),te===null)throw Error(S(349));H&127||Ld(i,t,n)}a.memoizedState=n;var r={value:n,getSnapshot:t};return a.queue=r,ku(qd.bind(null,i,r,e),[e]),i.flags|=2048,ui(9,{destroy:void 0},Bd.bind(null,i,r,n,t),null),n},useId:function(){var e=ke(),t=te.identifierPrefix;if(G){var n=ft,i=dt;n=(i&~(1<<32-Ve(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=br++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=g0++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:Ao,useFormState:Cu,useActionState:Cu,useOptimistic:function(e){var t=ke();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=To.bind(null,q,!0,n),n.dispatch=t,[e,t]},useMemoCache:bo,useCacheRefresh:function(){return ke().memoizedState=S0.bind(null,q)},useEffectEvent:function(e){var t=ke(),n={impl:e};return t.memoizedState=n,function(){if(V&2)throw Error(S(440));return n.impl.apply(void 0,arguments)}}},No={readContext:Oe,use:Vr,useCallback:Wd,useContext:Oe,useEffect:xo,useImperativeHandle:Jd,useInsertionEffect:Zd,useLayoutEffect:Fd,useMemo:$d,useReducer:Ka,useRef:Xd,useState:function(){return Ka(zt)},useDebugValue:wo,useDeferredValue:function(e,t){var n=fe();return ef(n,W.memoizedState,e,t)},useTransition:function(){var e=Ka(zt)[0],t=fe().memoizedState;return[typeof e=="boolean"?e:xa(e),t]},useSyncExternalStore:_d,useId:rf,useHostTransitionStatus:Ao,useFormState:Ou,useActionState:Ou,useOptimistic:function(e,t){var n=fe();return Hd(n,W,e,t)},useMemoCache:bo,useCacheRefresh:lf};No.useEffectEvent=Pd;var df={readContext:Oe,use:Vr,useCallback:Wd,useContext:Oe,useEffect:xo,useImperativeHandle:Jd,useInsertionEffect:Zd,useLayoutEffect:Fd,useMemo:$d,useReducer:vl,useRef:Xd,useState:function(){return vl(zt)},useDebugValue:wo,useDeferredValue:function(e,t){var n=fe();return W===null?So(n,e,t):ef(n,W.memoizedState,e,t)},useTransition:function(){var e=vl(zt)[0],t=fe().memoizedState;return[typeof e=="boolean"?e:xa(e),t]},useSyncExternalStore:_d,useId:rf,useHostTransitionStatus:Ao,useFormState:Eu,useActionState:Eu,useOptimistic:function(e,t){var n=fe();return W!==null?Hd(n,W,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:bo,useCacheRefresh:lf};df.useEffectEvent=Pd;function xl(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:le({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var ys={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Xe(),a=Kt(i);a.payload=t,n!=null&&(a.callback=n),t=Jt(e,a,i),t!==null&&(Le(t,e,i),Yi(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Xe(),a=Kt(i);a.tag=1,a.payload=t,n!=null&&(a.callback=n),t=Jt(e,a,i),t!==null&&(Le(t,e,i),Yi(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Xe(),i=Kt(n);i.tag=2,t!=null&&(i.callback=t),t=Jt(e,i,n),t!==null&&(Le(t,e,n),Yi(t,e,n))}};function Du(e,t,n,i,a,r,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,l):t.prototype&&t.prototype.isPureReactComponent?!na(n,i)||!na(a,r):!0}function ju(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&ys.enqueueReplaceState(t,t.state,null)}function Cn(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=le({},n));for(var a in e)n[a]===void 0&&(n[a]=e[a])}return n}function ff(e){cr(e)}function pf(e){console.error(e)}function mf(e){cr(e)}function vr(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function zu(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function bs(e,t,n){return n=Kt(n),n.tag=3,n.payload={element:null},n.callback=function(){vr(e,t)},n}function hf(e){return e=Kt(e),e.tag=3,e}function gf(e,t,n,i){var a=n.type.getDerivedStateFromError;if(typeof a=="function"){var r=i.value;e.payload=function(){return a(r)},e.callback=function(){zu(t,n,i)}}var l=n.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(e.callback=function(){zu(t,n,i),typeof a!="function"&&(Wt===null?Wt=new Set([this]):Wt.add(this));var s=i.stack;this.componentDidCatch(i.value,{componentStack:s!==null?s:""})})}function T0(e,t,n,i,a){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&bi(t,n,a,!0),n=Ze.current,n!==null){switch(n.tag){case 31:case 13:return rt===null?Tr():n.alternate===null&&ue===0&&(ue=3),n.flags&=-257,n.flags|=65536,n.lanes=a,i===mr?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),jl(e,i,a)),!1;case 22:return n.flags|=65536,i===mr?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),jl(e,i,a)),!1}throw Error(S(435,n.tag))}return jl(e,i,a),Tr(),!1}if(G)return t=Ze.current,t!==null?(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,i!==rs&&(e=Error(S(422),{cause:i}),aa(it(e,n)))):(i!==rs&&(t=Error(S(423),{cause:i}),aa(it(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,i=it(i,n),a=bs(e.stateNode,i,a),bl(e,a),ue!==4&&(ue=2)),!1;var r=Error(S(520),{cause:i});if(r=it(r,n),Ki===null?Ki=[r]:Ki.push(r),ue!==4&&(ue=2),t===null)return!0;i=it(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=bs(n.stateNode,i,e),bl(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Wt===null||!Wt.has(r))))return n.flags|=65536,a&=-a,n.lanes|=a,a=hf(a),gf(a,e,n,i),bl(n,a),!1}n=n.return}while(n!==null);return!1}var Co=Error(S(461)),ye=!1;function Te(e,t,n,i){t.child=e===null?kd(t,null,n,i):Tn(t,e.child,n,i)}function Mu(e,t,n,i,a){n=n.render;var r=t.ref;if("ref"in i){var l={};for(var s in i)s!=="ref"&&(l[s]=i[s])}else l=i;return An(t),i=mo(e,t,n,l,r,a),s=ho(),e!==null&&!ye?(go(e,t,a),Mt(e,t,a)):(G&&s&&ro(t),t.flags|=1,Te(e,t,i,a),t.child)}function Ru(e,t,n,i,a){if(e===null){var r=n.type;return typeof r=="function"&&!ao(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,yf(e,t,r,i,a)):(e=Za(n.type,null,i,t,t.mode,a),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!Oo(e,a)){var l=r.memoizedProps;if(n=n.compare,n=n!==null?n:na,n(l,i)&&e.ref===t.ref)return Mt(e,t,a)}return t.flags|=1,e=Ot(r,i),e.ref=t.ref,e.return=t,t.child=e}function yf(e,t,n,i,a){if(e!==null){var r=e.memoizedProps;if(na(r,i)&&e.ref===t.ref)if(ye=!1,t.pendingProps=i=r,Oo(e,a))e.flags&131072&&(ye=!0);else return t.lanes=e.lanes,Mt(e,t,a)}return vs(e,t,n,i,a)}function bf(e,t,n,i){var a=i.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if(t.flags&128){if(r=r!==null?r.baseLanes|n:n,e!==null){for(i=t.child=e.child,a=0;i!==null;)a=a|i.lanes|i.childLanes,i=i.sibling;i=a&~r}else i=0,t.child=null;return _u(e,t,r,n,i)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Fa(t,r!==null?r.cachePool:null),r!==null?Au(t,r):fs(),zd(t);else return i=t.lanes=536870912,_u(e,t,r!==null?r.baseLanes|n:n,n,i)}else r!==null?(Fa(t,r.cachePool),Au(t,r),Ht(),t.memoizedState=null):(e!==null&&Fa(t,null),fs(),Ht());return Te(e,t,a,n),t.child}function Bi(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function _u(e,t,n,i,a){var r=oo();return r=r===null?null:{parent:ge._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&Fa(t,null),fs(),zd(t),e!==null&&bi(e,t,i,!0),t.childLanes=a,null}function Wa(e,t){return t=xr({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Lu(e,t,n){return Tn(t,e.child,null,n),e=Wa(t,t.pendingProps),e.flags|=2,Ie(t),t.memoizedState=null,e}function N0(e,t,n){var i=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(G){if(i.mode==="hidden")return e=Wa(t,i),t.lanes=536870912,Bi(null,e);if(ps(t),(e=ae)?(e=cp(e,at),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:an!==null?{id:dt,overflow:ft}:null,retryLane:536870912,hydrationErrors:null},n=Sd(e),n.return=t,t.child=n,Ce=t,ae=null)):e=null,e===null)throw rn(t);return t.lanes=536870912,null}return Wa(t,i)}var r=e.memoizedState;if(r!==null){var l=r.dehydrated;if(ps(t),a)if(t.flags&256)t.flags&=-257,t=Lu(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(S(558));else if(ye||bi(e,t,n,!1),a=(n&e.childLanes)!==0,ye||a){if(i=te,i!==null&&(l=Zc(i,n),l!==0&&l!==r.retryLane))throw r.retryLane=l,Dn(e,l),Le(i,e,l),Co;Tr(),t=Lu(e,t,n)}else e=r.treeContext,ae=lt(l.nextSibling),Ce=t,G=!0,Ft=null,at=!1,e!==null&&Td(t,e),t=Wa(t,i),t.flags|=4096;return t}return e=Ot(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function $a(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(S(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function vs(e,t,n,i,a){return An(t),n=mo(e,t,n,i,void 0,a),i=ho(),e!==null&&!ye?(go(e,t,a),Mt(e,t,a)):(G&&i&&ro(t),t.flags|=1,Te(e,t,n,a),t.child)}function Bu(e,t,n,i,a,r){return An(t),t.updateQueue=null,n=Rd(t,i,n,a),Md(e),i=ho(),e!==null&&!ye?(go(e,t,r),Mt(e,t,r)):(G&&i&&ro(t),t.flags|=1,Te(e,t,n,r),t.child)}function qu(e,t,n,i,a){if(An(t),t.stateNode===null){var r=Xn,l=n.contextType;typeof l=="object"&&l!==null&&(r=Oe(l)),r=new n(i,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=ys,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=i,r.state=t.memoizedState,r.refs={},co(t),l=n.contextType,r.context=typeof l=="object"&&l!==null?Oe(l):Xn,r.state=t.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(xl(t,n,l,i),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(l=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),l!==r.state&&ys.enqueueReplaceState(r,r.state,null),Xi(t,i,r,a),Vi(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){r=t.stateNode;var s=t.memoizedProps,d=Cn(n,s);r.props=d;var h=r.context,b=n.contextType;l=Xn,typeof b=="object"&&b!==null&&(l=Oe(b));var g=n.getDerivedStateFromProps;b=typeof g=="function"||typeof r.getSnapshotBeforeUpdate=="function",s=t.pendingProps!==s,b||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s||h!==l)&&ju(t,r,i,l),qt=!1;var f=t.memoizedState;r.state=f,Xi(t,i,r,a),Vi(),h=t.memoizedState,s||f!==h||qt?(typeof g=="function"&&(xl(t,n,g,i),h=t.memoizedState),(d=qt||Du(t,n,d,i,f,h,l))?(b||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=h),r.props=i,r.state=h,r.context=l,i=d):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{r=t.stateNode,cs(e,t),l=t.memoizedProps,b=Cn(n,l),r.props=b,g=t.pendingProps,f=r.context,h=n.contextType,d=Xn,typeof h=="object"&&h!==null&&(d=Oe(h)),s=n.getDerivedStateFromProps,(h=typeof s=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(l!==g||f!==d)&&ju(t,r,i,d),qt=!1,f=t.memoizedState,r.state=f,Xi(t,i,r,a),Vi();var y=t.memoizedState;l!==g||f!==y||qt||e!==null&&e.dependencies!==null&&pr(e.dependencies)?(typeof s=="function"&&(xl(t,n,s,i),y=t.memoizedState),(b=qt||Du(t,n,b,i,f,y,d)||e!==null&&e.dependencies!==null&&pr(e.dependencies))?(h||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,y,d),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,y,d)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=y),r.props=i,r.state=y,r.context=d,i=b):(typeof r.componentDidUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),i=!1)}return r=i,$a(e,t),i=(t.flags&128)!==0,r||i?(r=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&i?(t.child=Tn(t,e.child,null,a),t.child=Tn(t,null,n,a)):Te(e,t,n,a),t.memoizedState=r.state,e=t.child):e=Mt(e,t,a),e}function Qu(e,t,n,i){return Sn(),t.flags|=256,Te(e,t,n,i),t.child}var wl={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Sl(e){return{baseLanes:e,cachePool:Cd()}}function Al(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=Ue),e}function vf(e,t,n){var i=t.pendingProps,a=!1,r=(t.flags&128)!==0,l;if((l=r)||(l=e!==null&&e.memoizedState===null?!1:(de.current&2)!==0),l&&(a=!0,t.flags&=-129),l=(t.flags&32)!==0,t.flags&=-33,e===null){if(G){if(a?It(t):Ht(),(e=ae)?(e=cp(e,at),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:an!==null?{id:dt,overflow:ft}:null,retryLane:536870912,hydrationErrors:null},n=Sd(e),n.return=t,t.child=n,Ce=t,ae=null)):e=null,e===null)throw rn(t);return Ms(e)?t.lanes=32:t.lanes=536870912,null}var s=i.children;return i=i.fallback,a?(Ht(),a=t.mode,s=xr({mode:"hidden",children:s},a),i=bn(i,a,n,null),s.return=t,i.return=t,s.sibling=i,t.child=s,i=t.child,i.memoizedState=Sl(n),i.childLanes=Al(e,l,n),t.memoizedState=wl,Bi(null,i)):(It(t),xs(t,s))}var d=e.memoizedState;if(d!==null&&(s=d.dehydrated,s!==null)){if(r)t.flags&256?(It(t),t.flags&=-257,t=Tl(e,t,n)):t.memoizedState!==null?(Ht(),t.child=e.child,t.flags|=128,t=null):(Ht(),s=i.fallback,a=t.mode,i=xr({mode:"visible",children:i.children},a),s=bn(s,a,n,null),s.flags|=2,i.return=t,s.return=t,i.sibling=s,t.child=i,Tn(t,e.child,null,n),i=t.child,i.memoizedState=Sl(n),i.childLanes=Al(e,l,n),t.memoizedState=wl,t=Bi(null,i));else if(It(t),Ms(s)){if(l=s.nextSibling&&s.nextSibling.dataset,l)var h=l.dgst;l=h,i=Error(S(419)),i.stack="",i.digest=l,aa({value:i,source:null,stack:null}),t=Tl(e,t,n)}else if(ye||bi(e,t,n,!1),l=(n&e.childLanes)!==0,ye||l){if(l=te,l!==null&&(i=Zc(l,n),i!==0&&i!==d.retryLane))throw d.retryLane=i,Dn(e,i),Le(l,e,i),Co;zs(s)||Tr(),t=Tl(e,t,n)}else zs(s)?(t.flags|=192,t.child=e.child,t=null):(e=d.treeContext,ae=lt(s.nextSibling),Ce=t,G=!0,Ft=null,at=!1,e!==null&&Td(t,e),t=xs(t,i.children),t.flags|=4096);return t}return a?(Ht(),s=i.fallback,a=t.mode,d=e.child,h=d.sibling,i=Ot(d,{mode:"hidden",children:i.children}),i.subtreeFlags=d.subtreeFlags&65011712,h!==null?s=Ot(h,s):(s=bn(s,a,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Bi(null,i),i=t.child,s=e.child.memoizedState,s===null?s=Sl(n):(a=s.cachePool,a!==null?(d=ge._currentValue,a=a.parent!==d?{parent:d,pool:d}:a):a=Cd(),s={baseLanes:s.baseLanes|n,cachePool:a}),i.memoizedState=s,i.childLanes=Al(e,l,n),t.memoizedState=wl,Bi(e.child,i)):(It(t),n=e.child,e=n.sibling,n=Ot(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(l=t.deletions,l===null?(t.deletions=[e],t.flags|=16):l.push(e)),t.child=n,t.memoizedState=null,n)}function xs(e,t){return t=xr({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function xr(e,t){return e=He(22,e,null,t),e.lanes=0,e}function Tl(e,t,n){return Tn(t,e.child,null,n),e=xs(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Iu(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),ss(e.return,t,n)}function Nl(e,t,n,i,a,r){var l=e.memoizedState;l===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:a,treeForkCount:r}:(l.isBackwards=t,l.rendering=null,l.renderingStartTime=0,l.last=i,l.tail=n,l.tailMode=a,l.treeForkCount=r)}function xf(e,t,n){var i=t.pendingProps,a=i.revealOrder,r=i.tail;i=i.children;var l=de.current,s=(l&2)!==0;if(s?(l=l&1|2,t.flags|=128):l&=1,ne(de,l),Te(e,t,i,n),i=G?ia:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Iu(e,n,t);else if(e.tag===19)Iu(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"forwards":for(n=t.child,a=null;n!==null;)e=n.alternate,e!==null&&gr(e)===null&&(a=n),n=n.sibling;n=a,n===null?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Nl(t,!1,a,n,r,i);break;case"backwards":case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;a!==null;){if(e=a.alternate,e!==null&&gr(e)===null){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Nl(t,!0,n,null,r,i);break;case"together":Nl(t,!1,null,null,void 0,i);break;default:t.memoizedState=null}return t.child}function Mt(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sn|=t.lanes,!(n&t.childLanes))if(e!==null){if(bi(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(S(153));if(t.child!==null){for(e=t.child,n=Ot(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ot(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Oo(e,t){return e.lanes&t?!0:(e=e.dependencies,!!(e!==null&&pr(e)))}function C0(e,t,n){switch(t.tag){case 3:lr(t,t.stateNode.containerInfo),Qt(t,ge,e.memoizedState.cache),Sn();break;case 27:case 5:Zl(t);break;case 4:lr(t,t.stateNode.containerInfo);break;case 10:Qt(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,ps(t),null;break;case 13:var i=t.memoizedState;if(i!==null)return i.dehydrated!==null?(It(t),t.flags|=128,null):n&t.child.childLanes?vf(e,t,n):(It(t),e=Mt(e,t,n),e!==null?e.sibling:null);It(t);break;case 19:var a=(e.flags&128)!==0;if(i=(n&t.childLanes)!==0,i||(bi(e,t,n,!1),i=(n&t.childLanes)!==0),a){if(i)return xf(e,t,n);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ne(de,de.current),i)break;return null;case 22:return t.lanes=0,bf(e,t,n,t.pendingProps);case 24:Qt(t,ge,e.memoizedState.cache)}return Mt(e,t,n)}function wf(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ye=!0;else{if(!Oo(e,n)&&!(t.flags&128))return ye=!1,C0(e,t,n);ye=!!(e.flags&131072)}else ye=!1,G&&t.flags&1048576&&Ad(t,ia,t.index);switch(t.lanes=0,t.tag){case 16:e:{var i=t.pendingProps;if(e=hn(t.elementType),t.type=e,typeof e=="function")ao(e)?(i=Cn(e,i),t.tag=1,t=qu(null,t,e,i,n)):(t.tag=0,t=vs(null,t,e,i,n));else{if(e!=null){var a=e.$$typeof;if(a===Ys){t.tag=11,t=Mu(null,t,e,i,n);break e}else if(a===Vs){t.tag=14,t=Ru(null,t,e,i,n);break e}}throw t=Xl(e)||e,Error(S(306,t,""))}}return t;case 0:return vs(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,a=Cn(i,t.pendingProps),qu(e,t,i,a,n);case 3:e:{if(lr(t,t.stateNode.containerInfo),e===null)throw Error(S(387));i=t.pendingProps;var r=t.memoizedState;a=r.element,cs(e,t),Xi(t,i,null,n);var l=t.memoizedState;if(i=l.cache,Qt(t,ge,i),i!==r.cache&&os(t,[ge],n,!0),Vi(),i=l.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:l.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=Qu(e,t,i,n);break e}else if(i!==a){a=it(Error(S(424)),t),aa(a),t=Qu(e,t,i,n);break e}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(ae=lt(e.firstChild),Ce=t,G=!0,Ft=null,at=!0,n=kd(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Sn(),i===a){t=Mt(e,t,n);break e}Te(e,t,i,n)}t=t.child}return t;case 26:return $a(e,t),e===null?(n=lc(t.type,null,t.pendingProps,null))?t.memoizedState=n:G||(n=t.type,e=t.pendingProps,i=Er(Zt.current).createElement(n),i[Ne]=t,i[Be]=e,Ee(i,n,e),Se(i),t.stateNode=i):t.memoizedState=lc(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Zl(t),e===null&&G&&(i=t.stateNode=dp(t.type,t.pendingProps,Zt.current),Ce=t,at=!0,a=ae,un(t.type)?(Rs=a,ae=lt(i.firstChild)):ae=a),Te(e,t,t.pendingProps.children,n),$a(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&G&&((a=i=ae)&&(i=nh(i,t.type,t.pendingProps,at),i!==null?(t.stateNode=i,Ce=t,ae=lt(i.firstChild),at=!1,a=!0):a=!1),a||rn(t)),Zl(t),a=t.type,r=t.pendingProps,l=e!==null?e.memoizedProps:null,i=r.children,Ds(a,r)?i=null:l!==null&&Ds(a,l)&&(t.flags|=32),t.memoizedState!==null&&(a=mo(e,t,y0,null,null,n),ca._currentValue=a),$a(e,t),Te(e,t,i,n),t.child;case 6:return e===null&&G&&((e=n=ae)&&(n=ih(n,t.pendingProps,at),n!==null?(t.stateNode=n,Ce=t,ae=null,e=!0):e=!1),e||rn(t)),null;case 13:return vf(e,t,n);case 4:return lr(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=Tn(t,null,i,n):Te(e,t,i,n),t.child;case 11:return Mu(e,t,t.type,t.pendingProps,n);case 7:return Te(e,t,t.pendingProps,n),t.child;case 8:return Te(e,t,t.pendingProps.children,n),t.child;case 12:return Te(e,t,t.pendingProps.children,n),t.child;case 10:return i=t.pendingProps,Qt(t,t.type,i.value),Te(e,t,i.children,n),t.child;case 9:return a=t.type._context,i=t.pendingProps.children,An(t),a=Oe(a),i=i(a),t.flags|=1,Te(e,t,i,n),t.child;case 14:return Ru(e,t,t.type,t.pendingProps,n);case 15:return yf(e,t,t.type,t.pendingProps,n);case 19:return xf(e,t,n);case 31:return N0(e,t,n);case 22:return bf(e,t,n,t.pendingProps);case 24:return An(t),i=Oe(ge),e===null?(a=oo(),a===null&&(a=te,r=so(),a.pooledCache=r,r.refCount++,r!==null&&(a.pooledCacheLanes|=n),a=r),t.memoizedState={parent:i,cache:a},co(t),Qt(t,ge,a)):(e.lanes&n&&(cs(e,t),Xi(t,null,null,n),Vi()),a=e.memoizedState,r=t.memoizedState,a.parent!==i?(a={parent:i,cache:i},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Qt(t,ge,i)):(i=r.cache,Qt(t,ge,i),i!==a.cache&&os(t,[ge],n,!0))),Te(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(S(156,t.tag))}function bt(e){e.flags|=4}function Cl(e,t,n,i,a){if((t=(e.mode&32)!==0)&&(t=!1),t){if(e.flags|=16777216,(a&335544128)===a)if(e.stateNode.complete)e.flags|=8192;else if(Vf())e.flags|=8192;else throw xn=mr,uo}else e.flags&=-16777217}function Hu(e,t){if(t.type!=="stylesheet"||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!mp(t))if(Vf())e.flags|=8192;else throw xn=mr,uo}function Ba(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?Vc():536870912,e.lanes|=t,ci|=t)}function Di(e,t){if(!G)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null}}function ie(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags&65011712,i|=a.flags&65011712,a.return=e,a=a.sibling;else for(a=e.child;a!==null;)n|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function O0(e,t,n){var i=t.pendingProps;switch(lo(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ie(t),null;case 1:return ie(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),Et(ge),ai(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Mn(t)?bt(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,yl())),ie(t),null;case 26:var a=t.type,r=t.memoizedState;return e===null?(bt(t),r!==null?(ie(t),Hu(t,r)):(ie(t),Cl(t,a,null,i,n))):r?r!==e.memoizedState?(bt(t),ie(t),Hu(t,r)):(ie(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&bt(t),ie(t),Cl(t,a,e,i,n)),null;case 27:if(sr(t),n=Zt.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&bt(t);else{if(!i){if(t.stateNode===null)throw Error(S(166));return ie(t),null}e=mt.current,Mn(t)?gu(t):(e=dp(a,i,n),t.stateNode=e,bt(t))}return ie(t),null;case 5:if(sr(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&bt(t);else{if(!i){if(t.stateNode===null)throw Error(S(166));return ie(t),null}if(r=mt.current,Mn(t))gu(t);else{var l=Er(Zt.current);switch(r){case 1:r=l.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:r=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":r=l.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":r=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":r=l.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?l.createElement("select",{is:i.is}):l.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?l.createElement(a,{is:i.is}):l.createElement(a)}}r[Ne]=t,r[Be]=i;e:for(l=t.child;l!==null;){if(l.tag===5||l.tag===6)r.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;l.sibling===null;){if(l.return===null||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=r;e:switch(Ee(r,a,i),a){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}i&&bt(t)}}return ie(t),Cl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&bt(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(S(166));if(e=Zt.current,Mn(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,a=Ce,a!==null)switch(a.tag){case 27:case 5:i=a.memoizedProps}e[Ne]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||sp(e.nodeValue,n)),e||rn(t,!0)}else e=Er(e).createTextNode(i),e[Ne]=t,t.stateNode=e}return ie(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Mn(t),n!==null){if(e===null){if(!i)throw Error(S(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(S(557));e[Ne]=t}else Sn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ie(t),e=!1}else n=yl(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ie(t),t):(Ie(t),null);if(t.flags&128)throw Error(S(558))}return ie(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Mn(t),i!==null&&i.dehydrated!==null){if(e===null){if(!a)throw Error(S(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(S(317));a[Ne]=t}else Sn(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ie(t),a=!1}else a=yl(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ie(t),t):(Ie(t),null)}return Ie(t),t.flags&128?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,a=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(a=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==a&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ba(t,t.updateQueue),ie(t),null);case 4:return ai(),e===null&&Ro(t.stateNode.containerInfo),ie(t),null;case 10:return Et(t.type),ie(t),null;case 19:if(Ae(de),i=t.memoizedState,i===null)return ie(t),null;if(a=(t.flags&128)!==0,r=i.rendering,r===null)if(a)Di(i,!1);else{if(ue!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(r=gr(e),r!==null){for(t.flags|=128,Di(i,!1),e=r.updateQueue,t.updateQueue=e,Ba(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)wd(n,e),n=n.sibling;return ne(de,de.current&1|2),G&&St(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&Ge()>Sr&&(t.flags|=128,a=!0,Di(i,!1),t.lanes=4194304)}else{if(!a)if(e=gr(r),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Ba(t,e),Di(i,!0),i.tail===null&&i.tailMode==="hidden"&&!r.alternate&&!G)return ie(t),null}else 2*Ge()-i.renderingStartTime>Sr&&n!==536870912&&(t.flags|=128,a=!0,Di(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=Ge(),e.sibling=null,n=de.current,ne(de,a?n&1|2:n&1),G&&St(t,i.treeForkCount),e):(ie(t),null);case 22:case 23:return Ie(t),fo(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?n&536870912&&!(t.flags&128)&&(ie(t),t.subtreeFlags&6&&(t.flags|=8192)):ie(t),n=t.updateQueue,n!==null&&Ba(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Ae(vn),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Et(ge),ie(t),null;case 25:return null;case 30:return null}throw Error(S(156,t.tag))}function E0(e,t){switch(lo(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Et(ge),ai(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return sr(t),null;case 31:if(t.memoizedState!==null){if(Ie(t),t.alternate===null)throw Error(S(340));Sn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ie(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(S(340));Sn()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Ae(de),null;case 4:return ai(),null;case 10:return Et(t.type),null;case 22:case 23:return Ie(t),fo(),e!==null&&Ae(vn),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Et(ge),null;case 25:return null;default:return null}}function Sf(e,t){switch(lo(t),t.tag){case 3:Et(ge),ai();break;case 26:case 27:case 5:sr(t);break;case 4:ai();break;case 31:t.memoizedState!==null&&Ie(t);break;case 13:Ie(t);break;case 19:Ae(de);break;case 10:Et(t.type);break;case 22:case 23:Ie(t),fo(),e!==null&&Ae(vn);break;case 24:Et(ge)}}function wa(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var a=i.next;n=a;do{if((n.tag&e)===e){i=void 0;var r=n.create,l=n.inst;i=r(),l.destroy=i}n=n.next}while(n!==a)}}catch(s){F(t,t.return,s)}}function ln(e,t,n){try{var i=t.updateQueue,a=i!==null?i.lastEffect:null;if(a!==null){var r=a.next;i=r;do{if((i.tag&e)===e){var l=i.inst,s=l.destroy;if(s!==void 0){l.destroy=void 0,a=t;var d=n,h=s;try{h()}catch(b){F(a,d,b)}}}i=i.next}while(i!==r)}}catch(b){F(t,t.return,b)}}function Af(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{jd(t,n)}catch(i){F(e,e.return,i)}}}function Tf(e,t,n){n.props=Cn(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){F(e,t,i)}}function Zi(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(a){F(e,t,a)}}function pt(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(a){F(e,t,a)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(a){F(e,t,a)}else n.current=null}function Nf(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break e;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(a){F(e,e.return,a)}}function Ol(e,t,n){try{var i=e.stateNode;K0(i,e.type,n,t),i[Be]=t}catch(a){F(e,e.return,a)}}function Cf(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&un(e.type)||e.tag===4}function El(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Cf(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&un(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function ws(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Nt));else if(i!==4&&(i===27&&un(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(ws(e,t,n),e=e.sibling;e!==null;)ws(e,t,n),e=e.sibling}function wr(e,t,n){var i=e.tag;if(i===5||i===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(i!==4&&(i===27&&un(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(wr(e,t,n),e=e.sibling;e!==null;)wr(e,t,n),e=e.sibling}function Of(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);Ee(t,i,n),t[Ne]=e,t[Be]=n}catch(r){F(e,e.return,r)}}var At=!1,he=!1,kl=!1,Uu=typeof WeakSet=="function"?WeakSet:Set,we=null;function k0(e,t){if(e=e.containerInfo,Es=zr,e=pd(e),to(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var a=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var l=0,s=-1,d=-1,h=0,b=0,g=e,f=null;t:for(;;){for(var y;g!==n||a!==0&&g.nodeType!==3||(s=l+a),g!==r||i!==0&&g.nodeType!==3||(d=l+i),g.nodeType===3&&(l+=g.nodeValue.length),(y=g.firstChild)!==null;)f=g,g=y;for(;;){if(g===e)break t;if(f===n&&++h===a&&(s=l),f===r&&++b===i&&(d=l),(y=g.nextSibling)!==null)break;g=f,f=g.parentNode}g=y}n=s===-1||d===-1?null:{start:s,end:d}}else n=null}n=n||{start:0,end:0}}else n=null;for(ks={focusedElem:e,selectionRange:n},zr=!1,we=t;we!==null;)if(t=we,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,we=e;else for(;we!==null;){switch(t=we,r=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e!==null?e.events:null,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&r!==null){e=void 0,n=t,a=r.memoizedProps,r=r.memoizedState,i=n.stateNode;try{var C=Cn(n.type,a);e=i.getSnapshotBeforeUpdate(C,r),i.__reactInternalSnapshotBeforeUpdate=e}catch(T){F(n,n.return,T)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)js(e);else if(n===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":js(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(S(163))}if(e=t.sibling,e!==null){e.return=t.return,we=e;break}we=t.return}}function Ef(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:xt(e,n),i&4&&wa(5,n);break;case 1:if(xt(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(l){F(n,n.return,l)}else{var a=Cn(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(l){F(n,n.return,l)}}i&64&&Af(n),i&512&&Zi(n,n.return);break;case 3:if(xt(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{jd(e,t)}catch(l){F(n,n.return,l)}}break;case 27:t===null&&i&4&&Of(n);case 26:case 5:xt(e,n),t===null&&i&4&&Nf(n),i&512&&Zi(n,n.return);break;case 12:xt(e,n);break;case 31:xt(e,n),i&4&&jf(e,n);break;case 13:xt(e,n),i&4&&zf(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=q0.bind(null,n),ah(e,n))));break;case 22:if(i=n.memoizedState!==null||At,!i){t=t!==null&&t.memoizedState!==null||he,a=At;var r=he;At=i,(he=t)&&!r?wt(e,n,(n.subtreeFlags&8772)!==0):xt(e,n),At=a,he=r}break;case 30:break;default:xt(e,n)}}function kf(e){var t=e.alternate;t!==null&&(e.alternate=null,kf(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Fs(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var se=null,Re=!1;function vt(e,t,n){for(n=n.child;n!==null;)Df(e,t,n),n=n.sibling}function Df(e,t,n){if(Ye&&typeof Ye.onCommitFiberUnmount=="function")try{Ye.onCommitFiberUnmount(ma,n)}catch{}switch(n.tag){case 26:he||pt(n,t),vt(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:he||pt(n,t);var i=se,a=Re;un(n.type)&&(se=n.stateNode,Re=!1),vt(e,t,n),Wi(n.stateNode),se=i,Re=a;break;case 5:he||pt(n,t);case 6:if(i=se,a=Re,se=null,vt(e,t,n),se=i,Re=a,se!==null)if(Re)try{(se.nodeType===9?se.body:se.nodeName==="HTML"?se.ownerDocument.body:se).removeChild(n.stateNode)}catch(r){F(n,t,r)}else try{se.removeChild(n.stateNode)}catch(r){F(n,t,r)}break;case 18:se!==null&&(Re?(e=se,tc(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),mi(e)):tc(se,n.stateNode));break;case 4:i=se,a=Re,se=n.stateNode.containerInfo,Re=!0,vt(e,t,n),se=i,Re=a;break;case 0:case 11:case 14:case 15:ln(2,n,t),he||ln(4,n,t),vt(e,t,n);break;case 1:he||(pt(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&Tf(n,t,i)),vt(e,t,n);break;case 21:vt(e,t,n);break;case 22:he=(i=he)||n.memoizedState!==null,vt(e,t,n),he=i;break;default:vt(e,t,n)}}function jf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{mi(e)}catch(n){F(t,t.return,n)}}}function zf(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{mi(e)}catch(n){F(t,t.return,n)}}function D0(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new Uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new Uu),t;default:throw Error(S(435,e.tag))}}function qa(e,t){var n=D0(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var a=Q0.bind(null,e,i);i.then(a,a)}})}function ze(e,t){var n=t.deletions;if(n!==null)for(var i=0;i<n.length;i++){var a=n[i],r=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 27:if(un(s.type)){se=s.stateNode,Re=!1;break e}break;case 5:se=s.stateNode,Re=!1;break e;case 3:case 4:se=s.stateNode.containerInfo,Re=!0;break e}s=s.return}if(se===null)throw Error(S(160));Df(r,l,a),se=null,Re=!1,r=a.alternate,r!==null&&(r.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mf(t,e),t=t.sibling}var ut=null;function Mf(e,t){var n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:ze(t,e),Me(e),i&4&&(ln(3,e,e.return),wa(3,e),ln(5,e,e.return));break;case 1:ze(t,e),Me(e),i&512&&(he||n===null||pt(n,n.return)),i&64&&At&&(e=e.updateQueue,e!==null&&(i=e.callbacks,i!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?i:n.concat(i))));break;case 26:var a=ut;if(ze(t,e),Me(e),i&512&&(he||n===null||pt(n,n.return)),i&4){var r=n!==null?n.memoizedState:null;if(i=e.memoizedState,n===null)if(i===null)if(e.stateNode===null){e:{i=e.type,n=e.memoizedProps,a=a.ownerDocument||a;t:switch(i){case"title":r=a.getElementsByTagName("title")[0],(!r||r[ya]||r[Ne]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=a.createElement(i),a.head.insertBefore(r,a.querySelector("head > title"))),Ee(r,i,n),r[Ne]=e,Se(r),i=r;break e;case"link":var l=oc("link","href",a).get(i+(n.href||""));if(l){for(var s=0;s<l.length;s++)if(r=l[s],r.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&r.getAttribute("rel")===(n.rel==null?null:n.rel)&&r.getAttribute("title")===(n.title==null?null:n.title)&&r.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){l.splice(s,1);break t}}r=a.createElement(i),Ee(r,i,n),a.head.appendChild(r);break;case"meta":if(l=oc("meta","content",a).get(i+(n.content||""))){for(s=0;s<l.length;s++)if(r=l[s],r.getAttribute("content")===(n.content==null?null:""+n.content)&&r.getAttribute("name")===(n.name==null?null:n.name)&&r.getAttribute("property")===(n.property==null?null:n.property)&&r.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute("charset")===(n.charSet==null?null:n.charSet)){l.splice(s,1);break t}}r=a.createElement(i),Ee(r,i,n),a.head.appendChild(r);break;default:throw Error(S(468,i))}r[Ne]=e,Se(r),i=r}e.stateNode=i}else uc(a,e.type,e.stateNode);else e.stateNode=sc(a,i,e.memoizedProps);else r!==i?(r===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):r.count--,i===null?uc(a,e.type,e.stateNode):sc(a,i,e.memoizedProps)):i===null&&e.stateNode!==null&&Ol(e,e.memoizedProps,n.memoizedProps)}break;case 27:ze(t,e),Me(e),i&512&&(he||n===null||pt(n,n.return)),n!==null&&i&4&&Ol(e,e.memoizedProps,n.memoizedProps);break;case 5:if(ze(t,e),Me(e),i&512&&(he||n===null||pt(n,n.return)),e.flags&32){a=e.stateNode;try{li(a,"")}catch(C){F(e,e.return,C)}}i&4&&e.stateNode!=null&&(a=e.memoizedProps,Ol(e,a,n!==null?n.memoizedProps:a)),i&1024&&(kl=!0);break;case 6:if(ze(t,e),Me(e),i&4){if(e.stateNode===null)throw Error(S(162));i=e.memoizedProps,n=e.stateNode;try{n.nodeValue=i}catch(C){F(e,e.return,C)}}break;case 3:if(nr=null,a=ut,ut=kr(t.containerInfo),ze(t,e),ut=a,Me(e),i&4&&n!==null&&n.memoizedState.isDehydrated)try{mi(t.containerInfo)}catch(C){F(e,e.return,C)}kl&&(kl=!1,Rf(e));break;case 4:i=ut,ut=kr(e.stateNode.containerInfo),ze(t,e),Me(e),ut=i;break;case 12:ze(t,e),Me(e);break;case 31:ze(t,e),Me(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,qa(e,i)));break;case 13:ze(t,e),Me(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(Zr=Ge()),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,qa(e,i)));break;case 22:a=e.memoizedState!==null;var d=n!==null&&n.memoizedState!==null,h=At,b=he;if(At=h||a,he=b||d,ze(t,e),he=b,At=h,Me(e),i&8192)e:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||d||At||he||gn(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){d=n=t;try{if(r=d.stateNode,a)l=r.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none";else{s=d.stateNode;var g=d.memoizedProps.style,f=g!=null&&g.hasOwnProperty("display")?g.display:null;s.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(C){F(d,d.return,C)}}}else if(t.tag===6){if(n===null){d=t;try{d.stateNode.nodeValue=a?"":d.memoizedProps}catch(C){F(d,d.return,C)}}}else if(t.tag===18){if(n===null){d=t;try{var y=d.stateNode;a?nc(y,!0):nc(d.stateNode,!1)}catch(C){F(d,d.return,C)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}i&4&&(i=e.updateQueue,i!==null&&(n=i.retryQueue,n!==null&&(i.retryQueue=null,qa(e,n))));break;case 19:ze(t,e),Me(e),i&4&&(i=e.updateQueue,i!==null&&(e.updateQueue=null,qa(e,i)));break;case 30:break;case 21:break;default:ze(t,e),Me(e)}}function Me(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Cf(i)){n=i;break}i=i.return}if(n==null)throw Error(S(160));switch(n.tag){case 27:var a=n.stateNode,r=El(e);wr(e,r,a);break;case 5:var l=n.stateNode;n.flags&32&&(li(l,""),n.flags&=-33);var s=El(e);wr(e,s,l);break;case 3:case 4:var d=n.stateNode.containerInfo,h=El(e);ws(e,h,d);break;default:throw Error(S(161))}}catch(b){F(e,e.return,b)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Rf(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Rf(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xt(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Ef(e,t.alternate,t),t=t.sibling}function gn(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:ln(4,t,t.return),gn(t);break;case 1:pt(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount=="function"&&Tf(t,t.return,n),gn(t);break;case 27:Wi(t.stateNode);case 26:case 5:pt(t,t.return),gn(t);break;case 22:t.memoizedState===null&&gn(t);break;case 30:gn(t);break;default:gn(t)}e=e.sibling}}function wt(e,t,n){for(n=n&&(t.subtreeFlags&8772)!==0,t=t.child;t!==null;){var i=t.alternate,a=e,r=t,l=r.flags;switch(r.tag){case 0:case 11:case 15:wt(a,r,n),wa(4,r);break;case 1:if(wt(a,r,n),i=r,a=i.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(h){F(i,i.return,h)}if(i=r,a=i.updateQueue,a!==null){var s=i.stateNode;try{var d=a.shared.hiddenCallbacks;if(d!==null)for(a.shared.hiddenCallbacks=null,a=0;a<d.length;a++)Dd(d[a],s)}catch(h){F(i,i.return,h)}}n&&l&64&&Af(r),Zi(r,r.return);break;case 27:Of(r);case 26:case 5:wt(a,r,n),n&&i===null&&l&4&&Nf(r),Zi(r,r.return);break;case 12:wt(a,r,n);break;case 31:wt(a,r,n),n&&l&4&&jf(a,r);break;case 13:wt(a,r,n),n&&l&4&&zf(a,r);break;case 22:r.memoizedState===null&&wt(a,r,n),Zi(r,r.return);break;case 30:break;default:wt(a,r,n)}t=t.sibling}}function Eo(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&va(n))}function ko(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&va(e))}function ot(e,t,n,i){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)_f(e,t,n,i),t=t.sibling}function _f(e,t,n,i){var a=t.flags;switch(t.tag){case 0:case 11:case 15:ot(e,t,n,i),a&2048&&wa(9,t);break;case 1:ot(e,t,n,i);break;case 3:ot(e,t,n,i),a&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&va(e)));break;case 12:if(a&2048){ot(e,t,n,i),e=t.stateNode;try{var r=t.memoizedProps,l=r.id,s=r.onPostCommit;typeof s=="function"&&s(l,t.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(d){F(t,t.return,d)}}else ot(e,t,n,i);break;case 31:ot(e,t,n,i);break;case 13:ot(e,t,n,i);break;case 23:break;case 22:r=t.stateNode,l=t.alternate,t.memoizedState!==null?r._visibility&2?ot(e,t,n,i):Fi(e,t):r._visibility&2?ot(e,t,n,i):(r._visibility|=2,Ln(e,t,n,i,(t.subtreeFlags&10256)!==0||!1)),a&2048&&Eo(l,t);break;case 24:ot(e,t,n,i),a&2048&&ko(t.alternate,t);break;default:ot(e,t,n,i)}}function Ln(e,t,n,i,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,l=t,s=n,d=i,h=l.flags;switch(l.tag){case 0:case 11:case 15:Ln(r,l,s,d,a),wa(8,l);break;case 23:break;case 22:var b=l.stateNode;l.memoizedState!==null?b._visibility&2?Ln(r,l,s,d,a):Fi(r,l):(b._visibility|=2,Ln(r,l,s,d,a)),a&&h&2048&&Eo(l.alternate,l);break;case 24:Ln(r,l,s,d,a),a&&h&2048&&ko(l.alternate,l);break;default:Ln(r,l,s,d,a)}t=t.sibling}}function Fi(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,a=i.flags;switch(i.tag){case 22:Fi(n,i),a&2048&&Eo(i.alternate,i);break;case 24:Fi(n,i),a&2048&&ko(i.alternate,i);break;default:Fi(n,i)}t=t.sibling}}var qi=8192;function Rn(e,t,n){if(e.subtreeFlags&qi)for(e=e.child;e!==null;)Lf(e,t,n),e=e.sibling}function Lf(e,t,n){switch(e.tag){case 26:Rn(e,t,n),e.flags&qi&&e.memoizedState!==null&&gh(n,ut,e.memoizedState,e.memoizedProps);break;case 5:Rn(e,t,n);break;case 3:case 4:var i=ut;ut=kr(e.stateNode.containerInfo),Rn(e,t,n),ut=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=qi,qi=16777216,Rn(e,t,n),qi=i):Rn(e,t,n));break;default:Rn(e,t,n)}}function Bf(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function ji(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];we=i,Qf(i,e)}Bf(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)qf(e),e=e.sibling}function qf(e){switch(e.tag){case 0:case 11:case 15:ji(e),e.flags&2048&&ln(9,e,e.return);break;case 3:ji(e);break;case 12:ji(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,er(e)):ji(e);break;default:ji(e)}}function er(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];we=i,Qf(i,e)}Bf(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ln(8,t,t.return),er(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,er(t));break;default:er(t)}e=e.sibling}}function Qf(e,t){for(;we!==null;){var n=we;switch(n.tag){case 0:case 11:case 15:ln(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:va(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,we=i;else e:for(n=e;we!==null;){i=we;var a=i.sibling,r=i.return;if(kf(i),i===n){we=null;break e}if(a!==null){a.return=r,we=a;break e}we=r}}}var j0={getCacheForType:function(e){var t=Oe(ge),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Oe(ge).controller.signal}},z0=typeof WeakMap=="function"?WeakMap:Map,V=0,te=null,I=null,H=0,Z=0,Qe=null,Vt=!1,xi=!1,Do=!1,Rt=0,ue=0,sn=0,wn=0,jo=0,Ue=0,ci=0,Ki=null,_e=null,Ss=!1,Zr=0,If=0,Sr=1/0,Ar=null,Wt=null,ve=0,$t=null,di=null,kt=0,As=0,Ts=null,Hf=null,Ji=0,Ns=null;function Xe(){return V&2&&H!==0?H&-H:M.T!==null?Mo():Fc()}function Uf(){if(Ue===0)if(!(H&536870912)||G){var e=Da;Da<<=1,!(Da&3932160)&&(Da=262144),Ue=e}else Ue=536870912;return e=Ze.current,e!==null&&(e.flags|=32),Ue}function Le(e,t,n){(e===te&&(Z===2||Z===9)||e.cancelPendingCommit!==null)&&(fi(e,0),Xt(e,H,Ue,!1)),ga(e,n),(!(V&2)||e!==te)&&(e===te&&(!(V&2)&&(wn|=n),ue===4&&Xt(e,H,Ue,!1)),gt(e))}function Gf(e,t,n){if(V&6)throw Error(S(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||ha(e,t),a=i?_0(e,t):Dl(e,t,!0),r=i;do{if(a===0){xi&&!i&&Xt(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!M0(n)){a=Dl(e,t,!1),r=!1;continue}if(a===2){if(r=t,e.errorRecoveryDisabledLanes&r)var l=0;else l=e.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){t=l;e:{var s=e;a=Ki;var d=s.current.memoizedState.isDehydrated;if(d&&(fi(s,l).flags|=256),l=Dl(s,l,!1),l!==2){if(Do&&!d){s.errorRecoveryDisabledLanes|=r,wn|=r,a=4;break e}r=_e,_e=a,r!==null&&(_e===null?_e=r:_e.push.apply(_e,r))}a=l}if(r=!1,a!==2)continue}}if(a===1){fi(e,0),Xt(e,t,0,!0);break}e:{switch(i=e,r=a,r){case 0:case 1:throw Error(S(345));case 4:if((t&4194048)!==t)break;case 6:Xt(i,t,Ue,!Vt);break e;case 2:_e=null;break;case 3:case 5:break;default:throw Error(S(329))}if((t&62914560)===t&&(a=Zr+300-Ge(),10<a)){if(Xt(i,t,Ue,!Vt),Br(i,0,!0)!==0)break e;kt=t,i.timeoutHandle=up(Gu.bind(null,i,n,_e,Ar,Ss,t,Ue,wn,ci,Vt,r,"Throttled",-0,0),a);break e}Gu(i,n,_e,Ar,Ss,t,Ue,wn,ci,Vt,r,null,-0,0)}}break}while(!0);gt(e)}function Gu(e,t,n,i,a,r,l,s,d,h,b,g,f,y){if(e.timeoutHandle=-1,g=t.subtreeFlags,g&8192||(g&16785408)===16785408){g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Nt},Lf(t,r,g);var C=(r&62914560)===r?Zr-Ge():(r&4194048)===r?If-Ge():0;if(C=yh(g,C),C!==null){kt=r,e.cancelPendingCommit=C(Vu.bind(null,e,t,r,n,i,a,l,s,d,b,g,null,f,y)),Xt(e,r,l,!h);return}}Vu(e,t,r,n,i,a,l,s,d)}function M0(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var a=n[i],r=a.getSnapshot;a=a.value;try{if(!Pe(r(),a))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Xt(e,t,n,i){t&=~jo,t&=~wn,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var a=t;0<a;){var r=31-Ve(a),l=1<<r;i[r]=-1,a&=~l}n!==0&&Xc(e,n,t)}function Fr(){return V&6?!0:(Sa(0),!1)}function zo(){if(I!==null){if(Z===0)var e=I.return;else e=I,Ct=jn=null,yo(e),ei=null,ra=0,e=I;for(;e!==null;)Sf(e.alternate,e),e=e.return;I=null}}function fi(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,$0(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),kt=0,zo(),te=e,I=n=Ot(e.current,null),H=t,Z=0,Qe=null,Vt=!1,xi=ha(e,t),Do=!1,ci=Ue=jo=wn=sn=ue=0,_e=Ki=null,Ss=!1,t&8&&(t|=t&32);var i=e.entangledLanes;if(i!==0)for(e=e.entanglements,i&=t;0<i;){var a=31-Ve(i),r=1<<a;t|=e[a],i&=~r}return Rt=t,Hr(),n}function Yf(e,t){q=null,M.H=sa,t===vi||t===Gr?(t=wu(),Z=3):t===uo?(t=wu(),Z=4):Z=t===Co?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Qe=t,I===null&&(ue=1,vr(e,it(t,e.current)))}function Vf(){var e=Ze.current;return e===null?!0:(H&4194048)===H?rt===null:(H&62914560)===H||H&536870912?e===rt:!1}function Xf(){var e=M.H;return M.H=sa,e===null?sa:e}function Pf(){var e=M.A;return M.A=j0,e}function Tr(){ue=4,Vt||(H&4194048)!==H&&Ze.current!==null||(xi=!0),!(sn&134217727)&&!(wn&134217727)||te===null||Xt(te,H,Ue,!1)}function Dl(e,t,n){var i=V;V|=2;var a=Xf(),r=Pf();(te!==e||H!==t)&&(Ar=null,fi(e,t)),t=!1;var l=ue;e:do try{if(Z!==0&&I!==null){var s=I,d=Qe;switch(Z){case 8:zo(),l=6;break e;case 3:case 2:case 9:case 6:Ze.current===null&&(t=!0);var h=Z;if(Z=0,Qe=null,Fn(e,s,d,h),n&&xi){l=0;break e}break;default:h=Z,Z=0,Qe=null,Fn(e,s,d,h)}}R0(),l=ue;break}catch(b){Yf(e,b)}while(!0);return t&&e.shellSuspendCounter++,Ct=jn=null,V=i,M.H=a,M.A=r,I===null&&(te=null,H=0,Hr()),l}function R0(){for(;I!==null;)Zf(I)}function _0(e,t){var n=V;V|=2;var i=Xf(),a=Pf();te!==e||H!==t?(Ar=null,Sr=Ge()+500,fi(e,t)):xi=ha(e,t);e:do try{if(Z!==0&&I!==null){t=I;var r=Qe;t:switch(Z){case 1:Z=0,Qe=null,Fn(e,t,r,1);break;case 2:case 9:if(xu(r)){Z=0,Qe=null,Yu(t);break}t=function(){Z!==2&&Z!==9||te!==e||(Z=7),gt(e)},r.then(t,t);break e;case 3:Z=7;break e;case 4:Z=5;break e;case 7:xu(r)?(Z=0,Qe=null,Yu(t)):(Z=0,Qe=null,Fn(e,t,r,7));break;case 5:var l=null;switch(I.tag){case 26:l=I.memoizedState;case 5:case 27:var s=I;if(l?mp(l):s.stateNode.complete){Z=0,Qe=null;var d=s.sibling;if(d!==null)I=d;else{var h=s.return;h!==null?(I=h,Kr(h)):I=null}break t}}Z=0,Qe=null,Fn(e,t,r,5);break;case 6:Z=0,Qe=null,Fn(e,t,r,6);break;case 8:zo(),ue=6;break e;default:throw Error(S(462))}}L0();break}catch(b){Yf(e,b)}while(!0);return Ct=jn=null,M.H=i,M.A=a,V=n,I!==null?0:(te=null,H=0,Hr(),ue)}function L0(){for(;I!==null&&!rm();)Zf(I)}function Zf(e){var t=wf(e.alternate,e,Rt);e.memoizedProps=e.pendingProps,t===null?Kr(e):I=t}function Yu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Bu(n,t,t.pendingProps,t.type,void 0,H);break;case 11:t=Bu(n,t,t.pendingProps,t.type.render,t.ref,H);break;case 5:yo(t);default:Sf(n,t),t=I=wd(t,Rt),t=wf(n,t,Rt)}e.memoizedProps=e.pendingProps,t===null?Kr(e):I=t}function Fn(e,t,n,i){Ct=jn=null,yo(t),ei=null,ra=0;var a=t.return;try{if(T0(e,a,t,n,H)){ue=1,vr(e,it(n,e.current)),I=null;return}}catch(r){if(a!==null)throw I=a,r;ue=1,vr(e,it(n,e.current)),I=null;return}t.flags&32768?(G||i===1?e=!0:xi||H&536870912?e=!1:(Vt=e=!0,(i===2||i===9||i===3||i===6)&&(i=Ze.current,i!==null&&i.tag===13&&(i.flags|=16384))),Ff(t,e)):Kr(t)}function Kr(e){var t=e;do{if(t.flags&32768){Ff(t,Vt);return}e=t.return;var n=O0(t.alternate,t,Rt);if(n!==null){I=n;return}if(t=t.sibling,t!==null){I=t;return}I=t=e}while(t!==null);ue===0&&(ue=5)}function Ff(e,t){do{var n=E0(e.alternate,e);if(n!==null){n.flags&=32767,I=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){I=e;return}I=e=n}while(e!==null);ue=6,I=null}function Vu(e,t,n,i,a,r,l,s,d){e.cancelPendingCommit=null;do Jr();while(ve!==0);if(V&6)throw Error(S(327));if(t!==null){if(t===e.current)throw Error(S(177));if(r=t.lanes|t.childLanes,r|=no,hm(e,n,r,l,s,d),e===te&&(I=te=null,H=0),di=t,$t=e,kt=n,As=r,Ts=a,Hf=i,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,I0(or,function(){return ep(),null})):(e.callbackNode=null,e.callbackPriority=0),i=(t.flags&13878)!==0,t.subtreeFlags&13878||i){i=M.T,M.T=null,a=X.p,X.p=2,l=V,V|=4;try{k0(e,t,n)}finally{V=l,X.p=a,M.T=i}}ve=1,Kf(),Jf(),Wf()}}function Kf(){if(ve===1){ve=0;var e=$t,t=di,n=(t.flags&13878)!==0;if(t.subtreeFlags&13878||n){n=M.T,M.T=null;var i=X.p;X.p=2;var a=V;V|=4;try{Mf(t,e);var r=ks,l=pd(e.containerInfo),s=r.focusedElem,d=r.selectionRange;if(l!==s&&s&&s.ownerDocument&&fd(s.ownerDocument.documentElement,s)){if(d!==null&&to(s)){var h=d.start,b=d.end;if(b===void 0&&(b=h),"selectionStart"in s)s.selectionStart=h,s.selectionEnd=Math.min(b,s.value.length);else{var g=s.ownerDocument||document,f=g&&g.defaultView||window;if(f.getSelection){var y=f.getSelection(),C=s.textContent.length,T=Math.min(d.start,C),A=d.end===void 0?T:Math.min(d.end,C);!y.extend&&T>A&&(l=A,A=T,T=l);var m=pu(s,T),u=pu(s,A);if(m&&u&&(y.rangeCount!==1||y.anchorNode!==m.node||y.anchorOffset!==m.offset||y.focusNode!==u.node||y.focusOffset!==u.offset)){var c=g.createRange();c.setStart(m.node,m.offset),y.removeAllRanges(),T>A?(y.addRange(c),y.extend(u.node,u.offset)):(c.setEnd(u.node,u.offset),y.addRange(c))}}}}for(g=[],y=s;y=y.parentNode;)y.nodeType===1&&g.push({element:y,left:y.scrollLeft,top:y.scrollTop});for(typeof s.focus=="function"&&s.focus(),s=0;s<g.length;s++){var p=g[s];p.element.scrollLeft=p.left,p.element.scrollTop=p.top}}zr=!!Es,ks=Es=null}finally{V=a,X.p=i,M.T=n}}e.current=t,ve=2}}function Jf(){if(ve===2){ve=0;var e=$t,t=di,n=(t.flags&8772)!==0;if(t.subtreeFlags&8772||n){n=M.T,M.T=null;var i=X.p;X.p=2;var a=V;V|=4;try{Ef(e,t.alternate,t)}finally{V=a,X.p=i,M.T=n}}ve=3}}function Wf(){if(ve===4||ve===3){ve=0,lm();var e=$t,t=di,n=kt,i=Hf;t.subtreeFlags&10256||t.flags&10256?ve=5:(ve=0,di=$t=null,$f(e,e.pendingLanes));var a=e.pendingLanes;if(a===0&&(Wt=null),Zs(n),t=t.stateNode,Ye&&typeof Ye.onCommitFiberRoot=="function")try{Ye.onCommitFiberRoot(ma,t,void 0,(t.current.flags&128)===128)}catch{}if(i!==null){t=M.T,a=X.p,X.p=2,M.T=null;try{for(var r=e.onRecoverableError,l=0;l<i.length;l++){var s=i[l];r(s.value,{componentStack:s.stack})}}finally{M.T=t,X.p=a}}kt&3&&Jr(),gt(e),a=e.pendingLanes,n&261930&&a&42?e===Ns?Ji++:(Ji=0,Ns=e):Ji=0,Sa(0)}}function $f(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,va(t)))}function Jr(){return Kf(),Jf(),Wf(),ep()}function ep(){if(ve!==5)return!1;var e=$t,t=As;As=0;var n=Zs(kt),i=M.T,a=X.p;try{X.p=32>n?32:n,M.T=null,n=Ts,Ts=null;var r=$t,l=kt;if(ve=0,di=$t=null,kt=0,V&6)throw Error(S(331));var s=V;if(V|=4,qf(r.current),_f(r,r.current,l,n),V=s,Sa(0,!1),Ye&&typeof Ye.onPostCommitFiberRoot=="function")try{Ye.onPostCommitFiberRoot(ma,r)}catch{}return!0}finally{X.p=a,M.T=i,$f(e,t)}}function Xu(e,t,n){t=it(n,t),t=bs(e.stateNode,t,2),e=Jt(e,t,2),e!==null&&(ga(e,2),gt(e))}function F(e,t,n){if(e.tag===3)Xu(e,e,n);else for(;t!==null;){if(t.tag===3){Xu(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wt===null||!Wt.has(i))){e=it(n,e),n=hf(2),i=Jt(t,n,2),i!==null&&(gf(n,i,t,e),ga(i,2),gt(i));break}}t=t.return}}function jl(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new z0;var a=new Set;i.set(t,a)}else a=i.get(t),a===void 0&&(a=new Set,i.set(t,a));a.has(n)||(Do=!0,a.add(n),e=B0.bind(null,e,t,n),t.then(e,e))}function B0(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,te===e&&(H&n)===n&&(ue===4||ue===3&&(H&62914560)===H&&300>Ge()-Zr?!(V&2)&&fi(e,0):jo|=n,ci===H&&(ci=0)),gt(e)}function tp(e,t){t===0&&(t=Vc()),e=Dn(e,t),e!==null&&(ga(e,t),gt(e))}function q0(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),tp(e,n)}function Q0(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(S(314))}i!==null&&i.delete(t),tp(e,n)}function I0(e,t){return Xs(e,t)}var Nr=null,Bn=null,Cs=!1,Cr=!1,zl=!1,Pt=0;function gt(e){e!==Bn&&e.next===null&&(Bn===null?Nr=Bn=e:Bn=Bn.next=e),Cr=!0,Cs||(Cs=!0,U0())}function Sa(e,t){if(!zl&&Cr){zl=!0;do for(var n=!1,i=Nr;i!==null;){if(e!==0){var a=i.pendingLanes;if(a===0)var r=0;else{var l=i.suspendedLanes,s=i.pingedLanes;r=(1<<31-Ve(42|e)+1)-1,r&=a&~(l&~s),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,Pu(i,r))}else r=H,r=Br(i,i===te?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),!(r&3)||ha(i,r)||(n=!0,Pu(i,r));i=i.next}while(n);zl=!1}}function H0(){np()}function np(){Cr=Cs=!1;var e=0;Pt!==0&&W0()&&(e=Pt);for(var t=Ge(),n=null,i=Nr;i!==null;){var a=i.next,r=ip(i,t);r===0?(i.next=null,n===null?Nr=a:n.next=a,a===null&&(Bn=n)):(n=i,(e!==0||r&3)&&(Cr=!0)),i=a}ve!==0&&ve!==5||Sa(e),Pt!==0&&(Pt=0)}function ip(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,a=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var l=31-Ve(r),s=1<<l,d=a[l];d===-1?(!(s&n)||s&i)&&(a[l]=mm(s,t)):d<=t&&(e.expiredLanes|=s),r&=~s}if(t=te,n=H,n=Br(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(Z===2||Z===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&ll(i),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||ha(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&ll(i),Zs(n)){case 2:case 8:n=Gc;break;case 32:n=or;break;case 268435456:n=Yc;break;default:n=or}return i=ap.bind(null,e),n=Xs(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&ll(i),e.callbackPriority=2,e.callbackNode=null,2}function ap(e,t){if(ve!==0&&ve!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Jr()&&e.callbackNode!==n)return null;var i=H;return i=Br(e,e===te?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Gf(e,i,t),ip(e,Ge()),e.callbackNode!=null&&e.callbackNode===n?ap.bind(null,e):null)}function Pu(e,t){if(Jr())return null;Gf(e,t,!0)}function U0(){eh(function(){V&6?Xs(Uc,H0):np()})}function Mo(){if(Pt===0){var e=si;e===0&&(e=ka,ka<<=1,!(ka&261888)&&(ka=256)),Pt=e}return Pt}function Zu(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Va(""+e)}function Fu(e,t){var n=t.ownerDocument.createElement("input");return n.name=t.name,n.value=t.value,e.id&&n.setAttribute("form",e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function G0(e,t,n,i,a){if(t==="submit"&&n&&n.stateNode===a){var r=Zu((a[Be]||null).action),l=i.submitter;l&&(t=(t=l[Be]||null)?Zu(t.formAction):l.getAttribute("formAction"),t!==null&&(r=t,l=null));var s=new qr("action","action",null,i,a);e.push({event:s,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Pt!==0){var d=l?Fu(a,l):new FormData(a);gs(n,{pending:!0,data:d,method:a.method,action:r},null,d)}}else typeof r=="function"&&(s.preventDefault(),d=l?Fu(a,l):new FormData(a),gs(n,{pending:!0,data:d,method:a.method,action:r},r,d))},currentTarget:a}]})}}for(var Ml=0;Ml<as.length;Ml++){var Rl=as[Ml],Y0=Rl.toLowerCase(),V0=Rl[0].toUpperCase()+Rl.slice(1);ct(Y0,"on"+V0)}ct(hd,"onAnimationEnd");ct(gd,"onAnimationIteration");ct(yd,"onAnimationStart");ct("dblclick","onDoubleClick");ct("focusin","onFocus");ct("focusout","onBlur");ct(s0,"onTransitionRun");ct(o0,"onTransitionStart");ct(u0,"onTransitionCancel");ct(bd,"onTransitionEnd");ri("onMouseEnter",["mouseout","mouseover"]);ri("onMouseLeave",["mouseout","mouseover"]);ri("onPointerEnter",["pointerout","pointerover"]);ri("onPointerLeave",["pointerout","pointerover"]);On("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));On("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));On("onBeforeInput",["compositionend","keypress","textInput","paste"]);On("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));On("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));On("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),X0=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oa));function rp(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],a=i.event;i=i.listeners;e:{var r=void 0;if(t)for(var l=i.length-1;0<=l;l--){var s=i[l],d=s.instance,h=s.currentTarget;if(s=s.listener,d!==r&&a.isPropagationStopped())break e;r=s,a.currentTarget=h;try{r(a)}catch(b){cr(b)}a.currentTarget=null,r=d}else for(l=0;l<i.length;l++){if(s=i[l],d=s.instance,h=s.currentTarget,s=s.listener,d!==r&&a.isPropagationStopped())break e;r=s,a.currentTarget=h;try{r(a)}catch(b){cr(b)}a.currentTarget=null,r=d}}}}function Q(e,t){var n=t[Kl];n===void 0&&(n=t[Kl]=new Set);var i=e+"__bubble";n.has(i)||(lp(t,e,2,!1),n.add(i))}function _l(e,t,n){var i=0;t&&(i|=4),lp(n,e,i,t)}var Qa="_reactListening"+Math.random().toString(36).slice(2);function Ro(e){if(!e[Qa]){e[Qa]=!0,Kc.forEach(function(n){n!=="selectionchange"&&(X0.has(n)||_l(n,!1,e),_l(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Qa]||(t[Qa]=!0,_l("selectionchange",!1,t))}}function lp(e,t,n,i){switch(vp(t)){case 2:var a=xh;break;case 8:a=wh;break;default:a=qo}n=a.bind(null,t,n,e),a=void 0,!ts||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),i?a!==void 0?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):a!==void 0?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function Ll(e,t,n,i,a){var r=i;if(!(t&1)&&!(t&2)&&i!==null)e:for(;;){if(i===null)return;var l=i.tag;if(l===3||l===4){var s=i.stateNode.containerInfo;if(s===a)break;if(l===4)for(l=i.return;l!==null;){var d=l.tag;if((d===3||d===4)&&l.stateNode.containerInfo===a)return;l=l.return}for(;s!==null;){if(l=In(s),l===null)return;if(d=l.tag,d===5||d===6||d===26||d===27){i=r=l;continue e}s=s.parentNode}}i=i.return}ad(function(){var h=r,b=Js(n),g=[];e:{var f=vd.get(e);if(f!==void 0){var y=qr,C=e;switch(e){case"keypress":if(Pa(n)===0)break e;case"keydown":case"keyup":y=Qm;break;case"focusin":C="focus",y=dl;break;case"focusout":C="blur",y=dl;break;case"beforeblur":case"afterblur":y=dl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=iu;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Om;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=Um;break;case hd:case gd:case yd:y=Dm;break;case bd:y=Ym;break;case"scroll":case"scrollend":y=Nm;break;case"wheel":y=Xm;break;case"copy":case"cut":case"paste":y=zm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=ru;break;case"toggle":case"beforetoggle":y=Zm}var T=(t&4)!==0,A=!T&&(e==="scroll"||e==="scrollend"),m=T?f!==null?f+"Capture":null:f;T=[];for(var u=h,c;u!==null;){var p=u;if(c=p.stateNode,p=p.tag,p!==5&&p!==26&&p!==27||c===null||m===null||(p=ea(u,m),p!=null&&T.push(ua(u,p,c))),A)break;u=u.return}0<T.length&&(f=new y(f,C,null,n,b),g.push({event:f,listeners:T}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",y=e==="mouseout"||e==="pointerout",f&&n!==es&&(C=n.relatedTarget||n.fromElement)&&(In(C)||C[gi]))break e;if((y||f)&&(f=b.window===b?b:(f=b.ownerDocument)?f.defaultView||f.parentWindow:window,y?(C=n.relatedTarget||n.toElement,y=h,C=C?In(C):null,C!==null&&(A=pa(C),T=C.tag,C!==A||T!==5&&T!==27&&T!==6)&&(C=null)):(y=null,C=h),y!==C)){if(T=iu,p="onMouseLeave",m="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(T=ru,p="onPointerLeave",m="onPointerEnter",u="pointer"),A=y==null?f:Li(y),c=C==null?f:Li(C),f=new T(p,u+"leave",y,n,b),f.target=A,f.relatedTarget=c,p=null,In(b)===h&&(T=new T(m,u+"enter",C,n,b),T.target=c,T.relatedTarget=A,p=T),A=p,y&&C)t:{for(T=P0,m=y,u=C,c=0,p=m;p;p=T(p))c++;p=0;for(var v=u;v;v=T(v))p++;for(;0<c-p;)m=T(m),c--;for(;0<p-c;)u=T(u),p--;for(;c--;){if(m===u||u!==null&&m===u.alternate){T=m;break t}m=T(m),u=T(u)}T=null}else T=null;y!==null&&Ku(g,f,y,T,!1),C!==null&&A!==null&&Ku(g,A,C,T,!0)}}e:{if(f=h?Li(h):window,y=f.nodeName&&f.nodeName.toLowerCase(),y==="select"||y==="input"&&f.type==="file")var w=uu;else if(ou(f))if(cd)w=a0;else{w=n0;var x=t0}else y=f.nodeName,!y||y.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?h&&Ks(h.elementType)&&(w=uu):w=i0;if(w&&(w=w(e,h))){ud(g,w,n,b);break e}x&&x(e,f,h),e==="focusout"&&h&&f.type==="number"&&h.memoizedProps.value!=null&&$l(f,"number",f.value)}switch(x=h?Li(h):window,e){case"focusin":(ou(x)||x.contentEditable==="true")&&(Gn=x,ns=h,Ui=null);break;case"focusout":Ui=ns=Gn=null;break;case"mousedown":is=!0;break;case"contextmenu":case"mouseup":case"dragend":is=!1,mu(g,n,b);break;case"selectionchange":if(l0)break;case"keydown":case"keyup":mu(g,n,b)}var E;if(eo)e:{switch(e){case"compositionstart":var O="onCompositionStart";break e;case"compositionend":O="onCompositionEnd";break e;case"compositionupdate":O="onCompositionUpdate";break e}O=void 0}else Un?sd(e,n)&&(O="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(O="onCompositionStart");O&&(ld&&n.locale!=="ko"&&(Un||O!=="onCompositionStart"?O==="onCompositionEnd"&&Un&&(E=rd()):(Yt=b,Ws="value"in Yt?Yt.value:Yt.textContent,Un=!0)),x=Or(h,O),0<x.length&&(O=new au(O,e,null,n,b),g.push({event:O,listeners:x}),E?O.data=E:(E=od(n),E!==null&&(O.data=E)))),(E=Km?Jm(e,n):Wm(e,n))&&(O=Or(h,"onBeforeInput"),0<O.length&&(x=new au("onBeforeInput","beforeinput",null,n,b),g.push({event:x,listeners:O}),x.data=E)),G0(g,e,h,n,b)}rp(g,t)})}function ua(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Or(e,t){for(var n=t+"Capture",i=[];e!==null;){var a=e,r=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||r===null||(a=ea(e,n),a!=null&&i.unshift(ua(e,a,r)),a=ea(e,t),a!=null&&i.push(ua(e,a,r))),e.tag===3)return i;e=e.return}return[]}function P0(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Ku(e,t,n,i,a){for(var r=t._reactName,l=[];n!==null&&n!==i;){var s=n,d=s.alternate,h=s.stateNode;if(s=s.tag,d!==null&&d===i)break;s!==5&&s!==26&&s!==27||h===null||(d=h,a?(h=ea(n,r),h!=null&&l.unshift(ua(n,h,d))):a||(h=ea(n,r),h!=null&&l.push(ua(n,h,d)))),n=n.return}l.length!==0&&e.push({event:t,listeners:l})}var Z0=/\r\n?/g,F0=/\u0000|\uFFFD/g;function Ju(e){return(typeof e=="string"?e:""+e).replace(Z0,`
`).replace(F0,"")}function sp(e,t){return t=Ju(t),Ju(e)===t}function J(e,t,n,i,a,r){switch(n){case"children":typeof i=="string"?t==="body"||t==="textarea"&&i===""||li(e,i):(typeof i=="number"||typeof i=="bigint")&&t!=="body"&&li(e,""+i);break;case"className":za(e,"class",i);break;case"tabIndex":za(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":za(e,n,i);break;case"style":id(e,i,r);break;case"data":if(t!=="object"){za(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Va(""+i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&J(e,t,"name",a.name,a,null),J(e,t,"formEncType",a.formEncType,a,null),J(e,t,"formMethod",a.formMethod,a,null),J(e,t,"formTarget",a.formTarget,a,null)):(J(e,t,"encType",a.encType,a,null),J(e,t,"method",a.method,a,null),J(e,t,"target",a.target,a,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=Va(""+i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Nt);break;case"onScroll":i!=null&&Q("scroll",e);break;case"onScrollEnd":i!=null&&Q("scrollend",e);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(S(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(S(60));e.innerHTML=n}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=Va(""+i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""+i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Q("beforetoggle",e),Q("toggle",e),Ya(e,"popover",i);break;case"xlinkActuate":yt(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":yt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":yt(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":yt(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":yt(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":yt(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":yt(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":yt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":yt(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":Ya(e,"is",i);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Am.get(n)||n,Ya(e,n,i))}}function Os(e,t,n,i,a,r){switch(n){case"style":id(e,i,r);break;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(S(61));if(n=i.__html,n!=null){if(a.children!=null)throw Error(S(60));e.innerHTML=n}}break;case"children":typeof i=="string"?li(e,i):(typeof i=="number"||typeof i=="bigint")&&li(e,""+i);break;case"onScroll":i!=null&&Q("scroll",e);break;case"onScrollEnd":i!=null&&Q("scrollend",e);break;case"onClick":i!=null&&(e.onclick=Nt);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Jc.hasOwnProperty(n))e:{if(n[0]==="o"&&n[1]==="n"&&(a=n.endsWith("Capture"),t=n.slice(2,a?n.length-7:void 0),r=e[Be]||null,r=r!=null?r[n]:null,typeof r=="function"&&e.removeEventListener(t,r,a),typeof i=="function")){typeof r!="function"&&r!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,i,a);break e}n in e?e[n]=i:i===!0?e.setAttribute(n,""):Ya(e,n,i)}}}function Ee(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Q("error",e),Q("load",e);var i=!1,a=!1,r;for(r in n)if(n.hasOwnProperty(r)){var l=n[r];if(l!=null)switch(r){case"src":i=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(S(137,t));default:J(e,t,r,l,n,null)}}a&&J(e,t,"srcSet",n.srcSet,n,null),i&&J(e,t,"src",n.src,n,null);return;case"input":Q("invalid",e);var s=r=l=a=null,d=null,h=null;for(i in n)if(n.hasOwnProperty(i)){var b=n[i];if(b!=null)switch(i){case"name":a=b;break;case"type":l=b;break;case"checked":d=b;break;case"defaultChecked":h=b;break;case"value":r=b;break;case"defaultValue":s=b;break;case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(S(137,t));break;default:J(e,t,i,b,n,null)}}ed(e,r,s,d,h,l,a,!1);return;case"select":Q("invalid",e),i=l=r=null;for(a in n)if(n.hasOwnProperty(a)&&(s=n[a],s!=null))switch(a){case"value":r=s;break;case"defaultValue":l=s;break;case"multiple":i=s;default:J(e,t,a,s,n,null)}t=r,n=l,e.multiple=!!i,t!=null?Jn(e,!!i,t,!1):n!=null&&Jn(e,!!i,n,!0);return;case"textarea":Q("invalid",e),r=a=i=null;for(l in n)if(n.hasOwnProperty(l)&&(s=n[l],s!=null))switch(l){case"value":i=s;break;case"defaultValue":a=s;break;case"children":r=s;break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(S(91));break;default:J(e,t,l,s,n,null)}nd(e,i,a,r);return;case"option":for(d in n)if(n.hasOwnProperty(d)&&(i=n[d],i!=null))switch(d){case"selected":e.selected=i&&typeof i!="function"&&typeof i!="symbol";break;default:J(e,t,d,i,n,null)}return;case"dialog":Q("beforetoggle",e),Q("toggle",e),Q("cancel",e),Q("close",e);break;case"iframe":case"object":Q("load",e);break;case"video":case"audio":for(i=0;i<oa.length;i++)Q(oa[i],e);break;case"image":Q("error",e),Q("load",e);break;case"details":Q("toggle",e);break;case"embed":case"source":case"link":Q("error",e),Q("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(h in n)if(n.hasOwnProperty(h)&&(i=n[h],i!=null))switch(h){case"children":case"dangerouslySetInnerHTML":throw Error(S(137,t));default:J(e,t,h,i,n,null)}return;default:if(Ks(t)){for(b in n)n.hasOwnProperty(b)&&(i=n[b],i!==void 0&&Os(e,t,b,i,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(i=n[s],i!=null&&J(e,t,s,i,n,null))}function K0(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,r=null,l=null,s=null,d=null,h=null,b=null;for(y in n){var g=n[y];if(n.hasOwnProperty(y)&&g!=null)switch(y){case"checked":break;case"value":break;case"defaultValue":d=g;default:i.hasOwnProperty(y)||J(e,t,y,null,i,g)}}for(var f in i){var y=i[f];if(g=n[f],i.hasOwnProperty(f)&&(y!=null||g!=null))switch(f){case"type":r=y;break;case"name":a=y;break;case"checked":h=y;break;case"defaultChecked":b=y;break;case"value":l=y;break;case"defaultValue":s=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(S(137,t));break;default:y!==g&&J(e,t,f,y,i,g)}}Wl(e,l,s,d,h,b,r,a);return;case"select":y=l=s=f=null;for(r in n)if(d=n[r],n.hasOwnProperty(r)&&d!=null)switch(r){case"value":break;case"multiple":y=d;default:i.hasOwnProperty(r)||J(e,t,r,null,i,d)}for(a in i)if(r=i[a],d=n[a],i.hasOwnProperty(a)&&(r!=null||d!=null))switch(a){case"value":f=r;break;case"defaultValue":s=r;break;case"multiple":l=r;default:r!==d&&J(e,t,a,r,i,d)}t=s,n=l,i=y,f!=null?Jn(e,!!n,f,!1):!!i!=!!n&&(t!=null?Jn(e,!!n,t,!0):Jn(e,!!n,n?[]:"",!1));return;case"textarea":y=f=null;for(s in n)if(a=n[s],n.hasOwnProperty(s)&&a!=null&&!i.hasOwnProperty(s))switch(s){case"value":break;case"children":break;default:J(e,t,s,null,i,a)}for(l in i)if(a=i[l],r=n[l],i.hasOwnProperty(l)&&(a!=null||r!=null))switch(l){case"value":f=a;break;case"defaultValue":y=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(S(91));break;default:a!==r&&J(e,t,l,a,i,r)}td(e,f,y);return;case"option":for(var C in n)if(f=n[C],n.hasOwnProperty(C)&&f!=null&&!i.hasOwnProperty(C))switch(C){case"selected":e.selected=!1;break;default:J(e,t,C,null,i,f)}for(d in i)if(f=i[d],y=n[d],i.hasOwnProperty(d)&&f!==y&&(f!=null||y!=null))switch(d){case"selected":e.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:J(e,t,d,f,i,y)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var T in n)f=n[T],n.hasOwnProperty(T)&&f!=null&&!i.hasOwnProperty(T)&&J(e,t,T,null,i,f);for(h in i)if(f=i[h],y=n[h],i.hasOwnProperty(h)&&f!==y&&(f!=null||y!=null))switch(h){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(S(137,t));break;default:J(e,t,h,f,i,y)}return;default:if(Ks(t)){for(var A in n)f=n[A],n.hasOwnProperty(A)&&f!==void 0&&!i.hasOwnProperty(A)&&Os(e,t,A,void 0,i,f);for(b in i)f=i[b],y=n[b],!i.hasOwnProperty(b)||f===y||f===void 0&&y===void 0||Os(e,t,b,f,i,y);return}}for(var m in n)f=n[m],n.hasOwnProperty(m)&&f!=null&&!i.hasOwnProperty(m)&&J(e,t,m,null,i,f);for(g in i)f=i[g],y=n[g],!i.hasOwnProperty(g)||f===y||f==null&&y==null||J(e,t,g,f,i,y)}function Wu(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function J0(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var a=n[i],r=a.transferSize,l=a.initiatorType,s=a.duration;if(r&&s&&Wu(l)){for(l=0,s=a.responseEnd,i+=1;i<n.length;i++){var d=n[i],h=d.startTime;if(h>s)break;var b=d.transferSize,g=d.initiatorType;b&&Wu(g)&&(d=d.responseEnd,l+=b*(d<s?1:(s-h)/(d-h)))}if(--i,t+=8*(r+l)/(a.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Es=null,ks=null;function Er(e){return e.nodeType===9?e:e.ownerDocument}function $u(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function op(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function Ds(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Bl=null;function W0(){var e=window.event;return e&&e.type==="popstate"?e===Bl?!1:(Bl=e,!0):(Bl=null,!1)}var up=typeof setTimeout=="function"?setTimeout:void 0,$0=typeof clearTimeout=="function"?clearTimeout:void 0,ec=typeof Promise=="function"?Promise:void 0,eh=typeof queueMicrotask=="function"?queueMicrotask:typeof ec<"u"?function(e){return ec.resolve(null).then(e).catch(th)}:up;function th(e){setTimeout(function(){throw e})}function un(e){return e==="head"}function tc(e,t){var n=t,i=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&a.nodeType===8)if(n=a.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(a),mi(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Wi(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Wi(n);for(var r=n.firstChild;r;){var l=r.nextSibling,s=r.nodeName;r[ya]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=l}}else n==="body"&&Wi(e.ownerDocument.body);n=a}while(n);mi(t)}function nc(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function js(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":js(n),Fs(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function nh(e,t,n,i){for(;e.nodeType===1;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[ya])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==a.rel||e.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||e.getAttribute("title")!==(a.title==null?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(a.src==null?null:a.src)||e.getAttribute("type")!==(a.type==null?null:a.type)||e.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=a.name==null?null:""+a.name;if(a.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=lt(e.nextSibling),e===null)break}return null}function ih(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=lt(e.nextSibling),e===null))return null;return e}function cp(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=lt(e.nextSibling),e===null))return null;return e}function zs(e){return e.data==="$?"||e.data==="$~"}function Ms(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ah(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function lt(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var Rs=null;function ic(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return lt(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function ac(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function dp(e,t,n){switch(t=Er(n),e){case"html":if(e=t.documentElement,!e)throw Error(S(452));return e;case"head":if(e=t.head,!e)throw Error(S(453));return e;case"body":if(e=t.body,!e)throw Error(S(454));return e;default:throw Error(S(451))}}function Wi(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Fs(e)}var st=new Map,rc=new Set;function kr(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _t=X.d;X.d={f:rh,r:lh,D:sh,C:oh,L:uh,m:ch,X:fh,S:dh,M:ph};function rh(){var e=_t.f(),t=Fr();return e||t}function lh(e){var t=yi(e);t!==null&&t.tag===5&&t.type==="form"?af(t):_t.r(e)}var wi=typeof document>"u"?null:document;function fp(e,t,n){var i=wi;if(i&&typeof t=="string"&&t){var a=nt(t);a='link[rel="'+e+'"][href="'+a+'"]',typeof n=="string"&&(a+='[crossorigin="'+n+'"]'),rc.has(a)||(rc.add(a),e={rel:e,crossOrigin:n,href:t},i.querySelector(a)===null&&(t=i.createElement("link"),Ee(t,"link",e),Se(t),i.head.appendChild(t)))}}function sh(e){_t.D(e),fp("dns-prefetch",e,null)}function oh(e,t){_t.C(e,t),fp("preconnect",e,t)}function uh(e,t,n){_t.L(e,t,n);var i=wi;if(i&&e&&t){var a='link[rel="preload"][as="'+nt(t)+'"]';t==="image"&&n&&n.imageSrcSet?(a+='[imagesrcset="'+nt(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(a+='[imagesizes="'+nt(n.imageSizes)+'"]')):a+='[href="'+nt(e)+'"]';var r=a;switch(t){case"style":r=pi(e);break;case"script":r=Si(e)}st.has(r)||(e=le({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),st.set(r,e),i.querySelector(a)!==null||t==="style"&&i.querySelector(Aa(r))||t==="script"&&i.querySelector(Ta(r))||(t=i.createElement("link"),Ee(t,"link",e),Se(t),i.head.appendChild(t)))}}function ch(e,t){_t.m(e,t);var n=wi;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+nt(i)+'"][href="'+nt(e)+'"]',r=a;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Si(e)}if(!st.has(r)&&(e=le({rel:"modulepreload",href:e},t),st.set(r,e),n.querySelector(a)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ta(r)))return}i=n.createElement("link"),Ee(i,"link",e),Se(i),n.head.appendChild(i)}}}function dh(e,t,n){_t.S(e,t,n);var i=wi;if(i&&e){var a=Kn(i).hoistableStyles,r=pi(e);t=t||"default";var l=a.get(r);if(!l){var s={loading:0,preload:null};if(l=i.querySelector(Aa(r)))s.loading=5;else{e=le({rel:"stylesheet",href:e,"data-precedence":t},n),(n=st.get(r))&&_o(e,n);var d=l=i.createElement("link");Se(d),Ee(d,"link",e),d._p=new Promise(function(h,b){d.onload=h,d.onerror=b}),d.addEventListener("load",function(){s.loading|=1}),d.addEventListener("error",function(){s.loading|=2}),s.loading|=4,tr(l,t,i)}l={type:"stylesheet",instance:l,count:1,state:s},a.set(r,l)}}}function fh(e,t){_t.X(e,t);var n=wi;if(n&&e){var i=Kn(n).hoistableScripts,a=Si(e),r=i.get(a);r||(r=n.querySelector(Ta(a)),r||(e=le({src:e,async:!0},t),(t=st.get(a))&&Lo(e,t),r=n.createElement("script"),Se(r),Ee(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(a,r))}}function ph(e,t){_t.M(e,t);var n=wi;if(n&&e){var i=Kn(n).hoistableScripts,a=Si(e),r=i.get(a);r||(r=n.querySelector(Ta(a)),r||(e=le({src:e,async:!0,type:"module"},t),(t=st.get(a))&&Lo(e,t),r=n.createElement("script"),Se(r),Ee(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(a,r))}}function lc(e,t,n,i){var a=(a=Zt.current)?kr(a):null;if(!a)throw Error(S(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(t=pi(n.href),n=Kn(a).hoistableStyles,i=n.get(t),i||(i={type:"style",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=pi(n.href);var r=Kn(a).hoistableStyles,l=r.get(e);if(l||(a=a.ownerDocument||a,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,l),(r=a.querySelector(Aa(e)))&&!r._p&&(l.instance=r,l.state.loading=5),st.has(e)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},st.set(e,n),r||mh(a,e,n,l.state))),t&&i===null)throw Error(S(528,""));return l}if(t&&i!==null)throw Error(S(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(t=Si(n),n=Kn(a).hoistableScripts,i=n.get(t),i||(i={type:"script",instance:null,count:0,state:null},n.set(t,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(S(444,e))}}function pi(e){return'href="'+nt(e)+'"'}function Aa(e){return'link[rel="stylesheet"]['+e+"]"}function pp(e){return le({},e,{"data-precedence":e.precedence,precedence:null})}function mh(e,t,n,i){e.querySelector('link[rel="preload"][as="style"]['+t+"]")?i.loading=1:(t=e.createElement("link"),i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2}),Ee(t,"link",n),Se(t),e.head.appendChild(t))}function Si(e){return'[src="'+nt(e)+'"]'}function Ta(e){return"script[async]"+e}function sc(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+nt(n.href)+'"]');if(i)return t.instance=i,Se(i),i;var a=le({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),Se(i),Ee(i,"style",a),tr(i,n.precedence,e),t.instance=i;case"stylesheet":a=pi(n.href);var r=e.querySelector(Aa(a));if(r)return t.state.loading|=4,t.instance=r,Se(r),r;i=pp(n),(a=st.get(a))&&_o(i,a),r=(e.ownerDocument||e).createElement("link"),Se(r);var l=r;return l._p=new Promise(function(s,d){l.onload=s,l.onerror=d}),Ee(r,"link",i),t.state.loading|=4,tr(r,n.precedence,e),t.instance=r;case"script":return r=Si(n.src),(a=e.querySelector(Ta(r)))?(t.instance=a,Se(a),a):(i=n,(a=st.get(r))&&(i=le({},n),Lo(i,a)),e=e.ownerDocument||e,a=e.createElement("script"),Se(a),Ee(a,"link",i),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(S(443,t.type))}else t.type==="stylesheet"&&!(t.state.loading&4)&&(i=t.instance,t.state.loading|=4,tr(i,n.precedence,e));return t.instance}function tr(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=i.length?i[i.length-1]:null,r=a,l=0;l<i.length;l++){var s=i[l];if(s.dataset.precedence===t)r=s;else if(r!==a)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function _o(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function Lo(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var nr=null;function oc(e,t,n){if(nr===null){var i=new Map,a=nr=new Map;a.set(n,i)}else a=nr,i=a.get(n),i||(i=new Map,a.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var r=n[a];if(!(r[ya]||r[Ne]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var l=r.getAttribute(t)||"";l=e+l;var s=i.get(l);s?s.push(r):i.set(l,[r])}}return i}function uc(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function hh(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;switch(t.rel){case"stylesheet":return e=t.disabled,typeof t.precedence=="string"&&e==null;default:return!0}case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function mp(e){return!(e.type==="stylesheet"&&!(e.state.loading&3))}function gh(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&!(n.state.loading&4)){if(n.instance===null){var a=pi(i.href),r=t.querySelector(Aa(a));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=Dr.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,Se(r);return}r=t.ownerDocument||t,i=pp(i),(a=st.get(a))&&_o(i,a),r=r.createElement("link"),Se(r);var l=r;l._p=new Promise(function(s,d){l.onload=s,l.onerror=d}),Ee(r,"link",i),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Dr.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var ql=0;function yh(e,t){return e.stylesheets&&e.count===0&&ir(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&ir(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&ql===0&&(ql=62500*J0());var a=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ir(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>ql?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(a)}}:null}function Dr(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)ir(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var jr=null;function ir(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,jr=new Map,t.forEach(bh,e),jr=null,Dr.call(e))}function bh(e,t){if(!(t.state.loading&4)){var n=jr.get(e);if(n)var i=n.get(null);else{n=new Map,jr.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<a.length;r++){var l=a[r];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(n.set(l.dataset.precedence,l),i=l)}i&&n.set(null,i)}a=t.instance,l=a.getAttribute("data-precedence"),r=n.get(l)||i,r===i&&n.set(null,a),n.set(l,a),this.count++,i=Dr.bind(this),a.addEventListener("load",i),a.addEventListener("error",i),r?r.parentNode.insertBefore(a,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(a,e.firstChild)),t.state.loading|=4}}var ca={$$typeof:Tt,Provider:null,Consumer:null,_currentValue:yn,_currentValue2:yn,_threadCount:0};function vh(e,t,n,i,a,r,l,s,d){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=sl(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=sl(0),this.hiddenUpdates=sl(null),this.identifierPrefix=i,this.onUncaughtError=a,this.onCaughtError=r,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=d,this.incompleteTransitions=new Map}function hp(e,t,n,i,a,r,l,s,d,h,b,g){return e=new vh(e,t,n,l,d,h,b,g,s),t=1,r===!0&&(t|=24),r=He(3,null,null,t),e.current=r,r.stateNode=e,t=so(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:i,isDehydrated:n,cache:t},co(r),e}function gp(e){return e?(e=Xn,e):Xn}function yp(e,t,n,i,a,r){a=gp(a),i.context===null?i.context=a:i.pendingContext=a,i=Kt(t),i.payload={element:n},r=r===void 0?null:r,r!==null&&(i.callback=r),n=Jt(e,i,t),n!==null&&(Le(n,e,t),Yi(n,e,t))}function cc(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Bo(e,t){cc(e,t),(e=e.alternate)&&cc(e,t)}function bp(e){if(e.tag===13||e.tag===31){var t=Dn(e,67108864);t!==null&&Le(t,e,67108864),Bo(e,67108864)}}function dc(e){if(e.tag===13||e.tag===31){var t=Xe();t=Ps(t);var n=Dn(e,t);n!==null&&Le(n,e,t),Bo(e,t)}}var zr=!0;function xh(e,t,n,i){var a=M.T;M.T=null;var r=X.p;try{X.p=2,qo(e,t,n,i)}finally{X.p=r,M.T=a}}function wh(e,t,n,i){var a=M.T;M.T=null;var r=X.p;try{X.p=8,qo(e,t,n,i)}finally{X.p=r,M.T=a}}function qo(e,t,n,i){if(zr){var a=_s(i);if(a===null)Ll(e,t,i,Mr,n),fc(e,i);else if(Ah(a,e,t,n,i))i.stopPropagation();else if(fc(e,i),t&4&&-1<Sh.indexOf(e)){for(;a!==null;){var r=yi(a);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var l=mn(r.pendingLanes);if(l!==0){var s=r;for(s.pendingLanes|=2,s.entangledLanes|=2;l;){var d=1<<31-Ve(l);s.entanglements[1]|=d,l&=~d}gt(r),!(V&6)&&(Sr=Ge()+500,Sa(0))}}break;case 31:case 13:s=Dn(r,2),s!==null&&Le(s,r,2),Fr(),Bo(r,2)}if(r=_s(i),r===null&&Ll(e,t,i,Mr,n),r===a)break;a=r}a!==null&&i.stopPropagation()}else Ll(e,t,i,null,n)}}function _s(e){return e=Js(e),Qo(e)}var Mr=null;function Qo(e){if(Mr=null,e=In(e),e!==null){var t=pa(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=Bc(t),e!==null)return e;e=null}else if(n===31){if(e=qc(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Mr=e,null}function vp(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sm()){case Uc:return 2;case Gc:return 8;case or:case om:return 32;case Yc:return 268435456;default:return 32}default:return 32}}var Ls=!1,en=null,tn=null,nn=null,da=new Map,fa=new Map,Ut=[],Sh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function fc(e,t){switch(e){case"focusin":case"focusout":en=null;break;case"dragenter":case"dragleave":tn=null;break;case"mouseover":case"mouseout":nn=null;break;case"pointerover":case"pointerout":da.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":fa.delete(t.pointerId)}}function zi(e,t,n,i,a,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[a]},t!==null&&(t=yi(t),t!==null&&bp(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),e)}function Ah(e,t,n,i,a){switch(t){case"focusin":return en=zi(en,e,t,n,i,a),!0;case"dragenter":return tn=zi(tn,e,t,n,i,a),!0;case"mouseover":return nn=zi(nn,e,t,n,i,a),!0;case"pointerover":var r=a.pointerId;return da.set(r,zi(da.get(r)||null,e,t,n,i,a)),!0;case"gotpointercapture":return r=a.pointerId,fa.set(r,zi(fa.get(r)||null,e,t,n,i,a)),!0}return!1}function xp(e){var t=In(e.target);if(t!==null){var n=pa(t);if(n!==null){if(t=n.tag,t===13){if(t=Bc(n),t!==null){e.blockedOn=t,Ko(e.priority,function(){dc(n)});return}}else if(t===31){if(t=qc(n),t!==null){e.blockedOn=t,Ko(e.priority,function(){dc(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function ar(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=_s(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);es=i,n.target.dispatchEvent(i),es=null}else return t=yi(n),t!==null&&bp(t),e.blockedOn=n,!1;t.shift()}return!0}function pc(e,t,n){ar(e)&&n.delete(t)}function Th(){Ls=!1,en!==null&&ar(en)&&(en=null),tn!==null&&ar(tn)&&(tn=null),nn!==null&&ar(nn)&&(nn=null),da.forEach(pc),fa.forEach(pc)}function Ia(e,t){e.blockedOn===t&&(e.blockedOn=null,Ls||(Ls=!0,xe.unstable_scheduleCallback(xe.unstable_NormalPriority,Th)))}var Ha=null;function mc(e){Ha!==e&&(Ha=e,xe.unstable_scheduleCallback(xe.unstable_NormalPriority,function(){Ha===e&&(Ha=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],a=e[t+2];if(typeof i!="function"){if(Qo(i||n)===null)continue;break}var r=yi(n);r!==null&&(e.splice(t,3),t-=3,gs(r,{pending:!0,data:a,method:n.method,action:i},i,a))}}))}function mi(e){function t(d){return Ia(d,e)}en!==null&&Ia(en,e),tn!==null&&Ia(tn,e),nn!==null&&Ia(nn,e),da.forEach(t),fa.forEach(t);for(var n=0;n<Ut.length;n++){var i=Ut[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Ut.length&&(n=Ut[0],n.blockedOn===null);)xp(n),n.blockedOn===null&&Ut.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var a=n[i],r=n[i+1],l=a[Be]||null;if(typeof r=="function")l||mc(n);else if(l){var s=null;if(r&&r.hasAttribute("formAction")){if(a=r,l=r[Be]||null)s=l.formAction;else if(Qo(a)!==null)continue}else s=l.action;typeof s=="function"?n[i+1]=s:(n.splice(i,3),i-=3),mc(n)}}}function wp(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(l){return a=l})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function Io(e){this._internalRoot=e}Wr.prototype.render=Io.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(S(409));var n=t.current,i=Xe();yp(n,i,e,t,null,null)};Wr.prototype.unmount=Io.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;yp(e.current,2,null,e,null,null),Fr(),t[gi]=null}};function Wr(e){this._internalRoot=e}Wr.prototype.unstable_scheduleHydration=function(e){if(e){var t=Fc();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ut.length&&t!==0&&t<Ut[n].priority;n++);Ut.splice(n,0,e),n===0&&xp(e)}};var hc=_c.version;if(hc!=="19.2.8")throw Error(S(527,hc,"19.2.8"));X.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(S(188)):(e=Object.keys(e).join(","),Error(S(268,e)));return e=em(t),e=e!==null?Qc(e):null,e=e===null?null:e.stateNode,e};var Nh={bundleType:0,version:"19.2.8",rendererPackageName:"react-dom",currentDispatcherRef:M,reconcilerVersion:"19.2.8"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ua=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ua.isDisabled&&Ua.supportsFiber)try{ma=Ua.inject(Nh),Ye=Ua}catch{}}_r.createRoot=function(e,t){if(!Lc(e))throw Error(S(299));var n=!1,i="",a=ff,r=pf,l=mf;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(l=t.onRecoverableError)),t=hp(e,1,!1,null,null,n,i,null,a,r,l,wp),e[gi]=t.current,Ro(e),new Io(t)};_r.hydrateRoot=function(e,t,n){if(!Lc(e))throw Error(S(299));var i=!1,a="",r=ff,l=pf,s=mf,d=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(a=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(s=n.onRecoverableError),n.formState!==void 0&&(d=n.formState)),t=hp(e,1,!0,t,n??null,i,a,d,r,l,s,wp),t.context=gp(null),n=t.current,i=Xe(),i=Ps(i),a=Kt(i),a.callback=null,Jt(n,a,i),n=i,t.current.lanes=n,ga(t,n),gt(t),e[gi]=t.current,Ro(e),new Wr(t)};_r.version="19.2.8";function Sp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sp)}catch(e){console.error(e)}}Sp(),kc.exports=_r;var Ch=kc.exports;const Oh=qs(Ch),Mi=[{id:1,title:"Technical Interview Questions",shortTitle:"Technical Interview",description:"Core C language fundamentals, data types, memory concepts, pointers, storage classes, and structures.",count:51,color:"#2563eb",badgeBg:"bg-blue-50 border-blue-200 text-blue-700",badgeText:"text-blue-700"},{id:2,title:"Programming Logic & Pseudocode",shortTitle:"Logic & Pseudocode",description:"Algorithms, math problems, pattern printing, string manipulation, searching and sorting logic.",count:40,color:"#0891b2",badgeBg:"bg-cyan-50 border-cyan-200 text-cyan-700",badgeText:"text-cyan-700"},{id:3,title:"Placement Coding & Hard Dry Run",shortTitle:"Hard Dry Run",description:"In-depth code tracing, complex nested loops, pointers, dynamic memory, bitwise operations, and recursion.",count:60,color:"#7c3aed",badgeBg:"bg-purple-50 border-purple-200 text-purple-700",badgeText:"text-purple-700"},{id:4,title:"Output Prediction Questions",shortTitle:"Output Prediction",description:"Tricky syntax rules, operator precedence, evaluation orders, and scope rules.",count:30,color:"#d97706",badgeBg:"bg-amber-50 border-amber-200 text-amber-700",badgeText:"text-amber-700"},{id:5,title:"Debugging Questions",shortTitle:"Debugging",description:"Common compilation errors, segmentation faults, memory leaks, and logical pitfalls with bug fixes.",count:20,color:"#e11d48",badgeBg:"bg-rose-50 border-rose-200 text-rose-700",badgeText:"text-rose-700"}],fn=[{id:1,pdfId:"Q1",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Basics of C",subtopic:"Language Fundamentals",difficulty:"Basic",type:"Theory",question:"What are the key features of the C programming language?",answer:{directAnswer:"C is a procedural, general-purpose, middle-level programming language developed by Dennis Ritchie at Bell Labs in 1972, known for its high execution speed, hardware-level memory access, and high portability.",explanation:["**Middle-Level Language**: Combines the high-level language user-friendliness with low-level assembly language speed and direct hardware control (via pointers and bitwise operators).","**Structured & Modular**: Supports functions and code blocks that allow breaking complex programs into manageable, reusable modules.","**Speed & Efficiency**: Compiles directly into native machine code with minimal runtime overhead, making it ideal for operating systems, compilers, and embedded systems.","**Rich Library Support**: Standard C Library (`libc`) provides extensive built-in functions for I/O, mathematical computations, memory allocation, and string operations.","**Extensibility**: Functions and libraries can be easily written and incorporated into existing programs."],interviewTip:"When interviewers ask why C is called a 'middle-level' language, emphasize that it provides abstraction (like loops and functions) while still allowing direct hardware manipulation via memory addresses and pointers."}},{id:2,pdfId:"Q2",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Basics of C",subtopic:"Compilation Process",difficulty:"Basic",type:"Theory",question:"Explain the steps involved in compiling and executing a C program.",answer:{directAnswer:"The compilation process of a C program converts human-readable source code (.c) into machine-executable binary (.exe / a.out) through four sequential stages: Preprocessing, Compilation, Assembly, and Linking.",explanation:["**1. Preprocessing (`gcc -E file.c -o file.i`)**: Expands header files (`#include`), substitutes macros (`#define`), and strips source comments. Generates `.i` file.","**2. Compilation (`gcc -S file.i -o file.s`)**: Analyzes C syntax, semantics, and optimizes code to translate C code into architecture-specific Assembly code. Generates `.s` file.","**3. Assembly (`gcc -c file.s -o file.o`)**: The Assembler translates assembly code into relocatable machine-readable machine code (Object file). Generates `.o` or `.obj` file.","**4. Linking (`gcc file.o -o file.exe`)**: The Linker merges object code with system library code (e.g. `printf` from `libc`) and resolves external references to produce the final executable binary."],comparisonTable:{headers:["Stage","Input","Tool","Output File"],rows:[["Preprocessing",".c (Source Code)","Preprocessor (`cpp`)",".i (Expanded Source)"],["Compilation",".i (Expanded)","Compiler (`cc1`)",".s (Assembly Code)"],["Assembly",".s (Assembly)","Assembler (`as`)",".o / .obj (Object Code)"],["Linking",".o + Libraries","Linker (`ld`)",".exe / a.out (Executable)"]]},interviewTip:"Remember the acronym **P-C-A-L**: Preprocessing → Compilation → Assembly → Linking."}},{id:3,pdfId:"Q3",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Basics of C",subtopic:"Header Files",difficulty:"Basic",type:"Theory",question:"What is the purpose of the #include directive and header files in C?",answer:{directAnswer:"The `#include` preprocessor directive tells the preprocessor to insert the contents of the specified header file into the current source file before actual compilation begins.",explanation:["**Purpose of Header Files (`.h`)**: Header files contain function declarations (prototypes), macro definitions, type definitions (`typedef`), and struct definitions shared across multiple source files.","**Angle Brackets `<filename.h>`**: Tells the preprocessor to search in the standard system library directories (e.g., `#include <stdio.h>`).",'**Double Quotes `"filename.h"`**: Instructs the preprocessor to first search in the current working project directory; if not found, it falls back to system include directories.'],codeExample:`#include <stdio.h>   // System header for standard I/O (printf, scanf)
#include <math.h>    // System header for math functions (sqrt)
// #include "myconfig.h" // Syntax for user-defined header in local folder

int main() {
    printf("Standard header used. sqrt(16) = %.0f\\n", sqrt(16));
    return 0;
}`,interviewTip:"Never include `.c` files using `#include`. Include only `.h` header files containing declarations to prevent duplicate symbol linker errors.",expectedOutput:`Standard header used. sqrt(16) = 4
`}},{id:4,pdfId:"Q4",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Basics of C",subtopic:"Keywords vs Identifiers",difficulty:"Basic",type:"Theory",question:"Differentiate between a keyword and an identifier in C.",answer:{directAnswer:"Keywords are predefined, reserved words having fixed meanings recognized by the compiler, while identifiers are programmer-defined names given to program entities like variables, functions, and arrays.",comparisonTable:{headers:["Feature","Keyword","Identifier"],rows:[["Definition","Predefined reserved words in the language","User-defined names for variables, functions, tags"],["Total Count","32 in standard C89 (44 in C99/C11)","Unlimited user-created names"],["Case","Must always be lowercase in C","Can have uppercase, lowercase, digits, and `_`"],["Meaning","Fixed meaning; compiler knows their action","Meaning determined by programmer"],["Special Characters","No special symbols allowed","Cannot use special characters except underscore `_`"],["Examples","`int`, `return`, `for`, `volatile`, `sizeof`","`studentAge`, `calcSum`, `MAX_BUFFER`"]]},interviewTip:"Can a keyword be used as a variable identifier? No, doing so triggers a compilation syntax error."}},{id:5,pdfId:"Q5",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Data Types",subtopic:"Data Type Sizes",difficulty:"Basic",type:"Theory",question:"What is the difference between int, float, and double data types?",answer:{directAnswer:"`int` stores whole integer numbers without fractional parts, `float` stores single-precision 32-bit floating-point decimal numbers, and `double` stores double-precision 64-bit floating-point numbers with higher precision.",comparisonTable:{headers:["Data Type","Typical Size","Format Specifier","Precision","Range"],rows:[["`int`","4 bytes (32-bit arch)","`%d` or `%i`","Whole numbers only","-2,147,483,648 to 2,147,483,647"],["`float`","4 bytes (32 bits)","`%f`","6 to 7 decimal digits","~1.2E-38 to ~3.4E+38"],["`double`","8 bytes (64 bits)","`%lf`","15 to 17 decimal digits","~2.3E-308 to ~1.7E+308"]]},codeExample:`#include <stdio.h>

int main() {
    int count = 42;
    float pi_f = 3.141592f;
    double pi_d = 3.141592653589793;

    printf("int: %d (size: %zu bytes)\\n", count, sizeof(count));
    printf("float: %.7f (size: %zu bytes)\\n", pi_f, sizeof(pi_f));
    printf("double: %.15lf (size: %zu bytes)\\n", pi_d, sizeof(pi_d));
    return 0;
}`,interviewTip:"In `scanf()`, you must use `%f` for `float` and `%lf` for `double`. In `printf()`, `%f` works for both due to default argument promotions, but using `%lf` for double is modern best practice.",expectedOutput:`int: 42 (size: 4 bytes)
float: 3.1415920 (size: 4 bytes)
double: 3.141592653589793 (size: 8 bytes)
`}},{id:6,pdfId:"Q6",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Data Types",subtopic:"Type Modifiers",difficulty:"Basic",type:"Theory",question:"Explain the use of signed, unsigned, short, and long type modifiers.",answer:{directAnswer:"Type modifiers in C alter the data storage size or range of basic types (primarily `int` and `char`) to optimize memory and handle specific value ranges.",explanation:["**`signed`**: Stores both positive and negative values. The most significant bit (MSB) acts as the sign bit (0 for positive, 1 for negative). Default for integer types.","**`unsigned`**: Stores strictly non-negative values (0 and positive). The MSB is part of the magnitude, doubling the positive range (e.g. `unsigned int` is 0 to 4,294,967,295).","**`short`**: Restricts the integer to at least 16 bits (typically 2 bytes), reducing memory consumption when smaller values suffice.","**`long`**: Expands the integer size to at least 32 bits (and typically 64 bits on 64-bit systems), or `long double` for 80/128-bit floating-point numbers."],codeExample:`#include <stdio.h>

int main() {
    short int s = 32767;              // 2 bytes: -32768 to 32767
    unsigned short int us = 65535;    // 2 bytes: 0 to 65535
    long int l = 2147483647L;         // 4 or 8 bytes
    unsigned int u = 4000000000U;     // 4 bytes: 0 to 4.29 billion

    printf("short: %d, unsigned short: %u\\n", s, us);
    printf("long: %ld, unsigned int: %u\\n", l, u);
    return 0;
}`,interviewTip:"Remember that assigning a negative value to an `unsigned int` does not cause a compilation error; it wraps around modulo 2³² into a very large positive number.",expectedOutput:`short: 32767, unsigned short: 65535
long: 2147483647, unsigned int: 4000000000
`}},{id:7,pdfId:"Q7",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Data Types",subtopic:"Type Casting",difficulty:"Medium",type:"Theory",question:"Differentiate between implicit and explicit type conversion with examples.",answer:{directAnswer:"Implicit type conversion (coercion) is performed automatically by the compiler to prevent data loss when mixing types, whereas explicit type conversion (type casting) is manually enforced by the programmer using the cast operator `(type)`.",comparisonTable:{headers:["Feature","Implicit Conversion (Widening)","Explicit Conversion (Type Casting)"],rows:[["Initiator","Performed automatically by compiler","Manually specified by programmer"],["Direction","Lower data type promoted to higher data type","Can be higher to lower or vice-versa"],["Data Loss","No loss of precision or information","May cause truncation or loss of precision"],["Syntax","Automatic: `int a = 5; float b = a;`","Cast operator: `(type)expression`"],["Example","`double d = 10; // 10 -> 10.0`","`int a = (int)3.99; // a becomes 3`"]]},codeExample:`#include <stdio.h>

int main() {
    int a = 5, b = 2;

    // Implicit: Integer division truncates to 2, then assigned to float 2.0
    float res1 = a / b;

    // Explicit: 'a' cast to float, forces floating-point division yielding 2.5
    float res2 = (float)a / b;

    printf("Implicit: %f\\n", res1); // 2.000000
    printf("Explicit: %f\\n", res2); // 2.500000
    return 0;
}`,interviewTip:"A classic interview viva trap is `float x = 5 / 2;`. Students expect 2.5, but in C `5 / 2` is integer division yielding `2`, which is then implicitly cast to `2.0`.",expectedOutput:`Implicit: 2.000000
Explicit: 2.500000
`}},{id:8,pdfId:"Q8",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Variables",subtopic:"Declaration vs Definition",difficulty:"Basic",type:"Theory",question:"What is the difference between declaration and definition of a variable?",answer:{directAnswer:"A variable declaration informs the compiler about the variable's name and type without allocating memory, while a variable definition specifies the type, name, and physically allocates storage in memory.",comparisonTable:{headers:["Aspect","Declaration","Definition"],rows:[["Memory Allocation","No memory is allocated","Memory is allocated immediately"],["Frequency","Can be declared multiple times","Can be defined only once in a scope"],["Compiler Role","Tells compiler: 'This entity exists elsewhere'","Allocates address space in RAM"],["Keyword used","Often preceded by `extern`","Type followed by name (e.g. `int x;`)"],["Example","`extern int counter;`","`int counter = 10;` or `int counter;`"]]},codeExample:`#include <stdio.h>

// Declaration: Tells compiler 'val' exists in some translation unit
extern int val; 

// Definition: Memory is allocated for 'total'
int total = 100; 

int main() {
    printf("total defined with memory = %d\\n", total);
    return 0;
}`,interviewTip:"In C, `int a;` outside or inside a function is both a declaration AND a tentative definition because storage is reserved.",expectedOutput:`total defined with memory = 100
`}},{id:9,pdfId:"Q9",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Variables",subtopic:"Scope and Lifetime",difficulty:"Medium",type:"Theory",question:"Explain scope and lifetime of a variable in C with an example.",answer:{directAnswer:"Scope defines the region of code where a variable can be accessed, while lifetime (storage duration) defines the time period during program execution in which the variable retains allocated memory.",explanation:["**Local Scope (Block Scope)**: Accessible only within the `{}` block where defined.","**Global Scope (File Scope)**: Accessible throughout the entire file from its declaration to the end.","**Automatic Lifetime**: Created on the stack when the block is entered, destroyed upon exit.","**Static Lifetime**: Retains memory for the entire program execution lifecycle."],codeExample:`#include <stdio.h>

int globalVar = 100; // Scope: Entire file | Lifetime: Program duration

void testFunction() {
    int localVar = 10;        // Scope: testFunction | Lifetime: Function call
    static int staticVar = 1; // Scope: testFunction | Lifetime: Program duration

    localVar++;
    staticVar++;
    printf("localVar=%d, staticVar=%d\\n", localVar, staticVar);
}

int main() {
    testFunction(); // localVar=11, staticVar=2
    testFunction(); // localVar=11, staticVar=3 (retained value!)
    return 0;
}`,interviewTip:"Note that a `static` local variable has local block scope (accessible only inside that function) but global static lifetime (persists across calls).",expectedOutput:`localVar=11, staticVar=2
localVar=11, staticVar=3
`}},{id:10,pdfId:"Q10",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Operators",subtopic:"Arithmetic Operators",difficulty:"Basic",type:"Theory",question:"What is the difference between the modulus operator and the division operator?",answer:{directAnswer:"The division operator (`/`) returns the quotient of dividing two numbers, whereas the modulus operator (`%`) returns the remainder after integer division.",explanation:["**Division (`/`)**: Can be used on integers (truncates fractional part) and floating-point types (`float`, `double`).","**Modulus (`%`)**: Operates strictly on integer types (`int`, `char`, `long`). Applying `%` to floating-point operands causes a compilation error (for floating modulus, `fmod()` in `math.h` is used).","**Sign of Modulus**: In C99 and later, the sign of `a % b` matches the sign of the dividend `a` (`-7 % 3` is `-1`)."],codeExample:`#include <stdio.h>

int main() {
    int a = 14, b = 4;
    printf("Division (Quotient): 14 / 4 = %d\\n", a / b); // Output: 3
    printf("Modulus (Remainder): 14 %% 4 = %d\\n", a % b); // Output: 2

    float f = 14.0f / 4.0f;
    printf("Floating division: 14.0 / 4.0 = %.2f\\n", f); // Output: 3.50
    return 0;
}`,interviewTip:"Always remember: Division by zero (`x / 0` or `x % 0`) invokes undefined behavior and typically results in a runtime crash (`SIGFPE` / Floating point exception).",expectedOutput:`Division (Quotient): 14 / 4 = 3
Modulus (Remainder): 14 % 4 = 2
Floating division: 14.0 / 4.0 = 3.50
`}},{id:11,pdfId:"Q11",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Operators",subtopic:"Relational Operators",difficulty:"Basic",type:"Theory",question:"Explain how relational operators are evaluated in C and what value they return.",answer:{directAnswer:"Relational operators in C compare two operands and evaluate to an integer boolean value: returning integer `1` if the condition is true, and integer `0` if the condition is false.",explanation:["**The Six Relational Operators**: `<` (less than), `<=` (less than or equal to), `>` (greater than), `>=` (greater than or equal to), `==` (equal to), `!=` (not equal to).","**Return Type**: Unlike languages with a native primitive boolean type, standard C evaluates relational expressions to type `int` (`1` or `0`).","**Associativity**: Relational operators associate from left to right. This causes subtle pitfalls: `a < b < c` is evaluated as `(a < b) < c` (comparing the result `0` or `1` with `c`)."],codeExample:`#include <stdio.h>

int main() {
    int a = 5, b = 10, c = 2;
    
    printf("5 < 10 returns: %d\\n", (a < b));  // 1 (true)
    printf("5 == 10 returns: %d\\n", (a == b)); // 0 (false)

    // Common Trap:
    // (a < b < c) => (5 < 10) < 2 => 1 < 2 => 1 (true!)
    printf("(5 < 10 < 2) returns: %d\\n", (a < b < c)); 
    return 0;
}`,interviewTip:"To check if `x` is between `a` and `b`, never write `a < x < b`. Always write `(a < x) && (x < b)`.",expectedOutput:`5 < 10 returns: 1
5 == 10 returns: 0
(5 < 10 < 2) returns: 1
`}},{id:12,pdfId:"Q12",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Operators",subtopic:"Logical Operators",difficulty:"Basic",type:"Theory",question:"Differentiate between logical AND (&&) and bitwise AND (&) operators.",answer:{directAnswer:"Logical AND (`&&`) evaluates the truth value of two boolean expressions with short-circuiting, returning `1` or `0`, while bitwise AND (`&`) performs an individual bit-by-bit logical AND operation on the binary representations of integer operands.",comparisonTable:{headers:["Feature","Logical AND (`&&`)","Bitwise AND (`&`)"],rows:[["Operation","Combines boolean condition expressions","Operates on individual bits of numbers"],["Operands","Truth values (zero = false, non-zero = true)","Integers (binary bit patterns)"],["Return Value","Strictly `1` (true) or `0` (false)","Integer with corresponding bit results"],["Short-Circuit","Yes: if left operand is false, right is not evaluated","No: both operands are always evaluated"],["Example","`5 && 2` evaluates to `1` (true && true)","`5 & 2` -> `(101 & 010) = 000` -> `0`"]]},codeExample:`#include <stdio.h>

int main() {
    int a = 5; // 0101 in binary
    int b = 3; // 0011 in binary

    printf("Logical AND: 5 && 3 = %d\\n", a && b); // 1
    printf("Bitwise AND: 5 & 3  = %d\\n", a & b);  // 1 (0001 in binary)

    // Short-circuit demonstration:
    int x = 0;
    if (x && ++a) { } 
    printf("a is still %d (not incremented)\\n", a); // a = 5
    return 0;
}`,interviewTip:"Interviewers frequently test short-circuit evaluation: if the left operand of `&&` is 0, the right-hand operand is completely skipped (saving execution time and preventing null-pointer dereferences).",expectedOutput:`Logical AND: 5 && 3 = 1
Bitwise AND: 5 & 3  = 1
a is still 5 (not incremented)
`}},{id:13,pdfId:"Q13",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Operators",subtopic:"Assignment Operators",difficulty:"Basic",type:"Theory",question:"What are compound assignment operators? Give three examples.",answer:{directAnswer:"Compound assignment operators (shorthand assignment operators) combine a binary arithmetic or bitwise operation with the assignment operator into a single compact expression of the form `variable op= expression`.",explanation:["**Syntax**: `x op= y` is equivalent to `x = x op (y)`, but the left-hand operand `x` is evaluated only once.","**Common Compound Operators**: `+=`, `-=`, `*=`, `/=`, `%=`, `&=`, `|=`, `^=`, `<<=`, `>>=`.","**Performance & Safety**: Helps prevent duplicate side-effects when accessing complex lvalues like array indices: `arr[i++] += 5` increments `i` only once."],codeExample:`#include <stdio.h>

int main() {
    int x = 10;

    // Example 1: Additive assignment
    x += 5; // equivalent to x = x + 5 (x becomes 15)

    // Example 2: Multiplicative assignment
    x *= 2; // equivalent to x = x * 2 (x becomes 30)

    // Example 3: Modulus assignment
    x %= 7; // equivalent to x = x % 7 (x becomes 2)

    printf("Final x = %d\\n", x); // Output: 2
    return 0;
}`,interviewTip:"Notice operator precedence in compound assignments: `a *= b + 3` evaluates as `a = a * (b + 3)`, NOT `a = a * b + 3`.",expectedOutput:`Final x = 2
`}},{id:14,pdfId:"Q14",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Operators",subtopic:"Increment/Decrement",difficulty:"Medium",type:"Theory",question:"Explain the difference between pre-increment and post-increment operators (++i vs i++).",answer:{directAnswer:"Pre-increment (`++i`) increments the variable's value by 1 first and then returns the newly updated value, whereas post-increment (`i++`) returns the current original value in the expression first and increments the variable afterward.",comparisonTable:{headers:["Operator","Syntax","Order of Execution","Returned Expression Value"],rows:[["Pre-increment","`++i`","Increment first, then use","Returns value after increment (i + 1)"],["Post-increment","`i++`","Use first, then increment","Returns original value before increment (i)"]]},codeExample:`#include <stdio.h>

int main() {
    int a = 5, b = 5;

    int pre = ++a; // a becomes 6, pre receives 6
    int post = b++; // post receives 5, b becomes 6

    printf("Pre-increment: a=%d, result=%d\\n", a, pre);   // a=6, result=6
    printf("Post-increment: b=%d, result=%d\\n", b, post); // b=6, result=5
    return 0;
}`,interviewTip:'Never modify the same variable more than once in a single expression (e.g. `printf("%d %d", i++, ++i)` or `a = i++ + ++i`). Doing so invokes undefined behavior in C standard specifications.',expectedOutput:`Pre-increment: a=6, result=6
Post-increment: b=6, result=5
`}},{id:15,pdfId:"Q15",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Operators",subtopic:"Bitwise Operators",difficulty:"Medium",type:"Theory",question:"Explain the working of bitwise AND, OR, XOR, and NOT operators with examples.",answer:{directAnswer:"Bitwise operators manipulate data at the individual binary bit level: AND (`&`) yields 1 only if both bits are 1; OR (`|`) yields 1 if at least one bit is 1; XOR (`^`) yields 1 if bits differ; and NOT (`~`) inverts all bits (one's complement).",comparisonTable:{headers:["Bit A","Bit B","AND (`A & B`)","OR (`A | B`)","XOR (`A ^ B`)","NOT (`~A`)"],rows:[["0","0","0","0","0","1"],["0","1","0","1","1","1"],["1","0","0","1","1","0"],["1","1","1","1","0","0"]]},codeExample:`#include <stdio.h>

int main() {
    unsigned char a = 5; // 0000 0101
    unsigned char b = 3; // 0000 0011

    printf("a & b = %d\\n", a & b); // 0000 0001 -> 1
    printf("a | b = %d\\n", a | b); // 0000 0111 -> 7
    printf("a ^ b = %d\\n", a ^ b); // 0000 0110 -> 6
    printf("~a    = %d\\n", (unsigned char)~a); // 1111 1010 -> 250
    return 0;
}`,interviewTip:"XOR has two famous interview properties: x ^ x = 0 and x ^ 0 = x. This is used to find the single non-repeating number in an array or swap two variables without extra memory.",expectedOutput:`a & b = 1
a | b = 7
a ^ b = 6
~a    = 250
`}},{id:16,pdfId:"Q16",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Operators",subtopic:"Bitwise Operators",difficulty:"Medium",type:"Theory",question:"What is the use of the left shift (<<) and right shift (>>) operators?",answer:{directAnswer:"Left shift (`<<`) shifts all bits to the left by n positions, filling empty right bits with zeros (equivalent to multiplying by 2ⁿ). Right shift (`>>`) shifts bits to the right by n positions (equivalent to integer division by 2ⁿ).",explanation:["**Left Shift (`x << n`)**: Multiplies `x` by 2ⁿ. E.g., `5 << 1` is 5 × 2¹ = 10; `5 << 2` is 5 × 4 = 20.","**Right Shift (`x >> n`)**: Divides `x` by 2ⁿ. E.g., `16 >> 2` is 16 / 4 = 4.","**Logical vs Arithmetic Right Shift**: For `unsigned` types, empty left bits are always filled with 0. For `signed` negative types, sign bits (1s) are typically shifted in."],codeExample:`#include <stdio.h>

int main() {
    int a = 6;  // 0000 0110
    printf("6 << 2 = %d\\n", a << 2); // 6 * 4 = 24 (0001 1000)
    
    int b = 40; // 0010 1000
    printf("40 >> 3 = %d\\n", b >> 3); // 40 / 8 = 5 (0000 0101)
    return 0;
}`,interviewTip:"Shift operations are executed directly by ALU barrel shifters in a single CPU cycle, making them significantly faster than arithmetic multiplication or division in embedded C.",expectedOutput:`6 << 2 = 24
40 >> 3 = 5
`}},{id:17,pdfId:"Q17",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Operators",subtopic:"Operator Precedence",difficulty:"Medium",type:"Theory",question:"What is operator precedence and associativity? Why are they important?",answer:{directAnswer:"Operator precedence determines which operator is evaluated first when an expression contains multiple different operators. Associativity determines the evaluation direction (left-to-right or right-to-left) when two operators have the same precedence.",explanation:["**Precedence**: High-precedence operators (like `*`, `/`) bind tighter than low-precedence ones (`+`, `-`). In `2 + 3 * 4`, multiplication occurs first (2 + 12 = 14).","**Associativity**: Most operators (arithmetic, relational, logical) are Left-to-Right (`10 - 5 - 2` -> `(10 - 5) - 2 = 3`). Unary operators (`++`, `--`, `*`, `&`), ternary (`?:`), and assignment operators (`=`, `+=`) are Right-to-Left (`a = b = c = 5`).","**Importance**: Essential for avoiding compiler evaluation bugs and ensuring unambiguous expressions."],codeExample:`#include <stdio.h>

int main() {
    int a = 10, b = 20, c = 5;
    
    // '*' has higher precedence than '+'
    int r1 = a + b * c;     // 10 + (20 * 5) = 110
    
    // Parentheses override precedence
    int r2 = (a + b) * c;   // (10 + 20) * 5 = 150
    
    // Right-to-left associativity of assignment
    int x, y, z;
    x = y = z = 50; // z=50 first, then y=50, then x=50

    printf("r1=%d, r2=%d, x=%d\\n", r1, r2, x);
    return 0;
}`,interviewTip:"Best practice tip: When in doubt, always use parentheses `()` to make evaluation order completely explicit and readable.",expectedOutput:`r1=110, r2=150, x=50
`}},{id:18,pdfId:"Q18",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Decision Making",subtopic:"if-else vs switch",difficulty:"Basic",type:"Theory",question:"When should a switch statement be preferred over multiple if-else statements?",answer:{directAnswer:"A `switch` statement should be preferred when testing a single integral or character variable against multiple fixed discrete constant values (such as menu options, state machines, or error codes).",comparisonTable:{headers:["Aspect","`switch` Statement","`if-else` Chain"],rows:[["Condition Types","Only integer or character constants","Any relational, logical, or range expression"],["Execution Mechanism","Jump table / branch table (O(1) lookup)","Sequential checking of conditions (O(N))"],["Floating Points","Not allowed (`float` / `double` error)","Fully supported (`if (val > 3.14)`)"],["Readability","Clean, structured for multi-way branches","Can become messy with nested ladders"]]},codeExample:`#include <stdio.h>

int main() {
    char grade = 'B';
    // Clean, efficient jump-table execution:
    switch(grade) {
        case 'A': printf("Excellent!\\n"); break;
        case 'B': printf("Good job!\\n"); break;
        case 'C': printf("Fair.\\n"); break;
        default:  printf("Invalid grade.\\n"); break;
    }
    return 0;
}`,interviewTip:"Remember to always include `break;` at the end of every case; otherwise, execution falls through into the subsequent case regardless of its match.",expectedOutput:`Good job!
`}},{id:19,pdfId:"Q19",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Decision Making",subtopic:"Nested Conditions",difficulty:"Basic",type:"Theory",question:"What is a dangling else problem in nested if-else statements?",answer:{directAnswer:"The dangling else problem is an ambiguity that arises in nested `if-else` statements without braces, where it is unclear to which `if` an `else` belongs. In C, the rule is that an `else` always pairs with the closest unmatched preceding `if`.",explanation:["**Ambiguity**: When writing nested `if` statements without curly braces `{}`, indentation might visually mislead the programmer, but the C compiler strictly matches `else` to the innermost open `if`.","**Solution**: Always enclose body statements inside curly braces `{}` to explicitly define scope."],codeExample:`#include <stdio.h>

int main() {
    int a = 5, b = 20;

    // Misleading visual indentation:
    if (a > 10)
        if (b > 10)
            printf("Both greater than 10\\n");
    else
        printf("Is this else for 'a' or 'b'?\\n"); 
    // In C, the 'else' matches 'if (b > 10)', so NOTHING is printed!

    // Clear and correct approach:
    if (a > 10) {
        if (b > 10) {
            printf("Both greater than 10\\n");
        }
    } else {
        printf("a is not greater than 10\\n");
    }
    return 0;
}`,interviewTip:"Golden coding rule for interviews: Never omit curly braces for conditional blocks, even for single-line statements.",expectedOutput:`a is not greater than 10
`}},{id:20,pdfId:"Q20",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Loops",subtopic:"Loop Types",difficulty:"Basic",type:"Theory",question:"Differentiate between while, do-while, and for loops in C.",answer:{directAnswer:"`for` and `while` loops are entry-controlled loops where condition is checked before executing loop body (0 or more executions), while `do-while` is an exit-controlled loop where condition is checked after the body executes (guaranteeing at least 1 execution).",comparisonTable:{headers:["Feature","`for` Loop","`while` Loop","`do-while` Loop"],rows:[["Control Type","Entry-controlled","Entry-controlled","Exit-controlled"],["Syntax","`for (init; cond; upd)`","`while (cond)`","`do { ... } while (cond);`"],["Minimum Executions","0 times","0 times","1 time (always)"],["Best Used When","Number of iterations is known","Loop depends on condition, iterations unknown","Must execute at least once (e.g. Menu)"],["Trailing Semicolon","No semicolon after header","No semicolon after header","Mandatory semicolon: `while (cond);`"]]},codeExample:`#include <stdio.h>

int main() {
    int i = 10;

    // while loop: does not execute because 10 < 5 is false
    while (i < 5) {
        printf("while: %d\\n", i);
    }

    // do-while loop: executes body once before checking condition
    do {
        printf("do-while executed at least once! i=%d\\n", i);
    } while (i < 5);

    return 0;
}`,interviewTip:"Notice the semicolon `;` at the end of `do { ... } while (condition);`. Omitting it is a common syntax error.",expectedOutput:`do-while executed at least once! i=10
`}},{id:21,pdfId:"Q21",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Loops",subtopic:"break and continue",difficulty:"Basic",type:"Theory",question:"Explain the difference between the break and continue statements.",answer:{directAnswer:"`break` terminates the entire enclosing loop or switch statement immediately, while `continue` skips the remainder of the current iteration and jumps directly to the loop's next iteration test.",comparisonTable:{headers:["Feature","`break` Statement","`continue` Statement"],rows:[["Action","Exits the entire loop immediately","Skips current iteration, starts next"],["Applicability","Can be used in loops (`for`, `while`, `do-while`) and `switch`","Can ONLY be used in loops (`for`, `while`, `do-while`)"],["Flow Control","Jumps to statement following the loop","Jumps to increment/condition check of loop"],["Use Case","Early termination upon finding an element","Bypassing specific unwanted iterations"]]},codeExample:`#include <stdio.h>

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 3) continue; // Skips printing 3
        if (i == 5) break;    // Stops loop before printing 5
        printf("%d ", i);     // Output: 1 2 4 
    }
    return 0;
}`,interviewTip:"`continue` cannot be used inside a standalone `switch` block unless the switch is inside an outer loop (in which case continue affects the outer loop).",expectedOutput:"1 2 4 "}},{id:22,pdfId:"Q22",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Loops",subtopic:"Infinite Loops",difficulty:"Basic",type:"Theory",question:"How is an infinite loop created intentionally in C? Give an example.",answer:{directAnswer:"An intentional infinite loop in C is created when the loop condition is made unconditionally non-zero (true) or omitted, commonly using `while(1)`, `for(;;)`, or `do { } while(1);`.",explanation:["**Real-world Use Cases**: Operating system event loops, embedded system firmware (`super-loops` in microcontrollers), and server listening daemons.","**Idioms in C**:","1. `while(1)`: Clear and widely used.","2. `for(;;)`: Standard canonical C idiom (the compiler knows condition is permanently true without evaluating any condition register).","3. Controlled termination inside the loop using `if (should_stop) break;`."],codeExample:`#include <stdio.h>

int main() {
    int count = 0;
    // Intentional infinite loop
    for (;;) {
        printf("Loop running: %d\\n", ++count);
        if (count >= 3) {
            break; // Controlled exit
        }
    }
    return 0;
}`,interviewTip:"In microcontroller programming (ARM, AVR, 8051), `while(1) { /* process sensors */ }` is the fundamental architecture preventing main from terminating.",expectedOutput:`Loop running: 1
Loop running: 2
Loop running: 3
`}},{id:23,pdfId:"Q23",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Functions",subtopic:"Function Basics",difficulty:"Basic",type:"Theory",question:"What is a function prototype and why is it necessary?",answer:{directAnswer:"A function prototype is a declaration statement that specifies the function's name, return type, and parameter types before its actual definition, enabling the compiler to perform type checking on calls.",explanation:["**Format**: `return_type function_name(param1_type, param2_type);`","**Necessity**:","1. **Type Checking**: Enables the compiler to verify whether arguments match parameter types and numbers, catching mismatches at compile time.","2. **Forward Declaration**: Allows calling functions defined later in the file or in other compilation units.","3. **Return Type Resolution**: Prevents the obsolete C assumption that undeclared functions return `int`."],codeExample:`#include <stdio.h>

// Function prototype (declaration)
double calculateArea(double radius);

int main() {
    double area = calculateArea(3.5); // Compiler verifies argument & return type
    printf("Area = %.2f\\n", area);
    return 0;
}

// Function definition
double calculateArea(double radius) {
    return 3.14159 * radius * radius;
}`,interviewTip:"In modern C (C99 and later), implicit function declarations are illegal. Calling a function without a prior declaration or prototype triggers a compiler warning or error.",expectedOutput:`Area = 38.48
`}},{id:24,pdfId:"Q24",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Functions",subtopic:"Call by Value vs Reference",difficulty:"Medium",type:"Theory",question:"Differentiate between Call by Value and Call by Reference with an example.",answer:{directAnswer:"In Call by Value, a copy of the actual variable's value is passed into the function (modifications do not affect original), while in Call by Reference (simulated in C via pointers), memory addresses are passed (modifications directly mutate original).",comparisonTable:{headers:["Feature","Call by Value","Call by Reference (via Pointers)"],rows:[["What is passed","A copy of the actual parameter's value","Memory address (`&var`) of the parameter"],["Memory Effect","Operates on temporary duplicate stack frame","Directly accesses original memory location"],["Original Value","Cannot be modified by the function","Can be modified using dereference (`*ptr`)"],["Overhead","Memory copied; slow for large structs","Only address (4/8 bytes) copied; very fast"],["Example","`swap(a, b);` (fails to swap)","`swap(&a, &b);` (successfully swaps)"]]},codeExample:`#include <stdio.h>

void swapByValue(int a, int b) {
    int t = a; a = b; b = t; // Only changes local copies
}

void swapByReference(int *a, int *b) {
    int t = *a; *a = *b; *b = t; // Directly alters caller's memory
}

int main() {
    int x = 10, y = 20;
    swapByValue(x, y);
    printf("After Call by Value: x=%d, y=%d\\n", x, y); // x=10, y=20 (Unchanged)

    swapByReference(&x, &y);
    printf("After Call by Reference: x=%d, y=%d\\n", x, y); // x=20, y=10 (Swapped!)
    return 0;
}`,interviewTip:"Strictly speaking, C only supports Call by Value! In C, 'Call by Reference' is simulated by passing the *value of a pointer*.",expectedOutput:`After Call by Value: x=10, y=20
After Call by Reference: x=20, y=10
`}},{id:25,pdfId:"Q25",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Functions",subtopic:"Return Types",difficulty:"Basic",type:"Theory",question:"Can a function return more than one value in C? How can this be achieved?",answer:{directAnswer:"A C function can directly return only one value via the `return` statement. However, multiple values can be returned indirectly using Pointers (output arguments), Structures, Arrays, or Global variables.",explanation:["**Method 1: Pointers / Output Parameters (Most Common)**: Pass addresses of variables as arguments; the function stores results directly into them.","**Method 2: Structure**: Bundle multiple values into a custom `struct` and return the struct by value.","**Method 3: Array / Dynamic Memory**: Return a pointer to dynamically allocated memory (`malloc`) or a static array containing multiple elements."],codeExample:`#include <stdio.h>

// Approach 1: Using pointers as output parameters
void getMinMax(int arr[], int n, int *min, int *max) {
    *min = arr[0];
    *max = arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < *min) *min = arr[i];
        if (arr[i] > *max) *max = arr[i];
    }
}

// Approach 2: Using struct
struct Result { int sum; float avg; };
struct Result calc(int a, int b) {
    struct Result r = { a + b, (a + b) / 2.0f };
    return r;
}

int main() {
    int arr[] = {3, 1, 9, 7};
    int mn, mx;
    getMinMax(arr, 4, &mn, &mx);
    struct Result res = calc(10, 20);
    printf("Min=%d, Max=%d\\n", mn, mx);
    printf("Sum=%d, Avg=%.1f\\n", res.sum, res.avg);
    return 0;
}`,interviewTip:"When returning multiple values using a struct, it is safe because C copies the entire struct across the stack upon return.",expectedOutput:`Min=1, Max=9
Sum=30, Avg=15.0
`}},{id:26,pdfId:"Q26",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Functions",subtopic:"Inline Functions",difficulty:"Medium",type:"Theory",question:"What is the significance of the inline keyword for functions in C?",answer:{directAnswer:"The `inline` keyword (introduced in C99) is a compiler hint requesting that the compiler replace function calls with the actual body of the function at compile time, eliminating the runtime overhead of function call branching and stack manipulation.",explanation:["**Eliminates Overhead**: Avoids pushing arguments onto the stack, saving registers, jumping to function address, and returning.","**Safety vs Macros**: Unlike `#define` preprocessor macros, inline functions provide full compiler type-checking and avoid side-effect errors (e.g. `SQUARE(x++)`).","**Trade-off (Code Bloat)**: Inlining large functions repeatedly increases the final binary size (cache thrashing). Therefore, only small, frequently called functions should be inlined.","**Compiler Discretion**: The `inline` keyword is merely a suggestion; modern optimizing compilers can ignore it if inlining is counterproductive."],codeExample:`#include <stdio.h>

// Compiler replaces max(a, b) with actual ternary comparison directly at call site
static inline int max(int a, int b) {
    return (a > b) ? a : b;
}

int main() {
    int m = max(10, 20); // Fast inline expansion
    printf("Max = %d\\n", m);
    return 0;
}`,interviewTip:"Macro vs Inline function is an interview favorite: Mention that macros do pure textual substitution without type-checking, whereas inline functions are parsed and type-checked by the compiler.",expectedOutput:`Max = 20
`}},{id:27,pdfId:"Q27",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Recursion",subtopic:"Recursion Basics",difficulty:"Basic",type:"Theory",question:"What is recursion? What are the base case and recursive case?",answer:{directAnswer:"Recursion is a programming technique where a function calls itself directly or indirectly to solve a smaller instance of the same problem. Every recursive function must have a Base Case (terminating condition) and a Recursive Case (self-call progressing toward the base case).",explanation:["**Base Case**: The stopping condition that returns a direct result without making further recursive calls. Without it, infinite recursion occurs, leading to Stack Overflow.","**Recursive Case**: The branch of the function where the problem is subdivided and the function calls itself with modified parameters that progressively move toward the base case."],codeExample:`#include <stdio.h>

int factorial(int n) {
    // 1. Base Case: stops recursion
    if (n <= 1) {
        return 1;
    }
    // 2. Recursive Case: calls itself with smaller sub-problem
    return n * factorial(n - 1);
}

int main() {
    printf("5! = %d\\n", factorial(5)); // Output: 120
    return 0;
}`,interviewTip:"Always write the Base Case as the very first line inside any recursive function.",expectedOutput:`5! = 120
`}},{id:28,pdfId:"Q28",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Recursion",subtopic:"Recursion vs Iteration",difficulty:"Medium",type:"Theory",question:"Compare recursion and iteration in terms of memory usage and performance.",answer:{directAnswer:"Iteration executes instructions repeatedly using loops with O(1) constant memory on a single stack frame, whereas recursion allocates a new stack activation frame for every call (O(N) auxiliary memory), causing higher memory consumption and function call overhead.",comparisonTable:{headers:["Criterion","Recursion","Iteration (Loops)"],rows:[["Memory Usage","High (O(N) stack memory for activation records)","Low (O(1) constant memory)"],["Execution Speed","Slower due to function call overhead","Faster directly executing loop jumps"],["Stack Overflow","Risk of Stack Overflow if depth is large","No stack overflow risk (infinite loop merely hangs)"],["Code Complexity","Clean, concise for trees, graphs, divide & conquer","Can require manual stacks for non-linear structures"],["Termination","Governed by Base Case","Governed by loop termination condition"]]},interviewTip:"Tail recursion is a special case where the recursive call is the final statement. Compilers can optimize tail recursion (Tail Call Optimization / TCO) into a flat iterative loop."}},{id:29,pdfId:"Q29",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Recursion",subtopic:"Stack Overflow",difficulty:"Medium",type:"Theory",question:"What causes a stack overflow error in a recursive function?",answer:{directAnswer:"A stack overflow error occurs when recursive function calls exceed the finite call-stack memory allocated to the program, exhausting stack capacity and causing a crash (Segmentation Fault).",explanation:["**Primary Causes**:","1. **Missing or Faulty Base Case**: The function has no termination condition and keeps calling itself indefinitely.","2. **Non-Converging Arguments**: Recursive calls do not diminish toward the base case (e.g., calling `f(n)` instead of `f(n-1)`).","3. **Excessive Recursion Depth**: Even with a valid base case, very deep recursion (e.g. N = 1,000,000) exhausts default stack size (typically 1MB-8MB).","4. **Large Local Variables**: Allocating huge arrays inside recursive functions rapidly burns stack frames."],codeExample:`#include <stdio.h>

// Safe demo showing stack depth vs missing base case
void countdown(int count) {
    if (count <= 0) { // Base case prevents stack overflow!
        printf("Base case reached safely.\\n");
        return;
    }
    countdown(count - 1);
}

int main() {
    countdown(3);
    // Without the base case check, recursive calls fill the call stack -> SIGSEGV
    return 0;
}`,interviewTip:"Mention that the call stack stores local variables, parameter values, and return addresses for each call. When stack hits its limit, an OS hardware trap triggers a SIGSEGV.",expectedOutput:`Base case reached safely.
`}},{id:30,pdfId:"Q30",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Arrays",subtopic:"Array Basics",difficulty:"Basic",type:"Theory",question:"Why are array indices in C always started from zero?",answer:{directAnswer:"Array indices in C start from 0 because the index represents an offset (distance) from the array's base memory address rather than an ordinal position.",explanation:["**Pointer Offset Formula**: In C, array subscript syntax `arr[i]` is internally evaluated as `*(arr + i)`.","**Base Address Calculation**: If array base address is `0x1000`, the first element is located at `0x1000 + (0 * sizeof(element))` = `0x1000`. Thus, offset `0` points directly to the start.","**Hardware Efficiency**: Starting from 0 saves an arithmetic subtraction instruction (like `address = base + (i - 1) * size`) on every array access, providing raw machine-level efficiency."],codeExample:`#include <stdio.h>

int main() {
    int arr[3] = {10, 20, 30};
    
    // arr[0] is *(arr + 0) -> Base address + 0 bytes
    // arr[1] is *(arr + 1) -> Base address + 1 * sizeof(int)
    printf("arr[0] = %d via pointer *(arr+0) = %d\\n", arr[0], *(arr + 0));
    printf("arr[1] = %d via pointer *(arr+1) = %d\\n", arr[1], *(arr + 1));
    return 0;
}`,interviewTip:"Fun trivia: In C, `arr[i]` and `i[arr]` are mathematically identical because `*(arr + i)` is commutative!",expectedOutput:`arr[0] = 10 via pointer *(arr+0) = 10
arr[1] = 20 via pointer *(arr+1) = 20
`}},{id:31,pdfId:"Q31",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Arrays",subtopic:"Array vs Pointer",difficulty:"Medium",type:"Theory",question:"Differentiate between an array and a pointer in C.",answer:{directAnswer:"An array is a fixed contiguous block of allocated memory whose base address is a constant pointer, whereas a pointer is a distinct variable that stores the memory address of another entity and can be reassigned.",comparisonTable:{headers:["Feature","Array (`int arr[5]`)","Pointer (`int *p`)"],rows:[["Definition","A contiguous collection of elements of same type","A variable holding memory address of a type"],["Memory Allocation","Allocated automatically at declaration (5 × 4 = 20 bytes)","Allocated for pointer variable itself (4 or 8 bytes)"],["Reassignment","Cannot be reassigned (`arr = ptr` is illegal error)","Can be reassigned (`p = arr`, `p = NULL`)"],["`sizeof` operator","Returns total memory occupied by all elements","Returns size of the pointer variable (4 or 8 bytes)"],["Arithmetic (`++`)","`arr++` is invalid (constant pointer)","`p++` is valid (advances to next memory location)"]]},codeExample:`#include <stdio.h>

int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int *p = arr;

    printf("sizeof(arr): %zu bytes\\n", sizeof(arr)); // 20 bytes (5 * 4)
    printf("sizeof(p):   %zu bytes\\n", sizeof(p));   // 8 bytes (on 64-bit machine)

    p++; // Valid: pointer advances to &arr[1]
    // arr++; // INVALID: compilation error (lvalue required)
    return 0;
}`,interviewTip:"Emphasize that an array name is not a pointer variable; it decays into a pointer value in most expressions.",expectedOutput:`sizeof(arr): 20 bytes
sizeof(p):   8 bytes
`}},{id:32,pdfId:"Q32",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Arrays",subtopic:"2D Arrays",difficulty:"Medium",type:"Theory",question:"How is a 2D array stored in memory? Explain row-major order.",answer:{directAnswer:"In C, multidimensional arrays are stored in contiguous linear 1D physical RAM memory using **Row-Major Order**, meaning all elements of the first row are stored sequentially, followed by the second row, and so on.",explanation:["**Row-Major Storage**: For a 2D array `arr[R][C]`, row 0 (`arr[0][0], arr[0][1], ... arr[0][C-1]`) occupies the lowest addresses, followed immediately by row 1.","**Memory Address Formula**: The physical address of `arr[i][j]` is calculated as: Address(arr[i][j]) = BaseAddress + (i × C + j) × sizeof(element)","**Cache Performance**: Iterating row-by-row (outer loop i, inner loop j) ensures sequential memory access, maximizing CPU cache line hits."],codeExample:`#include <stdio.h>

int main() {
    int arr[2][3] = { {10, 20, 30}, {40, 50, 60} };

    printf("Byte offsets in contiguous row-major memory:\\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            size_t offset = (size_t)((char*)&arr[i][j] - (char*)&arr[0][0]);
            printf("arr[%d][%d] at +%zu bytes = %d\\n", i, j, offset, arr[i][j]);
        }
    }
    return 0;
}`,interviewTip:"In function prototypes accepting 2D arrays, specifying the column dimension is mandatory (e.g. `void func(int arr[][3])`), because the compiler needs C to compute offsets.",expectedOutput:`Byte offsets in contiguous row-major memory:
arr[0][0] at +0 bytes = 10
arr[0][1] at +4 bytes = 20
arr[0][2] at +8 bytes = 30
arr[1][0] at +12 bytes = 40
arr[1][1] at +16 bytes = 50
arr[1][2] at +20 bytes = 60
`}},{id:33,pdfId:"Q33",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Arrays",subtopic:"Array as Function Argument",difficulty:"Medium",type:"Theory",question:"Why does an array decay into a pointer when passed to a function?",answer:{directAnswer:"An array decays into a pointer to its first element when passed to a function for performance and memory efficiency, avoiding the expensive overhead of copying entire array contents onto the call stack.",explanation:["**Array Decay**: When an array identifier appears in an expression (like an argument list), its type converts from `type[N]` to `type*`.","**Loss of Size Information**: Inside the receiving function, `sizeof(param)` returns the size of the pointer (4 or 8 bytes), NOT the size of the array. Hence, array length must always be passed as a separate argument.","**Syntax Equivalence**: In parameter lists, `int arr[]` and `int *arr` are treated identically by the compiler."],codeExample:`#include <stdio.h>

void printSize(int arr[], int n) {
    // arr decayed into int*, so sizeof(arr) is pointer size (8 bytes on 64-bit)
    printf("Inside function: sizeof(arr) = %zu bytes (pointer size)\\n", sizeof(arr));
    printf("Actual array bytes via passed n: %zu bytes\\n", n * sizeof(int));
}

int main() {
    int myArr[10];
    printf("Inside main: sizeof(myArr) = %zu bytes (full array!)\\n", sizeof(myArr)); // 40 bytes
    printSize(myArr, 10); // 8 bytes on 64-bit OS
    return 0;
}`,interviewTip:"Always pass the size of an array as a companion parameter when passing arrays into C functions.",expectedOutput:`Inside main: sizeof(myArr) = 40 bytes (full array!)
Inside function: sizeof(arr) = 8 bytes (pointer size)
Actual array bytes via passed n: 40 bytes
`}},{id:34,pdfId:"Q34",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Strings",subtopic:"String Basics",difficulty:"Basic",type:"Theory",question:"How are strings represented internally in C? What is the role of the null character?",answer:{directAnswer:"In C, strings are not a primitive data type but are represented as 1D arrays of characters terminated by a null character (`'\\0'`, ASCII value 0). The null character marks the end of the string.",explanation:["**Role of `'\\0'`**: Because C arrays do not record their length in memory, string processing functions (`strlen`, `strcpy`, `printf(\"%s\")`) sequentially scan characters until they encounter `\\0`.","**Memory Size**: A string literal of N visible characters always occupies N + 1 bytes of memory to accommodate `'\\0'`.","**Missing Null Terminator Danger**: Without `'\\0'`, string functions keep reading adjacent memory until a zero byte happens to appear, resulting in garbage characters or a segmentation fault."],codeExample:`#include <stdio.h>

int main() {
    // "Hello" contains 5 letters + 1 '\\0' = 6 bytes
    char str[] = "Hello"; 

    printf("String: %s\\n", str);
    printf("sizeof(str): %zu bytes\\n", sizeof(str)); // 6

    // Showing ASCII codes:
    for (int i = 0; i < 6; i++) {
        printf("char[%d] = '%c' (ASCII %d)\\n", i, str[i], str[i]);
    }
    return 0;
}`,interviewTip:"Never confuse `'0'` (the character 0, ASCII 48) with `'\\0'` (null character, ASCII 0).",expectedOutput:`String: Hello
sizeof(str): 6 bytes
char[0] = 'H' (ASCII 72)
char[1] = 'e' (ASCII 101)
char[2] = 'l' (ASCII 108)
char[3] = 'l' (ASCII 108)
char[4] = 'o' (ASCII 111)
char[5] = '\0' (ASCII 0)
`}},{id:35,pdfId:"Q35",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Strings",subtopic:"String Functions",difficulty:"Basic",type:"Theory",question:"Differentiate between strcpy() and strncpy() functions.",answer:{directAnswer:"`strcpy(dest, src)` copies the entire source string until it hits `\\0` without checking destination buffer size (vulnerable to buffer overflow), whereas `strncpy(dest, src, n)` safely copies at most n characters.",comparisonTable:{headers:["Feature","`strcpy(dest, src)`","`strncpy(dest, src, n)`"],rows:[["Length Limit","No limit; copies until source `\\0`","Bounded: copies at most n characters"],["Buffer Overflow Risk","High security risk if source > dest","Safer against buffer overflow"],["Null Termination","Guarantees null termination","Does NOT guarantee null termination if length >= n"],["Padding","No extra padding added","Pads destination with null bytes if source < n"],["Header Required","`<string.h>`","`<string.h>`"]]},codeExample:`#include <stdio.h>
#include <string.h>

int main() {
    char dest[6];
    // strncpy copies at most sizeof(dest)-1 characters
    strncpy(dest, "HelloWorld", sizeof(dest) - 1);
    dest[sizeof(dest) - 1] = '\\0'; // Crucial: explicitly ensure null termination!

    printf("Safe copy: %s\\n", dest); // "Hello"
    return 0;
}`,interviewTip:"Always remember: If source length is ≥ n, `strncpy` does NOT append `'\\0'`. You must manually set `dest[n-1] = '\\0'`.",expectedOutput:`Safe copy: Hello
`}},{id:36,pdfId:"Q36",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Strings",subtopic:"gets vs fgets",difficulty:"Medium",type:"Theory",question:"Why is gets() considered unsafe? How does fgets() overcome this issue?",answer:{directAnswer:"`gets()` is dangerous and deprecated in C99 (removed in C11) because it performs no buffer bounds checking, leading to buffer overflow and security vulnerabilities. `fgets()` solves this by accepting the maximum buffer size as an explicit parameter.",explanation:["**Vulnerability of `gets(buf)`**: If user types 100 characters into a 10-byte buffer, `gets()` writes past the buffer into adjacent stack memory, corrupting the return address (classic stack smashing exploit).","**Safety in `fgets(buf, size, stdin)`**: Reads at most `size - 1` characters and always appends `'\\0'` at the end, ensuring memory boundaries are strictly respected.","**Newline Difference**: `fgets()` retains the trailing newline character `'\\n'` if it fits in the buffer, whereas `gets()` discarded it."],codeExample:`#include <stdio.h>
#include <string.h>

int main() {
    char buffer[10];

    printf("Enter text: ");
    // Safe input reading:
    if (fgets(buffer, sizeof(buffer), stdin) != NULL) {
        // Strip trailing newline if present:
        buffer[strcspn(buffer, "\\n")] = '\\0';
        printf("Safely read: %s\\n", buffer);
    }
    return 0;
}`,expectedOutput:"Enter text: ",interviewTip:"If asked in an interview 'Why was `gets()` removed from standard C?', state clearly: 'Because it is impossible to use `gets()` safely against malicious input that exceeds the buffer size.'"}},{id:37,pdfId:"Q37",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Storage Classes",subtopic:"Storage Class Types",difficulty:"Basic",type:"Theory",question:"List and briefly explain the four storage classes available in C.",answer:{directAnswer:"The four storage classes in C are `auto`, `register`, `static`, and `extern`. They define a variable's scope (visibility), lifetime (longevity), storage location, and default initial value.",comparisonTable:{headers:["Storage Class","Keyword","Storage","Default Value","Scope","Lifetime"],rows:[["Automatic","`auto`","Stack RAM","Garbage","Local block","Within function block"],["Register","`register`","CPU Register","Garbage","Local block","Within function block"],["Static","`static`","Data segment","Zero (`0`)","Local or File","Entire program execution"],["External","`extern`","Data segment","Zero (`0`)","Global / Multi-file","Entire program execution"]]},interviewTip:"Cannot take the address of a `register` variable using `&var` because CPU registers do not have memory RAM addresses!"}},{id:38,pdfId:"Q38",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Storage Classes",subtopic:"static keyword",difficulty:"Medium",type:"Theory",question:"What is the significance of the static keyword for a local variable?",answer:{directAnswer:"When applied to a local variable inside a function, `static` causes the variable to be allocated once in the data segment (initialized to zero by default) and retain its value between successive function calls across the entire program lifetime.",explanation:["**Persistence**: Normal local (`auto`) variables are destroyed when the function returns. A `static` local variable persists its state across calls.","**Scope**: Its visibility remains restricted to the local enclosing block (cannot be accessed outside that function).","**Single Initialization**: Initialization expression is evaluated only once during program startup before `main()` begins."],codeExample:`#include <stdio.h>

void visitCounter() {
    static int visits = 0; // Initialized only once!
    visits++;
    printf("Visit count: %d\\n", visits);
}

int main() {
    visitCounter(); // 1
    visitCounter(); // 2
    visitCounter(); // 3
    return 0;
}`,interviewTip:"What does `static` do to a global variable or function? It limits its linkage/scope strictly to the current source file, hiding it from other translation units (internal linkage).",expectedOutput:`Visit count: 1
Visit count: 2
Visit count: 3
`}},{id:39,pdfId:"Q39",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Storage Classes",subtopic:"extern keyword",difficulty:"Medium",type:"Theory",question:"What is the purpose of the extern storage class specifier?",answer:{directAnswer:"The `extern` keyword declares a global variable or function without allocating memory, informing the compiler that the definition exists in another file or later in the current file.",explanation:["**Multi-file Projects**: Essential in C when multiple `.c` files need to access the same shared global variable.","**Prevents Duplicate Symbols**: If file A defines `int globalCount = 0;`, file B writes `extern int globalCount;` to use it without causing linker 'multiple definition' errors.","**Function Declarations**: All function prototypes are implicitly `extern` by default in C."],codeExample:`// Forward declaration using extern (commonly placed in another .c file)
extern int sharedCounter;

#include <stdio.h>

void display() {
    printf("Shared value = %d\\n", sharedCounter);
}

int main() {
    display();
    return 0;
}

// Actual definition & memory allocation (could be in File1.c)
int sharedCounter = 100;`,interviewTip:"If you initialize an extern variable at file scope (`extern int x = 50;`), it becomes a definition, and memory is allocated.",expectedOutput:`Shared value = 100
`}},{id:40,pdfId:"Q40",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Pointers",subtopic:"Pointer Basics",difficulty:"Basic",type:"Theory",question:"What is a NULL pointer, and how is it different from an uninitialized pointer?",answer:{directAnswer:"A NULL pointer is a pointer explicitly assigned a value of `0` or `NULL`, indicating that it deliberately points to no valid memory location. An uninitialized pointer (wild pointer) contains an arbitrary garbage address.",comparisonTable:{headers:["Aspect","NULL Pointer","Uninitialized (Wild) Pointer"],rows:[["Value","Explicitly `0` / `((void*)0)`","Random garbage bit pattern from stack memory"],["Target","Guaranteed to point nowhere valid","Points to unpredictable memory address"],["Checkable","Easily checked with `if (ptr != NULL)`","Cannot be detected or verified safely"],["Dereferencing Result","Causes predictable, clean OS crash (SIGSEGV)","Corrupts memory or causes silent undefined behavior"]]},codeExample:`#include <stdio.h>

int main() {
    int *p1 = NULL; // Safe: explicitly indicates no target
    // int *p2;     // WILD POINTER if uninitialized: points to unknown garbage memory!

    if (p1 == NULL) {
        printf("p1 is safely recognized as NULL\\n");
    }
    return 0;
}`,interviewTip:"Rule of thumb: Always initialize pointers to `NULL` if they do not yet have an immediate target.",expectedOutput:`p1 is safely recognized as NULL
`}},{id:41,pdfId:"Q41",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Pointers",subtopic:"Void Pointer",difficulty:"Medium",type:"Theory",question:"Differentiate between a NULL pointer and a void pointer.",answer:{directAnswer:"A NULL pointer is a pointer *value* representing the absence of an address (`0`), while a `void*` (generic pointer) is a pointer *data type* that can store the memory address of any data type without type-specific constraints.",comparisonTable:{headers:["Feature","NULL Pointer","Void Pointer (`void*`)"],rows:[["Nature","A specific pointer value (`(void*)0`)","A generic pointer data type"],["Purpose","Signals an invalid or empty pointer target","Enables generic programming (`malloc`, `qsort`)"],["Dereferencing","Illegal (crashes program)","Cannot be dereferenced directly without typecasting"],["Pointer Arithmetic","Not applicable","Cannot perform pointer arithmetic without cast (size unknown)"]]},codeExample:`#include <stdio.h>

int main() {
    int x = 42;
    void *vptr = &x; // Generic pointer holds address of an int

    // Direct dereference: *vptr is ILLEGAL
    // Must cast first:
    printf("Value = %d\\n", *(int*)vptr);

    int *nptr = NULL; // Pointer value representing nothing
    if (nptr == NULL) {
        printf("nptr is NULL\\n");
    }
    return 0;
}`,interviewTip:"`malloc()` returns a `void*`, allowing it to be assigned to any typed pointer (`int*`, `char*`) without explicit casting in C.",expectedOutput:`Value = 42
nptr is NULL
`}},{id:42,pdfId:"Q42",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Pointers",subtopic:"Pointer Arithmetic",difficulty:"Medium",type:"Theory",question:"Explain pointer arithmetic with an example of incrementing a pointer to an int array.",answer:{directAnswer:"Pointer arithmetic computes memory addresses scaled by the `sizeof(data_type)` of the pointer. Incrementing a pointer (`ptr++`) increases its stored address by `sizeof(*ptr)` bytes rather than by 1 byte.",explanation:["**Scaling Rule**: Address after `ptr + n` = Current Address + (n × sizeof(*ptr)).","**Example with `int*`**: If an `int` takes 4 bytes and `ptr = 0x1000`, `ptr + 1` evaluates to `0x1004` (not `0x1001`).","**Valid Operations**: Adding/subtracting an integer to/from a pointer, subtracting two pointers of the same type (`ptr2 - ptr1` yields number of elements between them), comparing two pointers (`<`, `==`).","**Invalid Operations**: Adding two pointers, multiplying/dividing pointers."],codeExample:`#include <stdio.h>

int main() {
    int arr[] = {100, 200, 300};
    int *p = arr;

    printf("Initial offset: +%zu bytes, value: %d\\n", (size_t)((char*)p - (char*)arr), *p); // 100
    p++; // Advances address by 4 bytes (sizeof(int))
    printf("After p++:      +%zu bytes, value: %d\\n", (size_t)((char*)p - (char*)arr), *p); // 200
    return 0;
}`,interviewTip:"Difference between `*(p++)`, `(*p)++`, and `*++p`: `*(p++)` uses current value then advances pointer; `(*p)++` increments the value pointed to; `*++p` advances pointer then accesses value.",expectedOutput:`Initial offset: +0 bytes, value: 100
After p++:      +4 bytes, value: 200
`}},{id:43,pdfId:"Q43",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Pointers",subtopic:"Double Pointers",difficulty:"Medium",type:"Theory",question:"What is a pointer to a pointer? Give a practical use case.",answer:{directAnswer:"A pointer to a pointer (double pointer, declared with `**`) is a variable that stores the memory address of another pointer variable.",explanation:["**Syntax**: `int **pp;` where `pp` points to `p`, and `p` points to `int x`.","**Practical Use Cases**:","1. **Modifying a Pointer inside a Function**: To allocate or reassign a pointer inside a function so the caller's pointer changes (e.g. linked list insertions or dynamic memory allocation inside helper functions).","2. **Dynamic 2D Arrays**: Storing arrays of pointers to dynamically allocated rows (`int **matrix`).","3. **Command-Line Arguments**: Standard `int main(int argc, char **argv)` where `argv` is an array of strings."],codeExample:`#include <stdio.h>
#include <stdlib.h>

// Modifies caller's pointer by passing its address (&ptr)
void allocate(int **p) {
    *p = (int*)malloc(sizeof(int));
    **p = 99;
}

int main() {
    int *ptr = NULL;
    allocate(&ptr); // Pass address of pointer
    printf("Allocated value: %d\\n", *ptr); // 99
    free(ptr);
    return 0;
}`,interviewTip:"If a function needs to modify an `int`, you pass `int*`. If a function needs to modify an `int*`, you must pass `int**`!",expectedOutput:`Allocated value: 99
`}},{id:44,pdfId:"Q44",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Pointers",subtopic:"Function Pointers",difficulty:"Medium",type:"Theory",question:"What is a function pointer? Where is it commonly used?",answer:{directAnswer:"A function pointer is a pointer that stores the starting execution address of a function in the code/text segment of memory, allowing functions to be called dynamically and passed as arguments.",explanation:["**Syntax**: `return_type (*ptr_name)(param_types);`","**Parentheses Importance**: `int (*fp)(int, int)` is a function pointer. Without parentheses, `int *fp(int, int)` declares a regular function returning an `int*`.","**Common Use Cases**:","1. **Callbacks**: Passing custom handlers into generic functions (e.g. comparison function in `qsort()`).","2. **Event-driven systems**: Handling GUI events, hardware interrupts, and signal handlers.","3. **State Machines & Jump Tables**: Arrays of function pointers (`void (*states[3])()`)."],codeExample:`#include <stdio.h>

int add(int a, int b) { return a + b; }
int multiply(int a, int b) { return a * b; }

// Higher-order function taking a function pointer
void compute(int a, int b, int (*op)(int, int)) {
    printf("Result: %d\\n", op(a, b));
}

int main() {
    compute(5, 3, add);      // Pass add function -> Result: 8
    compute(5, 3, multiply); // Pass multiply function -> Result: 15
    return 0;
}`,interviewTip:"Remember the standard library `qsort` comparator prototype: `int compare(const void *a, const void *b)` is the quintessential function pointer.",expectedOutput:`Result: 8
Result: 15
`}},{id:45,pdfId:"Q45",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Dynamic Memory Allocation",subtopic:"malloc vs calloc",difficulty:"Basic",type:"Theory",question:"Differentiate between malloc() and calloc() functions.",answer:{directAnswer:"`malloc(size)` allocates a single uninitialized contiguous block of memory with garbage values, whereas `calloc(num, size)` allocates multiple contiguous blocks of memory and zeroes out all allocated bytes.",comparisonTable:{headers:["Feature","`malloc()`","`calloc()`"],rows:[["Full Name","Memory Allocation","Contiguous Allocation"],["Parameters","1 argument: `size_t total_bytes`","2 arguments: `size_t count, size_t size_each`"],["Initialization","Leaves memory uninitialized (contains garbage values)","Initializes all allocated bytes to zero (`0`)"],["Speed","Faster (avoids zeroing memory)","Slightly slower (must zero out all memory)"],["Syntax","`ptr = (int*)malloc(n * sizeof(int));`","`ptr = (int*)calloc(n, sizeof(int));`"]]},codeExample:`#include <stdio.h>
#include <stdlib.h>

int main() {
    int *m = (int*)malloc(3 * sizeof(int)); // m contains garbage
    int *c = (int*)calloc(3, sizeof(int)); // c[0], c[1], c[2] are all 0

    printf("calloc values: %d %d %d\\n", c[0], c[1], c[2]); // 0 0 0

    free(m);
    free(c);
    return 0;
}`,interviewTip:"Both return `NULL` if heap memory is exhausted. Always check `if (ptr == NULL)` before accessing dynamically allocated memory.",expectedOutput:`calloc values: 0 0 0
`}},{id:46,pdfId:"Q46",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Dynamic Memory Allocation",subtopic:"realloc and free",difficulty:"Medium",type:"Theory",question:"Explain the purpose of realloc() and free() functions with an example scenario.",answer:{directAnswer:"`realloc()` dynamically resizes a previously allocated memory block without losing its existing data, while `free()` deallocates heap memory back to the operating system to prevent memory leaks.",explanation:["**`realloc(ptr, new_size)` Mechanism**:","1. If contiguous space exists at the current location, it expands the block in place.","2. If contiguous space is not available, it allocates a new block elsewhere, copies existing data over, frees the old block, and returns the new pointer.","3. Returns `NULL` if memory reallocation fails.","**`free(ptr)` Mechanism**:","Releases the allocated block from the heap. After freeing, `ptr` becomes a **dangling pointer** unless reset to `NULL`."],codeExample:`#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = (int*)malloc(2 * sizeof(int));
    arr[0] = 10; arr[1] = 20;

    // Expand array from 2 elements to 4 elements
    int *temp = (int*)realloc(arr, 4 * sizeof(int));
    if (temp != NULL) {
        arr = temp;
        arr[2] = 30;
        arr[3] = 40;
        printf("Resized: %d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3]);
    }

    free(arr);    // Free heap memory
    arr = NULL;   // Prevent dangling pointer
    return 0;
}`,interviewTip:"Never do `arr = realloc(arr, new_size)`. If realloc fails and returns `NULL`, the original memory pointer is lost, creating a memory leak! Always store in a temporary pointer first.",expectedOutput:`Resized: 10 20 30 40
`}},{id:47,pdfId:"Q47",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Dynamic Memory Allocation",subtopic:"Memory Leak",difficulty:"Medium",type:"Theory",question:"What is a memory leak? How can it be avoided in a C program?",answer:{directAnswer:"A memory leak occurs when dynamically allocated heap memory (`malloc`/`calloc`/`realloc`) is no longer needed by the program but is never released via `free()`, making that memory unavailable to the system until the process terminates.",explanation:["**Consequences**: Long-running applications (like servers or daemons) gradually consume all available RAM, causing severe performance degradation and eventual crashes.","**Common Causes**:","1. Losing pointer reference before freeing (e.g. `p = malloc(10); p = malloc(20);`).","2. Returning early from a function (via `return` or error condition) without calling `free()`.","**How to Avoid**:","1. Follow the RAII principle: Every `malloc` must have a matching `free()`.","2. Set freed pointers to `NULL` immediately (`free(p); p = NULL;`).","3. Use memory debugging tools like **Valgrind** or AddressSanitizer (`-fsanitize=address`)."],codeExample:`#include <stdio.h>
#include <stdlib.h>

void safeFunction() {
    int *data = (int*)malloc(100 * sizeof(int));
    if (!data) return;

    data[0] = 42;
    printf("Allocated and used data[0] = %d\\n", data[0]);

    free(data);  // Crucial: Deallocate before exiting!
    data = NULL; // Safe practice
}

int main() {
    safeFunction();
    return 0;
}`,interviewTip:"Interview viva: 'Does memory leak crash the program immediately?' Answer: No, it causes gradual memory depletion over time, degrading system responsiveness until out-of-memory.",expectedOutput:`Allocated and used data[0] = 42
`}},{id:48,pdfId:"Q48",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Structures",subtopic:"Structure vs Union",difficulty:"Medium",type:"Theory",question:"Differentiate between a structure and a union in terms of memory allocation.",answer:{directAnswer:"In a `struct`, every member gets its own separate memory location (total size is the sum of member sizes plus padding), whereas in a `union`, all members share the same single memory location (total size equals the size of the largest member).",comparisonTable:{headers:["Feature","Structure (`struct`)","Union (`union`)"],rows:[["Keyword","`struct`","`union`"],["Memory Allocation","Separate memory for each member","Single shared memory for all members"],["Total Size","Sum of members' sizes + alignment padding","Size of its largest data member"],["Member Access","All members can be accessed simultaneously","Only one member can hold valid data at any given time"],["Overwriting","Altering one member does not affect others","Altering one member overwrites other members"],["Use Case","Grouping related diverse attributes (e.g. Student)","Memory conservation / variant types (e.g. Hardware registers)"]]},codeExample:`#include <stdio.h>

struct S { int i; char c; double d; };
union U  { int i; char c; double d; };

int main() {
    printf("sizeof(struct S): %zu bytes\\n", sizeof(struct S)); // typically 16 bytes (padding)
    printf("sizeof(union U):  %zu bytes\\n", sizeof(union U));  // 8 bytes (size of double)
    return 0;
}`,interviewTip:"Unions are widely used in embedded systems to interpret the same raw memory bytes as different data representations (e.g. reading 4 bytes as an integer or as 4 individual bytes).",expectedOutput:`sizeof(struct S): 16 bytes
sizeof(union U):  8 bytes
`}},{id:49,pdfId:"Q49",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Structures",subtopic:"Nested Structures",difficulty:"Medium",type:"Theory",question:"What is a nested structure? Give an example of accessing its members.",answer:{directAnswer:"A nested structure is a structure that contains an instance of another structure as one of its members, enabling hierarchical data modeling.",explanation:["**Accessing Members**: Use chained dot operators (`outer.inner.member`) for structure variables, or arrow operator (`outerPtr->inner.member`) for pointers.","**Design**: Encapsulates logical groupings (e.g. putting an `Address` or `Date` structure inside an `Employee` structure)."],codeExample:`#include <stdio.h>

struct Date {
    int day, month, year;
};

struct Student {
    int id;
    char name[30];
    struct Date dob; // Nested structure member
};

int main() {
    struct Student s1 = {101, "Vijay", {15, 8, 2004}};

    // Access nested members with chained dot operators:
    printf("Student: %s, DOB: %02d/%02d/%d\\n", 
           s1.name, s1.dob.day, s1.dob.month, s1.dob.year);
    return 0;
}`,interviewTip:"A structure cannot contain an instance of itself (`struct Node n;` is illegal recursive sizing), but it CAN contain a pointer to itself (`struct Node *next;`), which forms the basis for self-referential structures like Linked Lists.",expectedOutput:`Student: Vijay, DOB: 15/08/2004
`}},{id:50,pdfId:"Q50",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Unions",subtopic:"Union Memory",difficulty:"Medium",type:"Theory",question:"How much memory does a union occupy? Explain with an example.",answer:{directAnswer:"A union occupies memory equal to the size of its largest member, rounded up to the nearest multiple of the strictest alignment requirement among its members.",explanation:["**Shared Memory Principle**: Because a union stores only one member at any given moment, the compiler allocates a single block big enough for the biggest type.","**Alignment Padding**: If the largest member is an array like `char arr[9]` (9 bytes) but the union also contains an `int` (4-byte alignment), the union size is padded to 12 bytes to align with 4-byte boundaries."],codeExample:`#include <stdio.h>

union Data {
    char ch;        // 1 byte
    int count;      // 4 bytes
    double salary;  // 8 bytes (largest member)
};

int main() {
    union Data d;
    printf("Size of union Data: %zu bytes\\n", sizeof(d)); // Exactly 8 bytes

    d.count = 100;
    printf("d.count = %d\\n", d.count);

    d.salary = 75000.50; // Overwrites d.count in memory!
    printf("d.salary = %.2f\\n", d.salary);
    return 0;
}`,interviewTip:"Always mention alignment: 'Size is at least the size of the largest member, plus any padding required for member alignment.'",expectedOutput:`Size of union Data: 8 bytes
d.count = 100
d.salary = 75000.50
`}},{id:51,pdfId:"Q51",sectionId:1,sectionName:"Section 1: Technical Interview Questions",topic:"Enumeration",subtopic:"enum Basics",difficulty:"Basic",type:"Theory",question:"What is an enum in C? What are the default values assigned to enum constants?",answer:{directAnswer:"An enumeration (`enum`) is a user-defined data type in C that consists of named integer constants, improving code readability and maintainability. By default, the first enum constant is assigned `0`, and each subsequent constant increments by `1`.",explanation:["**Default Sequence**: `enum Day { SUN, MON, TUE };` sets `SUN = 0`, `MON = 1`, `TUE = 2`.","**Custom Values**: Any constant can be explicitly assigned a value; unassigned following constants increment from the preceding value.","**Internal Type**: In C, enum constants are treated as integer constants of type `int`."],codeExample:`#include <stdio.h>

enum Status {
    SUCCESS = 0,
    FAILED = 1,
    PENDING = 5,
    TIMEOUT      // Automatically assigned 5 + 1 = 6
};

int main() {
    enum Status s = TIMEOUT;
    printf("PENDING: %d, TIMEOUT: %d\\n", PENDING, s); // 5, 6
    return 0;
}`,interviewTip:"Why use `enum` instead of `#define`? Enums are scoped, typed, visible in symbolic debuggers (like GDB), and generate sequential integers automatically.",expectedOutput:`PENDING: 5, TIMEOUT: 6
`}},{id:52,pdfId:"Q51",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Prime Number",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Prime Number.",answer:{directAnswer:"A prime number is an integer greater than 1 that has no positive divisors other than 1 and itself. We test divisibility from 2 up to √N in O(√N) time.",algorithmSteps:["1. Input integer N.","2. If N ≤ 1, return false (not prime).","3. Loop i from 2 up to √N (i × i ≤ N):","   - If N % i == 0, return false (composite).","4. If no divisor is found, return true (prime)."],codeExample:`#include <stdio.h>
#include <stdbool.h>

bool isPrime(int n) {
    if (n <= 1) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int main() {
    int n = 29;
    printf("%d is %s\\n", n, isPrime(n) ? "PRIME" : "NOT PRIME");
    return 0;
}`,interviewTip:"Why loop only up to √N? Because any factor larger than √N must have a corresponding paired factor smaller than √N.",expectedOutput:`29 is PRIME
`}},{id:53,pdfId:"Q52",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Palindrome Number",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Palindrome Number.",answer:{directAnswer:"A palindrome number remains unchanged when its digits are reversed (e.g., 121, 1331). We extract digits from right to left, reverse the number, and compare with original.",algorithmSteps:["1. Store original number N into variable `temp`.","2. Initialize `reversed = 0`.","3. While N > 0:","   - `rem = N % 10`","   - `reversed = (reversed * 10) + rem`","   - `N = N / 10`","4. If `temp == reversed`, it is a Palindrome; else, it is not."],codeExample:`#include <stdio.h>

int isPalindrome(int n) {
    int temp = n, rev = 0;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    return temp == rev;
}

int main() {
    int num = 1221;
    printf("%d is %s\\n", num, isPalindrome(num) ? "a Palindrome" : "Not a Palindrome");
    return 0;
}`,interviewTip:"Negative numbers are generally not palindromes because the minus sign is at the front.",expectedOutput:`1221 is a Palindrome
`}},{id:54,pdfId:"Q53",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Armstrong Number",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Armstrong Number.",answer:{directAnswer:"An Armstrong (narcissistic) number is an n-digit number equal to the sum of its digits each raised to the power of n (e.g. 153 = 1³ + 5³ + 3³ = 1 + 125 + 27 = 153).",algorithmSteps:["1. Count total digits d in the number N.","2. Initialize `sum = 0` and copy N to `temp`.","3. While `temp > 0`:","   - Extract last digit: `rem = temp % 10`","   - Compute rem^d and add to `sum`","   - `temp = temp / 10`","4. If `sum == N`, then N is an Armstrong number."],codeExample:`#include <stdio.h>

int intPow(int base, int exp) {
    int res = 1;
    for (int i = 0; i < exp; i++) res *= base;
    return res;
}

int isArmstrong(int n) {
    if (n < 0) return 0;
    int temp = n, digits = 0, sum = 0;
    do { digits++; temp /= 10; } while (temp > 0);

    temp = n;
    while (temp > 0) {
        int rem = temp % 10;
        sum += intPow(rem, digits);
        temp /= 10;
    }
    return sum == n;
}

int main() {
    int n = 153;
    printf("%d is %s\\n", n, isArmstrong(n) ? "Armstrong" : "Not Armstrong");
    return 0;
}`,interviewTip:"Single-digit numbers (0-9) are all Armstrong numbers because x^1 = x. Avoid floating-point `pow()` for integers because rounding errors (like `pow(5, 3) = 124.999999`) can truncate `(int)124`!",expectedOutput:`153 is Armstrong
`}},{id:55,pdfId:"Q54",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Strong Number",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Strong Number.",answer:{directAnswer:"A Strong number (or Krishnamurthy number) is a number whose sum of the factorials of all digits equals the number itself (e.g., 145 = 1! + 4! + 5! = 1 + 24 + 120 = 145).",algorithmSteps:["1. Set `temp = N` and `sum = 0`.","2. While `temp > 0`:","   - `rem = temp % 10`","   - Compute factorial of `rem`","   - `sum += fact(rem)`","   - `temp = temp / 10`","3. If `sum == N`, print 'Strong Number'; otherwise print 'Not Strong'."],codeExample:`#include <stdio.h>

int factorial(int n) {
    int f = 1;
    for (int i = 2; i <= n; i++) f *= i;
    return f;
}

int isStrong(int n) {
    int temp = n, sum = 0;
    while (temp > 0) {
        sum += factorial(temp % 10);
        temp /= 10;
    }
    return sum == n;
}

int main() {
    int n = 145;
    printf("%d is %s\\n", n, isStrong(n) ? "Strong" : "Not Strong");
    return 0;
}`,interviewTip:"Pre-computing factorials for digits 0-9 in a lookup table array `int fact[10] = {1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880};` optimizes this to O(D) runtime.",expectedOutput:`145 is Strong
`}},{id:56,pdfId:"Q55",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Perfect Number",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Perfect Number.",answer:{directAnswer:"A Perfect Number is a positive integer that is equal to the sum of its proper positive divisors (excluding the number itself). For example, 6 = 1 + 2 + 3, and 28 = 1 + 2 + 4 + 7 + 14.",algorithmSteps:["1. Initialize `sum = 0`.","2. Loop i from 1 to N / 2:","   - If N % i == 0, add i to `sum`.","3. If `sum == N`, N is a Perfect Number."],codeExample:`#include <stdio.h>

int isPerfect(int n) {
    if (n <= 1) return 0;
    int sum = 0;
    for (int i = 1; i <= n / 2; i++) {
        if (n % i == 0) sum += i;
    }
    return sum == n;
}

int main() {
    int n = 28;
    printf("%d is %s\\n", n, isPerfect(n) ? "Perfect" : "Not Perfect");
    return 0;
}`,interviewTip:"The first four perfect numbers are 6, 28, 496, and 8128.",expectedOutput:`28 is Perfect
`}},{id:57,pdfId:"Q56",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Neon Number",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Neon Number.",answer:{directAnswer:"A Neon number is a number where the sum of digits of its square is equal to the number itself. For example, 9 is a Neon number because 9² = 81, and 8 + 1 = 9.",algorithmSteps:["1. Calculate square of N: `sq = N * N`.","2. Initialize `sum = 0`.","3. While `sq > 0`:","   - `sum += sq % 10`","   - `sq /= 10`","4. If `sum == N`, return true; else return false."],codeExample:`#include <stdio.h>

int isNeon(int n) {
    int sq = n * n;
    int sum = 0;
    while (sq > 0) {
        sum += sq % 10;
        sq /= 10;
    }
    return sum == n;
}

int main() {
    int n = 9;
    printf("%d is %s\\n", n, isNeon(n) ? "Neon Number" : "Not Neon");
    return 0;
}`,interviewTip:"Apart from 0 and 1, 9 is the only other known single-digit base-10 neon number.",expectedOutput:`9 is Neon Number
`}},{id:58,pdfId:"Q57",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Reverse Number",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Reverse Number.",answer:{directAnswer:"Reversing a number involves extracting its digits one by one using modulo 10 and building the reversed number using base-10 multiplication.",algorithmSteps:["1. Initialize `rev = 0`.","2. While N ≠ 0:","   - Extract last digit: `d = N % 10`","   - Append digit: `rev = rev * 10 + d`","   - Remove last digit: `N = N / 10`","3. Return `rev`."],codeExample:`#include <stdio.h>

int reverseNumber(int n) {
    int rev = 0;
    while (n != 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    return rev;
}

int main() {
    int n = 12345;
    printf("Reversed: %d\\n", reverseNumber(n)); // 54321
    return 0;
}`,interviewTip:"Watch out for integer overflow when reversing numbers that approach `INT_MAX`.",expectedOutput:`Reversed: 54321
`}},{id:59,pdfId:"Q58",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Reverse Digits",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Reverse Digits.",answer:{directAnswer:"To print the digits of a number in reverse order, extract the remainder modulo 10 and print each digit immediately without reconstructing the integer.",algorithmSteps:["1. Input number N.","2. If N == 0, print 0 and exit.","3. While N > 0:","   - Print `N % 10`","   - `N = N / 10`"],codeExample:`#include <stdio.h>

void printReverseDigits(int n) {
    if (n == 0) { printf("0"); return; }
    while (n > 0) {
        printf("%d ", n % 10);
        n /= 10;
    }
    printf("\\n");
}

int main() {
    printReverseDigits(9876); // Output: 6 7 8 9
    return 0;
}`,interviewTip:"Printing digits directly avoids the risk of 32-bit integer overflow that can occur when reversing numbers near 2 billion.",expectedOutput:`6 7 8 9 
`}},{id:60,pdfId:"Q59",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Count Digits",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Count Digits.",answer:{directAnswer:"Count digits by repeatedly dividing the integer by 10 until it becomes 0, incrementing a counter variable at each step, running in O(log₁₀ N) time.",algorithmSteps:["1. If N == 0, return 1.","2. Set `count = 0`.","3. While N ≠ 0:","   - `count = count + 1`","   - `N = N / 10`","4. Return `count`."],codeExample:`#include <stdio.h>

int countDigits(int n) {
    int count = 0;
    do {
        count++;
        n /= 10;
    } while (n != 0);
    return count;
}

int main() {
    printf("Digits in 74623: %d\\n", countDigits(74623)); // 5
    return 0;
}`,interviewTip:"Math shortcut for counting digits: `(int)log10(abs(n)) + 1`.",expectedOutput:`Digits in 74623: 5
`}},{id:61,pdfId:"Q60",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Sum of Digits",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Sum of Digits.",answer:{directAnswer:"The sum of digits is found by continually adding the rightmost digit (`n % 10`) to an accumulator `sum` and dividing the number by 10 (`n / 10`) until n reaches 0.",algorithmSteps:["1. Initialize `sum = 0`.","2. While N > 0:","   - `sum = sum + (N % 10)`","   - `N = N / 10`","3. Print / Return `sum`."],codeExample:`#include <stdio.h>

int sumOfDigits(int n) {
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}

int main() {
    printf("Sum of digits in 4567: %d\\n", sumOfDigits(4567)); // 4+5+6+7 = 22
    return 0;
}`,interviewTip:"Digital root (recursive sum of digits until a single digit remains) can be calculated in O(1) time using modulo 9: `1 + (n - 1) % 9`.",expectedOutput:`Sum of digits in 4567: 22
`}},{id:62,pdfId:"Q61",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Product of Digits",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Product of Digits.",answer:{directAnswer:"Multiply each extracted digit (`n % 10`) into an accumulator initialized to 1, dividing n by 10 until no digits remain.",algorithmSteps:["1. If N == 0, return 0.","2. Initialize `product = 1`.","3. While N > 0:","   - `product = product * (N % 10)`","   - `N = N / 10`","4. Return `product`."],codeExample:`#include <stdio.h>

int productOfDigits(int n) {
    if (n == 0) return 0;
    int prod = 1;
    while (n > 0) {
        prod *= (n % 10);
        n /= 10;
    }
    return prod;
}

int main() {
    printf("Product of digits for 234: %d\\n", productOfDigits(234)); // 2*3*4 = 24
    return 0;
}`,interviewTip:"Early exit optimization: If any extracted digit is 0, the overall product becomes 0 immediately.",expectedOutput:`Product of digits for 234: 24
`}},{id:63,pdfId:"Q62",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Even/Odd Check",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to perform Even/Odd Check.",answer:{directAnswer:"An integer is even if it is divisible by 2 with remainder 0 (`n % 2 == 0`) or if its least significant bit is 0 (`(n & 1) == 0`). Otherwise, it is odd.",algorithmSteps:["**Method 1 (Arithmetic)**: If N % 2 == 0, return Even; else return Odd.","**Method 2 (Bitwise - Faster)**: If (N & 1) == 0, return Even; else return Odd."],codeExample:`#include <stdio.h>

void checkEvenOdd(int n) {
    // Fast bitwise test on LSB (Least Significant Bit)
    if ((n & 1) == 0) {
        printf("%d is EVEN\\n", n);
    } else {
        printf("%d is ODD\\n", n);
    }
}

int main() {
    checkEvenOdd(14); // Even
    checkEvenOdd(27); // Odd
    return 0;
}`,interviewTip:"Bitwise check `(n & 1) == 0` is preferred in low-level programming because bit masking requires only 1 CPU clock cycle and works properly for negative numbers.",expectedOutput:`14 is EVEN
27 is ODD
`}},{id:64,pdfId:"Q63",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Leap Year",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Leap Year.",answer:{directAnswer:"A year is a leap year if it is divisible by 4, except for end-of-century years (ending in 00), which must also be evenly divisible by 400: `(year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)`.",algorithmSteps:["1. Input year.","2. If `year % 400 == 0` -> Leap Year.","3. Else if `year % 100 == 0` -> Not a Leap Year.","4. Else if `year % 4 == 0` -> Leap Year.","5. Else -> Not a Leap Year."],codeExample:`#include <stdio.h>

int isLeapYear(int year) {
    return (year % 400 == 0) || (year % 4 == 0 && year % 100 != 0);
}

int main() {
    printf("2000: %s\\n", isLeapYear(2000) ? "Leap" : "Not Leap"); // Leap (divisible by 400)
    printf("1900: %s\\n", isLeapYear(1900) ? "Leap" : "Not Leap"); // Not Leap (div by 100 but not 400)
    printf("2024: %s\\n", isLeapYear(2024) ? "Leap" : "Not Leap"); // Leap (div by 4)
    return 0;
}`,interviewTip:"Why is 1900 not a leap year while 2000 is? Century years must be divisible by 400.",expectedOutput:`2000: Leap
1900: Not Leap
2024: Leap
`}},{id:65,pdfId:"Q64",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Factorial",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Factorial.",answer:{directAnswer:"The factorial of a non-negative integer N (N!) is the product of all positive integers less than or equal to N, with 0! = 1.",algorithmSteps:["1. Input non-negative integer N.","2. Initialize `fact = 1`.","3. Loop i from 1 to N:","   - `fact = fact * i`","4. Return `fact`."],codeExample:`#include <stdio.h>

long long factorial(int n) {
    long long fact = 1;
    for (int i = 1; i <= n; i++) {
        fact *= i;
    }
    return fact;
}

int main() {
    printf("6! = %lld\\n", factorial(6)); // 720
    return 0;
}`,interviewTip:"Use `long long` for factorials because 13! already overflows a standard 32-bit signed integer.",expectedOutput:`6! = 720
`}},{id:66,pdfId:"Q65",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Fibonacci Series",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Fibonacci Series.",answer:{directAnswer:"In the Fibonacci sequence, each number is the sum of the two preceding ones, starting from 0 and 1: F₀ = 0, F₁ = 1, Fₙ = F(n-1) + F(n-2).",algorithmSteps:["1. Set a = 0, b = 1.","2. Print a and b (if N ≥ 2).","3. Loop from 3 to N:","   - c = a + b","   - Print c","   - a = b","   - b = c"],codeExample:`#include <stdio.h>

void printFibonacci(int n) {
    int a = 0, b = 1, next;
    for (int i = 1; i <= n; i++) {
        printf("%d ", a);
        next = a + b;
        a = b;
        b = next;
    }
    printf("\\n");
}

int main() {
    printFibonacci(8); // 0 1 1 2 3 5 8 13
    return 0;
}`,interviewTip:"Iterative Fibonacci has O(N) time and O(1) space, whereas naive recursive Fibonacci has exponential O(2ᴺ) time complexity.",expectedOutput:`0 1 1 2 3 5 8 13 
`}},{id:67,pdfId:"Q66",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Power Calculation",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Power Calculation.",answer:{directAnswer:"Power B^E can be computed iteratively in O(E) time, or via Binary Exponentiation (Fast Power) in O(log E) time by repeatedly squaring the base.",algorithmSteps:["**Binary Exponentiation Algorithm (O(log E))**:","1. Initialize `result = 1`.","2. While E > 0:","   - If E is odd (E % 2 == 1), `result = result * B`.","   - `B = B * B`","   - `E = E / 2`","3. Return `result`."],codeExample:`#include <stdio.h>

long long fastPower(long long base, int exp) {
    long long res = 1;
    while (exp > 0) {
        if (exp & 1) res *= base; // If odd, multiply
        base *= base;             // Square base
        exp >>= 1;                // Divide exp by 2
    }
    return res;
}

int main() {
    printf("2^10 = %lld\\n", fastPower(2, 10)); // 1024
    return 0;
}`,interviewTip:"Binary exponentiation reduces 1,000,000 multiplications to only ~20 multiplications.",expectedOutput:`2^10 = 1024
`}},{id:68,pdfId:"Q67",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"GCD",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print GCD.",answer:{directAnswer:"The Greatest Common Divisor (GCD) of two integers is the largest positive integer that divides both without remainder, computed efficiently using Euclid's Algorithm: gcd(a, b) = gcd(b, a % b) until b = 0.",algorithmSteps:["1. While b ≠ 0:","   - `temp = b`","   - `b = a % b`","   - `a = temp`","2. Return a."],codeExample:`#include <stdio.h>

int gcd(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    return a;
}

int main() {
    printf("GCD(36, 24) = %d\\n", gcd(36, 24)); // 12
    return 0;
}`,interviewTip:"Euclidean algorithm runs in logarithmic time O(log(min(a, b))).",expectedOutput:`GCD(36, 24) = 12
`}},{id:69,pdfId:"Q68",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"LCM",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print LCM.",answer:{directAnswer:"The Least Common Multiple (LCM) of two numbers a and b is computed using the mathematical relationship LCM(a, b) = (a × b) / GCD(a, b).",algorithmSteps:["1. Compute GCD(a, b) using Euclid's algorithm.","2. Compute LCM = (a / GCD(a, b)) × b (dividing first avoids premature integer overflow).","3. Return LCM."],codeExample:`#include <stdio.h>

int gcd(int a, int b) {
    return (b == 0) ? a : gcd(b, a % b);
}

int lcm(int a, int b) {
    return (a / gcd(a, b)) * b;
}

int main() {
    printf("LCM(12, 18) = %d\\n", lcm(12, 18)); // 36
    return 0;
}`,interviewTip:"Always divide by GCD before multiplying (`(a / gcd) * b`) to prevent potential integer overflow during the multiplication step.",expectedOutput:`LCM(12, 18) = 36
`}},{id:70,pdfId:"Q69",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Prime Numbers Between Two Numbers",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Prime Numbers Between Two Numbers.",answer:{directAnswer:"To print all prime numbers in range [low, high], iterate through every number in the range and verify primality by checking trial division up to its square root.",algorithmSteps:["1. Input range `low` and `high`.","2. For each number n from `low` to `high`:","   - If n ≤ 1, skip.","   - Check if n is divisible by any i from 2 to √n.","   - If no divisor found, print n."],codeExample:`#include <stdio.h>
#include <stdbool.h>

bool isPrime(int n) {
    if (n <= 1) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

void printPrimes(int low, int high) {
    for (int i = low; i <= high; i++) {
        if (isPrime(i)) printf("%d ", i);
    }
    printf("\\n");
}

int main() {
    printPrimes(10, 30); // 11 13 17 19 23 29
    return 0;
}`,interviewTip:"For very large ranges (e.g. up to 10 million), mention the **Sieve of Eratosthenes** algorithm which finds all primes up to N in O(N log log N) time.",expectedOutput:`11 13 17 19 23 29 
`}},{id:71,pdfId:"Q70",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Palindrome String",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Palindrome String.",answer:{directAnswer:"A palindrome string reads the same forwards and backwards (e.g., 'madam', 'racecar'). We use two pointers moving inward from both ends to compare matching characters.",algorithmSteps:["1. Initialize `left = 0` and `right = length - 1`.","2. While `left < right`:","   - If `str[left] != str[right]`, return false.","   - `left++`, `right--`.","3. Return true."],codeExample:`#include <stdio.h>
#include <string.h>
#include <stdbool.h>

bool isPalindromeString(const char *s) {
    int left = 0, right = strlen(s) - 1;
    while (left < right) {
        if (s[left] != s[right]) return false;
        left++;
        right--;
    }
    return true;
}

int main() {
    printf("'radar': %s\\n", isPalindromeString("radar") ? "Palindrome" : "Not Palindrome");
    return 0;
}`,interviewTip:"The two-pointer approach uses O(N) time and O(1) extra space, avoiding the need to allocate a second reversed string.",expectedOutput:`'radar': Palindrome
`}},{id:72,pdfId:"Q71",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Reverse String",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Reverse String.",answer:{directAnswer:"Reverse an in-place mutable character array using two pointers (one at the start, one at the end) swapping characters until they meet in the middle, running in O(N) time and O(1) space.",algorithmSteps:["1. Let `i = 0` and `j = strlen(str) - 1`.","2. While `i < j`:","   - Swap `str[i]` with `str[j]` using a temporary character.","   - `i++`, `j--`.","3. The string is now reversed in place."],codeExample:`#include <stdio.h>
#include <string.h>

void reverseString(char *s) {
    int i = 0, j = strlen(s) - 1;
    while (i < j) {
        char temp = s[i];
        s[i] = s[j];
        s[j] = temp;
        i++;
        j--;
    }
}

int main() {
    char str[] = "EMBEDDED";
    reverseString(str);
    printf("Reversed: %s\\n", str); // DEDDEBME
    return 0;
}`,interviewTip:'Never attempt in-place reversal on a string literal (`char *s = "hello"; reverseString(s);`) because string literals are stored in read-only code segments (causes SegFault).',expectedOutput:`Reversed: DEDDEBME
`}},{id:73,pdfId:"Q72",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Count Vowels",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Count Vowels.",answer:{directAnswer:"Count vowels by traversing the string character by character, converting each letter to lowercase, and checking if it belongs to the set `{'a', 'e', 'i', 'o', 'u'}`.",algorithmSteps:["1. Initialize `vowels = 0`.","2. Loop through each character `c` in string until `'\\0'`:","   - Convert to lowercase: `ch = tolower(c)`.","   - If `ch` is `'a'`, `'e'`, `'i'`, `'o'`, or `'u'`, increment `vowels`.","3. Return `vowels`."],codeExample:`#include <stdio.h>
#include <ctype.h>

int countVowels(const char *s) {
    int count = 0;
    while (*s) {
        char ch = tolower((unsigned char)*s);
        if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
            count++;
        }
        s++;
    }
    return count;
}

int main() {
    printf("Vowels in 'Campus Interview': %d\\n", countVowels("Campus Interview")); // 6
    return 0;
}`,interviewTip:"Always use `tolower()` from `<ctype.h>` so your logic handles both uppercase and lowercase characters cleanly.",expectedOutput:`Vowels in 'Campus Interview': 6
`}},{id:74,pdfId:"Q73",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Count Words",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Count Words.",answer:{directAnswer:"Count words using a state flag (`inWord`): toggle the flag to true and increment count when transitioning from whitespace to a non-whitespace character.",algorithmSteps:["1. Set `wordCount = 0`, `inWord = 0`.","2. For each character `c` in string:","   - If `c` is space/tab/newline, set `inWord = 0`.","   - Else if `inWord == 0`, set `inWord = 1` and `wordCount++`.","3. Return `wordCount`."],codeExample:`#include <stdio.h>
#include <ctype.h>

int countWords(const char *s) {
    int count = 0, inWord = 0;
    while (*s) {
        if (isspace((unsigned char)*s)) {
            inWord = 0;
        } else if (!inWord) {
            inWord = 1;
            count++;
        }
        s++;
    }
    return count;
}

int main() {
    printf("Words: %d\\n", countWords("  C  is   fun to learn  ")); // 5
    return 0;
}`,interviewTip:"Using a state machine (`inWord` flag) cleanly handles multiple leading, trailing, and consecutive spaces.",expectedOutput:`Words: 5
`}},{id:75,pdfId:"Q74",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Linear Search",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to perform Linear Search.",answer:{directAnswer:"Linear search sequentially checks each element of the array from index 0 to N-1 until the target key is found or the array ends, running in O(N) time on unsorted arrays.",algorithmSteps:["1. Loop i from 0 to N - 1:","   - If `arr[i] == key`, return index i.","2. If loop terminates without match, return -1 (not found)."],codeExample:`#include <stdio.h>

int linearSearch(int arr[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key) return i; // Found at index i
    }
    return -1; // Not found
}

int main() {
    int arr[] = {12, 45, 23, 78, 56};
    int idx = linearSearch(arr, 5, 23);
    printf("Key 23 found at index: %d\\n", idx); // 2
    return 0;
}`,interviewTip:"Linear search requires no pre-sorting and has O(1) best-case and O(N) worst-case time complexity.",expectedOutput:`Key 23 found at index: 2
`}},{id:76,pdfId:"Q75",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Binary Search",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to perform Binary Search.",answer:{directAnswer:"Binary search finds the target in a sorted array by repeatedly dividing the search interval in half. Compares key with middle element, narrowing search space to left or right half in O(log N) time.",algorithmSteps:["1. Initialize `low = 0`, `high = n - 1`.","2. While `low <= high`:","   - `mid = low + (high - low) / 2`","   - If `arr[mid] == key`, return `mid`.","   - If `arr[mid] < key`, `low = mid + 1`.","   - If `arr[mid] > key`, `high = mid - 1`.","3. Return -1 if not found."],codeExample:`#include <stdio.h>

int binarySearch(int arr[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2; // Prevents overflow
        if (arr[mid] == key) return mid;
        else if (arr[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int sorted[] = {10, 20, 30, 40, 50, 60};
    printf("Index of 40: %d\\n", binarySearch(sorted, 6, 40)); // 3
    return 0;
}`,interviewTip:"Why use `low + (high - low) / 2` instead of `(low + high) / 2`? Because `low + high` can overflow 32-bit signed integers for arrays larger than 1 billion elements!",expectedOutput:`Index of 40: 3
`}},{id:77,pdfId:"Q76",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Bubble Sort",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to perform Bubble Sort.",answer:{directAnswer:"Bubble Sort repeatedly steps through the array, compares adjacent elements, and swaps them if they are in the wrong order. The largest unsorted element 'bubbles up' to its correct position at the end in each pass.",algorithmSteps:["1. For i = 0 to N - 2:","   - Set `swapped = false`.","   - For j = 0 to N - i - 2:","     * If `arr[j] > arr[j + 1]`, swap them and set `swapped = true`.","   - If `swapped == false`, break early (array is already sorted)."],codeExample:`#include <stdio.h>
#include <stdbool.h>

void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                swapped = true;
            }
        }
        if (!swapped) break; // Optimized O(N) best case
    }
}

int main() {
    int arr[] = {64, 34, 25, 12, 22};
    bubbleSort(arr, 5);
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    return 0;
}`,interviewTip:"Always mention the `swapped` boolean flag optimization: it reduces best-case time complexity from O(N²) to O(N) for nearly sorted inputs.",expectedOutput:"12 22 25 34 64 "}},{id:78,pdfId:"Q77",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Selection Sort",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to perform Selection Sort.",answer:{directAnswer:"Selection Sort divides the array into sorted and unsorted subarrays. It repeatedly finds the minimum element from the unsorted part and swaps it with the first unsorted element, making at most O(N) swaps.",algorithmSteps:["1. Loop i from 0 to N - 2:","   - Assume `min_idx = i`.","   - Loop j from i + 1 to N - 1:","     * If `arr[j] < arr[min_idx]`, update `min_idx = j`.","   - Swap `arr[i]` with `arr[min_idx]`."],codeExample:`#include <stdio.h>

void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) minIdx = j;
        }
        int temp = arr[i];
        arr[i] = arr[minIdx];
        arr[minIdx] = temp;
    }
}

int main() {
    int arr[] = {29, 10, 14, 37, 13};
    selectionSort(arr, 5);
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    return 0;
}`,interviewTip:"Selection Sort performs the minimum number of swaps among elementary sorting algorithms (O(N) swaps), making it useful when memory write operations are expensive (e.g. Flash/EEPROM memory).",expectedOutput:"10 13 14 29 37 "}},{id:79,pdfId:"Q78",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Insertion Sort",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to perform Insertion Sort.",answer:{directAnswer:"Insertion Sort builds the final sorted array one element at a time by picking the next element (`key`) and shifting larger elements of the sorted prefix one position to the right to insert the key into its correct position (like sorting playing cards).",algorithmSteps:["1. Loop i from 1 to N - 1:","   - Set `key = arr[i]` and `j = i - 1`.","   - While `j >= 0` and `arr[j] > key`:","     * `arr[j + 1] = arr[j]` (shift right)","     * `j = j - 1`","   - `arr[j + 1] = key` (insert into slot)"],codeExample:`#include <stdio.h>

void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

int main() {
    int arr[] = {12, 11, 13, 5, 6};
    insertionSort(arr, 5);
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    return 0;
}`,interviewTip:"Insertion sort is adaptive and stable, with O(N) best-case time complexity, making it standard for small arrays (N ≤ 32) in hybrid algorithms like TimSort.",expectedOutput:"5 6 11 12 13 "}},{id:80,pdfId:"Q79",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Second Largest Element",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Second Largest Element.",answer:{directAnswer:"Find the second largest element in a single traversal (O(N) time) by tracking `first` (maximum seen so far) and `second`: when a new maximum is found, update `second` to the old `first`.",algorithmSteps:["1. Initialize `first = INT_MIN`, `second = INT_MIN`.","2. For each element x in array:","   - If x > first: `second = first`, `first = x`.","   - Else if x > second and x ≠ first: `second = x`.","3. Return `second`."],codeExample:`#include <stdio.h>
#include <limits.h>

int findSecondLargest(int arr[], int n) {
    int first = INT_MIN, second = INT_MIN;
    for (int i = 0; i < n; i++) {
        if (arr[i] > first) {
            second = first;
            first = arr[i];
        } else if (arr[i] > second && arr[i] != first) {
            second = arr[i];
        }
    }
    return (second == INT_MIN) ? -1 : second;
}

int main() {
    int arr[] = {12, 35, 1, 10, 34, 35};
    printf("Second Largest: %d\\n", findSecondLargest(arr, 6)); // 34
    return 0;
}`,interviewTip:"Watch out for duplicate maximums! `arr[i] != first` prevents setting `second` to a duplicate of the largest value.",expectedOutput:`Second Largest: 34
`}},{id:81,pdfId:"Q80",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Duplicate Elements",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Duplicate Elements.",answer:{directAnswer:"Find duplicate elements by comparing each element with subsequent elements in nested loops (O(N²) brute force) or using frequency hashing / sorting in O(N log N) time.",algorithmSteps:["1. Loop i from 0 to N - 1:","   - Loop j from i + 1 to N - 1:","     * If `arr[i] == arr[j]`, print `arr[i]` as duplicate and break inner loop."],codeExample:`#include <stdio.h>

void printDuplicates(int arr[], int n) {
    printf("Duplicates: ");
    for (int i = 0; i < n; i++) {
        // Skip if arr[i] was already checked earlier
        int seenBefore = 0;
        for (int k = 0; k < i; k++) {
            if (arr[k] == arr[i]) { seenBefore = 1; break; }
        }
        if (seenBefore) continue;

        for (int j = i + 1; j < n; j++) {
            if (arr[i] == arr[j]) {
                printf("%d ", arr[i]);
                break;
            }
        }
    }
    printf("\\n");
}

int main() {
    int arr[] = {1, 2, 3, 2, 4, 5, 1};
    printDuplicates(arr, 7); // 1 2
    return 0;
}`,interviewTip:"If array elements are between 1 and N, duplicates can be found in O(N) time and O(1) space by negating the value at index `abs(arr[i])`.",expectedOutput:`Duplicates: 1 2 
`}},{id:82,pdfId:"Q81",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Pattern Printing (Triangle)",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Pattern Printing (Triangle).",answer:{directAnswer:"Print an equilateral centered triangle pattern using nested loops: outer loop controls row number i, the first inner loop prints leading spaces (N - i), and the second inner loop prints (2i - 1) stars.",algorithmSteps:["1. Loop i from 1 to N (rows):","   - Loop s from 1 to N - i: print `' '` (spaces).","   - Loop k from 1 to 2i - 1: print `'*'` (stars).","   - Print newline `\\n`."],codeExample:`#include <stdio.h>

void printPyramid(int n) {
    for (int i = 1; i <= n; i++) {
        for (int s = 1; s <= n - i; s++) printf(" ");
        for (int k = 1; k <= (2 * i - 1); k++) printf("*");
        printf("\\n");
    }
}

int main() {
    printPyramid(4);
    return 0;
}`,interviewTip:"Formula breakdown: Row i requires (N - i) spaces followed by (2i - 1) stars.",expectedOutput:`   *
  ***
 *****
*******
`}},{id:83,pdfId:"Q82",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Star Patterns",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Star Patterns.",answer:{directAnswer:"Print a right-angled star triangle using an outer loop for row index i (from 1 to N) and an inner loop printing i stars per row.",algorithmSteps:["1. For i = 1 to N:","   - For j = 1 to i: print `'* '`.","   - Print newline `\\n`."],codeExample:`#include <stdio.h>

int main() {
    int n = 4;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("* ");
        }
        printf("\\n");
    }
    return 0;
}`,interviewTip:"Always clearly separate the row loop (outer) from the column content loop (inner).",expectedOutput:`* 
* * 
* * * 
* * * * 
`}},{id:84,pdfId:"Q83",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Number Patterns",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Number Patterns.",answer:{directAnswer:"Print sequential number patterns (like Floyd's Triangle) by maintaining a running counter incremented each time a number is printed across the inner loop.",algorithmSteps:["1. Initialize `count = 1`.","2. For i = 1 to N:","   - For j = 1 to i:","     * Print `count`.","     * `count++`.","   - Print newline."],codeExample:`#include <stdio.h>

// Floyd's Triangle
int main() {
    int n = 4, count = 1;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%2d ", count++);
        }
        printf("\\n");
    }
    return 0;
}`,interviewTip:"Floyd's triangle of N rows prints a total of N(N + 1) / 2 numbers.",expectedOutput:` 1 
 2  3 
 4  5  6 
 7  8  9 10 
`}},{id:85,pdfId:"Q84",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Alphabet Patterns",difficulty:"Medium",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Alphabet Patterns.",answer:{directAnswer:"Alphabet patterns are printed by mapping loop counters to ASCII character offsets starting from `'A'` (65) up to `'A' + j`.",algorithmSteps:["1. For i = 0 to N - 1:","   - For j = 0 to i:","     * Print character `'A' + j`.","   - Print newline."],codeExample:`#include <stdio.h>

int main() {
    int n = 4;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j <= i; j++) {
            printf("%c ", 'A' + j);
        }
        printf("\\n");
    }
    return 0;
}`,interviewTip:"In C, arithmetic with `char` types works directly with their underlying ASCII codes (`'A' + 1 == 'B'`).",expectedOutput:`A 
A B 
A B C 
A B C D 
`}},{id:86,pdfId:"Q85",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Sum of Array Elements",difficulty:"Basic",type:"Pseudocode",question:"Write the algorithm/pseudocode to find/print Sum of Array Elements.",answer:{directAnswer:"Traverse the array sequentially from index 0 to N-1 using a loop, adding each element `arr[i]` to an accumulator variable `sum` initialized to 0 in O(N) time.",algorithmSteps:["1. Set `sum = 0`.","2. For i = 0 to N - 1:","   - `sum = sum + arr[i]`","3. Return `sum`."],codeExample:`#include <stdio.h>

int sumArray(int arr[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += arr[i];
    return sum;
}

int main() {
    int nums[] = {5, 10, 15, 20};
    printf("Array Sum = %d\\n", sumArray(nums, 4)); // 50
    return 0;
}`,interviewTip:"Always initialize `sum = 0` before the loop; omitting initialization leaves garbage memory in `sum`.",expectedOutput:`Array Sum = 50
`}},{id:87,pdfId:"Q86",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"While vs For Loop",difficulty:"Medium",type:"Theory",question:"What is the difference between a while loop and a for loop? Explain with a scenario when you would prefer one over the other.",answer:{directAnswer:"A `for` loop bundles initialization, condition, and increment into a single header (best when the number of iterations is known beforehand), while a `while` loop checks only a condition (best when iterations depend on external events or input).",explanation:["**Scenario for `for` loop**: Iterating over fixed bounds like arrays (`for (int i = 0; i < 100; i++)`).",'**Scenario for `while` loop**: Reading input until EOF or sentinel: `while (scanf("%d", &val) != EOF)` or traversing a linked list `while (node != NULL)`.'],comparisonTable:{headers:["Aspect","`for` Loop","`while` Loop"],rows:[["Structure","All 3 loop control steps consolidated in header","Only condition in header; init & update separated"],["Best Used","Deterministic iterations (ranges, arrays)","Condition-driven / indeterminate iterations"],["Variable Scope","Loop counter scoped to loop in C99+","Counter typically declared outside the loop"]]},interviewTip:"Any `for` loop can be converted into a `while` loop and vice-versa; the choice is about semantic clarity."}},{id:88,pdfId:"Q87",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Array vs Pointer Usage",difficulty:"Medium",type:"Theory",question:"What is the difference between an array and a pointer, and when should each be used while designing a program?",answer:{directAnswer:"Use arrays when you have a fixed collection of elements whose size is known at compile-time and memory should be automatically managed on the stack. Use pointers when you need dynamic memory allocation, efficient parameter passing without copying, or building dynamic data structures like Linked Lists and Trees.",comparisonTable:{headers:["Design Factor","Choose Array","Choose Pointer"],rows:[["Memory Allocation","Fixed static/stack allocation","Dynamic heap allocation (`malloc`)"],["Size Flexibility","Fixed compile-time size","Dynamically resizable (`realloc`)"],["Overhead","Zero pointer overhead","4 or 8 bytes per pointer variable"],["Data Structures","Lookup tables, fixed matrix buffers","Linked lists, binary trees, graphs"]]},interviewTip:"In embedded software, statically sized arrays are often preferred over heap pointers to eliminate dynamic heap fragmentation and memory leaks."}},{id:89,pdfId:"Q88",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"SDLC Awareness",difficulty:"Medium",type:"Theory",question:"What is SDLC (Software Development Life Cycle)? Briefly explain its phases and why understanding it is useful for a programmer.",answer:{directAnswer:"SDLC is a structured engineering framework defining the complete lifecycle of software development from initial conception to retirement, ensuring high quality, predictable delivery, and defect reduction.",explanation:["**Core Phases of SDLC**:","1. **Requirement Analysis**: Gathering functional and non-functional specifications from stakeholders.","2. **System Design (Architecture)**: Defining architecture, database schemas, modules, and API contracts.","3. **Implementation (Coding)**: Writing clean, modular, standards-compliant source code.","4. **Testing & Verification**: Unit testing, integration testing, and bug fixing.","5. **Deployment**: Releasing to production environments.","6. **Maintenance**: Monitoring, patching bugs, and adding enhancements.","**Why Useful for Programmers**: Gives context on why code standards, test cases, and documentation are critical beyond just writing code."],interviewTip:"Common SDLC models include Waterfall, Agile/Scrum, and DevOps CI/CD."}},{id:90,pdfId:"Q89",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Call by Value vs Call by Reference",difficulty:"Medium",type:"Theory",question:"What is the difference between call by value and call by reference? Explain a situation where call by reference is necessary.",answer:{directAnswer:"In call by value, parameters receive local copies of argument values, leaving caller variables protected from change. In call by reference (via pointer arguments), memory addresses are passed, allowing functions to directly alter caller variables or return multiple results.",explanation:["**When Call by Reference is Necessary**:",'1. **Mutating Caller State**: Functions like `swap(&a, &b)` or `scanf("%d", &x)` that must modify the caller\'s variables.',"2. **Returning Multiple Values**: A function can return only one value via `return`, but can return unlimited values through pointer arguments.","3. **Passing Large Structures**: Passing `struct HeavyData *ptr` copies only 8 bytes rather than copying thousands of bytes onto the call stack."],codeExample:`#include <stdio.h>

// Call by reference is necessary to modify caller variables
void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 100, y = 200;
    swap(&x, &y);
    printf("Swapped: x=%d, y=%d\\n", x, y); // 200, 100
    return 0;
}`,interviewTip:"Remember that `scanf` requires `&var` precisely because it relies on call-by-reference to write parsed inputs into your variable.",expectedOutput:`Swapped: x=200, y=100
`}},{id:91,pdfId:"Q90",sectionId:2,sectionName:"Section 2: Programming Logic & Pseudocode",topic:"Programming Logic",subtopic:"Compile-Time vs Run-Time Errors",difficulty:"Medium",type:"Theory",question:"What is the difference between a compile-time error and a run-time error? Give one example of each.",answer:{directAnswer:"A compile-time error is detected by the compiler before program execution begins (preventing executable generation), while a run-time error occurs during actual program execution when an illegal operation is performed.",comparisonTable:{headers:["Aspect","Compile-Time Error","Run-Time Error"],rows:[["Detection Stage","During compilation (Syntax / Type check)","During execution while running"],["Executable Created?","No executable binary is produced","Executable exists but terminates abnormally"],["Causes","Syntax errors, missing semicolons, undeclared variables","Division by zero, NULL pointer dereference, buffer overflow"],["Fixability","Flagged with precise file and line numbers by compiler","Requires debuggers (GDB), logging, and boundary checks"]]},codeExample:`#include <stdio.h>

int main() {
    // Compile-time error example:
    // int a = 5   <-- Missing semicolon: Compiler catches this immediately!

    // Run-time error example (prevented with guard check):
    int x = 10, y = 0;
    if (y != 0) {
        printf("Quotient: %d\\n", x / y);
    } else {
        printf("Safety check prevents division by zero crash (x=%d, y=%d).\\n", x, y);
    }
    return 0;
}`,interviewTip:"A third category is **Logical Error** (semantic bug): the program compiles and runs without crashing, but yields mathematically incorrect results.",expectedOutput:`Safety check prevents division by zero crash (x=10, y=0).
`}},{id:92,pdfId:"Q91",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Loops",subtopic:"Nested Loop Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int i, j, k = 0;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= i; j++) {
            k += i * j;
        }
    }
    printf("%d", k);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i, j, k = 0;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= i; j++) {
            k += i * j;
        }
    }
    printf("%d", k);
    return 0;
}`,answer:{directAnswer:"The program executes a triangular nested loop accumulating the product i × j into variable k, producing an exact output of **25**.",expectedOutput:"25",dryRunTable:{headers:["Outer loop (i)","Inner loop (j)","Calculation (k += i * j)","Resulting k"],rows:[["i = 1","j = 1","k = 0 + (1 * 1)","1"],["i = 2","j = 1","k = 1 + (2 * 1)","3"],["i = 2","j = 2","k = 3 + (2 * 2)","7"],["i = 3","j = 1","k = 7 + (3 * 1)","10"],["i = 3","j = 2","k = 10 + (3 * 2)","16"],["i = 3","j = 3","k = 16 + (3 * 3)","25"]]},explanation:["When i=1, inner loop runs for j=1: k = 0 + 1 = 1.","When i=2, inner loop runs for j=1, 2: k = 1 + 2 + 4 = 7.","When i=3, inner loop runs for j=1, 2, 3: k = 7 + 3 + 6 + 9 = 25.",'Outer loop terminates at i=4, and `printf("%d", k)` prints 25.'],interviewTip:"In triangular loops where j ≤ i, total inner loop iterations equals N(N + 1) / 2 = 3 × 4 / 2 = 6 steps."}},{id:93,pdfId:"Q92",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Loops",subtopic:"Loop with Multiple Conditions",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int i = 0, sum = 0;
    while (i < 10) {
        if (i % 2 == 0 && i % 3 == 0) {
            sum += i;
        }
        i++;
    }
    printf("%d", sum);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i = 0, sum = 0;
    while (i < 10) {
        if (i % 2 == 0 && i % 3 == 0) {
            sum += i;
        }
        i++;
    }
    printf("%d", sum);
    return 0;
}`,answer:{directAnswer:"The program sums all numbers in the range [0, 9] that are divisible by both 2 and 3 (i.e. multiples of 6). The matching numbers are 0 and 6, giving an output of **6**.",expectedOutput:"6",dryRunTable:{headers:["i","i % 2 == 0","i % 3 == 0","Condition Met?","sum update"],rows:[["0","True (0)","True (0)","YES","sum = 0 + 0 = 0"],["1-5","Various","Various","NO","sum = 0"],["6","True (0)","True (0)","YES","sum = 0 + 6 = 6"],["7-9","Various","Various","NO","sum = 6"]]},explanation:["A number is divisible by both 2 and 3 if and only if it is divisible by LCM(2, 3) = 6.","Within 0 ≤ i < 10, only i = 0 and i = 6 satisfy this condition.","Sum = 0 + 6 = 6."],interviewTip:"Remember that 0 % k == 0 for any non-zero integer k."}},{id:94,pdfId:"Q93",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Loops",subtopic:"For Loop with Comma Operator",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int i, j;
    for (i = 0, j = 5; i < j; i++, j--) {
        printf("%d-%d ", i, j);
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i, j;
    for (i = 0, j = 5; i < j; i++, j--) {
        printf("%d-%d ", i, j);
    }
    return 0;
}`,answer:{directAnswer:"The comma operator in the initialization and update expressions allows manipulating two counters simultaneously moving toward each other, printing **0-5 1-4 2-3 **.",expectedOutput:"0-5 1-4 2-3 ",dryRunTable:{headers:["Iteration","i","j","Condition (i < j)","Printed Output","Next (i++, j--)"],rows:[["1","0","5","0 < 5 (True)","0-5 ","i=1, j=4"],["2","1","4","1 < 4 (True)","1-4 ","i=2, j=3"],["3","2","3","2 < 3 (True)","2-3 ","i=3, j=2"],["4","3","2","3 < 2 (False)","Loop Terminates","-"]]},explanation:["In iteration 1: i=0, j=5 → prints `0-5 `.","In iteration 2: i=1, j=4 → prints `1-4 `.","In iteration 3: i=2, j=3 → prints `2-3 `.","At the start of iteration 4: i=3, j=2, condition i < j is false, terminating the loop."],interviewTip:"The comma operator has the lowest precedence in C and evaluates expressions from left to right, returning the value of the rightmost expression."}},{id:95,pdfId:"Q94",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Functions",subtopic:"Nested Function Calls",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int square(int x) { return x * x; }
int cube(int x) { return x * square(x); }
int main() {
    printf("%d", cube(square(2)));
    return 0;
}`,givenCode:`#include <stdio.h>
int square(int x) { return x * x; }
int cube(int x) { return x * square(x); }
int main() {
    printf("%d", cube(square(2)));
    return 0;
}`,answer:{directAnswer:"The innermost function `square(2)` is evaluated first returning 4, which is passed into `cube(4)` yielding 4 × 4² = 64. Output is **64**.",expectedOutput:"64",explanation:["Step 1: Evaluate `square(2)`: 2 × 2 = 4.","Step 2: Call `cube(4)`: returns 4 × square(4).","Step 3: Inside `cube(4)`, `square(4)` returns 4 × 4 = 16.","Step 4: `cube(4)` returns 4 × 16 = 64.","Step 5: `printf` prints `64`."],interviewTip:"Function arguments in C are evaluated before the function call, and innermost nested function calls resolve first."}},{id:96,pdfId:"Q95",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Functions",subtopic:"Function with Static Local Variable",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int counter() {
    static int c = 10;
    c -= 2;
    return c;
}
int main() {
    printf("%d %d %d", counter(), counter(), counter());
    return 0;
}`,givenCode:`#include <stdio.h>
int counter() {
    static int c = 10;
    c -= 2;
    return c;
}
int main() {
    printf("%d %d %d", counter(), counter(), counter());
    return 0;
}`,answer:{directAnswer:"In GCC on x86-64 (right-to-left argument evaluation), `counter()` is called right-to-left returning 8, then 6, then 4, so `printf` prints **4 6 8**. (Note: Argument evaluation order is unspecified by the C standard.)",expectedOutput:"4 6 8",explanation:["The `static` variable `c` retains its value across function calls (starting at 10).","Because each `counter()` is a separate function call, there is a sequence point around each call, making this **Unspecified Behavior** (not Undefined Behavior).","On GCC (x86-64), arguments are evaluated right-to-left:","1. Rightmost `counter()` runs first: `c = 10 - 2 = 8` (3rd `%d` receives 8).","2. Middle `counter()` runs second: `c = 8 - 2 = 6` (2nd `%d` receives 6).","3. Leftmost `counter()` runs third: `c = 6 - 2 = 4` (1st `%d` receives 4).","Printed left-to-right: `4 6 8` (a left-to-right compiler would print `8 6 4`)."],interviewTip:"Distinguish Unspecified vs Undefined behavior: calling `counter()` multiple times is Unspecified (valid output, compiler chooses argument order), whereas modifying the same variable like `i++, ++i` in one call is Undefined Behavior."}},{id:97,pdfId:"Q96",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Functions",subtopic:"Function Returning Pointer",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int *getPtr(int *arr) {
    return arr + 2;
}
int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *p = getPtr(arr);
    printf("%d", *p + *(p + 1));
    return 0;
}`,givenCode:`#include <stdio.h>
int *getPtr(int *arr) {
    return arr + 2;
}
int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *p = getPtr(arr);
    printf("%d", *p + *(p + 1));
    return 0;
}`,answer:{directAnswer:"`getPtr(arr)` returns a pointer to `arr[2]` (value 30). Then `*p` is 30 and `*(p + 1)` is 40, so the expression evaluates to 30 + 40 = **70**.",expectedOutput:"70",explanation:["`arr` base address points to `arr[0] = 10`.","`getPtr(arr)` returns `arr + 2`, which points to index 2: `&arr[2]`.","`p` points to element `30`.","`*p` dereferences `arr[2]` (30).","`*(p + 1)` dereferences `arr[3]` (40).","Result: 30 + 40 = 70."],interviewTip:"Returning a pointer to caller-allocated memory (`arr` in `main`) is completely safe; never return a pointer to a local `auto` variable allocated on the helper function's stack."}},{id:98,pdfId:"Q97",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Recursion",subtopic:"Mutual Style Recursion",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int fun(int n) {
    if (n <= 1) return 1;
    return n * fun(n - 1) + fun(n - 2);
}
int main() {
    printf("%d", fun(4));
    return 0;
}`,givenCode:`#include <stdio.h>
int fun(int n) {
    if (n <= 1) return 1;
    return n * fun(n - 1) + fun(n - 2);
}
int main() {
    printf("%d", fun(4));
    return 0;
}`,answer:{directAnswer:"Evaluating the recurrence relation bottom-up from base cases yields fun(0)=1, fun(1)=1, fun(2)=3, fun(3)=10, fun(4)=43. Exact output is **43**.",expectedOutput:"43",dryRunTable:{headers:["n","Recurrence Formula","Calculation","Return Value"],rows:[["0","Base Case","1","1"],["1","Base Case","1","1"],["2","2 * fun(1) + fun(0)","2 * 1 + 1","3"],["3","3 * fun(2) + fun(1)","3 * 3 + 1","10"],["4","4 * fun(3) + fun(2)","4 * 10 + 3","43"]]},explanation:["`fun(0) = 1` and `fun(1) = 1` from the base condition `if (n <= 1) return 1;`.","`fun(2) = 2 * fun(1) + fun(0) = 2(1) + 1 = 3`.","`fun(3) = 3 * fun(2) + fun(1) = 3(3) + 1 = 10`.","`fun(4) = 4 * fun(3) + fun(2) = 4(10) + 3 = 43`."],interviewTip:"Always solve tree-recursive problems bottom-up to avoid getting lost in recursive call stacks."}},{id:99,pdfId:"Q98",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Recursion",subtopic:"Recursion with Static Variable",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
void fun(int n) {
    static int sum = 0;
    if (n == 0) {
        printf("%d", sum);
        return;
    }
    sum += n;
    fun(n - 1);
}
int main() {
    fun(4);
    return 0;
}`,givenCode:`#include <stdio.h>
void fun(int n) {
    static int sum = 0;
    if (n == 0) {
        printf("%d", sum);
        return;
    }
    sum += n;
    fun(n - 1);
}
int main() {
    fun(4);
    return 0;
}`,answer:{directAnswer:"The static variable `sum` accumulates values across all recursive frames: 4 + 3 + 2 + 1 = 10. When n=0, `printf` outputs **10**.",expectedOutput:"10",dryRunTable:{headers:["Call","n","Operation (sum += n)","Static sum value"],rows:[["fun(4)","4","sum += 4","4"],["fun(3)","3","sum += 3","7"],["fun(2)","2","sum += 2","9"],["fun(1)","1","sum += 1","10"],["fun(0)","0","Prints sum and returns","10"]]},explanation:["Because `sum` is `static`, its storage is allocated once in the data segment and shared across all recursive invocations.","Values 4, 3, 2, and 1 are sequentially added.",'When base case n=0 is reached, `printf("%d", sum)` prints 10.'],interviewTip:"Static variables inside recursive functions behave like global accumulators, but have localized scope inside that function."}},{id:100,pdfId:"Q99",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Recursion",subtopic:"Recursion Returning Multiple Paths",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int fun(int a, int b) {
    if (a == 0) return b;
    return fun(a - 1, a + b);
}
int main() {
    printf("%d", fun(3, 2));
    return 0;
}`,givenCode:`#include <stdio.h>
int fun(int a, int b) {
    if (a == 0) return b;
    return fun(a - 1, a + b);
}
int main() {
    printf("%d", fun(3, 2));
    return 0;
}`,answer:{directAnswer:"Each recursive step decrements `a` by 1 and adds the current `a` to `b`. Calling `fun(3, 2)` terminates at `fun(0, 8)`, returning **8**.",expectedOutput:"8",dryRunTable:{headers:["Step","Call","Parameters (a, b)","Next Call fun(a-1, a+b)"],rows:[["1","fun(3, 2)","a = 3, b = 2","fun(2, 5)"],["2","fun(2, 5)","a = 2, b = 5","fun(1, 7)"],["3","fun(1, 7)","a = 1, b = 7","fun(0, 8)"],["4","fun(0, 8)","a = 0, b = 8","Base case returns b = 8"]]},explanation:["Call 1: `fun(3, 2)` -> evaluates `fun(3 - 1, 3 + 2)` = `fun(2, 5)`.","Call 2: `fun(2, 5)` -> evaluates `fun(2 - 1, 2 + 5)` = `fun(1, 7)`.","Call 3: `fun(1, 7)` -> evaluates `fun(1 - 1, 1 + 7)` = `fun(0, 8)`.","Call 4: `fun(0, 8)` hits base case `if (a == 0) return b`, returning 8."],interviewTip:"This is tail recursion: the recursive call is the final expression, so no computation occurs on the unwinding phase."}},{id:101,pdfId:"Q100",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Arrays",subtopic:"Array with Pointer Arithmetic",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int *p = arr;
    printf("%d", *(p + 1) + *(arr + 3) - *(p + 4));
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[] = {2, 4, 6, 8, 10};
    int *p = arr;
    printf("%d", *(p + 1) + *(arr + 3) - *(p + 4));
    return 0;
}`,answer:{directAnswer:"Translating pointer dereferences into array elements: `arr[1] + arr[3] - arr[4] = 4 + 8 - 10 =` **2**.",expectedOutput:"2",explanation:["`p` points to `arr[0]`.","`*(p + 1)` is `arr[1] = 4`.","`*(arr + 3)` is `arr[3] = 8`.","`*(p + 4)` is `arr[4] = 10`.","Expression: 4 + 8 - 10 = 2."],interviewTip:"`*(ptr + i)` and `ptr[i]` are 100% interchangeable in C."}},{id:102,pdfId:"Q101",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Arrays",subtopic:"2D Array Traversal",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int arr[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
    int sum = 0, i, j;
    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++)
            if (i == j || i + j == 2) sum += arr[i][j];
    printf("%d", sum);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
    int sum = 0, i, j;
    for (i = 0; i < 3; i++)
        for (j = 0; j < 3; j++)
            if (i == j || i + j == 2) sum += arr[i][j];
    printf("%d", sum);
    return 0;
}`,answer:{directAnswer:"The condition `i == j || i + j == 2` selects both main and anti-diagonal elements of the 3x3 matrix (forming an 'X'), summing 1 + 3 + 5 + 7 + 9 = **25**.",expectedOutput:"25",dryRunTable:{headers:["(i, j)","arr[i][j]","i == j","i + j == 2","Included?","Running sum"],rows:[["(0, 0)","1","True","False","Yes","1"],["(0, 1)","2","False","False","No","1"],["(0, 2)","3","False","True","Yes","4"],["(1, 0)","4","False","False","No","4"],["(1, 1)","5","True","True","Yes (center)","9"],["(1, 2)","6","False","False","No","9"],["(2, 0)","7","False","True","Yes","16"],["(2, 1)","8","False","False","No","16"],["(2, 2)","9","True","False","Yes","25"]]},interviewTip:"Notice that for center element `arr[1][1] = 5`, both conditions are true, but because of the logical OR (`||`), it is added only once."}},{id:103,pdfId:"Q102",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Arrays",subtopic:"Array Modification via Function",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
void modify(int arr[], int n) {
    int i;
    for (i = 0; i < n; i++)
        arr[i] = arr[i] * 2 + 1;
}
int main() {
    int arr[4] = {1, 2, 3, 4}, i;
    modify(arr, 4);
    for (i = 0; i < 4; i++) printf("%d ", arr[i]);
    return 0;
}`,givenCode:`#include <stdio.h>
void modify(int arr[], int n) {
    int i;
    for (i = 0; i < n; i++)
        arr[i] = arr[i] * 2 + 1;
}
int main() {
    int arr[4] = {1, 2, 3, 4}, i;
    modify(arr, 4);
    for (i = 0; i < 4; i++) printf("%d ", arr[i]);
    return 0;
}`,answer:{directAnswer:"Because array names decay to pointers, `modify()` directly updates the caller's array elements by 2x + 1, printing **3 5 7 9 **.",expectedOutput:"3 5 7 9 ",explanation:["In C, arrays are passed by reference via pointers.","`arr[0]`: 1 × 2 + 1 = 3","`arr[1]`: 2 × 2 + 1 = 5","`arr[2]`: 3 × 2 + 1 = 7","`arr[3]`: 4 × 2 + 1 = 9","Printed with trailing spaces: `3 5 7 9 `."],interviewTip:"Modifications made to array parameters inside functions are permanently visible to the caller."}},{id:104,pdfId:"Q103",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Strings",subtopic:"String with Pointer Manipulation",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    char str[] = "PLACEMENT";
    char *p = str;
    while (*p) {
        if ((p - str) % 2 == 0) printf("%c", *p);
        p++;
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    char str[] = "PLACEMENT";
    char *p = str;
    while (*p) {
        if ((p - str) % 2 == 0) printf("%c", *p);
        p++;
    }
    return 0;
}`,answer:{directAnswer:"`p - str` yields the 0-based character index. The condition `(p - str) % 2 == 0` prints characters at even indices (0, 2, 4, 6, 8), outputting **PAEET**.",expectedOutput:"PAEET",dryRunTable:{headers:["Index (p - str)","Character *p","Index % 2 == 0","Printed?"],rows:[["0","'P'","True","'P'"],["1","'L'","False","-"],["2","'A'","True","'A'"],["3","'C'","False","-"],["4","'E'","True","'E'"],["5","'M'","False","-"],["6","'E'","True","'E'"],["7","'N'","False","-"],["8","'T'","True","'T'"]]},interviewTip:"Pointer subtraction `p - str` gives the exact integer element count (index offset) between two pointers of the same type."}},{id:105,pdfId:"Q104",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Strings",subtopic:"String Length via Recursion Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int myLen(char *s) {
    if (*s == '\\0') return 0;
    return 1 + myLen(s + 1);
}
int main() {
    printf("%d", myLen("SONA"));
    return 0;
}`,givenCode:`#include <stdio.h>
int myLen(char *s) {
    if (*s == '\\0') return 0;
    return 1 + myLen(s + 1);
}
int main() {
    printf("%d", myLen("SONA"));
    return 0;
}`,answer:{directAnswer:"The recursive function `myLen` advances through the string until hitting `'\\0'`, counting 4 characters in \"SONA\" to output **4**.",expectedOutput:"4",explanation:['`myLen("SONA") = 1 + myLen("ONA")`','`myLen("ONA")  = 1 + myLen("NA")`','`myLen("NA")   = 1 + myLen("A")`','`myLen("A")    = 1 + myLen("")`',"`myLen(\"\")     = 0` (base case: `*s == '\\0'`)","Unwinds: 1 + 1 + 1 + 1 + 0 = 4."],interviewTip:"This is the classic recursive implementation of standard library `strlen()`."}},{id:106,pdfId:"Q105",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Strings",subtopic:"Nested String Comparison",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
#include <string.h>
int main() {
    char a[] = "abc", b[] = "abd";
    printf("%d", strcmp(a, b));
    return 0;
}`,givenCode:`#include <stdio.h>
#include <string.h>
int main() {
    char a[] = "abc", b[] = "abd";
    printf("%d", strcmp(a, b));
    return 0;
}`,answer:{directAnswer:"`strcmp` compares strings character by character and returns a negative integer when `a < b`. On GCC/glibc, `'c' - 'd'` produces **-1**.",expectedOutput:"-1",explanation:["`strcmp` compares characters from left to right:","Index 0: `'a' == 'a'` -> continues.","Index 1: `'b' == 'b'` -> continues.","Index 2: `'c'` (ASCII 99) vs `'d'` (ASCII 100) -> `'c' < 'd'`.","Returns a negative integer (`-1` on GCC/glibc and MSVC). Note that ISO C only guarantees `< 0`, not always `-1`."],interviewTip:"`strcmp(s1, s2)` returns: 0 if strings are equal, `< 0` if `s1 < s2`, and `> 0` if `s1 > s2`."}},{id:107,pdfId:"Q106",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Pointers",subtopic:"Pointer to Pointer Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int a = 5;
    int *p = &a;
    int **q = &p;
    **q = **q + 10;
    *p = *p + 5;
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 5;
    int *p = &a;
    int **q = &p;
    **q = **q + 10;
    *p = *p + 5;
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"Both `*p` and `**q` refer to the variable `a`. First `a` becomes 5 + 10 = 15, then `a` becomes 15 + 5 = 20. The output is **20**.",expectedOutput:"20",explanation:["`a` starts at 5.","`p` points to `a`, and `q` points to `p`.","`**q = **q + 10` dereferences twice, modifying `a`: a = 5 + 10 = 15.","`*p = *p + 5` dereferences once, modifying `a`: a = 15 + 5 = 20.",'`printf("%d", a)` prints 20.'],interviewTip:"Dereferencing a pointer-to-pointer `**q` directly accesses the target data location that `*q` points to."}},{id:108,pdfId:"Q107",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Pointers",subtopic:"Array of Pointers with Loop",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int a = 1, b = 2, c = 3;
    int *arr[3] = {&a, &b, &c};
    int i, sum = 0;
    for (i = 0; i < 3; i++) sum += *arr[i] * (i + 1);
    printf("%d", sum);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 1, b = 2, c = 3;
    int *arr[3] = {&a, &b, &c};
    int i, sum = 0;
    for (i = 0; i < 3; i++) sum += *arr[i] * (i + 1);
    printf("%d", sum);
    return 0;
}`,answer:{directAnswer:"The array of pointers holds the addresses of `a`, `b`, and `c`. The loop calculates (1 × 1) + (2 × 2) + (3 × 3) = 1 + 4 + 9 = **14**.",expectedOutput:"14",explanation:["i = 0: `*arr[0] * 1 = *(&a) * 1 = 1 * 1 = 1`. `sum = 1`.","i = 1: `*arr[1] * 2 = *(&b) * 2 = 2 * 2 = 4`. `sum = 1 + 4 = 5`.","i = 2: `*arr[2] * 3 = *(&c) * 3 = 3 * 3 = 9`. `sum = 5 + 9 = 14`.","Final output: 14."],interviewTip:"`int *arr[3]` is an array of 3 pointers to int. Don't confuse it with `int (*arr)[3]`, which is a pointer to an array of 3 ints!"}},{id:109,pdfId:"Q108",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Pointers",subtopic:"Pointer Arithmetic with 2D Array",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int arr[2][3] = {{1,2,3},{4,5,6}};
    int *p = &arr[0][0];
    printf("%d", *(p + 2) + *(p + 4));
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[2][3] = {{1,2,3},{4,5,6}};
    int *p = &arr[0][0];
    printf("%d", *(p + 2) + *(p + 4));
    return 0;
}`,answer:{directAnswer:"In row-major contiguous memory, `*(p + 2)` is `arr[0][2]` (value 3) and `*(p + 4)` is `arr[1][1]` (value 5). The sum 3 + 5 = **8**.",expectedOutput:"8",explanation:["In linear row-major memory order, the array elements are: `{1, 2, 3, 4, 5, 6}`.","`p` points to index 0 (value 1).","`*(p + 2)` points to index 2 (value 3).","`*(p + 4)` points to index 4 (value 5).","Expression: 3 + 5 = 8."],interviewTip:"2D arrays in C are stored in flat contiguous memory, so `p[row * COLS + col]` is identical to `arr[row][col]`."}},{id:110,pdfId:"Q109",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Structures",subtopic:"Structure Passed to Function",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
struct Point { int x, y; };
void move(struct Point p) {
    p.x += 10;
    p.y += 10;
}
int main() {
    struct Point pt = {1, 2};
    move(pt);
    printf("%d %d", pt.x, pt.y);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Point { int x, y; };
void move(struct Point p) {
    p.x += 10;
    p.y += 10;
}
int main() {
    struct Point pt = {1, 2};
    move(pt);
    printf("%d %d", pt.x, pt.y);
    return 0;
}`,answer:{directAnswer:"`pt` is passed by value (a complete copy is made onto `move()`'s stack frame). Modifications inside `move()` do not alter the caller's structure, printing **1 2**.",expectedOutput:"1 2",explanation:["`move(struct Point p)` receives a copy of `pt`.","The modifications `p.x += 10` and `p.y += 10` only affect the local copy inside `move()`.","In `main()`, `pt.x` remains 1 and `pt.y` remains 2.","Output is `1 2`."],interviewTip:"Unlike arrays (which decay to pointers), structures in C are passed by value by default!"}},{id:111,pdfId:"Q110",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Structures",subtopic:"Structure Passed by Pointer",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
struct Point { int x, y; };
void move(struct Point *p) {
    p->x += 10;
    p->y += 10;
}
int main() {
    struct Point pt = {1, 2};
    move(&pt);
    printf("%d %d", pt.x, pt.y);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Point { int x, y; };
void move(struct Point *p) {
    p->x += 10;
    p->y += 10;
}
int main() {
    struct Point pt = {1, 2};
    move(&pt);
    printf("%d %d", pt.x, pt.y);
    return 0;
}`,answer:{directAnswer:"Here `&pt` is passed by address (pointer). The arrow operator `p->x` directly mutates `main`'s memory, yielding **11 12**.",expectedOutput:"11 12",explanation:["`move(&pt)` passes the memory address of `pt`.","`p->x += 10` changes `pt.x` from 1 to 11.","`p->y += 10` changes `pt.y` from 2 to 12.",'Inside `main`, `printf("%d %d", pt.x, pt.y)` outputs `11 12`.'],interviewTip:"Passing structures by pointer (`struct Type *`) is preferred in production code because it avoids the overhead of copying the entire structure."}},{id:112,pdfId:"Q111",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Structures",subtopic:"Array of Structures Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
struct Item { int price; };
int main() {
    struct Item items[3] = {{100}, {200}, {300}};
    int i, total = 0;
    for (i = 0; i < 3; i++)
        total += items[i].price * (i + 1);
    printf("%d", total);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Item { int price; };
int main() {
    struct Item items[3] = {{100}, {200}, {300}};
    int i, total = 0;
    for (i = 0; i < 3; i++)
        total += items[i].price * (i + 1);
    printf("%d", total);
    return 0;
}`,answer:{directAnswer:"The program computes a weighted sum of prices: (100 × 1) + (200 × 2) + (300 × 3) = 100 + 400 + 900 = **1400**.",expectedOutput:"1400",dryRunTable:{headers:["i","items[i].price","(i + 1)","Term Added","Running total"],rows:[["0","100","1","100 * 1 = 100","100"],["1","200","2","200 * 2 = 400","500"],["2","300","3","300 * 3 = 900","1400"]]},explanation:["Iteration 0: `total = 0 + 100 * 1 = 100`.","Iteration 1: `total = 100 + 200 * 2 = 500`.","Iteration 2: `total = 500 + 300 * 3 = 1400`.","Loop ends, outputs 1400."],interviewTip:"Array of structures `items[i].member` uses dot operator because `items[i]` is a concrete structure element, not a pointer."}},{id:113,pdfId:"Q112",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Dynamic Memory Allocation",subtopic:"malloc with Loop Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)malloc(5 * sizeof(int));
    int i;
    for (i = 0; i < 5; i++) p[i] = i * i;
    printf("%d", p[2] + p[4]);
    free(p);
    return 0;
}`,givenCode:`#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)malloc(5 * sizeof(int));
    int i;
    for (i = 0; i < 5; i++) p[i] = i * i;
    printf("%d", p[2] + p[4]);
    free(p);
    return 0;
}`,answer:{directAnswer:"The heap array stores squares of indices {0, 1, 4, 9, 16}. Then p[2] + p[4] = 4 + 16 = **20**.",expectedOutput:"20",explanation:["`p[0] = 0*0 = 0`","`p[1] = 1*1 = 1`","`p[2] = 2*2 = 4`","`p[3] = 3*3 = 9`","`p[4] = 4*4 = 16`","Expression: p[2] + p[4] = 4 + 16 = 20."],interviewTip:"Always ensure `free(p)` is called to release heap memory."}},{id:114,pdfId:"Q113",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Dynamic Memory Allocation",subtopic:"calloc Default Values",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)calloc(4, sizeof(int));
    p[1] = 5;
    printf("%d %d %d", p[0], p[1], p[2]);
    free(p);
    return 0;
}`,givenCode:`#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)calloc(4, sizeof(int));
    p[1] = 5;
    printf("%d %d %d", p[0], p[1], p[2]);
    free(p);
    return 0;
}`,answer:{directAnswer:"`calloc` initializes all allocated bytes to zero. After setting `p[1] = 5`, indices `p[0]` and `p[2]` remain 0, outputting **0 5 0**.",expectedOutput:"0 5 0",explanation:["`calloc(4, sizeof(int))` creates an array of 4 integers initialized to `{0, 0, 0, 0}`.","`p[1] = 5` modifies index 1: array is now `{0, 5, 0, 0}`.","`printf` prints `p[0]`, `p[1]`, `p[2]` as `0 5 0`."],interviewTip:"If this were `malloc`, `p[0]` and `p[2]` would contain unpredictable garbage values."}},{id:115,pdfId:"Q114",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Bitwise Operators",subtopic:"Combined Bitwise Expression",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int a = 12, b = 10;
    printf("%d", (a & b) | (a ^ b));
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 12, b = 10;
    printf("%d", (a & b) | (a ^ b));
    return 0;
}`,answer:{directAnswer:"Bitwise calculation: a = 12 (`1100` in binary), b = 10 (`1010` in binary). `(a & b)` = 8, `(a ^ b)` = 6, and `8 | 6` = 14. The output is **14**.",expectedOutput:"14",explanation:["a = 12 = 1100₂, b = 10 = 1010₂.","Bitwise AND: 1100₂ & 1010₂ = 1000₂ = 8.","Bitwise XOR: 1100₂ ^ 1010₂ = 0110₂ = 6.","Bitwise OR: 1000₂ | 0110₂ = 1110₂ = 14.","*(Mathematical identity: (A & B) | (A ^ B) ≡ (A | B) = 12 | 10 = 14)*."],interviewTip:"Boolean algebra fact: (A ∩ B) ∪ (A ^ B) = A ∪ B."}},{id:116,pdfId:"Q115",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Bitwise Operators",subtopic:"Shift Operators Combined",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int a = 5;
    a = (a << 2) | (a >> 1);
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 5;
    a = (a << 2) | (a >> 1);
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"a = 5 (`0000 0101` in binary). Left shift `5 << 2` = 20 (`0001 0100`), right shift `5 >> 1` = 2 (`0000 0010`). Bitwise OR gives `20 | 2` = 22. Output is **22**.",expectedOutput:"22",explanation:["`a << 2`: 5 × 2² = 20 (`10100` in binary).","`a >> 1`: 5 / 2 = 2 (`00010` in binary).","Bitwise OR: 10100₂ | 00010₂ = 10110₂ = 16 + 4 + 2 = 22."],interviewTip:"Bitwise shifting is equivalent to arithmetic multiplication and division by powers of 2."}},{id:117,pdfId:"Q116",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Bitwise Operators",subtopic:"Bit Toggle Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int a = 9;
    a = a ^ (1 << 1);
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 9;
    a = a ^ (1 << 1);
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"The expression `a ^ (1 << 1)` toggles the bit at position 1 (0-indexed). 9 (`1001` in binary) with bit 1 toggled to 1 becomes 11 (`1011` in binary). Output is **11**.",expectedOutput:"11",explanation:["`1 << 1` shifts 1 left by 1 position: `0010` in binary (value 2).","a = 9 = 1001 in binary.","a ^ 2 = 1001₂ ^ 0010₂ = 1011₂ = 11 in decimal.","Output: 11."],interviewTip:"Standard bit manipulation idioms: Set bit: `x |= (1 << k)`, Clear bit: `x &= ~(1 << k)`, Toggle bit: `x ^= (1 << k)`, Check bit: `(x >> k) & 1`."}},{id:118,pdfId:"Q117",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Loops",subtopic:"Do-While with Break/Continue",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int i = 0, sum = 0;
    do {
        i++;
        if (i % 2 == 0) continue;
        if (i > 7) break;
        sum += i;
    } while (i < 10);
    printf("%d", sum);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i = 0, sum = 0;
    do {
        i++;
        if (i % 2 == 0) continue;
        if (i > 7) break;
        sum += i;
    } while (i < 10);
    printf("%d", sum);
    return 0;
}`,answer:{directAnswer:"The loop increments `i` from 1 to 9. Even numbers trigger `continue`, odd numbers 1, 3, 5, 7 add to `sum`, and when i=9, `i > 7` triggers `break`. Total sum 1+3+5+7= **16**.",expectedOutput:"16",dryRunTable:{headers:["i value","i % 2 == 0?","i > 7?","sum action","sum"],rows:[["1","No","No","sum += 1","1"],["2","Yes (continue)","-","Skipped","1"],["3","No","No","sum += 3","4"],["4","Yes (continue)","-","Skipped","4"],["5","No","No","sum += 5","9"],["6","Yes (continue)","-","Skipped","9"],["7","No","No","sum += 7","16"],["8","Yes (continue)","-","Skipped","16"],["9","No","Yes (break!)","Loop ends","16"]]},interviewTip:"Pay close attention: at i=8, `continue` skips the `i > 7` check; at i=9, `i % 2 != 0`, so `i > 7` triggers `break` before adding 9!"}},{id:119,pdfId:"Q118",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Functions",subtopic:"Function with Default Global Access",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int x = 10;
int fun(int x) {
    x = x + 5;
    return x;
}
int main() {
    int result = fun(x);
    printf("%d %d", x, result);
    return 0;
}`,givenCode:`#include <stdio.h>
int x = 10;
int fun(int x) {
    x = x + 5;
    return x;
}
int main() {
    int result = fun(x);
    printf("%d %d", x, result);
    return 0;
}`,answer:{directAnswer:"The parameter `x` inside `fun` shadows the global variable `x`. The local parameter receives 10 + 5 = 15, while global `x` in `main` remains untouched at 10. Output is **10 15**.",expectedOutput:"10 15",explanation:["Global `x` is defined as 10.","In `fun(int x)`, parameter `x` shadows (hides) global `x` within `fun`'s scope.","`fun` modifies only its local parameter `x`, returning 15.","In `main()`, `result` is assigned 15.",'When `printf("%d %d", x, result)` is called, `x` accesses global `x` (10), printing `10 15`.'],interviewTip:"Variable shadowing is an interview staple: local parameters always take precedence over global variables of the same name."}},{id:120,pdfId:"Q119",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Recursion",subtopic:"Recursive Array Sum via Pointer",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int sumArr(int *arr, int n) {
    if (n == 0) return 0;
    return *arr + sumArr(arr + 1, n - 1);
}
int main() {
    int arr[] = {1, 2, 3, 4};
    printf("%d", sumArr(arr, 4));
    return 0;
}`,givenCode:`#include <stdio.h>
int sumArr(int *arr, int n) {
    if (n == 0) return 0;
    return *arr + sumArr(arr + 1, n - 1);
}
int main() {
    int arr[] = {1, 2, 3, 4};
    printf("%d", sumArr(arr, 4));
    return 0;
}`,answer:{directAnswer:"The recursive function traverses the array by incrementing the pointer `arr + 1` at each step, summing all elements: 1 + 2 + 3 + 4 = **10**.",expectedOutput:"10",explanation:["`sumArr(arr, 4) = 1 + sumArr(arr+1, 3)`","`sumArr(arr+1, 3) = 2 + sumArr(arr+2, 2)`","`sumArr(arr+2, 2) = 3 + sumArr(arr+3, 1)`","`sumArr(arr+3, 1) = 4 + sumArr(arr+4, 0)`","`sumArr(arr+4, 0) = 0` (base case: n=0).","Total sum = 1 + 2 + 3 + 4 + 0 = 10."],interviewTip:"Pointer arithmetic in recursion: `arr + 1` shifts the window forward by one element on each recursive frame."}},{id:121,pdfId:"Q120",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Arrays",subtopic:"Array Swap via Nested Loop",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int arr[5] = {5, 3, 8, 1, 9}, i, j, temp;
    for (i = 0; i < 4; i++)
        for (j = 0; j < 4 - i; j++)
            if (arr[j] > arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
    printf("%d %d %d", arr[0], arr[2], arr[4]);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[5] = {5, 3, 8, 1, 9}, i, j, temp;
    for (i = 0; i < 4; i++)
        for (j = 0; j < 4 - i; j++)
            if (arr[j] > arr[j + 1]) {
                temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
    printf("%d %d %d", arr[0], arr[2], arr[4]);
    return 0;
}`,answer:{directAnswer:"The nested loops implement standard Bubble Sort ascending order, sorting the array into {1, 3, 5, 8, 9}. Printing `arr[0]`, `arr[2]`, and `arr[4]` outputs **1 5 9**.",expectedOutput:"1 5 9",explanation:["Initial array: `{5, 3, 8, 1, 9}`.","The code is a classic Bubble Sort.","Sorted array: `{1, 3, 5, 8, 9}`.","`arr[0]` = 1 (minimum element).","`arr[2]` = 5 (median element).","`arr[4]` = 9 (maximum element).","Output: `1 5 9`."],interviewTip:"Recognizing standard sorting patterns instantly saves valuable time during written placement tests."}},{id:122,pdfId:"Q121",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Strings",subtopic:"Character Case Conversion Loop",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    char str[] = "cGate2026";
    int i;
    for (i = 0; str[i] != '\\0'; i++) {
        if (str[i] >= 'a' && str[i] <= 'z') str[i] = str[i] - 32;
    }
    printf("%s", str);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    char str[] = "cGate2026";
    int i;
    for (i = 0; str[i] != '\\0'; i++) {
        if (str[i] >= 'a' && str[i] <= 'z') str[i] = str[i] - 32;
    }
    printf("%s", str);
    return 0;
}`,answer:{directAnswer:"Subtracting 32 converts each lowercase letter into its uppercase ASCII equivalent ('a' -> 'A', 'c' -> 'C'). Digits and uppercase 'G' remain unaffected, printing **CGATE2026**.",expectedOutput:"CGATE2026",explanation:["ASCII of 'a' is 97, ASCII of 'A' is 65. The difference is 32.","Index 0: `'c'` (99) becomes `'C'` (67).","Index 1: `'G'` is already uppercase, unchanged.","Index 2: `'a'` becomes `'A'`.","Index 3: `'t'` becomes `'T'`.","Index 4: `'e'` becomes `'E'`.","Digits '2', '0', '2', '6' are outside the range `'a'` to `'z'`, so they remain unchanged.","Final string: `CGATE2026`."],interviewTip:"In standard C, `toupper()` from `<ctype.h>` performs this exact transformation safely."}},{id:123,pdfId:"Q122",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Pointers",subtopic:"Function Pointer Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int main() {
    int (*fp)(int, int);
    fp = add;
    int r1 = fp(3, 4);
    fp = mul;
    int r2 = fp(3, 4);
    printf("%d %d", r1, r2);
    return 0;
}`,givenCode:`#include <stdio.h>
int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }
int main() {
    int (*fp)(int, int);
    fp = add;
    int r1 = fp(3, 4);
    fp = mul;
    int r2 = fp(3, 4);
    printf("%d %d", r1, r2);
    return 0;
}`,answer:{directAnswer:"The function pointer `fp` is first assigned to `add`, returning 3 + 4 = 7, then reassigned to `mul`, returning 3 × 4 = 12. Output is **7 12**.",expectedOutput:"7 12",explanation:["`int (*fp)(int, int)` declares a function pointer taking two `int`s and returning `int`.","`fp = add`: Invoking `fp(3, 4)` executes `add(3, 4)`, returning `r1 = 7`.","`fp = mul`: Invoking `fp(3, 4)` executes `mul(3, 4)`, returning `r2 = 12`.","`printf` outputs `7 12`."],interviewTip:"Function names decay into pointers to their code address without needing an explicit `&` operator."}},{id:124,pdfId:"Q123",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Structures",subtopic:"Nested Structure Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
struct Address { int pin; };
struct Student { char name[10]; struct Address addr; };
int main() {
    struct Student s = {"Vijay", {636005}};
    s.addr.pin += 5;
    printf("%d", s.addr.pin);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Address { int pin; };
struct Student { char name[10]; struct Address addr; };
int main() {
    struct Student s = {"Vijay", {636005}};
    s.addr.pin += 5;
    printf("%d", s.addr.pin);
    return 0;
}`,answer:{directAnswer:"Nested structure member `s.addr.pin` is incremented by 5 from 636005 to **636010**.",expectedOutput:"636010",explanation:['`s` is initialized with name = "Vijay" and nested `addr.pin = 636005`.',"`s.addr.pin += 5` accesses the inner struct's pin code, updating it to 636005 + 5 = 636010.","`printf` prints `636010`."],interviewTip:"Access nested structure elements using chained dot operators `outer.inner.field`."}},{id:125,pdfId:"Q124",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Dynamic Memory Allocation",subtopic:"realloc Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)malloc(2 * sizeof(int));
    p[0] = 1; p[1] = 2;
    p = (int *)realloc(p, 4 * sizeof(int));
    p[2] = 3; p[3] = 4;
    printf("%d", p[0] + p[1] + p[2] + p[3]);
    free(p);
    return 0;
}`,givenCode:`#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)malloc(2 * sizeof(int));
    p[0] = 1; p[1] = 2;
    p = (int *)realloc(p, 4 * sizeof(int));
    p[2] = 3; p[3] = 4;
    printf("%d", p[0] + p[1] + p[2] + p[3]);
    free(p);
    return 0;
}`,answer:{directAnswer:"`realloc` preserves existing elements `{1, 2}` while extending the array to 4 slots. After populating `p[2]=3, p[3]=4`, the sum is 1 + 2 + 3 + 4 = **10**.",expectedOutput:"10",explanation:["Initial allocation stores `{1, 2}`.","`realloc` expands the capacity to 4 integers, preserving previous contents.","Indices 2 and 3 are set to 3 and 4.","Sum = 1 + 2 + 3 + 4 = 10."],interviewTip:"`realloc()` guarantees that original data up to the minimum of old and new sizes remains intact."}},{id:126,pdfId:"Q125",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Loops",subtopic:"Multiple Nested Loop with Break",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int i, j, count = 0;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= 3; j++) {
            if (j == 2) break;
            count++;
        }
    }
    printf("%d", count);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i, j, count = 0;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= 3; j++) {
            if (j == 2) break;
            count++;
        }
    }
    printf("%d", count);
    return 0;
}`,answer:{directAnswer:"The `break` statement inside the inner loop triggers when j = 2, terminating the inner loop after only 1 iteration (j = 1) per outer cycle. Across 3 outer iterations, `count` becomes **3**.",expectedOutput:"3",dryRunTable:{headers:["Outer (i)","Inner (j)","j == 2?","Action","count"],rows:[["1","1","No","count++","1"],["1","2","Yes","break inner loop","1"],["2","1","No","count++","2"],["2","2","Yes","break inner loop","2"],["3","1","No","count++","3"],["3","2","Yes","break inner loop","3"]]},interviewTip:"`break` exits ONLY the innermost enclosing loop; it does not break out of outer loops."}},{id:127,pdfId:"Q126",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Functions",subtopic:"Recursive Function with Loop Inside",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int fun(int n) {
    int i, s = 0;
    if (n == 0) return 0;
    for (i = 1; i <= n; i++) s += i;
    return s + fun(n - 1);
}
int main() {
    printf("%d", fun(2));
    return 0;
}`,givenCode:`#include <stdio.h>
int fun(int n) {
    int i, s = 0;
    if (n == 0) return 0;
    for (i = 1; i <= n; i++) s += i;
    return s + fun(n - 1);
}
int main() {
    printf("%d", fun(2));
    return 0;
}`,answer:{directAnswer:"Each recursive frame computes the sum of numbers from 1 to n (s = n(n+1)/2) and adds the result of `fun(n-1)`. Calling `fun(2)` returns 3 + 1 + 0 = **4**.",expectedOutput:"4",explanation:["Frame 1 (`n = 2`): loop computes s = 1 + 2 = 3. Calls `fun(1)`.","Frame 2 (`n = 1`): loop computes s = 1. Calls `fun(0)`.","Frame 3 (`n = 0`): base case returns 0.","Unwinding: `fun(1)` returns 1 + 0 = 1. `fun(2)` returns 3 + 1 = 4."],interviewTip:"Tracing frame-by-frame: identify what each frame computes locally before looking at the recursive contribution."}},{id:128,pdfId:"Q127",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Bitwise Operators",subtopic:"Bit Counting Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int n = 13, count = 0;
    while (n) {
        count += n & 1;
        n >>= 1;
    }
    printf("%d", count);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int n = 13, count = 0;
    while (n) {
        count += n & 1;
        n >>= 1;
    }
    printf("%d", count);
    return 0;
}`,answer:{directAnswer:"The loop counts the number of set bits (1s) in the binary representation of 13 (`1101` in binary), resulting in **3**.",expectedOutput:"3",dryRunTable:{headers:["Iteration","n (binary)","n & 1 (LSB)","count","n after n >>= 1"],rows:[["1","13 (1101)","1","1","6 (0110)"],["2","6 (0110)","0","1","3 (0011)"],["3","3 (0011)","1","2","1 (0001)"],["4","1 (0001)","1","3","0 (0000)"]]},interviewTip:"This is Brian Kernighan's algorithm territory: set bits can also be cleared in O(set bits) using `n &= (n - 1)`."}},{id:129,pdfId:"Q128",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Arrays",subtopic:"Array Search with Sentinel",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int arr[] = {4, 7, 2, 9, 5}, key = 9, i, pos = -1;
    for (i = 0; i < 5; i++) {
        if (arr[i] == key) {
            pos = i;
            break;
        }
    }
    printf("%d", pos);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[] = {4, 7, 2, 9, 5}, key = 9, i, pos = -1;
    for (i = 0; i < 5; i++) {
        if (arr[i] == key) {
            pos = i;
            break;
        }
    }
    printf("%d", pos);
    return 0;
}`,answer:{directAnswer:"Linear search checks indices 0, 1, 2 until finding `arr[3] == 9`. The `break` statement halts the loop and prints index **3**.",expectedOutput:"3",explanation:["i = 0: arr[0] = 4 ≠ 9","i = 1: arr[1] = 7 ≠ 9","i = 2: arr[2] = 2 ≠ 9","i = 3: arr[3] = 9 == 9 → pos = 3, `break` exits loop.",'`printf("%d", pos)` outputs 3.'],interviewTip:"Using `break` on match optimizes average search time to N/2 iterations instead of always running N times."}},{id:130,pdfId:"Q129",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Strings",subtopic:"Recursive Palindrome Check Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
#include <string.h>
int isPal(char *s, int l, int r) {
    if (l >= r) return 1;
    if (s[l] != s[r]) return 0;
    return isPal(s, l + 1, r - 1);
}
int main() {
    char str[] = "MADAM";
    printf("%d", isPal(str, 0, strlen(str) - 1));
    return 0;
}`,givenCode:`#include <stdio.h>
#include <string.h>
int isPal(char *s, int l, int r) {
    if (l >= r) return 1;
    if (s[l] != s[r]) return 0;
    return isPal(s, l + 1, r - 1);
}
int main() {
    char str[] = "MADAM";
    printf("%d", isPal(str, 0, strlen(str) - 1));
    return 0;
}`,answer:{directAnswer:`"MADAM" is a palindrome. The recursive check compares outermost letters moving inward: s[0]==s[4] ('M'=='M'), s[1]==s[3] ('A'=='A'), and reaches base case l ≥ r at index 2 ('D'), returning **1**.`,expectedOutput:"1",dryRunTable:{headers:["Call","l","r","s[l] vs s[r]","Result / Next Step"],rows:[["isPal(str, 0, 4)","0","4","'M' == 'M'","Calls isPal(str, 1, 3)"],["isPal(str, 1, 3)","1","3","'A' == 'A'","Calls isPal(str, 2, 2)"],["isPal(str, 2, 2)","2","2","l >= r (True)","Base case returns 1"]]},interviewTip:"Base case `l >= r` correctly handles both odd-length (meeting at l = r) and even-length (crossing at l > r) palindromes."}},{id:131,pdfId:"Q130",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Pointers",subtopic:"Pointer to Structure Array",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
struct Emp { int id, sal; };
int main() {
    struct Emp e[3] = {{1,1000},{2,2000},{3,3000}};
    struct Emp *p = e;
    printf("%d", (p + 1)->sal + p->id);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Emp { int id, sal; };
int main() {
    struct Emp e[3] = {{1,1000},{2,2000},{3,3000}};
    struct Emp *p = e;
    printf("%d", (p + 1)->sal + p->id);
    return 0;
}`,answer:{directAnswer:"`p + 1` points to `e[1]`, so `(p + 1)->sal` is 2000. `p->id` accesses `e[0].id` which is 1. The total sum is 2000 + 1 = **2001**.",expectedOutput:"2001",explanation:["`p` points to `e[0]`.","`p + 1` advances by `sizeof(struct Emp)` bytes to `e[1]`.","`(p + 1)->sal` accesses member `sal` of `e[1]` = 2000.","`p->id` accesses member `id` of `e[0]` = 1.","Sum: 2000 + 1 = 2001."],interviewTip:"Pointer arithmetic on structure pointers automatically scales by `sizeof(struct)`."}},{id:132,pdfId:"Q131",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Loops",subtopic:"Loop Modifying Counter Inside Body",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 10; i++) {
        if (i == 3) i += 2;
        printf("%d ", i);
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 10; i++) {
        if (i == 3) i += 2;
        printf("%d ", i);
    }
    return 0;
}`,answer:{directAnswer:"When i = 3, it is increased by 2 to become 5 inside the loop body (printing 5). The loop step `i++` then increments it to 6, skipping 3 and 4 entirely. Output: **0 1 2 5 6 7 8 9 **.",expectedOutput:"0 1 2 5 6 7 8 9 ",dryRunTable:{headers:["Loop Start i","i == 3 Check","i after body","Printed","Next i (after i++)"],rows:[["0","False","0","0 ","1"],["1","False","1","1 ","2"],["2","False","2","2 ","3"],["3","True -> i += 2","5","5 ","6 (via i++)"],["6","False","6","6 ","7"],["7","False","7","7 ","8"],["8","False","8","8 ","9"],["9","False","9","9 ","10 (loop ends)"]]},interviewTip:"Modifying the loop index variable inside the loop body is dangerous in production, but a classic placement test trap!"}},{id:133,pdfId:"Q132",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Functions",subtopic:"Function Modifying Array via Pointer Return",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
void fill(int *arr, int n) {
    int i;
    for (i = 0; i < n; i++) *(arr + i) = (i + 1) * (i + 1);
}
int main() {
    int arr[4];
    fill(arr, 4);
    printf("%d", arr[1] + arr[3]);
    return 0;
}`,givenCode:`#include <stdio.h>
void fill(int *arr, int n) {
    int i;
    for (i = 0; i < n; i++) *(arr + i) = (i + 1) * (i + 1);
}
int main() {
    int arr[4];
    fill(arr, 4);
    printf("%d", arr[1] + arr[3]);
    return 0;
}`,answer:{directAnswer:"`fill` populates the array with squares of (i + 1): {1, 4, 9, 16}. Then `arr[1] + arr[3] = 4 + 16 =` **20**.",expectedOutput:"20",explanation:["`arr[0] = (0 + 1)^2 = 1`","`arr[1] = (1 + 1)^2 = 4`","`arr[2] = (2 + 1)^2 = 9`","`arr[3] = (3 + 1)^2 = 16`","Result: arr[1] + arr[3] = 4 + 16 = 20."],interviewTip:"Array passed as pointer parameter `int *arr` allows the callee to directly write data into caller's array."}},{id:134,pdfId:"Q133",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Recursion",subtopic:"Recursive Power with Two Branches",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int power(int b, int e) {
    if (e == 0) return 1;
    if (e % 2 == 0) return power(b * b, e / 2);
    return b * power(b, e - 1);
}
int main() {
    printf("%d", power(2, 5));
    return 0;
}`,givenCode:`#include <stdio.h>
int power(int b, int e) {
    if (e == 0) return 1;
    if (e % 2 == 0) return power(b * b, e / 2);
    return b * power(b, e - 1);
}
int main() {
    printf("%d", power(2, 5));
    return 0;
}`,answer:{directAnswer:"This implements fast binary exponentiation to compute 2^5 = **32** in logarithmic O(log E) recursive calls.",expectedOutput:"32",dryRunTable:{headers:["Call","b","e","Branch Taken","Evaluation"],rows:[["power(2, 5)","2","5","Odd: 2 * power(2, 4)","2 * 16 = 32"],["power(2, 4)","2","4","Even: power(4, 2)","returns 16"],["power(4, 2)","4","2","Even: power(16, 1)","returns 16"],["power(16, 1)","16","1","Odd: 16 * power(16, 0)","16 * 1 = 16"],["power(16, 0)","16","0","Base Case (e == 0)","returns 1"]]},interviewTip:"Binary exponentiation reduces recursive call depth from O(E) down to O(log E)."}},{id:135,pdfId:"Q134",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Arrays",subtopic:"Two Array Interaction",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int a[3] = {1, 2, 3}, b[3], i;
    for (i = 0; i < 3; i++) b[i] = a[i] * a[2 - i];
    printf("%d %d %d", b[0], b[1], b[2]);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a[3] = {1, 2, 3}, b[3], i;
    for (i = 0; i < 3; i++) b[i] = a[i] * a[2 - i];
    printf("%d %d %d", b[0], b[1], b[2]);
    return 0;
}`,answer:{directAnswer:"Each element of `b` is formed by multiplying symmetrical pairs from `a`: b[0] = 1 × 3 = 3, b[1] = 2 × 2 = 4, and b[2] = 3 × 1 = 3. Output is **3 4 3**.",expectedOutput:"3 4 3",explanation:["i = 0: `b[0] = a[0] * a[2] = 1 * 3 = 3`","i = 1: `b[1] = a[1] * a[1] = 2 * 2 = 4`","i = 2: `b[2] = a[2] * a[0] = 3 * 1 = 3`","Printed as: `3 4 3`."],interviewTip:"Index expression `(N - 1 - i)` accesses elements from the opposite end of an array."}},{id:136,pdfId:"Q135",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Structures",subtopic:"Union inside Structure Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
union Val { int i; char c; };
struct Box { union Val v; int tag; };
int main() {
    struct Box b;
    b.v.i = 321;
    b.tag = b.v.c;
    printf("%d", b.tag);
    return 0;
}`,givenCode:`#include <stdio.h>
union Val { int i; char c; };
struct Box { union Val v; int tag; };
int main() {
    struct Box b;
    b.v.i = 321;
    b.tag = b.v.c;
    printf("%d", b.tag);
    return 0;
}`,answer:{directAnswer:"In little-endian architecture (x86/ARM), integer 321 is stored in hexadecimal as `0x00000141`. Accessing `b.v.c` reads the lowest byte `0x41`, which equals 65 in decimal ('A'). Output is **65**.",expectedOutput:"65",explanation:["In `union Val`, members `int i` and `char c` overlap at the exact same base memory address.","321₁₀ = 256 + 65 = 0x00000141.","On little-endian systems, least significant byte is stored at lowest address: byte 0 is `0x41` (65).","`b.v.c` reads byte 0 = 65.",'`b.tag` is assigned 65, and `printf("%d", b.tag)` outputs 65.'],interviewTip:"This tests both union memory sharing and endianness (byte ordering in RAM)."}},{id:137,pdfId:"Q136",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Dynamic Memory Allocation",subtopic:"2D Dynamic Array Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
#include <stdlib.h>
int main() {
    int **arr, i, j;
    arr = (int **)malloc(2 * sizeof(int *));
    for (i = 0; i < 2; i++) arr[i] = (int *)malloc(2 * sizeof(int));
    for (i = 0; i < 2; i++)
        for (j = 0; j < 2; j++)
            arr[i][j] = i + j;
    printf("%d", arr[0][1] + arr[1][0] + arr[1][1]);
    return 0;
}`,givenCode:`#include <stdio.h>
#include <stdlib.h>
int main() {
    int **arr, i, j;
    arr = (int **)malloc(2 * sizeof(int *));
    for (i = 0; i < 2; i++) arr[i] = (int *)malloc(2 * sizeof(int));
    for (i = 0; i < 2; i++)
        for (j = 0; j < 2; j++)
            arr[i][j] = i + j;
    printf("%d", arr[0][1] + arr[1][0] + arr[1][1]);
    return 0;
}`,answer:{directAnswer:"The 2x2 dynamic matrix has elements `arr[i][j] = i + j`: `arr[0][1] = 1`, `arr[1][0] = 1`, and `arr[1][1] = 2`. The sum 1 + 1 + 2 = **4**.",expectedOutput:"4",explanation:["`arr[0][0] = 0 + 0 = 0`","`arr[0][1] = 0 + 1 = 1`","`arr[1][0] = 1 + 0 = 1`","`arr[1][1] = 1 + 1 = 2`","Sum: arr[0][1] + arr[1][0] + arr[1][1] = 1 + 1 + 2 = 4."],interviewTip:"Dynamic 2D arrays require allocating an array of pointers (`int**`), then allocating each row array individually."}},{id:138,pdfId:"Q137",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Bitwise Operators",subtopic:"Swap Using XOR Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int a = 6, b = 11;
    a = a ^ b;
    b = a ^ b;
    a = a ^ b;
    printf("%d %d", a, b);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 6, b = 11;
    a = a ^ b;
    b = a ^ b;
    a = a ^ b;
    printf("%d %d", a, b);
    return 0;
}`,answer:{directAnswer:"This is the classic three-step bitwise XOR swap algorithm that swaps two variables without temporary storage, printing **11 6**.",expectedOutput:"11 6",dryRunTable:{headers:["Step","Operation","New Value of a","New Value of b"],rows:[["Initial","-","6","11"],["1","a = a ^ b","6 ^ 11 = 13","11"],["2","b = a ^ b","13","13 ^ 11 = 6 (original a)"],["3","a = a ^ b","13 ^ 6 = 11 (original b)","6"]]},interviewTip:"Beware: If `a` and `b` point to the exact same memory location (`&a == &b`), `a ^= a` zeroes out the memory!"}},{id:139,pdfId:"Q138",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Loops",subtopic:"While Loop with Compound Update",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int i = 1, sum = 0;
    while (i <= 20) {
        sum += i;
        i *= 2;
    }
    printf("%d", sum);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i = 1, sum = 0;
    while (i <= 20) {
        sum += i;
        i *= 2;
    }
    printf("%d", sum);
    return 0;
}`,answer:{directAnswer:"The loop sums powers of 2 for values ≤ 20: 1 + 2 + 4 + 8 + 16 = **31**.",expectedOutput:"31",dryRunTable:{headers:["Iteration","i value","Condition (i <= 20)","sum += i","Next i (i *= 2)"],rows:[["1","1","True","0 + 1 = 1","2"],["2","2","True","1 + 2 = 3","4"],["3","4","True","3 + 4 = 7","8"],["4","8","True","7 + 8 = 15","16"],["5","16","True","15 + 16 = 31","32"],["6","32","False (32 <= 20)","Loop terminates","-"]]},interviewTip:"Notice that the sum of powers of 2 up to 2ᵏ is always 2^(k+1) - 1 = 32 - 1 = 31."}},{id:140,pdfId:"Q139",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Functions",subtopic:"Function Returning Struct Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
struct Pair { int a, b; };
struct Pair make(int x, int y) {
    struct Pair p;
    p.a = x + y;
    p.b = x - y;
    return p;
}
int main() {
    struct Pair r = make(10, 4);
    printf("%d %d", r.a, r.b);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Pair { int a, b; };
struct Pair make(int x, int y) {
    struct Pair p;
    p.a = x + y;
    p.b = x - y;
    return p;
}
int main() {
    struct Pair r = make(10, 4);
    printf("%d %d", r.a, r.b);
    return 0;
}`,answer:{directAnswer:"The function returns a `struct Pair` with `p.a = 10 + 4 = 14` and `p.b = 10 - 4 = 6`, outputting **14 6**.",expectedOutput:"14 6",explanation:["In `make(10, 4)`: `p.a = 10 + 4 = 14`, `p.b = 10 - 4 = 6`.","The struct is returned by value (entire contents copied to `r`).","`printf` prints `r.a` and `r.b` as `14 6`."],interviewTip:"Returning a struct by value is the standard, safe C idiom for returning multiple values from a function."}},{id:141,pdfId:"Q140",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Recursion",subtopic:"Recursive Digit Reversal Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int rev(int n, int r) {
    if (n == 0) return r;
    return rev(n / 10, r * 10 + n % 10);
}
int main() {
    printf("%d", rev(4321, 0));
    return 0;
}`,givenCode:`#include <stdio.h>
int rev(int n, int r) {
    if (n == 0) return r;
    return rev(n / 10, r * 10 + n % 10);
}
int main() {
    printf("%d", rev(4321, 0));
    return 0;
}`,answer:{directAnswer:"Tail-recursive digit reversal reverses 4321 to **1234** by passing the accumulated reversed prefix in parameter `r`.",expectedOutput:"1234",dryRunTable:{headers:["Call","n","r","Next Call (n/10, r*10 + n%10)"],rows:[["1","4321","0","rev(432, 0*10 + 1) = rev(432, 1)"],["2","432","1","rev(43, 1*10 + 2) = rev(43, 12)"],["3","43","12","rev(4, 12*10 + 3) = rev(4, 123)"],["4","4","123","rev(0, 123*10 + 4) = rev(0, 1234)"],["5","0","1234","Base case (n == 0) returns r = 1234"]]},interviewTip:"This is accumulator-based tail recursion, which uses constant stack space under compiler optimization."}},{id:142,pdfId:"Q141",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Arrays",subtopic:"Array Rotation Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int arr[5] = {1, 2, 3, 4, 5}, temp, i;
    temp = arr[0];
    for (i = 0; i < 4; i++) arr[i] = arr[i + 1];
    arr[4] = temp;
    printf("%d %d %d", arr[0], arr[2], arr[4]);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[5] = {1, 2, 3, 4, 5}, temp, i;
    temp = arr[0];
    for (i = 0; i < 4; i++) arr[i] = arr[i + 1];
    arr[4] = temp;
    printf("%d %d %d", arr[0], arr[2], arr[4]);
    return 0;
}`,answer:{directAnswer:"Left-rotates the array by 1 position: `{1, 2, 3, 4, 5}` becomes `{2, 3, 4, 5, 1}`. Printing `arr[0]`, `arr[2]`, and `arr[4]` yields **2 4 1**.",expectedOutput:"2 4 1",explanation:["`temp = arr[0] = 1`.","Loop shifts elements left: `arr[0]=2, arr[1]=3, arr[2]=4, arr[3]=5`.","`arr[4] = temp = 1`.","Resulting array: `{2, 3, 4, 5, 1}`.","`arr[0]` is 2, `arr[2]` is 4, `arr[4]` is 1."],interviewTip:"This is a single left circular rotation in O(N) time and O(1) auxiliary space."}},{id:143,pdfId:"Q142",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Strings",subtopic:"String Token Count Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    char str[] = "C is fun to learn";
    int i, words = 1;
    for (i = 0; str[i] != '\\0'; i++) {
        if (str[i] == ' ') words++;
    }
    printf("%d", words);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    char str[] = "C is fun to learn";
    int i, words = 1;
    for (i = 0; str[i] != '\\0'; i++) {
        if (str[i] == ' ') words++;
    }
    printf("%d", words);
    return 0;
}`,answer:{directAnswer:"The string contains 4 space characters separating 5 words. Starting with `words = 1`, it increments 4 times, outputting **5**.",expectedOutput:"5",explanation:["Spaces occur after 'C', 'is', 'fun', and 'to' (total 4 spaces).","Each space increments `words` by 1.","`words = 1 + 4 = 5`.","Output is 5."],interviewTip:"Assuming N words = (N - 1) spaces works only if there are no consecutive, leading, or trailing spaces."}},{id:144,pdfId:"Q143",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Pointers",subtopic:"Pointer Arithmetic with Increment Chain",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int arr[] = {10, 20, 30, 40};
    int *p = arr;
    printf("%d ", *p++);
    printf("%d ", *p);
    printf("%d", *++p);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[] = {10, 20, 30, 40};
    int *p = arr;
    printf("%d ", *p++);
    printf("%d ", *p);
    printf("%d", *++p);
    return 0;
}`,answer:{directAnswer:"1. `*p++` evaluates to `*p` (10) then advances `p` to `&arr[1]`. 2. `*p` prints 20. 3. `*++p` advances `p` to `&arr[2]` first then dereferences it, printing 30. Exact output: **10 20 30**.",expectedOutput:"10 20 30",dryRunTable:{headers:["Statement","Pointer Location","Action","Printed"],rows:[['printf("%d ", *p++);',"&arr[0] -> &arr[1]","Dereference 10, then advance p","10 "],['printf("%d ", *p);',"&arr[1]","Dereference current p","20 "],['printf("%d", *++p);',"&arr[1] -> &arr[2]","Advance p to index 2 first, then dereference","30"]]},interviewTip:"`*p++` means `*(p++)` (dereference original, increment pointer). `*++p` means `*(++p)` (increment pointer first, then dereference). `(*p)++` increments the value pointed to."}},{id:145,pdfId:"Q144",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Structures",subtopic:"Structure Array with Function Update",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
struct Stu { int marks; };
void grade(struct Stu s[], int n) {
    int i;
    for (i = 0; i < n; i++) s[i].marks += 5;
}
int main() {
    struct Stu s[3] = {{50},{60},{70}};
    grade(s, 3);
    printf("%d %d %d", s[0].marks, s[1].marks, s[2].marks);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Stu { int marks; };
void grade(struct Stu s[], int n) {
    int i;
    for (i = 0; i < n; i++) s[i].marks += 5;
}
int main() {
    struct Stu s[3] = {{50},{60},{70}};
    grade(s, 3);
    printf("%d %d %d", s[0].marks, s[1].marks, s[2].marks);
    return 0;
}`,answer:{directAnswer:"An array of structures decays to a pointer when passed to a function. The updates inside `grade` modify the caller's array elements directly, adding 5 to each: **55 65 75**.",expectedOutput:"55 65 75",explanation:["Even though individual structures pass by value, an *array of structures* decays to a pointer to the first structure (`struct Stu *`).","`s[0].marks`: 50 + 5 = 55","`s[1].marks`: 60 + 5 = 65","`s[2].marks`: 70 + 5 = 75","Outputs `55 65 75`."],interviewTip:"Crucial difference: Single struct `void f(struct S s)` passes by VALUE; array of structs `void f(struct S s[])` passes by REFERENCE (decays to pointer)."}},{id:146,pdfId:"Q145",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Dynamic Memory Allocation",subtopic:"Freed Pointer Reuse Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)malloc(sizeof(int));
    *p = 25;
    int val = *p;
    free(p);
    printf("%d", val);
    return 0;
}`,givenCode:`#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)malloc(sizeof(int));
    *p = 25;
    int val = *p;
    free(p);
    printf("%d", val);
    return 0;
}`,answer:{directAnswer:"The value 25 was copied to stack variable `val` before `free(p)` was called. Printing `val` outputs **25** safely.",expectedOutput:"25",explanation:["`malloc` allocates 4 bytes on heap.","`*p = 25` writes 25 into heap.","`int val = *p` copies 25 to local stack variable `val`.","`free(p)` frees heap memory.",'`printf("%d", val)` reads `val` from stack, printing 25.'],interviewTip:"If the program had tried to print `*p` after `free(p)`, that would be a 'Use-After-Free' bug causing undefined behavior."}},{id:147,pdfId:"Q146",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Bitwise Operators",subtopic:"Checking Power of Two",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int n = 16;
    printf("%d", (n & (n - 1)) == 0);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int n = 16;
    printf("%d", (n & (n - 1)) == 0);
    return 0;
}`,answer:{directAnswer:"For any power of 2, `n & (n - 1)` is always 0. Since 16 is a power of 2 (10000₂ & 01111₂ = 0), the condition `(0 == 0)` evaluates to true (**1**).",expectedOutput:"1",explanation:["n = 16 = 10000₂.","n - 1 = 15 = 01111₂.","10000₂ & 01111₂ = 00000₂ = 0.","`(0 == 0)` evaluates to `1` (true).","Output: 1."],interviewTip:"`n > 0 && (n & (n - 1)) == 0` is the standard O(1) trick to check if an integer is a power of 2."}},{id:148,pdfId:"Q147",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Loops",subtopic:"For Loop with Decreasing Step",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int i, product = 1;
    for (i = 5; i >= 1; i -= 2) {
        product *= i;
    }
    printf("%d", product);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i, product = 1;
    for (i = 5; i >= 1; i -= 2) {
        product *= i;
    }
    printf("%d", product);
    return 0;
}`,answer:{directAnswer:"The loop decrements `i` by 2, taking odd values 5, 3, and 1. The product 5 × 3 × 1 = **15**.",expectedOutput:"15",dryRunTable:{headers:["i","Condition (i >= 1)","product *= i","Next i (i -= 2)"],rows:[["5","True","1 * 5 = 5","3"],["3","True","5 * 3 = 15","1"],["1","True","15 * 1 = 15","-1"],["-1","False (-1 >= 1)","Loop terminates","-"]]},interviewTip:"This is known as the double factorial of 5, written 5!! = 5 × 3 × 1 = 15."}},{id:149,pdfId:"Q148",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Functions",subtopic:"Recursive Function Called in Loop",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int fact(int n) {
    return (n <= 1) ? 1 : n * fact(n - 1);
}
int main() {
    int i, sum = 0;
    for (i = 1; i <= 3; i++) sum += fact(i);
    printf("%d", sum);
    return 0;
}`,givenCode:`#include <stdio.h>
int fact(int n) {
    return (n <= 1) ? 1 : n * fact(n - 1);
}
int main() {
    int i, sum = 0;
    for (i = 1; i <= 3; i++) sum += fact(i);
    printf("%d", sum);
    return 0;
}`,answer:{directAnswer:"The loop sums factorials 1! + 2! + 3! = 1 + 2 + 6 = **9**.",expectedOutput:"9",explanation:["i = 1: fact(1) = 1. `sum = 0 + 1 = 1`.","i = 2: fact(2) = 2 × 1 = 2. `sum = 1 + 2 = 3`.","i = 3: fact(3) = 3 × 2 = 6. `sum = 3 + 6 = 9`.","Output is 9."],interviewTip:"Ternary operator `(n <= 1) ? 1 : n * fact(n - 1)` concisely expresses both the base and recursive cases."}},{id:150,pdfId:"Q149",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Arrays",subtopic:"Frequency Count Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int main() {
    int arr[] = {1, 2, 2, 3, 3, 3}, i, j, count;
    for (i = 0; i < 6; i++) {
        count = 0;
        for (j = 0; j < 6; j++) if (arr[j] == arr[i]) count++;
        if (arr[i] == 3) { printf("%d", count); break; }
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[] = {1, 2, 2, 3, 3, 3}, i, j, count;
    for (i = 0; i < 6; i++) {
        count = 0;
        for (j = 0; j < 6; j++) if (arr[j] == arr[i]) count++;
        if (arr[i] == 3) { printf("%d", count); break; }
    }
    return 0;
}`,answer:{directAnswer:"When the outer loop encounters the first occurrence of 3 (at index i = 3), the inner loop counts three 3s in the array. The condition `arr[i] == 3` prints **3** and breaks immediately.",expectedOutput:"3",explanation:["i = 0: `arr[0] = 1`, count = 1. `arr[i] != 3`.","i = 1: `arr[1] = 2`, count = 2. `arr[i] != 3`.","i = 2: `arr[2] = 2`, count = 2. `arr[i] != 3`.","i = 3: `arr[3] = 3`. Inner loop counts all matching 3s at indices 3, 4, 5 (`count = 3`).",'`arr[3] == 3` is true: `printf("%d", count)` prints 3 and `break` terminates the outer loop.'],interviewTip:"The break occurs on the first encounter of 3, avoiding duplicate work."}},{id:151,pdfId:"Q150",sectionId:3,sectionName:"Section 3: Placement Coding & Hard Dry Run",topic:"Recursion",subtopic:"Recursive GCD Dry Run",difficulty:"Hard",type:"Dry Run",question:`Dry-run the following program step by step and write down the exact output:

#include <stdio.h>
int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}
int main() {
    printf("%d", gcd(36, 24));
    return 0;
}`,givenCode:`#include <stdio.h>
int gcd(int a, int b) {
    if (b == 0) return a;
    return gcd(b, a % b);
}
int main() {
    printf("%d", gcd(36, 24));
    return 0;
}`,answer:{directAnswer:"Euclid's algorithm computes gcd(36, 24): 36 % 24 = 12, then 24 % 12 = 0, terminating to return **12**.",expectedOutput:"12",dryRunTable:{headers:["Call","a","b","a % b","Next Action"],rows:[["gcd(36, 24)","36","24","36 % 24 = 12","Calls gcd(24, 12)"],["gcd(24, 12)","24","12","24 % 12 = 0","Calls gcd(12, 0)"],["gcd(12, 0)","12","0","-","Base case (b == 0) returns a = 12"]]},interviewTip:"Euclidean algorithm is guaranteed to converge in at most 5 log₁₀(min(a, b)) steps (Lamé's Theorem)."}},{id:152,pdfId:"Q151",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Increment & Decrement",subtopic:"Pre vs Post",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int i = 5;
    printf("%d %d %d", i++, ++i, i);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i = 5;
    printf("%d %d %d", i++, ++i, i);
    return 0;
}`,answer:{directAnswer:"In ISO C, modifying `i` multiple times between sequence points (`i++, ++i, i`) is **Undefined Behavior** (output varies by compiler). On GCC x86-64 it prints **6 7 7**.",expectedOutput:"6 7 7",explanation:["**C Standard Rule**: Modifying the same variable (`i`) more than once in a single function call's argument list without an intervening sequence point is **Undefined Behavior**.","**Why GCC x86-64 prints `6 7 7`**:","1. GCC evaluates right-to-left and updates `i` in-place: `++i` changes `i` from 5 to 6, and `i++` saves `6` (the 1st argument value) then increments `i` to 7.","2. Because `++i` (2nd arg) and `i` (3rd arg) read `i` after those side effects, both see the updated `i = 7`.","3. Result on GCC: `6 7 7` (whereas Clang/MSVC may output `5 7 7` or `6 6 5`)."],interviewTip:"In an interview, state first that this is **Undefined Behavior** in standard C and should never be written in production code—then mention GCC's typical output (`6 7 7`)."}},{id:153,pdfId:"Q152",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Operators",subtopic:"Operator Precedence",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int a = 5, b = 2, c;
    c = a / b * b + a % b;
    printf("%d", c);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 5, b = 2, c;
    c = a / b * b + a % b;
    printf("%d", c);
    return 0;
}`,answer:{directAnswer:"Multiplicative operators (`/`, `*`, `%`) have equal precedence and associate left-to-right: `(5 / 2) * 2 + (5 % 2) = 2 * 2 + 1 = 4 + 1 =` **5**.",expectedOutput:"5",explanation:["1. `a / b` evaluates first: 5 / 2 = 2 (integer division truncates decimal).","2. Multiplied by `b`: 2 × 2 = 4.","3. Modulus `a % b`: 5 % 2 = 1.","4. Addition: 4 + 1 = 5.","*(Note: By the division algorithm definition, (a / b) × b + (a % b) ≡ a)*."],interviewTip:"This proves the fundamental division identity in C: `(a / b) * b + a % b == a`."}},{id:154,pdfId:"Q153",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Loops",subtopic:"For Loop",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 5; i++) {
        if (i == 3) break;
        printf("%d ", i);
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 5; i++) {
        if (i == 3) break;
        printf("%d ", i);
    }
    return 0;
}`,answer:{directAnswer:"The loop prints values 0, 1, and 2. When i = 3, `break` terminates the loop before printing, producing **0 1 2 **.",expectedOutput:"0 1 2 ",explanation:["i = 0: prints `0 `","i = 1: prints `1 `","i = 2: prints `2 `","i = 3: `i == 3` is true, `break` immediately exits loop.","Output: `0 1 2 `."],interviewTip:"`break` halts the loop immediately without executing subsequent statements in the loop body."}},{id:155,pdfId:"Q154",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Loops",subtopic:"Continue Statement",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int i;
    for (i = 1; i <= 5; i++) {
        if (i % 2 == 0) continue;
        printf("%d ", i);
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i;
    for (i = 1; i <= 5; i++) {
        if (i % 2 == 0) continue;
        printf("%d ", i);
    }
    return 0;
}`,answer:{directAnswer:"`continue` skips the `printf` for even numbers (2 and 4), printing only odd numbers: **1 3 5 **.",expectedOutput:"1 3 5 ",explanation:["i = 1: odd -> prints `1 `","i = 2: even -> `continue` skips to next iteration","i = 3: odd -> prints `3 `","i = 4: even -> `continue` skips","i = 5: odd -> prints `5 `","Output: `1 3 5 `."],interviewTip:"In a `for` loop, `continue` jumps to the increment step (`i++`), whereas in a `while` loop, you must be careful not to skip the increment!"}},{id:156,pdfId:"Q155",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Nested Loops",subtopic:"Nested For Loop",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int i, j;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= i; j++)
            printf("%d", j);
        printf("\\n");
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i, j;
    for (i = 1; i <= 3; i++) {
        for (j = 1; j <= i; j++)
            printf("%d", j);
        printf("\\n");
    }
    return 0;
}`,answer:{directAnswer:`Prints a right-angled numeric triangle with each row i printing numbers from 1 up to i:
1
12
123`,expectedOutput:`1
12
123`,explanation:["Row i = 1: inner loop runs for j = 1, prints `1\\n`.","Row i = 2: inner loop runs for j = 1, 2, prints `12\\n`.","Row i = 3: inner loop runs for j = 1, 2, 3, prints `123\\n`."],interviewTip:"Row count is governed by outer loop; elements per row are governed by inner loop boundary j ≤ i."}},{id:157,pdfId:"Q156",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Functions",subtopic:"Default Argument Behaviour",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int modify(int x) {
    x = x + 10;
    return x;
}
int main() {
    int a = 5;
    modify(a);
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int modify(int x) {
    x = x + 10;
    return x;
}
int main() {
    int a = 5;
    modify(a);
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"Because parameters in C are passed by value, `modify` alters only its local copy `x`. The variable `a` in `main` remains unchanged at **5**.",expectedOutput:"5",explanation:["`modify(a)` passes a copy of `a`'s value (5) to `x`.","`x = x + 10` changes `x` to 15 inside `modify`'s stack frame.","The returned value 15 is discarded because `main` does not assign it (`a = modify(a);` was not written).","Thus, `a` remains 5."],interviewTip:"To update `a`, either assign the return value `a = modify(a);` or pass a pointer `modify(&a);`."}},{id:158,pdfId:"Q157",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Functions",subtopic:"Return by Reference",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
void modify(int *x) {
    *x = *x + 10;
}
int main() {
    int a = 5;
    modify(&a);
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
void modify(int *x) {
    *x = *x + 10;
}
int main() {
    int a = 5;
    modify(&a);
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"Passing `&a` provides the memory address of `a`. Dereferencing `*x += 10` directly modifies `a` in `main`, changing it to **15**.",expectedOutput:"15",explanation:["`&a` passes the pointer address of `a`.","Inside `modify`, `*x` refers to the memory location of `a`.","`*x = *x + 10` modifies `a` from 5 to 15.",'`printf("%d", a)` prints 15.'],interviewTip:"This is the classic implementation of simulated pass-by-reference using pointers in C."}},{id:159,pdfId:"Q158",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Recursion",subtopic:"Recursive Sum",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int fun(int n) {
    if (n == 0) return 0;
    return n + fun(n - 1);
}
int main() {
    printf("%d", fun(4));
    return 0;
}`,givenCode:`#include <stdio.h>
int fun(int n) {
    if (n == 0) return 0;
    return n + fun(n - 1);
}
int main() {
    printf("%d", fun(4));
    return 0;
}`,answer:{directAnswer:"Recursively sums the first 4 natural numbers: 4 + 3 + 2 + 1 + 0 = **10**.",expectedOutput:"10",explanation:["`fun(4) = 4 + fun(3)`","`fun(3) = 3 + fun(2)`","`fun(2) = 2 + fun(1)`","`fun(1) = 1 + fun(0)`","`fun(0) = 0` (base case)","Result: 4 + 3 + 2 + 1 + 0 = 10."],interviewTip:"Mathematical formula for sum of first n natural numbers: n(n + 1) / 2 = 4 × 5 / 2 = 10."}},{id:160,pdfId:"Q159",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Recursion",subtopic:"Recursion Order",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
void printNum(int n) {
    if (n == 0) return;
    printf("%d ", n);
    printNum(n - 1);
}
int main() {
    printNum(3);
    return 0;
}`,givenCode:`#include <stdio.h>
void printNum(int n) {
    if (n == 0) return;
    printf("%d ", n);
    printNum(n - 1);
}
int main() {
    printNum(3);
    return 0;
}`,answer:{directAnswer:"Because `printf` is executed before the recursive call (pre-order execution), numbers are printed in descending order: **3 2 1 **.",expectedOutput:"3 2 1 ",explanation:["Call 1 (`n = 3`): prints `3 `, then calls `printNum(2)`.","Call 2 (`n = 2`): prints `2 `, then calls `printNum(1)`.","Call 3 (`n = 1`): prints `1 `, then calls `printNum(0)`.","Call 4 (`n = 0`): hits base case `return`.","Final output: `3 2 1 `."],interviewTip:"If `printf` were placed *after* `printNum(n - 1)`, the output would reverse to `1 2 3 ` (post-order printing during stack unwinding)!"}},{id:161,pdfId:"Q160",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Pointers",subtopic:"Pointer Dereference",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int a = 10;
    int *p = &a;
    *p = *p + 5;
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 10;
    int *p = &a;
    *p = *p + 5;
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"Pointer `p` points to `a`. Updating `*p` changes `a`'s value from 10 to 10 + 5 = **15**.",expectedOutput:"15",explanation:["`p` stores the address of `a` (`&a`).","`*p` dereferences `p`, accessing the memory content of `a`.","`*p = *p + 5` sets `a = 10 + 5 = 15`.",'`printf("%d", a)` prints 15.'],interviewTip:"Dereference operator `*` acts as an alias to the original variable."}},{id:162,pdfId:"Q161",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Pointers",subtopic:"Pointer Arithmetic",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int arr[] = {10, 20, 30, 40};
    int *p = arr;
    printf("%d", *(p + 2));
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[] = {10, 20, 30, 40};
    int *p = arr;
    printf("%d", *(p + 2));
    return 0;
}`,answer:{directAnswer:"Advancing `p + 2` moves 2 integer elements ahead in memory, pointing to `arr[2]` with value **30**.",expectedOutput:"30",explanation:["`p` points to `arr[0]` (10).","`p + 2` points to `&arr[2]`.","`*(p + 2)` accesses `arr[2] = 30`.","Output: 30."],interviewTip:"Pointer arithmetic automatically scales by the size of the underlying data type (`sizeof(int)`)."}},{id:163,pdfId:"Q162",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Pointers",subtopic:"Double Pointer",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int a = 20;
    int *p = &a;
    int **q = &p;
    printf("%d", **q);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 20;
    int *p = &a;
    int **q = &p;
    printf("%d", **q);
    return 0;
}`,answer:{directAnswer:"`**q` dereferences twice: first dereference `*q` yields pointer `p`, second dereference `*p` yields the integer value of `a` (**20**).",expectedOutput:"20",explanation:["`p = &a` stores address of `a`.","`q = &p` stores address of pointer `p`.","`*q` yields `p`.","`**q` yields `*p` which is `a = 20`."],interviewTip:"Double pointers are essential when dynamically allocating arrays of strings or mutating pointers across function boundaries."}},{id:164,pdfId:"Q163",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Arrays",subtopic:"Array Indexing",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    printf("%d", arr[2] + arr[4]);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    printf("%d", arr[2] + arr[4]);
    return 0;
}`,answer:{directAnswer:"Using 0-based indexing, `arr[2]` is 3 and `arr[4]` is 5. Sum is 3 + 5 = **8**.",expectedOutput:"8",explanation:["`arr[0] = 1, arr[1] = 2, arr[2] = 3, arr[3] = 4, arr[4] = 5`.","`arr[2] + arr[4] = 3 + 5 = 8`."],interviewTip:"Always remember: in an array of size N, valid indices range from 0 to N - 1."}},{id:165,pdfId:"Q164",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Arrays",subtopic:"2D Array Access",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int arr[2][2] = {{1, 2}, {3, 4}};
    printf("%d", arr[0][1] + arr[1][0]);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[2][2] = {{1, 2}, {3, 4}};
    printf("%d", arr[0][1] + arr[1][0]);
    return 0;
}`,answer:{directAnswer:"`arr[0][1]` is row 0 column 1 (value 2), and `arr[1][0]` is row 1 column 0 (value 3). The sum 2 + 3 = **5**.",expectedOutput:"5",explanation:["Row 0: `arr[0][0] = 1, arr[0][1] = 2`","Row 1: `arr[1][0] = 3, arr[1][1] = 4`","Sum: 2 + 3 = 5."],interviewTip:"Row-column subscript order in C is always `arr[row][col]`."}},{id:166,pdfId:"Q165",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Strings",subtopic:"String Length",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
#include <string.h>
int main() {
    char str[] = "Placement";
    printf("%d", (int)strlen(str));
    return 0;
}`,givenCode:`#include <stdio.h>
#include <string.h>
int main() {
    char str[] = "Placement";
    printf("%d", (int)strlen(str));
    return 0;
}`,answer:{directAnswer:"`strlen()` counts characters up to (but not including) the null terminator `'\\0'`. \"Placement\" has **9** characters.",expectedOutput:"9",explanation:['Characters in "Placement": P-l-a-c-e-m-e-n-t = 9 characters.',"`strlen(str)` returns 9.","*(Note: `sizeof(str)` would be 10 because it includes the terminating `\\0`)*."],interviewTip:"`strlen()` returns visible character length; `sizeof()` returns memory footprint including null byte."}},{id:167,pdfId:"Q166",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Strings",subtopic:"String Concatenation",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
#include <string.h>
int main() {
    char a[20] = "Sona";
    char b[] = "College";
    strcat(a, b);
    printf("%s", a);
    return 0;
}`,givenCode:`#include <stdio.h>
#include <string.h>
int main() {
    char a[20] = "Sona";
    char b[] = "College";
    strcat(a, b);
    printf("%s", a);
    return 0;
}`,answer:{directAnswer:'`strcat` appends "College" to the end of "Sona" in buffer `a`, producing **SonaCollege**.',expectedOutput:"SonaCollege",explanation:["`a` has 20 bytes of allocated memory, which is large enough to hold 4 + 7 + 1 = 12 characters.","`strcat(a, b)` finds the null character in `a` and copies `b` starting from that position.",'Final string in `a` is `"SonaCollege"`.'],interviewTip:"Always ensure the destination buffer is large enough before calling `strcat` to avoid buffer overflow."}},{id:168,pdfId:"Q167",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Storage Classes",subtopic:"Static Variable",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
void counter() {
    static int count = 0;
    count++;
    printf("%d ", count);
}
int main() {
    counter();
    counter();
    counter();
    return 0;
}`,givenCode:`#include <stdio.h>
void counter() {
    static int count = 0;
    count++;
    printf("%d ", count);
}
int main() {
    counter();
    counter();
    counter();
    return 0;
}`,answer:{directAnswer:"The `static` local variable `count` is initialized once and retains its value between calls, printing **1 2 3 **.",expectedOutput:"1 2 3 ",explanation:["1st call: `count` starts at 0, increments to 1, prints `1 `.","2nd call: `count` is 1, increments to 2, prints `2 `.","3rd call: `count` is 2, increments to 3, prints `3 `."],interviewTip:"If `count` were a regular `auto` variable without `static`, it would print `1 1 1 `."}},{id:169,pdfId:"Q168",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Storage Classes",subtopic:"Auto Variable Scope",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int x = 10;
    {
        int x = 20;
        printf("%d ", x);
    }
    printf("%d", x);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int x = 10;
    {
        int x = 20;
        printf("%d ", x);
    }
    printf("%d", x);
    return 0;
}`,answer:{directAnswer:"The inner block declares a new local variable `x = 20` that shadows the outer `x = 10`. Once the inner block exits, outer `x = 10` is visible again, printing **20 10**.",expectedOutput:"20 10",explanation:["Outer `x` is 10.","Inside inner block `{}`, a new `x` is declared and assigned 20.","Inner `printf` prints `20 `.","Inner block ends, destroying inner `x`.","Outer `printf` prints outer `x` (10)."],interviewTip:"Variables in inner scopes shadow variables with the same name in outer scopes."}},{id:170,pdfId:"Q169",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Bitwise Operators",subtopic:"Left Shift",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int a = 3;
    printf("%d", a << 2);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 3;
    printf("%d", a << 2);
    return 0;
}`,answer:{directAnswer:"Shifting left by 2 multiplies the value by 2² = 4: 3 × 4 = **12**.",expectedOutput:"12",explanation:["a = 3 = 0000 0011₂.","a << 2 = 0000 1100₂.","0000 1100₂ = 8 + 4 = 12 in decimal."],interviewTip:"`x << n` is mathematically identical to x × 2ⁿ (assuming no integer overflow)."}},{id:171,pdfId:"Q170",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Bitwise Operators",subtopic:"XOR Operator",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int a = 5, b = 3;
    printf("%d", a ^ b);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 5, b = 3;
    printf("%d", a ^ b);
    return 0;
}`,answer:{directAnswer:"Bitwise XOR sets bits to 1 where operands differ: 5 (`101` in binary) ^ 3 (`011` in binary) = `110` in binary = **6**.",expectedOutput:"6",explanation:["5 = 101₂","3 = 011₂","Bit 0: 1 ^ 1 = 0","Bit 1: 0 ^ 1 = 1","Bit 2: 1 ^ 0 = 1","Result: 110₂ = 6."],interviewTip:"XOR returns 1 for differing bits and 0 for identical bits."}},{id:172,pdfId:"Q171",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Switch",subtopic:"Fall-through Behaviour",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int x = 2;
    switch (x) {
        case 1: printf("One");
        case 2: printf("Two");
        case 3: printf("Three"); break;
        default: printf("Default");
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int x = 2;
    switch (x) {
        case 1: printf("One");
        case 2: printf("Two");
        case 3: printf("Three"); break;
        default: printf("Default");
    }
    return 0;
}`,answer:{directAnswer:"Because `case 2` lacks a `break;` statement, execution falls through into `case 3` until it hits `break;`, printing **TwoThree**.",expectedOutput:"TwoThree",explanation:['x = 2 matches `case 2`, printing `"Two"`.',"There is no `break` at the end of `case 2`, causing fall-through into `case 3`.",'`case 3` prints `"Three"` and executes `break`, terminating the switch statement.',"Final output: `TwoThree`."],interviewTip:"Switch fall-through is intentional in C, but forgetting `break` is one of the most common logic errors."}},{id:173,pdfId:"Q172",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Variable Scope",subtopic:"Global vs Local",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int x = 100;
void display() {
    int x = 10;
    printf("%d ", x);
}
int main() {
    display();
    printf("%d", x);
    return 0;
}`,givenCode:`#include <stdio.h>
int x = 100;
void display() {
    int x = 10;
    printf("%d ", x);
}
int main() {
    display();
    printf("%d", x);
    return 0;
}`,answer:{directAnswer:"Inside `display()`, the local variable `x = 10` takes precedence over global `x`. In `main()`, global `x = 100` is accessed, printing **10 100**.",expectedOutput:"10 100",explanation:["Inside `display()`, local `x = 10` is printed (`10 `).","Inside `main()`, there is no local `x`, so the global variable `x = 100` is printed (`100`)."],interviewTip:"Local variables always shadow global variables within their enclosing scope."}},{id:174,pdfId:"Q173",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Operators",subtopic:"Logical Operators",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int a = 0, b = 5;
    printf("%d", a && b);
    printf(" %d", a || b);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 0, b = 5;
    printf("%d", a && b);
    printf(" %d", a || b);
    return 0;
}`,answer:{directAnswer:"Logical AND `0 && 5` evaluates to false (**0**). Logical OR `0 || 5` evaluates to true (**1**). Output is **0 1**.",expectedOutput:"0 1",explanation:["In C, 0 is false and any non-zero value is true.","`a && b` = `0 && 5` = false = `0`.","`a || b` = `0 || 5` = true = `1`.","Output: `0 1`."],interviewTip:"Logical operators in C strictly return `1` (true) or `0` (false)."}},{id:175,pdfId:"Q174",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Operators",subtopic:"Comma Operator",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int a;
    a = (3, 4, 5);
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a;
    a = (3, 4, 5);
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"The comma operator evaluates expressions from left to right and yields the value of the rightmost operand, assigning **5** to `a`.",expectedOutput:"5",explanation:["In `(3, 4, 5)`, the comma operator evaluates 3, then 4, and finally returns 5.","`a = 5`.","Note: Without parentheses, `a = 3, 4, 5;` assigns 3 to `a` because `=` has higher precedence than `,`."],interviewTip:"The comma operator has the lowest precedence of all operators in C."}},{id:176,pdfId:"Q175",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Loops",subtopic:"While Loop with Break",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int i = 0;
    while (1) {
        printf("%d ", i);
        i++;
        if (i == 3) break;
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i = 0;
    while (1) {
        printf("%d ", i);
        i++;
        if (i == 3) break;
    }
    return 0;
}`,answer:{directAnswer:"Prints `i`, increments it, and breaks when `i` reaches 3, outputting **0 1 2 **.",expectedOutput:"0 1 2 ",explanation:["`i = 0`: prints `0 `, increments to 1.","`i = 1`: prints `1 `, increments to 2.","`i = 2`: prints `2 `, increments to 3. `i == 3` triggers `break`.","Loop terminates, printing `0 1 2 `."],interviewTip:"Order matters: `printf` comes *before* `i++` and `break`, so 0, 1, and 2 are printed."}},{id:177,pdfId:"Q176",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Functions",subtopic:"Recursion with Multiple Returns",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int fun(int a, int b) {
    if (b == 0) return 0;
    return a + fun(a, b - 1);
}
int main() {
    printf("%d", fun(3, 4));
    return 0;
}`,givenCode:`#include <stdio.h>
int fun(int a, int b) {
    if (b == 0) return 0;
    return a + fun(a, b - 1);
}
int main() {
    printf("%d", fun(3, 4));
    return 0;
}`,answer:{directAnswer:"Recursively adds `a` exactly `b` times, performing multiplication 3 × 4 = **12**.",expectedOutput:"12",explanation:["`fun(3, 4) = 3 + fun(3, 3)`","`fun(3, 3) = 3 + fun(3, 2)`","`fun(3, 2) = 3 + fun(3, 1)`","`fun(3, 1) = 3 + fun(3, 0)`","`fun(3, 0) = 0`","Total: 3 + 3 + 3 + 3 + 0 = 12."],interviewTip:"Multiplication by repeated addition: a × b = Σ(i=1 to b) a."}},{id:178,pdfId:"Q177",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Pointers",subtopic:"Array of Pointers",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
int main() {
    int a = 10, b = 20;
    int *p[2];
    p[0] = &a;
    p[1] = &b;
    printf("%d", *p[0] + *p[1]);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 10, b = 20;
    int *p[2];
    p[0] = &a;
    p[1] = &b;
    printf("%d", *p[0] + *p[1]);
    return 0;
}`,answer:{directAnswer:"`*p[0]` dereferences `a` (10) and `*p[1]` dereferences `b` (20). The sum 10 + 20 = **30**.",expectedOutput:"30",explanation:["`p[0]` holds the memory address of `a`.","`p[1]` holds the memory address of `b`.","`*p[0] = 10` and `*p[1] = 20`.","Sum: 10 + 20 = 30."],interviewTip:"Array of pointers is commonly used for ragged arrays and command-line arguments (`char *argv[]`)."}},{id:179,pdfId:"Q178",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Structures",subtopic:"Structure Member Access",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
struct Student {
    int marks;
};
int main() {
    struct Student s = {85};
    s.marks += 10;
    printf("%d", s.marks);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Student {
    int marks;
};
int main() {
    struct Student s = {85};
    s.marks += 10;
    printf("%d", s.marks);
    return 0;
}`,answer:{directAnswer:"Member access via the dot operator modifies `marks` from 85 to 85 + 10 = **95**.",expectedOutput:"95",explanation:["`s.marks` is initialized to 85.","`s.marks += 10` updates it to 95.",'`printf("%d", s.marks)` prints 95.'],interviewTip:"Use the dot operator `.` for direct structure variables and arrow `->` for structure pointers."}},{id:180,pdfId:"Q179",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Unions",subtopic:"Union Memory Sharing",difficulty:"Medium",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
union Data {
    int i;
    char c;
};
int main() {
    union Data d;
    d.i = 65;
    printf("%c", d.c);
    return 0;
}`,givenCode:`#include <stdio.h>
union Data {
    int i;
    char c;
};
int main() {
    union Data d;
    d.i = 65;
    printf("%c", d.c);
    return 0;
}`,answer:{directAnswer:"In a union, `d.i` and `d.c` share the same memory location. On little-endian systems, the lowest byte of 65 corresponds to ASCII value 65 ('A'), printing **A**.",expectedOutput:"A",explanation:["In `union Data`, both `int i` and `char c` start at the same byte.","65 = 0x00000041.","The first byte in memory is `0x41`.","`printf(\"%c\", d.c)` prints character corresponding to ASCII 65, which is `'A'`."],interviewTip:"Unions allow type-punning (interpreting the memory representation of one type as another)."}},{id:181,pdfId:"Q180",sectionId:4,sectionName:"Section 4: Output Prediction Questions",topic:"Enumeration",subtopic:"enum Default Values",difficulty:"Basic",type:"Output Prediction",question:`Predict the output of the following program:

#include <stdio.h>
enum Day { MON, TUE, WED };
int main() {
    enum Day d = WED;
    printf("%d", d);
    return 0;
}`,givenCode:`#include <stdio.h>
enum Day { MON, TUE, WED };
int main() {
    enum Day d = WED;
    printf("%d", d);
    return 0;
}`,answer:{directAnswer:"By default, enum constants start at 0: `MON = 0`, `TUE = 1`, `WED = 2`. Printing `WED` outputs **2**.",expectedOutput:"2",explanation:["Default enum numbering assigns consecutive integers starting from 0.","`MON = 0`","`TUE = 1`","`WED = 2`","`d = WED` -> prints 2."],interviewTip:"In C, enums are treated internally as `int`s and can be printed with `%d`."}},{id:182,pdfId:"Q181",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Semicolon Errors",subtopic:"Misplaced Semicolon",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 5; i++);
    {
        printf("%d ", i);
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 5; i++);
    {
        printf("%d ", i);
    }
    return 0;
}`,answer:{directAnswer:'The semicolon `;` immediately after the `for` loop header creates an empty body loop. The loop iterates 5 times doing nothing, and the subsequent block `{ printf("%d ", i); }` executes only once after the loop finishes, printing **5** instead of 0 to 4.',identifiedBug:"Unintentional semicolon `;` at the end of the `for` loop header.",whyItHappens:"In C, a semicolon acts as a null statement. Placing `;` after `for (...)` terminates the loop's body immediately, disconnecting the loop from the intended curly brace block `{ ... }`.",codeExample:`#include <stdio.h>
int main() {
    int i;
    // Corrected: Removed stray semicolon
    for (i = 0; i < 5; i++) {
        printf("%d ", i);
    }
    return 0;
}`,expectedOutput:"0 1 2 3 4 ",interviewTip:"Never place a semicolon after `if (...)`, `for (...)`, or `while (...)` unless you intentionally want an empty body."}},{id:183,pdfId:"Q182",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Semicolon Errors",subtopic:"Missing Semicolon",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int a = 5
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 5
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"Compilation error: missing statement terminator semicolon `;` after `int a = 5`.",identifiedBug:"Syntax error: Missing semicolon at the end of variable declaration `int a = 5`.",whyItHappens:'In C, all statements must be terminated by a semicolon `;`. Without it, the compiler parser attempts to parse `int a = 5 printf(...)` as a single statement, triggering a syntax error: \'expected ";" before "printf"\'.',codeExample:`#include <stdio.h>
int main() {
    int a = 5; // Corrected: Added semicolon
    printf("%d", a);
    return 0;
}`,expectedOutput:"5",interviewTip:"Every statement in C must end with a semicolon `;`, except preprocessor directives and compound block definitions."}},{id:184,pdfId:"Q183",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Braces",subtopic:"Missing Braces in If-Else",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int a = 10;
    if (a > 5)
        printf("Greater");
        printf("Than 5");
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 10;
    if (a > 5)
        printf("Greater");
        printf("Than 5");
    return 0;
}`,answer:{directAnswer:'Logical bug: Without curly braces `{}`, only the single statement `printf("Greater");` belongs to the `if` body. `printf("Than 5");` is outside the `if` and will ALWAYS execute regardless of the condition.',identifiedBug:"Missing curly braces `{}` around multi-statement conditional block.",whyItHappens:"C does not use Python-style significant whitespace or indentation. Without braces, an `if` statement binds exclusively to the single statement immediately following it.",codeExample:`#include <stdio.h>
int main() {
    int a = 10;
    // Corrected: Enclosed both statements in braces
    if (a > 5) {
        printf("Greater");
        printf("Than 5");
    }
    return 0;
}`,expectedOutput:"GreaterThan 5",interviewTip:"Always use curly braces `{}` even for single-line `if` statements to eliminate subtle bugs like Apple's famous 'goto fail' SSL vulnerability."}},{id:185,pdfId:"Q184",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Braces",subtopic:"Unbalanced Braces",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 3; i++) {
        printf("%d ", i);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 3; i++) {
        printf("%d ", i);
    return 0;
}`,answer:{directAnswer:"Syntax compilation error: Unbalanced braces. The `for` loop opens an opening brace `{` that is never closed with `}`, causing the compiler to hit premature end-of-file.",identifiedBug:"Missing closing curly brace `}` for the `for` loop.",whyItHappens:"Every opening brace `{` in C must have a matching closing brace `}`. Here, `main()` has an opening brace and `for` has an opening brace, but only one closing brace appears.",codeExample:`#include <stdio.h>
int main() {
    int i;
    for (i = 0; i < 3; i++) {
        printf("%d ", i);
    } // Corrected: Added closing brace for loop
    return 0;
}`,expectedOutput:"0 1 2 ",interviewTip:"Modern IDEs highlight bracket pairs, but in paper coding interviews, always count your opening and closing braces."}},{id:186,pdfId:"Q185",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Pointers",subtopic:"Uninitialized Pointer",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int *p;
    *p = 10;
    printf("%d", *p);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int *p;
    *p = 10;
    printf("%d", *p);
    return 0;
}`,answer:{directAnswer:"Critical runtime error (Segmentation Fault): Dereferencing an uninitialized wild pointer. `p` holds random garbage memory; writing `*p = 10` corrupts arbitrary memory.",identifiedBug:"Dereference of uninitialized pointer (`wild pointer`).",whyItHappens:"Local pointer variable `int *p` is allocated on the stack with whatever garbage bits were left in that stack frame. Attempting to write through `*p` writes to an illegal memory location, triggering an OS memory protection fault (`SIGSEGV`).",codeExample:`#include <stdio.h>
int main() {
    int val;
    int *p = &val; // Corrected: Point to a valid memory location
    *p = 10;
    printf("%d", *p);
    return 0;
}`,expectedOutput:"10",interviewTip:"Never dereference a pointer before initializing it to a valid variable address (`&var`) or dynamic memory (`malloc`)."}},{id:187,pdfId:"Q186",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Pointers",subtopic:"Wrong Dereference",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int a = 10;
    int *p;
    p = a;
    printf("%d", *p);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 10;
    int *p;
    p = a;
    printf("%d", *p);
    return 0;
}`,answer:{directAnswer:"Compilation error: `p = a` assigns an integer value (10) directly to a pointer without the address-of operator `&`. At runtime, `*p` attempts to dereference memory address `0x0000000A`, causing a crash.",identifiedBug:"Assigning variable value instead of address: `p = a` instead of `p = &a`.",whyItHappens:"Pointers require memory addresses. Writing `p = a` treats the integer value 10 as an absolute memory address in RAM, which belongs to protected kernel space.",codeExample:`#include <stdio.h>
int main() {
    int a = 10;
    int *p;
    p = &a; // Corrected: Use address-of operator &
    printf("%d", *p);
    return 0;
}`,expectedOutput:"10",interviewTip:"Pointers store addresses (`p = &a`), while dereferenced pointers access values (`*p = a`)."}},{id:188,pdfId:"Q187",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Arrays",subtopic:"Array Index Out of Bounds",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int i;
    for (i = 0; i <= 5; i++) {
        printf("%d ", arr[i]);
    }
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int i;
    for (i = 0; i <= 5; i++) {
        printf("%d ", arr[i]);
    }
    return 0;
}`,answer:{directAnswer:"Off-by-one bug: `i <= 5` accesses `arr[5]`, which is outside the bounds of array `arr[5]` (valid indices are 0 to 4), reading unallocated garbage memory.",identifiedBug:"Array index out of bounds (`arr[5]`).",whyItHappens:"In C, arrays are 0-indexed. An array of size 5 has valid elements `arr[0]` through `arr[4]`. C does not perform runtime bounds checking, so `arr[5]` accesses adjacent memory on the stack (undefined behavior).",codeExample:`#include <stdio.h>
int main() {
    int arr[5] = {1, 2, 3, 4, 5};
    int i;
    // Corrected: Use i < 5 instead of i <= 5
    for (i = 0; i < 5; i++) {
        printf("%d ", arr[i]);
    }
    return 0;
}`,expectedOutput:"1 2 3 4 5 ",interviewTip:"Classic off-by-one fencepost error: always use `i < SIZE` when iterating over 0-indexed arrays."}},{id:189,pdfId:"Q188",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Arrays",subtopic:"Wrong Array Initialization",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int arr[5];
    arr = {1, 2, 3, 4, 5};
    printf("%d", arr[0]);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int arr[5];
    arr = {1, 2, 3, 4, 5};
    printf("%d", arr[0]);
    return 0;
}`,answer:{directAnswer:"Compilation error: An array cannot be assigned using brace initialization `{ ... }` after its declaration. In C, array names are constant pointers (non-modifiable lvalues).",identifiedBug:"Illegal assignment to array type: `arr = {1, 2, 3, 4, 5};`.",whyItHappens:"Initializer lists `{ ... }` are valid only at the point of declaration. Once declared, an array's identifier is a non-assignable constant pointer representing its base address.",codeExample:`#include <stdio.h>
int main() {
    // Corrected: Initialize at declaration
    int arr[5] = {1, 2, 3, 4, 5};
    printf("%d", arr[0]);
    return 0;
}`,expectedOutput:"1",interviewTip:"You cannot assign one array directly to another (`arr1 = arr2` is illegal). You must copy elements using a loop or `memcpy()`."}},{id:190,pdfId:"Q189",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Strings",subtopic:"Buffer Overflow",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
#include <string.h>
int main() {
    char str[5];
    strcpy(str, "Placement");
    printf("%s", str);
    return 0;
}`,givenCode:`#include <stdio.h>
#include <string.h>
int main() {
    char str[5];
    strcpy(str, "Placement");
    printf("%s", str);
    return 0;
}`,answer:{directAnswer:"Buffer overflow: \"Placement\" requires 10 bytes (9 characters + 1 null terminator `'\\0'`), but buffer `str` is allocated only 5 bytes, corrupting adjacent stack memory.",identifiedBug:"Buffer overflow caused by `strcpy` into an undersized buffer.",whyItHappens:"`strcpy()` blindly copies bytes until it encounters `'\\0'`. Writing 10 bytes into a 5-byte stack buffer overwrites adjacent variables or stack frame return addresses.",codeExample:`#include <stdio.h>
#include <string.h>
int main() {
    // Corrected: Allocate at least 10 bytes for "Placement" + '\\0'
    char str[15];
    strcpy(str, "Placement");
    printf("%s", str);
    return 0;
}`,expectedOutput:"Placement",interviewTip:"Always allocate at least `strlen(source) + 1` bytes for the destination string buffer."}},{id:191,pdfId:"Q190",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Strings",subtopic:"Missing String Header",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    char str1[20] = "Hello";
    char str2[] = "World";
    strcat(str1, str2);
    printf("%s", str1);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    char str1[20] = "Hello";
    char str2[] = "World";
    strcat(str1, str2);
    printf("%s", str1);
    return 0;
}`,answer:{directAnswer:"Compiler warning/error: Function `strcat` is used without including `<string.h>`, leading to an implicit function declaration error.",identifiedBug:"Missing `#include <string.h>` header file.",whyItHappens:"`strcat()` is declared in the standard library header `<string.h>`. In C99 and modern C standards, using standard library functions without including their prototype header is disallowed.",codeExample:`#include <stdio.h>
#include <string.h> // Corrected: Included header for strcat

int main() {
    char str1[20] = "Hello";
    char str2[] = "World";
    strcat(str1, str2);
    printf("%s", str1);
    return 0;
}`,expectedOutput:"HelloWorld",interviewTip:"Always include `<string.h>` for string manipulation functions (`strlen`, `strcpy`, `strcat`, `strcmp`)."}},{id:192,pdfId:"Q191",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Functions",subtopic:"Missing Return Statement",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int square(int n) {
    int result = n * n;
}
int main() {
    printf("%d", square(5));
    return 0;
}`,givenCode:`#include <stdio.h>
int square(int n) {
    int result = n * n;
}
int main() {
    printf("%d", square(5));
    return 0;
}`,answer:{directAnswer:"Missing return statement: `square` is declared with return type `int`, but does not return any value, returning garbage register data to `main`.",identifiedBug:"Non-void function lacks a `return` statement.",whyItHappens:"When a non-void function reaches the end of its block without a `return` statement, the caller reads whatever value happens to be in the CPU return register (`EAX` / `RAX`), which is undefined garbage.",codeExample:`#include <stdio.h>
int square(int n) {
    int result = n * n;
    return result; // Corrected: Return the calculated value
}
int main() {
    printf("%d", square(5));
    return 0;
}`,expectedOutput:"25",interviewTip:"Enabling compiler flag `-Wall` immediately warns: 'control reaches end of non-void function'."}},{id:193,pdfId:"Q192",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Functions",subtopic:"Function Prototype Mismatch",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int add(int a, int b);
int main() {
    printf("%d", add(5, 10, 15));
    return 0;
}
int add(int a, int b) {
    return a + b;
}`,givenCode:`#include <stdio.h>
int add(int a, int b);
int main() {
    printf("%d", add(5, 10, 15));
    return 0;
}
int add(int a, int b) {
    return a + b;
}`,answer:{directAnswer:"Compilation error: Function prototype `int add(int a, int b)` accepts exactly 2 arguments, but `add(5, 10, 15)` passes 3 arguments.",identifiedBug:"Argument count mismatch: Passed 3 arguments to a 2-parameter function.",whyItHappens:"The compiler uses the prototype declaration to enforce type and argument quantity checking. The third argument 15 violates the function signature.",codeExample:`#include <stdio.h>
int add(int a, int b);
int main() {
    // Corrected: Pass exactly 2 arguments matching prototype
    printf("%d", add(5, 10));
    return 0;
}
int add(int a, int b) {
    return a + b;
}`,expectedOutput:"15",interviewTip:"This highlights why prototypes are critical: they allow the compiler to detect mismatched argument counts before linking."}},{id:194,pdfId:"Q193",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Recursion",subtopic:"Missing Base Case",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int factorial(int n) {
    return n * factorial(n - 1);
}
int main() {
    printf("%d", factorial(5));
    return 0;
}`,givenCode:`#include <stdio.h>
int factorial(int n) {
    return n * factorial(n - 1);
}
int main() {
    printf("%d", factorial(5));
    return 0;
}`,answer:{directAnswer:"Runtime crash (Stack Overflow): The recursive function `factorial` lacks a base case, continuing to call itself with negative numbers indefinitely (5, 4, 3, 2, 1, 0, -1, -2...).",identifiedBug:"Missing Base Case in recursive function.",whyItHappens:"Every recursive call allocates a stack frame. Without a terminating condition like `if (n <= 1) return 1;`, calls continue until stack memory is exhausted, causing a segmentation fault.",codeExample:`#include <stdio.h>
int factorial(int n) {
    // Corrected: Added base case
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}
int main() {
    printf("%d", factorial(5));
    return 0;
}`,expectedOutput:"120",interviewTip:"Always write and verify the Base Case first before writing recursive logic."}},{id:195,pdfId:"Q194",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Recursion",subtopic:"Incorrect Recursive Call",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int sum(int n) {
    if (n == 0)
        return 0;
    return n + sum(n);
}
int main() {
    printf("%d", sum(5));
    return 0;
}`,givenCode:`#include <stdio.h>
int sum(int n) {
    if (n == 0)
        return 0;
    return n + sum(n);
}
int main() {
    printf("%d", sum(5));
    return 0;
}`,answer:{directAnswer:"Runtime crash (Stack Overflow): The recursive call passes `n` instead of `n - 1`, calling `sum(5)` with parameter 5 forever without converging to the base case `n == 0`.",identifiedBug:"Recursive call does not progress toward base case: `sum(n)` instead of `sum(n - 1)`.",whyItHappens:"For recursion to terminate, each recursive invocation must move closer to the base case. Calling `sum(n)` creates an infinite recursion loop.",codeExample:`#include <stdio.h>
int sum(int n) {
    if (n == 0)
        return 0;
    // Corrected: Decrement n toward base case
    return n + sum(n - 1);
}
int main() {
    printf("%d", sum(5));
    return 0;
}`,expectedOutput:"15",interviewTip:"Recursive step must strictly reduce the problem size: n → n - 1."}},{id:196,pdfId:"Q195",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"malloc()",subtopic:"Missing Header for malloc",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int *p = malloc(5 * sizeof(int));
    p[0] = 10;
    printf("%d", p[0]);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int *p = malloc(5 * sizeof(int));
    p[0] = 10;
    printf("%d", p[0]);
    return 0;
}`,answer:{directAnswer:"Compilation warning/error: `malloc` is used without including `<stdlib.h>`. In addition, dynamically allocated memory is never released with `free(p)`.",identifiedBug:"Missing `#include <stdlib.h>` header for `malloc()`.",whyItHappens:"`malloc` is declared in `<stdlib.h>`. Without it, older C compilers assume `int malloc()` (which truncates 64-bit pointers to 32-bit integers, causing crashes on 64-bit systems), while modern compilers produce an error.",codeExample:`#include <stdio.h>
#include <stdlib.h> // Corrected: Included stdlib.h

int main() {
    int *p = (int *)malloc(5 * sizeof(int));
    if (p == NULL) return 1; // Good practice: check NULL
    p[0] = 10;
    printf("%d", p[0]);
    free(p); // Good practice: free heap memory
    return 0;
}`,expectedOutput:"10",interviewTip:"Always include `<stdlib.h>` when using `malloc`, `calloc`, `realloc`, or `free`."}},{id:197,pdfId:"Q196",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"malloc()",subtopic:"Not Freeing Memory / NULL Check",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)malloc(5 * sizeof(int));
    p[10] = 100;
    printf("%d", p[10]);
    return 0;
}`,givenCode:`#include <stdio.h>
#include <stdlib.h>
int main() {
    int *p = (int *)malloc(5 * sizeof(int));
    p[10] = 100;
    printf("%d", p[10]);
    return 0;
}`,answer:{directAnswer:"Three bugs: 1. Heap buffer overflow (`p[10]` writes outside the 5-element allocation). 2. Missing `NULL` check after `malloc`. 3. Missing `free(p)` causing memory leak.",identifiedBug:"Buffer overflow on heap (`p[10]` on a 5-element array), missing NULL check, and missing `free()`.",whyItHappens:"`malloc(5 * sizeof(int))` allocates space for indices 0 to 4. Writing to `p[10]` corrupts heap metadata (heap corruption crash).",codeExample:`#include <stdio.h>
#include <stdlib.h>

int main() {
    // Corrected: Allocate 11 elements to safely access index 10
    int *p = (int *)malloc(11 * sizeof(int));
    if (p == NULL) {
        printf("Memory allocation failed\\n");
        return 1;
    }
    p[10] = 100;
    printf("%d", p[10]);
    free(p); // Freed memory
    return 0;
}`,expectedOutput:"100",interviewTip:"Corrupting heap boundaries leads to crashes when subsequent calls to `malloc` or `free` run."}},{id:198,pdfId:"Q197",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"scanf()",subtopic:"Missing Address Operator",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int a;
    printf("Enter a number: ");
    scanf("%d", a);
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a;
    printf("Enter a number: ");
    scanf("%d", a);
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:'Runtime crash (Segmentation Fault): `scanf("%d", a)` passes uninitialized value of `a` instead of its address `&a`.',identifiedBug:"Missing address-of operator `&` in `scanf`.",whyItHappens:"`scanf` requires a memory address to write the parsed input. Passing `a` (which contains uninitialized garbage) causes `scanf` to write to an invalid memory location.",codeExample:`#include <stdio.h>
int main() {
    int a;
    printf("Enter a number: ");
    scanf("%d", &a); // Corrected: Passed &a
    printf("%d", a);
    return 0;
}`,expectedOutput:`// Sample Run (Input: 42)
Enter a number: 42`,interviewTip:'Only array/string identifiers do not require `&` in `scanf` (e.g. `scanf("%s", str)`) because array names decay to addresses automatically.'}},{id:199,pdfId:"Q198",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"printf()",subtopic:"Format Specifier Mismatch",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    float a = 10.5;
    printf("%d", a);
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    float a = 10.5;
    printf("%d", a);
    return 0;
}`,answer:{directAnswer:"Undefined behavior / garbage output: `%d` expects an integer, but `a` is a `float` (promoted to 64-bit IEEE 754 `double`). Printing with `%d` misinterprets floating-point bit layout.",identifiedBug:"Format specifier mismatch: `%d` used for floating-point variable.",whyItHappens:"`printf` relies entirely on the format string to interpret argument bytes pushed onto the stack or registers. Floating point values are passed in XMM/floating-point registers, whereas `%d` reads from general-purpose registers (`ESI`/`EDX`), producing 0 or garbage.",codeExample:`#include <stdio.h>
int main() {
    float a = 10.5;
    // Corrected: Use %f for float (or cast explicitly)
    printf("%.1f", a);
    return 0;
}`,expectedOutput:"10.5",interviewTip:"Always match types: `%d` for `int`, `%f` for `float`/`double`, `%c` for `char`, `%s` for string, `%p` for pointer."}},{id:200,pdfId:"Q199",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Bitwise Operators",subtopic:"Confusing && with &",difficulty:"Medium",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
int main() {
    int a = 6, b = 3;
    if (a & b)
        printf("True");
    else
        printf("False");
    return 0;
}`,givenCode:`#include <stdio.h>
int main() {
    int a = 6, b = 3;
    if (a & b)
        printf("True");
    else
        printf("False");
    return 0;
}`,answer:{directAnswer:"Logical bug: The programmer likely intended logical AND (`&&`) to check if both `a` and `b` are non-zero (`True`), but used bitwise AND (`&`). Since `6` (`110` in binary) and `3` (`011` in binary) share bit 1 (`010 = 2 ≠ 0`), it coincidentally evaluates to True, but will fail for cases like `4 & 3 == 0`.",identifiedBug:"Confusing bitwise AND `&` with logical AND `&&`.",whyItHappens:"`&&` checks boolean truth of two operands, while `&` performs bit-by-bit masking. If `a = 4` (`100` in binary) and `b = 3` (`011` in binary), both are positive (true), yet `4 & 3` evaluates to `0` (false)!",codeExample:`#include <stdio.h>
int main() {
    int a = 6, b = 3;
    // Corrected: Use logical AND && for boolean condition
    if (a && b)
        printf("True");
    else
        printf("False");
    return 0;
}`,expectedOutput:"True",interviewTip:"Always use `&&` for condition checking and reserve `&` strictly for bit manipulation and masking."}},{id:201,pdfId:"Q200",sectionId:5,sectionName:"Section 5: Debugging Questions",topic:"Structures",subtopic:"Wrong Member Access Operator",difficulty:"Basic",type:"Debugging",question:`Identify the error(s), correct the code, and explain why the error occurs:

#include <stdio.h>
struct Student {
    int roll;
    char name[20];
};
int main() {
    struct Student s;
    s->roll = 1;
    printf("%d", s.roll);
    return 0;
}`,givenCode:`#include <stdio.h>
struct Student {
    int roll;
    char name[20];
};
int main() {
    struct Student s;
    s->roll = 1;
    printf("%d", s.roll);
    return 0;
}`,answer:{directAnswer:"Compilation error: `s` is a concrete structure variable, not a pointer. The arrow operator `->` is used exclusively with pointers to structures. For regular structure variables, use the dot operator `.`: `s.roll = 1;`.",identifiedBug:"Using arrow operator `->` instead of dot operator `.` on a non-pointer structure.",whyItHappens:'The operator `->` is syntactic sugar for `(*ptr).member`. Applying `->` to a non-pointer variable `s` triggers a compiler error: \'invalid type argument of "->" (have "struct Student")\'.',codeExample:`#include <stdio.h>
struct Student {
    int roll;
    char name[20];
};
int main() {
    struct Student s;
    s.roll = 1; // Corrected: Use dot operator .
    printf("%d", s.roll);
    return 0;
}`,expectedOutput:"1",interviewTip:"Rule: If it's a variable or object, use `.` (dot). If it's an address or pointer, use `->` (arrow)."}}];/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=(...e)=>e.filter((t,n,i)=>!!t&&t.trim()!==""&&i.indexOf(t)===n).join(" ").trim();/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Eh=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kh=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,n,i)=>i?i.toUpperCase():n.toLowerCase());/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gc=e=>{const t=kh(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Ql={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dh=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},jh=_.createContext({}),zh=()=>_.useContext(jh),Mh=_.forwardRef(({color:e,size:t,strokeWidth:n,absoluteStrokeWidth:i,className:a="",children:r,iconNode:l,...s},d)=>{const{size:h=24,strokeWidth:b=2,absoluteStrokeWidth:g=!1,color:f="currentColor",className:y=""}=zh()??{},C=i??g?Number(n??b)*24/Number(t??h):n??b;return _.createElement("svg",{ref:d,...Ql,width:t??h??Ql.width,height:t??h??Ql.height,stroke:e??f,strokeWidth:C,className:Ap("lucide",y,a),...!r&&!Dh(s)&&{"aria-hidden":"true"},...s},[...l.map(([T,A])=>_.createElement(T,A)),...Array.isArray(r)?r:[r]])});/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $=(e,t)=>{const n=_.forwardRef(({className:i,...a},r)=>_.createElement(Mh,{ref:r,iconNode:t,className:Ap(`lucide-${Eh(gc(e))}`,`lucide-${e}`,i),...a}));return n.displayName=gc(e),n};/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rh=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],_h=$("award",Rh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lh=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"m16 12 2 2 4-4",key:"mdajum"}],["path",{d:"M22 6V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2h4.001A2 2 0 0022 17v-1.344",key:"144kbk"}]],Bh=$("book-open-check",Lh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]],Qh=$("book-open",qh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ih=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]],$r=$("bookmark",Ih);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Uh=$("check",Hh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Yh=$("chevron-down",Gh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],Xh=$("chevron-left",Vh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ph=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Tp=$("chevron-right",Ph);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zh=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],el=$("circle-check",Zh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fh=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Kh=$("circle-question-mark",Fh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jh=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Wh=$("copy",Jh);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],Np=$("eye-off",$h);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eg=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],Bs=$("eye",eg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tg=[["path",{d:"M4 12.15V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.706.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2h-3.35",key:"1wthlu"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"m5 16-3 3 3 3",key:"331omg"}],["path",{d:"m9 22 3-3-3-3",key:"lsp7cz"}]],yc=$("file-code-corner",tg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ng=[["line",{x1:"4",x2:"20",y1:"9",y2:"9",key:"4lhtct"}],["line",{x1:"4",x2:"20",y1:"15",y2:"15",key:"vyu0kd"}],["line",{x1:"10",x2:"8",y1:"3",y2:"21",key:"1ggp8o"}],["line",{x1:"16",x2:"14",y1:"3",y2:"21",key:"weycgp"}]],ig=$("hash",ng);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ag=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],Na=$("layers",ag);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rg=[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]],lg=$("layout-grid",rg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sg=[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]],og=$("lightbulb",sg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ug=[["path",{d:"M13 5h8",key:"a7qcls"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"m3 17 2 2 4-4",key:"1jhpwq"}],["path",{d:"m3 7 2 2 4-4",key:"1obspn"}]],cg=$("list-checks",ug);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dg=[["path",{d:"M4 5h16",key:"1tepv9"}],["path",{d:"M4 12h16",key:"1lakjw"}],["path",{d:"M4 19h16",key:"1djgab"}]],Cp=$("menu",dg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fg=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401",key:"kfwtm"}]],pg=$("moon",fg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mg=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],hg=$("search",mg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gg=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],yg=$("sparkles",gg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bg=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],vg=$("sun",bg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xg=[["path",{d:"M12 3v18",key:"108xh3"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}]],bc=$("table",xg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wg=[["path",{d:"M12 19h8",key:"baeox8"}],["path",{d:"m4 17 6-6-6-6",key:"1yngyt"}]],Sg=$("terminal",wg);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ag=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],Tg=$("triangle-alert",Ag);/**
 * @license lucide-react v1.39.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ng=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Op=$("x",Ng),Cg="/Cprogramming/assets/logo-A9H9wdxI.png",Og=({searchQuery:e,onSearchChange:t,totalQuestions:n,totalSections:i,totalTopics:a,onToggleMobileMenu:r,themeMode:l,onToggleThemeMode:s})=>o.jsxs("header",{className:"bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 transition-colors",children:[o.jsx("div",{className:"h-1.5 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600"}),o.jsxs("div",{className:"w-full px-3 sm:px-4 py-3",children:[o.jsxs("div",{className:"flex items-center justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-3 min-w-0",children:[o.jsx("button",{onClick:r,className:"lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 shrink-0","aria-label":"Open navigation menu",children:o.jsx(Cp,{className:"w-5 h-5"})}),o.jsx("img",{src:Cg,alt:"C Programming Logo",className:"w-10 h-10 sm:w-11 sm:h-11 rounded-xl object-cover border border-slate-200 dark:border-slate-700 shadow-sm shrink-0"}),o.jsxs("div",{className:"min-w-0",children:[o.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[o.jsx("h1",{className:"text-lg sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight truncate",children:"C Programming Interview Questions"}),o.jsx("span",{className:"hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 shrink-0",children:"Campus Placement Bank"})]}),o.jsxs("p",{className:"text-xs sm:text-sm font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-1.5",children:[o.jsx("span",{children:"Learn."}),o.jsx("span",{className:"text-slate-300 dark:text-slate-700",children:"•"}),o.jsx("span",{children:"Revise."}),o.jsx("span",{className:"text-slate-300 dark:text-slate-700",children:"•"}),o.jsx("span",{children:"Prepare."})]})]})]}),o.jsx("button",{onClick:s,className:"px-3 py-2 rounded-xl text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5 text-xs font-bold shrink-0",title:l==="dark"?"Switch to Light Mode":"Switch to Dark Mode","aria-label":"Toggle theme mode",children:l==="dark"?o.jsxs(o.Fragment,{children:[o.jsx(vg,{className:"w-4 h-4 text-amber-400 fill-amber-400"}),o.jsx("span",{className:"hidden sm:inline",children:"Light"})]}):o.jsxs(o.Fragment,{children:[o.jsx(pg,{className:"w-4 h-4 text-slate-700"}),o.jsx("span",{className:"hidden sm:inline",children:"Dark"})]})})]}),o.jsxs("div",{className:"mt-2.5 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-2.5 text-xs text-slate-600 dark:text-slate-400",children:[o.jsx("p",{className:"text-slate-600 dark:text-slate-400",children:"Complete C programming interview questions and easy-to-understand answers for quick revision and interview preparation."}),o.jsxs("div",{className:"flex items-center flex-wrap gap-2 text-xs font-medium shrink-0",children:[o.jsxs("span",{className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700",children:[o.jsx(_h,{className:"w-3.5 h-3.5 text-blue-600 dark:text-blue-400"}),o.jsx("strong",{className:"font-bold text-slate-900 dark:text-white",children:n})," Questions"]}),o.jsxs("span",{className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700",children:[o.jsx(Na,{className:"w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400"}),o.jsx("strong",{className:"font-bold text-slate-900 dark:text-white",children:i})," Sections"]}),o.jsxs("span",{className:"inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700",children:[o.jsx(Qh,{className:"w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400"}),o.jsx("strong",{className:"font-bold text-slate-900 dark:text-white",children:a})," Topics"]})]})]}),o.jsxs("div",{className:"mt-2.5 relative",children:[o.jsx(hg,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500"}),o.jsx("input",{type:"text",value:e,onChange:d=>t(d.target.value),placeholder:"Search questions by keyword, topic, code, or question text (e.g. pointer, malloc, palindrome)...",className:"w-full pl-10 pr-10 py-2 text-sm bg-slate-50 dark:bg-slate-800/80 hover:bg-white dark:hover:bg-slate-800 focus:bg-white dark:focus:bg-slate-800 border border-slate-300 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-900/50 transition-all text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"}),e&&o.jsx("button",{onClick:()=>t(""),className:"absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700","aria-label":"Clear search",children:o.jsx(Op,{className:"w-4 h-4"})})]})]})]}),Eg=({questions:e,sections:t,currentQuestionId:n,onSelectQuestion:i,masteredIds:a,bookmarkedIds:r,selectedSectionId:l,onSelectSection:s})=>{const d=_.useRef(null);_.useEffect(()=>{d.current&&d.current.scrollIntoView({behavior:"smooth",block:"nearest"})},[n]);const h=ii.useMemo(()=>{const b=new Map;return t.forEach(g=>b.set(g.id,[])),e.forEach(g=>{const f=b.get(g.sectionId)||[];f.push(g),b.set(g.sectionId,f)}),b},[e,t]);return o.jsxs("aside",{className:"w-80 shrink-0 hidden lg:block bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs h-[calc(100vh-118px)] sticky top-[104px] overflow-y-auto",children:[o.jsxs("div",{className:"p-3.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 sticky top-0 z-10 flex items-center justify-between",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-slate-800 dark:text-slate-200 font-bold text-xs uppercase tracking-wider",children:[o.jsx(Na,{className:"w-4 h-4 text-blue-600 dark:text-blue-400"}),o.jsx("span",{children:"Sections & Questions"})]}),o.jsxs("span",{className:"text-[11px] font-mono font-semibold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/80 px-2 py-0.5 rounded-full border border-blue-100 dark:border-blue-900",children:[e.length," Qs"]})]}),o.jsx("div",{className:"p-2 space-y-4 bg-white dark:bg-slate-900 min-h-[calc(100%-49px)]",children:e.length===0?o.jsx("div",{className:"p-8 text-center text-xs text-slate-400 dark:text-slate-500",children:"No questions match your current filters."}):t.map(b=>{const g=h.get(b.id)||[];return l!==null&&l!==b.id||g.length===0?null:o.jsxs("div",{className:"space-y-1",children:[o.jsxs("button",{onClick:()=>s(l===b.id?null:b.id),className:"w-full text-left px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors flex items-center justify-between group",children:[o.jsxs("span",{className:"text-[11px] font-extrabold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5",children:[o.jsx("span",{className:"w-2 h-2 rounded-full inline-block",style:{backgroundColor:b.color}}),o.jsxs("span",{children:["Section ",b.id,": ",b.shortTitle]})]}),o.jsx("span",{className:"text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700",children:g.length})]}),o.jsx("div",{className:"space-y-1 pl-1",children:g.map(f=>{const y=f.id===n,C=a.has(f.id),T=r.has(f.id);return o.jsxs("button",{ref:y?d:null,onClick:()=>i(f.id),className:`w-full text-left p-2 rounded-xl text-xs transition-all duration-150 flex items-start gap-2 group ${y?"bg-blue-50 dark:bg-blue-950/90 border border-blue-300 dark:border-blue-700 text-blue-950 dark:text-blue-100 font-semibold shadow-xs":"hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300 border border-transparent"}`,children:[o.jsxs("span",{className:`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${y?"bg-blue-600 text-white":C?"bg-emerald-100 dark:bg-emerald-950/90 text-emerald-800 dark:text-emerald-300":"bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-700"}`,children:["Q",String(f.id).padStart(2,"0")]}),o.jsxs("div",{className:"flex-1 min-w-0",children:[o.jsxs("div",{className:"flex items-center gap-1 mb-0.5",children:[o.jsx("span",{className:"text-[10px] text-slate-400 dark:text-slate-500 truncate",children:f.topic}),C&&o.jsx(el,{className:"w-3 h-3 text-emerald-500 shrink-0"}),T&&o.jsx($r,{className:"w-3 h-3 text-amber-500 fill-amber-500 shrink-0"})]}),o.jsx("p",{className:`line-clamp-2 leading-tight text-[11px] ${y?"text-blue-950 dark:text-blue-100 font-bold":"text-slate-700 dark:text-slate-300"}`,children:f.question.split(`

`)[0]})]}),o.jsx(Tp,{className:`w-3.5 h-3.5 shrink-0 transition-transform mt-0.5 ${y?"text-blue-600 dark:text-blue-400 translate-x-0.5":"text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100"}`})]},f.id)})})]},b.id)})})]})},kg=({isOpen:e,onClose:t,questions:n,sections:i,currentQuestionId:a,onSelectQuestion:r,masteredIds:l,bookmarkedIds:s,selectedSectionId:d,onSelectSection:h})=>{_.useEffect(()=>{const g=f=>{f.key==="Escape"&&t()};return e&&(window.addEventListener("keydown",g),document.body.style.overflow="hidden"),()=>{window.removeEventListener("keydown",g),document.body.style.overflow=""}},[e,t]);const b=ii.useMemo(()=>{const g=new Map;return i.forEach(f=>g.set(f.id,[])),n.forEach(f=>{const y=g.get(f.sectionId)||[];y.push(f),g.set(f.sectionId,y)}),g},[n,i]);return e?o.jsxs("div",{className:"fixed inset-0 z-50 lg:hidden",children:[o.jsx("div",{className:"fixed inset-0 bg-slate-900/50 dark:bg-slate-950/80 backdrop-blur-xs transition-opacity",onClick:t}),o.jsxs("div",{className:"fixed inset-y-0 left-0 max-w-xs w-full bg-white dark:bg-slate-900 shadow-2xl z-50 flex flex-col transition-colors",children:[o.jsxs("div",{className:"p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/80",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx(Na,{className:"w-5 h-5 text-blue-600 dark:text-blue-400"}),o.jsxs("div",{children:[o.jsx("h2",{className:"text-sm font-bold text-slate-900 dark:text-white",children:"Sections & Questions"}),o.jsxs("p",{className:"text-xs text-slate-500 dark:text-slate-400 font-mono",children:[n.length," questions"]})]})]}),o.jsx("button",{onClick:t,className:"p-1.5 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors","aria-label":"Close navigation",children:o.jsx(Op,{className:"w-5 h-5"})})]}),o.jsx("div",{className:"flex-1 overflow-y-auto p-3 space-y-4",children:i.map(g=>{const f=b.get(g.id)||[];return d!==null&&d!==g.id||f.length===0?null:o.jsxs("div",{className:"space-y-1.5",children:[o.jsxs("button",{onClick:()=>h(d===g.id?null:g.id),className:"w-full text-left px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-between",children:[o.jsxs("span",{className:"text-xs font-extrabold uppercase text-slate-800 dark:text-slate-200 flex items-center gap-1.5",children:[o.jsx("span",{className:"w-2 h-2 rounded-full inline-block",style:{backgroundColor:g.color}}),"Section ",g.id,": ",g.shortTitle]}),o.jsx("span",{className:"text-[10px] font-mono font-bold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded border border-slate-200 dark:border-slate-700",children:f.length})]}),o.jsx("div",{className:"space-y-1 pl-1",children:f.map(y=>{const C=y.id===a,T=l.has(y.id),A=s.has(y.id);return o.jsxs("button",{onClick:()=>{r(y.id),t()},className:`w-full text-left p-2 rounded-xl text-xs transition-colors flex items-start gap-2 ${C?"bg-blue-50 dark:bg-blue-950/90 border border-blue-300 dark:border-blue-700 text-blue-950 dark:text-blue-100 font-semibold":"hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300"}`,children:[o.jsxs("span",{className:`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 ${C?"bg-blue-600 text-white":T?"bg-emerald-100 dark:bg-emerald-950/90 text-emerald-800 dark:text-emerald-300":"bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400"}`,children:["Q",String(y.id).padStart(2,"0")]}),o.jsxs("div",{className:"flex-1 min-w-0",children:[o.jsxs("div",{className:"flex items-center gap-1 mb-0.5",children:[o.jsx("span",{className:"text-[10px] text-slate-400 dark:text-slate-500 truncate",children:y.topic}),T&&o.jsx(el,{className:"w-3 h-3 text-emerald-500 shrink-0"}),A&&o.jsx($r,{className:"w-3 h-3 text-amber-500 fill-amber-500 shrink-0"})]}),o.jsx("p",{className:"line-clamp-2 leading-tight text-[11px]",children:y.question.split(`

`)[0]})]})]},y.id)})})]},g.id)})})]})]}):null},Dg=({sections:e,selectedSectionId:t,onSelectSection:n,topics:i,selectedTopic:a,onSelectTopic:r,selectedDifficulty:l,onSelectDifficulty:s,viewMode:d,onViewModeChange:h,filteredCount:b,filterStatus:g,onFilterStatusChange:f,totalQuestions:y,masteredCount:C,bookmarkedCount:T,practiceMode:A,onTogglePracticeMode:m,onToggleMobileMenu:u})=>o.jsx("div",{className:"bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800 px-3 sm:px-4 py-2.5 sticky top-0 z-20 shadow-xs transition-colors",children:o.jsxs("div",{className:"w-full flex flex-col gap-2",children:[o.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-2",children:[o.jsxs("div",{className:"flex items-center gap-1.5 overflow-x-auto pb-0.5 max-w-full flex-1 min-w-0 scrollbar-none",children:[o.jsx("button",{onClick:u,className:"lg:hidden p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:text-blue-600 shrink-0","aria-label":"Open questions list",title:"Open questions list",children:o.jsx(Cp,{className:"w-4 h-4"})}),o.jsxs("span",{className:"text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 hidden sm:flex items-center gap-1 mr-1 shrink-0",children:[o.jsx(Na,{className:"w-3.5 h-3.5 text-blue-600 dark:text-blue-400"}),"Sections:"]}),o.jsxs("button",{onClick:()=>n(null),className:`px-2.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-all shrink-0 ${t===null?"bg-blue-600 text-white shadow-xs":"bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"}`,children:["All (",y,")"]}),e.map(c=>{const p=t===c.id;return o.jsxs("button",{onClick:()=>n(c.id),className:`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 shrink-0 ${p?"bg-blue-600 text-white shadow-xs":"bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"}`,children:[o.jsxs("span",{className:"font-bold",children:["Sec ",c.id,":"]}),o.jsx("span",{children:c.shortTitle}),o.jsx("span",{className:`px-1.5 py-0.2 rounded-full text-[10px] font-mono ${p?"bg-blue-700 text-white":"bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300"}`,children:c.count})]},c.id)})]}),o.jsxs("div",{className:"flex items-center gap-2 shrink-0",children:[o.jsxs("button",{onClick:m,className:`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all ${A?"bg-indigo-600 text-white border-indigo-600 shadow-xs":"bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700"}`,title:"Hide answers by default to test yourself",children:[A?o.jsx(Np,{className:"w-3.5 h-3.5"}):o.jsx(Bs,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:A?"Practice: ON":"Practice"})]}),o.jsxs("div",{className:"flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700",children:[o.jsxs("button",{onClick:()=>h("study"),className:`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${d==="study"?"bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-xs":"text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,children:[o.jsx(Bh,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Study Card"})]}),o.jsxs("button",{onClick:()=>h("browse"),className:`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${d==="browse"?"bg-white dark:bg-slate-700 text-blue-700 dark:text-blue-300 shadow-xs":"text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"}`,children:[o.jsx(lg,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Browse All"})]})]})]})]}),o.jsxs("div",{className:"flex items-center justify-between gap-2 text-xs flex-wrap",children:[o.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsx("span",{className:"text-slate-500 dark:text-slate-400 font-medium",children:"Topic:"}),o.jsxs("select",{value:a||"",onChange:c=>r(c.target.value?c.target.value:null),className:"bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1 text-xs text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-2 focus:ring-blue-400 max-w-[180px]",children:[o.jsxs("option",{value:"",children:["All Topics (",i.length,")"]}),i.map(c=>o.jsx("option",{value:c,children:c},c))]})]}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsx("span",{className:"text-slate-500 dark:text-slate-400 font-medium ml-1",children:"Level:"}),["Basic","Medium","Hard"].map(c=>{const p=l===c;return o.jsx("button",{onClick:()=>s(p?null:c),className:`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${p?c==="Basic"?"bg-emerald-600 text-white":c==="Medium"?"bg-amber-600 text-white":"bg-rose-600 text-white":"bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"}`,children:c},c)})]}),o.jsxs("div",{className:"flex items-center gap-1 ml-1",children:[o.jsx("button",{onClick:()=>f("all"),className:`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${g==="all"?"bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-blue-300 border border-blue-300 dark:border-blue-700":"bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"}`,children:"All"}),o.jsxs("button",{onClick:()=>f(g==="mastered"?"all":"mastered"),className:`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 ${g==="mastered"?"bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700":"bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"}`,children:[o.jsx(el,{className:"w-3 h-3 text-emerald-500"}),o.jsxs("span",{children:["Mastered (",C,")"]})]}),o.jsxs("button",{onClick:()=>f(g==="bookmarked"?"all":"bookmarked"),className:`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors flex items-center gap-1 ${g==="bookmarked"?"bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-300 dark:border-amber-700":"bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"}`,children:[o.jsx($r,{className:"w-3 h-3 text-amber-500"}),o.jsxs("span",{children:["Saved (",T,")"]})]})]})]}),o.jsxs("div",{className:"text-slate-500 dark:text-slate-400 text-xs font-mono",children:["Showing ",o.jsx("strong",{className:"text-slate-900 dark:text-white font-bold",children:b})," questions"]})]})]})});var Ep={exports:{}};(function(e){var t=typeof window<"u"?window:typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope?self:{};/**
 * Prism: Lightweight, robust, elegant syntax highlighting
 *
 * @license MIT <https://opensource.org/licenses/MIT>
 * @author Lea Verou <https://lea.verou.me>
 * @namespace
 * @public
 */var n=function(i){var a=/(?:^|\s)lang(?:uage)?-([\w-]+)(?=\s|$)/i,r=0,l={},s={manual:i.Prism&&i.Prism.manual,disableWorkerMessageHandler:i.Prism&&i.Prism.disableWorkerMessageHandler,util:{encode:function u(c){return c instanceof d?new d(c.type,u(c.content),c.alias):Array.isArray(c)?c.map(u):c.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/\u00a0/g," ")},type:function(u){return Object.prototype.toString.call(u).slice(8,-1)},objId:function(u){return u.__id||Object.defineProperty(u,"__id",{value:++r}),u.__id},clone:function u(c,p){p=p||{};var v,w;switch(s.util.type(c)){case"Object":if(w=s.util.objId(c),p[w])return p[w];v={},p[w]=v;for(var x in c)c.hasOwnProperty(x)&&(v[x]=u(c[x],p));return v;case"Array":return w=s.util.objId(c),p[w]?p[w]:(v=[],p[w]=v,c.forEach(function(E,O){v[O]=u(E,p)}),v);default:return c}},getLanguage:function(u){for(;u;){var c=a.exec(u.className);if(c)return c[1].toLowerCase();u=u.parentElement}return"none"},setLanguage:function(u,c){u.className=u.className.replace(RegExp(a,"gi"),""),u.classList.add("language-"+c)},currentScript:function(){if(typeof document>"u")return null;if(document.currentScript&&document.currentScript.tagName==="SCRIPT")return document.currentScript;try{throw new Error}catch(v){var u=(/at [^(\r\n]*\((.*):[^:]+:[^:]+\)$/i.exec(v.stack)||[])[1];if(u){var c=document.getElementsByTagName("script");for(var p in c)if(c[p].src==u)return c[p]}return null}},isActive:function(u,c,p){for(var v="no-"+c;u;){var w=u.classList;if(w.contains(c))return!0;if(w.contains(v))return!1;u=u.parentElement}return!!p}},languages:{plain:l,plaintext:l,text:l,txt:l,extend:function(u,c){var p=s.util.clone(s.languages[u]);for(var v in c)p[v]=c[v];return p},insertBefore:function(u,c,p,v){v=v||s.languages;var w=v[u],x={};for(var E in w)if(w.hasOwnProperty(E)){if(E==c)for(var O in p)p.hasOwnProperty(O)&&(x[O]=p[O]);p.hasOwnProperty(E)||(x[E]=w[E])}var z=v[u];return v[u]=x,s.languages.DFS(s.languages,function(U,ee){ee===z&&U!=u&&(this[U]=x)}),x},DFS:function u(c,p,v,w){w=w||{};var x=s.util.objId;for(var E in c)if(c.hasOwnProperty(E)){p.call(c,E,c[E],v||E);var O=c[E],z=s.util.type(O);z==="Object"&&!w[x(O)]?(w[x(O)]=!0,u(O,p,null,w)):z==="Array"&&!w[x(O)]&&(w[x(O)]=!0,u(O,p,E,w))}}},plugins:{},highlightAll:function(u,c){s.highlightAllUnder(document,u,c)},highlightAllUnder:function(u,c,p){var v={callback:p,container:u,selector:'code[class*="language-"], [class*="language-"] code, code[class*="lang-"], [class*="lang-"] code'};s.hooks.run("before-highlightall",v),v.elements=Array.prototype.slice.apply(v.container.querySelectorAll(v.selector)),s.hooks.run("before-all-elements-highlight",v);for(var w=0,x;x=v.elements[w++];)s.highlightElement(x,c===!0,v.callback)},highlightElement:function(u,c,p){var v=s.util.getLanguage(u),w=s.languages[v];s.util.setLanguage(u,v);var x=u.parentElement;x&&x.nodeName.toLowerCase()==="pre"&&s.util.setLanguage(x,v);var E=u.textContent,O={element:u,language:v,grammar:w,code:E};function z(ee){O.highlightedCode=ee,s.hooks.run("before-insert",O),O.element.innerHTML=O.highlightedCode,s.hooks.run("after-highlight",O),s.hooks.run("complete",O),p&&p.call(O.element)}if(s.hooks.run("before-sanity-check",O),x=O.element.parentElement,x&&x.nodeName.toLowerCase()==="pre"&&!x.hasAttribute("tabindex")&&x.setAttribute("tabindex","0"),!O.code){s.hooks.run("complete",O),p&&p.call(O.element);return}if(s.hooks.run("before-highlight",O),!O.grammar){z(s.util.encode(O.code));return}if(c&&i.Worker){var U=new Worker(s.filename);U.onmessage=function(ee){z(ee.data)},U.postMessage(JSON.stringify({language:O.language,code:O.code,immediateClose:!0}))}else z(s.highlight(O.code,O.grammar,O.language))},highlight:function(u,c,p){var v={code:u,grammar:c,language:p};if(s.hooks.run("before-tokenize",v),!v.grammar)throw new Error('The language "'+v.language+'" has no grammar.');return v.tokens=s.tokenize(v.code,v.grammar),s.hooks.run("after-tokenize",v),d.stringify(s.util.encode(v.tokens),v.language)},tokenize:function(u,c){var p=c.rest;if(p){for(var v in p)c[v]=p[v];delete c.rest}var w=new g;return f(w,w.head,u),b(u,w,c,w.head,0),C(w)},hooks:{all:{},add:function(u,c){var p=s.hooks.all;p[u]=p[u]||[],p[u].push(c)},run:function(u,c){var p=s.hooks.all[u];if(!(!p||!p.length))for(var v=0,w;w=p[v++];)w(c)}},Token:d};i.Prism=s;function d(u,c,p,v){this.type=u,this.content=c,this.alias=p,this.length=(v||"").length|0}d.stringify=function u(c,p){if(typeof c=="string")return c;if(Array.isArray(c)){var v="";return c.forEach(function(z){v+=u(z,p)}),v}var w={type:c.type,content:u(c.content,p),tag:"span",classes:["token",c.type],attributes:{},language:p},x=c.alias;x&&(Array.isArray(x)?Array.prototype.push.apply(w.classes,x):w.classes.push(x)),s.hooks.run("wrap",w);var E="";for(var O in w.attributes)E+=" "+O+'="'+(w.attributes[O]||"").replace(/"/g,"&quot;")+'"';return"<"+w.tag+' class="'+w.classes.join(" ")+'"'+E+">"+w.content+"</"+w.tag+">"};function h(u,c,p,v){u.lastIndex=c;var w=u.exec(p);if(w&&v&&w[1]){var x=w[1].length;w.index+=x,w[0]=w[0].slice(x)}return w}function b(u,c,p,v,w,x){for(var E in p)if(!(!p.hasOwnProperty(E)||!p[E])){var O=p[E];O=Array.isArray(O)?O:[O];for(var z=0;z<O.length;++z){if(x&&x.cause==E+","+z)return;var U=O[z],ee=U.inside,Fe=!!U.lookbehind,K=!!U.greedy,ce=U.alias;if(K&&!U.pattern.global){var N=U.pattern.toString().match(/[imsuy]*$/)[0];U.pattern=RegExp(U.pattern.source,N+"g")}for(var D=U.pattern||U,j=v.next,L=w;j!==c.tail&&!(x&&L>=x.reach);L+=j.value.length,j=j.next){var Y=j.value;if(c.length>u.length)return;if(!(Y instanceof d)){var Ke=1,be;if(K){if(be=h(D,L,u,Fe),!be||be.index>=u.length)break;var R=be.index,cn=be.index+be[0].length,pe=L;for(pe+=j.value.length;R>=pe;)j=j.next,pe+=j.value.length;if(pe-=j.value.length,L=pe,j.value instanceof d)continue;for(var k=j;k!==c.tail&&(pe<cn||typeof k.value=="string");k=k.next)Ke++,pe+=k.value.length;Ke--,Y=u.slice(L,pe),be.index-=L}else if(be=h(D,0,Y,Fe),!be)continue;var R=be.index,P=be[0],Ai=Y.slice(0,R),Ca=Y.slice(R+P.length),Ti=L+Y.length;x&&Ti>x.reach&&(x.reach=Ti);var zn=j.prev;Ai&&(zn=f(c,zn,Ai),L+=Ai.length),y(c,zn,Ke);var tl=new d(E,ee?s.tokenize(P,ee):P,ce,P);if(j=f(c,zn,tl),Ca&&f(c,j,Ca),Ke>1){var Ni={cause:E+","+z,reach:Ti};b(u,c,p,j.prev,L,Ni),x&&Ni.reach>x.reach&&(x.reach=Ni.reach)}}}}}}function g(){var u={value:null,prev:null,next:null},c={value:null,prev:u,next:null};u.next=c,this.head=u,this.tail=c,this.length=0}function f(u,c,p){var v=c.next,w={value:p,prev:c,next:v};return c.next=w,v.prev=w,u.length++,w}function y(u,c,p){for(var v=c.next,w=0;w<p&&v!==u.tail;w++)v=v.next;c.next=v,v.prev=c,u.length-=w}function C(u){for(var c=[],p=u.head.next;p!==u.tail;)c.push(p.value),p=p.next;return c}if(!i.document)return i.addEventListener&&(s.disableWorkerMessageHandler||i.addEventListener("message",function(u){var c=JSON.parse(u.data),p=c.language,v=c.code,w=c.immediateClose;i.postMessage(s.highlight(v,s.languages[p],p)),w&&i.close()},!1)),s;var T=s.util.currentScript();T&&(s.filename=T.src,T.hasAttribute("data-manual")&&(s.manual=!0));function A(){s.manual||s.highlightAll()}if(!s.manual){var m=document.readyState;m==="loading"||m==="interactive"&&T&&T.defer?document.addEventListener("DOMContentLoaded",A):window.requestAnimationFrame?window.requestAnimationFrame(A):window.setTimeout(A,16)}return s}(t);e.exports&&(e.exports=n),typeof Ho<"u"&&(Ho.Prism=n),n.languages.markup={comment:{pattern:/<!--(?:(?!<!--)[\s\S])*?-->/,greedy:!0},prolog:{pattern:/<\?[\s\S]+?\?>/,greedy:!0},doctype:{pattern:/<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,greedy:!0,inside:{"internal-subset":{pattern:/(^[^\[]*\[)[\s\S]+(?=\]>$)/,lookbehind:!0,greedy:!0,inside:null},string:{pattern:/"[^"]*"|'[^']*'/,greedy:!0},punctuation:/^<!|>$|[[\]]/,"doctype-tag":/^DOCTYPE/i,name:/[^\s<>'"]+/}},cdata:{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,greedy:!0},tag:{pattern:/<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,greedy:!0,inside:{tag:{pattern:/^<\/?[^\s>\/]+/,inside:{punctuation:/^<\/?/,namespace:/^[^\s>\/:]+:/}},"special-attr":[],"attr-value":{pattern:/=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,inside:{punctuation:[{pattern:/^=/,alias:"attr-equals"},{pattern:/^(\s*)["']|["']$/,lookbehind:!0}]}},punctuation:/\/?>/,"attr-name":{pattern:/[^\s>\/]+/,inside:{namespace:/^[^\s>\/:]+:/}}}},entity:[{pattern:/&[\da-z]{1,8};/i,alias:"named-entity"},/&#x?[\da-f]{1,8};/i]},n.languages.markup.tag.inside["attr-value"].inside.entity=n.languages.markup.entity,n.languages.markup.doctype.inside["internal-subset"].inside=n.languages.markup,n.hooks.add("wrap",function(i){i.type==="entity"&&(i.attributes.title=i.content.replace(/&amp;/,"&"))}),Object.defineProperty(n.languages.markup.tag,"addInlined",{value:function(a,r){var l={};l["language-"+r]={pattern:/(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,lookbehind:!0,inside:n.languages[r]},l.cdata=/^<!\[CDATA\[|\]\]>$/i;var s={"included-cdata":{pattern:/<!\[CDATA\[[\s\S]*?\]\]>/i,inside:l}};s["language-"+r]={pattern:/[\s\S]+/,inside:n.languages[r]};var d={};d[a]={pattern:RegExp(/(<__[^>]*>)(?:<!\[CDATA\[(?:[^\]]|\](?!\]>))*\]\]>|(?!<!\[CDATA\[)[\s\S])*?(?=<\/__>)/.source.replace(/__/g,function(){return a}),"i"),lookbehind:!0,greedy:!0,inside:s},n.languages.insertBefore("markup","cdata",d)}}),Object.defineProperty(n.languages.markup.tag,"addAttribute",{value:function(i,a){n.languages.markup.tag.inside["special-attr"].push({pattern:RegExp(/(^|["'\s])/.source+"(?:"+i+")"+/\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))/.source,"i"),lookbehind:!0,inside:{"attr-name":/^[^\s=]+/,"attr-value":{pattern:/=[\s\S]+/,inside:{value:{pattern:/(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,lookbehind:!0,alias:[a,"language-"+a],inside:n.languages[a]},punctuation:[{pattern:/^=/,alias:"attr-equals"},/"|'/]}}}})}}),n.languages.html=n.languages.markup,n.languages.mathml=n.languages.markup,n.languages.svg=n.languages.markup,n.languages.xml=n.languages.extend("markup",{}),n.languages.ssml=n.languages.xml,n.languages.atom=n.languages.xml,n.languages.rss=n.languages.xml,function(i){var a=/(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;i.languages.css={comment:/\/\*[\s\S]*?\*\//,atrule:{pattern:RegExp("@[\\w-](?:"+/[^;{\s"']|\s+(?!\s)/.source+"|"+a.source+")*?"+/(?:;|(?=\s*\{))/.source),inside:{rule:/^@[\w-]+/,"selector-function-argument":{pattern:/(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,lookbehind:!0,alias:"selector"},keyword:{pattern:/(^|[^\w-])(?:and|not|only|or)(?![\w-])/,lookbehind:!0}}},url:{pattern:RegExp("\\burl\\((?:"+a.source+"|"+/(?:[^\\\r\n()"']|\\[\s\S])*/.source+")\\)","i"),greedy:!0,inside:{function:/^url/i,punctuation:/^\(|\)$/,string:{pattern:RegExp("^"+a.source+"$"),alias:"url"}}},selector:{pattern:RegExp(`(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|`+a.source+")*(?=\\s*\\{)"),lookbehind:!0},string:{pattern:a,greedy:!0},property:{pattern:/(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,lookbehind:!0},important:/!important\b/i,function:{pattern:/(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i,lookbehind:!0},punctuation:/[(){};:,]/},i.languages.css.atrule.inside.rest=i.languages.css;var r=i.languages.markup;r&&(r.tag.addInlined("style","css"),r.tag.addAttribute("style","css"))}(n),n.languages.clike={comment:[{pattern:/(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,lookbehind:!0,greedy:!0},{pattern:/(^|[^\\:])\/\/.*/,lookbehind:!0,greedy:!0}],string:{pattern:/(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,greedy:!0},"class-name":{pattern:/(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,lookbehind:!0,inside:{punctuation:/[.\\]/}},keyword:/\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,boolean:/\b(?:false|true)\b/,function:/\b\w+(?=\()/,number:/\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,operator:/[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,punctuation:/[{}[\];(),.:]/},n.languages.javascript=n.languages.extend("clike",{"class-name":[n.languages.clike["class-name"],{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,lookbehind:!0}],keyword:[{pattern:/((?:^|\})\s*)catch\b/,lookbehind:!0},{pattern:/(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,lookbehind:!0}],function:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,number:{pattern:RegExp(/(^|[^\w$])/.source+"(?:"+(/NaN|Infinity/.source+"|"+/0[bB][01]+(?:_[01]+)*n?/.source+"|"+/0[oO][0-7]+(?:_[0-7]+)*n?/.source+"|"+/0[xX][\dA-Fa-f]+(?:_[\dA-Fa-f]+)*n?/.source+"|"+/\d+(?:_\d+)*n/.source+"|"+/(?:\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\.\d+(?:_\d+)*)(?:[Ee][+-]?\d+(?:_\d+)*)?/.source)+")"+/(?![\w$])/.source),lookbehind:!0},operator:/--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/}),n.languages.javascript["class-name"][0].pattern=/(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/,n.languages.insertBefore("javascript","keyword",{regex:{pattern:RegExp(/((?:^|[^$\w\xA0-\uFFFF."'\])\s]|\b(?:return|yield))\s*)/.source+/\//.source+"(?:"+/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}/.source+"|"+/(?:\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.|\[(?:[^[\]\\\r\n]|\\.)*\])*\])*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}v[dgimyus]{0,7}/.source+")"+/(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/))/.source),lookbehind:!0,greedy:!0,inside:{"regex-source":{pattern:/^(\/)[\s\S]+(?=\/[a-z]*$)/,lookbehind:!0,alias:"language-regex",inside:n.languages.regex},"regex-delimiter":/^\/|\/$/,"regex-flags":/^[a-z]+$/}},"function-variable":{pattern:/#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,alias:"function"},parameter:[{pattern:/(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,lookbehind:!0,inside:n.languages.javascript},{pattern:/(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,lookbehind:!0,inside:n.languages.javascript},{pattern:/(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,lookbehind:!0,inside:n.languages.javascript},{pattern:/((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,lookbehind:!0,inside:n.languages.javascript}],constant:/\b[A-Z](?:[A-Z_]|\dx?)*\b/}),n.languages.insertBefore("javascript","string",{hashbang:{pattern:/^#!.*/,greedy:!0,alias:"comment"},"template-string":{pattern:/`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,greedy:!0,inside:{"template-punctuation":{pattern:/^`|`$/,alias:"string"},interpolation:{pattern:/((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,lookbehind:!0,inside:{"interpolation-punctuation":{pattern:/^\$\{|\}$/,alias:"punctuation"},rest:n.languages.javascript}},string:/[\s\S]+/}},"string-property":{pattern:/((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,lookbehind:!0,greedy:!0,alias:"property"}}),n.languages.insertBefore("javascript","operator",{"literal-property":{pattern:/((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,lookbehind:!0,alias:"property"}}),n.languages.markup&&(n.languages.markup.tag.addInlined("script","javascript"),n.languages.markup.tag.addAttribute(/on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)/.source,"javascript")),n.languages.js=n.languages.javascript,function(){if(typeof n>"u"||typeof document>"u")return;Element.prototype.matches||(Element.prototype.matches=Element.prototype.msMatchesSelector||Element.prototype.webkitMatchesSelector);var i="Loading…",a=function(T,A){return"✖ Error "+T+" while fetching file: "+A},r="✖ Error: File does not exist or is empty",l={js:"javascript",py:"python",rb:"ruby",ps1:"powershell",psm1:"powershell",sh:"bash",bat:"batch",h:"c",tex:"latex"},s="data-src-status",d="loading",h="loaded",b="failed",g="pre[data-src]:not(["+s+'="'+h+'"]):not(['+s+'="'+d+'"])';function f(T,A,m){var u=new XMLHttpRequest;u.open("GET",T,!0),u.onreadystatechange=function(){u.readyState==4&&(u.status<400&&u.responseText?A(u.responseText):u.status>=400?m(a(u.status,u.statusText)):m(r))},u.send(null)}function y(T){var A=/^\s*(\d+)\s*(?:(,)\s*(?:(\d+)\s*)?)?$/.exec(T||"");if(A){var m=Number(A[1]),u=A[2],c=A[3];return u?c?[m,Number(c)]:[m,void 0]:[m,m]}}n.hooks.add("before-highlightall",function(T){T.selector+=", "+g}),n.hooks.add("before-sanity-check",function(T){var A=T.element;if(A.matches(g)){T.code="",A.setAttribute(s,d);var m=A.appendChild(document.createElement("CODE"));m.textContent=i;var u=A.getAttribute("data-src"),c=T.language;if(c==="none"){var p=(/\.(\w+)$/.exec(u)||[,"none"])[1];c=l[p]||p}n.util.setLanguage(m,c),n.util.setLanguage(A,c);var v=n.plugins.autoloader;v&&v.loadLanguages(c),f(u,function(w){A.setAttribute(s,h);var x=y(A.getAttribute("data-range"));if(x){var E=w.split(/\r\n?|\n/g),O=x[0],z=x[1]==null?E.length:x[1];O<0&&(O+=E.length),O=Math.max(0,Math.min(O-1,E.length)),z<0&&(z+=E.length),z=Math.max(0,Math.min(z,E.length)),w=E.slice(O,z).join(`
`),A.hasAttribute("data-start")||A.setAttribute("data-start",String(O+1))}m.textContent=w,n.highlightElement(m)},function(w){A.setAttribute(s,b),m.textContent=w})}}),n.plugins.fileHighlight={highlight:function(A){for(var m=(A||document).querySelectorAll(g),u=0,c;c=m[u++];)n.highlightElement(c)}};var C=!1;n.fileHighlight=function(){C||(console.warn("Prism.fileHighlight is deprecated. Use `Prism.plugins.fileHighlight.highlight` instead."),C=!0),n.plugins.fileHighlight.highlight.apply(this,arguments)}}()})(Ep);var jg=Ep.exports;const Il=qs(jg);Prism.languages.c=Prism.languages.extend("clike",{comment:{pattern:/\/\/(?:[^\r\n\\]|\\(?:\r\n?|\n|(?![\r\n])))*|\/\*[\s\S]*?(?:\*\/|$)/,greedy:!0},string:{pattern:/"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/,greedy:!0},"class-name":{pattern:/(\b(?:enum|struct)\s+(?:__attribute__\s*\(\([\s\S]*?\)\)\s*)?)\w+|\b[a-z]\w*_t\b/,lookbehind:!0},keyword:/\b(?:_Alignas|_Alignof|_Atomic|_Bool|_Complex|_Generic|_Imaginary|_Noreturn|_Static_assert|_Thread_local|__attribute__|asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|typeof|union|unsigned|void|volatile|while)\b/,function:/\b[a-z_]\w*(?=\s*\()/i,number:/(?:\b0x(?:[\da-f]+(?:\.[\da-f]*)?|\.[\da-f]+)(?:p[+-]?\d+)?|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?)[ful]{0,4}/i,operator:/>>=?|<<=?|->|([-+&|:])\1|[?:~]|[-+*/%&|^!=<>]=?/});Prism.languages.insertBefore("c","string",{char:{pattern:/'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n]){0,32}'/,greedy:!0}});Prism.languages.insertBefore("c","string",{macro:{pattern:/(^[\t ]*)#\s*[a-z](?:[^\r\n\\/]|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/|\\(?:\r\n|[\s\S]))*/im,lookbehind:!0,greedy:!0,alias:"property",inside:{string:[{pattern:/^(#\s*include\s*)<[^>]+>/,lookbehind:!0},Prism.languages.c.string],char:Prism.languages.c.char,comment:Prism.languages.c.comment,"macro-name":[{pattern:/(^#\s*define\s+)\w+\b(?!\()/i,lookbehind:!0},{pattern:/(^#\s*define\s+)\w+\b(?=\()/i,lookbehind:!0,alias:"function"}],directive:{pattern:/^(#\s*)[a-z]+/,lookbehind:!0,alias:"keyword"},"directive-hash":/^#/,punctuation:/##|\\(?=[\r\n])/,expression:{pattern:/\S[\s\S]*/,inside:Prism.languages.c}}}});Prism.languages.insertBefore("c","function",{constant:/\b(?:EOF|NULL|SEEK_CUR|SEEK_END|SEEK_SET|__DATE__|__FILE__|__LINE__|__TIMESTAMP__|__TIME__|__func__|stderr|stdin|stdout)\b/});delete Prism.languages.c.boolean;const vc=({code:e,language:t="c",title:n})=>{const[i,a]=_.useState(!1),r=_.useMemo(()=>{const s=Il.languages[t]||Il.languages.c;return s?Il.highlight(e,s,t):""},[e,t]),l=()=>{navigator.clipboard.writeText(e),a(!0),setTimeout(()=>a(!1),2e3)};return o.jsxs("div",{className:"my-3 rounded-xl overflow-hidden border border-slate-700/80 bg-[#0f172a] shadow-md text-sm",children:[o.jsxs("div",{className:"flex items-center justify-between px-4 py-2 bg-slate-900/95 border-b border-slate-800 text-xs text-slate-400 font-mono",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"}),o.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"}),o.jsx("span",{className:"w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"}),o.jsx("span",{className:"ml-2 font-medium text-slate-300",children:n||`${t.toUpperCase()} Code`})]}),o.jsx("button",{onClick:l,className:"flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors duration-150 focus:outline-none focus:ring-1 focus:ring-blue-500",title:"Copy to clipboard","aria-label":"Copy code",children:i?o.jsxs(o.Fragment,{children:[o.jsx(Uh,{className:"w-3.5 h-3.5 text-emerald-400"}),o.jsx("span",{className:"text-emerald-400 font-medium",children:"Copied!"})]}):o.jsxs(o.Fragment,{children:[o.jsx(Wh,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:"Copy"})]})})]}),o.jsx("div",{className:"p-4 overflow-x-auto max-w-full",children:o.jsx("pre",{className:"!m-0 !p-0 !bg-transparent text-slate-100 font-mono text-[13px] leading-relaxed whitespace-pre",children:r?o.jsx("code",{className:`language-${t}`,dangerouslySetInnerHTML:{__html:r}}):o.jsx("code",{className:`language-${t}`,children:e})})})]})},Je=({text:e,className:t="",preserveNewlines:n=!1})=>{if(!e)return null;const i=(r,l)=>{const s=/(`[^`]+`|\*\*[^*]+\*\*|\*[^\s*](?:[^*]*[^\s*])?\*)/g;return r.split(s).map((h,b)=>{if(!h)return null;if(h.startsWith("`")&&h.endsWith("`")&&h.length>=2){const g=h.slice(1,-1);return o.jsx("code",{className:"font-mono text-[0.88em] px-1.5 py-0.5 mx-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-blue-700 dark:text-sky-300 border border-slate-200/80 dark:border-slate-700/80 break-words",children:g},`${l}-c-${b}`)}if(h.startsWith("**")&&h.endsWith("**")&&h.length>=4){const g=h.slice(2,-2);return o.jsx("strong",{className:"font-bold text-slate-900 dark:text-white",children:i(g,`${l}-bi-${b}`)},`${l}-b-${b}`)}if(h.startsWith("*")&&h.endsWith("*")&&h.length>=3){const g=h.slice(1,-1);return o.jsx("em",{className:"italic",children:i(g,`${l}-ii-${b}`)},`${l}-i-${b}`)}return o.jsx(ii.Fragment,{children:h},`${l}-t-${b}`)})};if(!n)return o.jsx("span",{className:t,children:i(e,"rt")});const a=e.split(`
`);return o.jsx("span",{className:t,children:a.map((r,l)=>o.jsxs(ii.Fragment,{children:[i(r,`line-${l}`),l<a.length-1&&o.jsx("br",{})]},l))})},kp=({question:e,currentIndex:t,totalFiltered:n,onPrevious:i,onNext:a,onJumpToPosition:r,isMastered:l,onToggleMastered:s,isBookmarked:d,onToggleBookmarked:h,hasPrevious:b,hasNext:g,practiceMode:f=!1,isRevealed:y=!0,onToggleReveal:C,showFooterNav:T=!0})=>{const{answer:A}=e,[m,u]=_.useState(""),c=!f||y,p={Basic:"bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",Medium:"bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",Hard:"bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"},v={Theory:"bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800",Pseudocode:"bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800","Dry Run":"bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800","Output Prediction":"bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800",Debugging:"bg-rose-50 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800"},w=N=>{if(N.preventDefault(),!r)return;const D=parseInt(m,10);!isNaN(D)&&D>=1&&D<=n&&(r(D),u(""))},x=(N="Direct Interview Answer (Viva Punchline)")=>o.jsxs("div",{className:"rounded-2xl bg-gradient-to-br from-blue-50/90 via-indigo-50/50 to-blue-50/80 dark:from-blue-950/60 dark:via-indigo-950/40 dark:to-blue-950/50 border border-blue-200/80 dark:border-blue-800/80 p-4 sm:p-5 shadow-xs",children:[o.jsxs("div",{className:"flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-2",children:[o.jsx(yg,{className:"w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0"}),o.jsx("span",{children:N})]}),o.jsx("p",{className:"text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-relaxed",children:o.jsx(Je,{text:A.directAnswer,preserveNewlines:!0})})]}),E=(N="Expected Output")=>A.expectedOutput?o.jsxs("div",{className:"rounded-xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/40 p-4",children:[o.jsxs("div",{className:"flex items-center justify-between gap-2 mb-2",children:[o.jsxs("span",{className:"text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1.5",children:[o.jsx(Sg,{className:"w-4 h-4 text-emerald-600 dark:text-emerald-400"}),N]}),o.jsx("span",{className:"text-[11px] font-mono text-emerald-700 dark:text-emerald-300 bg-emerald-100 dark:bg-emerald-900/80 px-2 py-0.5 rounded-md",children:"Console stdout"})]}),o.jsx("pre",{className:"font-mono text-sm bg-slate-900 dark:bg-slate-950 text-emerald-400 p-3.5 rounded-lg overflow-x-auto shadow-inner border border-slate-800 whitespace-pre",children:o.jsx("code",{children:A.expectedOutput})})]}):null,O=()=>e.type!=="Debugging"?null:o.jsxs("div",{className:"space-y-3",children:[A.identifiedBug&&o.jsxs("div",{className:"rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 p-4",children:[o.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300 mb-1",children:[o.jsx(Tg,{className:"w-4 h-4 text-rose-600 dark:text-rose-400"}),o.jsx("span",{children:"Bug / Error Identified"})]}),o.jsx("p",{className:"text-sm font-semibold text-rose-950 dark:text-rose-200 leading-relaxed",children:o.jsx(Je,{text:A.identifiedBug})})]}),A.whyItHappens&&o.jsxs("div",{className:"text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl p-4",children:[o.jsx("strong",{className:"block font-bold text-slate-900 dark:text-white mb-1",children:"Why this error occurs in C:"}),o.jsx("p",{className:"leading-relaxed",children:o.jsx(Je,{text:A.whyItHappens})})]})]}),z=()=>A.dryRunTable?o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400",children:[o.jsx(bc,{className:"w-4 h-4 text-blue-600 dark:text-blue-400"}),o.jsx("span",{children:"Step-by-Step Execution Trace"})]}),o.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs",children:o.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[o.jsx("thead",{className:"bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700",children:o.jsx("tr",{children:A.dryRunTable.headers.map((N,D)=>o.jsx("th",{className:"px-4 py-3 whitespace-nowrap",children:o.jsx(Je,{text:N})},D))})}),o.jsx("tbody",{className:"divide-y divide-slate-100 dark:divide-slate-800",children:A.dryRunTable.rows.map((N,D)=>o.jsx("tr",{className:D%2===0?"bg-white dark:bg-slate-900":"bg-slate-50/50 dark:bg-slate-800/40",children:N.map((j,L)=>o.jsx("td",{className:"px-4 py-2.5 text-slate-700 dark:text-slate-300 font-mono text-xs",children:o.jsx(Je,{text:String(j)})},L))},D))})]})})]}):null,U=()=>A.comparisonTable?o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400",children:[o.jsx(bc,{className:"w-4 h-4 text-indigo-600 dark:text-indigo-400"}),o.jsx("span",{children:"Key Differences & Comparison"})]}),o.jsx("div",{className:"overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800 shadow-xs",children:o.jsxs("table",{className:"w-full text-left text-xs sm:text-sm",children:[o.jsx("thead",{className:"bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold border-b border-slate-200 dark:border-slate-700",children:o.jsx("tr",{children:A.comparisonTable.headers.map((N,D)=>o.jsx("th",{className:"px-4 py-3 whitespace-nowrap",children:o.jsx(Je,{text:N})},D))})}),o.jsx("tbody",{className:"divide-y divide-slate-100 dark:divide-slate-800",children:A.comparisonTable.rows.map((N,D)=>o.jsx("tr",{className:D%2===0?"bg-white dark:bg-slate-900":"bg-slate-50/50 dark:bg-slate-800/40",children:N.map((j,L)=>o.jsx("td",{className:`px-4 py-2.5 text-slate-700 dark:text-slate-300 ${L===0?"font-semibold text-slate-900 dark:text-slate-100":""}`,children:o.jsx(Je,{text:j})},L))},D))})]})})]}):null,ee=()=>!A.algorithmSteps||A.algorithmSteps.length===0?null:o.jsxs("div",{className:"rounded-xl border border-cyan-200 dark:border-cyan-800 bg-cyan-50/50 dark:bg-cyan-950/40 p-4 sm:p-5 space-y-2.5",children:[o.jsxs("span",{className:"text-xs font-bold uppercase tracking-wider text-cyan-900 dark:text-cyan-300 flex items-center gap-1.5",children:[o.jsx(cg,{className:"w-4 h-4 text-cyan-600 dark:text-cyan-400"}),"Algorithm & Pseudocode Steps"]}),o.jsx("div",{className:"space-y-1.5 text-sm text-cyan-950 dark:text-cyan-100 leading-relaxed",children:A.algorithmSteps.map((N,D)=>{const j=/^\s{2,}[-*]/.test(N)||/^\s*[-*]/.test(N),L=N.replace(/^\s*[-*]\s*/,""),Y=L.match(/^(\d+\.)\s*(.*)$/);return j?o.jsxs("div",{className:"flex items-start gap-2 pl-6 text-slate-700 dark:text-slate-300",children:[o.jsx("span",{className:"text-cyan-600 dark:text-cyan-400 font-bold shrink-0",children:"↳"}),o.jsx(Je,{text:L})]},D):Y?o.jsxs("div",{className:"flex items-start gap-2 font-medium",children:[o.jsx("span",{className:"font-mono text-xs font-bold bg-cyan-100 dark:bg-cyan-900/70 text-cyan-800 dark:text-cyan-200 px-1.5 py-0.5 rounded shrink-0 mt-0.5",children:Y[1]}),o.jsx(Je,{text:Y[2]})]},D):o.jsx("div",{className:"font-semibold text-cyan-900 dark:text-cyan-200 pt-1",children:o.jsx(Je,{text:L})},D)})})]}),Fe=()=>!A.explanation||A.explanation.length===0?null:o.jsxs("div",{className:"space-y-2.5",children:[o.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block",children:"Detailed Concept & Key Insights"}),o.jsx("ul",{className:"space-y-2 text-sm sm:text-base text-slate-700 dark:text-slate-300",children:A.explanation.map((N,D)=>o.jsxs("li",{className:"flex items-start gap-2.5 leading-relaxed",children:[o.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-blue-600 dark:bg-blue-400 mt-2.5 shrink-0"}),o.jsx(Je,{text:N})]},D))})]}),K=()=>A.codeExample?o.jsxs("div",{className:"space-y-1.5",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",children:[o.jsx(yc,{className:"w-4 h-4 text-emerald-600 dark:text-emerald-400"}),o.jsx("span",{children:e.type==="Debugging"?"Corrected & Verified C Code":"Clean C Program Implementation"})]}),o.jsx(vc,{code:A.codeExample,language:"c",title:e.type==="Debugging"?"corrected.c":"example.c"})]}):null,ce=()=>A.interviewTip?o.jsxs("div",{className:"rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/40 dark:to-orange-950/40 border border-amber-200/80 dark:border-amber-800/80 p-4 flex items-start gap-3",children:[o.jsx(og,{className:"w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5"}),o.jsxs("div",{children:[o.jsx("strong",{className:"text-xs font-bold uppercase tracking-wider text-amber-900 dark:text-amber-300 block mb-0.5",children:"Placement Interview Tip / Viva Trap"}),o.jsx("p",{className:"text-xs sm:text-sm text-amber-900/90 dark:text-amber-200/90 leading-relaxed",children:o.jsx(Je,{text:A.interviewTip})})]})]}):null;return o.jsxs("div",{className:"bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm transition-all duration-200 overflow-hidden",children:[o.jsxs("div",{className:"px-4 sm:px-6 py-3.5 bg-gradient-to-r from-slate-50 via-blue-50/40 to-slate-50 dark:from-slate-900/90 dark:via-blue-950/40 dark:to-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5",children:[o.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[o.jsxs("div",{className:"flex items-center gap-1 bg-blue-600 text-white font-mono font-bold text-xs sm:text-sm px-2.5 py-1 rounded-xl shadow-xs",children:[o.jsx(ig,{className:"w-3.5 h-3.5 opacity-80"}),o.jsxs("span",{children:["QUESTION ",String(e.id).padStart(2,"0")]})]}),o.jsxs("span",{className:"text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-200 dark:border-slate-700",children:["PDF ",e.pdfId]}),o.jsx("span",{className:`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${v[e.type]}`,children:e.type}),o.jsx("span",{className:`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${p[e.difficulty]}`,children:e.difficulty}),o.jsxs("span",{className:"text-xs font-medium text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2.5 py-0.5 rounded-full",children:[e.topic," • ",e.subtopic]})]}),o.jsxs("div",{className:"flex items-center gap-2",children:[f&&C&&o.jsxs("button",{onClick:C,className:"flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/70 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 hover:bg-indigo-100 dark:hover:bg-indigo-900 transition-colors",children:[y?o.jsx(Np,{className:"w-3.5 h-3.5"}):o.jsx(Bs,{className:"w-3.5 h-3.5"}),o.jsx("span",{children:y?"Hide Answer":"Reveal"})]}),o.jsxs("button",{onClick:s,className:`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-semibold transition-all ${l?"bg-emerald-600 text-white shadow-xs":"bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300"}`,title:l?"Marked as Mastered":"Mark as Mastered",children:[o.jsx(el,{className:"w-4 h-4"}),o.jsx("span",{children:l?"Mastered":"Mark Mastered"})]}),o.jsx("button",{onClick:h,className:`p-1.5 rounded-xl text-xs font-semibold transition-all ${d?"bg-amber-500 text-white shadow-xs":"bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-400"}`,title:d?"Remove Bookmark":"Bookmark Question","aria-label":"Bookmark question",children:o.jsx($r,{className:`w-4 h-4 ${d?"fill-current":""}`})})]})]}),o.jsxs("div",{className:"p-4 sm:p-6 lg:p-8 space-y-5",children:[o.jsxs("div",{className:"space-y-2",children:[o.jsxs("div",{className:"flex items-center gap-2 text-xs font-bold tracking-wider text-blue-600 dark:text-blue-400 uppercase",children:[o.jsx(Kh,{className:"w-4 h-4"}),o.jsx("span",{children:"Interview Question"})]}),o.jsx("h2",{className:"text-lg sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug",children:e.question.split(`

`)[0]})]}),e.givenCode&&o.jsxs("div",{className:"space-y-1.5",children:[o.jsxs("div",{className:"flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400",children:[o.jsx(yc,{className:"w-4 h-4 text-purple-600 dark:text-purple-400"}),o.jsx("span",{children:e.type==="Debugging"?"Buggy Code (From Question)":"C Code to Analyze"})]}),o.jsx(vc,{code:e.givenCode,language:"c",title:e.type==="Debugging"?"buggy_code.c":"program.c"})]}),o.jsx("div",{className:"h-px bg-gradient-to-r from-transparent via-slate-200 dark:via-slate-800 to-transparent my-4"}),c?e.type==="Debugging"?o.jsxs("div",{className:"space-y-5",children:[O(),x("Fix Summary"),K(),E("Output of Corrected Code"),Fe(),ce()]}):e.type==="Dry Run"||e.type==="Output Prediction"?o.jsxs("div",{className:"space-y-5",children:[x("Answer & Output Summary"),E("Exact Console Output"),z(),Fe(),ce()]}):o.jsxs("div",{className:"space-y-5",children:[x("Direct Interview Answer (Viva Punchline)"),ee(),U(),Fe(),K(),E("Output of Example Code"),ce()]}):o.jsxs("div",{className:"rounded-2xl border-2 border-dashed border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/40 dark:bg-indigo-950/20 p-8 text-center space-y-3",children:[o.jsx("p",{className:"text-sm font-semibold text-slate-700 dark:text-slate-300",children:"Practice Mode is active — trace the code or form your answer before checking!"}),o.jsxs("button",{onClick:C,className:"inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-sm transition-all",children:[o.jsx(Bs,{className:"w-4 h-4"}),o.jsx("span",{children:"Reveal Solution & Explanation"})]})]})]}),T&&o.jsxs("div",{className:"px-4 sm:px-6 py-3.5 bg-slate-50 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3",children:[o.jsxs("button",{onClick:i,disabled:!b,className:`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[40px] ${b?"bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 shadow-xs":"bg-slate-100 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 border border-slate-200 dark:border-slate-800 cursor-not-allowed"}`,"aria-label":"Previous question",children:[o.jsx(Xh,{className:"w-4 h-4"}),o.jsx("span",{children:"Previous"})]}),o.jsxs("div",{className:"flex items-center gap-3 text-xs sm:text-sm font-mono font-semibold text-slate-600 dark:text-slate-400",children:[o.jsxs("span",{children:["Question ",o.jsx("span",{className:"text-blue-600 dark:text-blue-400 font-bold text-base",children:t+1})," of ",o.jsx("span",{className:"font-bold text-slate-900 dark:text-white",children:n})]}),r&&n>1&&o.jsx("form",{onSubmit:w,className:"hidden sm:flex items-center gap-1",children:o.jsx("input",{type:"number",min:1,max:n,value:m,onChange:N=>u(N.target.value),placeholder:"Go #","aria-label":"Jump to question number",className:"w-14 px-2 py-1 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"})})]}),o.jsxs("button",{onClick:a,disabled:!g,className:`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all min-h-[40px] ${g?"bg-blue-600 hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 text-white shadow-sm shadow-blue-500/20":"bg-slate-100 dark:bg-slate-800/40 text-slate-300 dark:text-slate-600 border border-slate-200 dark:border-slate-800 cursor-not-allowed"}`,"aria-label":"Next question",children:[o.jsx("span",{children:"Next"}),o.jsx(Tp,{className:"w-4 h-4"})]})]})]})},Ga=25,zg=({questions:e,sections:t,masteredIds:n,onToggleMastered:i,bookmarkedIds:a,onToggleBookmarked:r,onSelectQuestion:l,practiceMode:s=!1,revealedIds:d=new Set,onToggleReveal:h})=>{const[b,g]=_.useState(Ga);if(_.useEffect(()=>{g(Ga)},[e]),e.length===0)return o.jsxs("div",{className:"bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center text-slate-500 dark:text-slate-400 shadow-xs",children:[o.jsx("p",{className:"text-lg font-semibold text-slate-700 dark:text-slate-200",children:"No questions match your current search or filters."}),o.jsx("p",{className:"text-sm mt-1 text-slate-400 dark:text-slate-500",children:'Try clearing your search query or selecting "All".'})]});const f=T=>t.find(A=>A.id===T),y=e.slice(0,b),C=b<e.length;return o.jsxs("div",{className:"space-y-6",children:[y.map((T,A)=>{const m=A>0?y[A-1]:null,u=!m||m.sectionId!==T.sectionId,c=f(T.sectionId);return o.jsxs(ii.Fragment,{children:[u&&c&&o.jsx("div",{className:"rounded-2xl bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 dark:from-slate-950 dark:via-blue-950 dark:to-slate-950 text-white p-5 sm:p-6 shadow-md border border-slate-800",children:o.jsxs("div",{className:"flex flex-col sm:flex-row sm:items-center justify-between gap-3",children:[o.jsxs("div",{className:"space-y-1",children:[o.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[o.jsxs("span",{className:"px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-blue-500 text-white uppercase",children:["Section ",c.id]}),o.jsx("h2",{className:"text-lg sm:text-xl font-bold tracking-tight text-white",children:c.title})]}),o.jsx("p",{className:"text-xs sm:text-sm text-slate-300",children:c.description})]}),o.jsx("div",{className:"flex items-center gap-2 shrink-0",children:o.jsxs("span",{className:"inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-slate-800 text-slate-200 text-xs font-mono font-semibold border border-slate-700",children:[o.jsx(Na,{className:"w-3.5 h-3.5 text-cyan-400"}),c.count," Questions"]})})]})}),o.jsx(kp,{question:T,currentIndex:A,totalFiltered:e.length,onPrevious:()=>{A>0&&l(e[A-1].id)},onNext:()=>{A<e.length-1&&l(e[A+1].id)},isMastered:n.has(T.id),onToggleMastered:()=>i(T.id),isBookmarked:a.has(T.id),onToggleBookmarked:()=>r(T.id),hasPrevious:A>0,hasNext:A<e.length-1,practiceMode:s,isRevealed:d.has(T.id),onToggleReveal:h?()=>h(T.id):void 0,showFooterNav:!1})]},T.id)}),C&&o.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-3 pt-2 pb-4",children:[o.jsxs("button",{onClick:()=>g(T=>T+Ga),className:"inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold shadow-sm transition-colors",children:[o.jsx(Yh,{className:"w-4 h-4"}),o.jsxs("span",{children:["Load Next ",Math.min(Ga,e.length-b)," Questions (",y.length," of ",e.length," shown)"]})]}),o.jsxs("button",{onClick:()=>g(e.length),className:"px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 text-sm font-semibold transition-colors",children:["Show All ",e.length]})]})]})},Mg=()=>o.jsx("footer",{className:"mt-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8 px-4 text-center transition-colors",children:o.jsxs("div",{className:"w-full space-y-2",children:[o.jsx("h3",{className:"text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight",children:"C Programming Interview Notes"}),o.jsx("p",{className:"text-xs text-slate-500 dark:text-slate-400",children:"Simple notes for learning and interview preparation."}),o.jsx("p",{className:"text-[11px] text-slate-400 dark:text-slate-500 font-mono pt-2",children:"Curated from Campus Placement Mock Interview Bank • 201 Comprehensive Questions"})]})});function Rg(){const e=_.useRef(null),[t,n]=_.useState(()=>{try{const k=localStorage.getItem("c_prep_theme");return k==="dark"||k==="light"?k:window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}catch{return"light"}});_.useEffect(()=>{const k=document.documentElement;t==="dark"?k.classList.add("dark"):k.classList.remove("dark");try{localStorage.setItem("c_prep_theme",t)}catch(R){console.error(R)}},[t]);const i=()=>{n(k=>k==="dark"?"light":"dark")},[a,r]=_.useState(()=>{try{const k=localStorage.getItem("c_prep_mastered");return k?new Set(JSON.parse(k)):new Set}catch{return new Set}}),[l,s]=_.useState(()=>{try{const k=localStorage.getItem("c_prep_bookmarked");return k?new Set(JSON.parse(k)):new Set}catch{return new Set}}),[d,h]=_.useState(!1),[b,g]=_.useState(new Set),[f,y]=_.useState(()=>{const R=window.location.hash.match(/#q=(\d+)/);if(R){const P=parseInt(R[1],10);if(P>=1&&P<=fn.length)return P}return 1}),[C,T]=_.useState(""),[A,m]=_.useState(null),[u,c]=_.useState(null),[p,v]=_.useState(null),[w,x]=_.useState("all"),[E,O]=_.useState("study"),[z,U]=_.useState(!1);_.useEffect(()=>{try{localStorage.setItem("c_prep_mastered",JSON.stringify(Array.from(a)))}catch(k){console.error(k)}},[a]),_.useEffect(()=>{try{localStorage.setItem("c_prep_bookmarked",JSON.stringify(Array.from(l)))}catch(k){console.error(k)}},[l]),_.useEffect(()=>{const k=`#q=${f}`;window.location.hash!==k&&(window.location.hash=`q=${f}`)},[f]),_.useEffect(()=>{const k=()=>{const R=window.location.hash.match(/#q=(\d+)/);if(R){const P=parseInt(R[1],10);P>=1&&P<=fn.length&&y(P)}};return window.addEventListener("hashchange",k),()=>window.removeEventListener("hashchange",k)},[]);const ee=_.useCallback(()=>{e.current&&e.current.scrollIntoView({behavior:"smooth",block:"start"})},[]),Fe=_.useMemo(()=>{const k=new Set;return fn.forEach(R=>{(A===null||R.sectionId===A)&&k.add(R.topic)}),Array.from(k).sort()},[A]),K=_.useMemo(()=>{const k=C.toLowerCase().trim();return fn.filter(R=>{if(w==="mastered"&&!a.has(R.id)||w==="bookmarked"&&!l.has(R.id)||A!==null&&R.sectionId!==A||u!==null&&R.topic!==u||p!==null&&R.difficulty!==p)return!1;if(k){const P=R.question.toLowerCase().includes(k),Ai=R.topic.toLowerCase().includes(k),Ca=R.subtopic.toLowerCase().includes(k),Ti=R.answer.directAnswer.toLowerCase().includes(k),zn=(R.givenCode||"").toLowerCase().includes(k)||(R.answer.codeExample||"").toLowerCase().includes(k),tl=R.pdfId.toLowerCase().includes(k),Ni=String(R.id).includes(k);if(!P&&!Ai&&!Ca&&!Ti&&!zn&&!tl&&!Ni)return!1}return!0})},[C,A,u,p,w,a,l]),ce=_.useMemo(()=>{const k=K.find(R=>R.id===f);return k||(K.length>0?K[0]:fn[0])},[K,f]),N=_.useMemo(()=>K.findIndex(k=>k.id===ce.id),[K,ce]),D=_.useCallback(()=>{N>0&&(y(K[N-1].id),ee())},[N,K,ee]),j=_.useCallback(()=>{N<K.length-1&&(y(K[N+1].id),ee())},[N,K,ee]),L=_.useCallback(k=>{const R=K[k-1];R&&(y(R.id),ee())},[K,ee]);_.useEffect(()=>{const k=R=>{R.target instanceof HTMLInputElement||R.target instanceof HTMLTextAreaElement||R.target instanceof HTMLSelectElement||(R.key==="ArrowLeft"?D():R.key==="ArrowRight"&&j())};return window.addEventListener("keydown",k),()=>window.removeEventListener("keydown",k)},[D,j]);const Y=k=>{r(R=>{const P=new Set(R);return P.has(k)?P.delete(k):P.add(k),P})},Ke=k=>{s(R=>{const P=new Set(R);return P.has(k)?P.delete(k):P.add(k),P})},be=k=>{g(R=>{const P=new Set(R);return P.has(k)?P.delete(k):P.add(k),P})},cn=()=>{h(k=>(k||g(new Set),!k))},pe=k=>{y(k),E==="browse"&&O("study"),ee()};return o.jsxs("div",{className:"min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-blue-100 dark:selection:bg-blue-900 selection:text-blue-900 dark:selection:text-blue-100 transition-colors",children:[o.jsx(Og,{searchQuery:C,onSearchChange:T,totalQuestions:fn.length,totalSections:Mi.length,totalTopics:Fe.length,onToggleMobileMenu:()=>U(!0),themeMode:t,onToggleThemeMode:i}),o.jsx(Dg,{sections:Mi,selectedSectionId:A,onSelectSection:k=>{m(k),c(null)},topics:Fe,selectedTopic:u,onSelectTopic:c,selectedDifficulty:p,onSelectDifficulty:v,viewMode:E,onViewModeChange:O,filteredCount:K.length,filterStatus:w,onFilterStatusChange:x,totalQuestions:fn.length,masteredCount:a.size,bookmarkedCount:l.size,practiceMode:d,onTogglePracticeMode:cn,onToggleMobileMenu:()=>U(!0)}),o.jsx(kg,{isOpen:z,onClose:()=>U(!1),questions:K,sections:Mi,currentQuestionId:ce.id,onSelectQuestion:pe,masteredIds:a,bookmarkedIds:l,selectedSectionId:A,onSelectSection:k=>{m(k),c(null)}}),o.jsx("main",{className:"flex-1 w-full px-2 sm:px-3 py-4",children:o.jsxs("div",{className:"flex items-start gap-4",children:[o.jsx(Eg,{questions:K,sections:Mi,currentQuestionId:ce.id,onSelectQuestion:pe,masteredIds:a,bookmarkedIds:l,selectedSectionId:A,onSelectSection:k=>{m(k),c(null)}}),o.jsx("section",{ref:e,className:"flex-1 min-w-0 scroll-mt-28",children:K.length===0?o.jsxs("div",{className:"bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center text-slate-500 dark:text-slate-400 shadow-xs",children:[o.jsx("p",{className:"text-lg font-bold text-slate-800 dark:text-slate-200",children:"No questions matched your criteria"}),o.jsx("p",{className:"text-sm mt-1 text-slate-500 dark:text-slate-400",children:"Try clearing your search query or reset filter pills to view all questions."}),o.jsx("button",{onClick:()=>{T(""),m(null),c(null),v(null),x("all")},className:"mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all shadow-xs",children:"Reset All Filters"})]}):E==="study"?o.jsx(kp,{question:ce,currentIndex:N>=0?N:0,totalFiltered:K.length,onPrevious:D,onNext:j,onJumpToPosition:L,isMastered:a.has(ce.id),onToggleMastered:()=>Y(ce.id),isBookmarked:l.has(ce.id),onToggleBookmarked:()=>Ke(ce.id),hasPrevious:N>0,hasNext:N<K.length-1,practiceMode:d,isRevealed:b.has(ce.id),onToggleReveal:()=>be(ce.id)}):o.jsx(zg,{questions:K,sections:Mi,masteredIds:a,onToggleMastered:Y,bookmarkedIds:l,onToggleBookmarked:Ke,onSelectQuestion:pe,practiceMode:d,revealedIds:b,onToggleReveal:be})})]})}),o.jsx(Mg,{})]})}Oh.createRoot(document.getElementById("root")).render(o.jsx(ii.StrictMode,{children:o.jsx(Rg,{})}));
