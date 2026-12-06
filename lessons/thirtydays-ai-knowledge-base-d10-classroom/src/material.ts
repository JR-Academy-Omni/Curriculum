// Day 10 lesson text from jr-ai-learning (ai-knowledge-base, "data-minimisation"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "文件 A：visitor-0000000000-print.stl。十个零表示访客联系方式占据的位置。文件 B：gear-bracket.stl，为设计描述。文件 C：公开的文件处理规则。\n\n### FILES-02\n\n请勿将姓名、联系方式或未经授权的第三方资料写入公共设备的文件名与任务备注。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "文件 A：visitor-0000000000-print.stl。十个零表示访客联系方式占据的位置。文件 B：gear-bracket.stl，为设计描述。文件 C：公开的文件处理规则。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {"FILES-02": "请勿将姓名、联系方式或未经授权的第三方资料写入公共设备的文件名与任务备注。"};
/** The empty work file the learner fills. */
export const STARTER = "# 资料筛查\n\n| 文件 | 是否含个人信息 | 处理动作 | 是否入库 | 理由 |\n| --- | --- | --- | --- | --- |\n| | | | | |";
/** The completed work file. */
export const REFERENCE = "# 入库与文件名筛查\n\n| 文件 | 风险 | 处理 | 入库 |\n| --- | --- | --- | --- |\n| A | 号码位置表示个人联系方式 | 改用 gear-job.stl 等任务描述；去掉号码 | 否，访客任务文件 |\n| B | 文件名仅描述零件 | 可保留文件名 | 否，访客任务文件 |\n| C | 公开规则说明联系方式不能写入文件名 | 保留原文和 FILES-02 | 是，支持公开查询 |\n\n上传前再核对文件正文和任务备注，第三方资料需要授权。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「姓名、联系方式、未经授权的第三方资料」。检查「文件名和任务备注都检查」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「A 移除号码位置，B 可保留名称」。检查「不写入真实联系方式」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「只纳入公开政策 C」。检查「文件名合规不等于适合入库」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「FILES-02 出处」。检查「引用支持规则而非真实访客信息」。只列能定位到材料的依据，缺项请指出。"] as const;
