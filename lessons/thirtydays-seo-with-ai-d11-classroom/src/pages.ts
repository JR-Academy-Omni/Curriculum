// The course practice site (街角单车工坊) pages used on Day 11, copied from jr-ai-learning
// apps/app/src/react-app/domains/career/content/thirty-days/seo-with-ai-materials.ts (Chinese site files).
// SITE there is "https://www.example.com/".

export const PAGES_HTML: Record<"guide-1.html" | "pricing.html" | "services.html", string> = {
  "guide-1.html": `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>博客文章</title>
<meta name="description" content="街角单车工坊">
<link rel="canonical" href="https://www.example.com/guide-1.html">
</head>
<body>
<h3>前言</h3>
<p>在当今快速发展的时代，骑行已经成为越来越多人的生活方式。无论你是初学者还是资深骑友，单车保养都是至关重要的。让我们一起深入探讨这个话题吧！</p>
<p>单车就像我们的好朋友，需要我们用心呵护。只有全面掌握保养知识，才能让爱车始终保持最佳状态。</p>
<h1>自行车多久保养一次？</h1>
<p>我们店的建议：每周骑 3 次以上通勤的，每 3 个月做一次常规保养；周末偶尔骑的，每 6 个月一次；每年做一次全面保养。下雨天骑过之后，当天把链条擦干再上油。</p>
<img src="images/IMG_4821.jpg">
<h3>刹车片</h3>
<p>刹车片剩不到 1.5 毫米就要换。刹车时有金属摩擦声，说明已经磨到底了。</p>
<img src="images/IMG_4835.jpg">
<h3>链条</h3>
<p>每骑 300 公里左右清洗一次链条，雨天骑过就提前。</p>
<img src="images/IMG_4840.jpg" alt="自行车 自行车维修 自行车保养 便宜 最好">
<h3>轮胎气压</h3>
<p>公路车一般 70–100 psi，山地车 25–35 psi，以外胎侧面印的范围为准。</p>
<img src="images/DSC00912.jpg" alt="图片">
<h2>变速</h2>
<p>换挡时有咔咔声或者跳档，先别自己拧，越拧越乱。</p>
<img src="images/screenshot-2026-07-02.png">
<p>总之，定期保养非常重要，希望这篇文章对你有所帮助！</p>
</body>
</html>`,
  "pricing.html": `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>街角单车工坊</title>
</head>
<body>
<header><a href="index.html">街角单车工坊</a> | <a href="services.html">服务</a> | <a href="pricing.html">价格</a></header>
<h1>价格</h1>
<table>
<tr><th>项目</th><th>价格（澳元，含 GST）</th><th>时长</th></tr>
<tr><td>常规保养</td><td>$89</td><td>约 60 分钟</td></tr>
<tr><td>全面保养（含拆洗传动）</td><td>$169</td><td>约 2.5 小时</td></tr>
<tr><td>补胎（人工，不含内胎）</td><td>$20</td><td>约 20 分钟</td></tr>
<tr><td>刹车调整（每个）</td><td>$25</td><td>约 15 分钟</td></tr>
<tr><td>变速调整</td><td>$35</td><td>约 20 分钟</td></tr>
<tr><td>轮组调圈（每个）</td><td>$30</td><td>约 30 分钟</td></tr>
<tr><td>电动自行车保养</td><td>$119</td><td>约 90 分钟</td></tr>
</table>
<p>零件另算，换之前先打电话告诉你价格。</p>
<img src="images/price-card-1.png"><img src="images/price-card-2.png">
<p><a href="booking.html">点击这里</a>预约。</p>
</body>
</html>`,
  "services.html": `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>街角单车工坊</title>
<meta name="description" content="街角单车工坊">
<link rel="canonical" href="https://www.example.com/services.html">
</head>
<body>
<header><a href="index.html">街角单车工坊</a> | <a href="services.html">服务</a> | <a href="pricing.html">价格</a></header>
<h1>服务项目</h1>
<h2>常规保养</h2>
<p>检查并调整刹车和变速，清洗润滑链条，检查轮胎气压和磨损，拧紧全车螺丝。约 60 分钟。</p>
<h2>补胎和换胎</h2>
<p>内胎补洞或更换，外胎更换，真空胎补液。约 20 分钟。</p>
<h2>刹车调整</h2>
<p>碟刹和圈刹都能做：调整、换刹车片、处理异响。</p>
<h2>变速调整</h2>
<p>跳档、掉链、换挡不顺。</p>
<h2>轮组调圈</h2>
<p>轮子摆动、辐条松了。</p>
<h2>电动自行车保养</h2>
<p>机械部分同常规保养；电机和电池只做外观检查，不拆修。</p>
<p><a href="booking.html">点击这里</a>预约。</p>
</body>
</html>`,
};
