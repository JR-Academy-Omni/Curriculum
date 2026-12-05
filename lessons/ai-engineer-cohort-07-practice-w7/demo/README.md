# W7 教师参考

TypeScript/Node标准库，无需npm install。Node22.18+推荐，本次Node25.2.1已测。低版本Node22可加--experimental-strip-types。

```bash
node --experimental-strip-types --test test_rag_demo.ts
node --experimental-strip-types rag_demo.ts retrieve --question "What must a correction record preserve?" --report reports/context.json
node --experimental-strip-types rag_demo.ts validate --context reports/context.json --answer reports/answer_teacher_example.json
node --experimental-strip-types rag_demo.ts eval --split dev --report reports/dev_offline.json
node --experimental-strip-types rag_demo.ts context
```

retrieve与validate之间，将PROMPTS.md的Prompt3交给当前Code工具会话，生成reports/answer.json。教师示例由本次助手依据实际context生成，不是程序自动调用API。

默认offline=TF-IDF词汇向量+cosine+原文摘录，不是神经语义embedding。它会在主题相关但缺答案时过度回答，保留该缺陷供教学。人工桥接=本地检索→Code工具生成→本地验证→人工核原文；Code工具本身仍联网。

可选live需配置OPENAI_API_KEY、CAREKIND_CHAT_MODEL及可选CAREKIND_EMBED_MODEL；本次未实际调用、未计价。不要把密钥粘贴到聊天或仓库。缓存仅在进程内，冷启动embedding调用计入usage与latency。

数据7份合成文档，含归档、manager-only、另一facility；15条案例（10dev+5教师holdout）。ID校验不证明语义正确；阈值仅教学启发式；CLI role/facility不是认证；测试通过不证明生产安全。Ragas、真实业务接入与自动模型API不在本次离线验收范围。
