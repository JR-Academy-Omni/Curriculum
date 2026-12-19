// Day 2 material, from ccdv-f-cert-pack/thirty-days/day-02.md. Exam rules: CLAUDE_CERT_FAMILY.md.

export const EMAILS = [
  { id: "gmail", text: "you@gmail.com", opens: false },
  { id: "qq", text: "you@qq.com", opens: false },
  { id: "outlook", text: "you@outlook.com", opens: false },
  { id: "company", text: "成员公司的邮箱", opens: true }
];

export const STATIONS = [
  { name: "开通账号", who: "匠人", big: "7 到 10 天", note: "域名没登记要联系官方处理，今天就开始办" },
  { name: "点 Register", who: "你", big: "Register", note: "在 Partner Academy 打开 CCDV-F 的认证页" },
  { name: "核对资料", who: "你", big: "姓名一字不差", note: "和考试当天要带的证件完全一样" },
  { name: "去 Pearson", who: "你", big: "Continue to Pearson", note: "点这个按钮，跳到约考的网站" },
  { name: "选日期", who: "你", big: "线上，或考场", note: "再挑日期和时间，想好改期的时限" },
  { name: "结账", who: "你", big: "考试费另付", note: "直接付给官方，价格以结账页面为准" }
];

export const DAY = 24 * 60 * 60 * 1000;
/** Today is Day 2, so Day 28 is 26 days away; mock B leaves two full days for repair. */
export const MOCK_A = 26;
export const MOCK_B = 29;
