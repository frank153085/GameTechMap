---
id: moba
title: "英雄对战 MOBA"
summary: "让服务器技能裁定、兵线和战争迷雾共享一致的可见性。"
order: 13
checked: '2026-12-09'
starter:
  group: 与其他玩家同场
  intent: 和队友守线，在草丛边抓住对手
  focus: [authority, simulation]
  now: 先做一条兵线、双方英雄和一处遮蔽，逐队检查视野，再核对一次施法结果。
  upgrade: 多种英雄共享控制、打断和免疫时整理技能系统。需要许多并行房间时再评估对局进程分配。
  later: 首场对战可推迟排位赛季、选禁英雄和跨区排队。
tech:
  - id: effects
    level: core
    reason: "英雄技能共享冷却、标签、叠层和持续效果。"
  - id: authority
    level: core
    reason: "服务器统一裁定技能消耗、伤害与死亡。"
  - id: interest
    level: core
    reason: "战争迷雾要求按阵营和视野过滤复制。"
  - id: navigation
    level: core
    reason: "兵线与追击依赖地图路径。"
  - id: sessions
    level: core
    reason: "管理选人、开战、结束和重连。"
  - id: prediction
    level: conditional
    reason: "本地移动延迟影响操作时加入预测与校正。"
  - id: state-sync
    level: core
    reason: "服务器按队伍发送权威世界的可见部分。"
dimensions:
  feedback:
    text: "技能指示器和起手可先显示，扣费、伤害和中断以服务器结算为准。"
    topic: state-sync
  simulation:
    text: "兵线、范围技能和视野在模拟中相互影响；每支队伍只接收其视野范围内的状态。"
    topic: interest
  authority:
    text: "对局服务器裁定消耗、控制与死亡；各队获得各自的状态投影。"
    topic: state-sync
  persistence:
    text: "重连补当前冷却、兵线和本队视野；跨局由对局编号关联赛果和段位。"
    topic: sessions
frameworks:
  - id: nakama
    reason: "用匹配和会话服务形成对局，另行评估战斗进程。"
  - id: agones
    reason: "为已匹配的玩家分配一个就绪对局服。"
---

# 英雄对战 MOBA

<!-- starter:start -->

## 我想和队友守线，在草丛边抓住对手

先想清楚[结果裁定](#decision-authority)和[同时模拟的对象](#decision-simulation)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**对手进草的那一刻，这一招还能打中吗？** 玩家要理解能否看见、能否选中和飞行中的技能是否继续追踪。先定这三个规则，让裁判按同一时刻的视野处理，逐队核对屏幕显示是否泄露了对手位置。

**英雄增多与房间增多，是两种不同的压力。** 多个英雄共用眩晕和免疫规则时，Unreal 的 Gameplay Ability System 值得评估。很多队伍要同时开局时，可对照 [Nakama](../frameworks/nakama.md) 的匹配能力和 [Agones](../frameworks/agones.md) 的对局服分配。草丛可见性与伤害仍由战斗服决定。

## 玩法约束与架构选择

示例是双队单线对战。客户端需要迅速反馈施法，服务器拥有伤害、冷却和阵营视野的最终状态。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 技能指示器和起手可先显示，扣费、伤害和中断以服务器结算为准。 [状态同步与快照复制](../techniques/state-sync.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 兵线、范围技能和视野在模拟中相互影响；每支队伍只接收其视野范围内的状态。 [兴趣管理与视野过滤](../techniques/interest.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 对局服务器裁定消耗、控制与死亡；各队获得各自的状态投影。 [状态同步与快照复制](../techniques/state-sync.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 重连补当前冷却、兵线和本队视野；跨局由对局编号关联赛果和段位。 [房间与对局生命周期](../techniques/sessions.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["施法输入和方向"] --> R["服务器验证费用与冷却"] --> M["技能效果及视野更新"]
  M --> V["各队可见的战斗反馈"]
  M --> S["对局结算与段位记录"]
```

客户端先播放起手动作。服务器在接受指令的逻辑步检查资源，推进弹道或范围效果，更新目标血量与可见集合，再为两队分别产生复制结果。

## 技术组合

<!-- map:start -->

- <a id="tech-effects"></a>**核心** · [技能与状态效果](../techniques/effects.md)　英雄技能共享冷却、标签、叠层和持续效果。
- <a id="tech-authority"></a>**核心** · [服务器权威](../techniques/authority.md)　服务器统一裁定技能消耗、伤害与死亡。
- <a id="tech-interest"></a>**核心** · [兴趣管理与视野过滤](../techniques/interest.md)　战争迷雾要求按阵营和视野过滤复制。
- <a id="tech-navigation"></a>**核心** · [AI 与寻路](../techniques/navigation.md)　兵线与追击依赖地图路径。
- <a id="tech-sessions"></a>**核心** · [房间与对局生命周期](../techniques/sessions.md)　管理选人、开战、结束和重连。
- <a id="tech-prediction"></a>**按需** · [移动预测与校正](../techniques/prediction.md)　本地移动延迟影响操作时加入预测与校正。
- <a id="tech-state-sync"></a>**核心** · [状态同步与快照复制](../techniques/state-sync.md)　服务器按队伍发送权威世界的可见部分。

### 可选框架

- [Nakama](../frameworks/nakama.md)　用匹配和会话服务形成对局，另行评估战斗进程。
- [Agones](../frameworks/agones.md)　为已匹配的玩家分配一个就绪对局服。

<!-- map:end -->

## 引擎与框架

- **Unity**　俯视移动端可选 Unity，独立技能模拟配合服务端 tick，按阵营生成可见集并发送差量。
- **Unreal**　需要复杂可组合技能及三维英雄演出的示例首选 Unreal GAS，结合服务器复制与自定义队伍可见性。
- **框架边界**　GAS 管理能力和效果，Replication Graph 可组织复制候选。战争迷雾、草丛与对手资料暴露规则由玩法定义。

### 联机路线的取舍

权威服按阵营隐藏敌情，适合按观察者复制状态。若另做双方可见且规则可确定性重演的练习模式，可试命令同步。原型先验证离开视野的目标与其附属效果同时停止更新。[同步模型对照](../guides/sync-models.md)

## 难点验证

1. 敌人进入草丛后仍收到位置更新。分别抓取两队的调试复制记录，检查失去视野后的对象及其附属效果都被过滤。
2. 同一逻辑步在沉默生效前后施法。回放命令顺序，费用、冷却与伤害应来自同一次裁定。

## 原型验收

**最小切片。** 单线、两名英雄、一种持续效果、两队兵线和一块草丛。

**通过条件。** 双方对可见战斗结果一致，隐藏目标不会泄露移动轨迹，重连按当前视野恢复。

**可以延后。** 多线路地图、复杂排位和赛事观战。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 先做一条兵线、双方英雄和一处遮蔽，逐队检查视野，再核对一次施法结果。
- **什么条件下再升级？** 多种英雄共享控制、打断和免疫时整理技能系统。需要许多并行房间时再评估对局进程分配。
- **可以暂缓什么？** 首场对战可推迟排位赛季、选禁英雄和跨区排队。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unreal · Gameplay Ability System](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)
- [Unreal · Replication Graph](https://dev.epicgames.com/documentation/en-us/unreal-engine/replication-graph-in-unreal-engine)
- [Unreal · Actor Relevancy](https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-relevancy-in-unreal-engine)
- [Unity · Netcode for Entities 预测](https://docs.unity3d.com/Packages/com.unity.netcode@1.5/manual/prediction.html)
