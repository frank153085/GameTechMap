---
id: survival
title: "生存沙盒"
summary: "分离按需加载的基础世界、玩家改动和网络可见区域。"
order: 14
checked: '2026-12-09'
tech:
  - id: streaming
    level: core
    reason: "按玩家位置预取地形、资源与碰撞。"
  - id: save
    level: core
    reason: "用稳定 ID 保存采集、建造和容器的变更。"
  - id: content
    level: core
    reason: "配方与工具要求由数据定义。"
  - id: authority
    level: conditional
    reason: "开启联机时由服务器裁定采集与放置。"
  - id: interest
    level: conditional
    reason: "世界较大时按区域订阅发送附近变更。"
  - id: rendering
    level: conditional
    reason: "植被重复且远景成本突出时采用实例化与远近细节。"
  - id: generation
    level: conditional
    reason: "程序化地形需绑定种子与生成器版本。"
---

# 生存沙盒

示例是可存档、可联机的生存建造世界。玩家离开区块后再回来，采集、容器和建筑状态需要保留。

## 架构与操作链

```mermaid
flowchart LR
  I["采集或放置建筑"] --> R["校验工具与占地"] --> M["应用区块变更并更新背包"]
  M --> V["加载邻区与局部反馈"]
  M --> S["区块差量和玩家记录"]
```

流送器按位置装载基础区块，再叠加持久改动。联网时服务器核验放置请求，登记稳定建筑 ID 并更新库存；观察范围内玩家看到变更，迟加入者先取完整区块快照。

## 技术组合

<!-- map:start -->

- **核心** · [世界分块与流式加载](../techniques/streaming.md)　按玩家位置预取地形、资源与碰撞。
- **核心** · [存档与恢复](../techniques/save.md)　用稳定 ID 保存采集、建造和容器的变更。
- **核心** · [内容配置](../techniques/content.md)　配方与工具要求由数据定义。
- **按需** · [服务器权威](../techniques/authority.md)　开启联机时由服务器裁定采集与放置。
- **按需** · [兴趣管理与视野过滤](../techniques/interest.md)　世界较大时按区域订阅发送附近变更。
- **按需** · [实例化绘制与远近细节](../techniques/rendering.md)　植被重复且远景成本突出时采用实例化与远近细节。
- **按需** · [程序化生成](../techniques/generation.md)　程序化地形需绑定种子与生成器版本。

<!-- map:end -->

## 引擎与框架

- **Unity**　自定义体素世界或规则网格时可选 Unity 的区块管理器与 Addressables，项目控制网格重建、加载半径及改动格式。
- **Unreal**　基于手工地形的大型三维场景示例首选 Unreal World Partition 管理基础世界流送，运行时建筑另存。
- **框架边界**　流送工具负责资源驻留。玩家改动、跨区建筑唯一归属和世界版本迁移由存档层负责。

## 难点验证

1. 在区块交界放置跨界建筑，交替卸载两侧后再读档。实体只恢复一次，所属区块和碰撞稳定。
2. 高速移动穿越未加载边界。记录预取、碰撞就绪和可进入时刻，角色不可落入未就绪地形。

## 原型验收

**最小切片。** 四个相邻区块、一种采集物、一个容器和一座可跨边界放置的小屋。

**通过条件。** 连续往返、重开服务器和迟加入三种路径下，建筑数量、容器库存和已采集物一致。

**可以延后。** 无限地图、复杂天气和全世界生态模拟。

## 资料

资料核对日期为 2026-12-09。

- [Unreal · World Partition](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine)
- [Unity · Addressable 场景加载](https://docs.unity3d.com/Packages/com.unity.addressables@2.7/manual/LoadingScenes.html)
- [Unreal · SaveGame](https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine)
- [Unreal · World Partition HLOD](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition---hierarchical-level-of-detail-in-unreal-engine)
