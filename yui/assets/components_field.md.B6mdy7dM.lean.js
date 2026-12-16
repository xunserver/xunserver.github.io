import{B as e,Dt as t,Et as n,G as r,J as i,K as a,St as o,U as s,V as c,W as l,ct as u,dt as d,gt as f,it as p,kt as m,pt as h,q as g,rt as _,st as v,ut as y}from"./chunks/framework.uNt2odCc.js";import{t as b}from"./chunks/ErrorIcon-EmD0yQCE.peh81iiR.js";var x={class:`yui-field__control`},S={key:0,class:`yui-field__prefix`},C=[`aria-describedby`,`aria-invalid`],w={key:1,class:`yui-field__suffix`},ee={class:`yui-field__error-text`},T=i({name:`YField`,__name:`YField`,props:{label:{},modelValue:{},description:{default:``},error:{default:``},maxlength:{}},emits:[`update:modelValue`],setup(n,{expose:r,emit:i}){let a=n,u=i,f=d(),T=`yui-field-${y()}`,E=`${T}-input`,D=`${T}-description`,O=`${T}-error`,k=o(null),A=!1,j=e(()=>a.description.length>0),M=e(()=>a.error.length>0),N=e(()=>{let e=[];return j.value&&e.push(D),M.value&&e.push(O),e.length>0?e.join(` `):void 0}),P=a.modelValue,F=null,I=new Set,L=!1,R=!1,z=!1,B=a.modelValue,V=[a.modelValue.length,a.modelValue.length];function H(e){let t=e!==null&&`tagName`in e&&e.tagName===`INPUT`?e:null;k.value=t,t&&!A?(A=!0,t.value=a.modelValue):t||(A=!1)}function U(e){let t=k.value;t&&t.value!==e&&(t.value=e)}function W(e){P=e,F=null,I.clear(),L=!1,U(e)}h(()=>a.modelValue,e=>{if(!R){if(F!==null){if(e===F){W(e);return}if(I.has(e)){L=!0;return}}W(e)}}),_(()=>{R||(F===null?U(a.modelValue):a.modelValue===F||L||W(a.modelValue))});function G(e){if(e.length!==1)return!1;let t=e.charCodeAt(0);return t>=55296&&t<=57343}function K(e,t){let n=Array(e.length+1),r=``,i=0,a=0,o=!1;for(let s of e){let e=a,c=s.length;if(a+=c,o||G(s)||i+c>t){!o&&!G(s)&&(o=!0);for(let t=e;t<a;t+=1)n[t]=i}else{for(let t=0;t<c;t+=1)n[e+t]=i+t;r+=s,i+=c}}return n[e.length]=i,{value:r,map:n}}function q(e,t,n,r,i){if(typeof e.setSelectionRange!=`function`)return;let a=e=>Math.min(t[Math.min(Math.max(e,0),t.length-1)]??i,i),o=a(n),s=a(r);e.setSelectionRange(Math.min(o,s),Math.max(o,s))}function J(){var e;let t=k.value;if(!t)return;let n=t.value,{value:r,map:i}=K(n,typeof(e=a.maxlength)==`number`&&Number.isInteger(e)&&e>=0?e:1/0);if(r!==n){let e=t.selectionStart??n.length,a=t.selectionEnd??n.length;t.value=r,q(t,i,e,a,r.length)}r!==P&&(P=r,function(e){F!==null&&F!==e&&I.add(F),F=e}(r),u(`update:modelValue`,r))}function Y(e){R||e.isComposing===!0||J()}function X(){R=!0,z=!1;let e=k.value;B=P,V=[e?.selectionStart??B.length,e?.selectionEnd??B.length]}function Z(e){if(e.value!==B&&(e.value=B),typeof e.setSelectionRange==`function`){let t=B.length,n=Math.min(Math.max(V[0],0),t),r=Math.min(Math.max(V[1],0),t);e.setSelectionRange(Math.min(n,r),Math.max(n,r))}}function Q(){let e=k.value;R=!1;let t=z;z=!1,e&&(t?Z(e):J())}function te(e){R&&(e.key===`Enter`?e.preventDefault():e.key===`Escape`&&(z=!0))}function $(){k.value?.focus()}return r({focus:$}),(e,n)=>(p(),l(`div`,{class:t([`yui-field`,{"yui-field--error":M.value}])},[c(`label`,{class:`yui-field__label`,for:E,onClick:$},m(a.label),1),c(`div`,x,[f.prefix?(p(),l(`span`,S,[v(e.$slots,`prefix`)])):s(``,!0),c(`input`,{id:E,ref:H,class:`yui-field__input`,type:`text`,"aria-describedby":N.value,"aria-invalid":M.value?`true`:void 0,onCompositionstart:X,onCompositionend:Q,onInput:Y,onKeydown:te},null,40,C),f.suffix?(p(),l(`span`,w,[v(e.$slots,`suffix`)])):s(``,!0)]),j.value?(p(),l(`p`,{key:0,id:D,class:`yui-field__description`},m(a.description),1)):s(``,!0),M.value?(p(),l(`div`,{key:1,id:O,class:`yui-field__error`},[v(e.$slots,`error`,{message:a.error},()=>[g(b,{class:`yui-field__error-icon`}),c(`span`,ee,m(a.error),1)])])):s(``,!0)],2))}}),E={class:`example-stack`},D=i({__name:`field`,setup(e){let t=o(`夜航`),r=o(`100`),i=o(``);return(e,o)=>(p(),l(`div`,E,[g(n(T),{"model-value":t.value,label:`行程名称`,description:`最多 24 个 UTF-16 码元；输入法组词期间保留草稿。`,maxlength:24,"onUpdate:modelValue":o[0]||=e=>t.value=e},null,8,[`model-value`]),g(n(T),{"model-value":r.value,label:`预算`,description:`支持前后缀插槽。`,"onUpdate:modelValue":o[1]||=e=>r.value=e},{prefix:f(()=>[...o[3]||=[a(`¥`,-1)]]),suffix:f(()=>[...o[4]||=[a(`元`,-1)]]),_:1},8,[`model-value`]),g(n(T),{"model-value":i.value,label:`校验错误`,description:`纠正后错误关联解除，说明保留。`,error:`请输入行程名称`,"onUpdate:modelValue":o[2]||=e=>i.value=e},null,8,[`model-value`])]))}}),O=`<script setup lang="ts">
import { ref } from 'vue'
import { YField } from '@xunserver/yui'

const name = ref('夜航')
const budget = ref('100')
const invalid = ref('')
<\/script>

<template>
  <div class="example-stack">
    <YField
      :model-value="name"
      label="行程名称"
      description="最多 24 个 UTF-16 码元；输入法组词期间保留草稿。"
      :maxlength="24"
      @update:model-value="name = $event"
    />
    <YField
      :model-value="budget"
      label="预算"
      description="支持前后缀插槽。"
      @update:model-value="budget = $event"
    >
      <template #prefix>¥</template>
      <template #suffix>元</template>
    </YField>
    <YField
      :model-value="invalid"
      label="校验错误"
      description="纠正后错误关联解除，说明保留。"
      error="请输入行程名称"
      @update:model-value="invalid = $event"
    />
  </div>
</template>
`,k=JSON.parse(`{"title":"YField","description":"","frontmatter":{},"headers":[],"relativePath":"components/field.md","filePath":"components/field.md"}`),A=Object.assign({name:`components/field.md`},{setup(e){return(e,t)=>{let i=u(`ExamplePreview`);return p(),l(`div`,null,[t[0]||=r("",22),g(i,{code:n(O),scenario:`field`,title:`YField 示例：受控值、错误图文、前后缀与 maxlength`},{default:f(()=>[g(D)]),_:1},8,[`code`])])}}});export{k as __pageData,A as default};