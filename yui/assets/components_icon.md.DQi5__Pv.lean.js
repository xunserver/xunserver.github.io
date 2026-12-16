import{B as e,Et as t,G as n,J as r,R as i,V as a,W as o,ct as s,gt as c,it as l,ot as u,q as d}from"./chunks/framework.uNt2odCc.js";import{t as f}from"./chunks/check.CwCYw6fo.js";import{t as p}from"./chunks/error.DUCp5AMd.js";import{t as m}from"./chunks/spinner.C7WTldsl.js";var h=[`width`,`height`,`role`,`aria-label`,`aria-hidden`],g=[`cx`,`cy`,`r`],_=[`d`],v=r({name:`YIcon`,__name:`YIcon`,props:{glyph:{},size:{default:`1em`},label:{default:``}},setup(t){let n=t,r=e(()=>typeof n.size==`number`?`${n.size}px`:n.size),a=e(()=>n.label.trim()),s=e(()=>a.value.length>0);return(e,t)=>(l(),o(`svg`,{class:`yui-icon`,viewBox:`0 0 24 24`,width:r.value,height:r.value,fill:`none`,stroke:`currentColor`,"stroke-width":`1.8`,"stroke-linecap":`round`,"stroke-linejoin":`round`,role:s.value?`img`:void 0,"aria-label":s.value?a.value:void 0,"aria-hidden":s.value?void 0:`true`,focusable:`false`},[(l(!0),o(i,null,u(n.glyph.nodes,(e,t)=>(l(),o(i,{key:t},[e.tag===`circle`?(l(),o(`circle`,{key:0,cx:e.cx,cy:e.cy,r:e.r},null,8,g)):(l(),o(`path`,{key:1,d:e.d},null,8,_))],64))),128))],8,h))}}),y={class:`example-stack`},b={class:`example-row`},x={class:`example-icon-item`},S={class:`example-icon-item`},C={class:`example-icon-item`},w={class:`example-row`},T={class:`example-icon-item example-icon-item--label`},E=r({__name:`icon`,setup(e){return(e,n)=>(l(),o(`div`,y,[a(`div`,b,[a(`span`,x,[d(t(v),{glyph:t(f),size:24},null,8,[`glyph`]),n[0]||=a(`span`,null,`勾号（装饰）`,-1)]),a(`span`,S,[d(t(v),{glyph:t(p),size:24},null,8,[`glyph`]),n[1]||=a(`span`,null,`错误（装饰）`,-1)]),a(`span`,C,[d(t(v),{glyph:t(m),size:32},null,8,[`glyph`]),n[2]||=a(`span`,null,`加载（静态缺口）`,-1)])]),a(`div`,w,[a(`span`,T,[d(t(v),{glyph:t(f),size:20,label:`已完成`},null,8,[`glyph`]),n[3]||=a(`span`,null,`带可读名称：已完成`,-1)])])]))}}),D=`<script setup lang="ts">
import { YIcon } from '@xunserver/yui'
import { checkGlyph } from '@xunserver/yui/icons/check'
import { errorGlyph } from '@xunserver/yui/icons/error'
import { spinnerGlyph } from '@xunserver/yui/icons/spinner'
<\/script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <span class="example-icon-item">
        <YIcon :glyph="checkGlyph" :size="24" />
        <span>勾号（装饰）</span>
      </span>
      <span class="example-icon-item">
        <YIcon :glyph="errorGlyph" :size="24" />
        <span>错误（装饰）</span>
      </span>
      <span class="example-icon-item">
        <YIcon :glyph="spinnerGlyph" :size="32" />
        <span>加载（静态缺口）</span>
      </span>
    </div>
    <div class="example-row">
      <span class="example-icon-item example-icon-item--label">
        <YIcon :glyph="checkGlyph" :size="20" label="已完成" />
        <span>带可读名称：已完成</span>
      </span>
    </div>
  </div>
</template>
`,O=JSON.parse(`{"title":"YIcon","description":"","frontmatter":{},"headers":[],"relativePath":"components/icon.md","filePath":"components/icon.md"}`),k=Object.assign({name:`components/icon.md`},{setup(e){return(e,r)=>{let i=s(`ExamplePreview`);return l(),o(`div`,null,[r[0]||=n("",21),d(i,{code:t(D),scenario:`icon`,title:`YIcon 示例：单图导入、24 画布装饰/传意与尺寸`},{default:c(()=>[d(E)]),_:1},8,[`code`])])}}});export{O as __pageData,k as default};