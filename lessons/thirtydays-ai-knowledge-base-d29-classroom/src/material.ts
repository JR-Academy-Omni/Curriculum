// Day 29 lesson text from jr-ai-learning (ai-knowledge-base, "handover-guide"), copied as written.

/** The practice material as CareerOS gives it. */
export const MATERIAL = "| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |\n\n| 查询 | 预期 | 边界 |\n| --- | --- | --- |\n| 工位什么时候放位？ | BOOK-03 | 放位同义词 |\n| 15 岁首次用 3D 打印机要培训吗？ | VISIT-02、EQUIP-01 | 独立条件 |\n| 预约开始还有一小时，可以自行取消吗？ | BOOK-02 | 不取 24 小时旧条款 |\n| 周六几点开门，可以免费停车吗？ | VISIT-01 | 仅部分有依据 |\n| 公共设备的文件名能写访客电话吗？ | FILES-02 | 与服务台电话查询区分 |\n| 激光设备的租金能退款吗？ | 无 | 资料不足 |\n\n待确认改动：EQUIP-V19 的 PETG 条款，未获批，不进入当前答复。";
/** Material text before the first source paragraph (case facts, inventory, imported text…). */
export const INTRO = "| 资料 | 编号 | 版本 | 状态 | 段落 | 用途 |\n| --- | --- | --- | --- | --- | --- |\n| 预约手册 | BOOK | 2.1 | 现行 | BOOK-01～03 | 预约、取消、迟到 |\n| 入场手册 | VISIT | 1.4 | 现行 | VISIT-01～03 | 开放、陪同、签到 |\n| 设备使用手册 | EQUIP | 1.8 | 现行 | EQUIP-01～03 | 培训、耗材、故障 |\n| 文件处理规则 | FILES | 1.2 | 现行 | FILES-01～02 | 保留与隐私 |\n| 预约手册 | BOOK-OLD | 1.6 | 历史 | BOOK-OLD-02 | 仅核查旧规则 |\n\n| 查询 | 预期 | 边界 |\n| --- | --- | --- |\n| 工位什么时候放位？ | BOOK-03 | 放位同义词 |\n| 15 岁首次用 3D 打印机要培训吗？ | VISIT-02、EQUIP-01 | 独立条件 |\n| 预约开始还有一小时，可以自行取消吗？ | BOOK-02 | 不取 24 小时旧条款 |\n| 周六几点开门，可以免费停车吗？ | VISIT-01 | 仅部分有依据 |\n| 公共设备的文件名能写访客电话吗？ | FILES-02 | 与服务台电话查询区分 |\n| 激光设备的租金能退款吗？ | 无 | 资料不足 |\n\n待确认改动：EQUIP-V19 的 PETG 条款，未获批，不进入当前答复。";
/** Material text after the source paragraphs (imported text, notes…). */
export const OUTRO = "";
/** Source paragraphs in the material, by ID. */
export const SRC: Record<string, string> = {};
/** The empty work file the learner fills. */
export const STARTER = "# 维护交接\n\n当前版本：\n\n待确认改动：\n\n| 责任角色 | 操作 | 产物或验收 |\n| --- | --- | --- |\n| | | |\n\n撤回触发：\n\n恢复后重跑：";
/** The completed work file. */
export const REFERENCE = "# 纸港维护手册\n\n**接班时**，在资料页核对 BOOK 2.1、VISIT 1.4、EQUIP 1.8、FILES 1.2 为现行。BOOK-OLD 1.6 可打开阅读，只供追溯。EQUIP-V19 为待确认，禁止纳入答复。\n\n| 角色 | 操作 | 证据 |\n| --- | --- | --- |\n| 馆务负责人 | 确认条款、版本和生效时间 | 批准记录和原文 |\n| 知识库维护者 | 保存当前版本，再登记新资料及独立段落编号 | 命名快照、变更表、可点击引用 |\n| 复核人 | 运行内置和自定义校验，点开原文核对 | 各自的通过数、失败编号及缺口 |\n| 发布维护者 | 审批与校验满足后切换，生成可复制工作区副本 | 正式快照、副本与回退目标 |\n\n**撤回触发**：获批前出现 PETG 可用，或现行取消命中 BOOK-OLD-02。打开上一已核对版本，重跑打印耗材、取消一小时、周六和停车合问。核对 EQUIP-01、BOOK-02、VISIT-01 与部分依据标志后再交接。";
/** CareerOS's check request for each of the four steps. */
export const PROMPTS = ["用我提供的材料核对这一步的成果。预期是「四份现行、一份历史以及一条待确认改动。」。检查「历史可读，未进入当前答复。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「四步和各自证据。」。检查「生效前先留可恢复快照。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「PETG 未批准或历史误引时撤回。」。检查「恢复到最后确认过的工作区。」。只列能定位到材料的依据，缺项请指出。", "用我提供的材料核对这一步的成果。预期是「能找到历史、当前答复和三个校验。」。检查「三条都能回到原文。」。只列能定位到材料的依据，缺项请指出。"] as const;
