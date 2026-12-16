import{$ as e,B as t,Et as n,G as r,H as i,J as a,K as o,Ot as s,P as ee,St as c,U as l,V as u,W as d,ct as f,et as p,gt as m,it as h,pt as g,q as _,st as te,tt as v,z as y}from"./chunks/framework.uNt2odCc.js";import{t as b}from"./chunks/YButton-BVC_llzW.C3HOoXdT.js";import{n as ne,t as x}from"./chunks/modal-Bn_Fsl8T.B1h212Md.js";import{r as S}from"./chunks/portal-tNdJZzJn.CMlBSCrP.js";import{t as C}from"./chunks/timers-BUEw3gbH.NEI9dmJd.js";var w=[`data-yui-mode`],T=300,E=a({name:`YOverlay`,__name:`YOverlay`,props:{modelValue:{type:Boolean},closeOnClickOverlay:{type:Boolean,default:!1}},emits:[`update:modelValue`],setup(r,{emit:a}){let o=r,f=a,{container:b,mode:E,tokens:D}=S(),O=t(()=>{let e={};for(let[t,n]of Object.entries(D.value))t.startsWith(`--`)&&typeof n==`string`&&n.trim()!==``&&(e[t]=n);return e}),k=c(!1),A=c(!1),j=c(null),M=c(null),N=C(),P=null,F=0,I=0,L=null,R=null,z=!1,B=!1,V=!1,H=null,U=null;function W(){if(typeof window>`u`||typeof window.matchMedia!=`function`)return!1;try{return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}catch{return!1}}function G(){P?.(),P=null}function K(){V=!1,H=null,U=null}function q(e){if(!(e instanceof Node))return!1;let t=j.value;if(!t||!t.contains(e))return!1;let n=M.value;return!n||!n.contains(e)||e===n}function J(e){e.isPrimary!==!1&&(e.pointerType!==`mouse`||e.button===0)&&q(e.target)&&(e.cancelable&&e.preventDefault(),V=!0,H=`pointer`,U=e.pointerId)}function Y(e){if(!V||H!==`pointer`||U!==null&&e.pointerId!==U)return;let t=q(e.target);K(),t&&o.closeOnClickOverlay&&o.modelValue&&f(`update:modelValue`,!1)}function X(e){e.button===0&&(V&&H===`pointer`||q(e.target)&&(e.cancelable&&e.preventDefault(),V=!0,H=`mouse`,U=null))}function re(e){if(!V||H!==`mouse`||e.button!==0)return;let t=q(e.target);K(),t&&o.closeOnClickOverlay&&o.modelValue&&f(`update:modelValue`,!1)}function ie(){K()}function Z(e={}){let t=L;L=null,t&&t.release({restoreFocus:e.restoreFocus}),R=null}async function Q(){if(!o.modelValue||L||(await e(),!o.modelValue||L))return;let t=j.value,n=M.value,r=b.value;t&&n&&r&&(I+=1,L=x({id:`yui-overlay-layer-${I}`,root:t,foreground:n,initialFocus:null,trigger:R,focusTrap:!0,scrollLock:!0,isolation:!0,generation:F,zIndexVars:{root:`--_overlay-z-root`,backdrop:`--_overlay-z-backdrop`,panel:`--_overlay-z-panel`}}))}function $(e){e===F&&(o.modelValue||(G(),k.value=!1,Z({restoreFocus:!0})))}function ae(){o.modelValue||$(F)}function oe(){G();let e=W();A.value=e,k.value=!1;let t=F;e?$(t):P=N.schedule(()=>{P=null,$(t)},T)}function se(e,t){e?function(){G(),F+=1,K();let e=R;L&&(L.release({restoreFocus:!1}),L=null,R=e),R||=ne(j.value),k.value=!0,z?Q():B=!0}():t===!0&&(B=!1,K(),oe())}return g(()=>o.modelValue,(e,t)=>{se(e,t)},{immediate:!0}),v(()=>{z=!0,B&&o.modelValue&&(B=!1,Q())}),p(()=>{z=!1,B=!1,G(),F+=1,N.cancelAll(),K(),k.value=!1,Z({restoreFocus:!0})}),(e,t)=>n(b)?(h(),i(y,{key:0,to:n(b)},[_(ee,{name:`yui-overlay`,css:!A.value,onAfterLeave:ae},{default:m(()=>[k.value?(h(),d(`div`,{key:0,ref_key:`rootEl`,ref:j,class:`yui-overlay`,"data-yui-mode":n(E),style:s(O.value),onPointerdown:J,onPointerup:Y,onPointercancel:ie,onMousedown:X,onMouseup:re},[t[0]||=u(`div`,{class:`yui-overlay__backdrop`,"aria-hidden":`true`},null,-1),u(`div`,{ref_key:`contentEl`,ref:M,class:`yui-overlay__content`,tabindex:`-1`},[te(e.$slots,`default`)],512)],44,w)):l(``,!0)]),_:3},8,[`css`])],8,[`to`])):l(``,!0)}}),D=[`data-overlay-close-requests`],O={class:`example-row`},k={class:`example-overlay-panel`},A={class:`example-overlay-panel`},j=a({__name:`overlay`,setup(e){let t=c(!1),r=c(!1),i=c(0);function a(e){e||(i.value+=1),t.value=e}return(e,s)=>(h(),d(`div`,{class:`example-stack`,"data-overlay-close-requests":i.value},[u(`div`,O,[_(n(b),{variant:`primary`,onClick:s[0]||=e=>t.value=!0},{default:m(()=>[...s[5]||=[o(`打开可点遮罩浮层`,-1)]]),_:1}),_(n(b),{variant:`secondary`,onClick:s[1]||=e=>r.value=!0},{default:m(()=>[...s[6]||=[o(`打开仅按钮关闭浮层`,-1)]]),_:1})]),_(n(E),{"model-value":t.value,"close-on-click-overlay":!0,"onUpdate:modelValue":a},{default:m(()=>[u(`div`,k,[s[8]||=u(`h3`,{class:`example-overlay-title`},`可点空白关闭的浮层`,-1),s[9]||=u(`p`,{class:`example-body`},`遮罩本身不受焦、不播报；空白按下并抬起才请求关闭一次。`,-1),_(n(b),{variant:`primary`,onClick:s[2]||=e=>t.value=!1},{default:m(()=>[...s[7]||=[o(`退出浮层`,-1)]]),_:1})])]),_:1},8,[`model-value`]),_(n(E),{modelValue:r.value,"onUpdate:modelValue":s[4]||=e=>r.value=e},{default:m(()=>[u(`div`,A,[s[11]||=u(`h3`,{class:`example-overlay-title`},`仅按钮关闭的浮层`,-1),s[12]||=u(`p`,{class:`example-body`},`closeOnClickOverlay 默认 false，前景提供键盘可达的具名退出按钮。`,-1),_(n(b),{variant:`primary`,onClick:s[3]||=e=>r.value=!1},{default:m(()=>[...s[10]||=[o(`关闭不可点遮罩浮层`,-1)]]),_:1})])]),_:1},8,[`modelValue`])],8,D))}}),M=`<script setup lang="ts">
import { ref } from 'vue'
import { YButton, YOverlay } from '@xunserver/yui'

const clickableOpen = ref(false)
const lockedOpen = ref(false)
const clickableCloseRequests = ref(0)

function handleClickableUpdate(value: boolean): void {
  if (!value) clickableCloseRequests.value += 1
  clickableOpen.value = value
}
<\/script>

<template>
  <div class="example-stack" :data-overlay-close-requests="clickableCloseRequests">
    <div class="example-row">
      <YButton variant="primary" @click="clickableOpen = true">打开可点遮罩浮层</YButton>
      <YButton variant="secondary" @click="lockedOpen = true">打开仅按钮关闭浮层</YButton>
    </div>
    <YOverlay
      :model-value="clickableOpen"
      :close-on-click-overlay="true"
      @update:model-value="handleClickableUpdate"
    >
      <div class="example-overlay-panel">
        <h3 class="example-overlay-title">可点空白关闭的浮层</h3>
        <p class="example-body">遮罩本身不受焦、不播报；空白按下并抬起才请求关闭一次。</p>
        <YButton variant="primary" @click="clickableOpen = false">退出浮层</YButton>
      </div>
    </YOverlay>
    <YOverlay v-model="lockedOpen">
      <div class="example-overlay-panel">
        <h3 class="example-overlay-title">仅按钮关闭的浮层</h3>
        <p class="example-body">closeOnClickOverlay 默认 false，前景提供键盘可达的具名退出按钮。</p>
        <YButton variant="primary" @click="lockedOpen = false">关闭不可点遮罩浮层</YButton>
      </div>
    </YOverlay>
  </div>
</template>
`,N=JSON.parse(`{"title":"YOverlay","description":"","frontmatter":{},"headers":[],"relativePath":"components/overlay.md","filePath":"components/overlay.md"}`),P=Object.assign({name:`components/overlay.md`},{setup(e){return(e,t)=>{let i=f(`ExamplePreview`);return h(),d(`div`,null,[t[0]||=r("",20),_(i,{code:n(M),scenario:`overlay`,title:`YOverlay 示例：前景退出按钮与 closeOnClickOverlay`},{default:m(()=>[_(j)]),_:1},8,[`code`])])}}});export{N as __pageData,P as default};