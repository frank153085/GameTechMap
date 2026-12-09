---
id: transactions
title: "事务与幂等结算"
group: 存档与经济
summary: "将资产变化和请求结果一起提交，令重试得到相同回执。"
order: 20
checked: '2026-12-09'
frameworks:
  - id: kbengine-nex
    reason: "用交易断线重试区分实体写库与跨角色结算，项目负责唯一流水和成交回执。"
  - id: nakama
    reason: "将对局奖励和账号持久化之间的请求设计成可重试。"
---

# 事务与幂等结算

将资产变化和请求结果一起提交，令重试得到相同回执。

## 何时采用

交易、领取收益、发放赛果等操作在断线后会重试，同时涉及余额、库存或多方归属时采用。

## 机制与实现

绑定账号与业务请求 ID，校验后在同一事务写入资产、流水和请求结果。用唯一约束处理并发重复，查询已提交结果并返回。跨服务外部交付则需可恢复的投递记录。

- **Unity**　客户端保留请求 ID 并展示后端回执；离线单机可用 SQLite 事务保护本地库存与任务记录。
- **Unreal**　UI 或 RPC 提交意图，由权威服务访问数据库。SaveGame 适合本地档案，联网经济由后端账本裁定。
- **框架边界**　PostgreSQL 或 SQLite 保证事务内的原子性；隔离级别、并发条件更新、唯一业务键和失败重试语义由项目选择。

## 验证

在提交后回执前断开连接，两端同时重试。检查库存归属、余额合计和流水条数，所有请求最终对应同一笔结果。

## 哪些玩法用到

<!-- map:start -->

- [模拟经营](../genres/management.md) · 按需　在线市场需要将扣款和交付作为一次结算。
- [回合制卡牌](../genres/turn-card.md) · 按需　发放跨局奖励时对同一对局结算去重。
- [MMORPG](../genres/mmorpg.md) · 核心　背包交换与货币变动必须只提交一次。
- [放置养成](../genres/idle.md) · 核心　领取请求去重，发奖与推进时间边界原子提交。

### 可选框架

- [KBEngine-Nex](../frameworks/kbengine-nex.md)　用交易断线重试区分实体写库与跨角色结算，项目负责唯一流水和成交回执。
- [Nakama](../frameworks/nakama.md)　将对局奖励和账号持久化之间的请求设计成可重试。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [PostgreSQL · 事务](https://www.postgresql.org/docs/current/tutorial-transactions.html)
- [SQLite · 事务](https://www.sqlite.org/lang_transaction.html)
- [Nakama · 权威多人对局](https://heroiclabs.com/docs/nakama/concepts/multiplayer/authoritative/)
