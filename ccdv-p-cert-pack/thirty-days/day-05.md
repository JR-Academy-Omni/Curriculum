# Day 05 · 长任务一定会断，断了以后

| 项 | 内容 |
|---|---|
| 阶段 | 第 1–5 天 · 看清这张证，开始拆 agent |
| 考纲 | 域 1 Advanced Agent Architecture and Orchestration（17%）· 考点 1.2 Durable Execution and State Management |
| 学完能做到 | 说清状态放哪、检查点怎么切、幂等键怎么生成；人工审批是一个持久等待；自托管循环和 Managed Agents 的取舍 |
| 今天的小练习 | 退款流程的步骤恢复表，回答「退款成功、回复客户之前进程被杀」会怎样 |
| 讲课时长 | 约 15 分钟 |
| 老师 | 小飞老师 |
| 底稿 | public/outline.json L06（1.2 部分） |

## 旁白剧本

### 开场 · welcome

**welcome-01 · 接上昨天**

欢迎回来，我是小飞老师。昨天你学了怎么拆 agent，写了一份派工说明。今天是前五天的最后一节，我们讲一个更现实的问题：任务跑到一半，断了，怎么办？

**welcome-02 · 今天做完手里有什么**

这是域 1 的第二个考点，Durable Execution and State Management，持久执行和状态管理。今天做完，你手里有一张步骤恢复表。它会逼你回答一个很具体的问题：退款已经成功，回复还没发出去，进程被杀了，会发生什么？客户会不会被退两次，或者永远收不到回复？这张表，会是你以后设计任何多步流程的底子。

### 讲解 · idea — 断了以后，要回答四个问题

**idea-01 · 断，是常态**

先说一个事实：长任务一定会断。想象一个任务要跑四十分钟，调上百次工具。这么长的时间里，会遇到进程重启、部署、限流、网络抖动、模型返回被截断。不是会不会遇到的问题，是什么时候遇到的问题。

想象一下，你们组做了一次部署，十几个正在跑的任务全被打断，有的退款已经发出，有的还没有。大家只能一边翻日志，一边手工核对谁被退了、谁没被退。持久执行，就是为了让这样的夜晚不再出现。你的目标是：部署随时可以做，任务随时可以断，断了以后随时可以接上，而且接上以后不多做一件事，也不少做一件事。

持久执行要回答四个问题。我们一个一个来。

**idea-02 · 问题一：状态存在哪**

对话历史、已完成的步骤、工具返回的结果，这些东西必须落在进程外面。可以是数据库，可以是对象存储，也可以是工作流引擎自带的状态存储。

只存在内存里的状态，进程一重启，就没了。这听起来太基础，可是出事的系统里，一大半是栽在这里：开发时一切正常，因为从来没重启过。上线第一次部署，所有正在跑的任务，全部归零。

**idea-03 · 问题二：从哪接着跑**

答案是检查点。每完成一个有意义的步骤，写一个检查点。恢复的时候，读最后一个检查点，而不是从头开始。

关键在粒度。太粗，断一次，要重做半小时。太细，写检查点的开销比干活还大。一般的做法，是以「一次工具调用加它的结果」为单位。这个选择，我们待会儿用数字算一遍。

**idea-04 · 问题三：换了模型版本还能不能接上**

一个跑了三天的任务，中途可能赶上模型升级。所以检查点里存的，应该是跟模型无关的事实：做完了哪些步骤，工具返回了什么，业务对象现在是什么状态。不要存只有某个模型才读得懂的中间内容。

另外，恢复的时候，要记录用的是哪个模型版本、哪个提示词版本。升级以前，拿几个存量任务，做一次恢复测试，别等线上发现接不上。

**idea-05 · 问题四：重做会不会出事**

恢复，意味着某些步骤可能被执行两次。读操作重做，没关系。写操作，比如扣款、发邮件、建工单，重做就是事故。

办法是幂等。每个有副作用的工具调用，都带一个幂等键。比如用任务 ID 加步骤号生成。下游按这个键去重。这样重试十次，也只生效一次。

### 讲解 · steps — 一段代码，和三个取舍

**steps-01 · 每一步都先查，再做，再落盘**

下面这段代码，就是上面几条的缩影。

