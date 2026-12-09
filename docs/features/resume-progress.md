---
id: resume-progress
title: "退出游戏，下次从这里接着玩"
summary: "先选择恢复时刻，再决定哪些状态必须一起保存。"
group: 组合玩法
order: 2
checked: '2026-12-09'
---

# 退出游戏，下次从这里接着玩

“这里”可能是刚结束的一波，也可能是弹道还在飞的一瞬。先给玩家一个明确的继续点。

1. **从波次开始。** 在已发奖、下一波尚未生成时保存塔位、各玩家金币、基地生命和下一波编号。连续读同一个档，两次都从同一波开始。[塔防条件样板](../genres/tower-defense.md#根据玩法条件选技术)
2. **从进行中开始。** 工厂若允许半途退出，订单、占用的原料和剩余时间要一起恢复。否则进度条看似正确，库存仍可能再扣一次。[模拟经营](../genres/management.md) · [模拟时钟](../techniques/time.md)
3. **从旧版本继续。** 用稳定标识保存关卡和物品，定义新增字段的默认值。读完并验证新快照后再替换旧档。[存档与恢复](../techniques/save.md) · [资源与配置更新](../techniques/asset-updates.md)

**怎样验收？** 依次在结算前、结算后、写入中断时退出。重启后只恢复到一个完整时刻，比较奖励次数、物品归属和下一步能执行的操作。引擎提供读写入口，游戏决定存档边界。[Unreal 存档系统](https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine)
