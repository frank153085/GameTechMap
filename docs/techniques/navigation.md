---
id: navigation
title: "AI 与寻路"
group: 角色与模拟
summary: "将目标选择、全局路径和局部避让分开。"
order: 8
checked: '2026-12-09'
frameworks:
  - id: recast
    reason: "对照导航网格构建和运行时查询的职责。"
---

# AI 与寻路

将目标选择、全局路径和局部避让分开。

## 何时采用

NPC 要在动态障碍间移动，或编队需要取得一致路线时采用。规则棋盘可直接搜索网格。

## 机制与实现

决策层给出目标，路径层返回路点，移动层跟随。障碍变化只使相关路径失效并分批重算，区分无路和暂时拥堵。

- **Unity**　AI Navigation 生成与查询导航网格；塔防与锁步 RTS 可选择独立网格搜索。
- **Unreal**　用 Navigation System 做路径查询，通过 Behavior Tree 或 StateTree 决定追击与重算时机。
- **框架边界**　Recast 生成导航网格，Detour 提供运行时查询。仇恨、阵型、堵路限制仍由玩法负责。

## 验证

封闭通道再打开替代路线，检查失效范围、重算峰值与最终可达性；回放时为等价路线固定平手规则。

## 哪些玩法用到

<!-- map:start -->

- [塔防](../genres/tower-defense.md) · 按需　道路允许建塔后，放置前验证出口可达，卖塔后更新路线。
- [小队合作 PvE](../genres/coop.md) · 核心　怪物在房主模拟中选目标和追击。
- [即时战略 RTS](../genres/rts.md) · 核心　地形连通性和局部避让决定编队能否到达。
- [英雄对战 MOBA](../genres/moba.md) · 核心　兵线与追击依赖地图路径。

### 可选框架

- [Recast / Detour](../frameworks/recast.md)　对照导航网格构建和运行时查询的职责。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · AI Navigation](https://docs.unity3d.com/Packages/com.unity.ai.navigation@2.0/manual/index.html)
- [Recast & Detour 上游仓库](https://github.com/recastnavigation/recastnavigation)
- [Unreal · Behavior Trees](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-trees-in-unreal-engine)
