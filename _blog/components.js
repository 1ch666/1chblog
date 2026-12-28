import { posts, book, chapters, contacts } from "./data.js";

export const Navigation = {
  props: ["root", "active"],
  data: () => ({
    links: [
      ["文章", "posts/index"],
      ["關於", "about"],
      ["聯絡", "contact"],
    ],
  }),
  template: `<header><nav><a class="logo" aria-label="1ch的部落格首頁" :aria-current="active==='index'?'page':null" :href="root||'./'"><b>1ch</b><span> 的部落格</span></a>
 <a v-for="[name,path] in links" :href="root+path+'.html'" :aria-current="active===path?'page':null">{{name}}</a></nav></header>`,
};

export const Profile = {
  data: () => ({ contacts }),
  template: `<aside class="profile panel">
 <div class="sky"></div><img class="avatar" width="108" height="108" src="1ch.png" alt="1ch 頭像">
 <div class="identity"><strong>1ch</strong><small>@1ch666</small>
 <p>中二中電研副社</p>
 <div class="tags"><span v-for="tag in ['Python','LLM','Web','Git']">{{tag}}</span></div>
 <a class="social" v-for="[id,name,label,url] in contacts" :href="url" rel="noreferrer">
 <img :src="'icons/'+id+'.svg'" width="22" height="22" alt="">{{name}} <span>↗</span></a></div></aside>`,
};

export const Archive = {
  props: ["home"],
  data: () => ({ posts, book, chapters }),
  template: `<a class="feature" :href="(home?'posts/':'')+book.slug+'.html'"><span aria-hidden="true">▤</span><div><small>系列書本 · {{chapters.length}} 章</small><strong>{{book.title}}</strong></div><i>→</i></a>
 <section class="archive panel">
 <div class="heading"><h2>{{home?'最新文章':'所有文章'}}</h2><a v-if="home" href="posts/index.html">全部文章 →</a>
 <input v-else type="search" aria-label="搜尋文章" placeholder="搜尋文章…"></div>
 <a class="row" v-for="p in posts" :href="(home?'posts/':'')+p.slug+'.html'">
 <time>{{p.date.replaceAll('-','/')}}</time><strong>{{p.title}}</strong><span>{{p.tag}}</span><i aria-hidden="true">↗</i></a>
 <p hidden id="empty">找不到符合的文章</p></section>`,
};

export const Rail = {
  props: ["name", "label", "links"],
  template: `<aside class="rail" :class="name"><button :aria-controls="name" aria-expanded="false">{{label}}</button>
 <div :id="name"><h2>{{label}}</h2><a v-for="item in links" :class="'level'+item.level" :href="item.href" :aria-current="item.active?'page':null">{{item.text}}</a></div></aside>`,
};

export const Counter = {
  props: ["slug"],
  template: `<footer>訪問次數 <img :src="'https://count.getloli.com/@1chblog-'+slug+'?theme=3d-num&padding=6&scale=0.8'" width="86" height="20" alt="訪問次數" referrerpolicy="no-referrer"></footer>`,
};
