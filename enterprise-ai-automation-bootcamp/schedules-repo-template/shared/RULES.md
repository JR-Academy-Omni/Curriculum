# 所有任务共用规则

1. 事实只来自 `sot/` 和 `inbox/`。每条事实标出来源编号（例如 W1-02）。
2. 没有的信息不补：日期、价格、名额、客户证言、效果数字缺了就写 `blocked: 缺 xxx`。
3. 每个工作文件开头都有状态行，只用这些值：
   `draft` `approved` `needs-fix` `reviewed` `approved_to_publish` `scheduled` `published` `blocked` `failed`
4. 只有人能把状态改成 `approved` 或 `approved_to_publish`。任务不能替人批准。
5. 写稿的和审稿的不能是同一个任务。审稿只写结论和原因，不动手改稿。
6. 每条内容一个固定编号：`周-平台-序号`，例如 `2026-W49-xhs-01`。重试用同一个编号。
7. 一个平台失败只记那个平台，其他平台照常。
8. 不确定发布目标（账号、时区、队列是否暂停）就不发，写 `blocked`。
