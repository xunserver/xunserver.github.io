import{Et as e,G as t,J as n,K as r,V as i,W as a,ct as o,gt as s,it as c,q as l}from"./chunks/framework.uNt2odCc.js";import{t as u}from"./chunks/YButton-BVC_llzW.C3HOoXdT.js";var d={class:`example-stack`},f={class:`example-row`},p={class:`example-row`},m={class:`example-row`},h=n({__name:`button`,setup(t){return(t,n)=>(c(),a(`div`,d,[i(`div`,f,[l(e(u),{variant:`primary`},{default:s(()=>[...n[0]||=[r(`主要操作`,-1)]]),_:1}),l(e(u),{variant:`secondary`},{default:s(()=>[...n[1]||=[r(`次要操作`,-1)]]),_:1})]),i(`div`,p,[l(e(u),{loading:``,"loading-text":`处理中`},{default:s(()=>[...n[2]||=[r(`加载中按钮`,-1)]]),_:1}),l(e(u),{disabled:``},{default:s(()=>[...n[3]||=[r(`禁用按钮`,-1)]]),_:1})]),i(`div`,m,[l(e(u),{variant:`primary`,class:`example-long-button`},{default:s(()=>[...n[4]||=[r(` 这是一个很长很长的按钮文案，用于检查折行与不裁字 `,-1)]]),_:1})])]))}}),g=`<script setup lang="ts">
import { YButton } from '@xunserver/yui'
<\/script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <YButton variant="primary">主要操作</YButton>
      <YButton variant="secondary">次要操作</YButton>
    </div>
    <div class="example-row">
      <YButton loading loading-text="处理中">加载中按钮</YButton>
      <YButton disabled>禁用按钮</YButton>
    </div>
    <div class="example-row">
      <YButton variant="primary" class="example-long-button">
        这是一个很长很长的按钮文案，用于检查折行与不裁字
      </YButton>
    </div>
  </div>
</template>
`,_=JSON.parse(`{"title":"YButton","description":"","frontmatter":{},"headers":[],"relativePath":"components/button.md","filePath":"components/button.md"}`),v=Object.assign({name:`components/button.md`},{setup(n){return(n,r)=>{let i=o(`ExamplePreview`);return c(),a(`div`,null,[r[0]||=t("",20),l(i,{code:e(g),scenario:`button`,title:`YButton 示例：主/次操作、禁用与加载态`},{default:s(()=>[l(h)]),_:1},8,[`code`])])}}});export{_ as __pageData,v as default};