# AURELIA · 星座 × 塔罗 × 东方玄学（网页端成品）

零构建静态站点。双击 `index.html` 即可运行（file:// 与 http:// 都可）。
本地服务预览：`cd mystic-web && python3 -m http.server 8080` → http://localhost:8080

## 文件
- `index.html` 页面骨架 · `styles.css` 静奢天体铜版画风样式
- `js/i18n.js` 中英界面文案（默认中文，右上角切换，记忆在本机）
- `js/data-tarot.js` 22 张大阿卡纳中英正逆位解读、主题指引、行动建议、金句
- `js/tarot-svg.js` 22 张专属铜版线雕牌面（牌框与星月罗盘牌背在 app.js）
- `js/bazi.js` 四柱排盘：节气（太阳视黄经）定年月柱，儒略日定日柱，五鼠遁定时柱，纳音、生肖、五行加权
- `js/data-east.js` 24 支原创灵签、十天干「东方命格原型」、五行调和建议
- `js/data-zodiac.js` 12 星座单线符号与资料、日运语料、元素契合与相位
- `js/poster.js` 1080×1920 Canvas 日签海报（塔罗/灵签/命盘/星座四种版式）与 PNG 下载
- `js/app.js` 交互逻辑（洗牌、扇形抽牌、3D 翻牌、摇签、星座、契合、付费意向弹窗）

## 说明
- 付费意向仅写入 localStorage `aurelia.intent`，无真实扣费。
- 字体：在线时加载 Google Fonts（非阻塞），离线自动降级到宋体 / Georgia。
- For entertainment & self-reflection purposes only · 仅供娱乐与自我探索
