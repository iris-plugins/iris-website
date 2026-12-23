---
title: 每个版本加了什么
description: 从 v0.0.7 到 v0.0.59，Iris 每个版本新增的功能、改进和重要修复。
iris: 0.0.59
tableOfContents:
  minHeadingLevel: 2
  maxHeadingLevel: 2
---

这里用几句话说明每个版本对使用有什么影响。逐条的技术记录见 [GitHub Releases](https://github.com/Alpenl/iris/releases)，插件接口的变化见[版本与变更](/iris-website/reference/versions/)。

Iris 会自动检查更新。也可以在「设置 → 关于」里手动检查，或者[下载安装包](/iris-website/guide/install/)覆盖安装，设置和记录都会保留。

## v0.0.59

2026-12-23 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.59)

- **投屏控制台**（Windows）：把画面投到另一块屏幕全屏时，原来的屏幕上会打开一个小控制台，可以播放暂停、拖进度、调音量和倍速、换文件，观众那边看不到提示。见[投到另一块屏幕](/iris-website/guide/playback/#投到另一块屏幕windows)。
- 正在看照片时双击另一张照片，会新开一个窗口，不再替换当前这张。从桌面或开始菜单再次打开 Iris 时，会用空闲的窗口，没有就新开一个。
- 固定媒体详情面板后，边框不再变成橙色，看图钉就知道有没有固定。

## v0.0.58

2026-12-23 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.58)

- 打开「设置 → 播放 → 视频播放」里的「允许多窗口同时播放」，几个窗口可以一起放。默认仍是一个窗口开始播放，其他窗口暂停。
- 媒体详情面板可以拖动，双击顶部放回原处；点图钉固定后按 <kbd>Esc</kbd> 不会关掉。全屏时按 <kbd>Esc</kbd> 直接退出全屏，面板留着。
- WebDAV 能打开更大的文件夹和名字更长的文件。
- 修复 macOS 上拖动窗口大小时偶尔闪一下红色。

## v0.0.57

2026-12-23 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.57)

- 全屏时控制栏总会自动隐藏，画面占满整个屏幕。
- 拖动没有放大的画面就能移动窗口，标准窗口也可以。Windows 上窗口会贴齐屏幕边缘和其他 Iris 窗口，按住 <kbd>Shift</kbd> 不贴。
- 0–100% 的音量变化和浏览器等常见播放器一致，小音量更好调。
- 标题栏显示视频编码，比如 H.264、HEVC、AV1。
- Windows 上照片 1:1 显示更清楚，全景照片也用自带的看图器打开；截图复制到剪贴板后，能粘贴到更多软件里。

## v0.0.56

2026-12-22 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.56)

- 保存截图时同时复制到剪贴板，可以在「设置 → 播放」里关掉。
- 音量增益最高 200%（原来 150%），在音轨菜单里也能开关。在控制栏的音量上点右键恢复到 100%。
- 一个操作可以绑多组快捷键，最多四组。
- 按 <kbd>Shift</kbd><kbd>I</kbd> 打开[统计信息浮层](/iris-website/guide/playback/#媒体信息)。媒体详情把平均码率和实时码率、输出丢帧和解码丢帧分开显示。
- 右键菜单里可以直接选「播完后」做什么；控制栏的倍速菜单里可以打开按住临时加速、选倍率。

## v0.0.55

2026-12-22 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.55)

- 打开「长按 → 临时倍速」后，播放时按住 <kbd>→</kbd> 临时加速，松开恢复，见[倍速](/iris-website/guide/playback/#倍速)。
- 打开「窗口边缘悬停展开侧栏」后，窗口模式下把指针停在边缘也能打开侧栏。
- 贴底控制栏设为始终显示时，排在画面下方，不再遮住画面。
- 存好的 WebDAV 服务器在启动后马上显示，不用等插件加载完。
- Windows 上更新更快，不再依赖 PowerShell。播放时读写硬盘更少。
- 修复系统把 <kbd>Shift</kbd> + 滚轮变成横向滚动时，快退快进不起作用的问题。

## v0.0.54

2026-12-21 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.54)

- 几个对话框叠在一起时，<kbd>Enter</kbd> 和 <kbd>Esc</kbd> 只作用于最上面的那个。
- 内置预设的名字和说明跟随界面语言。
- 插件接口升到 0.1.1，能在 v0.0.43 上运行的插件不用更新。

## v0.0.53

