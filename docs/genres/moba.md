---
id: moba
title: "英雄对战 MOBA"
summary: "让服务器技能裁定、兵线和战争迷雾共享一致的可见性。"
order: 13
checked: '2026-12-09'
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
---

# 英雄对战 MOBA

示例是双队单线对战。客户端需要迅速反馈施法，服务器拥有伤害、冷却和阵营视野的最终状态。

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

- **核心** · [技能与状态效果](../techniques/effects.md)　英雄技能共享冷却、标签、叠层和持续效果。
- **核心** · [服务器权威](../techniques/authority.md)　服务器统一裁定技能消耗、伤害与死亡。
- **核心** · [兴趣管理与视野过滤](../techniques/interest.md)　战争迷雾要求按阵营和视野过滤复制。
- **核心** · [AI 与寻路](../techniques/navigation.md)　兵线与追击依赖地图路径。
- **核心** · [房间与对局生命周期](../techniques/sessions.md)　管理选人、开战、结束和重连。
- **按需** · [移动预测与校正](../techniques/prediction.md)　本地移动延迟影响操作时加入预测与校正。

<!-- map:end -->

## 引擎与框架

- **Unity**　俯视移动端可选 Unity，独立技能模拟配合服务端 tick，按阵营生成可见集并发送差量。
- **Unreal**　需要复杂可组合技能及三维英雄演出的示例首选 Unreal GAS，结合服务器复制与自定义队伍可见性。
- **框架边界**　GAS 管理能力和效果，Replication Graph 可组织复制候选。战争迷雾、草丛与对手资料暴露规则由玩法定义。

## 难点验证

1. 敌人进入草丛后仍收到位置更新。分别抓取两队的调试复制记录，检查失去视野后的对象及其附属效果都被过滤。
2. 同一逻辑步在沉默生效前后施法。回放命令顺序，费用、冷却与伤害应来自同一次裁定。

## 原型验收

**最小切片。** 单线、两名英雄、一种持续效果、两队兵线和一块草丛。

**通过条件。** 双方对可见战斗结果一致，隐藏目标不会泄露移动轨迹，重连按当前视野恢复。

**可以延后。** 多线路地图、复杂排位和赛事观战。

## 资料

资料核对日期为 2026-12-09。

- [Unreal · Gameplay Ability System](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)
- [Unreal · Replication Graph](https://dev.epicgames.com/documentation/en-us/unreal-engine/replication-graph-in-unreal-engine)
- [Unreal · Actor Relevancy](https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-relevancy-in-unreal-engine)
- [Unity · Netcode for Entities 预测](https://docs.unity3d.com/Packages/com.unity.netcode@1.5/manual/prediction.html)
