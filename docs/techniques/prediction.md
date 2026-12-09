---
id: prediction
title: "移动预测与校正"
group: 联网与对局
summary: "本地先执行输入，收到权威快照后重演尚未确认的操作。"
order: 14
checked: '2026-12-09'
frameworks:
  - id: purrnet
    reason: "评估另装 PurrDiction 后预测对象的重演能力。"
  - id: fishnet
    reason: "对照 Replicate 与 Reconcile 输入和权威数据。"
  - id: mirror
    reason: "将实验性预测与常规远端插值分别验证。"
---

# 移动预测与校正

本地先执行输入，收到权威快照后重演尚未确认的操作。

[状态同步与快照复制](state-sync.md) · [三种 Unity 联机框架对照](../guides/unity-networking.md)

## 何时采用

本地角色必须即时响应且服务器拥有最终位置时采用。远端对象通常插值显示；服务器命中回溯需要另行设计。

## 机制与实现

为输入编号，客户端缓存输入与预测结果。服务器确认最后处理序号，客户端从权威状态重演其后的输入。视觉平滑与碰撞状态分别处理。

- **Unity**　Netcode for Entities 的预测实体可以在确认快照后重演模拟，项目提供可重演的输入与移动系统。
- **Unreal**　Character Movement Component 实现角色网络移动与校正。自定义载具或技能需重新验证模型适用性。
- **框架边界**　预测框架承担缓冲和调度，项目决定可预测范围与副作用去重。快照插值和历史命中查询不能代替本地输入重演。

## 验证

固定输入路线注入丢包、抖动与校正，核对最后确认序号、误差收敛和事件次数；相机平滑不能掩盖实际碰撞错位。

## 哪些玩法用到

<!-- map:start -->

- [小队合作 PvE](../genres/coop.md) · 按需　需要立即响应的本地移动时加入输入预测。
- [竞技射击](../genres/shooter.md) · 核心　本地移动预测并在确认后重演输入。
- [竞速](../genres/racing.md) · 核心　本车先执行驾驶输入，权威更新触发纠偏。
- [英雄对战 MOBA](../genres/moba.md) · 按需　本地移动延迟影响操作时加入预测与校正。

### 可选框架

- [PurrNet](../frameworks/purrnet.md)　评估另装 PurrDiction 后预测对象的重演能力。
- [FishNet](../frameworks/fishnet.md)　对照 Replicate 与 Reconcile 输入和权威数据。
- [Mirror](../frameworks/mirror.md)　将实验性预测与常规远端插值分别验证。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · Netcode for Entities 预测](https://docs.unity3d.com/Packages/com.unity.netcode@1.5/manual/prediction.html)
- [Unreal · Character Movement](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-networked-movement-in-the-character-movement-component-for-unreal-engine)
- [Gabriel Gambetta · Lag Compensation](https://www.gabrielgambetta.com/lag-compensation.html)
