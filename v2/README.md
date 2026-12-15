# 怎么把大象放进冰箱 · 雾蓝终端（v2）

仓库根目录是 2018 年的原版页面（2022 年提交），保持原样不动；这里是 2026 年重写的版本。

## 运行

直接双击打开 `index.html` 即可，无需构建，也没有任何依赖。

## 玩法

- 输入 `start` 开始游戏，按提示输入三位数字的排列。
- `clear` 清空屏幕，`help` 查看全部指令。
- `theme` 切换深色 / 浅色主题（也可以 `theme light`、`theme dark`，或点右上角按钮）。
- 按 `↑` / `↓` 回溯历史输入；指令前加 `/` 也能用，例如 `/help`。

## 说明

- 结构：`index.html`、`css/main.css`、`js/main.js`、`fonts/`，原生 HTML / CSS / JS，无第三方运行库。
- 字体：自带 `fonts/` 下的两个 woff2 文件，离线可用 —— JetBrains Mono（终端正文）与 Press Start 2P（像素字标），均为 SIL OFL 1.1，许可文本同目录。
- 视觉为雾蓝（Mist Blue）终端风格，配色与流光字标参考开源插件 [dsh-TUI](https://github.com/ccch1mneyyy/dsh-TUI)（MIT）及其官网：像素字标用 `background-clip: text` 让一道高光在字面来回扫过（第二行反向），系统设置「减少动态效果」时自动降级为静态雾蓝字。
- 如果本仓库开启了 GitHub Pages，可直接访问 `/v2/` 路径在线试玩。
