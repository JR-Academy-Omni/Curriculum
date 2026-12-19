# Day 23 · 密钥放哪：服务端代理与两种 key

- 域：7 Security and Safety（8%）· API Key and Credential Handling
- 学完能做到：key 不进客户端、不进仓库；按环境隔离；分清 workspace API key 和 Admin key；轮换和监控
- 小练习：全局搜一遍项目里的 key 前缀；画出「前端 → 你的服务端 → Claude」的调用路径
- 时长：约 15 分钟 · 讲课：小飞老师

---

## 开场

### 接上昨天

昨天讲的是模型被人说服。今天讲的是更朴素、也更常见的事故：key 漏了。

key 泄露，常常不是什么高明的攻击，原因很普通：前端代码里写死了；不小心提交进了仓库；测试和生产用的同一把。今天十五分钟，把这几个坑一次填上。

### 今天做完你手里会有什么

一次项目体检：key 有没有出现在不该出现的地方。还有一张调用路径图。

---

## 讲解 · 六条规则

### key 不进客户端

浏览器前端、手机 App、桌面安装包，里面的 key 都能被提取出来。混淆代码也只是让它难找一点，不是找不到。

正确做法：客户端请求你自己的服务端，由服务端拿着 key 去调 Claude。服务端顺便还能做每个用户的限额。

### key 不进仓库

用环境变量或者密钥管理服务。提交过一次，就要当作已经泄露，立刻轮换。删掉那次提交不算数，历史里、别人的克隆里都还在。

### 按环境隔离

开发、测试、生产，各用各的 workspace 和 key。测试脚本出了事，不会影响生产的限额和账单。

### 分清两种 key

workspace 里的 API key，用来调用模型。官方现在建议：自己用的工具，用跟着你账号走的 personal key；共用的、没人看着的程序，用 service account key，同事离职也不会断。老式的 workspace key 还能用，新项目不推荐。

Admin key，用来管理组织：成员、workspace，查看和停用已有的 key。新建 key 要去 Console，Admin API 建不了。权限大得多，不该出现在应用代码里。

这里很多人会卡住，看到「Admin」觉得「权限大、好管理」，就想拿它来统一调用。恰恰相反，权限越大，泄露的后果越重。应用代码里只放够用的那把。

### 定期轮换

人员离职、怀疑泄露的时候，立即轮换。新旧 key 并行一小段时间，确认都切过去了，再停旧的。

### 监控用量

用量突然上升、来自陌生来源的调用，往往是泄露的第一个信号。

---

## 课堂提问

### 你先想一想

一家公司做了一个网页聊天小部件。为了架构简单，前端直接调 Claude API，key 放在一个 JavaScript 配置文件里。

四个改法：A，混淆 JavaScript，让 key 难找一点。B，把请求改成经过服务端，服务端持有 key，并按用户限额。C，每周轮换一次 key。D，换成 Admin key，方便集中管理。

### 讲一讲

B。前端里的 key，任何用户都能读到。把 key 放在服务端、由服务端代理请求、按用户限额，才把暴露面去掉了。

A 只是难找一点。C 每把新 key 照样暴露在前端。D 更糟，Admin key 权限大得多。

---

## 老师演示

### 我给项目做一次体检

我先全局搜 key 的前缀。搜出来三处。

第一处在后端的环境变量读取代码里，只是变量名，没有值。好。

第二处在一个测试脚本里，写死了一把完整的 key。我看提交记录，这个文件三个月前就进了仓库。那这把 key 就当已经泄露了：我去控制台轮换它，新 key 放进密钥管理，脚本改成读环境变量。

第三处在前端构建产物里。打开一看，是一个演示页面直接调 API。这个最危险。我把它改成调我们自己的服务端接口，服务端拿 key 去调 Claude，每个登录用户每分钟有上限。

然后我画调用路径：浏览器 → 我们的服务端，带用户登录态 → 服务端加上 key → Claude。key 只出现在最右边那一段。

最后我查了一下各环境：开发和生产居然共用一个 workspace。记进待办：拆开，各自一把 key。

---

## 动手

### 体检你的项目

全局搜一遍 key 的前缀，包括前端构建产物和测试脚本。每找到一处，写下：它在哪、有没有值、该怎么处理。

再画一张你应用的调用路径图，标出 key 出现在哪一段。

看到什么算做对？没有一把 key 出现在客户端或者仓库里；提交过的 key 都已经轮换；路径图上 key 只在服务端那一段。

---

## 常见错误

### 这里很多人会卡住

第一个，前端混淆一下就觉得安全了。混淆不是保护。

第二个，删掉那次提交就当没泄露。要轮换。

第三个，应用里用 Admin key。它是管理组织用的，不是调模型用的。

---

## 小结

### 今天带走三句话

key 不进客户端，也不进仓库；客户端请求你的服务端，由服务端代理调用。

开发、测试、生产各用各的 workspace 和 key；workspace key 调模型，Admin key 管组织，后者别进应用代码。

提交过就轮换，离职就轮换；用量异常往往是泄露的第一个信号。

域 7 讲完了。明天进入域 3，Claude Code。

---

## 小测

**Q1.** A browser chat widget calls the Claude API directly, with the API key in a JavaScript config file. Which change fixes the most serious problem?

- A. Obfuscate the JavaScript.
- B. Route requests through a server-side endpoint that holds the key and enforces per-user limits.
- C. Rotate the key weekly.
- D. Use an Admin key so access can be managed centrally.

答案：B。解析：前端里的 key 任何人都能读到。由服务端持有 key 并代理请求，才去掉暴露面。A 只是难找一点；C 新 key 照样暴露；D 权限更大，更糟。

**Q2.** A developer accidentally commits an API key, then deletes the commit an hour later. What should happen next?

- A. Nothing, because the commit was removed.
- B. Make the repository private.
- C. Rename the variable that holds the key.
- D. Treat the key as exposed and rotate it, then load keys from an environment variable or secret manager.

答案：D。解析：提交过一次就要当作已经泄露。历史、缓存或他人的克隆里可能还在，必须轮换并改用环境变量或密钥管理。

**Q3.** What is the difference between a workspace API key and an Admin key?

- A. They are the same; the names are interchangeable.
- B. A workspace API key calls the models; an Admin key manages the organization, such as members, workspaces, and keys, and should not be in application code.
- C. An Admin key is cheaper for model calls.
- D. A workspace API key can create other keys.

答案：B。解析：workspace 的 API key 用来调用模型；Admin key 用来管理组织，权限大得多，不该出现在应用代码里。

---

## 今天配套的官方内容

1. **官方文档 · [Securely deploying AI agents](https://code.claude.com/docs/en/agent-sdk/secure-deployment)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「The proxy pattern」
   - 为什么看：key 不给客户端也不给 agent，让代理去加。今天画架构就照它。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Admin API](https://platform.claude.com/docs/en/manage-claude/admin-api)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「API keys」
   - 为什么看：分清普通 key 和管理用的权限，考题常拿这两样混你。
   - 打开方式：点链接到官网看，免费
