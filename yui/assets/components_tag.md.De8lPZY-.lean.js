import{B as e,Dt as t,Et as n,G as r,J as i,K as a,V as o,W as s,ct as c,gt as l,it as u,kt as d,q as f,st as p}from"./chunks/framework.uNt2odCc.js";var m=i({name:`YTag`,__name:`YTag`,props:{tone:{default:`ongoing`}},setup(n){let r=n,i={ongoing:`进行中`,pending:`待出发`,ended:`已结束`},o=e(()=>i[r.tone]);return(e,n)=>(u(),s(`span`,{class:t([`yui-tag`,`yui-tag--${r.tone}`])},[p(e.$slots,`default`,{},()=>[a(d(o.value),1)])],2))}}),h={class:`example-stack`},g={class:`example-row`},_={class:`example-row`},v=i({__name:`tag`,setup(e){return(e,t)=>(u(),s(`div`,h,[o(`div`,g,[f(n(m),{tone:`ongoing`},{default:l(()=>[...t[0]||=[a(`进行中`,-1)]]),_:1}),f(n(m),{tone:`pending`},{default:l(()=>[...t[1]||=[a(`待出发`,-1)]]),_:1}),f(n(m),{tone:`ended`},{default:l(()=>[...t[2]||=[a(`已结束`,-1)]]),_:1})]),o(`div`,_,[f(n(m),{tone:`pending`},{default:l(()=>[...t[3]||=[a(` 待出发标签的长文案用于验证自动换行与增高，不会裁切文字 `,-1)]]),_:1})])]))}}),y=`<script setup lang="ts">
import { YTag } from '@xunserver/yui'
<\/script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <YTag tone="ongoing">进行中</YTag>
      <YTag tone="pending">待出发</YTag>
      <YTag tone="ended">已结束</YTag>
    </div>
    <div class="example-row">
      <YTag tone="pending"> 待出发标签的长文案用于验证自动换行与增高，不会裁切文字 </YTag>
    </div>
  </div>
</template>
`,b=JSON.parse(`{"title":"YTag","description":"","frontmatter":{},"headers":[],"relativePath":"components/tag.md","filePath":"components/tag.md"}`),x=Object.assign({name:`components/tag.md`},{setup(e){return(e,t)=>{let i=c(`ExamplePreview`);return u(),s(`div`,null,[t[0]||=r("",20),f(i,{code:n(y),scenario:`tag`,title:`YTag 示例：三态、默认文案与长文换行`},{default:l(()=>[f(v)]),_:1},8,[`code`])])}}});export{b as __pageData,x as default};