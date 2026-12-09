---
id: time
title: "模拟时钟与离线推进"
group: 世界与性能
summary: "区分显示帧、逻辑步与真实经过时间。"
order: 12
checked: '2026-12-09'
---

# 模拟时钟与离线推进

区分显示帧、逻辑步与真实经过时间。

## 何时采用

固定手感、暂停倍速或离线收益对时间有不同语义，多个系统不能各自推算游戏时间。

## 机制与实现

固定步模拟积累经过时间并分步消耗，渲染只对状态插值。离线结算按速率变化点切割时间区间，应用上限和舍入规则后推进结算游标。

- **Unity**　FixedUpdate 或项目调度器推进模拟，单独保存 tick 与剩余任务；账号经济的权威时间来自服务端。
- **Unreal**　Actor Tick、定时器和物理步分别驱动相应子系统；可重演逻辑使用独立模拟时钟，离线收益由持久服务分段计算。
- **框架边界**　固定步方案约束步长；补帧上限、暂停语义和离线时长上限均需项目明确，以免恢复时出现追帧峰值。

## 验证

比较连续运行与分段暂停／恢复的产出。跨速率变化点、极长离线和时钟回退场景下均无重复区间。

## 哪些玩法用到

<!-- map:start -->

- [平台跳跃](../genres/platformer.md) · 核心　固定模拟步保持起跳轨迹稳定。
- [模拟经营](../genres/management.md) · 核心　统一处理暂停、倍速与到期任务。
- [竞速](../genres/racing.md) · 核心　固定步长推进动力学。
- [格斗](../genres/fighting.md) · 核心　独立逻辑帧保持招式时序。
- [放置养成](../genres/idle.md) · 核心　用权威时间和速率生效区间计算离线收益。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Gaffer on Games · Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- [Unity · 时间管理](https://docs.unity3d.com/Manual/TimeFrameManagement.html)
