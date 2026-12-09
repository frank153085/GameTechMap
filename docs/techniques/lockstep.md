---
id: lockstep
title: "帧同步（确定性锁步）"
group: 联网与对局
summary: "各端在相同逻辑帧执行同一组命令，用输入带宽驱动大量实体。"
order: 16
checked: '2026-12-09'
frameworks:
  - id: ggpo
    reason: "在线输入预测可叠加在逐帧确定性模拟上。"
---

# 帧同步（确定性锁步）

各端在相同逻辑帧执行同一组命令，用输入带宽驱动大量实体。

[两种同步模型的同场景对照](../guides/sync-models.md) · [预测后回滚](rollback.md) · [权威状态同步](state-sync.md)

## 何时采用

当命令远少于模拟实体且项目能控制所有决定结果的更新时可选。慢端与网络等待会影响推进。

## 机制与实现

给命令指定未来逻辑帧，收齐后按稳定顺序执行。固定随机流、数值规则、寻路平手和实体遍历顺序，定期比较状态校验值并保存诊断信息。

- **Unity**　普通 C# 或经过验证的批量系统都可用于命令模拟，跨平台浮点和并行归并顺序需实测。
- **Unreal**　独立 C++ 模拟接收排序命令，Actor 层插值显示。引擎物理不能直接当作跨平台确定性的依据。
- **框架边界**　锁步是同步模型；传输库递送命令，项目负责确定性、状态校验、慢端策略与重连快照。

## 验证

两种目标平台重放相同的编队、寻路和交战命令。按帧、实体和字段逐层定位首次分歧；延迟输入时验证等待策略。

## 哪些玩法用到

<!-- map:start -->

- [格斗](../genres/fighting.md) · 按需　选择输入同步时固定逻辑帧；在线预测可再组合回滚。
- [即时战略 RTS](../genres/rts.md) · 核心　在此联网方案中交换命令并保持各端确定。

### 可选框架

- [GGPO](../frameworks/ggpo.md)　在线输入预测可叠加在逐帧确定性模拟上。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Gaffer on Games · Deterministic Lockstep](https://gafferongames.com/post/deterministic_lockstep/)
- [Gaffer on Games · Fix Your Timestep](https://gafferongames.com/post/fix_your_timestep/)
- [Unity · Entities](https://docs.unity3d.com/Packages/com.unity.entities@1.0/manual/index.html)
