---
id: ugf
title: "Unity Game Framework"
summary: "用流程状态机和模块组件组织 Unity 客户端启动及场景切换。"
group: 客户端工程
order: 7
checked: '2026-12-09'
---

# Unity Game Framework

用流程状态机和模块组件组织 Unity 客户端启动及场景切换。

## 适用场景

启动过程有检查资源、进入登录、加载场景等异步步骤，退出或重试时需要明确的状态转换。

## 接入与责任边界

UnityGameFramework 是 Unity 一侧的接入层，配合 GameFramework 核心。使用 Procedure 组织状态，将资源、界面或事件交给模块处理。若并用 YooAsset，应先划定唯一的资源清单与加载接口。

流程系统能调度模块，账号认证、版本兼容和玩法结算仍由项目定义。可先只接启动流程，比较组件依赖与工程维护成本。

## 原型验收

从下载界面退回登录，再发起重试；让上一流程的异步回调晚到。只允许当前流程进入场景，旧资源句柄能释放。

## 哪些玩法与技术用到

<!-- map:start -->

- [放置养成](../genres/idle.md)　把检查资源、登录、进入养成界面组织成显式流程。
- [房间与对局生命周期](../techniques/sessions.md)　用客户端流程组织登录、匹配与返回。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [e7eb3ef113](https://github.com/EllanJiang/UnityGameFramework/tree/e7eb3ef11393df0ac504204c480cdb839752b05f) 为准，许可见[MIT](https://github.com/EllanJiang/UnityGameFramework/blob/e7eb3ef11393df0ac504204c480cdb839752b05f/LICENSE.md)。

[GameFramework 核心](https://github.com/EllanJiang/GameFramework)
