import{$ as e,B as t,Et as n,G as r,H as i,J as a,K as o,Ot as s,P as c,St as l,U as u,V as d,W as f,ct as p,dt as m,et as ee,gt as h,it as g,kt as _,pt as te,q as v,st as y,tt as ne,ut as re,z as ie}from"./chunks/framework.uNt2odCc.js";import{t as b}from"./chunks/YButton-BVC_llzW.C3HOoXdT.js";import{n as ae,t as oe}from"./chunks/modal-Bn_Fsl8T.B1h212Md.js";import{r as se}from"./chunks/portal-tNdJZzJn.CMlBSCrP.js";import{t as ce}from"./chunks/timers-BUEw3gbH.NEI9dmJd.js";import{t as x}from"./chunks/switch-Bh5iwAYl.CZbu0aR8.js";var le=[`data-yui-mode`],ue={key:0,class:`yui-dialog__feedback`},de={class:`yui-dialog__actions`},et=300,S=a({name:`YDialog`,__name:`YDialog`,props:{modelValue:{type:Boolean},title:{},cancelText:{default:`取消`},confirmText:{default:`确认`},beforeConfirm:{},returnFocus:{}},emits:[`update:modelValue`,`close`],setup(r,{emit:a}){let p=r,x=a,S=m(),{container:C,mode:w,tokens:T}=se(),E=t(()=>{let e={};for(let[t,n]of Object.entries(T.value))t.startsWith(`--`)&&typeof n==`string`&&n.trim()!==``&&(e[t]=n);return e}),D=`yui-dialog-${re()}`,O=`${D}-title`,k=`${D}-description`,A=l(!1),j=l(!1),M=l(null),N=l(null),P=l(null),F=l(!1),I=l(!1),L=l(null),R=ce(),z=null,B=0,V=0,H=null,U=null,W=!1,G=!1,K=null,q=!1,J=0;function tt(){if(typeof window>`u`||typeof window.matchMedia!=`function`)return!1;try{return window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}catch{return!1}}function nt(e){if(e instanceof HTMLElement)return e;if(e&&typeof e==`object`&&`$el`in e){let t=e.$el;if(t instanceof HTMLElement)return t}return null}function Y(){z?.(),z=null}function X(){K=null,q=!1}function Z(){J+=1,F.value=!1}function rt(){J+=1,F.value=!1,I.value=!1,L.value=null}function it(e={}){let t=H;H=null,t&&t.release({restoreFocus:e.restoreFocus}),U=null}function at(){let e=p.returnFocus;return e?e():null}async function ot(){if(!p.modelValue||H||(await e(),!p.modelValue||H))return;let t=M.value,n=N.value,r=C.value;t&&n&&r&&(V+=1,H=oe({id:`yui-dialog-layer-${V}`,root:t,foreground:n,initialFocus:nt(P.value),trigger:U,returnFocus:at,onEscape:en,focusTrap:!0,scrollLock:!0,isolation:!0,generation:B,zIndexVars:{root:`--_dialog-z-root`,backdrop:`--_dialog-z-backdrop`,panel:`--_dialog-z-panel`}}))}function Q(e){e===B&&(p.modelValue||(Y(),A.value=!1,it({restoreFocus:!0})))}function st(){p.modelValue||Q(B)}function ct(){Y();let e=tt();j.value=e,A.value=!1;let t=B;e?Q(t):z=R.schedule(()=>{z=null,Q(t)},et)}function lt(e,t){if(e){{Y(),B+=1,X(),rt();let e=U;H&&(H.release({restoreFocus:!1}),H=null,U=e),U||=ae(M.value),A.value=!0,W?ot():G=!0}return}if(t!==!0)return;G=!1,Z();let n=K??`programmatic`;X(),x(`close`,n),ct()}te(()=>p.modelValue,(e,t)=>{lt(e,t)},{immediate:!0});function $(t){p.modelValue&&!q&&(K=t,q=!0,x(`update:modelValue`,!1),e(()=>{p.modelValue&&q&&X()}))}function ut(){Z(),$(`cancel`)}function dt(){if(!p.modelValue||q||F.value)return;let e=p.beforeConfirm;if(!e){$(`confirm`);return}let t=++J;F.value=!0,I.value=!1,L.value=null;let n=e=>{t===J&&(p.modelValue?(F.value=!1,I.value=!0,L.value=e??null):F.value=!1)},r;try{r=Promise.resolve(e())}catch(e){n(e);return}r.then(e=>{t===J&&(p.modelValue?e===!0?(F.value=!1,$(`confirm`)):n(null):F.value=!1)},e=>{n(e)})}function en(){Z(),$(`escape`)}function tn(e){e.stopPropagation()}return ne(()=>{W=!0,G&&p.modelValue&&(G=!1,ot())}),ee(()=>{W=!1,G=!1,Y(),B+=1,R.cancelAll(),rt(),A.value=!1,it({restoreFocus:!0})}),(e,t)=>n(C)?(g(),i(ie,{key:0,to:n(C)},[v(c,{name:`yui-dialog`,css:!j.value,onAfterLeave:st},{default:h(()=>[A.value?(g(),f(`div`,{key:0,ref_key:`rootEl`,ref:M,class:`yui-dialog`,"data-yui-mode":n(w),style:s(E.value)},[d(`div`,{class:`yui-dialog__backdrop`,"aria-hidden":`true`,onClick:tn}),d(`div`,{ref_key:`panelEl`,ref:N,class:`yui-dialog__panel`,role:`dialog`,"aria-modal":`true`,"aria-labelledby":O,"aria-describedby":k,tabindex:`-1`},[d(`h2`,{id:O,class:`yui-dialog__title`},_(p.title),1),d(`div`,{id:k,class:`yui-dialog__description`},[y(e.$slots,`default`)]),S.feedback?(g(),f(`div`,ue,[y(e.$slots,`feedback`,{confirming:F.value,failed:I.value,error:L.value,retry:dt})])):u(``,!0),d(`div`,de,[v(b,{ref_key:`cancelButton`,ref:P,class:`yui-dialog__action yui-dialog__cancel`,variant:`secondary`,onClick:ut},{default:h(()=>[o(_(p.cancelText),1)]),_:1},512),v(b,{class:`yui-dialog__action yui-dialog__confirm`,variant:`primary`,loading:F.value,onClick:dt},{default:h(()=>[o(_(p.confirmText),1)]),_:1},8,[`loading`])])],512)],12,le)):u(``,!0)]),_:3},8,[`css`])],8,[`to`])):u(``,!0)}}),C={class:`example-stack`},w={class:`example-row`},T={class:`example-body`},E={class:`example-dialog-feedback`},D={key:0,class:`example-body`},O={key:1,class:`example-error-text`,role:`alert`},k=a({__name:`dialog`,setup(e){let t=l(!1),r=l(!1),i=l(!1),a=l(!1),s=l(`无`);function c(e){s.value=e}function p(){a.value=!1,r.value=!0}function m(){return new Promise(e=>{setTimeout(()=>{i.value?(a.value=!0,e(!1)):(a.value=!1,e(!0))},300)})}return(e,l)=>(g(),f(`div`,C,[d(`div`,w,[v(n(b),{variant:`primary`,onClick:l[0]||=e=>t.value=!0},{default:h(()=>[...l[4]||=[o(`打开同步对话框`,-1)]]),_:1}),v(n(b),{variant:`secondary`,onClick:p},{default:h(()=>[...l[5]||=[o(`打开异步确认对话框`,-1)]]),_:1})]),d(`p`,T,`最近关闭原因：`+_(s.value),1),v(n(S),{modelValue:t.value,"onUpdate:modelValue":l[1]||=e=>t.value=e,title:`同步对话框`,onClose:c},{default:h(()=>[...l[6]||=[o(` 保留 M0 同步确认路径；遮罩点击不关闭，初焦取消，Escape 可关闭。 `,-1)]]),_:1},8,[`modelValue`]),v(n(S),{modelValue:r.value,"onUpdate:modelValue":l[3]||=e=>r.value=e,title:`异步确认对话框`,"confirm-text":a.value?`重试确认`:`确认`,"before-confirm":m},{feedback:h(({confirming:e})=>[d(`div`,E,[v(n(x),{label:`模拟失败`,"model-value":i.value,disabled:e,"onUpdate:modelValue":l[2]||=e=>i.value=e},null,8,[`model-value`,`disabled`]),e?(g(),f(`p`,D,`处理中…`)):u(``,!0),a.value?(g(),f(`p`,O,` 操作失败，请重试；可关闭「模拟失败」后点击「重试确认」。 `)):u(``,!0)])]),default:h(()=>[l[7]||=o(` 等待异步结果时确认按钮忙碌并拦截重复点击；拒绝时保留弹窗并允许重试。 `,-1)]),_:1},8,[`modelValue`,`confirm-text`])]))}}),A=`<script setup lang="ts">
import { ref } from 'vue'
import { YButton, YDialog, YSwitch, type YDialogCloseReason } from '@xunserver/yui'

const syncOpen = ref(false)
const asyncOpen = ref(false)
const simulateFailure = ref(false)
const asyncFailed = ref(false)
const lastReason = ref('无')

function handleSyncClose(reason: YDialogCloseReason): void {
  lastReason.value = reason
}

function openAsyncDialog(): void {
  asyncFailed.value = false
  asyncOpen.value = true
}

function beforeConfirm(): Promise<boolean> {
  return new Promise((resolve) => {
    setTimeout(() => {
      if (simulateFailure.value) {
        asyncFailed.value = true
        resolve(false)
      } else {
        asyncFailed.value = false
        resolve(true)
      }
    }, 300)
  })
}
<\/script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <YButton variant="primary" @click="syncOpen = true">打开同步对话框</YButton>
      <YButton variant="secondary" @click="openAsyncDialog">打开异步确认对话框</YButton>
    </div>
    <p class="example-body">最近关闭原因：{{ lastReason }}</p>

    <YDialog v-model="syncOpen" title="同步对话框" @close="handleSyncClose">
      保留 M0 同步确认路径；遮罩点击不关闭，初焦取消，Escape 可关闭。
    </YDialog>

    <YDialog
      v-model="asyncOpen"
      title="异步确认对话框"
      :confirm-text="asyncFailed ? '重试确认' : '确认'"
      :before-confirm="beforeConfirm"
    >
      等待异步结果时确认按钮忙碌并拦截重复点击；拒绝时保留弹窗并允许重试。
      <template #feedback="{ confirming }">
        <div class="example-dialog-feedback">
          <YSwitch
            label="模拟失败"
            :model-value="simulateFailure"
            :disabled="confirming"
            @update:model-value="simulateFailure = $event"
          />
          <p v-if="confirming" class="example-body">处理中…</p>
          <p v-if="asyncFailed" class="example-error-text" role="alert">
            操作失败，请重试；可关闭「模拟失败」后点击「重试确认」。
          </p>
        </div>
      </template>
    </YDialog>
  </div>
</template>
`,j=JSON.parse(`{"title":"YDialog","description":"","frontmatter":{},"headers":[],"relativePath":"components/dialog.md","filePath":"components/dialog.md"}`),M=Object.assign({name:`components/dialog.md`},{setup(e){return(e,t)=>{let i=p(`ExamplePreview`);return g(),f(`div`,null,[t[0]||=r("",20),v(i,{code:n(A),scenario:`dialog`,title:`YDialog 示例：异步确认、失败反馈重试与 returnFocus`},{default:h(()=>[v(k)]),_:1},8,[`code`])])}}});export{j as __pageData,M as default};