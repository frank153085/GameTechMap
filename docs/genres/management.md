---
id: management
title: "模拟经营"
summary: "让生产、库存和读档共享一条可核对的模拟时间线。"
order: 5
checked: '2026-12-09'
starter:
  group: 探索与积累
  intent: 让工厂把原料变成商品，关掉后再接着生产
  focus: [simulation, persistence]
  now: 用一间仓库和两台机器争夺最后一份原料，确认最多一台开工，读档后的库存仍然对得上。
  upgrade: 增加倍速或离线生产时，明确生产批次和时间区间。机器数量导致一轮结算超时后再做批量调度。
  later: 单条生产链可以推迟全城居民模拟、云存档和复杂物流。
tech:
  - id: content
    level: core
    reason: "配方定义输入、输出、时长和库存单位。"
  - id: time
    level: core
    reason: "统一处理暂停、倍速与到期任务。"
  - id: save
    level: core
    reason: "存储库存、预留和在制任务的同一时点。"
  - id: batch
    level: conditional
    reason: "逐建筑更新成为瓶颈时按任务到期时间或区域成批调度。"
  - id: transactions
    level: conditional
    reason: "在线市场需要将扣款和交付作为一次结算。"
dimensions:
  feedback:
    text: "拖放设备立即显示占地预览。订单进入队列后显示预留原料，库存产出等任务到期再增加。"
    topic: time
  simulation:
    text: "网格可以容纳大量建筑；当前步只唤醒到期任务和受影响的运输段，共享库存的订单按序处理。"
    topic: batch
  authority:
    text: "本地模拟器单独写库存及预留。在线市场出现后，成交和扣款交给同一个权威账本。"
    topic: transactions
  persistence:
    text: "在稳定模拟步一起保存仓库、在制任务、模拟时钟和预留关系；恢复后继续剩余工时。"
    topic: save
frameworks:
  - id: unitask
    reason: "取消已离开的工厂界面上的异步读取。"
  - id: messagepack
    reason: "用稳定键编码生产任务快照并做旧档回放。"
---

# 模拟经营

<!-- starter:start -->

## 我想让工厂把原料变成商品，关掉后再接着生产

先想清楚[同时模拟的对象](#decision-simulation)和[退出与恢复](#decision-persistence)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**仓库只剩一块铁，两台机器都想用。** 玩家看到的是一块铁变成两件商品，根因可能是两台机器同时把它算进自己的配方。先定下原料从可用变成占用、再变成成品的时刻，再考虑如何并行处理更多设备。

**在快生产完时保存。** 重启后观察第一件成品何时入库、原料是否又被扣了一次。存档要能恢复进行中的订单和占用。存档字段跨版本增多后可评估 [MessagePack-CSharp](../frameworks/messagepack.md) 编码记录。恢复哪一批任务需要由生产规则决定。

## 玩法约束与架构选择

示例是可暂停和倍速的单机工厂。运输与生产争用库存，玩家可以在任意批次结束后存档。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 拖放设备立即显示占地预览。订单进入队列后显示预留原料，库存产出等任务到期再增加。 [模拟时钟与离线推进](../techniques/time.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 网格可以容纳大量建筑；当前步只唤醒到期任务和受影响的运输段，共享库存的订单按序处理。 [批量模拟](../techniques/batch.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 本地模拟器单独写库存及预留。在线市场出现后，成交和扣款交给同一个权威账本。 [事务与幂等结算](../techniques/transactions.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 在稳定模拟步一起保存仓库、在制任务、模拟时钟和预留关系；恢复后继续剩余工时。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["放置工厂"] --> R["校验网格与配方"] --> M["预留原料并调度生产"]
  M --> V["物流与产量视图"]
  M --> S["库存与在制任务"]
```

接单时预留输入并生成任务 ID，完成事件消耗预留并产生成品。UI 从库存投影显示产量。存档同时保存任务的剩余模拟时间、仓库和预留关系。

## 技术组合

<!-- map:start -->

- <a id="tech-content"></a>**核心** · [内容配置](../techniques/content.md)　配方定义输入、输出、时长和库存单位。
- <a id="tech-time"></a>**核心** · [模拟时钟与离线推进](../techniques/time.md)　统一处理暂停、倍速与到期任务。
- <a id="tech-save"></a>**核心** · [存档与恢复](../techniques/save.md)　存储库存、预留和在制任务的同一时点。
- <a id="tech-batch"></a>**按需** · [批量模拟](../techniques/batch.md)　逐建筑更新成为瓶颈时按任务到期时间或区域成批调度。
- <a id="tech-transactions"></a>**按需** · [事务与幂等结算](../techniques/transactions.md)　在线市场需要将扣款和交付作为一次结算。

### 可选框架

- [UniTask](../frameworks/unitask.md)　取消已离开的工厂界面上的异步读取。
- [MessagePack-CSharp](../frameworks/messagepack.md)　用稳定键编码生产任务快照并做旧档回放。

<!-- map:end -->

## 引擎与框架

- **Unity**　以网格和生产逻辑为主的示例首选 Unity，先用普通 C# 模拟与独立视图。剖析证实数据遍历是热点后再采用 Entities。
- **Unreal**　若以三维工厂现场为主，可用 Unreal Actor 表现设备，通过独立模拟器调度；大量同类数据可评估 MassEntity。
- **框架边界**　SQLite 可原子保存多张相互关联的本地表。库存守恒、预留释放与配方版本仍是模拟规则。

## 难点验证

1. 两个订单同时争最后一份矿石。记录预留和总量，只允许一单取得原料，撤销订单应完整释放。
2. 在任务刚到期时保存并重载，再与连续运行比较。输入、产出、在制品三本账相同。

## 原型验收

**最小切片。** 两座矿机、一条传送线、一座加工厂，支持暂停、倍速与读档。

**通过条件。** 连续运行与分段保存恢复得到相同库存；暂停期间模拟时钟不推进。

**可以延后。** 装饰系统、全球市场和跨区物流。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 用一间仓库和两台机器争夺最后一份原料，确认最多一台开工，读档后的库存仍然对得上。
- **什么条件下再升级？** 增加倍速或离线生产时，明确生产批次和时间区间。机器数量导致一轮结算超时后再做批量调度。
- **可以暂缓什么？** 单条生产链可以推迟全城居民模拟、云存档和复杂物流。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · Entities](https://docs.unity3d.com/Packages/com.unity.entities@1.0/manual/index.html)
- [Unreal · MassEntity](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-mass-entity-in-unreal-engine)
- [SQLite · 事务](https://www.sqlite.org/lang_transaction.html)
- [Gaffer on Games · Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