```python
# 每一步有副作用的工具调用都带幂等键
def run_step(task_id: str, step_no: int, tool_name: str, tool_input: dict):
    key = f"{task_id}:{step_no}"
    done = checkpoints.get(key)
    if done:                      # 这一步做过了，直接用上次的结果
        return done.result
    result = tools[tool_name](tool_input, idempotency_key=key)
    checkpoints.put(key, result)  # 先落盘，再往下走
    return result
```

逐行看。先用任务 ID 加步骤号，拼出一个键。拿着这个键去查检查点，如果这一步做过，直接返回上次的结果，不再执行。没做过，才去调工具，调的时候把这个键一并传给下游。拿到结果以后，先写进检查点，再往下走。

**steps-02 · 为什么键里要有两层保险**

你可能会想：既然查过检查点，为什么调工具时还要带键？

因为有一个缝：工具调用成功了，进程恰好在写检查点之前被杀。这时候检查点里没有这一步的记录，恢复后会再执行一次。如果没有下游的去重，这一步就做了两遍。有了键，下游一看，这个键已经处理过，直接把原来的结果还给你。所以，检查点是为了不重做，幂等键是为了重做了也无害。两层，缺一不可。

**steps-03 · 自己托管，还是让平台托管**

接着看第二个取舍：循环放在哪里跑。

自己用 Messages API 写循环，循环在你的服务里，会话状态你自己存、自己恢复，agent 配置是你的代码，工具在你的环境里执行。它适合要完全控制流程，或者有数据驻留、零数据保留要求的场合。

Claude Managed Agents 呢，循环由 Anthropic 托管。会话是平台上的持久对象，事件流可以断线重连。agent 配置存成带版本的对象，会话固定在某个版本上。工具执行在托管的沙箱容器里，也可以接你自己的工具。它适合不想自己维护循环、状态和沙箱的团队。

这里别急着判断谁好谁坏，它们是两种不同的取舍。自己托管，你得到控制权，也得到维护的责任：状态机、恢复逻辑、沙箱，都要自己写、自己测。托管，你省掉了这些，也要接受循环放在别人那里。

考试里这类题，判断的点通常是约束：有没有合规要求限制数据放哪，团队有没有人力去维护一套状态机，任务是不是要跑很久。

**steps-04 · 人工审批，也是状态**

最后一个，是人工审批。需要人点头的步骤，比如退款超过额度，或者删除资源，意味着任务要能停下来，等几个小时，甚至几天。

这要求三件事。状态完整落盘。等待期间，不占着进程。恢复时，能验证「批准的，还是原来那个请求」。所以别让进程睡着等，把审批做成工作流里的一个持久等待节点。等待的时候，系统里只有一条记录，写着「这个任务停在审批这一步，等某某批准」，不占内存，不占连接。批准一到，才把任务拉起来继续。

第三点特别容易漏。想象一下，假设批准的是「退款 200 元给客户 A」，等了三天，期间订单被改成了 300 元。如果恢复时不核对，就会拿旧的批准去执行新的请求。

### 课堂提问 · check

**check-01 · 考考你**

来，选一个。假设工单助手遇到一笔超过额度的退款，要等主管批准。主管通常在一两天内处理。你们组在讨论怎么实现。

> **Question.** A refund above the approval limit must wait for a manager, who usually responds within one to two days. Which design is the best?
> A. Keep the agent process running in a sleep loop until the manager answers.
> B. Persist the full task state, release the process, and resume when the approval arrives, after checking that the approved request is still the same one.
> C. Poll the approval system every second from a running process.
> D. Automatically approve the refund if no answer arrives within one hour.

**check-02 · 揭晓**

答案是 B。状态落盘，等待期间不占进程，批准到了再恢复，并且核对批准的还是原来那个请求。

A 是最常见的错：让进程睡着等。部署一次、重启一次，等待就没了，这是把状态放在内存里。C 是换个地方出问题：进程一直占着，还白白增加系统压力，而且依然没有解决状态丢失。D 完全没对准约束：审批的意义就是要有人点头，超时自动通过等于把闸门拆了。你看，这四个选项，只有一个把「状态在哪」和「恢复时验证什么」都想到了。

### 老师演示 · demo

**demo-01 · 检查点切多细，算一笔账**

先算检查点的粒度。假设一个任务要跑 100 步，总共 40 分钟，也就是每步平均 24 秒。在第 73 步，进程被杀了。

要是没有检查点，从头开始，要重做 73 步，73 乘以 24 秒，约 29 分钟。要是每 25 步写一个检查点，最后一个在第 50 步，要重做 23 步，约 9 分钟。要是每一步都写检查点，最多重做 1 步，约 24 秒。

