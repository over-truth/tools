# Tools · 个人工具站

自己平时会反复用到的各类小工具集合（计算、转换、记录、追踪），不定期新增。纯静态页面，无需构建、没有依赖，本地打开即用。

在线访问：<https://over-truth.github.io/tools/>

## 工具

### 年假发放追踪器

输入年假周期起始日、法定年假与福利年假天数，自动生成发放时间线，清晰展示每笔假期的到账状态与进度。

- 法定年假：分 10 次发放，每次 0.5 天（余数记在周期最后一天）
- 福利年假：分 m 次发放，每次 1 天

## 本地使用

直接用浏览器打开 `index.html`，或起一个静态服务器：

```bash
npx serve .
```

## 项目结构

| 文件 | 说明 |
|---|---|
| `index.html` | 首页导航（卡片由 `tools.js` 渲染） |
| `tools.js` | 工具清单，加工具在这里登记一行 |
| `assets/site.css` | 共享样式（CSS 变量、玻璃卡、表单、按钮、面包屑） |
| `tools/annual-leave.html` | 年假发放追踪器 |
| `tools/_template.html` | 新工具模板，复制它开新工具 |
| `年假发放.html` | 旧地址跳转桩，指向 `tools/annual-leave.html` |
| `LICENSE` | Apache License 2.0 |

## 加一个自己的工具

1. 复制 `tools/_template.html` 为 `tools/<英文slug>.html`，改标题与计算逻辑（模板含本地存储助手，输入自动留在本机浏览器）。
2. 在 `tools.js` 的 `TOOLS` 数组里加一行登记（标题、简介、图标、标签、路径）。
3. 提交并推送，GitHub Pages 自动更新；本地双击 `index.html` 也能直接用，无需任何构建。

约定：文件名用英文 slug（页面标题仍用中文）；默认值写通用值，个人数据不写进仓库。

## 许可证

[Apache License 2.0](LICENSE)
