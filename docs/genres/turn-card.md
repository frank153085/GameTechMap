---
id: turn-card
title: "回合制卡牌"
summary: "固定出牌顺序、连锁触发和各玩家能看到的信息。"
order: 7
checked: '2026-12-09'
starter:
  group: 解题与规划
  intent: 打出一张牌，让几个效果依次生效
  focus: [simulation, authority]
  now: 用一手牌跑通费用、合法目标和效果顺序，让玩家能解释为什么赢下这一回合。
  upgrade: 对手是真人且手牌保密时，引入权威房间，给双方分别发送可见信息。
  later: 首副牌可以推迟组牌分享、公会和赛季匹配。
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

<!-- starter:start -->

## 我想打出一张牌，让几个效果依次生效

先想清楚[同时模拟的对象](#decision-simulation)和[结果裁定](#decision-authority)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**先让玩家看懂一手牌。** 打出一张“造成伤害，击败后抽牌”的牌，目标先结算护盾。目标存活时，玩家不该看到手里凭空多出一张牌。用有顺序的事件记录解释每次变化，牌面动画按记录播放。

**对手换成远程真人，信息边界就变了。** 重连者需要看见自己的手牌和对方的张数。用 Unity UI 或 Unreal UMG 都能画牌面。需要一个一直在线的裁判时，可评估 [Nakama 的权威房间](../frameworks/nakama.md)。哪些信息发给哪位玩家仍要由出牌规则决定。

## 玩法约束与架构选择

示例是联网双人卡牌，玩家有隐藏手牌，掉线后可以回来继续当前回合。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 选牌和目标高亮可立即显示；费用、抽牌和行动权等待房间确认，动画播放速度不影响触发顺序。 [回合与事件队列](../techniques/turns.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 本轮进入事件队列的牌和触发器共同结算。手牌可见集合按玩家分别计算。 [兴趣管理与视野过滤](../techniques/interest.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 房间验证手牌归属与当前阶段，向双方分别发送允许看到的结果。 [服务器权威](../techniques/authority.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 重连恢复自己的手牌、公共盘面、阶段和已处理命令；跨局保存卡组和战绩。 [房间与对局生命周期](../techniques/sessions.md)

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

- <a id="tech-turns"></a>**核心** · [回合与事件队列](../techniques/turns.md)　阶段驱动合法操作与连锁触发顺序。
- <a id="tech-effects"></a>**核心** · [技能与状态效果](../techniques/effects.md)　卡牌的持续效果按回合边界推进。
- <a id="tech-authority"></a>**核心** · [服务器权威](../techniques/authority.md)　房间校验出牌和扣费。
- <a id="tech-interest"></a>**核心** · [兴趣管理与视野过滤](../techniques/interest.md)　对手的私有手牌不进入公共快照。
- <a id="tech-sessions"></a>**核心** · [房间与对局生命周期](../techniques/sessions.md)　掉线返回原对局并恢复行动权。
- <a id="tech-transactions"></a>**按需** · [事务与幂等结算](../techniques/transactions.md)　发放跨局奖励时对同一对局结算去重。

### 可选框架

- [Nakama](../frameworks/nakama.md)　权威房间可处理出牌、座位和重连。

<!-- map:end -->

## 引擎与框架

- **Unity**　界面驱动的移动端示例首选 Unity UI 与独立的规则模型。牌面动画消费房间发来的结算记录。
- **Unreal**　牌桌三维演出较重时可选 Unreal UMG 和场景表现，由独立房间处理游戏指令。
- **框架边界**　Nakama 可运行权威房间，boardgame.io 提供回合和阶段模型。两者是备选服务路线；卡牌目标、递归触发和隐私投影由项目定义。

如果卡牌会升级场上的塔，可以从出牌一直追到敌人身上的效果与旧档恢复。[用一张牌延长冰塔减速](../features/stack-effects.md)

## 难点验证

1. 同时打出两张只能花费同一资源的牌并重发第一条指令。房间只采纳合法命令，费用和最终阶段可核对。
2. 在抽牌后、播动画前断线。恢复视图后自己的手牌完整，对手的网络载荷中只出现手牌数量。

## 原型验收

**最小切片。** 两人牌桌、抽牌、出牌、回合结束、一种持续效果和断线重连。

**通过条件。** 相同命令日志得到相同终局，隐藏牌从未出现在对方快照，重连后不重复抽牌。

**可以延后。** 天梯、交易市场与观战回放。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 用一手牌跑通费用、合法目标和效果顺序，让玩家能解释为什么赢下这一回合。
- **什么条件下再升级？** 对手是真人且手牌保密时，引入权威房间，给双方分别发送可见信息。
- **可以暂缓什么？** 首副牌可以推迟组牌分享、公会和赛季匹配。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [boardgame.io 上游仓库](https://github.com/boardgameio/boardgame.io)
- [Nakama · 权威多人对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
- [Unity · ScriptableObject](https://docs.unity3d.com/6000.1/Documentation/Manual/class-ScriptableObject.html)
- [Unreal · Data Driven Gameplay](https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine)
