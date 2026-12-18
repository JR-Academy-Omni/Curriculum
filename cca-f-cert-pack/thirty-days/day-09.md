# Day 09 · 工具报错：让 agent 知道下一步怎么办

| 项 | 内容 |
|---|---|
| 所属阶段 | 第 6–10 天 · agent 收尾，工具开始 |
| 考纲对应 | 2.2（Implement structured error responses for MCP tools） |
| 学完能做到 | 会设计结构化错误：错误类别、能不能重试、给人看的说明；分清“空结果”和“失败” |
| 今天的小练习 | 给 `lookup_order` 设计三种返回：查到了、没查到、服务超时，各写一份结构化结果 |
| 旁白 | 约 3,300 字，一个人讲 15 分钟左右 |
| 素材 | 本包 L07「错误返回：is_error 用对」「报错要让 agent 知道下一步怎么办」；L12 类型 6 的错误分类段 |

---

## 开场 · 开场

### welcome-01 · 接上昨天

你好，我是小飞老师。欢迎来到第九天。

昨天我们讲了工具描述：模型靠它选工具，要写清做什么、何时用、何时别用、参数长什么样、和邻居的边界；工具选错了，先改描述，再查 system prompt，不先加例子也不先上分类器。

### welcome-02 · 今天讲工具出错的时候

昨天讲的是“选对工具”。今天讲的是，工具选对了、调出去了，结果出了岔子，怎么办。

你想想看，agent 在循环里不断调工具。如果某一次工具返回的只是一句“Operation failed”，agent 会怎么样？它不知道该重试，还是换个参数，还是直接告诉客户办不了。它只能猜。猜错一次，轻则多烧几轮，重则白白把一个能办的案子转了人工，或者反过来，对一个永远办不成的事重试到死。所以第二域有一条考点专门讲这个：工具的错误，要有结构。

### welcome-03 · 今天下课你手里有什么

今天下课，你手里会有一张错误分类表，和一条考试里最爱考的判据：查不到，不等于查失败。

## 讲解 · 错误要告诉 agent 什么

### idea-01 · is_error 和有指导性的信息

先看最基本的动作。工具执行出错时，你在 tool_result 里，把错误信息放进 content，同时设上 `is_error: true`。这样模型才知道这是一次失败，会按失败去推理怎么恢复。

官方还强调一点：错误信息要有指导性。别只回一个 “failed”，要写清楚出了什么错，下一步该怎么办。官方给的例子很短：Rate limit exceeded，Retry after 60 seconds。一句话里有原因，也有下一步。模型拿到这个，知道该等一分钟再来，而不是马上重试，也不是放弃。

### idea-02 · 结构化错误：三样东西

光有一句话还不够。考纲 2.2 要的是结构化的错误信息，至少带三样东西。第一，错误类别，也就是出的是哪一类的错。第二，能不能重试，值不值得再来一次。第三，一句人看得懂的说明。

字段名你自己起，叫 errorCategory 也行，叫 category 也行，考试考的不是名字，是这几件信息有没有带上。

### idea-03 · 四类错误，四种处理

错误类别我给你捋成四类，每一类的处理不一样。

第一类，暂时性错误，比如超时、服务暂时不可用。这类可以重试。而且最好先在 subagent 自己手里消化：它自己重试几次，解决了就算了，解决不了，再把结果交回 coordinator，并且要带上试过什么、已经拿到了哪一部分结果。

第二类，校验错误，也就是参数不对。这类要改参数再调，原样重试毫无意义，因为同样的输入永远得到同样的拒绝。

第三类，业务错误，比如违反了政策，退款申请超过了退款期。这类标成不可重试，并且给一句能直接转述给客户的解释。agent 看到这个，不会再去撞墙，会按政策回复客户，或者走升级。

第四类，权限错误。重试多少次都一样，该交给有权限的人。

你会发现，这四类的区别，归结起来就是一个问题：再试一次，有没有可能变好？暂时性错误有可能；校验、业务、权限，都不会。

## 讲解 · 查不到，不等于查失败

### read-01 · 本域最爱考的一个坑

下面这一条，是第二域最爱考的坑。我请你认真听。

“够不到数据源”，和“查询成功了，但没有匹配的结果”，是两回事。

举个例子。你有一个签证规则查询的工具 lookup_visa_rule，学员问了一个很冷门的签证类别，库里确实没有对应的规则。这次查询是成功的，数据库连上了，查了，结果就是空。这个空，本身就是答案：没有匹配的规则。这种情况不要设 `is_error`，直接返回“no matching rule found”这样一条正常的结果。

