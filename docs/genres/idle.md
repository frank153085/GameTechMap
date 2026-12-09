---
id: idle
title: "放置养成"
summary: "用可信时钟计算离线收益，让一次领取只入账一次。"
order: 16
checked: '2026-12-09'
starter:
  group: 探索与积累
  intent: 睡一觉回来，领取这段时间积累的收益
  focus: [persistence, authority]
  now: 先定义一次离开和回归之间的收益区间，连续点两次领取也只入账一次。
  upgrade: 账号跨设备或有可交易奖励时，由服务端确认时间和领取进度。活动中途改倍率时分段结算。
  later: 第一条成长曲线可以推迟赛季排行、多币种兑换和活动资源下载。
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
  - id: asset-updates
    level: conditional
    reason: "在线发布活动道具时验证配置字段与资源清单能共同激活。"
dimensions:
  feedback:
    text: "点击领取先出现等待反馈，服务器回执后展示可用余额；离线收益按时间段结算。"
    topic: time
  simulation:
    text: "按速率变化点和结算边界处理任务，离线期间可以直接计算时间段收益。"
    topic: time
  authority:
    text: "服务器拥有时间游标和权威余额；客户端展示倒计时和收益明细。"
    topic: transactions
  persistence:
    text: "退出后保留余额、产出等级、临时加速的有效期和最后结算时间，多设备共享同一份账。"
    topic: save
frameworks:
  - id: luban
    reason: "配套发布产出曲线和奖品定义。"
  - id: yooasset
    reason: "活动资源需与可读取的配置版本一起启用。"
  - id: ugf
    reason: "把检查资源、登录、进入养成界面组织成显式流程。"
---

# 放置养成

<!-- starter:start -->

## 我想睡一觉回来，领取这段时间积累的收益

先想清楚[退出与恢复](#decision-persistence)和[结果裁定](#decision-authority)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**晚上离开，早上回来，收益从几点算起？** 玩家想知道离线了多久、哪段时间有效，点领取后还剩多少。先选一种产物、固定速率和离线上限，验算关掉再打开，以及领取后立刻重进这两种结果。

**活动在半夜翻倍，会改变账单。** 用翻倍前后各自的时长计费。如果允许两台设备领同一笔奖励，还要由同一方记录已领取到的时间。活动曲线和奖励定义频繁配套调整时可评估 [Luban](../frameworks/luban.md)。可领区间、舍入和重复请求由项目裁定。

## 玩法约束与架构选择

示例是在线账号养成，离线期间按产出速率累积奖励，服务器决定可领取时间区间。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 点击领取先出现等待反馈，服务器回执后展示可用余额；离线收益按时间段结算。 [模拟时钟与离线推进](../techniques/time.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 按速率变化点和结算边界处理任务，离线期间可以直接计算时间段收益。 [模拟时钟与离线推进](../techniques/time.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 服务器拥有时间游标和权威余额；客户端展示倒计时和收益明细。 [事务与幂等结算](../techniques/transactions.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 退出后保留余额、产出等级、临时加速的有效期和最后结算时间，多设备共享同一份账。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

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

- <a id="tech-time"></a>**核心** · [模拟时钟与离线推进](../techniques/time.md)　用权威时间和速率生效区间计算离线收益。
- <a id="tech-content"></a>**核心** · [内容配置](../techniques/content.md)　产出、上限和升级曲线由可版本化配置定义。
- <a id="tech-transactions"></a>**核心** · [事务与幂等结算](../techniques/transactions.md)　领取请求去重，发奖与推进时间边界原子提交。
- <a id="tech-save"></a>**核心** · [存档与恢复](../techniques/save.md)　保存账号余额和结算游标。
- <a id="tech-effects"></a>**按需** · [技能与状态效果](../techniques/effects.md)　有限时加速道具时把有效期切成独立计算区间。
- <a id="tech-asset-updates"></a>**按需** · [资源与配置更新](../techniques/asset-updates.md)　在线发布活动道具时验证配置字段与资源清单能共同激活。

### 可选框架

- [Luban](../frameworks/luban.md)　配套发布产出曲线和奖品定义。
- [YooAsset](../frameworks/yooasset.md)　活动资源需与可读取的配置版本一起启用。
- [Unity Game Framework](../frameworks/ugf.md)　把检查资源、登录、进入养成界面组织成显式流程。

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

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 先定义一次离开和回归之间的收益区间，连续点两次领取也只入账一次。
- **什么条件下再升级？** 账号跨设备或有可交易奖励时，由服务端确认时间和领取进度。活动中途改倍率时分段结算。
- **可以暂缓什么？** 第一条成长曲线可以推迟赛季排行、多币种兑换和活动资源下载。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [PostgreSQL · 事务](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [SQLite · 事务](https://www.sqlite.org/lang_transaction.html)
- [Unity · ScriptableObject](https://docs.unity3d.com/6000.1/Documentation/Manual/class-ScriptableObject.html)
- [Unreal · Data Driven Gameplay](https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine)
