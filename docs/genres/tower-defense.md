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
baseline: 敌人沿预设路点移动。普通塔和冰塔按射程索敌，结算命中后推进波次。
conditions:
  - id: reroute
    label: 允许在道路上建塔
    off: 固定路线只需路点，不必在每次建塔时重算通路。
    on: 先试放并检查入口到出口仍然可达，再扣费。卖塔后更新路径。
  - id: coop
    label: 两人合作建塔
    off: 单人局由本地规则检查格子并扣费。
    on: 两人的请求由房主按顺序检查。同一空格只放一座塔，只扣成功者的钱，双方收到相同塔位。
  - id: checkpoint
    label: 波次间存档
    off: 本局退出即结束，无须从上波恢复。
    on: 波末结算后一起保存塔位、各玩家金币、基地生命和下一波编号。读档从下一波开始。
tech:
  - id: navigation
    level: conditional
    when: reroute
    reason: 固定路线沿路点前进，可以推迟动态寻路。
    activeReason: 道路允许建塔后，放置前验证出口可达，卖塔后更新路线。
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
    when: checkpoint
    reason: 退出即结束的波次无需持久化。
    activeReason: 波末保存塔位、各玩家金币、基地生命和下一波编号，恢复时不重复发奖。
  - id: authority
    level: conditional
    when: coop
    reason: 单人局在本地完成占地、扣费与放塔。
    activeReason: 房主裁定争抢同一格的顺序，占地和扣费一起生效。
  - id: state-sync
    level: conditional
    when: coop
    reason: 单人玩家可直接读取本地塔位。
    activeReason: 双方接收已确认的塔位、金币和波次，使拒绝与成功在两端一致。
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

<!-- conditions:start -->

## 根据玩法条件选技术

敌人沿预设路点移动。普通塔和冰塔按射程索敌，结算命中后推进波次。

- **允许在道路上建塔**　固定路线只需路点，不必在每次建塔时重算通路。 开启后，先试放并检查入口到出口仍然可达，再扣费。卖塔后更新路径。
- **两人合作建塔**　单人局由本地规则检查格子并扣费。 开启后，两人的请求由房主按顺序检查。同一空格只放一座塔，只扣成功者的钱，双方收到相同塔位。
- **波次间存档**　本局退出即结束，无须从上波恢复。 开启后，波末结算后一起保存塔位、各玩家金币、基地生命和下一波编号。读档从下一波开始。

<!-- conditions:end -->

[在首页矩阵组合这些条件](../index.md?view=matrix)

## 玩法约束与架构选择

以下架构图采用打开“允许在道路上建塔”的俯视关卡。敌人可被减速，卖塔后行走路线需要更新。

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

- <a id="tech-navigation"></a>**按需** · [AI 与寻路](../techniques/navigation.md)　固定路线沿路点前进，可以推迟动态寻路。 启用“允许在道路上建塔”时成为核心。道路允许建塔后，放置前验证出口可达，卖塔后更新路线。
- <a id="tech-effects"></a>**核心** · [技能与状态效果](../techniques/effects.md)　冰塔的减速有时长、来源与叠加上限。
- <a id="tech-content"></a>**核心** · [内容配置](../techniques/content.md)　波次、射程和伤害共享配置。
- <a id="tech-batch"></a>**按需** · [批量模拟](../techniques/batch.md)　敌群密集且索敌耗时突出时分区并分批查询。
- <a id="tech-save"></a>**按需** · [存档与恢复](../techniques/save.md)　退出即结束的波次无需持久化。 启用“波次间存档”时成为核心。波末保存塔位、各玩家金币、基地生命和下一波编号，恢复时不重复发奖。
- <a id="tech-authority"></a>**按需** · [服务器权威](../techniques/authority.md)　单人局在本地完成占地、扣费与放塔。 启用“两人合作建塔”时成为核心。房主裁定争抢同一格的顺序，占地和扣费一起生效。
- <a id="tech-state-sync"></a>**按需** · [状态同步与快照复制](../techniques/state-sync.md)　单人玩家可直接读取本地塔位。 启用“两人合作建塔”时成为核心。双方接收已确认的塔位、金币和波次，使拒绝与成功在两端一致。

