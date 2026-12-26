/* 工具清单：加工具的唯一入口 —— 在 TOOLS 里加一行即可，首页会自动渲染卡片。
   字段：file 路径 / icon 图标(emoji或字符) / title 标题 / desc 简介 / tags 标签 */
const TOOLS = [
  {
    file: "tools/annual-leave.html",
    icon: "⏰",
    title: "年假发放追踪器",
    desc: "输入年假周期与天数，自动生成法定年假与福利年假的发放时间线，清晰展示每笔假期的到账状态与进度。",
    tags: ["HR", "年假"],
  },
  {
    file: "tools/pension.html",
    icon: "🧓",
    title: "养老金估算器",
    desc: "按基础养老金＋个人账户养老金公式估算退休后每月能领多少：缴费年限、平均指数、社平与计发月数全部可改，输入自动留在本机。",
    tags: ["养老", "计算"],
  },
  {
    file: "tools/hash.html",
    icon: "🔐",
    title: "哈希工具箱",
    desc: "MD5、SHA-1/256/512、文件哈希与 HMAC——粘贴文本或选个文件，本地一次算出全部结果，一键复制。",
    tags: ["开发", "哈希"],
  },
];

const ARROW_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>';

function renderTools() {
  const grid = document.getElementById("toolsGrid");
  if (!grid) return;
  if (!TOOLS.length) {
    grid.innerHTML = '<div class="empty-state">还没添加任何工具</div>';
    return;
  }
  grid.innerHTML = TOOLS.map(function (t) {
    const tags = t.tags.map(function (tag) {
      return '<span class="tag">' + tag + "</span>";
    }).join("");
    return '<a class="tool-card" href="' + t.file + '" target="_blank">' +
      '<div class="icon-wrap">' + t.icon + "</div>" +
      "<h3>" + t.title + "</h3>" +
      '<p class="sub">' + t.desc + "</p>" +
      '<div class="meta">' + tags +
      '<span class="link-label">打开工具' + ARROW_SVG + "</span>" +
      "</div></a>";
  }).join("");
}

document.addEventListener("DOMContentLoaded", renderTools);
