// The first page of 30 天零基础编程 (folder my-first-page, Day 1–5), copied word for word from the
// course text: jr-ai-learning apps/app/src/react-app/domains/career/content/thirty-days/coding-from-zero-code.ts
// (the Chinese edition). The page a learner downloads on Day n is the finished page of Day n−1.

const MDN_HTML = "https://developer.mozilla.org/zh-CN/docs/Web/HTML";
export const MDN_CSS = "https://developer.mozilla.org/zh-CN/docs/Web/CSS";

/** Day 1 result: the page the Day 1 classroom deck shows. */
export const firstPage = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <title>小飞</title>
</head>
<body>
  <h1>小飞</h1>
  <p>我是小飞老师，今天陪你写出第一个网页。</p>
</body>
</html>
`;

function commentedPage(edited: boolean, styled: boolean): string {
  const heading = edited ? "你好，我是小飞" : "小飞";
  const image = edited
    ? `<img src="cat.jpg" alt="我家的猫" width="200">`
    : `<img src="photo.jpg" alt="小飞的照片" width="200">`;
  const link = edited
    ? `<a href="${MDN_CSS}">下一步要学的 CSS 资料</a>`
    : `<a href="${MDN_HTML}">我在看的 HTML 入门资料</a>`;
  const style = styled ? `
  <!-- 样式：控制颜色、字号和留白。style 里面的注释要用 /* */，不用这种尖括号注释 -->
  <style>
    body {
      background: #fffef7;   /* 背景：暖白色 */
      color: #1f2430;        /* 文字：深灰蓝 */
      font-size: 18px;       /* 正文字号 */
      line-height: 1.7;      /* 行距 */
      max-width: 640px;      /* 内容最宽 640 像素，太宽读着累 */
      margin: 40px auto;     /* 上下留 40 像素，左右自动居中 */
      padding: 0 16px;       /* 左右再留一点边 */
    }
    h1 {
      color: #2f6f4f;        /* 标题：深绿色 */
      font-size: 40px;       /* 标题字号 */
    }
    img {
      border-radius: 12px;   /* 图片圆角 */
    }
  </style>` : "";
  return `<!DOCTYPE html> <!-- 告诉浏览器：下面是一个网页 -->
<html lang="zh-CN"> <!-- 网页从这里开始；lang 说明页面主要用中文 -->
<head> <!-- head 里是给浏览器看的信息，不显示在页面上 -->
  <meta charset="UTF-8"> <!-- 用 UTF-8 读文字，中文才不会变成乱码 -->
  <title>小飞</title> <!-- 浏览器标签上显示的名字 -->${style}
</head> <!-- head 到这里结束 -->
<body> <!-- body 里的东西才会显示在页面上 -->
  <h1>${heading}</h1> <!-- 标题：页面上最大的那行字 -->
  <p>我是小飞老师，今天陪你写出第一个网页。</p> <!-- 段落：一段正文 -->
  ${image} <!-- ${edited
    ? "图片：显示同一个文件夹里的 cat.jpg；alt 是图片打不开时显示的字"
    : "图片：显示同一个文件夹里的 photo.jpg；alt 是图片打不开时显示的字"} -->
  <p>${link}</p> <!-- 链接：点一下就打开 href 里的网址 -->
</body> <!-- body 到这里结束 -->
</html> <!-- 整个网页到这里结束 -->
`;
}

/** Day 2 result: an image and a link added, every line commented. */
export const commentedFirstPage = commentedPage(false, false);
/** Day 3 result: heading, image and link changed by hand. */
export const editedFirstPage = commentedPage(true, false);
/** Day 4 result (and the page restored at the end of Day 5): the same page with styles. */
export const styledFirstPage = commentedPage(true, true);

/** The lines of a file, 1-based: `lineOf(code, n)`. */
export const lineOf = (code: string, n: number) => code.split("\n")[n - 1] ?? "";
