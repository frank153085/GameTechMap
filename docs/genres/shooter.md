---
id: shooter
title: "竞技射击"
summary: "在移动预测、服务器命中裁定和掩体体验之间取舍。"
order: 9
checked: '2026-12-09'
tech:
  - id: authority
    level: core
    reason: "服务器裁定移动合法性、弹药与命中。"
  - id: prediction
    level: core
    reason: "本地移动预测并在确认后重演输入。"
  - id: physics
    level: core
    reason: "射线与历史碰撞体用于即时命中查询。"
  - id: sessions
    level: core
    reason: "房间锁定开局、重生与赛果提交阶段。"
  - id: interest
    level: conditional
    reason: "地图有隐蔽区域时按可见性限制对象数据。"
---

# 竞技射击

示例是 PC 上的竞技房间，角色快速移动，武器包含即时命中射线。独立服务器负责最终位置与伤害。

## 架构与操作链

```mermaid
flowchart LR
  I["移动与开火输入"] --> R["服务器核对序号与射击间隔"] --> M["移动模拟及有限历史命中查询"]
  M --> V["本地反馈与远端插值"]
  M --> S["赛果与关键事件"]
```

本地立即显示移动和枪口反馈，同时发送带序号的输入。服务器验证武器状态，按受限的历史窗口查询目标并结算伤害，回传已处理序号；客户端从确认位置重演待确认输入。

## 技术组合

<!-- map:start -->

- **核心** · [服务器权威](../techniques/authority.md)　服务器裁定移动合法性、弹药与命中。
- **核心** · [移动预测与校正](../techniques/prediction.md)　本地移动预测并在确认后重演输入。
- **核心** · [碰撞与物理](../techniques/physics.md)　射线与历史碰撞体用于即时命中查询。
- **核心** · [房间与对局生命周期](../techniques/sessions.md)　房间锁定开局、重生与赛果提交阶段。
- **按需** · [兴趣管理与视野过滤](../techniques/interest.md)　地图有隐蔽区域时按可见性限制对象数据。

<!-- map:end -->

## 引擎与框架

- **Unity**　已有 ECS 移动模拟且需要在客户端重演时，可选 Unity Netcode for Entities 的预测实体，命中历史与武器规则自行实现。
- **Unreal**　以三维角色移动和独立竞技服务器为起点时首选 Unreal。Character Movement 提供移动复制与校正，再接入武器裁定。
- **框架边界**　移动预测和命中回溯是两条独立机制。传输层不会替项目决定回溯上限、射速或掩体取舍。

## 难点验证

1. 注入延迟、丢包和输入重排，比较确认位置与待重演输入。停止操作后角色应收敛，旧输入不应再次产生位移。
2. 目标刚进掩体时开火，同时记录服务器当下和允许窗口内的历史位置。超出窗口的射击不得按任意旧时间结算。

## 原型验收

**最小切片。** 双人场、一段掩体、单发射线武器和移动轨迹记录。

**通过条件。** 每次扣血都能定位到服务器接受的射击序号与查询时刻，网络扰动后移动最终收敛。

**可以延后。** 排位、复杂枪械改装和跨区部署。

## 资料

资料核对日期为 2026-12-09。

- [Unreal · Character Movement](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-networked-movement-in-the-character-movement-component-for-unreal-engine)
- [Unity · Netcode for Entities 预测](https://docs.unity3d.com/Packages/com.unity.netcode@1.5/manual/prediction.html)
- [Unreal · 独立服务器](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-dedicated-servers-in-unreal-engine)
- [Gabriel Gambetta · Lag Compensation](https://www.gabrielgambetta.com/lag-compensation.html)
