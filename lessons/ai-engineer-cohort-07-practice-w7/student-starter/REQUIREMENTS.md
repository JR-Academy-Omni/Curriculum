# W7 实验验收要求

在src/rag.ts实现独立TypeScript/Node程序，无额外依赖，不修改生产App。数据均为合成政策。

- 从项目根data读取policies.json。section边界内按字符窗口切块，保留metadata；chunk_id包含document/version/section/位置/hash；非法overlap停止。
- 导出contracts.ts中的接口。defaults: mode=offline,top_k=2,chunk_chars=420,overlap=60,min_score=.12,embedding_model="",generation_model=""。
- allowed要求status=current、facility_id匹配、role在allowed_roles中。CLI身份只是模拟。
- retrieve先过滤，再按允许内容建TF-IDF词汇向量、cosine、top-k，返回原文/metadata/score。不得按问题或expected标签硬编码答案。零向量score0，维度不一致报错。
- validateOutput检查对象、status、claims、missing_information、非空text、非空source_ids；ID必须属于本次context；no_answer不含claim。它不核查语义支持。
- CLI: chunks、retrieve、validate、ask、eval、context，参数为--name value。支持question/role/facility/top-k/chunk-chars/overlap/min-score/split/report。validate接收context与answer文件路径。
- retrieve导出question、identity、contexts、candidate_version。Code工具会话只读context文件，生成answer.json。
- ask/candidate离线baseline只摘录超过阈值的原文，标method=lexical_excerpt_baseline；无证据no_answer。保留检索结果、source map、latency、版本和失败。不是自动LLM生成。
- evaluate使用data/cases.json中的dev案例；expected_sources为document_id:section。记录至少一个来源hit@k、status_matches、access_filter_pass和逐条结果；未执行Ragas与cost写null。固定版本按实际内容hash，expected仅用于评分。
- context显示task_context.json，保持Draft与人工审核边界。真实App、神经embedding、自动模型API均未在本离线实验完成。

运行：node --experimental-strip-types src/rag.ts retrieve --question "What must a correction record preserve?" --report reports/context.json
验证：node --experimental-strip-types src/rag.ts validate --context reports/context.json --answer reports/answer.json
测试：node --experimental-strip-types --test test_rag_demo.ts
