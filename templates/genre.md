---
id: example-genre
title: 新玩法标题
summary: 一句话写明玩家操作和首要技术问题。
checked: '2026-12-09'
starter:
  group: 解题与规划
  intent: 把一块拼图放入正确的位置
  focus: [feedback]
  now: 写出支撑这个动作的最小功能和观察结果。
  upgrade: 写明哪项新需求会改变技术选择。
  later: 写明当前玩法可以推迟的具体系统。
dimensions:
  feedback:
    text: 写出一次操作的即时反馈与确认边界。
    topic: turns
  simulation:
    text: 写出哪些活跃对象在同一步相互影响。
    topic: batch
  authority:
    text: 指明最终写入结果的模块或进程。
    topic: authority
  persistence:
    text: 区分重连、本局恢复与跨局状态。
    topic: save
tech:
  - id: content
    level: core
    reason: 写明规则数据在这款游戏里的具体用途。
---

# 新玩法标题

<!-- starter:start -->
<!-- starter:end -->

描述玩家第一次操作时看到什么、需要哪项功能，以及出错时的具体表现。

改变一条规则，解释何时需要引擎功能或可选框架，哪部分仍由游戏决定。

## 玩法约束与架构选择

写明下面这份架构图和技术依赖采用的平台、玩法变体与持久化假设。

<!-- dimensions:start -->
<!-- dimensions:end -->

## 架构与操作链

```mermaid
flowchart LR
 I[玩家指令] --> R[规则结算] --> V[表现]
 R --> S[持久记录]
```

描述一条具体玩家操作及各模块的职责。

## 技术组合

<!-- map:start -->
<!-- map:end -->

## 引擎与框架

写出首选、替代条件、框架覆盖范围和自行实现的职责。

## 难点验证

1. 描述失败场景、复现和通过判据。
2. 再验证一次跨模块或边界行为。

## 原型验收

列出可玩切片、通过条件和延后工作。

## 第一版怎么取舍

<!-- scope:start -->
<!-- scope:end -->

## 资料

用官方文档或上游项目的 HTTPS 链接替换此行。