你看，从 29 分钟，到 9 分钟，再到 24 秒。那为什么不一律每步都写？因为写检查点本身有开销。如果某些步骤只花 1 秒，却要多花 2 秒写检查点，就得不偿失。所以一般选「一次工具调用加它的结果」为单位：工具调用通常是慢的，也是有副作用的，值得记一笔。

**demo-02 · 退款流程的步骤恢复表**

现在做今天的主菜，给退款流程画恢复表。假设任务号是 task-4471。

| 步骤 | 做什么 | 读还是写 | 失败后能不能直接重做 | 幂等键 | 检查点写在哪 |
|---|---|---|---|---|---|
| 1 | 查订单 | 读 | 能 | 不需要 | 这一步之后 |
| 2 | 判断政策 | 读 | 能 | 不需要 | 这一步之后 |
| 3 | 退款 | 写 | 不能直接重做 | task-4471:3 | 这一步之后 |
| 4 | 回复客户 | 写 | 不能直接重做 | task-4471:4 | 这一步之后 |

现在回答那个问题：进程在「退款成功、回复客户之前」被杀。恢复后，系统读最后一个检查点。分两种情况。如果第 3 步的检查点已经写了，直接跳到第 4 步，发回复，客户只被退一次，也收到一次回复。如果恰好卡在退款成功、检查点还没写的缝里，恢复后会再调一次退款，但带着同样的键 task-4471:3，支付系统认得这个键，直接把原来的结果还回来，不会重复扣款。然后第 4 步照常执行。结论是：客户不会被退两次，也不会收不到回复。

**demo-03 · 升级前做一次恢复测试**

再演示一个常被跳过的动作：模型升级前的恢复测试。假设下个月要把工单助手换到新一版模型。你可以这样做：挑三个存量任务，一个停在第 2 步，一个停在退款之后、回复之前，一个停在等待审批。用新版本模型，从它们各自的检查点恢复，看三件事。能不能接上？有没有重复做某个写操作？恢复后记录里写的模型版本和提示词版本，是不是新的那一个？

三个任务都对得上，才放量。要是第二个任务恢复时重新退了一次款，你会庆幸这是在测试里发现的。这种测试做一次不过半小时，比线上出一次事故便宜太多。

### 你来做 · practice

**practice-01 · 画你自己的步骤恢复表**

好，轮到你了。用上面的退款流程，或者换成你们自己手上的一个多步骤流程，画一张自己的表。

> **任务**：画一张步骤恢复表。每一步写清：读还是写、失败后能不能直接重做、幂等键怎么生成、检查点写在这一步之前还是之后。然后回答一个问题：如果进程在「退款成功、回复客户之前」被杀掉，恢复后会发生什么？客户会不会被退两次，或者永远收不到回复？
> **交付**：一张表，加两三句话的回答。
> **检查**：
> - [ ] 每个写操作都有幂等键，格式能说清楚怎么拼出来（比如任务 ID 加步骤号）
> - [ ] 读操作标明了可以直接重做
> - [ ] 回答里说清了两种缝：检查点已写、检查点未写，两种情况的结果
> - [ ] 写明了恢复时要记录的模型版本和提示词版本

**practice-02 · 加一个人工审批步骤**

做完以后，加一个挑战。在退款前面，插入一个「超过额度需要主管批准」的步骤。在表里标出：状态存在哪、等待期间谁占着进程、恢复时要核对哪几项，才能确认批准的是原来的请求。

### 常见的坑 · verify

**verify-01 · 以为检查点就够了**

这里很多人会卡住。写了检查点，就觉得万事大吉。可是检查点和工具调用之间有一道缝，进程恰好死在缝里，恢复时没有记录，重做就会产生第二次副作用。所以有副作用的步骤，除了检查点，还要有幂等键，让下游帮你去重。

**verify-02 · 把模型才懂的东西写进检查点**

第二个坑，是把模型内部的中间内容原样存下来，恢复时再喂回去。换了模型版本，这份东西可能就读不懂，甚至会读出另一个意思。要存的是事实：做完了什么、工具返回了什么、业务对象现在是什么状态。

**verify-03 · 用 sleep 等审批**

第三个坑，就是刚才的 A 选项：让进程 sleep 等人批准。它在测试时很好用，一部署就全完。审批是一个持久等待，不是一个长时间的函数调用。

**verify-04 · 恢复后没人知道发生过恢复**

