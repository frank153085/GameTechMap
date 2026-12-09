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
---

# 格斗

示例是双人横向格斗，以本地对战验证招式与输入。在加入在线玩法时，远端输入可能迟于当前逻辑帧。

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

<!-- map:end -->

## 引擎与框架

- **Unity**　二维判定框和轻量状态序列化为主时首选 Unity，以独立 C# 数值模拟驱动动画。避免让动画回调充当唯一判定时钟。
- **Unreal**　采用三维动作资产时可选 Unreal，在可独立重演的 C++ 模拟外播放姿势与 Montage。
- **框架边界**　GGPO 负责输入同步与回滚调度。接入者提供确定性推进、保存和恢复，并处理音效与特效去重。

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
