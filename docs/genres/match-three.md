---
id: match-three
title: "三消／益智"
summary: "验证一次交换的连锁结算与动画是否始终一致。"
order: 1
checked: '2026-12-09'
starter:
  group: 解题与规划
  intent: 交换两颗棋子，触发连锁消除
  focus: [simulation, feedback]
  now: 做一盘可交换、判定、下落并补齐的棋局，棋盘稳定后再接受下一步。
  upgrade: 加入炸弹、冰层等组合后，先约定触发顺序。关卡表与障碍表交叉引用增多时再评估 Luban。
  later: 首关可以推迟在线排行榜、远程更新关卡和道具商店。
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
dimensions:
  feedback:
    text: "滑动时立即抬起棋子；交换是否合法由棋盘先试算。连锁动画可以快进，下一步输入在棋盘稳定后开放。"
    topic: turns
  simulation:
    text: "只推进受交换、重力和补位影响的格子。飞出的粒子数量可以变化，盘面和随机流必须一致。"
    topic: generation
  authority:
    text: "本地棋盘一次性结算分数与目标计数。若加入每日榜，服务器另行验证提交的操作记录。"
    topic: turns
  persistence:
    text: "波次式连锁完成后保存稳定棋盘、步数及随机状态。跨局保留关卡星级。"
    topic: save
frameworks:
  - id: luban
    reason: "导出障碍与目标表，校验关卡引用。"
---

# 三消／益智

<!-- starter:start -->

## 我想交换两颗棋子，触发连锁消除

先想清楚[同时模拟的对象](#decision-simulation)和[操作反馈](#decision-feedback)。也可以直接看[第一版怎么取舍](#第一版怎么取舍)。

<!-- starter:end -->

**一次交换算几步？** 玩家滑动棋子后想立刻看到交换，也想知道剩余步数。先判这次交换是否有效，再依次结算消除、下落和补齐，直到棋盘稳定。动画快进后，棋盘和剩余步数应与正常播放相同。

**加一种障碍再选工具。** 两枚炸弹同时打到一层冰时，冰算破一次还是两次？把这个答案写成规则。以后关卡引用许多障碍和目标时，[Luban](../frameworks/luban.md) 可发现失效引用。炸弹的优先级仍由棋盘规则决定。

## 玩法约束与架构选择

示例是移动端单人三消。棋盘在一次玩家操作内可能连续消除多轮，暂停和快进都应得到相同终局。

<!-- dimensions:start -->

- <a id="decision-feedback"></a>**玩家的操作要多快得到反馈？** 滑动时立即抬起棋子；交换是否合法由棋盘先试算。连锁动画可以快进，下一步输入在棋盘稳定后开放。 [回合与事件队列](../techniques/turns.md)
- <a id="decision-simulation"></a>**哪些对象必须一起模拟？** 只推进受交换、重力和补位影响的格子。飞出的粒子数量可以变化，盘面和随机流必须一致。 [程序化生成](../techniques/generation.md)
- <a id="decision-authority"></a>**谁有权决定结果？** 本地棋盘一次性结算分数与目标计数。若加入每日榜，服务器另行验证提交的操作记录。 [回合与事件队列](../techniques/turns.md)
- <a id="decision-persistence"></a>**退出后哪些状态必须保留？** 波次式连锁完成后保存稳定棋盘、步数及随机状态。跨局保留关卡星级。 [存档与恢复](../techniques/save.md)

<!-- dimensions:end -->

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

- <a id="tech-content"></a>**核心** · [内容配置](../techniques/content.md)　棋子、障碍、目标步数与数值由关卡配置给出。
- <a id="tech-turns"></a>**核心** · [回合与事件队列](../techniques/turns.md)　一步中的连锁按阶段入队，明确何时再次接受操作。
- <a id="tech-generation"></a>**按需** · [程序化生成](../techniques/generation.md)　需要每日相同题面时固定种子并验证有解。
- <a id="tech-save"></a>**按需** · [存档与恢复](../techniques/save.md)　支持中断续玩时保存稳定盘面、步数与随机数状态。

### 可选框架

- [Luban](../frameworks/luban.md)　导出障碍与目标表，校验关卡引用。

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

## 第一版怎么取舍

<!-- scope:start -->

- **现在需要什么？** 做一盘可交换、判定、下落并补齐的棋局，棋盘稳定后再接受下一步。
- **什么条件下再升级？** 加入炸弹、冰层等组合后，先约定触发顺序。关卡表与障碍表交叉引用增多时再评估 Luban。
- **可以暂缓什么？** 首关可以推迟在线排行榜、远程更新关卡和道具商店。

<!-- scope:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unity · 2D 游戏开发](https://docs.unity3d.com/6000.0/Documentation/Manual/Unity2D.html)
- [Unreal · Data Driven Gameplay](https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine)
- [boardgame.io 上游仓库](https://github.com/boardgameio/boardgame.io)