还有一个容易被忽视的坑：任务恢复过一次，但没有任何记录。以后查问题，你不知道这个任务是顺利跑完的，还是中间断过、被接上的。建议每次恢复，都写一条记录：从哪个检查点恢复、用的模型版本、提示词版本。这几行字，在第 13 天讲埋点的时候，你会发现它们有多值钱。

### 小结 · wrap

**wrap-01 · 今天就记住这几句**

长任务一定会断。状态放进程外面，检查点以一次工具调用加结果为单位，存和模型无关的事实。恢复会让步骤执行第二次，所以每个有副作用的调用都带幂等键，下游按键去重。自己托管适合要完全控制、有数据驻留或零数据保留要求的场合；Managed Agents 适合不想自己维护循环、状态和沙箱的团队。人工审批是持久等待，恢复时要核对批准的还是原来的请求。

**wrap-02 · 明天见**

前五天到这里结束了。你已经看清了这张证，打通了报名，补了前提，学会了拆 agent 和让任务扛得住中断。明天是第 6 天，我们讲考点 1.3：怎么用线上数据，决定一段流程该做成工作流，还是放给 agent。我们会看一组工单助手的路径统计，写出该收回哪一段、放开哪一段。明天见。

## 课后小测

**Q1.** A task step charges a customer's card. The process may crash and the step may run twice during recovery. Which approach prevents a double charge?

A. Generate a random UUID for every attempt and send it with the charge.
B. Build the idempotency key deterministically from the task ID and step number, and have the payment system deduplicate on that key.
C. Retry the charge until a success message is received.
D. Store the result only in the process's memory.

- Answer: B
- Explanation: A deterministic key such as task ID plus step number is the same on every retry, so the downstream system can recognise the repeat and return the original result. A random key differs on each attempt and defeats deduplication, blind retries make double charges more likely, and in-memory state is lost on restart.
- 解析：用任务 ID 加步骤号这样的确定性键，每次重试都一样，下游才能认出重复并返回原结果。随机键每次都不同，去重失效；盲目重试更容易重复扣款；只存在内存里，重启就没了。

**Q2.** Which TWO items are appropriate to store in a checkpoint for a task that may span a model upgrade? Select two.

A. Which steps are complete and what each tool returned.
B. The current state of the business objects involved, such as order status.
C. Intermediate content that only the original model version can interpret.
D. A copy of the process's heap memory.

- Answer: A, B
- Explanation: Checkpoints should hold model-independent facts: completed steps, tool results and business state. Content that depends on one model version may not be readable after an upgrade, and raw process memory is neither portable nor meaningful to a resumed task.
- 解析：检查点要存和模型无关的事实：做完了哪些步骤、工具返回了什么、业务对象的状态。只有原模型版本才读得懂的内容，升级后可能读不了；进程内存既不能迁移，对恢复的任务也没有意义。

**Q3.** A team has a zero-data-retention requirement and must control exactly where session state is stored. Which option fits best?

A. Run the agent loop in their own service, using the Messages API, and store state themselves.
B. Use Managed Agents, because the platform stores the session and handles everything.
C. Keep state only in the model's context window.
D. Ask users to re-submit the whole task after each interruption.

- Answer: A
- Explanation: Self-hosting the loop gives full control over flow and where state lives, which suits data-residency and zero-data-retention requirements. Managed Agents suit teams that prefer not to maintain the loop, state and sandbox, but the constraint here points the other way. Context-only state and resubmission do not provide durable execution.
- 解析：自己托管循环，流程和状态存放位置都由你控制，适合数据驻留和零数据保留的要求。Managed Agents 适合不想自己维护循环、状态和沙箱的团队，但这道题的约束指向另一边。只靠上下文窗口或让用户重新提交，都不是持久执行。

---

## 今天配套的官方内容

1. **官方文章 · [Effective harnesses for long-running agents](https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents)**（Anthropic 工程博客，预留 10 分钟）
   - 看哪里：「Agent failure modes and solutions」
   - 为什么看：长任务断在哪、怎么接上，官方列了坏法和对策。
   - 打开方式：点链接到官网看，免费

2. **官方文档 · [Hosting the Agent SDK](https://code.claude.com/docs/en/agent-sdk/hosting)**（Claude Code文档，预留 10 分钟）
   - 看哪里：「Choose a session pattern」
   - 为什么看：状态放哪，先看有哪几种会话模式。
   - 打开方式：点链接到官网看，免费