2026-12-21 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.53)

- Windows 全屏时把指针移到屏幕上沿，会出现标题栏，可以最小化、退出全屏或关闭。
- Windows 上调整窗口大小时画面不再消失，关闭后再打开会回到上次的位置。修复关闭照片时可能崩溃的问题。
- 较旧的 macOS 也能加载自带的播放组件。
- 随机幻灯片遇到打不开的照片会跳过，继续放下一张。
- 检查更新失败时写明是哪一步出错，临时的网络问题会自动重试。

## v0.0.47–v0.0.52

2026-12-20 至 2026-12-21 · [全部发布说明](https://github.com/Alpenl/iris/releases)

这几个版本主要是修复：

- Windows 上调整、移动、还原窗口或切换虚拟桌面时，画面和窗口保持对齐，不再反复闪黑。
- 下载更新中断时自动重试；网络提前断开但文件完整时，不再误报失败。

## v0.0.46

2026-12-20 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.46)

- 画面均衡器和音效均衡的调整会保留，换文件、重启后都还在。
- 设好 [A-B 循环](/iris-website/guide/playback/#a-b-循环)后再按同一组键，会微调离当前位置更近的那一端；清除用 <kbd>Ctrl</kbd><kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd>。
- 「窗口与控制栏」里可以设置进度条什么时候显示，窗口什么时候自动置顶。
- Windows 上接了多块显示器时，按 <kbd>F11</kbd> / <kbd>F12</kbd> 或标题栏上的按钮，在指定的显示器上全屏。
- 字幕可以往下移进画面下方的黑边。设置里写明了图片字幕和 ASS 字幕能不能缩放。

## v0.0.45

2026-12-20 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.45)

- Windows 上最小化、还原、最大化窗口或切换虚拟桌面时，画面和窗口保持对齐。
- 更新成功后自动清理旧的安装包和下载到一半的文件。

## v0.0.44

2026-12-20 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.44)

- 隐私模式下的播放进度和队列位置，关掉隐私模式后不会再留下来。
- 历史、队列等文件损坏或同时被改动时，Iris 不会覆盖它们。
- 列表刷新时点击不会落到别的条目上。
- 插件接口升到 0.1.0，v0.0.43 的插件照常能用。

## v0.0.43

2026-12-17 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.43)

**插件要更新**

