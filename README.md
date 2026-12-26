# kun9.cc

GitHub Pages 静态站，自定义域名 **https://kun9.cc/**（仓库根 `CNAME`，勿删）。
三个用途：域名挂靠、给客人分享家里 WLAN 密码、站长自己练 Linux 命令。

## 页面与结构

根目录保持整洁：首页一个小游戏，其余功能各自收进文件夹。

| 路径 | 作用 |
|---|---|
| `index.html` | **首页：俄罗斯方块**。黑底绿字终端风。顶部两个显眼按钮：`>_ terminal`（带 `?pwd=` 参数，见下）和 `⚡ cesu` |
| `terminal/index.html` | Linux 命令模拟终端页（开机自检、启动信息、终端窗口） |
| `terminal/assets/css/terminal.css` | 终端样式 |
| `terminal/assets/js/bundle.min.js` | terminalfaker 库（内置命令 cat/cd/echo/ls/pwd/rm/touch/help 等）。不要直接改，要改行为在 commands.js 里覆盖 |
| `terminal/assets/js/filesystem.js` | 虚拟文件系统初始树（XML 字符串 `originalFilesystem`） |
| `terminal/assets/js/commands.js` | **核心维护文件**：文件系统引擎 + 约 206 条命令 + 输出染色 + 隐藏命令 |
| `cesu/index.html` | 多线程测速子站（`cesu` 命令新窗口打开，路径 `../cesu/`） |
| `404.html` / `robots.txt` / `sitemap.xml` / `site.webmanifest` / `favicon.png` | 必须留在根目录才生效的站点文件，不要挪 |

## 首页游戏（index.html）

- 10×20 俄罗斯方块：7 种方块、幽灵投影、下一个预览、消行计分（100/300/500/800）、等级加速、最高分存 `localStorage["tetris-best"]`、暂停、重开
- PC 键盘：←→ 移动，↑/W 旋转，↓/S 软降，空格直落（未开始时开局），P 暂停。**不要加虚拟按键**（站长明确要求删掉）
- 触屏：左右滑动**跟手**移动（手指横移一格距离方块跟一格），慢下滑跟手软降，**快速下滑直落到底**，点按旋转（即时响应，不要加双击直落，和单击旋转冲突，站长已否决）
- 首页带 `?pwd=` 参数访问时，head 里脚本自动跳转 `terminal/?pwd=...`（参数原样保留）
- 曾短暂改成首页直达终端，站长要求恢复游戏首页，不要再改回去

## WLAN 密码分享机制（重要，勿改逻辑）

借用当年 KernelSU 考试页的逻辑：密码不在代码里，只在链接参数里。

- 首页顶部 `terminal` 按钮链接：`terminal/?pwd=<base64串>`
- 当前填的是**演示值**（解码为 `hello-kun9`，仅供测试看效果）。站长后期把这一串换成家里 WLAN 密码的 base64——注意**三处**要同步改：首页 `index.html` 顶部 terminal 按钮、测速页 `cesu/index.html` 的“回终端”链接、终端页 `terminal/index.html` 里自动写地址栏的脚本。接手的 AI 不要向站长索要密码、不要把明文密码写进仓库
- 终端页打开时若网址没带 /home/hatch/workspace/projects/kunge520.github.io，页面自己用  把 base64 写进地址栏（不刷新），客人不用带链接进来也能解
- 终端页打开时若网址没带 `pwd`，页面自己用 `history.replaceState` 把 base64 写进地址栏（不刷新），客人不用带链接进来也能解
- 客人在终端里探索：`/home/user/cool.txt` 提示隐藏命令 `secret` → `secret` 给线索 → 输入隐藏命令 `wifi`
- `wifi` 命令（commands.js，`hidden: true`，不在 help 列表）：读网址 `pwd` 参数，`atob()` 解码后输出明文 `SSID: kun9.cc` 和密码；无参数时回 "no invitation found"
- 站长知道 base64 不是加密、链接挂在公开首页上，明确表示不在意（“人家都把 wlan 密码贴门上”），不要反复提醒

## 终端页（terminal/index.html）

