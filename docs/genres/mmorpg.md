---
id: mmorpg
title: "MMORPG"
summary: "区分地图进程中的即时状态与背包、交易的持久账本。"
order: 15
checked: '2026-12-09'
starter:
  group: 与其他玩家同场
  intent: 进城交易，再带着同一件装备进入副本
  focus: [authority, persistence]
  now: 先选两个账号和一件物品，验证交易、断线、重连后装备只有一个主人。
  upgrade: 地图跨进程时设计角色移交。大量临时副本有独立启停需求时，再评估按需分配服务器。
  later: 第一座城可以推迟无缝大世界、跨服拍卖和公会领地。
tech:
  - id: authority
    level: core
    reason: "地图进程拥有角色当前位置与即时战斗。"
  - id: interest
    level: core
    reason: "仅向接收者复制其关注范围内的实体。"
  - id: sessions
    level: core
    reason: "会话管理角色在城镇、副本间的移交。"
  - id: transactions
    level: core
    reason: "背包交换与货币变动必须只提交一次。"
  - id: save
    level: core
    reason: "角色和装备需要跨会话保存。"
  - id: effects
    level: core
    reason: "角色职业和装备提供持续能力。"
  - id: streaming
    level: conditional
    reason: "无缝地图要求预取相邻场景和资源。"
  - id: state-sync
    level: core
    reason: 地图服向玩家复制关注范围内的状态与重连基线。
dimensions:
  feedback:
    text: "移动可先响应，战斗数值等待地图服，交易成功要等待账本提交。三种反馈采用不同确认边界。"
    topic: state-sync
  simulation:
    text: "地图进程推进同区角色和怪物，仅将关注范围内的实体发给各客户端。交易服务按交易参与方工作。"
    topic: interest
  authority:
    text: "地图服写即时角色状态；跨图交接后目标进程取得写入权。持久服务裁定装备归属。"
    topic: transactions
  persistence:
    text: "重连先恢复地图归属和当前位置；登出后保存角色、背包与交易流水，重复请求沿用原结果。"
    topic: save
frameworks:
  - id: kbengine-nex
    reason: "把共享城镇的空间模拟与角色持久化分开，检查进副本后的实体归属。"
  - id: et
    reason: "用跨地图移交验证客户端和 C# 服务端的消息边界。"
  - id: agones
    reason: "评估短生命周期副本的分配与退出。"
---

# MMORPG

<!-- starter:start -->

## 我想进城交易，再带着同一件装备进入副本

