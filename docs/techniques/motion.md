---
id: motion
title: "角色运动与动作状态机"
group: 角色与模拟
summary: "在同一个逻辑步内选择合法动作，避免互相矛盾的位移与状态。"
order: 5
checked: '2026-12-09'
---

# 角色运动与动作状态机

在同一个逻辑步内选择合法动作，避免互相矛盾的位移与状态。

## 何时采用

跳跃、攀爬、闪避和受击有时窗或优先级时采用。

## 机制与实现

输入进入短期缓冲。每个逻辑步按固定顺序评估转换，执行一次进入／退出副作用，再计算位移并记录接触。

- **Unity**　用角色控制器或物理查询执行移动；C# 状态机决定是否消费输入，Animator 读取姿势。
- **Unreal**　Character Movement Component 处理角色运动，可扩展移动模式；战斗取消由动作或能力状态定义。
- **框架边界**　引擎角色组件提供基础运动。宽限时间、空中控制、斜坡吸附与硬直优先级是玩法选择。

## 验证

在落地前输入跳跃并同时受击，用逐帧记录核对转换、输入消耗与速度，避免一次按键触发两个动作。

## 哪些玩法用到

<!-- map:start -->

- [平台跳跃](../genres/platformer.md) · 核心　状态机规定地面、上升、下落间的合法转换。
- [动作 RPG](../genres/action-rpg.md) · 核心　定义前摇、有效、后摇与闪避取消窗口。
- [格斗](../genres/fighting.md) · 核心　本地对战就需要定义招式、硬直和取消窗口。

<!-- map:end -->

## 资料

资料核对日期为 2026-12-09。

- [Unreal · Character Movement](https://dev.epicgames.com/documentation/en-us/unreal-engine/understanding-networked-movement-in-the-character-movement-component-for-unreal-engine)
- [Unity · Input System](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.11/manual/index.html)
- [Unity · Animator Controller](https://docs.unity3d.com/Manual/class-AnimatorController.html)
