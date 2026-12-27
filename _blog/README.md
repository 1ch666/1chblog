# 1ch 部落格

在此目錄執行 `npm ci`，再執行 `npm run build`。使用 Node.js 24。
Vue 在建置時輸出 HTML 到 ../我的部落格，原始碼和輸出一起提交，維持原本的 Pages 網址。

- App.js、components.js：頁面與共用元件。
- data.js：文章清單、章節順序和聯絡資料。
- content/：只放可信的文章正文 HTML，不放整頁或腳本。標題加 id 會自動建立目錄。
- ../我的部落格/posts/assets/：圖片。在正文以 assets/文章代號/檔名 引用。
- ../我的部落格/style.css、site.js：共用樣式和瀏覽器互動。

新增文章時，以相同的 slug 在 data.js 登記並建立 content/slug.html，重新建置。不要直接編輯輸出的 HTML。
