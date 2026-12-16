import{B as e,Et as t,G as n,J as r,K as i,U as a,V as o,W as s,ct as c,gt as l,it as u,kt as d,q as f,st as p}from"./chunks/framework.uNt2odCc.js";import{t as m}from"./chunks/YButton-BVC_llzW.C3HOoXdT.js";var h={class:`yui-badge`},g={key:0,class:`yui-badge__count`,"aria-hidden":`true`},_=r({name:`YBadge`,__name:`YBadge`,props:{count:{},max:{default:99},showZero:{type:Boolean,default:!1}},setup(t){let n=t,r=e(()=>Number.isFinite(n.count)?Math.trunc(n.count):0),i=e(()=>Number.isFinite(n.max)?Math.max(0,Math.trunc(n.max)):99),o=e(()=>r.value>0||n.showZero&&r.value===0),c=e(()=>r.value>i.value?`${i.value}+`:String(r.value));return(e,t)=>(u(),s(`span`,h,[p(e.$slots,`default`),o.value?(u(),s(`span`,g,d(c.value),1)):a(``,!0)]))}}),v={class:`example-stack`},y={class:`example-row`},b={class:`example-badge-host`},x={class:`example-badge-host`},S={class:`example-badge-host`},C={class:`example-row`},w=r({__name:`badge`,setup(e){return(e,n)=>(u(),s(`div`,v,[o(`div`,y,[o(`span`,b,[f(t(_),{count:0},{default:l(()=>[...n[0]||=[o(`span`,{class:`example-badge-box`},`0 隐藏`,-1)]]),_:1})]),o(`span`,x,[f(t(_),{count:2},{default:l(()=>[...n[1]||=[o(`span`,{class:`example-badge-box`},`2 条`,-1)]]),_:1})]),o(`span`,S,[f(t(_),{count:100},{default:l(()=>[...n[2]||=[o(`span`,{class:`example-badge-box`},`超限`,-1)]]),_:1})])]),o(`div`,C,[f(t(_),{count:2},{default:l(()=>[f(t(m),{"aria-label":`通知，2 条未读`},{default:l(()=>[...n[3]||=[i(`通知`,-1)]]),_:1})]),_:1})])]))}}),T=`<script setup lang="ts">
import { YBadge, YButton } from '@xunserver/yui'
<\/script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <span class="example-badge-host">
        <YBadge :count="0"><span class="example-badge-box">0 隐藏</span></YBadge>
      </span>
      <span class="example-badge-host">
        <YBadge :count="2"><span class="example-badge-box">2 条</span></YBadge>
      </span>
      <span class="example-badge-host">
        <YBadge :count="100"><span class="example-badge-box">超限</span></YBadge>
      </span>
    </div>
    <div class="example-row">
      <YBadge :count="2">
        <YButton aria-label="通知，2 条未读">通知</YButton>
      </YBadge>
    </div>
  </div>
</template>
`,E=JSON.parse(`{"title":"YBadge","description":"","frontmatter":{},"headers":[],"relativePath":"components/badge.md","filePath":"components/badge.md"}`),D=Object.assign({name:`components/badge.md`},{setup(e){return(e,r)=>{let i=c(`ExamplePreview`);return u(),s(`div`,null,[r[0]||=n("",20),f(i,{code:t(T),scenario:`badge`,title:`YBadge 示例：增减计数、零值开关与 max 截断`},{default:l(()=>[f(w)]),_:1},8,[`code`])])}}});export{E as __pageData,D as default};