### read-02 · 设错了会怎样

如果你错把它设成了 `is_error: true`，会发生什么？模型会以为是抓取失败了，于是去重试。可是空结果每次都一样，它重试一次还是空，再重试还是空，最后白白转了人工。更糟的是，在多 agent 系统里，上游的 coordinator 看到一个 is_error，可能把整条路径当成坏了，对用户说“服务暂时不可用”，而其实服务好好的，只是没有这条规则。

所以根因修复在源头：让工具返回正确的信号。数据源够不到，才是失败，设 is_error，带上类别和是否可重试；查到了但是空，是成功，返回空结果加一句说明。你在下游加例外名单、或者让 coordinator 一概忽略 is_error，都是在治标，而且会把真正的失败也一并盖住。

## 课堂提问 · 考考你

### check-01 · 两道快问

停一下，考你两句。

第一句：一个工具返回“该用户没有任何订单”，这应该设 is_error 吗？

想好了吗？不应该。查询成功了，结果是空。空结果不是错误。

第二句：一个工具返回“违反政策，已超过退款期”，这类错误该标成可重试吗？

不该。业务错误重试没有意义，要标成不可重试，并附上一句能转述给客户的话。

## 老师演示 · 给 lookup_order 设计三种返回

### demo-01 · 场景和三种情况

我来演示一下。场景是客服 agent 用 lookup_order 查订单。会碰到三种情况：查到了，没查到，服务超时。

### demo-02 · 一种一种写

先说查到了。这是成功，正常返回订单的内容，比如订单号、状态、下单日期。不用设 is_error，没有任何错误字段。

再说没查到。学员给了订单号，但系统里没有这个号。查询本身成功，所以仍然不设 is_error，返回一个空结果，再加一句说明：没有找到这个订单号对应的订单。这句话很有用，它让 agent 知道下一步该干什么，比如请学员核对订单号，或者换用邮箱再查，而不是以为系统坏了。

再说服务超时。这是真失败，设 is_error 为 true。结构里放三样：错误类别写成暂时性，也就是 transient；能不能重试写成可以；说明写一句人看得懂的话，比如订单服务暂时没有响应，可以稍后重试。agent 看到之后，会做对的事：在 subagent 里自己重试一两次，还不行，就交回 coordinator，说明试过什么、没拿到什么。

你看，三种情况，三种完全不同的信号。agent 不用猜，每种都知道下一步。

还有一个小细节，我自己写的时候会留意。“没查到”这种结果，说明里最好把查的是什么也带上，比如“订单号 74620 没有对应订单”。多 agent 的系统里，这句话会一路传回 coordinator，汇总的时候它才知道，这一路是查了、确实没有，而不是没查。后面第二十三天讲错误怎么往上传，会再用到这个习惯。

## 你来做 · 你来做

### practice-01 · 第一件：写三份结果

现在轮到你。第一件事，给 lookup_order 写三份结构化的返回：查到了，没查到，服务超时。你可以写成 JSON，也可以写成表格。每一份回答三个问题：有没有设 is_error，类别是什么，agent 看了以后下一步该干什么。

### practice-02 · 第二件：给一组错误分类

第二件事，下面这几种情况，各判一次是哪一类、能不能重试：第一，学员的邮箱格式写错了，工具拒绝了；第二，查一个不存在的优惠码，查询成功没有结果；第三，客服账号没有权限看别人的订单；第四，退款申请超过了政策规定的期限；第五，支付服务响应超时。写下类别和一句理由。答案我给你提示：第一是校验，改了再调；第二是空结果，不算错误；第三是权限，找有权限的人；第四是业务，不可重试；第五是暂时性，可以重试。

## 常见错误 · 这里很多人会卡住

### verify-01 · 三个常见的坑

说三个坑。

第一个，把空结果标成错误。这是考试里最常见的陷阱，选项里常有一个看上去很稳妥的“统一把所有没拿到数据的情况都标成 is_error”。别选。

第二个，错误信息只写 “failed”。agent 拿到这个，既不知道原因，也不知道下一步。要写清出了什么错、能不能重试、该怎么办。

第三个，对所有错误一视同仁地重试。校验错误、业务错误、权限错误，重试一百次也是同一个结果，只会烧钱烧时间。分清类别，才知道该不该重试。

## 小结与小测 · 小结与小测

### wrap-01 · 今天就记三句

