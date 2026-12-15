# 把一整个 30 days 系列做成 AI 课堂课

一个系列 30 天，每天一节课堂课。30 天入门 AI（`general-ai`）是第一个做完的系列，后面的系列照它做。每一天仍按 SKILL.md 的 1–8 步走，这里只写整系列才有的部分。

## 1 拿到课文

课文的唯一来源是 CareerOS（`jr-ai-learning`）。不要从网页或旧文档抄。

```bash
git -C jr-ai-learning fetch -q origin main
git -C jr-ai-learning worktree add --detach $TMP/jal origin/main
# bun 找不到这两个包时：
mkdir -p $TMP/jal/node_modules/@openwork/types
echo 'export class LocalError extends Error {}' > $TMP/jal/node_modules/@openwork/types/local-error.ts
echo '{"name":"@openwork/types"}' > $TMP/jal/node_modules/@openwork/types/package.json
ln -s "$(find jr-ai-learning -maxdepth 5 -type d -path '*node_modules/zod' | head -1 | xargs realpath)" $TMP/jal/node_modules/zod
bun run .claude/skills/ai-classroom-course/scripts/export-thirty-days.ts $TMP/jal <series> $TMP/day-sources
```

每天一个 `dayNN.json`：`zh`/`en` 两份课文，字段有 `why`、`concept`、`ai`、`learner`、`needs`、`source`（练习材料）、`rows`（做好的成品）、`steps`（要求 `prompt`、做对的样子 `good`、怎么检查 `check`、卡住提示 `hint`）、`mistakes`、`checks`、`save`、`transfer`、`tomorrow`、`opening`。导出文件是付费课文，只放临时目录，不提交。用完删掉临时 worktree。

## 2 每天一个目录

- 目录名：`curriculum/lessons/thirtydays-<series 简称>-dNN-classroom`（30 天入门 AI 的简称是 `ai`，如 `thirtydays-ai-d07-classroom`）。
- `deckId` 与目录名相同；`course` 写系列名（如“30 天入门 AI”）；`lesson` 写 `Day N · <课文标题>`。
- 从最近做好的一天复制（`thirtydays-ai-d02-classroom` 或 `d03`，带 `src/kit.tsx`），删掉 `node_modules`、`public/images` 里上一天的图，再改。`node_modules` 可以软链到已装好的一天。
- 每一天的课件独立，不共享运行时代码；`kit.tsx` 复制一份，改动时同步改已做的天。

## 3 整个系列要连起来

- 开场第一页一句话接上一天（“昨天你……今天……”），最后一页小结接 `tomorrow`。
- 课文里沿用的同一份活动／资料（如 Day 11–20 的“AI 体验聚会”）讲稿里也沿用，不换名字。
- 课文写明是“练习资料”“练习时钟”的，讲稿用自然的话交代这是本课准备的材料，页面上不写“示例／虚构／演示”。
- 课文要求连接日历、邮箱、网页、定时任务的天：练习在 CareerOS 里做；课堂只讲和演示，学员在 CareerOS 中间对话框动手。讲稿里说“发给 AI”“在中间对话框里”，不点名 ChatGPT／Claude，也不说“你自己的 AI”。

## 4 配音：刘飞 2.0（30 天入门 AI，Owner 2026-12-05 选定）

正式声音走后端员工语音接口，不走 ElevenLabs：

**登录不要 Owner 复制 token。** 跑 `node .claude/skills/ai-classroom-course/scripts/voice-login.mjs`：用员工浏览器授权（desktop-sso，client `staff-skills`），自动打开 `https://jracademy.ai/desktop-auth?request_id=…`，Owner 在浏览器点“允许”，脚本换到 token 存 `~/.jr-omni/classroom-voice-jwt`（600）。不得去浏览器、钥匙串或磁盘里找 token。

**老师要和声音对上。** 刘飞 2.0 是男声，讲稿 `script.json` 顶层写 `"teacher": "xiaofei"`（课堂显示小飞老师和他的照片）；讲稿里老师自称也要写“我是小飞老师”。不写 `teacher` 就是小花老师（女声，ElevenLabs `amy`）。可选老师在网页课堂 `ClassroomMode/teachers.ts`，加新老师要同时加照片和中英文名字。

