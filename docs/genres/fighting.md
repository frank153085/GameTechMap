---
id: fighting
title: "格斗"
summary: "先建立可逐帧验证的对战核心，在线模式再接入回滚。"
order: 11
checked: '2026-12-09'
tech:
  - id: motion
    level: core
    reason: "本地对战就需要定义招式、硬直和取消窗口。"
  - id: physics
    level: core
    reason: "逻辑帧中的判定框与受击框决定命中。"
  - id: time
    level: core
    reason: "独立逻辑帧保持招式时序。"
  - id: animation
    level: core
    reason: "表现层读取战斗状态及命中编号。"
  - id: rollback
    level: conditional
    reason: "加入在线对战并希望立即响应输入时保存历史并回滚。"
  - id: lockstep
    level: conditional
    reason: "选择输入同步时固定逻辑帧；在线预测可再组合回滚。"
dimensions:
  feedback:
    text: "按键应在招式允许的逻辑帧生效。远端输入迟到时可先预测；命中音效在重演时需要去重。"
    topic: lockstep
  simulation:
    text: "两名角色、判定框、投射物、硬直和随机状态须共同推进；姿势渲染独立采样。"
    topic: rollback
  authority:
    text: "输入同步方案由各端按同一帧序和规则计算伤害。若设置裁判服，则由其验证争议帧与赛果。"
    topic: lockstep
  persistence:
    text: "在线纠错保留短期战斗快照与输入；赛后仅存规则版本、输入录像和结果。"
    topic: rollback
frameworks:
  - id: ggpo
    reason: "让延迟输入驱动战斗快照恢复与单帧重演。"
---

# 格斗

示例是双人横向格斗，以本地对战验证招式与输入。在加入在线玩法时，远端输入可能迟于当前逻辑帧。

## 玩法约束与架构选择

<!-- dimensions:start -->

- **玩家的操作要多快得到反馈？** 按键应在招式允许的逻辑帧生效。远端输入迟到时可先预测；命中音效在重演时需要去重。 [帧同步（确定性锁步）](../techniques/lockstep.md)
- **哪些对象必须一起模拟？** 两名角色、判定框、投射物、硬直和随机状态须共同推进；姿势渲染独立采样。 [确定性回滚](../techniques/rollback.md)
- **谁有权决定结果？** 输入同步方案由各端按同一帧序和规则计算伤害。若设置裁判服，则由其验证争议帧与赛果。 [帧同步（确定性锁步）](../techniques/lockstep.md)
- **退出后哪些状态必须保留？** 在线纠错保留短期战斗快照与输入；赛后仅存规则版本、输入录像和结果。 [确定性回滚](../techniques/rollback.md)

<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
  I["手柄输入与帧号"] --> R["招式转换和输入缓冲"] --> M["同帧判定与硬直结算"]
  M --> V["姿势及去重的命中反馈"]
  M --> S["输入录像和版本信息"]
```

每个逻辑帧读取双方输入，执行动作转换，再按既定顺序求碰撞和击中结果。战斗状态可在不播放动画的情况下推进。在线模式预测缺失输入，与真实值冲突时恢复旧帧并重演。

## 技术组合

<!-- map:start -->

- **核心** · [角色运动与动作状态机](../techniques/motion.md)　本地对战就需要定义招式、硬直和取消窗口。
- **核心** · [碰撞与物理](../techniques/physics.md)　逻辑帧中的判定框与受击框决定命中。
- **核心** · [模拟时钟与离线推进](../techniques/time.md)　独立逻辑帧保持招式时序。
- **核心** · [动画与战斗表现](../techniques/animation.md)　表现层读取战斗状态及命中编号。
- **按需** · [确定性回滚](../techniques/rollback.md)　加入在线对战并希望立即响应输入时保存历史并回滚。
- **按需** · [帧同步（确定性锁步）](../techniques/lockstep.md)　选择输入同步时固定逻辑帧；在线预测可再组合回滚。

### 可选框架

- [GGPO](../frameworks/ggpo.md)　让延迟输入驱动战斗快照恢复与单帧重演。

<!-- map:end -->

## 引擎与框架

- **Unity**　二维判定框和轻量状态序列化为主时首选 Unity，以独立 C# 数值模拟驱动动画。避免让动画回调充当唯一判定时钟。
- **Unreal**　采用三维动作资产时可选 Unreal，在可独立重演的 C++ 模拟外播放姿势与 Montage。
- **框架边界**　GGPO 负责输入同步与回滚调度。接入者提供确定性推进、保存和恢复，并处理音效与特效去重。

### 联机路线的取舍

逐帧动作在单机也成立。在线先用固定输入验证跨端确定性，再比较等待输入和预测回滚的手感；若无法重演整场战斗，改评权威状态校正。首先录像注入迟到的防御输入。[同场景对照](../guides/sync-models.md) · [回滚](../techniques/rollback.md)

## 难点验证

1. 接触帧双方同时击中。交换控制器端、重复播放相同输入，双方血量、硬直和帧校验值应一致。
2. 故意晚送一个逆转局势的远端输入，验证重演终态与正确输入离线回放相同，同次命中只播一次声音。

## 原型验收

**最小切片。** 两个角色、站立攻击、防御与一种可取消招式；先运行本地输入录像，再加延迟输入回放。

**通过条件。** 逐帧解释命中与取消；延迟回放追平后，与离线正确输入的最终状态完全一致。

**可以延后。** 排位系统、完整角色表和旁观模式。

## 资料

资料核对日期为 2026-12-09。

- [GGPO 开发指南](https://github.com/pond3r/ggpo/blob/master/doc/DeveloperGuide.md)
- [Unity · Animator Controller](https://docs.unity3d.com/Manual/class-AnimatorController.html)
- [Unreal · Animation Montages](https://dev.epicgames.com/documentation/en-us/unreal-engine/animation-montage-in-unreal-engine)
- [Gaffer on Games · Deterministic Lockstep](https://gafferongames.com/post/deterministic_lockstep/)
