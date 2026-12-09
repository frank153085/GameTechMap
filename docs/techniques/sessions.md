---
id: sessions
title: "房间与对局生命周期"
group: 联网与对局
summary: "规定何时可以加入、恢复控制、结束对局并发放结果。"
order: 18
checked: '2026-12-09'
frameworks:
  - id: nakama
    reason: "比较服务端权威房间与独立战斗进程路线。"
  - id: agones
    reason: "匹配后分配一个就绪的独立游戏进程。"
  - id: et
    reason: "记录跨场景移交期间的实体所有者。"
  - id: ugf
    reason: "用客户端流程组织登录、匹配与返回。"
---

# 房间与对局生命周期

规定何时可以加入、恢复控制、结束对局并发放结果。

## 何时采用

匹配后建房、好友加入、迟加入或断线重连都涉及身份与世界状态的重新关联。

## 机制与实现

状态机推进等待、准备、进行、结算和关闭。重连用稳定玩家 ID 找回席位，先同步快照再接受新命令。结算绑定唯一对局 ID。

- **Unity**　GameObject 网络层提供连接和对象生命周期；项目实现席位、准备、场景切换及迟加入快照。
- **Unreal**　GameMode 管理服务端规则，GameState 与 PlayerState 表达可复制状态。独立服务器与房主托管都要定义离开策略。
- **框架边界**　Nakama 提供匹配和权威对局能力；项目定义房主退出、重连时限、弃赛与奖励条件。

## 验证

在准备结束和最后一击两个边界分别断线重连，确认只恢复一个席位、记一次赛果，并检查已结束房间如何响应迟来的消息。

## 哪些玩法用到

<!-- map:start -->

- [回合制卡牌](../genres/turn-card.md) · 核心　掉线返回原对局并恢复行动权。
- [小队合作 PvE](../genres/coop.md) · 核心　副本承担加入、断开与结算阶段。
- [竞技射击](../genres/shooter.md) · 核心　房间锁定开局、重生与赛果提交阶段。
- [即时战略 RTS](../genres/rts.md) · 按需　有在线匹配和掉线处理时管理对局阶段。
- [英雄对战 MOBA](../genres/moba.md) · 核心　管理选人、开战、结束和重连。
- [MMORPG](../genres/mmorpg.md) · 核心　会话管理角色在城镇、副本间的移交。

### 可选框架

- [Nakama](../frameworks/nakama.md)　比较服务端权威房间与独立战斗进程路线。
- [Agones](../frameworks/agones.md)　匹配后分配一个就绪的独立游戏进程。
- [ET](../frameworks/et.md)　记录跨场景移交期间的实体所有者。
- [Unity Game Framework](../frameworks/ugf.md)　用客户端流程组织登录、匹配与返回。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Nakama · 权威多人对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
- [Unreal · 独立服务器](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-dedicated-servers-in-unreal-engine)
- [Unity · Netcode for GameObjects 上游仓库](https://github.com/Unity-Technologies/com.unity.netcode.gameobjects)
