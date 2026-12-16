import{Et as e,G as t,J as n,St as r,W as i,ct as a,gt as o,it as s,q as c}from"./chunks/framework.uNt2odCc.js";import{t as l}from"./chunks/switch-Bh5iwAYl.CZbu0aR8.js";var u={class:`example-stack`},d=n({__name:`switch`,setup(t){let n=r(!0),a=r(!1),o=r(!0);return(t,r)=>(s(),i(`div`,u,[c(e(l),{label:`出发提醒（开）`,"model-value":n.value,"onUpdate:modelValue":r[0]||=e=>n.value=e},null,8,[`model-value`]),c(e(l),{label:`共享位置（关）`,"model-value":a.value,"onUpdate:modelValue":r[1]||=e=>a.value=e},null,8,[`model-value`]),c(e(l),{label:`禁用开关`,"model-value":o.value,disabled:``},null,8,[`model-value`])]))}}),f=`<script setup lang="ts">
import { ref } from 'vue'
import { YSwitch } from '@xunserver/yui'

const reminder = ref(true)
const share = ref(false)
const locked = ref(true)
<\/script>

<template>
  <div class="example-stack">
    <YSwitch
      label="出发提醒（开）"
      :model-value="reminder"
      @update:model-value="reminder = $event"
    />
    <YSwitch label="共享位置（关）" :model-value="share" @update:model-value="share = $event" />
    <YSwitch label="禁用开关" :model-value="locked" disabled />
  </div>
</template>
`,p=JSON.parse(`{"title":"YSwitch","description":"","frontmatter":{},"headers":[],"relativePath":"components/switch.md","filePath":"components/switch.md"}`),m=Object.assign({name:`components/switch.md`},{setup(n){return(n,r)=>{let l=a(`ExamplePreview`);return s(),i(`div`,null,[r[0]||=t("",20),c(l,{code:e(f),scenario:`switch`,title:`YSwitch 示例：受控开关与禁用状态`},{default:o(()=>[c(d)]),_:1},8,[`code`])])}}});export{p as __pageData,m as default};