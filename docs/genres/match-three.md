---
id: match-three
title: "三消／益智"
summary: "验证一次交换的连锁结算与动画是否始终一致。"
order: 1
checked: '2026-12-09'
tech:
  - id: content
    level: core
    reason: "棋子、障碍、目标步数与数值由关卡配置给出。"
  - id: turns
    level: core
    reason: "一步中的连锁按阶段入队，明确何时再次接受操作。"
  - id: generation
    level: conditional
    reason: "需要每日相同题面时固定种子并验证有解。"
  - id: save
    level: conditional
    reason: "支持中断续玩时保存稳定盘面、步数与随机数状态。"
---

# 三消／益智

示例是移动端单人三消。棋盘在一次玩家操作内可能连续消除多轮，暂停和快进都应得到相同终局。

## 架构与操作链

```mermaid
flowchart LR
  I["滑动交换"] --> R["校验相邻格"] --> M["消除下落补位循环"]
  M --> V["消费有序动画事件"]
  M --> S["稳定棋盘与关卡进度"]
```

输入层提交两个格坐标。规则层先在棋盘副本检查能否消除，再依次产出消除、重力和补位事件。每次补位推进随机数状态；直到棋盘稳定才开放下一步输入。动画可以快进。

## 技术组合

<!-- map:start -->

- **核心** · [内容配置](../techniques/content.md)　棋子、障碍、目标步数与数值由关卡配置给出。
- **核心** · [回合与事件队列](../techniques/turns.md)　一步中的连锁按阶段入队，明确何时再次接受操作。
- **按需** · [程序化生成](../techniques/generation.md)　需要每日相同题面时固定种子并验证有解。
- **按需** · [存档与恢复](../techniques/save.md)　支持中断续玩时保存稳定盘面、步数与随机数状态。

<!-- map:end -->

## 引擎与框架

- **Unity**　二维触控示例首选 Unity 2D。用 C# 数组储存棋盘，Sprite 或 UI 从事件队列读取移动轨迹。
- **Unreal**　若棋盘带实时三维布景和关卡演出，可选 Unreal，用 Data Table 配置障碍、用 UMG 或场景对象显示棋子。
- **框架边界**　boardgame.io 的阶段与动作模型可用于对照回合设计。连锁优先级、死盘检测与关卡判胜仍由棋盘模块负责。

## 难点验证

1. 同一棋子同时符合横纵消除。输入十字盘面，检查消除集合、目标计数与加分只记录一次。
2. 在补位过程中切后台再恢复。对比正常播放、跳过动画和读档三条路径的棋盘、步数和下一枚棋子。

## 原型验收

**最小切片。** 一个带障碍的关卡，包含非法交换、一次连锁、失败与重开。

**通过条件。** 回放固定种子和操作序列，慢速播放和快进产生完全相同的盘面与分数。

**可以延后。** 活动关卡、商店和云端进度。

## 资料

资料核对日期为 2026-12-09。

- [Unity · 2D 游戏开发](https://docs.unity3d.com/6000.0/Documentation/Manual/Unity2D.html)
- [Unreal · Data Driven Gameplay](https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine)
- [boardgame.io 上游仓库](https://github.com/boardgameio/boardgame.io)
