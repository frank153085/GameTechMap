---
id: agones
title: "Agones"
summary: "在 Kubernetes 上编排专用游戏服务器进程与分配。"
group: 服务端与托管
order: 12
checked: '2026-12-09'
---

# Agones

在 Kubernetes 上编排专用游戏服务器进程与分配。

## 适用场景

匹配完成后需要选择一台就绪服务器承载比赛，并在对局结束后准确回收。

## 接入与责任边界

将 Unity 或 Unreal 独立服做成镜像，使用适配的 SDK 报告 Ready、健康和 Shutdown。按 Fleet 管理可分配进程，由匹配或房间系统发起分配并把连接地址交给玩家。

Agones 管进程供应、分配及生命周期。账号、匹配规则、战斗网络协议和持久交易需另接服务。没有 Kubernetes 环境时先验证进程的独立启动和关闭。

## 原型验收

分配一个就绪服后故意延迟玩家连接，再让进程退出。核对分配记录、玩家获知的端点和空闲池恢复；已占用的进程不应再次分给其他对局。

## 哪些玩法与技术用到

<!-- map:start -->

- [竞技射击](../genres/shooter.md)　需要独立对局服时分配空闲进程。
- [英雄对战 MOBA](../genres/moba.md)　为已匹配的玩家分配一个就绪对局服。
- [MMORPG](../genres/mmorpg.md)　评估短生命周期副本的分配与退出。
- [房间与对局生命周期](../techniques/sessions.md)　匹配后分配一个就绪的独立游戏进程。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [7629d96d44](https://github.com/agones-dev/agones/tree/7629d96d441ef0aac48aefa25752afd29c8cf252) 为准，许可见[Apache-2.0](https://github.com/agones-dev/agones/blob/7629d96d441ef0aac48aefa25752afd29c8cf252/LICENSE)。

[Agones 概览](https://agones.dev/site/docs/overview/)
