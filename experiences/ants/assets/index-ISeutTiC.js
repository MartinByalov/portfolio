var e=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=e((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function ee(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,te||(te=!0,ne());else{var t=n(l);t!==null&&E(ee,t.startTime-e)}}}var te=!1,x=-1,S=5,C=-1;function w(){return g?!0:!(e.unstable_now()-C<S)}function T(){if(g=!1,te){var t=e.unstable_now();C=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(x),x=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&w());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&E(ee,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():te=!1}}}var ne;if(typeof y==`function`)ne=function(){y(T)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=T,ne=function(){ie.postMessage(null)}}else ne=function(){_(T,0)};function E(t,n){x=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):S=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(x),x=-1):h=!0,E(ee,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,te||(te=!0,ne()))),r},e.unstable_shouldYield=w,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),n=e(((e,n)=>{n.exports=t()})),r=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function ee(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var te=ee.prototype=new b;te.constructor=ee,_(te,y.prototype),te.isPureReactComponent=!0;var x=Array.isArray;function S(){}var C={H:null,A:null,T:null,S:null},w=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return T(e.type,t,e.props)}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var E=/\/+/g;function D(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function ae(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(S,S):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function oe(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,oe(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+D(e,0):a,x(o)?(i=``,c!=null&&(i=c.replace(E,`$&/`)+`/`),oe(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(E,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(x(e))for(var u=0;u<e.length;u++)a=e[u],s=l+D(a,u),c+=oe(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+D(a,u++),c+=oe(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return oe(ae(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function O(e,t,n){if(e==null)return e;var r=[],i=0;return oe(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function se(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var ce=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function le(e){var t=C.T,n={};n.types=t===null?null:t.types,C.T=n;try{var r=e(),i=C.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(S,ce)}catch(e){ce(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),C.T=t}}function ue(e){var t=C.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else le(ue.bind(null,e))}var de={map:O,forEach:function(e,t,n){O(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return O(e,function(){t++}),t},toArray:function(e){return O(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=de,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=ee,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=C,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return C.H.useMemoCache(e)}},e.addTransitionType=ue,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!w.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)w.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:se}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=le,e.unstable_useCacheRefresh=function(){return C.H.useCacheRefresh()},e.use=function(e){return C.H.use(e)},e.useActionState=function(e,t,n){return C.H.useActionState(e,t,n)},e.useCallback=function(e,t){return C.H.useCallback(e,t)},e.useContext=function(e){return C.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return C.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return C.H.useEffect(e,t)},e.useEffectEvent=function(e){return C.H.useEffectEvent(e)},e.useId=function(){return C.H.useId()},e.useImperativeHandle=function(e,t,n){return C.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return C.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return C.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return C.H.useMemo(e,t)},e.useOptimistic=function(e,t){return C.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return C.H.useReducer(e,t,n)},e.useRef=function(e){return C.H.useRef(e)},e.useState=function(e){return C.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return C.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return C.H.useTransition()},e.version=`19.3.1`})),i=e(((e,t)=>{t.exports=r()})),a=e((e=>{var t=i();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var a={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},o=Symbol.for(`react.portal`),s=Symbol.for(`react.recoverable`),c=Symbol.for(`react.optimistic_key`);function l(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:r==null?null:r===c?c:``+r,children:e,containerInfo:t,implementation:n}}var u=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=a,e.browser=function(e){return{$$typeof:s,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return l(e,t,null,r)},e.flushSync=function(e){var t=u.T,n=a.p;try{if(u.T=null,a.p=2,e)return e()}finally{u.T=t,a.p=n,a.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,a.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&a.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),i=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?a.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:i,fetchPriority:o}):n===`script`&&a.d.X(e,{crossOrigin:r,integrity:i,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);a.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??a.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);a.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);a.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else a.d.m(e)}},e.requestFormReset=function(e){a.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return u.H.useFormState(e,t,n)},e.useFormStatus=function(){return u.H.useHostTransitionStatus()},e.version=`19.3.1`})),o=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=a()})),s=e((e=>{var t=n(),r=i(),a=o();function s(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function c(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function l(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function u(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function d(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function f(e){if(l(e)!==e)throw Error(s(188))}function p(e){var t=e.alternate;if(!t){if(t=l(e),t===null)throw Error(s(188));return t===e?e:null}for(var n=e,r=t;;){var i=n.return;if(i===null)break;var a=i.alternate;if(a===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===a.child){for(a=i.child;a;){if(a===n)return f(i),e;if(a===r)return f(i),t;a=a.sibling}throw Error(s(188))}if(n.return!==r.return)n=i,r=a;else{for(var o=!1,c=i.child;c;){if(c===n){o=!0,n=i,r=a;break}if(c===r){o=!0,r=i,n=a;break}c=c.sibling}if(!o){for(c=a.child;c;){if(c===n){o=!0,n=a,r=i;break}if(c===r){o=!0,r=a,n=i;break}c=c.sibling}if(!o)throw Error(s(189))}}if(n.alternate!==r)throw Error(s(190))}if(n.tag!==3)throw Error(s(188));return n.stateNode.current===n?e:t}function m(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=m(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var ee=null,te=null;function x(e,t,n){return e===n||e===t&&(ee=e,!0)}function S(e,t,n){return e===n?(te=e,!1):e===t&&(te!==null&&(ee=e),!0)}function C(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function w(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,ne=Symbol.for(`react.element`),re=Symbol.for(`react.transitional.element`),ie=Symbol.for(`react.portal`),E=Symbol.for(`react.fragment`),D=Symbol.for(`react.strict_mode`),ae=Symbol.for(`react.profiler`),oe=Symbol.for(`react.consumer`),O=Symbol.for(`react.context`),se=Symbol.for(`react.forward_ref`),ce=Symbol.for(`react.suspense`),le=Symbol.for(`react.suspense_list`),ue=Symbol.for(`react.memo`),de=Symbol.for(`react.lazy`),fe=Symbol.for(`react.activity`),pe=Symbol.for(`react.legacy_hidden`),me=Symbol.for(`react.memo_cache_sentinel`),he=Symbol.for(`react.view_transition`),ge=Symbol.for(`react.recoverable`),_e=Symbol.iterator;function ve(e){return typeof e!=`object`||!e?null:(e=_e&&e[_e]||e[`@@iterator`],typeof e==`function`?e:null)}var ye=Symbol.for(`react.client.reference`);function k(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===ye?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case E:return`Fragment`;case ae:return`Profiler`;case D:return`StrictMode`;case ce:return`Suspense`;case le:return`SuspenseList`;case fe:return`Activity`;case he:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ie:return`Portal`;case O:return e.displayName||`Context`;case oe:return(e._context.displayName||`Context`)+`.Consumer`;case se:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ue:return t=e.displayName||null,t===null?k(e.type)||`Memo`:t;case de:t=e._payload,e=e._init;try{return k(e(t))}catch{}}return null}var be=Array.isArray,A=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,j=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xe={pending:!1,data:null,method:null,action:null},Se=[],Ce=-1;function we(e){return{current:e}}function Te(e){0>Ce||(e.current=Se[Ce],Se[Ce]=null,Ce--)}function M(e,t){Ce++,Se[Ce]=e.current,e.current=t}var Ee=we(null),De=we(null),Oe=we(null),ke=we(null);function Ae(e,t){switch(M(Oe,t),M(De,e),M(Ee,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Te(Ee),M(Ee,e)}function je(){Te(Ee),Te(De),Te(Oe)}function Me(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,M(ke,e)),t=Ee.current;var n=dp(t,e.type);t!==n&&(M(De,e),M(Ee,n))}function Ne(e){De.current===e&&(Te(Ee),Te(De)),ke.current===e&&(Te(ke),sh._currentValue=xe)}var Pe,Fe;function Ie(e){if(Pe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Pe=t&&t[1]||``,Fe=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Pe+e+Fe}var Le=!1;function Re(e,t){if(!e||Le)return``;Le=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Le=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ie(n):``}function ze(e,t){switch(e.tag){case 26:case 27:case 5:return Ie(e.type);case 16:return Ie(`Lazy`);case 13:return e.child!==t&&t!==null?Ie(`Suspense Fallback`):Ie(`Suspense`);case 19:return Ie(`SuspenseList`);case 0:case 15:return Re(e.type,!1);case 11:return Re(e.type.render,!1);case 1:return Re(e.type,!0);case 31:return Ie(`Activity`);case 30:return Ie(`ViewTransition`);default:return``}}function Be(e){try{var t=``,n=null;do t+=ze(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ve=Object.prototype.hasOwnProperty,He=t.unstable_scheduleCallback,Ue=t.unstable_cancelCallback,We=t.unstable_shouldYield,Ge=t.unstable_requestPaint,Ke=t.unstable_now,qe=t.unstable_getCurrentPriorityLevel,Je=t.unstable_ImmediatePriority,Ye=t.unstable_UserBlockingPriority,Xe=t.unstable_NormalPriority,Ze=t.unstable_LowPriority,Qe=t.unstable_IdlePriority,$e=t.log,et=t.unstable_setDisableYieldValue,tt=null,nt=null;function rt(e){if(typeof $e==`function`&&et(e),nt&&typeof nt.setStrictMode==`function`)try{nt.setStrictMode(tt,e)}catch{}}var it=Math.clz32?Math.clz32:st,at=Math.log,ot=Math.LN2;function st(e){return e>>>=0,e===0?32:31-(at(e)/ot|0)|0}var ct=256,lt=262144,ut=4194304;function dt(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function ft(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=dt(n))):i=dt(o):i=dt(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=dt(n))):i=dt(o)):i=dt(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function pt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function mt(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-it(n),i=1<<r;t|=e[r],n&=~i}return t}function ht(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function gt(){var e=ut;return ut<<=1,!(ut&62914560)&&(ut=4194304),e}function _t(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function vt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function yt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-it(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&bt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function bt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-it(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function xt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-it(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function N(e,t){var n=t&-t;return n=n&42?1:St(n),(n&(e.suspendedLanes|t))===0?n:0}function St(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Ct(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function wt(){var e=j.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Tt(e,t){var n=j.p;try{return j.p=e,t()}finally{j.p=n}}var Et=Math.random().toString(36).slice(2),Dt=`__reactFiber$`+Et,Ot=`__reactProps$`+Et,kt=`__reactContainer$`+Et,At=`__reactEvents$`+Et,jt=`__reactListeners$`+Et,Mt=`__reactHandles$`+Et,Nt=`__reactResources$`+Et,Pt=`__reactMarker$`+Et,Ft=`__reactLoad$`+Et;function It(e){delete e[Dt],delete e[Ot],delete e[jt],delete e[Mt]}function Lt(e){var t;if(t=e[Dt])return t;for(var n=e.parentNode;n;){if(t=n[kt]||n[Dt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Dt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Rt(e){if(e=e[Dt]||e[kt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function zt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(s(33))}function Bt(e){var t=e[Nt];return t||=e[Nt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function P(e){e[Pt]=!0}function Vt(e){e[Ft]=void 0}var Ht=new Set,Ut={};function Wt(e,t){Gt(e,t),Gt(e+`Capture`,t)}function Gt(e,t){for(Ut[e]=t,e=0;e<t.length;e++)Ht.add(t[e])}var Kt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),qt={},Jt={};function Yt(e){return Ve.call(Jt,e)?!0:Ve.call(qt,e)?!1:Kt.test(e)?Jt[e]=!0:(qt[e]=!0,!1)}var F=!1;function Xt(){var e=F;return F=!1,e}function Zt(e,t,n){if(Yt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Qt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function $t(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function en(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function tn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function nn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function rn(e){if(!e._valueTracker){var t=tn(e)?`checked`:`value`;e._valueTracker=nn(e,t,``+e[t])}}function an(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=tn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var on=/[\n"\\]/g;function sn(e){return e.replace(on,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function cn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+en(t)):e.value!==``+en(t)&&(e.value=``+en(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):un(e,en(n)):o===`number`&&e.value==t?un(e,en(e.value)):un(e,en(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+en(s):e.removeAttribute(`name`)}function ln(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){rn(e);return}n=n==null?``:``+en(n),t=t==null?n:``+en(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),rn(e)}function un(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function dn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+en(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fn(e,t,n){t!=null&&(t=``+en(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+en(n)}function pn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(s(92));if(be(r)){if(1<r.length)throw Error(s(93));r=r[0]}n=r}n??=``,t=n}n=en(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),rn(e)}function mn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var hn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function gn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||hn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function _n(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(s(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,F=!0);for(var i in t)r=t[i],t.hasOwnProperty(i)&&n[i]!==r&&(gn(e,i,r),F=!0)}else for(var a in t)t.hasOwnProperty(a)&&gn(e,a,t[a])}function vn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var yn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),bn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xn(e){return bn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Sn(){}var Cn=null;function wn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Tn=null,En=null;function Dn(e){var t=Rt(e);if(t&&(e=t.stateNode)){var n=e[Ot]||null;switch(e=t.stateNode,t.type){case`input`:if(cn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+sn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var i=r[Ot]||null;if(!i)throw Error(s(90));cn(r,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&an(r)}break;case`textarea`:fn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&dn(e,!!n.multiple,t,!1)}}}var On=!1;function kn(e,t,n){if(On)return e(t,n);On=!0;try{return e(t)}finally{if(On=!1,(Tn!==null||En!==null)&&(zd(),Tn&&(t=Tn,e=En,En=Tn=null,Dn(t),e)))for(t=0;t<e.length;t++)Dn(e[t])}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Ot]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(s(231,t,typeof n));return n}var jn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Mn=!1;if(jn)try{var Nn={};Object.defineProperty(Nn,"passive",{get:function(){Mn=!0}}),window.addEventListener(`test`,Nn,Nn),window.removeEventListener(`test`,Nn,Nn)}catch{Mn=!1}var Pn=null,Fn=null,In=null;function Ln(){if(In)return In;var e,t=Fn,n=t.length,r,i=`value`in Pn?Pn.value:Pn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return In=i.slice(e,1<r?1-r:void 0)}function Rn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function zn(){return!0}function Bn(){return!1}function Vn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?zn:Bn,this.isPropagationStopped=Bn,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=zn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=zn)},persist:function(){},isPersistent:zn}),t}var Hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Un=Vn(Hn),Wn=T({},Hn,{view:0,detail:0}),Gn=Vn(Wn),Kn,qn,Jn,Yn=T({},Wn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:or,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Jn&&(Jn&&e.type===`mousemove`?(Kn=e.screenX-Jn.screenX,qn=e.screenY-Jn.screenY):qn=Kn=0,Jn=e),Kn)},movementY:function(e){return`movementY`in e?e.movementY:qn}}),Xn=Vn(Yn),Zn=Vn(T({},Yn,{dataTransfer:0})),Qn=Vn(T({},Wn,{relatedTarget:0})),$n=Vn(T({},Hn,{animationName:0,elapsedTime:0,pseudoElement:0})),er=Vn(T({},Hn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),tr=Vn(T({},Hn,{data:0})),nr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},rr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ir={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ar(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ir[e])?!!t[e]:!1}function or(){return ar}var sr=Vn(T({},Wn,{key:function(e){if(e.key){var t=nr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Rn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?rr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:or,charCode:function(e){return e.type===`keypress`?Rn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Rn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),cr=Vn(T({},Yn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),lr=Vn(T({},Hn,{submitter:0})),ur=Vn(T({},Wn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:or})),dr=Vn(T({},Hn,{propertyName:0,elapsedTime:0,pseudoElement:0})),fr=Vn(T({},Yn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),pr=Vn(T({},Hn,{newState:0,oldState:0,source:0})),mr=[9,13,27,32],hr=jn&&`CompositionEvent`in window,gr=null;jn&&`documentMode`in document&&(gr=document.documentMode);var _r=jn&&`TextEvent`in window&&!gr,vr=jn&&(!hr||gr&&8<gr&&11>=gr),yr=` `,br=!1;function xr(e,t){switch(e){case`keyup`:return mr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Sr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var Cr=!1;function wr(e,t){switch(e){case`compositionend`:return Sr(t);case`keypress`:return t.which===32?(br=!0,yr):null;case`textInput`:return e=t.data,e===yr&&br?null:e;default:return null}}function Tr(e,t){if(Cr)return e===`compositionend`||!hr&&xr(e,t)?(e=Ln(),In=Fn=Pn=null,Cr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return vr&&t.locale!==`ko`?null:t.data;default:return null}}var Er={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!Er[e.type]:t===`textarea`}function Or(e,t,n,r){Tn?En?En.push(r):En=[r]:Tn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Un(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var kr=null,Ar=null;function jr(e){Vf(e,0)}function Mr(e){if(an(zt(e)))return e}function Nr(e,t){if(e===`change`)return t}var Pr=!1;if(jn){var Fr;if(jn){var Ir=`oninput`in document;if(!Ir){var Lr=document.createElement(`div`);Lr.setAttribute(`oninput`,`return;`),Ir=typeof Lr.oninput==`function`}Fr=Ir}else Fr=!1;Pr=Fr&&(!document.documentMode||9<document.documentMode)}function Rr(){kr&&(kr.detachEvent(`onpropertychange`,zr),Ar=kr=null)}function zr(e){if(e.propertyName===`value`&&Mr(Ar)){var t=[];Or(t,Ar,e,wn(e)),kn(jr,t)}}function Br(e,t,n){e===`focusin`?(Rr(),kr=t,Ar=n,kr.attachEvent(`onpropertychange`,zr)):e===`focusout`&&Rr()}function Vr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Mr(Ar)}function Hr(e,t){if(e===`click`)return Mr(t)}function Ur(e,t){if(e===`input`||e===`change`)return Mr(t)}function Wr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Gr=typeof Object.is==`function`?Object.is:Wr;function Kr(e,t){if(Gr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ve.call(t,i)||!Gr(e[i],t[i]))return!1}return!0}function qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yr(e,t){var n=Jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Jr(n)}}function Xr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Zr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=qr(e.document)}return t}function Qr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var $r=jn&&`documentMode`in document&&11>=document.documentMode,ei=null,ti=null,ni=null,ri=!1;function ii(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ri||ei==null||ei!==qr(r)||(r=ei,`selectionStart`in r&&Qr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ni&&Kr(ni,r)||(ni=r,r=Jf(ti,`onSelect`),0<r.length&&(t=new Un(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ei)))}function ai(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var oi={animationend:ai(`Animation`,`AnimationEnd`),animationiteration:ai(`Animation`,`AnimationIteration`),animationstart:ai(`Animation`,`AnimationStart`),transitionrun:ai(`Transition`,`TransitionRun`),transitionstart:ai(`Transition`,`TransitionStart`),transitioncancel:ai(`Transition`,`TransitionCancel`),transitionend:ai(`Transition`,`TransitionEnd`)},si={},ci={};jn&&(ci=document.createElement(`div`).style,`AnimationEvent`in window||(delete oi.animationend.animation,delete oi.animationiteration.animation,delete oi.animationstart.animation),`TransitionEvent`in window||delete oi.transitionend.transition);function li(e){if(si[e])return si[e];if(!oi[e])return e;var t=oi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ci)return si[e]=t[n];return e}var ui=li(`animationend`),di=li(`animationiteration`),fi=li(`animationstart`),pi=li(`transitionrun`),mi=li(`transitionstart`),hi=li(`transitioncancel`),gi=li(`transitionend`),_i=new Map,vi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);vi.push(`scrollEnd`);function yi(e,t){_i.set(e,t),Wt(t,[e])}var bi=0;function xi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=bi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Si(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ci(e,t){return e=Si(e),t=Si(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var wi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ti=[],Ei=0,Di=0;function Oi(){for(var e=Ei,t=Di=Ei=0;t<e;){var n=Ti[t];Ti[t++]=null;var r=Ti[t];Ti[t++]=null;var i=Ti[t];Ti[t++]=null;var a=Ti[t];if(Ti[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Mi(n,i,a)}}function ki(e,t,n,r){Ti[Ei++]=e,Ti[Ei++]=t,Ti[Ei++]=n,Ti[Ei++]=r,Di|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ai(e,t,n,r){return ki(e,t,n,r),Ni(e)}function ji(e,t){return ki(e,null,null,t),Ni(e)}function Mi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-it(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function Ni(e){if(50<kd)throw kd=0,Ad=null,Error(s(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Pi={};function Fi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ii(e,t,n,r){return new Fi(e,t,n,r)}function Li(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ri(e,t){var n=e.alternate;return n===null?(n=Ii(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function zi(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Bi(e,t,n,r,i,a){var o=0;if(r=e,typeof r==`function`)Li(r)&&(o=1);else if(typeof r==`string`)o=qm(e,n,Ee.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case fe:return e=Ii(31,n,t,i),e.elementType=fe,e.lanes=a,e;case E:return Vi(n.children,i,a,t);case D:o=8,i|=24;break;case ae:return e=Ii(12,n,t,i|2),e.elementType=ae,e.lanes=a,e;case ce:return e=Ii(13,n,t,i),e.elementType=ce,e.lanes=a,e;case le:return e=Ii(19,n,t,i),e.elementType=le,e.lanes=a,e;case pe:case he:return e=i|32,e=Ii(30,n,t,e),e.elementType=he,e.lanes=a,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case O:o=10;break e;case oe:o=9;break e;case se:o=11;break e;case ue:o=14;break e;case de:o=16,r=null;break e}o=29,n=Error(s(130,e===null?`null`:typeof e,``)),r=null}return t=Ii(o,n,t,i),t.elementType=e,t.type=r,t.lanes=a,t}function Vi(e,t,n,r){return e=Ii(7,e,r,t),e.lanes=n,e}function Hi(e,t,n){return e=Ii(6,e,null,t),e.lanes=n,e}function Ui(e){var t=Ii(18,null,null,0);return t.stateNode=e,t}function Wi(e,t,n){return t=Ii(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Gi=new WeakMap;function Ki(e,t){if(typeof e==`object`&&e){var n=Gi.get(e);return n===void 0?(t={value:e,source:t,stack:Be(t)},Gi.set(e,t),t):n}return{value:e,source:t,stack:Be(t)}}var qi=[],Ji=0,Yi=null,Xi=0,Zi=[],Qi=0,$i=null,ea=1,ta=``;function na(e,t){qi[Ji++]=Xi,qi[Ji++]=Yi,Yi=e,Xi=t}function ra(e,t,n){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,$i=e;var r=ea;e=ta;var i=32-it(r)-1;r&=~(1<<i),n+=1;var a=32-it(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,ea=1<<32-it(t)+i|n<<i|r,ta=a+e}else ea=1<<a|n<<i|r,ta=e}function ia(e){e.return!==null&&(na(e,1),ra(e,1,0))}function aa(e){for(;e===Yi;)Yi=qi[--Ji],qi[Ji]=null,Xi=qi[--Ji],qi[Ji]=null;for(;e===$i;)$i=Zi[--Qi],Zi[Qi]=null,ta=Zi[--Qi],Zi[Qi]=null,ea=Zi[--Qi],Zi[Qi]=null}function oa(e,t){Zi[Qi++]=ea,Zi[Qi++]=ta,Zi[Qi++]=$i,ea=t.id,ta=t.overflow,$i=e}var sa=null,I=null,L=!1,ca=null,la=!1,ua=Error(s(519));function da(e){throw _a(Ki(Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ua}function fa(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Dt]=e,t[Ot]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),ln(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),pn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Sn),t=!0):t=!1,t||da(e,!0)}function pa(e){for(sa=e.return;sa;)switch(sa.tag){case 5:case 31:case 13:la=!1;return;case 27:case 3:la=!0;return;default:sa=sa.return}}function ma(e){if(e!==sa)return!1;if(!L)return pa(e),L=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&I&&da(e),pa(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));I=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(317));I=dm(e)}else t===27?(t=I,Sp(e.type)?(e=um,um=null,I=e):I=t):I=sa?lm(e.stateNode.nextSibling):null;return!0}function ha(){I=sa=null,L=!1}function ga(){var e=ca;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),ca=null),e}function _a(e){ca===null?ca=[e]:ca.push(e)}var va=we(null),ya=null,ba=null;function xa(e,t,n){M(va,t._currentValue),t._currentValue=n}function Sa(e){e._currentValue=va.current,Te(va)}function Ca(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function wa(e,t,n,r){var i=e.child;for(i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){var o=i.child;a=a.firstContext;e:for(;a!==null;){var c=a;a=i;for(var l=0;l<t.length;l++)if(c.context===t[l]){a.lanes|=n,c=a.alternate,c!==null&&(c.lanes|=n),Ca(a.return,n,e),r||(o=null);break e}a=c.next}}else if(i.tag===18){if(o=i.return,o===null)throw Error(s(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Ca(o,n,e),o=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Ca(i.return,n,e),o=i.child,o=o===null?null:o.sibling):o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}}function Ta(e,t,n,r){e=null;for(var i=t,a=!1;i!==null;){if(!a){if(i.flags&524288)a=!0;else if(i.flags&262144)break}if(i.tag===10){var o=i.alternate;if(o===null)throw Error(s(387));if(o=o.memoizedProps,o!==null){var c=i.type;Gr(i.pendingProps.value,o.value)||(e===null?e=[c]:e.push(c))}}else if(i===ke.current){if(o=i.alternate,o===null)throw Error(s(387));o.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}i=i.return}return e!==null&&wa(t,e,n,r),t.flags|=262144,e!==null}function Ea(e){for(e=e.firstContext;e!==null;){if(!Gr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Da(e){ya=e,ba=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Oa(e){return Aa(ya,e)}function ka(e,t){return ya===null&&Da(e),Aa(e,t)}function Aa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ba===null){if(e===null)throw Error(s(308));ba=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ba=ba.next=t;return n}var ja=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Ma=t.unstable_scheduleCallback,Na=t.unstable_NormalPriority,Pa={$$typeof:O,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Fa(){return{controller:new ja,data:new Map,refCount:0}}function Ia(e){e.refCount--,e.refCount===0&&Ma(Na,function(){e.controller.abort()})}function La(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ra=null;function za(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ba=null,Va=0,Ha=0,Ua=null;function Wa(e,t){if(Ba===null){var n=Ba=[];Va=0,Ha=Pf(),Ua={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return Va++,t.then(Ga,Ga),t}function Ga(){if(--Va===0&&(Ra=null,Ba!==null)){Ua!==null&&(Ua.status=`fulfilled`);var e=Ba;Ba=null,Ha=0,Ua=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Ka(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var qa=A.S;A.S=function(e,t){if(gd=Ke(),typeof t==`object`&&t&&typeof t.then==`function`&&Wa(e,t),Ra!==null)for(var n=bf;n!==null;)La(n,Ra),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)La(r,n),r=r.next;if(Ha!==0){r=Ra,r===null&&(r=Ra=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}qa!==null&&qa(e,t)};var Ja=we(null);function Ya(){var e=Ja.current;return e===null?G.pooledCache:e}function Xa(e,t){t===null?M(Ja,Ja.current):M(Ja,t.pool)}function Za(){var e=Ya();return e===null?null:{parent:Pa._currentValue,pool:e}}var Qa=Error(s(460)),$a=Error(s(474)),eo=Error(s(542)),to={then:function(){}};function no(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ro(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Sn,Sn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,so(e),e===void 0&&!(`reason`in t)?Error(s(600)):e;default:if(typeof t.status==`string`)t.then(Sn,Sn);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,so(e),e}throw ao=t,Qa}}function io(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ao=e,Qa):e}}var ao=null;function oo(){if(ao===null)throw Error(s(459));var e=ao;return ao=null,e}function so(e){if(e===Qa||e===eo)throw Error(s(483))}var co=null,lo=0;function uo(e){var t=lo;return lo+=1,co===null&&(co=[]),ro(co,e,t)}function fo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function po(e,t){throw t.$$typeof===ne?Error(s(525)):(e=Object.prototype.toString.call(t),Error(s(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function mo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function i(e,t){return e=Ri(e,t),e.index=0,e.sibling=null,e}function a(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function o(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Hi(n,e.mode,r),t.return=e,t):(t=i(t,n),t.return=e,t)}function l(e,t,n,r){var a=n.type;return a===E?(e=d(e,t,n.props.children,r,n.key),fo(e,n),e):t!==null&&(t.elementType===a||typeof a==`object`&&a&&a.$$typeof===de&&io(a)===t.type)?(t=i(t,n.props),fo(t,n),t.return=e,t):(t=Bi(n.type,n.key,n.props,null,e.mode,r),fo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Wi(n,e.mode,r),t.return=e,t):(t=i(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,a){return t===null||t.tag!==7?(t=Vi(n,e.mode,r,a),t.return=e,t):(t=i(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Hi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case re:return n=Bi(t.type,t.key,t.props,null,e.mode,n),fo(n,t),n.return=e,n;case ie:return t=Wi(t,e.mode,n),t.return=e,t;case de:return t=io(t),f(e,t,n)}if(be(t)||ve(t))return t=Vi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,uo(t),n);if(t.$$typeof===O)return f(e,ka(e,t),n);po(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case re:return n.key===i?l(e,t,n,r):null;case ie:return n.key===i?u(e,t,n,r):null;case de:return n=io(n),p(e,t,n,r)}if(be(n)||ve(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,uo(n),r);if(n.$$typeof===O)return p(e,t,ka(e,n),r);po(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case re:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ie:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case de:return r=io(r),m(e,t,n,r,i)}if(be(r)||ve(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,uo(r),i);if(r.$$typeof===O)return m(e,t,n,ka(t,r),i);po(t,r)}return null}function h(i,o,s,c){for(var l=null,u=null,d=o,h=o=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),o=a(_,o,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),L&&na(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(o=a(d,o,h),u===null?l=d:u.sibling=d,u=d);return L&&na(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),o=a(g,o,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),L&&na(i,h),l}function g(i,o,c,l){if(c==null)throw Error(s(151));for(var u=null,d=null,h=o,g=o=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(i,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(i,h),o=a(y,o,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(i,h),L&&na(i,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(i,v.value,l),v!==null&&(o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return L&&na(i,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,i,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),o=a(v,o,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(i,e)}),L&&na(i,g),u}function _(e,r,a,c){if(typeof a==`object`&&a&&a.type===E&&a.key===null&&a.props.ref===void 0&&(a=a.props.children),typeof a==`object`&&a){switch(a.$$typeof){case re:e:{for(var l=a.key;r!==null;){if(r.key===l){if(l=a.type,l===E){if(r.tag===7){n(e,r.sibling),c=i(r,a.props.children),fo(c,a),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===de&&io(l)===r.type){n(e,r.sibling),c=i(r,a.props),fo(c,a),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}a.type===E?(c=Vi(a.props.children,e.mode,c,a.key),fo(c,a),c.return=e,e=c):(c=Bi(a.type,a.key,a.props,null,e.mode,c),fo(c,a),c.return=e,e=c)}return o(e);case ie:e:{for(l=a.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===a.containerInfo&&r.stateNode.implementation===a.implementation){n(e,r.sibling),c=i(r,a.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Wi(a,e.mode,c),c.return=e,e=c}return o(e);case de:return a=io(a),_(e,r,a,c)}if(be(a))return h(e,r,a,c);if(ve(a)){if(l=ve(a),typeof l!=`function`)throw Error(s(150));return a=l.call(a),g(e,r,a,c)}if(typeof a.then==`function`)return _(e,r,uo(a),c);if(a.$$typeof===O)return _(e,r,ka(e,a),c);po(e,a)}return typeof a==`string`&&a!==``||typeof a==`number`||typeof a==`bigint`?(a=``+a,r!==null&&r.tag===6?(n(e,r.sibling),c=i(r,a),c.return=e,e=c):(n(e,r),c=Hi(a,e.mode,c),c.return=e,e=c),o(e)):n(e,r)}return function(e,t,n,r){try{lo=0;var i=_(e,t,n,r);return co=null,i}catch(t){if(t===Qa||t===eo)throw t;var a=Ii(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var ho=mo(!0),go=mo(!1),_o=!1;function vo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function yo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function bo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function xo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=Ni(e),Mi(e,null,n),t}return ki(e,r,t,n),Ni(e)}function So(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xt(e,n)}}function Co(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var wo=!1;function To(){if(wo){var e=Ua;if(e!==null)throw e}}function Eo(e,t,n,r){wo=!1;var i=e.updateQueue;_o=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(q&f)===f:(r&f)===f){f!==0&&f===Ha&&(wo=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=T({},d,f);break e;case 2:_o=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function Do(e,t){if(typeof e!=`function`)throw Error(s(191,e));e.call(t)}function Oo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Do(n[e],t)}var ko=we(null),Ao=we(0);function jo(e,t){e=od,M(Ao,e),M(ko,t),od=e|t.baseLanes}function Mo(){M(Ao,od),M(ko,ko.current)}function No(){od=Ao.current,Te(ko),Te(Ao)}var Po=we(null),Fo=null;function Io(e){var t=e.alternate;M(Vo,Vo.current&1),M(Po,e),Fo===null&&(t===null||ko.current!==null||t.memoizedState!==null)&&(Fo=e)}function Lo(e){M(Vo,Vo.current),M(Po,e),Fo===null&&(Fo=e)}function Ro(e){e.tag===22?(M(Vo,Vo.current),M(Po,e),Fo===null&&(Fo=e)):zo()}function zo(){M(Vo,Vo.current),M(Po,Po.current)}function Bo(e){Te(Po),Fo===e&&(Fo=null),Te(Vo)}var Vo=we(0);function Ho(e,t){M(Po,Po.current),M(Vo,t)}function Uo(e){Te(Vo),Te(Po),Fo===e&&(Fo=null)}function Wo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Go=0,R=null,z=null,Ko=null,qo=!1,Jo=!1,Yo=!1,Xo=0,Zo=0,Qo=null,$o=0;function B(){throw Error(s(321))}function es(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Gr(e[n],t[n]))return!1;return!0}function ts(e,t,n,r,i,a){return Go=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,A.H=e===null||e.memoizedState===null?vc:yc,Yo=!1,a=n(r,i),Yo=!1,Jo&&(a=rs(t,n,r,i)),ns(e),a}function ns(e){A.H=_c;var t=z!==null&&z.next!==null;if(Go=0,Ko=z=R=null,qo=!1,Zo=0,Qo=null,t)throw Error(s(300));e===null||Ic||(e=e.dependencies,e!==null&&Ea(e)&&(Ic=!0))}function rs(e,t,n,r){R=e;var i=0;do{if(Jo&&(Qo=null),Zo=0,Jo=!1,25<=i)throw Error(s(301));if(i+=1,Ko=z=null,e.updateQueue!=null){var a=e.updateQueue;a.lastEffect=null,a.events=null,a.stores=null,a.memoCache!=null&&(a.memoCache.index=0)}A.H=bc,a=t(n,r)}while(Jo);return a}function is(){var e=A.H,t=e.useState()[0];return t=typeof t.then==`function`?ds(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function as(){var e=Xo!==0;return Xo=0,e}function os(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function ss(e){if(qo){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}qo=!1}Go=0,Ko=z=R=null,Jo=!1,Zo=Xo=0,Qo=null}function cs(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e,Ko}function ls(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=Ko===null?R.memoizedState:Ko.next;if(t!==null)Ko=t,z=e;else{if(e===null)throw R.alternate===null?Error(s(467)):Error(s(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},Ko===null?R.memoizedState=Ko=e:Ko=Ko.next=e}return Ko}function us(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ds(e){var t=Zo;return Zo+=1,Qo===null&&(Qo=[]),e=ro(Qo,e,t),t=R,(Ko===null?t.memoizedState:Ko.next)===null&&(t=t.alternate,A.H=t===null||t.memoizedState===null?vc:yc),e}function fs(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return ds(e);if(e.$$typeof===ge)return;if(e.$$typeof===O)return Oa(e)}throw Error(s(438,String(e)))}function ps(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=us(),R.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=me;return t.index++,n}function ms(e,t){return typeof t==`function`?t(e):t}function hs(e){return gs(ls(),z,e)}function gs(e,t,n){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=n;var i=e.baseQueue,a=r.pending;if(a!==null){if(i!==null){var o=i.next;i.next=a.next,a.next=o}t.baseQueue=i=a,r.pending=null}if(a=e.baseState,i===null)e.memoizedState=a;else{t=i.next;var c=o=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Go&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ha&&(d=!0);else if((Go&p)===p){u=u.next,p===Ha&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,o=a):l=l.next=f,R.lanes|=p,sd|=p;f=u.action,Yo&&n(a,f),a=u.hasEagerState?u.eagerState:n(a,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,o=a):l=l.next=p,R.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?o=a:l.next=c,!Gr(a,e.memoizedState)&&(Ic=!0,d&&(n=Ua,n!==null)))throw n;e.memoizedState=a,e.baseState=o,e.baseQueue=l,r.lastRenderedState=a}return i===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function _s(e){var t=ls(),n=t.queue;if(n===null)throw Error(s(311));n.lastRenderedReducer=e;var r=n.dispatch,i=n.pending,a=t.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do a=e(a,o.action),o=o.next;while(o!==i);Gr(a,t.memoizedState)||(Ic=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),n.lastRenderedState=a}return[a,r]}function vs(e,t,n){var r=R,i=ls(),a=L;if(a){if(n===void 0)throw Error(s(407));n=n()}else n=t();var o=!Gr((z||i).memoizedState,n);if(o&&(i.memoizedState=n,Ic=!0),i=i.queue,Us(xs.bind(null,r,i,e),[e]),e=i.getSnapshot!==t||o||Ko!==null&&!!(Ko.memoizedState.tag&1),Rs(e?9:8,{destroy:void 0},bs.bind(null,r,i,n,t),null),e){if(r.flags|=2048,G===null)throw Error(s(349));a||Go&127||ys(r,t,n)}return n}function ys(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=R.updateQueue,t===null?(t=us(),R.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function bs(e,t,n,r){t.value=n,t.getSnapshot=r,Ss(t)&&Cs(e)}function xs(e,t,n){return n(function(){Ss(t)&&Cs(e)})}function Ss(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Gr(e,n)}catch{return!0}}function Cs(e){var t=ji(e,2);t!==null&&Pd(t,e,2)}function ws(e){var t=cs();if(typeof e==`function`){var n=e;if(e=n(),Yo){rt(!0);try{n()}finally{rt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:e},t}function Ts(e,t,n,r){return e.baseState=n,gs(e,z,typeof r==`function`?r:ms)}function Es(e,t,n,r,i){if(mc(e))throw Error(s(485));if(e=t.action,e!==null){var a={payload:i,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){a.listeners.push(e)}};A.T===null?a.isTransition=!1:n(!0),r(a),n=t.pending,n===null?(a.next=t.pending=a,Ds(t,a)):(a.next=n.next,t.pending=n.next=a)}}function Ds(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=A.T,o={};o.types=a===null?null:a.types,A.T=o;try{var s=n(i,r),c=A.S;c!==null&&c(o,s),Os(e,t,s)}catch(n){As(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),A.T=a}}else try{a=n(i,r),Os(e,t,a)}catch(n){As(e,t,n)}}function Os(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){ks(e,t,n)},function(n){return As(e,t,n)}):ks(e,t,n)}function ks(e,t,n){t.status=`fulfilled`,t.value=n,js(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Ds(e,n)))}function As(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,js(t),t=t.next;while(t!==r)}e.action=null}function js(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function Ms(e,t){return t}function Ns(e,t){if(L){var n=G.formState;if(n!==null){e:{var r=R;if(L){if(I){t:{for(var i=I,a=la;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){I=lm(i.nextSibling),r=i.data===`F!`;break e}}da(r)}r=!1}r&&(t=n[0])}}return n=cs(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ms,lastRenderedState:t},n.queue=r,n=dc.bind(null,R,r),r.dispatch=n,r=ws(!1),a=pc.bind(null,R,!1,r.queue),r=cs(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Es.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ps(e){return Fs(ls(),z,e)}function Fs(e,t,n){if(t=gs(e,t,Ms)[0],e=hs(ms)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=ds(t)}catch(e){throw e===Qa?eo:e}else r=t;t=ls();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,Rs(9,{destroy:void 0},Is.bind(null,i,n),null)),[r,a,e]}function Is(e,t){e.action=t}function Ls(e){var t=ls(),n=z;if(n!==null)return Fs(t,n,e);ls(),t=t.memoizedState,n=ls();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Rs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=R.updateQueue,t===null&&(t=us(),R.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function zs(){return ls().memoizedState}function Bs(e,t,n,r){var i=cs();R.flags|=e,i.memoizedState=Rs(1|t,{destroy:void 0},n,r===void 0?null:r)}function Vs(e,t,n,r){var i=ls();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&es(r,z.memoizedState.deps)?i.memoizedState=Rs(t,a,n,r):(R.flags|=e,i.memoizedState=Rs(1|t,a,n,r))}function Hs(e,t){Bs(8390656,8,e,t)}function Us(e,t){Vs(2048,8,e,t)}function Ws(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=us(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Gs(e){var t=ls().memoizedState;return Ws({ref:t,nextImpl:e}),function(){if(W&2)throw Error(s(440));return t.impl.apply(void 0,arguments)}}function Ks(e,t){return Vs(4,2,e,t)}function qs(e,t){return Vs(4,4,e,t)}function Js(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Ys(e,t,n){n=n==null?null:n.concat([e]),Vs(4,4,Js.bind(null,t,e),n)}function Xs(){}function Zs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&es(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Qs(e,t){var n=ls();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&es(t,r[1]))return r[0];if(r=e(),Yo){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r}function $s(e,t,n){return n===void 0||Go&0x40000000&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),R.lanes|=e,sd|=e,n)}function ec(e,t,n,r){return Gr(n,t)?n:ko.current===null?!(Go&106)||Go&0x40000000&&!(q&261930)?(Ic=!0,e.memoizedState=n):(e=Md(),R.lanes|=e,sd|=e,t):(e=$s(e,n,r),Gr(e,t)||(Ic=!0),e)}function tc(e,t,n,r,i){var a=j.p;j.p=a!==0&&8>a?a:8;var o=A.T,s={};s.types=o===null?null:o.types,A.T=s,pc(e,!1,t,n);try{var c=i(),l=A.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?fc(e,t,Ka(c,r),jd(e)):fc(e,t,r,jd(e))}catch(n){fc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{j.p=a,o!==null&&s.types!==null&&(o.types=s.types),A.T=o}}function nc(){}function rc(e,t,n,r){if(e.tag!==5)throw Error(s(476));tc(e,ic(e).queue,t,xe,n===null?nc:function(){return ac(e),n(r)})}function ic(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:xe,baseState:xe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:xe},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ms,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ac(e){var t=ic(e);t.next===null&&(t=e.alternate.memoizedState),fc(e,t.next.queue,{},jd())}function oc(){return Oa(sh)}function sc(){return ls().memoizedState}function cc(){return ls().memoizedState}function lc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=bo(n);var r=xo(t,e,n);r!==null&&(Pd(r,t,n),So(r,t,n)),t={cache:Fa()},e.payload=t;return}t=t.return}}function uc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},mc(e)?hc(t,n):(n=Ai(e,t,n,r),n!==null&&(Pd(n,e,r),gc(n,t,r)))}function dc(e,t,n){fc(e,t,n,jd())}function fc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(mc(e))hc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Gr(s,o))return ki(e,t,i,0),G===null&&Oi(),!1}catch{}if(n=Ai(e,t,i,r),n!==null)return Pd(n,e,r),gc(n,t,r),!0}return!1}function pc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},mc(e)){if(t)throw Error(s(479))}else t=Ai(e,n,r,2),t!==null&&Pd(t,e,2)}function mc(e){var t=e.alternate;return e===R||t!==null&&t===R}function hc(e,t){Jo=qo=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function gc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,xt(e,n)}}var _c={readContext:Oa,use:fs,useCallback:B,useContext:B,useEffect:B,useImperativeHandle:B,useLayoutEffect:B,useInsertionEffect:B,useMemo:B,useReducer:B,useRef:B,useState:B,useDebugValue:B,useDeferredValue:B,useTransition:B,useSyncExternalStore:B,useId:B,useHostTransitionStatus:B,useFormState:B,useActionState:B,useOptimistic:B,useMemoCache:B,useCacheRefresh:B,useEffectEvent:B},vc={readContext:Oa,use:fs,useCallback:function(e,t){return cs().memoizedState=[e,t===void 0?null:t],e},useContext:Oa,useEffect:Hs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),Bs(4194308,4,Js.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Bs(4194308,4,e,t)},useInsertionEffect:function(e,t){Bs(4,2,e,t)},useMemo:function(e,t){var n=cs();t=t===void 0?null:t;var r=e();if(Yo){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=cs();if(n!==void 0){var i=n(t);if(Yo){rt(!0);try{n(t)}finally{rt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=uc.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=cs();return e={current:e},t.memoizedState=e},useState:function(e){e=ws(e);var t=e.queue,n=dc.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Xs,useDeferredValue:function(e,t){return $s(cs(),e,t)},useTransition:function(){var e=ws(!1);return e=tc.bind(null,R,e.queue,!0,!1),cs().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,i=cs();if(L){if(n===void 0)throw Error(s(407));n=n()}else{if(n=t(),G===null)throw Error(s(349));q&127||ys(r,t,n)}i.memoizedState=n;var a={value:n,getSnapshot:t};return i.queue=a,Hs(xs.bind(null,r,a,e),[e]),r.flags|=2048,Rs(9,{destroy:void 0},bs.bind(null,r,a,n,t),null),n},useId:function(){var e=cs(),t=G.identifierPrefix;if(L){var n=ta,r=ea;n=(r&~(1<<32-it(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Xo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=$o++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:oc,useFormState:Ns,useActionState:Ns,useOptimistic:function(e){var t=cs();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=pc.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:ps,useCacheRefresh:function(){return cs().memoizedState=lc.bind(null,R)},useEffectEvent:function(e){var t=cs(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(s(440));return n.impl.apply(void 0,arguments)}}},yc={readContext:Oa,use:fs,useCallback:Zs,useContext:Oa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:hs,useRef:zs,useState:function(){return hs(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){return ec(ls(),z.memoizedState,e,t)},useTransition:function(){var e=hs(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ps,useActionState:Ps,useOptimistic:function(e,t){return Ts(ls(),z,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs},bc={readContext:Oa,use:fs,useCallback:Zs,useContext:Oa,useEffect:Us,useImperativeHandle:Ys,useInsertionEffect:Ks,useLayoutEffect:qs,useMemo:Qs,useReducer:_s,useRef:zs,useState:function(){return _s(ms)},useDebugValue:Xs,useDeferredValue:function(e,t){var n=ls();return z===null?$s(n,e,t):ec(n,z.memoizedState,e,t)},useTransition:function(){var e=_s(ms)[0],t=ls().memoizedState;return[typeof e==`boolean`?e:ds(e),t]},useSyncExternalStore:vs,useId:sc,useHostTransitionStatus:oc,useFormState:Ls,useActionState:Ls,useOptimistic:function(e,t){var n=ls();return z===null?(n.baseState=e,[e,n.queue.dispatch]):Ts(n,z,e,t)},useMemoCache:ps,useCacheRefresh:cc,useEffectEvent:Gs};function xc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Sc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=bo(r);i.payload=t,n!=null&&(i.callback=n),t=xo(e,i,r),t!==null&&(Pd(t,e,r),So(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=bo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=xo(e,i,r),t!==null&&(Pd(t,e,r),So(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=bo(n);r.tag=2,t!=null&&(r.callback=t),t=xo(e,r,n),t!==null&&(Pd(t,e,n),So(t,e,n))}};function Cc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Kr(n,r)||!Kr(i,a):!0}function wc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Sc.enqueueReplaceState(t,t.state,null)}function Tc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Ec(e){wi(e)}function Dc(e){console.error(e)}function Oc(e){wi(e)}function kc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function jc(e,t,n){return n=bo(n),n.tag=3,n.payload={element:null},n.callback=function(){kc(e,t)},n}function Mc(e){return e=bo(e),e.tag=3,e}function Nc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Ac(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Ac(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Pc(e,t,n,r,i){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ta(t,n,i,!0),n=Po.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Fo===null?Kd():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=i,r===to?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,i)),!1;case 22:return n.flags|=65536,r===to?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,i)),!1}throw Error(s(435,n.tag))}return mf(e,r,i),Kd(),!1}if(L)return t=Po.current,t===null?(r!==ua&&(t=Error(s(423),{cause:r}),_a(Ki(t,n))),e=e.current.alternate,e.flags|=65536,i&=-i,e.lanes|=i,r=Ki(r,n),i=jc(e.stateNode,r,i),Co(e,i),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=i,r!==ua&&(e=Error(s(422),{cause:r}),_a(Ki(e,n)))),!1;var a=Error(s(520),{cause:r});if(a=Ki(a,n),fd===null?fd=[a]:fd.push(a),Y!==4&&(Y=2),t===null)return!0;r=Ki(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=i&-i,n.lanes|=e,e=jc(n.stateNode,r,e),Co(n,e),!1;case 1:if(t=n.type,a=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||a!==null&&typeof a.componentDidCatch==`function`&&(yd===null||!yd.has(a))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Mc(i),Nc(i,e,n,r),Co(n,i),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Fc=Error(s(461)),Ic=!1;function Lc(e,t,n,r){t.child=e===null?go(t,null,n,r):ho(t,e.child,n,r)}function Rc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Da(t),r=ts(e,t,n,o,a,i),s=as(),e!==null&&!Ic?(os(e,t,i),fl(e,t,i)):(L&&s&&ia(t),t.flags|=1,Lc(e,t,r,i),t.child)}function zc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Li(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,Bc(e,t,a,r,i)):(e=Bi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!pl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Kr:n,n(o,r)&&e.ref===t.ref)return fl(e,t,i)}return t.flags|=1,e=Ri(a,r),e.ref=t.ref,e.return=t,t.child=e}function Bc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Kr(a,r)&&e.ref===t.ref){if(Ic=!1,t.pendingProps=r=a,pl(e,i))e.flags&131072&&(Ic=!0);else return t.lanes=e.lanes,fl(e,t,i)}}return Jc(e,t,n,r,i)}function Vc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Uc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Xa(t,a===null?null:a.cachePool),a===null?Mo():jo(t,a),Ro(t);else return r=t.lanes=536870912,Uc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Xa(t,null),Mo(),zo()):(Xa(t,a.cachePool),jo(t,a),zo(),t.memoizedState=null);return Lc(e,t,i,n),t.child}function Hc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Uc(e,t,n,r,i){var a=Ya();return a=a===null?null:{parent:Pa._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Xa(t,null),Mo(),Ro(t),e!==null&&Ta(e,t,r,!0),t.childLanes=i,null}function Wc(e,t){return t=rl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Gc(e,t,n){return ho(t,e.child,null,n),e=Wc(t,t.pendingProps),e.flags|=2,Bo(t),t.memoizedState=null,e}function Kc(e,t,n){var r=t.pendingProps,i=!!(t.flags&128);if(t.flags&=-129,e===null){if(L){if(r.mode===`hidden`)return e=Wc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Hc(null,e);if(Lo(t),(e=I)?(e=am(e,la),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Ui(e),n.return=t,t.child=n,sa=t,I=null)):e=null,e===null)throw da(t);return t.lanes=536870912,null}return Wc(t,r)}var a=e.memoizedState;if(a!==null){var o=a.dehydrated;if(Lo(t),i){if(t.flags&256)t.flags&=-257,t=Gc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(s(558))}else if(Ic||Ta(e,t,n,!1),i=(n&e.childLanes)!==0,Ic||i){if(ko.current===null){if(r=G,r!==null&&(o=N(r,n),o!==0&&o!==a.retryLane))throw a.retryLane=o,ji(e,o),Pd(r,e,o),Fc;Kd()}t=Gc(e,t,n)}else e=a.treeContext,I=lm(o.nextSibling),sa=t,L=!0,ca=null,la=!1,e!==null&&oa(t,e),t=Wc(t,r),t.flags|=0x8001000;return t}return e=Ri(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function qc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(s(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function Jc(e,t,n,r,i){return Da(t),n=ts(e,t,n,r,void 0,i),r=as(),e!==null&&!Ic?(os(e,t,i),fl(e,t,i)):(L&&r&&ia(t),t.flags|=1,Lc(e,t,n,i),t.child)}function Yc(e,t,n,r,i,a){return Da(t),t.updateQueue=null,n=rs(t,r,n,i),ns(e),r=as(),e!==null&&!Ic?(os(e,t,a),fl(e,t,a)):(L&&r&&ia(t),t.flags|=1,Lc(e,t,n,a),t.child)}function Xc(e,t,n,r,i){if(Da(t),t.stateNode===null){var a=Pi,o=n.contextType;typeof o==`object`&&o&&(a=Oa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Sc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},vo(t),o=n.contextType,a.context=typeof o==`object`&&o?Oa(o):Pi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(xc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Sc.enqueueReplaceState(a,a.state,null),Eo(t,r,a,i),To(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Tc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Pi,typeof u==`object`&&u&&(o=Oa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&wc(t,a,r,o),_o=!1;var f=t.memoizedState;a.state=f,Eo(t,r,a,i),To(),l=t.memoizedState,s||f!==l||_o?(typeof d==`function`&&(xc(t,n,d,r),l=t.memoizedState),(c=_o||Cc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,yo(e,t),o=t.memoizedProps,u=Tc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Pi,typeof l==`object`&&l&&(c=Oa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&wc(t,a,r,c),_o=!1,f=t.memoizedState,a.state=f,Eo(t,r,a,i),To();var p=t.memoizedState;o!==d||f!==p||_o||e!==null&&e.dependencies!==null&&Ea(e.dependencies)?(typeof s==`function`&&(xc(t,n,s,r),p=t.memoizedState),(u=_o||Cc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&Ea(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,qc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=ho(t,e.child,null,i),t.child=ho(t,null,n,i)):Lc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=fl(e,t,i),e}function Zc(e,t,n,r){return ha(),t.flags|=256,Lc(e,t,n,r),t.child}var Qc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $c(e){return{baseLanes:e,cachePool:Za()}}function el(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function tl(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(Vo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(L){if(i?Io(t):zo(),(e=I)?(e=am(e,la),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:$i===null?null:{id:ea,overflow:ta},retryLane:536870912,hydrationErrors:null},n=Ui(e),n.return=t,t.child=n,sa=t,I=null)):e=null,e===null)throw da(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(zo(),i=t.mode,a=rl({mode:`hidden`,children:a},i),r=Vi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=$c(n),r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(null,r)):(Io(t),nl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return al(e,t,a,o,r,c,s,n)}return i?(zo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ri(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Vi(i,a,n,null),i.flags|=2):i=Ri(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Hc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=$c(n):(a=i.cachePool,a===null?a=Za():(s=Pa._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=el(e,o,n),t.memoizedState=Qc,Hc(e.child,r)):(Io(t),n=e.child,e=n.sibling,n=Ri(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function nl(e,t){return t=rl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function rl(e,t){return e=Ii(22,e,null,t),e.lanes=0,e}function il(e,t,n){return ho(t,e.child,null,n),e=nl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function al(e,t,n,r,i,a,o,c){if(n)return t.flags&256?(Io(t),t.flags&=-257,il(e,t,c)):t.memoizedState===null?(zo(),a=i.fallback,o=t.mode,i=rl({mode:`visible`,children:i.children},o),a=Vi(a,o,c,null),a.flags|=2,i.return=t,a.return=t,i.sibling=a,t.child=i,ho(t,e.child,null,c),i=t.child,i.memoizedState=$c(c),i.childLanes=el(e,r,c),t.memoizedState=Qc,Hc(null,i)):(zo(),t.child=e.child,t.flags|=128,null);if(Io(t),sm(a)){if(r=a.nextSibling&&a.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(i=Error(s(419)),i.stack=``,i.digest=r,_a({value:i,source:null,stack:null})),il(e,t,c)}if(Ic||Ta(e,t,c,!1),r=(c&e.childLanes)!==0,Ic||r){if(ko.current!==null)return il(e,t,c);if(r=G,r!==null&&(i=N(r,c),i!==0&&i!==o.retryLane))throw o.retryLane=i,ji(e,i),Pd(r,e,i),Fc;return om(a)||Kd(),il(e,t,c)}return om(a)?(t.flags|=192,t.child=e.child,null):(e=o.treeContext,I=lm(a.nextSibling),sa=t,L=!0,ca=null,la=!1,e!==null&&oa(t,e),t=nl(t,i.children),t.flags|=0x8001000,t)}function ol(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),Ca(e.return,t,n)}function sl(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Wo(n)===null&&(t=e),e=e.sibling}return t}function cl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function ll(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ul(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=Vo.current;if(t.flags&128)return Ho(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Ho(t,o),i===`backwards`&&e!==null?(ll(e),Lc(e,t,r,n),ll(e)):Lc(e,t,r,n),r=L?Xi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&ol(e,n,t);else if(e.tag===19)ol(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,ll(t)),cl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Wo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}cl(t,!0,n,null,a,r);break;case`together`:cl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=sl(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),cl(t,!1,i,n,a,r)}return t.child}function dl(e,t,n){var r=t.pendingProps;return xa(t,t.type,r.value),Lc(e,t,r.children,n),t.child}function fl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ta(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(s(153));if(t.child!==null){for(e=t.child,n=Ri(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ri(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function pl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&Ea(e)))}function ml(e,t,n){switch(t.tag){case 3:Ae(t,t.stateNode.containerInfo),xa(t,Pa,e.memoizedState.cache),ha();break;case 27:case 5:Me(t);break;case 4:Ae(t,t.stateNode.containerInfo);break;case 10:xa(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Lo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Io(t),t.flags|=128,null;r=Ta(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?tl(e,t,n):(Io(t),e=fl(e,t,n),e===null?null:e.sibling)}Io(t);break;case 19:if(t.flags&128)return ul(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ta(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ul(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Ho(t,Vo.current),r)break;return null;case 22:return t.lanes=0,Vc(e,t,n,t.pendingProps);case 24:xa(t,Pa,e.memoizedState.cache)}return fl(e,t,n)}function hl(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Ic=!0;else{if(!pl(e,n)&&!(t.flags&128))return Ic=!1,ml(e,t,n);Ic=!!(e.flags&131072)}}else Ic=!1,L&&t.flags&1048576&&ra(t,Xi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=io(t.elementType),t.type=e,typeof e==`function`)Li(e)?(r=Tc(e,r),t.tag=1,t=Xc(null,t,e,r,n)):(t.tag=0,t=Jc(null,t,e,r,n));else{if(e!=null){var i=e.$$typeof;if(i===se){t.tag=11,t=Rc(null,t,e,r,n);break e}if(i===ue){t.tag=14,t=zc(null,t,e,r,n);break e}if(i===O){t.tag=10,t.type=e,t=dl(null,t,n);break e}}throw t=k(e)||e,Error(s(306,t,``))}}return t;case 0:return Jc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,i=Tc(r,t.pendingProps),Xc(e,t,r,i,n);case 3:e:{if(Ae(t,t.stateNode.containerInfo),e===null)throw Error(s(387));r=t.pendingProps;var a=t.memoizedState;i=a.element,yo(e,t),Eo(t,r,null,n);var o=t.memoizedState;if(r=o.cache,xa(t,Pa,r),r!==a.cache&&wa(t,[Pa],n,!0),To(),r=o.element,a.isDehydrated){if(a={element:r,isDehydrated:!1,cache:o.cache},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){t=Zc(e,t,r,n);break e}if(r!==i){i=Ki(Error(s(424)),t),_a(i),t=Zc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,I=lm(e.firstChild),sa=t,L=!0,ca=null,la=!0,n=go(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(ha(),r===i){t=fl(e,t,n);break e}Lc(e,t,r,n)}t=t.child}return t;case 26:return qc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:L||(t.stateNode=fp(t.type,t.pendingProps,Oe.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Me(t),e===null&&L&&(r=t.stateNode=hm(t.type,t.pendingProps,Oe.current),sa=t,la=!0,i=I,Sp(t.type)?(um=i,I=lm(r.firstChild)):I=i),Lc(e,t,t.pendingProps.children,n),qc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&L&&((i=r=I)&&(r=rm(r,t.type,t.pendingProps,la),r===null?i=!1:(t.stateNode=r,sa=t,I=lm(r.firstChild),la=!1,i=!0)),i||da(t)),Me(t),i=t.type,a=t.pendingProps,o=e===null?null:e.memoizedProps,r=a.children,pp(i,a)?r=null:o!==null&&pp(i,o)&&(t.flags|=32),t.memoizedState!==null&&(i=ts(e,t,is,null,null,n),sh._currentValue=i),qc(e,t),Lc(e,t,r,n),t.child;case 6:return e===null&&L&&((e=n=I)&&(n=im(n,t.pendingProps,la),n===null?e=!1:(t.stateNode=n,sa=t,I=null,e=!0)),e||da(t)),null;case 13:return tl(e,t,n);case 4:return Ae(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=ho(t,null,r,n):Lc(e,t,r,n),t.child;case 11:return Rc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,qc(e,t),Lc(e,t,r,n),t.child;case 8:case 12:return Lc(e,t,t.pendingProps.children,n),t.child;case 10:return dl(e,t,n);case 9:return i=t.type._context,r=t.pendingProps.children,Da(t),i=Oa(i),r=r(i),t.flags|=1,Lc(e,t,r,n),t.child;case 14:return zc(e,t,t.type,t.pendingProps,n);case 15:return Bc(e,t,t.type,t.pendingProps,n);case 19:return ul(e,t,n);case 31:return Kc(e,t,n);case 22:return Vc(e,t,n,t.pendingProps);case 24:return Da(t),r=Oa(Pa),e===null?(i=Ya(),i===null&&(i=G,a=Fa(),i.pooledCache=a,a.refCount++,a!==null&&(i.pooledCacheLanes|=n),i=a),t.memoizedState={parent:r,cache:i},vo(t),xa(t,Pa,i)):((e.lanes&n)!==0&&(yo(e,t),Eo(t,null,null,n),To()),i=e.memoizedState,a=t.memoizedState,i.parent===r?(r=a.cache,xa(t,Pa,r),r!==i.cache&&wa(t,[Pa],n,!0)):(i={parent:r,cache:r},t.memoizedState=i,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=i),xa(t,Pa,r))),Lc(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:L&&ia(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:qc(e,t),Lc(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(s(156,t.tag))}function gl(e){e.flags|=4}function _l(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ao=to,$a}}else e.flags&=-16777217}function vl(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ao=to,$a}}function yl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:gt(),e.lanes|=t,dd|=t)}function bl(e,t){if(!L)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function xl(e,t,n){var r=t.pendingProps;switch(aa(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Sa(Pa),je(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(ma(t)?gl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ga())),V(t),null;case 26:var i=t.type,a=t.memoizedState;return e===null?(gl(t),a===null?(V(t),_l(t,i,null,r,n)):(V(t),vl(t,a))):a?a===e.memoizedState?(V(t),t.flags&=-16777217):(gl(t),V(t),vl(t,a)):(e=e.memoizedProps,e!==r&&gl(t),V(t),_l(t,i,e,r,n)),null;case 27:if(Ne(t),n=Oe.current,i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}e=Ee.current,ma(t)?fa(t,e):(e=hm(i,r,n),t.stateNode=e,gl(t))}return V(t),t.subtreeFlags&=-33554433,null;case 5:if(Ne(t),i=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(!r){if(t.stateNode===null)throw Error(s(166));return V(t),t.subtreeFlags&=-33554433,null}if(a=Ee.current,ma(t))fa(t,a);else{var o=lp(Oe.current);switch(a){case 1:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case 2:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;default:switch(i){case`svg`:a=o.createElementNS(`http://www.w3.org/2000/svg`,i);break;case`math`:a=o.createElementNS(`http://www.w3.org/1998/Math/MathML`,i);break;case`script`:a=o.createElement(`div`),a.innerHTML=`<script><\/script>`,a=a.removeChild(a.firstChild);break;case`select`:a=typeof r.is==`string`?o.createElement(`select`,{is:r.is}):o.createElement(`select`),r.multiple?a.multiple=!0:r.size&&(a.size=r.size);break;default:a=typeof r.is==`string`?o.createElement(i,{is:r.is}):o.createElement(i)}}a[Dt]=t,a[Ot]=r;e:for(o=t.child;o!==null;){if(o.tag===5||o.tag===6)a.appendChild(o.stateNode);else if(o.tag!==4&&o.tag!==27&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===t)break;for(;o.sibling===null;){if(o.return===null||o.return===t)break e;o=o.return}o.sibling.return=o.return,o=o.sibling}switch(t.stateNode=a,np(a,i,r),i){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&gl(t)}}return V(t),t.subtreeFlags&=-33554433,_l(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&gl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(s(166));if(e=Oe.current,ma(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,i=sa,i!==null)switch(i.tag){case 27:case 5:r=i.memoizedProps}e[Dt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||da(t,!0)}else e=lp(e).createTextNode(r),e[Dt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=ma(t),n!==null){if(e===null){if(!r)throw Error(s(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(s(557));e[Dt]=t}else ha(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=ga(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Bo(t),t):(Bo(t),null);if(t.flags&128)throw Error(s(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(i=ma(t),r!==null&&r.dehydrated!==null){if(e===null){if(!i)throw Error(s(318));if(i=t.memoizedState,i=i===null?null:i.dehydrated,!i)throw Error(s(317));i[Dt]=t}else ha(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),i=!1}else i=ga(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=i),i=!0;if(!i)return t.flags&256?(Bo(t),t):(Bo(t),null)}return Bo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,i=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(i=r.alternate.memoizedState.cachePool.pool),a=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(a=r.memoizedState.cachePool.pool),a!==i&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),yl(t,t.updateQueue),V(t),null);case 4:return je(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,V(t),null;case 10:return Sa(t.type),V(t),null;case 19:if(Uo(t),r=t.memoizedState,r===null)return V(t),null;if(i=!!(t.flags&128),a=r.rendering,a===null){if(i)bl(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(a=Wo(e),a!==null){for(t.flags|=128,bl(r,!1),e=a.updateQueue,t.updateQueue=e,yl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)zi(n,e),n=n.sibling;return Ho(t,Vo.current&1|2),L&&na(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ke()>_d&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}}else{if(!i){if(e=Wo(a),e!==null){if(t.flags|=128,i=!0,e=e.updateQueue,t.updateQueue=e,yl(t,e),bl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!a.alternate&&!L)return V(t),null}else 2*Ke()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,i=!0,bl(r,!1),t.lanes=4194304)}r.isBackwards?(a.sibling=t.child,t.child=a):(e=r.last,e===null?t.child=a:e.sibling=a,r.last=a)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ke(),e.sibling=null,a=Vo.current,a=i?a&1|2:a&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||L?Ho(t,a):(n=a,M(Po,t),M(Vo,n),Fo===null&&(Fo=t)),L&&na(t,r.treeForkCount),e}return V(t),null;case 22:case 23:return Bo(t),No(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&yl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Te(Ja),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Sa(Pa),V(t),null;case 25:return null;case 30:return t.flags|=33554432,V(t),null}throw Error(s(156,t.tag))}function Sl(e,t){switch(aa(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Sa(Pa),je(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ne(t),null;case 31:if(t.memoizedState!==null){if(Bo(t),t.alternate===null)throw Error(s(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Bo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(s(340));ha()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Uo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return je(),null;case 10:return Sa(t.type),null;case 22:case 23:return Bo(t),No(),e!==null&&Te(Ja),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return Sa(Pa),null;default:return null}}function Cl(e,t){switch(aa(t),t.tag){case 3:Sa(Pa),je();break;case 26:case 27:case 5:Ne(t);break;case 4:je();break;case 31:t.memoizedState!==null&&Bo(t);break;case 13:Bo(t);break;case 19:Uo(t);break;case 10:Sa(t.type);break;case 22:case 23:Bo(t),No(),e!==null&&Te(Ja);break;case 24:Sa(Pa)}}function wl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Tl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function El(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Oo(t,n)}catch(t){Z(e,e.return,t)}}}function Dl(e,t,n){n.props=Tc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Ol(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=xi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function kl(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function Al(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function jl(e){for(var t=e.return;t!==null&&(Pl(t)&&em(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Ml(e){for(var t=e.return;t!==null&&(Pl(t)&&tm(e.stateNode,t.stateNode),!Nl(t));)t=t.return}function Nl(e){return e.tag===5||e.tag===3||e.tag===27}function Pl(e){return e&&e.tag===7&&e.stateNode!==null}function Fl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Il(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Ot]=t}catch(t){Z(e,e.return,t)}}function Ll(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Ll(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sn)),Al(e,r),F=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),Al(e,r),F=!0;else if(i!==4&&(i===27&&(Al(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Bl(e,t,n,r),e=e.sibling;e!==null;)Bl(e,t,n,r),e=e.sibling}function Vl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Dt]=e,t[Ot]=n}catch(t){Z(e,e.return,t)}}var Hl=!1,Ul=null;function Wl(e){(e.tag===30||e.subtreeFlags&33554432)&&(Hl=!0)}var Gl=null;function Kl(){var e=Gl;return Gl=null,e}var ql=0;function Jl(e,t,n,r,i){return ql=0,Yl(e.child,t,n,r,i)}function Yl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Hl=!0,Tp(o,ql===0?t:t+`_`+ql,n),ql++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Yl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Xl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Xl(e.child,t),e=e.sibling}function Zl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Zl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(s(544));var n=t.name;t=Ci(t.default,t.share),t!==`none`&&(Jl(e,n,t,null,!1)||Xl(e.child,!1))}e=e.sibling}}function Ql(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=xi(r,n),a=Ci(r.default,n.paired?r.share:r.enter);a===`none`?Zl(e):Jl(e,i,a,null,!1)?(Zl(e),n.paired||t||Nd(e,r.onEnter)):Xl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Ql(e,t),e=e.sibling;else Zl(e)}function $l(e){if(Ul!==null&&Ul.size!==0){var t=Ul;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ci(n.default,n.share);if(a!==`none`&&(Jl(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Xl(e.child,!1)),t.delete(r),t.size===0)break}}}$l(e)}e=e.sibling}}}function eu(e){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode),r=Ul===null?void 0:Ul.get(n),i=Ci(t.default,r===void 0?t.exit:t.share);i!==`none`&&(Jl(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Ul.delete(n),Nd(e,t.onShare)):Xl(e.child,!1)),Ul!==null&&$l(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)eu(e),e=e.sibling;else Ul!==null&&$l(e)}function tu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode);t=Ci(t.default,t.update),e.flags&=-5,t!==`none`&&Jl(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&tu(e);e=e.sibling}}function nu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Xl(e.child,!1))}nu(e)}e=e.sibling}}function ru(e){if(e.tag===30)e.stateNode.paired=null,Xl(e.child,!1),nu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)ru(e),e=e.sibling;else nu(e)}function iu(e){for(e=e.child;e!==null;)e.tag===30?Xl(e.child,!1):e.subtreeFlags&33554432&&iu(e),e=e.sibling}function au(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&ql<a.length){var l=a[ql],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,ql===0?n:n+`_`+ql,i),s&&e.flags&4||(Gl===null&&(Gl=[]),Gl.push(c,ql===0?r:r+`_`+ql,t.memoizedProps)),ql++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:au(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function ou(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=xi(n,r),a=Ci(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;ql=0,i=au(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&ou(e,t);e=e.sibling}}var su=!1,H=!1,cu=!1,lu=!1,uu=typeof WeakSet==`function`?WeakSet:Set,du=null,fu=!1,pu=!1,mu=!1,hu=!1;function gu(e,t,n){if(e=e.containerInfo,sp=gh,e=Zr(e),Qr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,du=t,t=n?9270:1024;du!==null;){if(e=du,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&eu(r[a]);if(e.alternate===null&&e.flags&2)n&&Wl(e),_u(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&eu(r),_u(n);continue}if(r!==null&&r.memoizedState!==null){n&&Wl(e),_u(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,du=r):(n&&tu(e),_u(n))}}Ul=null}function _u(e){for(;du!==null;){var t=du,n=e,r=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(i&1024&&r!==null){n=void 0,i=r.memoizedProps,r=r.memoizedState;var a=t.stateNode;try{var o=Tc(t.type,i);n=a.getSnapshotBeforeUpdate(o,r),a.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(i&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=xi(r.memoizedProps,r.stateNode),i=t.memoizedProps,i=Ci(i.default,i.update),i!==`none`&&Jl(r,n,i,r.memoizedState=[],!0));break;default:if(i&1024)throw Error(s(163))}if(r=t.sibling,r!==null){r.return=t.return,du=r;break}du=t.return}}function vu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Lu(e,n),r&4&&wl(5,n);break;case 1:if(Lu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=Tc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&El(n),r&512&&Ol(n,n.return);break;case 3:if(Lu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Oo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Vl(n);case 26:case 5:Lu(e,n),t===null&&r&4&&Fl(n),r&512&&Ol(n,n.return);break;case 12:Lu(e,n);break;case 31:Lu(e,n),r&4&&Eu(e,n);break;case 13:Lu(e,n),r&4&&Du(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||su,!r){var a=t!==null&&t.memoizedState!==null||H;t=su,i=H,su=r,(H=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),zu(e,n,r)):Lu(e,n),su=t,H=i}break;case 30:Lu(e,n),r&512&&Ol(n,n.return);break;case 7:r&512&&Ol(n,n.return);default:Lu(e,n)}}function yu(e,t){for(e=e.child;e!==null;)bu(e,t),e=e.sibling}function bu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}xu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,F=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&yu(e,t);break;default:yu(e,t)}}function xu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:bu(n,r);break e;case 22:n.memoizedState===null&&xu(n,r);break e;default:xu(n,r)}}e=e.sibling}}function Su(e){var t=e.alternate;t!==null&&(e.alternate=null,Su(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&It(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,Cu=!1;function wu(e,t,n){for(n=n.child;n!==null;)Tu(e,t,n),n=n.sibling}function Tu(e,t,n){if(nt&&typeof nt.onCommitFiberUnmount==`function`)try{nt.onCommitFiberUnmount(tt,n)}catch{}switch(n.tag){case 26:H||kl(n,t),wu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!H&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||kl(n,t),Ml(n);var r=U,i=Cu;Sp(n.type)&&(U=n.stateNode,Cu=!1),wu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),U=r,Cu=i;break;case 5:H||kl(n,t),Ml(n);case 6:if(n.tag===6&&Ml(n),r=U,i=Cu,U=null,wu(e,t,n),U=r,Cu=i,U!==null){if(Cu)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode),F=!0}catch(e){Z(n,t,e)}else try{U.removeChild(n.stateNode),F=!0}catch(e){Z(n,t,e)}}break;case 18:U!==null&&(Cu?(e=U,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(U,n.stateNode));break;case 4:r=U,i=Cu,U=n.stateNode.containerInfo,Cu=!0,wu(e,t,n),U=r,Cu=i;break;case 0:case 11:case 14:case 15:Tl(2,n,t),H||Tl(4,n,t),wu(e,t,n);break;case 1:H||(kl(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Dl(n,t,r)),wu(e,t,n);break;case 21:wu(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,wu(e,t,n),H=r;break;case 30:kl(n,t),wu(e,t,n);break;case 7:H||kl(n,t),wu(e,t,n);break;default:wu(e,t,n)}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Du(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Ou(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new uu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new uu),t;default:throw Error(s(435,e.tag))}}function ku(e,t){var n=Ou(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function Au(e,t,n){var r=t.deletions;if(r!==null)for(var i=0;i<r.length;i++){var a=r[i],o=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){U=l.stateNode,Cu=!1;break e}break;case 5:U=l.stateNode,Cu=!1;break e;case 3:case 4:U=l.stateNode.containerInfo,Cu=!0;break e}l=l.return}if(U===null)throw Error(s(160));Tu(o,c,a),U=null,Cu=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Mu(t,e,n),t=t.sibling}var ju=null;function Mu(e,t,n){var r=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(i&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var a=0;a<r.length;a++){var o=r[a];o.ref.impl=o.nextImpl}Au(t,e,n),Nu(e),i&4&&(Tl(3,e,e.return),wl(3,e),Tl(5,e,e.return));break;case 1:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&64&&su&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(a=ju,Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),i&4){if(i=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(su)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,i=a.ownerDocument||a;t:switch(t){case`title`:r=i.getElementsByTagName(`title`)[0],(!r||r[Pt]||r[Dt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=i.createElement(t),i.head.insertBefore(r,i.querySelector(`head > title`))),np(r,t,n),r[Dt]=e,P(r),t=r;break e;case`link`:if(a=Gm(`link`,`href`,i).get(t+(n.href||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;case`meta`:if(a=Gm(`meta`,`content`,i).get(t+(n.content||``))){for(o=0;o<a.length;o++)if(r=a[o],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){a.splice(o,1);break t}}r=i.createElement(t),np(r,t,n),i.head.appendChild(r);break;default:throw Error(s(468,t))}r[Dt]=e,P(r),t=r}e.stateNode=t}}else su||Km(a,e.type,e.stateNode)}else e.stateNode=Bm(a,n,e.memoizedProps)}else i===n?n===null&&e.stateNode!==null&&Il(e,e.memoizedProps,r.memoizedProps):(i===null?(t=r.stateNode,t===null||H||t.parentNode.removeChild(t)):i.count--,n===null?su||Km(a,e.type,e.stateNode):Bm(a,n,e.memoizedProps))}break;case 27:Au(t,e,n),Nu(e),i&512&&(H||r===null||kl(r,r.return)),r!==null&&i&4&&Il(e,e.memoizedProps,r.memoizedProps);break;case 5:if(a=cu,cu=!1,Au(t,e,n),cu=a,Nu(e),i&512&&(H||r===null||kl(r,r.return)),e.flags&32){t=e.stateNode;try{mn(t,``),F=!0}catch(t){Z(e,e.return,t)}}i&4&&e.stateNode!=null&&(t=e.memoizedProps,Il(e,t,r===null?t:r.memoizedProps)),i&1024&&(lu=!0);break;case 6:if(Au(t,e,n),Nu(e),i&4){if(e.stateNode===null)throw Error(s(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,F=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(F=!1,Wm=null,a=ju,ju=bm(t.containerInfo),Au(t,e,n),ju=a,Nu(e),i&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}lu&&(lu=!1,Pu(e)),F=!1;break;case 4:i=cu,cu=su,r=Xt(),a=ju,ju=bm(e.stateNode.containerInfo),Au(t,e,n),Nu(e),ju=a,F&&pu&&(mu=!0),F=r,cu=i;break;case 12:Au(t,e,n),Nu(e);break;case 31:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 13:Au(t,e,n),Nu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ke()),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 22:a=e.memoizedState!==null,o=r!==null&&r.memoizedState!==null;var c=su,l=H,u=cu;su=c||a,cu=u||a,H=l||o,Au(t,e,n),H=l,cu=u,su=c,Nu(e),i&8192&&(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,!a||r===null||o||su||H||(t=o||H,n=su,r=H,su=a||su,H=t,Ru(e,2),su=n,H=r),!a&&cu||yu(e,a)),i&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,ku(e,n))));break;case 19:Au(t,e,n),Nu(e),i&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,ku(e,t)));break;case 30:i&512&&(H||r===null||kl(r,r.return)),i=Xt(),a=pu,o=(n&335544064)===n,c=e.memoizedProps,pu=o&&Ci(c.default,c.update)!==`none`,Au(t,e,n),Nu(e),o&&r!==null&&F&&(e.flags|=4),pu=a,F=i;break;case 21:break;case 7:i&512&&(H||r===null||kl(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Au(t,e,n),Nu(e)}}function Nu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Ll(r)){n=r;break}r=r.return}r=null;for(var i=e.return;i!==null;){if(Pl(i)){var a=i.stateNode;r===null?r=[a]:r.push(a)}if(Nl(i))break;i=i.return}var o=r;if(n==null)throw Error(s(160));switch(n.tag){case 27:var c=n.stateNode;Bl(e,Rl(e),c,o);break;case 5:var l=n.stateNode;n.flags&32&&(mn(l,``),n.flags&=-33),Bl(e,Rl(e),l,o);break;case 3:case 4:var u=n.stateNode.containerInfo;zl(e,Rl(e),u,o);break;default:throw Error(s(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Pu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Pu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Fu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Iu(t,e),t=t.sibling;else ou(t,!1)}function Iu(e,t){var n=e.alternate;if(n===null)Ql(e,!1);else switch(e.tag){case 3:if(hu=fu=!1,Kl(),Fu(t,e),!fu&&!mu){if(e=Gl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),hu=!0}Gl=null;break;case 5:Fu(t,e);break;case 4:r=fu,fu=!1,Fu(t,e),fu&&(mu=!0),fu=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Fu(t,e):Ql(e,!1));break;case 30:r=fu,i=Kl(),fu=!1,Fu(t,e),fu&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=xi(a,o),o=xi(n.memoizedProps,o);var s=Ci(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,ql=0,t=au(e,n,t,o,s,a,!0),ql!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Gl=i):i!==null&&(i.push.apply(i,Gl),Gl=i),fu=e.flags&32?!0:r;break;default:Fu(t,e)}}function Lu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)vu(e,t.alternate,t),t=t.sibling}function Ru(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Tl(4,n,n.return),Ru(n,r);break;case 1:kl(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&Dl(n,n.return,i),Ru(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:kl(n,n.return),n.tag!==5&&n.tag!==27||Ml(n),Ru(n,r);break;case 6:Ml(n);break;case 26:kl(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||H||i.parentNode.removeChild(i),Ru(n,r);break;case 22:n.memoizedState===null&&Ru(n,r);break;case 30:kl(n,n.return),Ru(n,r);break;case 7:kl(n,n.return);default:Ru(n,r)}e=e.sibling}}function zu(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:zu(i,a,n),wl(4,a);break;case 1:if(zu(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)Do(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&El(a),Ol(a,a.return);break;case 27:n&2&&Vl(a);case 5:a.tag!==5&&a.tag!==27||jl(a),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 6:jl(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||su||Km(bm(c.ownerDocument),a.type,c),zu(i,a,n),s&&r===null&&o&4&&Fl(a),Ol(a,a.return);break;case 12:zu(i,a,n);break;case 31:zu(i,a,n),s&&o&4&&Eu(i,a);break;case 13:zu(i,a,n),s&&o&4&&Du(i,a);break;case 22:a.memoizedState===null&&zu(i,a,n),Ol(a,a.return);break;case 30:zu(i,a,n),Ol(a,a.return);break;case 7:Ol(a,a.return);default:zu(i,a,n)}t=t.sibling}}function Bu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Ia(n))}function Vu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Ia(e))}function Hu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Uu(e,t,n,r),t=t.sibling;else i&&iu(t)}function Uu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&ru(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Hu(e,t,n,r),a&2048&&wl(9,t);break;case 1:Hu(e,t,n,r);break;case 3:Hu(e,t,n,r),i&&hu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Ia(a)));break;case 12:if(a&2048){Hu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Hu(e,t,n,r);break;case 31:case 13:Hu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&ru(t),o._visibility&2?Hu(e,t,n,r):(o._visibility|=2,Wu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&ru(s),o._visibility&2?Hu(e,t,n,r):Gu(e,t)),a&2048&&Bu(s,t);break;case 24:Hu(e,t,n,r),a&2048&&Vu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Xl(a.child,!0),Xl(t.child,!0))),Hu(e,t,n,r);break;default:Hu(e,t,n,r)}}function Wu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Wu(a,o,s,c,i),wl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Wu(a,o,s,c,i)):u._visibility&2?Wu(a,o,s,c,i):Gu(a,o),i&&l&2048&&Bu(o.alternate,o);break;case 24:Wu(a,o,s,c,i),i&&l&2048&&Vu(o.alternate,o);break;default:Wu(a,o,s,c,i)}t=t.sibling}}function Gu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Gu(n,r),i&2048&&Bu(r.alternate,r);break;case 24:Gu(n,r),i&2048&&Vu(r.alternate,r);break;default:Gu(n,r)}t=t.sibling}}var Ku=8192;function qu(e,t,n){if(e.subtreeFlags&Ku)for(e=e.child;e!==null;)Ju(e,t,n),e=e.sibling}function Ju(e,t,n){switch(e.tag){case 26:qu(e,t,n),e.flags&Ku&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,ju,e.memoizedState,e.memoizedProps));break;case 5:qu(e,t,n),e.flags&Ku&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=ju;ju=bm(e.stateNode.containerInfo),qu(e,t,n),ju=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Ku,Ku=16777216,qu(e,t,n),Ku=r):qu(e,t,n));break;case 30:if((e.flags&Ku)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Ul===null&&(Ul=new Map),Ul.set(r,i)}qu(e,t,n);break;default:qu(e,t,n)}}function Yu(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Xu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Zu(e),e=e.sibling}function Zu(e){switch(e.tag){case 0:case 11:case 15:Xu(e),e.flags&2048&&Tl(9,e,e.return);break;case 3:case 12:Xu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Qu(e)):Xu(e);break;default:Xu(e)}}function Qu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];du=r,$u(r,e)}Yu(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Tl(8,t,t.return),Qu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Qu(t));break;default:Qu(t)}e=e.sibling}}function $u(e,t){for(;du!==null;){var n=du;switch(n.tag){case 0:case 11:case 15:Tl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ia(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,du=r;else for(n=e;du!==null;){r=du;var i=r.sibling,a=r.return;if(Su(r),r===n){du=null;break}if(i!==null){i.return=a,du=i;break}du=a}}}var ed={getCacheForType:function(e){var t=Oa(Pa),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Oa(Pa).controller.signal}},td=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,nd=null,rd=!1,id=!1,ad=!1,od=0,Y=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return W&2&&q!==0?q&-q:A.T===null?wt():Pf()}function Md(){if(ud===0){if(!(q&536870912)||L){var e=lt;lt<<=1,!(lt&3932160)&&(lt=262144),ud=e}else ud=536870912}return e=Po.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(xi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,q,ud,!1)),vt(e,n),W&2&&e===G||(e===G&&(!(W&2)&&(cd|=n),Y===4&&Rd(e,q,ud,!1)),Ef(e))}function Fd(e,t,n){if(W&6)throw Error(s(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||pt(e,t),i=r?Yd(e,t):qd(e,t,!0),a=r;do{if(i===0){id&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,a&&!Ld(n))i=qd(e,t,!1),a=!1;else{if(i===2){if(a=t,e.errorRecoveryDisabledLanes&a)var o=0;else o=e.pendingLanes&-536870913,o=o===0?o&536870912?536870912:0:o;if(o!==0){t=o;e:{var c=e;i=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,o).flags|=256),o=qd(c,o,!1),o!==2&&o!==6){if(ad&&!l){c.errorRecoveryDisabledLanes|=a,cd|=a,i=4;break e}a=pd,pd=i,a!==null&&(pd===null?pd=a:pd.push.apply(pd,a))}i=o}if(a=!1,i!==2)continue}}if(i===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,a=i,a){case 0:case 1:throw Error(s(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!rd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(s(329))}if((t&62914560)===t&&(i=hd+300-Ke(),10<i)){if(Rd(r,t,ud,!rd),ft(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,rd,a,`Throttled`,-0,0),i);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,rd,a,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sn},Ul=null,Ju(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ke():(a&4194048)===a?gd-Ke():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Gr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=mt(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-it(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&bt(e,n,t)}function zd(){return W&6?!0:(Df(0,!1),!1)}function Bd(){if(K!==null){if(J===0)var e=K.return;else e=K,ba=ya=null,ss(e),co=null,lo=0,e=K;for(;e!==null;)Cl(e.alternate,e),e=e.return;K=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),G=e,K=n=Ri(e.current,null),q=t,J=0,nd=null,rd=!1,id=pt(e,t),ad=!1,dd=ud=ld=cd=sd=Y=0,pd=fd=null,md=!1,od=mt(e,t),Oi(),n}function Hd(e,t){R=null,A.H=_c,t===Qa||t===eo?(t=oo(),J=3):t===$a?(t=oo(),J=4):J=t===Fc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,nd=t,K===null&&(Y=1,kc(e,Ki(t,e.current)))}function Ud(){var e=Po.current;return e===null?!0:(q&4194048)===q?Fo===null:(q&62914560)===q||q&536870912?e===Fo:!1}function Wd(){var e=A.H;return A.H=_c,e===null?_c:e}function Gd(){var e=A.A;return A.A=ed,e}function Kd(){Y=4,rd||(q&4194048)!==q&&Po.current!==null||(id=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||G===null||Rd(G,q,ud,!1)}function qd(e,t,n){var r=W;W|=2;var i=Wd(),a=Gd();(G!==e||q!==t)&&(vd=null,Vd(e,t)),t=!1;var o=Y;e:do try{if(J!==0&&K!==null){var s=K,c=nd;switch(J){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Po.current===null&&(t=!0);var l=J;if(J=0,nd=null,$d(e,s,c,l),n&&id){o=0;break e}break;default:l=J,J=0,nd=null,$d(e,s,c,l)}}Jd(),o=Y;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,ba=ya=null,W=r,A.H=i,A.A=a,K===null&&(G=null,q=0,Oi()),o}function Jd(){for(;K!==null;)Zd(K)}function Yd(e,t){var n=W;W|=2;var r=Wd(),i=Gd();G!==e||q!==t?(vd=null,_d=Ke()+500,Vd(e,t)):id=pt(e,t);e:do try{if(J!==0&&K!==null){t=K;var a=nd;t:switch(J){case 1:J=0,nd=null,$d(e,t,a,1);break;case 2:case 9:if(no(a)){J=0,nd=null,Qd(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),Ef(e)},a.then(t,t);break e;case 3:J=7;break e;case 4:J=5;break e;case 7:no(a)?(J=0,nd=null,Qd(t)):(J=0,nd=null,$d(e,t,a,7));break;case 5:var o=null;switch(K.tag){case 26:o=K.memoizedState;case 5:case 27:var c=K;if(o?Ym(o):c.stateNode.complete){J=0,nd=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,ef(u))}break t}}J=0,nd=null,$d(e,t,a,5);break;case 6:J=0,nd=null,$d(e,t,a,6);break;case 8:Bd(),Y=6;break e;default:throw Error(s(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return ba=ya=null,A.H=r,A.A=i,W=n,K===null?(G=null,q=0,Oi(),Y):0}function Xd(){for(;K!==null&&!We();)Zd(K)}function Zd(e){var t=hl(e.alternate,e,od);e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=Yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:ss(t);var r=t;r===sa&&(L?(pa(r),r.tag===5&&r.stateNode!=null&&(I=r.stateNode)):(pa(r),L=!0));default:Cl(n,t),t=K=zi(t,od),t=hl(n,t,od)}e.memoizedProps=e.pendingProps,t===null?ef(e):K=t}function $d(e,t,n,r){ba=ya=null,ss(t),co=null,lo=0;var i=t.return;try{if(Pc(e,i,t,n,q)){Y=1,kc(e,Ki(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,kc(e,Ki(n,e.current)),K=null;return}t.flags&32768?(L||r===1?e=!0:id||q&536870912?e=!1:(rd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Po.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,rd);return}e=t.return;var n=xl(t.alternate,t,od);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function tf(e,t){do{var n=Sl(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function nf(e,t,n,r,i,a,o,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(W&6)throw Error(s(327));if(t!==null){if(t===e.current)throw Error(s(177));e===G&&(K=G=null,q=0),xd=t,bd=e,Sd=n,wd=i,Td=r,rf(e,t,n,o,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Di,yt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=za(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Xe,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Hl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=A.T,A.T=null,i=j.p,j.p=2,a=W,W|=4;try{gu(e,t,n)}finally{W=a,j.p=i,A.T=r}}X=1,Hl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Iu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=A.T,A.T=null;var i=j.p;j.p=2;var a=W;W|=4;try{pu=mu=!1,Mu(t,e,n),n=cp;var o=Zr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Xr(s.ownerDocument.documentElement,s)){if(c!==null&&Qr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Yr(s,h),v=Yr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{W=a,j.p=i,A.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=A.T,A.T=null;var r=j.p;j.p=2;var i=W;W|=4;try{vu(e,t.alternate,t)}finally{W=i,j.p=r,A.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ge();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Ct(r),n=n.stateNode,nt&&typeof nt.onCommitFiberRoot==`function`)try{nt.onCommitFiberRoot(tt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=A.T,a=j.p,j.p=2,A.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{A.T=n,j.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Ia(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Ct(Sd),r=A.T,i=j.p;try{j.p=32>n?32:n,A.T=null,n=wd,wd=null;var a=bd,o=Sd;if(X=0,xd=bd=null,Sd=0,W&6)throw Error(s(331));var c=W;if(W|=4,Zu(a.current),Uu(a,a.current,o,n),W=c,Df(0,!1),nt&&typeof nt.onPostCommitFiberRoot==`function`)try{nt.onPostCommitFiberRoot(tt,a)}catch{}return!0}finally{j.p=i,A.T=r,uf(e,t)}}function pf(e,t,n){t=Ki(n,t),t=jc(e.stateNode,t,2),e=xo(e,t,2),e!==null&&(vt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Ki(n,e),n=Mc(2),r=xo(t,n,2),r!==null&&(Nc(n,r,t,e),vt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new td;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(ad=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Ke()-hd?W&2?ld|=n:Vd(e,0):ld|=n,dd===q&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=gt()),e=ji(e,t),e!==null&&(vt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return He(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-it(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=q,a=ft(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||pt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ke(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-it(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=ht(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=ft(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ue(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||pt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ue(r),Ct(n)){case 2:case 8:n=Ye;break;case 32:n=Xe;break;case 268435456:n=Qe;break;default:n=Xe}return r=jf.bind(null,e),n=He(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ue(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=q;return r=ft(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ke()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){W&6?He(Je,Of):kf()})}function Pf(){if(Tf===0){var e=Ha;e===0&&(e=ct,ct<<=1,!(ct&261888)&&(ct=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:xn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Ot]||null).action),o=r.submitter;o&&(t=(t=o[Ot]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Un(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);rc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),rc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<vi.length;Lf++){var Rf=vi[Lf];yi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}yi(ui,`onAnimationEnd`),yi(di,`onAnimationIteration`),yi(fi,`onAnimationStart`),yi(`dblclick`,`onDoubleClick`),yi(`focusin`,`onFocus`),yi(`focusout`,`onBlur`),yi(pi,`onTransitionRun`),yi(mi,`onTransitionStart`),yi(hi,`onTransitionCancel`),yi(gi,`onTransitionEnd`),Gt(`onMouseEnter`,[`mouseout`,`mouseover`]),Gt(`onMouseLeave`,[`mouseout`,`mouseover`]),Gt(`onPointerEnter`,[`pointerout`,`pointerover`]),Gt(`onPointerLeave`,[`pointerout`,`pointerover`]),Wt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Wt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Wt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Wt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Wt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Wt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[At];n===void 0&&(n=t[At]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Ht.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Mn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var s=r.stateNode.containerInfo;if(s===i)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&o.stateNode.containerInfo===i)return;o=o.return}for(;s!==null;){if(o=Lt(s),o===null)return;if(c=o.tag,c===5||c===6||c===26||c===27){r=a=o;continue e}s=s.parentNode}}r=r.return}kn(function(){var r=a,i=wn(n),o=[];e:{var s=_i.get(e);if(s!==void 0){var c=Un,u=e;switch(e){case`keypress`:if(Rn(n)===0)break e;case`keydown`:case`keyup`:c=sr;break;case`focusin`:u=`focus`,c=Qn;break;case`focusout`:u=`blur`,c=Qn;break;case`beforeblur`:case`afterblur`:c=Qn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:c=Xn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:c=Zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:c=ur;break;case ui:case di:case fi:c=$n;break;case gi:c=dr;break;case`scroll`:case`scrollend`:c=Gn;break;case`wheel`:c=fr;break;case`copy`:case`cut`:case`paste`:c=er;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:c=cr;break;case`submit`:c=lr;break;case`toggle`:case`beforetoggle`:c=pr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?s===null?null:s+`Capture`:s;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=An(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(s=new c(s,u,null,n,i),o.push({event:s,listeners:d}))}}if(!(t&7)){e:{if(c=e===`mouseover`||e===`pointerover`,s=e===`mouseout`||e===`pointerout`,c&&n!==Cn&&(u=n.relatedTarget||n.fromElement)&&(Lt(u)||u[kt]))break e;(s||c)&&(u=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,s?(c=n.relatedTarget||n.toElement,s=r,c=c?Lt(c):null,c!==null&&(f=l(c),d=c.tag,c!==f||d!==5&&d!==27&&d!==6)&&(c=null)):(s=null,c=r),s!==c&&(d=Xn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=cr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=s==null?u:zt(s),h=c==null?u:zt(c),u=new d(g,m+`leave`,s,n,i),u.target=f,u.relatedTarget=h,g=null,Lt(i)===r&&(d=new d(p,m+`enter`,c,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=s&&c?w(s,c,Yf):null,s!==null&&Xf(o,u,s,d,!1),c!==null&&f!==null&&Xf(o,f,c,d,!0)))}e:{if(s=r?zt(r):window,c=s.nodeName&&s.nodeName.toLowerCase(),c===`select`||c===`input`&&s.type===`file`)var _=Nr;else if(Dr(s)){if(Pr)_=Ur;else{_=Vr;var v=Br}}else c=s.nodeName,!c||c.toLowerCase()!==`input`||s.type!==`checkbox`&&s.type!==`radio`?r&&vn(r.elementType)&&(_=Nr):_=Hr;if(_&&=_(e,r)){Or(o,_,n,i);break e}v&&v(e,s,r)}switch(v=r?zt(r):window,e){case`focusin`:(Dr(v)||v.contentEditable===`true`)&&(ei=v,ti=r,ni=null);break;case`focusout`:ni=ti=ei=null;break;case`mousedown`:ri=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ri=!1,ii(o,n,i);break;case`selectionchange`:if($r)break;case`keydown`:case`keyup`:ii(o,n,i)}var y;if(hr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else Cr?xr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(vr&&n.locale!==`ko`&&(Cr||b!==`onCompositionStart`?b===`onCompositionEnd`&&Cr&&(y=Ln()):(Pn=i,Fn=`value`in Pn?Pn.value:Pn.textContent,Cr=!0)),v=Jf(r,b),0<v.length&&(b=new tr(b,e,null,n,i),o.push({event:b,listeners:v}),y?b.data=y:(y=Sr(n),y!==null&&(b.data=y)))),(y=_r?wr(e,n):Tr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new tr(`onBeforeInput`,`beforeinput`,null,n,i),o.push({event:v,listeners:b}),v.data=y)),If(o,e,r,n,i)}Vf(o,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=An(e,n),i!=null&&r.unshift(qf(e,i,a)),i=An(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=An(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=An(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,i,a){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||mn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&mn(e,``+r);else return;break;case`className`:Qt(e,`class`,r);break;case`tabIndex`:Qt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Qt(e,n,r);break;case`style`:_n(e,r,a);return;case`data`:if(t!==`object`){Qt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof a==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,i.name,i,null),$(e,t,`formEncType`,i.formEncType,i,null),$(e,t,`formMethod`,i.formMethod,i,null),$(e,t,`formTarget`,i.formTarget,i,null)):($(e,t,`encType`,i.encType,i,null),$(e,t,`method`,i.method,i,null),$(e,t,`target`,i.target,i,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Sn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=xn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Zt(e,`popover`,r);break;case`xlinkActuate`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Zt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=yn.get(n)||n,Zt(e,n,r);else return}F=!0}function tp(e,t,n,r,i,a){switch(n){case`style`:_n(e,r,a);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(s(61));if(n=r.__html,n!=null){if(i.children!=null)throw Error(s(60));a?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)mn(e,r);else if(typeof r==`number`||typeof r==`bigint`)mn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Sn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Ut.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(i=n.endsWith(`Capture`),a=n.slice(2,i?n.length-7:void 0),t=e[Ot]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(a,t,i),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(a,r,i);break e}F=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Zt(e,n,r)}return}F=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,i=!1,a;for(a in n)if(n.hasOwnProperty(a)){var o=n[a];if(o!=null)switch(a){case`src`:r=!0;break;case`srcSet`:i=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,a,o,n,null)}}i&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=a=o=i=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:i=d;break;case`type`:o=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:a=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(s(137,t));break;default:$(e,t,r,d,n,null)}}ln(e,a,c,l,u,o,i,!1);return;case`select`:for(i in Q(`invalid`,e),r=o=a=null,n)if(n.hasOwnProperty(i)&&(c=n[i],c!=null))switch(i){case`value`:a=c;break;case`defaultValue`:o=c;break;case`multiple`:r=c;default:$(e,t,i,c,n,null)}t=a,n=o,e.multiple=!!r,t==null?n!=null&&dn(e,!!r,n,!0):dn(e,!!r,t,!1);return;case`textarea`:for(o in Q(`invalid`,e),a=i=r=null,n)if(n.hasOwnProperty(o)&&(c=n[o],c!=null))switch(o){case`value`:r=c;break;case`defaultValue`:i=c;break;case`children`:a=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(s(91));break;default:$(e,t,o,c,n,null)}pn(e,r,i,a);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(s(137,t));default:$(e,t,u,r,n,null)}return;default:if(vn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var i=null,a=null,o=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(F=!0),a=m;break;case`name`:m!==f&&(F=!0),i=m;break;case`checked`:m!==f&&(F=!0),u=m;break;case`defaultChecked`:m!==f&&(F=!0),d=m;break;case`value`:m!==f&&(F=!0),o=m;break;case`defaultValue`:m!==f&&(F=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(s(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}cn(e,o,c,l,u,d,a,i);return;case`select`:for(a in m=o=c=p=null,n)if(l=n[a],n.hasOwnProperty(a)&&l!=null)switch(a){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(a)||$(e,t,a,null,r,l)}for(i in r)if(a=r[i],l=n[i],r.hasOwnProperty(i)&&(a!=null||l!=null))switch(i){case`value`:a!==l&&(F=!0),p=a;break;case`defaultValue`:a!==l&&(F=!0),c=a;break;case`multiple`:a!==l&&(F=!0),o=a;default:a!==l&&$(e,t,i,a,r,l)}t=c,n=o,r=m,p==null?!!r!=!!n&&(t==null?dn(e,!!n,n?[]:``,!1):dn(e,!!n,t,!0)):dn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(i=n[c],n.hasOwnProperty(c)&&i!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,i)}for(o in r)if(i=r[o],a=n[o],r.hasOwnProperty(o)&&(i!=null||a!=null))switch(o){case`value`:i!==a&&(F=!0),p=i;break;case`defaultValue`:i!==a&&(F=!0),m=i;break;case`children`:break;case`dangerouslySetInnerHTML`:if(i!=null)throw Error(s(91));break;default:i!==a&&$(e,t,o,i,r,a)}fn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(F=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(s(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(vn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Dt]=r,n[Ot]=t,np(n,e,t),P(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Pt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=Lt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=w(n,a,C),t===null?t=!1:(h(t,!0,x,a,n),a=ee,ee=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=w(r,a,C),t===null?t=!1:(h(t,!0,S,a,r),a=ee,te=ee=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(s(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var i=t[r];i.tag===6?(i=b(i),Zp(i,n)):b(i).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),It(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Pt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(s(452));return e;case`head`:if(e=t.head,!e)throw Error(s(453));return e;case`body`:if(e=t.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Sn&&(e.onclick=null),It(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);It(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=j.d;j.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Rt(e);t!==null&&t.tag===5&&t.type===`form`?ac(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=sn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),P(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+sn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+sn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+sn(n.imageSizes)+`"]`)):i+=`[href="`+sn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Ft]=!0,o.onload=o.onerror=function(){Vt(o)}),P(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+sn(r)+`"][href="`+sn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=T({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),P(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Bt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);P(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Bt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),P(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Bt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),P(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var i=(i=Oe.current)?bm(i):null;if(!i)throw Error(s(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Bt(i).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var a=Bt(i).hoistableStyles,o=a.get(e);if(o||(i=i.ownerDocument||i,o={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},a.set(e,o),(a=i.querySelector(Fm(e)))?a._p||(o.instance=a,o.state.loading=5):(a=vm.get(e),a||(a={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,a)),Lm(i,e,a,o.state))),t&&r===null)throw Error(s(528,``));return o}if(t&&r!==null)throw Error(s(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Bt(i).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Pm(e){return`href="`+sn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Ft]){r.loading=1;return}}else t=e.createElement(`link`),t[Ft]=!0,t.onload=t.onerror=Vt.bind(null,t),np(t,`link`,n),P(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+sn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+sn(n.href)+`"]`);if(r)return t.instance=r,P(r),r;var i=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),P(r),np(r,`style`,i),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:i=Pm(n.href);var a=e.querySelector(Fm(i));if(a)return t.state.loading|=4,t.instance=a,P(a),a;r=Im(n),(i=vm.get(i))&&Hm(r,i),a=(e.ownerDocument||e).createElement(`link`),P(a);var o=a;return o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),t.state.loading|=4,Vm(a,n.precedence,e),t.instance=a;case`script`:return a=Rm(n.src),(i=e.querySelector(zm(a)))?(t.instance=i,P(i),i):(r=n,(i=vm.get(a))&&(r=T({},n),Um(r,i)),e=e.ownerDocument||e,i=e.createElement(`script`),P(i),np(i,`link`,r),e.head.appendChild(i),t.instance=i);case`void`:return null;default:throw Error(s(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Pt]||a[Dt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,P(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),P(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:O,Provider:null,Consumer:null,_currentValue:xe,_currentValue2:xe,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_t(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_t(0),this.hiddenUpdates=_t(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Ii(3,null,null,t),e.current=a,a.stateNode=e,t=Fa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},vo(a),e}function uh(e){return e?(e=Pi,e):Pi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=bo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=xo(e,r,t),n!==null&&(Pd(n,e,t),So(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=ji(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=St(t);var n=ji(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=A.T;A.T=null;var a=j.p;try{j.p=2,yh(e,t,n,r)}finally{j.p=a,A.T=i}}function vh(e,t,n,r){var i=A.T;A.T=null;var a=j.p;try{j.p=8,yh(e,t,n,r)}finally{j.p=a,A.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Rt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=dt(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-it(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(W&6)&&(_d=Ke()+500,Df(0,!1))}}break;case 31:case 13:s=ji(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=wn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=Lt(e),e!==null){var t=l(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=u(t),e!==null)return e;e=null}else if(n===31){if(e=d(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(qe()){case Je:return 2;case Ye:return 8;case Xe:case Ze:return 32;case Qe:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Rt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=Lt(e.target);if(t!==null){var n=l(t);if(n!==null){if(t=n.tag,t===13){if(t=u(n),t!==null){e.blockedOn=t,Tt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=d(n),t!==null){e.blockedOn=t,Tt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Cn=r,n.target.dispatchEvent(r),Cn=null}else return t=Rt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Rt(n);a!==null&&(e.splice(t,3),t-=3,rc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Ot]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Ot]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(s(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[kt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=wt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=r.version;if(Kh!==`19.3.1`)throw Error(s(527,Kh,`19.3.1`));j.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(s(188)):(e=Object.keys(e).join(`,`),Error(s(268,e)));return e=p(t),e=e===null?null:m(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:A,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{tt=Jh.inject(qh),nt=Jh}catch{}}e.createRoot=function(e,t){if(!c(e))throw Error(s(299));var n=!1,r=``,i=Ec,a=Dc,o=Oc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(i=t.onUncaughtError),t.onCaughtError!==void 0&&(a=t.onCaughtError),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,i,a,o,Uh),e[kt]=t.current,Wf(e),new Wh(t)}})),c=e(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=s()})),l=e=>e.replace(/([a-z0-9])([A-Z])/g,`$1-$2`).toLowerCase(),u=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,n)=>n?n.toUpperCase():t.toLowerCase()),d=e=>{let t=u(e);return t.charAt(0).toUpperCase()+t.slice(1)},f=(...e)=>e.filter((e,t,n)=>!!e&&e.trim()!==``&&n.indexOf(e)===t).join(` `).trim(),p=e=>{for(let t in e)if(t.startsWith(`aria-`)||t===`role`||t===`title`)return!0},m={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`},h=i(),g=(0,h.forwardRef)(({color:e=`currentColor`,size:t=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i=``,children:a,iconNode:o,...s},c)=>(0,h.createElement)(`svg`,{ref:c,...m,width:t,height:t,stroke:e,strokeWidth:r?Number(n)*24/Number(t):n,className:f(`lucide`,i),...!a&&!p(s)&&{"aria-hidden":`true`},...s},[...o.map(([e,t])=>(0,h.createElement)(e,t)),...Array.isArray(a)?a:[a]])),_=(e,t)=>{let n=(0,h.forwardRef)(({className:n,...r},i)=>(0,h.createElement)(g,{ref:i,iconNode:t,className:f(`lucide-${l(d(e))}`,`lucide-${e}`,n),...r}));return n.displayName=d(e),n},v=_(`app-window`,[[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`,key:`izxlao`}],[`path`,{d:`M10 4v4`,key:`pp8u80`}],[`path`,{d:`M2 8h20`,key:`d11cs7`}],[`path`,{d:`M6 4v4`,key:`1svtjw`}]]),y=_(`archive`,[[`rect`,{width:`20`,height:`5`,x:`2`,y:`3`,rx:`1`,key:`1wp1u1`}],[`path`,{d:`M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8`,key:`1s80jp`}],[`path`,{d:`M10 12h4`,key:`a56b0p`}]]),b=_(`arrow-right`,[[`path`,{d:`M5 12h14`,key:`1ays0h`}],[`path`,{d:`m12 5 7 7-7 7`,key:`xquz4c`}]]),ee=_(`audio-waveform`,[[`path`,{d:`M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2`,key:`57tc96`}]]),te=_(`book-open`,[[`path`,{d:`M12 7v14`,key:`1akyts`}],[`path`,{d:`M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`,key:`ruj8y`}]]),x=_(`box`,[[`path`,{d:`M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z`,key:`hh9hay`}],[`path`,{d:`m3.3 7 8.7 5 8.7-5`,key:`g66t2b`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}]]),S=_(`braces`,[[`path`,{d:`M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1`,key:`ezmyqa`}],[`path`,{d:`M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1`,key:`e1hn23`}]]),C=_(`briefcase`,[[`path`,{d:`M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16`,key:`jecpp`}],[`rect`,{width:`20`,height:`14`,x:`2`,y:`6`,rx:`2`,key:`i6l2r4`}]]),w=_(`case-sensitive`,[[`path`,{d:`m2 16 4.039-9.69a.5.5 0 0 1 .923 0L11 16`,key:`d5nyq2`}],[`path`,{d:`M22 9v7`,key:`pvm9v3`}],[`path`,{d:`M3.304 13h6.392`,key:`1q3zxz`}],[`circle`,{cx:`18.5`,cy:`12.5`,r:`3.5`,key:`z97x68`}]]),T=_(`chart-no-axes-column`,[[`path`,{d:`M5 21v-6`,key:`1hz6c0`}],[`path`,{d:`M12 21V3`,key:`1lcnhd`}],[`path`,{d:`M19 21V9`,key:`unv183`}]]),ne=_(`check`,[[`path`,{d:`M20 6 9 17l-5-5`,key:`1gmf2c`}]]),re=_(`chevron-down`,[[`path`,{d:`m6 9 6 6 6-6`,key:`qrunsl`}]]),ie=_(`circle-alert`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`line`,{x1:`12`,x2:`12`,y1:`8`,y2:`12`,key:`1pkeuh`}],[`line`,{x1:`12`,x2:`12.01`,y1:`16`,y2:`16`,key:`4dfq90`}]]),E=_(`clapperboard`,[[`path`,{d:`M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z`,key:`1tn4o7`}],[`path`,{d:`m6.2 5.3 3.1 3.9`,key:`iuk76l`}],[`path`,{d:`m12.4 3.4 3.1 4`,key:`6hsd6n`}],[`path`,{d:`M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z`,key:`ltgou9`}]]),D=_(`code-xml`,[[`path`,{d:`m18 16 4-4-4-4`,key:`1inbqp`}],[`path`,{d:`m6 8-4 4 4 4`,key:`15zrgr`}],[`path`,{d:`m14.5 4-5 16`,key:`e7oirm`}]]),ae=_(`contrast`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 18a6 6 0 0 0 0-12v12z`,key:`j4l70d`}]]),oe=_(`copy`,[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]),O=_(`crop`,[[`path`,{d:`M6 2v14a2 2 0 0 0 2 2h14`,key:`ron5a4`}],[`path`,{d:`M18 22V8a2 2 0 0 0-2-2H2`,key:`7s9ehn`}]]),se=_(`download`,[[`path`,{d:`M12 15V3`,key:`m9g1x1`}],[`path`,{d:`M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`,key:`ih7n3h`}],[`path`,{d:`m7 10 5 5 5-5`,key:`brsn70`}]]),ce=_(`droplet`,[[`path`,{d:`M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z`,key:`c7niix`}]]),le=_(`eraser`,[[`path`,{d:`M21 21H8a2 2 0 0 1-1.42-.587l-3.994-3.999a2 2 0 0 1 0-2.828l10-10a2 2 0 0 1 2.829 0l5.999 6a2 2 0 0 1 0 2.828L12.834 21`,key:`g5wo59`}],[`path`,{d:`m5.082 11.09 8.828 8.828`,key:`1wx5vj`}]]),ue=_(`file-code`,[[`path`,{d:`M10 12.5 8 15l2 2.5`,key:`1tg20x`}],[`path`,{d:`m14 12.5 2 2.5-2 2.5`,key:`yinavb`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z`,key:`1mlx9k`}]]),de=_(`file-image`,[[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`,key:`1rqfz7`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`circle`,{cx:`10`,cy:`12`,r:`2`,key:`737tya`}],[`path`,{d:`m20 17-1.296-1.296a2.41 2.41 0 0 0-3.408 0L9 22`,key:`wt3hpn`}]]),fe=_(`file-json`,[[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`,key:`1rqfz7`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1`,key:`1oajmo`}],[`path`,{d:`M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1`,key:`mpwhp6`}]]),pe=_(`file-spreadsheet`,[[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`,key:`1rqfz7`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`M8 13h2`,key:`yr2amv`}],[`path`,{d:`M14 13h2`,key:`un5t4a`}],[`path`,{d:`M8 17h2`,key:`2yhykz`}],[`path`,{d:`M14 17h2`,key:`10kma7`}]]),me=_(`file-text`,[[`path`,{d:`M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z`,key:`1rqfz7`}],[`path`,{d:`M14 2v4a2 2 0 0 0 2 2h4`,key:`tnqrlb`}],[`path`,{d:`M10 9H8`,key:`b1mrlr`}],[`path`,{d:`M16 13H8`,key:`t4e002`}],[`path`,{d:`M16 17H8`,key:`z1uh3a`}]]),he=_(`files`,[[`path`,{d:`M15 2a2 2 0 0 1 1.414.586l4 4A2 2 0 0 1 21 8v7a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z`,key:`1vo8kb`}],[`path`,{d:`M15 2v4a2 2 0 0 0 2 2h4`,key:`sud9ri`}],[`path`,{d:`M5 7a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h8a2 2 0 0 0 1.732-1`,key:`l4dndm`}]]),ge=_(`film`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,key:`afitv7`}],[`path`,{d:`M7 3v18`,key:`bbkbws`}],[`path`,{d:`M3 7.5h4`,key:`zfgn84`}],[`path`,{d:`M3 12h18`,key:`1i2n21`}],[`path`,{d:`M3 16.5h4`,key:`1230mu`}],[`path`,{d:`M17 3v18`,key:`in4fa5`}],[`path`,{d:`M17 7.5h4`,key:`myr1c1`}],[`path`,{d:`M17 16.5h4`,key:`go4c1d`}]]),_e=_(`fingerprint`,[[`path`,{d:`M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4`,key:`1nerag`}],[`path`,{d:`M14 13.12c0 2.38 0 6.38-1 8.88`,key:`o46ks0`}],[`path`,{d:`M17.29 21.02c.12-.6.43-2.3.5-3.02`,key:`ptglia`}],[`path`,{d:`M2 12a10 10 0 0 1 18-6`,key:`ydlgp0`}],[`path`,{d:`M2 16h.01`,key:`1gqxmh`}],[`path`,{d:`M21.8 16c.2-2 .131-5.354 0-6`,key:`drycrb`}],[`path`,{d:`M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2`,key:`1tidbn`}],[`path`,{d:`M8.65 22c.21-.66.45-1.32.57-2`,key:`13wd9y`}],[`path`,{d:`M9 6.8a6 6 0 0 1 9 5.2v2`,key:`1fr1j5`}]]),ve=_(`flip-horizontal`,[[`path`,{d:`M8 3H5a2 2 0 0 0-2 2v14c0 1.1.9 2 2 2h3`,key:`1i73f7`}],[`path`,{d:`M16 3h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-3`,key:`saxlbk`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`M12 14v2`,key:`8jcxud`}],[`path`,{d:`M12 8v2`,key:`1woqiv`}],[`path`,{d:`M12 2v2`,key:`tus03m`}]]),ye=_(`folder-archive`,[[`circle`,{cx:`15`,cy:`19`,r:`2`,key:`u2pros`}],[`path`,{d:`M20.9 19.8A2 2 0 0 0 22 18V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h5.1`,key:`1jj40k`}],[`path`,{d:`M15 11v-1`,key:`cntcp`}],[`path`,{d:`M15 17v-2`,key:`1279jj`}]]),k=_(`folder-input`,[[`path`,{d:`M2 9V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-1`,key:`fm4g5t`}],[`path`,{d:`M2 13h10`,key:`pgb2dq`}],[`path`,{d:`m9 16 3-3-3-3`,key:`6m91ic`}]]),be=_(`git-compare`,[[`circle`,{cx:`18`,cy:`18`,r:`3`,key:`1xkwt0`}],[`circle`,{cx:`6`,cy:`6`,r:`3`,key:`1lh9wr`}],[`path`,{d:`M13 6h3a2 2 0 0 1 2 2v7`,key:`1yeb86`}],[`path`,{d:`M11 18H8a2 2 0 0 1-2-2V9`,key:`19pyzm`}]]),A=_(`globe`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20`,key:`13o1zl`}],[`path`,{d:`M2 12h20`,key:`9i4pu4`}]]),j=_(`image`,[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`,ry:`2`,key:`1m3agn`}],[`circle`,{cx:`9`,cy:`9`,r:`2`,key:`af1f0g`}],[`path`,{d:`m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21`,key:`1xmnt7`}]]),xe=_(`info`,[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M12 16v-4`,key:`1dtifu`}],[`path`,{d:`M12 8h.01`,key:`e9boi3`}]]),Se=_(`key-round`,[[`path`,{d:`M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z`,key:`1s6t7t`}],[`circle`,{cx:`16.5`,cy:`7.5`,r:`.5`,fill:`currentColor`,key:`w0ekpg`}]]),Ce=_(`languages`,[[`path`,{d:`m5 8 6 6`,key:`1wu5hv`}],[`path`,{d:`m4 14 6-6 2-3`,key:`1k1g8d`}],[`path`,{d:`M2 5h12`,key:`or177f`}],[`path`,{d:`M7 2h1`,key:`1t2jsx`}],[`path`,{d:`m22 22-5-10-5 10`,key:`don7ne`}],[`path`,{d:`M14 18h6`,key:`1m8k6r`}]]),we=_(`layers`,[[`path`,{d:`M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z`,key:`zw3jo`}],[`path`,{d:`M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12`,key:`1wduqc`}],[`path`,{d:`M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17`,key:`kqbvx6`}]]),Te=_(`layout-grid`,[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`3`,rx:`1`,key:`6d4xhi`}],[`rect`,{width:`7`,height:`7`,x:`14`,y:`14`,rx:`1`,key:`nxv5o0`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}]]),M=_(`layout-list`,[[`rect`,{width:`7`,height:`7`,x:`3`,y:`3`,rx:`1`,key:`1g98yp`}],[`rect`,{width:`7`,height:`7`,x:`3`,y:`14`,rx:`1`,key:`1bb6yr`}],[`path`,{d:`M14 4h7`,key:`3xa0d5`}],[`path`,{d:`M14 9h7`,key:`1icrd9`}],[`path`,{d:`M14 15h7`,key:`1mj8o2`}],[`path`,{d:`M14 20h7`,key:`11slyb`}]]),Ee=_(`link-2`,[[`path`,{d:`M9 17H7A5 5 0 0 1 7 7h2`,key:`8i5ue5`}],[`path`,{d:`M15 7h2a5 5 0 1 1 0 10h-2`,key:`1b9ql8`}],[`line`,{x1:`8`,x2:`16`,y1:`12`,y2:`12`,key:`1jonct`}]]),De=_(`list-filter`,[[`path`,{d:`M2 5h20`,key:`1fs1ex`}],[`path`,{d:`M6 12h12`,key:`8npq4p`}],[`path`,{d:`M9 19h6`,key:`456am0`}]]),Oe=_(`list-todo`,[[`path`,{d:`M13 5h8`,key:`a7qcls`}],[`path`,{d:`M13 12h8`,key:`h98zly`}],[`path`,{d:`M13 19h8`,key:`c3s6r1`}],[`path`,{d:`m3 17 2 2 4-4`,key:`1jhpwq`}],[`rect`,{x:`3`,y:`4`,width:`6`,height:`6`,rx:`1`,key:`cif1o7`}]]),ke=_(`list-tree`,[[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M13 12h8`,key:`h98zly`}],[`path`,{d:`M13 19h8`,key:`c3s6r1`}],[`path`,{d:`M3 10a2 2 0 0 0 2 2h3`,key:`1npucw`}],[`path`,{d:`M3 5v12a2 2 0 0 0 2 2h3`,key:`x1gjn2`}]]),Ae=_(`list`,[[`path`,{d:`M3 5h.01`,key:`18ugdj`}],[`path`,{d:`M3 12h.01`,key:`nlz23k`}],[`path`,{d:`M3 19h.01`,key:`noohij`}],[`path`,{d:`M8 5h13`,key:`1pao27`}],[`path`,{d:`M8 12h13`,key:`1za7za`}],[`path`,{d:`M8 19h13`,key:`m83p4d`}]]),je=_(`lock-open`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 9.9-1`,key:`1mm8w8`}]]),Me=_(`lock`,[[`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`,key:`1w4ew1`}],[`path`,{d:`M7 11V7a5 5 0 0 1 10 0v4`,key:`fwvmzm`}]]),Ne=_(`maximize-2`,[[`path`,{d:`M15 3h6v6`,key:`1q9fwt`}],[`path`,{d:`m21 3-7 7`,key:`1l2asr`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M9 21H3v-6`,key:`wtvkvv`}]]),Pe=_(`message-circle`,[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`,key:`1sd12s`}]]),Fe=_(`minimize-2`,[[`path`,{d:`m14 10 7-7`,key:`oa77jy`}],[`path`,{d:`M20 10h-6V4`,key:`mjg0md`}],[`path`,{d:`m3 21 7-7`,key:`tjx5ai`}],[`path`,{d:`M4 14h6v6`,key:`rmj7iw`}]]),Ie=_(`moon`,[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`,key:`kfwtm`}]]),Le=_(`network`,[[`rect`,{x:`16`,y:`16`,width:`6`,height:`6`,rx:`1`,key:`4q2zg0`}],[`rect`,{x:`2`,y:`16`,width:`6`,height:`6`,rx:`1`,key:`8cvhb9`}],[`rect`,{x:`9`,y:`2`,width:`6`,height:`6`,rx:`1`,key:`1egb70`}],[`path`,{d:`M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3`,key:`1jsf9p`}],[`path`,{d:`M12 12V8`,key:`2874zd`}]]),Re=_(`package-open`,[[`path`,{d:`M12 22v-9`,key:`x3hkom`}],[`path`,{d:`M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z`,key:`2ntwy6`}],[`path`,{d:`M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13`,key:`1pmm1c`}],[`path`,{d:`M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z`,key:`12ttoo`}]]),ze=_(`package`,[[`path`,{d:`M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,key:`1a0edw`}],[`path`,{d:`M12 22V12`,key:`d0xqtd`}],[`polyline`,{points:`3.29 7 12 12 20.71 7`,key:`ousv84`}],[`path`,{d:`m7.5 4.27 9 5.15`,key:`1c824w`}]]),Be=_(`paperclip`,[[`path`,{d:`m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551`,key:`1miecu`}]]),Ve=_(`qr-code`,[[`rect`,{width:`5`,height:`5`,x:`3`,y:`3`,rx:`1`,key:`1tu5fj`}],[`rect`,{width:`5`,height:`5`,x:`16`,y:`3`,rx:`1`,key:`1v8r4q`}],[`rect`,{width:`5`,height:`5`,x:`3`,y:`16`,rx:`1`,key:`1x03jg`}],[`path`,{d:`M21 16h-3a2 2 0 0 0-2 2v3`,key:`177gqh`}],[`path`,{d:`M21 21v.01`,key:`ents32`}],[`path`,{d:`M12 7v3a2 2 0 0 1-2 2H7`,key:`8crl2c`}],[`path`,{d:`M3 12h.01`,key:`nlz23k`}],[`path`,{d:`M12 3h.01`,key:`n36tog`}],[`path`,{d:`M12 16v.01`,key:`133mhm`}],[`path`,{d:`M16 12h1`,key:`1slzba`}],[`path`,{d:`M21 12v.01`,key:`1lwtk9`}],[`path`,{d:`M12 21v-1`,key:`1880an`}]]),He=_(`regex`,[[`path`,{d:`M17 3v10`,key:`15fgeh`}],[`path`,{d:`m12.67 5.5 8.66 5`,key:`1gpheq`}],[`path`,{d:`m12.67 10.5 8.66-5`,key:`1dkfa6`}],[`path`,{d:`M9 17a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-2z`,key:`swwfx4`}]]),Ue=_(`replace`,[[`path`,{d:`M14 4a1 1 0 0 1 1-1`,key:`dhj8ez`}],[`path`,{d:`M15 10a1 1 0 0 1-1-1`,key:`1mnyi5`}],[`path`,{d:`M21 4a1 1 0 0 0-1-1`,key:`sfs9ap`}],[`path`,{d:`M21 9a1 1 0 0 1-1 1`,key:`mp6qeo`}],[`path`,{d:`m3 7 3 3 3-3`,key:`x25e72`}],[`path`,{d:`M6 10V5a2 2 0 0 1 2-2h2`,key:`15xut4`}],[`rect`,{x:`3`,y:`14`,width:`7`,height:`7`,rx:`1`,key:`1bkyp8`}]]),We=_(`rewind`,[[`path`,{d:`M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z`,key:`2a1g8i`}],[`path`,{d:`M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z`,key:`rg3s36`}]]),Ge=_(`rotate-ccw`,[[`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`,key:`1357e3`}],[`path`,{d:`M3 3v5h5`,key:`1xhq8a`}]]),Ke=_(`rotate-cw`,[[`path`,{d:`M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8`,key:`1p45f6`}],[`path`,{d:`M21 3v5h-5`,key:`1q7to0`}]]),qe=_(`scan-text`,[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`,key:`aa7l1z`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`,key:`4qcy5o`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`,key:`6vwrx8`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`,key:`ioqczr`}],[`path`,{d:`M7 8h8`,key:`1jbsf9`}],[`path`,{d:`M7 12h10`,key:`b7w52i`}],[`path`,{d:`M7 16h6`,key:`1vyc9m`}]]),Je=_(`scissors-line-dashed`,[[`path`,{d:`M5.42 9.42 8 12`,key:`12pkuq`}],[`circle`,{cx:`4`,cy:`8`,r:`2`,key:`107mxr`}],[`path`,{d:`m14 6-8.58 8.58`,key:`gvzu5l`}],[`circle`,{cx:`4`,cy:`16`,r:`2`,key:`1ehqvc`}],[`path`,{d:`M10.8 14.8 14 18`,key:`ax7m9r`}],[`path`,{d:`M16 12h-2`,key:`10asgb`}],[`path`,{d:`M22 12h-2`,key:`14jgyd`}]]),Ye=_(`scissors`,[[`circle`,{cx:`6`,cy:`6`,r:`3`,key:`1lh9wr`}],[`path`,{d:`M8.12 8.12 12 12`,key:`1alkpv`}],[`path`,{d:`M20 4 8.12 15.88`,key:`xgtan2`}],[`circle`,{cx:`6`,cy:`18`,r:`3`,key:`fqmcym`}],[`path`,{d:`M14.8 14.8 20 20`,key:`ptml3r`}]]),Xe=_(`search`,[[`path`,{d:`m21 21-4.34-4.34`,key:`14j7rj`}],[`circle`,{cx:`11`,cy:`11`,r:`8`,key:`4ej97u`}]]),Ze=_(`send-horizontal`,[[`path`,{d:`M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z`,key:`117uat`}],[`path`,{d:`M6 12h16`,key:`s4cdu5`}]]),Qe=_(`shield-alert`,[[`path`,{d:`M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,key:`oel41y`}],[`path`,{d:`M12 8v4`,key:`1got3b`}],[`path`,{d:`M12 16h.01`,key:`1drbdi`}]]),$e=_(`shield-off`,[[`path`,{d:`m2 2 20 20`,key:`1ooewy`}],[`path`,{d:`M5 5a1 1 0 0 0-1 1v7c0 5 3.5 7.5 7.67 8.94a1 1 0 0 0 .67.01c2.35-.82 4.48-1.97 5.9-3.71`,key:`1jlk70`}],[`path`,{d:`M9.309 3.652A12.252 12.252 0 0 0 11.24 2.28a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1v7a9.784 9.784 0 0 1-.08 1.264`,key:`18rp1v`}]]),et=_(`sparkles`,[[`path`,{d:`M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z`,key:`1s2grr`}],[`path`,{d:`M20 2v4`,key:`1rf3ol`}],[`path`,{d:`M22 4h-4`,key:`gwowj6`}],[`circle`,{cx:`4`,cy:`20`,r:`2`,key:`6kqj1y`}]]),tt=_(`spell-check`,[[`path`,{d:`m6 16 6-12 6 12`,key:`1b4byz`}],[`path`,{d:`M8 12h8`,key:`1wcyev`}],[`path`,{d:`m16 20 2 2 4-4`,key:`13tcca`}]]),nt=_(`stamp`,[[`path`,{d:`M14 13V8.5C14 7 15 7 15 5a3 3 0 0 0-6 0c0 2 1 2 1 3.5V13`,key:`i9gjdv`}],[`path`,{d:`M20 15.5a2.5 2.5 0 0 0-2.5-2.5h-11A2.5 2.5 0 0 0 4 15.5V17a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1z`,key:`1vzg3v`}],[`path`,{d:`M5 22h14`,key:`ehvnwv`}]]),rt=_(`star`,[[`path`,{d:`M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z`,key:`r04s7s`}]]),it=_(`sun`,[[`circle`,{cx:`12`,cy:`12`,r:`4`,key:`4exip2`}],[`path`,{d:`M12 2v2`,key:`tus03m`}],[`path`,{d:`M12 20v2`,key:`1lh1kg`}],[`path`,{d:`m4.93 4.93 1.41 1.41`,key:`149t6j`}],[`path`,{d:`m17.66 17.66 1.41 1.41`,key:`ptbguv`}],[`path`,{d:`M2 12h2`,key:`1t8f8n`}],[`path`,{d:`M20 12h2`,key:`1q8mjw`}],[`path`,{d:`m6.34 17.66-1.41 1.41`,key:`1m8zz5`}],[`path`,{d:`m19.07 4.93-1.41 1.41`,key:`1shlcs`}]]),at=_(`table-2`,[[`path`,{d:`M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18`,key:`gugj83`}]]),ot=_(`terminal`,[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]),st=_(`text-cursor-input`,[[`path`,{d:`M12 20h-1a2 2 0 0 1-2-2 2 2 0 0 1-2 2H6`,key:`1528k5`}],[`path`,{d:`M13 8h7a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-7`,key:`13ksps`}],[`path`,{d:`M5 16H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h1`,key:`1n9rhb`}],[`path`,{d:`M6 4h1a2 2 0 0 1 2 2 2 2 0 0 1 2-2h1`,key:`1mj8rg`}],[`path`,{d:`M9 6v12`,key:`velyjx`}]]),ct=_(`trash-2`,[[`path`,{d:`M10 11v6`,key:`nco0om`}],[`path`,{d:`M14 11v6`,key:`outv1u`}],[`path`,{d:`M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`,key:`miytrc`}],[`path`,{d:`M3 6h18`,key:`d0wm0j`}],[`path`,{d:`M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`,key:`e791ji`}]]),lt=_(`wallet`,[[`path`,{d:`M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,key:`18etb6`}],[`path`,{d:`M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`,key:`xoc0q4`}]]),ut=_(`x`,[[`path`,{d:`M18 6 6 18`,key:`1bl5f8`}],[`path`,{d:`m6 6 12 12`,key:`d8bk6v`}]]),dt=_(`zap`,[[`path`,{d:`M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z`,key:`1xq2db`}]]),ft=c(),pt={images:{bg:`#3b82f6`,fg:`#ffffff`},pdf:{bg:`#dc4a4a`,fg:`#ffffff`},files:{bg:`#16986a`,fg:`#ffffff`},data:{bg:`#4f46e5`,fg:`#ffffff`},media:{bg:`#d97706`,fg:`#ffffff`},security:{bg:`#7c5ce0`,fg:`#ffffff`},text:{bg:`#db2777`,fg:`#ffffff`},web:{bg:`#0891b2`,fg:`#ffffff`},code:{bg:`#ea580c`,fg:`#ffffff`},utils:{bg:`#557a1f`,fg:`#ffffff`}},mt={"img-grayscale":{bg:`#64748b`,fg:`#ffffff`},"img-invert":{bg:`#334155`,fg:`#ffffff`},"img-sepia":{bg:`#92400e`,fg:`#ffffff`}};function ht(e,t){return mt[e]?mt[e]:t&&pt[t]?pt[t]:pt.utils}var gt=`ants_empty_core_en_v4`;function _t(){try{let e=window.localStorage.getItem(gt);if(!e)return null;let t=JSON.parse(e);return!t||typeof t!=`object`?null:t}catch{return null}}function vt(e){try{window.localStorage.setItem(gt,JSON.stringify(e))}catch{}}function yt(e,t){if(!Array.isArray(e)||e.length===0)return t;let n=new Set(t.map(e=>e.id)),r=e.filter(e=>e&&typeof e.id==`string`&&!e.isBuiltin&&!n.has(e.id));return[...t,...r]}function bt(e){return e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:`${(e/1048576).toFixed(2)} MB`}var xt=e((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),N=e(((e,t)=>{t.exports=xt()}))(),St={files:he,"file-image":de,"file-text":me,"file-code":ue,"file-json":fe,"file-spreadsheet":pe,"scan-text":qe,"folder-archive":ye,archive:y,"package-open":Re,image:j,"maximize-2":Ne,"minimize-2":Fe,contrast:ae,eraser:le,crop:O,"rotate-cw":Ke,"flip-horizontal":ve,droplet:ce,sun:it,"app-window":v,scissors:Ye,film:ge,"audio-waveform":ee,"scissors-line-dashed":Je,rewind:We,"shield-off":$e,"shield-alert":Qe,fingerprint:_e,lock:Me,unlock:je,"key-round":Se,"code-2":D,"list-filter":De,"list-todo":Oe,"list-tree":ke,"text-cursor-input":st,"case-sensitive":w,replace:Ue,regex:He,network:Le,"bar-chart-2":T,terminal:ot,languages:Ce,"git-compare":be,"link-2":Ee,zap:dt,"book-open":te,briefcase:C,globe:A,clapperboard:E,wallet:lt,stamp:nt,"qr-code":Ve,braces:S,"spell-check":tt,"table-2":at,layers:we,sparkles:et,"folder-input":k,box:x};function Ct({name:e,className:t=`w-5 h-5`,...n}){let r=St[e]??x;return(0,N.jsx)(r,{className:t,"aria-hidden":`true`,...n})}function wt({className:e=`w-4 h-4`}){return(0,N.jsxs)(`svg`,{className:e,viewBox:`0 0 24 16`,fill:`none`,"aria-hidden":`true`,children:[(0,N.jsx)(`path`,{d:`M9.5 13.5 C 8.4 7.8, 6.2 4.6, 2.8 3.6`,stroke:`currentColor`,strokeWidth:`1.9`,strokeLinecap:`round`}),(0,N.jsx)(`circle`,{cx:`2.5`,cy:`3.6`,r:`1.45`,fill:`currentColor`}),(0,N.jsx)(`path`,{d:`M14.5 13.5 C 15.6 7.8, 17.8 4.6, 21.2 3.6`,stroke:`currentColor`,strokeWidth:`1.9`,strokeLinecap:`round`}),(0,N.jsx)(`circle`,{cx:`21.5`,cy:`3.6`,r:`1.45`,fill:`currentColor`})]})}var Tt={images:`Images`,pdf:`PDF`,files:`Files`,data:`Data`,media:`Media`,security:`Security`,text:`Text`,web:`Web`,code:`Code`,utils:`Utilities`};function Et({ant:e,onClose:t}){let[n,r]=(0,h.useState)(!1);if((0,h.useEffect)(()=>{r(!1)},[e?.id]),(0,h.useEffect)(()=>{if(!e)return;let n=e=>{e.key===`Escape`&&t()};return window.addEventListener(`keydown`,n),()=>window.removeEventListener(`keydown`,n)},[e,t]),!e)return null;let i=ht(e.id,e.cat),a=e.role===`scout`?`Scout`:`Worker`,o=e.code.replace(/\r\n/g,`
`).split(`
`),s=new TextEncoder().encode(e.code).byteLength,c=Object.entries(e.defaultParams??{}),l=async()=>{try{await navigator.clipboard.writeText(e.code),r(!0),window.setTimeout(()=>r(!1),1600)}catch{}};return(0,N.jsx)(`div`,{"data-testid":`ant-code-modal-backdrop`,onClick:t,className:`fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6`,children:(0,N.jsxs)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-labelledby":`ant-code-modal-title`,"data-testid":`ant-code-modal`,onClick:e=>e.stopPropagation(),style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border-strong)`,boxShadow:`var(--ants-shell-shadow)`},className:`w-full max-w-3xl max-h-[84vh] rounded-2xl border overflow-hidden flex flex-col`,children:[(0,N.jsxs)(`div`,{style:{borderColor:`var(--ants-border)`},className:`px-5 py-4 border-b flex items-start justify-between gap-4 shrink-0`,children:[(0,N.jsxs)(`div`,{className:`flex items-start gap-3 min-w-0`,children:[(0,N.jsx)(`div`,{style:{backgroundColor:i.bg,color:i.fg},className:`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-xs mt-0.5`,children:(0,N.jsx)(Ct,{name:e.icon,className:`w-4.5 h-4.5`})}),(0,N.jsxs)(`div`,{className:`min-w-0`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2 flex-wrap`,children:[(0,N.jsx)(`h2`,{id:`ant-code-modal-title`,className:`text-sm font-bold tracking-tight text-[var(--ants-text)] truncate`,children:e.name}),(0,N.jsxs)(`span`,{className:`text-[11px] font-mono text-[var(--ants-text-muted)]`,children:[`ants/`,e.id,`.js`]})]}),(0,N.jsx)(`p`,{className:`text-xs text-[var(--ants-text-secondary)] mt-0.5 leading-relaxed`,children:e.desc}),(0,N.jsxs)(`div`,{className:`text-[11px] text-[var(--ants-text-muted)] mt-1 flex items-center gap-1.5 flex-wrap`,children:[(0,N.jsx)(`span`,{children:a}),(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsx)(`span`,{children:Tt[e.cat]}),(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsxs)(`span`,{className:`font-mono`,children:[`v`,e.version]})]})]})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-1.5 shrink-0`,children:[(0,N.jsx)(`button`,{type:`button`,"data-testid":`ant-code-copy-btn`,onClick:()=>void l(),style:{background:`var(--ants-surface)`,borderColor:`var(--ants-border)`,color:`var(--ants-text-secondary)`},className:`h-7 px-3 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 hover:text-[var(--ants-text)] hover:border-[var(--ants-border-strong)] cursor-pointer`,children:n?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(ne,{className:`w-3.5 h-3.5 text-emerald-500`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:`Copied`})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(oe,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:`Copy`})]})}),(0,N.jsx)(`button`,{type:`button`,"data-testid":`ant-code-close-btn`,onClick:t,"aria-label":`Close code viewer`,title:`Close`,style:{background:`var(--ants-surface)`,borderColor:`var(--ants-border)`,color:`var(--ants-text-muted)`},className:`w-7 h-7 rounded-lg border flex items-center justify-center hover:text-[var(--ants-text)] hover:border-[var(--ants-border-strong)] cursor-pointer`,children:(0,N.jsx)(ut,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]})]}),(0,N.jsx)(`div`,{style:{background:`var(--ants-bundle-bg)`},className:`flex-1 min-h-0 overflow-auto p-4`,children:(0,N.jsx)(`pre`,{"data-testid":`ant-code-content`,className:`text-[12px] leading-[1.6] font-mono text-[var(--ants-text)] m-0`,children:(0,N.jsx)(`code`,{className:`block min-w-max`,children:o.map((e,t)=>(0,N.jsxs)(`div`,{className:`flex`,children:[(0,N.jsx)(`span`,{"aria-hidden":`true`,className:`w-9 pr-3 text-right select-none text-[var(--ants-text-muted)] opacity-60 shrink-0 tabular-nums`,children:t+1}),(0,N.jsx)(`span`,{className:`whitespace-pre flex-1`,children:e||` `})]},t))})})}),(0,N.jsxs)(`div`,{style:{borderColor:`var(--ants-border)`,background:`var(--ants-shell)`},className:`px-5 py-2.5 border-t flex items-center justify-between gap-3 text-[11px] text-[var(--ants-text-muted)] shrink-0 flex-wrap`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2 font-mono tabular-nums`,children:[(0,N.jsxs)(`span`,{children:[o.length,` lines`]}),(0,N.jsx)(`span`,{"aria-hidden":`true`,children:`·`}),(0,N.jsx)(`span`,{children:bt(s)})]}),c.length>0&&(0,N.jsxs)(`div`,{className:`flex items-center gap-2 font-mono truncate max-w-full`,children:[(0,N.jsx)(`span`,{children:`Defaults:`}),(0,N.jsx)(`span`,{className:`text-[var(--ants-text-secondary)] truncate`,children:c.map(([e,t])=>`${e}=${String(t)}`).join(`, `)})]})]})]})})}function Dt(e,t,n,r){return{left:Math.min(e,n),top:Math.min(t,r),right:Math.max(e,n),bottom:Math.max(t,r)}}function Ot(e,t,n){return{x:Math.min(Math.max(e,n.left),n.right),y:Math.min(Math.max(t,n.top),n.bottom)}}function kt(e,t,n,r,i=5){return Math.hypot(n-e,r-t)>=i}function At(e,t){return!(e.right<t.left||e.left>t.right||e.bottom<t.top||e.top>t.bottom)}function jt(e,t){let n=[];for(let r of t)At(e,r.rect)&&n.push(r.id);return n}function Mt(e,t,n,r,i){return{x:e-n.left+r,y:t-n.top+i}}function Nt(e,t,n,r){return{left:e.left-t.left+n,top:e.top-t.top+r,right:e.right-t.left+n,bottom:e.bottom-t.top+r}}function Pt(e,t,n,r){let i=e.left-n+t.left,a=e.top-r+t.top,o=e.right-n+t.left,s=e.bottom-r+t.top;return{left:Math.max(t.left,Math.min(t.right,i)),top:Math.max(t.top,Math.min(t.bottom,a)),right:Math.max(t.left,Math.min(t.right,o)),bottom:Math.max(t.top,Math.min(t.bottom,s))}}function Ft(e,t,n=44,r=18){if(e<t.top+n){let i=Math.min(1,(t.top+n-e)/n);return-Math.max(4,Math.round(i*r))}if(e>t.bottom-n){let i=Math.min(1,(e-(t.bottom-n))/n);return Math.max(4,Math.round(i*r))}return 0}function It(e,t){let n=new Set(e),r=[...e],i=0;for(let e of t){let t=e.trim();t&&!n.has(t)&&(n.add(t),r.push(t),i+=1)}return{nextIds:r,addedCount:i}}var Lt=[{id:`grid`,label:`Icon grid view`,icon:Te},{id:`cards`,label:`Cards view`,icon:M},{id:`list`,label:`List view`,icon:Ae}],Rt=[{id:`all`,label:`All`},{id:`images`,label:`Images`},{id:`pdf`,label:`PDF`},{id:`files`,label:`Files`},{id:`data`,label:`Data`},{id:`media`,label:`Media`},{id:`security`,label:`Security`},{id:`text`,label:`Text`},{id:`web`,label:`Web`},{id:`code`,label:`Code`},{id:`utils`,label:`Utils`}],zt={images:`Images`,pdf:`PDF`,files:`Files`,data:`Data`,media:`Media`,security:`Security`,text:`Text`,web:`Web`,code:`Code`,utils:`Utilities`};function Bt(e,t){return ht(e,t)}var P=272;function Vt({ants:e,totalWorkersCount:t,totalScoutsCount:n,selectedAntId:r,runningAntId:i,highlightedAntIds:a,bundleOpen:o,marqueeResetSeq:s=0,favoriteAntIds:c,activeCategory:l,displayMode:u,searchQuery:d,onSearchChange:f,onCategoryChange:p,onDisplayModeChange:m,onClearFilters:g,onSelectAnt:_,onInspectAntCode:v,onToggleFavorite:y,onDragAntStart:b,onDragAntEnd:ee,className:te=``}){let x=new Set(c),[S,C]=(0,h.useState)(null),[w,T]=(0,h.useState)(!1),[ie,E]=(0,h.useState)([]),[D,ae]=(0,h.useState)(null),oe=(0,h.useRef)(null),O=(0,h.useRef)(null),se=(0,h.useRef)(null),ce=new Set(ie),le=(0,h.useCallback)(()=>{oe.current!==null&&(window.clearTimeout(oe.current),oe.current=null)},[]);(0,h.useEffect)(()=>()=>le(),[le]),(0,h.useEffect)(()=>{if(!w)return;let e=e=>{O.current&&!O.current.contains(e.target)&&T(!1)},t=e=>{e.key===`Escape`&&T(!1)};return document.addEventListener(`mousedown`,e),document.addEventListener(`keydown`,t),()=>{document.removeEventListener(`mousedown`,e),document.removeEventListener(`keydown`,t)}},[w]);let ue=(0,h.useCallback)((e,t)=>{le();let n=t.getBoundingClientRect(),r=window.innerWidth,i=Math.min(Math.max(16,n.left+n.width/2-P/2),Math.max(16,r-P-16)),a=n.top>152?`above`:`below`,o=a===`above`?n.top-8:n.bottom+8;C({ant:e,left:i,top:o,placement:a})},[le]),de=(0,h.useCallback)(()=>{le(),oe.current=window.setTimeout(()=>{C(null),oe.current=null},140)},[le]),fe=(0,h.useCallback)(()=>{le(),C(null)},[le]);(0,h.useEffect)(()=>{E([]),ae(null)},[o,s]),(0,h.useEffect)(()=>{if(!o)return;let t=t=>{if(t.key===`Escape`&&ie.length>0)E([]);else if((t.ctrlKey||t.metaKey)&&t.key.toLowerCase()===`a`){let n=document.activeElement;if(n&&(n.tagName===`INPUT`||n.tagName===`TEXTAREA`||n.isContentEditable))return;t.preventDefault(),E(e.map(e=>e.id))}};return window.addEventListener(`keydown`,t),()=>window.removeEventListener(`keydown`,t)},[o,ie.length,e]);let pe=e=>{if(!o||e.button!==0)return;let t=e.target;if(t?.closest(`[data-ant-draggable="true"]`)||t?.closest(`button, input, a, [role="menu"], [role="dialog"]`))return;let n=se.current;if(!n)return;e.preventDefault();let r=n.getBoundingClientRect(),i=Ot(e.clientX,e.clientY,r),a=Mt(i.x,i.y,r,n.scrollLeft,n.scrollTop),s=e.shiftKey||e.metaKey||e.ctrlKey,c=s?ie:[],l=!1,u=e.clientX,d=e.clientY,f=null,p=e=>{let t=n.querySelectorAll(`[data-ant-item-id]`),r=[],i=n.scrollLeft,a=n.scrollTop;return t.forEach(t=>{let n=t.dataset.antItemId;if(!n)return;let o=t.getBoundingClientRect();r.push({id:n,rect:Nt({left:o.left,top:o.top,right:o.right,bottom:o.bottom},e,i,a)})}),r},m=()=>{let e=n.getBoundingClientRect(),t=Ot(u,d,e),r=Mt(t.x,t.y,e,n.scrollLeft,n.scrollTop),i=Dt(a.x,a.y,r.x,r.y);ae(Pt(i,e,n.scrollLeft,n.scrollTop));let o=jt(i,p(e));if(s){let e=Array.from(new Set([...c,...o]));E(e)}else E(o)},h=()=>{f!==null&&(window.cancelAnimationFrame(f),f=null)},g=()=>{if(f=null,!l)return;let e=n.getBoundingClientRect(),t=Ft(d,e,56,22);if(t===0)return;let r=n.scrollTop;n.scrollTop+=t,n.scrollTop!==r&&(m(),f=window.requestAnimationFrame(g))},_=()=>{if(!l||f!==null)return;let e=n.getBoundingClientRect();Ft(d,e,56,22)!==0&&(f=window.requestAnimationFrame(g))},v=e=>{u=e.clientX,d=e.clientY;let t=n.getBoundingClientRect(),r=Ot(u,d,t),i=Mt(r.x,r.y,t,n.scrollLeft,n.scrollTop);(l||kt(a.x,a.y,i.x,i.y,4))&&(l||(l=!0,fe()),m(),_())},y=()=>{if(!l){let e=n.getBoundingClientRect(),t=Ot(u,d,e),r=Mt(t.x,t.y,e,n.scrollLeft,n.scrollTop);kt(a.x,a.y,r.x,r.y,4)&&(l=!0,fe())}l&&m()},b=()=>{h(),window.removeEventListener(`mousemove`,v),window.removeEventListener(`mouseup`,b),window.removeEventListener(`blur`,b),n.removeEventListener(`scroll`,y),ae(null),!l&&!s&&E([])};window.addEventListener(`mousemove`,v),window.addEventListener(`mouseup`,b),window.addEventListener(`blur`,b),n.addEventListener(`scroll`,y,{passive:!0})},me=(e,t)=>{o&&(e.shiftKey||e.metaKey||e.ctrlKey)?(e.preventDefault(),E(e=>e.includes(t)?e.filter(e=>e!==t):[...e,t])):(ie.length>0&&E([]),_(t))},he=(e,t)=>{fe();let n=ce.has(t)&&ie.length>0?ie:[t];if(e.dataTransfer.setData(`application/x-ant-ids`,JSON.stringify(n)),e.dataTransfer.setData(`application/x-ant-id`,n[0]),e.dataTransfer.setData(`text/plain`,n.join(`,`)),e.dataTransfer.effectAllowed=`copy`,n.length>1&&e.dataTransfer.setDragImage){let t=document.createElement(`div`);t.textContent=`${n.length} ants`,t.style.position=`fixed`,t.style.top=`-999px`,t.style.left=`-999px`,t.style.padding=`6px 12px`,t.style.borderRadius=`8px`,t.style.background=`#18181b`,t.style.color=`#ffffff`,t.style.fontSize=`12px`,t.style.fontWeight=`700`,t.style.fontFamily=`Manrope, system-ui, sans-serif`,t.style.boxShadow=`0 6px 18px rgba(0,0,0,0.22)`,document.body.appendChild(t),e.dataTransfer.setDragImage(t,18,16),window.requestAnimationFrame(()=>t.remove())}b(n)};(0,h.useEffect)(()=>{u!==`grid`&&fe()},[u,fe]);let ge=S?Bt(S.ant.id,S.ant.cat):null,_e=S?x.has(S.ant.id):!1,ve=l!==`all`&&l!==`favorites`,ye=ve?Rt.find(e=>e.id===l)?.label??`Categories`:`Categories`,k=l===`favorites`,be=e.filter(e=>(e.role??`worker`)!==`scout`),A=e.filter(e=>e.role===`scout`),j=A.length>0||l===`all`&&!d.trim(),xe=(e,t)=>u===`grid`?(0,N.jsx)(`div`,{"data-testid":`${t}-grid`,className:`grid grid-cols-[repeat(auto-fill,minmax(92px,1fr))] justify-items-center gap-x-2.5 gap-y-5`,children:e.map(e=>{let t=Bt(e.id,e.cat),n=r===e.id,s=i===e.id,c=!!a?.has(e.id),l=ce.has(e.id);return(0,N.jsxs)(`div`,{"data-testid":`ant-tile-${e.id}`,"data-ant-item-id":e.id,"data-marquee-selected":l?`true`:void 0,style:l?{background:`var(--ants-surface-hover)`,boxShadow:`inset 0 0 0 1px var(--ants-border-strong)`}:void 0,onContextMenu:t=>{t.preventDefault(),fe(),v(e.id)},className:`relative group w-full flex flex-col items-center gap-1.5 pt-2 pb-1 rounded-2xl transition-colors`,children:[(0,N.jsxs)(`div`,{className:`relative flex items-center justify-center ant-tile-alive`,children:[(0,N.jsxs)(`svg`,{width:`36`,height:`11`,viewBox:`0 0 36 11`,fill:`none`,"aria-hidden":`true`,className:`pointer-events-none absolute left-1/2 -translate-x-1/2 overflow-visible z-10 ${n||c?`-top-[13px]`:`-top-[9px]`}`,children:[(0,N.jsx)(`path`,{d:`M14 10.5 C 12.5 5.4, 9.8 2.6, 6.2 1.8`,stroke:n?`var(--ants-text)`:t.bg,strokeWidth:`1.5`,strokeLinecap:`round`,className:`ant-feeler-l ${n?`opacity-90`:`opacity-60 group-hover:opacity-95`}`}),(0,N.jsx)(`circle`,{cx:`5.8`,cy:`1.8`,r:`1.15`,fill:n?`var(--ants-text)`:t.bg,className:`ant-feeler-l ${n?`opacity-95`:`opacity-70 group-hover:opacity-100`}`}),(0,N.jsx)(`path`,{d:`M22 10.5 C 23.5 5.4, 26.2 2.6, 29.8 1.8`,stroke:n?`var(--ants-text)`:t.bg,strokeWidth:`1.5`,strokeLinecap:`round`,className:`ant-feeler-r ${n?`opacity-90`:`opacity-60 group-hover:opacity-95`}`}),(0,N.jsx)(`circle`,{cx:`30.2`,cy:`1.8`,r:`1.15`,fill:n?`var(--ants-text)`:t.bg,className:`ant-feeler-r ${n?`opacity-95`:`opacity-70 group-hover:opacity-100`}`})]}),(0,N.jsx)(`button`,{type:`button`,"data-ant-draggable":o?`true`:void 0,draggable:o,onDragStart:t=>he(t,e.id),onDragEnd:ee,onClick:t=>me(t,e.id),onMouseEnter:t=>ue(e,t.currentTarget),onMouseLeave:de,onFocus:t=>ue(e,t.currentTarget),onBlur:de,"aria-label":`${e.name} - ${e.desc}`,"aria-pressed":n||l,style:{backgroundColor:t.bg,color:t.fg},className:`relative w-12 h-12 rounded-[14px] flex items-center justify-center shadow-xs hover:brightness-106 active:scale-95 ${o?`cursor-grab active:cursor-grabbing`:`cursor-pointer`} ${s?`ant-running`:``} ${n||l?`ring-2 ring-[var(--ants-text)] ring-offset-2 ring-offset-[var(--ants-bundle-bg)]`:c?`ring-2 ring-[var(--ants-text-secondary)] ring-offset-2 ring-offset-[var(--ants-bundle-bg)]`:``}`,children:(0,N.jsx)(Ct,{name:e.icon,className:`w-5 h-5`})}),k&&(0,N.jsx)(`button`,{type:`button`,"data-testid":`remove-favorite-${e.id}`,onPointerDown:e=>e.stopPropagation(),onClick:t=>{t.stopPropagation(),fe(),y(e.id)},"aria-label":`Remove ${e.name} from Favorites`,title:`Remove from Favorites`,style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border-strong)`,color:`var(--ants-text-muted)`},className:`absolute -top-1.5 -right-1.5 z-20 w-5 h-5 rounded-full border shadow-xs flex items-center justify-center opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto transition-opacity hover:text-[var(--ants-text)] hover:bg-[var(--ants-surface)] cursor-pointer`,children:(0,N.jsx)(ut,{className:`w-3 h-3`,"aria-hidden":`true`})})]}),(0,N.jsxs)(`div`,{className:`flex flex-col items-center gap-1 w-full`,children:[(0,N.jsx)(`span`,{className:`text-[11px] font-medium text-[var(--ants-text-secondary)] text-center leading-tight max-w-full truncate`,children:e.name}),(0,N.jsxs)(`span`,{"aria-hidden":`true`,className:`flex items-center gap-1 h-1 ${n||s||c?`opacity-100`:`opacity-0`}`,children:[(0,N.jsx)(`span`,{className:`w-1 h-1 rounded-full`,style:{backgroundColor:t.bg}}),(0,N.jsx)(`span`,{className:`w-1 h-1 rounded-full opacity-60`,style:{backgroundColor:t.bg}}),(0,N.jsx)(`span`,{className:`w-1 h-1 rounded-full opacity-30`,style:{backgroundColor:t.bg}})]})]})]},e.id)})}):u===`cards`?(0,N.jsx)(`div`,{"data-testid":t===`workers`?`ants-cards-view`:`scouts-cards-view`,className:`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5`,children:e.map(e=>{let t=Bt(e.id,e.cat),n=r===e.id,s=i===e.id,c=!!a?.has(e.id),l=ce.has(e.id),u=x.has(e.id);return(0,N.jsxs)(`div`,{"data-testid":`ant-card-${e.id}`,"data-ant-item-id":e.id,"data-ant-draggable":o?`true`:void 0,"data-marquee-selected":l?`true`:void 0,draggable:o,onDragStart:t=>he(t,e.id),onDragEnd:ee,onClick:t=>me(t,e.id),onContextMenu:t=>{t.preventDefault(),fe(),v(e.id)},role:`button`,tabIndex:0,onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),_(e.id))},"aria-label":`${e.name} - ${e.desc}`,"aria-pressed":n||l,style:{background:l?`var(--ants-surface-hover)`:`var(--ants-card)`,borderColor:n||l?`var(--ants-text)`:c?`var(--ants-border-strong)`:`var(--ants-border)`},className:`group relative rounded-2xl border p-3.5 flex items-start gap-3 hover:border-[var(--ants-border-strong)] ${o?`cursor-grab active:cursor-grabbing`:`cursor-pointer`} ${s?`ant-running`:``}`,children:[(0,N.jsxs)(`div`,{className:`relative shrink-0 mt-1`,children:[(0,N.jsxs)(`svg`,{width:`30`,height:`9`,viewBox:`0 0 36 11`,fill:`none`,"aria-hidden":`true`,className:`pointer-events-none absolute -top-[8px] left-1/2 -translate-x-1/2 overflow-visible`,children:[(0,N.jsx)(`path`,{d:`M14 10.5 C 12.5 5.4, 9.8 2.6, 6.2 1.8`,stroke:n?`var(--ants-text)`:t.bg,strokeWidth:`1.6`,strokeLinecap:`round`}),(0,N.jsx)(`circle`,{cx:`5.8`,cy:`1.8`,r:`1.2`,fill:n?`var(--ants-text)`:t.bg}),(0,N.jsx)(`path`,{d:`M22 10.5 C 23.5 5.4, 26.2 2.6, 29.8 1.8`,stroke:n?`var(--ants-text)`:t.bg,strokeWidth:`1.6`,strokeLinecap:`round`}),(0,N.jsx)(`circle`,{cx:`30.2`,cy:`1.8`,r:`1.2`,fill:n?`var(--ants-text)`:t.bg})]}),(0,N.jsx)(`div`,{style:{backgroundColor:t.bg,color:t.fg},className:`w-10 h-10 rounded-xl flex items-center justify-center shadow-xs`,children:(0,N.jsx)(Ct,{name:e.icon,className:`w-4.5 h-4.5`})})]}),(0,N.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,N.jsxs)(`div`,{className:`flex items-start justify-between gap-2`,children:[(0,N.jsxs)(`div`,{className:`min-w-0`,children:[(0,N.jsx)(`div`,{className:`text-xs font-bold text-[var(--ants-text)] truncate`,children:e.name}),(0,N.jsx)(`div`,{className:`text-[11px] text-[var(--ants-text-muted)]`,children:zt[e.cat]})]}),(0,N.jsx)(`div`,{className:`flex items-center gap-1 shrink-0`,children:k?(0,N.jsx)(`button`,{type:`button`,"data-testid":`remove-favorite-${e.id}`,onPointerDown:e=>e.stopPropagation(),onClick:t=>{t.stopPropagation(),y(e.id)},"aria-label":`Remove ${e.name} from Favorites`,title:`Remove from Favorites`,className:`w-6 h-6 rounded-md flex items-center justify-center text-[var(--ants-text-muted)] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto transition-opacity hover:text-[var(--ants-text)] hover:bg-[var(--ants-surface)] cursor-pointer`,children:(0,N.jsx)(ut,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})}):(0,N.jsx)(`button`,{type:`button`,onClick:t=>{t.stopPropagation(),y(e.id)},"aria-pressed":u,"aria-label":u?`Remove ${e.name} from Favorites`:`Add ${e.name} to Favorites`,title:u?`Remove from Favorites`:`Add to Favorites`,style:{color:u?`#f59e0b`:`var(--ants-text-muted)`},className:`w-6 h-6 rounded-md flex items-center justify-center hover:text-[var(--ants-text)] hover:bg-[var(--ants-surface)] cursor-pointer ${u?`opacity-100`:`opacity-60 group-hover:opacity-100`}`,children:(0,N.jsx)(rt,{className:`w-3.5 h-3.5`,fill:u?`currentColor`:`none`,"aria-hidden":`true`})})})]}),(0,N.jsx)(`p`,{className:`text-[11px] text-[var(--ants-text-secondary)] leading-relaxed mt-1.5 line-clamp-2`,children:e.desc})]})]},e.id)})}):(0,N.jsx)(`div`,{"data-testid":t===`workers`?`ants-list-view`:`scouts-list-view`,className:`flex flex-col gap-1.5`,children:e.map(e=>{let t=Bt(e.id,e.cat),n=r===e.id,s=i===e.id,c=!!a?.has(e.id),l=ce.has(e.id),u=x.has(e.id);return(0,N.jsxs)(`div`,{"data-testid":`ant-row-${e.id}`,"data-ant-item-id":e.id,"data-ant-draggable":o?`true`:void 0,"data-marquee-selected":l?`true`:void 0,draggable:o,onDragStart:t=>he(t,e.id),onDragEnd:ee,onClick:t=>me(t,e.id),onContextMenu:t=>{t.preventDefault(),fe(),v(e.id)},role:`button`,tabIndex:0,onKeyDown:t=>{(t.key===`Enter`||t.key===` `)&&(t.preventDefault(),_(e.id))},"aria-label":`${e.name} - ${e.desc}`,"aria-pressed":n||l,style:{background:l?`var(--ants-surface-hover)`:`var(--ants-card)`,borderColor:n||l?`var(--ants-text)`:c?`var(--ants-border-strong)`:`var(--ants-border)`},className:`group rounded-xl border px-3 py-2 flex items-center gap-3 hover:border-[var(--ants-border-strong)] ${o?`cursor-grab active:cursor-grabbing`:`cursor-pointer`} ${s?`ant-running`:``}`,children:[(0,N.jsxs)(`div`,{className:`relative shrink-0 mt-0.5`,children:[(0,N.jsxs)(`svg`,{width:`24`,height:`7`,viewBox:`0 0 36 11`,fill:`none`,"aria-hidden":`true`,className:`pointer-events-none absolute -top-[6px] left-1/2 -translate-x-1/2 overflow-visible`,children:[(0,N.jsx)(`path`,{d:`M14 10.5 C 12.5 5.4, 9.8 2.6, 6.2 1.8`,stroke:n?`var(--ants-text)`:t.bg,strokeWidth:`1.8`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M22 10.5 C 23.5 5.4, 26.2 2.6, 29.8 1.8`,stroke:n?`var(--ants-text)`:t.bg,strokeWidth:`1.8`,strokeLinecap:`round`})]}),(0,N.jsx)(`div`,{style:{backgroundColor:t.bg,color:t.fg},className:`w-8 h-8 rounded-lg flex items-center justify-center shadow-2xs`,children:(0,N.jsx)(Ct,{name:e.icon,className:`w-4 h-4`})})]}),(0,N.jsxs)(`div`,{className:`min-w-0 flex-1 flex items-center gap-2.5`,children:[(0,N.jsx)(`span`,{className:`text-xs font-semibold text-[var(--ants-text)] whitespace-nowrap`,children:e.name}),(0,N.jsx)(`span`,{className:`text-[11px] text-[var(--ants-text-muted)] truncate flex-1 hidden sm:inline`,children:e.desc})]}),(0,N.jsx)(`span`,{className:`text-[10px] font-medium text-[var(--ants-text-muted)] shrink-0 hidden md:inline`,children:zt[e.cat]}),(0,N.jsx)(`div`,{className:`flex items-center gap-1 shrink-0`,children:k?(0,N.jsx)(`button`,{type:`button`,"data-testid":`remove-favorite-${e.id}`,onPointerDown:e=>e.stopPropagation(),onClick:t=>{t.stopPropagation(),y(e.id)},"aria-label":`Remove ${e.name} from Favorites`,title:`Remove from Favorites`,className:`w-6 h-6 rounded-md flex items-center justify-center text-[var(--ants-text-muted)] opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto focus-visible:opacity-100 focus-visible:pointer-events-auto transition-opacity hover:text-[var(--ants-text)] hover:bg-[var(--ants-surface)] cursor-pointer`,children:(0,N.jsx)(ut,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})}):(0,N.jsx)(`button`,{type:`button`,onClick:t=>{t.stopPropagation(),y(e.id)},"aria-pressed":u,"aria-label":u?`Remove ${e.name} from Favorites`:`Add ${e.name} to Favorites`,title:u?`Remove from Favorites`:`Add to Favorites`,style:{color:u?`#f59e0b`:`var(--ants-text-muted)`},className:`w-6 h-6 rounded-md flex items-center justify-center hover:text-[var(--ants-text)] hover:bg-[var(--ants-surface)] cursor-pointer ${u?`opacity-100`:`opacity-55 group-hover:opacity-100`}`,children:(0,N.jsx)(rt,{className:`w-3.5 h-3.5`,fill:u?`currentColor`:`none`,"aria-hidden":`true`})})})]},e.id)})});return(0,N.jsxs)(`section`,{"aria-label":`Workers and Scouts - Hover to inspect, click to load in chat, or drag into Bundle`,onMouseDown:pe,style:{background:`var(--ants-bundle-bg)`},className:`relative flex-1 min-h-0 flex-col select-none ${o?`border-b border-[var(--ants-border)]`:``} ${te}`,children:[(0,N.jsxs)(`div`,{style:{borderColor:`var(--ants-border)`},className:`pl-[35px] pr-5 sm:px-[35px] pt-4 pb-3 border-b flex flex-col gap-3 shrink-0`,children:[(0,N.jsx)(`div`,{className:`flex items-center justify-between gap-3`,children:(0,N.jsxs)(`div`,{"data-testid":`workers-section-header`,className:`flex items-center gap-2.5`,children:[(0,N.jsx)(`h1`,{className:`text-sm font-bold tracking-tight text-[var(--ants-text)]`,children:`Workers`}),(0,N.jsxs)(`span`,{className:`text-xs font-mono tabular-nums text-[var(--ants-text-muted)]`,children:[be.length,`/`,t]})]})}),(0,N.jsxs)(`div`,{className:`flex flex-wrap sm:flex-nowrap items-center gap-2`,children:[(0,N.jsxs)(`div`,{style:{background:`var(--ants-input-bg)`,borderColor:`var(--ants-border)`},className:`flex-1 min-w-[180px] h-7 px-2.5 rounded-lg border flex items-center gap-2 focus-within:border-[var(--ants-border-strong)]`,children:[(0,N.jsx)(Xe,{className:`w-3.5 h-3.5 text-[var(--ants-text-muted)] shrink-0`,"aria-hidden":`true`}),(0,N.jsx)(`input`,{type:`search`,value:d,onChange:e=>f(e.target.value),placeholder:`Search...`,"aria-label":`Search`,className:`flex-1 min-w-0 bg-transparent text-xs text-[var(--ants-text)] placeholder:text-[var(--ants-text-muted)] focus:outline-none`}),d&&(0,N.jsx)(`button`,{type:`button`,onClick:()=>f(``),"aria-label":`Clear search`,className:`p-0.5 rounded text-[var(--ants-text-muted)] hover:text-[var(--ants-text)] cursor-pointer`,children:(0,N.jsx)(ut,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-1.5 shrink-0`,children:[(0,N.jsxs)(`div`,{ref:O,className:`relative`,children:[(0,N.jsxs)(`button`,{type:`button`,"data-testid":`categories-dropdown-btn`,onClick:()=>T(e=>!e),"aria-haspopup":`menu`,"aria-expanded":w,style:{background:ve?`var(--ants-shell)`:`var(--ants-input-bg)`,borderColor:w||ve?`var(--ants-border-strong)`:`var(--ants-border)`,color:ve?`var(--ants-text)`:`var(--ants-text-secondary)`},className:`h-7 min-w-[110px] px-3 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 hover:text-[var(--ants-text)] hover:border-[var(--ants-border-strong)] cursor-pointer whitespace-nowrap`,children:[(0,N.jsx)(`span`,{children:ye}),(0,N.jsx)(re,{className:`w-3.5 h-3.5 text-[var(--ants-text-muted)] transition-transform ${w?`rotate-180`:``}`,"aria-hidden":`true`})]}),w&&(0,N.jsx)(`div`,{role:`menu`,"aria-label":`Filter ants by category`,"data-testid":`categories-dropdown-menu`,style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border-strong)`,boxShadow:`var(--ants-shell-shadow)`},className:`absolute right-0 top-full mt-1.5 z-30 w-40 rounded-xl border p-1 flex flex-col gap-0.5`,children:Rt.map(e=>{let t=l===e.id,n=e.id===`all`?null:pt[e.id].bg;return(0,N.jsxs)(`button`,{type:`button`,role:`menuitemradio`,"aria-checked":t,onClick:()=>{p(e.id),T(!1)},style:t?{background:`var(--ants-surface)`,color:`var(--ants-text)`}:void 0,className:`w-full px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center justify-between gap-2 text-left cursor-pointer ${t?`font-semibold`:`text-[var(--ants-text-secondary)] hover:bg-[var(--ants-surface)] hover:text-[var(--ants-text)]`}`,children:[(0,N.jsxs)(`span`,{className:`flex items-center gap-2 min-w-0`,children:[n?(0,N.jsx)(`span`,{style:{backgroundColor:n},className:`w-2 h-2 rounded-full shrink-0`,"aria-hidden":`true`}):(0,N.jsx)(`span`,{style:{backgroundColor:`var(--ants-text-muted)`},className:`w-2 h-2 rounded-full shrink-0 opacity-50`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{className:`truncate`,children:e.label})]}),t&&(0,N.jsx)(ne,{className:`w-3.5 h-3.5 shrink-0`,"aria-hidden":`true`})]},e.id)})})]}),(0,N.jsxs)(`button`,{type:`button`,"data-testid":`favorites-filter-btn`,onClick:()=>p(k?`all`:`favorites`),"aria-pressed":k,style:{background:k?`var(--ants-shell)`:`var(--ants-input-bg)`,borderColor:k?`var(--ants-border-strong)`:`var(--ants-border)`,color:k?`var(--ants-text)`:`var(--ants-text-secondary)`},className:`h-7 min-w-[110px] px-3 rounded-lg border text-xs font-medium flex items-center justify-center gap-1.5 hover:text-[var(--ants-text)] hover:border-[var(--ants-border-strong)] cursor-pointer whitespace-nowrap`,children:[(0,N.jsx)(rt,{className:`w-3.5 h-3.5 shrink-0`,style:{color:k?`#f59e0b`:`currentColor`},fill:k?`currentColor`:`none`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:`Favorites`})]}),(0,N.jsx)(`div`,{role:`group`,"aria-label":`Change ants display layout`,"data-testid":`ants-display-switcher`,style:{background:`var(--ants-surface)`,borderColor:`var(--ants-border)`},className:`h-7 rounded-lg border overflow-hidden flex items-center shrink-0`,children:Lt.map(({id:e,label:t,icon:n})=>{let r=u===e;return(0,N.jsx)(`button`,{type:`button`,"data-testid":`view-mode-${e}`,onClick:()=>m(e),"aria-pressed":r,"aria-label":t,title:t,style:r?{background:`var(--ants-shell)`,color:`var(--ants-text)`}:void 0,className:`w-7 h-full flex items-center justify-center cursor-pointer ${r?`shadow-2xs`:`text-[var(--ants-text-muted)] hover:text-[var(--ants-text)]`}`,children:(0,N.jsx)(n,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})},e)})})]})]})]}),(0,N.jsx)(`div`,{ref:se,"data-testid":`ants-scroll-area`,onScroll:fe,className:`flex-1 min-h-0 overflow-y-auto no-scrollbar pl-[35px] pr-5 sm:px-[35px] py-5`,children:e.length===0?(0,N.jsxs)(`div`,{className:`h-full min-h-[140px] flex flex-col items-center justify-center text-center gap-2.5`,children:[(0,N.jsx)(`p`,{className:`text-xs font-medium text-[var(--ants-text)]`,children:l===`favorites`&&!d?`No favorite ants yet. Hover any ant and click the star to save it here.`:`No ants match "${d||l}"`}),(0,N.jsx)(`button`,{type:`button`,onClick:g,style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border-strong)`,color:`var(--ants-text)`},className:`h-7 min-w-[110px] px-3 rounded-lg border text-xs font-semibold inline-flex items-center justify-center cursor-pointer`,children:l===`favorites`&&!d?`Show all ants`:`Clear search`})]}):(0,N.jsxs)(`div`,{className:`flex flex-col`,children:[be.length>0&&xe(be,`workers`),j&&(0,N.jsxs)(`div`,{"data-testid":`scouts-section`,style:be.length>0?{borderColor:`var(--ants-border)`}:void 0,className:be.length>0?`border-t pt-5 mt-6`:``,children:[(0,N.jsxs)(`div`,{"data-testid":`scouts-section-header`,className:`flex items-center gap-2.5 mb-4`,children:[(0,N.jsx)(`h2`,{className:`text-sm font-bold tracking-tight text-[var(--ants-text)]`,children:`Scouts`}),(0,N.jsxs)(`span`,{className:`text-xs font-mono tabular-nums text-[var(--ants-text-muted)]`,children:[A.length,`/`,n]})]}),xe(A,`scouts`)]})]})}),D&&(0,N.jsx)(`div`,{"aria-hidden":`true`,"data-testid":`marquee-selection-box`,style:{left:D.left,top:D.top,width:Math.max(0,D.right-D.left),height:Math.max(0,D.bottom-D.top),borderColor:`var(--ants-text)`,background:`color-mix(in srgb, var(--ants-text) 9%, transparent)`},className:`fixed z-40 pointer-events-none rounded-lg border`}),u===`grid`&&S&&ge&&(0,N.jsxs)(`div`,{role:`dialog`,"aria-label":`${S.ant.name} details`,"data-testid":`ant-hover-card`,onMouseEnter:le,onMouseLeave:de,style:{left:S.left,top:S.top,width:P,transform:S.placement===`above`?`translateY(-100%)`:`translateY(0)`,background:`var(--ants-card)`,borderColor:`var(--ants-border-strong)`,boxShadow:`var(--ants-shell-shadow)`},className:`fixed z-40 rounded-2xl border p-4 flex flex-col gap-3`,children:[(0,N.jsxs)(`div`,{className:`flex items-start gap-3`,children:[(0,N.jsxs)(`div`,{style:{backgroundColor:ge.bg,color:ge.fg},className:`relative w-11 h-11 rounded-xl flex items-center justify-center shrink-0 shadow-xs`,children:[(0,N.jsxs)(`svg`,{width:`30`,height:`8`,viewBox:`0 0 30 8`,fill:`none`,"aria-hidden":`true`,className:`absolute -top-1.5 left-1/2 -translate-x-1/2`,children:[(0,N.jsx)(`path`,{d:`M11 7.5 C 9.5 3.5, 7 1.8, 4 1.5`,stroke:ge.bg,strokeWidth:`1.4`,strokeLinecap:`round`}),(0,N.jsx)(`path`,{d:`M19 7.5 C 20.5 3.5, 23 1.8, 26 1.5`,stroke:ge.bg,strokeWidth:`1.4`,strokeLinecap:`round`})]}),(0,N.jsx)(Ct,{name:S.ant.icon,className:`w-5 h-5`})]}),(0,N.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,N.jsx)(`div`,{className:`text-sm font-bold text-[var(--ants-text)] leading-snug`,children:S.ant.name}),(0,N.jsx)(`div`,{className:`text-[11px] font-medium text-[var(--ants-text-muted)] mt-0.5`,children:zt[S.ant.cat]})]}),(0,N.jsx)(`button`,{type:`button`,"data-testid":`hover-favorite-btn`,onClick:e=>{e.stopPropagation(),y(S.ant.id)},"aria-pressed":_e,"aria-label":_e?`Remove ${S.ant.name} from Favorites`:`Add ${S.ant.name} to Favorites`,title:_e?`Remove from Favorites`:`Add to Favorites`,style:{background:_e?`var(--ants-surface)`:`transparent`,borderColor:_e?`var(--ants-border-strong)`:`var(--ants-border)`,color:_e?`#f59e0b`:`var(--ants-text-muted)`},className:`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 hover:text-[var(--ants-text)] hover:border-[var(--ants-border-strong)] cursor-pointer`,children:(0,N.jsx)(rt,{className:`w-3.5 h-3.5`,fill:_e?`currentColor`:`none`,"aria-hidden":`true`})})]}),(0,N.jsx)(`p`,{className:`text-xs text-[var(--ants-text-secondary)] leading-relaxed`,children:S.ant.desc})]})]})}var Ht=8192,Ut=[`fetch`,`XMLHttpRequest`,`WebSocket`,`EventSource`,`importScripts`,`indexedDB`,`caches`,`eval`];function Wt(){let e=Ut.map(e=>`\`${e}\``).join(`, `);return`# Ants - Local Project Guide (AGENT.md)

Open this folder with your coding agent to add or edit local micro-tools directly on disk. No server or build step is required.

## 1. Project Layout
- \`Ants.html\` - Offline app shell and isolated Web Worker runner.
- \`ants/index.js\` - Ordered list of ant module filenames loaded by \`Ants.html\`.
- \`ants/<id>.js\` - One standalone JavaScript file per ant.
- \`assets/\` - App icons (\`ants.ico\`, \`ants.png\`, \`ants.svg\`).
- \`Create-Ants-Icon-*\` - One-click Desktop shortcut scripts pointing to \`Ants.html\`.

## 2. Two Ant Roles (Workers & Scouts)
- **Workers** (\`role: "worker"\`): Everyday offline file micro-tools (images, PDF, audio, archives, encryption) built for direct human use.
- **Scouts** (\`role: "scout"\`): Zero-token agent routines created via the **Rule of 2+**. Whenever an agent repeats the same simple deterministic file, log, JSON, diff, or formatting task more than twice, crystallize it into a Scout inside \`ants/<id>.js\` and invoke it locally for **0 tokens**.

## 3. Philosophy ("Empty Core" & Atomicity)
- Each file in \`ants/\` does **one atomic job** deterministically.
- Every ant executes inside an isolated **Web Worker sandbox** with **zero network access**.
- Use standard browser/worker APIs only (\`Uint8Array\`, \`DataView\`, \`OffscreenCanvas\`, \`createImageBitmap\`, \`crypto.subtle\`, \`CompressionStream\`, \`TextEncoder\`, \`TextDecoder\`).

## 4. Hard Thresholds & Security Rules
- **Max lines**: \`100\` lines inside \`run()\`.
- **Max size**: \`${Math.round(Ht/1024)} KB\` (\`${Ht}\` bytes).
- **Blocked APIs** (blocked by static audit and inside Worker): ${e}.
- **Return format**: Always return \`{ files, summary }\` where every file has a fresh \`ArrayBuffer\`.

## 5. How to Add a New Worker or Scout
1. Create \`ants/<id>.js\` using this exact template (keep all helper logic inside \`run\`):

\`\`\`js
(() => {
async function run(files, params = {}) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let cleaned = 0;

  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') {
      out.push(file);
      continue;
    }
    const text = dec.decode(file.buffer);
    const normalized = text
      .split(/\\r?\\n/)
      .map((line) => line.split(',').map((c) => c.trim()).join(','))
      .join('\\n');
    out.push({
      name: file.name,
      type: 'text/csv',
      buffer: enc.encode(normalized).buffer,
    });
    cleaned++;
  }

  return {
    files: out,
    summary: cleaned > 0 ? \`Trimmed \${cleaned} CSV file(s)\` : 'No CSV files found',
  };
}

window.__registerAnt({
  id: 'csv-trim',
  name: 'CSV Trim',
  version: '1.0.0',
  role: 'scout',
  cat: 'files',
  desc: 'Trims whitespace around every cell in UTF-8 CSV files.',
  triggers: ['csv', 'trim', 'clean'],
  defaultParams: {},
  timeoutMs: 4000,
  run,
});
})();
\`\`\`

2. Add \`'csv-trim.js'\` to \`window.__ANTS_FILES__\` inside \`ants/index.js\`.
3. Reload \`Ants.html\` to run the new ant immediately.

Allowed roles (\`role\`): \`"worker"\`, \`"scout"\`.
Allowed categories (\`cat\`): \`"images"\`, \`"pdf"\`, \`"files"\`, \`"data"\`, \`"media"\`, \`"security"\`, \`"text"\`, \`"web"\`, \`"code"\`, \`"utils"\`.
`}var Gt=`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256" fill="none">
  <rect x="16" y="16" width="224" height="224" rx="56" fill="#ffffff"/>
  <rect x="19" y="19" width="218" height="218" rx="53" stroke="#d4d4d8" stroke-width="6"/>
  <path d="M108 184 C 98 128, 78 96, 46 86" stroke="#18181b" stroke-width="18" stroke-linecap="round"/>
  <circle cx="44" cy="86" r="14" fill="#18181b"/>
  <path d="M148 184 C 158 128, 178 96, 210 86" stroke="#18181b" stroke-width="18" stroke-linecap="round"/>
  <circle cx="212" cy="86" r="14" fill="#18181b"/>
</svg>
`,Kt=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(Gt.trim())}`,qt=new Uint8Array([137,80,78,71,13,10,26,10,0,0,0,13,73,72,68,82,0,0,0,1,0,0,0,1,8,2,0,0,0,144,119,83,222,0,0,0,12,73,68,65,84,8,215,99,248,255,255,63,0,5,254,2,254,220,204,89,231,0,0,0,0,73,69,78,68,174,66,96,130]);function Jt(e){if(typeof btoa==`function`){let t=``,n=32768;for(let r=0;r<e.length;r+=n)t+=String.fromCharCode(...e.subarray(r,r+n));return btoa(t)}let t=globalThis.Buffer;return t?t.from(e).toString(`base64`):``}function Yt(e,t){let n=t*t*4,r=Math.ceil(t/32)*4,i=r*t,a=new Uint8Array(40+n+i),o=new DataView(a.buffer);o.setUint32(0,40,!0),o.setInt32(4,t,!0),o.setInt32(8,t*2,!0),o.setUint16(12,1,!0),o.setUint16(14,32,!0),o.setUint32(16,0,!0),o.setUint32(20,n+i,!0),o.setInt32(24,0,!0),o.setInt32(28,0,!0),o.setUint32(32,0,!0),o.setUint32(36,0,!0);let s=40+n;for(let n=0;n<t;n+=1){let i=t-1-n,o=40+n*t*4,c=s+n*r;for(let n=0;n<t;n+=1){let r=(i*t+n)*4,s=o+n*4,l=e[r],u=e[r+1],d=e[r+2],f=e[r+3];a[s]=d,a[s+1]=u,a[s+2]=l,a[s+3]=f,f<128&&(a[c+(n>>3)]|=128>>(n&7))}}return a}function F(e){let t=e.map(e=>({size:e.size,bytes:e.data??e.png??new Uint8Array})),n=t.length,r=6+n*16,i=t.reduce((e,t)=>e+t.bytes.byteLength,r),a=new Uint8Array(i),o=new DataView(a.buffer);o.setUint16(0,0,!0),o.setUint16(2,1,!0),o.setUint16(4,n,!0);let s=r;for(let e=0;e<n;e+=1){let{size:n,bytes:r}=t[e],i=6+e*16;a[i]=n>=256?0:n,a[i+1]=n>=256?0:n,a[i+2]=0,a[i+3]=0,o.setUint16(i+4,1,!0),o.setUint16(i+6,32,!0),o.setUint32(i+8,r.byteLength,!0),o.setUint32(i+12,s,!0),a.set(r,s),s+=r.byteLength}return a}function Xt(e,t=256){return F([{size:t,data:e}])}function Zt(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.lineTo(t+r-a,n),e.quadraticCurveTo(t+r,n,t+r,n+a),e.lineTo(t+r,n+i-a),e.quadraticCurveTo(t+r,n+i,t+r-a,n+i),e.lineTo(t+a,n+i),e.quadraticCurveTo(t,n+i,t,n+i-a),e.lineTo(t,n+a),e.quadraticCurveTo(t,n,t+a,n),e.closePath()}function Qt(e){if(typeof document>`u`)return null;let t=document.createElement(`canvas`);t.width=e,t.height=e;let n=t.getContext(`2d`,{willReadFrequently:!0});return n?(n.clearRect(0,0,e,e),n.scale(e/256,e/256),Zt(n,16,16,224,224,56),n.fillStyle=`#ffffff`,n.fill(),Zt(n,19,19,218,218,53),n.strokeStyle=`#d4d4d8`,n.lineWidth=6,n.stroke(),n.strokeStyle=`#18181b`,n.lineWidth=18,n.lineCap=`round`,n.beginPath(),n.moveTo(108,184),n.bezierCurveTo(98,128,78,96,46,86),n.stroke(),n.beginPath(),n.moveTo(148,184),n.bezierCurveTo(158,128,178,96,210,86),n.stroke(),n.fillStyle=`#18181b`,n.beginPath(),n.arc(44,86,14,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(212,86,14,0,Math.PI*2),n.fill(),t):null}async function $t(e){try{let t=Qt(e);if(!t)return{dib:null,png:null};let n=null;if(e<256){let r=t.getContext(`2d`,{willReadFrequently:!0});r&&(n=Yt(r.getImageData(0,0,e,e).data,e))}let r=null;if(e===256){let e=await new Promise(e=>t.toBlob(e,`image/png`));e&&(r=new Uint8Array(await e.arrayBuffer()))}return{dib:n,png:r}}catch{return{dib:null,png:null}}}async function en(){let e=[];for(let t of[16,32,48,64]){let{dib:n}=await $t(t);n&&e.push({size:t,data:n})}let{png:t}=await $t(256);t&&e.push({size:256,data:t});let n=t??qt;return{svg:Gt,png:n,ico:e.length>0?F(e):Xt(n,256),pngDataUrl:t?`data:image/png;base64,${Jt(t)}`:null}}var tn=(()=>{let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?0xedb88320^n>>>1:n>>>1;e[t]=n>>>0}return e})();function nn(e){let t=0xffffffff;for(let n=0;n<e.length;n++)t=tn[(t^e[n])&255]^t>>>8;return(t^0xffffffff)>>>0}function rn(e){let t=Math.max(1980,e.getFullYear());return{time:(e.getHours()&31)<<11|(e.getMinutes()&63)<<5|e.getSeconds()>>1&31,date:(t-1980&127)<<9|(e.getMonth()+1&15)<<5|e.getDate()&31}}function an(e,t=new Date){let n=new TextEncoder,{time:r,date:i}=rn(t),a=[],o=[],s=0;for(let t of e){let e=t.path.replace(/^\/+/,``),c=n.encode(e),l=typeof t.data==`string`?n.encode(t.data):t.data,u=nn(l),d=l.byteLength,f=new Uint8Array(30+c.length),p=new DataView(f.buffer);p.setUint32(0,67324752,!0),p.setUint16(4,20,!0),p.setUint16(6,2048,!0),p.setUint16(8,0,!0),p.setUint16(10,r,!0),p.setUint16(12,i,!0),p.setUint32(14,u,!0),p.setUint32(18,d,!0),p.setUint32(22,d,!0),p.setUint16(26,c.length,!0),p.setUint16(28,0,!0),f.set(c,30),a.push(f,l);let m=new Uint8Array(46+c.length),h=new DataView(m.buffer);h.setUint32(0,33639248,!0),h.setUint16(4,788,!0),h.setUint16(6,20,!0),h.setUint16(8,2048,!0),h.setUint16(10,0,!0),h.setUint16(12,r,!0),h.setUint16(14,i,!0),h.setUint32(16,u,!0),h.setUint32(20,d,!0),h.setUint32(24,d,!0),h.setUint16(28,c.length,!0),h.setUint16(30,0,!0),h.setUint16(32,0,!0),h.setUint16(34,0,!0),h.setUint16(36,0,!0);let g=t.executable?33261:33188;h.setUint32(38,g<<16>>>0,!0),h.setUint32(42,s,!0),m.set(c,46),o.push(m),s+=f.byteLength+d}let c=0;for(let e of o)c+=e.byteLength;let l=new Uint8Array(22),u=new DataView(l.buffer);u.setUint32(0,0x6054b50,!0),u.setUint16(4,0,!0),u.setUint16(6,0,!0),u.setUint16(8,e.length,!0),u.setUint16(10,e.length,!0),u.setUint32(12,c,!0),u.setUint32(16,s,!0),u.setUint16(20,0,!0);let d=s+c+l.byteLength,f=new Uint8Array(d),p=0;for(let e of a)f.set(e,p),p+=e.byteLength;for(let e of o)f.set(e,p),p+=e.byteLength;return f.set(l,p),f}function on(e){let t=new Map;return e.map((e,n)=>{let r=(e||`file-${n+1}`).replace(/^\/+/,``),i=r.toLowerCase(),a=t.get(i)??0;if(a===0)return t.set(i,1),r;let o=r.lastIndexOf(`.`),s=o>0&&o>r.lastIndexOf(`/`),c=s?r.slice(0,o):r,l=s?r.slice(o):``,u=a+1,d=`${c} (${u})${l}`;for(;t.has(d.toLowerCase());)u+=1,d=`${c} (${u})${l}`;return t.set(i,u),t.set(d.toLowerCase(),1),d})}function sn(e,t){return`${(e||`ants`).toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-+|-+$/g,``)||`ants`}-${t}-files.zip`}function cn(e,t){let n=on(e.map(e=>e.name)),r=e.map((e,t)=>({path:n[t],data:e.bytes}));return{name:sn(t,e.length),type:`application/zip`,bytes:an(r),fileCount:e.length}}function ln(e){return JSON.stringify(e).replace(/</g,`\\u003c`).replace(/>/g,`\\u003e`).replace(/&/g,`\\u0026`).replace(/\u2028/g,`\\u2028`).replace(/\u2029/g,`\\u2029`)}var un=`// Custom atomic .ant micro-tool
async function run(files, params = {}) {
  const out = [];
  for (const file of files) {
    out.push({
      name: file.name,
      type: file.type,
      buffer: file.buffer.slice(0),
    });
  }
  return {
    files: out,
    summary: \`Processed \${out.length} file(s) locally\`,
  };
}`;function dn(e,t=`light`,n={}){let r=!!n.previewOnly,i=n.iconPngDataUrl??null,a=ln(e.map(e=>({id:e.id,name:e.name,version:e.version,role:e.role||`worker`,cat:e.cat,desc:e.desc,triggers:e.triggers,defaultParams:e.defaultParams,timeoutMs:e.timeoutMs,code:e.code}))),o=ln(Wt()),s=ln(Ut),c=ln(un),l=`Ants`;return`<!doctype html>
<html lang="en" data-theme="${t}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${l}</title>
${[i?`  <link rel="icon" type="image/png" sizes="256x256" href="${i}" />`:``,`  <link rel="icon" type="image/svg+xml" href="${Kt}" />`,`  <link rel="shortcut icon" href="./assets/ants.ico" />`].filter(Boolean).join(`
`)}
  <style>
    :root, :root[data-theme="light"] {
      --outer: #eaecf0; --shell: #ffffff; --card: #ffffff; --side: #fafafa;
      --chat: #ffffff; --panel: #f5f6f8; --surface: #f1f2f5; --surface-hover: #e6e8ed;
      --bubble-in: #f4f5f7; --bubble-out: #e9ebef; --bubble-out-text: #18181b;
      --input: #ffffff; --border: #e5e7eb; --border-strong: #d1d5db;
      --text: #18181b; --secondary: #3f3f46; --muted: #71717a; --underline: #52525b;
      --cta: #18181b; --cta-hover: #27272a; --cta-text: #ffffff;
      --shadow: 0 20px 52px rgba(15, 23, 42, 0.08);
      --ok: #15803d; --warn: #b45309; --err: #be123c;
    }
    :root[data-theme="dark"] {
      --outer: #0a0b0d; --shell: #141518; --card: #1b1d22; --side: #141518;
      --chat: #17181c; --panel: #111215; --surface: #202228; --surface-hover: #2a2d35;
      --bubble-in: #22242a; --bubble-out: #2e313a; --bubble-out-text: #f4f4f5;
      --input: #141518; --border: #262830; --border-strong: #3a3d49;
      --text: #f4f4f5; --secondary: #d4d4d8; --muted: #8b8f9b; --underline: #d4d4d8;
      --cta: #f4f4f5; --cta-hover: #ffffff; --cta-text: #111215;
      --shadow: 0 24px 60px rgba(0, 0, 0, 0.65);
      --ok: #4ade80; --warn: #fbbf24; --err: #fb7185;
    }
    * { box-sizing: border-box; }
    html, body { height: 100%; margin: 0; font-family: "Manrope", system-ui, -apple-system, sans-serif; background: var(--outer); color: var(--text); }
    .app { height: 100%; display: flex; flex-direction: column; overflow: hidden; }
    .topbar { height: 52px; padding: 0 20px; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-shrink: 0; }
    .brand { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; letter-spacing: -0.01em; white-space: nowrap; }
    .logo { width: 28px; height: 28px; border-radius: 8px; background: var(--shell); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800; }
    .actions { display: flex; align-items: center; gap: 8px; }
    .btn { height: 28px; min-width: 68px; padding: 0 12px; border-radius: 8px; background: var(--shell); color: var(--text); border: 1px solid var(--border); font-size: 12px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 6px; white-space: nowrap; }
    .btn.icon-only { width: 28px; min-width: 28px; height: 28px; padding: 0; border-radius: 8px; }
    .btn:hover { border-color: var(--border-strong); background: var(--surface); }
    .cta { height: 28px; min-width: 110px; padding: 0 12px; border-radius: 8px; background: var(--cta); color: var(--cta-text); border: none; font-size: 12px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 5px; white-space: nowrap; }
    .cta:hover:not(:disabled) { background: var(--cta-hover); }
    .cta:disabled { opacity: 0.4; cursor: not-allowed; }
    .shell-wrap { flex: 1; min-height: 0; padding: 0 20px 20px; display: flex; }
    .shell { flex: 1; min-height: 0; display: flex; background: var(--shell); border: 1px solid var(--border); border-radius: 22px; box-shadow: var(--shadow); overflow: hidden; }
    .ants-col { width: 66.666%; min-width: 0; background: var(--panel); border-right: 1px solid var(--border); display: flex; flex-direction: column; }
    .col-top { padding: 16px 35px 12px; border-bottom: 1px solid var(--border); display: flex; flex-direction: column; gap: 10px; flex-shrink: 0; }
    .col-head { display: flex; align-items: center; justify-content: flex-start; gap: 10px; }
    .col-head h1, .chat-head h2 { margin: 0; font-size: 14px; font-weight: 700; letter-spacing: -0.01em; }
    .muted { font-size: 11px; color: var(--muted); }
    .mono { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace; font-variant-numeric: tabular-nums; }
    .search-input { width: 100%; height: 28px; padding: 0 10px; border-radius: 8px; background: var(--input); color: var(--text); border: 1px solid var(--border); font-size: 12px; outline: none; }
    .search-input:focus { border-color: var(--border-strong); }
    .tile-grid-wrap { flex: 1; min-height: 0; overflow-y: auto; padding: 18px 35px 20px; scrollbar-width: none; -ms-overflow-style: none; }
    .tile-grid-wrap::-webkit-scrollbar { display: none; }
    .tile-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(92px, 1fr)); justify-items: center; gap: 20px 10px; align-content: start; }
    .empty-note { grid-column: 1 / -1; font-size: 11px; color: var(--muted); padding: 4px 0; }
    .scouts-block { border-top: 1px solid var(--border); padding-top: 18px; margin-top: 22px; }
    .scouts-block.no-top { border-top: none; padding-top: 0; margin-top: 0; }
    .section-head { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
    .section-head h2 { margin: 0; font-size: 14px; font-weight: 700; letter-spacing: -0.01em; }
    .tile-wrap { display: flex; flex-direction: column; align-items: center; gap: 7px; padding-top: 6px; position: relative; }
    .tile-stage { position: relative; display: flex; align-items: center; justify-content: center; transition: transform 0.16s ease; }
    .tile-wrap:hover .tile-stage { transform: translateY(-2px); }
    .feelers { position: absolute; top: -9px; left: 50%; transform: translateX(-50%); pointer-events: none; z-index: 2; }
    .tile-stage.is-active .feelers { top: -13px; }
    .tile-btn { width: 48px; height: 48px; border-radius: 14px; border: none; color: #fff; font-size: 13px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 2px rgba(0,0,0,0.08); }
    .tile-btn:hover { filter: brightness(1.06); }
    .tile-btn.active { outline: 2px solid var(--text); outline-offset: 3px; }
    .tile-label { font-size: 11px; font-weight: 500; color: var(--secondary); text-align: center; max-width: 92px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .hover-card { position: fixed; z-index: 40; width: 256px; padding: 14px; border-radius: 16px; background: var(--card); border: 1px solid var(--border-strong); box-shadow: var(--shadow); pointer-events: none; display: none; flex-direction: column; gap: 8px; }
    .hover-card.show { display: flex; }
    .chat-col { width: 33.333%; min-width: 280px; background: var(--chat); display: flex; flex-direction: column; min-height: 0; }
    .chat-head { padding: 16px 20px 10px; display: flex; align-items: flex-start; justify-content: space-between; flex-shrink: 0; }
    .underline { width: 32px; height: 3px; border-radius: 99px; background: var(--underline); margin-top: 6px; }
    .chat-stream { flex: 1; min-height: 0; overflow-y: auto; overflow-x: hidden; padding: 10px 16px 14px; display: flex; flex-direction: column; gap: 12px; }
    .msg-row { display: flex; align-items: flex-start; gap: 8px; min-width: 0; max-width: 100%; }
    .msg-row.user { justify-content: flex-start; padding-right: 34px; }
    .msg-row.agent { justify-content: flex-end; padding-left: 18px; }
    .avatar { width: 28px; height: 28px; border-radius: 8px; background: var(--shell); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; flex-shrink: 0; color: var(--text); }
    .bubble { min-width: 0; max-width: calc(100% - 36px); border-radius: 16px; padding: 9px 12px; font-size: 12px; line-height: 1.48; display: flex; flex-direction: column; gap: 8px; overflow-wrap: anywhere; word-break: break-word; }
    .bubble.user-b { max-width: 100%; background: var(--bubble-in); border-top-left-radius: 4px; color: var(--text); font-weight: 500; }
    .bubble.agent-b { background: var(--bubble-out); border-top-right-radius: 4px; color: var(--bubble-out-text); }
    .inline-form { display: flex; align-items: center; gap: 6px; padding: 3px 4px 3px 9px; border-radius: 10px; background: var(--input); border: 1px solid var(--border-strong); min-width: 0; max-width: 100%; }
    .inline-form input { flex: 1; min-width: 0; border: none; background: transparent; color: var(--text); font-size: 12px; outline: none; }
    .composer { padding: 10px 14px 12px; border-top: 1px solid var(--border); flex-shrink: 0; }
    .composer-box { height: 38px; padding: 0 5px; border-radius: 12px; background: var(--input); border: 1px solid var(--border); display: flex; align-items: center; gap: 6px; }
    .composer-box:focus-within { border-color: var(--border-strong); }
    .composer-input { flex: 1; min-width: 0; border: none; background: transparent; color: var(--text); font-size: 12px; outline: none; }
    .icon-btn { width: 28px; height: 28px; border-radius: 8px; border: none; background: transparent; color: var(--muted); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 13px; }
    .icon-btn:hover { background: var(--surface); color: var(--text); }
    .send-btn { width: 28px; height: 28px; border-radius: 8px; border: none; background: var(--cta); color: var(--cta-text); cursor: pointer; display: flex; align-items: center; justify-content: center; font-weight: 700; }
    .inline-form .cta { min-width: auto; padding: 0 10px; }
    .mini-btn { height: 28px; background: var(--shell); color: var(--text); border: 1px solid var(--border); border-radius: 8px; padding: 0 12px; font-size: 12px; font-weight: 600; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 5px; white-space: nowrap; }
    .mini-btn:hover { background: var(--surface); border-color: var(--border-strong); }
    .mini-btn.active { border-color: var(--text); }
    .bubble .mini-btn { max-width: 100%; min-width: 0; overflow: hidden; justify-content: flex-start; }
    .close-icon-btn { width: 28px; height: 28px; padding: 0; border-radius: 8px; border: none; background: transparent; color: var(--muted); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .close-icon-btn:hover { background: var(--surface); color: var(--text); }
    .dl-link { display: flex; align-items: center; justify-content: space-between; gap: 10px; width: 100%; max-width: 100%; min-width: 0; padding: 7px 10px; border-radius: 10px; background: var(--shell); border: 1px solid var(--border); color: var(--text); text-decoration: none; font-size: 11px; font-weight: 600; overflow: hidden; }
    .dl-link:hover { border-color: var(--border-strong); background: var(--surface); }
    .dl-name { flex: 1 1 0; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .dl-action { flex-shrink: 0; white-space: nowrap; }
    .status-ok { color: var(--ok); font-weight: 600; font-size: 11px; }
    .status-warn { color: var(--warn); font-weight: 600; }
    .status-err { color: var(--err); font-weight: 600; }
    .backdrop { position: fixed; inset: 0; z-index: 50; background: rgba(0,0,0,0.52); display: none; justify-content: flex-end; }
    .backdrop.open { display: flex; }
    .backdrop.center { align-items: center; justify-content: center; padding: 16px; }
    .drawer { width: 100%; max-width: 640px; height: 100%; background: var(--shell); border-left: 1px solid var(--border-strong); display: flex; flex-direction: column; overflow: hidden; }
    .modal { width: 100%; max-width: 720px; max-height: 82vh; background: var(--shell); border: 1px solid var(--border-strong); border-radius: 18px; display: flex; flex-direction: column; overflow: hidden; }
    .panel-head { padding: 14px 20px; border-bottom: 1px solid var(--border); background: var(--side); display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-shrink: 0; }
    .panel-body { flex: 1; min-height: 0; overflow-y: auto; padding: 16px 20px; display: flex; flex-direction: column; gap: 10px; }
    .panel-body.spec-body { padding: 12px; overflow: hidden; }
    .spec-wrap { position: relative; flex: 1; min-height: 0; display: flex; }
    .copy-icon-btn { position: absolute; top: 8px; right: 8px; z-index: 2; width: 28px; height: 28px; padding: 0; border-radius: 8px; background: var(--shell); color: var(--muted); border: 1px solid var(--border); cursor: pointer; display: inline-flex; align-items: center; justify-content: center; }
    .copy-icon-btn:hover { background: var(--surface); border-color: var(--border-strong); color: var(--text); }
    .field-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .field-grid-3 { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px; }
    label.field { display: flex; flex-direction: column; gap: 4px; font-size: 11px; font-weight: 600; color: var(--muted); }
    label.field input, label.field select, textarea.code { background: var(--input); color: var(--text); border: 1px solid var(--border); border-radius: 9px; padding: 7px 10px; font-size: 12px; font-family: inherit; outline: none; }
    label.field input[readonly], label.field select:disabled, textarea.code[readonly] { opacity: 1; cursor: default; }
    input.no-spin::-webkit-inner-spin-button, input.no-spin::-webkit-outer-spin-button { -webkit-appearance: none; margin: 0; }
    input.no-spin { -moz-appearance: textfield; appearance: textfield; }
    textarea.code { font-family: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace; min-height: 250px; flex: 1; resize: none; line-height: 1.5; }
    pre.spec { margin: 0; padding: 14px 44px 14px 14px; border-radius: 12px; background: var(--panel); border: 1px solid var(--border); font-size: 11px; line-height: 1.55; white-space: pre-wrap; word-break: break-word; overflow-y: auto; flex: 1; width: 100%; }
    pre.spec::-webkit-scrollbar { width: 5px; }
    pre.spec::-webkit-scrollbar-thumb { background: var(--border-strong); border-radius: 99px; }
    .panel-foot { padding: 12px 20px; border-top: 1px solid var(--border); background: var(--side); display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; flex-shrink: 0; }
    @media (max-width: 820px) {
      .shell { flex-direction: column; }
      .ants-col { width: 100%; height: 48%; border-right: none; border-bottom: 1px solid var(--border); }
      .chat-col { width: 100%; min-width: 0; height: 52%; }
    }
  </style>
</head>
<body>
  <div class="app">
    <!-- Top Bar: Brand | Editor, Spec, Day/Night -->
    <header class="topbar">
      <div class="brand">
        <span class="logo" aria-hidden="true">
          <svg width="16" height="12" viewBox="0 0 24 16" fill="none">
            <path d="M9.5 13.5 C 8.4 7.8, 6.2 4.6, 2.8 3.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
            <circle cx="2.5" cy="3.6" r="1.45" fill="currentColor"/>
            <path d="M14.5 13.5 C 15.6 7.8, 17.8 4.6, 21.2 3.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>
            <circle cx="21.5" cy="3.6" r="1.45" fill="currentColor"/>
          </svg>
        </span>
        <span>${l}</span>
      </div>
      <div class="actions">
        <button id="openEditorBtn" class="btn" type="button">Editor</button>
        <button id="openSpecBtn" class="btn" type="button">Spec</button>
        <button id="themeBtn" class="btn icon-only" type="button" aria-label="Toggle Day / Night mode" title="Toggle Day / Night mode"></button>
      </div>
    </header>

    <!-- Framed Minimal Shell: Left 2/3 Ants (Top Search, NO Bundle) | Right 1/3 Messenger Chat -->
    <div class="shell-wrap">
      <main class="shell">
        <section class="ants-col" aria-label="Workers and Scouts">
          <div class="col-top">
            <div class="col-head">
              <h1>Workers</h1>
              <span id="antCount" class="muted mono"></span>
            </div>
            <input id="searchInput" class="search-input" type="search" placeholder="Search..." aria-label="Search" />
          </div>
          <div class="tile-grid-wrap">
            <div id="antGrid" class="tile-grid"></div>
            <div id="scoutsBlock" class="scouts-block" style="display:none;">
              <div class="section-head">
                <h2>Scouts</h2>
                <span id="scoutCount" class="muted mono"></span>
              </div>
              <div id="scoutGrid" class="tile-grid"></div>
            </div>
          </div>
        </section>

        <section class="chat-col" aria-label="Ants Messenger Chat">
          <div class="chat-head">
            <div>
              <h2 id="chatHeading">Chat</h2>
              <div class="underline"></div>
            </div>
            <button id="resetChatBtn" class="mini-btn" type="button">Reset</button>
          </div>
          <div id="chatStream" class="chat-stream"></div>
          <form id="chatForm" class="composer">
            <input id="chatFileInput" type="file" multiple hidden />
            <div class="composer-box">
              <button id="attachBtn" class="icon-btn" type="button" title="Attach files">+</button>
              <input id="chatInput" class="composer-input" type="text" placeholder="Describe a task..." />
              <button class="send-btn" type="submit" aria-label="Send message"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z"/><path d="M6 12h16"/></svg></button>
            </div>
          </form>
        </section>
      </main>
    </div>
  </div>

  <div id="hoverCard" class="hover-card" role="tooltip"></div>

  <!-- Slide-over Ant Editor Drawer -->
  <div id="editorBackdrop" class="backdrop" role="dialog" aria-modal="true" aria-label="Ant Editor">
    <div class="drawer" onclick="event.stopPropagation()">
      <div class="panel-head">
        <div style="display:flex;align-items:center;gap:8px;">
          <strong style="font-size:13px;">Ant Editor</strong>${r?``:`
          <button id="edNewBtn" class="mini-btn" type="button">+ New Ant</button>
          <button id="edImportBtn" class="mini-btn" type="button">Import</button>
          <input id="edImportInput" type="file" accept=".ant,.json,.txt" hidden />`}
        </div>${r?``:`
        <button id="closeEditorBtn" class="close-icon-btn" type="button" aria-label="Close Ant Editor" title="Close">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>`}
      </div>
      <div class="panel-body">
        <div class="field-grid">
          <label class="field">Name<input id="edName" type="text"${r?` readonly`:``} /></label>
          <label class="field">ID<input id="edId" type="text" class="mono"${r?` readonly`:``} /></label>
        </div>
        <div class="field-grid-3">
          <label class="field">Role
            <select id="edRole"${r?` disabled`:``}>
              <option value="worker">worker</option>
              <option value="scout">scout</option>
            </select>
          </label>
          <label class="field">Category
            <select id="edCat"${r?` disabled`:``}>
              <option value="images">images</option>
              <option value="pdf">pdf</option>
              <option value="files">files</option>
              <option value="data">data</option>
              <option value="media">media</option>
              <option value="security">security</option>
              <option value="text">text</option>
              <option value="web">web</option>
              <option value="code">code</option>
              <option value="utils">utils</option>
            </select>
          </label>
          <label class="field">Timeout (ms)<input id="edTimeout" type="${r?`text`:`number`}"${r?` readonly class="mono no-spin"`:` min="500" max="30000" step="500" class="mono"`} /></label>
        </div>
        <label class="field">Description<input id="edDesc" type="text"${r?` readonly`:``} /></label>
        <label class="field">Keywords (comma separated)<input id="edTriggers" type="text" class="mono"${r?` readonly`:``} /></label>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:11px;">
          <span id="edAudit" class="mono"></span>
          <span class="muted">Web Worker Sandbox · Zero Network</span>
        </div>
        <textarea id="edCode" class="code" spellcheck="false" aria-label="Ant source code"${r?` readonly`:``}></textarea>
      </div>${r?``:`
      <div class="panel-foot">
        <div style="display:flex;gap:6px;">
          <button id="edExportBtn" class="mini-btn" type="button">Export</button>
          <button id="edDeleteBtn" class="mini-btn" type="button">Delete</button>
        </div>
        <button id="edSaveBtn" class="cta" type="button">Save Ant</button>
      </div>`}
    </div>
  </div>

  <!-- Agent Spec Modal (AGENT.md) -->
  <div id="specBackdrop" class="backdrop center" role="dialog" aria-modal="true" aria-label="AGENT.md">
    <div class="modal" onclick="event.stopPropagation()">
      <div class="panel-head">
        <strong style="font-size:13px;">AGENT.md</strong>
        <button id="closeSpecBtn" class="close-icon-btn" type="button" aria-label="Close AGENT.md" title="Close">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
        </button>
      </div>
      <div class="panel-body spec-body">
        <div class="spec-wrap">
          <button id="copySpecBtn" class="copy-icon-btn" type="button" aria-label="Copy AGENT.md" title="Copy">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
          </button>
          <pre id="specPre" class="spec mono"></pre>
        </div>
      </div>
    </div>
  </div>

  <script>
    const INITIAL_ANTS = ${a};
    const AGENT_SPEC = ${o};
    const BLOCKED_APIS = ${s};
    const MAX_LINES = 100;
    const MAX_BYTES = ${Ht};
    const NEW_ANT_CODE = ${c};
    const PREVIEW_ONLY = ${r?`true`:`false`};
    const STORAGE_KEY = 'ants_local_overrides_v1';
    const CAT_COLORS = ${JSON.stringify(Object.fromEntries(Object.entries(pt).map(([e,t])=>[e,t.bg])))};
    const COLOR_OVERRIDES = ${JSON.stringify(Object.fromEntries(Object.entries(mt).map(([e,t])=>[e,t.bg])))};

    const DISK_ANTS = [];
    window.__registerAnt = function(def) {
      if (!def || !def.id) return;
      const code = typeof def.run === 'function' ? def.run.toString() : String(def.code || '');
      const normalized = {
        id: String(def.id),
        name: String(def.name || def.id),
        version: String(def.version || '1.0.0'),
        role: def.role === 'scout' ? 'scout' : 'worker',
        cat: String(def.cat || 'utils'),
        desc: String(def.desc || ''),
        triggers: Array.isArray(def.triggers) ? def.triggers : [],
        defaultParams: def.defaultParams && typeof def.defaultParams === 'object' ? def.defaultParams : {},
        timeoutMs: Number(def.timeoutMs) || 5000,
        code,
      };
      const existing = DISK_ANTS.findIndex((a) => a.id === normalized.id);
      if (existing >= 0) DISK_ANTS[existing] = normalized;
      else DISK_ANTS.push(normalized);
    };

    function loadScript(src) {
      return new Promise((resolve) => {
        const s = document.createElement('script');
        s.src = src;
        s.onload = () => resolve(true);
        s.onerror = () => resolve(false);
        document.head.appendChild(s);
      });
    }

    async function loadProjectAnts() {
      let base = INITIAL_ANTS.map((a) => ({ ...a }));
      if (!PREVIEW_ONLY) {
        const ok = await loadScript('./ants/index.js');
        if (ok && Array.isArray(window.__ANTS_FILES__) && window.__ANTS_FILES__.length > 0) {
          for (const file of window.__ANTS_FILES__) {
            await loadScript('./ants/' + String(file).replace(/^\\.?\\//, ''));
          }
          if (DISK_ANTS.length > 0) {
            base = DISK_ANTS.map((a) => ({ ...a }));
          }
        }
      }
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const overrides = JSON.parse(raw);
          if (Array.isArray(overrides)) {
            for (const ov of overrides) {
              if (!ov || !ov.id) continue;
              const idx = base.findIndex((a) => a.id === ov.id);
              if (idx >= 0) base[idx] = ov;
              else base.push(ov);
            }
          }
        }
      } catch {}
      return base;
    }

    let ants = INITIAL_ANTS.map((a) => ({ ...a }));
    let selectedId = null;
    let phase = { stage: 'discover' };
    let pendingFiles = [];

    const gridEl = document.getElementById('antGrid');
    const countEl = document.getElementById('antCount');
    const scoutsBlockEl = document.getElementById('scoutsBlock');
    const scoutGridEl = document.getElementById('scoutGrid');
    const scoutCountEl = document.getElementById('scoutCount');
    const searchEl = document.getElementById('searchInput');
    const hoverCard = document.getElementById('hoverCard');
    const chatStream = document.getElementById('chatStream');
    const chatForm = document.getElementById('chatForm');
    const chatInput = document.getElementById('chatInput');
    const chatFileInput = document.getElementById('chatFileInput');

    const editorBackdrop = document.getElementById('editorBackdrop');
    const specBackdrop = document.getElementById('specBackdrop');
    const specPre = document.getElementById('specPre');

    const edName = document.getElementById('edName');
    const edId = document.getElementById('edId');
    const edRole = document.getElementById('edRole');
    const edCat = document.getElementById('edCat');
    const edTimeout = document.getElementById('edTimeout');
    const edDesc = document.getElementById('edDesc');
    const edTriggers = document.getElementById('edTriggers');
    const edCode = document.getElementById('edCode');
    const edAudit = document.getElementById('edAudit');

    function persist() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(ants)); } catch {}
    }

    function colorFor(ant) {
      if (ant && COLOR_OVERRIDES[ant.id]) return COLOR_OVERRIDES[ant.id];
      if (ant && CAT_COLORS[ant.cat]) return CAT_COLORS[ant.cat];
      return CAT_COLORS.utils;
    }

    const SUN_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>';
    const MOON_SVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

    function updateThemeBtn() {
      const dark = document.documentElement.getAttribute('data-theme') === 'dark';
      const btn = document.getElementById('themeBtn');
      btn.innerHTML = dark ? MOON_SVG : SUN_SVG;
      btn.setAttribute('aria-label', dark ? 'Switch to Day mode' : 'Switch to Night mode');
      btn.setAttribute('title', dark ? 'Switch to Day mode' : 'Switch to Night mode');
    }
    updateThemeBtn();
    document.getElementById('themeBtn').onclick = () => {
      const r = document.documentElement;
      r.setAttribute('data-theme', r.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      updateThemeBtn();
    };

    function auditCode(code) {
      const lines = code ? code.split(/\\r?\\n/).length : 0;
      const bytes = new TextEncoder().encode(code || '').length;
      const found = BLOCKED_APIS.filter((api) => new RegExp('\\\\b' + api + '\\\\b').test(code || ''));
      const status = found.length > 0 ? 'blocked' : (lines > MAX_LINES || bytes > MAX_BYTES ? 'warn' : 'ok');
      return { lines, bytes, found, status };
    }

    function refreshAudit() {
      const a = auditCode(edCode.value);
      if (a.status === 'blocked') { edAudit.className = 'mono status-err'; edAudit.textContent = 'Blocked: ' + a.found.join(', '); }
      else if (a.status === 'warn') { edAudit.className = 'mono status-warn'; edAudit.textContent = a.lines + '/' + MAX_LINES + ' lines · ' + a.bytes + ' B'; }
      else { edAudit.className = 'mono status-ok'; edAudit.textContent = 'OK · ' + a.lines + '/' + MAX_LINES + ' lines · ' + a.bytes + ' B'; }
      return a;
    }
    edCode.oninput = refreshAudit;

    function syncEditor() {
      const ant = ants.find((a) => a.id === selectedId) || ants[0] || null;
      if (!ant) return;
      selectedId = ant.id;
      edName.value = ant.name;
      edId.value = ant.id;
      edRole.value = ant.role === 'scout' ? 'scout' : 'worker';
      edCat.value = ant.cat || 'utils';
      edTimeout.value = ant.timeoutMs || 5000;
      edDesc.value = ant.desc || '';
      edTriggers.value = (ant.triggers || []).join(', ');
      edCode.value = ant.code || '';
      refreshAudit();
    }

    function runWorker(ant, transferFiles, params) {
      return new Promise((resolve, reject) => {
        const src = '"use strict";\\n'
          + 'const __blocked = (n) => () => { throw new Error("Sandbox blocked: " + n); };\\n'
          + JSON.stringify(BLOCKED_APIS) + '.forEach((k) => { try { Object.defineProperty(self, k, { value: __blocked(k), configurable: false }); } catch {} });\\n'
          + ant.code + '\\n'
          + 'self.onmessage = async (ev) => {\\n'
          + '  const t0 = performance.now();\\n'
          + '  try {\\n'
          + '    const res = await run(ev.data.files, ev.data.params || {});\\n'
          + '    const out = (res.files || []).map((f) => ({ name: f.name, type: f.type, buffer: f.buffer }));\\n'
          + '    self.postMessage({ ok: true, files: out, summary: res.summary || "Done", ms: Math.round(performance.now() - t0) }, out.map((f) => f.buffer));\\n'
          + '  } catch (err) { self.postMessage({ ok: false, error: err && err.message ? err.message : String(err) }); }\\n'
          + '};';
        const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
        const w = new Worker(url);
        const timer = setTimeout(() => { w.terminate(); URL.revokeObjectURL(url); reject(new Error('Timeout')); }, ant.timeoutMs || 5000);
        w.onmessage = (e) => { clearTimeout(timer); w.terminate(); URL.revokeObjectURL(url); e.data.ok ? resolve(e.data) : reject(new Error(e.data.error)); };
        w.onerror = (e) => { clearTimeout(timer); w.terminate(); URL.revokeObjectURL(url); reject(new Error(e.message || 'Worker error')); };
        w.postMessage({ files: transferFiles, params }, transferFiles.map((f) => f.buffer));
      });
    }

    const ANT_LOGO_SVG = '<svg width="14" height="10" viewBox="0 0 24 16" fill="none"><path d="M9.5 13.5 C 8.4 7.8, 6.2 4.6, 2.8 3.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="2.5" cy="3.6" r="1.45" fill="currentColor"/><path d="M14.5 13.5 C 15.6 7.8, 17.8 4.6, 21.2 3.6" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="21.5" cy="3.6" r="1.45" fill="currentColor"/></svg>';

    function addBubble(sender, text, extraBuilder) {
      const row = document.createElement('div');
      row.className = 'msg-row ' + sender;
      const b = document.createElement('div');
      b.className = 'bubble ' + (sender === 'agent' ? 'agent-b' : 'user-b');
      const p = document.createElement('div');
      p.textContent = text;
      b.appendChild(p);
      if (extraBuilder) extraBuilder(b);
      row.appendChild(b);
      if (sender === 'agent') {
        const av = document.createElement('div');
        av.className = 'avatar';
        av.innerHTML = ANT_LOGO_SVG;
        row.appendChild(av);
      }
      chatStream.appendChild(row);
      chatStream.scrollTop = chatStream.scrollHeight;
      return b;
    }

    const ZIP_CRC_TABLE = (() => {
      const t = new Uint32Array(256);
      for (let i = 0; i < 256; i++) {
        let c = i;
        for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
        t[i] = c >>> 0;
      }
      return t;
    })();

    function zipCrc32(bytes) {
      let c = 0xffffffff;
      for (let i = 0; i < bytes.length; i++) c = ZIP_CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
      return (c ^ 0xffffffff) >>> 0;
    }

    function dedupeZipNames(names) {
      const seen = new Map();
      return names.map((raw, idx) => {
        const clean = String(raw || ('file-' + (idx + 1))).replace(/^\\/+/, '');
        const key = clean.toLowerCase();
        const count = seen.get(key) || 0;
        if (count === 0) { seen.set(key, 1); return clean; }
        const dot = clean.lastIndexOf('.');
        const hasExt = dot > 0 && dot > clean.lastIndexOf('/');
        const base = hasExt ? clean.slice(0, dot) : clean;
        const ext = hasExt ? clean.slice(dot) : '';
        let n = count + 1;
        let cand = base + ' (' + n + ')' + ext;
        while (seen.has(cand.toLowerCase())) { n += 1; cand = base + ' (' + n + ')' + ext; }
        seen.set(key, n);
        seen.set(cand.toLowerCase(), 1);
        return cand;
      });
    }

    function buildBatchZipName(label, count) {
      const slug = String(label || 'ants').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'ants';
      return slug + '-' + count + '-files.zip';
    }

    function createBatchZip(files) {
      const enc = new TextEncoder();
      const now = new Date();
      const dosTime = ((now.getHours() & 31) << 11) | ((now.getMinutes() & 63) << 5) | ((now.getSeconds() >> 1) & 31);
      const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 127) << 9) | (((now.getMonth() + 1) & 15) << 5) | (now.getDate() & 31);
      const names = dedupeZipNames(files.map((f) => f.name));
      const locals = [];
      const centrals = [];
      let offset = 0;
      for (let i = 0; i < files.length; i++) {
        const nameBytes = enc.encode(names[i]);
        const dataBytes = new Uint8Array(files[i].buffer);
        const crc = zipCrc32(dataBytes);
        const size = dataBytes.byteLength;
        const lh = new Uint8Array(30 + nameBytes.length);
        const lv = new DataView(lh.buffer);
        lv.setUint32(0, 0x04034b50, true); lv.setUint16(4, 20, true); lv.setUint16(6, 0x0800, true); lv.setUint16(8, 0, true);
        lv.setUint16(10, dosTime, true); lv.setUint16(12, dosDate, true);
        lv.setUint32(14, crc, true); lv.setUint32(18, size, true); lv.setUint32(22, size, true);
        lv.setUint16(26, nameBytes.length, true); lv.setUint16(28, 0, true);
        lh.set(nameBytes, 30);
        locals.push(lh, dataBytes);
        const ch = new Uint8Array(46 + nameBytes.length);
        const cv = new DataView(ch.buffer);
        cv.setUint32(0, 0x02014b50, true); cv.setUint16(4, (3 << 8) | 20, true); cv.setUint16(6, 20, true); cv.setUint16(8, 0x0800, true); cv.setUint16(10, 0, true);
        cv.setUint16(12, dosTime, true); cv.setUint16(14, dosDate, true);
        cv.setUint32(16, crc, true); cv.setUint32(20, size, true); cv.setUint32(24, size, true);
        cv.setUint16(28, nameBytes.length, true); cv.setUint16(30, 0, true); cv.setUint16(32, 0, true);
        cv.setUint16(34, 0, true); cv.setUint16(36, 0, true); cv.setUint32(38, (0o100644 << 16) >>> 0, true); cv.setUint32(42, offset, true);
        ch.set(nameBytes, 46);
        centrals.push(ch);
        offset += lh.byteLength + size;
      }
      let centralSize = 0;
      for (const p of centrals) centralSize += p.byteLength;
      const eocd = new Uint8Array(22);
      const ev = new DataView(eocd.buffer);
      ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true);
      ev.setUint32(12, centralSize, true); ev.setUint32(16, offset, true);
      const out = new Uint8Array(offset + centralSize + 22);
      let cur = 0;
      for (const p of locals) { out.set(p, cur); cur += p.byteLength; }
      for (const p of centrals) { out.set(p, cur); cur += p.byteLength; }
      out.set(eocd, cur);
      return out;
    }

    async function executeInChat(ant, params, files) {
      const b = addBubble('agent', 'Running ' + ant.name + ' locally...');
      try {
        const transfer = files.map((f) => ({ name: f.name, type: f.type, buffer: f.bytes.slice().buffer }));
        const res = await runWorker(ant, transfer, params || {});
        b.innerHTML = '';
        const head = document.createElement('div');
        head.className = 'status-ok';
        head.textContent = 'Completed locally (' + res.ms + 'ms)';
        const sum = document.createElement('div');
        sum.textContent = res.summary;
        b.appendChild(head);
        b.appendChild(sum);
        const outFiles = res.files || [];
        if (outFiles.length > 1) {
          const zipBytes = createBatchZip(outFiles);
          const zipName = buildBatchZipName(ant.name || ant.id, outFiles.length);
          const a = document.createElement('a');
          a.className = 'dl-link';
          a.href = URL.createObjectURL(new Blob([zipBytes], { type: 'application/zip' }));
          a.download = zipName;
          a.title = zipName + ' (' + outFiles.length + ' files)';
          const nameSpan = document.createElement('span');
          nameSpan.className = 'dl-name';
          nameSpan.textContent = zipName;
          const actionSpan = document.createElement('span');
          actionSpan.className = 'muted dl-action';
          actionSpan.textContent = 'Download ZIP';
          a.appendChild(nameSpan);
          a.appendChild(actionSpan);
          b.appendChild(a);
        } else {
          outFiles.forEach((f) => {
            const a = document.createElement('a');
            a.className = 'dl-link';
            a.href = URL.createObjectURL(new Blob([f.buffer], { type: f.type || 'application/octet-stream' }));
            a.download = f.name;
            a.title = f.name;
            const nameSpan = document.createElement('span');
            nameSpan.className = 'dl-name';
            nameSpan.textContent = f.name;
            const actionSpan = document.createElement('span');
            actionSpan.className = 'muted dl-action';
            actionSpan.textContent = 'Download';
            a.appendChild(nameSpan);
            a.appendChild(actionSpan);
            b.appendChild(a);
          });
        }
      } catch (err) {
        b.innerHTML = '';
        const errDiv = document.createElement('div');
        errDiv.className = 'status-err';
        errDiv.textContent = err && err.message ? err.message : String(err);
        b.appendChild(errDiv);
      }
      chatStream.scrollTop = chatStream.scrollHeight;
    }

    function askFilesForAnt(ant, params) {
      phase = { stage: 'await-files', ant, params };
      chatInput.placeholder = 'Describe a task...';
      if (pendingFiles.length > 0) {
        const queued = pendingFiles;
        pendingFiles = [];
        void executeInChat(ant, params, queued);
        return;
      }
      addBubble('agent', ant.name + ' is ready. Drop your files here or attach them below to run locally.', (b) => {
        const bar = document.createElement('div');
        bar.style.display = 'flex'; bar.style.gap = '6px'; bar.style.flexWrap = 'wrap';
        const up = document.createElement('button');
        up.type = 'button'; up.className = 'cta'; up.textContent = 'Attach files';
        up.onclick = () => chatFileInput.click();
        bar.appendChild(up);
        b.appendChild(bar);
      });
    }

    function activateAnt(ant) {
      selectedId = ant.id;
      renderAnts();
      const entries = Object.entries(ant.defaultParams || {});
      if (entries.length > 0) {
        const [key, defVal] = entries[0];
        phase = { stage: 'await-param', ant, key, defVal };
        addBubble('agent', 'Got it - ' + ant.name + '. What value should I use for ' + key + '?', (b) => {
          const form = document.createElement('form');
          form.className = 'inline-form';
          const inp = document.createElement('input');
          inp.type = 'text'; inp.placeholder = 'Type ' + key + ' (default ' + defVal + ')...';
          const go = document.createElement('button');
          go.type = 'submit'; go.className = 'cta'; go.style.height = '26px'; go.textContent = 'Set';
          form.appendChild(inp); form.appendChild(go);
          form.onsubmit = (ev) => {
            ev.preventDefault();
            const raw = inp.value.trim() || String(defVal);
            form.remove();
            addBubble('user', raw);
            const parsed = typeof defVal === 'number' ? (Number(raw.replace(/[^0-9.-]/g, '')) || defVal) : raw;
            askFilesForAnt(ant, { [key]: parsed });
          };
          const defBtn = document.createElement('button');
          defBtn.type = 'button'; defBtn.className = 'mini-btn';
          defBtn.textContent = 'Use ' + defVal;
          defBtn.onclick = () => {
            form.remove(); defBtn.remove();
            addBubble('user', String(defVal));
            askFilesForAnt(ant, { [key]: defVal });
          };
          b.appendChild(form);
          b.appendChild(defBtn);
          setTimeout(() => inp.focus(), 30);
        });
        return;
      }
      askFilesForAnt(ant, {});
    }

    function resetChat() {
      chatStream.innerHTML = '';
      phase = { stage: 'discover' };
      pendingFiles = [];
      selectedId = null;
      chatInput.placeholder = 'Describe a task...';
      addBubble('agent', 'Drop a file, pick an ant on the left or describe a task.');
      renderAnts();
    }

    chatForm.onsubmit = (e) => {
      e.preventDefault();
      const val = chatInput.value.trim();
      if (!val) return;
      chatInput.value = '';
      if (phase.stage === 'await-param') {
        addBubble('user', val);
        const parsed = typeof phase.defVal === 'number' ? (Number(val.replace(/[^0-9.-]/g, '')) || phase.defVal) : val;
        askFilesForAnt(phase.ant, { [phase.key]: parsed });
        return;
      }
      addBubble('user', val);
      const low = val.toLowerCase();
      const matches = ants.filter((a) => [a.name, a.id, a.desc, a.cat, ...(a.triggers || [])].join(' ').toLowerCase().includes(low) || low.split(/\\s+/).some((w) => w.length > 2 && [a.name, a.desc, ...(a.triggers || [])].join(' ').toLowerCase().includes(w)));
      if (matches.length === 0) {
        addBubble('agent', 'No matching ant found for "' + val + '". Click any ant on the left to run it.');
      } else if (matches.length === 1) {
        activateAnt(matches[0]);
      } else {
        addBubble('agent', 'I found ' + matches.length + ' matching ants. Pick one:', (b) => {
          matches.slice(0, 4).forEach((m) => {
            const btn = document.createElement('button');
            btn.type = 'button'; btn.className = 'mini-btn'; btn.style.textAlign = 'left';
            const label = m.name + ' - ' + m.desc;
            btn.title = label;
            const span = document.createElement('span');
            span.className = 'dl-name';
            span.textContent = label;
            btn.appendChild(span);
            btn.onclick = () => { addBubble('user', m.name); activateAnt(m); };
            b.appendChild(btn);
          });
        });
      }
    };

    document.getElementById('attachBtn').onclick = () => chatFileInput.click();
    document.getElementById('resetChatBtn').onclick = resetChat;
    async function handleChatFiles(fileList) {
      const list = Array.from(fileList || []);
      if (list.length === 0) return;
      const loaded = [];
      for (const f of list) {
        loaded.push({ name: f.name, type: f.type || 'application/octet-stream', bytes: new Uint8Array(await f.arrayBuffer()) });
      }
      addBubble('user', 'Attached ' + loaded.length + ' file(s)');
      if (phase.stage === 'await-files') {
        pendingFiles = [];
        await executeInChat(phase.ant, phase.params, loaded);
      } else {
        pendingFiles = pendingFiles.concat(loaded);
        addBubble('agent', 'Got your files! Pick an ant on the left to process them.');
      }
    }
    chatFileInput.onchange = async () => {
      await handleChatFiles(chatFileInput.files);
      chatFileInput.value = '';
    };
    const chatColEl = document.querySelector('.chat-col');
    if (chatColEl) {
      chatColEl.addEventListener('dragover', (e) => { e.preventDefault(); });
      chatColEl.addEventListener('drop', (e) => {
        e.preventDefault();
        if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files.length > 0) {
          handleChatFiles(e.dataTransfer.files);
        }
      });
    }

    function showHoverCard(ant, el) {
      const rect = el.getBoundingClientRect();
      const left = Math.min(Math.max(12, rect.left + rect.width / 2 - 128), Math.max(12, window.innerWidth - 268));
      const above = rect.top > 180;
      hoverCard.style.left = left + 'px';
      hoverCard.style.top = (above ? rect.top - 12 : rect.bottom + 12) + 'px';
      hoverCard.style.transform = above ? 'translateY(-100%)' : 'translateY(0)';
      const roleLabel = ant.role === 'scout' ? 'Scout' : 'Worker';
      hoverCard.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;"><span style="font-size:13px;font-weight:700;">' + ant.name + '</span><span class="muted mono">' + roleLabel + '</span></div><div class="muted" style="line-height:1.45;">' + ant.desc + '</div>';
      hoverCard.classList.add('show');
    }
    function hideHoverCard() { hoverCard.classList.remove('show'); }

    function appendAntTiles(targetEl, items) {
      items.forEach((ant) => {
        const col = colorFor(ant);
        const isAct = ant.id === selectedId;
        const feelerStroke = isAct ? 'var(--text)' : col;
        const wrap = document.createElement('div');
        wrap.className = 'tile-wrap';
        const stage = document.createElement('div');
        stage.className = 'tile-stage' + (isAct ? ' is-active' : '');
        stage.innerHTML = '<svg class="feelers" width="32" height="10" viewBox="0 0 32 10" fill="none"><path d="M12 9.5 C 10.5 4.8, 8 2.2, 5 1.6" stroke="' + feelerStroke + '" stroke-width="1.4" stroke-linecap="round"/><path d="M20 9.5 C 21.5 4.8, 24 2.2, 27 1.6" stroke="' + feelerStroke + '" stroke-width="1.4" stroke-linecap="round"/></svg>';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tile-btn' + (isAct ? ' active' : '');
        btn.style.background = col;
        btn.textContent = ant.name.slice(0, 2).toUpperCase();
        btn.onmouseenter = () => showHoverCard(ant, btn);
        btn.onmouseleave = hideHoverCard;
        btn.onclick = () => { hideHoverCard(); addBubble('user', ant.name); activateAnt(ant); };
        btn.oncontextmenu = (ev) => { ev.preventDefault(); hideHoverCard(); selectedId = ant.id; syncEditor(); editorBackdrop.classList.add('open'); };
        stage.appendChild(btn);
        const lbl = document.createElement('span');
        lbl.className = 'tile-label';
        lbl.textContent = ant.name;
        wrap.appendChild(stage);
        wrap.appendChild(lbl);
        targetEl.appendChild(wrap);
      });
    }

    function renderAnts() {
      const q = searchEl.value.trim().toLowerCase();
      const filtered = ants.filter((a) => !q || [a.name, a.id, a.desc, a.cat, a.role || 'worker', ...(a.triggers || [])].join(' ').toLowerCase().includes(q));
      const allWorkers = ants.filter((a) => a.role !== 'scout');
      const allScouts = ants.filter((a) => a.role === 'scout');
      const workers = filtered.filter((a) => a.role !== 'scout');
      const scouts = filtered.filter((a) => a.role === 'scout');

      countEl.textContent = workers.length + '/' + allWorkers.length;
      gridEl.innerHTML = '';
      scoutGridEl.innerHTML = '';
      gridEl.style.display = '';

      if (q && filtered.length === 0) {
        gridEl.innerHTML = '<div class="empty-note">No matching workers or scouts.</div>';
        scoutsBlockEl.style.display = 'none';
        return;
      }

      if (workers.length > 0) {
        appendAntTiles(gridEl, workers);
      } else if (!q) {
        gridEl.innerHTML = '<div class="empty-note">${r?`No workers in this bundle yet. Drag Workers into the Bundle to include them.`:`No workers yet. Create one in Editor or import an ant file.`}</div>';
      } else {
        gridEl.style.display = 'none';
      }

      const showScouts = !q || scouts.length > 0;
      if (showScouts) {
        scoutsBlockEl.style.display = 'block';
        scoutsBlockEl.className = (!q || workers.length > 0) ? 'scouts-block' : 'scouts-block no-top';
        scoutCountEl.textContent = scouts.length + '/' + allScouts.length;
        if (scouts.length > 0) {
          appendAntTiles(scoutGridEl, scouts);
        } else {
          scoutGridEl.innerHTML = '<div class="empty-note">${r?`No scouts in this bundle yet. Drag Scouts into the Bundle to include them.`:`No scouts yet. Create one in Editor or with your coding agent.`}</div>';
        }
      } else {
        scoutsBlockEl.style.display = 'none';
      }
    }

    // Editor & Spec controls in top-right
    document.getElementById('openEditorBtn').onclick = () => { syncEditor(); editorBackdrop.classList.add('open'); };
    const closeEditorBtn = document.getElementById('closeEditorBtn');
    if (closeEditorBtn) closeEditorBtn.onclick = () => editorBackdrop.classList.remove('open');
    editorBackdrop.onclick = () => editorBackdrop.classList.remove('open');

    const COPY_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>';
    const CHECK_SVG = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>';
    const copySpecBtn = document.getElementById('copySpecBtn');
    let copyTimer = null;

    function renderSpec() {
      specPre.textContent = AGENT_SPEC;
    }
    document.getElementById('openSpecBtn').onclick = () => { renderSpec(); specBackdrop.classList.add('open'); };
    const closeSpecBtn = document.getElementById('closeSpecBtn');
    if (closeSpecBtn) closeSpecBtn.onclick = () => specBackdrop.classList.remove('open');
    specBackdrop.onclick = () => specBackdrop.classList.remove('open');
    copySpecBtn.onclick = () => {
      const txt = specPre.textContent || '';
      const fallbackCopy = () => {
        try {
          const ta = document.createElement('textarea');
          ta.value = txt;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          document.body.removeChild(ta);
        } catch {}
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
      copySpecBtn.innerHTML = CHECK_SVG;
      copySpecBtn.setAttribute('title', 'Copied');
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(() => {
        copySpecBtn.innerHTML = COPY_SVG;
        copySpecBtn.setAttribute('title', 'Copy');
      }, 1400);
    };

    const edNewBtn = document.getElementById('edNewBtn');
    if (edNewBtn) edNewBtn.onclick = () => {
      const id = 'custom-ant-' + String(Date.now()).slice(-4);
      ants.push({ id, name: 'New Ant', version: '1.0.0', role: 'worker', cat: 'utils', desc: 'Custom local micro-tool', triggers: [id], defaultParams: {}, timeoutMs: 5000, code: NEW_ANT_CODE });
      selectedId = id; persist(); syncEditor(); renderAnts();
    };
    const edSaveBtn = document.getElementById('edSaveBtn');
    if (edSaveBtn) edSaveBtn.onclick = () => {
      if (refreshAudit().status === 'blocked') return;
      const cleanId = (edId.value.trim() || 'custom-ant').toLowerCase().replace(/[^a-z0-9-_]/g, '-');
      const next = { id: cleanId, name: edName.value.trim() || cleanId, version: '1.0.0', role: edRole.value === 'scout' ? 'scout' : 'worker', cat: edCat.value || 'utils', desc: edDesc.value.trim() || 'Custom micro-tool', triggers: edTriggers.value.split(',').map((s) => s.trim()).filter(Boolean), defaultParams: {}, timeoutMs: Math.max(500, Math.min(30000, Number(edTimeout.value) || 5000)), code: edCode.value };
      const idx = ants.findIndex((a) => a.id === selectedId);
      if (idx >= 0) ants[idx] = next; else ants.push(next);
      selectedId = next.id; persist(); renderAnts(); editorBackdrop.classList.remove('open');
    };
    const edDeleteBtn = document.getElementById('edDeleteBtn');
    if (edDeleteBtn) edDeleteBtn.onclick = () => {
      ants = ants.filter((a) => a.id !== selectedId);
      selectedId = ants[0] ? ants[0].id : null;
      persist(); syncEditor(); renderAnts();
    };
    const edExportBtn = document.getElementById('edExportBtn');
    if (edExportBtn) edExportBtn.onclick = () => {
      const ant = ants.find((a) => a.id === selectedId);
      if (!ant) return;
      const meta = { id: ant.id, name: ant.name, version: ant.version || '1.0.0', role: ant.role === 'scout' ? 'scout' : 'worker', cat: ant.cat, desc: ant.desc, triggers: ant.triggers || [], defaultParams: ant.defaultParams || {}, timeoutMs: ant.timeoutMs || 5000 };
      const jsOut = '(() => {\\n' + ant.code.trim() + '\\n\\nwindow.__registerAnt(' + JSON.stringify(meta, null, 2).replace(/\\}\\s*$/, '  ,"run": run\\n}') + ');\\n})();\\n';
      const a = document.createElement('a');
      a.href = URL.createObjectURL(new Blob([jsOut], { type: 'text/javascript;charset=utf-8' }));
      a.download = ant.id + '.js'; a.click();
    };
    const edImportBtn = document.getElementById('edImportBtn');
    const edImportInput = document.getElementById('edImportInput');
    if (edImportBtn && edImportInput) {
      edImportBtn.onclick = () => edImportInput.click();
      edImportInput.onchange = async (e) => {
        const file = e.target.files && e.target.files[0]; if (!file) return;
        try {
          const text = await file.text();
          if (text.trim().startsWith('{')) {
            const meta = JSON.parse(text);
            if (meta && meta.id && typeof meta.code === 'string') {
              const imp = { id: meta.id, name: meta.name || meta.id, version: meta.version || '1.0.0', role: meta.role === 'scout' ? 'scout' : 'worker', cat: meta.cat || 'utils', desc: meta.desc || '', triggers: meta.triggers || [], defaultParams: meta.defaultParams || {}, timeoutMs: meta.timeoutMs || 5000, code: meta.code };
              ants = ants.filter((a) => a.id !== imp.id).concat(imp);
              selectedId = imp.id; persist(); syncEditor(); renderAnts();
            }
          }
        } catch {}
        e.target.value = '';
      };
    }

    searchEl.oninput = renderAnts;
    (async () => {
      ants = await loadProjectAnts();
      resetChat();
    })();
  <\/script>
</body>
</html>`}function fn(e){return`(() => {\n${e.code.trim()}\n\nwindow.__registerAnt(${JSON.stringify({id:e.id,name:e.name,version:e.version||`1.0.0`,role:e.role||`worker`,cat:e.cat,desc:e.desc,triggers:e.triggers||[],defaultParams:e.defaultParams||{},timeoutMs:e.timeoutMs||5e3},null,2).replace(/\n\}$/,`,
  run,
}`)});\n})();\n`}function pn(){return`Option Explicit\r
Dim fso, sh, dir, htmlPath, iconPath, fallbackIconPath, fileUrl, desktop, startPrograms, profileDir, browser, candidates, p\r
Set fso = CreateObject("Scripting.FileSystemObject")\r
Set sh = CreateObject("WScript.Shell")\r
dir = fso.GetParentFolderName(WScript.ScriptFullName)\r
htmlPath = dir & "\\Ants.html"\r
iconPath = dir & "\\assets\\ants-light.ico"\r
fallbackIconPath = dir & "\\assets\\ants.ico"\r
If Not fso.FileExists(iconPath) Then iconPath = fallbackIconPath\r
fileUrl = "file:///" & Replace(Replace(Replace(Replace(htmlPath, "%", "%25"), "\\", "/"), " ", "%20"), "#", "%23")\r
desktop = sh.SpecialFolders("Desktop")\r
startPrograms = sh.SpecialFolders("Programs")\r
profileDir = sh.ExpandEnvironmentStrings("%LocalAppData%") & "\\AntsAppProfile"\r
browser = ""\r
candidates = Array( _\r
  sh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\\Microsoft\\Edge\\Application\\msedge.exe", _\r
  sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\\Microsoft\\Edge\\Application\\msedge.exe", _\r
  sh.ExpandEnvironmentStrings("%ProgramFiles%") & "\\Google\\Chrome\\Application\\chrome.exe", _\r
  sh.ExpandEnvironmentStrings("%ProgramFiles(x86)%") & "\\Google\\Chrome\\Application\\chrome.exe", _\r
  sh.ExpandEnvironmentStrings("%LocalAppData%") & "\\Google\\Chrome\\Application\\chrome.exe" _\r
)\r
For Each p In candidates\r
  If fso.FileExists(p) Then\r
    browser = p\r
    Exit For\r
  End If\r
Next\r
Sub WriteAntsShortcut(shortcutPath)\r
  Dim lnk\r
  On Error Resume Next\r
  If fso.FileExists(shortcutPath) Then fso.DeleteFile shortcutPath, True\r
  On Error GoTo 0\r
  Set lnk = sh.CreateShortcut(shortcutPath)\r
  If browser <> "" Then\r
    lnk.TargetPath = browser\r
    lnk.Arguments = "--app=" & Chr(34) & fileUrl & Chr(34) & " --user-data-dir=" & Chr(34) & profileDir & Chr(34) & " --class=Ants --no-first-run --no-default-browser-check"\r
  Else\r
    lnk.TargetPath = htmlPath\r
  End If\r
  lnk.WorkingDirectory = dir\r
  If fso.FileExists(iconPath) Then lnk.IconLocation = iconPath & ",0"\r
  lnk.Description = "Ants - Local Offline Micro-Tools"\r
  lnk.Save\r
End Sub\r
WriteAntsShortcut desktop & "\\Ants.lnk"\r
If startPrograms <> "" And fso.FolderExists(startPrograms) Then\r
  WriteAntsShortcut startPrograms & "\\Ants.lnk"\r
End If\r
On Error Resume Next\r
sh.Run "ie4uinit.exe -show", 0, False\r
On Error GoTo 0\r
MsgBox "Ants icon created on your Desktop and Start Menu!", vbInformation, "Ants"\r
`}function mn(){return`#!/bin/bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
APP="$HOME/Desktop/Ants.app"
rm -rf "$APP"
mkdir -p "$APP/Contents/MacOS" "$APP/Contents/Resources"

cat > "$APP/Contents/Info.plist" << 'PLIST'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>CFBundleName</key><string>Ants</string>
  <key>CFBundleExecutable</key><string>Ants</string>
  <key>CFBundleIdentifier</key><string>local.ants.app</string>
  <key>CFBundleVersion</key><string>1.0</string>
  <key>CFBundleIconFile</key><string>Ants.icns</string>
</dict>
</plist>
PLIST

if command -v sips >/dev/null 2>&1 && command -v iconutil >/dev/null 2>&1 && [ -f "$DIR/assets/ants.png" ]; then
  ICONSET="$(mktemp -d)/Ants.iconset"
  mkdir -p "$ICONSET"
  for sz in 16 32 64 128 256; do
    sips -z "$sz" "$sz" "$DIR/assets/ants.png" --out "$ICONSET/icon_\${sz}x\${sz}.png" >/dev/null 2>&1 || true
  done
  iconutil -c icns "$ICONSET" -o "$APP/Contents/Resources/Ants.icns" >/dev/null 2>&1 || true
fi

cat > "$APP/Contents/MacOS/Ants" << LAUNCHER
#!/bin/bash
TARGET="file://$DIR/Ants.html"
if [ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ]; then
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --app="$TARGET" >/dev/null 2>&1 &
elif [ -x "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" ]; then
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" --app="$TARGET" >/dev/null 2>&1 &
else
  open "$DIR/Ants.html"
fi
LAUNCHER
chmod +x "$APP/Contents/MacOS/Ants"
echo "Ants.app created on your Desktop!"
`}function hn(){return`#!/bin/bash
set -e
DIR="$(cd "$(dirname "$0")" && pwd)"
DESKTOP_FILE="[Desktop Entry]
Type=Application
Name=Ants
Comment=Local Offline Micro-Tools
Exec=xdg-open \\"$DIR/Ants.html\\"
Icon=$DIR/assets/ants.png
Terminal=false
Categories=Utility;
"
mkdir -p "$HOME/.local/share/applications"
printf "%s" "$DESKTOP_FILE" > "$HOME/.local/share/applications/ants.desktop"
chmod +x "$HOME/.local/share/applications/ants.desktop"
if [ -d "$HOME/Desktop" ]; then
  printf "%s" "$DESKTOP_FILE" > "$HOME/Desktop/Ants.desktop"
  chmod +x "$HOME/Desktop/Ants.desktop"
fi
echo "Ants launcher created!"
`}async function gn(e,t=`light`){let n=await en(),r=dn(e,t,{previewOnly:!1,iconPngDataUrl:n.pngDataUrl}),i=Wt(),a=e.map(e=>`${e.id}.js`),o=`// Ant files loaded automatically by Ants.html (works offline via file://)\nwindow.__ANTS_FILES__ = ${JSON.stringify(a,null,2)};\n`;return an([{path:`Ants/Ants.html`,data:r},{path:`Ants/AGENT.md`,data:i},{path:`Ants/ants/index.js`,data:o},...e.map(e=>({path:`Ants/ants/${e.id}.js`,data:fn(e)})),{path:`Ants/assets/ants.svg`,data:n.svg},{path:`Ants/assets/ants.png`,data:n.png},{path:`Ants/assets/ants.ico`,data:n.ico},{path:`Ants/assets/ants-light.ico`,data:n.ico},{path:`Ants/Create-Ants-Icon-Windows.vbs`,data:pn()},{path:`Ants/Create-Ants-Icon-Mac.command`,data:mn(),executable:!0},{path:`Ants/Create-Ants-Icon-Linux.sh`,data:hn(),executable:!0}])}function _n(e,t){let n=e.left-6,r=e.top+Math.min(e.height*.56,94),i=Math.min(46,Math.max(28,t.width*.06)),a=t.right-i,o=t.top+Math.min(t.height*.46,56),s=Math.max(40,n-a),c=n-s*.46,l=r-10,u=a+s*.14,d=o-42,f=a-u,p=o-d,m=Math.atan2(p,f),h=Math.PI/5.5,g=a-10*Math.cos(m-h),_=o-10*Math.sin(m-h),v=a-10*Math.cos(m+h),y=o-10*Math.sin(m+h),b=e=>Math.round(e*10)/10;return{curvePath:`M ${b(n)} ${b(r)} C ${b(c)} ${b(l)}, ${b(u)} ${b(d)}, ${b(a)} ${b(o)}`,headPath:`M ${b(g)} ${b(_)} L ${b(a)} ${b(o)} L ${b(v)} ${b(y)}`,startX:b(n),startY:b(r),endX:b(a),endY:b(o)}}var vn=`// Built-in offline Ant Editor (Workers & Scouts)
async function run(files, params = {}) {
  const out = [];
  for (const file of files) {
    // Runs inside a zero-network Web Worker sandbox
    out.push({ name: file.name, type: file.type, buffer: file.buffer.slice(0) });
  }
  return { files: out, summary: \`Processed \${out.length} file(s)\` };
}`;function yn({step:e,bundleAnts:t,themeMode:n,onNext:r,onDismiss:i,onDownloadNow:a}){let[o,s]=(0,h.useState)(`editor`),[c,l]=(0,h.useState)(n),[u,d]=(0,h.useState)(null);(0,h.useEffect)(()=>{l(n)},[n,e]),(0,h.useEffect)(()=>{e===`editor-preview`&&s(`editor`)},[e]),(0,h.useLayoutEffect)(()=>{if(e!==`drop`){d(null);return}let t=()=>{if(window.innerWidth<1024){d(null);return}let e=document.querySelector(`[data-testid="guide-step-bubble"]`),t=document.querySelector(`[data-testid="bundle-dropzone"]`),n=document.querySelector(`[data-testid="messenger-stream"]`);if(!e||!t){d(null);return}let r=e.getBoundingClientRect(),i=t.getBoundingClientRect();if(r.width===0||i.width===0||r.left<=i.right)d(null);else{if(n){let e=n.getBoundingClientRect();if(r.bottom<e.top+16||r.top>e.bottom-16){d(null);return}}d(_n(r,i))}};t();let n=window.requestAnimationFrame(t),r=window.setTimeout(t,120);window.addEventListener(`resize`,t);let i=document.querySelector(`[data-testid="guide-step-bubble"]`),a=document.querySelector(`[data-testid="bundle-dropzone"]`),o=document.querySelector(`[data-testid="messenger-stream"]`);o?.addEventListener(`scroll`,t,{passive:!0});let s=typeof ResizeObserver<`u`?new ResizeObserver(t):null;s&&i&&s.observe(i),s&&a&&s.observe(a),s&&o&&s.observe(o);let c=typeof MutationObserver<`u`&&o?new MutationObserver(t):null;return c&&o&&c.observe(o,{childList:!0,subtree:!0}),()=>{window.cancelAnimationFrame(n),window.clearTimeout(r),window.removeEventListener(`resize`,t),o?.removeEventListener(`scroll`,t),s?.disconnect(),c?.disconnect()}},[e,t.length]);let f=(0,h.useMemo)(()=>Wt(),[]),p=(0,h.useMemo)(()=>e===`bundle-preview`?dn(t,c,{previewOnly:!0}):``,[e,t,c]);if(!e)return null;let m=c===`dark`;return(0,N.jsxs)(`div`,{role:`region`,"aria-label":`Bundle download guide`,"data-testid":`guide-step-${e}`,className:`fixed inset-0 z-40 pointer-events-none`,children:[e===`drop`&&u&&(0,N.jsxs)(`svg`,{"aria-hidden":`true`,"data-testid":`guide-step-arrow`,className:`pointer-events-none fixed inset-0 w-full h-full hidden lg:block text-[var(--ants-text)]`,fill:`none`,children:[(0,N.jsx)(`path`,{d:u.curvePath,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeDasharray:`6 5`}),(0,N.jsx)(`path`,{d:u.headPath,stroke:`currentColor`,strokeWidth:2,strokeLinecap:`round`,strokeLinejoin:`round`})]}),e===`editor-preview`&&(0,N.jsx)(`div`,{className:`fixed inset-0 bg-black/35 backdrop-blur-[1px] flex items-center justify-center p-4 pointer-events-auto`,children:(0,N.jsxs)(`div`,{style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border-strong)`,boxShadow:`var(--ants-shell-shadow)`},className:`w-full max-w-xl rounded-2xl border overflow-hidden`,children:[(0,N.jsxs)(`div`,{style:{background:`var(--ants-sidebar)`,borderColor:`var(--ants-border)`},className:`px-5 py-3 border-b flex items-center justify-between gap-3`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`span`,{className:`text-[11px] font-mono tabular-nums text-[var(--ants-text-muted)]`,children:`Step 2 of 3 · Included in your downloaded Ants program`}),(0,N.jsx)(`h3`,{className:`text-sm font-bold text-[var(--ants-text)] mt-0.5`,children:`Ants Editor & Agent Spec Preview`})]}),(0,N.jsx)(`button`,{type:`button`,onClick:i,"aria-label":`Close guide`,className:`w-7 h-7 rounded-lg flex items-center justify-center text-[var(--ants-text-muted)] hover:text-[var(--ants-text)] hover:bg-[var(--ants-surface)] cursor-pointer shrink-0`,children:(0,N.jsx)(ut,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]}),(0,N.jsxs)(`div`,{className:`p-5 space-y-4`,children:[(0,N.jsxs)(`div`,{style:{background:m?`#0a0b0d`:`#eaecf0`,borderColor:m?`#262830`:`#e5e7eb`,color:m?`#f4f4f5`:`#18181b`},className:`rounded-xl border p-3 space-y-2.5`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2 text-[11px]`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-1.5 font-bold`,children:[(0,N.jsx)(`span`,{"aria-hidden":`true`,style:{background:m?`#141518`:`#ffffff`,borderColor:m?`#262830`:`#e5e7eb`,color:m?`#f4f4f5`:`#18181b`},className:`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0`,children:(0,N.jsx)(wt,{className:`w-4 h-4`})}),(0,N.jsx)(`span`,{children:`Ants`})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-1.5 font-semibold`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:()=>s(`editor`),"aria-pressed":o===`editor`,style:{background:m?`#141518`:`#ffffff`,borderColor:o===`editor`?m?`#f4f4f5`:`#18181b`:m?`#262830`:`#e5e7eb`,color:m?`#f4f4f5`:`#18181b`},className:`h-7 min-w-[68px] px-3 rounded-lg border text-xs flex items-center justify-center cursor-pointer`,children:`Editor`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>s(`spec`),"aria-pressed":o===`spec`,style:{background:m?`#141518`:`#ffffff`,borderColor:o===`spec`?m?`#f4f4f5`:`#18181b`:m?`#262830`:`#e5e7eb`,color:m?`#f4f4f5`:`#18181b`},className:`h-7 min-w-[68px] px-3 rounded-lg border text-xs flex items-center justify-center cursor-pointer`,children:`Spec`}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>l(e=>e===`dark`?`light`:`dark`),"aria-label":m?`Switch preview to Day mode`:`Switch preview to Night mode`,title:m?`Switch preview to Day mode`:`Switch preview to Night mode`,style:{background:m?`#141518`:`#ffffff`,borderColor:m?`#262830`:`#e5e7eb`,color:m?`#d4d4d8`:`#3f3f46`},className:`w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer shrink-0`,children:m?(0,N.jsx)(Ie,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,N.jsx)(it,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]})]}),(0,N.jsx)(`div`,{style:{background:m?`#141518`:`#ffffff`,borderColor:m?`#262830`:`#e5e7eb`},className:`rounded-xl border p-3.5 space-y-2.5`,children:o===`editor`?(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-4 text-[11px] font-mono`,children:[(0,N.jsx)(`span`,{style:{color:m?`#8b8f9b`:`#71717a`},children:`Web Worker Sandbox · Workers & Scouts`}),(0,N.jsx)(`span`,{style:{color:m?`#4ade80`:`#15803d`},className:`font-semibold whitespace-nowrap`,children:`Atomic OK · 0 Network`})]}),(0,N.jsx)(`pre`,{style:{color:m?`#f4f4f5`:`#18181b`},className:`text-[11px] font-mono leading-relaxed overflow-x-auto max-h-48`,children:vn})]}):(0,N.jsxs)(N.Fragment,{children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-4 text-[11px] font-mono`,children:[(0,N.jsx)(`span`,{style:{color:m?`#8b8f9b`:`#71717a`},children:`AGENT.md`}),(0,N.jsx)(`span`,{style:{color:m?`#4ade80`:`#15803d`},className:`font-semibold whitespace-nowrap`,children:`Ready for AI Agents`})]}),(0,N.jsx)(`pre`,{style:{color:m?`#d4d4d8`:`#3f3f46`},className:`text-[11px] font-mono leading-relaxed overflow-y-auto max-h-48 whitespace-pre-wrap break-words`,children:f})]})})]}),(0,N.jsx)(`div`,{className:`flex items-center justify-end`,children:(0,N.jsxs)(`button`,{type:`button`,onClick:r,className:`ants-cta-btn h-7 min-w-[110px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer`,children:[(0,N.jsx)(`span`,{children:`Next`}),(0,N.jsx)(b,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})]})})]})]})}),e===`bundle-preview`&&(0,N.jsx)(`div`,{role:`dialog`,"aria-modal":`true`,"aria-label":`Bundle Preview`,className:`fixed inset-0 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 pointer-events-auto`,onClick:i,children:(0,N.jsxs)(`div`,{style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border-strong)`,boxShadow:`var(--ants-shell-shadow)`},className:`w-full max-w-6xl h-[86vh] rounded-2xl border flex flex-col overflow-hidden`,onClick:e=>e.stopPropagation(),children:[(0,N.jsxs)(`div`,{style:{background:`var(--ants-sidebar)`,borderColor:`var(--ants-border)`},className:`px-5 py-3 border-b flex items-center justify-between gap-3 shrink-0`,children:[(0,N.jsxs)(`div`,{className:`flex items-center gap-2 min-w-0`,children:[(0,N.jsx)(`span`,{className:`text-[11px] font-mono tabular-nums text-[var(--ants-text-muted)]`,children:`Step 3 of 3`}),(0,N.jsx)(`span`,{className:`text-xs text-[var(--ants-text-muted)]`,children:`·`}),(0,N.jsx)(`span`,{className:`text-sm font-bold tracking-tight text-[var(--ants-text)] truncate`,children:`Bundle Preview`})]}),(0,N.jsx)(`button`,{type:`button`,onClick:i,"aria-label":`Close Bundle Preview`,className:`w-7 h-7 rounded-lg flex items-center justify-center text-[var(--ants-text-muted)] hover:text-[var(--ants-text)] hover:bg-[var(--ants-surface)] cursor-pointer shrink-0`,children:(0,N.jsx)(ut,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]}),(0,N.jsx)(`div`,{style:{background:`var(--ants-outer)`},className:`flex-1 min-h-0`,children:(0,N.jsx)(`iframe`,{title:`Ants Bundle Preview`,srcDoc:p,className:`w-full h-full border-0`})}),(0,N.jsx)(`div`,{style:{background:`var(--ants-sidebar)`,borderColor:`var(--ants-border)`},className:`px-5 py-3 border-t flex items-center justify-end shrink-0`,children:(0,N.jsxs)(`button`,{type:`button`,disabled:t.length===0,onClick:a,className:`ants-cta-btn h-7 min-w-[110px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 whitespace-nowrap`,children:[(0,N.jsx)(se,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:`Download`})]})})]})})]})}function bn({bundleAnts:e,isDraggingAnt:t,draggingAntCount:n=0,highlighted:r,onDropAnts:i,onRemoveFromBundle:a,onInspectAntCode:o,onClearBundle:s,onCloseBundle:c,className:l=``}){let[u,d]=(0,h.useState)(!1),f=(0,h.useRef)(null),[p,m]=(0,h.useState)({w:0,h:0});(0,h.useEffect)(()=>{let e=f.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect();m({w:Math.round(t.width),h:Math.round(t.height)})};if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]);let g=t||e.length===0||r,_=u||r?`var(--ants-text)`:t?`var(--ants-border-strong)`:`var(--ants-border)`;return(0,N.jsxs)(`section`,{"aria-label":`Bundle - Drag existing ants here to package your offline app`,onDragOver:e=>{e.preventDefault(),e.dataTransfer.dropEffect=`copy`,u||d(!0)},onDragLeave:e=>{e.currentTarget.contains(e.relatedTarget)||d(!1)},onDrop:e=>{e.preventDefault(),d(!1);let t=e.dataTransfer.getData(`application/x-ant-ids`);if(t)try{let e=JSON.parse(t);if(Array.isArray(e)){let t=e.map(e=>String(e).trim()).filter(Boolean);if(t.length>0){i(t);return}}}catch{}let n=e.dataTransfer.getData(`application/x-ant-id`)||e.dataTransfer.getData(`text/plain`);if(n){let e=n.split(`,`).map(e=>e.trim()).filter(Boolean);e.length>0&&i(e)}},style:{background:`var(--ants-bundle-bg)`},className:`h-[172px] sm:h-[180px] flex-col shrink-0 select-none ${l}`,children:[(0,N.jsxs)(`div`,{className:`pl-[35px] pr-5 sm:px-[35px] pt-3 pb-2 flex items-center justify-between gap-3 shrink-0`,children:[(0,N.jsx)(`div`,{className:`flex items-center gap-2.5 min-w-0`,children:(0,N.jsx)(`h2`,{"data-testid":`bundle-section-heading`,className:`text-sm font-bold tracking-tight text-[var(--ants-text)] whitespace-nowrap`,children:`Bundle`})}),(0,N.jsxs)(`div`,{"data-testid":`bundle-header-actions`,style:{background:`var(--ants-surface)`,borderColor:`var(--ants-border)`},className:`h-7 rounded-lg border overflow-hidden flex items-center shrink-0`,children:[e.length>0&&(0,N.jsx)(`button`,{type:`button`,onClick:s,"aria-label":`Clear Bundle`,title:`Clear Bundle`,className:`w-7 h-full flex items-center justify-center text-[var(--ants-text-muted)] hover:text-[var(--ants-text)] hover:bg-[var(--ants-shell)] cursor-pointer shrink-0`,children:(0,N.jsx)(ct,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})}),(0,N.jsx)(`button`,{type:`button`,onClick:c,"aria-label":`Hide Bundle`,title:`Hide Bundle`,className:`w-7 h-full flex items-center justify-center text-[var(--ants-text-muted)] hover:text-[var(--ants-text)] hover:bg-[var(--ants-shell)] cursor-pointer shrink-0`,children:(0,N.jsx)(ut,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]})]}),(0,N.jsx)(`div`,{className:`flex-1 min-h-0 pl-[35px] pr-5 sm:px-[35px] pb-3.5 flex flex-col`,children:(0,N.jsxs)(`div`,{ref:f,"data-testid":`bundle-dropzone`,"data-border-style":g?`dashed-svg`:`solid`,style:{borderColor:g?`transparent`:_,background:u?`var(--ants-surface)`:`transparent`},className:`relative flex-1 min-h-0 rounded-2xl border overflow-hidden flex`,children:[g&&p.w>4&&p.h>4&&(0,N.jsx)(`svg`,{"aria-hidden":`true`,"data-testid":`bundle-dashed-border`,width:p.w,height:p.h,viewBox:`0 0 ${p.w} ${p.h}`,fill:`none`,className:`pointer-events-none absolute inset-0 z-10 w-full h-full`,children:(0,N.jsx)(`rect`,{x:1,y:1,width:p.w-2,height:p.h-2,rx:15,ry:15,stroke:_,strokeWidth:2,strokeDasharray:`6 5`,strokeLinecap:`round`})}),(0,N.jsx)(`div`,{"data-testid":`bundle-scroll-area`,onWheel:e=>{let t=e.currentTarget;t.scrollWidth>t.clientWidth&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&(t.scrollLeft+=e.deltaY)},className:`flex-1 min-w-0 overflow-x-auto overflow-y-hidden no-scrollbar mx-2.5 my-1.5 px-1.5 flex items-center`,children:e.length===0?(0,N.jsx)(`div`,{className:`w-full text-center`,children:(0,N.jsx)(`p`,{className:`text-xs text-[var(--ants-text-muted)]`,children:u?n>1?`Drop ${n} ants here`:`Drop ant here`:`Drag ants from above into the Bundle.`})}):(0,N.jsx)(`div`,{className:`flex items-center gap-3.5 pr-1`,children:e.map(e=>(0,N.jsxs)(`div`,{onContextMenu:t=>{o&&(t.preventDefault(),o(e.id))},className:`relative group flex flex-col items-center gap-1.5 shrink-0 w-20`,children:[(0,N.jsx)(`div`,{title:e.name,style:{background:`var(--ants-bundle-tile)`,color:`var(--ants-bundle-tile-icon)`,borderColor:`var(--ants-border)`},className:`w-11 h-11 rounded-xl border flex items-center justify-center shadow-2xs`,children:(0,N.jsx)(Ct,{name:e.icon,className:`w-4 h-4`})}),(0,N.jsx)(`span`,{className:`text-[11px] font-medium text-[var(--ants-text-secondary)] max-w-[80px] truncate text-center`,children:e.name}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>a(e.id),"aria-label":`Remove ${e.name} from Bundle`,style:{background:`var(--ants-text)`,color:`var(--ants-shell)`},className:`absolute -top-1 right-2 w-4 h-4 rounded-full opacity-0 group-hover:opacity-100 focus:opacity-100 transition-opacity flex items-center justify-center cursor-pointer`,children:(0,N.jsx)(ut,{className:`w-2.5 h-2.5`,"aria-hidden":`true`})})]},e.id))})})]})})]})}var xn={"exif-strip":[`where`,`taken`,`gps`,`location`,`camera`,`privacy`,`exif`,`metadata`,`private`,`strip`],"to-webp":[`webp`,`optimize`,`web`,`lightweight`],"img-resize":[`resize`,`shrink`,`width`,`dimensions`,`scale`,`pixels`,`px`,`downscale`],"img-grayscale":[`black`,`white`,`bw`,`b&w`,`grayscale`,`greyscale`,`monochrome`,`gray`,`grey`],"img-remove-bg":[`background`,`bg`,`transparent`,`cutout`,`backdrop`,`erase`,`isolate`,`sticker`],"img-compress":[`compress`,`smaller`,`mb`,`kb`,`reduce`,`heavy`,`lighter`,`quality`],"img-to-png":[`png`,`lossless`,`webp`,`convert`],"img-to-jpg":[`jpg`,`jpeg`,`convert`,`flatten`],"img-rotate":[`rotate`,`turn`,`sideways`,`upside`,`orientation`,`90`,`180`,`270`],"img-crop-square":[`crop`,`square`,`avatar`,`profile`,`thumbnail`,`1:1`,`instagram`],"img-to-ico":[`ico`,`favicon`,`icon`,`browser`,`tab`],"jpeg-to-pdf":[`pdf`,`document`,`printable`,`combine`,`merge`,`pages`,`album`],"pdf-to-img":[`pdf`,`extract`,`pages`,`jpg`,`png`,`convert`,`pictures`],"text-to-pdf":[`text`,`txt`,`markdown`,`notes`,`pdf`,`print`,`document`],"zip-pack":[`zip`,`bundle`,`archive`,`folder`,`pack`,`multiple`],"gzip-pack":[`gzip`,`gz`,`compress`,`archive`,`pack`],"gzip-unpack":[`gunzip`,`ungzip`,`decompress`,`unpack`,`extract`,`unzip`,`gz`],"csv-summary":[`csv`,`expenses`,`total`,`sum`,`budget`,`finance`,`spreadsheet`,`summary`],"csv-to-json":[`csv`,`json`,`convert`,`table`,`rows`,`spreadsheet`],"wav-compress":[`audio`,`wav`,`sound`,`voice`,`compress`,`smaller`,`mono`,`shrink`],"wav-trim":[`audio`,`wav`,`trim`,`cut`,`clip`,`shorten`,`seconds`,`sound`],"sha256-hash":[`sha`,`sha256`,`hash`,`checksum`,`verify`,`fingerprint`,`integrity`,`digest`],"aes-encrypt":[`encrypt`,`lock`,`password`,`secret`,`protect`,`private`,`aes`,`secure`],"aes-decrypt":[`decrypt`,`unlock`,`open`,`password`,`enc`,`aes`],"bulk-rename":[`rename`,`prefix`,`name`,`number`,`date`,`batch`],"img-watermark":[`watermark`,`stamp`,`copyright`,`logo`,`brand`,`text`],"img-invert":[`invert`,`negative`,`flip`,`colors`,`reverse`],"json-format":[`json`,`pretty`,`format`,`indent`,`beautify`,`validate`],"md-to-html":[`markdown`,`md`,`html`,`webpage`,`render`,`blog`],"dedupe-lines":[`dedupe`,`duplicate`,`duplicates`,`unique`,`sort`,`alphabetical`,`lines`],"base64-encode":[`base64`,`b64`,`encode`,`uri`,`embed`],"base64-decode":[`base64`,`b64`,`decode`,`restore`,`binary`],"text-stats":[`stats`,`count`,`words`,`lines`,`length`,`size`,`analyze`],"scout-log-errors":[`log`,`logs`,`error`,`errors`,`warn`,`warning`,`stacktrace`,`exception`,`debug`],"scout-json-trim":[`trim`,`tokens`,`schema`,`compact`,`sample`,`shrink`],"scout-i18n-audit":[`i18n`,`locale`,`locales`,`translation`,`translations`,`missing`,`keys`],"scout-env-template":[`env`,`dotenv`,`secrets`,`example`,`template`,`sanitize`],"scout-text-diff":[`diff`,`compare`,`patch`,`changes`,`delta`,`difference`],"scout-md-table":[`table`,`markdown`,`rows`,`report`],"scout-code-strip":[`comments`,`minify`,`compact`,`tokens`,`code`],"scout-link-extract":[`links`,`urls`,`emails`,`href`,`extract`],"img-sepia":[`sepia`,`vintage`,`retro`,`warm`,`tone`],"img-flip":[`flip`,`mirror`,`horizontal`,`vertical`],"img-blur":[`blur`,`gaussian`,`soft`,`redact`],"json-to-csv":[`json`,`csv`,`export`,`spreadsheet`],"json-minify":[`minify`,`compact`,`json`,`single`],"xml-to-json":[`xml`,`rss`,`plist`,`json`],"wav-reverse":[`reverse`,`backwards`,`wav`,`audio`],"sha512-hash":[`sha512`,`hash`,`checksum`,`digest`],"text-case":[`case`,`uppercase`,`lowercase`,`title`,`snake`],"text-find-replace":[`find`,`replace`,`substitute`,`swap`],"html-strip":[`strip`,`html`,`tags`,`plain`],"svg-minify":[`svg`,`vector`,`optimize`,`minify`],"css-minify":[`css`,`stylesheet`,`minify`],"scout-json-schema":[`schema`,`types`,`structure`,`json`],"scout-csv-profile":[`profile`,`columns`,`unique`,`csv`],"scout-secret-scan":[`secret`,`secrets`,`leak`,`keys`,`scan`],"scout-todo-extract":[`todo`,`fixme`,`hack`,`note`],"scout-import-graph":[`import`,`imports`,`dependencies`,`graph`],"scout-html-meta":[`meta`,`seo`,`opengraph`,`og`,`title`],"scout-heading-toc":[`toc`,`outline`,`headings`,`markdown`],"scout-regex-extract":[`regex`,`regexp`,`pattern`,`extract`]},Sn=new Set(`i.want.to.my.the.a.an.for.with.in.on.of.and.or.some.please.can.you.help.me.need.looking.find.tool.ant.files.file.photos.photo.images.image.make.them.it.into.from.do.something`.split(`.`));function Cn(e,t){let n=e.trim().toLowerCase();if(!n)return[];let r=n.split(/[^a-z0-9&-]+/).filter(Boolean),i=r.filter(e=>!Sn.has(e)),a=i.length>0?i:r,o=new Set([`images`,`pdf`,`files`,`data`,`media`,`security`,`text`,`web`,`code`,`utils`]);if(a.length===1&&o.has(a[0]))return t.filter(e=>e.cat===a[0]);let s=t.map(e=>{let t=0,r=xn[e.id]??[],i=e.name.toLowerCase(),o=e.id.toLowerCase(),s=e.desc.toLowerCase(),c=e.triggers.map(e=>e.toLowerCase());(n.includes(i)||n.includes(o))&&(t+=12);for(let n of a)n.length<2||(c.some(e=>e===n||e.includes(n))&&(t+=5),r.some(e=>e===n||n.length>=3&&e.startsWith(n))&&(t+=4),i.includes(n)&&(t+=4),s.includes(n)&&(t+=2),e.cat===n&&(t+=2));return{ant:e,score:t}}).filter(e=>e.score>0).sort((e,t)=>t.score-e.score);return s.length===0?[]:s.length>1&&s[0].score>=s[1].score+4?[s[0].ant]:s.slice(0,4).map(e=>e.ant)}function wn(e){let t=Object.entries(e.defaultParams??{});if(t.length===0)return null;let[n,r]=t[0],i=typeof r==`number`;switch(n){case`maxWidth`:return{key:n,defaultValue:r,isNumeric:!0,question:`What maximum width (in px) should I resize images to?`,placeholder:`Type a width (e.g. ${r})...`,defaultLabel:`Use ${r}px`};case`quality`:return{key:n,defaultValue:r,isNumeric:!0,question:e.id===`to-webp`?`What WebP quality percentage would you like (30-100)?`:`What image quality percentage would you like (15-95)?`,placeholder:`Type quality (e.g. ${r})...`,defaultLabel:`Use ${r}%`};case`tolerance`:return{key:n,defaultValue:r,isNumeric:!0,question:`What color tolerance should I use for background removal (5-120)?`,placeholder:`Type tolerance (e.g. ${r})...`,defaultLabel:`Use ${r}`};case`angle`:return{key:n,defaultValue:r,isNumeric:!0,question:`How many degrees should I rotate the image (90, 180, or 270)?`,placeholder:`Type angle (e.g. ${r})...`,defaultLabel:`Rotate ${r}°`};case`size`:return{key:n,defaultValue:r,isNumeric:!0,question:`What square pixel size should I crop images to?`,placeholder:`Type size in px (e.g. ${r})...`,defaultLabel:`Use ${r}px`};case`fontSize`:return{key:n,defaultValue:r,isNumeric:!0,question:`What font size (in pt) should I use for the PDF?`,placeholder:`Type font size (e.g. ${r})...`,defaultLabel:`Use ${r}pt`};case`archiveName`:return{key:n,defaultValue:r,isNumeric:!1,question:`What filename should I give the ZIP archive?`,placeholder:`Type archive name (e.g. ${r})...`,defaultLabel:`Use "${r}"`};case`sampleRate`:return{key:n,defaultValue:r,isNumeric:!0,question:`What target sample rate in Hz should I downsample WAV audio to (8000-44100)?`,placeholder:`Type sample rate (e.g. ${r})...`,defaultLabel:`Use ${r} Hz`};case`seconds`:return{key:n,defaultValue:r,isNumeric:!0,question:`How many seconds of audio should I keep from the start?`,placeholder:`Type seconds (e.g. ${r})...`,defaultLabel:`Keep ${r}s`};case`password`:return{key:n,defaultValue:r,isNumeric:!1,question:e.id===`aes-decrypt`?`What passphrase should I use to unlock these files?`:`What passphrase should I use to encrypt these files?`,placeholder:`Type passphrase...`,defaultLabel:`Use "${r}"`};case`contrast`:return{key:n,defaultValue:r,isNumeric:!0,question:`What contrast percentage should I apply for black & white?`,placeholder:`Type contrast (e.g. ${r})...`,defaultLabel:`Use ${r}%`};case`margin`:return{key:n,defaultValue:r,isNumeric:!0,question:`What page margin (in pt) should I use for the PDF?`,placeholder:`Type margin (e.g. ${r})...`,defaultLabel:`Use ${r}pt`};case`prefix`:return{key:n,defaultValue:r,isNumeric:!1,question:`What filename prefix should I add to each file?`,placeholder:`Type prefix (e.g. ${r})...`,defaultLabel:`Use "${r}"`};case`text`:return{key:n,defaultValue:r,isNumeric:!1,question:`What watermark text should I stamp onto the images?`,placeholder:`Type watermark text...`,defaultLabel:`Use "${r}"`};case`indent`:return{key:n,defaultValue:r,isNumeric:!0,question:`How many spaces should I use for JSON indentation?`,placeholder:`Type spaces (e.g. ${r})...`,defaultLabel:`Use ${r} spaces`};case`level`:return{key:n,defaultValue:r,isNumeric:!1,question:`Which minimum log severity should I extract (WARN or ERROR)?`,placeholder:`Type WARN or ERROR...`,defaultLabel:`Use ${r}+`};case`maxItems`:return{key:n,defaultValue:r,isNumeric:!0,question:`How many items should I keep per JSON array (1-20)?`,placeholder:`Type max items (e.g. ${r})...`,defaultLabel:`Keep ${r} items`};case`strength`:return{key:n,defaultValue:r,isNumeric:!0,question:`What sepia tone intensity percentage should I apply (0-100)?`,placeholder:`Type strength (e.g. ${r})...`,defaultLabel:`Use ${r}%`};case`direction`:return{key:n,defaultValue:r,isNumeric:!1,question:`Should I flip the image horizontal or vertical?`,placeholder:`Type horizontal or vertical...`,defaultLabel:`Flip ${r}`};case`radius`:return{key:n,defaultValue:r,isNumeric:!0,question:`What blur radius in pixels should I apply (1-40)?`,placeholder:`Type radius (e.g. ${r})...`,defaultLabel:`Use ${r}px`};case`mode`:return{key:n,defaultValue:r,isNumeric:!1,question:`Which text case should I convert to (upper, lower, title, or snake)?`,placeholder:`Type upper, lower, title, or snake...`,defaultLabel:`Use ${r}`};case`find`:return{key:n,defaultValue:r,isNumeric:!1,question:`Which word or phrase should I find and replace?`,placeholder:`Type text to find (e.g. ${r})...`,defaultLabel:`Find "${r}"`};case`pattern`:return{key:n,defaultValue:r,isNumeric:!1,question:`Which regular expression pattern should I extract?`,placeholder:`Type regex (e.g. ${r})...`,defaultLabel:`Use "${r}"`};default:return{key:n,defaultValue:r,isNumeric:i,question:`What value should I use for "${n}"?`,placeholder:`Type ${n} (default ${r})...`,defaultLabel:`Use ${r}`}}}function Tn(e,t){let n=e.trim();if(!n||/^(default|skip|ok|yes)$/i.test(n)||n.toLowerCase()===t.defaultLabel.toLowerCase())return{[t.key]:t.defaultValue};if(t.isNumeric){let e=n.match(/-?\d+(\.\d+)?/);return e?{[t.key]:Number(e[0])}:{[t.key]:t.defaultValue}}return{[t.key]:n}}function En(e,t){let n=wn(t);if(!n)return null;if(n.isNumeric){let t=e.match(/\b(\d{1,4})\s*(px|%|pt|spaces?)?\b/i);if(t)return{[n.key]:Number(t[1])}}else{let t=e.match(/["']([^"']+)["']/);if(t)return{[n.key]:t[1].trim()}}return null}function Dn(e,t){if(e.length===0)return[];let n=[],r=(...e)=>{for(let t of e)n.includes(t)||n.push(t)};for(let t of e){let e=t.name.toLowerCase(),n=(t.type||``).toLowerCase();n.startsWith(`image/`)||/\.(png|jpe?g|webp|bmp|gif|avif)$/.test(e)?r(`img-resize`,`to-webp`,`exif-strip`,`img-compress`,`jpeg-to-pdf`):n===`application/pdf`||e.endsWith(`.pdf`)?r(`pdf-to-img`,`aes-encrypt`,`sha256-hash`,`zip-pack`):e.endsWith(`.csv`)||n===`text/csv`?r(`csv-to-json`,`csv-summary`,`scout-csv-profile`,`scout-md-table`):e.endsWith(`.json`)||n===`application/json`?r(`json-format`,`json-to-csv`,`scout-json-trim`,`scout-json-schema`):e.endsWith(`.wav`)||n.startsWith(`audio/`)?r(`wav-compress`,`wav-trim`,`wav-reverse`,`sha256-hash`):e.endsWith(`.md`)||e.endsWith(`.markdown`)?r(`md-to-html`,`scout-heading-toc`,`scout-link-extract`,`text-to-pdf`):e.endsWith(`.html`)||e.endsWith(`.htm`)?r(`html-strip`,`scout-html-meta`,`scout-link-extract`,`text-stats`):e.endsWith(`.svg`)?r(`svg-minify`,`to-png`,`base64-encode`,`sha256-hash`):e.endsWith(`.css`)?r(`css-minify`,`text-stats`,`sha256-hash`,`gzip-pack`):e.endsWith(`.xml`)||e.endsWith(`.plist`)?r(`xml-to-json`,`text-stats`,`sha256-hash`,`gzip-pack`):e.endsWith(`.env`)||e.includes(`.env.`)?r(`scout-env-template`,`scout-secret-scan`,`aes-encrypt`,`sha256-hash`):e.endsWith(`.log`)?r(`scout-log-errors`,`dedupe-lines`,`text-stats`,`gzip-pack`):e.endsWith(`.gz`)?r(`gzip-unpack`,`sha256-hash`,`base64-encode`):e.endsWith(`.enc`)?r(`aes-decrypt`,`sha256-hash`):/\.(ts|tsx|js|jsx|py|go|rs|java)$/.test(e)?r(`scout-code-strip`,`scout-todo-extract`,`scout-secret-scan`,`scout-import-graph`):(n.startsWith(`text/`)||/\.(txt|yaml|yml|toml|ini|conf)$/.test(e))&&r(`text-stats`,`dedupe-lines`,`text-case`,`text-to-pdf`)}r(`sha256-hash`,`aes-encrypt`,`zip-pack`,`base64-encode`);let i=[];for(let e of n){let n=t.find(t=>t.id===e);if(n&&i.push(n),i.length>=4)break}return i}function On(e){return`${e}_${Date.now()}_${Math.random().toString(36).slice(2,6)}`}function kn(){return{id:`msg_welcome`,sender:`agent`,kind:`welcome`,text:`Drop a file, pick an ant on the left or describe a task.`}}function An(){return(0,N.jsx)(`div`,{"data-testid":`agent-avatar`,style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`,color:`var(--ants-text)`},className:`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 mt-0.5`,"aria-hidden":`true`,children:(0,N.jsx)(wt,{className:`w-4 h-4`})})}function jn(e){if(!e)return!1;let t=Array.from(e.types??[]);return t.includes(`application/x-ant-id`)||t.includes(`application/x-ant-ids`)?!1:t.some(e=>e===`Files`||e===`application/x-moz-file`||e.toLowerCase()===`files`)||e.items&&Array.from(e.items).some(e=>e.kind===`file`)?!0:!!(e.files&&e.files.length>0)}function Mn(e){if(!e)return[];if(e.files&&e.files.length>0)return Array.from(e.files);if(e.items&&e.items.length>0){let t=[];for(let n of Array.from(e.items))if(n.kind===`file`){let e=n.getAsFile();e&&t.push(e)}return t}return[]}function Nn(){return(0,N.jsx)(`div`,{className:`pt-2.5 pb-1`,children:(0,N.jsxs)(`div`,{className:`relative h-6 flex items-center`,children:[(0,N.jsx)(`div`,{style:{borderColor:`var(--ants-border-strong)`},className:`w-full border-b border-dotted opacity-80`}),(0,N.jsx)(`div`,{"aria-hidden":`true`,className:`ant-scurry-runner absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center`,children:(0,N.jsxs)(`div`,{className:`ant-scurry-body relative flex items-center gap-[2px]`,children:[(0,N.jsx)(`span`,{className:`ant-gait-a absolute -top-[4px] left-[2px] w-[4px] h-[1.5px] rounded-full bg-[var(--ants-text-muted)]`}),(0,N.jsx)(`span`,{className:`ant-gait-b absolute -bottom-[4px] left-[6px] w-[4px] h-[1.5px] rounded-full bg-[var(--ants-text-muted)]`}),(0,N.jsx)(`span`,{className:`w-[6px] h-[4.5px] rounded-full bg-[var(--ants-text)]`}),(0,N.jsx)(`span`,{className:`w-[4px] h-[3.5px] rounded-full bg-[var(--ants-text)]`}),(0,N.jsx)(`span`,{className:`w-[4.5px] h-[4px] rounded-full bg-[var(--ants-text)]`})]})})]})})}function Pn({spec:e,onSubmitValue:t}){let[n,r]=(0,h.useState)(``),i=(0,h.useRef)(null);return(0,h.useEffect)(()=>{let e=window.setTimeout(()=>i.current?.focus(),40);return()=>window.clearTimeout(e)},[]),(0,N.jsxs)(`div`,{className:`flex flex-col gap-2 pt-0.5`,children:[(0,N.jsxs)(`form`,{onSubmit:r=>{r.preventDefault(),t(n.trim()||String(e.defaultValue))},style:{background:`var(--ants-input-bg)`,borderColor:`var(--ants-border-strong)`},className:`h-9 pl-2.5 pr-1 rounded-xl border flex items-center gap-1.5`,children:[(0,N.jsx)(`input`,{ref:i,"data-testid":`inline-param-input`,type:`text`,value:n,onChange:e=>r(e.target.value),placeholder:e.placeholder,"aria-label":e.placeholder,className:`flex-1 min-w-0 bg-transparent text-xs text-[var(--ants-text)] placeholder:text-[var(--ants-text-muted)] focus:outline-none`}),(0,N.jsxs)(`button`,{type:`submit`,"aria-label":`Apply value`,className:`ants-cta-btn h-7 px-2.5 rounded-lg text-[11px] font-semibold flex items-center gap-1 cursor-pointer shrink-0`,children:[(0,N.jsx)(ne,{className:`w-3 h-3`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:`Set`})]})]}),(0,N.jsx)(`div`,{className:`flex items-center`,children:(0,N.jsx)(`button`,{type:`button`,onClick:()=>t(e.defaultLabel),style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`,color:`var(--ants-text-secondary)`},className:`px-2.5 py-1 rounded-lg border text-[11px] font-medium hover:text-[var(--ants-text)] hover:border-[var(--ants-border-strong)] cursor-pointer`,children:e.defaultLabel})})]})}function Fn({ants:e,favoriteAnts:t,workspaceFiles:n,themeMode:r,bundleOpen:i,bundleCount:a,highlightDownload:o,showBundleDropGuide:s=!1,externalAntTrigger:c,externalAgentNotice:l=null,onHighlightAnts:u,onSelectAntFromChat:d,onAddFiles:f,onExecuteAnt:p,onToggleThemeMode:m,onDownloadAntsClick:g,onAdvanceBundleGuide:_,onDismissBundleGuide:v,className:y=``}){let[ee,te]=(0,h.useState)(()=>[kn()]),[x,S]=(0,h.useState)({stage:`discover`}),[C,w]=(0,h.useState)(``),[T,re]=(0,h.useState)(!1),[E,D]=(0,h.useState)(!1),[ae,oe]=(0,h.useState)(!1),[O,ce]=(0,h.useState)([]),[le,ue]=(0,h.useState)({w:0,h:0}),de=(0,h.useRef)(null),fe=(0,h.useRef)(null),pe=(0,h.useRef)(null),he=(0,h.useRef)(0),ge=(0,h.useRef)(0),_e=(0,h.useRef)(0),ve=(0,h.useRef)(0);(0,h.useEffect)(()=>{let e=de.current;if(!e)return;let t=()=>{let t=e.getBoundingClientRect();ue({w:Math.round(t.width),h:Math.round(t.height)})};if(t(),typeof ResizeObserver>`u`)return;let n=new ResizeObserver(t);return n.observe(e),()=>n.disconnect()},[]),(0,h.useEffect)(()=>{let e=e=>{jn(e.dataTransfer)&&(ge.current+=1,oe(!0))},t=e=>{jn(e.dataTransfer)&&oe(!0)},n=e=>{ge.current=Math.max(0,ge.current-1),(ge.current===0||e.relatedTarget===null)&&(ge.current=0,he.current=0,oe(!1),D(!1))},r=()=>{ge.current=0,he.current=0,oe(!1),D(!1)};return window.addEventListener(`dragenter`,e),window.addEventListener(`dragover`,t),window.addEventListener(`dragleave`,n),window.addEventListener(`drop`,r),window.addEventListener(`dragend`,r),()=>{window.removeEventListener(`dragenter`,e),window.removeEventListener(`dragover`,t),window.removeEventListener(`dragleave`,n),window.removeEventListener(`drop`,r),window.removeEventListener(`dragend`,r)}},[]),(0,h.useEffect)(()=>{pe.current?.scrollIntoView({behavior:`smooth`})},[ee,T,s]);let k=(0,h.useCallback)((...e)=>{te(t=>[...t,...e])},[]),be=(0,h.useCallback)(async(e,t,n)=>{if(n.length===0||T)return;re(!0);let r=On(`run`);k({id:r,sender:`agent`,kind:`running`,antId:e.id,text:`Running ${e.name} locally on ${n.length} file${n.length===1?``:`s`}...`});try{let i=await p(e,t,n);te(e=>e.map(e=>e.id===r?{...e,kind:`result`,text:i.summary,elapsedMs:i.elapsedMs,outputs:i.outputs}:e))}catch(e){let t=e instanceof Error?e.message:String(e);te(e=>e.map(e=>e.id===r?{...e,kind:`error`,text:t}:e))}finally{re(!1)}},[k,T,p]),A=(0,h.useCallback)((e,t=null)=>{d(e.id),u([e.id]);let n=wn(e);if(n&&!t){S({stage:`await-param`,ant:e,spec:n}),k({id:On(`askp`),sender:`agent`,kind:`param-ask`,antId:e.id,paramSpec:n,text:`Got it - ${e.name}. ${n.question}`});return}let r=t??{...e.defaultParams};if(S({stage:`await-files`,ant:e,params:r}),O.length>0){let t=O;ce([]),be(e,r,t);return}let i=n&&t?` (${n.key}: ${String(r[n.key])})`:``;k({id:On(`askf`),sender:`agent`,kind:`file-ask`,antId:e.id,text:`${e.name}${i} is ready. Drop your files here or attach them below to run locally.`})},[k,u,d,O,be]);(0,h.useEffect)(()=>{if(!c||c.seq===_e.current)return;_e.current=c.seq;let t=e.find(e=>e.id===c.antId);t&&(k({id:On(`u_pick`),sender:`user`,kind:`text`,text:t.name}),A(t,null))},[c,e,k,A]),(0,h.useEffect)(()=>{l&&l.seq!==ve.current&&(ve.current=l.seq,k({id:On(`notice`),sender:`agent`,kind:`notice`,noticeTone:l.tone??`info`,text:l.text}))},[l,k]);let j=(0,h.useCallback)((e,t,n)=>{let r=Tn(e,n),i=r[n.key];if(k({id:On(`u_param`),sender:`user`,kind:`text`,text:e}),S({stage:`await-files`,ant:t,params:r}),O.length>0){let e=O;ce([]),be(t,r,e)}else k({id:On(`askf`),sender:`agent`,kind:`file-ask`,antId:t.id,text:`Got it - set ${n.key} to ${String(i)}. Drop your files here or attach them below and I'll run ${t.name} locally.`})},[k,O,be]),Se=(0,h.useCallback)(t=>{let n=t.trim();if(!n)return;k({id:On(`u_q`),sender:`user`,kind:`text`,text:n});let r=Cn(n,e);if(r.length===0)u([]),k({id:On(`none`),sender:`agent`,kind:`text`,text:`I couldn't find an exact match for "${n}". Try asking for resize, strip GPS, PDF, watermark, grayscale, hash, rename, CSV, or JSON, or click any ant on the left.`});else if(r.length===1){let e=r[0],t=En(n,e);A(e,t)}else u(r.map(e=>e.id)),k({id:On(`sugg`),sender:`agent`,kind:`suggestions`,suggestedAntIds:r.map(e=>e.id),text:`I found ${r.length} ants that could help. Which one would you like to use?`})},[e,k,A,u]),Ce=e=>{e.preventDefault();let t=C.trim();t&&!T&&(w(``),x.stage===`await-param`?j(t,x.ant,x.spec):Se(t))},we=(0,h.useCallback)(async(t,n)=>{if(t.length!==0){if(k({id:On(`u_files`),sender:`user`,kind:`text`,text:n,attachedFiles:t.map(e=>({name:e.name,size:e.size,thumb:e.previewUrl??null}))}),x.stage===`await-files`)ce([]),await be(x.ant,x.params,t);else if(x.stage===`await-param`)ce(e=>[...e,...t]),k({id:On(`hint_p`),sender:`agent`,kind:`param-ask`,antId:x.ant.id,paramSpec:x.spec,text:`Files are ready! First, ${x.spec.question.charAt(0).toLowerCase()}${x.spec.question.slice(1)}`});else{ce(e=>[...e,...t]);let n=Dn(t,e);n.length>0?(u(n.map(e=>e.id)),k({id:On(`sugg_files`),sender:`agent`,kind:`suggestions`,suggestedAntIds:n.map(e=>e.id),text:`Got ${t.length===1?t[0].name:`${t.length} files`}. Pick an ant below or on the left to run locally:`})):k({id:On(`hint_d`),sender:`agent`,kind:`text`,text:`Got your files! What would you like me to do with them? You can also click any ant on the left.`})}}},[e,k,u,x,be]),Te=async e=>{let t=e.target.files;if(!t||t.length===0)return;let n=await f(t);e.target.value=``,await we(n,`Attached ${n.length} file${n.length===1?``:`s`}`)},M=e=>{jn(e.dataTransfer)&&(e.preventDefault(),he.current+=1,D(!0))},Ee=e=>{jn(e.dataTransfer)&&(e.preventDefault(),e.dataTransfer.dropEffect=`copy`,E||D(!0))},De=e=>{(jn(e.dataTransfer)||he.current!==0)&&(he.current=Math.max(0,he.current-1),he.current===0&&D(!1))},Oe=async e=>{if(he.current=0,ge.current=0,D(!1),oe(!1),!jn(e.dataTransfer))return;e.preventDefault(),e.stopPropagation();let t=Mn(e.dataTransfer);if(t.length>0){let e=await f(t);await we(e,`Dropped ${e.length} file${e.length===1?``:`s`}`)}},ke=()=>{T||(te([kn()]),S({stage:`discover`}),ce([]),w(``),d(null),u([]))},Ae=`Describe a task...`,je=E||ae,Me=Math.max(0,le.w-24),Ne=Math.max(0,le.h-24);return(0,N.jsxs)(`section`,{ref:de,"data-testid":`messenger-panel`,"aria-label":`Ants Messenger Chat`,onDragEnter:M,onDragOver:Ee,onDragLeave:De,onDrop:e=>void Oe(e),style:{background:`var(--ants-chat-bg)`,borderColor:`var(--ants-border)`},className:`relative flex-1 lg:w-1/3 lg:flex-none min-w-0 min-h-0 flex-col lg:border-l ${y}`,children:[(0,N.jsx)(`input`,{ref:fe,type:`file`,multiple:!0,onChange:e=>void Te(e),className:`hidden`,"aria-hidden":`true`}),(0,N.jsxs)(`div`,{className:`pl-5 pr-[23px] pt-4 pb-2.5 flex items-center justify-between gap-2 shrink-0`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`h2`,{className:`text-sm font-bold tracking-tight text-[var(--ants-text)]`,children:`Chat`}),(0,N.jsx)(`div`,{style:{background:`var(--ants-underline)`},className:`mt-1.5 h-[3px] w-8 rounded-full`})]}),(0,N.jsxs)(`div`,{className:`flex items-center gap-2 shrink-0`,children:[ee.length>1&&(0,N.jsxs)(`button`,{type:`button`,"data-testid":`chat-reset-btn`,onClick:ke,disabled:T,"aria-label":`New conversation`,title:`Reset conversation`,style:{background:`var(--ants-surface)`,color:`var(--ants-text-secondary)`},className:`h-7 px-2.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 hover:text-[var(--ants-text)] cursor-pointer disabled:opacity-40 whitespace-nowrap shrink-0`,children:[(0,N.jsx)(Ge,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{className:`hidden xl:inline`,children:`Reset`})]}),(0,N.jsxs)(`button`,{type:`button`,"data-testid":`download-ants-btn`,onClick:g,"aria-label":i?`Download Ants standalone app (${a} selected)`:`Open Bundle builder and download Ants app`,className:`ants-cta-btn h-7 min-w-[84px] px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 shadow-xs cursor-pointer whitespace-nowrap shrink-0 ${o?`ring-2 ring-[var(--ants-text)] ring-offset-2 ring-offset-[var(--ants-chat-bg)]`:``}`,children:[(0,N.jsx)(se,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:`Ants`}),i&&(0,N.jsxs)(`span`,{className:`font-mono tabular-nums opacity-85`,children:[`(`,a,`)`]})]}),(0,N.jsx)(`button`,{type:`button`,"data-testid":`theme-toggle-btn`,onClick:m,"aria-label":r===`dark`?`Switch to Day mode (Minimal Light)`:`Switch to Night mode (Minimal Dark)`,title:r===`dark`?`Switch to Day mode`:`Switch to Night mode`,style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`,color:`var(--ants-text)`},className:`w-7 h-7 rounded-lg border flex items-center justify-center hover:border-[var(--ants-border-strong)] cursor-pointer shrink-0`,children:r===`dark`?(0,N.jsx)(Ie,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,N.jsx)(it,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]})]}),(0,N.jsxs)(`div`,{"data-testid":`messenger-stream`,className:`flex-1 min-h-0 overflow-y-auto overflow-x-hidden no-scrollbar pl-4 pr-[23px] py-3 flex flex-col gap-3.5`,children:[ee.map(r=>{if(r.sender===`user`)return(0,N.jsx)(`div`,{"data-sender":`user`,className:`flex justify-start pr-10 shrink-0 min-w-0 max-w-full`,children:(0,N.jsxs)(`div`,{style:{background:`var(--ants-bubble-in)`,color:`var(--ants-text)`},className:`min-w-0 max-w-full rounded-2xl rounded-tl-sm px-3.5 py-2.5 text-xs leading-relaxed flex flex-col gap-2`,children:[(0,N.jsx)(`span`,{className:`font-medium break-words [overflow-wrap:anywhere]`,children:r.text}),r.attachedFiles&&r.attachedFiles.length>0&&(0,N.jsx)(`div`,{className:`flex flex-col gap-1.5`,children:r.attachedFiles.map((e,t)=>(0,N.jsxs)(`div`,{style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`},className:`rounded-lg border px-2 py-1.5 flex items-center gap-2`,children:[e.thumb?(0,N.jsx)(`img`,{src:e.thumb,alt:e.name,className:`w-6 h-6 rounded object-cover shrink-0`}):(0,N.jsx)(me,{className:`w-4 h-4 text-[var(--ants-text-muted)] shrink-0`,"aria-hidden":`true`}),(0,N.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,N.jsx)(`div`,{className:`text-[11px] font-semibold text-[var(--ants-text)] truncate`,children:e.name}),(0,N.jsx)(`div`,{className:`text-[10px] font-mono text-[var(--ants-text-muted)]`,children:bt(e.size)})]})]},`${e.name}-${t}`))})]})},r.id);let i=(r.suggestedAntIds??[]).map(t=>e.find(e=>e.id===t)).filter(e=>!!e),a=r.antId?e.find(e=>e.id===r.antId)??null:null,o=r.kind===`param-ask`&&!!r.paramSpec&&!!a&&x.stage===`await-param`&&x.ant.id===a?.id;if(r.kind===`notice`){let e=r.noticeTone??`info`,t={success:{bubble:`bg-emerald-500/12 dark:bg-emerald-500/16 border border-emerald-500/35 dark:border-emerald-400/35 text-emerald-950 dark:text-emerald-100`,badge:`bg-emerald-500 text-white`},favorite:{bubble:`bg-amber-500/12 dark:bg-amber-500/16 border border-amber-500/35 dark:border-amber-400/35 text-amber-950 dark:text-amber-100`,badge:`bg-amber-500 text-white`},danger:{bubble:`bg-rose-500/12 dark:bg-rose-500/16 border border-rose-500/35 dark:border-rose-400/35 text-rose-950 dark:text-rose-100`,badge:`bg-rose-500 text-white`},warn:{bubble:`bg-amber-500/12 dark:bg-amber-500/16 border border-amber-500/35 dark:border-amber-400/35 text-amber-950 dark:text-amber-100`,badge:`bg-amber-500 text-white`},info:{bubble:`bg-blue-500/12 dark:bg-blue-500/16 border border-blue-500/35 dark:border-blue-400/35 text-blue-950 dark:text-blue-100`,badge:`bg-blue-500 text-white`}}[e];return(0,N.jsxs)(`div`,{"data-sender":`agent`,"data-notice-tone":e,className:`flex items-start justify-end gap-2.5 pl-6 shrink-0`,children:[(0,N.jsxs)(`div`,{className:`min-w-0 max-w-full rounded-2xl rounded-tr-sm px-3 py-2 text-xs leading-relaxed flex items-center gap-2 ${t.bubble}`,children:[(0,N.jsxs)(`span`,{"aria-hidden":`true`,className:`w-[18px] h-[18px] rounded-full flex items-center justify-center shrink-0 ${t.badge}`,children:[e===`success`&&(0,N.jsx)(ne,{className:`w-2.5 h-2.5 stroke-[3]`}),e===`favorite`&&(0,N.jsx)(rt,{className:`w-2.5 h-2.5 fill-current`}),e===`danger`&&(0,N.jsx)(ut,{className:`w-2.5 h-2.5 stroke-[3]`}),e===`warn`&&(0,N.jsx)(ie,{className:`w-3 h-3`}),e===`info`&&(0,N.jsx)(xe,{className:`w-3 h-3`})]}),(0,N.jsx)(`p`,{className:`font-medium break-words`,children:r.text})]}),(0,N.jsx)(An,{})]},r.id)}return(0,N.jsxs)(`div`,{"data-sender":`agent`,className:`flex items-start justify-end gap-2.5 pl-6 shrink-0 min-w-0 max-w-full`,children:[(0,N.jsxs)(`div`,{style:{background:`var(--ants-bubble-out)`,color:`var(--ants-bubble-out-text)`},className:`min-w-0 max-w-[calc(100%-38px)] rounded-2xl rounded-tr-sm px-3.5 py-2.5 text-xs leading-relaxed flex flex-col gap-2.5`,children:[(0,N.jsx)(`p`,{className:`text-[var(--ants-text)] break-words [overflow-wrap:anywhere]`,children:r.text}),r.kind===`welcome`&&t.length>0&&(0,N.jsx)(`div`,{"data-testid":`welcome-favorite-picks`,className:`flex flex-wrap gap-1.5 pt-0.5`,children:t.slice(0,4).map(e=>(0,N.jsx)(`button`,{type:`button`,onClick:()=>{k({id:On(`u_fav`),sender:`user`,kind:`text`,text:e.name}),A(e,null)},style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`,color:`var(--ants-text-secondary)`},className:`px-2.5 py-1 rounded-lg border text-[11px] font-medium hover:text-[var(--ants-text)] hover:border-[var(--ants-border-strong)] cursor-pointer`,children:e.name},e.id))}),r.kind===`suggestions`&&i.length>0&&(0,N.jsx)(`div`,{className:`flex flex-col gap-1.5`,children:i.map(e=>{let t=Bt(e.id,e.cat);return(0,N.jsxs)(`button`,{type:`button`,onClick:()=>{k({id:On(`u_choose`),sender:`user`,kind:`text`,text:e.name}),A(e,null)},style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`},className:`w-full text-left rounded-xl border p-2 flex items-center gap-2.5 hover:border-[var(--ants-border-strong)] cursor-pointer`,children:[(0,N.jsx)(`span`,{style:{backgroundColor:t.bg,color:t.fg},className:`w-7 h-7 rounded-lg flex items-center justify-center shrink-0`,children:(0,N.jsx)(Ct,{name:e.icon,className:`w-3.5 h-3.5`})}),(0,N.jsxs)(`span`,{className:`min-w-0 flex-1`,children:[(0,N.jsx)(`span`,{className:`block text-xs font-semibold text-[var(--ants-text)] truncate`,children:e.name}),(0,N.jsx)(`span`,{className:`block text-[11px] text-[var(--ants-text-muted)] truncate`,children:e.desc})]})]},e.id)})}),o&&r.paramSpec&&a&&(0,N.jsx)(Pn,{spec:r.paramSpec,onSubmitValue:e=>j(e,a,r.paramSpec)}),r.kind===`file-ask`&&a&&(0,N.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5 pt-0.5`,children:[(0,N.jsxs)(`button`,{type:`button`,disabled:T,onClick:()=>fe.current?.click(),className:`ants-cta-btn h-7 min-w-[110px] px-3 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40`,children:[(0,N.jsx)(Be,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:`Attach files`})]}),n.length>0&&x.stage===`await-files`&&x.ant.id===a.id&&(0,N.jsxs)(`button`,{type:`button`,disabled:T,onClick:()=>void be(x.ant,x.params,n),style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`,color:`var(--ants-text-secondary)`},className:`h-7 px-3 rounded-lg border text-xs font-medium inline-flex items-center justify-center hover:text-[var(--ants-text)] cursor-pointer`,children:[`Use `,n.length,` loaded`]})]}),r.kind===`running`&&(0,N.jsx)(Nn,{}),r.kind===`result`&&(0,N.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[typeof r.elapsedMs==`number`&&(0,N.jsxs)(`div`,{className:`flex items-center justify-between text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold`,children:[(0,N.jsx)(`span`,{children:`Completed locally`}),(0,N.jsxs)(`span`,{className:`font-mono tabular-nums`,children:[r.elapsedMs,`ms`]})]}),r.outputs&&r.outputs.length>0&&(0,N.jsx)(`div`,{className:`flex flex-col gap-1.5`,children:r.outputs.map(e=>(0,N.jsxs)(`a`,{href:e.url,download:e.name,title:e.name,style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`},className:`w-full max-w-full min-w-0 overflow-hidden rounded-xl border p-2 flex items-center gap-2.5 hover:border-[var(--ants-border-strong)]`,children:[e.thumb?(0,N.jsx)(`img`,{src:e.thumb,alt:e.name,className:`w-8 h-8 rounded-lg object-cover shrink-0`}):(0,N.jsx)(`div`,{style:{background:`var(--ants-surface)`},className:`w-8 h-8 rounded-lg flex items-center justify-center shrink-0`,children:e.type===`application/zip`?(0,N.jsx)(ye,{className:`w-3.5 h-3.5 text-[var(--ants-text-secondary)]`,"aria-hidden":`true`}):(0,N.jsx)(me,{className:`w-3.5 h-3.5 text-[var(--ants-text-muted)]`,"aria-hidden":`true`})}),(0,N.jsxs)(`div`,{className:`min-w-0 flex-1`,children:[(0,N.jsx)(`div`,{className:`text-[11px] font-semibold text-[var(--ants-text)] truncate`,children:e.name}),(0,N.jsx)(`div`,{className:`text-[10px] font-mono text-[var(--ants-text-muted)]`,children:e.sizeText})]}),(0,N.jsx)(se,{className:`w-3.5 h-3.5 text-[var(--ants-text-secondary)] shrink-0`,"aria-hidden":`true`})]},e.id))})]}),r.kind===`error`&&(0,N.jsx)(`span`,{className:`text-[11px] font-semibold text-rose-600 dark:text-rose-400`,children:`Stopped safely inside Web Worker`})]}),(0,N.jsx)(An,{})]},r.id)}),s&&(0,N.jsxs)(`div`,{"data-sender":`agent`,"data-testid":`guide-step-drop-message`,className:`mt-auto pt-2 flex items-start justify-end gap-2.5 pl-6 shrink-0`,children:[(0,N.jsxs)(`div`,{"data-testid":`guide-step-bubble`,style:{background:`var(--ants-bubble-out)`,color:`var(--ants-bubble-out-text)`},className:`min-w-0 w-full max-w-[310px] rounded-2xl rounded-tr-sm px-3.5 py-3 space-y-2`,children:[(0,N.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,N.jsx)(`span`,{className:`text-[11px] font-mono tabular-nums text-[var(--ants-text-muted)]`,children:`Step 1 of 3`}),(0,N.jsx)(`button`,{type:`button`,onClick:v,"aria-label":`Close guide`,className:`w-6 h-6 rounded-lg flex items-center justify-center text-[var(--ants-text-muted)] hover:text-[var(--ants-text)] hover:bg-[var(--ants-shell)] cursor-pointer shrink-0`,children:(0,N.jsx)(ut,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]}),(0,N.jsx)(`p`,{className:`text-xs font-bold text-[var(--ants-text)]`,children:`Drop ants into the Bundle`}),(0,N.jsx)(`p`,{className:`text-[11px] text-[var(--ants-text-secondary)] leading-relaxed`,children:`Drag any Worker or Scout into the Bundle, or drag across an area to select multiple ants and drop them together.`}),(0,N.jsxs)(`div`,{className:`flex items-center justify-end gap-2 pt-1`,children:[(0,N.jsx)(`button`,{type:`button`,onClick:v,className:`h-7 px-3 rounded-lg text-xs font-medium text-[var(--ants-text-muted)] hover:text-[var(--ants-text)] flex items-center justify-center cursor-pointer`,children:`Skip`}),(0,N.jsxs)(`button`,{type:`button`,onClick:_,className:`ants-cta-btn h-7 min-w-[110px] px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer`,children:[(0,N.jsx)(`span`,{children:`Preview`}),(0,N.jsx)(b,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})]})]})]}),(0,N.jsx)(An,{})]}),(0,N.jsx)(`div`,{ref:pe})]}),(0,N.jsx)(`form`,{onSubmit:Ce,style:{borderColor:`var(--ants-border)`},className:`px-4 py-3 border-t shrink-0`,children:(0,N.jsxs)(`div`,{style:{background:`var(--ants-input-bg)`,borderColor:`var(--ants-border)`},className:`h-10 pl-1.5 pr-1.5 rounded-xl border flex items-center gap-1.5 focus-within:border-[var(--ants-border-strong)]`,children:[(0,N.jsx)(`button`,{type:`button`,disabled:T,onClick:()=>fe.current?.click(),"aria-label":`Attach files`,title:`Attach files`,className:`w-7 h-7 rounded-lg flex items-center justify-center text-[var(--ants-text-muted)] hover:text-[var(--ants-text)] hover:bg-[var(--ants-surface)] cursor-pointer shrink-0 disabled:opacity-40`,children:(0,N.jsx)(Be,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})}),(0,N.jsx)(`input`,{type:`text`,value:C,onChange:e=>w(e.target.value),placeholder:Ae,"aria-label":Ae,disabled:T,className:`flex-1 min-w-0 bg-transparent text-xs text-[var(--ants-text)] placeholder:text-[var(--ants-text-muted)] focus:outline-none`}),(0,N.jsx)(`button`,{type:`submit`,"data-testid":`chat-send-btn`,disabled:!C.trim()||T,"aria-label":`Send message`,className:`ants-cta-btn w-7 h-7 rounded-lg flex items-center justify-center cursor-pointer shrink-0 disabled:opacity-35 disabled:cursor-not-allowed`,children:(0,N.jsx)(Ze,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]})}),je&&(0,N.jsxs)(`div`,{"data-testid":`chat-drop-overlay`,"data-border-style":`dashed-svg`,style:{background:E?`color-mix(in srgb, var(--ants-shell) 82%, transparent)`:`transparent`},className:`absolute inset-3 z-20 rounded-2xl flex flex-col items-center justify-center gap-1.5 pointer-events-none transition-colors ${E?`backdrop-blur-[1px]`:``}`,children:[Me>4&&Ne>4&&(0,N.jsx)(`svg`,{"aria-hidden":`true`,"data-testid":`chat-dashed-border`,width:Me,height:Ne,viewBox:`0 0 ${Me} ${Ne}`,fill:`none`,className:`pointer-events-none absolute inset-0 w-full h-full`,children:(0,N.jsx)(`rect`,{x:1,y:1,width:Me-2,height:Ne-2,rx:15,ry:15,stroke:E?`var(--ants-text)`:`var(--ants-border-strong)`,strokeWidth:2,strokeDasharray:`6 5`,strokeLinecap:`round`})}),E&&(0,N.jsxs)(N.Fragment,{children:[(0,N.jsx)(Be,{className:`w-5 h-5 text-[var(--ants-text)]`,"aria-hidden":`true`}),(0,N.jsx)(`p`,{className:`text-xs font-semibold text-[var(--ants-text)]`,children:`Drop files into chat`})]})]})]})}var In=[{id:`img-remove-bg`,name:`Remove BG`,version:`1.0.0`,cat:`images`,icon:`eraser`,enabled:!0,desc:`Removes uniform image backgrounds into transparent PNGs with soft edge feathering.`,triggers:[`background`,`bg`,`transparent`,`cutout`,`png`,`eraser`],defaultParams:{tolerance:32},timeoutMs:8e3,code:`// Corner-sampled BFS flood-fill + soft alpha feathering to remove uniform backgrounds
async function run(files, params) {
  const tol = Math.max(5, Math.min(120, Number(params.tolerance ?? 32)));
  const maxDist = tol * 2.2;
  const featherDist = tol * 3.2;
  const out = [];
  let done = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const w = bmp.width, h = bmp.height;
    const canvas = new OffscreenCanvas(w, h);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bmp, 0, 0);
    bmp.close();

    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    const corners = [0, (w - 1) * 4, (h - 1) * w * 4, (w * h - 1) * 4];
    const br = Math.round(corners.reduce((s, o) => s + d[o], 0) / 4);
    const bg = Math.round(corners.reduce((s, o) => s + d[o + 1], 0) / 4);
    const bb = Math.round(corners.reduce((s, o) => s + d[o + 2], 0) / 4);

    const distAt = (idx) => {
      const o = idx * 4;
      return Math.hypot(d[o] - br, d[o + 1] - bg, d[o + 2] - bb);
    };

    const visited = new Uint8Array(w * h);
    const queue = new Int32Array(w * h);
    let head = 0, tail = 0;
    const pushIfBg = (x, y) => {
      const idx = y * w + x;
      if (visited[idx]) return;
      if (distAt(idx) <= maxDist) {
        visited[idx] = 1;
        queue[tail++] = idx;
      }
    };

    for (let x = 0; x < w; x++) { pushIfBg(x, 0); pushIfBg(x, h - 1); }
    for (let y = 1; y < h - 1; y++) { pushIfBg(0, y); pushIfBg(w - 1, y); }

    while (head < tail) {
      const idx = queue[head++];
      d[idx * 4 + 3] = 0;
      const x = idx % w, y = (idx - x) / w;
      if (x > 0) pushIfBg(x - 1, y);
      if (x + 1 < w) pushIfBg(x + 1, y);
      if (y > 0) pushIfBg(x, y - 1);
      if (y + 1 < h) pushIfBg(x, y + 1);
    }

    // Soft feathering pass on pixels touching transparent background
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const idx = y * w + x;
        if (visited[idx]) continue;
        if (visited[idx - 1] || visited[idx + 1] || visited[idx - w] || visited[idx + w]) {
          const dist = distAt(idx);
          if (dist < featherDist) {
            const ratio = Math.max(0, Math.min(1, (dist - maxDist) / (featherDist - maxDist)));
            d[idx * 4 + 3] = Math.round(d[idx * 4 + 3] * ratio);
          }
        }
      }
    }

    ctx.putImageData(img, 0, 0);
    const png = await canvas.convertToBlob({ type: 'image/png' });
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '_nobg.png', type: 'image/png', buffer: await png.arrayBuffer() });
    done++;
  }
  return { files: out, summary: \`Removed background from \${done} image(s) (tolerance \${tol})\` };
}`,isBuiltin:!0},{id:`img-compress`,name:`Compress Image`,version:`1.0.0`,cat:`images`,icon:`minimize-2`,enabled:!0,desc:`Shrinks heavy photos into lightweight JPEGs locally with adjustable quality.`,triggers:[`compress`,`smaller`,`optimize`,`reduce`,`mb`,`kb`,`jpg`],defaultParams:{quality:65},timeoutMs:6e3,code:`// Lossy JPEG compression via OffscreenCanvas with clean white matte for transparency
async function run(files, params) {
  const quality = Math.max(0.15, Math.min(0.95, Number(params.quality ?? 65) / 100));
  const out = [];
  let before = 0, after = 0, count = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    before += file.buffer.byteLength;
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, bmp.width, bmp.height);
    ctx.drawImage(bmp, 0, 0);
    bmp.close();

    const jpg = await canvas.convertToBlob({ type: 'image/jpeg', quality });
    const buf = await jpg.arrayBuffer();
    after += buf.byteLength;
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '_compressed.jpg', type: 'image/jpeg', buffer: buf });
    count++;
  }
  const pct = before ? Math.round((1 - after / before) * 100) : 0;
  return {
    files: out,
    summary: \`Compressed \${count} image(s) at \${Math.round(quality * 100)}%: \${pct >= 0 ? 'saved ' + pct + '%' : 'done'} (\${(before / 1024).toFixed(1)} KB → \${(after / 1024).toFixed(1)} KB)\`
  };
}`,isBuiltin:!0},{id:`img-to-png`,name:`To PNG`,version:`1.0.0`,cat:`images`,icon:`image`,enabled:!0,desc:`Converts WebP, JPG, or BMP images into lossless PNG files completely offline.`,triggers:[`png`,`convert`,`webp to png`,`jpg to png`],defaultParams:{},timeoutMs:5e3,code:`// Lossless PNG conversion via OffscreenCanvas
async function run(files, params) {
  const out = [];
  let count = 0;
  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    canvas.getContext('2d').drawImage(bmp, 0, 0);
    bmp.close();

    const png = await canvas.convertToBlob({ type: 'image/png' });
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '.png', type: 'image/png', buffer: await png.arrayBuffer() });
    count++;
  }
  return { files: out, summary: \`Converted \${count} image(s) to lossless PNG\` };
}`,isBuiltin:!0},{id:`img-to-jpg`,name:`To JPG`,version:`1.0.0`,cat:`images`,icon:`image`,enabled:!0,desc:`Converts PNG or WebP images to JPG with a clean white background for transparency.`,triggers:[`jpg`,`jpeg`,`convert`,`png to jpg`,`webp to jpg`],defaultParams:{quality:90},timeoutMs:5e3,code:`// Universal JPG conversion via OffscreenCanvas (flattens transparent PNG/WebP onto white)
async function run(files, params) {
  const quality = Math.max(0.3, Math.min(1, Number(params.quality ?? 90) / 100));
  const out = [];
  let count = 0;
  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, bmp.width, bmp.height);
    ctx.drawImage(bmp, 0, 0);
    bmp.close();

    const jpg = await canvas.convertToBlob({ type: 'image/jpeg', quality });
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '.jpg', type: 'image/jpeg', buffer: await jpg.arrayBuffer() });
    count++;
  }
  return { files: out, summary: \`Converted \${count} image(s) to JPG (quality \${Math.round(quality * 100)}%)\` };
}`,isBuiltin:!0},{id:`img-rotate`,name:`Rotate Image`,version:`1.0.0`,cat:`images`,icon:`rotate-cw`,enabled:!0,desc:`Rotates photos cleanly by 90, 180, or 270 degrees inside OffscreenCanvas.`,triggers:[`rotate`,`turn`,`orientation`,`90`,`180`,`270`],defaultParams:{angle:90},timeoutMs:5e3,code:`// Lossless-layout 90/180/270 degree image rotation via OffscreenCanvas
async function run(files, params) {
  const deg = (Math.round(Number(params.angle ?? 90) / 90) * 90 % 360 + 360) % 360 || 90;
  const rad = (deg * Math.PI) / 180;
  const swap = deg === 90 || deg === 270;
  const out = [];
  let count = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const cw = swap ? bmp.height : bmp.width;
    const ch = swap ? bmp.width : bmp.height;
    const canvas = new OffscreenCanvas(cw, ch);
    const ctx = canvas.getContext('2d');
    ctx.translate(cw / 2, ch / 2);
    ctx.rotate(rad);
    ctx.drawImage(bmp, -bmp.width / 2, -bmp.height / 2);
    bmp.close();

    const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    const blob = await canvas.convertToBlob({ type: outType, quality: 0.92 });
    const ext = outType === 'image/png' ? '.png' : '.jpg';
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: \`\${base}_rot\${deg}\${ext}\`, type: outType, buffer: await blob.arrayBuffer() });
    count++;
  }
  return { files: out, summary: \`Rotated \${count} image(s) by \${deg}°\` };
}`,isBuiltin:!0},{id:`img-crop-square`,name:`Square Crop`,version:`1.0.0`,cat:`images`,icon:`crop`,enabled:!0,desc:`Center-crops images into a crisp 1:1 square for avatars, icons, and thumbnails.`,triggers:[`crop`,`square`,`avatar`,`thumbnail`,`1:1`],defaultParams:{size:512},timeoutMs:5e3,code:`// Center-crop images to a crisp 1:1 square for avatars and thumbnails
async function run(files, params) {
  const size = Math.max(64, Math.min(2048, Number(params.size ?? 512)));
  const out = [];
  let count = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const side = Math.min(bmp.width, bmp.height);
    const sx = Math.floor((bmp.width - side) / 2);
    const sy = Math.floor((bmp.height - side) / 2);
    const target = Math.min(size, side);
    const canvas = new OffscreenCanvas(target, target);
    canvas.getContext('2d').drawImage(bmp, sx, sy, side, side, 0, 0, target, target);
    bmp.close();

    const outType = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    const blob = await canvas.convertToBlob({ type: outType, quality: 0.92 });
    const ext = outType === 'image/png' ? '.png' : '.jpg';
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: \`\${base}_\${target}sq\${ext}\`, type: outType, buffer: await blob.arrayBuffer() });
    count++;
  }
  return { files: out, summary: \`Center-cropped \${count} image(s) to 1:1 square (max \${size}px)\` };
}`,isBuiltin:!0},{id:`img-to-ico`,name:`Favicon ICO`,version:`1.0.0`,cat:`images`,icon:`app-window`,enabled:!0,desc:`Builds a real 64x64 Windows and website favicon .ico file from any image.`,triggers:[`ico`,`favicon`,`icon`,`website icon`],defaultParams:{},timeoutMs:5e3,code:`// Builds a real 64x64 PNG-in-ICO favicon binary directly at the byte level
async function run(files, params) {
  const out = [];
  let count = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const sz = 64;
    const canvas = new OffscreenCanvas(sz, sz);
    const ctx = canvas.getContext('2d');
    const scale = Math.min(sz / bmp.width, sz / bmp.height);
    const dw = bmp.width * scale, dh = bmp.height * scale;
    ctx.drawImage(bmp, (sz - dw) / 2, (sz - dh) / 2, dw, dh);
    bmp.close();

    const png = new Uint8Array(await (await canvas.convertToBlob({ type: 'image/png' })).arrayBuffer());
    const ico = new Uint8Array(22 + png.length);
    const dv = new DataView(ico.buffer);
    dv.setUint16(0, 0, true);
    dv.setUint16(2, 1, true);
    dv.setUint16(4, 1, true);
    ico[6] = sz;
    ico[7] = sz;
    dv.setUint16(10, 1, true);
    dv.setUint16(12, 32, true);
    dv.setUint32(14, png.length, true);
    dv.setUint32(18, 22, true);
    ico.set(png, 22);

    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '.ico', type: 'image/x-icon', buffer: ico.buffer });
    count++;
  }
  return { files: out, summary: \`Created \${count} 64x64 favicon .ico file(s)\` };
}`,isBuiltin:!0},{id:`pdf-to-img`,name:`PDF → Images`,version:`1.0.0`,cat:`pdf`,icon:`file-image`,enabled:!0,desc:`Extracts embedded JPEG pages or renders text PDF pages into local image files.`,triggers:[`pdf to image`,`pdf to jpg`,`pdf to png`,`extract pdf`,`pdf`],defaultParams:{},timeoutMs:8e3,code:`// Extracts embedded JPEG pages from PDFs and renders text PDFs onto PNG pages
async function run(files, params) {
  const out = [];
  let pages = 0;

  for (const file of files) {
    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) { out.push(file); continue; }
    const src = new Uint8Array(file.buffer);
    const base = file.name.replace(/\\.pdf$/i, '');
    let found = 0;

    // 1) Scan for embedded JPEG streams (SOI 0xFF 0xD8 0xFF ... EOI 0xFF 0xD9)
    for (let i = 0; i + 4 < src.length; i++) {
      if (src[i] === 0xff && src[i + 1] === 0xd8 && src[i + 2] === 0xff && src[i + 3] >= 0xc0) {
        let end = -1;
        for (let j = i + 4; j + 1 < src.length; j++) {
          if (src[j] === 0xff && src[j + 1] === 0xd9) { end = j + 2; break; }
        }
        if (end > i + 128) {
          found++;
          pages++;
          const jpg = src.slice(i, end);
          out.push({ name: \`\${base}_page_\${found}.jpg\`, type: 'image/jpeg', buffer: jpg.buffer });
          i = end - 1;
        }
      }
    }

    // 2) Fallback for text-based PDFs: extract (text) Tj runs and render PNG page
    if (found === 0) {
      const latin = new TextDecoder('latin1').decode(src);
      const lines = [];
      const re = /\\(([^()\\\\]*(?:\\\\.[^()\\\\]*)*)\\)\\s*Tj/g;
      let m;
      while ((m = re.exec(latin)) !== null && lines.length < 48) {
        const clean = m[1].replace(/\\\\([()\\\\])/g, '$1').trim();
        if (clean) lines.push(clean);
      }
      if (typeof OffscreenCanvas !== 'undefined') {
        const c = new OffscreenCanvas(800, 1130);
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, 800, 1130);
        ctx.fillStyle = '#18181b';
        ctx.font = '16px sans-serif';
        const display = lines.length ? lines : ['PDF page rendered offline (no uncompressed text streams found).'];
        display.forEach((ln, idx) => ctx.fillText(ln.slice(0, 88), 48, 64 + idx * 22));
        const png = await c.convertToBlob({ type: 'image/png' });
        pages++;
        out.push({ name: \`\${base}_page_1.png\`, type: 'image/png', buffer: await png.arrayBuffer() });
      } else {
        const txt = new TextEncoder().encode((lines.join('\\n') || 'PDF content extracted').trim());
        pages++;
        out.push({ name: \`\${base}_page_1.txt\`, type: 'text/plain', buffer: txt.buffer });
      }
    }
  }
  return { files: out, summary: \`Extracted \${pages} page image(s) from PDF\` };
}`,isBuiltin:!0},{id:`text-to-pdf`,name:`Text → PDF`,version:`1.0.0`,cat:`pdf`,icon:`file-text`,enabled:!0,desc:`Turns plain text, Markdown, CSV, or code files into multi-page A4 PDF documents.`,triggers:[`text to pdf`,`txt to pdf`,`markdown to pdf`,`pdf`,`document`],defaultParams:{fontSize:11},timeoutMs:6e3,code:`// Pure byte-level multi-page A4 PDF 1.4 writer for plain text, Markdown, CSV, or code
async function run(files, params) {
  const fontSize = Math.max(8, Math.min(20, Number(params.fontSize ?? 11)));
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let created = 0;

  for (const file of files) {
    if (file.type.startsWith('image/') || file.type === 'application/pdf') { out.push(file); continue; }
    const raw = dec.decode(file.buffer).replace(/\\r\\n/g, '\\n');
    const maxChars = Math.max(40, Math.floor(495 / (fontSize * 0.56)));
    const wrapped = [];
    for (const ln of raw.split('\\n')) {
      if (!ln) { wrapped.push(''); continue; }
      for (let i = 0; i < ln.length; i += maxChars) wrapped.push(ln.slice(i, i + maxChars));
    }

    const lineH = Math.round(fontSize * 1.45);
    const perPage = Math.max(12, Math.floor(740 / lineH));
    const pageChunks = [];
    for (let i = 0; i < Math.max(1, wrapped.length); i += perPage) {
      pageChunks.push(wrapped.slice(i, i + perPage));
    }

    const objs = [];
    const add = (s) => { objs.push(enc.encode(s)); return objs.length; };
    const catId = add('');
    const pagesId = add('');
    const fontId = add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    const pageIds = [];

    for (const chunk of pageChunks) {
      const cmds = ['BT', \`/F1 \${fontSize} Tf\`, '48 790 Td', \`\${lineH} TL\`];
      for (const ln of chunk) {
        const safe = ln.replace(/[^\\x20-\\x7E]/g, '?').replace(/[\\\\()]/g, '\\\\$&');
        cmds.push(\`(\${safe}) Tj T*\`);
      }
      cmds.push('ET');
      const stream = cmds.join('\\n');
      const cid = add(\`<< /Length \${stream.length} >>\\nstream\\n\${stream}\\nendstream\`);
      pageIds.push(add(\`<< /Type /Page /Parent \${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 \${fontId} 0 R >> >> /Contents \${cid} 0 R >>\`));
    }

    objs[catId - 1] = enc.encode(\`<< /Type /Catalog /Pages \${pagesId} 0 R >>\`);
    objs[pagesId - 1] = enc.encode(\`<< /Type /Pages /Kids [\${pageIds.map((id) => id + ' 0 R').join(' ')}] /Count \${pageIds.length} >>\`);

    const parts = [enc.encode('%PDF-1.4\\n')];
    const offs = [0];
    let cur = parts[0].length;
    objs.forEach((b, idx) => {
      offs.push(cur);
      const h = enc.encode(\`\${idx + 1} 0 obj\\n\`);
      const t = enc.encode('\\nendobj\\n');
      parts.push(h, b, t);
      cur += h.length + b.length + t.length;
    });
    const xref = [\`xref\\n0 \${objs.length + 1}\\n0000000000 65535 f \\n\`];
    for (let i = 1; i <= objs.length; i++) xref.push(String(offs[i]).padStart(10, '0') + ' 00000 n \\n');
    parts.push(enc.encode(xref.join('') + \`trailer\\n<< /Size \${objs.length + 1} /Root \${catId} 0 R >>\\nstartxref\\n\${cur}\\n%%EOF\`));

    const total = parts.reduce((s, p) => s + p.length, 0);
    const pdf = new Uint8Array(total);
    let o = 0;
    for (const p of parts) { pdf.set(p, o); o += p.length; }
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '.pdf', type: 'application/pdf', buffer: pdf.buffer });
    created++;
  }
  return { files: out, summary: \`Created \${created} PDF file(s) (font \${fontSize}pt)\` };
}`,isBuiltin:!0},{id:`zip-pack`,name:`ZIP Archive`,version:`1.0.0`,cat:`files`,icon:`archive`,enabled:!0,desc:`Packages multiple files into one standard .zip archive with IEEE CRC-32.`,triggers:[`zip`,`archive`,`bundle`,`pack`,`compress`],defaultParams:{archiveName:`bundle.zip`},timeoutMs:6e3,code:`// Pure JS Store-mode ZIP archive builder with IEEE CRC-32 (0 dependencies)
async function run(files, params) {
  if (!files.length) return { files: [], summary: 'No files to archive.' };
  const enc = new TextEncoder();
  const tbl = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    tbl[i] = c >>> 0;
  }
  const crc32 = (u8) => {
    let c = 0xffffffff;
    for (let i = 0; i < u8.length; i++) c = tbl[(c ^ u8[i]) & 0xff] ^ (c >>> 8);
    return (c ^ 0xffffffff) >>> 0;
  };

  const locals = [], centrals = [];
  let offset = 0;
  for (const file of files) {
    const nameB = enc.encode(file.name);
    const data = new Uint8Array(file.buffer);
    const crc = crc32(data);

    const lh = new Uint8Array(30 + nameB.length);
    const ldv = new DataView(lh.buffer);
    ldv.setUint32(0, 0x04034b50, true);
    ldv.setUint16(4, 20, true);
    ldv.setUint16(6, 0x0800, true);
    ldv.setUint32(14, crc, true);
    ldv.setUint32(18, data.length, true);
    ldv.setUint32(22, data.length, true);
    ldv.setUint16(26, nameB.length, true);
    lh.set(nameB, 30);

    const ch = new Uint8Array(46 + nameB.length);
    const cdv = new DataView(ch.buffer);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint16(8, 0x0800, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, data.length, true);
    cdv.setUint32(24, data.length, true);
    cdv.setUint16(28, nameB.length, true);
    cdv.setUint32(42, offset, true);
    ch.set(nameB, 46);

    locals.push(lh, data);
    centrals.push(ch);
    offset += lh.length + data.length;
  }

  const cdSize = centrals.reduce((s, c) => s + c.length, 0);
  const eocd = new Uint8Array(22);
  const edv = new DataView(eocd.buffer);
  edv.setUint32(0, 0x06054b50, true);
  edv.setUint16(8, files.length, true);
  edv.setUint16(10, files.length, true);
  edv.setUint32(12, cdSize, true);
  edv.setUint32(16, offset, true);

  const zip = new Uint8Array(offset + cdSize + 22);
  let pos = 0;
  for (const p of [...locals, ...centrals, eocd]) { zip.set(p, pos); pos += p.length; }
  const rawName = String(params.archiveName ?? 'bundle.zip').trim() || 'bundle.zip';
  const outName = rawName.toLowerCase().endsWith('.zip') ? rawName : rawName + '.zip';
  return {
    files: [{ name: outName, type: 'application/zip', buffer: zip.buffer }],
    summary: \`Packed \${files.length} file(s) into \${outName} (\${(zip.length / 1024).toFixed(1)} KB)\`
  };
}`,isBuiltin:!0},{id:`gzip-unpack`,name:`GZIP Unpack`,version:`1.0.0`,cat:`files`,icon:`package-open`,enabled:!0,desc:`Decompresses .gz files locally using the native DecompressionStream API.`,triggers:[`gunzip`,`ungzip`,`decompress`,`unpack`,`extract`,`gz`],defaultParams:{},timeoutMs:5e3,code:`// Native DecompressionStream('gzip') unpacker for .gz archives
async function run(files, params) {
  const out = [];
  let unpacked = 0;

  for (const file of files) {
    const isGz = file.name.toLowerCase().endsWith('.gz') || file.type === 'application/gzip';
    if (!isGz) { out.push(file); continue; }
    const ds = new DecompressionStream('gzip');
    const stream = new Blob([file.buffer]).stream().pipeThrough(ds);
    const buf = await new Response(stream).arrayBuffer();
    const cleanName = file.name.replace(/\\.gz$/i, '') || 'unpacked.bin';
    out.push({ name: cleanName, type: 'application/octet-stream', buffer: buf });
    unpacked++;
  }
  return { files: out, summary: \`Decompressed \${unpacked} GZIP file(s)\` };
}`,isBuiltin:!0},{id:`csv-to-json`,name:`CSV → JSON`,version:`1.0.0`,cat:`data`,icon:`braces`,enabled:!0,desc:`Converts CSV spreadsheets into clean structured JSON arrays offline.`,triggers:[`csv to json`,`csv`,`json`,`convert`,`table`],defaultParams:{},timeoutMs:4e3,code:`// RFC-4180 quote-aware CSV to formatted JSON converter
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let totalRows = 0;

  const parseLine = (line) => {
    const cells = [];
    let cur = '', inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQ) {
        if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') inQ = false;
        else cur += ch;
      } else if (ch === '"') inQ = true;
      else if (ch === ',') { cells.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    cells.push(cur.trim());
    return cells;
  };

  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') { out.push(file); continue; }
    const lines = dec.decode(file.buffer).trim().split(/\\r?\\n/).filter(Boolean);
    if (lines.length < 2) { out.push(file); continue; }
    const headers = parseLine(lines[0]);
    const rows = lines.slice(1).map((ln) => {
      const vals = parseLine(ln);
      const obj = {};
      headers.forEach((h, i) => {
        const v = vals[i] ?? '';
        obj[h || \`col_\${i + 1}\`] = v !== '' && !Number.isNaN(Number(v)) ? Number(v) : v;
      });
      return obj;
    });
    totalRows += rows.length;
    const base = file.name.replace(/\\.csv$/i, '');
    out.push({ name: base + '.json', type: 'application/json', buffer: enc.encode(JSON.stringify(rows, null, 2)).buffer });
  }
  return { files: out, summary: \`Converted \${totalRows} CSV row(s) to JSON\` };
}`,isBuiltin:!0},{id:`wav-compress`,name:`Audio Compress`,version:`1.0.0`,cat:`media`,icon:`audio-waveform`,enabled:!0,desc:`Downsamples stereo WAV audio to crisp mono PCM to cut file size up to 75%.`,triggers:[`audio`,`wav`,`compress audio`,`shrink audio`,`mono`,`sound`],defaultParams:{sampleRate:16e3},timeoutMs:6e3,code:`// Pure 16-bit PCM WAV downsampler: mixes to mono and resamples to shrink size up to 75%
async function run(files, params) {
  const targetRate = Math.max(8000, Math.min(44100, Number(params.sampleRate ?? 16000)));
  const dec = new TextDecoder('ascii');
  const out = [];
  let before = 0, after = 0, count = 0;

  for (const file of files) {
    const src = new Uint8Array(file.buffer);
    if (src.length < 44 || dec.decode(src.slice(0, 4)) !== 'RIFF' || dec.decode(src.slice(8, 12)) !== 'WAVE') {
      out.push(file); continue;
    }
    const dv = new DataView(src.buffer, src.byteOffset, src.byteLength);
    let pos = 12, ch = 1, rate = 44100, bits = 16, dataOff = 44, dataLen = src.length - 44;
    while (pos + 8 <= src.length) {
      const id = dec.decode(src.slice(pos, pos + 4));
      const sz = dv.getUint32(pos + 4, true);
      if (id === 'fmt ') { ch = dv.getUint16(pos + 10, true); rate = dv.getUint32(pos + 12, true); bits = dv.getUint16(pos + 22, true); }
      else if (id === 'data') { dataOff = pos + 8; dataLen = Math.min(sz, src.length - dataOff); break; }
      pos += 8 + sz + (sz & 1);
    }
    if (bits !== 16) { out.push(file); continue; }

    before += src.length;
    const frameBytes = ch * 2;
    const srcFrames = Math.floor(dataLen / frameBytes);
    const outRate = Math.min(rate, targetRate);
    const ratio = rate / outRate;
    const dstFrames = Math.max(1, Math.floor(srcFrames / ratio));
    const wav = new Uint8Array(44 + dstFrames * 2);
    const wdv = new DataView(wav.buffer);
    wav.set([82,73,70,70], 0); wdv.setUint32(4, 36 + dstFrames * 2, true);
    wav.set([87,65,86,69,102,109,116,32], 8);
    wdv.setUint32(16, 16, true); wdv.setUint16(20, 1, true); wdv.setUint16(22, 1, true);
    wdv.setUint32(24, outRate, true); wdv.setUint32(28, outRate * 2, true);
    wdv.setUint16(32, 2, true); wdv.setUint16(34, 16, true);
    wav.set([100,97,116,97], 36); wdv.setUint32(40, dstFrames * 2, true);

    for (let i = 0; i < dstFrames; i++) {
      const srcIdx = Math.min(srcFrames - 1, Math.floor(i * ratio));
      let sum = 0;
      for (let c = 0; c < ch; c++) sum += dv.getInt16(dataOff + srcIdx * frameBytes + c * 2, true);
      wdv.setInt16(44 + i * 2, Math.round(sum / ch), true);
    }
    after += wav.length;
    const base = file.name.replace(/\\.wav$/i, '');
    out.push({ name: \`\${base}_\${Math.round(outRate / 1000)}k.wav\`, type: 'audio/wav', buffer: wav.buffer });
    count++;
  }
  const pct = before ? Math.round((1 - after / before) * 100) : 0;
  return { files: out, summary: \`Compressed \${count} WAV file(s) to mono \${targetRate} Hz (saved \${pct}%)\` };
}`,isBuiltin:!0},{id:`wav-trim`,name:`Audio Trim`,version:`1.0.0`,cat:`media`,icon:`scissors`,enabled:!0,desc:`Trims WAV audio files cleanly to the first N seconds with zero re-encoding loss.`,triggers:[`trim audio`,`cut audio`,`clip`,`wav`,`seconds`,`audio`],defaultParams:{seconds:15},timeoutMs:5e3,code:`// Trims RIFF/WAVE PCM audio cleanly to the first N seconds
async function run(files, params) {
  const seconds = Math.max(1, Math.min(3600, Number(params.seconds ?? 15)));
  const dec = new TextDecoder('ascii');
  const out = [];
  let count = 0;

  for (const file of files) {
    const src = new Uint8Array(file.buffer);
    if (src.length < 44 || dec.decode(src.slice(0, 4)) !== 'RIFF' || dec.decode(src.slice(8, 12)) !== 'WAVE') {
      out.push(file); continue;
    }
    const dv = new DataView(src.buffer, src.byteOffset, src.byteLength);
    let pos = 12, ch = 1, rate = 44100, bits = 16, dataOff = 44, dataLen = src.length - 44;
    while (pos + 8 <= src.length) {
      const id = dec.decode(src.slice(pos, pos + 4));
      const sz = dv.getUint32(pos + 4, true);
      if (id === 'fmt ') { ch = dv.getUint16(pos + 10, true); rate = dv.getUint32(pos + 12, true); bits = dv.getUint16(pos + 22, true); }
      else if (id === 'data') { dataOff = pos + 8; dataLen = Math.min(sz, src.length - dataOff); break; }
      pos += 8 + sz + (sz & 1);
    }
    const blockAlign = ch * (bits / 8);
    const keepBytes = Math.min(dataLen, Math.floor(seconds * rate) * blockAlign);
    const wav = new Uint8Array(44 + keepBytes);
    const wdv = new DataView(wav.buffer);
    wav.set([82,73,70,70], 0); wdv.setUint32(4, 36 + keepBytes, true);
    wav.set([87,65,86,69,102,109,116,32], 8);
    wdv.setUint32(16, 16, true); wdv.setUint16(20, 1, true); wdv.setUint16(22, ch, true);
    wdv.setUint32(24, rate, true); wdv.setUint32(28, rate * blockAlign, true);
    wdv.setUint16(32, blockAlign, true); wdv.setUint16(34, bits, true);
    wav.set([100,97,116,97], 36); wdv.setUint32(40, keepBytes, true);
    wav.set(src.slice(dataOff, dataOff + keepBytes), 44);

    const base = file.name.replace(/\\.wav$/i, '');
    out.push({ name: \`\${base}_\${seconds}s.wav\`, type: 'audio/wav', buffer: wav.buffer });
    count++;
  }
  return { files: out, summary: \`Trimmed \${count} WAV file(s) to \${seconds}s\` };
}`,isBuiltin:!0},{id:`aes-encrypt`,name:`AES Encrypt`,version:`1.0.0`,cat:`security`,icon:`lock`,enabled:!0,desc:`Locks any file with AES-256-GCM + PBKDF2-SHA256 encryption completely offline.`,triggers:[`encrypt`,`lock`,`password`,`aes`,`protect`,`secret`],defaultParams:{password:`ants-secret`},timeoutMs:8e3,code:`// Offline AES-256-GCM + PBKDF2-SHA256 (100k iterations) file encryption via SubtleCrypto
async function run(files, params) {
  const password = String(params.password ?? 'ants-secret');
  const enc = new TextEncoder();
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  const out = [];

  for (const file of files) {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt']
    );
    const cipher = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, file.buffer));
    const pkg = new Uint8Array(4 + 16 + 12 + cipher.length);
    pkg.set(enc.encode('ANT1'), 0);
    pkg.set(salt, 4);
    pkg.set(iv, 20);
    pkg.set(cipher, 32);
    out.push({ name: file.name + '.enc', type: 'application/octet-stream', buffer: pkg.buffer });
  }
  return { files: out, summary: \`Encrypted \${out.length} file(s) with AES-256-GCM\` };
}`,isBuiltin:!0},{id:`aes-decrypt`,name:`AES Decrypt`,version:`1.0.0`,cat:`security`,icon:`unlock`,enabled:!0,desc:`Unlocks .enc files created by AES Encrypt using your passphrase.`,triggers:[`decrypt`,`unlock`,`open`,`enc`,`aes`,`password`],defaultParams:{password:`ants-secret`},timeoutMs:8e3,code:`// Offline AES-256-GCM decryption for .enc files produced by AES Encrypt
async function run(files, params) {
  const password = String(params.password ?? 'ants-secret');
  const enc = new TextEncoder();
  const dec = new TextDecoder('ascii');
  const baseKey = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveKey']);
  const out = [];
  let unlocked = 0;

  for (const file of files) {
    const src = new Uint8Array(file.buffer);
    if (src.length < 48 || dec.decode(src.slice(0, 4)) !== 'ANT1') { out.push(file); continue; }
    const salt = src.slice(4, 20);
    const iv = src.slice(20, 32);
    const cipher = src.slice(32);
    const key = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['decrypt']
    );
    try {
      const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher);
      const origName = file.name.replace(/\\.enc$/i, '') || 'decrypted.bin';
      out.push({ name: origName, type: 'application/octet-stream', buffer: plain });
      unlocked++;
    } catch {
      throw new Error('Wrong password or corrupted .enc file: ' + file.name);
    }
  }
  return { files: out, summary: \`Decrypted \${unlocked} AES-256-GCM file(s)\` };
}`,isBuiltin:!0},{id:`base64-decode`,name:`Base64 Decode`,version:`1.0.0`,cat:`security`,icon:`code-2`,enabled:!0,desc:`Converts Base64 text or Data URIs back into their original binary files.`,triggers:[`base64 decode`,`decode`,`b64`,`data uri`],defaultParams:{},timeoutMs:4e3,code:`// Decodes Base64 text or Data URI files back into exact binary files
async function run(files, params) {
  const dec = new TextDecoder();
  const extMap = { 'image/png': '.png', 'image/jpeg': '.jpg', 'image/webp': '.webp', 'application/pdf': '.pdf', 'text/plain': '.txt', 'application/json': '.json' };
  const out = [];
  let decoded = 0;

  for (const file of files) {
    const raw = dec.decode(file.buffer).trim();
    const match = raw.match(/^data:([^;]+);base64,([\\s\\S]+)$/i);
    const mime = match ? match[1] : 'application/octet-stream';
    const b64 = (match ? match[2] : raw).replace(/\\s+/g, '');
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const base = file.name.replace(/\\.base64\\.txt$|\\.b64$|\\.txt$/i, '');
    const ext = extMap[mime] || '.bin';
    out.push({ name: base.includes('.') ? base : base + ext, type: mime, buffer: bytes.buffer });
    decoded++;
  }
  return { files: out, summary: \`Decoded \${decoded} Base64 file(s) back to binary\` };
}`,isBuiltin:!0},{id:`md-to-html`,name:`MD → HTML`,version:`1.0.0`,cat:`web`,icon:`file-code`,enabled:!0,desc:`Converts Markdown documents into clean, styled standalone HTML pages.`,triggers:[`markdown`,`md`,`html`,`convert`,`render`],defaultParams:{},timeoutMs:4e3,code:`// Clean offline Markdown to standalone styled HTML converter
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = (s) => esc(s)
    .replace(/\`([^\`]+)\`/g, '<code>$1</code>')
    .replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>')
    .replace(/\\*([^*]+)\\*/g, '<em>$1</em>')
    .replace(/\\[([^\\]]+)\\]\\((https?:\\/\\/[^)]+)\\)/g, '<a href="$2">$1</a>');
  const out = [];
  let count = 0;

  for (const file of files) {
    if (file.type.startsWith('image/')) { out.push(file); continue; }
    const lines = dec.decode(file.buffer).replace(/\\r\\n/g, '\\n').split('\\n');
    const html = [];
    let inCode = false, inList = false;
    for (const ln of lines) {
      if (ln.startsWith('\`\`\`')) {
        if (inList) { html.push('</ul>'); inList = false; }
        html.push(inCode ? '</code></pre>' : '<pre><code>');
        inCode = !inCode; continue;
      }
      if (inCode) { html.push(esc(ln)); continue; }
      if (/^[-*]\\s+/.test(ln)) {
        if (!inList) { html.push('<ul>'); inList = true; }
        html.push('<li>' + inline(ln.replace(/^[-*]\\s+/, '')) + '</li>'); continue;
      }
      if (inList) { html.push('</ul>'); inList = false; }
      if (ln.startsWith('### ')) html.push('<h3>' + inline(ln.slice(4)) + '</h3>');
      else if (ln.startsWith('## ')) html.push('<h2>' + inline(ln.slice(3)) + '</h2>');
      else if (ln.startsWith('# ')) html.push('<h1>' + inline(ln.slice(2)) + '</h1>');
      else if (ln.startsWith('> ')) html.push('<blockquote>' + inline(ln.slice(2)) + '</blockquote>');
      else if (ln.trim()) html.push('<p>' + inline(ln) + '</p>');
    }
    if (inList) html.push('</ul>');
    if (inCode) html.push('</code></pre>');
    const doc = \`<!doctype html><html><head><meta charset="utf-8"><style>body{max-width:720px;margin:40px auto;padding:0 20px;font:15px/1.65 system-ui,sans-serif;color:#18181b}pre{background:#f4f4f5;padding:14px;border-radius:10px;overflow:auto}code{font-family:monospace;background:#f4f4f5;padding:2px 5px;border-radius:4px}blockquote{border-left:3px solid #d4d4d8;margin:12px 0;padding:4px 14px;color:#52525b}</style></head><body>\${html.join('\\n')}</body></html>\`;
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '.html', type: 'text/html', buffer: enc.encode(doc).buffer });
    count++;
  }
  return { files: out, summary: \`Converted \${count} Markdown file(s) to HTML\` };
}`,isBuiltin:!0},{id:`dedupe-lines`,name:`Sort & Dedupe`,version:`1.0.0`,cat:`text`,icon:`list-filter`,enabled:!0,desc:`Removes duplicate lines and blank rows, then sorts text lists alphabetically.`,triggers:[`dedupe`,`duplicate`,`unique`,`sort`,`lines`,`clean list`],defaultParams:{},timeoutMs:3e3,code:`// Removes duplicate and blank lines and sorts text files alphabetically
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let removed = 0;

  for (const file of files) {
    if (file.type.startsWith('image/')) { out.push(file); continue; }
    const rawLines = dec.decode(file.buffer).split(/\\r?\\n/).map((l) => l.trim()).filter(Boolean);
    const unique = Array.from(new Set(rawLines)).sort((a, b) => a.localeCompare(b));
    removed += rawLines.length - unique.length;
    const base = file.name.replace(/\\.[^.]+$/, '');
    const ext = file.name.includes('.') ? file.name.slice(file.name.lastIndexOf('.')) : '.txt';
    out.push({ name: base + '_unique' + ext, type: 'text/plain', buffer: enc.encode(unique.join('\\n') + '\\n').buffer });
  }
  return { files: out, summary: \`Sorted and removed \${removed} duplicate line(s)\` };
}`,isBuiltin:!0}],Ln=[{id:`img-sepia`,name:`Sepia Tone`,version:`1.0.0`,role:`worker`,cat:`images`,icon:`sun`,enabled:!0,desc:`Applies a warm vintage sepia tone filter to photos locally inside OffscreenCanvas.`,triggers:[`sepia`,`vintage`,`warm`,`retro`,`photo`,`filter`],defaultParams:{strength:85},timeoutMs:5e3,code:`// Warm vintage sepia tone filter via OffscreenCanvas pixel matrix
async function run(files, params) {
  const strength = Math.max(0, Math.min(100, Number(params.strength ?? 85))) / 100;
  const out = [];
  for (const file of files) {
    if (!file.type.startsWith('image/')) continue;
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bmp, 0, 0);
    bmp.close();
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      const sr = Math.min(255, r * 0.393 + g * 0.769 + b * 0.189);
      const sg = Math.min(255, r * 0.349 + g * 0.686 + b * 0.168);
      const sb = Math.min(255, r * 0.272 + g * 0.534 + b * 0.131);
      d[i] = Math.round(r + (sr - r) * strength);
      d[i + 1] = Math.round(g + (sg - g) * strength);
      d[i + 2] = Math.round(b + (sb - b) * strength);
    }
    ctx.putImageData(img, 0, 0);
    const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.9 });
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '_sepia.jpg', type: 'image/jpeg', buffer: await blob.arrayBuffer() });
  }
  if (!out.length) return { files, summary: 'No image files attached.' };
  return { files: out, summary: \`Applied \${Math.round(strength * 100)}% sepia tone to \${out.length} image(s)\` };
}`,isBuiltin:!0},{id:`img-flip`,name:`Flip Image`,version:`1.0.0`,role:`worker`,cat:`images`,icon:`flip-horizontal`,enabled:!0,desc:`Mirrors photos horizontally or vertically with zero cloud uploads.`,triggers:[`flip`,`mirror`,`horizontal`,`vertical`,`reflect`],defaultParams:{direction:`horizontal`},timeoutMs:5e3,code:`// Mirror images horizontally or vertically inside OffscreenCanvas
async function run(files, params) {
  const vertical = /^v/i.test(String(params.direction ?? 'horizontal'));
  const out = [];
  for (const file of files) {
    if (!file.type.startsWith('image/')) continue;
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = canvas.getContext('2d');
    ctx.translate(vertical ? 0 : bmp.width, vertical ? bmp.height : 0);
    ctx.scale(vertical ? 1 : -1, vertical ? -1 : 1);
    ctx.drawImage(bmp, 0, 0);
    bmp.close();
    const mime = file.type === 'image/png' ? 'image/png' : 'image/jpeg';
    const blob = await canvas.convertToBlob({ type: mime, quality: 0.92 });
    const ext = mime === 'image/png' ? '.png' : '.jpg';
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + (vertical ? '_flip_v' : '_flip_h') + ext, type: mime, buffer: await blob.arrayBuffer() });
  }
  if (!out.length) return { files, summary: 'No image files attached.' };
  return { files: out, summary: \`Flipped \${out.length} image(s) \${vertical ? 'vertically' : 'horizontally'}\` };
}`,isBuiltin:!0},{id:`img-blur`,name:`Blur Image`,version:`1.0.0`,role:`worker`,cat:`images`,icon:`droplet`,enabled:!0,desc:`Applies adjustable Gaussian blur to photos locally for privacy or backgrounds.`,triggers:[`blur`,`soft`,`gaussian`,`redact`,`obfuscate`],defaultParams:{radius:6},timeoutMs:5e3,code:`// Soft Gaussian blur via OffscreenCanvas filter
async function run(files, params) {
  const radius = Math.max(1, Math.min(40, Number(params.radius ?? 6)));
  const out = [];
  for (const file of files) {
    if (!file.type.startsWith('image/')) continue;
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = canvas.getContext('2d');
    ctx.filter = \`blur(\${radius}px)\`;
    ctx.drawImage(bmp, 0, 0);
    bmp.close();
    const blob = await canvas.convertToBlob({ type: 'image/jpeg', quality: 0.9 });
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '_blur.jpg', type: 'image/jpeg', buffer: await blob.arrayBuffer() });
  }
  if (!out.length) return { files, summary: 'No image files attached.' };
  return { files: out, summary: \`Blurred \${out.length} image(s) (radius \${radius}px)\` };
}`,isBuiltin:!0},{id:`json-to-csv`,name:`JSON → CSV`,version:`1.0.0`,role:`worker`,cat:`data`,icon:`file-spreadsheet`,enabled:!0,desc:`Converts JSON arrays of objects into clean RFC-4180 CSV spreadsheets offline.`,triggers:[`json to csv`,`csv`,`json`,`spreadsheet`,`export`,`table`],defaultParams:{},timeoutMs:4e3,code:`// Convert JSON arrays of objects into RFC-4180 CSV spreadsheets offline
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const esc = (v) => {
    const s = v === null || v === undefined ? '' : (typeof v === 'object' ? JSON.stringify(v) : String(v));
    return /[",\\r\\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  };
  const out = [];
  let totalRows = 0;
  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') continue;
    const parsed = JSON.parse(dec.decode(file.buffer));
    const rows = Array.isArray(parsed) ? parsed : [parsed];
    if (!rows.length || typeof rows[0] !== 'object' || !rows[0]) continue;
    const cols = Array.from(new Set(rows.flatMap((r) => (r && typeof r === 'object' ? Object.keys(r) : []))));
    const lines = [cols.map(esc).join(',')];
    for (const r of rows) {
      lines.push(cols.map((c) => esc(r ? r[c] : '')).join(','));
      totalRows++;
    }
    const base = file.name.replace(/\\.json$/i, '');
    out.push({ name: base + '.csv', type: 'text/csv', buffer: enc.encode(lines.join('\\n') + '\\n').buffer });
  }
  if (!out.length) return { files, summary: 'No JSON array files attached.' };
  return { files: out, summary: \`Converted \${out.length} JSON file(s) to CSV (\${totalRows} row(s))\` };
}`,isBuiltin:!0},{id:`json-minify`,name:`JSON Minify`,version:`1.0.0`,role:`worker`,cat:`data`,icon:`minimize-2`,enabled:!0,desc:`Strips whitespace from JSON files to produce compact single-line payloads.`,triggers:[`json minify`,`compact json`,`minify`,`json`,`shrink`],defaultParams:{},timeoutMs:3e3,code:`// Minify JSON files by stripping all insignificant whitespace
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let before = 0, after = 0;
  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') continue;
    before += file.buffer.byteLength;
    const parsed = JSON.parse(dec.decode(file.buffer));
    const min = JSON.stringify(parsed);
    const bytes = enc.encode(min);
    after += bytes.byteLength;
    const base = file.name.replace(/\\.json$/i, '');
    out.push({ name: base + '.min.json', type: 'application/json', buffer: bytes.buffer });
  }
  if (!out.length) return { files, summary: 'No JSON files attached.' };
  const pct = before ? Math.max(0, Math.round((1 - after / before) * 100)) : 0;
  return { files: out, summary: \`Minified \${out.length} JSON file(s) (-\${pct}% bytes)\` };
}`,isBuiltin:!0},{id:`xml-to-json`,name:`XML → JSON`,version:`1.0.0`,role:`worker`,cat:`data`,icon:`braces`,enabled:!0,desc:`Converts XML feeds, plists, and configs into structured JSON offline.`,triggers:[`xml`,`json`,`xml to json`,`rss`,`convert`],defaultParams:{},timeoutMs:4e3,code:`// Lightweight deterministic XML to JSON converter for config and data files
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const parseNodes = (xml) => {
    const clean = xml.replace(/<\\?[\\s\\S]*?\\?>|<!--[\\s\\S]*?-->/g, '').trim();
    const stack = [{ tag: '__root__', val: {} }];
    const tokenRe = /<\\/?([A-Za-z0-9_:-]+)([^>]*)>|([^<]+)/g;
    let m;
    while ((m = tokenRe.exec(clean))) {
      if (m[3]) {
        const txt = m[3].trim();
        if (txt) stack[stack.length - 1].text = (stack[stack.length - 1].text || '') + txt;
      } else if (m[0].startsWith('</')) {
        const node = stack.pop();
        if (!node || !stack.length) break;
        const parent = stack[stack.length - 1].val;
        const payload = Object.keys(node.val).length ? (node.text ? { ...node.val, _text: node.text } : node.val) : (node.text ?? '');
        if (parent[node.tag] === undefined) parent[node.tag] = payload;
        else parent[node.tag] = Array.isArray(parent[node.tag]) ? [...parent[node.tag], payload] : [parent[node.tag], payload];
      } else {
        const selfClose = m[0].endsWith('/>');
        const obj = {};
        for (const a of (m[2] || '').matchAll(/([A-Za-z0-9_:-]+)="([^"]*)"/g)) obj['@' + a[1]] = a[2];
        if (selfClose) {
          const parent = stack[stack.length - 1].val;
          parent[m[1]] = parent[m[1]] ? [].concat(parent[m[1]], obj) : obj;
        } else {
          stack.push({ tag: m[1], val: obj, text: '' });
        }
      }
    }
    return stack[0].val;
  };
  const out = [];
  for (const file of files) {
    if (!/\\.(xml|rss|atom|plist)$/i.test(file.name) && !file.type.includes('xml')) continue;
    const obj = parseNodes(dec.decode(file.buffer));
    const json = JSON.stringify(obj, null, 2) + '\\n';
    out.push({ name: file.name.replace(/\\.[^.]+$/, '') + '.json', type: 'application/json', buffer: enc.encode(json).buffer });
  }
  if (!out.length) return { files, summary: 'No XML files attached.' };
  return { files: out, summary: \`Converted \${out.length} XML file(s) to JSON\` };
}`,isBuiltin:!0},{id:`wav-reverse`,name:`Audio Reverse`,version:`1.0.0`,role:`worker`,cat:`media`,icon:`rewind`,enabled:!0,desc:`Reverses 16-bit PCM WAV audio files frame-by-frame with zero quality loss.`,triggers:[`reverse audio`,`backwards`,`wav`,`audio`,`sound`],defaultParams:{},timeoutMs:5e3,code:`// Reverse 16-bit PCM WAV audio frames cleanly in place
async function run(files, params) {
  const out = [];
  for (const file of files) {
    const src = new Uint8Array(file.buffer);
    if (src.length < 44 || src[0] !== 82 || src[1] !== 73 || src[8] !== 87) continue;
    const dv = new DataView(src.buffer, src.byteOffset, src.byteLength);
    const blockAlign = Math.max(2, dv.getUint16(32, true));
    let pos = 12, dataOff = -1, dataLen = 0;
    while (pos + 8 <= src.length) {
      const id = String.fromCharCode(src[pos], src[pos + 1], src[pos + 2], src[pos + 3]);
      const sz = dv.getUint32(pos + 4, true);
      if (id === 'data') { dataOff = pos + 8; dataLen = Math.min(sz, src.length - dataOff); break; }
      pos += 8 + sz + (sz % 2);
    }
    if (dataOff < 0) continue;
    const copy = src.slice();
    const frames = Math.floor(dataLen / blockAlign);
    for (let i = 0; i < frames; i++) {
      const from = dataOff + (frames - 1 - i) * blockAlign;
      const to = dataOff + i * blockAlign;
      copy.set(src.subarray(from, from + blockAlign), to);
    }
    const base = file.name.replace(/\\.wav$/i, '');
    out.push({ name: base + '_reversed.wav', type: 'audio/wav', buffer: copy.buffer });
  }
  if (!out.length) return { files, summary: 'No PCM WAV files attached.' };
  return { files: out, summary: \`Reversed \${out.length} WAV audio file(s) losslessly\` };
}`,isBuiltin:!0},{id:`sha512-hash`,name:`SHA-512 Hash`,version:`1.0.0`,role:`worker`,cat:`security`,icon:`fingerprint`,enabled:!0,desc:`Computes 512-bit cryptographic SHA-512 checksums locally via SubtleCrypto.`,triggers:[`sha512`,`hash`,`checksum`,`digest`,`verify`],defaultParams:{},timeoutMs:4e3,code:`// Compute cryptographic SHA-512 checksums via Web Crypto SubtleCrypto
async function run(files, params) {
  const enc = new TextEncoder();
  const lines = [];
  for (const file of files) {
    const digest = await crypto.subtle.digest('SHA-512', file.buffer);
    const hex = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
    lines.push(\`\${hex}  \${file.name}\`);
  }
  if (!lines.length) return { files, summary: 'No files attached.' };
  return {
    files: [{ name: 'checksums.sha512', type: 'text/plain', buffer: enc.encode(lines.join('\\n') + '\\n').buffer }],
    summary: \`Computed SHA-512 checksums for \${lines.length} file(s)\`
  };
}`,isBuiltin:!0},{id:`text-case`,name:`Case Convert`,version:`1.0.0`,role:`worker`,cat:`text`,icon:`case-sensitive`,enabled:!0,desc:`Converts text files to UPPER, lower, Title, or snake_case deterministically.`,triggers:[`case`,`uppercase`,`lowercase`,`title case`,`snake`],defaultParams:{mode:`title`},timeoutMs:3e3,code:`// Convert text files to upper, lower, title, or snake case locally
async function run(files, params) {
  const mode = String(params.mode ?? 'title').trim().toLowerCase();
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const transform = (text) => {
    if (mode.startsWith('up')) return text.toUpperCase();
    if (mode.startsWith('low')) return text.toLowerCase();
    if (mode.startsWith('snake')) return text.replace(/[A-Za-z0-9]+/g, (w) => w.toLowerCase()).replace(/[^a-z0-9\\n]+/g, '_');
    return text.replace(/\\b([a-zA-Z])([a-zA-Z']*)/g, (_, a, b) => a.toUpperCase() + b.toLowerCase());
  };
  const out = [];
  for (const file of files) {
    if (!file.type.startsWith('text/') && !/\\.(txt|md|csv|log)$/i.test(file.name)) continue;
    const next = transform(dec.decode(file.buffer));
    const ext = file.name.match(/\\.[^.]+$/)?.[0] || '.txt';
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '_' + mode + ext, type: file.type || 'text/plain', buffer: enc.encode(next).buffer });
  }
  if (!out.length) return { files, summary: 'No text files attached.' };
  return { files: out, summary: \`Converted \${out.length} file(s) to \${mode} case\` };
}`,isBuiltin:!0},{id:`text-find-replace`,name:`Find & Replace`,version:`1.0.0`,role:`worker`,cat:`text`,icon:`replace`,enabled:!0,desc:`Performs bulk deterministic find-and-replace across attached text files.`,triggers:[`find`,`replace`,`substitute`,`swap`,`text`],defaultParams:{find:`TODO`,replace:`DONE`},timeoutMs:3e3,code:`// Deterministic bulk find and replace across text, Markdown, CSV, or code files
async function run(files, params) {
  const find = String(params.find ?? 'TODO');
  const replace = String(params.replace ?? 'DONE');
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let hits = 0;
  for (const file of files) {
    if (!file.type.startsWith('text/') && !/\\.(txt|md|csv|json|html|css|js|ts|log)$/i.test(file.name)) continue;
    const src = dec.decode(file.buffer);
    const parts = find ? src.split(find) : [src];
    hits += Math.max(0, parts.length - 1);
    const next = parts.join(replace);
    out.push({ name: file.name, type: file.type || 'text/plain', buffer: enc.encode(next).buffer });
  }
  if (!out.length) return { files, summary: 'No text files attached.' };
  return { files: out, summary: \`Replaced \${hits} occurrence(s) of "\${find}" across \${out.length} file(s)\` };
}`,isBuiltin:!0},{id:`html-strip`,name:`Strip HTML`,version:`1.0.0`,role:`worker`,cat:`web`,icon:`code-2`,enabled:!0,desc:`Removes HTML tags, scripts, and styles to extract clean readable plain text.`,triggers:[`html`,`strip html`,`plain text`,`scrape`,`clean html`],defaultParams:{},timeoutMs:4e3,code:`// Strip HTML tags, scripts, and styles to extract clean plain text
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  for (const file of files) {
    if (!/\\.(html|htm|xml|svg)$/i.test(file.name) && !file.type.includes('html')) continue;
    const clean = dec.decode(file.buffer)
      .replace(/<(script|style)[\\s\\S]*?<\\/\\1>/gi, ' ')
      .replace(/<\\/(p|div|li|h[1-6]|tr|br)\\s*>/gi, '\\n')
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
      .replace(/[ \\t]+/g, ' ').replace(/\\n\\s*\\n+/g, '\\n\\n').trim() + '\\n';
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '.txt', type: 'text/plain', buffer: enc.encode(clean).buffer });
  }
  if (!out.length) return { files, summary: 'No HTML files attached.' };
  return { files: out, summary: \`Extracted plain text from \${out.length} HTML file(s)\` };
}`,isBuiltin:!0},{id:`svg-minify`,name:`SVG Minify`,version:`1.0.0`,role:`worker`,cat:`web`,icon:`sparkles`,enabled:!0,desc:`Strips comments, metadata, and redundant whitespace from SVG icons and vectors.`,triggers:[`svg`,`optimize svg`,`minify svg`,`vector`,`icon`],defaultParams:{},timeoutMs:3e3,code:`// Strip XML comments, editor metadata, and extra whitespace from SVG files
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let before = 0, after = 0;
  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.svg') && file.type !== 'image/svg+xml') continue;
    before += file.buffer.byteLength;
    const min = dec.decode(file.buffer)
      .replace(/<!--[\\s\\S]*?-->/g, '')
      .replace(/<metadata[\\s\\S]*?<\\/metadata>/gi, '')
      .replace(/<\\?xml[^>]*\\?>/gi, '')
      .replace(/>\\s+</g, '><')
      .replace(/\\s{2,}/g, ' ')
      .trim();
    const bytes = enc.encode(min);
    after += bytes.byteLength;
    const base = file.name.replace(/\\.svg$/i, '');
    out.push({ name: base + '.min.svg', type: 'image/svg+xml', buffer: bytes.buffer });
  }
  if (!out.length) return { files, summary: 'No SVG files attached.' };
  const pct = before ? Math.max(0, Math.round((1 - after / before) * 100)) : 0;
  return { files: out, summary: \`Minified \${out.length} SVG file(s) (-\${pct}% bytes)\` };
}`,isBuiltin:!0},{id:`css-minify`,name:`CSS Minify`,version:`1.0.0`,role:`worker`,cat:`code`,icon:`file-code`,enabled:!0,desc:`Removes comments and unnecessary whitespace from CSS stylesheets offline.`,triggers:[`css`,`minify css`,`compress css`,`stylesheet`,`code`],defaultParams:{},timeoutMs:3e3,code:`// Strip comments and compact whitespace in CSS stylesheets offline
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let before = 0, after = 0;
  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.css') && file.type !== 'text/css') continue;
    before += file.buffer.byteLength;
    const min = dec.decode(file.buffer)
      .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
      .replace(/\\s+/g, ' ')
      .replace(/\\s*([{}:;,>~])\\s*/g, '$1')
      .replace(/;}/g, '}')
      .trim();
    const bytes = enc.encode(min);
    after += bytes.byteLength;
    const base = file.name.replace(/\\.css$/i, '');
    out.push({ name: base + '.min.css', type: 'text/css', buffer: bytes.buffer });
  }
  if (!out.length) return { files, summary: 'No CSS files attached.' };
  const pct = before ? Math.max(0, Math.round((1 - after / before) * 100)) : 0;
  return { files: out, summary: \`Minified \${out.length} CSS file(s) (-\${pct}% bytes)\` };
}`,isBuiltin:!0}],Rn=[{id:`scout-json-trim`,name:`JSON Trim`,version:`1.0.0`,role:`scout`,cat:`data`,icon:`braces`,enabled:!0,desc:`Strips empty fields and caps long arrays in huge JSON files to shrink context size.`,triggers:[`json`,`trim`,`compact`,`schema`,`tokens`],defaultParams:{maxItems:3},timeoutMs:4e3,code:`// Strip nulls/empty strings and cap long arrays to shrink JSON payloads before LLM use
async function run(files, params) {
  const maxItems = Math.max(1, Math.min(20, Number(params.maxItems ?? 3)));
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const compact = (val) => {
    if (Array.isArray(val)) {
      const kept = val.slice(0, maxItems).map(compact).filter((v) => v !== undefined);
      if (val.length > maxItems) kept.push(\`... +\${val.length - maxItems} more item(s)\`);
      return kept;
    }
    if (val && typeof val === 'object') {
      const res = {};
      for (const [k, v] of Object.entries(val)) {
        const next = compact(v);
        if (next !== undefined && next !== null && next !== '') res[k] = next;
      }
      return res;
    }
    return val;
  };
  const out = [];
  let before = 0, after = 0;
  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') continue;
    before += file.buffer.byteLength;
    const parsed = JSON.parse(dec.decode(file.buffer));
    const trimmed = JSON.stringify(compact(parsed), null, 2) + '\\n';
    const bytes = enc.encode(trimmed);
    after += bytes.byteLength;
    out.push({ name: file.name.replace(/\\.json$/i, '') + '_trim.json', type: 'application/json', buffer: bytes.buffer });
  }
  if (!out.length) return { files, summary: 'No JSON files attached.' };
  const pct = before ? Math.max(0, Math.round((1 - after / before) * 100)) : 0;
  return { files: out, summary: \`Trimmed \${out.length} JSON file(s) (max \${maxItems} items/array, -\${pct}% bytes)\` };
}`,isBuiltin:!0},{id:`scout-md-table`,name:`MD Table`,version:`1.0.0`,role:`scout`,cat:`data`,icon:`table-2`,enabled:!0,desc:`Converts CSV or JSON arrays into clean GitHub-flavored Markdown tables deterministically.`,triggers:[`table`,`markdown`,`md`,`csv`,`json`,`report`],defaultParams:{},timeoutMs:4e3,code:`// Convert CSV or JSON arrays into a clean GitHub-flavored Markdown table
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const esc = (s) => String(s ?? '').replace(/\\|/g, '\\\\|').replace(/\\r?\\n/g, ' ').trim();
  const out = [];
  let rowCount = 0;

  for (const file of files) {
    let headers = [], rows = [];
    const low = file.name.toLowerCase();
    if (low.endsWith('.csv') || file.type === 'text/csv') {
      const lines = dec.decode(file.buffer).trim().split(/\\r?\\n/).filter(Boolean);
      if (!lines.length) continue;
      headers = lines[0].split(',').map((c) => esc(c.replace(/^"|"$/g, '')));
      rows = lines.slice(1).map((l) => l.split(',').map((c) => esc(c.replace(/^"|"$/g, ''))));
    } else if (low.endsWith('.json') || file.type === 'application/json') {
      const parsed = JSON.parse(dec.decode(file.buffer));
      const arr = Array.isArray(parsed) ? parsed : [parsed];
      if (!arr.length || typeof arr[0] !== 'object' || !arr[0]) continue;
      headers = Array.from(new Set(arr.flatMap((r) => Object.keys(r || {}))));
      rows = arr.map((r) => headers.map((h) => esc(r && r[h] !== undefined ? (typeof r[h] === 'object' ? JSON.stringify(r[h]) : r[h]) : '')));
    } else continue;

    rowCount += rows.length;
    const md = [
      '| ' + headers.join(' | ') + ' |',
      '| ' + headers.map(() => '---').join(' | ') + ' |',
      ...rows.map((r) => '| ' + headers.map((_, i) => r[i] ?? '').join(' | ') + ' |')
    ].join('\\n') + '\\n';
    out.push({ name: file.name.replace(/\\.[^.]+$/, '') + '_table.md', type: 'text/markdown', buffer: enc.encode(md).buffer });
  }
  if (!out.length) return { files, summary: 'No CSV or JSON files attached.' };
  return { files: out, summary: \`Built \${out.length} Markdown table(s) (\${rowCount} data rows)\` };
}`,isBuiltin:!0},{id:`scout-json-schema`,name:`JSON Schema`,version:`1.0.0`,role:`scout`,cat:`data`,icon:`file-json`,enabled:!0,desc:`Infers a tiny structural JSON schema from large payloads to save agent tokens.`,triggers:[`schema`,`json`,`structure`,`types`,`keys`],defaultParams:{},timeoutMs:4e3,code:`// Infer a compact structural JSON schema so agents inspect shape instead of raw megabytes
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const describe = (v, depth = 0) => {
    if (v === null) return 'null';
    if (Array.isArray(v)) return v.length ? [describe(v[0], depth + 1)] : ['unknown'];
    if (typeof v === 'object') {
      if (depth > 4) return 'object';
      const o = {};
      for (const [k, val] of Object.entries(v)) o[k] = describe(val, depth + 1);
      return o;
    }
    return typeof v;
  };
  const out = [];
  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.json') && file.type !== 'application/json') continue;
    const schema = describe(JSON.parse(dec.decode(file.buffer)));
    const text = JSON.stringify(schema, null, 2) + '\\n';
    out.push({ name: file.name.replace(/\\.json$/i, '') + '_schema.json', type: 'application/json', buffer: enc.encode(text).buffer });
  }
  if (!out.length) return { files, summary: 'No JSON files attached.' };
  return { files: out, summary: \`Inferred compact JSON schema for \${out.length} file(s)\` };
}`,isBuiltin:!0},{id:`scout-csv-profile`,name:`CSV Profile`,version:`1.0.0`,role:`scout`,cat:`data`,icon:`bar-chart-2`,enabled:!0,desc:`Summarizes CSV columns, row counts, empty cells, and unique values offline.`,triggers:[`csv`,`profile`,`columns`,`stats`,`summary`],defaultParams:{},timeoutMs:4e3,code:`// Profile CSV columns: row count, empty values, and unique value counts
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let totalRows = 0;
  for (const file of files) {
    if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') continue;
    const lines = dec.decode(file.buffer).trim().split(/\\r?\\n/).filter(Boolean);
    if (!lines.length) continue;
    const headers = lines[0].split(',').map((h) => h.trim().replace(/^"|"$/g, ''));
    const stats = headers.map((name) => ({ name, empty: 0, uniq: new Set() }));
    const dataLines = lines.slice(1);
    totalRows += dataLines.length;
    for (const line of dataLines) {
      const cells = line.split(',');
      headers.forEach((_, idx) => {
        const val = (cells[idx] ?? '').trim().replace(/^"|"$/g, '');
        if (!val) stats[idx].empty++;
        else stats[idx].uniq.add(val);
      });
    }
    const report = [\`FILE: \${file.name} (\${dataLines.length} rows, \${headers.length} columns)\`, ''];
    for (const s of stats) report.push(\`- \${s.name}: \${s.uniq.size} unique, \${s.empty} empty\`);
    out.push({ name: file.name.replace(/\\.csv$/i, '') + '_profile.txt', type: 'text/plain', buffer: enc.encode(report.join('\\n') + '\\n').buffer });
  }
  if (!out.length) return { files, summary: 'No CSV files attached.' };
  return { files: out, summary: \`Profiled \${out.length} CSV file(s) (\${totalRows} row(s))\` };
}`,isBuiltin:!0},{id:`scout-env-template`,name:`Env Template`,version:`1.0.0`,role:`scout`,cat:`security`,icon:`key-round`,enabled:!0,desc:`Turns .env files into safe .env.example templates by stripping all secret values.`,triggers:[`env`,`dotenv`,`secrets`,`template`,`sanitize`],defaultParams:{},timeoutMs:3e3,code:`// Convert .env files into safe .env.example templates by stripping all secret values
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let keysStripped = 0;

  for (const file of files) {
    if (!/(\\.env|\\.txt|\\.cfg|\\.ini)$/i.test(file.name) && !file.type.startsWith('text/')) continue;
    const lines = dec.decode(file.buffer).split(/\\r?\\n/);
    const clean = lines.map((line) => {
      const m = line.match(/^(\\s*(?:export\\s+)?[A-Za-z_][A-Za-z0-9_]*\\s*=)(.*)$/);
      if (!m) return line;
      keysStripped++;
      return m[1];
    });
    const outName = file.name.endsWith('.env') ? file.name + '.example' : file.name.replace(/\\.[^.]+$/, '') + '.env.example';
    out.push({ name: outName, type: 'text/plain', buffer: enc.encode(clean.join('\\n') + '\\n').buffer });
  }
  if (!out.length) return { files, summary: 'No .env or text files attached.' };
  return {
    files: out,
    summary: \`Generated \${out.length} .env.example template(s) (stripped \${keysStripped} value(s))\`
  };
}`,isBuiltin:!0},{id:`scout-secret-scan`,name:`Secret Scan`,version:`1.0.0`,role:`scout`,cat:`security`,icon:`shield-alert`,enabled:!0,desc:`Scans code and config files for leaked API keys, tokens, and private keys locally.`,triggers:[`secret`,`secrets`,`leak`,`key`,`token`,`security`,`scan`],defaultParams:{},timeoutMs:4e3,code:`// Scan files offline for leaked API keys, tokens, and private key headers
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const rules = [
    ['Private Key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
    ['AWS Key', /AKIA[0-9A-Z]{16}/],
    ['GitHub Token', /gh[pousr]_[A-Za-z0-9_]{20,}/],
    ['OpenAI/Stripe Key', /sk-[A-Za-z0-9_-]{20,}/],
    ['Google API Key', /AIza[0-9A-Za-z_-]{35}/],
    ['Secret Assignment', /\\b(?:api_?key|secret|token|password)\\s*[:=]\\s*["'][^"'\\s]{8,}["']/i],
  ];
  const findings = [];
  let scanned = 0;
  for (const file of files) {
    if (!file.type.startsWith('text/') && !/\\.(env|js|ts|tsx|json|yml|yaml|txt|cfg|ini|md|py|go)$/i.test(file.name)) continue;
    scanned++;
    const lines = dec.decode(file.buffer).split(/\\r?\\n/);
    lines.forEach((line, idx) => {
      for (const [label, re] of rules) {
        if (re.test(line)) findings.push(\`\${file.name}:L\${idx + 1} [\${label}]\`);
      }
    });
  }
  if (!scanned) return { files, summary: 'No text or source files attached.' };
  const body = findings.length ? findings.join('\\n') + '\\n' : 'Clean - 0 potential secrets detected.\\n';
  return {
    files: [{ name: 'secret_scan.txt', type: 'text/plain', buffer: enc.encode(body).buffer }],
    summary: findings.length ? \`Flagged \${findings.length} potential secret(s) across \${scanned} file(s)\` : \`Clean: 0 secrets found in \${scanned} file(s)\`
  };
}`,isBuiltin:!0},{id:`scout-text-diff`,name:`Text Diff`,version:`1.0.0`,role:`scout`,cat:`text`,icon:`git-compare`,enabled:!0,desc:`Compares two text or code files line by line and outputs only added or removed lines.`,triggers:[`diff`,`compare`,`patch`,`changes`,`delta`],defaultParams:{},timeoutMs:4e3,code:`// Deterministic line-by-line diff between two text or code files
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const texts = files.filter((f) => f.type.startsWith('text/') || /\\.(txt|md|json|csv|js|ts|css|html|env|log)$/i.test(f.name));
  if (texts.length < 2) return { files, summary: 'Attach 2 text or code files to compare.' };

  const a = dec.decode(texts[0].buffer).split(/\\r?\\n/);
  const b = dec.decode(texts[1].buffer).split(/\\r?\\n/);
  const max = Math.max(a.length, b.length);
  const diff = [\`--- \${texts[0].name}\`, \`+++ \${texts[1].name}\`];
  let changes = 0;

  for (let i = 0; i < max; i++) {
    if (a[i] === b[i]) continue;
    changes++;
    if (a[i] !== undefined) diff.push(\`- L\${i + 1}: \${a[i]}\`);
    if (b[i] !== undefined) diff.push(\`+ L\${i + 1}: \${b[i]}\`);
  }
  if (changes === 0) diff.push('(Files are identical)');
  const buf = enc.encode(diff.join('\\n') + '\\n').buffer;
  return {
    files: [{ name: 'diff_report.patch', type: 'text/plain', buffer: buf }],
    summary: changes === 0 ? 'Files are identical' : \`Found \${changes} differing line(s) between \${texts[0].name} and \${texts[1].name}\`
  };
}`,isBuiltin:!0},{id:`scout-heading-toc`,name:`MD Outline`,version:`1.0.0`,role:`scout`,cat:`text`,icon:`list-tree`,enabled:!0,desc:`Extracts a nested Markdown table of contents with line numbers from docs.`,triggers:[`toc`,`outline`,`headings`,`markdown`,`structure`],defaultParams:{},timeoutMs:3e3,code:`// Extract a Markdown heading outline with line numbers for quick doc navigation
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let total = 0;
  for (const file of files) {
    if (!/\\.(md|markdown|txt)$/i.test(file.name) && !file.type.startsWith('text/')) continue;
    const lines = dec.decode(file.buffer).split(/\\r?\\n/);
    const toc = [];
    lines.forEach((line, idx) => {
      const m = line.match(/^(#{1,6})\\s+(.+)$/);
      if (m) {
        total++;
        toc.push(\`\${'  '.repeat(m[1].length - 1)}- \${m[2].trim()} (L\${idx + 1})\`);
      }
    });
    const body = toc.length ? toc.join('\\n') + '\\n' : 'No Markdown headings found.\\n';
    out.push({ name: file.name.replace(/\\.[^.]+$/, '') + '_toc.md', type: 'text/markdown', buffer: enc.encode(body).buffer });
  }
  if (!out.length) return { files, summary: 'No Markdown files attached.' };
  return { files: out, summary: \`Extracted \${total} heading(s) from \${out.length} document(s)\` };
}`,isBuiltin:!0},{id:`scout-link-extract`,name:`Link Check`,version:`1.0.0`,role:`scout`,cat:`web`,icon:`link-2`,enabled:!0,desc:`Extracts and deduplicates every URL and email address from Markdown, HTML, or text files.`,triggers:[`links`,`urls`,`emails`,`extract`,`href`,`check`],defaultParams:{},timeoutMs:4e3,code:`// Extract and deduplicate all URLs and emails from Markdown, HTML, or text files
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const urls = new Set();
  const emails = new Set();
  let scanned = 0;

  for (const file of files) {
    if (!/\\.(md|html|htm|txt|csv|json|log)$/i.test(file.name) && !file.type.startsWith('text/')) continue;
    const text = dec.decode(file.buffer);
    scanned++;
    for (const m of text.matchAll(/https?:\\/\\/[^\\s)"'<>\\]]+/gi)) {
      urls.add(m[0].replace(/[.,;:!?]+$/, ''));
    }
    for (const m of text.matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Za-z]{2,}/g)) {
      emails.add(m[0]);
    }
  }
  if (!scanned) return { files, summary: 'No text, Markdown, or HTML files attached.' };
  const lines = [
    \`URLS (\${urls.size})\`,
    ...[...urls].sort(),
    '',
    \`EMAILS (\${emails.size})\`,
    ...[...emails].sort()
  ].join('\\n') + '\\n';
  return {
    files: [{ name: 'extracted_links.txt', type: 'text/plain', buffer: enc.encode(lines).buffer }],
    summary: \`Found \${urls.size} unique URL(s) and \${emails.size} email(s) across \${scanned} file(s)\`
  };
}`,isBuiltin:!0},{id:`scout-html-meta`,name:`Meta Audit`,version:`1.0.0`,role:`scout`,cat:`web`,icon:`globe`,enabled:!0,desc:`Audits HTML title, H1, description, and OpenGraph meta tags locally.`,triggers:[`meta`,`seo`,`og`,`title`,`html`,`audit`],defaultParams:{},timeoutMs:3e3,code:`// Audit HTML title, description, canonical, and OpenGraph meta tags offline
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const report = [];
  let scanned = 0;
  for (const file of files) {
    if (!/\\.(html|htm)$/i.test(file.name) && !file.type.includes('html')) continue;
    scanned++;
    const html = dec.decode(file.buffer);
    const title = html.match(/<title[^>]*>([\\s\\S]*?)<\\/title>/i)?.[1]?.trim() || '(missing)';
    const metas = [];
    for (const m of html.matchAll(/<meta\\s+[^>]*?(?:name|property)=["']([^"']+)["'][^>]*?content=["']([^"']*)["'][^>]*>/gi)) {
      metas.push(\`  \${m[1]}: \${m[2]}\`);
    }
    const h1 = html.match(/<h1[^>]*>([\\s\\S]*?)<\\/h1>/i)?.[1]?.replace(/<[^>]+>/g, '').trim() || '(none)';
    report.push(\`FILE: \${file.name}\`, \`  title: \${title}\`, \`  h1: \${h1}\`, ...metas, '');
  }
  if (!scanned) return { files, summary: 'No HTML files attached.' };
  return {
    files: [{ name: 'meta_audit.txt', type: 'text/plain', buffer: enc.encode(report.join('\\n')).buffer }],
    summary: \`Audited SEO and meta tags for \${scanned} HTML file(s)\`
  };
}`,isBuiltin:!0},{id:`scout-log-errors`,name:`Log Errors`,version:`1.0.0`,role:`scout`,cat:`code`,icon:`terminal`,enabled:!0,desc:`Extracts only ERROR and WARN lines with line numbers from logs to save agent tokens.`,triggers:[`log`,`logs`,`error`,`errors`,`warn`,`stacktrace`,`debug`],defaultParams:{level:`WARN`},timeoutMs:4e3,code:`// Extract ERROR/WARN/FATAL/Exception lines with line numbers from logs (saves tokens)
async function run(files, params) {
  const level = /error/i.test(String(params.level ?? 'WARN')) ? 'ERROR' : 'WARN';
  const re = level === 'ERROR'
    ? /\\b(error|fatal|exception|traceback|panic|failed)\\b/i
    : /\\b(error|warn|warning|fatal|exception|traceback|panic|failed)\\b/i;
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const logFirst = files.filter((f) => /\\.(log|out|err)$/i.test(f.name));
  const targets = logFirst.length
    ? logFirst
    : files.filter((f) => /\\.(txt|json|md)$/i.test(f.name) || f.type.startsWith('text/'));
  const out = [];
  let matched = 0, totalLines = 0;

  for (const file of targets) {
    const lines = dec.decode(file.buffer).split(/\\r?\\n/);
    totalLines += lines.length;
    const hits = [];
    for (let i = 0; i < lines.length; i++) {
      if (re.test(lines[i])) hits.push(\`L\${i + 1}: \${lines[i]}\`);
    }
    matched += hits.length;
    const base = file.name.replace(/\\.[^.]+$/, '');
    const body = hits.length ? hits.join('\\n') + '\\n' : \`No \${level}+ lines found.\\n\`;
    out.push({ name: base + '_errors.log', type: 'text/plain', buffer: enc.encode(body).buffer });
  }
  if (!out.length) return { files, summary: 'No log or text files attached.' };
  return {
    files: out,
    summary: \`Extracted \${matched} \${level}+ line(s) out of \${totalLines} total lines\`
  };
}`,isBuiltin:!0},{id:`scout-i18n-audit`,name:`i18n Audit`,version:`1.0.0`,role:`scout`,cat:`code`,icon:`languages`,enabled:!0,desc:`Compares JSON locale files and reports every missing or extra translation key offline.`,triggers:[`i18n`,`locale`,`locales`,`translation`,`translations`,`audit`,`keys`],defaultParams:{},timeoutMs:4e3,code:`// Compare 2+ JSON locale files and list missing or extra keys deterministically
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const jsonFiles = files.filter((f) => f.name.toLowerCase().endsWith('.json') || f.type === 'application/json');
  if (jsonFiles.length < 2) {
    return { files, summary: 'Attach at least 2 JSON locale files (base first, then target locales).' };
  }
  const flatten = (obj, prefix = '') => {
    const keys = [];
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return keys;
    for (const [k, v] of Object.entries(obj)) {
      const path = prefix ? \`\${prefix}.\${k}\` : k;
      if (v && typeof v === 'object' && !Array.isArray(v)) keys.push(...flatten(v, path));
      else keys.push(path);
    }
    return keys;
  };
  const baseKeys = new Set(flatten(JSON.parse(dec.decode(jsonFiles[0].buffer))));
  const report = [\`BASE LOCALE: \${jsonFiles[0].name} (\${baseKeys.size} keys)\`];
  let totalMissing = 0, totalExtra = 0;

  for (let i = 1; i < jsonFiles.length; i++) {
    const curKeys = new Set(flatten(JSON.parse(dec.decode(jsonFiles[i].buffer))));
    const missing = [...baseKeys].filter((k) => !curKeys.has(k));
    const extra = [...curKeys].filter((k) => !baseKeys.has(k));
    totalMissing += missing.length;
    totalExtra += extra.length;
    report.push(\`\\nTARGET: \${jsonFiles[i].name} (\${curKeys.size} keys)\`);
    report.push(\`  Missing (\${missing.length}): \${missing.length ? missing.join(', ') : 'none'}\`);
    report.push(\`  Extra (\${extra.length}): \${extra.length ? extra.join(', ') : 'none'}\`);
  }
  const buf = enc.encode(report.join('\\n') + '\\n').buffer;
  return {
    files: [{ name: 'i18n_audit.txt', type: 'text/plain', buffer: buf }],
    summary: \`Audited \${jsonFiles.length - 1} locale(s): \${totalMissing} missing, \${totalExtra} extra key(s)\`
  };
}`,isBuiltin:!0},{id:`scout-code-strip`,name:`Code Strip`,version:`1.0.0`,role:`scout`,cat:`code`,icon:`file-code`,enabled:!0,desc:`Strips comments and blank lines from source files to reduce token count before review.`,triggers:[`comments`,`strip`,`compact`,`minify`,`tokens`,`code`],defaultParams:{},timeoutMs:4e3,code:`// Strip comments and empty lines from source files to cut token usage
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let before = 0, after = 0;

  for (const file of files) {
    if (!/\\.(js|ts|tsx|jsx|css|scss|java|c|cpp|go|rs|txt|md)$/i.test(file.name) && !file.type.startsWith('text/')) continue;
    const src = dec.decode(file.buffer);
    before += file.buffer.byteLength;
    const cleaned = src
      .replace(/\\/\\*[\\s\\S]*?\\*\\//g, '')
      .split(/\\r?\\n/)
      .map((line) => line.replace(/(^|\\s)\\/\\/.*$/, '').trimEnd())
      .filter((line) => line.trim().length > 0)
      .join('\\n') + '\\n';
    const bytes = enc.encode(cleaned);
    after += bytes.byteLength;
    const ext = file.name.match(/\\.[^.]+$/)?.[0] || '.txt';
    out.push({ name: file.name.replace(/\\.[^.]+$/, '') + '_compact' + ext, type: 'text/plain', buffer: bytes.buffer });
  }
  if (!out.length) return { files, summary: 'No source or text files attached.' };
  const pct = before ? Math.max(0, Math.round((1 - after / before) * 100)) : 0;
  return { files: out, summary: \`Compacted \${out.length} file(s) (-\${pct}% bytes for LLM context)\` };
}`,isBuiltin:!0},{id:`scout-todo-extract`,name:`TODO List`,version:`1.0.0`,role:`scout`,cat:`code`,icon:`list-todo`,enabled:!0,desc:`Extracts TODO, FIXME, HACK, and NOTE comments with file and line numbers.`,triggers:[`todo`,`fixme`,`hack`,`note`,`comments`,`tasks`],defaultParams:{},timeoutMs:3e3,code:`// Extract TODO, FIXME, HACK, and NOTE annotations with file and line numbers
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const re = /\\b(TODO|FIXME|HACK|NOTE)\\b[:\\s-]*(.*)$/i;
  const items = [];
  let scanned = 0;
  for (const file of files) {
    if (!file.type.startsWith('text/') && !/\\.(js|ts|tsx|jsx|css|html|py|go|rs|java|md|txt)$/i.test(file.name)) continue;
    scanned++;
    const lines = dec.decode(file.buffer).split(/\\r?\\n/);
    lines.forEach((line, idx) => {
      const m = line.match(re);
      if (m) items.push(\`\${file.name}:L\${idx + 1} [\${m[1].toUpperCase()}] \${m[2].trim()}\`);
    });
  }
  if (!scanned) return { files, summary: 'No source or text files attached.' };
  const body = items.length ? items.join('\\n') + '\\n' : 'No TODO/FIXME annotations found.\\n';
  return {
    files: [{ name: 'todos.txt', type: 'text/plain', buffer: enc.encode(body).buffer }],
    summary: \`Found \${items.length} annotation(s) across \${scanned} file(s)\`
  };
}`,isBuiltin:!0},{id:`scout-import-graph`,name:`Import Map`,version:`1.0.0`,role:`scout`,cat:`code`,icon:`network`,enabled:!0,desc:`Maps every ES import and require statement per JS/TS file in zero tokens.`,triggers:[`import`,`imports`,`dependencies`,`graph`,`modules`],defaultParams:{},timeoutMs:4e3,code:`// List every ES import and CommonJS require dependency per source file
async function run(files, params) {
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const report = [];
  let depCount = 0, scanned = 0;
  for (const file of files) {
    if (!/\\.(js|ts|tsx|jsx|mjs|cjs)$/i.test(file.name) && !file.type.startsWith('text/')) continue;
    scanned++;
    const src = dec.decode(file.buffer);
    const deps = new Set();
    for (const m of src.matchAll(/(?:import\\s+[^'"]*from\\s+|import\\s+|require\\s*\\(\\s*)['"]([^'"]+)['"]/g)) {
      deps.add(m[1]);
    }
    depCount += deps.size;
    report.push(\`\${file.name} (\${deps.size}):\`);
    for (const d of [...deps].sort()) report.push('  -> ' + d);
  }
  if (!scanned) return { files, summary: 'No JS/TS source files attached.' };
  return {
    files: [{ name: 'import_map.txt', type: 'text/plain', buffer: enc.encode(report.join('\\n') + '\\n').buffer }],
    summary: \`Mapped \${depCount} import(s) across \${scanned} file(s)\`
  };
}`,isBuiltin:!0},{id:`scout-regex-extract`,name:`Regex Match`,version:`1.0.0`,role:`scout`,cat:`utils`,icon:`regex`,enabled:!0,desc:`Extracts every unique match of a regular expression pattern across attached files.`,triggers:[`regex`,`regexp`,`match`,`extract`,`pattern`],defaultParams:{pattern:`[A-Z]{2,}-\\d+`},timeoutMs:4e3,code:`// Extract every unique match of a regular expression across text or log files
async function run(files, params) {
  const pattern = String(params.pattern ?? '[A-Z]{2,}-\\\\d+');
  const re = new RegExp(pattern, 'g');
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const matches = new Set();
  let scanned = 0;
  for (const file of files) {
    if (!file.type.startsWith('text/') && !/\\.(txt|log|md|csv|json|js|ts|html)$/i.test(file.name)) continue;
    scanned++;
    const text = dec.decode(file.buffer);
    for (const m of text.matchAll(re)) {
      if (m[0]) matches.add(m[0]);
    }
  }
  if (!scanned) return { files, summary: 'No text files attached.' };
  const list = [...matches].sort();
  const body = list.length ? list.join('\\n') + '\\n' : \`No matches for /\${pattern}/g.\\n\`;
  return {
    files: [{ name: 'regex_matches.txt', type: 'text/plain', buffer: enc.encode(body).buffer }],
    summary: \`Extracted \${list.length} unique match(es) across \${scanned} file(s)\`
  };
}`,isBuiltin:!0}];pt.images.bg,pt.pdf.bg,pt.files.bg,pt.data.bg,pt.media.bg,pt.security.bg,pt.text.bg,pt.web.bg,pt.code.bg,pt.utils.bg;var zn=`// Direct byte-level parser: strips EXIF/GPS APP1 (0xFFE1) from JPEG and metadata chunks from PNG
async function run(files, params) {
  const out = [];
  let strippedBytes = 0;

  for (const file of files) {
    const src = new Uint8Array(file.buffer);
    // JPEG: skip APP1..APP15 (0xFFE1..0xFFEF) and COM (0xFFFE) segments
    if (src[0] === 0xff && src[1] === 0xd8) {
      const chunks = [src.slice(0, 2)];
      let pos = 2;
      while (pos + 3 < src.length && src[pos] === 0xff) {
        const marker = src[pos + 1];
        if (marker === 0xda) { chunks.push(src.slice(pos)); break; }
        const len = (src[pos + 2] << 8) | src[pos + 3];
        const isMeta = (marker >= 0xe1 && marker <= 0xef) || marker === 0xfe;
        if (isMeta) strippedBytes += len + 2;
        else chunks.push(src.slice(pos, pos + len + 2));
        pos += len + 2;
      }
      const total = chunks.reduce((s, c) => s + c.length, 0);
      const clean = new Uint8Array(total);
      let off = 0;
      for (const c of chunks) { clean.set(c, off); off += c.length; }
      out.push({ name: file.name, type: file.type, buffer: clean.buffer });
    } else if (src[0] === 0x89 && src[1] === 0x50) {
      // PNG: remove text and eXIf chunks
      const chunks = [src.slice(0, 8)];
      let pos = 8;
      const dec = new TextDecoder();
      while (pos + 12 <= src.length) {
        const dv = new DataView(src.buffer, src.byteOffset + pos, 4);
        const len = dv.getUint32(0);
        const type = dec.decode(src.slice(pos + 4, pos + 8));
        const end = pos + 12 + len;
        if (['tEXt', 'iTXt', 'zTXt', 'eXIf'].includes(type)) strippedBytes += len + 12;
        else chunks.push(src.slice(pos, end));
        pos = end;
      }
      const total = chunks.reduce((s, c) => s + c.length, 0);
      const clean = new Uint8Array(total);
      let off = 0;
      for (const c of chunks) { clean.set(c, off); off += c.length; }
      out.push({ name: file.name, type: file.type, buffer: clean.buffer });
    } else {
      out.push(file);
    }
  }
  return {
    files: out,
    summary: \`Stripped EXIF/GPS metadata from \${out.length} files (-\${strippedBytes} B)\`
  };
}`,Bn=`// Native OffscreenCanvas API: hardware WebP encoding with zero libraries
async function run(files, params) {
  const quality = Math.max(0.3, Math.min(1, Number(params.quality ?? 80) / 100));
  const out = [];
  let before = 0, after = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    before += file.buffer.byteLength;
    const blob = new Blob([file.buffer], { type: file.type });
    const bmp = await createImageBitmap(blob);
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bmp, 0, 0);
    bmp.close();

    const webpBlob = await canvas.convertToBlob({ type: 'image/webp', quality });
    const buf = await webpBlob.arrayBuffer();
    after += buf.byteLength;
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: base + '.webp', type: 'image/webp', buffer: buf });
  }
  const pct = before ? Math.round((1 - after / before) * 100) : 0;
  return {
    files: out,
    summary: \`WebP quality \${Math.round(quality * 100)}%: saved \${pct}% (\${(before / 1024).toFixed(1)} KB → \${(after / 1024).toFixed(1)} KB)\`
  };
}`,Vn=`// OffscreenCanvas: proportional image resize down to maxWidth
async function run(files, params) {
  const maxWidth = Math.max(160, Math.min(2400, Number(params.maxWidth ?? 800)));
  const out = [];
  let resized = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const blob = new Blob([file.buffer], { type: file.type });
    const bmp = await createImageBitmap(blob);
    const scale = bmp.width > maxWidth ? maxWidth / bmp.width : 1;
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = new OffscreenCanvas(w, h);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bmp, 0, 0, w, h);
    bmp.close();

    const outType = file.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
    const nextBlob = await canvas.convertToBlob({ type: outType, quality: 0.88 });
    const buf = await nextBlob.arrayBuffer();
    const ext = outType === 'image/webp' ? '.webp' : '.jpg';
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({ name: \`\${base}_\${w}px\${ext}\`, type: outType, buffer: buf });
    resized++;
  }
  return {
    files: out,
    summary: \`Resized \${resized} images (max width \${maxWidth}px)\`
  };
}`,Hn=`// Direct pixel luminance transform (Rec.709) inside OffscreenCanvas
async function run(files, params) {
  const contrast = Number(params.contrast ?? 110) / 100;
  const out = [];
  let count = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bmp, 0, 0);
    bmp.close();

    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const lum = 0.2126 * d[i] + 0.7152 * d[i + 1] + 0.0722 * d[i + 2];
      const v = Math.max(0, Math.min(255, (lum - 128) * contrast + 128));
      d[i] = d[i + 1] = d[i + 2] = v;
    }
    ctx.putImageData(img, 0, 0);
    const outType = file.type === 'image/webp' ? 'image/webp' : 'image/png';
    const nextBlob = await canvas.convertToBlob({ type: outType, quality: 0.9 });
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({
      name: base + '_bw' + (outType === 'image/webp' ? '.webp' : '.png'),
      type: outType,
      buffer: await nextBlob.arrayBuffer()
    });
    count++;
  }
  return { files: out, summary: \`Applied grayscale filter to \${count} images\` };
}`,Un=`// Pure byte-level PDF 1.4 packager (~75 lines, 0 external libraries)
async function run(files, params) {
  const imgs = files.filter((f) => f.type.startsWith('image/'));
  if (!imgs.length) return { files, summary: 'No images found for PDF.' };

  const enc = new TextEncoder();
  const pages = [];
  for (const f of imgs) {
    const bmp = await createImageBitmap(new Blob([f.buffer], { type: f.type }));
    const c = new OffscreenCanvas(bmp.width, bmp.height);
    c.getContext('2d').drawImage(bmp, 0, 0);
    const jpg = new Uint8Array(await (await c.convertToBlob({ type: 'image/jpeg', quality: 0.86 })).arrayBuffer());
    pages.push({ w: bmp.width, h: bmp.height, jpg });
    bmp.close();
  }

  const objects = [];
  const addObj = (body) => { objects.push(body); return objects.length; };
  const catalogId = addObj(null);
  const pagesId = addObj(null);
  const pageIds = [];

  for (const p of pages) {
    const imgId = addObj([
      enc.encode(\`<< /Type /XObject /Subtype /Image /Width \${p.w} /Height \${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length \${p.jpg.length} >>\\nstream\\n\`),
      p.jpg,
      enc.encode('\\nendstream')
    ]);
    const pw = 842, ph = 595, pad = Number(params.margin ?? 24);
    const scale = Math.min((pw - pad * 2) / p.w, (ph - pad * 2) / p.h);
    const dw = (p.w * scale).toFixed(1), dh = (p.h * scale).toFixed(1);
    const dx = ((pw - dw) / 2).toFixed(1), dy = ((ph - dh) / 2).toFixed(1);
    const stream = enc.encode(\`q \${dw} 0 0 \${dh} \${dx} \${dy} cm /Im0 Do Q\`);
    const contentId = addObj([
      enc.encode(\`<< /Length \${stream.length} >>\\nstream\\n\`), stream, enc.encode('\\nendstream')
    ]);
    const pageId = addObj([
      enc.encode(\`<< /Type /Page /Parent \${pagesId} 0 R /MediaBox [0 0 \${pw} \${ph}] /Resources << /XObject << /Im0 \${imgId} 0 R >> >> /Contents \${contentId} 0 R >>\`)
    ]);
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = [enc.encode(\`<< /Type /Catalog /Pages \${pagesId} 0 R >>\`)];
  objects[pagesId - 1] = [enc.encode(\`<< /Type /Pages /Kids [\${pageIds.map((id) => id + ' 0 R').join(' ')}] /Count \${pageIds.length} >>\`)];

  const parts = [enc.encode('%PDF-1.4\\n%\\xFF\\xFF\\xFF\\xFF\\n')];
  const offsets = [0];
  let cursor = parts[0].length;
  for (let i = 0; i < objects.length; i++) {
    offsets.push(cursor);
    const head = enc.encode(\`\${i + 1} 0 obj\\n\`);
    const tail = enc.encode('\\nendobj\\n');
    parts.push(head, ...objects[i], tail);
    cursor += head.length + tail.length + objects[i].reduce((s, a) => s + a.length, 0);
  }
  const xrefPos = cursor;
  let xref = \`xref\\n0 \${objects.length + 1}\\n0000000000 65535 f \\n\`;
  for (let i = 1; i < offsets.length; i++) xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \\n';
  xref += \`trailer\\n<< /Size \${objects.length + 1} /Root \${catalogId} 0 R >>\\nstartxref\\n\${xrefPos}\\n%%EOF\`;
  parts.push(enc.encode(xref));

  const total = parts.reduce((s, a) => s + a.length, 0);
  const pdf = new Uint8Array(total);
  let off = 0;
  for (const p of parts) { pdf.set(p, off); off += p.length; }
  return {
    files: [{ name: 'ants_colony_bundle.pdf', type: 'application/pdf', buffer: pdf.buffer }],
    summary: \`Generated PDF 1.4 (\${pages.length} pages, \${(pdf.length / 1024).toFixed(1)} KB) with 0 libraries\`
  };
}`,Wn=`// Native CompressionStream('gzip'): file compression with zero external packages
async function run(files, params) {
  const out = [];
  let before = 0, after = 0;

  for (const file of files) {
    before += file.buffer.byteLength;
    const cs = new CompressionStream('gzip');
    const stream = new Blob([file.buffer]).stream().pipeThrough(cs);
    const buf = await new Response(stream).arrayBuffer();
    after += buf.byteLength;
    out.push({ name: file.name + '.gz', type: 'application/gzip', buffer: buf });
  }
  return {
    files: out,
    summary: \`GZIP compressed \${out.length} files: \${(before / 1024).toFixed(1)} KB → \${(after / 1024).toFixed(1)} KB\`
  };
}`,Gn=`// Native Web Crypto API (SubtleCrypto): offline SHA-256 checksums
async function run(files, params) {
  const lines = [];
  for (const file of files) {
    const hashBuf = await crypto.subtle.digest('SHA-256', file.buffer);
    const hex = Array.from(new Uint8Array(hashBuf))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
    lines.push(\`\${hex}  \${file.name}\`);
  }
  const text = lines.join('\\n') + '\\n';
  const buf = new TextEncoder().encode(text).buffer;
  return {
    files: [{ name: 'SHA256SUMS.txt', type: 'text/plain', buffer: buf }],
    summary: \`Computed SHA-256 checksums for \${files.length} files (SubtleCrypto)\`
  };
}`,Kn=`// Deterministic batch file renaming by prefix and date
async function run(files, params) {
  const prefix = String(params.prefix ?? 'clean_');
  const dateTag = new Date().toISOString().slice(0, 10);
  const out = files.map((file, idx) => {
    const extMatch = file.name.match(/\\.[^.]+$/);
    const ext = extMatch ? extMatch[0] : '';
    const num = String(idx + 1).padStart(2, '0');
    return {
      name: \`\${prefix}\${dateTag}_\${num}\${ext}\`,
      type: file.type,
      buffer: file.buffer
    };
  });
  return {
    files: out,
    summary: \`Renamed \${out.length} files with pattern "\${prefix}\${dateTag}_##"\`
  };
}`,qn=`// OffscreenCanvas: translucent text watermark on images
async function run(files, params) {
  const text = String(params.text ?? 'ANTS OFFLINE');
  const out = [];
  let count = 0;

  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const canvas = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bmp, 0, 0);
    bmp.close();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText(text, 28, Math.max(40, canvas.height - 28));

    const outType = file.type === 'image/webp' ? 'image/webp' : 'image/png';
    const blob = await canvas.convertToBlob({ type: outType, quality: 0.9 });
    const base = file.name.replace(/\\.[^.]+$/, '');
    out.push({
      name: base + '_wm' + (outType === 'image/webp' ? '.webp' : '.png'),
      type: outType,
      buffer: await blob.arrayBuffer()
    });
    count++;
  }
  return { files: out, summary: \`Added watermark "\${text}" to \${count} images\` };
}`,Jn=`// Invert RGB color channels directly inside OffscreenCanvas
async function run(files, params) {
  const out = [];
  let count = 0;
  for (const file of files) {
    if (!file.type.startsWith('image/')) { out.push(file); continue; }
    const bmp = await createImageBitmap(new Blob([file.buffer], { type: file.type }));
    const c = new OffscreenCanvas(bmp.width, bmp.height);
    const ctx = c.getContext('2d');
    ctx.drawImage(bmp, 0, 0);
    bmp.close();
    const img = ctx.getImageData(0, 0, c.width, c.height);
    for (let i = 0; i < img.data.length; i += 4) {
      img.data[i] = 255 - img.data[i];
      img.data[i + 1] = 255 - img.data[i + 1];
      img.data[i + 2] = 255 - img.data[i + 2];
    }
    ctx.putImageData(img, 0, 0);
    const blob = await c.convertToBlob({ type: 'image/png' });
    out.push({ name: file.name.replace(/\\.[^.]+$/, '') + '_neg.png', type: 'image/png', buffer: await blob.arrayBuffer() });
    count++;
  }
  return { files: out, summary: \`Inverted colors on \${count} images\` };
}`,Yn=`// Encode files as Base64 Data URI text with zero external libraries
async function run(files, params) {
  const out = [];
  for (const file of files) {
    const bytes = new Uint8Array(file.buffer);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64 = btoa(bin);
    const payload = \`data:\${file.type || 'application/octet-stream'};base64,\${b64}\`;
    out.push({
      name: file.name + '.base64.txt',
      type: 'text/plain',
      buffer: new TextEncoder().encode(payload).buffer
    });
  }
  return { files: out, summary: \`Encoded \${out.length} files to Base64 Data URI\` };
}`,Xn=`// Pretty-print and validate JSON files locally
async function run(files, params) {
  const spaces = Number(params.indent ?? 2);
  const dec = new TextDecoder();
  const enc = new TextEncoder();
  const out = [];
  let formatted = 0;

  for (const file of files) {
    if (!file.name.endsWith('.json') && file.type !== 'application/json') continue;
    const parsed = JSON.parse(dec.decode(file.buffer));
    const pretty = JSON.stringify(parsed, null, spaces) + '\\n';
    out.push({ name: file.name.replace(/\\.json$/, '') + '_pretty.json', type: 'application/json', buffer: enc.encode(pretty).buffer });
    formatted++;
  }
  if (!formatted) {
    const manifest = JSON.stringify({ files: files.map((f) => ({ name: f.name, bytes: f.buffer.byteLength })) }, null, spaces);
    out.push({ name: 'workspace_manifest.json', type: 'application/json', buffer: enc.encode(manifest).buffer });
  }
  return { files: out, summary: \`Formatted JSON (\${formatted || 1} file, indent \${spaces})\` };
}`,Zn=`// Parse CSV expenses and total by category offline
async function run(files, params) {
  const dec = new TextDecoder();
  const csv = files.find((f) => f.name.endsWith('.csv'));
  if (!csv) return { files, summary: 'No CSV file attached.' };

  const lines = dec.decode(csv.buffer).trim().split(/\\r?\\n/).slice(1);
  const byCat = {};
  let total = 0;
  for (const line of lines) {
    const cols = line.split(',');
    const cat = (cols[1] || 'Other').trim();
    const val = parseFloat(cols[3] || '0');
    if (!Number.isNaN(val)) {
      total += val;
      byCat[cat] = (byCat[cat] || 0) + val;
    }
  }
  const rows = [
    'OFFLINE EXPENSE SUMMARY',
    \`Total: $\${total.toFixed(2)}\`,
    '--- By Category ---',
    ...Object.entries(byCat).map(([k, v]) => \`\${k}: $\${v.toFixed(2)}\`)
  ];
  const buf = new TextEncoder().encode(rows.join('\\n') + '\\n').buffer;
  return {
    files: [{ name: 'expense_summary.txt', type: 'text/plain', buffer: buf }],
    summary: \`Summarized \${lines.length} entries · Total: $\${total.toFixed(2)}\`
  };
}`,Qn=`// Count lines, words, and exact bytes for workspace files
async function run(files, params) {
  const dec = new TextDecoder();
  const report = files.map((f) => {
    const isText = f.type.startsWith('text/') || /\\.(txt|csv|json|md)$/i.test(f.name);
    if (!isText) return \`\${f.name}: \${f.buffer.byteLength} B (binary)\`;
    const txt = dec.decode(f.buffer);
    const words = txt.trim() ? txt.trim().split(/\\s+/).length : 0;
    const lines = txt.split(/\\r?\\n/).length;
    return \`\${f.name}: \${lines} lines · \${words} words · \${f.buffer.byteLength} B\`;
  });
  const buf = new TextEncoder().encode(report.join('\\n') + '\\n').buffer;
  return {
    files: [{ name: 'file_stats.txt', type: 'text/plain', buffer: buf }],
    summary: \`Analyzed \${files.length} files locally\`
  };
}`,$n=[{id:`exif-strip`,name:`EXIF Strip`,version:`1.0.0`,cat:`security`,icon:`shield-off`,enabled:!0,desc:`Strips GPS/EXIF APP1 bytes directly from JPEG and metadata chunks from PNG.`,triggers:[`exif`,`metadata`,`gps`,`location`,`strip`,`clean`],defaultParams:{},timeoutMs:4e3,code:zn,isBuiltin:!0},{id:`to-webp`,name:`WebP Codec`,version:`1.0.0`,cat:`images`,icon:`image`,enabled:!0,desc:`Hardware WebP encoding via OffscreenCanvas with zero external libraries.`,triggers:[`webp`,`convert`,`optimize`],defaultParams:{quality:80},timeoutMs:5e3,code:Bn,isBuiltin:!0},{id:`img-resize`,name:`Image Resize`,version:`1.0.0`,cat:`images`,icon:`maximize-2`,enabled:!0,desc:`Proportionally resizes images down to a target width in OffscreenCanvas.`,triggers:[`resize`,`shrink`,`scale`,`width`],defaultParams:{maxWidth:800},timeoutMs:5e3,code:Vn,isBuiltin:!0},{id:`img-grayscale`,name:`Grayscale`,version:`1.0.0`,cat:`images`,icon:`contrast`,enabled:!0,desc:`Pixel-level Rec.709 black-and-white conversion with contrast control.`,triggers:[`grayscale`,`greyscale`,`gray`,`grey`,`b&w`,`monochrome`],defaultParams:{contrast:110},timeoutMs:5e3,code:Hn,isBuiltin:!0},{id:`jpeg-to-pdf`,name:`JPEG → PDF`,version:`1.0.0`,cat:`pdf`,icon:`file-image`,enabled:!0,desc:`Packages images into a valid multi-page PDF 1.4 directly at the byte level.`,triggers:[`pdf`,`merge`,`document`],defaultParams:{margin:24},timeoutMs:6e3,code:Un,isBuiltin:!0},{id:`gzip-pack`,name:`GZIP Archive`,version:`1.0.0`,cat:`files`,icon:`folder-archive`,enabled:!0,desc:`Native GZIP compression powered by the browser CompressionStream API.`,triggers:[`gzip`,`zip`,`archive`,`compress`],defaultParams:{},timeoutMs:5e3,code:Wn,isBuiltin:!0},{id:`sha256-hash`,name:`SHA-256 Hash`,version:`1.0.0`,cat:`security`,icon:`scan-text`,enabled:!0,desc:`Computes cryptographic SHA-256 checksums via the SubtleCrypto API.`,triggers:[`sha256`,`sha`,`hash`,`checksum`,`digest`],defaultParams:{},timeoutMs:4e3,code:Gn,isBuiltin:!0},{id:`bulk-rename`,name:`Bulk Rename`,version:`1.0.0`,cat:`utils`,icon:`text-cursor-input`,enabled:!0,desc:`Renames files cleanly using a deterministic date and sequence pattern.`,triggers:[`rename`,`prefix`,`pattern`],defaultParams:{prefix:`clean_`},timeoutMs:3e3,code:Kn,isBuiltin:!0}],er=[{id:`chain-email-pdf`,name:`Prepare Photos for Email`,cat:`files`,icon:`book-open`,enabled:!0,desc:`exif-strip → img-resize → jpeg-to-pdf (zero code duplication)`,steps:[{antId:`exif-strip`},{antId:`img-resize`,params:{maxWidth:800}},{antId:`jpeg-to-pdf`,params:{margin:24}}]},{id:`chain-web-opt`,name:`Web Optimization`,cat:`images`,icon:`zap`,enabled:!0,desc:`exif-strip → to-webp (strips metadata and shrinks file size)`,steps:[{antId:`exif-strip`},{antId:`to-webp`,params:{quality:78}}]},{id:`chain-secure-archive`,name:`Archive with SHA-256`,cat:`security`,icon:`layers`,enabled:!0,desc:`gzip-pack → sha256-hash (compress and verify integrity)`,steps:[{antId:`gzip-pack`},{antId:`sha256-hash`}]}],tr=[{id:`col-files`,name:`Files & PDF`,cat:`files`,icon:`briefcase`,desc:`Package photos into PDF 1.4, strip EXIF data, and build GZIP archives.`,enabledAntIds:[`exif-strip`,`img-resize`,`jpeg-to-pdf`,`gzip-pack`,`bulk-rename`],defaultChainId:`chain-email-pdf`},{id:`col-images`,name:`Images`,cat:`images`,icon:`globe`,desc:`OffscreenCanvas pipeline: WebP, resize, grayscale, and EXIF cleanup.`,enabledAntIds:[`exif-strip`,`to-webp`,`img-resize`,`img-grayscale`],defaultChainId:`chain-web-opt`},{id:`col-security`,name:`Security & Crypto`,cat:`security`,icon:`shield-off`,desc:`EXIF/GPS removal, SHA-256 checksums, and strict offline isolation.`,enabledAntIds:[`exif-strip`,`sha256-hash`,`gzip-pack`],defaultChainId:`chain-secure-archive`}],nr=[{id:`bundle-media-pack`,fileName:`media-pack.antbundle`,name:`Media Pack`,author:`Ants Core`,desc:`Extra atomic OffscreenCanvas micro-tools for image processing.`,ants:[{id:`img-watermark`,name:`Watermark`,version:`1.0.0`,cat:`images`,icon:`stamp`,enabled:!0,desc:`Stamps a translucent protective text watermark onto images before sharing.`,triggers:[`watermark`,`stamp`],defaultParams:{text:`ANTS OFFLINE`},timeoutMs:5e3,code:qn,bundleId:`bundle-media-pack`},{id:`img-invert`,name:`Invert Colors`,version:`1.0.0`,cat:`images`,icon:`sparkles`,enabled:!0,desc:`Inverts RGB color channels directly at the byte level.`,triggers:[`invert`,`negative`],defaultParams:{},timeoutMs:4e3,code:Jn,bundleId:`bundle-media-pack`}]},{id:`bundle-dev-data`,fileName:`dev-data.antbundle`,name:`Dev & Finance Pack`,author:`OpenAnts`,desc:`JSON formatting, Base64 encoding, file stats, and CSV expense reports.`,ants:[{id:`csv-summary`,name:`CSV Summary`,version:`1.0.0`,cat:`data`,icon:`table-2`,enabled:!0,desc:`Totals expenses by category from a local CSV file.`,triggers:[`csv`,`expense`,`finance`,`summary`],defaultParams:{},timeoutMs:3e3,code:Zn,bundleId:`bundle-dev-data`},{id:`json-format`,name:`JSON Format`,version:`1.0.0`,cat:`data`,icon:`braces`,enabled:!0,desc:`Pretty-prints and validates JSON files completely offline.`,triggers:[`json`,`format`,`pretty`],defaultParams:{indent:2},timeoutMs:3e3,code:Xn,bundleId:`bundle-dev-data`},{id:`base64-encode`,name:`Base64 Encode`,version:`1.0.0`,cat:`security`,icon:`qr-code`,enabled:!0,desc:`Converts files into Base64 Data URI text.`,triggers:[`base64`,`b64`],defaultParams:{},timeoutMs:4e3,code:Yn,bundleId:`bundle-dev-data`},{id:`text-stats`,name:`File Stats`,version:`1.0.0`,cat:`text`,icon:`files`,enabled:!0,desc:`Counts lines, words, and exact bytes for every attached file.`,triggers:[`stats`,`words`,`lines`,`count`],defaultParams:{},timeoutMs:3e3,code:Qn,bundleId:`bundle-dev-data`}]}],rr=[`images`,`pdf`,`files`,`data`,`media`,`security`,`text`,`web`,`code`,`utils`],ir=[...$n,...nr.flatMap(e=>e.ants),...In,...Ln].map(e=>({...e,role:`worker`,isBuiltin:!0})).sort((e,t)=>rr.indexOf(e.cat)-rr.indexOf(t.cat)),ar=[...Rn].map(e=>({...e,role:`scout`,isBuiltin:!0})).sort((e,t)=>rr.indexOf(e.cat)-rr.indexOf(t.cat)),or=[...ir,...ar];function sr(e,t,n=`all`,r){let i=n===`all`?e:n===`favorites`?e.filter(e=>!!r?.has(e.id)):e.filter(e=>e.cat===n),a=t.trim().toLowerCase().split(/\s+/).filter(Boolean);return a.length===0?i:i.filter(e=>{let t=[e.name,e.id,e.desc,e.cat,...e.triggers].join(` `).toLowerCase();return a.every(e=>t.includes(e))})}async function cr(e,t,n){let r=performance.now(),i=Math.max(500,Math.min(3e4,e.timeoutMs||5e3)),a=`
'use strict';
const __block = (name) => () => {
  throw new Error('Sandbox: Access to ' + name + ' is blocked (100% offline isolation).');
};
try { Object.defineProperty(self, 'fetch', { value: __block('fetch'), configurable: false }); } catch {}
try { Object.defineProperty(self, 'XMLHttpRequest', { value: __block('XMLHttpRequest'), configurable: false }); } catch {}
try { Object.defineProperty(self, 'WebSocket', { value: __block('WebSocket'), configurable: false }); } catch {}
try { Object.defineProperty(self, 'EventSource', { value: __block('EventSource'), configurable: false }); } catch {}
try { Object.defineProperty(self, 'importScripts', { value: __block('importScripts'), configurable: false }); } catch {}
try { Object.defineProperty(self, 'indexedDB', { value: undefined, configurable: false }); } catch {}
try { Object.defineProperty(self, 'caches', { value: undefined, configurable: false }); } catch {}

${e.code}

self.onmessage = async (event) => {
  try {
    if (typeof run !== 'function') {
      throw new Error('The .ant contract requires async function run(files, params).');
    }
    const { files, params } = event.data;
    const result = await run(files, params || {});
    if (!result || !Array.isArray(result.files)) {
      throw new Error('The ant must return { files: [...], summary: "..." }.');
    }
    const transferList = [];
    const seen = new Set();
    for (const f of result.files) {
      if (f && f.buffer instanceof ArrayBuffer && !seen.has(f.buffer)) {
        seen.add(f.buffer);
        transferList.push(f.buffer);
      }
    }
    self.postMessage(
      { ok: true, files: result.files, summary: String(result.summary || 'Done') },
      transferList
    );
  } catch (err) {
    self.postMessage({
      ok: false,
      error: err instanceof Error ? err.message : String(err)
    });
  }
};
`,o=new Blob([a],{type:`application/javascript`}),s=URL.createObjectURL(o);return new Promise((a,o)=>{let c=new Worker(s),l=!1,u=()=>{URL.revokeObjectURL(s)},d=window.setTimeout(()=>{l||(l=!0,c.terminate(),u(),o(Error(`Dynamic threshold: "${e.name}" exceeded the ${i} ms limit and was terminated.`)))},i);c.onmessage=e=>{if(l)return;l=!0,window.clearTimeout(d),c.terminate(),u();let t=Math.max(1,Math.round(performance.now()-r));e.data?.ok?a({files:e.data.files,summary:String(e.data.summary??`Completed successfully.`),elapsedMs:t}):o(Error(e.data?.error||`Unknown error inside ant worker.`))},c.onerror=e=>{l||(l=!0,window.clearTimeout(d),c.terminate(),u(),o(Error(`Syntax or runtime error: ${e.message||`Worker error`}`)))};let f=t.map(e=>({name:e.name,type:e.type,buffer:e.buffer.slice(0)})),p=f.map(e=>e.buffer);c.postMessage({files:f,params:n},p)})}var lr=[`exif-strip`,`img-resize`,`jpeg-to-pdf`,`scout-log-errors`],ur=[`img-resize`,`exif-strip`,`jpeg-to-pdf`,`to-webp`];function dr(e){return new Promise(t=>window.setTimeout(t,e))}function fr(){let e=(0,h.useMemo)(()=>_t(),[]),[t]=(0,h.useState)(()=>yt(e?.ants,or)),[n]=(0,h.useState)(()=>e?.chains??er),[r]=(0,h.useState)(()=>e?.colonies??tr),[i,a]=(0,h.useState)(()=>e?.bundleAntIds??lr),[o,s]=(0,h.useState)(()=>e?.favoriteAntIds??ur),[c,l]=(0,h.useState)(()=>e?.themeMode??`light`),[u,d]=(0,h.useState)(()=>e?.antsDisplayMode??`grid`),[f,p]=(0,h.useState)(``),[m,g]=(0,h.useState)(`all`),[_,v]=(0,h.useState)(null),[y,b]=(0,h.useState)([]),[ee,te]=(0,h.useState)(null),[x,S]=(0,h.useState)(!1),[C,w]=(0,h.useState)(null),[T,ne]=(0,h.useState)([]),[re,ie]=(0,h.useState)(0),[E,D]=(0,h.useState)(`ants`),[ae,oe]=(0,h.useState)([]),[O,ce]=(0,h.useState)(null),[le,ue]=(0,h.useState)(null),[de,fe]=(0,h.useState)(null);(0,h.useEffect)(()=>{let e=e=>{let t=Array.from(e.dataTransfer?.types??[]);t.includes(`application/x-ant-id`)||t.includes(`application/x-ant-ids`)||t.includes(`Files`)&&e.preventDefault()};return window.addEventListener(`dragover`,e),window.addEventListener(`drop`,e),()=>{window.removeEventListener(`dragover`,e),window.removeEventListener(`drop`,e)}},[]),(0,h.useEffect)(()=>{let e=document.documentElement;e.classList.toggle(`dark`,c===`dark`),e.setAttribute(`data-theme`,c)},[c]),(0,h.useEffect)(()=>{vt({ants:t,chains:n,colonies:r,bundleAntIds:i,favoriteAntIds:o,antsDisplayMode:u,themeMode:c})},[t,n,r,i,o,u,c]);let pe=(0,h.useCallback)((e,t=`info`)=>{ue(n=>({seq:(n?.seq??0)+1,text:e,tone:t}))},[]),me=(0,h.useMemo)(()=>new Set(o),[o]),he=(0,h.useMemo)(()=>o.map(e=>t.find(t=>t.id===e)).filter(e=>!!e),[t,o]),ge=(0,h.useMemo)(()=>sr(t,f,m,me),[t,f,m,me]),_e=(0,h.useMemo)(()=>t.filter(e=>(e.role??`worker`)!==`scout`).length,[t]),ve=(0,h.useMemo)(()=>t.filter(e=>e.role===`scout`).length,[t]),ye=(0,h.useMemo)(()=>new Set(y),[y]),k=(0,h.useMemo)(()=>i.map(e=>t.find(t=>t.id===e)).filter(e=>!!e),[t,i]),be=(0,h.useMemo)(()=>de?t.find(e=>e.id===de)??null:null,[t,de]),A=(0,h.useCallback)(e=>{v(e),b([e]),te(t=>({antId:e,seq:(t?.seq??0)+1})),D(`chat`)},[]),j=(0,h.useCallback)(e=>{let n=e.filter(e=>t.some(t=>t.id===e));if(n.length===0)return;let{nextIds:r,addedCount:o}=It(i,n);if(a(r),ie(e=>e+1),o===0)pe(`Already in the Bundle.`,`info`);else if(o===1){let e=n.find(e=>!i.includes(e)),r=t.find(t=>t.id===e);pe(r?`Added "${r.name}" to the Bundle.`:`Added 1 ant to the Bundle.`,`success`)}else pe(`Added ${o} ants to the Bundle.`,`success`)},[t,i,pe]),xe=(0,h.useCallback)(e=>{let n=t.find(t=>t.id===e),r=o.includes(e);s(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e]),n&&pe(r?`Removed "${n.name}" from Favorites.`:`Saved "${n.name}" to Favorites.`,r?`danger`:`favorite`)},[t,o,pe]),Se=(0,h.useCallback)(e=>{let n=t.find(t=>t.id===e);a(t=>t.filter(t=>t!==e)),n&&pe(`Removed "${n.name}" from the Bundle.`,`danger`)},[t,pe]),Ce=(0,h.useCallback)(()=>{a([]),pe(`Cleared the Bundle.`,`danger`)},[pe]),we=(0,h.useCallback)(async()=>{if(k.length===0){pe(`Drag at least one ant into the Bundle first.`,`warn`);return}let e=await gn(k,c),t=new Blob([e.buffer],{type:`application/zip`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`Ants-${k.length}.zip`,r.click(),URL.revokeObjectURL(n),w(null),pe(`Downloaded Ants-${k.length}.zip (${k.length} ants + icon launcher & AGENT.md).`,`success`)},[k,c,pe]),M=(0,h.useCallback)(()=>{x?we():(S(!0),w(`drop`))},[x,we]),Ee=(0,h.useCallback)(()=>{w(e=>e===`drop`?`editor-preview`:e===`editor-preview`?`bundle-preview`:null)},[]),De=(0,h.useCallback)(async e=>{let t=await Promise.all(Array.from(e).map(async e=>{let t=await e.arrayBuffer(),n=new Uint8Array(t),r=e.type.startsWith(`image/`)?URL.createObjectURL(new Blob([n],{type:e.type})):null;return{id:`f_${Date.now()}_${Math.random().toString(36).slice(2,6)}`,name:e.name,type:e.type||`application/octet-stream`,size:n.byteLength,bytes:n,previewUrl:r}}));return oe(e=>[...e,...t]),t},[]),Oe=(0,h.useCallback)(async(e,t,n)=>{ce(e.id);let r=performance.now();try{let i=await cr(e,n.map(e=>({name:e.name,type:e.type,buffer:e.bytes.slice().buffer})),t),a=Math.max(0,440-(performance.now()-r));a>0&&await dr(a);let o;if(i.files.length>1){let t=cn(i.files.map(e=>({name:e.name,bytes:new Uint8Array(e.buffer)})),e.name||e.id),n=new Blob([t.bytes.buffer],{type:t.type}),r=URL.createObjectURL(n);o=[{id:`out_${Date.now()}_zip`,name:t.name,type:t.type,url:r,thumb:null,sizeText:`${t.fileCount} files · ${bt(t.bytes.byteLength)} · ZIP`,bytes:t.bytes}]}else o=i.files.map((e,t)=>{let n=new Uint8Array(e.buffer),r=new Blob([n],{type:e.type||`application/octet-stream`}),i=URL.createObjectURL(r);return{id:`out_${Date.now()}_${t}`,name:e.name,type:e.type,url:i,thumb:e.type.startsWith(`image/`)?i:null,sizeText:`${bt(n.byteLength)} · ${e.type.split(`/`)[1]?.toUpperCase()||`BIN`}`,bytes:n}});return{elapsedMs:i.elapsedMs,summary:i.summary,outputs:o}}finally{ce(null)}},[]);return(0,N.jsxs)(`div`,{style:{background:`var(--ants-outer)`},className:`h-screen w-screen flex flex-col overflow-hidden text-[var(--ants-text)]`,children:[(0,N.jsxs)(`nav`,{"aria-label":`Switch workspace sections`,className:`flex lg:hidden items-center px-3 pt-3 pb-2 gap-1.5 shrink-0`,children:[[{id:`ants`,label:`Ants`,icon:Te},{id:`chat`,label:`Chat`,icon:Pe},...x?[{id:`bundle`,label:`Bundle`,icon:ze}]:[]].map(({id:e,label:t,icon:n})=>(0,N.jsxs)(`button`,{type:`button`,onClick:()=>D(e),"aria-current":E===e?`page`:void 0,style:E===e?{background:`var(--ants-shell)`,borderColor:`var(--ants-border-strong)`}:{borderColor:`transparent`},className:`flex-1 py-1.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${E===e?`text-[var(--ants-text)]`:`text-[var(--ants-text-muted)]`}`,children:[(0,N.jsx)(n,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),(0,N.jsx)(`span`,{children:t})]},e)),(0,N.jsxs)(`button`,{type:`button`,onClick:M,"aria-label":x?`Download Ants standalone app (${k.length} selected)`:`Open Bundle builder and download Ants app`,className:`ants-cta-btn h-7 px-2.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer shrink-0`,children:[(0,N.jsx)(se,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}),x&&(0,N.jsxs)(`span`,{className:`font-mono tabular-nums`,children:[`(`,k.length,`)`]})]}),(0,N.jsx)(`button`,{type:`button`,onClick:()=>l(e=>e===`dark`?`light`:`dark`),"aria-label":c===`dark`?`Switch to Day mode (Minimal Light)`:`Switch to Night mode (Minimal Dark)`,style:{background:`var(--ants-shell)`,borderColor:`var(--ants-border)`,color:`var(--ants-text)`},className:`w-7 h-7 rounded-lg border flex items-center justify-center cursor-pointer shrink-0`,children:c===`dark`?(0,N.jsx)(Ie,{className:`w-3.5 h-3.5`,"aria-hidden":`true`}):(0,N.jsx)(it,{className:`w-3.5 h-3.5`,"aria-hidden":`true`})})]}),(0,N.jsx)(`div`,{className:`flex-1 min-h-0 px-3 pb-3 sm:px-6 sm:pb-6 lg:pt-6 flex`,children:(0,N.jsxs)(`main`,{style:{background:`var(--ants-shell)`,boxShadow:`var(--ants-shell-shadow)`,border:`var(--ants-shell-ring)`},className:`flex-1 flex min-h-0 rounded-2xl lg:rounded-3xl overflow-hidden`,children:[(0,N.jsxs)(`div`,{className:`flex-1 lg:w-2/3 min-w-0 min-h-0 flex-col ${E===`chat`?`hidden lg:flex`:`flex`}`,children:[(0,N.jsx)(Vt,{ants:ge,totalWorkersCount:_e,totalScoutsCount:ve,selectedAntId:_,runningAntId:O,highlightedAntIds:ye,bundleOpen:x,marqueeResetSeq:re,favoriteAntIds:o,activeCategory:m,displayMode:u,searchQuery:f,onSearchChange:p,onCategoryChange:g,onDisplayModeChange:d,onClearFilters:()=>{p(``),g(`all`)},onSelectAnt:A,onInspectAntCode:fe,onToggleFavorite:xe,onDragAntStart:ne,onDragAntEnd:()=>ne([]),className:E===`ants`?`flex`:`hidden lg:flex`}),x&&(0,N.jsx)(bn,{bundleAnts:k,isDraggingAnt:T.length>0,draggingAntCount:T.length,highlighted:C===`drop`,onDropAnts:j,onRemoveFromBundle:Se,onInspectAntCode:fe,onClearBundle:Ce,onCloseBundle:()=>{S(!1),w(null),E===`bundle`&&D(`ants`)},className:E===`bundle`?`flex`:`hidden lg:flex`})]}),(0,N.jsx)(Fn,{ants:t,favoriteAnts:he,workspaceFiles:ae,themeMode:c,bundleOpen:x,bundleCount:k.length,highlightDownload:C===`bundle-preview`,showBundleDropGuide:C===`drop`,externalAntTrigger:ee,externalAgentNotice:le,onHighlightAnts:b,onSelectAntFromChat:v,onAddFiles:De,onExecuteAnt:Oe,onToggleThemeMode:()=>l(e=>e===`dark`?`light`:`dark`),onDownloadAntsClick:M,onAdvanceBundleGuide:Ee,onDismissBundleGuide:()=>w(null),className:E===`chat`?`flex`:`hidden lg:flex`})]})}),(0,N.jsx)(yn,{step:C,bundleAnts:k,themeMode:c,onNext:Ee,onDismiss:()=>w(null),onDownloadNow:()=>void we()}),(0,N.jsx)(Et,{ant:be,onClose:()=>fe(null)})]})}(0,ft.createRoot)(document.getElementById(`root`)).render((0,N.jsx)(fr,{}));