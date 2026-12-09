---
id: interest
title: "兴趣管理与视野过滤"
group: 联网与对局
summary: "按接收者生成对象和字段的可见集合。"
order: 17
checked: '2026-12-09'
frameworks:
  - id: kbengine-nex
    reason: "用 Witness 跟踪进出视野的实体，再按权限区分可公开外观与私有背包。"
  - id: fishnet
    reason: "按观察者控制哪些网络对象进入同步。"
  - id: mirror
    reason: "核验对象可见性与私有字段的发送范围。"
---

# 兴趣管理与视野过滤

按接收者生成对象和字段的可见集合。

[快照基线和迟加入](state-sync.md)

## 何时采用

空间相关数据量过大，或手牌、队伍视野等信息只允许特定玩家看到时采用。

## 机制与实现

从空间索引或权限规则得到候选集，叠加阵营、遮蔽与字段级条件。进入集合时发送基线，离开时撤销可见状态，重新进入后用当前快照恢复。

- **Unity**　用网络对象可见性或自定义每玩家投影表达过滤。卡牌的私有手牌适合单独生成消息。
- **Unreal**　Actor Relevancy 与 Replication Graph 可缩小候选集合；队伍、装备字段和隐藏效果还需业务规则。
- **框架边界**　兴趣管理控制发送内容。导航网格的可达性、画面剔除和网络可见性使用不同判据。

## 验证

角色进入草丛、换队、断线重连时比对各自接收的对象 ID 和字段。检查已经离开集合的对象与附属效果也停止更新。

## 哪些玩法用到

<!-- map:start -->

- [回合制卡牌](../genres/turn-card.md) · 核心　对手的私有手牌不进入公共快照。
- [竞技射击](../genres/shooter.md) · 按需　地图有隐蔽区域时按可见性限制对象数据。
- [英雄对战 MOBA](../genres/moba.md) · 核心　战争迷雾要求按阵营和视野过滤复制。
- [生存沙盒](../genres/survival.md) · 按需　世界较大时按区域订阅发送附近变更。
- [MMORPG](../genres/mmorpg.md) · 核心　仅向接收者复制其关注范围内的实体。

### 可选框架

- [KBEngine-Nex](../frameworks/kbengine-nex.md)　用 Witness 跟踪进出视野的实体，再按权限区分可公开外观与私有背包。
- [FishNet](../frameworks/fishnet.md)　按观察者控制哪些网络对象进入同步。
- [Mirror](../frameworks/mirror.md)　核验对象可见性与私有字段的发送范围。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unreal · Actor Relevancy](https://dev.epicgames.com/documentation/en-us/unreal-engine/actor-relevancy-in-unreal-engine)
- [Unreal · Replication Graph](https://dev.epicgames.com/documentation/en-us/unreal-engine/replication-graph-in-unreal-engine)
- [Unity · Netcode for GameObjects 上游仓库](https://github.com/Unity-Technologies/com.unity.netcode.gameobjects)
