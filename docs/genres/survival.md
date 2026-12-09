---
id: survival
title: "生存沙盒"
summary: "分离按需加载的基础世界、玩家改动和网络可见区域。"
order: 14
checked: '2026-12-09'
starter:
  group: 探索与积累
  intent: 砍树盖一间屋，下次回来继续住
  focus: [persistence, simulation]
  now: 在小地图上验证采集、建造、离开与返回，确保树和屋子各有一份可信记录。
  upgrade: 地图装不下时按区块加载。多人共建时，另外决定谁能写入建筑和容器。
  later: 一间小屋的验证可以推迟无限地形、跨服迁移和联网资源更新。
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
  - id: asset-updates
    level: conditional
    reason: "新增地形资源需要在加载区块前安装兼容版本。"
  - id: state-sync
    level: conditional
    reason: 联机时先传区块基线，再传附近建筑与容器的状态差量。
dimensions:
  feedback:
    text: "放置预览跟手，建筑落地及材料扣减等待权威确认。进入远处区块前需保证碰撞就绪。"
    topic: streaming
  simulation:
    text: "附近玩家、容器与建筑参与交互；远处区块可以只保留差量，资源驻留与复制范围分别控制。"
    topic: interest
  authority:
    text: "服务器验证采集、占地和背包扣减；客户端只预览建筑和加载资源。"
    topic: authority
  persistence:
    text: "重连补附近区块；退出世界后保存稳定实体 ID、跨区建筑、容器与地形变化。"
    topic: save
frameworks:
  - id: yooasset
    reason: "按版本交付区块依赖，玩家建造差量另存。"
  - id: unitask
    reason: "在玩家折返时取消过时的加载等待。"
---

# 生存沙盒

<!-- starter:start -->

## 我想砍树盖一间屋，下次回来继续住

先想清楚[退出与恢复](#decision-persistence)和[同时模拟的对象](#decision-simulation)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**先让玩家认出昨天的小屋。** 砍掉一棵树，在旁边立一堵墙，退出再回来。假如树又长出来而木材还在背包里，世界改动与背包就恢复到了不同时间。用这一小片土地明确该存什么。

**走远后再折返，引出了两种版本。** 引擎可以按区域加载原始地图，项目要把砍伐和搭建的记录叠回去。只有地图素材需要独立发布时才涉及 [YooAsset](../frameworks/yooasset.md) 一类资源工具。换掉一份地图资源时，旧建筑的位置和归属也要能解释。

## 玩法约束与架构选择

示例是可存档、可联机的生存建造世界。玩家离开区块后再回来，采集、容器和建筑状态需要保留。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 放置预览跟手，建筑落地及材料扣减等待权威确认。进入远处区块前需保证碰撞就绪。 [世界分块与流式加载](../techniques/streaming.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 附近玩家、容器与建筑参与交互；远处区块可以只保留差量，资源驻留与复制范围分别控制。 [兴趣管理与视野过滤](../techniques/interest.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 服务器验证采集、占地和背包扣减；客户端只预览建筑和加载资源。 [服务器权威](../techniques/authority.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 重连补附近区块；退出世界后保存稳定实体 ID、跨区建筑、容器与地形变化。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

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

- <a id="tech-streaming"></a>**核心** · [世界分块与流式加载](../techniques/streaming.md)　按玩家位置预取地形、资源与碰撞。
- <a id="tech-save"></a>**核心** · [存档与恢复](../techniques/save.md)　用稳定 ID 保存采集、建造和容器的变更。
- <a id="tech-content"></a>**核心** · [内容配置](../techniques/content.md)　配方与工具要求由数据定义。
- <a id="tech-authority"></a>**按需** · [服务器权威](../techniques/authority.md)　开启联机时由服务器裁定采集与放置。
- <a id="tech-interest"></a>**按需** · [兴趣管理与视野过滤](../techniques/interest.md)　世界较大时按区域订阅发送附近变更。
- <a id="tech-rendering"></a>**按需** · [实例化绘制与远近细节](../techniques/rendering.md)　植被重复且远景成本突出时采用实例化与远近细节。
- <a id="tech-generation"></a>**按需** · [程序化生成](../techniques/generation.md)　程序化地形需绑定种子与生成器版本。
- <a id="tech-asset-updates"></a>**按需** · [资源与配置更新](../techniques/asset-updates.md)　新增地形资源需要在加载区块前安装兼容版本。
- <a id="tech-state-sync"></a>**按需** · [状态同步与快照复制](../techniques/state-sync.md)　联机时先传区块基线，再传附近建筑与容器的状态差量。

### 可选框架

- [YooAsset](../frameworks/yooasset.md)　按版本交付区块依赖，玩家建造差量另存。
- [UniTask](../frameworks/unitask.md)　在玩家折返时取消过时的加载等待。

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

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 在小地图上验证采集、建造、离开与返回，确保树和屋子各有一份可信记录。
- **什么条件下再升级？** 地图装不下时按区块加载。多人共建时，另外决定谁能写入建筑和容器。
- **可以暂缓什么？** 一间小屋的验证可以推迟无限地形、跨服迁移和联网资源更新。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unreal · World Partition](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition-in-unreal-engine)
- [Unity · Addressable 场景加载](https://docs.unity3d.com/Packages/com.unity.addressables@2.7/manual/LoadingScenes.html)
- [Unreal · SaveGame](https://dev.epicgames.com/documentation/en-us/unreal-engine/saving-and-loading-your-game-in-unreal-engine)
- [Unreal · World Partition HLOD](https://dev.epicgames.com/documentation/en-us/unreal-engine/world-partition---hierarchical-level-of-detail-in-unreal-engine)
