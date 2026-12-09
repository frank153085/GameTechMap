---
id: turn-card
title: "回合制卡牌"
summary: "固定出牌顺序、连锁触发和各玩家能看到的信息。"
order: 7
checked: '2026-12-09'
tech:
  - id: turns
    level: core
    reason: "阶段驱动合法操作与连锁触发顺序。"
  - id: effects
    level: core
    reason: "卡牌的持续效果按回合边界推进。"
  - id: authority
    level: core
    reason: "房间校验出牌和扣费。"
  - id: interest
    level: core
    reason: "对手的私有手牌不进入公共快照。"
  - id: sessions
    level: core
    reason: "掉线返回原对局并恢复行动权。"
  - id: transactions
    level: conditional
    reason: "发放跨局奖励时对同一对局结算去重。"
dimensions:
  feedback:
    text: "选牌和目标高亮可立即显示；费用、抽牌和行动权等待房间确认，动画播放速度不影响触发顺序。"
    topic: turns
  simulation:
    text: "本轮进入事件队列的牌和触发器共同结算。手牌可见集合按玩家分别计算。"
    topic: interest
  authority:
    text: "房间验证手牌归属与当前阶段，向双方分别发送允许看到的结果。"
    topic: authority
  persistence:
    text: "重连恢复自己的手牌、公共盘面、阶段和已处理命令；跨局保存卡组和战绩。"
    topic: sessions
frameworks:
  - id: nakama
    reason: "权威房间可处理出牌、座位和重连。"
---

# 回合制卡牌

示例是联网双人卡牌，玩家有隐藏手牌，掉线后可以回来继续当前回合。

## 玩法约束与架构选择

<!-- dimensions:start -->

- **玩家的操作要多快得到反馈？** 选牌和目标高亮可立即显示；费用、抽牌和行动权等待房间确认，动画播放速度不影响触发顺序。 [回合与事件队列](../techniques/turns.md)
- **哪些对象必须一起模拟？** 本轮进入事件队列的牌和触发器共同结算。手牌可见集合按玩家分别计算。 [兴趣管理与视野过滤](../techniques/interest.md)
- **谁有权决定结果？** 房间验证手牌归属与当前阶段，向双方分别发送允许看到的结果。 [服务器权威](../techniques/authority.md)
- **退出后哪些状态必须保留？** 重连恢复自己的手牌、公共盘面、阶段和已处理命令；跨局保存卡组和战绩。 [房间与对局生命周期](../techniques/sessions.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["出牌指令与序号"] --> R["房间校验阶段和费用"] --> M["依次触发并结算效果"]
  M --> V["各自可见的牌面与动画"]
  M --> S["当前牌局及已处理序号"]
```

房间取得操作人和命令序号，确认优先权及手牌归属后扣费。触发器按明确顺序入队，结算完再移交行动权。下发结果前按玩家生成不同的视图。

## 技术组合

<!-- map:start -->

- **核心** · [回合与事件队列](../techniques/turns.md)　阶段驱动合法操作与连锁触发顺序。
- **核心** · [技能与状态效果](../techniques/effects.md)　卡牌的持续效果按回合边界推进。
- **核心** · [服务器权威](../techniques/authority.md)　房间校验出牌和扣费。
- **核心** · [兴趣管理与视野过滤](../techniques/interest.md)　对手的私有手牌不进入公共快照。
- **核心** · [房间与对局生命周期](../techniques/sessions.md)　掉线返回原对局并恢复行动权。
- **按需** · [事务与幂等结算](../techniques/transactions.md)　发放跨局奖励时对同一对局结算去重。

### 可选框架

- [Nakama](../frameworks/nakama.md)　权威房间可处理出牌、座位和重连。

<!-- map:end -->

## 引擎与框架

- **Unity**　界面驱动的移动端示例首选 Unity UI 与独立的规则模型。牌面动画消费房间发来的结算记录。
- **Unreal**　牌桌三维演出较重时可选 Unreal UMG 和场景表现，由独立房间处理游戏指令。
- **框架边界**　Nakama 可运行权威房间，boardgame.io 提供回合和阶段模型。两者是备选服务路线；卡牌目标、递归触发和隐私投影由项目定义。

## 难点验证

1. 同时打出两张只能花费同一资源的牌并重发第一条指令。房间只采纳合法命令，费用和最终阶段可核对。
2. 在抽牌后、播动画前断线。恢复视图后自己的手牌完整，对手的网络载荷中只出现手牌数量。

## 原型验收

**最小切片。** 两人牌桌、抽牌、出牌、回合结束、一种持续效果和断线重连。

**通过条件。** 相同命令日志得到相同终局，隐藏牌从未出现在对方快照，重连后不重复抽牌。

**可以延后。** 天梯、交易市场与观战回放。

## 资料

资料核对日期为 2026-12-09。

- [boardgame.io 上游仓库](https://github.com/boardgameio/boardgame.io)
- [Nakama · 权威多人对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
- [Unity · ScriptableObject](https://docs.unity3d.com/6000.1/Documentation/Manual/class-ScriptableObject.html)
- [Unreal · Data Driven Gameplay](https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine)
