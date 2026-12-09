---
id: coop
title: "小队合作 PvE"
summary: "统一怪物、掉落和中途加入时的世界状态。"
order: 8
checked: '2026-12-09'
starter:
  group: 与其他玩家同场
  intent: 和朋友一起开宝箱，邀请第三个人中途加入
  focus: [authority, persistence]
  now: 先让两位玩家争抢一件物品，房主确认唯一得主，两人的背包最终一致。
  upgrade: 加迟加入就发送当前状态。要求房主离开后副本仍可继续时，再选独立服务器或设计房主迁移。
  later: 好友房首版可推迟跨区匹配、排位和通用物理预测。
tech:
  - id: authority
    level: core
    reason: "房主负责 AI、战利品与交互裁定。"
  - id: sessions
    level: core
    reason: "副本承担加入、断开与结算阶段。"
  - id: navigation
    level: core
    reason: "怪物在房主模拟中选目标和追击。"
  - id: effects
    level: conditional
    reason: "有多来源增益时按实例维护层数。"
  - id: save
    level: conditional
    reason: "跨局保留战利品时记录结算与检查点。"
  - id: prediction
    level: conditional
    reason: "需要立即响应的本地移动时加入输入预测。"
  - id: state-sync
    level: core
    reason: "房主发当前实体状态，迟加入先拿完整基线。"
dimensions:
  feedback:
    text: "角色移动可先表现，拾取先显示交互反馈，物品归属等房主确认后才写进背包。"
    topic: prediction
  simulation:
    text: "怪物、玩家、掉落物共享副本状态；按观察者发送相关对象，音效可以只在本地播放。"
    topic: state-sync
  authority:
    text: "房主同时裁定两个玩家争抢的物品。第三人加入读取当前状态，不需要重演开箱动画。"
    topic: state-sync
  persistence:
    text: "重连补怪物、宝箱和奖励归属；本局按检查点恢复，跨局只保留已结算的战利品。"
    topic: sessions
frameworks:
  - id: purrnet
    reason: "用服务器持有的同步变量验证战利品归属。"
  - id: fishnet
    reason: "用同步类型恢复迟加入者的副本状态。"
  - id: mirror
    reason: "用 SyncVar 和命令完成共享宝箱。"
---

# 小队合作 PvE

<!-- starter:start -->

## 我想和朋友一起开宝箱，邀请第三个人中途加入