### 可选框架

- [Recast / Detour](../frameworks/recast.md)　三维不规则路线可评估导航网格；格子封路仍由玩法校验。
- [Luban](../frameworks/luban.md)　整理塔、波次和敌人之间的依赖。

<!-- map:end -->

## 引擎与框架

- **Unity**　二维网格与实时摆塔首选 Unity 2D，用网格寻路配合 C# 波次和效果系统。
- **Unreal**　三维不规则地形且有多高度通路时，可选 Unreal Navigation System，对塔攻击用组件或 GAS 表达。
- **框架边界**　Recast/Detour 适合可行走表面的生成与查询。规则网格的堵路校验及冰塔叠层属于项目逻辑。

### Unity 和 Unreal 同题验收

**题目。** 在同一张方格图放塔，候选格恰好能封死唯一出口。记录操作前后的塔位、金币和敌人路线。两条引擎路线都应拒绝建造，保留这三项原值，并在候选格显示“会堵住出口”。

- **Unity 路线。** Grid 提供场景坐标与格子的转换。游戏维护占用和可达性，把检测通过、扣费、落塔作为一次操作。若地图内容由二维瓦片搭建，可以直接沿用这份格子数据。[Unity 网格坐标转换](https://docs.unity3d.com/6000.0/Documentation/ScriptReference/GridLayout.WorldToCell.html)
- **Unreal 路线。** Actor 用于场景中的塔，玩法层维护相同的方格占用并执行同一道可达性检查。若需求改成沿三维坡道行走且塔能改变通路，再评估导航网格的动态更新和更新期间的建造确认。[Unreal 导航系统](https://dev.epicgames.com/documentation/en-us/unreal-engine/navigation-system-in-unreal-engine)

## 难点验证

1. 尝试用最后一座塔彻底堵死出口。验证拒绝放置，金币、占地和当前敌人路线均保持一致。
2. 同一敌人被两座冰塔在相邻时刻命中。移除其中一个来源，检查速度只撤销对应修正，到期恢复基准值。

## 原型验收

**最小切片。** 一个可改道的关卡、普通塔与冰塔、两波敌人。

**通过条件。** 用固定波次日志核对每次命中和减速来源，禁止堵路，卖塔后路径可恢复。

**可以延后。** 无尽波次、多元素组合和竞速榜。

索敌或画面变慢时，可以用[同一波敌人定位耗时](../features/frame-time.md)。玩家分不清占地失败和堵路时，检查[建造结果的界面与声音反馈](../features/player-feedback.md)。要加入抽卡升级冰塔，可沿[卡牌、效果和存档的功能路线](../features/stack-effects.md)核对谁持有效果。

## 用自己的方案验收

给自己一道题：固定路线、两人合作、波次间能存档。写下第一版要做什么、两人同时点一格时谁扣钱、退出前要保存什么，以及现在为什么能推迟动态寻路。可以先去[矩阵](../index.md?view=matrix)选条件，再回来核对。

<details>
<summary>核对参考取舍</summary>

敌人沿路点走，塔负责索敌和命中，波次记录存活、击倒和漏过的敌人。两人争同一格时房主先检查占用和余额，只提交一次建塔和扣费，让两端看见同一结果。波末结算后保存塔位、各玩家金币、基地生命和下一波编号，两次读取同一份存档都从同一波开始。只要塔都在路边，建造就不会切断道路，因此动态寻路可以推迟。

</details>

如果卡住了，记下第一个找不到答案的问题和当时所在的页面。[反馈这道阅读题](https://github.com/frank153085/GameTechMap/issues/new?title=塔防阅读题反馈)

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
