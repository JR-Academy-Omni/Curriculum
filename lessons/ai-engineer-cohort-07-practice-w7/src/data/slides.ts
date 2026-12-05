export interface SlideData { title:string; tag:string; lead:string; items:string[]; layout:string; code:string; note:string; foot:string }
export const slides: SlideData[] = [
  {
    "title": "把政策变成可检查的回答",
    "tag": "W7 PRACTICE · ALEX OU · 120 MIN",
    "lead": "Build and Prove Policy RAG from Scratch",
    "items": [
      "读懂输入与来源",
      "亲手检查检索和引用",
      "用失败案例证明边界"
    ],
    "layout": "cover",
    "code": "",
    "note": "开场：今天做的是 W7 实践，W7 Agents 是另一节理论课。先展示最后能得到什么。老师演示、学生跟做，不从头重复 W4/W5 理论。",
    "foot": ""
  },
  {
    "title": "把前六周连成一条线",
    "tag": "00 · WHAT CAME BEFORE",
    "lead": "理论课解释为什么，实践课把能力接进同一个项目。",
    "items": [
      "W1–W3｜需求与规则 → UI → 非 AI 业务 MVP。",
      "W4｜理论学 RAG；实践做语音与转录确认。",
      "W5｜理论学评估改进；实践整理工程工作区。",
      "W6｜理论学 MCP；实践定义 W7 的评估契约。"
    ],
    "layout": "pairs",
    "code": "",
    "note": "两分钟连接先修；这是课程安排，不保证学生实际实现。快速问当前项目能否启动、有没有eval结果。W7理论Agent与本次RAG实践是不同课。",
    "foot": ""
  },
  {
    "title": "今天交付一条能复查的证据链",
    "tag": "00 · OUTCOME",
    "lead": "回答好不好，要能往回追到输入和原文。",
    "items": [
      "问题与可信身份",
      "实际检索到的 chunk 和版本",
      "回答、source map 与验证结果",
      "固定开发集的一次对照报告"
    ],
    "layout": "flow",
    "code": "",
    "note": "先展示 demo/reports/dev_offline.json，不展开数字。说明报告不是完整生产认证，真实模型路径需要单独运行。",
    "foot": ""
  },
  {
    "title": "一条政策，先问它能证明什么",
    "tag": "01 · SYNTHETIC CORPUS",
    "lead": "以下内容由教师为教学虚构，不是澳洲法律或真实机构政策。",
    "items": [
      "Confirmed note 更正时保留原版本。",
      "记录更正人、时间、原因及前一版本。",
      "文档：NOTE · v2 · section: correction"
    ],
    "layout": "quote",
    "code": "",
    "note": "口头读原文，问学生能否据此证明某位护士今天已做过更正。不能：政策是规范，不是事件证据。",
    "foot": "来源：demo/data/policies.json，全部为合成教学资料。"
  },
  {
    "title": "应该做什么，与实际做了什么",
    "tag": "01 · EVIDENCE TYPES",
    "lead": "两类来源可以放在同一上下文，作用必须区分。",
    "items": [
      "护理观察｜12:10，DEMO-001 拒绝午餐；原因未提供。",
      "政策要求｜记录观察、时间，以及实际采取的动作。",
      "允许草稿｜记录拒绝午餐和时间，原因未提供。",
      "禁止补写｜“已通知主管”“已完成干预”“确诊抑郁”。"
    ],
    "layout": "pairs",
    "code": "",
    "note": "让学生举手或聊天回答：政策要求通知主管，能否写“已通知”？不能。本课查询先做 policy answer，最后展示 progress-note context fixture。",
    "foot": ""
  },
  {
    "title": "先读项目，再让 AI 动手",
    "tag": "01 · PROMPT 0",
    "lead": "读 README、契约和测试，只输出小范围计划。",
    "items": [
      "输入｜合成政策、问题、可信身份。",
      "接口｜chunkDocuments / retrieve / validateOutput / evaluate。",
      "边界｜不改 App、不读取密钥、不引入 RAG framework。",
      "验收｜每一轮保存输出，由人解释结果。"
    ],
    "layout": "pairs",
    "code": "",
    "note": "打开PROMPTS.md的Prompt0。老师核对计划再开始实现。两条路径口头说明：文档预处理与每次查询分开。不要把最初计划写成几十个文件的重建项目。",
    "foot": ""
  },
  {
    "title": "切块先保留条件，再考虑大小",
    "tag": "02 · PROMPT 1 · CHUNKING",
    "lead": "如果条件与结论分开，模型可能看到半条规则。",
    "items": [
      "过小｜“更正保留原版本”与适用条件被切开。",
      "过大｜无关内容增加，证据难以定位。",
      "Overlap｜缓解边界丢失，同时引入重复。",
      "本实验｜先按 section，再按字符窗口；字符不是 token。"
    ],
    "layout": "points",
    "code": "",
    "note": "先读PROMPTS.md的Prompt1，再让工具实现chunk接口。要求展示一条具体chunk和来源。课堂不逐行默写，但学生必须解释字段和切块条件。运行chunks检查，而不是相信工具说完成。",
    "foot": ""
  },
  {
    "title": "Metadata 不是附加装饰",
    "tag": "02 · TRACEABILITY",
    "lead": "缺了这些字段，引用、版本和权限都难以核验。",
    "items": [
      "document_id + section｜定位原始条款",
      "version + status｜区分当前与归档",
      "facility_id + allowed_roles｜限定可访问集合",
      "chunk_id + content_hash｜定位本次切块内容"
    ],
    "layout": "pairs",
    "code": "",
    "note": "让学生在代码里找到字段用途：allowed 用 scope，sourceMap 用身份，hash 用追踪。代码只实现 current/archived 教学模型，不处理任意历史时点查询。",
    "foot": ""
  },
  {
    "title": "向量表示关系，不验证事实",
    "tag": "02 · EMBEDDING",
    "lead": "同一空间比较 query 与文档；分数不是正确率。",
    "items": [
      "cos(q,d) = (q·d) / (||q|| ||d||)",
      "q=(1,0)，d₁=(1,0)：1；d₂=(0,1)：0",
      "否定、日期、身份不同，含义可能完全改变。"
    ],
    "layout": "formula",
    "code": "",
    "note": "二维只解释角度，不给真实模型维度命名。真实模型通常维度更多。更换 embedding 模型需重建索引，部分模型 query/document 有不同编码约定，应按供应商规范。",
    "foot": "参考：OpenAI Embeddings guide，见 SOURCE_MAP.md。"
  },
  {
    "title": "无独立 API，也能检查证据链",
    "tag": "02 · EXECUTION MODE",
    "lead": "本地程序检索；Code 工具会话读片段生成；程序再校验。",
    "items": [
      "本地检索｜TF-IDF + cosine，词汇 baseline，不是语义模型。",
      "模型桥接｜Codex / Claude Code 只读 context.json，生成 answer.json。",
      "程序校验｜引用身份和结构；人工再检查每条 claim。",
      "真实 API｜接口保留，未调用验证；后续替换 embedding 后重新评估。"
    ],
    "layout": "pairs",
    "code": "",
    "note": "用户无独立API，本节以本地检索+当前编程工具会话完成模型桥接。工具自身需要联网，不能说全程离线。接口演示与生产自动调用模型是不同的。",
    "foot": ""
  },
  {
    "title": "权限先于检索候选集合",
    "tag": "03 · RETRIEVAL",
    "lead": "身份由应用提供，用户问题不能修改 role 或 facility。",
    "items": [
      "只选 status=current。",
      "只选当前 facility 允许的来源。",
      "只选可信 role 能读的来源。",
      "再计算相似度、排序和 top-k。"
    ],
    "layout": "points",
    "code": "",
    "note": "跑 manager code 的 nurse/manager 两条查询，看 retrieved_contexts 是否含 REVIEW。CLI role 参数只是教学身份模拟，不是生产认证。",
    "foot": ""
  },
  {
    "title": "top-k 是预算，不是答案保证",
    "tag": "03 · RANKING",
    "lead": "排名第一，只说明在当前候选里它最相近。",
    "items": [
      "k 增大：可能补回证据，也可能增加噪声。",
      "Similarity threshold：按检索器和数据校准。",
      "高分相关片段：仍可能缺少问题要求的具体信息。"
    ],
    "layout": "points",
    "code": "",
    "note": "不要教通用 0.8 阈值。本示例 .12 是离线教学启发式，不能直接复制到真实 embeddings 的验收标准。",
    "foot": ""
  },
  {
    "title": "Prompt 2：实现检索，再比较 top-k",
    "tag": "03 · PROMPT 2 · 15 MIN",
    "lead": "打开 PROMPTS.md 的完整 prompt，先预测再看结果。",
    "items": [
      "可信权限先过滤；不接受问题里的自授角色。",
      "导出 reports/context.json，保留 ID、原文和分数。",
      "保持问题不变，对比 top-k=1 与 3。"
    ],
    "layout": "code",
    "code": "实现 allowed、cosine 和 retrieve。\n使用 TF-IDF 词汇 baseline。\n只读当前机构与角色可访问的 current 政策。\n导出 question、identity、contexts。\n跑一次正常与越权案例，报告实际结果。",
    "note": "学生完整Prompt2位于工作单，不从投屏手打长命令。18–38分钟完成Prompt1，38–55分钟完成Prompt2。老师演示最终命令，学生工具自己执行检查。",
    "foot": ""
  },
  {
    "title": "休息五分钟，保存你的证据",
    "tag": "BREAK · 55–60 MIN",
    "lead": "回来继续把检索结果变成可校验的输出。",
    "items": [
      "保存本次问题、top-k 和 retrieved_contexts。",
      "不要更换模型、数据集和多个参数。",
      "暂时跑不动的同学：先用报告跟着分析。"
    ],
    "layout": "cover",
    "code": "",
    "note": "55分钟准时休息。课前发好 demo 压缩包，不在休息期间临时重装全套 App。",
    "foot": ""
  },
  {
    "title": "先看模型实际收到了什么",
    "tag": "04 · CONTEXT ASSEMBLY",
    "lead": "相关 chunk 没进入实际 prompt，模型仍然看不到证据。",
    "items": [
      "稳定规则｜任务、允许来源、输出契约、失败行为。",
      "动态资料｜question、允许的 policy excerpts。",
      "业务输入｜workflow 与 confirmed transcript 分开标注。",
      "最小化｜仅放任务需要的字段，保留来源和版本。"
    ],
    "layout": "pairs",
    "code": "",
    "note": "打开导出的reports/context.json，展示question/contexts。下一步只让Code工具读取这个文件，禁止修改它、读取标签或到其他文件找答案。JSON分栏不是完整注入防护，人工review仍需。",
    "foot": ""
  },
  {
    "title": "Prompt 3：只根据片段生成答案",
    "tag": "04 · PROMPT 3 · MODEL BRIDGE",
    "lead": "同一个 Code 工具会话，此轮从编程搭档切换成回答模型。",
    "items": [
      "只读 context.json；写 answer.json。",
      "每条 claim 引用本次真实 chunk ID。",
      "缺所需信息时 no_answer；不能补写动作。"
    ],
    "layout": "code",
    "code": "{\n  \"status\": \"answered\",\n  \"claims\": [{\n    \"text\": \"Preserve the original version.\",\n    \"source_ids\": [\"<returned chunk ID>\"]\n  }],\n  \"missing_information\": \"\"\n}",
    "note": "复制PROMPTS.md的Prompt3。不要运行API；让工具当前模型只依据检索上下文作答。打开answer.json逐条核原文，再用程序验证。教师示例明确是本次助手人工桥接生成，不是产品API结果。",
    "foot": ""
  },
  {
    "title": "引用身份由程序解析",
    "tag": "04 · CITATION VALIDATION",
    "lead": "模型提出 source ID；程序只接受本次允许使用的来源。",
    "items": [
      "检查字段、类型、非空 claim。",
      "每条 claim 至少引用一个本次 context ID。",
      "程序用 sourceMap 解析文档、版本、小节。",
      "合法 ID ≠ 引用内容支持这句话。"
    ],
    "layout": "points",
    "code": "",
    "note": "运行 test 中最后一条：用更正规则引用“存储温度22度”，结构检查仍通过。这是预期教学结果，语义支持必须另查。",
    "foot": ""
  },
  {
    "title": "Prompt 4：让坏引用过不了关",
    "tag": "04 · PROMPT 4 · 10 MIN",
    "lead": "用合法、编造及不在本次 context 的 ID 验证边界。",
    "items": [
      "合法 ID｜应通过身份检查。",
      "编造 ID｜应被拒绝。",
      "真实但不在本次 context 的 ID｜也应被拒绝。"
    ],
    "layout": "code",
    "code": "node --experimental-strip-types rag_demo.ts validate \\\n  --context reports/context.json \\\n  --answer reports/answer.json",
    "note": "工作单Prompt4要求实现validate接口；老师用demo/rag_demo.ts，学生用starter/src/rag.ts。测试拒绝编造ID和本次不可用ID。合法ID支持错误claim的最后一条测试应通过结构检查，说明还缺语义核验。",
    "foot": ""
  },
  {
    "title": "没有答案，与系统坏了分开",
    "tag": "05 · FAILURE STATES",
    "lead": "失败原因不同，用户提示和工程处理也应不同。",
    "items": [
      "证据不足｜no_answer；不补写。",
      "越权来源｜检索阶段排除；不泄露内容。",
      "输出不合法｜invalid_output；停止或人工检查。",
      "Provider 超时/错误｜明确报告异常，不假装成没有政策。"
    ],
    "layout": "pairs",
    "code": "",
    "note": "本程序对 provider error 显式退出，不会自动降级成离线答案。生产应转受控错误状态，本周不做通用 retry harness。",
    "foot": ""
  },
  {
    "title": "相关，不等于足够回答",
    "tag": "05 · LIVE FAILURE DIAGNOSIS",
    "lead": "问：completed progress notes 的规定存储温度是多少？",
    "items": [
      "检索可能找到 progress-note 条款。",
      "这些条款没有规定任何存储温度。",
      "离线摘录器可能仍返回 answered。",
      "这正是要修复和评估的失败，不能隐藏。"
    ],
    "layout": "quote",
    "code": "",
    "note": "运行 D09 问题。学生先看 used_contexts，再判断有没有具体温度。Live model 应按约束拒答，但必须实际验证，不能预设成功。",
    "foot": ""
  },
  {
    "title": "先定失败层，再动参数",
    "tag": "05 · DEBUGGING",
    "lead": "不要在每个失败上都先改 prompt。",
    "items": [
      "Ingestion｜原文或切块缺内容：查 parser/chunks。",
      "Retrieval｜正确 chunk 没找到：查 filter/ranking。",
      "Assembly｜找到却没送入：查 context。",
      "Generation / Policy｜有证据却编造，或来源越权。"
    ],
    "layout": "points",
    "code": "",
    "note": "让学生把 D09 分到“相关证据不足但仍回答”，不是简单漏检。再给例子：有v2却检到v1，优先修版本过滤。",
    "foot": ""
  },
  {
    "title": "用固定契约做评估",
    "tag": "06 · PROMPT 5 · 15 MIN",
    "lead": "先用开发集改进，留出集最后验收。",
    "items": [
      "本包：10 条 dev + 5 条 holdout，全部合成。",
      "记录 dataset/candidate version、运行时间与配置。",
      "原 W6 可用时：写 adapter，沿用原字段与标签。",
      "没有 W6 代码：明确本包是独立参考契约。"
    ],
    "layout": "code",
    "code": "node --experimental-strip-types rag_demo.ts eval \\\n  --split dev --report reports/dev_offline.json",
    "note": "使用PROMPTS.md的Prompt5，candidate baseline只摘录原文，明确不是LLM生成；不能按测试label硬编码运行时答案。5条holdout只在教师参考里，学生starter仅有10条dev。",
    "foot": ""
  },
  {
    "title": "找到来源，也可能答得不对",
    "tag": "06 · READ THE REPORT",
    "lead": "以下是本包离线基线的一次真实运行，仅作教学。",
    "items": [
      "来源 Hit@2：6 / 6 个有来源标签的案例。",
      "回答状态符合预期：7 / 10。",
      "权限过滤：10 / 10；仍需逐项检查。",
      "未运行 Ragas；没有语义正确率或生产结论。"
    ],
    "layout": "metrics",
    "code": "",
    "note": "来源hit只说明至少取到标注section，不等于证据全覆盖。D08/D09/D10出现过度回答，但权限过滤仍通过。不是说系统泄露了manager code。",
    "foot": "来源：demo/reports/dev_offline.json；10条合成开发案例，offline。"
  },
  {
    "title": "只做一个可以解释的改变",
    "tag": "06 · LAB 3 · 8 MIN",
    "lead": "固定数据、模型和规则，仅改变 top-k 或 chunk size。",
    "items": [
      "保留 baseline report。",
      "运行 candidate，比较逐条结果。",
      "报告改善、退化和没有变化。",
      "不能为了更好看而改 expected labels。"
    ],
    "layout": "code",
    "code": "node --experimental-strip-types rag_demo.ts eval \\\n  --split dev --top-k 1 \\\n  --report reports/dev_top1.json",
    "note": "本次演示不预设 top-k=1 更好。学生读D01和D09，解释单看Hit@k或状态为何不够。用固定开发集可调参，holdout不是反复刷分集。",
    "foot": ""
  },
  {
    "title": "接入 App 时，保留来源的分工",
    "tag": "07 · INTEGRATION CONTRACT",
    "lead": "当前 App main 已有管理端；护士端流程仍需接入。",
    "items": [
      "业务字段｜resident / shift / activity 与可信身份。",
      "事实依据｜确认版本的 transcript / 核验观察。",
      "政策依据｜当前可访问的 policy chunks。",
      "输出边界｜Draft → 人工审核；禁止自动 Confirm。"
    ],
    "layout": "pairs",
    "code": "node --experimental-strip-types rag_demo.ts context",
    "note": "展示fixture即可，不在本周修改NestJS。运行 node --experimental-strip-types rag_demo.ts context。最新App有管理端代码，护士流程未实现；还依赖../shared。完整工程接入待实际接口确认。本节不通过启动管理后台阻塞RAG教学。",
    "foot": "教师演示：demo/rag_demo.ts context（合成 workflow fixture）。"
  },
  {
    "title": "下课前，用自己的话解释",
    "tag": "07 · EXIT TICKET",
    "lead": "代码能跑，只是第一步。",
    "items": [
      "为什么 top-1 不代表有答案？",
      "为什么合法引用仍可能支持不了结论？",
      "为什么政策不能证明某个护理动作已发生？",
      "作业：一次对照报告 + 一个失败定位 + 待接入点。"
    ],
    "layout": "cover",
    "code": "",
    "note": "随机点一位解释，而不是问大家懂了吗。作业提交corpus/config/report/一条失败分析，不要求额外美化UI。最后预告下一实践服务边界与MCP。",
    "foot": ""
  }
];
