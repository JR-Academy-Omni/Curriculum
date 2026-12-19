# Day 23 · 密钥放哪：key 和凭证

- 域：7 Security and Safety（8%）· API Key and Credential Handling
- 学完能做到：key 不进客户端、不进仓库；按环境隔离；分清三种 Developer key 和 Admin key；会轮换，会在用量异常时先止血
- 小练习：全局搜一遍项目里的 key 前缀；画出「浏览器 → 你的服务端 → Claude」的调用路径，标出每一段带的凭证
- 时长：约 24 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天讲的是模型被人说服。今天讲的是更朴素、也更常见的事故：key 漏了。

想象一家小公司：官网有个聊天挂件，后台有个每晚汇总工单的报表程序，都靠 Claude 干活。周一早上，老板看到账单，周六和周日两个晚上的用量各往上跳了一大截，可团队里没有人跑过任何东西。这种事常见的原因，是钥匙落到了别人手里。

### 今天做完你手里会有什么

一张 key 体检单，还有一条调用路径图：浏览器、你的服务端、Claude，每一段带的是什么凭证。

---

## 讲解

### key 不进客户端

浏览器前端、手机 App、桌面安装包，只要程序跑在用户手里，里面的 key 就能被提取。混淆代码只是多花攻击者几分钟：浏览器得把 key 还原成原样才能交给 Claude，请求头里还是那把完整的 key。

iOS 和 macOS 的 App 有官方办法，叫 App Attest，让 App 在设备上直接调用，包里不放 key。除此之外，正确做法是：客户端请求你自己的服务端，由服务端拿着 key 去调 Claude。

### 服务端代理要有三样

访客的请求带着登录态发到你的 `/api/chat`。服务端先认人，再查这位用户今天问了几次，超限就挡下，没超就记日志。然后服务端从密钥管理里取出 key，自己重新发起一次对 Claude 的请求，回答再一段一段流回浏览器。

两个要点：一，要重新发起请求，别把浏览器的请求原样转过去，原样转发会带上浏览器的 Origin 头，API 会把它当成浏览器请求。二，认人、限额、记日志缺一不可。只转发的代理，等于给了所有人一个免费入口，攻击者连 key 都不用偷。

### key 不进仓库

提交过一次，就要当作已经泄露。删掉那次提交不算数：历史里、同事的克隆里、别人的 fork 里都还在，改写历史也追不回来。

作废有两个按钮：停用可以撤销，删除是永久的。确定泄露了，官方的支持文章建议直接删。公开仓库里的 Claude key，GitHub 扫到会通知 Anthropic，那把 key 会被自动停用，你也会收到邮件；收到邮件后别重新启用，删掉，建新的，再把用到它的程序都改了。私有仓库没有这层保护。

### key 放哪儿

能放：运行时的环境变量，云上的密钥管理服务，CI 里的加密 secret。不能放：提交进仓库的 `.env`（本地用 `.env` 要写进 `.gitignore`，云上更建议用加密的密钥存储），Dockerfile 里的 `ENV`，日志和错误上报里的请求头，群里的截图和聊天，system prompt。

### 三种 key

建 key 时，Linked account 那一栏决定类型：

- personal key：以你的身份干活，带你的角色。你离开组织，它就停。适合自己用的小工具。
- service account key：属于一个不是真人的服务账号，由组织管理员创建。创建者离职它照常工作，服务账号被归档才停。适合没人盯着的共用程序。
- workspace key（旧）：不属于任何人，只属于一个 workspace。官方标为 legacy，新项目别用，旧的要换掉。它不会因为谁离职而失效，也就容易没人认领。

有效期在创建时选：3 小时、1 天、7 天、30 天，自定义日期，或者永不过期（给放在密钥管理里、自己会轮换的 key）。建好后改不了。到期后请求返回 401 `authentication_error`，过期的 key 只能删除，不能再启用，要建新的。

### 两种 key：Developer 和 Admin

Developer key 调模型（Messages、Files 等）。Admin key 管组织：成员、邀请、workspace、用量和费用报表，还有已有的 key；它调不了 Claude。Console 里只有管理员能建，开头是 `sk-ant-admin01-`，完整的密钥只显示一次，要马上存进密钥管理。

Admin API 能列出、改名、停用 key，新建只能去 Console。Admin key 没有权限范围可选，漏了就是整个组织的事，所以不进应用代码。

