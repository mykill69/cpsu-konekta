(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,37880,e=>{"use strict";let t,r,i;var o=e.i(71645);let s=e=>{let t,r=new Set,i=(e,i)=>{let o="function"==typeof e?e(t):e;if(!Object.is(o,t)){let e=t;t=(null!=i?i:"object"!=typeof o||null===o)?o:Object.assign({},t,o),r.forEach(r=>r(t,e))}},o=()=>t,s={setState:i,getState:o,getInitialState:()=>a,subscribe:e=>(r.add(e),()=>r.delete(e))},a=t=e(i,o,s);return s},a=e=>{let t=e?s(e):s,r=e=>(function(e,t=e=>e){let r=o.default.useSyncExternalStore(e.subscribe,o.default.useCallback(()=>t(e.getState()),[e,t]),o.default.useCallback(()=>t(e.getInitialState()),[e,t]));return o.default.useDebugValue(r),r})(t,e);return Object.assign(r,t),r},n=e=>t=>{try{let r=e(t);if(r instanceof Promise)return r;return{then:e=>n(e)(r),catch(e){return this}}}catch(e){return{then(e){return this},catch:t=>n(t)(e)}}},l={id:"1",email:"juan.delacruz@cpsu.edu.ph",name:"Juan Dela Cruz",department:"College of Engineering",role:"Student",avatar:"JD"},c=[{id:"student-portal",name:"Student Portal",description:"Enrollment, Grades, Schedule",icon:"📚",color:"#059669",url:"https://student.cpsu.edu.ph",hasAccess:!0,status:"connected"},{id:"library-system",name:"Library System",description:"Books, Journals, Reservations",icon:"📖",color:"#2563EB",url:"https://library.cpsu.edu.ph",hasAccess:!0,status:"connected"},{id:"lms",name:"Learning Management",description:"Courses, Assignments, Files",icon:"💻",color:"#7C3AED",url:"https://lms.cpsu.edu.ph",hasAccess:!0,status:"connected"},{id:"payment-hub",name:"Payment Hub",description:"Fees, Clearance, Receipts",icon:"💳",color:"#DC2626",url:"https://payment.cpsu.edu.ph",hasAccess:!0,status:"connected"},{id:"hr-portal",name:"HR Portal",description:"Employee Records, Payroll",icon:"👥",color:"#9CA3AF",url:"https://hr.cpsu.edu.ph",hasAccess:!1,status:"disconnected"},{id:"research-portal",name:"Research Portal",description:"Papers, Grants, Publications",icon:"🔬",color:"#D97706",url:"https://research.cpsu.edu.ph",hasAccess:!0,status:"connected"}],d=(t?a(t):a)((r=(e,t)=>({user:null,isAuthenticated:!1,isLoading:!1,systems:[],ssoToken:null,login:async(t,r)=>{e({isLoading:!0});try{if(await new Promise(e=>setTimeout(e,1500)),t.endsWith("@cpsu.edu.ph")&&"123456"===r)return e({user:l,isAuthenticated:!0,isLoading:!1,ssoToken:"mock-sso-token-123",systems:c}),!0;return e({isLoading:!1}),!1}catch(t){return e({isLoading:!1}),!1}},logout:()=>{e({user:null,isAuthenticated:!1,ssoToken:null,systems:[]}),window.location.href="/auth/login"},sendOTP:async e=>{try{return await new Promise(e=>setTimeout(e,1e3)),!0}catch(e){return!1}},checkAuth:async()=>{let{ssoToken:e}=t();return!!e},fetchSystems:async()=>{e({systems:c})}}),i={name:"cpsu-konekta-auth",partialize:e=>({user:e.user,isAuthenticated:e.isAuthenticated,ssoToken:e.ssoToken})},(e,t,o)=>{let s,a={storage:function(e){let t;try{t=e()}catch(e){return}return{getItem:e=>{var r;let i=e=>null===e?null:JSON.parse(e,void 0),o=null!=(r=t.getItem(e))?r:null;return o instanceof Promise?o.then(i):i(o)},setItem:(e,r)=>t.setItem(e,JSON.stringify(r,void 0)),removeItem:e=>t.removeItem(e)}}(()=>window.localStorage),partialize:e=>e,version:0,merge:(e,t)=>({...t,...e}),...i},l=!1,c=0,d=new Set,u=new Set,p=a.storage;if(!p)return r((...t)=>{console.warn(`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`),e(...t)},t,o);let m=()=>{let e=a.partialize({...t()});return p.setItem(a.name,{state:e,version:a.version})},f=o.setState;o.setState=(e,t)=>(f(e,t),m());let h=r((...t)=>(e(...t),m()),t,o);o.getInitialState=()=>h;let g=()=>{var r,i;if(!p)return;let o=++c;l=!1,d.forEach(e=>{var r;return e(null!=(r=t())?r:h)});let f=(null==(i=a.onRehydrateStorage)?void 0:i.call(a,null!=(r=t())?r:h))||void 0;return n(p.getItem.bind(p))(a.name).then(e=>{if(e)if("number"!=typeof e.version||e.version===a.version)return[!1,e.state];else{if(a.migrate){let t=a.migrate(e.state,e.version);return t instanceof Promise?t.then(e=>[!0,e]):[!0,t]}console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}return[!1,void 0]}).then(r=>{var i;if(o!==c)return;let[n,l]=r;if(e(s=a.merge(l,null!=(i=t())?i:h),!0),n)return m()}).then(()=>{o===c&&(null==f||f(t(),void 0),s=t(),l=!0,u.forEach(e=>e(s)))}).catch(e=>{o===c&&(null==f||f(void 0,e))})};return o.persist={setOptions:e=>{a={...a,...e},e.storage&&(p=e.storage)},clearStorage:()=>{null==p||p.removeItem(a.name)},getOptions:()=>a,rehydrate:()=>g(),hasHydrated:()=>l,onHydrate:e=>(d.add(e),()=>{d.delete(e)}),onFinishHydration:e=>(u.add(e),()=>{u.delete(e)})},a.skipHydration||g(),s||h}));e.s(["useAuthStore",0,d],37880)},75254,e=>{"use strict";var t=e.i(71645);let r=(...e)=>e.filter((e,t,r)=>!!e&&""!==e.trim()&&r.indexOf(e)===t).join(" ").trim();var i={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let o=(0,t.forwardRef)(({color:e="currentColor",size:o=24,strokeWidth:s=2,absoluteStrokeWidth:a,className:n="",children:l,iconNode:c,...d},u)=>(0,t.createElement)("svg",{ref:u,...i,width:o,height:o,stroke:e,strokeWidth:a?24*Number(s)/Number(o):s,className:r("lucide",n),...d},[...c.map(([e,r])=>(0,t.createElement)(e,r)),...Array.isArray(l)?l:[l]]));e.s(["default",0,(e,i)=>{let s=(0,t.forwardRef)(({className:s,...a},n)=>(0,t.createElement)(o,{ref:n,iconNode:i,className:r(`lucide-${e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,s),...a}));return s.displayName=`${e}`,s}],75254)},98919,e=>{"use strict";let t=(0,e.i(75254).default)("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);e.s(["Shield",0,t],98919)},66120,e=>{"use strict";let t,r;var i,o=e.i(43476),s=e.i(71645);let a={data:""},n=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,l=/\/\*[^]*?\*\/|  +/g,c=/\n+/g,d=(e,t)=>{let r="",i="",o="";for(let s in e){let a=e[s];"@"==s[0]?"i"==s[1]?r=s+" "+a+";":i+="f"==s[1]?d(a,s):s+"{"+d(a,"k"==s[1]?"":t)+"}":"object"==typeof a?i+=d(a,t?t.replace(/([^,])+/g,e=>s.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):s):null!=a&&(s="-"==s[1]?s:s.replace(/[A-Z]/g,"-$&").toLowerCase(),o+=d.p?d.p(s,a):s+":"+a+";")}return r+(t&&o?t+"{"+o+"}":o)+i},u={},p=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+p(e[r]);return t}return e};function m(e){let t,r,i=this||{},o=e.call?e(i.p):e;return((e,t,r,i,o)=>{var s;let a=p(e),m=u[a]||(u[a]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(a));if(!u[m]){let t=a!==e?e:(e=>{let t,r,i=[{}];for(;t=n.exec(e.replace(l,""));)t[4]?i.shift():t[3]?(r=t[3].replace(c," ").trim(),i.unshift(i[0][r]=i[0][r]||{})):i[0][t[1]]=t[2].replace(c," ").trim();return i[0]})(e);u[m]=d(o?{["@keyframes "+m]:t}:t,r?"":"."+m)}let f=r&&u.g;return r&&(u.g=u[m]),s=u[m],f?t.data=t.data.replace(f,s):-1===t.data.indexOf(s)&&(t.data=i?s+t.data:t.data+s),m})(o.unshift?o.raw?(t=[].slice.call(arguments,1),r=i.p,o.reduce((e,i,o)=>{let s=t[o];if(s&&s.call){let e=s(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;s=t?"."+t:e&&"object"==typeof e?e.props?"":d(e,""):!1===e?"":e}return e+i+(null==s?"":s)},"")):o.reduce((e,t)=>Object.assign(e,t&&t.call?t(i.p):t),{}):o,(e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||a})(i.target),i.g,i.o,i.k)}m.bind({g:1});let f,h,g,y=m.bind({k:1});function b(e,t){let r=this||{};return function(){let i=arguments;function o(s,a){let n=Object.assign({},s),l=n.className||o.className;r.p=Object.assign({theme:h&&h()},n),r.o=/go\d/.test(l),n.className=m.apply(r,i)+(l?" "+l:""),t&&(n.ref=a);let c=e;return e[0]&&(c=n.as||e,delete n.as),g&&c[0]&&g(n),f(c,n)}return t?t(o):o}}var v=(e,t)=>"function"==typeof e?e(t):e,x=(t=0,()=>(++t).toString()),w=()=>{if(void 0===r&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");r=!e||e.matches}return r},k="default",E=(e,t)=>{let{toastLimit:r}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,r)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:i}=t;return E(e,{type:+!!e.toasts.find(e=>e.id===i.id),toast:i});case 3:let{toastId:o}=t;return{...e,toasts:e.toasts.map(e=>e.id===o||void 0===o?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let s=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+s}))}}},S=[],C={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},j={},A=(e,t=k)=>{j[t]=E(j[t]||C,e),S.forEach(([e,r])=>{e===t&&r(j[t])})},P=e=>Object.keys(j).forEach(t=>A(e,t)),I=(e=k)=>t=>{A(t,e)},$={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},z=e=>(t,r)=>{let i,o=((e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(null==r?void 0:r.id)||x()}))(t,e,r);return I(o.toasterId||(i=o.id,Object.keys(j).find(e=>j[e].toasts.some(e=>e.id===i))))({type:2,toast:o}),o.id},O=(e,t)=>z("blank")(e,t);O.error=z("error"),O.success=z("success"),O.loading=z("loading"),O.custom=z("custom"),O.dismiss=(e,t)=>{let r={type:3,toastId:e};t?I(t)(r):P(r)},O.dismissAll=e=>O.dismiss(void 0,e),O.remove=(e,t)=>{let r={type:4,toastId:e};t?I(t)(r):P(r)},O.removeAll=e=>O.remove(void 0,e),O.promise=(e,t,r)=>{let i=O.loading(t.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let o=t.success?v(t.success,e):void 0;return o?O.success(o,{id:i,...r,...null==r?void 0:r.success}):O.dismiss(i),e}).catch(e=>{let o=t.error?v(t.error,e):void 0;o?O.error(o,{id:i,...r,...null==r?void 0:r.error}):O.dismiss(i)}),e};var R=1e3,T=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,L=y`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,D=y`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,N=b("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${T} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${L} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${D} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,F=y`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,M=b("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${F} 1s linear infinite;
`,H=y`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,B=y`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,U=b("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${H} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${B} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,_=b("div")`
  position: absolute;
`,J=b("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,W=y`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,G=b("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${W} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,K=({toast:e})=>{let{icon:t,type:r,iconTheme:i}=e;return void 0!==t?"string"==typeof t?s.createElement(G,null,t):t:"blank"===r?null:s.createElement(J,null,s.createElement(M,{...i}),"loading"!==r&&s.createElement(_,null,"error"===r?s.createElement(N,{...i}):s.createElement(U,{...i})))},V=b("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Y=b("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,X=s.memo(({toast:e,position:t,style:r,children:i})=>{let o=e.height?((e,t)=>{let r=e.includes("top")?1:-1,[i,o]=w()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*r}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*r}%,-1px) scale(.6); opacity:0;}
`];return{animation:t?`${y(i)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${y(o)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(e.position||t||"top-center",e.visible):{opacity:0},a=s.createElement(K,{toast:e}),n=s.createElement(Y,{...e.ariaProps},v(e.message,e));return s.createElement(V,{className:e.className,style:{...o,...r,...e.style}},"function"==typeof i?i({icon:a,message:n}):s.createElement(s.Fragment,null,a,n))});i=s.createElement,d.p=void 0,f=i,h=void 0,g=void 0;var Z=({id:e,className:t,style:r,onHeightUpdate:i,children:o})=>{let a=s.useCallback(t=>{if(t){let r=()=>{i(e,t.getBoundingClientRect().height)};r(),new MutationObserver(r).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,i]);return s.createElement("div",{ref:a,className:t,style:r},o)},q=m`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Q=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:i,children:o,toasterId:a,containerStyle:n,containerClassName:l})=>{let{toasts:c,handlers:d}=((e,t="default")=>{let{toasts:r,pausedAt:i}=((e={},t=k)=>{let[r,i]=(0,s.useState)(j[t]||C),o=(0,s.useRef)(j[t]);(0,s.useEffect)(()=>(o.current!==j[t]&&i(j[t]),S.push([t,i]),()=>{let e=S.findIndex(([e])=>e===t);e>-1&&S.splice(e,1)}),[t]);let a=r.toasts.map(t=>{var r,i,o;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(r=e[t.type])?void 0:r.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(i=e[t.type])?void 0:i.duration)||(null==e?void 0:e.duration)||$[t.type],style:{...e.style,...null==(o=e[t.type])?void 0:o.style,...t.style}}});return{...r,toasts:a}})(e,t),o=(0,s.useRef)(new Map).current,a=(0,s.useCallback)((e,t=R)=>{if(o.has(e))return;let r=setTimeout(()=>{o.delete(e),n({type:4,toastId:e})},t);o.set(e,r)},[]);(0,s.useEffect)(()=>{if(i)return;let e=Date.now(),o=r.map(r=>{if(r.duration===1/0)return;let i=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(i<0){r.visible&&O.dismiss(r.id);return}return setTimeout(()=>O.dismiss(r.id,t),i)});return()=>{o.forEach(e=>e&&clearTimeout(e))}},[r,i,t]);let n=(0,s.useCallback)(I(t),[t]),l=(0,s.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),c=(0,s.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),d=(0,s.useCallback)(()=>{i&&n({type:6,time:Date.now()})},[i,n]),u=(0,s.useCallback)((e,t)=>{let{reverseOrder:i=!1,gutter:o=8,defaultPosition:s}=t||{},a=r.filter(t=>(t.position||s)===(e.position||s)&&t.height),n=a.findIndex(t=>t.id===e.id),l=a.filter((e,t)=>t<n&&e.visible).length;return a.filter(e=>e.visible).slice(...i?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+o,0)},[r]);return(0,s.useEffect)(()=>{r.forEach(e=>{if(e.dismissed)a(e.id,e.removeDelay);else{let t=o.get(e.id);t&&(clearTimeout(t),o.delete(e.id))}})},[r,a]),{toasts:r,handlers:{updateHeight:c,startPause:l,endPause:d,calculateOffset:u}}})(r,a);return s.createElement("div",{"data-rht-toaster":a||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:l,onMouseEnter:d.startPause,onMouseLeave:d.endPause},c.map(r=>{let a,n,l=r.position||t,c=d.calculateOffset(r,{reverseOrder:e,gutter:i,defaultPosition:t}),u=(a=l.includes("top"),n=l.includes("center")?{justifyContent:"center"}:l.includes("right")?{justifyContent:"flex-end"}:{},{left:0,right:0,display:"flex",position:"absolute",transition:w()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${c*(a?1:-1)}px)`,...a?{top:0}:{bottom:0},...n});return s.createElement(Z,{id:r.id,key:r.id,onHeightUpdate:d.updateHeight,className:r.visible?q:"",style:u},"custom"===r.type?v(r.message,r):o?o(r):s.createElement(X,{toast:r,position:l}))}))},ee=e.i(37880);let et=(0,s.createContext)({isAuthenticated:!1,isLoading:!0,user:null});function er({children:e}){let[t,r]=(0,s.useState)(!0),{isAuthenticated:i,user:a,checkAuth:n}=(0,ee.useAuthStore)();return(0,s.useEffect)(()=>{(async()=>{try{let e=localStorage.getItem("cpsu-konekta-auth");if(e){let t=JSON.parse(e);if(t.state?.isAuthenticated)return void r(!1)}await n()}catch(e){console.error("Auth initialization error:",e)}finally{r(!1)}})()},[n]),(0,o.jsx)(et.Provider,{value:{isAuthenticated:i,isLoading:t,user:a},children:e})}var ei=e.i(46932);e.i(47167);var eo=e.i(31178),es=e.i(47414),ea=e.i(74008),en=e.i(21476),el=e.i(72846),ec=s,ed=e.i(37806);function eu(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}class ep extends ec.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if((0,el.isHTMLElement)(t)&&e.isPresent&&!this.props.isPresent&&!1!==this.props.pop){let e=t.offsetParent,r=(0,el.isHTMLElement)(e)&&e.offsetWidth||0,i=(0,el.isHTMLElement)(e)&&e.offsetHeight||0,o=getComputedStyle(t),s=this.props.sizeRef.current;s.height=parseFloat(o.height),s.width=parseFloat(o.width),s.top=t.offsetTop,s.left=t.offsetLeft,s.right=r-s.width-s.left,s.bottom=i-s.height-s.top}return null}componentDidUpdate(){}render(){return this.props.children}}function em({children:e,isPresent:t,anchorX:r,anchorY:i,root:a,pop:n}){let l=(0,ec.useId)(),c=(0,ec.useRef)(null),d=(0,ec.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:u}=(0,ec.useContext)(ed.MotionConfigContext),p=function(...e){return s.useCallback(function(...e){return t=>{let r=!1,i=e.map(e=>{let i=eu(e,t);return r||"function"!=typeof i||(r=!0),i});if(r)return()=>{for(let t=0;t<i.length;t++){let r=i[t];"function"==typeof r?r():eu(e[t],null)}}}}(...e),e)}(c,e.props?.ref??e?.ref);return(0,ec.useInsertionEffect)(()=>{let{width:e,height:o,top:s,left:p,right:m,bottom:f}=d.current;if(t||!1===n||!c.current||!e||!o)return;let h="left"===r?`left: ${p}`:`right: ${m}`,g="bottom"===i?`bottom: ${f}`:`top: ${s}`;c.current.dataset.motionPopId=l;let y=document.createElement("style");u&&(y.nonce=u);let b=a??document.head;return b.appendChild(y),y.sheet&&y.sheet.insertRule(`
          [data-motion-pop-id="${l}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${o}px !important;
            ${h}px !important;
            ${g}px !important;
          }
        `),()=>{c.current?.removeAttribute("data-motion-pop-id"),b.contains(y)&&b.removeChild(y)}},[t]),(0,o.jsx)(ep,{isPresent:t,childRef:c,sizeRef:d,pop:n,children:!1===n?e:ec.cloneElement(e,{ref:p})})}let ef=({children:e,initial:t,isPresent:r,onExitComplete:i,custom:a,presenceAffectsLayout:n,mode:l,anchorX:c,anchorY:d,root:u})=>{let p=(0,es.useConstant)(eh),m=(0,s.useId)(),f=!0,h=(0,s.useMemo)(()=>(f=!1,{id:m,initial:t,isPresent:r,custom:a,onExitComplete:e=>{for(let t of(p.set(e,!0),p.values()))if(!t)return;i&&i()},register:e=>(p.set(e,!1),()=>p.delete(e))}),[r,p,i]);return n&&f&&(h={...h}),(0,s.useMemo)(()=>{p.forEach((e,t)=>p.set(t,!1))},[r]),s.useEffect(()=>{r||p.size||!i||i()},[r]),e=(0,o.jsx)(em,{pop:"popLayout"===l,isPresent:r,anchorX:c,anchorY:d,root:u,children:e}),(0,o.jsx)(en.PresenceContext.Provider,{value:h,children:e})};function eh(){return new Map}var eg=e.i(64978);let ey=e=>e.key||"";function eb(e){let t=[];return s.Children.forEach(e,e=>{(0,s.isValidElement)(e)&&t.push(e)}),t}let ev=({children:e,custom:t,initial:r=!0,onExitComplete:i,presenceAffectsLayout:a=!0,mode:n="sync",propagate:l=!1,anchorX:c="left",anchorY:d="top",root:u})=>{let[p,m]=(0,eg.usePresence)(l),f=(0,s.useMemo)(()=>eb(e),[e]),h=l&&!p?[]:f.map(ey),g=(0,s.useRef)(!0),y=(0,s.useRef)(f),b=(0,es.useConstant)(()=>new Map),v=(0,s.useRef)(new Set),[x,w]=(0,s.useState)(f),[k,E]=(0,s.useState)(f);(0,ea.useIsomorphicLayoutEffect)(()=>{g.current=!1,y.current=f;for(let e=0;e<k.length;e++){let t=ey(k[e]);h.includes(t)?(b.delete(t),v.current.delete(t)):!0!==b.get(t)&&b.set(t,!1)}},[k,h.length,h.join("-")]);let S=[];if(f!==x){let e=[...f];for(let t=0;t<k.length;t++){let r=k[t],i=ey(r);h.includes(i)||(e.splice(t,0,r),S.push(r))}return"wait"===n&&S.length&&(e=S),E(eb(e)),w(f),null}let{forceRender:C}=(0,s.useContext)(eo.LayoutGroupContext);return(0,o.jsx)(o.Fragment,{children:k.map(e=>{let s=ey(e),x=(!l||!!p)&&(f===k||h.includes(s));return(0,o.jsx)(ef,{isPresent:x,initial:(!g.current||!!r)&&void 0,custom:t,presenceAffectsLayout:a,mode:n,root:u,onExitComplete:x?void 0:()=>{if(v.current.has(s)||!b.has(s))return;v.current.add(s),b.set(s,!0);let e=!0;b.forEach(t=>{t||(e=!1)}),e&&(C?.(),E(y.current),l&&m?.(),i&&i())},anchorX:c,anchorY:d,children:e},s)})})};var ex=e.i(98919);function ew(){let[e,t]=(0,s.useState)(!0);return(0,s.useEffect)(()=>{let e=setTimeout(()=>{t(!1)},2500);return()=>clearTimeout(e)},[]),(0,o.jsx)(ev,{children:e&&(0,o.jsxs)(ei.motion.div,{initial:{opacity:1},exit:{opacity:0},transition:{duration:.5},style:{position:"fixed",top:0,left:0,right:0,bottom:0,zIndex:9999,background:"linear-gradient(135deg, #800000, #660000, #4a0000)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",overflow:"hidden"},children:[(0,o.jsx)("div",{style:{position:"absolute",top:"20%",left:"20%",width:300,height:300,background:"rgba(255, 215, 0, 0.05)",borderRadius:"50%",filter:"blur(40px)"}}),(0,o.jsx)("div",{style:{position:"absolute",bottom:"20%",right:"20%",width:250,height:250,background:"rgba(255, 215, 0, 0.05)",borderRadius:"50%",filter:"blur(40px)"}}),(0,o.jsx)(ei.motion.div,{initial:{scale:0,rotate:-180},animate:{scale:1,rotate:0},transition:{type:"spring",stiffness:200,damping:20,duration:.8},style:{marginBottom:32},children:(0,o.jsx)("div",{style:{width:120,height:120,background:"#FFD700",borderRadius:30,display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 20px 60px rgba(255, 215, 0, 0.4)"},children:(0,o.jsx)(ex.Shield,{size:60,color:"#800000"})})}),(0,o.jsxs)(ei.motion.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.5,duration:.5},style:{textAlign:"center"},children:[(0,o.jsxs)("h1",{style:{fontSize:40,fontWeight:800,color:"white",marginBottom:8,letterSpacing:-1},children:["CPSU ",(0,o.jsx)("span",{style:{color:"#FFD700"},children:"KonekTa"})]}),(0,o.jsx)("p",{style:{color:"rgba(255, 215, 0, 0.7)",fontSize:16,fontWeight:400},children:"One Login. All Systems."})]}),(0,o.jsx)(ei.motion.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:1},style:{display:"flex",gap:8,marginTop:48},children:[0,1,2].map(e=>(0,o.jsx)(ei.motion.div,{animate:{y:[0,-10,0]},transition:{duration:.6,repeat:1/0,delay:.2*e},style:{width:10,height:10,borderRadius:"50%",background:"#FFD700"}},e))}),(0,o.jsx)(ei.motion.p,{initial:{opacity:0},animate:{opacity:1},transition:{delay:1.5},style:{position:"absolute",bottom:40,color:"rgba(255, 255, 255, 0.4)",fontSize:12},children:"Centralized Authentication System"})]})})}function ek({children:e}){let[t,r]=(0,s.useState)(!0),[i,a]=(0,s.useState)(!1);return((0,s.useEffect)(()=>{a(!0);let e=setTimeout(()=>{r(!1)},2500);return()=>clearTimeout(e)},[]),i)?(0,o.jsxs)(er,{children:[t&&(0,o.jsx)(ew,{}),(0,o.jsx)(Q,{position:"top-center",reverseOrder:!1,gutter:8,toastOptions:{duration:3e3,style:{background:"#800000",color:"#fff",borderRadius:"12px",padding:"12px 24px",fontSize:"14px",boxShadow:"0 4px 12px rgba(128, 0, 0, 0.3)"}}}),(0,o.jsx)("div",{style:{opacity:+!t,transition:"opacity 0.3s ease"},children:e})]}):(0,o.jsx)("div",{style:{position:"fixed",inset:0,background:"#800000",zIndex:9999}})}e.s(["Providers",0,ek,"default",0,ek],66120)}]);