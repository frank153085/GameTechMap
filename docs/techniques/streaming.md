---
id: streaming
title: "世界分块与流式加载"
group: 世界与性能
summary: "控制哪些区块的画面、碰撞和玩法数据必须就绪。"
order: 11
checked: '2026-12-09'
frameworks:
  - id: unitask
    reason: "区块卸载时取消该区域过时的加载等待。"
  - id: yooasset
    reason: "用资源包向流送器提供已安装的区块依赖。"
---

# 世界分块与流式加载

控制哪些区块的画面、碰撞和玩法数据必须就绪。

[资源与配置更新：怎样把新版交付到设备](asset-updates.md)

## 何时采用

当整张地图无法常驻内存或载入等待影响移动时采用。先确定最大移动速度与可接受的边界行为。

## 机制与实现

按流送源位置预取邻区，把资源请求、加载、激活和卸载作为不同状态。进入新区域之前保证必要碰撞就绪，卸载前保存玩家差量。

- **Unity**　Addressables 可异步加载附加场景，自行维护网格索引、预取半径和引用生命周期。
- **Unreal**　World Partition 按流送源和网格调度场景，与 HLOD 配合。动态建造和破坏记录单独持久化。
- **框架边界**　资源加载 API 处理获取与释放。区块归属、跨区实体 ID 和资源未就绪时的玩法由项目决定。

## 验证

快速折返区块边界并传送到远处，记录加载峰值、碰撞就绪时刻和未释放引用，验证跨区建筑只出现一次。

## 哪些玩法用到

<!-- map:start -->

- [Roguelike](../genres/roguelike.md) · 按需　单层内容超出可驻留资源时分房间加载。
- [生存沙盒](../genres/survival.md) · 核心　按玩家位置预取地形、资源与碰撞。
- [MMORPG](../genres/mmorpg.md) · 按需　无缝地图要求预取相邻场景和资源。

### 可选框架

- [UniTask](../frameworks/unitask.md)　区块卸载时取消该区域过时的加载等待。
- [YooAsset](../frameworks/yooasset.md)　用资源包向流送器提供已安装的区块依赖。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · Addressable 场景加载](https://docs.unity3d.com/Packages/com.unity.addressables@2.7/manual/LoadingScenes.html)
- [Unreal · World Partition](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine)
- [Unreal · World Partition HLOD](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition---hierarchical-level-of-detail-in-unreal-engine)
