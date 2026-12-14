(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,37880,e=>{"use strict";let t,r,i;var s=e.i(71645);let o=e=>{let t,r=new Set,i=(e,i)=>{let s="function"==typeof e?e(t):e;if(!Object.is(s,t)){let e=t;t=(null!=i?i:"object"!=typeof s||null===s)?s:Object.assign({},t,s),r.forEach(r=>r(t,e))}},s=()=>t,o={setState:i,getState:s,getInitialState:()=>a,subscribe:e=>(r.add(e),()=>r.delete(e))},a=t=e(i,s,o);return o},a=e=>{let t=e?o(e):o,r=e=>(function(e,t=e=>e){let r=s.default.useSyncExternalStore(e.subscribe,s.default.useCallback(()=>t(e.getState()),[e,t]),s.default.useCallback(()=>t(e.getInitialState()),[e,t]));return s.default.useDebugValue(r),r})(t,e);return Object.assign(r,t),r},n=e=>t=>{try{let r=e(t);if(r instanceof Promise)return r;return{then:e=>n(e)(r),catch(e){return this}}}catch(e){return{then(e){return this},catch:t=>n(t)(e)}}},l={id:"1",email:"michaelbalivia@cpsu.edu.ph",name:"Michael Balivia",department:"MIS Office",role:"Staff",avatar:"MB"},c=[{id:"student-portal",name:"Student Portal",description:"Enrollment, Grades, Schedule",icon:"📚",color:"#059669",url:"https://student.cpsu.edu.ph",hasAccess:!0,status:"connected"},{id:"library-system",name:"Library System",description:"Books, Journals, Reservations",icon:"📖",color:"#2563EB",url:"https://library.cpsu.edu.ph",hasAccess:!0,status:"connected"},{id:"lms",name:"Learning Management",description:"Courses, Assignments, Files",icon:"💻",color:"#7C3AED",url:"https://lms.cpsu.edu.ph",hasAccess:!0,status:"connected"},{id:"payment-hub",name:"Payment Hub",description:"Fees, Clearance, Receipts",icon:"💳",color:"#DC2626",url:"https://payment.cpsu.edu.ph",hasAccess:!0,status:"connected"},{id:"hr-portal",name:"HR Portal",description:"Employee Records, Payroll",icon:"👥",color:"#9CA3AF",url:"https://hr.cpsu.edu.ph",hasAccess:!1,status:"disconnected"},{id:"research-portal",name:"Research Portal",description:"Papers, Grants, Publications",icon:"🔬",color:"#D97706",url:"https://research.cpsu.edu.ph",hasAccess:!0,status:"connected"}],u=(t?a(t):a)((r=(e,t)=>({user:null,isAuthenticated:!1,isLoading:!1,systems:[],ssoToken:null,login:async(t,r)=>{e({isLoading:!0});try{if(await new Promise(e=>setTimeout(e,1500)),t.endsWith("@cpsu.edu.ph")&&"123456"===r)return e({user:l,isAuthenticated:!0,isLoading:!1,ssoToken:"mock-sso-token-123",systems:c}),!0;return e({isLoading:!1}),!1}catch(t){return e({isLoading:!1}),!1}},logout:()=>{e({user:null,isAuthenticated:!1,ssoToken:null,systems:[]}),window.location.href="/auth/login"},sendOTP:async e=>{try{return await new Promise(e=>setTimeout(e,1e3)),!0}catch(e){return!1}},checkAuth:async()=>{let{ssoToken:e}=t();return!!e},fetchSystems:async()=>{e({systems:c})}}),i={name:"cpsu-konekta-auth",partialize:e=>({user:e.user,isAuthenticated:e.isAuthenticated,ssoToken:e.ssoToken})},(e,t,s)=>{let o,a={storage:function(e){let t;try{t=e()}catch(e){return}return{getItem:e=>{var r;let i=e=>null===e?null:JSON.parse(e,void 0),s=null!=(r=t.getItem(e))?r:null;return s instanceof Promise?s.then(i):i(s)},setItem:(e,r)=>t.setItem(e,JSON.stringify(r,void 0)),removeItem:e=>t.removeItem(e)}}(()=>window.localStorage),partialize:e=>e,version:0,merge:(e,t)=>({...t,...e}),...i},l=!1,c=0,u=new Set,d=new Set,p=a.storage;if(!p)return r((...t)=>{console.warn(`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`),e(...t)},t,s);let m=()=>{let e=a.partialize({...t()});return p.setItem(a.name,{state:e,version:a.version})},f=s.setState;s.setState=(e,t)=>(f(e,t),m());let h=r((...t)=>(e(...t),m()),t,s);s.getInitialState=()=>h;let y=()=>{var r,i;if(!p)return;let s=++c;l=!1,u.forEach(e=>{var r;return e(null!=(r=t())?r:h)});let f=(null==(i=a.onRehydrateStorage)?void 0:i.call(a,null!=(r=t())?r:h))||void 0;return n(p.getItem.bind(p))(a.name).then(e=>{if(e)if("number"!=typeof e.version||e.version===a.version)return[!1,e.state];else{if(a.migrate){let t=a.migrate(e.state,e.version);return t instanceof Promise?t.then(e=>[!0,e]):[!0,t]}console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}return[!1,void 0]}).then(r=>{var i;if(s!==c)return;let[n,l]=r;if(e(o=a.merge(l,null!=(i=t())?i:h),!0),n)return m()}).then(()=>{s===c&&(null==f||f(t(),void 0),o=t(),l=!0,d.forEach(e=>e(o)))}).catch(e=>{s===c&&(null==f||f(void 0,e))})};return s.persist={setOptions:e=>{a={...a,...e},e.storage&&(p=e.storage)},clearStorage:()=>{null==p||p.removeItem(a.name)},getOptions:()=>a,rehydrate:()=>y(),hasHydrated:()=>l,onHydrate:e=>(u.add(e),()=>{u.delete(e)}),onFinishHydration:e=>(d.add(e),()=>{d.delete(e)})},a.skipHydration||y(),o||h}));e.s(["useAuthStore",0,u],37880)},66120,e=>{"use strict";let t,r;var i,s=e.i(43476),o=e.i(71645);let a={data:""},n=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,l=/\/\*[^]*?\*\/|  +/g,c=/\n+/g,u=(e,t)=>{let r="",i="",s="";for(let o in e){let a=e[o];"@"==o[0]?"i"==o[1]?r=o+" "+a+";":i+="f"==o[1]?u(a,o):o+"{"+u(a,"k"==o[1]?"":t)+"}":"object"==typeof a?i+=u(a,t?t.replace(/([^,])+/g,e=>o.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):o):null!=a&&(o="-"==o[1]?o:o.replace(/[A-Z]/g,"-$&").toLowerCase(),s+=u.p?u.p(o,a):o+":"+a+";")}return r+(t&&s?t+"{"+s+"}":s)+i},d={},p=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+p(e[r]);return t}return e};function m(e){let t,r,i=this||{},s=e.call?e(i.p):e;return((e,t,r,i,s)=>{var o;let a=p(e),m=d[a]||(d[a]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(a));if(!d[m]){let t=a!==e?e:(e=>{let t,r,i=[{}];for(;t=n.exec(e.replace(l,""));)t[4]?i.shift():t[3]?(r=t[3].replace(c," ").trim(),i.unshift(i[0][r]=i[0][r]||{})):i[0][t[1]]=t[2].replace(c," ").trim();return i[0]})(e);d[m]=u(s?{["@keyframes "+m]:t}:t,r?"":"."+m)}let f=r&&d.g;return r&&(d.g=d[m]),o=d[m],f?t.data=t.data.replace(f,o):-1===t.data.indexOf(o)&&(t.data=i?o+t.data:t.data+o),m})(s.unshift?s.raw?(t=[].slice.call(arguments,1),r=i.p,s.reduce((e,i,s)=>{let o=t[s];if(o&&o.call){let e=o(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;o=t?"."+t:e&&"object"==typeof e?e.props?"":u(e,""):!1===e?"":e}return e+i+(null==o?"":o)},"")):s.reduce((e,t)=>Object.assign(e,t&&t.call?t(i.p):t),{}):s,(e=>{if("object"==typeof window){let t=(e?e.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return t.nonce=window.__nonce__,t.parentNode||(e||document.head).appendChild(t),t.firstChild}return e||a})(i.target),i.g,i.o,i.k)}m.bind({g:1});let f,h,y,g=m.bind({k:1});function b(e,t){let r=this||{};return function(){let i=arguments;function s(o,a){let n=Object.assign({},o),l=n.className||s.className;r.p=Object.assign({theme:h&&h()},n),r.o=/go\d/.test(l),n.className=m.apply(r,i)+(l?" "+l:""),t&&(n.ref=a);let c=e;return e[0]&&(c=n.as||e,delete n.as),y&&c[0]&&y(n),f(c,n)}return t?t(s):s}}var v=(e,t)=>"function"==typeof e?e(t):e,x=(t=0,()=>(++t).toString()),w=()=>{if(void 0===r&&"u">typeof window){let e=matchMedia("(prefers-reduced-motion: reduce)");r=!e||e.matches}return r},S="default",E=(e,t)=>{let{toastLimit:r}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,r)};case 1:return{...e,toasts:e.toasts.map(e=>e.id===t.toast.id?{...e,...t.toast}:e)};case 2:let{toast:i}=t;return E(e,{type:+!!e.toasts.find(e=>e.id===i.id),toast:i});case 3:let{toastId:s}=t;return{...e,toasts:e.toasts.map(e=>e.id===s||void 0===s?{...e,dismissed:!0,visible:!1}:e)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(e=>e.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let o=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(e=>({...e,pauseDuration:e.pauseDuration+o}))}}},k=[],C={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},j={},A=(e,t=S)=>{j[t]=E(j[t]||C,e),k.forEach(([e,r])=>{e===t&&r(j[t])})},P=e=>Object.keys(j).forEach(t=>A(e,t)),I=(e=S)=>t=>{A(t,e)},O={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},$=e=>(t,r)=>{let i,s=((e,t="blank",r)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...r,id:(null==r?void 0:r.id)||x()}))(t,e,r);return I(s.toasterId||(i=s.id,Object.keys(j).find(e=>j[e].toasts.some(e=>e.id===i))))({type:2,toast:s}),s.id},T=(e,t)=>$("blank")(e,t);T.error=$("error"),T.success=$("success"),T.loading=$("loading"),T.custom=$("custom"),T.dismiss=(e,t)=>{let r={type:3,toastId:e};t?I(t)(r):P(r)},T.dismissAll=e=>T.dismiss(void 0,e),T.remove=(e,t)=>{let r={type:4,toastId:e};t?I(t)(r):P(r)},T.removeAll=e=>T.remove(void 0,e),T.promise=(e,t,r)=>{let i=T.loading(t.loading,{...r,...null==r?void 0:r.loading});return"function"==typeof e&&(e=e()),e.then(e=>{let s=t.success?v(t.success,e):void 0;return s?T.success(s,{id:i,...r,...null==r?void 0:r.success}):T.dismiss(i),e}).catch(e=>{let s=t.error?v(t.error,e):void 0;s?T.error(s,{id:i,...r,...null==r?void 0:r.error}):T.dismiss(i)}),e};var L=1e3,R=g`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,z=g`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,D=g`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,M=b("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${R} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${z} 0.15s ease-out forwards;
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
`,N=g`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,H=b("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${N} 1s linear infinite;
`,F=g`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,U=g`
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
}`,B=b("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${F} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${U} 0.2s ease-out forwards;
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
`,G=b("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,J=g`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,K=b("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${J} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,Y=({toast:e})=>{let{icon:t,type:r,iconTheme:i}=e;return void 0!==t?"string"==typeof t?o.createElement(K,null,t):t:"blank"===r?null:o.createElement(G,null,o.createElement(H,{...i}),"loading"!==r&&o.createElement(_,null,"error"===r?o.createElement(M,{...i}):o.createElement(B,{...i})))},V=b("div")`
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
`,W=b("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,X=o.memo(({toast:e,position:t,style:r,children:i})=>{let s=e.height?((e,t)=>{let r=e.includes("top")?1:-1,[i,s]=w()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[`
0% {transform: translate3d(0,${-200*r}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${-150*r}%,-1px) scale(.6); opacity:0;}
`];return{animation:t?`${g(i)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${g(s)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(e.position||t||"top-center",e.visible):{opacity:0},a=o.createElement(Y,{toast:e}),n=o.createElement(W,{...e.ariaProps},v(e.message,e));return o.createElement(V,{className:e.className,style:{...s,...r,...e.style}},"function"==typeof i?i({icon:a,message:n}):o.createElement(o.Fragment,null,a,n))});i=o.createElement,u.p=void 0,f=i,h=void 0,y=void 0;var q=({id:e,className:t,style:r,onHeightUpdate:i,children:s})=>{let a=o.useCallback(t=>{if(t){let r=()=>{i(e,t.getBoundingClientRect().height)};r(),new MutationObserver(r).observe(t,{subtree:!0,childList:!0,characterData:!0})}},[e,i]);return o.createElement("div",{ref:a,className:t,style:r},s)},Z=m`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Q=({reverseOrder:e,position:t="top-center",toastOptions:r,gutter:i,children:s,toasterId:a,containerStyle:n,containerClassName:l})=>{let{toasts:c,handlers:u}=((e,t="default")=>{let{toasts:r,pausedAt:i}=((e={},t=S)=>{let[r,i]=(0,o.useState)(j[t]||C),s=(0,o.useRef)(j[t]);(0,o.useEffect)(()=>(s.current!==j[t]&&i(j[t]),k.push([t,i]),()=>{let e=k.findIndex(([e])=>e===t);e>-1&&k.splice(e,1)}),[t]);let a=r.toasts.map(t=>{var r,i,s;return{...e,...e[t.type],...t,removeDelay:t.removeDelay||(null==(r=e[t.type])?void 0:r.removeDelay)||(null==e?void 0:e.removeDelay),duration:t.duration||(null==(i=e[t.type])?void 0:i.duration)||(null==e?void 0:e.duration)||O[t.type],style:{...e.style,...null==(s=e[t.type])?void 0:s.style,...t.style}}});return{...r,toasts:a}})(e,t),s=(0,o.useRef)(new Map).current,a=(0,o.useCallback)((e,t=L)=>{if(s.has(e))return;let r=setTimeout(()=>{s.delete(e),n({type:4,toastId:e})},t);s.set(e,r)},[]);(0,o.useEffect)(()=>{if(i)return;let e=Date.now(),s=r.map(r=>{if(r.duration===1/0)return;let i=(r.duration||0)+r.pauseDuration-(e-r.createdAt);if(i<0){r.visible&&T.dismiss(r.id);return}return setTimeout(()=>T.dismiss(r.id,t),i)});return()=>{s.forEach(e=>e&&clearTimeout(e))}},[r,i,t]);let n=(0,o.useCallback)(I(t),[t]),l=(0,o.useCallback)(()=>{n({type:5,time:Date.now()})},[n]),c=(0,o.useCallback)((e,t)=>{n({type:1,toast:{id:e,height:t}})},[n]),u=(0,o.useCallback)(()=>{i&&n({type:6,time:Date.now()})},[i,n]),d=(0,o.useCallback)((e,t)=>{let{reverseOrder:i=!1,gutter:s=8,defaultPosition:o}=t||{},a=r.filter(t=>(t.position||o)===(e.position||o)&&t.height),n=a.findIndex(t=>t.id===e.id),l=a.filter((e,t)=>t<n&&e.visible).length;return a.filter(e=>e.visible).slice(...i?[l+1]:[0,l]).reduce((e,t)=>e+(t.height||0)+s,0)},[r]);return(0,o.useEffect)(()=>{r.forEach(e=>{if(e.dismissed)a(e.id,e.removeDelay);else{let t=s.get(e.id);t&&(clearTimeout(t),s.delete(e.id))}})},[r,a]),{toasts:r,handlers:{updateHeight:c,startPause:l,endPause:u,calculateOffset:d}}})(r,a);return o.createElement("div",{"data-rht-toaster":a||"",style:{position:"fixed",zIndex:9999,top:16,left:16,right:16,bottom:16,pointerEvents:"none",...n},className:l,onMouseEnter:u.startPause,onMouseLeave:u.endPause},c.map(r=>{let a,n,l=r.position||t,c=u.calculateOffset(r,{reverseOrder:e,gutter:i,defaultPosition:t}),d=(a=l.includes("top"),n=l.includes("center")?{justifyContent:"center"}:l.includes("right")?{justifyContent:"flex-end"}:{},{left:0,right:0,display:"flex",position:"absolute",transition:w()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${c*(a?1:-1)}px)`,...a?{top:0}:{bottom:0},...n});return o.createElement(q,{id:r.id,key:r.id,onHeightUpdate:u.updateHeight,className:r.visible?Z:"",style:d},"custom"===r.type?v(r.message,r):s?s(r):o.createElement(X,{toast:r,position:l}))}))},ee=e.i(37880);let et=(0,o.createContext)({isAuthenticated:!1,isLoading:!0,user:null});function er({children:e}){let[t,r]=(0,o.useState)(!0),{isAuthenticated:i,user:a,checkAuth:n}=(0,ee.useAuthStore)();return(0,o.useEffect)(()=>{(async()=>{try{let e=localStorage.getItem("cpsu-konekta-auth");if(e){let t=JSON.parse(e);if(t.state?.isAuthenticated)return void r(!1)}await n()}catch(e){console.error("Auth initialization error:",e)}finally{r(!1)}})()},[n]),(0,s.jsx)(et.Provider,{value:{isAuthenticated:i,isLoading:t,user:a},children:e})}var ei=e.i(46932);e.i(47167);var es=e.i(31178),eo=e.i(47414),ea=e.i(74008),en=e.i(21476),el=e.i(72846),ec=o,eu=e.i(37806);function ed(e,t){if("function"==typeof e)return e(t);null!=e&&(e.current=t)}class ep extends ec.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if((0,el.isHTMLElement)(t)&&e.isPresent&&!this.props.isPresent&&!1!==this.props.pop){let e=t.offsetParent,r=(0,el.isHTMLElement)(e)&&e.offsetWidth||0,i=(0,el.isHTMLElement)(e)&&e.offsetHeight||0,s=getComputedStyle(t),o=this.props.sizeRef.current;o.height=parseFloat(s.height),o.width=parseFloat(s.width),o.top=t.offsetTop,o.left=t.offsetLeft,o.right=r-o.width-o.left,o.bottom=i-o.height-o.top}return null}componentDidUpdate(){}render(){return this.props.children}}function em({children:e,isPresent:t,anchorX:r,anchorY:i,root:a,pop:n}){let l=(0,ec.useId)(),c=(0,ec.useRef)(null),u=(0,ec.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0}),{nonce:d}=(0,ec.useContext)(eu.MotionConfigContext),p=function(...e){return o.useCallback(function(...e){return t=>{let r=!1,i=e.map(e=>{let i=ed(e,t);return r||"function"!=typeof i||(r=!0),i});if(r)return()=>{for(let t=0;t<i.length;t++){let r=i[t];"function"==typeof r?r():ed(e[t],null)}}}}(...e),e)}(c,e.props?.ref??e?.ref);return(0,ec.useInsertionEffect)(()=>{let{width:e,height:s,top:o,left:p,right:m,bottom:f}=u.current;if(t||!1===n||!c.current||!e||!s)return;let h="left"===r?`left: ${p}`:`right: ${m}`,y="bottom"===i?`bottom: ${f}`:`top: ${o}`;c.current.dataset.motionPopId=l;let g=document.createElement("style");d&&(g.nonce=d);let b=a??document.head;return b.appendChild(g),g.sheet&&g.sheet.insertRule(`
          [data-motion-pop-id="${l}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${s}px !important;
            ${h}px !important;
            ${y}px !important;
          }
        `),()=>{c.current?.removeAttribute("data-motion-pop-id"),b.contains(g)&&b.removeChild(g)}},[t]),(0,s.jsx)(ep,{isPresent:t,childRef:c,sizeRef:u,pop:n,children:!1===n?e:ec.cloneElement(e,{ref:p})})}let ef=({children:e,initial:t,isPresent:r,onExitComplete:i,custom:a,presenceAffectsLayout:n,mode:l,anchorX:c,anchorY:u,root:d})=>{let p=(0,eo.useConstant)(eh),m=(0,o.useId)(),f=!0,h=(0,o.useMemo)(()=>(f=!1,{id:m,initial:t,isPresent:r,custom:a,onExitComplete:e=>{for(let t of(p.set(e,!0),p.values()))if(!t)return;i&&i()},register:e=>(p.set(e,!1),()=>p.delete(e))}),[r,p,i]);return n&&f&&(h={...h}),(0,o.useMemo)(()=>{p.forEach((e,t)=>p.set(t,!1))},[r]),o.useEffect(()=>{r||p.size||!i||i()},[r]),e=(0,s.jsx)(em,{pop:"popLayout"===l,isPresent:r,anchorX:c,anchorY:u,root:d,children:e}),(0,s.jsx)(en.PresenceContext.Provider,{value:h,children:e})};function eh(){return new Map}var ey=e.i(64978);let eg=e=>e.key||"";function eb(e){let t=[];return o.Children.forEach(e,e=>{(0,o.isValidElement)(e)&&t.push(e)}),t}let ev=({children:e,custom:t,initial:r=!0,onExitComplete:i,presenceAffectsLayout:a=!0,mode:n="sync",propagate:l=!1,anchorX:c="left",anchorY:u="top",root:d})=>{let[p,m]=(0,ey.usePresence)(l),f=(0,o.useMemo)(()=>eb(e),[e]),h=l&&!p?[]:f.map(eg),y=(0,o.useRef)(!0),g=(0,o.useRef)(f),b=(0,eo.useConstant)(()=>new Map),v=(0,o.useRef)(new Set),[x,w]=(0,o.useState)(f),[S,E]=(0,o.useState)(f);(0,ea.useIsomorphicLayoutEffect)(()=>{y.current=!1,g.current=f;for(let e=0;e<S.length;e++){let t=eg(S[e]);h.includes(t)?(b.delete(t),v.current.delete(t)):!0!==b.get(t)&&b.set(t,!1)}},[S,h.length,h.join("-")]);let k=[];if(f!==x){let e=[...f];for(let t=0;t<S.length;t++){let r=S[t],i=eg(r);h.includes(i)||(e.splice(t,0,r),k.push(r))}return"wait"===n&&k.length&&(e=k),E(eb(e)),w(f),null}let{forceRender:C}=(0,o.useContext)(es.LayoutGroupContext);return(0,s.jsx)(s.Fragment,{children:S.map(e=>{let o=eg(e),x=(!l||!!p)&&(f===S||h.includes(o));return(0,s.jsx)(ef,{isPresent:x,initial:(!y.current||!!r)&&void 0,custom:t,presenceAffectsLayout:a,mode:n,root:d,onExitComplete:x?void 0:()=>{if(v.current.has(o)||!b.has(o))return;v.current.add(o),b.set(o,!0);let e=!0;b.forEach(t=>{t||(e=!1)}),e&&(C?.(),E(g.current),l&&m?.(),i&&i())},anchorX:c,anchorY:u,children:e},o)})})};function ex(){let[e,t]=(0,o.useState)(!0);return(0,o.useEffect)(()=>{let e=setTimeout(()=>t(!1),2500);return()=>clearTimeout(e)},[]),(0,s.jsx)(ev,{children:e&&(0,s.jsxs)(ei.motion.div,{initial:{opacity:1},exit:{opacity:0},transition:{duration:.5},style:{position:"fixed",inset:0,background:"var(--F1)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",zIndex:9999},children:[(0,s.jsx)(ei.motion.div,{initial:{scale:0,rotate:-180},animate:{scale:1,rotate:0},transition:{type:"spring",stiffness:200,damping:20},className:"logo-ring",style:{marginBottom:24},children:(0,s.jsx)("span",{className:"logo-k",children:"K"})}),(0,s.jsxs)(ei.motion.div,{initial:{opacity:0,y:20},animate:{opacity:1,y:0},transition:{delay:.5},style:{textAlign:"center"},children:[(0,s.jsxs)("div",{className:"app-name",style:{marginBottom:8},children:["CPSU ",(0,s.jsx)("span",{children:"KonekTa"})]}),(0,s.jsxs)("div",{className:"app-sub",children:["Central Philippines State University",(0,s.jsx)("br",{}),"One Login · All Systems"]})]}),(0,s.jsx)(ei.motion.div,{initial:{opacity:0},animate:{opacity:1},transition:{delay:1},style:{display:"flex",gap:6,marginTop:40},children:[0,1,2].map(e=>(0,s.jsx)(ei.motion.div,{animate:{y:[0,-8,0]},transition:{duration:.6,repeat:1/0,delay:.15*e},style:{width:8,height:8,borderRadius:"50%",background:"var(--E)"}},e))}),(0,s.jsx)(ei.motion.p,{initial:{opacity:0},animate:{opacity:1},transition:{delay:1.5},style:{position:"absolute",bottom:40,fontFamily:"var(--fb)",fontSize:10,color:"rgba(255,255,255,0.15)"},children:"Secured by CPSU UniGate SSO · v1.0.0"})]})})}function ew({children:e}){let[t,r]=(0,o.useState)(!0),[i,a]=(0,o.useState)(!1);return((0,o.useEffect)(()=>{a(!0);let e=setTimeout(()=>{r(!1)},2500);return()=>clearTimeout(e)},[]),i)?(0,s.jsxs)(er,{children:[t&&(0,s.jsx)(ex,{}),(0,s.jsx)(Q,{position:"top-center",reverseOrder:!1,gutter:8,toastOptions:{duration:3e3,style:{background:"#800000",color:"#fff",borderRadius:"12px",padding:"12px 24px",fontSize:"14px",boxShadow:"0 4px 12px rgba(128, 0, 0, 0.3)"}}}),(0,s.jsx)("div",{style:{opacity:+!t,transition:"opacity 0.3s ease"},children:e})]}):(0,s.jsx)("div",{style:{position:"fixed",inset:0,background:"#800000",zIndex:9999}})}e.s(["Providers",0,ew,"default",0,ew],66120)}]);