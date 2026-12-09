---
id: content
title: "内容配置"
group: 规则与内容
summary: "用稳定 ID 连接共享定义与每局状态。"
order: 1
checked: '2026-12-09'
frameworks:
  - id: luban
    reason: "用生成器验证表间关系，区分配置结构与运行时实例。"
  - id: yooasset
    reason: "将生成数据和资源清单在兼容批次启用。"
---

# 内容配置

用稳定 ID 连接共享定义与每局状态。

[新武器从导表到上线](asset-updates.md)

## 何时采用

当多个角色引用相同武器或许多关卡共享配方时，策划需要可以验证、批量更新的数据。

## 机制与实现

配置记录基础数值和资源引用，运行时实例只保存定义 ID、当前数量和来源。旧配置下的物品按版本迁移；不要用展示名或数组位置作为存档 ID。

- **Unity**　ScriptableObject 适合共享资产，角色的可变状态放在独立 C# 实例中。
- **Unreal**　用 Data Table 承载批量调值行，Data Asset 保存资源引用与复合定义。
- **框架边界**　资产系统提供序列化和编辑器。项目负责 ID 唯一性、引用完整性和旧版本迁移。

## 验证

从同一武器定义创建两个实例，只改变其中一把的耐久；改名后旧存档仍能恢复该武器。

## 哪些玩法用到

<!-- map:start -->

- [三消／益智](../genres/match-three.md) · 核心　棋子、障碍、目标步数与数值由关卡配置给出。
- [模拟经营](../genres/management.md) · 核心　配方定义输入、输出、时长和库存单位。
- [塔防](../genres/tower-defense.md) · 核心　波次、射程和伤害共享配置。
- [即时战略 RTS](../genres/rts.md) · 核心　单位和科技树配置需随回放版本固定。
- [生存沙盒](../genres/survival.md) · 核心　配方与工具要求由数据定义。
- [放置养成](../genres/idle.md) · 核心　产出、上限和升级曲线由可版本化配置定义。

### 可选框架

- [Luban](../frameworks/luban.md)　用生成器验证表间关系，区分配置结构与运行时实例。
- [YooAsset](../frameworks/yooasset.md)　将生成数据和资源清单在兼容批次启用。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · ScriptableObject](https://docs.unity3d.com/6000.1/Documentation/Manual/class-ScriptableObject.html)
- [Unreal · Data Driven Gameplay](https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine)