Iris 的插件接口升到 0.0.3。按旧接口做的插件和主题要等作者发布新版本才能用。在「设置 → 插件」里检查更新即可，**不要先卸载**，账号和设置会保留，见[插件版本与 Iris 版本](/iris-website/guide/plugins/#插件版本与-iris-版本)。随 Iris 自带的 WebDAV 和构图辅助线已经适配好。

**播放与照片**

- 一个窗口开始播放视频或音频时，其他窗口会暂停。听着音乐照样可以翻照片、看动图。
- 打开「设置 → 外观 → 窗口与控制栏」里的「控制栏精修工具」，控制栏上就有逐帧步进和 [A-B 循环](/iris-website/guide/playback/#a-b-循环)按钮。「精听学习」预设默认打开。「更多」菜单和视频右键菜单里也能逐帧。
- 新开窗口时，Iris 边准备界面边加载本地文件。Windows 上打开大尺寸的 WebP、BMP 和单页 TIFF 更快，特别宽或特别长的图片适应窗口更准确。

**工作台与恢复**

- 插件可以提供[自定义工作台](/iris-website/guide/plugins/#使用自定义工作台)，把窗口换成另一套界面。切换前先确认，指针移到窗口上沿就能退出，播放进度保留。
- 某个插件让 Iris 打不开时，可以用[安全模式](/iris-website/guide/troubleshooting/#插件让-iris-打不开)启动，停用或卸载它。

## v0.0.42

2026-12-14 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.42)

- 翻哔哩哔哩等插件的列表时，加载下一页会保留你看到的位置和键盘焦点，不再跳回正在播放的条目或第一行。
- 「加载更多」直接在原位显示进度，列表不会往下挪。

## v0.0.41

2026-12-13 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.41)

v0.0.40 没有发布，从 v0.0.39 可以直接更新到这一版。

**插件要更新**

这一版把插件接口升到了 0.0.2，按 0.0.1 做的插件和主题不能再用，要等作者发布新版本。v0.0.43 又升到 0.0.3，见[插件版本与 Iris 版本](/iris-website/guide/plugins/#插件版本与-iris-版本)。随 Iris 自带的 WebDAV 和构图辅助线已经适配好。插件作者看[从 0.0.1 升到 0.0.2](/iris-website/plugins/overview/#从-001-升到-002)。

**照片与播放**

- 支持的本地照片默认用 Iris 自己的看图器打开，先显示预览，再补上细节。格式、尺寸或色彩配置不支持时，改用 mpv 显示。
- 换到 mpv 显示时，保留旋转、镜像和隐私模式的设置。换快捷键方案时，保留你自定义的翻页键，翻页不会误评分。
- 无边框窗口在视频尺寸晚一点才读到时，也能贴合视频。你自己拉窗口大小，就取消这次调整。

**控制栏与插件**

- 窗口窄时，插件的按钮收进「更多」菜单。窗口矮时，表单会滚到正在填的那一栏。
- WebDAV 表单切换登录方式时，已填的内容不丢，过时的连接测试结果会清掉。重复测试连接不再挡住保存。
- 插件更新会等所有窗口都不再用它播放，再替换。

**设置与更新**

- 双行控制栏退役，原来用它的换成「贴底」。
- 读不出某个预设时，Iris 保留原文件，照常载入其他预设，并且不导出不完整的备份。
- 把完整备份当成快捷键文件导入时，现有快捷键不变。
- 安装更新前会再检查一遍下载好的程序。macOS 上第一次更新到这一版后，可能会问钥匙串权限，见[更新](/iris-website/guide/install/#更新)。

## v0.0.39

2026-12-13 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.39)

- 工作区选择器旁边的按钮在标准窗口和无边框窗口之间切换。主页和侧栏停靠时，顶栏完整显示；只看媒体时，指针移到窗口顶部才出现，画面不会跟着移动。
- 切到无边框，或者关掉停靠的侧栏时，窗口按视频比例贴合一次，去掉侧栏留下的空白。「窗口贴合视频」的设置不受影响。
- 窗口窄时侧栏以抽屉形式出现，开关它不改变窗口大小。
- 两种窗口下，侧栏按钮都在顶栏的同一侧。

## v0.0.38

2026-12-13 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.38)

v0.0.36 和 v0.0.37 没有发布，从 v0.0.35 可以直接更新到这一版。这一版主要是[看照片](/iris-website/guide/photos/)。

**浏览与比较**

- <kbd>Shift</kbd><kbd>G</kbd> 打开照片图库，回车或双击打开一张，<kbd>Esc</kbd> 回到原来的位置。
- 方向键只在照片之间翻页，不会跳进视频；<kbd>Page Up</kbd> <kbd>Page Down</kbd> 包括其他媒体。<kbd>Shift</kbd><kbd>P</kbd> 随机放幻灯片。
- 双击细节处按 1:1 查看；点缩放百分比可以选比例，或者让长图铺满窗口宽度。透明背景可以选深色、浅色或棋盘格。
- <kbd>C</kbd> 并排比较同一文件夹里的两张照片，两边一起缩放和移动。按住 <kbd>Z</kbd> 临时看原图或全图，<kbd>K</kbd> 让翻页时保持缩放和位置。
- GIF、APNG 和动态 WebP 自动循环播放，空格暂停。也能预览支持的 RAW 和 JPEG XL。

**挑选与复制**

- <kbd>1</kbd>–<kbd>5</kbd> 评分，<kbd>X</kbd> 清除评分，<kbd>Shift</kbd><kbd>X</kbd> 标记淘汰，可以撤销和重做。标记只存在 Iris 里，不改原图。
- 按 <kbd>I</kbd> 打开信息面板，按评分、色标筛选，隐藏淘汰的照片。右键可以复制图片、文件，或者把筛选出来的原图都复制到一个文件夹。

**播放与其他**

- [按文件夹跳过片头与片尾](/iris-website/guide/playback/#跳过片头与片尾)。感谢 [309316640](https://github.com/309316640) 建议（[#250](https://github.com/Alpenl/iris/issues/250)）。
- 连续点击、拖动进度条时，跳到最后点的位置。
- 导入备份时 Iris 意外退出，下次启动会尝试恢复原来的设置，见[备份](/iris-website/guide/privacy/#备份和搬到另一台电脑)。
- macOS 和 Windows 上，置顶按钮和旁边的窗口按钮样式一致。

## v0.0.35

2026-12-12 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.35)

这一版让你的数据更安全，也修了几处界面问题。

**队列与隐私**

- 播放队列和本地播放列表最多能放 10,000 项，存不下或存不进去时会提醒。
- 几个窗口一起用时，互相不会覆盖对方对队列的修改。
- 退出[隐私模式](/iris-website/guide/privacy/#隐私模式)后，恢复之前的队列。

**设置、备份与更新**

- 设置文件读不出来时，Iris 停止写入，不会覆盖原来的文件；保存失败可以点「重试保存」。
- 导入备份失败会恢复原来的文件，并告诉你哪一部分没成功。v0.0.11 的旧备份也能导入。
- macOS 上更新失败时，自动换回原来的版本。

**播放与窗口**

- 媒体信息面板不再和顶部的按钮重叠。感谢 [loulounoa9527](https://github.com/loulounoa9527) 反馈（[#245](https://github.com/Alpenl/iris/issues/245)）。
- macOS 的蓝色置顶按钮移到红黄绿三个按钮旁边，图标一起出现。
- 界面调大后，控制栏的按钮都能放下。
- 「继续观看」里的项目如果缺少对应的插件，会提示安装插件，也可以直接移除。

## v0.0.34

2026-12-12 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.34)

- **四档界面大小**：小、标准、大、特大，文字、图标和按钮一起变。按 <kbd>⌘</kbd> / <kbd>Ctrl</kbd> 加 <kbd>=</kbd> <kbd>-</kbd> <kbd>0</kbd> 调整。见[界面大小](/iris-website/guide/appearance/#界面大小)。
- Windows 图标铺满画布，任务栏和桌面上不再偏小。感谢 [ACKLITS](https://github.com/ACKLITS) 反馈（[#241](https://github.com/Alpenl/iris/issues/241)）。
- 修复更新、WebDAV、HLS 和隐私模式里的一批问题。

![「设置 → 外观」顶部的四档界面大小](../../../assets/shots/set-appearance-zh.webp)

## v0.0.33

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.33)

- 切到无边框窗口时，窗口会按视频比例调整一次，去掉黑边。
- Windows 上安装更新快了很多。

## v0.0.32

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.32)

- 标题栏多了一个按钮，在标准窗口和无边框窗口之间切换。
- 「设置 → 关于」里加了仓库、插件和反馈问题的链接。

## v0.0.31

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.31)

- **窗口和控制栏分开选**：标准或无边框窗口，可以搭配贴底、悬浮胶囊或双行控制栏。按 <kbd>⌘</kbd><kbd>⇧</kbd><kbd>B</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>B</kbd> 切换无边框。见[窗口与控制栏](/iris-website/guide/appearance/#窗口与控制栏)。
- 主题只能推荐布局，不再替你改，点「应用」才生效。
- 插件的按钮只在播放这个插件的内容时出现。

![无边框窗口和悬浮控制栏](../../../assets/shots/floating-zh.webp)

## v0.0.30

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.30)

- **隐私模式**：不记录也不显示最近播放。按 <kbd>⌘</kbd><kbd>⇧</kbd><kbd>N</kbd> / <kbd>Ctrl</kbd><kbd>Shift</kbd><kbd>N</kbd> 开关。
- **进度条预览**：指针停在进度条上，能看到那一刻的画面；侧栏里的本地视频有缩略图。
- **WebDAV 直接显示在侧栏里**：添加时先测试连接，连不上会说明原因和怎么办。见[WebDAV 存储](/iris-website/guide/sidebar/#webdav-存储)。
- 窗口窄时，侧栏变成浮在画面上的抽屉；看过的剧集变暗。
- 双击和中键可以设成「打开文件」。
- 正式版也能打开插件的开发者模式，社区插件目录对所有作者开放。

## v0.0.29

2026-12-11 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.29)

- **新侧栏**：原来的四个标签合成「播放列表」和「浏览」两页。见[侧栏](/iris-website/guide/sidebar/)。
- 「上一个」「下一个」只在正在播放的来源里切换，翻看别的文件夹不会打乱播放。

![侧栏的「浏览」页](../../../assets/shots/browse-zh.webp)

## v0.0.28

2026-12-10 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.28)

- 更新后重新打开更快。
- 插件版本太旧时，会明确提示原因。

## v0.0.27

2026-12-10 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.27)

- **五种播放模式**：播完暂停、顺序连播、列表循环、单曲循环、随机循环，另有「本曲播完暂停」。见[播完之后做什么](/iris-website/guide/playback/#播完之后做什么)。
- 「发现」页改用社区插件目录。

## v0.0.26

2026-12-10 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.26)

- **多窗口**：按 <kbd>⌘</kbd><kbd>N</kbd> / <kbd>Ctrl</kbd><kbd>N</kbd> 新开窗口，各放各的。
- 预设可以让侧栏只显示一个插件。
- 通过插件播放网络视频，起播更快。
- macOS 上有了蓝色的置顶按钮，Windows 的标题栏更窄，图标换新。

## v0.0.25

2026-12-09 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.25)