```bash
TTS_JWT_FILE=~/.jr-omni/classroom-voice-jwt \
TTS_CHAR_CAP=<Owner 批的整系列字数上限> \
TTS_LEDGER=$TMP/<series>-voice-ledger.json \
python3 .claude/skills/ai-classroom-course/scripts/record-voice.py lessons/<deck>
```

- 先对每一天跑 `--dry-run`，把 30 天字数加起来报给 Owner，Owner 批上限后才录。
- 调用人名下要有员工语音额度（`GET /ai-platform/employee-voice` 看 grants）；没有额度时请 Owner 当场同意开额度，再用 `POST /admin-cms/employee-voice/grants`（`config_id` 取刘飞 2.0 所在的豆包配置，`allowed_voices: ["liufei-2"]`，字数=Owner 批的上限，带 `Idempotency-Key`）开出来，不要先盲调。2026-12-06 30 天入门 AI 开的是 42,000 字、14 天。
- 录好的文件在 `public/audio/<段落 id>.mp3` 和 `public/audio/manifest.json`（文本哈希、音频哈希），本地课堂数据会优先用它们。改了某一句讲稿，重跑只重录那一句。
- 讲稿写成念出来的样子（课件照旧显示原文）：文件名拆开念，`event-notes.txt` 写“event notes 点 T X T”，`notes/summary.md` 写“notes 文件夹里的 summary 点 M D”；金额写“96 澳元”，不写 AUD；代码、报错码写中文意思。
- 多音字：录完听一遍，读错的字改写讲稿（如“差的是”读成 chā，改成“缺的是”）再重录那一句。
- 不换声音、不换供应商；被限速等一分钟续跑；额度用完就停下报告。

## 4b 配音：对话版（Seed Audio 1.5，Owner 2026-12-12）

还没录音的课用对话录：两位老师加一个学员，或只有两位老师。已经用刘飞 2.0 录好的课保留原样，同一节课不混两种声音。

| who | 人物 | 在课里做什么 |
| --- | --- | --- |
| `xiaofei` | 小飞老师（男） | 主讲，讲为什么，把机会让给学员 |
| `xiaohua` | 小花老师（女） | 动手演示、核对、指出哪里容易错 |
| `xiaolin` | 小林（女，二十五岁左右，零基础） | 问、试、犯真实的错、用自己的话复述 |

她们是课堂里的人物，不说成真实客户或学习成果。

**讲稿**：`script.json` 顶层写 `cast`（和实际说话的人一致），每个段落和每条反馈写 `lines: [{who, text, say?, tone}]`，`text` 等于各句相连。段落 id、数量和顺序不变，课件动画按它走。

- `text` 是字幕，照课件写 `calculator.html`、`NaN`、`0`；`say` 只在念法不同时写（“calculator 点 H T M L”“N A N”“零”），意思和数字必须一样；`tone` 是 16 字以内的表演提示。
- 从当天一件真会发生的小事讲起，知识从里面出来；句子短，有追问、接话和改口。不轮流念说明书，不互相夸，不每天重复同一个笑点。
- 老师也对屏幕前的学员说话；课堂提问和“你来做”两页谁都不能说出答案。反馈原文不改，拆成 1–2 句。
- 每段说的是这一段课件正在显示的内容；数字、行号、步骤、文件名、按钮字以课文和课件为准。全课 4–6 分钟。
- 样板：`lessons/thirtydays-coding-from-zero-d14-classroom/narration/script.json`（讲稿已写，还没录音；小花的声音 `zh_female_vv_uranus_bigtts` 要在第一次录音时确认接口接受、和小林分得开，不行就在 `record-dialogue.py` 的 `CAST` 里换）。

**课件**：`classroom.config.ts`、`vite.config.ts`、`scripts/verify-classroom-manifest.mjs`、`scripts/build-local-classroom-fixture.mjs` 照样板那一天改（只有 `deckId` 不同）。构建出来的清单多了 `lesson.cast`，以及每个语音动作和反馈的 `lines: [{who, text, startMs}]`，用来切换字幕和说话的人；没有 `lines` 的课清单不变。

**录音**（付费，每分钟约 1 元人民币；Owner 当次批范围和分钟上限才能录）：