先想清楚[结果裁定](#decision-authority)和[退出与恢复](#decision-persistence)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**先追一件装备，不必先造整片大陆。** 玩家在城里把装备卖给另一人，确认时有一人掉线。双方回来后，装备和货币应该能对上同一笔交易。这会决定谁能修改背包，以及保存的最小完整范围。

**传送时谁还能改这个角色？** 玩家进副本的瞬间，旧城镇可能还有迟到的交互请求。要规定交接前后哪个进程能写入，重连时去哪里找人。采用 Unity 客户端与 C# 服务端、且需要跨地图消息路由时可评估 [ET](../frameworks/et.md)。物品账本、移交和故障恢复仍需项目设计。

## 玩法约束与架构选择

示例是共享城镇加独立副本。角色可跨地图传送，交易双方可能在结算时掉线。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 移动可先响应，战斗数值等待地图服，交易成功要等待账本提交。三种反馈采用不同确认边界。 [状态同步与快照复制](../techniques/state-sync.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 地图进程推进同区角色和怪物，仅将关注范围内的实体发给各客户端。交易服务按交易参与方工作。 [兴趣管理与视野过滤](../techniques/interest.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 地图服写即时角色状态；跨图交接后目标进程取得写入权。持久服务裁定装备归属。 [事务与幂等结算](../techniques/transactions.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 重连先恢复地图归属和当前位置；登出后保存角色、背包与交易流水，重复请求沿用原结果。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["移动或交易意图"] --> R["地图服核权与路由"] --> M["战斗推进或交易服务提交"]
  M --> V["附近实体复制与回执"]
  M --> S["角色快照及交易流水"]
```

地图服推进移动和战斗，按关注范围复制；交易按唯一请求编号交给持久服务。跨图先登记移交令牌与角色版本，再由目标地图接管，客户端凭确认恢复控制。

## 技术组合

<!-- map:start -->

- <a id="tech-authority"></a>**核心** · [服务器权威](../techniques/authority.md)　地图进程拥有角色当前位置与即时战斗。
- <a id="tech-interest"></a>**核心** · [兴趣管理与视野过滤](../techniques/interest.md)　仅向接收者复制其关注范围内的实体。
- <a id="tech-sessions"></a>**核心** · [房间与对局生命周期](../techniques/sessions.md)　会话管理角色在城镇、副本间的移交。
- <a id="tech-transactions"></a>**核心** · [事务与幂等结算](../techniques/transactions.md)　背包交换与货币变动必须只提交一次。
- <a id="tech-save"></a>**核心** · [存档与恢复](../techniques/save.md)　角色和装备需要跨会话保存。
- <a id="tech-effects"></a>**核心** · [技能与状态效果](../techniques/effects.md)　角色职业和装备提供持续能力。
- <a id="tech-streaming"></a>**按需** · [世界分块与流式加载](../techniques/streaming.md)　无缝地图要求预取相邻场景和资源。
- <a id="tech-state-sync"></a>**核心** · [状态同步与快照复制](../techniques/state-sync.md)　地图服向玩家复制关注范围内的状态与重连基线。

### 可选框架

- [KBEngine-Nex](../frameworks/kbengine-nex.md)　把共享城镇的空间模拟与角色持久化分开，检查进副本后的实体归属。
- [ET](../frameworks/et.md)　用跨地图移交验证客户端和 C# 服务端的消息边界。
- [Agones](../frameworks/agones.md)　评估短生命周期副本的分配与退出。

<!-- map:end -->

## 引擎与框架

- **Unity**　以跨平台客户端和独立逻辑服为前提时首选 Unity，客户端只消费可见实体和角色投影。地图与账本按职责分别实现。
- **Unreal**　若三维战斗大量依赖引擎内角色逻辑，可用 Unreal 独立服务器承载副本，接同一套账号、背包和交易服务。
- **框架边界**　Nakama 可提供会话和匹配等后端能力，PostgreSQL 可提供事务。角色跨图的单一写入权与资产规则需要项目定义。

如果设计要求城镇在玩家离线后继续模拟，且 Unity 或 Unreal 客户端只接收附近角色的变化，可以评估独立的 [KBEngine-Nex 服务端](../frameworks/kbengine-nex.md)。先验证角色进副本后附近的人会看到什么，再单独验证重连时买到的装备能否找回。地图复制与交易提交各有自己的通过条件。

## 难点验证

1. 交易已提交但确认包丢失，双方同时重连并重试。按请求编号查流水，只出现一次转移，资产总量守恒。
2. 跨图移交中断并向旧地图发移动指令。检查同一角色只有一个有效写入方，恢复位置与归属一致。

## 原型验收

**最小切片。** 一座城、一个副本、两名角色、一件可交易物品与故障注入开关。

**通过条件。** 断线交易、跨图重试均可恢复；记录同屏聚集时每客户端的相关实体数和每次复制量。

**可以延后。** 公会、拍卖行、跨服战与多区域容灾。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 先选两个账号和一件物品，验证交易、断线、重连后装备只有一个主人。
- **什么条件下再升级？** 地图跨进程时设计角色移交。大量临时副本有独立启停需求时，再评估按需分配服务器。
- **可以暂缓什么？** 第一座城可以推迟无缝大世界、跨服拍卖和公会领地。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unreal · 独立服务器](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-dedicated-servers-in-unreal-engine)
- [Nakama · 权威多人对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
- [PostgreSQL · 事务](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [Unreal · Replication Graph](https://dev.epicgames.com/documentation/en-us/unreal-engine/replication-graph-in-unreal-engine)