- 侧栏列表有两种样式：大封面和紧凑单行。
- 侧栏宽度随窗口自动调整。
- 控制栏在指针移上去时马上出现，移开马上隐藏。

## v0.0.24

2026-12-08 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.24)

- 修复显示较长的中文文字时可能崩溃的问题，整体更快更稳。

## v0.0.23

2026-12-08 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.23)

- **工作区预设**：一键切换整套布局和播放设置，插件也能带自己的预设。见[工作区预设](/iris-website/guide/appearance/#工作区预设)。

## v0.0.22

2026-12-08 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.22)

- 侧栏加入搜索框和类型筛选，可以用键盘上下选择。
- 控制栏把空出来的位置让给进度条和按钮。

## v0.0.21

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.21)

- 无边框窗口在 macOS 和 Windows 上都有窗口按钮。
- 修复展开或收起侧栏时视频跟不上的问题。

## v0.0.20

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.20)

- 打开插件里的视频会自动播放，切换时先停掉上一个的声音。
- 修复 Windows 上拖动窗口大小时露出背景的问题。

## v0.0.19

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.19)

- **倍速微调**：轻点一下变 0.01×，按住越变越快。

## v0.0.18

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.18)

- **增量更新**：更新时只下载变化的部分，大约小 85%。
- Windows 有了免安装的 zip 版本。

