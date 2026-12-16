import{B as e,Et as t,G as n,J as r,K as i,U as a,V as o,W as s,ct as c,dt as l,gt as u,it as d,kt as f,q as p,st as m,ut as h}from"./chunks/framework.uNt2odCc.js";import{t as g}from"./chunks/YButton-BVC_llzW.C3HOoXdT.js";var _=[`aria-labelledby`,`aria-describedby`],v={key:0,class:`yui-card__decoration`,"aria-hidden":`true`},y={key:1,class:`yui-card__header`},b={key:2,class:`yui-card__body`},x={key:3,class:`yui-card__actions`},S=r({name:`YCard`,__name:`YCard`,props:{title:{default:``},description:{default:``}},setup(t){let n=t,r=l(),o=`yui-card-${h()}`,c=`${o}-title`,u=`${o}-description`,p=e(()=>n.title.trim().length>0||r.title!==void 0),g=e(()=>n.description.trim().length>0||r.description!==void 0);return(e,t)=>(d(),s(`article`,{class:`yui-card`,"aria-labelledby":p.value?c:void 0,"aria-describedby":g.value?u:void 0},[e.$slots.decoration?(d(),s(`div`,v,[m(e.$slots,`decoration`)])):a(``,!0),p.value||g.value?(d(),s(`header`,y,[p.value?(d(),s(`h3`,{key:0,id:c,class:`yui-card__title`},[m(e.$slots,`title`,{},()=>[i(f(n.title),1)])])):a(``,!0),g.value?(d(),s(`p`,{key:1,id:u,class:`yui-card__description`},[m(e.$slots,`description`,{},()=>[i(f(n.description),1)])])):a(``,!0)])):a(``,!0),e.$slots.default?(d(),s(`div`,b,[m(e.$slots,`default`)])):a(``,!0),e.$slots.actions?(d(),s(`div`,x,[m(e.$slots,`actions`)])):a(``,!0)],8,_))}}),C={class:`example-stack`},w=r({__name:`card`,setup(e){return(e,n)=>(d(),s(`div`,C,[p(t(S),{title:`上高地 · 秋日徒步`,description:`10 月 18 日 — 10 月 21 日 · 4 天 3 晚`},{decoration:u(()=>[...n[0]||=[o(`svg`,{class:`example-card-art`,viewBox:`0 0 360 220`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.5`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`,focusable:`false`},[o(`path`,{d:`M0 196 84 104l42 40 58-76 76 88 34-36 66 76`}),o(`path`,{d:`M18 204h324`}),o(`circle`,{cx:`286`,cy:`62`,r:`18`})],-1)]]),actions:u(()=>[p(t(g),{variant:`primary`},{default:u(()=>[...n[1]||=[i(`查看详情`,-1)]]),_:1}),p(t(g),{variant:`secondary`},{default:u(()=>[...n[2]||=[i(`分享行程`,-1)]]),_:1})]),default:u(()=>[n[3]||=o(`p`,{class:`example-body`},`当前：夜航 · 10:00 出发；装饰图形对读屏隐藏。`,-1)]),_:1}),p(t(S),{title:`无装饰卡片`,description:`移除装饰后仍保留标题、说明与操作层次。`},{actions:u(()=>[p(t(g),{variant:`secondary`},{default:u(()=>[...n[4]||=[i(`编辑说明`,-1)]]),_:1})]),default:u(()=>[n[5]||=o(`p`,{class:`example-body`},`静态容器不冒充按钮，内部操作各自拥有独立焦点。`,-1)]),_:1})]))}}),T=`<script setup lang="ts">
import { YButton, YCard } from '@xunserver/yui'
<\/script>

<template>
  <div class="example-stack">
    <YCard title="上高地 · 秋日徒步" description="10 月 18 日 — 10 月 21 日 · 4 天 3 晚">
      <template #decoration>
        <svg
          class="example-card-art"
          viewBox="0 0 360 220"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M0 196 84 104l42 40 58-76 76 88 34-36 66 76" />
          <path d="M18 204h324" />
          <circle cx="286" cy="62" r="18" />
        </svg>
      </template>
      <p class="example-body">当前：夜航 · 10:00 出发；装饰图形对读屏隐藏。</p>
      <template #actions>
        <YButton variant="primary">查看详情</YButton>
        <YButton variant="secondary">分享行程</YButton>
      </template>
    </YCard>
    <YCard title="无装饰卡片" description="移除装饰后仍保留标题、说明与操作层次。">
      <p class="example-body">静态容器不冒充按钮，内部操作各自拥有独立焦点。</p>
      <template #actions>
        <YButton variant="secondary">编辑说明</YButton>
      </template>
    </YCard>
  </div>
</template>
`,E=JSON.parse(`{"title":"YCard","description":"","frontmatter":{},"headers":[],"relativePath":"components/card.md","filePath":"components/card.md"}`),D=Object.assign({name:`components/card.md`},{setup(e){return(e,r)=>{let i=c(`ExamplePreview`);return d(),s(`div`,null,[r[0]||=n("",20),p(i,{code:t(T),scenario:`card`,title:`YCard 示例：标题说明、装饰层与独立操作区`},{default:u(()=>[p(w)]),_:1},8,[`code`])])}}});export{E as __pageData,D as default};