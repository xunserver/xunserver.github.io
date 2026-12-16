import{B as e,Dt as t,Et as n,G as r,H as i,J as a,K as o,Ot as s,R as c,St as l,U as u,V as d,W as f,ct as p,et as m,gt as h,it as g,kt as _,ot as v,pt as y,q as b,z as x}from"./chunks/framework.uNt2odCc.js";import{t as S}from"./chunks/YButton-BVC_llzW.C3HOoXdT.js";import{t as C}from"./chunks/check.CwCYw6fo.js";import{t as w}from"./chunks/ErrorIcon-EmD0yQCE.peh81iiR.js";import{r as T}from"./chunks/portal-tNdJZzJn.CMlBSCrP.js";import{t as E}from"./chunks/timers-BUEw3gbH.NEI9dmJd.js";var D={class:`yui-icon`,viewBox:`0 0 24 24`,width:`1em`,height:`1em`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`,focusable:`false`},O=[`cx`,`cy`,`r`],k=[`d`],A=a({__name:`CheckIcon`,setup(e){return(e,t)=>(g(),f(`svg`,D,[(g(!0),f(c,null,v(n(C).nodes,(e,t)=>(g(),f(c,{key:t},[e.tag===`circle`?(g(),f(`circle`,{key:0,cx:e.cx,cy:e.cy,r:e.r},null,8,O)):(g(),f(`path`,{key:1,d:e.d},null,8,k))],64))),128))]))}}),j={class:`yui-toast-layer`,"data-yui-toast-layer":``},M=[`data-yui-mode`],N={key:2,class:`yui-toast__icon yui-toast__warning-icon`,"aria-hidden":`true`},P={class:`yui-toast__message`},F=200,I=2500,L=a({name:`YToast`,__name:`YToast`,props:{result:{},duration:{default:2500}},emits:[`expired`],setup(r,{emit:a}){let o=r,c=a,{container:p,mode:h,tokens:v}=T(),b=e(()=>{let e={};for(let[t,n]of Object.entries(v.value))t.startsWith(`--`)&&typeof n==`string`&&n.trim()!==``&&(e[t]=n);return e}),S=E(),C=l(null),D=l(`hidden`),O=null,k=0,L=null,R=null;function z(){if(typeof window>`u`||typeof window.matchMedia!=`function`)return!1;try{return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}catch{return!1}}function B(){L?.(),L=null}function V(){R?.(),R=null}function H(e){e===k&&(R=null,C.value=null,D.value=`hidden`)}function U(){if(B(),D.value===`hidden`||D.value===`leaving`)return;V(),D.value=`leaving`;let e=k;z()?H(e):R=S.schedule(()=>{R=null,H(e)},F)}function W(e,t){var n;B(),L=S.schedule(()=>{L=null,t===k&&D.value===`visible`&&O===e.id&&(c(`expired`,e.id),t===k&&D.value===`visible`&&O===e.id&&U())},typeof(n=o.duration)==`number`&&Number.isFinite(n)&&n>=0?n:I)}return y(()=>o.result,e=>{{let t=e;t?(O===null||t.id!==O)&&function(e){B(),V(),k+=1,O=e.id,C.value={id:e.id,message:e.message,kind:e.kind},D.value=`visible`,W(C.value,k)}(t):(B(),O=null,D.value===`visible`&&U())}},{immediate:!0}),m(()=>{k+=1,B(),V(),S.cancelAll(),C.value=null,D.value=`hidden`,O=null}),(e,r)=>n(p)?(g(),i(x,{key:0,to:n(p)},[d(`div`,j,[d(`div`,{class:`yui-toast`,role:`status`,"aria-live":`polite`,"aria-atomic":`true`,"data-yui-mode":n(h),style:s(b.value)},[C.value?(g(),f(`div`,{key:String(C.value.id),class:t([`yui-toast__inner`,[`yui-toast__inner--${C.value.kind}`,{"yui-toast__inner--leaving":D.value===`leaving`}]])},[C.value.kind===`success`?(g(),i(A,{key:0,class:`yui-toast__icon`})):C.value.kind===`error`?(g(),i(w,{key:1,class:`yui-toast__icon`})):(g(),f(`span`,N,`!`)),d(`span`,P,_(C.value.message),1)],2)):u(``,!0)],12,M)])],8,[`to`])):u(``,!0)}}),R={class:`example-stack`},z={class:`example-row`},B={class:`example-body`},V=a({__name:`toast`,setup(e){let t=l(null),r=l(null),i=1;function a(e,n){t.value={id:`example-${i}`,message:e,kind:n},i+=1}function s(e){r.value=e,t.value?.id===e&&(t.value=null)}return(e,i)=>(g(),f(`div`,R,[d(`div`,z,[b(n(S),{variant:`primary`,onClick:i[0]||=e=>a(`保存成功`,`success`)},{default:h(()=>[...i[4]||=[o(`成功提示`,-1)]]),_:1}),b(n(S),{variant:`secondary`,onClick:i[1]||=e=>a(`请检查弱网开关`,`warning`)},{default:h(()=>[...i[5]||=[o(`警告提示`,-1)]]),_:1}),b(n(S),{variant:`secondary`,onClick:i[2]||=e=>a(`保存失败，请重试`,`error`)},{default:h(()=>[...i[6]||=[o(`错误提示`,-1)]]),_:1}),b(n(S),{variant:`secondary`,onClick:i[3]||=e=>a(`这是一条较长的结果提示，用于检查窄屏下提示自动换行且不裁切内容`,`success`)},{default:h(()=>[...i[7]||=[o(` 长文提示 `,-1)]]),_:1})]),d(`p`,B,`最近到期 id：`+_(r.value??`无`)+`；提示默认 2.5 秒后消失。`,1),b(n(L),{result:t.value,duration:2500,onExpired:s},null,8,[`result`])]))}}),H=`<script setup lang="ts">
import { ref } from 'vue'
import { YButton, YToast, type YToastKind, type YToastResult } from '@xunserver/yui'

const result = ref<YToastResult | null>(null)
const expiredId = ref<string | number | null>(null)
let nextId = 1

function show(message: string, kind: YToastKind): void {
  result.value = { id: \`example-\${nextId}\`, message, kind }
  nextId += 1
}

function handleExpired(id: string | number): void {
  expiredId.value = id
  if (result.value?.id === id) result.value = null
}
<\/script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <YButton variant="primary" @click="show('保存成功', 'success')">成功提示</YButton>
      <YButton variant="secondary" @click="show('请检查弱网开关', 'warning')">警告提示</YButton>
      <YButton variant="secondary" @click="show('保存失败，请重试', 'error')">错误提示</YButton>
      <YButton
        variant="secondary"
        @click="show('这是一条较长的结果提示，用于检查窄屏下提示自动换行且不裁切内容', 'success')"
      >
        长文提示
      </YButton>
    </div>
    <p class="example-body">最近到期 id：{{ expiredId ?? '无' }}；提示默认 2.5 秒后消失。</p>
    <YToast :result="result" :duration="2500" @expired="handleExpired" />
  </div>
</template>
`,U=JSON.parse(`{"title":"YToast","description":"","frontmatter":{},"headers":[],"relativePath":"components/toast.md","filePath":"components/toast.md"}`),W=Object.assign({name:`components/toast.md`},{setup(e){return(e,t)=>{let i=p(`ExamplePreview`);return g(),f(`div`,null,[t[0]||=r("",20),b(i,{code:n(H),scenario:`toast`,title:`YToast 示例：成功/警告/错误结果与 expired 清理`},{default:h(()=>[b(V)]),_:1},8,[`code`])])}}});export{U as __pageData,W as default};