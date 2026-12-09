---
id: tower-defense
title: "塔防"
summary: "把寻路、索敌、命中和减速放进同一波次时间线。"
order: 6
checked: '2026-12-09'
starter:
  group: 解题与规划
  intent: 摆下炮塔，守住一条路
  focus: [simulation, authority]
  now: 让敌人沿路走、塔在射程内攻击，整波结束时能核对击倒与漏过的敌人数。
  upgrade: 允许塔占路时检查出口可达。两人合作布防时由房主裁定同一格的建造请求。
  later: 固定路线的单人关可以推迟动态寻路、群体避让和网络同步。
tech:
  - id: navigation
    level: core
    reason: "摆塔会改变通行路径，放置前验证出口可达。"
  - id: effects
    level: core
    reason: "冰塔的减速有时长、来源与叠加上限。"
  - id: content
    level: core
    reason: "波次、射程和伤害共享配置。"
  - id: batch
    level: conditional
    reason: "敌群密集且索敌耗时突出时分区并分批查询。"
  - id: save
    level: conditional
    reason: "支持波次间续玩时保存塔位与剩余资源。"
dimensions:
  feedback:
    text: "拖动时立即显示射程和占地；松手后先验证出口可达，再扣费并呈现新路线。"
    topic: navigation
  simulation:
    text: "敌人位置、塔索敌、弹道命中与减速到期共享波次时间线。射程之外的敌人可跳过该塔的查询。"
    topic: batch
  authority:
    text: "本地规则层裁定堵路、扣费与伤害；合作时由房主串行裁定队友对同一格的操作。"
    topic: authority
  persistence:
    text: "波次间存塔位、金币和下一波。若允许波中续玩，还要存敌人进度、炮塔冷却和剩余效果。"
    topic: save
frameworks:
  - id: recast
    reason: "三维不规则路线可评估导航网格；格子封路仍由玩法校验。"
  - id: luban
    reason: "整理塔、波次和敌人之间的依赖。"
---

# 塔防

<!-- starter:start -->

## 我想摆下炮塔，守住一条路

先想清楚[同时模拟的对象](#decision-simulation)和[结果裁定](#decision-authority)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**先看一波敌人。** 在路边放一座塔，让三只敌人沿路点经过。玩家要看懂塔打的是谁、漏过去的是谁。敌人有固定路线时，依次走向下一个路点就够了。

**改一条放置规则，难点就变了。** 如果塔能摆在路中央，玩家最后放的一座塔可能让所有敌人停住。此时要在扣金币前确认入口仍能走到出口。方格地图可以检查格子是否连通。三维地形出现坡道和多层通路时，再评估 [Recast / Detour](../frameworks/recast.md)。如果允许两人同时建塔，格子和金币还需要同一次裁定。

## 玩法约束与架构选择

示例是允许玩家摆塔改变路径的俯视塔防。敌人可被减速，卖塔后行走路线需要更新。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 拖动时立即显示射程和占地；松手后先验证出口可达，再扣费并呈现新路线。 [AI 与寻路](../techniques/navigation.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 敌人位置、塔索敌、弹道命中与减速到期共享波次时间线。射程之外的敌人可跳过该塔的查询。 [批量模拟](../techniques/batch.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 本地规则层裁定堵路、扣费与伤害；合作时由房主串行裁定队友对同一格的操作。 [服务器权威](../techniques/authority.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 波次间存塔位、金币和下一波。若允许波中续玩，还要存敌人进度、炮塔冷却和剩余效果。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["玩家放置炮塔"] --> R["检查占地与出口可达"] --> M["推进敌群并结算命中"]
  M --> V["弹道与减速反馈"]
  M --> S["波次和塔位快照"]
```

放塔前先在候选网格上检查出口，合法后才扣费并更新路径。塔按射程搜集候选目标，命中事件给敌人添加有到期时间的减速，表现层显示轨迹。

## 技术组合

<!-- map:start -->

- **核心** · [AI 与寻路](../techniques/navigation.md)　摆塔会改变通行路径，放置前验证出口可达。
- **核心** · [技能与状态效果](../techniques/effects.md)　冰塔的减速有时长、来源与叠加上限。
- **核心** · [内容配置](../techniques/content.md)　波次、射程和伤害共享配置。
- **按需** · [批量模拟](../techniques/batch.md)　敌群密集且索敌耗时突出时分区并分批查询。
- **按需** · [存档与恢复](../techniques/save.md)　支持波次间续玩时保存塔位与剩余资源。

### 可选框架

- [Recast / Detour](../frameworks/recast.md)　三维不规则路线可评估导航网格；格子封路仍由玩法校验。
- [Luban](../frameworks/luban.md)　整理塔、波次和敌人之间的依赖。

<!-- map:end -->

## 引擎与框架

- **Unity**　二维网格与实时摆塔首选 Unity 2D，用网格寻路配合 C# 波次和效果系统。
- **Unreal**　三维不规则地形且有多高度通路时，可选 Unreal Navigation System，对塔攻击用组件或 GAS 表达。
- **框架边界**　Recast/Detour 适合可行走表面的生成与查询。规则网格的堵路校验及冰塔叠层属于项目逻辑。

## 难点验证

1. 尝试用最后一座塔彻底堵死出口。验证拒绝放置，金币、占地和当前敌人路线均保持一致。
2. 同一敌人被两座冰塔在相邻时刻命中。移除其中一个来源，检查速度只撤销对应修正，到期恢复基准值。

## 原型验收

**最小切片。** 一个可改道的关卡、普通塔与冰塔、两波敌人。

**通过条件。** 用固定波次日志核对每次命中和减速来源，禁止堵路，卖塔后路径可恢复。

**可以延后。** 无尽波次、多元素组合和竞速榜。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 让敌人沿路走、塔在射程内攻击，整波结束时能核对击倒与漏过的敌人数。
- **什么条件下再升级？** 允许塔占路时检查出口可达。两人合作布防时由房主裁定同一格的建造请求。
- **可以暂缓什么？** 固定路线的单人关可以推迟动态寻路、群体避让和网络同步。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · AI Navigation](https://docs.unity3d.com/Packages/com.unity.ai.navigation@2.0/manual/index.html)
- [Recast & Detour 上游仓库](https://github.com/recastnavigation/recastnavigation)
- [Unreal · Gameplay Ability System](https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-ability-system-for-unreal-engine)
- [Unity · 2D 游戏开发](https://docs.unity3d.com/6000.0/Documentation/Manual/Unity2D.html)