```bash
R=.claude/skills/ai-classroom-course/scripts/record-dialogue.py
python3 $R lessons/<deck> --dry-run         # 估分钟数，不花钱；--print-prompts 看发出去的原文
SEED_CAP_MIN=<批的分钟数> SEED_LEDGER=<账本.json> python3 $R lessons/<deck>
python3 $R lessons/<deck> --redo demo,wrap  # 重录这几页（同样要带上限和账本）
python3 $R lessons/<deck> --cut-only --pace 1.15  # 偏慢时：缩短停顿、加快 15%，不重录、不花钱，字幕时间一起换算
python3 $R lessons/<deck> --check --finish  # 全部通过后写 voiceStatus: recorded
```

一页录成一条，接话才自然；工具再用本机 whisper 和停顿切成各段，写出每句的 `startMs`，音量拉到和刘飞 2.0 的课一样。原始录音在 `~/.cache/jr-classroom-takes/`，改了哪一页只重录哪一页。检查会指出：漏字、多字、数字念错、开头结尾被切、男女声不对、前后音量跳变；小花和小林谁在说、语气好不好，机器分不出，要人听。

**语速**（Owner 2026-12-15 听 Claude 课 Day 1 觉得慢，选了快 15%）：和刘飞 2.0 的课一致，约 280 字/分；低于 255 字/分 `--finish` 不通过。Seed Audio 没有语速参数，只看 `CAST` 里的描述，不要写“不急不慢”“语速平稳”。它按成品时长收费，录的时候就说得快才省钱，事后加速不省钱。新录音先量原始语速，再决定要不要 `--pace`；同一课里快慢录音不要混用一个 `--pace`。停顿切错时，在原始录音旁放 `<录音名>.pauses.json` 指定正确的停顿。

## 5 检查与交付

- 每天：`check-narration.mjs` 通过；`npx tsc -p tsconfig.app.json --noEmit` 0 错；`scripts/review-slides.cjs <端口> <输出前缀>` 每页截图、没有越界；在网页课堂里上一遍（`scripts/walk-lesson.mjs`）。
- 整系列做完：30 个目录齐全，30 份讲稿都通过，`summary.next` 一天接一天，Day 30 的 `next` 收在系列结束。
- 付费天（Day 4 起）不登记公开的 `lessons.html`；课件只经第 6 节的登录检查交付。
- 推 main 带 `[skip ci]`；没有部署授权不发布。

## 6 上线到网站（Owner 2026-12-07：走 curriculum + 登录检查）

学员在学习空间 `/study-center?tab=30days&series=<系列>&day=<n>` 点「和小飞老师一起上这一课」，进 `&classroom=1`（旧地址 `/careeros/30-days/<系列>/day/<n>` 永久跳转到这里；Owner 2026-12-08 付费学习一律在学习空间）。Day 页、地图、首页和发布顺序见 `thirty-days-launch.md`。课件文件就放在 curriculum：`jracademy.ai/curriculum/lessons/<deck>/`，和网站同源。

- **登录检查**：生产 nginx 对 `/curriculum/lessons/thirtydays-*` 先问本机 API `GET /v1/curriculum-access/check`（拿网站登录后写的 `token` cookie 当 Bearer），没登录就跳到登录页，文件一律不缓存。规则写在 web-zh `scripts/deploy/nginx_seo_guard.py`，每次网站部署自动装上。所以 `thirtydays-` 开头的课都受保护，新系列不用另配。目前只查登录，不查是否购买。
- **课件构建**：`vite.config.ts` 在生产构建时默认 `origin = https://jracademy.ai`，清单里的页面、缩略图、配音都是绝对地址；课堂只信任和网站同源的课件。
- **部署课件**：Curriculum 仓库 `Deploy Curriculum to Server` 手动运行，`deck_slug` 填一个或多个课件目录，用英文逗号隔开（最多 40 个），例如 `thirtydays-ai-d01-classroom,thirtydays-ai-d02-classroom`。
- **登记每一天**：`PUT https://api.jiangren.com.au/admin-cms/thirty-days-classroom/<系列>/days/<n>`，body `{"deckId":"<deck>"}`（超管登录）。网站按这条找到当天的课件，笔记也记在这一天下面。
- **验收**：未登录打开 `/curriculum/lessons/<deck>/` 应跳登录页；登录后从 Day 页进课堂，课件出来、刘飞声音在播、老师是小飞老师。
