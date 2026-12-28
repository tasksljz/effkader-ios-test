# effkader-ios-test

effKader 的**构建产物**（`npm run build` 生成的 `dist/<version>/`，最低可执行版本），放在公开仓库里，用 GitHub 的 macOS 运行器在 **iOS 模拟器的 Safari** 上跑测试（公开仓库的 Actions 不计额度）。

- 不放源码、测试源码、文档：只有 `app/`（构建产物，原样复制）、`tests/`（iOS 测试脚本）和工作流。
- 当前版本见 `VERSION`。
- `app/Config.mjs` 是 effKader 的初始配置，不含任何凭据；数据目录 `app/Data/` 在运行时生成、不进仓库。

## 测试做什么

`.github/workflows/ios.yml`：推到 `main` 或手动触发时，在 `macos-latest` 上

1. 用 Node 26 启动 `app/Server.mjs`（全新数据目录，打开的是初始化页面）；
2. 用 `safaridriver` 在 iPhone、iPad 两种模拟器里打开 `http://localhost:8080/`；
3. 检查入口组件画出了内容、没有未注册的组件，截图上传到运行结果的 Artifacts。

仓库是私有的时候工作流跳过（`if: !github.event.repository.private`），免得用掉私有仓库的 macOS 额度。

## 更新到新版本

在 effKader 里：

```sh
npm run build                       # 生成 dist/<version>/
rm -rf <本仓库>/app && cp -r dist/<version> <本仓库>/app
```

再改 `VERSION`，提交推到 `main`。

## 线上测试地址（GitHub Codespaces）

仓库页面 → **Code** → **Codespaces** → **Create codespace on main**。`.devcontainer/devcontainer.json` 会装好 Node 26、自动启动 `app/Server.mjs` 并转发 8080 端口，浏览器自动打开 `https://<codespace 名>-8080.app.github.dev/`（第一次打开是初始化页面）。

- 地址默认只有自己（登录 GitHub 后）能打开；要给别人用，在 **端口（Ports）** 页右键 8080 → **Port Visibility → Public**。
- 服务的输出在 `server.log`；没起来时在终端里运行 `node app/Server.mjs`。
- Codespace 闲置 30 分钟自动停止，重新打开会再启动服务；数据在 codespace 里的 `Data/`，删掉 codespace 就没了。
