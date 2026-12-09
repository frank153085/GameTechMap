---
id: idle
title: "放置养成"
summary: "用可信时钟计算离线收益，让一次领取只入账一次。"
order: 16
checked: '2026-12-09'
tech:
  - id: time
    level: core
    reason: "用权威时间和速率生效区间计算离线收益。"
  - id: content
    level: core
    reason: "产出、上限和升级曲线由可版本化配置定义。"
  - id: transactions
    level: core
    reason: "领取请求去重，发奖与推进时间边界原子提交。"
  - id: save
    level: core
    reason: "保存账号余额和结算游标。"
  - id: effects
    level: conditional
    reason: "有限时加速道具时把有效期切成独立计算区间。"
---

# 放置养成

示例是在线账号养成，离线期间按产出速率累积奖励，服务器决定可领取时间区间。

## 架构与操作链

```mermaid
flowchart LR
  I["登录并请求领取"] --> R["服务端读取结算边界"] --> M["积分产出并封顶"]
  M --> V["收益明细与余额回执"]
  M --> S["余额和新结算边界"]
```

服务端读取上次结算点、速率变更记录和当前时间，分段计算收益。把余额增量、结算边界与请求结果放在同一事务里，重试直接返回已有结果。

## 技术组合

<!-- map:start -->

- **核心** · [模拟时钟与离线推进](../techniques/time.md)　用权威时间和速率生效区间计算离线收益。
- **核心** · [内容配置](../techniques/content.md)　产出、上限和升级曲线由可版本化配置定义。
- **核心** · [事务与幂等结算](../techniques/transactions.md)　领取请求去重，发奖与推进时间边界原子提交。
- **核心** · [存档与恢复](../techniques/save.md)　保存账号余额和结算游标。
- **按需** · [技能与状态效果](../techniques/effects.md)　有限时加速道具时把有效期切成独立计算区间。

<!-- map:end -->

## 引擎与框架

- **Unity**　以移动界面和数值展示为主时首选 Unity，表现层展示服务端返回的分段账单。
- **Unreal**　若养成依附在已有三维世界中，可用 Unreal UMG 展示收益，继续用同一后端结算协议。
- **框架边界**　数据库事务能够保证写入原子性。离线时长上限、舍入精度、速率变更的归属和幂等键由项目定义。

## 难点验证

1. 跨越双倍产出活动结束时间并触及离线上限。手算每段时长与收益，核对服务器账单和小数舍入。
2. 领取成功后断网，换设备重复发送同一请求，并修改本机时钟。余额只增加一次，时间边界按服务器时间推进。

## 原型验收

**最小切片。** 一种资源、一档升级、一段限时加速和可重复发送的领取请求。

**通过条件。** 连续在线与分段离线在相同时间窗内收益一致，超上限部分按规则截断，多设备重试只产生一笔账。

**可以延后。** 商业活动编排和复杂付费系统。

## 资料

资料核对日期为 2026-12-09。

- [PostgreSQL · 事务](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [SQLite · 事务](https://www.sqlite.org/lang_transaction.html)
- [Unity · ScriptableObject](https://docs.unity3d.com/6000.1/Documentation/Manual/class-ScriptableObject.html)
- [Unreal · Data Driven Gameplay](https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine)
