import{B as e,Et as t,G as n,J as r,K as i,Ot as a,V as o,W as s,ct as c,gt as l,it as u,q as d,st as f}from"./chunks/framework.uNt2odCc.js";import{t as p}from"./chunks/YButton-BVC_llzW.C3HOoXdT.js";import{n as m,t as h}from"./chunks/portal-tNdJZzJn.CMlBSCrP.js";var g=[`data-yui-mode`],_=r({__name:`ConfigProvider`,props:{mode:{},tokens:{default:()=>({})}},setup(n){let r=n,i=m({mode:()=>r.mode,tokens:()=>r.tokens});h(i);let o=i.resolvedMode,c=i.tokens,l=e(()=>{let e={};for(let[t,n]of Object.entries(c.value))t.startsWith(`--`)&&typeof n==`string`&&n.trim()!==``&&(e[t]=n);return e});return(e,n)=>(u(),s(`div`,{class:`yui-config-provider`,"data-yui-mode":t(o),style:a(l.value)},[f(e.$slots,`default`)],12,g))}}),v={class:`example-stack`},y={class:`example-scope`,"data-example-scope":`dark`},b={class:`example-scope`,"data-example-scope":`light`},x=r({__name:`config-provider`,setup(e){return(e,n)=>(u(),s(`div`,v,[d(t(_),{mode:`dark`},{default:l(()=>[o(`div`,y,[n[1]||=o(`span`,{class:`example-scope-label`},`暗色作用域`,-1),d(t(p),{variant:`primary`},{default:l(()=>[...n[0]||=[i(`暗色主操作`,-1)]]),_:1})])]),_:1}),d(t(_),{mode:`light`,tokens:{"--yui-surface":`#ffffff`}},{default:l(()=>[o(`div`,b,[n[3]||=o(`span`,{class:`example-scope-label`},`亮色作用域（局部 token 覆盖）`,-1),d(t(p),{variant:`primary`},{default:l(()=>[...n[2]||=[i(`亮色主操作`,-1)]]),_:1})])]),_:1})]))}}),S=`<script setup lang="ts">
import { YButton, YConfigProvider } from '@xunserver/yui'
<\/script>

<template>
  <div class="example-stack">
    <YConfigProvider mode="dark">
      <div class="example-scope" data-example-scope="dark">
        <span class="example-scope-label">暗色作用域</span>
        <YButton variant="primary">暗色主操作</YButton>
      </div>
    </YConfigProvider>
    <YConfigProvider mode="light" :tokens="{ '--yui-surface': '#ffffff' }">
      <div class="example-scope" data-example-scope="light">
        <span class="example-scope-label">亮色作用域（局部 token 覆盖）</span>
        <YButton variant="primary">亮色主操作</YButton>
      </div>
    </YConfigProvider>
  </div>
</template>
`,C=JSON.parse(`{"title":"YConfigProvider","description":"","frontmatter":{},"headers":[],"relativePath":"components/config-provider.md","filePath":"components/config-provider.md"}`),w=Object.assign({name:`components/config-provider.md`},{setup(e){return(e,r)=>{let i=c(`ExamplePreview`);return u(),s(`div`,null,[r[0]||=n("",20),d(i,{code:t(S),scenario:`config-provider`,title:`YConfigProvider 示例：模式切换、局部覆盖与撤销`},{default:l(()=>[d(x)]),_:1},8,[`code`])])}}});export{C as __pageData,w as default};