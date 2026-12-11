// queries.csv of the course practice site (街角单车工坊), copied from jr-ai-learning
// apps/app/src/react-app/domains/career/content/thirty-days/seo-with-ai-materials.ts (queriesZh):
// Search Console performance report, queries, 2026-08-01 to 2026-10-31 (Pacific Time), sorted by clicks.

/** `position` keeps the file's text ("8.0" stays "8.0"). */
export type QueryRow = { q: string; clicks: number; impressions: number; ctr: string; position: string; rank: number };

export const QUERIES_CSV = `Top queries,Clicks,Impressions,CTR,Position
附近 自行车 保养,96,1480,6.5%,3.8
自行车保养多少钱,88,1720,5.1%,5.9
自行车爆胎怎么补,74,1690,4.4%,6.8
自行车维修店,58,1260,4.6%,4.6
单车调校 价格,52,980,5.3%,6.1
单车维修 预约,47,390,12.1%,2.7
刹车调整 服务,33,920,3.6%,8.8
自行车多久保养一次,31,3240,1.0%,8.4
补胎工具 怎么用,29,640,4.5%,8.0
自行车刹车片多久换,27,610,4.4%,9.2
电动自行车保养,21,1180,1.8%,12.7
轮组调圈,19,610,3.1%,10.4
自行车保养清单,14,1050,1.3%,9.7
真空胎和内胎哪个好,12,1410,0.9%,15.2
链条多久清洗一次,11,1470,0.7%,10.1
自行车掉链 跳档,9,880,1.0%,17.9
真空胎值得换吗,8,760,1.1%,13.9
碟刹异响,6,1320,0.5%,21.7
夏季保养优惠,5,350,1.4%,11.6
碟刹异响怎么处理,3,840,0.4%,23.4
冬天自行车怎么存放,2,540,0.4%,26.8`;

export const QUERIES: QueryRow[] = QUERIES_CSV.split("\n").slice(1).map((line) => {
  const [q, clicks, impressions, ctr, position] = line.split(",");
  return { q, clicks: Number(clicks), impressions: Number(impressions), ctr, position, rank: Number(position) };
});

export const query = (q: string) => {
  const row = QUERIES.find((item) => item.q === q);
  if (!row) throw new Error(`not in queries.csv: ${q}`);
  return row;
};