### 不用长期 key：WIF

Workload Identity Federation（WIF）适合 CI，或者跑在云上、集群里的程序。任务从平台（比如 GitHub Actions）拿到一张签了名的身份证明（常叫 OIDC token），交给 Claude；管理员事先在 Console 里写好规则，核对通过就发回一个短期的访问令牌。仓库里没有长期的密钥可偷。

选哪个看程序跑在哪儿：自己的电脑上用 `ant auth login`；有身份提供方的 CI 和云上用 WIF；iOS 和 macOS 的 App 用 App Attest；平台不给任何证明，才退回 Developer key，放进密钥管理。注意：环境里只要还设着 `ANTHROPIC_API_KEY`，SDK 就优先用它，不会去找 WIF，迁移后要清掉旧变量。

### 按环境分 workspace

开发、测试、生产各用各的 workspace 和 key。分开还不够：workspace 没设上限时，限额默认等于整个组织的限额，失控的测试脚本照样能吃光额度。要给测试的 workspace 设自己的月度花费上限和速率上限。workspace 的限额只能压在组织限额之下，不能抬高。一把 key 也可以只在一个 workspace 里能用。

### 轮换：两种情形，顺序相反

按计划轮换，或者人事变动：先新建，部署出去，新旧并行一小段，确认没有程序还在用旧的，再停用旧的（能撤销），观察一阵没问题再删除。目标是服务不断。

怀疑泄露：先停用旧的，再新建、部署，最后查用量和日志，看对方调用了什么。服务会断一会儿，可每多留一分钟，别人就多花一分钟你的钱。

### 监控用量

账单异常时一层层缩小范围：看时间（夜里的尖峰），看是哪个 workspace，再列出这个 workspace 里的 key，找出不认识或不该涨的那把，先停用。key 的名字起得有意义，这时才认得出来。再给 workspace 设月度花费上限，用量到了上限请求会被拒绝（400）；Anthropic 直接给你开账单的话，还能设邮件提醒。日常也看 Console 的 Usage 和 Logs 页面。

---

## 课堂提问

### 你先想一想

一个每晚跑的报表程序，用的是一位工程师的 personal API key，这位工程师下周离职。四个办法：A，请他把 key 留下大家接着用。B，换成放在密钥管理里的 service account key，确认跑通，再停掉旧的。C，换成 Admin key，反正它不会过期。D，把新 key 写死在脚本里，免得谁忘了放哪儿。

### 讲一讲

B。personal key 跟着人走，人被移出组织它就停；service account key 不属于任何人。A 留下的是没人负责的钥匙，而且 personal key 本来就会停。C 的 Admin key 调不了 Claude，漏了还会牵连整个组织。D 脚本一进仓库，钥匙就跟着进去了。这只是换人，没有泄露，所以先备好新的，再退旧的。

---

## 老师演示

### 我给这家公司做一次体检

先全局搜 key 的前缀 `sk-ant-`，搜出三处。

第一处在后端的环境变量读取代码里，只有变量名，没有值。没事。

第二处在一个压测脚本里，写死了一把完整的 key，而且提交记录显示这个文件早就进过仓库。按泄露处理：先停用，再建新的，放进环境变量，脚本改成去读它。报表程序那把只是换人、没有泄露，所以先跑通新的，再停旧的。

第三处在前端的构建产物里，挂件的脚本里躺着一把完整的 key。这个最危险。把调用挪到服务端的 `/api/chat`，访客登录后才能用，每人每天有上限；这一把也算泄露，一起停用。

最后看环境：开发和线上共用一个 workspace。拆开，各一个 workspace、各一把 key，花费和速率上限各设各的。

---

## 动手

### 体检你的项目

全局搜一遍 key 的前缀，包括前端构建产物、测试脚本、CI 配置和 git 历史。每找到一处，写下：它在哪、有没有值、该怎么处理。

再画一张你应用的调用路径图，标出每一段带的凭证：浏览器到服务端带用户的登录态，服务端到 Claude 才带 key。

看到什么算做对？没有一把 key 出现在客户端或者仓库里；进过仓库的 key 都已经作废并换新；路径图上 key 只在服务端那一段。

---

## 常见错误

### 这里很多人会卡住

