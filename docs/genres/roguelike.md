---
id: roguelike
title: "Roguelike"
summary: "分开处理地图生成、本局道具组合和跨局解锁。"
order: 3
checked: '2026-12-09'
tech:
  - id: generation
    level: core
    reason: "生成可达的房间图、奖励和敌人，并分离随机流。"
  - id: effects
    level: core
    reason: "道具在本局组合、叠层或改变攻击的触发条件。"
  - id: save
    level: core
    reason: "分开保存本局进度和跨局解锁。"
  - id: streaming
    level: conditional
    reason: "单层内容超出可驻留资源时分房间加载。"
dimensions:
  feedback:
    text: "拾取道具时立即显示反馈；下一次攻击读取已确定的道具组合，房间切换等待新房间可用。"
    topic: effects
  simulation:
    text: "推进当前房间的战斗和奖励随机流。相邻房间可只保留种子与已发生的改动。"
    topic: generation
  authority:
    text: "单机本局模型决定掉落和死亡，永久解锁在本局结算边界写入。"
    topic: generation
  persistence:
    text: "续玩保留本局种子、随机进度和道具；死亡后只带走允许跨局继承的解锁。"
    topic: save
frameworks:
  - id: luban
    reason: "验证随机房间池和道具之间的配置引用。"
---

# Roguelike

示例是单机俯视地牢，每局用种子生成房间，角色死亡后结束本局，永久解锁可以带入下一局。

## 玩法约束与架构选择

<!-- dimensions:start -->

- **玩家的操作要多快得到反馈？** 拾取道具时立即显示反馈；下一次攻击读取已确定的道具组合，房间切换等待新房间可用。 [技能与状态效果](../techniques/effects.md)
- **哪些对象必须一起模拟？** 推进当前房间的战斗和奖励随机流。相邻房间可只保留种子与已发生的改动。 [程序化生成](../techniques/generation.md)
- **谁有权决定结果？** 单机本局模型决定掉落和死亡，永久解锁在本局结算边界写入。 [程序化生成](../techniques/generation.md)
- **退出后哪些状态必须保留？** 续玩保留本局种子、随机进度和道具；死亡后只带走允许跨局继承的解锁。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["进入下一层"] --> R["选取房间和奖励"] --> M["生成拓扑并应用本局变化"]
  M --> V["地图与战斗反馈"]
  M --> S["本局快照和永久解锁"]
```

生成器先构建起点到出口的可达图，再布置门、钥匙和掉落。玩家拿走道具时登记实体 ID 并更新效果实例；重新进入房间时先重建基础图，再恢复已取道具。

## 技术组合

<!-- map:start -->

- **核心** · [程序化生成](../techniques/generation.md)　生成可达的房间图、奖励和敌人，并分离随机流。
- **核心** · [技能与状态效果](../techniques/effects.md)　道具在本局组合、叠层或改变攻击的触发条件。
- **核心** · [存档与恢复](../techniques/save.md)　分开保存本局进度和跨局解锁。
- **按需** · [世界分块与流式加载](../techniques/streaming.md)　单层内容超出可驻留资源时分房间加载。

### 可选框架

- [Luban](../frameworks/luban.md)　验证随机房间池和道具之间的配置引用。

<!-- map:end -->

## 引擎与框架

- **Unity**　二维房间和大量道具配置首选 Unity 的场景预制体与 ScriptableObject，房间图用独立 C# 模块生成。
- **Unreal**　三维地形与环境布置占主要工作时，可用 Unreal PCG 装饰玩法骨架，保留独立的房间连通性验证。
- **框架边界**　可参考 PCG 随机数算法保存发生器状态。地牢布局、掉落公平性和旧版本存档由项目定义。

## 难点验证

1. 钥匙出现在锁门后。批量遍历种子，按玩家当时持有的钥匙做可达性搜索，每局都应能抵达出口。
2. 开箱后立刻退出。还原相同种子和快照，宝箱保持已开，下一次掉落与连续游玩一致。

## 原型验收

**最小切片。** 三类房间、两种可组合道具、一次死亡解锁和一次中途读档。

**通过条件。** 用一段固定操作重演同一局，拓扑与掉落相同；新局只继承永久解锁。

**可以延后。** 每日榜单、复杂生态和异步联机。

## 资料

资料核对日期为 2026-12-09。

- [Unity · ScriptableObject](https://docs.unity3d.com/6000.1/Documentation/Manual/class-ScriptableObject.html)
- [Unreal · Procedural Content Generation](https://dev.epicgames.com/documentation/en-us/unreal-engine/procedural-content-generation-framework-in-unreal-engine)
- [PCG · 随机数生成器](https://www.pcg-random.org/)
- [Unreal · SaveGame](https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine)