今天记三句话。一，工具报错要有结构：类别、能不能重试、一句人看得懂的说明，并且设上 is_error。二，四类错误：暂时性可以重试，校验改参数，业务不可重试并给能转述的说明，权限交给有权限的人。三，查不到不等于查失败，空结果是成功，不要设 is_error。

明天是第六到第十天这一段的关卡日。我们讲工具怎么分给不同的 agent，tool_choice 的几个取值各在什么时候用，然后把这五天的判据收成一张卡。明天见。

### 小测（5 题）

> 匠人自己出的题，不是官方题。题干和选项是英文，解析是中文。

**1.** A tool called get_coupon looks up a discount code. A learner enters a code that does not exist in the system. The database responded normally and returned no rows. How should the tool respond?

- A. Return an error with is_error set to true and tell the model to retry.
- B. Return a normal result stating that no coupon with this code was found, without is_error.
- C. Return an error with is_error set to true and mark it as a permission failure.
- D. Raise an exception so that the whole agent run stops.

答案：B。查询成功但没有匹配，是空结果，不是失败。返回一条正常的“没找到”，agent 就能让学员核对优惠码。A 会让模型白白重试；C 把空结果说成权限问题；D 让整次运行停下，反应过度。

**2.** A refund tool returns an error because the request is outside the 30-day refund window set by policy. Which structured response is most useful to the agent?

- A. Category: transient; retryable: true; message: "Please try again later."
- B. Category: validation; retryable: true; message: "Invalid input."
- C. Category: permission; retryable: false; message: "Access denied."
- D. Category: business; retryable: false; message: "The refund window has passed, so this order cannot be refunded under the policy."

答案：D。违反政策属于业务错误，应标为不可重试，并给一句能转述给客户的说明。A 会让 agent 反复重试；B 让 agent 去改参数，但参数本身没问题；C 把政策问题说成权限问题。

**3.** A subagent calls a shipping-status tool and gets a timeout. According to the guidance for transient errors, what should happen first?

- A. The subagent retries on its own; if it still fails, it reports to the coordinator what it tried and any partial results it already holds.
- B. The subagent immediately tells the user the service is down and stops.
- C. The subagent silently returns an empty result so the coordinator can continue.
- D. The coordinator restarts the whole task from the beginning.

答案：A。暂时性错误先由 subagent 自己消化，解决不了再带着“试过什么、拿到了哪部分结果”报给 coordinator。B 过早放弃；C 把失败伪装成空结果，信息被吞掉；D 浪费已有的进展。

**4.** Which tool error message is the most useful to an agent?

- A. "Error."
- B. "Operation failed."
- C. "Rate limit exceeded. Retry after 60 seconds."
- D. "Something went wrong on our side, sorry!"

答案：C。它既说明了原因，也告诉了下一步该怎么办。A、B 没有任何可用信息；D 只有道歉，看不出该不该重试、等多久。

**5.** A lookup tool for a rare visa category finds no rule and returns "is_error": true. The coordinator marks the whole session as a system failure. Which fix addresses the root cause?

- A. Make the coordinator ignore every is_error from this tool.
- B. Make the lookup tool return a normal "no matching rule found" result, and keep is_error for cases where the data source cannot be reached.
- C. Increase the number of retries for this tool.
- D. Replace the tool with a faster database.

答案：B。从源头把信号改对：没有匹配是成功的空结果，数据源够不到才是失败。A 会把真正的失败也盖住；C 会让 agent 对一个永远为空的结果反复重试；D 和这个问题无关。

---

## 今天配套的官方内容

1. **官方文档 · [Handle tool calls](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls)**（Claude 平台文档，预留 10 分钟）
   - 看哪里：「Handling errors with is_error」
   - 为什么看：失败怎么告诉模型，就看这一节。写 `lookup_order` 的三种返回时对照它。
   - 打开方式：点链接到官网看，免费

2. **视频 · Creating tools that Claude picks**（Anthropic 官方 YouTube，全长 3:17）
   - 看哪段：从 2:30「Error messages as prompts」
   - 为什么看：把报错当成给模型看的提示来写，只有不到一分钟，正中今天的主题。
   - 嵌入地址：<https://www.youtube-nocookie.com/embed/GqHhQGou3sE?start=150>，原视频：<https://www.youtube.com/watch?v=GqHhQGou3sE&t=150s>
   - 配套图文课：[Creating tools that Claude picks（Tool use with the Messages API）](https://academy.claude.com/courses/tool-use-with-the-messages-api/creating-tools-that-claude-picks)，官方标注 9 分钟
