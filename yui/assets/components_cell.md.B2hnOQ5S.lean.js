import{Et as e,G as t,J as n,K as r,St as i,V as a,W as o,ct as s,gt as c,it as l,q as u}from"./chunks/framework.uNt2odCc.js";import{t as d}from"./chunks/YButton-BVC_llzW.C3HOoXdT.js";import{t as f}from"./chunks/cell-DzA4kgb9.D5QpxgIx.js";var p={class:`example-stack`},m=n({__name:`cell`,setup(t){let n=i(0);return(t,i)=>(l(),o(`div`,p,[u(e(f),{title:`集合`,description:`静态行：使用独立操作按钮，不整行触发。`,"current-label":`进行中`},{prefix:c(()=>[...i[2]||=[a(`span`,{class:`yui-cell-group__time`},`08:00`,-1)]]),actions:c(()=>[u(e(d),{variant:`secondary`,onClick:i[0]||=e=>n.value+=1},{default:c(()=>[...i[3]||=[r(`编辑集合`,-1)]]),_:1})]),_:1}),u(e(f),{title:`夜航`,description:`当前行同时提供文字、衬底与 3px 强调边；长说明会换行且不挤出操作按钮。`,current:``,"current-label":`进行中`},{prefix:c(()=>[...i[4]||=[a(`span`,{class:`yui-cell-group__time`},`10:00`,-1)]]),actions:c(()=>[u(e(d),{variant:`secondary`},{default:c(()=>[...i[5]||=[r(`编辑夜航`,-1)]]),_:1})]),_:1}),u(e(f),{title:`可整行操作`,description:`已触发 ${n.value} 次，原生按钮语义与键盘可达。`,actionable:``,onClick:i[1]||=e=>n.value+=1},null,8,[`description`])]))}}),h=`<script setup lang="ts">
import { ref } from 'vue'
import { YButton, YCell } from '@xunserver/yui'

const clicks = ref(0)
<\/script>

<template>
  <div class="example-stack">
    <YCell title="集合" description="静态行：使用独立操作按钮，不整行触发。" current-label="进行中">
      <template #prefix>
        <span class="yui-cell-group__time">08:00</span>
      </template>
      <template #actions>
        <YButton variant="secondary" @click="clicks += 1">编辑集合</YButton>
      </template>
    </YCell>
    <YCell
      title="夜航"
      description="当前行同时提供文字、衬底与 3px 强调边；长说明会换行且不挤出操作按钮。"
      current
      current-label="进行中"
    >
      <template #prefix>
        <span class="yui-cell-group__time">10:00</span>
      </template>
      <template #actions>
        <YButton variant="secondary">编辑夜航</YButton>
      </template>
    </YCell>
    <YCell
      title="可整行操作"
      :description="\`已触发 \${clicks} 次，原生按钮语义与键盘可达。\`"
      actionable
      @click="clicks += 1"
    />
  </div>
</template>
`,g=JSON.parse(`{"title":"YCell","description":"","frontmatter":{},"headers":[],"relativePath":"components/cell.md","filePath":"components/cell.md"}`),_=Object.assign({name:`components/cell.md`},{setup(n){return(n,r)=>{let i=s(`ExamplePreview`);return l(),o(`div`,null,[r[0]||=t("",20),u(i,{code:e(h),scenario:`cell`,title:`YCell 示例：静态行、可操作行、当前项与状态插槽`},{default:c(()=>[u(m)]),_:1},8,[`code`])])}}});export{g as __pageData,_ as default};