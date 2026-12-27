export const posts = [
  ["git-notes", "Git 自學筆記", "12-11", "Git"],
  ["machine-learning", "機器學習", "11-25", "ML"],
  ["python-data-analysis", "Python 資料處理與分析", "10-17", "Python"],
  ["python-basics", "Python 基礎語法", "10-12", "Python"],
  ["flask-web", "Flask 網站開發", "08-11", "Flask"],
  ["frontend-web", "網頁前端開發", "06-28", "Web"],
  ["python-algorithms", "Python 演算法基礎", "06-21", "Python"],
].map(([slug, title, date, tag]) => ({
  slug,
  title,
  date: "2026-" + date,
  tag,
}));
export const book = {
  slug: "python-ml-dl-web",
  title: "Python／機器學習／深度學習／資料處理／網頁開發",
  date: "2026-10-17",
};
export const chapters = [
  "python-basics",
  "python-algorithms",
  "flask-web",
  "python-data-analysis",
  "machine-learning",
].map((id) => posts.find((p) => p.slug === id));
export const contacts = [
  ["instagram", "Instagram", "@10_yyyi", "https://www.instagram.com/10_yyyi/"],
  ["email", "Email", "yichengc869@gmail.com", "mailto:yichengc869@gmail.com"],
  ["discord", "Discord", "加入伺服器", "https://discord.gg/eE3muFnU"],
];
