import{B as e,Et as t,G as n,J as r,K as i,St as a,V as o,W as s,ct as c,dt as l,gt as u,it as d,kt as f,q as p,st as m,ut as h}from"./chunks/framework.uNt2odCc.js";import{t as g}from"./chunks/cell-DzA4kgb9.D5QpxgIx.js";var _={key:0,class:`yui-cell-group__empty`},v={key:1,class:`yui-cell-group__list`},y=r({name:`YCellGroup`,__name:`YCellGroup`,props:{title:{},isEmpty:{type:Boolean,default:!1},emptyText:{default:`暂无内容`}},setup(t,{expose:n}){let r=t,c=l(),u=`yui-cell-group-${h()}-title`,p=a(null),g=e(()=>r.isEmpty||c.default===void 0);return n({focusTitle:function(){p.value?.focus()}}),(e,t)=>(d(),s(`section`,{class:`yui-cell-group`,"aria-labelledby":u},[o(`h3`,{id:u,ref_key:`titleEl`,ref:p,class:`yui-cell-group__title`,tabindex:`-1`},f(r.title),513),g.value?(d(),s(`div`,_,[m(e.$slots,`empty`,{},()=>[i(f(r.emptyText),1)])])):(d(),s(`div`,v,[m(e.$slots,`default`)]))]))}}),b={class:`example-stack`},x=r({__name:`cell-group`,setup(e){return(e,n)=>(d(),s(`div`,b,[p(t(y),{title:`今日安排`},{default:u(()=>[p(t(g),{title:`集合`,description:`时间列等宽对齐，行间分隔仅使用 CSS。`},{prefix:u(()=>[...n[0]||=[o(`span`,{class:`yui-cell-group__time`},`08:00`,-1)]]),_:1}),p(t(g),{title:`夜航`,description:`当前行同时展示亮边、衬底与状态文字。`,current:``,"current-label":`进行中`},{prefix:u(()=>[...n[1]||=[o(`span`,{class:`yui-cell-group__time`},`10:00`,-1)]]),_:1})]),_:1}),p(t(y),{title:`已归档`,"is-empty":``})]))}}),S=`<script setup lang="ts">
import { YCell, YCellGroup } from '@xunserver/yui'
<\/script>

<template>
  <div class="example-stack">
    <YCellGroup title="今日安排">
      <YCell title="集合" description="时间列等宽对齐，行间分隔仅使用 CSS。">
        <template #prefix>
          <span class="yui-cell-group__time">08:00</span>
        </template>
      </YCell>
      <YCell
        title="夜航"
        description="当前行同时展示亮边、衬底与状态文字。"
        current
        current-label="进行中"
      >
        <template #prefix>
          <span class="yui-cell-group__time">10:00</span>
        </template>
      </YCell>
    </YCellGroup>
    <YCellGroup title="已归档" is-empty />
  </div>
</template>
`,C=JSON.parse(`{"title":"YCellGroup","description":"","frontmatter":{},"headers":[],"relativePath":"components/cell-group.md","filePath":"components/cell-group.md"}`),w=Object.assign({name:`components/cell-group.md`},{setup(e){return(e,r)=>{let i=c(`ExamplePreview`);return d(),s(`div`,null,[r[0]||=n("",23),p(i,{code:t(S),scenario:`cell-group`,title:`YCellGroup 示例：标题、空态切换与行列表`},{default:u(()=>[p(x)]),_:1},8,[`code`])])}}});export{C as __pageData,w as default};