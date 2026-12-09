---
id: nakama
title: "Nakama"
summary: "提供账号、匹配、会话和可扩展的权威对局等游戏后端能力。"
group: 服务端与托管
order: 11
checked: '2026-12-09'
---

# Nakama

提供账号、匹配、会话和可扩展的权威对局等游戏后端能力。

## 适用场景

回合制游戏需要房间保存玩家席位和可见牌面；实时游戏也可用匹配形成队伍，再分配战斗服。

## 接入与责任边界

Unity 或 Unreal 客户端接相应 SDK。可以将权威对局规则写在服务端运行时，也可以让独立引擎进程负责高频战斗，利用后端管理账户、匹配及结果。

这里核对社区服务端仓库；托管服务和其他发行能力另行核对。手牌过滤、重连视图、发奖去重及战斗 tick 预算由项目验证。

## 原型验收

在抽牌确认前断开玩家，重连时恢复同一席位和正确私有手牌。重复提交同一局结果，账号奖励只处理一次。

## 哪些玩法与技术用到

<!-- map:start -->

- [回合制卡牌](../genres/turn-card.md)　权威房间可处理出牌、座位和重连。
- [英雄对战 MOBA](../genres/moba.md)　用匹配和会话服务形成对局，另行评估战斗进程。
- [房间与对局生命周期](../techniques/sessions.md)　比较服务端权威房间与独立战斗进程路线。
- [事务与幂等结算](../techniques/transactions.md)　将对局奖励和账号持久化之间的请求设计成可重试。

<!-- map:end -->

## 版本与来源

核对日期为 2026-12-09。源码以固定提交 [0425901138](https://github.com/heroiclabs/nakama/tree/0425901138d6e47a171dcca1350124270fd33d28) 为准，许可见[Apache-2.0](https://github.com/heroiclabs/nakama/blob/0425901138d6e47a171dcca1350124270fd33d28/LICENSE)。

[权威对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
