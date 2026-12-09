---
id: shooter
title: "竞技射击"
summary: "在移动预测、服务器命中裁定和掩体体验之间取舍。"
order: 9
checked: '2026-12-09'
starter:
  group: 与其他玩家同场
  intent: 按下射击立刻看到反馈，还能与对手核对命中
  focus: [feedback, authority]
  now: 从两人、一堵墙和一把武器验证开火反馈、掩体边界和服务器确认的生命值。
  upgrade: 远端玩家移动产生明显偏差时分开评估移动预测与射击回溯，规定最多接受多早的目标位置。
  later: 小房间对战可推迟百人可见性、自动扩服与完整武器库。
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
  - id: state-sync
    level: core
    reason: "权威位置与命中结果按快照或字段复制下发。"
dimensions:
  feedback:
    text: "准星、移动与枪口反馈先响应；服务器裁定命中后才更新血量，对手按快照看到结果。"
    topic: prediction
  simulation:
    text: "参与移动碰撞的角色、射线与有限历史姿态需要匹配时刻；其他对象按相关性复制。"
    topic: interest
  authority:
    text: "独立服务器核验弹药、射击序号与命中；本地枪口反馈不产生伤害。"
    topic: authority
  persistence:
    text: "比赛中重连要补当前比分、角色和弹药；跨局保存赛果和排名，移动输入缓冲随本局释放。"
    topic: sessions
frameworks:
  - id: fishnet
    reason: "对照移动预测与碰撞体回溯的不同职责。"
  - id: agones
    reason: "需要独立对局服时分配空闲进程。"
---

# 竞技射击

<!-- starter:start -->

## 我想按下射击立刻看到反馈，还能与对手核对命中

先想清楚[操作反馈](#decision-feedback)和[结果裁定](#decision-authority)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**一次开火至少有两个时刻。** 玩家按键就该知道枪响了。对手扣血则要有双方承认的结果。让两人从墙两侧移动开火，分别观察本地枪口反馈和最终生命值，就能说清哪里允许提前表现。

**“我明明打中了”与“我已经躲进墙后了”可能同时出现。** 先记录射手看到的目标位置与裁判结算时的位置，再决定回看多早的碰撞状态。Unity 路线可对照 [FishNet](../frameworks/fishnet.md) 的移动预测与历史碰撞查询边界。掩体公平、射速和命中取舍需由游戏定义。

## 玩法约束与架构选择

示例是 PC 上的竞技房间，角色快速移动，武器包含即时命中射线。独立服务器负责最终位置与伤害。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 准星、移动与枪口反馈先响应；服务器裁定命中后才更新血量，对手按快照看到结果。 [移动预测与校正](../techniques/prediction.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 参与移动碰撞的角色、射线与有限历史姿态需要匹配时刻；其他对象按相关性复制。 [兴趣管理与视野过滤](../techniques/interest.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 独立服务器核验弹药、射击序号与命中；本地枪口反馈不产生伤害。 [服务器权威](../techniques/authority.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 比赛中重连要补当前比分、角色和弹药；跨局保存赛果和排名，移动输入缓冲随本局释放。 [房间与对局生命周期](../techniques/sessions.md)

<!-- dimensions:end -->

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

- <a id="tech-authority"></a>**核心** · [服务器权威](../techniques/authority.md)　服务器裁定移动合法性、弹药与命中。
- <a id="tech-prediction"></a>**核心** · [移动预测与校正](../techniques/prediction.md)　本地移动预测并在确认后重演输入。
- <a id="tech-physics"></a>**核心** · [碰撞与物理](../techniques/physics.md)　射线与历史碰撞体用于即时命中查询。
- <a id="tech-sessions"></a>**核心** · [房间与对局生命周期](../techniques/sessions.md)　房间锁定开局、重生与赛果提交阶段。
- <a id="tech-interest"></a>**按需** · [兴趣管理与视野过滤](../techniques/interest.md)　地图有隐蔽区域时按可见性限制对象数据。
- <a id="tech-state-sync"></a>**核心** · [状态同步与快照复制](../techniques/state-sync.md)　权威位置与命中结果按快照或字段复制下发。

### 可选框架

- [FishNet](../frameworks/fishnet.md)　对照移动预测与碰撞体回溯的不同职责。
- [Agones](../frameworks/agones.md)　需要独立对局服时分配空闲进程。

<!-- map:end -->

## 引擎与框架

- **Unity**　已有 ECS 移动模拟且需要在客户端重演时，可选 Unity Netcode for Entities 的预测实体，命中历史与武器规则自行实现。
- **Unreal**　以三维角色移动和独立竞技服务器为起点时首选 Unreal。Character Movement 提供移动复制与校正，再接入武器裁定。
- **框架边界**　移动预测和命中回溯是两条独立机制。传输层不会替项目决定回溯上限、射速或掩体取舍。

### 联机路线的取舍

快速移动需要本地先响应，命中和掩体争议需要权威时刻。首选状态复制配合本地移动预测；若玩法改为小范围且全部碰撞均可确定性重演，再试输入回滚。先在遮挡边缘记录输入序号、快照和命中裁定。[同步模型对照](../guides/sync-models.md)

## 难点验证

1. 注入延迟、丢包和输入重排，比较确认位置与待重演输入。停止操作后角色应收敛，旧输入不应再次产生位移。
2. 目标刚进掩体时开火，同时记录服务器当下和允许窗口内的历史位置。超出窗口的射击不得按任意旧时间结算。

## 原型验收

**最小切片。** 双人场、一段掩体、单发射线武器和移动轨迹记录。

**通过条件。** 每次扣血都能定位到服务器接受的射击序号与查询时刻，网络扰动后移动最终收敛。

**可以延后。** 排位、复杂枪械改装和跨区部署。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 从两人、一堵墙和一把武器验证开火反馈、掩体边界和服务器确认的生命值。
- **什么条件下再升级？** 远端玩家移动产生明显偏差时分开评估移动预测与射击回溯，规定最多接受多早的目标位置。
- **可以暂缓什么？** 小房间对战可推迟百人可见性、自动扩服与完整武器库。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unreal · Character Movement](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-networked-movement-in-the-character-movement-component-for-unreal-engine)
- [Unity · Netcode for Entities 预测](https://docs.unity3d.com/Packages/com.unity.netcode@1.5/manual/prediction.html)
- [Unreal · 独立服务器](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-dedicated-servers-in-unreal-engine)
- [Gabriel Gambetta · Lag Compensation](https://www.gabrielgambetta.com/lag-compensation.html)
