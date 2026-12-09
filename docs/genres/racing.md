---
id: racing
title: "竞速"
summary: "验证车辆手感、检查点顺序和跨端纠偏。"
order: 10
checked: '2026-12-09'
starter:
  group: 移动与交手
  intent: 跑完一圈，看看自己快在哪里
  focus: [feedback, authority]
  now: 先做一段弯道、起终点与检查点，确认转向反馈和一次合法计圈。
  upgrade: 加入联网竞速后明确判圈方。车辆可以互撞时，再评估预测和纠正对双方手感的影响。
  later: 单人计时赛可推迟实时对手同步、碰撞仲裁和段位。
tech:
  - id: physics
    level: core
    reason: "轮胎接触、悬挂与车身姿态决定手感。"
  - id: time
    level: core
    reason: "固定步长推进动力学。"
  - id: authority
    level: core
    reason: "服务器确认检查点顺序与成绩。"
  - id: prediction
    level: core
    reason: "本车先执行驾驶输入，权威更新触发纠偏。"
  - id: save
    level: conditional
    reason: "需要幽灵车挑战时按赛道版本保存轨迹。"
  - id: state-sync
    level: core
    reason: 服务器回传赛段和车辆状态；本车校正与对手插值分别处理。
dimensions:
  feedback:
    text: "转向和油门需要本地即刻反馈；圈速以服务器确认的过线顺序为准，对手车辆可插值显示。"
    topic: prediction
  simulation:
    text: "轮胎、悬挂和车身同一步求解；发生接触的车辆可能互相影响，幽灵车只播放轨迹。"
    topic: physics
  authority:
    text: "服务器裁定检查点、赛段和成绩；本车预测的出弯位置可被校正。"
    topic: authority
  persistence:
    text: "中途重连补车辆状态与已过检查点；赛后保存成绩、赛道版本和幽灵轨迹。"
    topic: save
frameworks:
  - id: mirror
    reason: "对手车辆可用快照插值，本车预测需单独评估。"
---

# 竞速

<!-- starter:start -->

## 我想跑完一圈，看看自己快在哪里

先想清楚[操作反馈](#decision-feedback)和[结果裁定](#decision-authority)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**计时赛从一个弯开始。** 踩刹车、转向、出弯，玩家应能看出车是转向不足还是轮胎打滑。再试倒车穿过终点，检查是否意外多算一圈。车辆动力学与赛道的过点规则是两项独立功能。

**“和朋友比”可以有两种意思。** 只看朋友上一圈的幽灵车，可以按时间播放记录。要同场争位并相互碰撞，远端车的位置和裁判的结果才会影响本车。Unity 中可评估 [Mirror](../frameworks/mirror.md) 的远端插值。赛道切弯、计圈和本车驾驶响应仍需各自验证。

## 玩法约束与架构选择

示例是三维赛道计时竞速，支持联网同场比拼。服务器裁定圈次，本车即时预测驾驶响应。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 转向和油门需要本地即刻反馈；圈速以服务器确认的过线顺序为准，对手车辆可插值显示。 [移动预测与校正](../techniques/prediction.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 轮胎、悬挂和车身同一步求解；发生接触的车辆可能互相影响，幽灵车只播放轨迹。 [碰撞与物理](../techniques/physics.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 服务器裁定检查点、赛段和成绩；本车预测的出弯位置可被校正。 [服务器权威](../techniques/authority.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 中途重连补车辆状态与已过检查点；赛后保存成绩、赛道版本和幽灵轨迹。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["转向油门与刹车"] --> R["按序应用驾驶输入"] --> M["车辆接触与赛段检查"]
  M --> V["本车镜头与对手插值"]
  M --> S["成绩和幽灵车轨迹"]
```

驾驶输入按模拟步编号，车辆求解轮地接触并推进车身。经过检查点时由服务器确认序号与方向；越过终点只在赛段齐全时记圈。幽灵车保存采样轨迹便于跨版本播放。

## 技术组合

<!-- map:start -->

- <a id="tech-physics"></a>**核心** · [碰撞与物理](../techniques/physics.md)　轮胎接触、悬挂与车身姿态决定手感。
- <a id="tech-time"></a>**核心** · [模拟时钟与离线推进](../techniques/time.md)　固定步长推进动力学。
- <a id="tech-authority"></a>**核心** · [服务器权威](../techniques/authority.md)　服务器确认检查点顺序与成绩。
- <a id="tech-prediction"></a>**核心** · [移动预测与校正](../techniques/prediction.md)　本车先执行驾驶输入，权威更新触发纠偏。
- <a id="tech-save"></a>**按需** · [存档与恢复](../techniques/save.md)　需要幽灵车挑战时按赛道版本保存轨迹。
- <a id="tech-state-sync"></a>**核心** · [状态同步与快照复制](../techniques/state-sync.md)　服务器回传赛段和车辆状态；本车校正与对手插值分别处理。

### 可选框架

- [Mirror](../frameworks/mirror.md)　对手车辆可用快照插值，本车预测需单独评估。

<!-- map:end -->

## 引擎与框架

- **Unity**　若做街机式驾驶并需要直接调节抓地和助力，Unity WheelCollider 或定制车辆模型可以作为起点。
- **Unreal**　此三维轮式车辆示例首选 Unreal Chaos Vehicles 搭建驾驶原型。车辆预测与服务端判圈需单独验证，不能套用普通角色移动参数。
- **框架边界**　引擎车辆系统提供接触和动力学。赛段有效性、切弯规则、幽灵车数据格式和跨端修正策略由项目负责。

## 难点验证

1. 低帧率下高速经过狭窄检查点。以扫过线段核对触发，正向经过只记一次，逆向和跳段均无效。
2. 模拟网络抖动下两车轻碰。对照服务器轨迹、客户端偏差与相机跳动，确认最终赛段一致且纠偏不会持续振荡。

## 原型验收

**最小切片。** 一条闭环赛道、两个检查点、两辆车和计时终点。

**通过条件。** 倒车跨线不会多计圈；固定输入重复跑圈可定位误差，幽灵重播不参与碰撞。

**可以延后。** 车辆改装、破坏和实时天气。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 先做一段弯道、起终点与检查点，确认转向反馈和一次合法计圈。
- **什么条件下再升级？** 加入联网竞速后明确判圈方。车辆可以互撞时，再评估预测和纠正对双方手感的影响。
- **可以暂缓什么？** 单人计时赛可推迟实时对手同步、碰撞仲裁和段位。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · Wheel Collider](https://docs.unity3d.com/6000.0/Documentation/Manual/class-WheelCollider.html)
- [Unreal · Chaos Vehicles](https://dev.epicgames.com/documentation/en-us/unreal-engine/vehicles-in-unreal-engine)
- [Unity · Netcode for Entities 预测](https://docs.unity3d.com/Packages/com.unity.netcode@1.5/manual/prediction.html)
- [Gaffer on Games · Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