## v0.0.17

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.17)

- **窗口贴合视频**：窗口按视频比例调整，拖动时也保持比例。

## v0.0.16

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.16)

- 加强安全性，修复 WebDAV 播放文件夹和 Windows 免安装版更新的问题。

## v0.0.15

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.15)

- 修复弹出菜单、按钮和分隔线的显示问题。

## v0.0.14

2026-12-07 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.14)

- **极简无边框外观**，画面铺满窗口。
- 重新整理设置，插件页分成「已安装」「发现」「权限」。
- 按 <kbd>Enter</kbd> 在几种窗口大小之间切换。
- 加入恢复默认外观的快捷键，界面乱了可以一键还原。
- 窗口按钮和菜单用系统自带的样式，Windows 支持贴靠布局。

## v0.0.13

2026-12-05 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.13)

- 可以选择启动时恢复上次的窗口，还是用默认大小居中打开。
- 插件的列表滚动到底时自动加载更多。
- 修复 Windows 全屏和任务栏的问题。

## v0.0.12

2026-12-04 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.12)

- 可以选择控制栏的样式，比如悬浮或双行。

## v0.0.11

2026-12-04 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.11)

这一版包含 v0.0.8–v0.0.10 的全部内容，那几个版本没有单独发布。

- **备份与还原**：把设置、快捷键、预设和书签导出成一个文件。
- **英文界面**：中英文随时切换。
- **快捷键**：四套方案（Iris、mpv、PotPlayer、IINA），能搜索、改键、导入导出。
- **鼠标和手势**可以自定义。
- **更细的声音和画面设置**：字幕样式、音效均衡、画面均衡，媒体信息里显示 HDR。
- **播放列表**：导入导出 m3u，队列在重启后保留。
- **时间标记**可以导出；命令面板能跳到章节和标记，支持拼音搜索。
- 照片幻灯片、跳到指定时间。
- 设置里可以搜索。

## v0.0.7

2026-12-02 · [发布说明](https://github.com/Alpenl/iris/releases/tag/v0.0.7)

- **设为默认播放器**：关联文件类型，双击直接用 Iris 打开。

## 更早的版本

v0.0.2 到 v0.0.6 打好了基础：播放视频、音频和照片，macOS 与 Windows 安装包，沙箱插件，以及应用内更新。发布记录见 [GitHub Releases](https://github.com/Alpenl/iris/releases)。

从 v0.0.6 或更早的版本升级，需要手动下载安装一次，之后就能自动更新了。
