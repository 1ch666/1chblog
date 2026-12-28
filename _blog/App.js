import * as components from "./components.js";
import { book, chapters, contacts } from "./data.js";

export default {
  components,
  props: ["page", "post", "html", "items", "root", "title"],
  data: () => ({ book, chapters, contacts }),
  computed: {
    home() {
      return this.page === "index";
    },
    books() {
      return [book, ...chapters].map((p, i) => ({
        text: i ? (i > 4 ? "5." + (i - 4) : "0" + i) + "　" + p.title : "書本總覽",
        href: p.slug + ".html",
        active: p.slug === this.post.slug,
      }));
    },
  },
  template: `
 <Navigation :root="root" :active="post?'posts/index':page"/>
 <nav v-if="!home" class="crumbs" aria-label="麵包屑">
   <a :href="root||'./'">首頁</a>
   <a v-if="post" href="index.html">文章</a>
   <a v-if="post && books.some(b=>b.active) && post.slug!==book.slug" :href="book.slug+'.html'">書本總覽</a>
   <span aria-current="page">{{title}}</span>
 </nav>
 <main v-if="post" class="reader" :class="{book:books.some(b=>b.active)}">
   <Rail v-if="books.some(b=>b.active)" name="books" label="書籍" :links="books"/>
   <article class="panel"><time>{{post.date}}</time><h1>{{post.title}}</h1>
    <section v-if="post.slug===book.slug">
      <h2>基礎語法／基本概念章節</h2>
      <template v-for="(chapter,i) in chapters">
        <h2 v-if="i===4">第五部分：機器學習</h2>
        <a class="chapter" :id="chapter.slug" :href="chapter.slug+'.html'">{{books[i+1].text}} →</a>
      </template>
    </section>
    <div v-else id="doc" v-html="html"></div>
    <Counter :slug="post.slug===book.slug?'python-book':post.slug"/>
   </article>
   <div class="reading-tools">
     <progress aria-label="閱讀進度" max="100" value="0"></progress>
     <button type="button" aria-label="回到頁首">↑</button>
   </div>
   <Rail name="toc" label="目錄" :links="items"/>
 </main>
 <main v-else class="hub" :class="{single:root, biography:page==='about'}">
   <Profile v-if="!root"/>
   <div class="column">
    <template v-if="home">
     <dialog class="intro" aria-label="歡迎來到1ch的部落格">
       <b aria-hidden="true"></b>
       <button>Skip</button>
     </dialog>
     <section class="hero"><small>HELLO, WORLD!</small>
       <h1 aria-label="1ch的部落格"><em v-for="(letter,i) in '1ch的部落格'" :style="{'--i':i}">{{letter}}</em><span>_</span></h1>
       <p>喜歡寫程式，探索 LLM 和網頁前後端。<br>這裡收錄我的自學筆記。</p>
       <a class="primary" href="about.html">關於我 →</a><a href="contact.html">聯絡我 ↗</a>
     </section>
    </template>
    <template v-if="home||root">
     <Archive :home="home"/>
     <Counter v-if="home" slug="home"/>
    </template>
    <section class="panel info" v-else-if="page==='about'"><h1>關於我</h1>
    <p>大家好我是中二中電研副社✨，不會左腳踩右腳飛去你家敲代碼，也不會360度旋轉跳躍加滑鏟帶你從git入門到入土，本人熱愛學習程式相關的東西ex:LLM、網頁前後端。</p>
    <a class="primary" href="contact.html">聯絡我 →</a></section>
    <section class="panel info" v-else><h1>聯絡我</h1>
     <a class="social" v-for="[id,name,label,url] in contacts" :href="url" rel="noreferrer"><img :src="'icons/'+id+'.svg'" width="22" height="22" alt="">{{name}} <span>{{label}} ↗</span></a>
    </section>
   </div>
 </main>`,
};
