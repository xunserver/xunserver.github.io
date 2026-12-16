import{B as e,Dt as t,Et as n,G as r,J as i,R as a,St as o,U as s,V as c,W as l,ct as u,gt as d,it as f,kt as p,ot as m,q as h,st as g}from"./chunks/framework.uNt2odCc.js";var _=[`aria-label`],v=[`aria-current`,`onClick`],y={key:0,class:`yui-tabbar__icon`,"aria-hidden":`true`},b={class:`yui-tabbar__label`},x=i({name:`YTabbar`,__name:`YTabbar`,props:{label:{},items:{},modelValue:{}},emits:[`update:modelValue`],setup(n,{emit:r}){let i=n,o=r,u=e(()=>{let e=new Set,t=[];for(let n of i.items)e.has(n.id)||(e.add(n.id),t.push(n));return t}),d=e(()=>u.value.some(e=>e.id===i.modelValue)?i.modelValue:null);function h(e){return e===d.value}return(e,n)=>(f(),l(`nav`,{class:`yui-tabbar`,"aria-label":i.label},[(f(!0),l(a,null,m(u.value,n=>(f(),l(`button`,{key:n.id,type:`button`,class:t([`yui-tabbar__item`,{"yui-tabbar__item--active":h(n.id)}]),"aria-current":h(n.id)?`true`:void 0,onClick:e=>function(e){h(e)||u.value.some(t=>t.id===e)&&o(`update:modelValue`,e)}(n.id)},[e.$slots.icon?(f(),l(`span`,y,[g(e.$slots,`icon`,{item:n,active:h(n.id)})])):s(``,!0),c(`span`,b,p(n.label),1)],10,v))),128))],8,_))}}),S={class:`example-stack`},C={class:`example-body`},w={class:`example-tabbar-host`},T={viewBox:`0 0 24 24`,width:`1em`,height:`1em`,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`,focusable:`false`},E={key:0,cx:`12`,cy:`12`,r:`7`},D={key:1,d:`M5 7h14v11H5z`},O=i({__name:`tabbar`,setup(e){let t=[{id:`trip`,label:`行程`},{id:`explore`,label:`探索`},{id:`me`,label:`我的`}],r=o(`trip`);return(e,i)=>(f(),l(`div`,S,[c(`p`,C,`当前选中：`+p(r.value),1),c(`div`,w,[h(n(x),{label:`底部导航示例`,items:t,"model-value":r.value,"onUpdate:modelValue":i[0]||=e=>r.value=e},{icon:d(({item:e})=>[(f(),l(`svg`,T,[e.id===`trip`?(f(),l(`path`,D)):(f(),l(`circle`,E))]))]),_:1},8,[`model-value`])])]))}}),k=`<script setup lang="ts">
import { ref } from 'vue'
import { YTabbar, type YTabbarItem } from '@xunserver/yui'

const items: readonly YTabbarItem[] = [
  { id: 'trip', label: '行程' },
  { id: 'explore', label: '探索' },
  { id: 'me', label: '我的' },
]
const active = ref('trip')
<\/script>

<template>
  <div class="example-stack">
    <p class="example-body">当前选中：{{ active }}</p>
    <div class="example-tabbar-host">
      <YTabbar
        label="底部导航示例"
        :items="items"
        :model-value="active"
        @update:model-value="active = $event"
      >
        <template #icon="{ item }">
          <svg
            viewBox="0 0 24 24"
            width="1em"
            height="1em"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <circle v-if="item.id !== 'trip'" cx="12" cy="12" r="7" />
            <path v-else d="M5 7h14v11H5z" />
          </svg>
        </template>
      </YTabbar>
    </div>
  </div>
</template>
`,A=JSON.parse(`{"title":"YTabbar","description":"","frontmatter":{},"headers":[],"relativePath":"components/tabbar.md","filePath":"components/tabbar.md"}`),j=Object.assign({name:`components/tabbar.md`},{setup(e){return(e,t)=>{let i=u(`ExamplePreview`);return f(),l(`div`,null,[t[0]||=r("",20),h(i,{code:n(k),scenario:`tabbar`,title:`YTabbar 示例：受控选中、图标插槽与长标签`},{default:d(()=>[h(O)]),_:1},8,[`code`])])}}});export{A as __pageData,j as default};