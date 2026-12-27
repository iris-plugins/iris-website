---
title: 安装 Iris
description: 下载 Iris，以及首次打开时怎么放行。
iris: 0.0.62
---

Iris 支持 macOS（Apple Silicon 和 Intel）与 Windows（x86_64）。暂不支持 Linux。

## 下载

到 [GitHub Releases](https://github.com/Alpenl/iris/releases/latest) 下载对应平台的安装包：

| 平台 | 文件 |
|---|---|
| macOS Apple Silicon | `Iris-<版本>-macos-arm64.dmg` 或 `.zip` |
| macOS Intel | `Iris-<版本>-macos-x86_64.dmg` 或 `.zip` |
| Windows | `Iris-<版本>-windows-x86_64-setup.exe`（安装程序）或 `.zip`（免安装，解压即用） |

其他文件普通用户不需要下载：

- 带 `corresponding-source` 的是对应源码包，用于许可证合规；
- `Iris-<旧版本>-to-<新版本>-….delta.zip` 是增量更新包，`latest.json` 和 `latest.json.sig` 是签名的更新清单，都由 Iris 的应用内更新自动使用。

## 首次打开

目前的安装包**没有经过 Apple 公证，也没有 Windows 商业签名**，系统会在首次打开时拦截。

- **macOS**：打开 `.dmg`，按窗口里的箭头把 Iris 拖进「应用程序」再打开。系统提示无法验证开发者时，到「系统设置 → 隐私与安全性」，在页面下方找到 Iris 的提示，点「仍要打开」。
- **Windows**：运行安装程序时如果出现 SmartScreen 提示，点「更多信息」，再点「仍要运行」。

只从上面的 GitHub Releases 页面下载。其他来源的安装包无法确认是否被改过。

## 数据存放位置

除非你把照片[移到废纸篓](/iris-website/guide/photos/#移到废纸篓)，Iris 不会改动你的媒体文件。设置、播放记录和插件数据都放在系统的应用数据目录里：

| 平台 | 数据 | 凭据 | 日志 |
|---|---|---|---|
| macOS | `~/Library/Application Support/Iris/` | 钥匙串 | `~/Library/Logs/Iris/iris.log` |
| Windows | `%APPDATA%\Iris\` | 凭据管理器 | `%LOCALAPPDATA%\Iris\iris.log` |

想让数据跟着 Iris 走，比如放在移动硬盘里用，见下面的便携模式。各文件的用途见[文件放在哪里](/iris-website/guide/privacy/#文件放在哪里)。

## 便携模式

v0.0.60 起，在 `Iris.app` 或 `iris.exe` 旁边新建一个名为 `portable_data` 的文件夹，再重启 Iris，设置、记录、插件和日志就都存在这个文件夹里。更新 Iris 时会保留它。

- 第一次这样启动时，如果这台电脑上已有 Iris 的配置，Iris 会问你要「继承配置（复制）」还是「保持全新配置（不继承）」。继承只是复制一份，原来的数据不动。
- 之后想再复制，到「设置 → 常规 → 数据与备份」里点「从本机默认目录导入配置」。
- 密码仍存在系统的钥匙串或凭据管理器里，换一台电脑要重新登录。自己安装的插件也不会复制过来，要重新装。

## 更新

Iris 默认在后台检查并下载新版本，下载好后提示你重启安装。不想自动下载，到「设置 → 关于」里改成「仅提醒」或「关闭」。每个版本有什么变化，见[每个版本加了什么](/iris-website/guide/whats-new/)。

macOS 上从 v0.0.41 起，Iris 用一张固定的自签证书签名。第一次更新到这类版本后，系统可能会问 Iris 能否访问钥匙串，确认是 Iris 发起的请求后可以选「始终允许」。之后用同一张证书的更新通常不会再问。

装好之后，从[快速上手](/iris-website/guide/getting-started/)开始。

## 从源码构建

需要 Rust 1.100.0（仓库里的 `rust-toolchain.toml` 会让 rustup 自动安装）和 libmpv。macOS 上用 `brew install mpv`；Windows 的做法见 [iris 仓库 README](https://github.com/Alpenl/iris#build-from-source)。

```bash
git clone --branch v0.0.62 https://github.com/Alpenl/iris.git
cd iris
cargo build --release
./target/release/iris
```

链接 Homebrew libmpv 的构建只能自己本地用，不能再分发。
