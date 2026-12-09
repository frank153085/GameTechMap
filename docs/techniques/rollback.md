---
id: rollback
title: "确定性回滚"
group: 联网与对局
summary: "预测缺失的远端输入，错误时恢复旧状态并重算。"
order: 15
checked: '2026-12-09'
frameworks:
  - id: ggpo
    reason: "适配保存、恢复和重演回调以验证迟到输入。"
---

# 确定性回滚

预测缺失的远端输入，错误时恢复旧状态并重算。

[先比较输入同步和状态同步](../guides/sync-models.md) · [帧同步的确定性前提](lockstep.md)

## 何时采用

输入反应是核心体验，且关键战斗状态可以快速保存与重演时采用。本地逐帧格斗可先验证模拟，再加入联网。

## 机制与实现

每逻辑帧保存状态或可恢复差量，远端输入缺失时采用预测。发现差异后回到最早受影响帧，用真实输入重演到当前帧，表现层处理重复副作用。

- **Unity**　建立引擎对象以外的 C# 战斗状态；快照要覆盖计时器、随机状态、待结算事件和双方输入。
- **Unreal**　用独立 C++ 模拟推进单帧，蓝图和动画消费输出。分离帧推进与渲染以便一次显示帧内重算多步。
- **框架边界**　GGPO 调度输入预测与回滚，调用方提供保存、恢复、无渲染推进和确定性保证。

## 验证

运行同一输入序列两次，一次按时到达，一次故意延迟。追平后逐帧摘要相同，音效和掉落各出现一次，同时量取最坏重演开销。

## 哪些玩法用到

<!-- map:start -->

- [格斗](../genres/fighting.md) · 按需　加入在线对战并希望立即响应输入时保存历史并回滚。

### 可选框架

- [GGPO](../frameworks/ggpo.md)　适配保存、恢复和重演回调以验证迟到输入。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [GGPO 开发指南](https://github.com/pond3r/ggpo/blob/master/doc/DeveloperGuide.md)
- [Gaffer on Games · Deterministic Lockstep](https://gafferongames.com/post/deterministic_lockstep/)
