<p align="center">
  <img alt="logo" src="https://postbot.exmay.com/docs/images/postbot_logo.svg" width="120" height="120">
</p>
<h1 align="center">PostBot 内容同步助手（离线版·无需登录）</h1>

> **声明**：本项目是 [PostBot](https://github.com/gitcoffee-os/postbot) 的非官方衍生版本（Fork）。
> 移除了对 postbot.exmay.com 云端服务的依赖，**无需注册/登录**即可直接使用本地多平台发布功能。
> 原始项目版权归 GitCoffee Team 所有，遵循 [GitCoffee Open Source License](https://github.com/gitcoffee-os/postbot/blob/main/LICENSE)（Apache 2.0 + 附加条款）。
> 本项目仅修改了登录/发布流程，保留了原始 LOGO、品牌标识及版权信息。详见 [NOTICE](./NOTICE)。

---

## 下载

[**点击下载 PostBot-Offline v1.1.20 ZIP 包**](https://github.com/Markjinli/PostBot-Offline/releases/download/v1.1.20-offline/PostBot-Offline-v1.1.20.zip)

> 文件大小约 1.2MB，下载后解压即可使用，无需编译。

## 安装

```
1. 打开 Chrome 浏览器，地址栏输入 chrome://extensions 并回车
2. 打开右上角「开发者模式」开关
3. 将下载解压后的文件夹拖入浏览器窗口，或点击「加载已解压的扩展程序」选择文件夹
```

安装完成后，浏览器右上角会出现 PostBot 图标。打开任意文章页面，点击页面右侧的紫色悬浮按钮即可提取内容，勾选目标平台后一键同步发布。

## 与原版的区别

| | 原版 PostBot | 本离线版 |
|---|---|---|
| 需要注册账号 | 是（postbot.exmay.com） | **否** |
| 登录才能使用 | 是 | **否** |
| 发布流程 | 跳转云端页面编排 | **本地弹窗直接选择平台发布** |
| 平台覆盖 | 相同 | 相同 |

## 从源码构建

```bash
pnpm install
pnpm build
# 产物在 build/chrome-mv3-prod/
```

## License

本项目作为 [PostBot](https://github.com/gitcoffee-os/postbot) 的衍生作品，遵循 [GitCoffee Open Source License](LICENSE)（Apache 2.0 + 附加条款）。原始版权归 GitCoffee Team 所有。
