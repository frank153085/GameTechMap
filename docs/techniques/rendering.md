---
id: rendering
title: "实例化绘制与远近细节"
group: 世界与性能
summary: "减少重复绘制提交和远景几何成本。"
order: 10
checked: '2026-12-09'
---

# 实例化绘制与远近细节

减少重复绘制提交和远景几何成本。

## 何时采用

重复网格或远景建筑占用明显 CPU 提交或 GPU 时间时采用，用采样区分两种瓶颈。

## 机制与实现

将兼容网格与材质组织为批次，按屏幕占用或距离选择细节。流送负责驻留，绘制策略负责已经加载对象的显示方式。

- **Unity**　GPU Instancing 处理兼容实例，LOD Group 配置细节级别，Frame Debugger 核对实际绘制。
- **Unreal**　Instanced Static Mesh 处理重复网格，World Partition HLOD 可用代理表示远处对象。
- **框架边界**　引擎提供绘制与代理生成，项目设置材质约束、切换阈值并验证阴影和遮挡。

粒子变多与敌群变密常常同时发生，可以先分开量一次。[游戏卡了，我先看哪里？](../features/frame-time.md)

## 验证

沿同一路线测试近景到远景，比较 CPU 提交、GPU 帧耗时和显存峰值，并观察切换边界的弹跳。

## 哪些玩法用到

<!-- map:start -->

- [即时战略 RTS](../genres/rts.md) · 按需　大量重复单位导致绘制提交过高时做实例化。
- [生存沙盒](../genres/survival.md) · 按需　植被重复且远景成本突出时采用实例化与远近细节。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · GPU Instancing](https://docs.unity3d.com/Manual/GPUInstancing.html)
- [Unreal · World Partition HLOD](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition---hierarchical-level-of-detail-in-unreal-engine)
- [Unreal · World Partition](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine)
