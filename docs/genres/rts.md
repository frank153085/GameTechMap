---
id: rts
title: "即时战略 RTS"
summary: "用命令驱动单位，并验证寻路与生产能跨端重现。"
order: 12
checked: '2026-12-09'
starter:
  group: 解题与规划
  intent: 框选一队士兵，让他们一起穿过路口
  focus: [simulation, feedback]
  now: 从一队兵的一次移动开始，检验选中反馈、可达路径和狭口通行。
  upgrade: 单位增多后测最拥挤的路口。准备联网时比较传命令并共同计算与复制服务器状态的成本。
  later: 首张练习地图可以推迟战争迷雾、观战回放和完整科技树。
tech:
  - id: navigation
    level: core
    reason: "地形连通性和局部避让决定编队能否到达。"
  - id: batch
    level: core
    reason: "同类单位分批处理移动与索敌。"
  - id: lockstep
    level: core
    reason: "在此联网方案中交换命令并保持各端确定。"
  - id: content
    level: core
    reason: "单位和科技树配置需随回放版本固定。"
  - id: rendering
    level: conditional
    reason: "大量重复单位导致绘制提交过高时做实例化。"
  - id: sessions
    level: conditional
    reason: "有在线匹配和掉线处理时管理对局阶段。"
  - id: state-sync
    level: conditional
    reason: 当跨端确定性或隐藏信息成为约束时，可改评按视野复制的权威路线。
dimensions:
  feedback:
    text: "框选和命令标记可以先显示；单位实际移动从全体约定的命令帧开始。"
    topic: lockstep
  simulation:
    text: "全局会影响战果的单位、寻路与生产同一逻辑步推进；屏幕外单位依然可能影响战局。"
    topic: batch
  authority:
    text: "各端按同一组有序命令演算；服务端可排定命令帧、核验状态摘要并确认胜负。"
    topic: lockstep
  persistence:
    text: "迟加入需快照加后续命令；战役续玩保存基地与生产队列，跨局录像保存规则版本和输入。"
    topic: save
frameworks:
  - id: recast
    reason: "评估群体路径查询并验证锁步所需的跨平台一致性。"
---

# 即时战略 RTS

<!-- starter:start -->

## 我想框选一队士兵，让他们一起穿过路口

先想清楚[同时模拟的对象](#decision-simulation)和[操作反馈](#decision-feedback)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**点了集合点，最后一个兵能到吗？** 框选、命令标记和士兵实际抵达是三个可观察的结果。两队同时穿窄门时，看谁堵住了入口，再决定要改全局路线、局部让路，还是分配不同落脚点。

**走同一条路，不一定会得到同一场战斗。** 联网若只发指令，两端还要算出相同的通行、攻击次序和随机结果。让同一批指令重复运行、比较哪一步首次分歧。这会影响[帧同步与状态同步的选择](../guides/sync-models.md)。[Recast / Detour](../frameworks/recast.md) 提供路径查询，仍需在目标平台验证结果能否重现。

## 玩法约束与架构选择

示例是俯视基地战，玩家用少量命令驱动大量单位。联网方案采用确定性锁步，各端共同推进逻辑。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 框选和命令标记可以先显示；单位实际移动从全体约定的命令帧开始。 [帧同步（确定性锁步）](../techniques/lockstep.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 全局会影响战果的单位、寻路与生产同一逻辑步推进；屏幕外单位依然可能影响战局。 [批量模拟](../techniques/batch.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 各端按同一组有序命令演算；服务端可排定命令帧、核验状态摘要并确认胜负。 [帧同步（确定性锁步）](../techniques/lockstep.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 迟加入需快照加后续命令；战役续玩保存基地与生产队列，跨局录像保存规则版本和输入。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["选中编队并下令"] --> R["为命令排定逻辑帧"] --> M["寻路战斗与生产队列"]
  M --> V["独立插值的单位表现"]
  M --> S["命令录像与初始种子"]
```

玩家提交编队和目的地，所有端将同一命令放到指定逻辑帧，在收齐输入后推进。寻路的平手规则、目标排序和随机消耗顺序固定。每隔一段逻辑时间比较状态摘要。

## 技术组合

<!-- map:start -->

- <a id="tech-navigation"></a>**核心** · [AI 与寻路](../techniques/navigation.md)　地形连通性和局部避让决定编队能否到达。
- <a id="tech-batch"></a>**核心** · [批量模拟](../techniques/batch.md)　同类单位分批处理移动与索敌。
- <a id="tech-lockstep"></a>**核心** · [帧同步（确定性锁步）](../techniques/lockstep.md)　在此联网方案中交换命令并保持各端确定。
- <a id="tech-content"></a>**核心** · [内容配置](../techniques/content.md)　单位和科技树配置需随回放版本固定。
- <a id="tech-rendering"></a>**按需** · [实例化绘制与远近细节](../techniques/rendering.md)　大量重复单位导致绘制提交过高时做实例化。
- <a id="tech-sessions"></a>**按需** · [房间与对局生命周期](../techniques/sessions.md)　有在线匹配和掉线处理时管理对局阶段。
- <a id="tech-state-sync"></a>**按需** · [状态同步与快照复制](../techniques/state-sync.md)　当跨端确定性或隐藏信息成为约束时，可改评按视野复制的权威路线。

### 可选框架

- [Recast / Detour](../frameworks/recast.md)　评估群体路径查询并验证锁步所需的跨平台一致性。

<!-- map:end -->

## 引擎与框架

- **Unity**　以命令模拟为核心时，首选 Unity 的独立 C# 模拟加 Unity 表现层，性能分析后再把热点迁至 Jobs/Burst。
- **Unreal**　需要大规模三维单位表现时可用 Unreal 的 MassEntity 做批处理。若选择权威状态同步，则要另算单位可见性与带宽预算。
- **框架边界**　Recast/Detour 可参考导航查询，但跨平台锁步必须单独证明导航结果和运算顺序可重现。

### 联机路线的取舍

多单位由少量命令驱动时先评估输入锁步。若目标平台无法稳定复现寻路，或隐藏信息必须留在服务器，改做按视野复制的权威方案。原型先对同一场交战比对逐帧摘要，再量每玩家可见实体的快照成本。[同步模型对照](../guides/sync-models.md)

## 难点验证

1. 给两条等长路径制造完全相同的代价。跨目标平台重放相同命令，逐阶段比较路径、目标 ID 与状态摘要。
2. 一个参与者短时停止发送命令。验证逻辑按约定等待或超时结束，表现仍可平滑，不会悄悄分叉。

## 原型验收

**最小切片。** 两座基地、两类单位、一个窄口和可导出的命令记录。

**通过条件。** 首个状态分歧可以定位到逻辑帧和实体；相同种子及输入在两端得到相同胜负。

**可以延后。** 复杂外交、跨局经济与大规模战役编辑器。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 从一队兵的一次移动开始，检验选中反馈、可达路径和狭口通行。
- **什么条件下再升级？** 单位增多后测最拥挤的路口。准备联网时比较传命令并共同计算与复制服务器状态的成本。
- **可以暂缓什么？** 首张练习地图可以推迟战争迷雾、观战回放和完整科技树。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Gaffer on Games · Deterministic Lockstep](https://gafferongames.com/post/deterministic_lockstep/)
- [Unity · Entities](https://docs.unity3d.com/Packages/com.unity.entities@1.0/manual/index.html)
- [Unreal · MassEntity](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-mass-entity-in-unreal-engine)
- [Recast & Detour 上游仓库](https://github.com/recastnavigation/recastnavigation)
