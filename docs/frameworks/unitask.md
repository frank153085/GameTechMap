---
id: unitask
title: "UniTask"
summary: "在 Unity PlayerLoop 中编排异步操作、取消和生命周期。"
group: 客户端工程
order: 8
checked: '2026-12-09'
---

# UniTask

在 Unity PlayerLoop 中编排异步操作、取消和生命周期。

## 适用场景

玩家快速离开场景或关闭面板时，模型加载结果可能在原对象销毁后才返回。

## 接入与责任边界

Unity 侧对加载句柄或异步操作使用适配接口和取消令牌，按场景或界面生命周期取消等待。完成后核验接收者与当前请求身份，再更新界面。

取消等待与底层下载真实停止是不同能力。资源引用计数、释放、安装事务和主线程调用约束仍需由具体加载系统管理。

## 原型验收

连续打开两个工厂面板，让第一个读取最后完成。界面保留第二个工厂的数据，取消路径释放自己持有的引用；公共下载按加载器规则继续或终止。

## 哪些玩法与技术用到

<!-- map:start -->

- [模拟经营](../genres/management.md)　取消已离开的工厂界面上的异步读取。
- [生存沙盒](../genres/survival.md)　在玩家折返时取消过时的加载等待。
- [世界分块与流式加载](../techniques/streaming.md)　区块卸载时取消该区域过时的加载等待。
- [资源与配置更新](../techniques/asset-updates.md)　把下载等待、界面取消与真实安装状态分开处理。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [a77a1b4a89](https://github.com/Cysharp/UniTask/tree/a77a1b4a89824fb6df293099de3060daf2a432c1) 为准，许可见[MIT](https://github.com/Cysharp/UniTask/blob/a77a1b4a89824fb6df293099de3060daf2a432c1/LICENSE)。
