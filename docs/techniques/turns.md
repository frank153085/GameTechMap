---
id: turns
title: "回合与事件队列"
group: 规则与内容
summary: "把一次玩家操作展开成可解释、可回放的规则事件。"
order: 3
checked: '2026-12-09'
---

# 回合与事件队列

把一次玩家操作展开成可解释、可回放的规则事件。

## 何时采用

出牌后反击、消除后补位等连锁需要稳定顺序；输入合法性取决于当前阶段。

## 机制与实现

校验行动权，给命令分配序号。队首触发后按优先级和平手规则插入后续效果，结算完成才切换阶段。动画只消费结果。

- **Unity**　用独立 C# 规则类消费命令，产生事件列表，允许界面跳过动画。
- **Unreal**　C++ 或蓝图维护阶段状态，结构体队列承载事件，UMG 显示结算结果。
- **框架边界**　boardgame.io 提供回合、阶段和状态管理。项目定义触发优先级、循环终止和玩家私有视图。

## 验证

放入两张可互相触发的卡，记录每个事件的父事件。重放得到相同顺序，循环按已声明的终止规则结束。

## 哪些玩法用到

<!-- map:start -->

- [三消／益智](../genres/match-three.md) · 核心　一步中的连锁按阶段入队，明确何时再次接受操作。
- [回合制卡牌](../genres/turn-card.md) · 核心　阶段驱动合法操作与连锁触发顺序。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [boardgame.io 上游仓库](https://github.com/boardgameio/boardgame.io)
- [Unreal · Data Driven Gameplay](https://dev.epicgames.com/documentation/en-us/unreal-engine/data-driven-gameplay-elements-in-unreal-engine)
