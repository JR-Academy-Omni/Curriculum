// Material copied word for word from the Day 1 lesson text (claude-for-work, lessonId cfw-two-asks):
// files, step prompts and the finished day-01-done.md. Do not edit by hand: the deck must show what the Day page hands out.

/** onboarding-facts.md */
export const ONBOARDING_FACTS = "# 小周入职要知道的事\n\n林姐和阿凯这两周在群里零零散散说过的，按时间乱序贴在这里。\n\n- 小周 12 月 21 日（周一）入职，做设计，座位在阿凯旁边\n- 上班时间 9:00–17:30，周三可以在家办公\n- 办公室在 South Brisbane，门禁卡第一天找 Grace 领\n- 电脑公司配，第一天上午 10 点左右，外包 IT 的 Ben 远程帮忙装软件\n- 设计文件都放共享盘「拾光-设计」，不要存在自己电脑上\n- 周会：每周二上午 10 点（11 月起从周一改到周二）\n- 第一周的事：看完品牌手册；12 月 23 日跟阿凯去海湾华人商会年会现场看布置\n- 工作上的事先问阿凯，报销找 Grace\n- 每周五下午茶（这条是旧消息，10 月起已经取消了）\n- 公司没有车位，附近公共停车场一天大约 A$18\n- 平时穿得随意就行，见客户那天穿正式一点\n";

/** Step 1: the one-line request. */
export const PROMPT_ONE = "帮我写一份新员工入职须知。";

/** Step 3: the five-part request (the material is pasted after it). */
export const PROMPT_FIVE = "角色：你是拾光活动的运营协调，写东西简单直接。\n背景：拾光活动是布里斯班一家 6 个人的活动策划公司，设计师小周 12 月 21 日（周一）入职。下面是同事零散说过的事。\n任务：写一份小周第一周要知道的入职须知。\n限制：只用资料里写了的事；资料没写的不要补，列到最后的“待确认”；发现前后矛盾或过期的消息，单独指出来。\n格式：按“第一天 / 第一周 / 平时”三块分，每条一行，不超过 15 条。\n\n（这里贴上资料）";

/** Step 4: the follow-up question. */
export const PROMPT_FOLLOW = "你在资料里有没有发现已经过期、或者前后说法不一样的消息？逐条列出来，说清是哪一句。";

/** Step 5: turn the five-part request into a template. */
export const PROMPT_TEMPLATE = "把我刚才那段要求改写成一个通用模板：保留角色、背景、任务、限制、格式五个标题，每个标题下面用一句话说明该写什么，删掉拾光活动的具体内容。";

/** day-01-done.md: "最后发给小周的入职须知". */
export const FINISHED_NOTE = "**第一天（12 月 21 日，周一）**\n- 到 South Brisbane 办公室，找 Grace 领门禁卡\n- 10 点左右，IT 的 Ben 远程帮你装软件\n- 座位在阿凯旁边\n\n**第一周**\n- 看完品牌手册\n- 周二上午 10 点开周会（11 月起从周一改到周二）\n- 12 月 23 日（周三）跟阿凯去海湾华人商会年会现场看布置，这天不在家办公\n\n**平时**\n- 上班 9:00–17:30，周三可以在家办公\n- 设计文件放共享盘“拾光-设计”，别存在自己电脑上\n- 工作问阿凯，报销找 Grace\n- 公司没有车位，附近公共停车场一天大约 A$18\n- 平时穿得随意，见客户那天正式一点\n\n**待确认**\n- 第一天几点到、找谁报到：资料没写\n- 周五下午茶：10 月起已取消，所以没写进须知";

/** day-01-done.md: the closing line. */
export const FINDING = "一句话版编了 3 样、漏了 4 样；五要素版没有编，还多指出一件事：23 日是周三，可那天要去现场，不能在家办公。";

/** The three things the one-line version made up, and the four it missed (day-01-done.md). */
export const MADE_UP = ["带体检报告和离职证明", "第 2 周有新员工培训", "每人配一位入职伙伴"] as const;
export const MISSED = ["周会改到周二", "周三可以在家办公", "没有车位", "12 月 23 日要去年会现场"] as const;
