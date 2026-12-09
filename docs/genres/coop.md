---
id: coop
title: "小队合作 PvE"
summary: "统一怪物、掉落和中途加入时的世界状态。"
order: 8
checked: '2026-12-09'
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
---

# 小队合作 PvE

示例是好友组队闯关，房主托管一个短副本，队友可中途加入。房主退出时本局结束。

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

- **核心** · [服务器权威](../techniques/authority.md)　房主负责 AI、战利品与交互裁定。
- **核心** · [房间与对局生命周期](../techniques/sessions.md)　副本承担加入、断开与结算阶段。
- **核心** · [AI 与寻路](../techniques/navigation.md)　怪物在房主模拟中选目标和追击。
- **按需** · [技能与状态效果](../techniques/effects.md)　有多来源增益时按实例维护层数。
- **按需** · [存档与恢复](../techniques/save.md)　跨局保留战利品时记录结算与检查点。
- **按需** · [移动预测与校正](../techniques/prediction.md)　需要立即响应的本地移动时加入输入预测。

<!-- map:end -->

## 引擎与框架

- **Unity**　以 GameObject 组织副本的示例首选 Unity Netcode for GameObjects，用持久状态支持迟加入，用 RPC 表达意图和即时反馈。
- **Unreal**　若用 Unreal 的 Character、AI 和能力系统搭建三维战斗，可用 Listen Server 与属性复制；需要房主离开仍在线时改用独立服务器。
- **框架边界**　网络框架提供对象复制和消息递送。宝箱权限、掉落去重、离队处理和存档边界属于副本规则。

## 难点验证

1. 两名玩家同一时刻拾取唯一物品。交换请求到达次序，两轮都只能产生一个领取者和一条奖励记录。
2. 中途加入时宝箱已开且怪物已死，核对加入者的首次快照，已经结束的表现事件不应重播。

## 原型验收

**最小切片。** 一间战斗房、一个宝箱、一个检查点，支持两人开始与第三人中途加入。

**通过条件。** 三个端最终同意宝箱、怪物与奖励归属；房主退出时所有客户端收到明确结束状态。

**可以延后。** 主机迁移、跨区匹配与复杂经济。

## 资料

资料核对日期为 2026-12-09。

- [Unity · Netcode for GameObjects 上游仓库](https://github.com/Unity-Technologies/com.unity.netcode.gameobjects)
- [Unreal · 独立服务器](https://dev.epicgames.com/documentation/en-us/unreal-engine/setting-up-dedicated-servers-in-unreal-engine)
- [Nakama · 权威多人对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
- [Unreal · Behavior Trees](https://dev.epicgames.com/documentation/en-us/unreal-engine/behavior-trees-in-unreal-engine)