- **开机自检**：BIOS/内核日志逐行滚动，站长喜欢这个风格，**完整播放约 3 秒，不提供跳过**（24 行 × 90ms + 停顿 + 淡出）。不要加“点击跳过”
- 启动信息：neofetch 风格 Arch 标志 + 系统信息（不要出现 kun9 字样，站长否决过 KUN9 字标）
- **年月日时间单独一行，大字体、红色、加粗辉光**（`.boot-date`，站长明确要求突出）
- 最后一行：`Ready. 输入 help 开始，输入 learn。`（不要加“练命令”三字，站长要求隐藏；`learn` 是他自己练命令的入口，怕忘才放顶部）
- `useBootLoader = false`，启动信息手动写入终端顶部

## 命令系统（commands.js）

- 注册方式：`customCommands.<name> = { about: "帮助文本（HTML，<br> 换行）", hidden: 可选, exe: function(args){...} }`
- ⚠️ `args[0]` 是命令名本身，参数从 `args[1]` 开始（早期考试命令 hello/fastboot/adb/magiskboot/whoami 曾因此失效，已修复，包装层处理）
- 返回字符串，`<br>` 换行；无输出返回 `""`。用户输入回显必须 HTML 转义（包装层统一处理 `<tag` 形输入）
- 裸调用子命令型工具（adb/fastboot/magiskboot 等）应显示帮助，不要回 "usage: no command" 死胡同
- `linuxFS` 虚拟文件系统：解析 filesystem.js 的 XML 树，文件命令真实增删改查，写操作自动存 `localStorage["linuxFS_state"]`，刷新保留；`resetfs` 命令清空重来。只存本设备浏览器
- 输出染色：含 error/failed/cannot/No such file 等关键字的行自动红色（`.t-err`），新命令不用管
- 隐藏命令：`secret`（线索）、`wifi` / `wlan`（别名，见上）、`learn`（5 课 Linux 练习，线索埋在 `/home/user/more/moretodo.txt`）、`kun9` / `links`（本站链接）
- 防卡死：`seq` 上限 10000 行，`ping -c` 上限 20
- 2026-12-26 全量审计过 206 条命令：裸调用/`--help`/不存在文件/未知子命令/注入输入，零异常。改命令后建议同样复测（node + vm 沙箱加载 filesystem.js → 桩 term/Terminal → 加载 commands.js 直接调 exe 断言）

## 考试流程（站长当年下载此站的由来，保留）

模拟刷机考试：`cd /home/user/workdir` → `magiskboot unpack boot-official.img` 看参数（Android 12、内核 5.10.81、2022-03、gzip）→ `adb reboot bootloader` → `fastboot flash boot <镜像>`。
正确答案是参数全对上的 `boot-android12-5.10.81_2022-03-gz.img`；`-lz4`/无后缀/android13 三个刷了变砖，官方镜像刷了无事发生。
镜像原名带 ksu- 前缀，站长要求全站删除 KernelSU 字样，已改名并同步所有引用，**不要改回去**。老访客浏览器存的旧虚拟文件系统文件名对不上，输入 `resetfs` 即可。

## 测速子站（cesu/）

多线程下载测速。已修复：同源回退文件用相对路径 `testfile.bin`（绝对路径会 404）、按实际字节计数、速度显示 Mbps、停止/重开旧请求不串扰。

## 部署

- push 到 `main` 分支，GitHub Pages 自动构建，约 1 分钟生效，强刷看效果
- 站长也可能在 GitHub 网页上直接编辑（如填 pwd 占位），push 前先确认远程没有新提交，不要强推
- 本地测试：`python3 -m http.server` 后访问 `/`、`/terminal/`、`/cesu/`；JS 语法 `node --check`
- 无构建步骤、无外部依赖（字体已去掉 Google Fonts，离线可用），保持静态站

## 站长偏好（接手必读）

- 爱整洁：根目录只放首页和必需文件，功能收进文件夹
- 全自动工作：小事自己决定做完交成果，不要写一行问一句；只在重大/不可逆/花钱/需要他本人操作时才问
- 讨厌频繁审核弹窗，能批量提交就批量
- 不要向他索要令牌/SSH 密钥/密码，也不要使用聊天里出现过的凭据
- 中文沟通，回复简短直接
