// Lesson material copied word for word from jr-ai-learning coding-from-zero-days-4.ts (cfz-tool-spec, origin/main, 2026-12-11).
// Do not edit by hand: the deck must show exactly what the Day page hands out.

/** spec-questions.md */
export const SPEC_QUESTIONS = "# 写说明前先回答这 5 个问题\n\n1. 你最想知道自己什么钱花得多？（比如：吃饭、打车、网购）\n2. 记一笔账时，你愿意填几样东西？超过 4 样，大多数人第三天就不记了。\n3. 记完以后，你想一眼看到什么？（总共花了多少？每类花了多少？）\n4. 哪些功能听起来很好，但没有它你也能每天记一笔？\n5. 这个工具只给你自己用，还是要和别人一起用？\n";

/** tool-spec.md as handed out (starter). */
export const SPEC_STARTER = "# 记账小工具说明（第一版）\n\n## 它帮我解决什么\n\n\n## 每一笔记什么（最多 5 个字段）\n\n| 字段 | 填什么 | 长什么样 |\n|---|---|---|\n|  |  |  |\n\n## 记完想看到什么汇总\n\n- \n\n## 第一版不做的事\n\n1. \n2. \n3. \n";

/** tool-spec-reference.md (reference), as written. */
export const SPEC_REFERENCE_MD = "# 记账小工具说明（第一版）\n\n## 它帮我解决什么\n\n月底总觉得钱不够花，但说不清花在哪了。我想每花一笔就顺手记下，看清吃饭、交通、日用各花了多少。\n\n## 每一笔记什么（4 个字段）\n\n| 字段 | 填什么 | 长什么样 |\n|---|---|---|\n| 日期 | 哪天花的 | 2026-12-01 |\n| 金额 | 花了多少，大于 0 | 32.50 |\n| 分类 | 从 4 个里选一个：餐饮、交通、日用、其他 | 餐饮 |\n| 备注 | 一句话，可以不填 | 午饭 |\n\n## 记完想看到什么汇总\n\n- 总支出：所有记录加起来，保留两位小数\n- 每个分类的小计：餐饮多少、交通多少、日用多少、其他多少\n\n## 第一版不做的事\n\n1. 登录和多人共用：只有我自己在这台电脑的浏览器里用。\n2. 云同步：换手机、换电脑看不到之前的记录，第一版接受。\n3. 多币种：只记一种钱，不换算汇率。\n4. 图表：先看数字，不画饼图。\n5. 预算提醒：不设每月上限，也不弹提醒。\n";

/** The same reference, split into its parts (parsed from SPEC_REFERENCE_MD, nothing added). */
export const SPEC_REFERENCE = {
  "problem": "月底总觉得钱不够花，但说不清花在哪了。我想每花一笔就顺手记下，看清吃饭、交通、日用各花了多少。",
  "fields": [
    {
      "name": "日期",
      "what": "哪天花的",
      "looks": "2026-12-01"
    },
    {
      "name": "金额",
      "what": "花了多少，大于 0",
      "looks": "32.50"
    },
    {
      "name": "分类",
      "what": "从 4 个里选一个：餐饮、交通、日用、其他",
      "looks": "餐饮"
    },
    {
      "name": "备注",
      "what": "一句话，可以不填",
      "looks": "午饭"
    }
  ],
  "totals": [
    "总支出：所有记录加起来，保留两位小数",
    "每个分类的小计：餐饮多少、交通多少、日用多少、其他多少"
  ],
  "notdo": [
    "登录和多人共用：只有我自己在这台电脑的浏览器里用。",
    "云同步：换手机、换电脑看不到之前的记录，第一版接受。",
    "多币种：只记一种钱，不换算汇率。",
    "图表：先看数字，不画饼图。",
    "预算提醒：不设每月上限，也不弹提醒。"
  ]
} as const;

/** Step 5: what to send to the AI. */
export const REVIEW_PROMPT = "下面是我要做的记账小工具第一版说明。我是编程零基础，只打算用 HTML 和 JavaScript 在浏览器里做，4 天做完。请帮我挑毛病：1. 哪些内容会让第一版做不完，建议挪到“不做”里；2. 哪个字段写得不清楚，别人照着做会做歪。只提问题和建议，不要帮我写代码。\n\n（把你的说明贴在这里）";
