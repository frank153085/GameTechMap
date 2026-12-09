---
id: save
title: "存档与恢复"
group: 存档与经济
summary: "建立可以重建玩法状态的快照，明确写入时点和版本迁移。"
order: 19
checked: '2026-12-09'
frameworks:
  - id: messagepack
    reason: "评估版本化存档的编解码与字段兼容。"
---

# 存档与恢复

建立可以重建玩法状态的快照，明确写入时点和版本迁移。

## 何时采用

检查点、局中续玩、跨局解锁或持久世界需要在重启后恢复到一致边界。

## 机制与实现

用稳定 ID 存储实体及其关系。复杂场景先创建实体再恢复引用；本地文件可写临时副本并在成功后替换，数据库可使用事务。为旧存档保留版本迁移路径。

- **Unity**　在 persistentDataPath 下写独立数据模型；配置资产和运行时存档分别维护。
- **Unreal**　用 USaveGame 表达持久字段并管理存档槽，大世界按需保存区块差量。
- **框架边界**　SQLite 提供事务和查询。世界状态的切片、跨表约束、兼容迁移和损坏恢复策略由项目负责。

## 验证

保存到一半中止进程，再恢复最近完整存档。测试包含已删除物品定义的旧档，以及互相引用实体跨区加载。

## 哪些玩法用到

<!-- map:start -->

- [三消／益智](../genres/match-three.md) · 按需　支持中断续玩时保存稳定盘面、步数与随机数状态。
- [平台跳跃](../genres/platformer.md) · 按需　设置中途复活点时保存检查点和已取物品。
- [Roguelike](../genres/roguelike.md) · 核心　分开保存本局进度和跨局解锁。
- [模拟经营](../genres/management.md) · 核心　存储库存、预留和在制任务的同一时点。
- [塔防](../genres/tower-defense.md) · 按需　波末保存塔位、各玩家金币、基地生命和下一波编号，恢复时不重复发奖。
- [小队合作 PvE](../genres/coop.md) · 按需　跨局保留战利品时记录结算与检查点。
- [竞速](../genres/racing.md) · 按需　需要幽灵车挑战时按赛道版本保存轨迹。
- [生存沙盒](../genres/survival.md) · 核心　用稳定 ID 保存采集、建造和容器的变更。
- [MMORPG](../genres/mmorpg.md) · 核心　角色和装备需要跨会话保存。
- [放置养成](../genres/idle.md) · 核心　保存账号余额和结算游标。

### 可选框架

- [MessagePack-CSharp](../frameworks/messagepack.md)　评估版本化存档的编解码与字段兼容。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · persistentDataPath](https://docs.unity3d.com/ScriptReference/Application-persistentDataPath.html)
- [Unreal · SaveGame](https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine)
- [SQLite · 事务](https://www.sqlite.org/lang_transaction.html)