先想清楚[结果裁定](#decision-authority)和[退出与恢复](#decision-persistence)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**两个人同时开箱，谁拿到钥匙？** 两边都可以立刻亮起交互提示，但钥匙只能给一个背包记账。先约定由房主检查距离、宝箱和领取顺序，再把归属发给两人。反复试同时按键，看是否出现两把钥匙。

**第三人晚到五分钟，他该看见什么？** 他需要看见空箱子和当前持有者。用这件事比较 Unity 的 [PurrNet、FishNet 和 Mirror](../guides/unity-networking.md)，检查框架能否传递当前值和之后的变化。Unreal 的属性复制也可服务于这一目标。拾取冲突与房主退出后如何收场仍由副本规则决定。

## 玩法约束与架构选择

示例是好友组队闯关，房主托管一个短副本，队友可中途加入。房主退出时本局结束。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 角色移动可先表现，拾取先显示交互反馈，物品归属等房主确认后才写进背包。 [移动预测与校正](../techniques/prediction.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 怪物、玩家、掉落物共享副本状态；按观察者发送相关对象，音效可以只在本地播放。 [状态同步与快照复制](../techniques/state-sync.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 房主同时裁定两个玩家争抢的物品。第三人加入读取当前状态，不需要重演开箱动画。 [状态同步与快照复制](../techniques/state-sync.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 重连补怪物、宝箱和奖励归属；本局按检查点恢复，跨局只保留已结算的战利品。 [房间与对局生命周期](../techniques/sessions.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["队员互动请求"] --> R["房主验证距离和阶段"] --> M["怪物状态与掉落归属"]
  M --> V["队友的战斗与拾取反馈"]
  M --> S["副本检查点与战利品"]
```

客户端提交打开宝箱的意图。房主查距离和已开状态，结算一次奖励并更新宝箱；现有玩家看到反馈，新加入者读取当前宝箱和怪物状态。

## 技术组合

<!-- map:start -->

- <a id="tech-authority"></a>**核心** · [服务器权威](../techniques/authority.md)　房主负责 AI、战利品与交互裁定。
- <a id="tech-sessions"></a>**核心** · [房间与对局生命周期](../techniques/sessions.md)　副本承担加入、断开与结算阶段。
- <a id="tech-navigation"></a>**核心** · [AI 与寻路](../techniques/navigation.md)　怪物在房主模拟中选目标和追击。
- <a id="tech-effects"></a>**按需** · [技能与状态效果](../techniques/effects.md)　有多来源增益时按实例维护层数。
- <a id="tech-save"></a>**按需** · [存档与恢复](../techniques/save.md)　跨局保留战利品时记录结算与检查点。
- <a id="tech-prediction"></a>**按需** · [移动预测与校正](../techniques/prediction.md)　需要立即响应的本地移动时加入输入预测。
- <a id="tech-state-sync"></a>**核心** · [状态同步与快照复制](../techniques/state-sync.md)　房主发当前实体状态，迟加入先拿完整基线。

### 可选框架

- [PurrNet](../frameworks/purrnet.md)　用服务器持有的同步变量验证战利品归属。
- [FishNet](../frameworks/fishnet.md)　用同步类型恢复迟加入者的副本状态。
- [Mirror](../frameworks/mirror.md)　用 SyncVar 和命令完成共享宝箱。

<!-- map:end -->

## 引擎与框架

- **Unity**　以 GameObject 组织副本的示例首选 Unity Netcode for GameObjects，用持久状态支持迟加入，用 RPC 表达意图和即时反馈。
- **Unreal**　若用 Unreal 的 Character、AI 和能力系统搭建三维战斗，可用 Listen Server 与属性复制；需要房主离开仍在线时改用独立服务器。
- **框架边界**　网络框架提供对象复制和消息递送。宝箱权限、掉落去重、离队处理和存档边界属于副本规则。

### 联机路线的取舍

副本包含怪物 AI 和共同拾取，先选择状态同步，让房主发送已确认的世界。若改为规则可完全重演的双人战斗，再测试输入同步是否能节省复制成本。先做双人争抢与第三人加入。[状态同步](../techniques/state-sync.md) · [三种 Unity 网络框架对照](../guides/unity-networking.md)

## 难点验证

1. 两名玩家同一时刻拾取唯一物品。交换请求到达次序，两轮都只能产生一个领取者和一条奖励记录。
2. 中途加入时宝箱已开且怪物已死，核对加入者的首次快照，已经结束的表现事件不应重播。

## 原型验收

**最小切片。** 一间战斗房、一个宝箱、一个检查点，支持两人开始与第三人中途加入。

**通过条件。** 三个端最终同意宝箱、怪物与奖励归属；房主退出时所有客户端收到明确结束状态。

**可以延后。** 主机迁移、跨区匹配与复杂经济。

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 先让两位玩家争抢一件物品，房主确认唯一得主，两人的背包最终一致。
- **什么条件下再升级？** 加迟加入就发送当前状态。要求房主离开后副本仍可继续时，再选独立服务器或设计房主迁移。
- **可以暂缓什么？** 好友房首版可推迟跨区匹配、排位和通用物理预测。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · Netcode for GameObjects 上游仓库](https://github.com/Unity-Technologies/com.unity.netcode.gameobjects)
- [Unreal · 独立服务器](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-dedicated-servers-in-unreal-engine)
- [Nakama · 权威多人对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
- [Unreal · Behavior Trees](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-trees-in-unreal-engine)