第一个，前端混淆一下就觉得安全了。混淆只让攻击者多花几分钟。

第二个，删掉那次提交就当没泄露。要作废那把 key。

第三个，代理只转发，不认人也不限额。那是一个免费入口。

第四个，Dockerfile 的 `ENV`、日志里的请求头、转发浏览器的请求头：每一个都能让 key 或浏览器请求跑到不该去的地方。

第五个，应用里用 Admin key，或者只分开 workspace 却不设限额。

---

## 小结

### 今天带走的三件事

浏览器到服务端，只带用户的登录态，不带 key。

服务端到 Claude，才带 key，从密钥管理里取；能用 WIF 换短期令牌的，就不存长期 key。

Admin key 不在这条路上。出了事先停旧的再换新的；正常轮换先建新的再退旧的。

域 7 讲完了。明天进入域 3，Claude Code。

---

## 小测

**Q1.** A staging job with a bug sends requests in a loop all night, and customers of the production app start getting errors. Which setup would have kept production safe?

- A. A code review rule for every script that runs in staging.
- B. A higher monthly spend limit on the one workspace that everything shares.
- C. A separate workspace for staging with its own key and its own limits.
- D. A shorter expiry date on the key that the staging job uses.

答案：C。解析：出问题的任务只能碰到自己 workspace 里的 key 和限额，生产那一格不受影响。

**Q2.** An email says that GitHub found one of your Claude API keys in a public repository and that Anthropic has deactivated it. What should you do?

- A. Re-enable the key, because it was public for only a short time.
- B. Delete the key, create a new one and update every app that used it.
- C. Keep it disabled and reuse it after rewriting the repository history.
- D. Ask GitHub to remove the commit and then turn the key back on.

答案：B。解析：公开过的 key 要当作泄露处理：删掉，换新的，把依赖它的程序都改过去。

**Q3.** Which task can an Admin API key do?

- A. Call the Messages API for the nightly report and read the token usage.
- B. Create a new Developer API key from a script, with a short expiration.
- C. Sign in the visitors of the chat widget and apply a limit to each one.
- D. List the keys in a workspace and set one of them to inactive.

答案：D。解析：Admin key 能列出、改名、停用已有的 key；它调不了 Claude，也建不了 key。

**Q4.** A key was created with a 7-day expiration for a short project. On day 8 the job fails with a 401 authentication_error. What should happen next?

- A. Create a new key and switch the job to it; delete the expired one.
- B. Re-enable the expired key on the API keys page, then rotate it next month.
- C. Edit the expiration date of the key in the Console so that it works again.
- D. Send the same key in the x-api-key header instead of Authorization.

答案：A。解析：有效期在创建时定下，之后改不了；过期的 key 不能再启用，只能删除，然后建新的。

**Q5.** A GitHub Actions workflow calls Claude once for every pull request. Which setup avoids keeping a long-lived secret in the repository settings?

- A. Store a personal key as an encrypted secret and rotate it once a year.
- B. Store an Admin key as a CI secret, because it covers every workspace.
- C. Workload Identity Federation, so the job gets a short-lived token.
- D. Commit an encrypted key file and decrypt it with a password in the job.

答案：C。解析：WIF 让任务拿平台签发的身份证明去换短期令牌，仓库里没有长期密钥可偷。

---

## 今天配套的官方内容

1. **官方文档 · [Developer API keys](https://platform.claude.com/docs/en/manage-claude/api-keys)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Key types」和「Key expiration」
   - 为什么看：三种 key 谁停谁不停、有效期怎么选，考题爱问这两处。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment)**（Claude Code 文档，预留 10 分钟）
   - 看哪里：「The proxy pattern」
   - 为什么看：key 不给客户端也不给 agent，让代理去加。今天画架构就照它。
   - 打开方式：点链接到官网看，免费

3. **官方文档 · [Admin API](https://platform.claude.com/docs/en/manage-claude/admin-api)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「API keys」
   - 为什么看：分清普通 key 和管理用的权限，考题常拿这两样混你。
   - 打开方式：点链接到官网看，免费

4. **官方文档 · [Authentication](https://platform.claude.com/docs/en/manage-claude/authentication)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Choose your path」和「Browser-based applications」
   - 为什么看：不同环境该用哪种凭证，前端能不能直接调，都写在这一页。
   - 打开方式：点链接到官网看，免费
