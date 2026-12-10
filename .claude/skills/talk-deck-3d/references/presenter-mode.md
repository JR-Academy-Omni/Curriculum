# 双屏演讲模式：接入与使用

> 原文来自老师给的 talk-deck-presenter-kit 1.0.0。在 3D 版里安装用 `scripts/install-presenter.py`，验证用 `assets/presenter/tests/presenter.spec.mjs`；3D 版隐藏了工具栏，普通预览里用 S 键进入讲师视图。

## App接线

组件文件位置：`src/components/PresentationShell.tsx`。该组件自行引入`../styles/presenter.css`，App不必重复引入。原课件的字体、全局重置、主题、打印样式继续保留。

```tsx
import PresentationShell from './components/PresentationShell';
import { notes } from './data/notes';
import S01 from './components/slides/S01_Cover';
import S02 from './components/slides/S02_Example';

export default function App() {
  return (
    <PresentationShell
      title="课程主题"
      speakerName="讲师姓名"
      notes={notes}
      titles={['开场', '课程内容']}
      targetMinutes={45}
      defaultRoom="live"
    >
      <S01 />
      <S02 />
    </PresentationShell>
  );
}
```

逐页notes仍由当前课件维护；不能从别的讲座复制。每页一个直接子组件，notes和titles的顺序与子组件一致。示例的45分钟只展示API，实际按讲座安排配置；未确定时省略`targetMinutes`。

| 参数 | 默认 / 作用 |
|---|---|
| `children` | 必需，至少一页，按放映顺序传入ReactNode数组 |
| `notes?: string[]` | 空数组；缺少某页时讲师端显示“本页暂无讲稿” |
| `titles?: string[]` | 未配置的标题回退为“第N页”；用于讲师端跳页和下一页提示 |
| `title?: string` | `演示课件`，用于窗口标题和讲师页头 |
| `speakerName?: string` | 不配置则不展示姓名 |
| `targetMinutes?: number` | 正数时展示目标时长；只是私人提示，不控制翻页 |
| `logoSrc?: string` | 不配置则不在讲师页头显示Logo；可传现有`assetPath()`结果 |
| `defaultRoom?: string` | `live`；URL中的有效room优先，限1–64位英文字母、数字、下划线或短横线 |
| `syncNamespace?: string` | `talk-deck-presenter-v1`；如需同路径下多个独立应用，可分别配置 |

## 四种URL模式

| URL参数 | 行为 |
|---|---|
| 不带view / `view=slides` | 原预览，N备注、P打印、V摄像头；S打开讲师窗口并将原窗口切为观众 |
| `view=presenter&room=live` | 私人控制台，当前页与下一页、自动notes、字号、跳页与计时 |
| `view=audience&room=live` | 纯观众幻灯片，DOM不渲染notes、讲师控制台、工具条、导航按钮或摄像头 |
| `view=preview&page=2` | iframe用的只读预览，不加入跨窗口同步 |

`page=N`为1-based；React受控页码API是0-based。回到同room时优先恢复已保存的页码；想从头开始，在讲师端按Home或跳到第一页，或换一个room。

## 同步设计

- key由namespace、`location.pathname`及room组成，浏览器同源存储自然区分host、协议及端口。
- BroadcastChannel用于即时页码消息及初次状态请求；localStorage用于刷新恢复和无BroadcastChannel时的storage事件同步。
- 接收状态不回发，避免消息循环。只传页码和更新时间，不传notes、字号、滚动或计时。
- 同时操作两个窗口时使用时间戳较新的状态；这是演示导航，不是多人协同编辑协议。建议由一位讲师控制翻页。
- iframe是`preview`模式；鼠标不与预览交互，预览页不会把下一页反向写成当前页。
- 计时需手动开始，刷新会重置；字号与滚动也不跨窗口持久化。翻页后notes回到顶部。

## 引擎新增API

原`SlideEngine`仍可独立使用。新增字段都可选：

```ts
page?: number;                    // 0-based controlled index
onPageChange?: (index:number)=>void;
audience?: boolean;               // suppress private UI at render time
onOpenPresenter?: ()=>void;       // normal-mode S shortcut / toolbar action
```

`PresentationShell`负责页码状态与同步，engine保持画布缩放、触控、键盘和普通打印。`audience=true`时N/P/V不打开私人界面；纯观众仍支持箭头/空格翻页、触摸和F全屏。

## 演讲前检查

1. 两窗口同一浏览器配置文件打开。地址只有view不同，origin、pathname、room应一致。
2. 私人窗口切换几页，确认观众同步；检查长notes可滚动、下一页标题正确。
3. 浏览器允许当前网站弹出窗口；被拦截时按提示允许后重试。
4. 将窗口拖到两屏。会议软件选择观众窗口；不要共享包含私人控制台的整个桌面。
5. 从观众端按N/P/V，确认没有讲稿、打印面板或摄像头出现。

普通窗口的P用于同源打印。观众模式刻意不打开打印预览；需要PDF时从普通预览导出并确认没有notes。

## 边界与公开分发

- 适用于HTTPS或localhost服务的网页课件。双屏同步不以`file://`离线文件为支持范围；离线观众HTML需要另行导出。
- 不同浏览器、不同配置文件、不同设备或不同origin不会靠此功能同步。
- 没有自动分配屏幕、联网远控、云端讲稿存储或访问权限系统。实体双屏、Zoom/Teams共享需实际演讲环境复核。
- 观众模式是界面隔离；带notes的JS仍可被取回，改变URL也可打开讲师模式。要给观众公开链接/文件，应在构建阶段去掉notes与讲师入口，或另做经过验证的访问控制。
- `room`只是会话分组，不是密码。不要将敏感内容放进room或URL。
- 窄屏有降级布局，讲师控制台主要针对桌面；不以手机能打开代替实际授课测试。
