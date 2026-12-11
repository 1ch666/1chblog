(function () {
  var book = [
    { href: "python-ml-dl-web.html", label: "書本總頁面", short: "總覽" },
    { href: "python-basics.html", label: "Python 基礎語法", short: "第一部分" },
    { href: "python-algorithms.html", label: "Python 演算法基礎", short: "第二部分" },
    { href: "flask-web.html", label: "Flask 網站開發", short: "第三部分" },
    { href: "python-data-analysis.html", label: "Python 資料處理與分析", short: "第四部分" },
    { href: "machine-learning.html", label: "機器學習", short: "第五部分" }
  ];

  var main = document.querySelector("main.layout");
  if (!main) return;
  main.classList.remove("layout-single");
  main.classList.add("book-layout");

  var current = location.pathname.split("/").pop() || "python-ml-dl-web.html";
  var sidebar = document.createElement("aside");
  sidebar.className = "book-sidebar";
  sidebar.setAttribute("aria-label", "書本章節");

  var toggle = document.createElement("button");
  toggle.className = "book-toggle";
  toggle.type = "button";
  toggle.textContent = "章節";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "book-nav-list");
  sidebar.appendChild(toggle);

  var panel = document.createElement("div");
  panel.className = "book-sidebar-panel";
  var title = document.createElement("h2");
  title.className = "book-sidebar-title";
  title.textContent = "書本章節";
  panel.appendChild(title);

  var nav = document.createElement("nav");
  nav.className = "book-nav-list";
  nav.id = "book-nav-list";
  nav.setAttribute("aria-label", "書本章節導覽");
  book.forEach(function (chapter) {
    var link = document.createElement("a");
    link.className = "book-nav-link";
    link.href = chapter.href;
    link.innerHTML = "<span>" + chapter.short + "</span><strong>" + chapter.label + "</strong>";
    if (chapter.href === current) {
      link.classList.add("is-current");
      link.setAttribute("aria-current", "page");
    }
    link.addEventListener("click", function () {
      sidebar.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
    nav.appendChild(link);
  });
  panel.appendChild(nav);
  sidebar.appendChild(panel);
  main.insertBefore(sidebar, main.firstChild);

  if (!main.querySelector(".toc-sidebar")) {
    var bookToc = document.createElement("aside");
    bookToc.className = "book-toc-sidebar";
    bookToc.setAttribute("aria-label", "書本目錄");
    var bookTocTitle = document.createElement("h2");
    bookTocTitle.className = "book-sidebar-title";
    bookTocTitle.textContent = "書本目錄";
    bookToc.appendChild(bookTocTitle);
    var bookTocList = document.createElement("nav");
    bookTocList.className = "book-toc-list";
    bookTocList.setAttribute("aria-label", "書本目錄導覽");
    book.forEach(function (chapter) {
      var chapterLink = document.createElement("a");
      chapterLink.className = "book-toc-link";
      chapterLink.href = chapter.href;
      chapterLink.textContent = chapter.label;
      if (chapter.href === current) chapterLink.classList.add("is-current");
      bookTocList.appendChild(chapterLink);
    });
    bookToc.appendChild(bookTocList);
    main.appendChild(bookToc);
  }

  toggle.addEventListener("click", function () {
    var open = sidebar.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  document.addEventListener("click", function (event) {
    if (sidebar.classList.contains("is-open") && !sidebar.contains(event.target)) {
      sidebar.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}());
