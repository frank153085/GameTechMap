---
id: batch
title: "批量模拟"
group: 世界与性能
summary: "对大量相似对象集中更新，用采样定位实际热点。"
order: 9
checked: '2026-12-09'
---

# 批量模拟

对大量相似对象集中更新，用采样定位实际热点。

## 何时采用

当单位、生产线或防御塔的每对象调度和数据访问成为可测瓶颈时采用。

## 机制与实现

按组件与频率组织数据，批量执行只读查询和更新；生成、销毁与跨实体修改移至安全阶段，再向表现层交付结果。

- **Unity**　连续数组加 Jobs 和 Burst 适合数值循环，需组件查询与数据分块时可用 Entities。
- **Unreal**　MassEntity 使用 Fragment 描述数据，由 Processor 更新匹配实体，关键角色仍可用 Actor。
- **框架边界**　框架负责批量遍历和调度。项目决定更新顺序、共享写入、确定性及表现回写。

先在目标设备上固定敌群与镜头，分别改变绘制和查询频率。[用同一波敌人定位耗时](../features/frame-time.md)

## 验证

记录改造前后模拟耗时、帧耗时高分位数和结构变化次数，同时回放相同输入核对库存、命中顺序与终态。

## 哪些玩法用到

<!-- map:start -->

- [模拟经营](../genres/management.md) · 按需　逐建筑更新成为瓶颈时按任务到期时间或区域成批调度。
- [塔防](../genres/tower-defense.md) · 按需　敌群密集且索敌耗时突出时分区并分批查询。
- [即时战略 RTS](../genres/rts.md) · 核心　同类单位分批处理移动与索敌。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · Entities](https://docs.unity3d.com/Packages/com.unity.entities@1.0/manual/index.html)
- [Unreal · MassEntity](https://dev.epicgames.com/documentation/en-us/unreal-engine/overview-of-mass-entity-in-unreal-engine)
