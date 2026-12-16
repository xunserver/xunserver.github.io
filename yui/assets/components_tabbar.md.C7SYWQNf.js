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
`,A=JSON.parse(`{"title":"YTabbar","description":"","frontmatter":{},"headers":[],"relativePath":"components/tabbar.md","filePath":"components/tabbar.md"}`),j=Object.assign({name:`components/tabbar.md`},{setup(e){return(e,t)=>{let i=u(`ExamplePreview`);return f(),l(`div`,null,[t[0]||=r(`<h1 id="ytabbar" tabindex="-1">YTabbar <a class="header-anchor" href="#ytabbar" aria-label="Permalink to “YTabbar”">​</a></h1><h2 id="usage" tabindex="-1">用途 <a class="header-anchor" href="#usage" aria-label="Permalink to “用途”">​</a></h2><p>固定底部导航栏：在 <code>&lt;nav aria-label&gt;</code> 中渲染每项一个原生按钮，支持受控选中、图标作用域插槽、唯一当前项标记、安全区适配与 44px 触控高度；组件不重复绑定键盘处理，完全依赖原生按钮语义。</p><h2 id="import" tabindex="-1">导入 <a class="header-anchor" href="#import" aria-label="Permalink to “导入”">​</a></h2><div class="language-ts" dir="ltr"><button title="Copy code" data-copied="Copied" class="copy"></button><span class="lang">ts</span><pre class="shiki shiki-themes github-light github-dark" style="--shiki-light:#24292e;--shiki-dark:#e1e4e8;--shiki-light-bg:#fff;--shiki-dark-bg:#24292e;" tabindex="0" dir="ltr"><code><span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">// 根入口</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { YTabbar } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;@xunserver/yui&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;@xunserver/yui/style.css&#39;</span></span>
<span class="line"></span>
<span class="line"><span style="--shiki-light:#62687b;--shiki-dark:#818e99;">// 或按需子路径</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#24292E;--shiki-dark:#E1E4E8;"> { YTabbar } </span><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">from</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;@xunserver/yui/tabbar&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;@xunserver/yui/theme.css&#39;</span></span>
<span class="line"><span style="--shiki-light:#c62739;--shiki-dark:#F97583;">import</span><span style="--shiki-light:#032F62;--shiki-dark:#9ECBFF;"> &#39;@xunserver/yui/tabbar/style.css&#39;</span></span></code></pre></div><h2 id="props" tabindex="-1">Props <a class="header-anchor" href="#props" aria-label="Permalink to “Props”">​</a></h2><table tabindex="0"><thead><tr><th>属性</th><th>类型</th><th>默认</th><th>说明</th></tr></thead><tbody><tr><td><code>label</code></td><td><code>string</code></td><td>必填</td><td>导航区可访问名称，输出为 <code>nav[aria-label]</code>。</td></tr><tr><td><code>items</code></td><td><code>readonly { id: string; label: string }[]</code></td><td>必填</td><td>导航项；以 <code>id</code> 作为稳定 key，重复 <code>id</code> 以首次出现为准。</td></tr><tr><td><code>modelValue</code></td><td><code>string</code></td><td>必填</td><td>当前选中项 id；无效/不存在的 id 不自动选中任何项。</td></tr></tbody></table><h2 id="events" tabindex="-1">事件 <a class="header-anchor" href="#events" aria-label="Permalink to “事件”">​</a></h2><table tabindex="0"><thead><tr><th>事件</th><th>参数</th><th>时机</th></tr></thead><tbody><tr><td><code>update:modelValue</code></td><td><code>id: string</code></td><td>激活新的项时发一次；激活当前项零次更新；受控组件不自行改写选中态，宿主拒绝回写时保持原选中。</td></tr></tbody></table><h2 id="slots" tabindex="-1">插槽 <a class="header-anchor" href="#slots" aria-label="Permalink to “插槽”">​</a></h2><table tabindex="0"><thead><tr><th>插槽</th><th>作用域参数</th><th>说明</th></tr></thead><tbody><tr><td><code>icon</code></td><td><code>{ item: { id: string; label: string }, active: boolean }</code></td><td>自定义每项图标；图标容器由组件标记 <code>aria-hidden</code>，不参与可访问名称。</td></tr></tbody></table><h2 id="a11y" tabindex="-1">可访问名称与键盘 <a class="header-anchor" href="#a11y" aria-label="Permalink to “可访问名称与键盘”">​</a></h2><ul><li><code>&lt;nav aria-label=&quot;&lt;label&gt;&quot;&gt;</code> 内每项为原生 <code>&lt;button type=&quot;button&quot;&gt;</code>，可访问名称来自项的 <code>label</code>；图标容器 <code>aria-hidden</code>，不重复播报。</li><li>唯一当前项有 <code>aria-current=&quot;true&quot;</code>，并显示 2px <code>--yui-accent</code> 选中短线；无选中项时不伪造选中。</li><li>键盘：Tab 逐项聚焦，Enter/Space 由原生按钮激活一次；组件不绑定额外键盘处理，避免重复触发。</li><li>固定底栏使用 <code>--yui-z-sticky</code>，含左右/底部 <code>env(safe-area-inset-*)</code> 安全区；长标签换行。</li></ul><h2 id="tokens" tabindex="-1">设计 token <a class="header-anchor" href="#tokens" aria-label="Permalink to “设计 token”">​</a></h2><p><code>--yui-accent</code>、<code>--yui-surface</code>、<code>--yui-text</code>、<code>--yui-muted</code>、<code>--yui-divider</code>、<code>--yui-focus</code>、<code>--yui-focus-ring-width</code>、<code>--yui-touch-target</code>、<code>--yui-z-sticky</code>、<code>--yui-font-size-caption</code>、<code>--yui-line-height-body</code>、<code>--yui-font-family</code>。</p><h2 id="states" tabindex="-1">状态表 <a class="header-anchor" href="#states" aria-label="Permalink to “状态表”">​</a></h2><table tabindex="0"><thead><tr><th>状态</th><th>行为</th></tr></thead><tbody><tr><td>默认</td><td>全部项未选中（当 <code>modelValue</code> 无效或为空）；显示导航按钮与标签。</td></tr><tr><td>选中（selected）</td><td>唯一匹配 <code>id</code> 的项设置 <code>aria-current=&quot;true&quot;</code> 并显示 2px <code>--yui-accent</code> 短线；点击当前项零更新。</td></tr><tr><td>按下（pressed）</td><td>跟随原生按钮按压反馈；激活新项才发一次更新。</td></tr><tr><td>聚焦（focus）</td><td>每项可 Tab 聚焦，使用 <code>--yui-focus</code> 2px 焦点环。</td></tr><tr><td>禁用（disabled）</td><td>不适用（Tabbar 无单项禁用 prop；需要禁用请由宿主限制交互或改用其他布局）。</td></tr><tr><td>加载（loading）</td><td>不适用（可在导航外展示加载/状态文案）。</td></tr><tr><td>错误（error）</td><td>不适用。</td></tr></tbody></table><h2 id="boundaries" tabindex="-1">边界与约束 <a class="header-anchor" href="#boundaries" aria-label="Permalink to “边界与约束”">​</a></h2><ul><li>纯受控：宿主必须回写 <code>modelValue</code>；宿主拒绝回写时当前态不变，组件不会自行切换。</li><li><code>items</code> 重复 <code>id</code> 以首次出现为准；空数组或无效 <code>modelValue</code> 不渲染选中项。</li><li>固定底栏不负责为页面内容自动占位；宿主必须按实测底栏高度（含安全区）为内容预留底部空间；文档示例用容器隔离固定定位便于预览。</li><li>图标容器为 <code>aria-hidden</code>；导航项的可访问名称始终由 <code>label</code> 提供，图标插槽不要放可交互元素。</li><li>无 <code>v-model</code> 之外的选中事件；切换后的内容渲染与路由由宿主负责。</li></ul><h2 id="example" tabindex="-1">可复制运行示例 <a class="header-anchor" href="#example" aria-label="Permalink to “可复制运行示例”">​</a></h2>`,20),h(i,{code:n(k),scenario:`tabbar`,title:`YTabbar 示例：受控选中、图标插槽与长标签`},{default:d(()=>[h(O)]),_:1},8,[`code`])])}}});export{A as __pageData,j as default};