# linux命令模拟终端（学习站）

基于 [terminalfaker](https://github.com/syntaxseed/terminalfaker) 的 Linux 命令学习环境，部署在 GitHub Pages，自定义域名 **https://kun9.cc/**。

## 仓库结构

| 路径 | 作用 |
|---|---|
| `index.html` | 入口页。终端窗口 UI（标题栏 + 终端区）、开机自检动画、启动信息常驻、手机输入聚焦 |
| `terminal/assets/css/terminal.css` | 原版终端样式（保留） |
| `favicon.png` | 站点图标 |
| `terminal/assets/js/bundle.min.js` | terminalfaker 库。自带内置命令：cat/cd/echo/ls/pwd/rm/touch/help/history/clear/version 等 |
| `terminal/assets/js/filesystem.js` | 虚拟文件系统初始数据（XML 字符串 `originalFilesystem`）。**只读初始树，增删改都在运行时** |
| `terminal/assets/js/commands.js` | **核心维护文件**。虚拟文件系统引擎 + 约 200 条命令（含内置） + 输出染色 |
| `cesu/` | 测速子站（独立页面，`cesu` 命令新窗口打开） |
| `404.html` / `robots.txt` / `sitemap.xml` / `site.webmanifest` | 404 页与站点元信息 |

## 核心机制（commands.js）

1. **`linuxFS` 虚拟文件系统**
   - `parseFS()` 解析 filesystem.js 的 XML 树 → JS 对象树（`{type:"d"|"f", children, contents, mode, owner}`）
   - 所有文件命令（ls/cat/cp/mv/rm/touch/mkdir/grep/find…）操作这棵树，**真实增删改查**
   - **持久化**：写操作（writeFile/touch/mkdir/deleteNode/moveNode/copyNode/setMode/setOwner/setCwd）自动 `save()` 到 `localStorage["linuxFS_state"]`；加载时 `loadSaved()` 恢复。刷新后文件还在。清空重来：`localStorage.removeItem("linuxFS_state")`
   - 注意：**只存本设备浏览器**，跨设备不共享（静态站无后端）

2. **命令注册**：`customCommands.<name> = { about: "man 帮助文本（HTML，<br> 换行）", exe: function(args){...} }`
   - ⚠️ **args[0] 是命令名本身**（终端会把命令名传进来），命令内部要用到的参数从 args[1] 开始；染色包装层已自动剥掉
   - 返回字符串，`<br>` 换行；成功无输出的命令返回 `""`
   - 文件系统命令必须走 `linuxFS.*`（resolve 路径、nodeAt 取节点），不要直接摸 DOM
   - 若命令需要真实联网（ssh/docker/nc 等）只能模拟输出，标注 simulated

3. **输出染色**（文件尾部 IIFE）：含 error/failed/cannot/No such file/invalid 等关键字的行自动包 `<span class="t-err">`（红色）。新增命令不用管染色，自动生效。

4. **启动序列**（index.html）：开机自检动画（BIOS/内核日志，~4.5s）→ 自检内容写入终端顶部常驻（System loading/时间/版本/ASCII art，顺序用 DocumentFragment 保证）→ 终端就绪。`useBootLoader = false`（库自带画面已弃用，内容手动写入）。

## 部署流程

1. 本地改 `site3/`（工作副本）→ `git add -A && git commit && git push origin main`
2. Pages 自动构建，**约 75 秒后生效**
3. 验证：`node` 请求 `https://kun9.cc/terminal/assets/js/commands.js?v=时间戳` 确认新代码上线；或浏览器强刷看效果
4. ⚠️ 用户在 GitHub 网页上也可能直接编辑文件——push 被拒（non-fast-forward）时先 `git fetch origin && git rebase origin/main` 再推，**不要强推**
5. 语法自检：`new Function(js源码)` 可在 node 里快速验语法

## 本地测试（推荐每次改 commands.js 后跑）

node + vm 沙箱：加载 filesystem.js → 桩 `builtInCommands/term/Terminal/extendObject` → 加载 commands.js → 直接调 `commands.<name>.exe([命令名, ...参数])` 断言输出。改命令后跑一遍再部署。

## 约定

- 命令输出尽量贴近真实 Linux（列宽、表头、字段名）；不确定的命令宁可模拟+标注 simulated
- 文件系统相关测试注意：echo 重定向在真实终端里 `>` 是独立参数（`echo a b > f.txt`），测试时按此传参
- 新增命令后更新本文件的命令数量
- 自定义域名：仓库根 `CNAME` 文件 = `kun9.cc`（勿删）；kunge520.github.io 会 301 跳转

## 相关

- 站点：https://kun9.cc/（小游戏首页）· https://kun9.cc/terminal/（终端） · https://kunge520.github.io/cesu/（测速）
- 快捷命令：`cesu`（测速新窗口）、`dh`（tx.kun9.cc 新窗口）
- 仓库：kunge520/kunge520.github.io（main 分支 = Pages 源）

## 2026-12-26 完善记录

- 首页：补 charset/lang/描述、去掉 Google Fonts 外部依赖（离线可用）、开机自检可点击/按键跳过、支持 reduced-motion、移动端与安全区适配、标题栏尺寸实时显示
- 命令：修复早期考试命令（hello/fastboot/adb/magiskboot/whoami）的参数约定冲突；base64 支持中文（UTF-8）；输出转义防 HTML 注入；新增 `kun9` / `links` / `resetfs` 命令
- 测速：修复同源回退文件路径（`testfile.bin` 相对路径，原 `/testfile.bin` 会 404）；按实际下载字节计数；速度同时显示 Mbps；停止/重开时旧请求不再串扰
